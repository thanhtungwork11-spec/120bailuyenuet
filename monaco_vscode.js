(function () {
  "use strict";

  const MONACO_VS_BASE =
    "https://cdn.jsdelivr.net/npm/monaco-editor@0.52.2/min/vs";

  let monacoLoadPromise = null;
  let monacoReady = false;
  let monacoConfigured = false;

  // ==================== PYTHON & JS KEYWORDS / BUILT-INS ====================
  const PY_CONTROL_KEYWORDS = new Set([
    "if", "elif", "else", "for", "while", "break", "continue", "return",
    "pass", "raise", "try", "except", "finally", "with", "as", "import",
    "from", "yield", "assert", "async", "await", "match", "case",
  ]);

  const PY_DECL_KEYWORDS = new Set([
    "def", "class", "lambda", "global", "nonlocal", "del",
    "in", "is", "not", "and", "or", "True", "False", "None",
  ]);

  const PY_BUILTIN_FUNCS = new Set([
    "print", "input", "len", "range", "enumerate", "zip", "map", "filter",
    "sorted", "reversed", "sum", "min", "max", "abs", "round", "pow",
    "divmod", "all", "any", "chr", "ord", "bin", "hex", "oct", "id",
    "type", "isinstance", "issubclass", "hasattr", "getattr", "setattr",
    "open", "format", "repr", "hash", "next", "iter", "callable", "eval",
    "exec", "slice", "super", "property", "staticmethod", "classmethod",
    "isqrt", "gcd", "lcm", "sqrt", "ceil", "floor", "factorial", "comb", "perm",
  ]);

  const PY_BUILTIN_TYPES = new Set([
    "int", "float", "str", "bool", "list", "dict", "set", "tuple",
    "frozenset", "bytes", "bytearray", "complex", "object", "Exception",
    "ValueError", "TypeError", "IndexError", "KeyError", "EOFError",
    "Counter", "deque", "defaultdict", "OrderedDict", "namedtuple",
    "sys", "math", "collections", "itertools", "heapq", "bisect", "re",
  ]);

  const JS_CONTROL_KEYWORDS = new Set([
    "if", "else", "for", "while", "do", "switch", "case", "default",
    "break", "continue", "return", "try", "catch", "finally", "throw",
    "import", "export", "from", "as", "await", "yield",
  ]);

  const JS_DECL_KEYWORDS = new Set([
    "const", "let", "var", "function", "class", "extends", "new",
    "async", "typeof", "instanceof", "in", "of", "delete", "void",
    "true", "false", "null", "undefined", "NaN", "Infinity", "this",
  ]);

  const JS_BUILTINS = new Set([
    "console", "Math", "Number", "String", "Boolean", "Array", "Object",
    "Set", "Map", "JSON", "Promise", "RegExp", "Error", "parseInt",
    "parseFloat", "isNaN", "isFinite", "require", "readline", "print",
  ]);

  // ==================== FALLBACK SYNTAX HIGHLIGHTER (VSCODE DARK+) ====================
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function highlightLineCode(line, language) {
    if (!line) return "";
    const isPy = language !== "javascript";
    let out = "";
    let i = 0;
    const n = line.length;
    let expectFuncOrClassName = false;

    while (i < n) {
      const ch = line[i];

      // Comments
      if (isPy && ch === "#") {
        out += `<span class="vsc-tk-comment">${escapeHtml(line.slice(i))}</span>`;
        break;
      }
      if (!isPy && ch === "/" && line[i + 1] === "/") {
        out += `<span class="vsc-tk-comment">${escapeHtml(line.slice(i))}</span>`;
        break;
      }

      // f-string / r-string / b-string prefix in Python
      if (
        isPy &&
        (ch === "f" || ch === "r" || ch === "b" || ch === "u" ||
          ch === "F" || ch === "R" || ch === "B") &&
        (line[i + 1] === '"' || line[i + 1] === "'")
      ) {
        out += `<span class="vsc-tk-storage">${ch}</span>`;
        i++;
        continue;
      }

      // Strings
      if (ch === '"' || ch === "'" || (!isPy && ch === "`")) {
        const quote = ch;
        let j = i + 1;
        while (j < n) {
          if (line[j] === "\\") {
            j += 2;
            continue;
          }
          if (line[j] === quote) {
            j++;
            break;
          }
          j++;
        }
        out += `<span class="vsc-tk-string">${escapeHtml(line.slice(i, j))}</span>`;
        i = j;
        expectFuncOrClassName = false;
        continue;
      }

      // Numbers
      if (/[0-9]/.test(ch)) {
        let j = i;
        while (j < n && /[0-9a-fA-FxXoObBeE_.]/.test(line[j])) j++;
        out += `<span class="vsc-tk-number">${escapeHtml(line.slice(i, j))}</span>`;
        i = j;
        expectFuncOrClassName = false;
        continue;
      }

      // Identifiers & Keywords
      if (/[A-Za-z_$]/.test(ch)) {
        let j = i + 1;
        while (j < n && /[A-Za-z0-9_$]/.test(line[j])) j++;
        const word = line.slice(i, j);
        // Look ahead to check if function call
        let k = j;
        while (k < n && line[k] === " ") k++;
        const followedByParen = line[k] === "(";

        let cls = "";
        if (expectFuncOrClassName) {
          cls = "vsc-tk-fn";
          expectFuncOrClassName = false;
        } else if (isPy) {
          if (PY_CONTROL_KEYWORDS.has(word)) cls = "vsc-tk-ctrl";
          else if (PY_DECL_KEYWORDS.has(word)) {
            cls = "vsc-tk-kw";
            if (word === "def" || word === "class") expectFuncOrClassName = true;
          } else if (PY_BUILTIN_FUNCS.has(word)) cls = "vsc-tk-fn";
          else if (PY_BUILTIN_TYPES.has(word)) cls = "vsc-tk-type";
          else if (word === "self" || word === "cls" || word === "__name__" || word === "__main__") {
            cls = "vsc-tk-var";
          } else if (followedByParen) cls = "vsc-tk-fn";
        } else {
          if (JS_CONTROL_KEYWORDS.has(word)) cls = "vsc-tk-ctrl";
          else if (JS_DECL_KEYWORDS.has(word)) {
            cls = "vsc-tk-kw";
            if (word === "function" || word === "class") expectFuncOrClassName = true;
          } else if (JS_BUILTINS.has(word)) cls = "vsc-tk-type";
          else if (followedByParen) cls = "vsc-tk-fn";
        }

        out += cls
          ? `<span class="${cls}">${escapeHtml(word)}</span>`
          : escapeHtml(word);
        i = j;
        continue;
      }

      // Decorators in Python
      if (isPy && ch === "@") {
        let j = i + 1;
        while (j < n && /[A-Za-z0-9_.]/.test(line[j])) j++;
        out += `<span class="vsc-tk-type">${escapeHtml(line.slice(i, j))}</span>`;
        i = j;
        continue;
      }

      // Brackets
      if ("()[]{}".includes(ch)) {
        out += `<span class="vsc-tk-bracket">${escapeHtml(ch)}</span>`;
        i++;
        continue;
      }

      // Operators
      if ("+-*/%=<>!&|^~:".includes(ch)) {
        out += `<span class="vsc-tk-op">${escapeHtml(ch)}</span>`;
        i++;
        continue;
      }

      out += escapeHtml(ch);
      i++;
    }

    return out;
  }

  function highlightCodeHtml(code, language) {
    const lines = String(code || "").split("\n");
    return lines.map((l) => highlightLineCode(l, language) || " ").join("\n") + "\n";
  }

  // ==================== CUSTOM MONACO SETUP (VSCODE DARK+ & INTELLISENSE) ====================
  function configureMonacoVsCode(monaco) {
    if (monacoConfigured) return;
    monacoConfigured = true;

    // 1. Authentic VS Code Dark+ Theme
    monaco.editor.defineTheme("uet-vscode-dark", {
      base: "vs-dark",
      inherit: true,
      rules: [
        { token: "keyword.control", foreground: "C586C0" },
        { token: "keyword", foreground: "569CD6" },
        { token: "keyword.flow", foreground: "C586C0" },
        { token: "storage", foreground: "569CD6" },
        { token: "constant.language", foreground: "569CD6" },
        { token: "support.function", foreground: "DCDCAA" },
        { token: "entity.name.function", foreground: "DCDCAA" },
        { token: "support.type", foreground: "4EC9B0" },
        { token: "type.identifier", foreground: "4EC9B0" },
        { token: "variable.predefined", foreground: "9CDCFE" },
        { token: "identifier", foreground: "9CDCFE" },
        { token: "string", foreground: "CE9178" },
        { token: "string.escape", foreground: "D7BA7D" },
        { token: "number", foreground: "B5CEA8" },
        { token: "comment", foreground: "6A9955", fontStyle: "italic" },
        { token: "operator", foreground: "D4D4D4" },
        { token: "delimiter", foreground: "D4D4D4" },
      ],
      colors: {
        "editor.background": "#11131B",
        "editor.foreground": "#E2E1ED",
        "editorLineNumber.foreground": "#6E7185",
        "editorLineNumber.activeForeground": "#C4C5D7",
        "editor.lineHighlightBackground": "#1A1C28",
        "editor.selectionBackground": "#273A69",
        "editorCursor.foreground": "#E2E1ED",
        "editorIndentGuide.background": "#252836",
        "editorIndentGuide.activeBackground": "#4A4E66",
        "editorBracketMatch.background": "#B7C4FF1F",
        "editorBracketMatch.border": "#8E90A0",
        "editorSuggestWidget.background": "#1E1F27",
        "editorSuggestWidget.border": "#343746",
        "editorSuggestWidget.selectedBackground": "#283558",
      },
    });

    // 2. Enhanced Python Monarch Grammar with full built-in coloring!
    const applyCustomPythonTokens = () => {
      monaco.languages.setMonarchTokensProvider("python", {
        defaultToken: "",
        tokenPostfix: ".python",
        controlKeywords: Array.from(PY_CONTROL_KEYWORDS),
        declKeywords: Array.from(PY_DECL_KEYWORDS),
        builtinFuncs: Array.from(PY_BUILTIN_FUNCS),
        builtinTypes: Array.from(PY_BUILTIN_TYPES),
        predefined: ["self", "cls", "__name__", "__main__", "__file__", "__init__"],
        brackets: [
          { open: "{", close: "}", token: "delimiter.curly" },
          { open: "[", close: "]", token: "delimiter.bracket" },
          { open: "(", close: ")", token: "delimiter.parenthesis" },
        ],
        tokenizer: {
          root: [
            { include: "@whitespace" },
            { include: "@numbers" },
            { include: "@strings" },
            [/[,:;]/, "delimiter"],
            [/[{}\[\]()]/, "@brackets"],
            [/@[a-zA-Z_]\w*(?:\.[a-zA-Z_]\w*)*/, "support.type"],
            [/(def|class)(\s+)([a-zA-Z_]\w*)/, ["keyword", "", "entity.name.function"]],
            [
              /[a-zA-Z_]\w*/,
              {
                cases: {
                  "@controlKeywords": "keyword.control",
                  "@declKeywords": "keyword",
                  "@builtinFuncs": "support.function",
                  "@builtinTypes": "support.type",
                  "@predefined": "variable.predefined",
                  "@default": "identifier",
                },
              },
            ],
            [/[+\-*/%&|^~<>!=]=?|\*\*=?|\/\/=?/, "operator"],
          ],
          whitespace: [
            [/\s+/, "white"],
            [/(^#.*$)/, "comment"],
            [/#.*$/, "comment"],
          ],
          numbers: [
            [/-?0x([abcdef]|[ABCDEF]|\d)+[lL]?/, "number"],
            [/-?0b([01])+[lL]?/, "number"],
            [/-?0o([0-7])+[lL]?/, "number"],
            [/-?(\d*\.\d+|\d+\.?\d*)([eE][+-]?\d+)?[jJ]?/, "number"],
          ],
          strings: [
            [/([fFrRbBuU]{1,2})?"""/, "string", "@tripleDbl"],
            [/([fFrRbBuU]{1,2})?'''/, "string", "@tripleSgl"],
            [/([fFrRbBuU]{1,2})?"/, "string", "@dblString"],
            [/([fFrRbBuU]{1,2})?'/, "string", "@sglString"],
          ],
          tripleDbl: [
            [/\\./, "string.escape"],
            [/"""/, "string", "@pop"],
            [/./, "string"],
          ],
          tripleSgl: [
            [/\\./, "string.escape"],
            [/'''/, "string", "@pop"],
            [/./, "string"],
          ],
          dblString: [
            [/[^\\"]+/, "string"],
            [/\\./, "string.escape"],
            [/"/, "string", "@pop"],
          ],
          sglString: [
            [/[^\\']+/, "string"],
            [/\\./, "string.escape"],
            [/'/, "string", "@pop"],
          ],
        },
      });
    };

    applyCustomPythonTokens();
    monaco.languages.onLanguage("python", () => {
      setTimeout(applyCustomPythonTokens, 0);
    });

    // 3. VS Code Pylance-style Completion Provider (Built-ins + Methods + Snippets)
    const PY_COMPLETIONS = [
      { label: "print", insertText: "print(${1:value})", detail: "Built-in function • In ra stdout", kind: "Function" },
      { label: "input", insertText: "input(${1:})", detail: "Built-in function • Đọc 1 dòng stdin", kind: "Function" },
      { label: "len", insertText: "len(${1:obj})", detail: "Built-in function • Độ dài", kind: "Function" },
      { label: "range", insertText: "range(${1:n})", detail: "Built-in • Dãy số nguyên 0..n-1", kind: "Function" },
      { label: "sorted", insertText: "sorted(${1:iterable})", detail: "Built-in • Sắp xếp tạo list mới", kind: "Function" },
      { label: "enumerate", insertText: "enumerate(${1:iterable})", detail: "Built-in • Lặp kèm chỉ số (i, val)", kind: "Function" },
      { label: "zip", insertText: "zip(${1:a}, ${2:b})", detail: "Built-in • Ghép từng cặp phần tử", kind: "Function" },
      { label: "map", insertText: "map(${1:int}, ${2:iterable})", detail: "Built-in • Áp dụng hàm lên từng phần tử", kind: "Function" },
      { label: "list", insertText: "list(${1:})", detail: "Built-in type • Danh sách", kind: "Class" },
      { label: "set", insertText: "set(${1:})", detail: "Built-in type • Tập hợp không trùng", kind: "Class" },
      { label: "dict", insertText: "dict(${1:})", detail: "Built-in type • Từ điển (Map)", kind: "Class" },
      { label: "tuple", insertText: "tuple(${1:})", detail: "Built-in type • Bộ bất biến", kind: "Class" },
      { label: "int", insertText: "int(${1:x})", detail: "Built-in type • Số nguyên", kind: "Class" },
      { label: "str", insertText: "str(${1:x})", detail: "Built-in type • Chuỗi ký tự", kind: "Class" },
      { label: "sum", insertText: "sum(${1:iterable})", detail: "Built-in • Tính tổng", kind: "Function" },
      { label: "min", insertText: "min(${1:iterable})", detail: "Built-in • Giá trị nhỏ nhất", kind: "Function" },
      { label: "max", insertText: "max(${1:iterable})", detail: "Built-in • Giá trị lớn nhất", kind: "Function" },
      { label: "abs", insertText: "abs(${1:x})", detail: "Built-in • Giá trị tuyệt đối", kind: "Function" },
      { label: "all", insertText: "all(${1:iterable})", detail: "Built-in • Kiểm tra mọi phần tử đều True", kind: "Function" },
      { label: "any", insertText: "any(${1:iterable})", detail: "Built-in • Kiểm tra có ít nhất 1 True", kind: "Function" },
      { label: "Counter", insertText: "Counter(${1:iterable})", detail: "from collections import Counter • Đếm tần suất", kind: "Class" },
      { label: "deque", insertText: "deque(${1:[]})", detail: "from collections import deque • Hàng đợi 2 đầu BFS", kind: "Class" },
      { label: "defaultdict", insertText: "defaultdict(${1:int})", detail: "from collections import defaultdict", kind: "Class" },
      { label: "isqrt", insertText: "math.isqrt(${1:n})", detail: "math.isqrt • Căn bậc 2 nguyên chính xác", kind: "Function" },
      { label: "sys.stdin.read", insertText: "sys.stdin.read().split()", detail: "Đọc toàn bộ token đầu vào nhanh (CP)", kind: "Snippet" },
      { label: "fori", insertText: "for ${1:i} in range(${2:n}):\n    ${3:pass}", detail: "Snippet • Vòng lặp for i in range(n)", kind: "Snippet" },
      { label: "readmatrix", insertText: "n, m = map(int, input().split())\na = [list(map(int, input().split())) for _ in range(n)]", detail: "Snippet • Đọc ma trận N×M chuẩn", kind: "Snippet" },
      { label: "def", insertText: "def ${1:solve}(${2:}):\n    ${3:pass}", detail: "Snippet • Định nghĩa hàm", kind: "Snippet" },
      { label: "True", insertText: "True", detail: "Boolean constant", kind: "Keyword" },
      { label: "False", insertText: "False", detail: "Boolean constant", kind: "Keyword" },
      { label: "None", insertText: "None", detail: "Null constant", kind: "Keyword" },
    ];

    const PY_DOT_METHODS = {
      sys: [
        { label: "stdin.read().split()", insertText: "stdin.read().split()", detail: "Đọc toàn bộ dữ liệu stdin thành list chuỗi" },
        { label: "exit(0)", insertText: "exit(0)", detail: "Kết thúc chương trình" },
      ],
      math: [
        { label: "isqrt(n)", insertText: "isqrt(${1:n})", detail: "Căn bậc hai phần nguyên" },
        { label: "gcd(a, b)", insertText: "gcd(${1:a}, ${2:b})", detail: "Ước chung lớn nhất" },
        { label: "lcm(a, b)", insertText: "lcm(${1:a}, ${2:b})", detail: "Bội chung nhỏ nhất" },
        { label: "sqrt(x)", insertText: "sqrt(${1:x})", detail: "Căn bậc hai số thực" },
        { label: "inf", insertText: "inf", detail: "Vô cực dương" },
      ],
      collections: [
        { label: "Counter", insertText: "Counter(${1:})", detail: "Đếm tần suất xuất hiện" },
        { label: "deque", insertText: "deque(${1:})", detail: "Hàng đợi 2 đầu O(1)" },
        { label: "defaultdict", insertText: "defaultdict(${1:int})", detail: "Dict tự khởi tạo giá trị mặc định" },
      ],
      _common: [
        { label: "append(x)", insertText: "append(${1:x})", detail: "list • Thêm phần tử vào cuối" },
        { label: "sort()", insertText: "sort()", detail: "list • Sắp xếp tại chỗ" },
        { label: "reverse()", insertText: "reverse()", detail: "list • Đảo ngược tại chỗ" },
        { label: "split()", insertText: "split()", detail: "str • Tách chuỗi theo khoảng trắng" },
        { label: "join(iterable)", insertText: "join(${1:iterable})", detail: "str • Nối các chuỗi" },
        { label: "strip()", insertText: "strip()", detail: "str • Cắt khoảng trắng hai đầu" },
        { label: "add(x)", insertText: "add(${1:x})", detail: "set • Thêm phần tử vào tập" },
        { label: "remove(x)", insertText: "remove(${1:x})", detail: "set/list • Xóa phần tử" },
        { label: "discard(x)", insertText: "discard(${1:x})", detail: "set • Xóa an toàn (không lỗi nếu thiếu)" },
        { label: "get(key, default)", insertText: "get(${1:key}, ${2:0})", detail: "dict • Lấy giá trị kèm mặc định" },
        { label: "items()", insertText: "items()", detail: "dict • Lặp cặp (key, value)" },
        { label: "keys()", insertText: "keys()", detail: "dict • Tập các khóa" },
        { label: "values()", insertText: "values()", detail: "dict • Tập các giá trị" },
        { label: "popleft()", insertText: "popleft()", detail: "deque • Lấy phần tử đầu hàng đợi O(1)" },
        { label: "pop()", insertText: "pop()", detail: "list/set/deque • Lấy phần tử cuối" },
      ],
    };

    monaco.languages.registerCompletionItemProvider("python", {
      triggerCharacters: ["."],
      provideCompletionItems(model, position) {
        const lineUntil = model.getValueInRange({
          startLineNumber: position.lineNumber,
          startColumn: 1,
          endLineNumber: position.lineNumber,
          endColumn: position.column,
        });

        const word = model.getWordUntilPosition(position);
        const range = {
          startLineNumber: position.lineNumber,
          endLineNumber: position.lineNumber,
          startColumn: word.startColumn,
          endColumn: word.endColumn,
        };

        const dotMatch = /([A-Za-z_]\w*)\.\w*$/.exec(lineUntil);
        if (dotMatch) {
          const obj = dotMatch[1];
          const list = PY_DOT_METHODS[obj] || PY_DOT_METHODS._common;
          return {
            suggestions: list.map((it) => ({
              label: it.label,
              kind: monaco.languages.CompletionItemKind.Method,
              insertText: it.insertText,
              insertTextRules:
                monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              documentation: it.detail,
              detail: it.detail,
              range,
            })),
          };
        }

        return {
          suggestions: PY_COMPLETIONS.map((it) => ({
            label: it.label,
            kind:
              monaco.languages.CompletionItemKind[it.kind] ||
              monaco.languages.CompletionItemKind.Function,
            insertText: it.insertText,
            insertTextRules:
              monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
            documentation: it.detail,
            detail: it.detail,
            range,
          })),
        };
      },
    });
  }

  function loadMonacoAmd() {
    if (monacoReady && window.monaco) {
      return Promise.resolve(window.monaco);
    }
    if (monacoLoadPromise) return monacoLoadPromise;

    monacoLoadPromise = new Promise((resolve, reject) => {
      // Configure cross-origin Worker wrapper cleanly
      window.MonacoEnvironment = {
        getWorkerUrl: function () {
          const baseRoot = MONACO_VS_BASE.replace(/\/vs$/, "");
          const script =
            `self.MonacoEnvironment = { baseUrl: '${baseRoot}/' }; ` +
            `importScripts('${MONACO_VS_BASE}/base/worker/workerMain.js');`;
          return (
            "data:text/javascript;charset=utf-8," + encodeURIComponent(script)
          );
        },
      };

      const startRequire = () => {
        if (!window.require || typeof window.require.config !== "function") {
          reject(new Error("Monaco loader unavailable"));
          return;
        }
        window.require.config({ paths: { vs: MONACO_VS_BASE } });
        window.require(
          ["vs/editor/editor.main"],
          () => {
            if (window.monaco) {
              window.require(
                ["vs/basic-languages/python/python", "vs/basic-languages/javascript/javascript"],
                () => {
                  monacoReady = true;
                  configureMonacoVsCode(window.monaco);
                  resolve(window.monaco);
                },
                () => {
                  monacoReady = true;
                  configureMonacoVsCode(window.monaco);
                  resolve(window.monaco);
                }
              );
            } else {
              reject(new Error("Monaco failed to initialize"));
            }
          },
          (err) => reject(err || new Error("Failed loading vs/editor/editor.main"))
        );
      };

      if (window.monaco && window.monaco.editor) {
        monacoReady = true;
        configureMonacoVsCode(window.monaco);
        resolve(window.monaco);
        return;
      }

      if (window.require && typeof window.require.config === "function") {
        startRequire();
        return;
      }

      const scriptEl = document.createElement("script");
      scriptEl.src = `${MONACO_VS_BASE}/loader.js`;
      scriptEl.async = true;
      scriptEl.onload = startRequire;
      scriptEl.onerror = () =>
        reject(new Error("Không thể tải Monaco CDN loader.js"));
      document.head.appendChild(scriptEl);
    });

    return monacoLoadPromise;
  }

  // ==================== UNIFIED VSCODE EDITOR ADAPTER ====================
  function createVsCodeEditor(options) {
    const {
      container,
      initialCode = "",
      language = "python",
      fontSize = 14,
      minimap = false,
      onChange,
      onCursorChange,
      onRunShortcut,
      onSubmitShortcut,
      onEngineChange,
    } = options;

    let destroyed = false;
    let currentCode = String(initialCode || "");
    let currentLang = language === "javascript" ? "javascript" : "python";
    let currentFontSize = fontSize;
    let currentMinimap = Boolean(minimap);
    let monacoEditor = null;
    let fallbackDom = null;
    let engineKind = "fallback"; // "fallback" | "monaco"

    function emitCursor(ln, col) {
      if (typeof onCursorChange === "function") onCursorChange(ln, col);
    }

    function emitChange(val) {
      currentCode = val;
      if (typeof onChange === "function") onChange(val);
    }

    // ---- 1. Render Instant VS Code Highlighted Fallback First ----
    function mountFallback() {
      container.innerHTML = `
        <div class="vsc-fallback-wrap" id="vscFallbackWrap">
          <pre id="codeLineGutter" class="vsc-line-gutter" aria-hidden="true">1</pre>
          <div class="vsc-fallback-stage">
            <pre id="vscHighlightPre" class="vsc-highlight-pre" aria-hidden="true"><code></code></pre>
            <textarea
              id="codeEditorTextarea"
              class="vsc-transparent-ta"
              spellcheck="false"
              autocapitalize="off"
              autocomplete="off"
              autocorrect="off"
              placeholder="# Nhập code giải bài toán tại đây..."
            ></textarea>
          </div>
        </div>
      `;

      const wrap = container.querySelector("#vscFallbackWrap");
      const gutter = container.querySelector("#codeLineGutter");
      const pre = container.querySelector("#vscHighlightPre");
      const codeEl = pre.querySelector("code");
      const ta = container.querySelector("#codeEditorTextarea");

      ta.value = currentCode;
      applyFallbackFontSize();

      function syncVisuals() {
        const val = ta.value;
        codeEl.innerHTML = highlightCodeHtml(val, currentLang);
        const lines = Math.max(1, val.split("\n").length);
        const nums = [];
        for (let i = 1; i <= lines; i++) nums.push(i);
        gutter.textContent = nums.join("\n");
        syncScroll();
      }

      function syncScroll() {
        gutter.scrollTop = ta.scrollTop;
        pre.scrollTop = ta.scrollTop;
        pre.scrollLeft = ta.scrollLeft;
      }

      function updateCursor() {
        const upto = ta.value.slice(0, ta.selectionStart || 0);
        const lines = upto.split("\n");
        emitCursor(lines.length, lines[lines.length - 1].length + 1);
      }

      function applyFallbackFontSize() {
        const px = `${currentFontSize}px`;
        gutter.style.fontSize = px;
        pre.style.fontSize = px;
        ta.style.fontSize = px;
      }

      ta.addEventListener("scroll", syncScroll);
      ta.addEventListener("click", updateCursor);
      ta.addEventListener("keyup", updateCursor);
      ta.addEventListener("input", () => {
        syncVisuals();
        updateCursor();
        emitChange(ta.value);
      });

      const PAIRS = { "(": ")", "[": "]", "{": "}", '"': '"', "'": "'" };
      ta.addEventListener("keydown", (e) => {
        // Run / Submit
        if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
          e.preventDefault();
          if (e.shiftKey && onSubmitShortcut) onSubmitShortcut();
          else if (!e.shiftKey && onRunShortcut) onRunShortcut();
          return;
        }

        // Ctrl+/ Toggle comment
        if ((e.ctrlKey || e.metaKey) && e.key === "/") {
          e.preventDefault();
          const cmPrefix = currentLang === "javascript" ? "// " : "# ";
          const start = ta.selectionStart;
          const end = ta.selectionEnd;
          const val = ta.value;
          const lStart = val.lastIndexOf("\n", start - 1) + 1;
          let lEnd = val.indexOf("\n", end);
          if (lEnd === -1) lEnd = val.length;
          const block = val.slice(lStart, lEnd).split("\n");
          const allCommented = block.every((l) => l.trimStart().startsWith(cmPrefix.trim()));
          const updated = block
            .map((l) =>
              allCommented
                ? l.replace(currentLang === "javascript" ? /^(\s*)\/\/\s?/ : /^(\s*)#\s?/, "$1")
                : cmPrefix + l
            )
            .join("\n");
          ta.value = val.slice(0, lStart) + updated + val.slice(lEnd);
          ta.selectionStart = lStart;
          ta.selectionEnd = lStart + updated.length;
          syncVisuals();
          emitChange(ta.value);
          return;
        }

        // Auto-closing brackets/quotes
        if (PAIRS[e.key] && !e.ctrlKey && !e.metaKey && !e.altKey) {
          const s = ta.selectionStart;
          const en = ta.selectionEnd;
          if (s === en) {
            e.preventDefault();
            const val = ta.value;
            ta.value = val.slice(0, s) + e.key + PAIRS[e.key] + val.slice(en);
            ta.selectionStart = ta.selectionEnd = s + 1;
            syncVisuals();
            updateCursor();
            emitChange(ta.value);
            return;
          }
        }

        // Tab / Shift+Tab (4 spaces)
        if (e.key === "Tab") {
          e.preventDefault();
          const start = ta.selectionStart;
          const end = ta.selectionEnd;
          const val = ta.value;
          if (e.shiftKey) {
            const ls = val.lastIndexOf("\n", start - 1) + 1;
            const pref = val.slice(ls, ls + 4);
            let rm = 0;
            while (rm < pref.length && pref[rm] === " ") rm++;
            if (rm > 0) {
              ta.value = val.slice(0, ls) + val.slice(ls + rm);
              ta.selectionStart = Math.max(ls, start - rm);
              ta.selectionEnd = Math.max(ls, end - rm);
              syncVisuals();
              updateCursor();
              emitChange(ta.value);
            }
          } else {
            ta.value = val.slice(0, start) + "    " + val.slice(end);
            ta.selectionStart = ta.selectionEnd = start + 4;
            syncVisuals();
            updateCursor();
            emitChange(ta.value);
          }
          return;
        }

        // Auto-indent on Enter
        if (e.key === "Enter") {
          const start = ta.selectionStart;
          const end = ta.selectionEnd;
          const val = ta.value;
          const ls = val.lastIndexOf("\n", start - 1) + 1;
          const line = val.slice(ls, start);
          const m = /^([ \t]*)/.exec(line);
          let indent = m ? m[1] : "";
          const tr = line.trimEnd();
          if (tr.endsWith(":") || tr.endsWith("{")) indent += "    ";
          e.preventDefault();
          ta.value = val.slice(0, start) + "\n" + indent + val.slice(end);
          ta.selectionStart = ta.selectionEnd = start + 1 + indent.length;
          syncVisuals();
          updateCursor();
          emitChange(ta.value);
        }
      });

      syncVisuals();
      updateCursor();
      fallbackDom = { wrap, ta, applyFallbackFontSize, syncVisuals };
    }

    // ---- 2. Upgrade to Real Monaco Editor (VS Code Core) ----
    function upgradeToMonaco(monaco) {
      if (destroyed) return;
      let savedPos = { lineNumber: 1, column: 1 };
      let latestVal = currentCode;
      if (fallbackDom && fallbackDom.ta) {
        latestVal = fallbackDom.ta.value;
        const upto = latestVal.slice(0, fallbackDom.ta.selectionStart || 0);
        const lines = upto.split("\n");
        savedPos = {
          lineNumber: lines.length,
          column: lines[lines.length - 1].length + 1,
        };
      }

      container.innerHTML = "";
      fallbackDom = null;
      engineKind = "monaco";

      monacoEditor = monaco.editor.create(container, {
        value: latestVal,
        language: currentLang,
        theme: "uet-vscode-dark",
        automaticLayout: true,
        fontSize: currentFontSize,
        fontFamily: "'Source Code Pro', 'JetBrains Mono', 'Cascadia Code', Consolas, monospace",
        fontLigatures: true,
        tabSize: 4,
        insertSpaces: true,
        minimap: { enabled: currentMinimap },
        scrollBeyondLastLine: false,
        smoothScrolling: false,
        cursorBlinking: "blink",
        cursorSmoothCaretAnimation: "off",
        bracketPairColorization: { enabled: true },
        autoClosingBrackets: "always",
        autoClosingQuotes: "always",
        formatOnType: true,
        suggestOnTriggerCharacters: true,
        quickSuggestions: { other: true, comments: false, strings: false },
        snippetSuggestions: "top",
        padding: { top: 12, bottom: 12 },
        renderLineHighlight: "all",
        wordWrap: "off",
      });

      monacoEditor.setPosition(savedPos);
      emitCursor(savedPos.lineNumber, savedPos.column);

      monacoEditor.onDidChangeModelContent(() => {
        if (destroyed || !monacoEditor) return;
        emitChange(monacoEditor.getValue());
      });

      monacoEditor.onDidChangeCursorPosition((ev) => {
        if (destroyed || !ev || !ev.position) return;
        emitCursor(ev.position.lineNumber, ev.position.column);
      });

      monacoEditor.addCommand(
        monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter,
        () => {
          if (typeof onRunShortcut === "function") onRunShortcut();
        }
      );

      monacoEditor.addCommand(
        monaco.KeyMod.CtrlCmd | monaco.KeyMod.Shift | monaco.KeyCode.Enter,
        () => {
          if (typeof onSubmitShortcut === "function") onSubmitShortcut();
        }
      );

      if (typeof onEngineChange === "function") {
        onEngineChange("monaco");
      }
    }

    // Mount fallback immediately so editor is 0ms responsive, then load Monaco
    mountFallback();
    if (typeof onEngineChange === "function") onEngineChange("loading");

    loadMonacoAmd()
      .then((monaco) => {
        upgradeToMonaco(monaco);
      })
      .catch(() => {
        engineKind = "fallback";
        if (typeof onEngineChange === "function") onEngineChange("fallback");
      });

    return {
      getValue() {
        if (monacoEditor) return monacoEditor.getValue();
        if (fallbackDom && fallbackDom.ta) return fallbackDom.ta.value;
        return currentCode;
      },
      setValue(codeStr) {
        currentCode = String(codeStr || "");
        if (monacoEditor) {
          monacoEditor.setValue(currentCode);
        } else if (fallbackDom && fallbackDom.ta) {
          fallbackDom.ta.value = currentCode;
          fallbackDom.syncVisuals();
        }
      },
      insertSnippet(snippetText) {
        const text = String(snippetText || "");
        if (monacoEditor && window.monaco) {
          const sel = monacoEditor.getSelection();
          monacoEditor.executeEdits("snippet", [
            { range: sel, text, forceMoveMarkers: true },
          ]);
          monacoEditor.focus();
        } else if (fallbackDom && fallbackDom.ta) {
          const ta = fallbackDom.ta;
          const s = ta.selectionStart;
          const en = ta.selectionEnd;
          ta.value = ta.value.slice(0, s) + text + ta.value.slice(en);
          ta.selectionStart = ta.selectionEnd = s + text.length;
          fallbackDom.syncVisuals();
          emitChange(ta.value);
          ta.focus();
        }
      },
      setLanguage(newLang) {
        currentLang = newLang === "javascript" ? "javascript" : "python";
        if (monacoEditor && window.monaco) {
          const model = monacoEditor.getModel();
          if (model) window.monaco.editor.setModelLanguage(model, currentLang);
        } else if (fallbackDom) {
          fallbackDom.syncVisuals();
        }
      },
      setFontSize(px) {
        currentFontSize = Math.max(11, Math.min(22, Number(px) || 14));
        if (monacoEditor) {
          monacoEditor.updateOptions({ fontSize: currentFontSize });
        } else if (fallbackDom) {
          fallbackDom.applyFallbackFontSize();
        }
      },
      setMinimap(enabled) {
        currentMinimap = Boolean(enabled);
        if (monacoEditor) {
          monacoEditor.updateOptions({ minimap: { enabled: currentMinimap } });
        }
      },
      triggerFind() {
        if (monacoEditor) {
          monacoEditor.trigger("toolbar", "actions.find", null);
        }
      },
      triggerSuggest() {
        if (monacoEditor) {
          monacoEditor.trigger("toolbar", "editor.action.triggerSuggest", null);
        }
      },
      layout() {
        if (monacoEditor) monacoEditor.layout();
      },
      getEngine() {
        return engineKind;
      },
      dispose() {
        destroyed = true;
        if (monacoEditor) {
          monacoEditor.dispose();
          monacoEditor = null;
        }
        fallbackDom = null;
      },
    };
  }

  window.UET_VSCODE = {
    createEditor: createVsCodeEditor,
    highlightCodeHtml,
    preload: loadMonacoAmd,
  };
})();
