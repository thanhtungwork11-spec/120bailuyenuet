"use strict";

/*
 * Dedicated Web Worker for Online Judge Execution (Python 3 via Pyodide WASM + JavaScript).
 * Runs user code in isolated globals per test case with redirected stdin/stdout/stderr,
 * output-limit protection, clean line-number tracebacks, and non-blocking execution.
 */

let pyodideInstance = null;
let pyodideLoadingPromise = null;

const PYODIDE_CDNS = [
  "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/",
  "https://unpkg.com/pyodide@0.26.4/",
];

const PYTHON_JUDGE_HARNESS = `
import builtins
import io
import sys
import time
import traceback

MAX_OUTPUT_CHARS = 524288  # 512 KB

class _OutputLimitExceeded(Exception):
    pass

class _BoundedStringIO(io.StringIO):
    def __init__(self):
        super().__init__()
        self._len = 0

    def write(self, s):
        s_str = str(s)
        self._len += len(s_str)
        if self._len > MAX_OUTPUT_CHARS:
            raise _OutputLimitExceeded("Output Limit Exceeded: Chương trình in quá nhiều dữ liệu (> 512 KB).")
        return super().write(s_str)

def _format_user_traceback(exc):
    tb_list = traceback.extract_tb(exc.__traceback__)
    user_frames = [f for f in tb_list if f.filename == "main.py"]
    lines = []
    if user_frames:
        lines.append("Traceback (most recent call last):")
        for frame in user_frames:
            lines.append(f'  File "main.py", line {frame.lineno}, in {frame.name}')
    if isinstance(exc, SyntaxError):
        lineno = getattr(exc, "lineno", None)
        text = getattr(exc, "text", "") or ""
        offset = getattr(exc, "offset", None)
        if lineno:
            lines.append(f'  File "main.py", line {lineno}')
        if text:
            lines.append("    " + text.rstrip("\\r\\n"))
            if offset and offset > 0:
                lines.append("    " + " " * (offset - 1) + "^")
    lines.append(f"{type(exc).__name__}: {exc}")
    return "\\n".join(lines)

def _run_single_python_test(code_str, stdin_str, test_code=""):
    old_stdin = sys.stdin
    old_stdout = sys.stdout
    old_stderr = sys.stderr
    old_input = builtins.input

    in_buf = io.StringIO(str(stdin_str or ""))
    out_buf = _BoundedStringIO()
    err_buf = _BoundedStringIO()

    def _oj_input(prompt=""):
        if prompt:
            out_buf.write(str(prompt))
        line = in_buf.readline()
        if line == "":
            raise EOFError("EOF when reading a line (Đọc quá số dòng dữ liệu đầu vào)")
        if line.endswith("\\r\\n"):
            return line[:-2]
        if line.endswith("\\n"):
            return line[:-1]
        return line

    sys.stdin = in_buf
    sys.stdout = out_buf
    sys.stderr = err_buf
    builtins.input = _oj_input

    t0 = time.perf_counter()
    verdict = "OK"
    err_msg = ""
    judge_out = None

    try:
        compiled = compile(code_str, "main.py", "exec")
        env = {"__name__": "__main__", "__file__": "main.py"}
        exec(compiled, env)
        if test_code:
            compiled_test = compile(test_code, "<test>", "exec")
            exec(compiled_test, env)
            if "__judge_out__" in env:
                judge_out = str(env["__judge_out__"])
    except SyntaxError as se:
        verdict = "CE"
        err_msg = _format_user_traceback(se)
    except SystemExit as sysexit:
        code_val = sysexit.code
        if code_val not in (None, 0):
            verdict = "RE"
            err_msg = f"SystemExit: Chương trình kết thúc với mã lỗi {code_val}"
    except _OutputLimitExceeded as ole:
        verdict = "RE"
        err_msg = str(ole)
    except Exception as ex:
        verdict = "RE"
        err_msg = _format_user_traceback(ex)
    finally:
        elapsed_ms = round((time.perf_counter() - t0) * 1000, 1)
        sys.stdin = old_stdin
        sys.stdout = old_stdout
        sys.stderr = old_stderr
        builtins.input = old_input

    stderr_val = err_buf.getvalue()
    if err_msg:
        stderr_val = (stderr_val + "\\n" + err_msg).strip() if stderr_val else err_msg

    return {
        "status": verdict,
        "stdout": judge_out if judge_out is not None else out_buf.getvalue(),
        "stderr": stderr_val,
        "timeMs": elapsed_ms,
    }
`;

async function ensurePyodideLoaded() {
  if (pyodideInstance) return pyodideInstance;
  if (pyodideLoadingPromise) return pyodideLoadingPromise;

  pyodideLoadingPromise = (async () => {
    let lastErr = null;
    for (const indexURL of PYODIDE_CDNS) {
      try {
        self.postMessage({
          type: "RUNTIME_STATUS",
          status: "loading",
          message: "Đang khởi tạo trình thông dịch Python 3...",
        });
        importScripts(indexURL + "pyodide.js");
        const py = await self.loadPyodide({ indexURL });
        py.runPython(PYTHON_JUDGE_HARNESS);
        pyodideInstance = py;
        self.postMessage({
          type: "RUNTIME_STATUS",
          status: "ready",
          message: "Python 3 sẵn sàng",
        });
        return py;
      } catch (err) {
        lastErr = err;
      }
    }
    pyodideLoadingPromise = null;
    throw lastErr || new Error("Không thể tải trình thông dịch Python 3 (Pyodide).");
  })();

  return pyodideLoadingPromise;
}

function runSingleJsTest(codeStr, stdinStr) {
  const MAX_OUT = 524288;
  let out = "";
  let err = "";
  const inputText = String(stdinStr || "");
  const lines = inputText.replace(/\r\n/g, "\n").split("\n");
  let lineIdx = 0;

  const appendOut = (...args) => {
    const line = args
      .map((a) => (typeof a === "object" ? JSON.stringify(a) : String(a)))
      .join(" ");
    out += line + "\n";
    if (out.length > MAX_OUT) {
      throw new Error("Output Limit Exceeded: Chương trình in quá nhiều dữ liệu (> 512 KB).");
    }
  };

  const fakeFs = {
    readFileSync: () => inputText,
  };

  const fakeRequire = (mod) => {
    if (mod === "fs" || mod === "node:fs") return fakeFs;
    throw new Error(`Module '${mod}' không được hỗ trợ trong môi trường chấm JavaScript.`);
  };

  const customConsole = {
    log: appendOut,
    info: appendOut,
    warn: (...args) => {
      err += args.map(String).join(" ") + "\n";
    },
    error: (...args) => {
      err += args.map(String).join(" ") + "\n";
    },
  };

  const readline = () => (lineIdx < lines.length ? lines[lineIdx++] : null);

  const t0 = performance.now();
  try {
    const fn = new Function(
      "require",
      "console",
      "readline",
      "print",
      "__stdin",
      `"use strict";\n${codeStr}`
    );
    fn(fakeRequire, customConsole, readline, appendOut, inputText);
    return {
      status: "OK",
      stdout: out,
      stderr: err.trim(),
      timeMs: Math.round((performance.now() - t0) * 10) / 10,
    };
  } catch (ex) {
    const isSyntax = ex instanceof SyntaxError;
    return {
      status: isSyntax ? "CE" : "RE",
      stdout: out,
      stderr: `${ex && ex.name ? ex.name : "Error"}: ${ex && ex.message ? ex.message : String(ex)}`,
      timeMs: Math.round((performance.now() - t0) * 10) / 10,
    };
  }
}

function normalizeOutput(str) {
  const lines = String(str || "")
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((l) => l.trim().replace(/\s+/g, " "));
  while (lines.length > 0 && lines[lines.length - 1] === "") {
    lines.pop();
  }
  return lines.join("\n");
}

self.onmessage = async (event) => {
  const msg = event.data || {};

  if (msg.type === "PRELOAD_PYTHON") {
    try {
      await ensurePyodideLoaded();
    } catch (err) {
      self.postMessage({
        type: "RUNTIME_STATUS",
        status: "error",
        message: err && err.message ? err.message : "Lỗi tải Python runtime",
      });
    }
    return;
  }

  if (msg.type === "EXECUTE_BATCH") {
    const { jobId, language, code, tests } = msg;
    try {
      let pyRunner = null;
      if (language === "python") {
        const py = await ensurePyodideLoaded();
        pyRunner = py.globals.get("_run_single_python_test");
      }

      const results = [];
      for (let i = 0; i < tests.length; i++) {
        const tc = tests[i];
        let execRes;
        if (language === "python") {
          const proxy = pyRunner(code, tc.input || "", tc.testCode || "");
          execRes = proxy.toJs({ dict_converter: Object.fromEntries });
          proxy.destroy();
        } else {
          execRes = runSingleJsTest(code, tc.input || "");
        }

        const actualNorm = normalizeOutput(execRes.stdout);
        const expectedNorm =
          typeof tc.expectedOutput === "string"
            ? normalizeOutput(tc.expectedOutput)
            : null;

        let passed = false;
        let verdict = execRes.status; // "OK" | "CE" | "RE"
        if (execRes.status === "OK") {
          if (expectedNorm === null) {
            passed = true;
            verdict = "RAN";
          } else if (actualNorm === expectedNorm) {
            passed = true;
            verdict = "AC";
          } else {
            passed = false;
            verdict = "WA";
          }
        }

        results.push({
          id: tc.id || i + 1,
          isSample: Boolean(tc.isSample),
          verdict, // "AC" | "WA" | "CE" | "RE" | "RAN"
          passed,
          stdout: execRes.stdout,
          stderr: execRes.stderr,
          expectedOutput: tc.expectedOutput,
          input: tc.input,
          timeMs: execRes.timeMs,
        });

        // Stop early on Syntax/Compile Error so user gets immediate feedback
        if (verdict === "CE") {
          break;
        }
      }

      if (pyRunner && typeof pyRunner.destroy === "function") {
        pyRunner.destroy();
      }

      self.postMessage({
        type: "BATCH_RESULT",
        jobId,
        ok: true,
        results,
      });
    } catch (err) {
      self.postMessage({
        type: "BATCH_RESULT",
        jobId,
        ok: false,
        error:
          err && err.message
            ? err.message
            : "Lỗi khởi chạy môi trường chấm bài.",
      });
    }
  }
};
