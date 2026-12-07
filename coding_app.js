(function () {
  "use strict";

  const CODING_MODULES = {
    coding: {
      key: "coding",
      lessonNum: 1,
      lessonBadge: "Bài 01",
      lessonTitle: "Set Map & Mảng 1 Chiều",
      lessonDesc:
        "14 bài tập về tập hợp (Set), ánh xạ tần suất (Map/Dict) và kỹ thuật xử lý mảng 1 chiều.",
      topicsTag: "Set & Map • Mảng 1D",
      heading: "💻 Bài 1: Set Map & Mảng 1 Chiều",
      shortLabel: "Bài 1 (Set Map & Mảng 1D)",
      bannerTheme: "",
      problems: window.CODING_PROBLEMS || [],
    },
    "coding-2": {
      key: "coding-2",
      lessonNum: 2,
      lessonBadge: "Bài 02",
      lessonTitle: "Mảng 2 Chiều",
      lessonDesc:
        "25 bài tập ma trận, đường chéo, biến đổi mẫu, ma trận xoáy ốc, loang DFS/BFS và quy hoạch động lưới.",
      topicsTag: "Ma trận • DFS/BFS • DP",
      heading: "🧩 Bài 2: Mảng 2 Chiều",
      shortLabel: "Bài 2 (Mảng 2 Chiều)",
      bannerTheme: "theme-coding-2",
      problems: window.CODING2_PROBLEMS || [],
    },
  };

  const CODING_MODULE_ORDER = ["coding", "coding-2"];

  for (const cfg of Object.values(CODING_MODULES)) {
    cfg.probMap = new Map(cfg.problems.map((p) => [p.id, p]));
    cfg.activeProbId = null;
    cfg.filter = { status: "all", topic: "all", search: "" };
  }

  // DOM Elements
  const codingLessonsViewEl = document.getElementById("codingLessonsView");
  const codingListViewEl = document.getElementById("codingListView");
  const codingIdeViewEl = document.getElementById("codingIdeView");
  const backToLessonsBtnEl = document.getElementById("backToLessonsBtn");
  const codingBannerBoxEl = document.getElementById("codingBannerBox");
  const codingListHeadingEl = document.getElementById("codingListHeading");
  const codingListDescEl = document.getElementById("codingListDesc");
  const codingProgressPercentEl = document.getElementById("codingProgressPercent");
  const codingProgressBarTrackEl = document.getElementById("codingProgressBarTrack");
  const codingProgressBarFillEl = document.getElementById("codingProgressBarFill");
  const codingSearchInputEl = document.getElementById("codingSearchInput");
  const codingTopicSelectEl = document.getElementById("codingTopicSelect");
  const codingListMetaEl = document.getElementById("codingListMeta");
  const codingExerciseListEl = document.getElementById("codingExerciseList");
  const resetCodingBtnEl = document.getElementById("resetCodingBtn");

  // State: activeModule = null (Cấp 1: Danh sách các Bài) | "coding" | "coding-2"
  let activeModule = null;
  let rightSubTab = "desc"; // "desc" | "hint"
  let showStarterRefSol = false;

  // Per-problem transient IDE state keyed by `${moduleKey}:${id}`
  const ideSession = {};
  let draftSaveTimer = null;

  function getModConfig(modKey = activeModule) {
    return CODING_MODULES[modKey] || CODING_MODULES.coding;
  }

  // ==================== WEB WORKER JUDGE CONTROLLER ====================
  let judgeWorker = null;
  let pyRuntimeStatus = "idle"; // "idle" | "loading" | "ready" | "error"
  let pyRuntimeMsg = "Chưa khởi tạo";
  let currentJob = null;
  let jobCounter = 0;

  function ensureWorker(preloadPython = true) {
    if (!judgeWorker) {
      try {
        judgeWorker = new Worker("code_worker.js");
        judgeWorker.onmessage = handleWorkerMessage;
        judgeWorker.onerror = (err) => {
          if (currentJob) {
            const job = currentJob;
            clearTimeout(job.watchdogId);
            currentJob = null;
            job.resolve({
              ok: false,
              error:
                (err && err.message) ||
                "Lỗi thực thi trong Web Worker.",
            });
          }
        };
      } catch (e) {
        pyRuntimeStatus = "error";
        pyRuntimeMsg = "Trình duyệt không khởi tạo được Web Worker";
        updateRuntimeBadgeDom();
        return null;
      }
    }
    if (preloadPython && pyRuntimeStatus === "idle") {
      pyRuntimeStatus = "loading";
      pyRuntimeMsg = "Đang tải Python 3...";
      judgeWorker.postMessage({ type: "PRELOAD_PYTHON" });
      updateRuntimeBadgeDom();
    }
    return judgeWorker;
  }

  function startExecutionWatchdog(job, ms) {
    clearTimeout(job.watchdogId);
    job.watchdogId = setTimeout(() => {
      if (currentJob && currentJob.jobId === job.jobId) {
        currentJob = null;
        if (judgeWorker) {
          judgeWorker.terminate();
          judgeWorker = null;
        }
        pyRuntimeStatus = "idle";
        ensureWorker(job.language === "python");
        job.resolve({
          ok: true,
          tle: true,
          results: [
            {
              id: 1,
              isSample: true,
              verdict: "TLE",
              passed: false,
              stdout: "",
              stderr:
                "Time Limit Exceeded (Quá giới hạn thời gian thực thi > 5.0s). Hãy kiểm tra vòng lặp vô hạn hoặc tối ưu độ phức tạp thuật toán!",
              timeMs: ms,
            },
          ],
        });
      }
    }, ms);
  }

  function handleWorkerMessage(e) {
    const msg = e.data || {};
    if (msg.type === "RUNTIME_STATUS") {
      pyRuntimeStatus = msg.status;
      pyRuntimeMsg = msg.message || "";
      updateRuntimeBadgeDom();
      // Once Pyodide finishes downloading, tighten the active job watchdog to 5.5s for real execution!
      if (msg.status === "ready" && currentJob && currentJob.language === "python") {
        startExecutionWatchdog(currentJob, 5500);
      }
      return;
    }

    if (msg.type === "BATCH_RESULT" && currentJob && msg.jobId === currentJob.jobId) {
      const job = currentJob;
      clearTimeout(job.watchdogId);
      currentJob = null;
      job.resolve(msg);
    }
  }

  function executeBatchInWorker(language, code, tests) {
    const worker = ensureWorker(language === "python");
    if (!worker) {
      return Promise.resolve({
        ok: false,
        error: "Không thể khởi tạo bộ chấm code trong trình duyệt.",
      });
    }

    const jobId = ++jobCounter;
    return new Promise((resolve) => {
      const job = { jobId, language, resolve, watchdogId: null };
      currentJob = job;

      // If Python WASM is already warm (or running JS), enforce 5.5s TLE immediately;
      // if downloading Pyodide first time on slow Wi-Fi, allow 45s download window first.
      const initialTimeout =
        language === "javascript" || pyRuntimeStatus === "ready" ? 5500 : 45000;
      startExecutionWatchdog(job, initialTimeout);

      worker.postMessage({
        type: "EXECUTE_BATCH",
        jobId,
        language,
        code,
        tests,
      });
    });
  }

  // ==================== BRIDGE & HELPERS ====================
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getBridge() {
    return window.UET_APP_BRIDGE || null;
  }

  function getProbProgress(id, modKey = activeModule) {
    const b = getBridge();
    if (!b) {
      return { completed: false, validSubmissions: 0, savedCode: "", lang: "python" };
    }
    return b.getCodingItem(id, modKey);
  }

  function getIdeSession(prob, modKey = activeModule) {
    const skey = `${modKey}:${prob.id}`;
    if (!ideSession[skey]) {
      const sampleTc = prob.testCases.find((t) => t.isSample) || prob.testCases[0];
      ideSession[skey] = {
        customOpen: false,
        customStdin: sampleTc ? sampleTc.input : "",
        running: false,
        consoleResult: null,
      };
    }
    return ideSession[skey];
  }

  function getCurrentCode(prob, modKey = activeModule) {
    const prog = getProbProgress(prob.id, modKey);
    const lang = prog.lang === "javascript" ? "javascript" : "python";
    if (prog.savedCode && prog.savedCode.length > 0) {
      return prog.savedCode;
    }
    return lang === "javascript" ? prob.starterJs : prob.starterPython;
  }

  function saveDraftCode(probId, code, lang, syncCloud = false, modKey = activeModule) {
    const b = getBridge();
    if (!b) return;
    const prev = b.getCodingItem(probId, modKey);
    b.setCodingItem(
      probId,
      {
        completed: Boolean(prev.completed),
        validSubmissions: Number(prev.validSubmissions) || 0,
        completedAt: prev.completedAt || null,
        savedCode: code,
        lang: lang || prev.lang || "python",
      },
      syncCloud,
      modKey
    );
  }

  function getDiffClass(diff) {
    if (diff === "Dễ") return "easy";
    if (diff === "Khá" || diff === "Khó") return "hard";
    return "medium";
  }

  // ==================== TOPIC SELECT & LIST VIEW ====================
  function populateCodingTopics() {
    if (!codingTopicSelectEl) return;
    const cfg = getModConfig();
    const list = cfg.problems;
    const topics = [];
    for (const p of list) {
      if (!topics.includes(p.topic)) topics.push(p.topic);
    }
    let html = `<option value="all">Tất cả chủ đề (${list.length} bài)</option>`;
    for (const t of topics) {
      const cnt = list.filter((p) => p.topic === t).length;
      html += `<option value="${escapeHtml(t)}" ${cfg.filter.topic === t ? "selected" : ""}>Chủ đề: ${escapeHtml(t)} (${cnt} bài)</option>`;
    }
    codingTopicSelectEl.innerHTML = html;
  }

  function syncListFilterControls() {
    const cfg = getModConfig();
    if (codingSearchInputEl) codingSearchInputEl.value = cfg.filter.search || "";
    document.querySelectorAll("[data-code-status]").forEach((c) => {
      c.classList.toggle("active", (c.getAttribute("data-code-status") || "all") === cfg.filter.status);
    });
  }

  function renderCodingListRows() {
    if (!codingExerciseListEl) return;
    const cfg = getModConfig();
    const list = cfg.problems;

    if (codingBannerBoxEl) {
      codingBannerBoxEl.className = `progress-banner coding-banner ${cfg.bannerTheme || ""}`.trim();
    }
    if (codingListHeadingEl) codingListHeadingEl.textContent = cfg.heading;
    if (codingListDescEl) {
      codingListDescEl.innerHTML = `Bấm vào bài tập <strong>${escapeHtml(cfg.shortLabel)}</strong> để mở trình viết code &amp; chấm tự động theo bộ Test Cases. Nộp chưa đúng (WA / RE / CE / TLE) <strong>không tính</strong> lượt nộp. Vượt qua đủ test cases mới đánh dấu <span class="inline-green-badge">✓ hoàn thành</span>.`;
    }
    if (resetCodingBtnEl) {
      resetCodingBtnEl.textContent = `Đặt lại ${cfg.key === "coding-2" ? "Bài 2" : "Bài 1"}`;
    }

    let doneCount = 0;
    for (const p of list) {
      if (getProbProgress(p.id, cfg.key).completed) doneCount++;
    }
    const total = list.length;
    const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;

    if (codingProgressPercentEl) codingProgressPercentEl.textContent = `${pct}%`;
    if (codingProgressBarFillEl) codingProgressBarFillEl.style.width = `${pct}%`;
    if (codingProgressBarTrackEl) {
      codingProgressBarTrackEl.setAttribute("aria-valuemax", String(total));
      codingProgressBarTrackEl.setAttribute("aria-valuenow", String(doneCount));
    }

    const q = cfg.filter.search.trim().toLowerCase();
    const filtered = list.filter((p) => {
      const prog = getProbProgress(p.id, cfg.key);
      if (cfg.filter.status === "done" && !prog.completed) return false;
      if (cfg.filter.status === "todo" && prog.completed) return false;
      if (cfg.filter.topic !== "all" && p.topic !== cfg.filter.topic) return false;
      if (q) {
        const hay = `${p.id} ${p.code} ${p.title} ${p.topic}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (codingListMetaEl) {
      codingListMetaEl.textContent = `Hiển thị ${filtered.length} / ${total} bài tập viết code • Đã hoàn thành (AC): ${doneCount} bài`;
    }

    if (filtered.length === 0) {
      codingExerciseListEl.innerHTML = `
        <div class="empty-state">
          Không tìm thấy bài tập viết code nào khớp với bộ lọc hiện tại.
        </div>
      `;
      return;
    }

    codingExerciseListEl.innerHTML = filtered
      .map((p) => {
        const prog = getProbProgress(p.id, cfg.key);
        const done = Boolean(prog.completed);
        const subs = Number(prog.validSubmissions) || 0;
        const numStr = String(p.id).padStart(2, "0");

        return `
          <div
            class="exercise-row ${done ? "is-completed" : ""}"
            role="listitem"
            tabindex="0"
            data-open-code-id="${p.id}"
          >
            <div class="check-box" aria-hidden="true">
              <svg viewBox="0 0 20 20" fill="none">
                <path d="M4.5 10.5L8.2 14.2L15.5 6.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>

            <div class="exercise-main">
              <span class="exercise-num">Bài ${numStr} • ${escapeHtml(p.code)}</span>
              <span class="exercise-title-text">${escapeHtml(p.title)}</span>
            </div>

            <div class="exercise-right">
              <span class="diff-tag ${getDiffClass(p.difficulty)}">${escapeHtml(p.difficulty)}</span>
              <span class="tag-section">${escapeHtml(p.topic)}</span>
              ${
                subs > 0
                  ? `<span class="tag-submissions" title="Số lần nộp Accepted">✓ ${subs} lần AC</span>`
                  : ""
              }
              <span class="open-action-hint">${done ? "✓ Đã hoàn thành" : "Viết code →"}</span>
            </div>
          </div>
        `;
      })
      .join("");
  }

  // ==================== SPLIT-SCREEN IDE VIEW ====================
  function updateRuntimeBadgeDom() {
    const el = document.getElementById("pyRuntimeBadge");
    if (!el) return;
    if (pyRuntimeStatus === "ready") {
      el.className = "runtime-badge ready";
      el.textContent = "● Python 3 sẵn sàng";
    } else if (pyRuntimeStatus === "loading") {
      el.className = "runtime-badge loading";
      el.textContent = "⏳ Đang nạp Python 3...";
    } else if (pyRuntimeStatus === "error") {
      el.className = "runtime-badge";
      el.textContent = "⚠️ Lỗi tải runtime (Bấm Chạy để thử lại)";
    } else {
      el.className = "runtime-badge";
      el.textContent = "Python 3.11 (WASM)";
    }
  }

  function updateLineNumbers() {
    const ta = document.getElementById("codeEditorTextarea");
    const gutter = document.getElementById("codeLineGutter");
    if (!ta || !gutter) return;
    const lineCount = Math.max(1, ta.value.split("\n").length);
    const nums = [];
    for (let i = 1; i <= lineCount; i++) nums.push(i);
    gutter.textContent = nums.join("\n");
    gutter.scrollTop = ta.scrollTop;
  }

  function updateCursorPosInfo() {
    const ta = document.getElementById("codeEditorTextarea");
    const posEl = document.getElementById("editorCursorInfo");
    if (!ta || !posEl) return;
    const upto = ta.value.slice(0, ta.selectionStart || 0);
    const lines = upto.split("\n");
    const ln = lines.length;
    const col = lines[lines.length - 1].length + 1;
    posEl.textContent = `Dòng ${ln}, Cột ${col}`;
  }

  function renderJudgeConsoleHtml(prob) {
    const sess = getIdeSession(prob);
    let customHtml = "";
    if (sess.customOpen) {
      customHtml = `
        <div class="custom-input-drawer">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <strong style="font-size: 13px;">⌨️ Đầu vào tùy chỉnh (Custom Input khi bấm "Chạy"):</strong>
            <button type="button" class="btn-copy-mini" id="resetCustomToSampleBtn">Lấy lại Input mẫu</button>
          </div>
          <textarea id="customStdinTextarea" class="custom-stdin-area" rows="4" placeholder="Nhập dữ liệu stdin thử nghiệm tại đây...">${escapeHtml(sess.customStdin)}</textarea>
        </div>
      `;
    }

    if (sess.running) {
      return `
        ${customHtml}
        <div class="verdict-banner info">
          <span>⏳ Đang biên dịch và thực thi code của bạn...</span>
        </div>
      `;
    }

    const res = sess.consoleResult;
    if (!res) {
      return `
        ${customHtml}
        <div style="font-size: 13px; color: var(--text-muted); padding: 4px 2px;">
          💡 Bấm <strong>"Chạy"</strong> (<code>Ctrl+Enter</code>) để kiểm tra thử với Test case mẫu, hoặc bấm <strong>"Nộp bài"</strong> (<code>Ctrl+Shift+Enter</code>) để chấm toàn bộ Test cases và tích xanh hoàn thành.
        </div>
      `;
    }

    if (!res.ok) {
      return `
        ${customHtml}
        <div class="verdict-banner re">
          <span>⚠️ Không thể thực thi: ${escapeHtml(res.error || "Lỗi không xác định")}</span>
        </div>
      `;
    }

    // Mode 1: Run Sample / Custom Input
    if (res.mode === "run") {
      const r = res.results[0];
      let bannerCls = "info";
      let titleTxt = "▷ Đã chạy xong với Input tùy chỉnh";
      if (r.verdict === "AC") {
        bannerCls = "ac";
        titleTxt = "✓ Kết quả khớp chính xác với Test case mẫu!";
      } else if (r.verdict === "WA") {
        bannerCls = "wa";
        titleTxt = "✕ Đầu ra chưa khớp với Test case mẫu";
      } else if (r.verdict === "CE") {
        bannerCls = "ce";
        titleTxt = "🔧 Lỗi cú pháp (Syntax Error)";
      } else if (r.verdict === "RE") {
        bannerCls = "re";
        titleTxt = "⚠️ Lỗi thực thi (Runtime Error)";
      } else if (r.verdict === "TLE") {
        bannerCls = "tle";
        titleTxt = "⏱️ Quá thời gian giới hạn (Time Limit Exceeded)";
      }

      return `
        ${customHtml}
        <div class="verdict-banner ${bannerCls}">
          <span>${titleTxt}</span>
          <span style="font-size: 12.5px; font-weight: 600;">⏱ ${r.timeMs} ms</span>
        </div>
        <div class="io-compare-grid">
          ${
            r.stderr
              ? `
            <div>
              <div class="io-box-label" style="color: var(--danger);">Chi tiết lỗi (Stderr / Traceback):</div>
              <pre class="io-pre-box error-trace">${escapeHtml(r.stderr)}</pre>
            </div>
          `
              : ""
          }
          <div>
            <div class="io-box-label">Đầu vào (Input):</div>
            <pre class="io-pre-box">${escapeHtml(r.input || "(Trống)")}</pre>
          </div>
          <div>
            <div class="io-box-label">Đầu ra của bạn (Your Output):</div>
            <pre class="io-pre-box">${escapeHtml(r.stdout !== "" ? r.stdout : "(Không in ra dữ liệu nào)")}</pre>
          </div>
          ${
            typeof r.expectedOutput === "string"
              ? `
            <div>
              <div class="io-box-label">Đầu ra mong đợi (Expected Output):</div>
              <pre class="io-pre-box">${escapeHtml(r.expectedOutput)}</pre>
            </div>
          `
              : ""
          }
        </div>
      `;
    }

    // Mode 2: Full Judge Submission
    const total = res.totalTests;
    const passedCount = res.results.filter((x) => x.verdict === "AC").length;
    const allPassed = passedCount === total && !res.tle;
    const firstFail = res.results.find((x) => x.verdict !== "AC");
    const totalTime = Math.round(
      res.results.reduce((acc, x) => acc + (Number(x.timeMs) || 0), 0) * 10
    ) / 10;

    let bannerCls = allPassed ? "ac" : "wa";
    let headline = "";
    if (allPassed) {
      headline = `🎉 Accepted (Chính xác!) — Vượt qua ${passedCount}/${total} test cases • Đã đánh dấu hoàn thành ✓`;
    } else if (res.tle || (firstFail && firstFail.verdict === "TLE")) {
      bannerCls = "tle";
      headline = `⏱️ Time Limit Exceeded — Quá thời gian thực thi (Đạt ${passedCount}/${total} test cases)`;
    } else if (firstFail && firstFail.verdict === "CE") {
      bannerCls = "ce";
      headline = `🔧 Syntax Error — Lỗi cú pháp (Lần nộp này không bị tính lượt nộp)`;
    } else if (firstFail && firstFail.verdict === "RE") {
      bannerCls = "re";
      headline = `⚠️ Runtime Error tại Test #${firstFail.id} (Đạt ${passedCount}/${total} • Không tính lượt nộp sai)`;
    } else {
      bannerCls = "wa";
      headline = `❌ Wrong Answer tại Test #${firstFail ? firstFail.id : "?"} (Đạt ${passedCount}/${total} • Không tính lượt nộp sai)`;
    }

    const pillsHtml = res.results
      .map((r) => {
        const ok = r.verdict === "AC";
        return `
          <span class="tc-result-pill ${ok ? "pass" : "fail"}">
            ${ok ? "✓" : "✕"} Test ${r.id}${r.isSample ? " (Mẫu)" : ""} • ${r.verdict} (${r.timeMs}ms)
          </span>
        `;
      })
      .join("");

    let failDetailHtml = "";
    if (firstFail) {
      failDetailHtml = `
        <div class="io-compare-grid">
          ${
            firstFail.stderr
              ? `
            <div>
              <div class="io-box-label" style="color: var(--danger);">Thông báo lỗi tại Test #${firstFail.id}:</div>
              <pre class="io-pre-box error-trace">${escapeHtml(firstFail.stderr)}</pre>
            </div>
          `
              : ""
          }
          ${
            firstFail.input
              ? `
            <div>
              <div class="io-box-label">Đầu vào Test #${firstFail.id}:</div>
              <pre class="io-pre-box">${escapeHtml(firstFail.input)}</pre>
            </div>
          `
              : ""
          }
          ${
            firstFail.verdict === "WA"
              ? `
            <div>
              <div class="io-box-label">Đầu ra của bạn:</div>
              <pre class="io-pre-box">${escapeHtml(firstFail.stdout !== "" ? firstFail.stdout : "(Không in ra kết quả)")}</pre>
            </div>
            <div>
              <div class="io-box-label">Đầu ra chuẩn mong đợi:</div>
              <pre class="io-pre-box">${escapeHtml(firstFail.expectedOutput || "")}</pre>
            </div>
          `
              : ""
          }
        </div>
      `;
    }

    return `
      ${customHtml}
      <div class="verdict-banner ${bannerCls}">
        <span>${headline}</span>
        <span style="font-size: 12.5px;">Tổng thời gian: ${totalTime} ms</span>
      </div>
      <div class="tc-pills-row">${pillsHtml}</div>
      ${failDetailHtml}
    `;
  }

  function renderRightProblemPaneBodyHtml(prob) {
    const prog = getProbProgress(prob.id);
    const sampleTcs = prob.testCases.filter((t) => t.isSample);

    if (rightSubTab === "hint") {
      const hintsHtml = (prob.hints || [])
        .map(
          (h, idx) => `
          <div class="hint-step-card">
            <div class="hint-step-num">💡 Gợi ý nhỏ #${idx + 1}</div>
            <div>${escapeHtml(h)}</div>
          </div>
        `
        )
        .join("");

      const refBoxHtml = prog.completed
        ? `
          <div style="margin-top: 18px; padding-top: 16px; border-top: 1px solid var(--border);">
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 10px;">
              <strong style="color: #15803d; font-size: 14px;">✅ Đã hoàn thành bài tập — Mở khóa Code tham khảo</strong>
              <button type="button" class="btn-toggle-answer" id="toggleRefCodeBtn">
                ${showStarterRefSol ? "Ẩn code mẫu" : "👁️ Xem code Python mẫu"}
              </button>
            </div>
            ${
              showStarterRefSol
                ? `
              <div class="code-block-wrap">
                <div class="code-block-header"><span>Python 3 — Lời giải tham khảo tối ưu</span></div>
                <pre class="code-block"><code>${escapeHtml(prob.solutionPython)}</code></pre>
              </div>
            `
                : ""
            }
          </div>
        `
        : `
          <div style="margin-top: 16px; padding: 12px 14px; border-radius: 10px; background: var(--bg-subtle); border: 1px dashed var(--border-strong); font-size: 13px; color: var(--text-muted);">
            🔒 Hoàn thành bài tập (nộp đạt <strong>Accepted</strong>) để mở khóa code mẫu tham khảo tối ưu.
          </div>
        `;

      return `
        <div>
          <p style="font-size: 13.5px; color: var(--text-secondary); margin-bottom: 14px;">
            Các gợi ý dưới đây giúp bạn định hướng cấu trúc dữ liệu và thuật toán phù hợp trước khi tự tay cài đặt:
          </p>
          ${hintsHtml}
          ${refBoxHtml}
        </div>
      `;
    }

    // Default: "desc" (Mô tả, Đầu vào, Đầu ra, Ví dụ, Ràng buộc, Lưu ý + Test case mẫu)
    const examplesListHtml = (prob.examplesInline || [])
      .map((ex) => `<li>${escapeHtml(ex)}</li>`)
      .join("");

    const constraintsListHtml = (prob.constraints || [])
      .map((c) => `<li>${escapeHtml(c)}</li>`)
      .join("");

    const sampleCardsHtml = sampleTcs
      .map(
        (tc, idx) => `
        <div class="sample-example-card" style="margin-bottom: 12px;">
          <div class="sample-example-title">Ví dụ ${idx + 1}</div>
          ${
            tc.explanation
              ? `<div class="sample-example-desc">${escapeHtml(tc.explanation)}</div>`
              : ""
          }
          <div style="margin-bottom: 12px;">
            <div class="sample-io-header">
              <span class="prob-bold-heading" style="margin-bottom: 0; font-size: 13.5px;">Đầu vào:</span>
              <button type="button" class="btn-copy-mini" data-copy-text="${escapeHtml(tc.input)}">Sao chép</button>
            </div>
            <pre class="io-pre-box">${escapeHtml(tc.input)}</pre>
          </div>
          <div>
            <div class="sample-io-header">
              <span class="prob-bold-heading" style="margin-bottom: 0; font-size: 13.5px;">Đầu ra:</span>
              <button type="button" class="btn-copy-mini" data-copy-text="${escapeHtml(tc.expectedOutput)}">Sao chép</button>
            </div>
            <pre class="io-pre-box">${escapeHtml(tc.expectedOutput)}</pre>
          </div>
        </div>
      `
      )
      .join("");

    return `
      <div class="prob-section-block" style="white-space: pre-line;">${escapeHtml(prob.description)}</div>

      <div class="prob-section-block">
        <div class="prob-bold-heading">Đầu vào:</div>
        <div style="white-space: pre-line;">${escapeHtml(prob.inputFormat)}</div>
      </div>

      <div class="prob-section-block">
        <div class="prob-bold-heading">Đầu ra:</div>
        <div style="white-space: pre-line;">${escapeHtml(prob.outputFormat)}</div>
      </div>

      <div class="prob-section-block">
        <div class="prob-bold-heading">Ví dụ:</div>
        <ul class="prob-bullet-list">${examplesListHtml}</ul>
      </div>

      <div class="prob-section-block">
        <div class="prob-bold-heading">Ràng buộc:</div>
        <ul class="prob-bullet-list">${constraintsListHtml}</ul>
      </div>

      ${
        prob.note
          ? `
        <div class="prob-section-block">
          <div class="prob-bold-heading">Lưu ý:</div>
          <div>${escapeHtml(prob.note)}</div>
        </div>
      `
          : ""
      }

      <hr class="prob-divider" />

      <div>
        <h4 class="sample-tc-heading">Test case mẫu (${sampleTcs.length})</h4>
        <div class="sample-info-callout">
          <span class="sample-info-icon" aria-hidden="true">i</span>
          <span>Bạn có thể bấm <strong>Chạy</strong> để thử nghiệm ngay với test case mẫu bên dưới. Khi bấm <strong>Nộp bài</strong>, hệ thống sẽ chấm tự động trên toàn bộ ${prob.testCases.length} test cases chuẩn.</span>
        </div>
        ${sampleCardsHtml}
      </div>
    `;
  }

  function renderCodingIde() {
    if (!codingIdeViewEl) return;
    const cfg = getModConfig();
    const prob = cfg.probMap.get(cfg.activeProbId);
    if (!prob) {
      cfg.activeProbId = null;
      renderCodingPortal(cfg.key);
      return;
    }

    const prog = getProbProgress(prob.id, cfg.key);
    const lang = prog.lang === "javascript" ? "javascript" : "python";
    const codeText = getCurrentCode(prob, cfg.key);
    const sess = getIdeSession(prob, cfg.key);

    const list = cfg.problems;
    const curIdx = list.findIndex((x) => x.id === prob.id);
    const prevProb = curIdx > 0 ? list[curIdx - 1] : null;
    const nextProb = curIdx < list.length - 1 ? list[curIdx + 1] : null;

    codingIdeViewEl.innerHTML = `
      <div class="coding-topbar">
        <div class="coding-topbar-left">
          <button type="button" class="btn-back-list" id="backToCodeListBtn">
            ← Danh sách ${escapeHtml(cfg.shortLabel)}
          </button>
          <span class="exercise-num">${escapeHtml(prob.code)}</span>
          <span class="coding-prob-heading">${escapeHtml(prob.title)}</span>
          <span class="diff-tag ${getDiffClass(prob.difficulty)}">${escapeHtml(prob.difficulty)}</span>
          ${
            prog.completed
              ? `<span class="status-pill-badge active">✓ Đã hoàn thành (AC)</span>`
              : ""
          }
        </div>
        <div class="coding-topbar-right">
          <button type="button" class="btn-nav" data-goto-code="${prevProb ? prevProb.id : ""}" ${!prevProb ? "disabled" : ""}>
            ← Bài trước
          </button>
          <button type="button" class="btn-nav" data-goto-code="${nextProb ? nextProb.id : ""}" ${!nextProb ? "disabled" : ""}>
            Bài tiếp →
          </button>
        </div>
      </div>

      <div class="coding-split-grid">
        <!-- NỬA Ô BÊN TRÁI: TRÌNH VIẾT CODE & CHẤM BÀI -->
        <div class="coding-pane-card">
          <div class="editor-header-top">
            <div class="lang-select-group">
              <label class="lang-select-label" for="codeLangSelect">Ngôn ngữ:</label>
              <select id="codeLangSelect" class="lang-select-dropdown">
                <option value="python" ${lang === "python" ? "selected" : ""}>Python</option>
                <option value="javascript" ${lang === "javascript" ? "selected" : ""}>JavaScript (Node)</option>
              </select>
            </div>
            <span id="pyRuntimeBadge" class="runtime-badge">Python 3</span>
          </div>

          <div class="editor-actions-bar">
            <div class="editor-primary-btns">
              <button type="button" class="btn-code-run" id="runSampleBtn" ${sess.running ? "disabled" : ""} title="Chạy thử với Test mẫu hoặc Input tự nhập (Ctrl + Enter)">
                <span>▷</span>
                <span>Chạy</span>
              </button>
              <button type="button" class="btn-code-submit" id="submitJudgeBtn" ${sess.running ? "disabled" : ""} title="Nộp bài chấm toàn bộ Test Cases (Ctrl + Shift + Enter)">
                <span>➢</span>
                <span>Nộp bài</span>
              </button>
            </div>
            <div class="editor-utility-btns">
              <button type="button" class="btn-acct-action" id="toggleCustomStdinBtn">
                ${sess.customOpen ? "Ẩn Input tự nhập" : "⌨️ Input tự nhập"}
              </button>
              <button type="button" class="btn-acct-action" id="resetCodeTemplateBtn" title="Khôi phục lại khung code ban đầu">
                ↺ Đặt lại code
              </button>
            </div>
          </div>

          <div class="code-editor-box">
            <pre id="codeLineGutter" class="code-line-gutter" aria-hidden="true">1</pre>
            <textarea
              id="codeEditorTextarea"
              class="code-textarea-dark"
              spellcheck="false"
              autocapitalize="off"
              autocomplete="off"
              autocorrect="off"
              placeholder="# Nhập code giải bài toán tại đây..."
            >${escapeHtml(codeText)}</textarea>
          </div>

          <div class="code-editor-footer">
            <span id="editorCursorInfo">Dòng 1, Cột 1</span>
            <span>Tab: Thụt lề 4 cách • Ctrl+Enter: Chạy • Ctrl+Shift+Enter: Nộp bài</span>
          </div>

          <div id="judgeConsoleBox" class="judge-console-wrap">
            ${renderJudgeConsoleHtml(prob)}
          </div>
        </div>

        <!-- NỬA Ô BÊN PHẢI: ĐỀ BÀI, ĐẦU VÀO/RA, VÍ DỤ, RÀNG BUỘC, LƯU Ý, TEST MẪU & TAB GỢI Ý NHỎ -->
        <div class="coding-pane-card">
          <div class="problem-pane-header">
            <h3 class="problem-pane-title">Bài toán</h3>
            <span class="tag-section">${escapeHtml(prob.topic)}</span>
          </div>

          <div class="problem-subtabs" role="tablist">
            <button type="button" class="problem-subtab-btn ${rightSubTab === "desc" ? "active" : ""}" data-prob-subtab="desc">
              Mô tả
            </button>
            <button type="button" class="problem-subtab-btn ${rightSubTab === "hint" ? "active" : ""}" data-prob-subtab="hint">
              Gợi ý
            </button>
          </div>

          <div id="rightProblemPaneBody" class="problem-pane-body">
            ${renderRightProblemPaneBodyHtml(prob)}
          </div>
        </div>
      </div>
    `;

    updateRuntimeBadgeDom();
    updateLineNumbers();
    bindEditorEvents(prob);
  }

  function refreshJudgeConsoleOnly(prob, modKey = activeModule) {
    const box = document.getElementById("judgeConsoleBox");
    if (box && activeModule === modKey && getModConfig(modKey).activeProbId === prob.id) {
      box.innerHTML = renderJudgeConsoleHtml(prob);
    }
    const runBtn = document.getElementById("runSampleBtn");
    const subBtn = document.getElementById("submitJudgeBtn");
    const sess = getIdeSession(prob, modKey);
    if (runBtn) runBtn.disabled = sess.running;
    if (subBtn) subBtn.disabled = sess.running;
  }

  async function handleRunSample(prob) {
    const modKey = activeModule;
    const sess = getIdeSession(prob, modKey);
    if (sess.running) return;
    const ta = document.getElementById("codeEditorTextarea");
    const langSel = document.getElementById("codeLangSelect");
    const customTa = document.getElementById("customStdinTextarea");
    if (!ta || !langSel) return;

    const code = ta.value;
    const lang = langSel.value === "javascript" ? "javascript" : "python";
    if (customTa) sess.customStdin = customTa.value;
    saveDraftCode(prob.id, code, lang, false, modKey);

    if (!code.trim()) {
      sess.consoleResult = {
        ok: false,
        error: "Bạn chưa nhập code để chạy thử.",
      };
      refreshJudgeConsoleOnly(prob, modKey);
      return;
    }

    const sampleTc =
      prob.testCases.find((t) => t.isSample) || prob.testCases[0];
    const useCustom = sess.customOpen;
    const testToRun = useCustom
      ? {
          id: 1,
          isSample: false,
          input: sess.customStdin,
          expectedOutput:
            sampleTc && sess.customStdin.trim() === sampleTc.input.trim()
              ? sampleTc.expectedOutput
              : null,
        }
      : sampleTc;

    sess.running = true;
    refreshJudgeConsoleOnly(prob, modKey);

    const execRes = await executeBatchInWorker(lang, code, [testToRun]);
    sess.running = false;
    sess.consoleResult = {
      ...execRes,
      mode: "run",
    };
    refreshJudgeConsoleOnly(prob, modKey);
  }

  async function handleSubmitJudge(prob) {
    const modKey = activeModule;
    const sess = getIdeSession(prob, modKey);
    if (sess.running) return;
    const ta = document.getElementById("codeEditorTextarea");
    const langSel = document.getElementById("codeLangSelect");
    if (!ta || !langSel) return;

    const code = ta.value;
    const lang = langSel.value === "javascript" ? "javascript" : "python";

    if (!code.trim()) {
      sess.consoleResult = {
        ok: false,
        error: "Bạn chưa viết code giải bài toán trước khi nộp bài.",
      };
      refreshJudgeConsoleOnly(prob, modKey);
      return;
    }

    sess.running = true;
    refreshJudgeConsoleOnly(prob, modKey);

    const execRes = await executeBatchInWorker(lang, code, prob.testCases);
    sess.running = false;
    sess.consoleResult = {
      ...execRes,
      mode: "submit",
      totalTests: prob.testCases.length,
    };

    const allPassed =
      execRes.ok &&
      !execRes.tle &&
      Array.isArray(execRes.results) &&
      execRes.results.length === prob.testCases.length &&
      execRes.results.every((r) => r.verdict === "AC");

    const b = getBridge();
    if (b) {
      const prev = b.getCodingItem(prob.id, modKey);
      if (allPassed) {
        b.setCodingItem(
          prob.id,
          {
            completed: true,
            validSubmissions: (Number(prev.validSubmissions) || 0) + 1,
            completedAt: Date.now(),
            savedCode: code,
            lang,
          },
          true,
          modKey
        );
        if (activeModule === modKey && getModConfig(modKey).activeProbId === prob.id) {
          renderCodingIde();
        }
        return;
      } else {
        // Nộp sai KHÔNG tính lượt nộp và KHÔNG đánh dấu hoàn thành, chỉ lưu nháp code
        b.setCodingItem(
          prob.id,
          {
            completed: Boolean(prev.completed),
            validSubmissions: Number(prev.validSubmissions) || 0,
            completedAt: prev.completedAt || null,
            savedCode: code,
            lang,
          },
          false,
          modKey
        );
      }
    }

    refreshJudgeConsoleOnly(prob, modKey);
  }

  function bindEditorEvents(prob) {
    const ta = document.getElementById("codeEditorTextarea");
    const gutter = document.getElementById("codeLineGutter");
    const langSel = document.getElementById("codeLangSelect");
    if (!ta) return;

    ta.addEventListener("scroll", () => {
      if (gutter) gutter.scrollTop = ta.scrollTop;
    });

    ta.addEventListener("click", updateCursorPosInfo);
    ta.addEventListener("keyup", updateCursorPosInfo);

    ta.addEventListener("input", () => {
      updateLineNumbers();
      updateCursorPosInfo();
      if (draftSaveTimer) clearTimeout(draftSaveTimer);
      draftSaveTimer = setTimeout(() => {
        const lang = langSel && langSel.value === "javascript" ? "javascript" : "python";
        saveDraftCode(prob.id, ta.value, lang, false);
      }, 300);
    });

    ta.addEventListener("keydown", (e) => {
      // Shortcut: Ctrl+Enter => Run, Ctrl+Shift+Enter => Submit
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        if (e.shiftKey) {
          handleSubmitJudge(prob);
        } else {
          handleRunSample(prob);
        }
        return;
      }

      // Smart Tab / Shift+Tab (4 spaces)
      if (e.key === "Tab") {
        e.preventDefault();
        const start = ta.selectionStart;
        const end = ta.selectionEnd;
        const val = ta.value;

        if (e.shiftKey) {
          const lineStart = val.lastIndexOf("\n", start - 1) + 1;
          const prefix = val.slice(lineStart, lineStart + 4);
          let removeCount = 0;
          while (removeCount < prefix.length && prefix[removeCount] === " ") {
            removeCount++;
          }
          if (removeCount > 0) {
            ta.value =
              val.slice(0, lineStart) + val.slice(lineStart + removeCount);
            ta.selectionStart = Math.max(lineStart, start - removeCount);
            ta.selectionEnd = Math.max(lineStart, end - removeCount);
            ta.dispatchEvent(new Event("input"));
          }
        } else {
          ta.value = val.slice(0, start) + "    " + val.slice(end);
          ta.selectionStart = ta.selectionEnd = start + 4;
          ta.dispatchEvent(new Event("input"));
        }
        return;
      }

      // Smart auto-indent on Enter (especially after ':' in Python or '{' in JS)
      if (e.key === "Enter") {
        const start = ta.selectionStart;
        const end = ta.selectionEnd;
        const val = ta.value;
        const lineStart = val.lastIndexOf("\n", start - 1) + 1;
        const currentLine = val.slice(lineStart, start);
        const indentMatch = /^([ \t]*)/.exec(currentLine);
        let indent = indentMatch ? indentMatch[1] : "";
        const trimmedRight = currentLine.trimEnd();
        if (trimmedRight.endsWith(":") || trimmedRight.endsWith("{")) {
          indent += "    ";
        }
        e.preventDefault();
        const insertStr = "\n" + indent;
        ta.value = val.slice(0, start) + insertStr + val.slice(end);
        ta.selectionStart = ta.selectionEnd = start + insertStr.length;
        ta.dispatchEvent(new Event("input"));
      }
    });
  }

  function renderLessonsHub() {
    if (!codingLessonsViewEl) return;

    let allTotal = 0;
    let allDone = 0;
    let lessonsDone = 0;

    const rowsHtml = CODING_MODULE_ORDER.map((mKey) => {
      const cfg = CODING_MODULES[mKey];
      const total = cfg.problems.length;
      let done = 0;
      let subs = 0;
      for (const p of cfg.problems) {
        const pr = getProbProgress(p.id, cfg.key);
        if (pr.completed) done++;
        subs += Number(pr.validSubmissions) || 0;
      }
      allTotal += total;
      allDone += done;
      const isLessonDone = total > 0 && done === total;
      if (isLessonDone) lessonsDone++;

      return `
        <div
          class="exercise-row ${isLessonDone ? "is-completed" : ""}"
          role="listitem"
          tabindex="0"
          data-open-lesson="${cfg.key}"
        >
          <div class="check-box" aria-hidden="true">
            <svg viewBox="0 0 20 20" fill="none">
              <path d="M4.5 10.5L8.2 14.2L15.5 6.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>

          <div class="exercise-main">
            <span class="exercise-num">${escapeHtml(cfg.lessonBadge)}</span>
            <div>
              <span class="exercise-title-text">${escapeHtml(cfg.lessonTitle)}</span>
              <div class="lesson-row-sub">${escapeHtml(cfg.lessonDesc)}</div>
            </div>
          </div>

          <div class="exercise-right">
            <span class="tag-section">${escapeHtml(cfg.topicsTag)}</span>
            <span class="tag-submissions">${done}/${total} bài tập</span>
            ${
              subs > 0
                ? `<span class="tag-submissions">${subs} lần AC</span>`
                : ""
            }
            <span class="open-action-hint">${isLessonDone ? "✓ Hoàn thành" : "Mở danh sách →"}</span>
          </div>
        </div>
      `;
    }).join("");

    const overallPct = allTotal > 0 ? Math.round((allDone / allTotal) * 100) : 0;

    codingLessonsViewEl.innerHTML = `
      <div class="progress-banner coding-banner">
        <div class="progress-info">
          <div>
            <h2 class="progress-heading">💻 Danh sách các Bài — Luyện Tập Viết Code</h2>
            <p class="progress-desc">
              Chọn từng Bài bên dưới để mở danh sách bài tập lập trình. Hoàn thành hết các bài tập trong một Bài sẽ tự động đánh dấu <span class="inline-green-badge">✓ hoàn thành</span>.
            </p>
          </div>
          <div class="progress-percent">${overallPct}%</div>
        </div>
        <div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="${allTotal}" aria-valuenow="${allDone}">
          <div class="progress-fill" style="width: ${overallPct}%"></div>
        </div>
      </div>

      <div class="list-meta">
        Tổng cộng ${CODING_MODULE_ORDER.length} Bài (${allTotal} bài tập lập trình) • Đã hoàn thành: ${allDone}/${allTotal} bài tập (${lessonsDone}/${CODING_MODULE_ORDER.length} Bài)
      </div>

      <div class="exercise-list" id="codingLessonList" role="list">
        ${rowsHtml}
      </div>
    `;
  }

  function renderCodingPortal(modKey) {
    if (modKey === null) {
      activeModule = null;
    } else if (modKey && CODING_MODULES[modKey]) {
      activeModule = modKey;
    }
    if (!codingLessonsViewEl || !codingListViewEl || !codingIdeViewEl) return;

    ensureWorker(true);

    if (!activeModule || !CODING_MODULES[activeModule]) {
      codingListViewEl.classList.add("hidden");
      codingIdeViewEl.classList.add("hidden");
      codingLessonsViewEl.classList.remove("hidden");
      renderLessonsHub();
      return;
    }

    const cfg = getModConfig(activeModule);
    codingLessonsViewEl.classList.add("hidden");

    if (cfg.activeProbId && cfg.probMap.has(cfg.activeProbId)) {
      codingListViewEl.classList.add("hidden");
      codingIdeViewEl.classList.remove("hidden");
      renderCodingIde();
    } else {
      cfg.activeProbId = null;
      codingIdeViewEl.classList.add("hidden");
      codingListViewEl.classList.remove("hidden");
      syncListFilterControls();
      populateCodingTopics();
      renderCodingListRows();
    }
  }

  function openLessonsHub(pushUrl = true) {
    activeModule = null;
    const b = getBridge();
    if (pushUrl && b) b.syncCodingUrl(false);
    renderCodingPortal(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openLesson(modKey, pushUrl = true) {
    if (!CODING_MODULES[modKey]) return;
    activeModule = modKey;
    CODING_MODULES[modKey].activeProbId = null;
    const b = getBridge();
    if (pushUrl && b) b.syncCodingUrl(false);
    renderCodingPortal(modKey);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openProblem(probId, pushUrl = true, modKey = activeModule) {
    if (modKey && CODING_MODULES[modKey]) activeModule = modKey;
    if (!activeModule) activeModule = "coding";
    const cfg = getModConfig();
    if (!cfg.probMap.has(probId)) return;
    cfg.activeProbId = probId;
    rightSubTab = "desc";
    showStarterRefSol = false;
    const b = getBridge();
    if (pushUrl && b) b.syncCodingUrl(false);
    renderCodingPortal(cfg.key);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openList(pushUrl = true, modKey = activeModule) {
    if (modKey && CODING_MODULES[modKey]) activeModule = modKey;
    if (!activeModule) {
      openLessonsHub(pushUrl);
      return;
    }
    const cfg = getModConfig();
    cfg.activeProbId = null;
    const b = getBridge();
    if (pushUrl && b) b.syncCodingUrl(false);
    renderCodingPortal(cfg.key);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function syncFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const portalParam = params.get("portal");
    const lessonParam = Number(params.get("lesson"));
    const probParam = Number(params.get("prob"));

    if (portalParam === "coding-2" || lessonParam === 2) {
      activeModule = "coding-2";
    } else if (lessonParam === 1 || (portalParam === "coding" && probParam > 0)) {
      activeModule = "coding";
    } else {
      activeModule = null;
    }

    if (activeModule) {
      const cfg = getModConfig(activeModule);
      cfg.activeProbId = probParam && cfg.probMap.has(probParam) ? probParam : null;
    }
  }

  // ==================== GLOBAL EVENTS FOR CODING PORTAL ====================
  if (codingLessonsViewEl) {
    codingLessonsViewEl.addEventListener("click", (e) => {
      const row = e.target.closest("[data-open-lesson]");
      if (!row) return;
      openLesson(row.getAttribute("data-open-lesson"), true);
    });

    codingLessonsViewEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const row = e.target.closest("[data-open-lesson]");
        if (row) {
          e.preventDefault();
          openLesson(row.getAttribute("data-open-lesson"), true);
        }
      }
    });
  }

  if (backToLessonsBtnEl) {
    backToLessonsBtnEl.addEventListener("click", () => {
      openLessonsHub(true);
    });
  }
  if (codingSearchInputEl) {
    codingSearchInputEl.addEventListener("input", (e) => {
      getModConfig().filter.search = e.target.value;
      renderCodingListRows();
    });
  }

  document.querySelectorAll("[data-code-status]").forEach((chip) => {
    chip.addEventListener("click", () => {
      getModConfig().filter.status = chip.getAttribute("data-code-status") || "all";
      document.querySelectorAll("[data-code-status]").forEach((c) => {
        c.classList.toggle("active", c === chip);
      });
      renderCodingListRows();
    });
  });

  if (codingTopicSelectEl) {
    codingTopicSelectEl.addEventListener("change", (e) => {
      getModConfig().filter.topic = e.target.value || "all";
      renderCodingListRows();
    });
  }

  if (resetCodingBtnEl) {
    resetCodingBtnEl.addEventListener("click", () => {
      const cfg = getModConfig();
      const ok = window.confirm(
        `Bạn có chắc muốn đặt lại toàn bộ tiến độ của mục "${cfg.shortLabel}" (xóa dấu tích xanh và code đã lưu)? Các mục khác vẫn giữ nguyên.`
      );
      if (!ok) return;
      for (const k of Object.keys(ideSession)) {
        if (k.startsWith(`${cfg.key}:`)) delete ideSession[k];
      }
      const b = getBridge();
      if (b) b.resetCodingProgress(cfg.key);
      renderCodingPortal(cfg.key);
    });
  }

  if (codingExerciseListEl) {
    codingExerciseListEl.addEventListener("click", (e) => {
      const row = e.target.closest("[data-open-code-id]");
      if (!row) return;
      openProblem(Number(row.getAttribute("data-open-code-id")), true, activeModule);
    });

    codingExerciseListEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const row = e.target.closest("[data-open-code-id]");
        if (row) {
          e.preventDefault();
          openProblem(Number(row.getAttribute("data-open-code-id")), true, activeModule);
        }
      }
    });
  }

  if (codingIdeViewEl) {
    codingIdeViewEl.addEventListener("change", (e) => {
      const cfg = getModConfig();
      const prob = cfg.probMap.get(cfg.activeProbId);
      if (!prob) return;

      if (e.target.id === "codeLangSelect") {
        const newLang = e.target.value === "javascript" ? "javascript" : "python";
        const ta = document.getElementById("codeEditorTextarea");
        const curCode = ta ? ta.value.trim() : "";
        const isDefaultPy = curCode === prob.starterPython.trim();
        const isDefaultJs = curCode === prob.starterJs.trim();
        let nextCode = ta ? ta.value : "";
        if (!curCode || isDefaultPy || isDefaultJs) {
          nextCode = newLang === "javascript" ? prob.starterJs : prob.starterPython;
        }
        saveDraftCode(prob.id, nextCode, newLang, false, cfg.key);
        renderCodingIde();
      }
    });

    codingIdeViewEl.addEventListener("input", (e) => {
      const cfg = getModConfig();
      const prob = cfg.probMap.get(cfg.activeProbId);
      if (!prob) return;
      if (e.target.id === "customStdinTextarea") {
        getIdeSession(prob, cfg.key).customStdin = e.target.value;
      }
    });

    codingIdeViewEl.addEventListener("click", async (e) => {
      const cfg = getModConfig();
      const prob = cfg.probMap.get(cfg.activeProbId);
      if (!prob) return;

      if (e.target.closest("#backToCodeListBtn")) {
        openList(true, cfg.key);
        return;
      }

      const gotoBtn = e.target.closest("[data-goto-code]");
      if (gotoBtn) {
        const targetId = Number(gotoBtn.getAttribute("data-goto-code"));
        if (targetId) openProblem(targetId, true, cfg.key);
        return;
      }

      const subTabBtn = e.target.closest("[data-prob-subtab]");
      if (subTabBtn) {
        rightSubTab = subTabBtn.getAttribute("data-prob-subtab") || "desc";
        codingIdeViewEl
          .querySelectorAll("[data-prob-subtab]")
          .forEach((b) =>
            b.classList.toggle("active", b === subTabBtn)
          );
        const bodyEl = document.getElementById("rightProblemPaneBody");
        if (bodyEl) bodyEl.innerHTML = renderRightProblemPaneBodyHtml(prob);
        return;
      }

      if (e.target.closest("#toggleRefCodeBtn")) {
        if (getProbProgress(prob.id).completed) {
          showStarterRefSol = !showStarterRefSol;
          const bodyEl = document.getElementById("rightProblemPaneBody");
          if (bodyEl) bodyEl.innerHTML = renderRightProblemPaneBodyHtml(prob);
        }
        return;
      }

      const copyBtn = e.target.closest("[data-copy-text]");
      if (copyBtn) {
        const txt = copyBtn.getAttribute("data-copy-text") || "";
        try {
          await navigator.clipboard.writeText(txt);
          const orig = copyBtn.textContent;
          copyBtn.textContent = "Đã chép ✓";
          setTimeout(() => {
            copyBtn.textContent = orig;
          }, 1200);
        } catch (_) {}
        return;
      }

      if (e.target.closest("#runSampleBtn")) {
        await handleRunSample(prob);
        return;
      }

      if (e.target.closest("#submitJudgeBtn")) {
        await handleSubmitJudge(prob);
        return;
      }

      if (e.target.closest("#toggleCustomStdinBtn")) {
        const sess = getIdeSession(prob);
        sess.customOpen = !sess.customOpen;
        const tBtn = document.getElementById("toggleCustomStdinBtn");
        if (tBtn) {
          tBtn.textContent = sess.customOpen
            ? "Ẩn Input tự nhập"
            : "⌨️ Input tự nhập";
        }
        refreshJudgeConsoleOnly(prob);
        return;
      }

      if (e.target.closest("#resetCustomToSampleBtn")) {
        const sampleTc =
          prob.testCases.find((t) => t.isSample) || prob.testCases[0];
        const sess = getIdeSession(prob);
        sess.customStdin = sampleTc ? sampleTc.input : "";
        refreshJudgeConsoleOnly(prob);
        return;
      }

      if (e.target.closest("#resetCodeTemplateBtn")) {
        const ok = window.confirm(
          "Khôi phục lại khung code mặc định ban đầu cho bài này?"
        );
        if (!ok) return;
        const langSel = document.getElementById("codeLangSelect");
        const lang = langSel && langSel.value === "javascript" ? "javascript" : "python";
        const fresh = lang === "javascript" ? prob.starterJs : prob.starterPython;
        saveDraftCode(prob.id, fresh, lang, false, cfg.key);
        renderCodingIde();
      }
    });
  }

  syncFromUrl();

  window.UET_CODING_UI = {
    render: renderCodingPortal,
    openLessonsHub,
    openLesson,
    openProblem,
    openList,
    syncFromUrl,
    getActiveLessonNum: () =>
      activeModule && CODING_MODULES[activeModule]
        ? CODING_MODULES[activeModule].lessonNum
        : null,
    getActiveProbId: (modKey = activeModule) =>
      modKey && CODING_MODULES[modKey] ? CODING_MODULES[modKey].activeProbId : null,
  };

  // Re-render if initial URL already pointed to ?portal=coding or ?portal=coding-2
  const initPortal = new URLSearchParams(window.location.search).get("portal");
  if (initPortal === "coding" || initPortal === "coding-2") {
    renderCodingPortal();
  }
})();
