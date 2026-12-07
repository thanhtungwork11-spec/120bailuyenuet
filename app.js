(function () {
  "use strict";

  // Bảo toàn 100% các khóa lưu trữ cũ của người dùng trên Vercel
  const STORAGE_KEY = "py_practice_progress_v1"; // Tiến độ 120 bài Python
  const CT_STORAGE_KEY = "py_ct_uet_progress_v1"; // Tiến độ 100 câu CT UET
  const EXAM_HISTORY_KEY = "py_practice_exam_history_v1"; // Lịch sử thi ngẫu nhiên 20 câu
  const CK_HISTORY_KEY = "py_ck_exam_history_v1"; // Lịch sử làm Đề CK File 1 (20 câu)
  const GK_HISTORY_KEY = "py_gk_midterm_history_v1"; // Lịch sử làm Đề GK Tiếng Việt (100 điểm)
  const MOCK_HISTORY_KEY = "py_mock_synth_history_v1"; // Lịch sử làm Đề Thi Thử Tổng Hợp (100 điểm)
  const PREF_NEW_TAB_KEY = "py_practice_open_new_tab_v1";
  const OPEN_TABS_KEY = "py_practice_open_tabs_v2";
  const EXAM_QUESTION_COUNT = 20;
  const CK_TIME_LIMIT_SEC = 24 * 60; // 24 phút chuẩn đề CK UET File 1

  const pyExercises = window.EXERCISES || [];
  const ctExercises = window.CT_EXERCISES || [];
  const ckQuestions = window.CK_EXAM_QUESTIONS || [];

  const fallbackPaper = {
    title: "Đề Thi Tư Duy Tính Toán",
    institution: "UET - VNU",
    totalMarks: 100,
    defaultDurationSec: 3600,
    instructions: [],
    sections: [],
    questions: [],
  };

  const gkMidterm = window.GK_MIDTERM_EXAM || fallbackPaper;
  const mockSynth = window.MOCK_SYNTH_EXAM || fallbackPaper;

  const pyMap = new Map(pyExercises.map((ex) => [ex.id, ex]));
  const ctMap = new Map(ctExercises.map((ex) => [ex.id, ex]));
  const ckMap = new Map(ckQuestions.map((q) => [q.id, q]));

  const LETTERS = ["A", "B", "C", "D", "E", "F"];

  // Dữ liệu lưu trữ
  let pyProgress = loadJson(STORAGE_KEY, {});
  let ctProgress = loadJson(CT_STORAGE_KEY, {});
  let randomExamHistory = loadArray(EXAM_HISTORY_KEY);
  let ckExamHistory = loadArray(CK_HISTORY_KEY);
  let gkExamHistory = loadArray(GK_HISTORY_KEY);
  let mockExamHistory = loadArray(MOCK_HISTORY_KEY);

  // Danh sách tab bài tập đang mở: "py:1", "ct:5"
  let openTabs = loadOpenTabs();
  // activeTab: "list" | "ct-list" | "gk-midterm" | "mock-synth" | "ck-exam" | "exam" | "py:<id>" | "ct:<id>"
  let activeTab = "list";
  let lastListTab = "list";

  const sessionState = {};

  const listFilters = {
    list: { status: "all", section: "all", search: "" },
    "ct-list": { status: "all", section: "all", search: "" },
  };

  // Trạng thái cho 2 tab Kiểm tra trắc nghiệm ("ck-exam" và "exam")
  const examModes = {
    "ck-exam": {
      timed24m: true,
      shuffleOrder: false,
      active: null,
      reviewId: null,
      reviewFilter: "all",
    },
    exam: {
      pool: "all220",
      active: null,
      reviewId: null,
      reviewFilter: "all",
    },
  };

  // Cấu hình & trạng thái chung cho các Đề thi cấu trúc 3 Phần - 100 Điểm ("gk-midterm" & "mock-synth")
  const structuredExams = {
    "gk-midterm": {
      icon: "📕",
      shortName: "Đề GK UET",
      tabTitle: "Đề GK UET - Tiếng Việt",
      docTitle: "Đề Thi Giữa Kỳ Tư Duy Tính Toán UET (Tiếng Việt - 100 Điểm)",
      subtitleDesc:
        "Bản dịch Tiếng Việt chuẩn học thuật (kèm nguyên bản tiếng Anh đối chiếu).",
      paperBtnLabel: "📄 Xem trọn bộ Đề dịch Tiếng Việt",
      data: gkMidterm,
      qMap: new Map((gkMidterm.questions || []).map((q) => [q.id, q])),
      storageKey: GK_HISTORY_KEY,
      getHistory: () => gkExamHistory,
      setHistory: (arr) => {
        gkExamHistory = arr;
      },
      timed60m: true,
      view: "lobby", // "lobby" | "paper"
      paperShowAnswers: false,
      active: null,
      reviewId: null,
      sectionFilter: "all",
    },
    "mock-synth": {
      icon: "📙",
      shortName: "Đề Thi Thử",
      tabTitle: "Đề Thi Thử Tổng Hợp",
      docTitle: "Đề Thi Thử Tổng Hợp Học Phần Tư Duy Tính Toán (100 Điểm)",
      subtitleDesc:
        "Đề thi thử tổng hợp 3 phần (Trắc nghiệm, Tự luận ngắn, Tự luận dài) trên thang điểm 100.",
      paperBtnLabel: "📄 Xem toàn bộ nội dung Đề thi",
      data: mockSynth,
      qMap: new Map((mockSynth.questions || []).map((q) => [q.id, q])),
      storageKey: MOCK_HISTORY_KEY,
      getHistory: () => mockExamHistory,
      setHistory: (arr) => {
        mockExamHistory = arr;
      },
      timed60m: true,
      view: "lobby",
      paperShowAnswers: false,
      active: null,
      reviewId: null,
      sectionFilter: "all",
    },
  };

  let examTimerId = null;

  const syncChannel =
    typeof BroadcastChannel !== "undefined"
      ? new BroadcastChannel("py_practice_sync")
      : null;

  // DOM Elements
  const statCompletedEl = document.getElementById("statCompleted");
  const statCtCompletedEl = document.getElementById("statCtCompleted");
  const statSubmissionsEl = document.getElementById("statSubmissions");
  const listBannerHeadingEl = document.getElementById("listBannerHeading");
  const progressPercentEl = document.getElementById("progressPercent");
  const progressBarFillEl = document.getElementById("progressBarFill");
  const progressBarTrackEl = document.getElementById("progressBarTrack");
  const tabBarEl = document.getElementById("tabBar");
  const listViewEl = document.getElementById("listView");
  const exerciseViewEl = document.getElementById("exerciseView");
  const examViewEl = document.getElementById("examView");
  const midtermViewEl = document.getElementById("midtermView");
  const exerciseListEl = document.getElementById("exerciseList");
  const exerciseWorkspaceEl = document.getElementById("exerciseWorkspace");
  const examWorkspaceEl = document.getElementById("examWorkspace");
  const midtermWorkspaceEl = document.getElementById("midtermWorkspace");
  const listMetaEl = document.getElementById("listMeta");
  const searchInputEl = document.getElementById("searchInput");
  const sectionSelectEl = document.getElementById("sectionSelect");
  const newBrowserTabToggleEl = document.getElementById("newBrowserTabToggle");
  const resetAllBtnEl = document.getElementById("resetAllBtn");

  // ==================== STORAGE HELPERS ====================
  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function loadArray(key) {
    const val = loadJson(key, []);
    return Array.isArray(val) ? val : [];
  }

  function notifySync() {
    if (syncChannel) {
      try {
        syncChannel.postMessage({ type: "SYNC_STORAGE" });
      } catch (_) {}
    }
  }

  function saveBankProgress(bank) {
    try {
      if (bank === "ct") {
        localStorage.setItem(CT_STORAGE_KEY, JSON.stringify(ctProgress));
      } else {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(pyProgress));
      }
      notifySync();
    } catch (_) {}
  }

  function saveHistoryByMode(mode) {
    try {
      if (mode === "ck-exam") {
        localStorage.setItem(CK_HISTORY_KEY, JSON.stringify(ckExamHistory));
      } else if (structuredExams[mode]) {
        const cfg = structuredExams[mode];
        localStorage.setItem(cfg.storageKey, JSON.stringify(cfg.getHistory()));
      } else {
        localStorage.setItem(
          EXAM_HISTORY_KEY,
          JSON.stringify(randomExamHistory)
        );
      }
      notifySync();
    } catch (_) {}
  }

  function isStructuredTab(tab) {
    return Object.prototype.hasOwnProperty.call(structuredExams, tab);
  }

  function parseExerciseTabKey(tabKey) {
    if (typeof tabKey !== "string") return null;
    const m = /^(py|ct):(\d+)$/.exec(tabKey);
    if (!m) return null;
    return { bank: m[1], id: Number(m[2]) };
  }

  function isValidExerciseTabKey(tabKey) {
    const parsed = parseExerciseTabKey(tabKey);
    if (!parsed) return false;
    return parsed.bank === "ct"
      ? ctMap.has(parsed.id)
      : pyMap.has(parsed.id);
  }

  function loadOpenTabs() {
    try {
      const raw = sessionStorage.getItem(OPEN_TABS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed)
        ? parsed.filter((k) => typeof k === "string" && isValidExerciseTabKey(k))
        : [];
    } catch (_) {
      return [];
    }
  }

  function saveOpenTabs() {
    try {
      sessionStorage.setItem(OPEN_TABS_KEY, JSON.stringify(openTabs));
    } catch (_) {}
  }

  function getBankExercise(bank, id) {
    return bank === "ct" ? ctMap.get(id) : pyMap.get(id);
  }

  function getBankList(bank) {
    return bank === "ct" ? ctExercises : pyExercises;
  }

  function getItemProgress(bank, id) {
    const store = bank === "ct" ? ctProgress : pyProgress;
    return store[id] || { completed: false, validSubmissions: 0 };
  }

  function setItemProgress(bank, id, val) {
    if (bank === "ct") {
      ctProgress[id] = val;
    } else {
      pyProgress[id] = val;
    }
    saveBankProgress(bank);
  }

  function getSession(bank, id) {
    const key = `${bank}:${id}`;
    if (!sessionState[key]) {
      const itemProg = getItemProgress(bank, id);
      const ex = getBankExercise(bank, id);
      sessionState[key] = {
        selectedIndex: itemProg.completed && ex ? ex.correctIndex : null,
        feedback: null,
        showAnswer: itemProg.completed,
      };
    }
    return sessionState[key];
  }

  function formatNum(id) {
    return String(id).padStart(3, "0");
  }

  function formatPrefix(bank, id) {
    return bank === "ct" ? `CT ${formatNum(id)}` : `Bài ${formatNum(id)}`;
  }

  function formatMarks(num) {
    const rounded = Math.round(num * 10) / 10;
    return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const mins = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
  }

  function formatDateTime(ts) {
    try {
      return new Intl.DateTimeFormat("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date(ts));
    } catch (_) {
      return new Date(ts).toLocaleString();
    }
  }

  function getScoreTier(score10) {
    if (score10 >= 8) return "high";
    if (score10 >= 5) return "mid";
    return "low";
  }

  function getScoreLabel(score10) {
    if (score10 >= 9) return "Xuất sắc";
    if (score10 >= 8) return "Giỏi";
    if (score10 >= 6.5) return "Khá";
    if (score10 >= 5) return "Đạt";
    return "Cần ôn thêm";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatRichText(text) {
    const parts = String(text || "").split(/```python\n([\s\S]*?)```/g);
    let html = "";
    for (let i = 0; i < parts.length; i++) {
      if (i % 2 === 0) {
        if (parts[i]) {
          html += `<div class="answer-explanation">${escapeHtml(parts[i].trim())}</div>`;
        }
      } else {
        html += `
          <div class="code-block-wrap" style="margin: 10px 0;">
            <div class="code-block-header"><span>Python 3 — Ví dụ minh họa</span></div>
            <pre class="code-block"><code>${escapeHtml(parts[i].trim())}</code></pre>
          </div>
        `;
      }
    }
    return html;
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  // ==================== ĐỒNG BỘ URL ====================
  function initFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const baiParam = Number(params.get("bai"));
    const ctParam = Number(params.get("ct"));
    const tabParam = params.get("tab");

    if (
      tabParam === "ct-list" ||
      tabParam === "gk-midterm" ||
      tabParam === "mock-synth" ||
      tabParam === "ck-exam" ||
      tabParam === "exam"
    ) {
      activeTab = tabParam;
      if (tabParam === "ct-list") lastListTab = "ct-list";
    } else if (ctParam && ctMap.has(ctParam)) {
      const key = `ct:${ctParam}`;
      if (!openTabs.includes(key)) {
        openTabs.push(key);
        saveOpenTabs();
      }
      activeTab = key;
      lastListTab = "ct-list";
    } else if (baiParam && pyMap.has(baiParam)) {
      const key = `py:${baiParam}`;
      if (!openTabs.includes(key)) {
        openTabs.push(key);
        saveOpenTabs();
      }
      activeTab = key;
      lastListTab = "list";
    } else {
      activeTab = "list";
      lastListTab = "list";
    }

    try {
      newBrowserTabToggleEl.checked =
        localStorage.getItem(PREF_NEW_TAB_KEY) === "1";
    } catch (_) {}
  }

  function syncUrl(replace) {
    const url = new URL(window.location.href);
    url.searchParams.delete("bai");
    url.searchParams.delete("ct");
    url.searchParams.delete("tab");

    const parsedEx = parseExerciseTabKey(activeTab);
    if (activeTab === "list") {
      document.title = "120 Bài Tập Python — Luyện Tập UET";
    } else if (activeTab === "ct-list") {
      url.searchParams.set("tab", "ct-list");
      document.title = "100 Câu Tư Duy Tính Toán & Python UET";
    } else if (isStructuredTab(activeTab)) {
      url.searchParams.set("tab", activeTab);
      document.title = structuredExams[activeTab].docTitle;
    } else if (activeTab === "ck-exam") {
      url.searchParams.set("tab", "ck-exam");
      document.title = "Đề Kiểm Tra CK Tư Duy Tính Toán UET (20 Câu)";
    } else if (activeTab === "exam") {
      url.searchParams.set("tab", "exam");
      document.title = "Thi Thử Ngẫu Nhiên 20 Câu — Python UET";
    } else if (parsedEx) {
      const ex = getBankExercise(parsedEx.bank, parsedEx.id);
      if (parsedEx.bank === "ct") {
        url.searchParams.set("ct", String(parsedEx.id));
      } else {
        url.searchParams.set("bai", String(parsedEx.id));
      }
      if (ex) {
        document.title = `${formatPrefix(parsedEx.bank, parsedEx.id)}: ${ex.title}`;
      }
    }

    try {
      if (replace) {
        window.history.replaceState({ activeTab }, "", url.toString());
      } else {
        window.history.pushState({ activeTab }, "", url.toString());
      }
    } catch (_) {}
  }

  // ==================== HEADER STATS & TAB BAR ====================
  function countBankStats(bank) {
    const list = getBankList(bank);
    let completed = 0;
    let submissions = 0;
    for (const ex of list) {
      const p = getItemProgress(bank, ex.id);
      if (p.completed) completed++;
      submissions += p.validSubmissions || 0;
    }
    return { completed, total: list.length, submissions };
  }

  function renderHeaderStats() {
    const pyStats = countBankStats("py");
    const ctStats = countBankStats("ct");
    statCompletedEl.textContent = `${pyStats.completed}/${pyStats.total}`;
    statCtCompletedEl.textContent = `${ctStats.completed}/${ctStats.total}`;
    statSubmissionsEl.textContent = String(
      pyStats.submissions + ctStats.submissions
    );
  }

  function renderTabBar() {
    const pyStats = countBankStats("py");
    const ctStats = countBankStats("ct");

    const gkCfg = structuredExams["gk-midterm"];
    const gkBadge = gkCfg.active
      ? " (Đang thi)"
      : gkCfg.getHistory().length > 0
      ? ` (${gkCfg.getHistory().length})`
      : "";

    const mockCfg = structuredExams["mock-synth"];
    const mockBadge = mockCfg.active
      ? " (Đang thi)"
      : mockCfg.getHistory().length > 0
      ? ` (${mockCfg.getHistory().length})`
      : "";

    const ckBadge = examModes["ck-exam"].active
      ? " (Đang thi)"
      : ckExamHistory.length > 0
      ? ` (${ckExamHistory.length})`
      : "";

    const randBadge = examModes.exam.active
      ? " (Đang làm)"
      : randomExamHistory.length > 0
      ? ` (${randomExamHistory.length})`
      : "";

    let html = `
      <button type="button" class="tab-item ${activeTab === "list" ? "active" : ""}" data-tab="list">
        <span>📋</span>
        <span class="tab-label">120 Bài Python (${pyStats.completed}/${pyStats.total})</span>
      </button>
      <button type="button" class="tab-item ${activeTab === "ct-list" ? "active" : ""}" data-tab="ct-list">
        <span>📘</span>
        <span class="tab-label">100 Câu CT UET (${ctStats.completed}/${ctStats.total})</span>
      </button>
      <button type="button" class="tab-item ${activeTab === "gk-midterm" ? "active" : ""}" data-tab="gk-midterm">
        <span>📕</span>
        <span class="tab-label">Đề GK UET - Tiếng Việt${gkBadge}</span>
      </button>
      <button type="button" class="tab-item ${activeTab === "mock-synth" ? "active" : ""}" data-tab="mock-synth">
        <span>📙</span>
        <span class="tab-label">Đề Thi Thử Tổng Hợp${mockBadge}</span>
      </button>
      <button type="button" class="tab-item ${activeTab === "ck-exam" ? "active" : ""}" data-tab="ck-exam">
        <span>🎓</span>
        <span class="tab-label">Đề CK UET - File 1${ckBadge}</span>
      </button>
      <button type="button" class="tab-item ${activeTab === "exam" ? "active" : ""}" data-tab="exam">
        <span>🎲</span>
        <span class="tab-label">Thi ngẫu nhiên 20 câu${randBadge}</span>
      </button>
    `;

    for (const tabKey of openTabs) {
      const parsed = parseExerciseTabKey(tabKey);
      if (!parsed) continue;
      const ex = getBankExercise(parsed.bank, parsed.id);
      if (!ex) continue;
      const done = getItemProgress(parsed.bank, parsed.id).completed;
      const isActive = activeTab === tabKey;
      html += `
        <div class="tab-item ${isActive ? "active" : ""} ${done ? "completed-tab" : ""}" data-tab="${tabKey}" role="button" tabindex="0">
          <span class="tab-mini-check" aria-hidden="true">${done ? "✓" : ""}</span>
          <span class="tab-label">${formatPrefix(parsed.bank, parsed.id)}: ${escapeHtml(ex.title)}</span>
          <button type="button" class="tab-close" data-close-tab="${tabKey}" title="Đóng tab bài này" aria-label="Đóng tab">×</button>
        </div>
      `;
    }

    tabBarEl.innerHTML = html;
  }

  // ==================== DANH SÁCH BÀI TẬP (TAB 120 CÂU & TAB 100 CÂU CT UET) ====================
  function populateSectionOptions(listTabName) {
    const f = listFilters[listTabName];
    if (listTabName === "ct-list") {
      const sections = [];
      for (const ex of ctExercises) {
        if (!sections.includes(ex.section)) sections.push(ex.section);
      }
      let optsHtml = `<option value="all">Tất cả chủ đề (${ctExercises.length} câu)</option>`;
      for (const sec of sections) {
        optsHtml += `<option value="${escapeHtml(sec)}">• ${escapeHtml(sec)}</option>`;
      }
      sectionSelectEl.innerHTML = optsHtml;
    } else {
      sectionSelectEl.innerHTML = `
        <option value="all">Tất cả chủ đề (120 bài)</option>
        <option value="part1">Phần 1: Python Hardcore (Bài 1–100)</option>
        <option value="part2">Phần 2: Code &amp; Lỗi Hệ Thống (Bài 101–120)</option>
        <option value="Hardcore — Control Flow & Logic">• Control Flow &amp; Logic</option>
        <option value="Hardcore — Functions, Scope & Closures">• Functions, Scope &amp; Closures</option>
        <option value="Hardcore — Memory, Data Structures & Mutability">• Memory &amp; Data Structures</option>
        <option value="Hardcore — Built-ins & Iterators">• Built-ins &amp; Iterators</option>
        <option value="Hardcore — OOP & Data Model">• OOP &amp; Data Model</option>
        <option value="Hardcore — Algorithms & Complexity">• Algorithms &amp; Complexity</option>
        <option value="Hardcore — Python Internals & Edge Cases">• Python Internals &amp; Edge Cases</option>
      `;
    }

    sectionSelectEl.value = f.section;
    if (sectionSelectEl.value !== f.section) {
      f.section = "all";
      sectionSelectEl.value = "all";
    }
  }

  function renderListView(listTabName) {
    const isCt = listTabName === "ct-list";
    const bank = isCt ? "ct" : "py";
    const stats = countBankStats(bank);
    const f = listFilters[listTabName];

    listBannerHeadingEl.textContent = isCt
      ? "Bộ 100 câu Tư duy tính toán & Python UET (Ôn thi GK / CK)"
      : "Danh sách 120 bài tập Python (Hardcore & Lỗi hệ thống)";

    const pct =
      stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;
    progressPercentEl.textContent = `${pct}%`;
    progressBarFillEl.style.width = `${pct}%`;
    progressBarTrackEl.setAttribute("aria-valuemax", String(stats.total));
    progressBarTrackEl.setAttribute("aria-valuenow", String(stats.completed));

    searchInputEl.value = f.search;
    searchInputEl.placeholder = isCt
      ? "Tìm theo số câu hoặc chủ đề (VD: CT 015, Decomposition, File I/O, assert...)"
      : "Tìm theo số bài hoặc tiêu đề (VD: Bài 12, MRO, Closure, KeyError...)";

    document.querySelectorAll(".filter-chip[data-status]").forEach((chip) => {
      chip.classList.toggle(
        "active",
        chip.getAttribute("data-status") === f.status
      );
    });

    populateSectionOptions(listTabName);
    renderFilteredRows(listTabName);
  }

  function renderFilteredRows(listTabName) {
    const isCt = listTabName === "ct-list";
    const bank = isCt ? "ct" : "py";
    const list = getBankList(bank);
    const f = listFilters[listTabName];
    const q = f.search.trim().toLowerCase();

    const filtered = list.filter((ex) => {
      const done = getItemProgress(bank, ex.id).completed;
      if (f.status === "todo" && done) return false;
      if (f.status === "done" && !done) return false;

      if (!isCt && f.section === "part1" && ex.part !== 1) return false;
      if (!isCt && f.section === "part2" && ex.part !== 2) return false;
      if (
        f.section !== "all" &&
        f.section !== "part1" &&
        f.section !== "part2" &&
        ex.section !== f.section
      ) {
        return false;
      }

      if (q) {
        const prefixStr = `${formatPrefix(bank, ex.id)} bài ${ex.id} câu ${ex.id} ${formatNum(ex.id)}`;
        const hay = `${prefixStr} ${ex.title} ${ex.section}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });

    listMetaEl.textContent = `Hiển thị ${filtered.length} / ${list.length} bài tập`;

    if (filtered.length === 0) {
      exerciseListEl.innerHTML = `
        <div class="empty-state">
          Không tìm thấy bài tập nào khớp với bộ lọc hiện tại.
        </div>
      `;
      return;
    }

    exerciseListEl.innerHTML = filtered
      .map((ex) => {
        const p = getItemProgress(bank, ex.id);
        const done = p.completed;
        const subs = p.validSubmissions || 0;
        const href = isCt ? `?ct=${ex.id}` : `?bai=${ex.id}`;
        const tabKey = `${bank}:${ex.id}`;

        return `
          <div class="exercise-row ${done ? "is-completed" : ""}" data-open-key="${tabKey}" data-open-href="${href}" role="listitem" tabindex="0">
            <div class="row-left">
              <span class="status-checkbox ${done ? "checked" : ""}" title="${done ? "Đã hoàn thành" : "Chưa hoàn thành"}" aria-hidden="true">
                <svg viewBox="0 0 20 20" fill="none">
                  <path d="M4.5 10.5L8.25 14.25L15.5 6.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </span>
              <span class="exercise-num">${formatPrefix(bank, ex.id)}</span>
              <div class="row-title-group">
                <div class="exercise-title">${escapeHtml(ex.title)}</div>
                <div class="exercise-sub">${escapeHtml(ex.section)}</div>
              </div>
            </div>
            <div class="row-right">
              <span class="submission-badge" title="Số lần nộp bài hợp lệ (làm sai không tính)">Đã nộp: ${subs}</span>
              <span class="status-label">${done ? "✓ Đã hoàn thành" : "Làm bài"}</span>
              <a href="${href}" target="_blank" rel="noopener" class="btn-new-tab-icon" data-new-tab-link="1" title="Mở bài tập này trong tab trình duyệt mới">↗</a>
            </div>
          </div>
        `;
      })
      .join("");
  }

  // ==================== BÀI TẬP ĐƠN LẺ TRONG TAB ====================
  function renderExerciseWorkspace(tabKey) {
    const parsed = parseExerciseTabKey(tabKey);
    if (!parsed) return;
    const { bank, id } = parsed;
    const list = getBankList(bank);
    const ex = getBankExercise(bank, id);
    if (!ex) return;

    const p = getItemProgress(bank, id);
    const sess = getSession(bank, id);
    const done = p.completed;
    const subs = p.validSubmissions || 0;

    const prevKey = id > 1 ? `${bank}:${id - 1}` : "";
    const nextKey = id < list.length ? `${bank}:${id + 1}` : "";
    const backLabel =
      bank === "ct"
        ? "← Quay lại danh sách 100 câu CT UET"
        : "← Quay lại danh sách 120 bài Python";

    const optionsHtml = ex.options
      .map((optText, idx) => {
        const isSelected = sess.selectedIndex === idx;
        const isWrongAttempt =
          sess.feedback &&
          sess.feedback.type === "wrong" &&
          sess.feedback.wrongIndex === idx;
        const isCorrectRevealed =
          done && sess.showAnswer && idx === ex.correctIndex;

        const classes = [
          "option-card",
          isSelected ? "selected" : "",
          isWrongAttempt ? "wrong-attempt" : "",
          isCorrectRevealed ? "correct-revealed" : "",
        ]
          .filter(Boolean)
          .join(" ");

        return `
          <button type="button" class="${classes}" data-select-opt="${idx}">
            <span class="option-letter">${LETTERS[idx]}</span>
            <span class="option-text">${escapeHtml(optText)}</span>
          </button>
        `;
      })
      .join("");

    let feedbackHtml = "";
    if (sess.feedback) {
      feedbackHtml = `
        <div class="feedback-banner ${sess.feedback.type}" role="alert">
          <div>${sess.feedback.message}</div>
        </div>
      `;
    }

    let answerPanelHtml = "";
    if (!done) {
      answerPanelHtml = `
        <div class="answer-locked-box">
          <span>🔒</span>
          <span><strong>Đáp án đang khóa:</strong> Hãy hoàn thành chính xác bài tập này để mở khóa đáp án và giải thích chi tiết. (Các lần nộp sai không bị tính vào số lần nộp bài).</span>
        </div>
      `;
    } else if (sess.showAnswer) {
      const rightLetter = LETTERS[ex.correctIndex];
      const rightText = ex.options[ex.correctIndex];
      answerPanelHtml = `
        <div class="answer-unlocked-box">
          <div class="answer-unlocked-title">
            <span>✅ Đáp án &amp; Giải thích chi tiết</span>
          </div>
          <div class="answer-correct-line">${rightLetter}. ${escapeHtml(rightText)}</div>
          <div class="answer-explanation">${escapeHtml(ex.explanation)}</div>
        </div>
      `;
    }

    exerciseWorkspaceEl.innerHTML = `
      <article class="workspace-card">
        <div class="workspace-topbar">
          <button type="button" class="btn-back-list" data-back-bank="${bank}">
            ${backLabel}
          </button>
          <div class="nav-arrows">
            <button type="button" class="btn-nav" data-goto-key="${prevKey}" ${!prevKey ? "disabled" : ""}>
              ← Bài trước
            </button>
            <button type="button" class="btn-nav" data-goto-key="${nextKey}" ${!nextKey ? "disabled" : ""}>
              Bài tiếp →
            </button>
          </div>
        </div>

        <div class="workspace-body">
          <div class="exercise-header">
            <div class="exercise-title-wrap">
              <span class="status-checkbox ${done ? "checked" : ""}" style="margin-top: 4px;" title="${done ? "Đã hoàn thành" : "Chưa hoàn thành"}">
                <svg viewBox="0 0 20 20" fill="none">
                  <path d="M4.5 10.5L8.25 14.25L15.5 6.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </span>
              <div>
                <div class="exercise-meta-tags">
                  <span class="exercise-num">${formatPrefix(bank, ex.id)} / ${list.length}</span>
                  <span class="tag-section">${escapeHtml(ex.section)}</span>
                  <span class="tag-submissions">Số lần nộp hợp lệ: <strong>${subs}</strong></span>
                  ${done ? '<span class="tag-done">✓ Đã hoàn thành</span>' : ""}
                </div>
                <h2 class="workspace-heading">${escapeHtml(ex.title)}</h2>
              </div>
            </div>
          </div>

          <p class="question-prompt">${escapeHtml(ex.prompt)}</p>

          ${
            ex.code
              ? `
            <div class="code-block-wrap">
              <div class="code-block-header">
                <span>Python 3</span>
                <span>${formatPrefix(bank, ex.id)}</span>
              </div>
              <pre class="code-block"><code>${escapeHtml(ex.code)}</code></pre>
            </div>
          `
              : ""
          }

          <div class="options-grid" role="radiogroup" aria-label="Các phương án trả lời">
            ${optionsHtml}
          </div>

          ${feedbackHtml}

          <div class="submit-row">
            <button type="button" class="btn-submit" id="submitAnswerBtn" ${sess.selectedIndex === null ? "disabled" : ""}>
              Nộp bài
            </button>
            ${
              done
                ? `
              <button type="button" class="btn-toggle-answer" id="toggleAnswerBtn">
                ${sess.showAnswer ? "Ẩn đáp án" : "👁️ Xem đáp án & giải thích"}
              </button>
            `
                : ""
            }
            ${
              done && nextKey
                ? `
              <button type="button" class="btn-next-green" data-goto-key="${nextKey}">
                Sang ${formatPrefix(bank, id + 1)} →
              </button>
            `
                : ""
            }
          </div>

          ${answerPanelHtml}
        </div>
      </article>
    `;
  }

  // ==================== BỘ ĐỒNG HỒ DÙNG CHUNG CHO CÁC BÀI THI ====================
  function syncExamTimer() {
    const anyActive =
      examModes["ck-exam"].active ||
      examModes.exam.active ||
      structuredExams["gk-midterm"].active ||
      structuredExams["mock-synth"].active;

    if (!anyActive) {
      if (examTimerId !== null) {
        window.clearInterval(examTimerId);
        examTimerId = null;
      }
      return;
    }

    if (examTimerId !== null) return;

    examTimerId = window.setInterval(() => {
      // Hết giờ tự nộp Đề CK File 1
      const ckAct = examModes["ck-exam"].active;
      if (ckAct && ckAct.limitSec > 0) {
        const remain =
          ckAct.limitSec - Math.floor((Date.now() - ckAct.startedAt) / 1000);
        if (remain <= 0) {
          submitExamForMode("ck-exam", true);
          return;
        }
      }

      // Hết giờ tự nộp các đề cấu trúc 100 điểm ("gk-midterm" & "mock-synth")
      for (const sKey of Object.keys(structuredExams)) {
        const sAct = structuredExams[sKey].active;
        if (sAct && sAct.limitSec > 0) {
          const remain =
            sAct.limitSec - Math.floor((Date.now() - sAct.startedAt) / 1000);
          if (remain <= 0) {
            submitStructuredExam(sKey, true);
            return;
          }
        }
      }

      // Cập nhật hiển thị đồng hồ trên tab đang mở
      if (isStructuredTab(activeTab) && structuredExams[activeTab].active) {
        const curAct = structuredExams[activeTab].active;
        const timerEl = document.getElementById("midtermTimerText");
        if (timerEl) {
          const elapsed = Math.floor((Date.now() - curAct.startedAt) / 1000);
          if (curAct.limitSec > 0) {
            const remain = Math.max(0, curAct.limitSec - elapsed);
            timerEl.textContent = `⏳ Còn lại: ${formatDuration(remain)}`;
            timerEl.classList.toggle("urgent", remain <= 180);
          } else {
            timerEl.textContent = `⏱ ${formatDuration(elapsed)}`;
            timerEl.classList.remove("urgent");
          }
        }
      } else if (
        (activeTab === "ck-exam" || activeTab === "exam") &&
        examModes[activeTab].active
      ) {
        const curAct = examModes[activeTab].active;
        const timerEl = document.getElementById("examTimerText");
        if (timerEl) {
          const elapsed = Math.floor((Date.now() - curAct.startedAt) / 1000);
          if (curAct.limitSec > 0) {
            const remain = Math.max(0, curAct.limitSec - elapsed);
            timerEl.textContent = `⏳ Còn lại: ${formatDuration(remain)}`;
            timerEl.classList.toggle("urgent", remain <= 120);
          } else {
            timerEl.textContent = `⏱ ${formatDuration(elapsed)}`;
            timerEl.classList.remove("urgent");
          }
        }
      }
    }, 1000);
  }

  // ==================== ĐỀ THI CẤU TRÚC 100 ĐIỂM (ĐỀ GK TIẾNG VIỆT & ĐỀ THI THỬ TỔNG HỢP) ====================
  function countStructuredAnswered(cfg, act) {
    let c = 0;
    for (const q of cfg.data.questions) {
      if (q.type === "mcq") {
        if (Object.prototype.hasOwnProperty.call(act.mcqAnswers, q.id)) c++;
      } else {
        const txt = (act.essays[q.id] || "").trim();
        if (txt.length > 0) c++;
      }
    }
    return c;
  }

  function evaluateEssayRubric(q, text) {
    const clean = String(text || "").trim().toLowerCase();
    if (clean.length < 10) {
      return q.rubric.map(() => false);
    }
    return q.rubric.map((crit) => {
      const kws = crit.keywords || [];
      let hits = 0;
      for (const kw of kws) {
        if (clean.includes(String(kw).toLowerCase())) {
          hits++;
        }
      }
      const threshold = kws.length <= 2 ? 1 : 2;
      return hits >= threshold;
    });
  }

  function recalcStructuredRecordTotals(cfg, record) {
    const secScores = { 1: 0, 2: 0, 3: 0 };
    for (const item of record.items) {
      const q = cfg.qMap.get(item.id);
      if (!q) continue;
      let earned = 0;
      if (q.type === "mcq") {
        earned = item.selectedIndex === q.correctIndex ? q.marks : 0;
      } else if (Array.isArray(item.achieved)) {
        q.rubric.forEach((crit, idx) => {
          if (item.achieved[idx]) earned += crit.points;
        });
      }
      item.earned = Math.round(earned * 10) / 10;
      secScores[q.sectionId] =
        Math.round((secScores[q.sectionId] + item.earned) * 10) / 10;
    }

    const totalEarned =
      Math.round((secScores[1] + secScores[2] + secScores[3]) * 10) / 10;
    record.secScores = secScores;
    record.totalEarned = totalEarned;
    record.score10 = Math.round(totalEarned) / 10;
  }

  function startStructuredExam(modeKey) {
    const cfg = structuredExams[modeKey];
    if (!cfg) return;
    cfg.active = {
      startedAt: Date.now(),
      limitSec: cfg.timed60m ? cfg.data.defaultDurationSec || 3600 : 0,
      mcqAnswers: {},
      essays: {},
    };
    cfg.reviewId = null;
    cfg.view = "lobby";
    syncExamTimer();
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function submitStructuredExam(modeKey, autoTimeout = false) {
    const cfg = structuredExams[modeKey];
    if (!cfg || !cfg.active) return;
    const act = cfg.active;

    const totalQ = cfg.data.questions.length;
    const answered = countStructuredAnswered(cfg, act);
    const missing = totalQ - answered;

    if (!autoTimeout && missing > 0) {
      const ok = window.confirm(
        `Bạn còn ${missing}/${totalQ} câu chưa làm. Bạn có chắc muốn nộp bài và chấm điểm ngay không?`
      );
      if (!ok) return;
    }

    let durationSec = Math.max(
      1,
      Math.floor((Date.now() - act.startedAt) / 1000)
    );
    if (act.limitSec > 0 && durationSec > act.limitSec) {
      durationSec = act.limitSec;
    }

    const items = cfg.data.questions.map((q) => {
      if (q.type === "mcq") {
        const sel = Object.prototype.hasOwnProperty.call(act.mcqAnswers, q.id)
          ? act.mcqAnswers[q.id]
          : null;
        return {
          id: q.id,
          type: "mcq",
          selectedIndex: sel,
          earned: sel === q.correctIndex ? q.marks : 0,
        };
      }
      const essayText = act.essays[q.id] || "";
      const achieved = evaluateEssayRubric(q, essayText);
      return {
        id: q.id,
        type: "essay",
        essayText,
        achieved,
        earned: 0,
      };
    });

    const record = {
      id: `${modeKey}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      timestamp: Date.now(),
      label: autoTimeout
        ? `${cfg.shortName} (Hết giờ tự nộp)`
        : act.limitSec > 0
        ? `${cfg.shortName} (60 phút)`
        : `${cfg.shortName} (Tự do)`,
      durationSec,
      totalMarks: cfg.data.totalMarks || 100,
      items,
      secScores: { 1: 0, 2: 0, 3: 0 },
      totalEarned: 0,
      score10: 0,
    };

    recalcStructuredRecordTotals(cfg, record);
    const hist = cfg.getHistory();
    hist.unshift(record);
    saveHistoryByMode(modeKey);

    cfg.active = null;
    cfg.reviewId = record.id;
    cfg.sectionFilter = "all";
    activeTab = modeKey;
    syncExamTimer();
    syncUrl(false);
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelStructuredExam(modeKey) {
    const cfg = structuredExams[modeKey];
    if (!cfg || !cfg.active) return;
    const ok = window.confirm(
      `Bạn có chắc muốn hủy lượt làm "${cfg.shortName}" này? Bài đang viết sẽ không được lưu.`
    );
    if (!ok) return;
    cfg.active = null;
    syncExamTimer();
    renderAll();
  }

  function renderEnOriginHtml(q) {
    if (!q.originalEn) return "";
    return `
      <details class="en-source-details">
        <summary>🌐 Xem nguyên bản tiếng Anh</summary>
        <div class="en-source-text">${escapeHtml(q.originalEn)}</div>
      </details>
    `;
  }

  function renderStructuredPaperView(modeKey) {
    const cfg = structuredExams[modeKey];
    const paper = cfg.data;
    const canUnlockAnswers = cfg.getHistory().length > 0;
    const showAns = canUnlockAnswers && cfg.paperShowAnswers;

    const sectionsHtml = paper.sections
      .map((sec) => {
        const secQuestions = paper.questions.filter(
          (q) => q.sectionId === sec.id
        );
        const qCards = secQuestions
          .map((q) => {
            let bodyHtml = "";
            if (q.type === "mcq") {
              const opts = q.options
                .map((optText, idx) => {
                  const isRight = showAns && idx === q.correctIndex;
                  return `
                    <div class="option-card ${isRight ? "correct-revealed" : ""}" style="cursor: default;">
                      <span class="option-letter">${LETTERS[idx]}</span>
                      <span class="option-text">${escapeHtml(optText)}${isRight ? "  ✓ (Đáp án đúng)" : ""}</span>
                    </div>
                  `;
                })
                .join("");
              bodyHtml = `<div class="options-grid" style="margin-bottom: ${showAns ? "14px" : "0"};">${opts}</div>`;
              if (showAns) {
                bodyHtml += `
                  <div class="answer-unlocked-box">
                    <div class="answer-unlocked-title">💡 Giải thích chi tiết</div>
                    <div class="answer-explanation">${escapeHtml(q.explanation)}</div>
                  </div>
                `;
              }
            } else if (showAns) {
              bodyHtml = `
                <div class="answer-unlocked-box">
                  <div class="answer-unlocked-title">✅ Đáp án mẫu chuẩn (${q.marks} điểm)</div>
                  ${formatRichText(q.modelAnswer)}
                </div>
              `;
            } else {
              bodyHtml = `
                <div style="padding: 16px; border: 1px dashed var(--border-strong); border-radius: 10px; color: var(--text-muted); font-size: 13px;">
                  [ Vùng trình bày tự luận — ${q.marks} điểm ]
                </div>
              `;
            }

            return `
              <article class="exam-question-card">
                <div class="exam-q-head">
                  <div class="exercise-meta-tags" style="margin-bottom: 0;">
                    <span class="exam-q-num">Câu ${q.id}</span>
                    <span class="tag-section">${q.marks} điểm</span>
                  </div>
                </div>
                <h4 style="font-size: 16px; font-weight: 700; margin-bottom: 8px;">${escapeHtml(q.title)}</h4>
                <p class="question-prompt" style="white-space: pre-line;">${escapeHtml(q.prompt)}</p>
                ${renderEnOriginHtml(q)}
                ${
                  q.code
                    ? `
                  <div class="code-block-wrap">
                    <div class="code-block-header"><span>Python 3</span><span>Câu ${q.id}</span></div>
                    <pre class="code-block"><code>${escapeHtml(q.code)}</code></pre>
                  </div>
                `
                    : ""
                }
                ${bodyHtml}
              </article>
            `;
          })
          .join("");

        return `
          <div class="midterm-section-banner">
            <h3>${escapeHtml(sec.title)}</h3>
            <p>${escapeHtml(sec.subtitle)}</p>
          </div>
          <div class="exam-questions-stack" style="margin-bottom: 18px;">
            ${qCards}
          </div>
        `;
      })
      .join("");

    midtermWorkspaceEl.innerHTML = `
      <div class="workspace-topbar" style="border-radius: 12px; border: 1px solid var(--border); margin-bottom: 18px;">
        <button type="button" class="btn-back-list" id="gkBackFromPaperBtn">
          ← Quay lại trang chính ${escapeHtml(cfg.shortName)}
        </button>
        <div class="history-actions">
          ${
            canUnlockAnswers
              ? `
                <button type="button" class="btn-toggle-answer" id="gkTogglePaperAnsBtn">
                  ${showAns ? "Ẩn đáp án mẫu" : "👁️ Hiện đáp án & lời giải mẫu"}
                </button>
              `
              : `<span style="font-size: 12.5px; color: var(--amber);">🔒 Hoàn thành 1 lần thi để mở khóa đáp án mẫu</span>`
          }
          <button type="button" class="btn-start-exam" id="gkStartBtn">
            🚀 Bắt đầu làm bài (100 điểm)
          </button>
        </div>
      </div>

      <div class="exam-hero" style="margin-bottom: 18px;">
        <h2 class="exam-hero-title">${cfg.icon} ${escapeHtml(paper.title)}</h2>
        <p class="exam-hero-desc">${escapeHtml(paper.institution)} — Trọn bộ 3 phần (20 câu • 100 điểm).</p>
      </div>

      ${sectionsHtml}
    `;
  }

  function renderStructuredLobby(modeKey) {
    const cfg = structuredExams[modeKey];
    const paper = cfg.data;
    const hist = cfg.getHistory();
    const count = hist.length;

    let avg100 = 0;
    let best100 = 0;
    if (count > 0) {
      let sum = 0;
      for (const r of hist) {
        sum += r.totalEarned;
        if (r.totalEarned > best100) best100 = r.totalEarned;
      }
      avg100 = Math.round((sum / count) * 10) / 10;
    }

    const secRowsHtml = paper.sections
      .map(
        (s) => `
        <div class="midterm-sec-row">
          <div>
            <strong>${escapeHtml(s.title)}</strong>
            <div style="font-size: 12.5px; color: var(--text-muted);">${escapeHtml(s.subtitle)}</div>
          </div>
          <span class="exercise-num">${s.totalMarks} điểm</span>
        </div>
      `
      )
      .join("");

    const instHtml = paper.instructions
      .map((line) => `<li>${escapeHtml(line)}</li>`)
      .join("");

    const historyHtml =
      count === 0
        ? `
          <div class="empty-state">
            Chưa có lượt nộp nào cho ${escapeHtml(cfg.shortName)}. Bấm <strong>"Bắt đầu làm đề (100 điểm)"</strong> ở trên để luyện thi ngay!
          </div>
        `
        : hist
            .map((rec, idx) => {
              const tier = getScoreTier(rec.score10);
              const attemptNo = count - idx;
              const s1 = formatMarks(rec.secScores ? rec.secScores[1] : 0);
              const s2 = formatMarks(rec.secScores ? rec.secScores[2] : 0);
              const s3 = formatMarks(rec.secScores ? rec.secScores[3] : 0);
              return `
                <div class="history-item">
                  <div class="history-left">
                    <div class="score-badge ${tier}">${formatMarks(rec.totalEarned)}/100</div>
                    <div>
                      <div class="history-info-title">
                        Lần #${attemptNo} — Tổng: ${formatMarks(rec.totalEarned)}/100 điểm (${rec.score10.toFixed(1)}/10 • ${getScoreLabel(rec.score10)})
                      </div>
                      <div class="history-info-meta">
                        Phần 1: ${s1}/30đ • Phần 2: ${s2}/30đ • Phần 3: ${s3}/40đ • ${formatDateTime(rec.timestamp)} (${formatDuration(rec.durationSec)})
                      </div>
                    </div>
                  </div>
                  <div class="history-actions">
                    <button type="button" class="btn-nav" data-gk-review="${rec.id}">
                      👁️ Xem &amp; Đối chiếu Rubric
                    </button>
                    <button type="button" class="btn-ghost-danger" data-gk-delete="${rec.id}" title="Xóa lần thi này">
                      Xóa
                    </button>
                  </div>
                </div>
              `;
            })
            .join("");

    midtermWorkspaceEl.innerHTML = `
      <div class="exam-hero">
        <div class="exam-hero-header" style="margin-bottom: 12px;">
          <div>
            <h2 class="exam-hero-title">${cfg.icon} ${escapeHtml(paper.title)}</h2>
            <p class="exam-hero-desc">${escapeHtml(paper.institution)} — ${escapeHtml(cfg.subtitleDesc)}</p>
          </div>
        </div>

        <div class="midterm-breakdown-box">
          <div class="midterm-meta-strip">
            <div class="midterm-meta-cell"><span>Tổng điểm</span><strong>100 điểm</strong></div>
            <div class="midterm-meta-cell"><span>Cấu trúc</span><strong>3 Phần</strong></div>
            <div class="midterm-meta-cell"><span>Số câu hỏi</span><strong>20 Câu</strong></div>
            <div class="midterm-meta-cell"><span>Thời lượng chuẩn</span><strong>60 Phút</strong></div>
          </div>
          ${secRowsHtml}
        </div>

        <ol class="midterm-instructions">
          ${instHtml}
        </ol>

        <div class="exam-controls-row">
          <label class="open-mode-toggle">
            <input type="checkbox" id="gkTimedCheckbox" ${cfg.timed60m ? "checked" : ""} />
            <span>Giới hạn thời gian 60 phút</span>
          </label>
          <button type="button" class="btn-start-exam" id="gkStartBtn">
            🚀 Bắt đầu làm đề (100 điểm)
          </button>
          <button type="button" class="btn-nav" id="gkOpenPaperBtn">
            ${escapeHtml(cfg.paperBtnLabel)}
          </button>
        </div>
      </div>

      <div class="exam-summary-grid">
        <div class="exam-stat-card">
          <div class="exam-stat-label">Số lượt đã nộp</div>
          <div class="exam-stat-value">${count}</div>
        </div>
        <div class="exam-stat-card">
          <div class="exam-stat-label">Điểm trung bình</div>
          <div class="exam-stat-value">${count > 0 ? formatMarks(avg100) + " / 100" : "—"}</div>
        </div>
        <div class="exam-stat-card">
          <div class="exam-stat-label">Điểm cao nhất</div>
          <div class="exam-stat-value ${best100 >= 80 ? "good" : ""}">${count > 0 ? formatMarks(best100) + " / 100" : "—"}</div>
        </div>
      </div>

      <div class="history-card">
        <div class="history-header">
          <h3 class="history-title">📊 Lịch sử làm ${escapeHtml(cfg.shortName)} (${count})</h3>
          ${
            count > 0
              ? `<button type="button" class="btn-ghost-danger" id="gkClearHistoryBtn">Xóa lịch sử đề này</button>`
              : ""
          }
        </div>
        <div class="history-list">
          ${historyHtml}
        </div>
      </div>
    `;
  }

  function renderActiveStructuredExam(modeKey) {
    const cfg = structuredExams[modeKey];
    const paper = cfg.data;
    const act = cfg.active;
    const totalQ = paper.questions.length;
    const answered = countStructuredAnswered(cfg, act);
    const elapsed = Math.floor((Date.now() - act.startedAt) / 1000);

    let timerText = `⏱ ${formatDuration(elapsed)}`;
    let isUrgent = false;
    if (act.limitSec > 0) {
      const remain = Math.max(0, act.limitSec - elapsed);
      timerText = `⏳ Còn lại: ${formatDuration(remain)}`;
      isUrgent = remain <= 180;
    }

    const navPillsHtml = paper.questions
      .map((q, idx) => {
        const isAns =
          q.type === "mcq"
            ? Object.prototype.hasOwnProperty.call(act.mcqAnswers, q.id)
            : (act.essays[q.id] || "").trim().length > 0;
        return `
          <button type="button" class="qnav-pill ${isAns ? "answered" : ""}" data-gk-jump="${idx}" data-gk-navid="${q.id}" title="Câu ${q.id} (${q.marks} điểm)">
            ${q.id}
          </button>
        `;
      })
      .join("");

    const sectionsContentHtml = paper.sections
      .map((sec) => {
        const qs = paper.questions.filter((q) => q.sectionId === sec.id);
        const cardsHtml = qs
          .map((q) => {
            const idx = q.id - 1;
            let answerInputHtml = "";
            if (q.type === "mcq") {
              const sel = Object.prototype.hasOwnProperty.call(
                act.mcqAnswers,
                q.id
              )
                ? act.mcqAnswers[q.id]
                : null;
              const optsHtml = q.options
                .map(
                  (optText, optIdx) => `
                  <button type="button" class="option-card ${sel === optIdx ? "selected" : ""}" data-gk-mcq="${q.id}" data-gk-opt="${optIdx}">
                    <span class="option-letter">${LETTERS[optIdx]}</span>
                    <span class="option-text">${escapeHtml(optText)}</span>
                  </button>
                `
                )
                .join("");
              answerInputHtml = `<div class="options-grid" style="margin-bottom: 0;">${optsHtml}</div>`;
            } else {
              const val = act.essays[q.id] || "";
              const rows = q.marks >= 10 ? 8 : 5;
              answerInputHtml = `
                <div>
                  <textarea
                    class="essay-textarea"
                    rows="${rows}"
                    data-gk-essay="${q.id}"
                    placeholder="Nhập câu trả lời tự luận của bạn bằng tiếng Việt tại đây..."
                  >${escapeHtml(val)}</textarea>
                  <div class="essay-hint-bar">
                    <span>Chấm tự động theo các ý chính (Rubric) + đối chiếu đáp án mẫu sau khi nộp</span>
                    <span data-gk-charcount="${q.id}">${val.trim().length} ký tự</span>
                  </div>
                </div>
              `;
            }

            return `
              <article class="exam-question-card" id="gk-q-${idx}">
                <div class="exam-q-head">
                  <div class="exercise-meta-tags" style="margin-bottom: 0;">
                    <span class="exam-q-num">Câu ${q.id} / ${totalQ}</span>
                    <span class="tag-section">${q.marks} điểm</span>
                    <span class="exercise-num">${q.type === "mcq" ? "Trắc nghiệm" : q.marks >= 10 ? "Tự luận chi tiết" : "Tự luận ngắn"}</span>
                  </div>
                </div>
                <h4 style="font-size: 16.5px; font-weight: 700; margin-bottom: 8px;">${escapeHtml(q.title)}</h4>
                <p class="question-prompt" style="white-space: pre-line;">${escapeHtml(q.prompt)}</p>
                ${renderEnOriginHtml(q)}
                ${
                  q.code
                    ? `
                  <div class="code-block-wrap">
                    <div class="code-block-header"><span>Python 3</span><span>Câu ${q.id}</span></div>
                    <pre class="code-block"><code>${escapeHtml(q.code)}</code></pre>
                  </div>
                `
                    : ""
                }
                ${answerInputHtml}
              </article>
            `;
          })
          .join("");

        return `
          <div class="midterm-section-banner">
            <h3>${escapeHtml(sec.title)}</h3>
            <p>${escapeHtml(sec.subtitle)}</p>
          </div>
          <div class="exam-questions-stack" style="margin-bottom: 18px;">
            ${cardsHtml}
          </div>
        `;
      })
      .join("");

    midtermWorkspaceEl.innerHTML = `
      <div class="exam-sticky-bar">
        <div class="exam-sticky-top">
          <div class="exam-live-meta">
            <strong>${escapeHtml(paper.title)} (100 điểm)</strong>
            <span>Đã làm: <strong id="gkAnsweredCount">${answered}/${totalQ}</strong></span>
            <span class="exam-timer ${isUrgent ? "urgent" : ""}" id="midtermTimerText">${timerText}</span>
          </div>
          <div class="history-actions">
            <button type="button" class="btn-ghost-danger" id="gkCancelBtn">Hủy bài</button>
            <button type="button" class="btn-submit" id="gkSubmitBtn">Nộp bài &amp; Chấm điểm (100đ)</button>
          </div>
        </div>
        <div class="exam-qnav" aria-label="Điều hướng nhanh 20 câu hỏi">
          ${navPillsHtml}
        </div>
      </div>

      ${sectionsContentHtml}

      <div class="exam-submit-footer">
        <span style="font-size: 14px; color: var(--text-secondary);">
          Hoàn tất cả 3 phần và bấm nộp bài để chấm điểm trên thang 100 &amp; mở khóa toàn bộ đáp án mẫu.
        </span>
        <button type="button" class="btn-submit" id="gkSubmitBtnBottom">
          Nộp bài &amp; Chấm điểm (100đ)
        </button>
      </div>
    `;
  }

  function renderStructuredReview(modeKey, record) {
    const cfg = structuredExams[modeKey];
    const tier = getScoreTier(record.score10);
    const s1 = formatMarks(record.secScores ? record.secScores[1] : 0);
    const s2 = formatMarks(record.secScores ? record.secScores[2] : 0);
    const s3 = formatMarks(record.secScores ? record.secScores[3] : 0);

    const visibleItems = record.items.filter((item) => {
      const q = cfg.qMap.get(item.id);
      if (!q) return false;
      if (cfg.sectionFilter === "all") return true;
      return String(q.sectionId) === cfg.sectionFilter;
    });

    const cardsHtml = visibleItems
      .map((item) => {
        const q = cfg.qMap.get(item.id);
        if (!q) return "";
        const isFull = Math.abs(item.earned - q.marks) < 1e-6;

        let detailHtml = "";
        if (q.type === "mcq") {
          const isCorrect = item.selectedIndex === q.correctIndex;
          const optsHtml = q.options
            .map((optText, optIdx) => {
              const isRight = optIdx === q.correctIndex;
              const isUserWrong = optIdx === item.selectedIndex && !isCorrect;
              const cls = [
                "option-card",
                isRight ? "correct-revealed" : "",
                isUserWrong ? "wrong-attempt" : "",
              ]
                .filter(Boolean)
                .join(" ");
              return `
                <div class="${cls}" style="cursor: default;">
                  <span class="option-letter">${LETTERS[optIdx]}</span>
                  <span class="option-text">${escapeHtml(optText)}${
                    isRight ? "  ✓ (Đáp án đúng)" : ""
                  }${isUserWrong ? "  ✕ (Bạn đã chọn)" : ""}</span>
                </div>
              `;
            })
            .join("");

          detailHtml = `
            <div class="options-grid" style="margin-bottom: 14px;">
              ${optsHtml}
            </div>
            <div class="answer-unlocked-box">
              <div class="answer-unlocked-title">💡 Giải thích chi tiết</div>
              <div class="answer-explanation">${escapeHtml(q.explanation)}</div>
            </div>
          `;
        } else {
          const userTxt = (item.essayText || "").trim();
          const rubricRows = q.rubric
            .map((crit, cIdx) => {
              const checked = item.achieved && item.achieved[cIdx];
              return `
                <label class="rubric-item">
                  <input
                    type="checkbox"
                    data-gk-rubric-qid="${q.id}"
                    data-gk-rubric-cidx="${cIdx}"
                    ${checked ? "checked" : ""}
                  />
                  <span>${escapeHtml(crit.label)}</span>
                  <span class="rubric-pts">+${formatMarks(crit.points)}đ</span>
                </label>
              `;
            })
            .join("");

          detailHtml = `
            <div style="margin-bottom: 6px; font-size: 13px; font-weight: 600; color: var(--text-secondary);">
              Bài làm của bạn:
            </div>
            <div class="user-essay-box">${
              userTxt
                ? escapeHtml(userTxt)
                : '<span style="color: var(--text-muted); font-style: italic;">(Chưa nhập câu trả lời)</span>'
            }</div>

            <div class="rubric-box">
              <div class="rubric-box-title">
                ☑️ Biểu điểm chi tiết (Rubric) — Có thể tích/bỏ tích đối chiếu thực tế với đáp án mẫu:
              </div>
              ${rubricRows}
            </div>

            <div class="answer-unlocked-box">
              <div class="answer-unlocked-title">✅ Đáp án mẫu chuẩn (${q.marks} điểm)</div>
              ${formatRichText(q.modelAnswer)}
            </div>
          `;
        }

        return `
          <article class="exam-question-card ${isFull ? "review-correct" : item.earned > 0 ? "" : "review-wrong"}">
            <div class="exam-q-head">
              <div class="exercise-meta-tags" style="margin-bottom: 0;">
                <span class="exam-q-num">Câu ${q.id} (Phần ${q.sectionId})</span>
                <span class="exercise-num">${q.type === "mcq" ? "Trắc nghiệm" : "Tự luận"}</span>
              </div>
              <span class="review-status-pill ${item.earned > 0 ? "ok" : "bad"}">
                Đạt: ${formatMarks(item.earned)} / ${q.marks} điểm
              </span>
            </div>
            <h4 style="font-size: 16.5px; font-weight: 700; margin-bottom: 8px;">${escapeHtml(q.title)}</h4>
            <p class="question-prompt" style="white-space: pre-line;">${escapeHtml(q.prompt)}</p>
            ${renderEnOriginHtml(q)}
            ${
              q.code
                ? `
              <div class="code-block-wrap">
                <div class="code-block-header"><span>Python 3</span><span>Câu ${q.id}</span></div>
                <pre class="code-block"><code>${escapeHtml(q.code)}</code></pre>
              </div>
            `
                : ""
            }
            ${detailHtml}
          </article>
        `;
      })
      .join("");

    midtermWorkspaceEl.innerHTML = `
      <div class="exam-result-banner">
        <div>
          <div class="exercise-meta-tags" style="margin-bottom: 8px;">
            <span class="tag-section">${escapeHtml(record.label)}</span>
            <span class="tag-submissions">${formatDateTime(record.timestamp)}</span>
            <span class="tag-submissions">⏱ ${formatDuration(record.durationSec)}</span>
          </div>
          <h2 style="font-size: 20px; font-weight: 700; margin-bottom: 4px;">
            Kết quả ${escapeHtml(cfg.shortName)}: ${formatMarks(record.totalEarned)} / 100 điểm (${getScoreLabel(record.score10)})
          </h2>
          <p style="font-size: 14px; color: var(--text-secondary);">
            Phần 1 (Trắc nghiệm): <strong>${s1}/30đ</strong> • Phần 2 (Tự luận ngắn): <strong>${s2}/30đ</strong> • Phần 3 (Tự luận dài): <strong>${s3}/40đ</strong>
          </p>
        </div>
        <div style="text-align: right;">
          <div class="exam-result-score-big ${tier}">
            ${formatMarks(record.totalEarned)}<span style="font-size: 18px; color: var(--text-muted);">/100</span>
          </div>
        </div>
      </div>

      <div class="toolbar" style="justify-content: space-between;">
        <div class="filter-group" role="tablist">
          <button type="button" class="filter-chip ${cfg.sectionFilter === "all" ? "active" : ""}" data-gk-secfilter="all">Tất cả (20)</button>
          <button type="button" class="filter-chip ${cfg.sectionFilter === "1" ? "active" : ""}" data-gk-secfilter="1">Phần 1: Trắc nghiệm (${s1}/30)</button>
          <button type="button" class="filter-chip ${cfg.sectionFilter === "2" ? "active" : ""}" data-gk-secfilter="2">Phần 2: Tự luận ngắn (${s2}/30)</button>
          <button type="button" class="filter-chip ${cfg.sectionFilter === "3" ? "active" : ""}" data-gk-secfilter="3">Phần 3: Tự luận dài (${s3}/40)</button>
        </div>
        <div class="history-actions">
          <button type="button" class="btn-back-list" id="gkBackToLobbyBtn">← Về lịch sử</button>
          <button type="button" class="btn-start-exam" id="gkStartAgainBtn">🔄 Làm lại đề này</button>
        </div>
      </div>

      <div class="exam-questions-stack">
        ${cardsHtml}
      </div>
    `;
  }

  function renderStructuredExamTab(modeKey) {
    const cfg = structuredExams[modeKey];
    if (!cfg) return;

    if (cfg.active) {
      renderActiveStructuredExam(modeKey);
      return;
    }

    if (cfg.reviewId) {
      const rec = cfg.getHistory().find((r) => r.id === cfg.reviewId);
      if (rec) {
        renderStructuredReview(modeKey, rec);
        return;
      }
      cfg.reviewId = null;
    }

    if (cfg.view === "paper") {
      renderStructuredPaperView(modeKey);
      return;
    }

    renderStructuredLobby(modeKey);
  }

  // ==================== ĐỀ CK FILE 1 & THI NGẪU NHIÊN 20 CÂU ====================
  function getHistoryList(mode) {
    return mode === "ck-exam" ? ckExamHistory : randomExamHistory;
  }

  function resolveSnapshotQuestion(snap) {
    if (snap.source === "ck") {
      return { prefix: `Câu CK ${formatNum(snap.id)}`, ex: ckMap.get(snap.id) };
    }
    if (snap.source === "ct") {
      return { prefix: `CT ${formatNum(snap.id)}`, ex: ctMap.get(snap.id) };
    }
    const id = snap.id || snap.exerciseId;
    return { prefix: `Bài ${formatNum(id)}`, ex: pyMap.get(id) };
  }

  function startCkExam() {
    const st = examModes["ck-exam"];
    const ordered = st.shuffleOrder
      ? shuffleArray(ckQuestions)
      : ckQuestions.slice();

    st.active = {
      mode: "ck-exam",
      titleLabel: st.timed24m
        ? "Đề Kiểm Tra CK UET (24 phút)"
        : "Đề Kiểm Tra CK UET (Tự do)",
      startedAt: Date.now(),
      limitSec: st.timed24m ? CK_TIME_LIMIT_SEC : 0,
      items: ordered.map((q) => ({
        key: `ck:${q.id}`,
        source: "ck",
        id: q.id,
        prefix: `Câu gốc #${q.id}`,
        ex: q,
      })),
      answers: {},
    };
    st.reviewId = null;
    syncExamTimer();
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startRandomExam() {
    const st = examModes.exam;
    const pool = st.pool;
    let candidates = [];
    let poolLabel = "Tổng hợp 220 bài (120 Python + 100 CT UET)";

    const pyWrapped = pyExercises.map((ex) => ({
      key: `py:${ex.id}`,
      source: "py",
      id: ex.id,
      prefix: `Bài ${formatNum(ex.id)}`,
      ex,
      done: getItemProgress("py", ex.id).completed,
    }));

    const ctWrapped = ctExercises.map((ex) => ({
      key: `ct:${ex.id}`,
      source: "ct",
      id: ex.id,
      prefix: `CT ${formatNum(ex.id)}`,
      ex,
      done: getItemProgress("ct", ex.id).completed,
    }));

    if (pool === "py120") {
      candidates = pyWrapped;
      poolLabel = "Bộ 120 bài Python";
    } else if (pool === "ct100") {
      candidates = ctWrapped;
      poolLabel = "Bộ 100 câu CT & Python UET";
    } else if (pool === "part1") {
      candidates = pyWrapped.filter((w) => w.ex.part === 1);
      poolLabel = "Python Hardcore (Bài 1–100)";
    } else if (pool === "part2") {
      candidates = pyWrapped.filter((w) => w.ex.part === 2);
      poolLabel = "Code & Lỗi Hệ Thống (Bài 101–120)";
    } else if (pool === "todo") {
      poolLabel = "Ưu tiên các bài chưa hoàn thành";
      const all = pyWrapped.concat(ctWrapped);
      const unfinished = shuffleArray(all.filter((w) => !w.done));
      const finished = shuffleArray(all.filter((w) => w.done));
      candidates = unfinished.concat(finished);
      st.active = {
        mode: "exam",
        titleLabel: poolLabel,
        startedAt: Date.now(),
        limitSec: 0,
        items: candidates.slice(0, EXAM_QUESTION_COUNT),
        answers: {},
      };
      st.reviewId = null;
      syncExamTimer();
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    } else {
      candidates = pyWrapped.concat(ctWrapped);
    }

    const picked = shuffleArray(candidates).slice(
      0,
      Math.min(EXAM_QUESTION_COUNT, candidates.length)
    );

    st.active = {
      mode: "exam",
      titleLabel: poolLabel,
      startedAt: Date.now(),
      limitSec: 0,
      items: picked,
      answers: {},
    };
    st.reviewId = null;
    syncExamTimer();
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function submitExamForMode(mode, autoTimeout = false) {
    const st = examModes[mode];
    const act = st.active;
    if (!act) return;

    const total = act.items.length;
    const answeredCount = Object.keys(act.answers).length;
    const unanswered = total - answeredCount;

    if (!autoTimeout && unanswered > 0) {
      const ok = window.confirm(
        `Bạn còn ${unanswered}/${total} câu chưa chọn đáp án. Bạn có chắc muốn nộp bài và chấm điểm ngay không?`
      );
      if (!ok) return;
    }

    let correct = 0;
    const snapItems = act.items.map((entry) => {
      const sel = Object.prototype.hasOwnProperty.call(act.answers, entry.key)
        ? act.answers[entry.key]
        : null;
      if (sel === entry.ex.correctIndex) {
        correct++;
      }
      return {
        source: entry.source,
        id: entry.id,
        selectedIndex: sel,
        correctIndex: entry.ex.correctIndex,
      };
    });

    let durationSec = Math.max(
      1,
      Math.floor((Date.now() - act.startedAt) / 1000)
    );
    if (act.limitSec > 0 && durationSec > act.limitSec) {
      durationSec = act.limitSec;
    }

    const score10 = Math.round((correct / total) * 100) / 10;
    const record = {
      id: `${mode}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      timestamp: Date.now(),
      poolLabel: autoTimeout
        ? `${act.titleLabel} (Hết giờ tự nộp)`
        : act.titleLabel,
      durationSec,
      total,
      correct,
      score10,
      items: snapItems,
    };

    const hist = getHistoryList(mode);
    hist.unshift(record);
    saveHistoryByMode(mode);

    st.active = null;
    st.reviewId = record.id;
    st.reviewFilter = "all";
    activeTab = mode;
    syncExamTimer();
    syncUrl(false);
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelExamForMode(mode) {
    const st = examModes[mode];
    if (!st.active) return;
    const ok = window.confirm(
      "Bạn có chắc muốn hủy bài kiểm tra đang làm? Kết quả sẽ không được lưu."
    );
    if (!ok) return;
    st.active = null;
    syncExamTimer();
    renderAll();
  }

  function renderExamLobbyForMode(mode) {
    const isCk = mode === "ck-exam";
    const st = examModes[mode];
    const hist = getHistoryList(mode);
    const count = hist.length;

    let avgScore10 = 0;
    let bestScore10 = 0;
    let bestCorrect = 0;
    if (count > 0) {
      let sum = 0;
      for (const rec of hist) {
        sum += rec.score10;
        if (rec.score10 > bestScore10) bestScore10 = rec.score10;
        if (rec.correct > bestCorrect) bestCorrect = rec.correct;
      }
      avgScore10 = Math.round((sum / count) * 10) / 10;
    }

    const historyRowsHtml =
      count === 0
        ? `
          <div class="empty-state">
            ${
              isCk
                ? 'Chưa có lượt làm Đề CK File 1 nào. Bấm <strong>"Bắt đầu làm Đề CK (20 câu)"</strong> ở trên để làm bài và chấm điểm!'
                : 'Chưa có lịch sử thi ngẫu nhiên nào. Bấm <strong>"Bắt đầu kiểm tra (20 câu)"</strong> ở trên để thi thử ngay!'
            }
          </div>
        `
        : hist
            .map((rec, idx) => {
              const tier = getScoreTier(rec.score10);
              const attemptNo = count - idx;
              const badgeMain = isCk
                ? `${rec.correct}/${rec.total}`
                : `${rec.score10.toFixed(1)}đ`;
              return `
                <div class="history-item">
                  <div class="history-left">
                    <div class="score-badge ${tier}">${badgeMain}</div>
                    <div>
                      <div class="history-info-title">
                        Lần #${attemptNo} — Điểm: ${rec.correct}/${rec.total} (${rec.score10.toFixed(1)}/10 • ${getScoreLabel(rec.score10)})
                      </div>
                      <div class="history-info-meta">
                        ${formatDateTime(rec.timestamp)} • Thời gian: ${formatDuration(rec.durationSec)} • ${escapeHtml(rec.poolLabel || "")}
                      </div>
                    </div>
                  </div>
                  <div class="history-actions">
                    <button type="button" class="btn-nav" data-review-exam="${rec.id}">
                      👁️ Xem chi tiết
                    </button>
                    <button type="button" class="btn-ghost-danger" data-delete-exam="${rec.id}" title="Xóa lần thi này">
                      Xóa
                    </button>
                  </div>
                </div>
              `;
            })
            .join("");

    const controlsHtml = isCk
      ? `
        <div class="exam-controls-row">
          <label class="open-mode-toggle">
            <input type="checkbox" id="ckTimedCheckbox" ${st.timed24m ? "checked" : ""} />
            <span>Giới hạn thời gian 24 phút (Chuẩn đề CK UET)</span>
          </label>
          <label class="open-mode-toggle">
            <input type="checkbox" id="ckShuffleCheckbox" ${st.shuffleOrder ? "checked" : ""} />
            <span>Xáo trộn thứ tự 20 câu hỏi</span>
          </label>
          <button type="button" class="btn-start-exam" id="startExamBtn">
            🚀 Bắt đầu làm Đề CK (20 câu)
          </button>
        </div>
      `
      : `
        <div class="exam-controls-row">
          <select id="examPoolSelect" class="section-select" aria-label="Chọn nguồn câu hỏi kiểm tra">
            <option value="all220" ${st.pool === "all220" ? "selected" : ""}>Nguồn: Tổng hợp cả 220 bài (120 Python + 100 CT UET)</option>
            <option value="ct100" ${st.pool === "ct100" ? "selected" : ""}>Nguồn: Bộ 100 câu CT &amp; Python UET</option>
            <option value="py120" ${st.pool === "py120" ? "selected" : ""}>Nguồn: Bộ 120 bài Python</option>
            <option value="part1" ${st.pool === "part1" ? "selected" : ""}>Nguồn: Python Hardcore (Bài 1–100)</option>
            <option value="part2" ${st.pool === "part2" ? "selected" : ""}>Nguồn: Code &amp; Lỗi Hệ Thống (Bài 101–120)</option>
            <option value="todo" ${st.pool === "todo" ? "selected" : ""}>Nguồn: Ưu tiên các bài chưa hoàn thành</option>
          </select>
          <button type="button" class="btn-start-exam" id="startExamBtn">
            🚀 Bắt đầu kiểm tra (20 câu)
          </button>
        </div>
      `;

    examWorkspaceEl.innerHTML = `
      <div class="exam-hero">
        <div class="exam-hero-header">
          <div>
            <h2 class="exam-hero-title">
              ${
                isCk
                  ? "🎓 Đề Kiểm Tra CK Tư Duy Tính Toán UET — File 1 (20 Câu • 20 Điểm)"
                  : "🎲 Kiểm tra ngẫu nhiên 20 câu"
              }
            </h2>
            <p class="exam-hero-desc">
              ${
                isCk
                  ? "Bộ đề thi Cuối kỳ học phần <strong>Tư duy tính toán (COM1050 - UET)</strong> gồm đúng <strong>20 câu hỏi trắc nghiệm</strong> từ File 1, giới hạn chuẩn <strong>24 phút</strong>, chấm điểm tự động trên thang 20 (và quy đổi thang 10) kèm lời giải chi tiết từng câu."
                  : "Mỗi lượt thi tự động rút ngẫu nhiên <strong>20 câu hỏi</strong> từ ngân hàng câu hỏi bạn chọn, chấm điểm theo thang 10 và lưu lại vào lịch sử kiểm tra."
              }
            </p>
          </div>
        </div>
        ${controlsHtml}
      </div>

      <div class="exam-summary-grid">
        <div class="exam-stat-card">
          <div class="exam-stat-label">Số lượt đã nộp</div>
          <div class="exam-stat-value">${count}</div>
        </div>
        <div class="exam-stat-card">
          <div class="exam-stat-label">Điểm trung bình</div>
          <div class="exam-stat-value">${
            count > 0
              ? isCk
                ? `${Math.round(avgScore10 * 2 * 10) / 10} / 20 (${avgScore10.toFixed(1)}đ)`
                : `${avgScore10.toFixed(1)} / 10`
              : "—"
          }</div>
        </div>
        <div class="exam-stat-card">
          <div class="exam-stat-label">Điểm cao nhất</div>
          <div class="exam-stat-value ${bestScore10 >= 8 ? "good" : ""}">${
            count > 0
              ? isCk
                ? `${bestCorrect} / 20 (${bestScore10.toFixed(1)}đ)`
                : `${bestScore10.toFixed(1)} / 10`
              : "—"
          }</div>
        </div>
      </div>

      <div class="history-card">
        <div class="history-header">
          <h3 class="history-title">📊 ${isCk ? "Lịch sử làm Đề CK File 1" : "Lịch sử kiểm tra ngẫu nhiên"} (${count})</h3>
          ${
            count > 0
              ? `<button type="button" class="btn-ghost-danger" id="clearHistoryBtn">Xóa lịch sử này</button>`
              : ""
          }
        </div>
        <div class="history-list">
          ${historyRowsHtml}
        </div>
      </div>
    `;
  }

  function renderActiveExamForMode(mode) {
    const act = examModes[mode].active;
    const total = act.items.length;
    const answeredCount = Object.keys(act.answers).length;
    const elapsedSec = Math.floor((Date.now() - act.startedAt) / 1000);

    let timerText = `⏱ ${formatDuration(elapsedSec)}`;
    let isUrgent = false;
    if (act.limitSec > 0) {
      const remain = Math.max(0, act.limitSec - elapsedSec);
      timerText = `⏳ Còn lại: ${formatDuration(remain)}`;
      isUrgent = remain <= 120;
    }

    const navPillsHtml = act.items
      .map((entry, idx) => {
        const isAns = Object.prototype.hasOwnProperty.call(
          act.answers,
          entry.key
        );
        return `
          <button type="button" class="qnav-pill ${isAns ? "answered" : ""}" data-jump-q="${idx}" data-nav-qkey="${entry.key}">
            ${idx + 1}
          </button>
        `;
      })
      .join("");

    const questionsHtml = act.items
      .map((entry, idx) => {
        const ex = entry.ex;
        const chosen = Object.prototype.hasOwnProperty.call(
          act.answers,
          entry.key
        )
          ? act.answers[entry.key]
          : null;

        const optsHtml = ex.options
          .map((optText, optIdx) => {
            const isSel = chosen === optIdx;
            return `
              <button type="button" class="option-card ${isSel ? "selected" : ""}" data-exam-qkey="${entry.key}" data-exam-opt="${optIdx}">
                <span class="option-letter">${LETTERS[optIdx]}</span>
                <span class="option-text">${escapeHtml(optText)}</span>
              </button>
            `;
          })
          .join("");

        return `
          <article class="exam-question-card" id="exam-q-${idx}">
            <div class="exam-q-head">
              <div class="exercise-meta-tags" style="margin-bottom: 0;">
                <span class="exam-q-num">Câu ${idx + 1} / ${total} (1 điểm)</span>
                <span class="exercise-num">${escapeHtml(entry.prefix)}</span>
                <span class="tag-section">${escapeHtml(ex.section)}</span>
              </div>
            </div>
            <h3 style="font-size: 16.5px; font-weight: 700; margin-bottom: 8px;">${escapeHtml(ex.title)}</h3>
            <p class="question-prompt">${escapeHtml(ex.prompt)}</p>
            ${
              ex.code
                ? `
              <div class="code-block-wrap">
                <div class="code-block-header">
                  <span>Python 3</span>
                  <span>Câu ${idx + 1}</span>
                </div>
                <pre class="code-block"><code>${escapeHtml(ex.code)}</code></pre>
              </div>
            `
                : ""
            }
            <div class="options-grid" style="margin-bottom: 0;">
              ${optsHtml}
            </div>
          </article>
        `;
      })
      .join("");

    examWorkspaceEl.innerHTML = `
      <div class="exam-sticky-bar">
        <div class="exam-sticky-top">
          <div class="exam-live-meta">
            <strong>${escapeHtml(act.titleLabel)}</strong>
            <span>Đã chọn: <strong id="examAnsweredCount">${answeredCount}/${total}</strong></span>
            <span class="exam-timer ${isUrgent ? "urgent" : ""}" id="examTimerText">${timerText}</span>
          </div>
          <div class="history-actions">
            <button type="button" class="btn-ghost-danger" id="cancelExamBtn">Hủy bài</button>
            <button type="button" class="btn-submit" id="submitExamBtn">Nộp bài &amp; Chấm điểm</button>
          </div>
        </div>
        <div class="exam-qnav" aria-label="Điều hướng nhanh 20 câu hỏi">
          ${navPillsHtml}
        </div>
      </div>

      <div class="exam-questions-stack">
        ${questionsHtml}
      </div>

      <div class="exam-submit-footer">
        <span style="font-size: 14px; color: var(--text-secondary);">
          Kiểm tra lại các câu trả lời và bấm nộp bài để chấm điểm ngay.
        </span>
        <button type="button" class="btn-submit" id="submitExamBtnBottom">
          Nộp bài &amp; Chấm điểm
        </button>
      </div>
    `;
  }

  function renderExamReviewForMode(mode, record) {
    const isCk = mode === "ck-exam";
    const st = examModes[mode];
    const tier = getScoreTier(record.score10);
    const wrongCount = record.total - record.correct;

    const filteredItems = record.items
      .map((item, idx) => ({ ...item, idx }))
      .filter((item) => {
        const isCorrect = item.selectedIndex === item.correctIndex;
        if (st.reviewFilter === "wrong") return !isCorrect;
        if (st.reviewFilter === "correct") return isCorrect;
        return true;
      });

    const reviewCardsHtml =
      filteredItems.length === 0
        ? `<div class="empty-state">Không có câu hỏi nào trong mục lọc này.</div>`
        : filteredItems
            .map((item) => {
              const resolved = resolveSnapshotQuestion(item);
              const ex = resolved.ex;
              if (!ex) return "";
              const isCorrect = item.selectedIndex === item.correctIndex;

              const optsHtml = ex.options
                .map((optText, optIdx) => {
                  const isRight = optIdx === item.correctIndex;
                  const isUserWrong =
                    optIdx === item.selectedIndex && !isCorrect;
                  const cls = [
                    "option-card",
                    isRight ? "correct-revealed" : "",
                    isUserWrong ? "wrong-attempt" : "",
                  ]
                    .filter(Boolean)
                    .join(" ");

                  return `
                    <div class="${cls}" style="cursor: default;">
                      <span class="option-letter">${LETTERS[optIdx]}</span>
                      <span class="option-text">${escapeHtml(optText)}${
                        isRight ? "  ✓ (Đáp án đúng)" : ""
                      }${isUserWrong ? "  ✕ (Bạn đã chọn)" : ""}</span>
                    </div>
                  `;
                })
                .join("");

              return `
                <article class="exam-question-card ${isCorrect ? "review-correct" : "review-wrong"}">
                  <div class="exam-q-head">
                    <div class="exercise-meta-tags" style="margin-bottom: 0;">
                      <span class="exam-q-num">Câu ${item.idx + 1} / ${record.total}</span>
                      <span class="exercise-num">${escapeHtml(resolved.prefix)}</span>
                      <span class="tag-section">${escapeHtml(ex.section)}</span>
                    </div>
                    <span class="review-status-pill ${isCorrect ? "ok" : "bad"}">
                      ${
                        isCorrect
                          ? "✓ 1 / 1 điểm"
                          : item.selectedIndex === null
                          ? "✕ 0 / 1 điểm (Bỏ trống)"
                          : "✕ 0 / 1 điểm"
                      }
                    </span>
                  </div>
                  <h3 style="font-size: 16.5px; font-weight: 700; margin-bottom: 8px;">${escapeHtml(ex.title)}</h3>
                  <p class="question-prompt">${escapeHtml(ex.prompt)}</p>
                  ${
                    ex.code
                      ? `
                    <div class="code-block-wrap">
                      <div class="code-block-header">
                        <span>Python 3</span>
                        <span>${escapeHtml(resolved.prefix)}</span>
                      </div>
                      <pre class="code-block"><code>${escapeHtml(ex.code)}</code></pre>
                    </div>
                  `
                      : ""
                  }
                  <div class="options-grid" style="margin-bottom: 14px;">
                    ${optsHtml}
                  </div>
                  <div class="answer-unlocked-box">
                    <div class="answer-unlocked-title">💡 Giải thích chi tiết</div>
                    <div class="answer-explanation">${escapeHtml(ex.explanation)}</div>
                  </div>
                </article>
              `;
            })
            .join("");

    examWorkspaceEl.innerHTML = `
      <div class="exam-result-banner">
        <div>
          <div class="exercise-meta-tags" style="margin-bottom: 8px;">
            <span class="tag-section">${escapeHtml(record.poolLabel || "")}</span>
            <span class="tag-submissions">${formatDateTime(record.timestamp)}</span>
            <span class="tag-submissions">⏱ ${formatDuration(record.durationSec)}</span>
          </div>
          <h2 style="font-size: 20px; font-weight: 700; margin-bottom: 4px;">
            Điểm số bài kiểm tra: ${record.correct} trên ${record.total} (${getScoreLabel(record.score10)})
          </h2>
          <p style="font-size: 14px; color: var(--text-secondary);">
            Quy đổi thang 10: <strong>${record.score10.toFixed(1)} / 10</strong> • Đúng <strong>${record.correct}</strong> câu • Sai/Bỏ trống <strong>${wrongCount}</strong> câu.
          </p>
        </div>
        <div style="text-align: right;">
          <div class="exam-result-score-big ${tier}">
            ${isCk ? record.correct : record.score10.toFixed(1)}<span style="font-size: 18px; color: var(--text-muted);">/${isCk ? record.total : "10"}</span>
          </div>
        </div>
      </div>

      <div class="toolbar" style="justify-content: space-between;">
        <div class="filter-group" role="tablist">
          <button type="button" class="filter-chip ${st.reviewFilter === "all" ? "active" : ""}" data-review-filter="all">Tất cả (${record.total})</button>
          <button type="button" class="filter-chip ${st.reviewFilter === "wrong" ? "active" : ""}" data-review-filter="wrong">Câu sai (${wrongCount})</button>
          <button type="button" class="filter-chip ${st.reviewFilter === "correct" ? "active" : ""}" data-review-filter="correct">Câu đúng (${record.correct})</button>
        </div>
        <div class="history-actions">
          <button type="button" class="btn-back-list" id="backToExamLobbyBtn">← Về lịch sử</button>
          <button type="button" class="btn-start-exam" id="startExamAgainBtn">
            ${isCk ? "🔄 Làm lại Đề CK (20 câu)" : "🔄 Làm đề ngẫu nhiên mới"}
          </button>
        </div>
      </div>

      <div class="exam-questions-stack">
        ${reviewCardsHtml}
      </div>
    `;
  }

  function renderExamView(mode) {
    const st = examModes[mode];
    if (st.active) {
      renderActiveExamForMode(mode);
      return;
    }

    if (st.reviewId) {
      const hist = getHistoryList(mode);
      const rec = hist.find((r) => r.id === st.reviewId);
      if (rec) {
        renderExamReviewForMode(mode, rec);
        return;
      }
      st.reviewId = null;
    }

    renderExamLobbyForMode(mode);
  }

  // ==================== ĐIỀU HƯỚNG TỔNG ====================
  function renderAll() {
    renderHeaderStats();
    renderTabBar();

    listViewEl.classList.add("hidden");
    exerciseViewEl.classList.add("hidden");
    examViewEl.classList.add("hidden");
    midtermViewEl.classList.add("hidden");

    if (activeTab === "list" || activeTab === "ct-list") {
      lastListTab = activeTab;
      listViewEl.classList.remove("hidden");
      renderListView(activeTab);
    } else if (isStructuredTab(activeTab)) {
      midtermViewEl.classList.remove("hidden");
      renderStructuredExamTab(activeTab);
    } else if (activeTab === "ck-exam" || activeTab === "exam") {
      examViewEl.classList.remove("hidden");
      renderExamView(activeTab);
    } else {
      exerciseViewEl.classList.remove("hidden");
      renderExerciseWorkspace(activeTab);
    }
  }

  function openExerciseTab(tabKey, pushHistory = true) {
    if (!isValidExerciseTabKey(tabKey)) return;
    const parsed = parseExerciseTabKey(tabKey);
    if (parsed) {
      lastListTab = parsed.bank === "ct" ? "ct-list" : "list";
    }
    if (!openTabs.includes(tabKey)) {
      openTabs.push(tabKey);
      saveOpenTabs();
    }
    activeTab = tabKey;
    if (pushHistory) syncUrl(false);
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeExerciseTab(tabKey) {
    const idx = openTabs.indexOf(tabKey);
    if (idx === -1) return;
    openTabs.splice(idx, 1);
    saveOpenTabs();

    if (activeTab === tabKey) {
      if (openTabs.length > 0) {
        activeTab = openTabs[Math.max(0, idx - 1)];
      } else {
        activeTab = lastListTab;
      }
      syncUrl(false);
    }
    renderAll();
  }

  function handleSubmitExercise(tabKey) {
    const parsed = parseExerciseTabKey(tabKey);
    if (!parsed) return;
    const { bank, id } = parsed;
    const ex = getBankExercise(bank, id);
    if (!ex) return;

    const sess = getSession(bank, id);
    if (sess.selectedIndex === null) return;

    const currentProg = getItemProgress(bank, id);

    if (sess.selectedIndex !== ex.correctIndex) {
      sess.feedback = {
        type: "wrong",
        wrongIndex: sess.selectedIndex,
        message: `<strong>Chưa chính xác!</strong> Phương án <strong>${LETTERS[sess.selectedIndex]}</strong> chưa đúng. Lần nộp sai này <strong>không bị tính</strong> vào số lần nộp bài (hiện tại: ${currentProg.validSubmissions || 0}). Hãy thử chọn lại nhé!`,
      };
      renderExerciseWorkspace(tabKey);
      return;
    }

    const nextSubs = (currentProg.validSubmissions || 0) + 1;
    setItemProgress(bank, id, {
      completed: true,
      validSubmissions: nextSubs,
      completedAt: Date.now(),
    });

    sess.showAnswer = true;
    sess.feedback = {
      type: "correct",
      message: `<strong>Chính xác! 🎉</strong> ${formatPrefix(bank, id)} đã được đánh dấu <strong>hoàn thành (ô tích xanh)</strong>. Đã ghi nhận 1 lần nộp bài hợp lệ và mở khóa đáp án bên dưới.`,
    };

    renderAll();
  }

  // ==================== EVENT LISTENERS ====================
  tabBarEl.addEventListener("click", (e) => {
    const closeBtn = e.target.closest("[data-close-tab]");
    if (closeBtn) {
      e.stopPropagation();
      closeExerciseTab(closeBtn.getAttribute("data-close-tab"));
      return;
    }

    const tabBtn = e.target.closest("[data-tab]");
    if (!tabBtn) return;
    activeTab = tabBtn.getAttribute("data-tab");
    syncUrl(false);
    renderAll();
  });

  exerciseListEl.addEventListener("click", (e) => {
    if (e.target.closest("[data-new-tab-link]")) return;
    const row = e.target.closest("[data-open-key]");
    if (!row) return;
    const tabKey = row.getAttribute("data-open-key");
    const href = row.getAttribute("data-open-href");

    if (newBrowserTabToggleEl.checked || e.ctrlKey || e.metaKey) {
      window.open(href, "_blank", "noopener");
      return;
    }

    openExerciseTab(tabKey, true);
  });

  exerciseListEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const row = e.target.closest("[data-open-key]");
      if (row && !e.target.closest("[data-new-tab-link]")) {
        e.preventDefault();
        openExerciseTab(row.getAttribute("data-open-key"), true);
      }
    }
  });

  exerciseWorkspaceEl.addEventListener("click", (e) => {
    const parsed = parseExerciseTabKey(activeTab);
    if (!parsed) return;
    const sess = getSession(parsed.bank, parsed.id);

    const optBtn = e.target.closest("[data-select-opt]");
    if (optBtn) {
      sess.selectedIndex = Number(optBtn.getAttribute("data-select-opt"));
      if (sess.feedback && sess.feedback.type === "wrong") {
        sess.feedback = null;
      }
      renderExerciseWorkspace(activeTab);
      return;
    }

    if (e.target.closest("#submitAnswerBtn")) {
      handleSubmitExercise(activeTab);
      return;
    }

    if (e.target.closest("#toggleAnswerBtn")) {
      if (getItemProgress(parsed.bank, parsed.id).completed) {
        sess.showAnswer = !sess.showAnswer;
        renderExerciseWorkspace(activeTab);
      }
      return;
    }

    const backBtn = e.target.closest("[data-back-bank]");
    if (backBtn) {
      const b = backBtn.getAttribute("data-back-bank");
      activeTab = b === "ct" ? "ct-list" : "list";
      syncUrl(false);
      renderAll();
      return;
    }

    const gotoBtn = e.target.closest("[data-goto-key]");
    if (gotoBtn) {
      const nextKey = gotoBtn.getAttribute("data-goto-key");
      if (nextKey) openExerciseTab(nextKey, true);
    }
  });

  // Sự kiện cho các Tab Đề cấu trúc 100 điểm ("gk-midterm" & "mock-synth")
  midtermWorkspaceEl.addEventListener("change", (e) => {
    if (!isStructuredTab(activeTab)) return;
    const cfg = structuredExams[activeTab];

    if (e.target.id === "gkTimedCheckbox") {
      cfg.timed60m = e.target.checked;
      return;
    }

    if (e.target.hasAttribute("data-gk-rubric-qid") && cfg.reviewId) {
      const qId = Number(e.target.getAttribute("data-gk-rubric-qid"));
      const cIdx = Number(e.target.getAttribute("data-gk-rubric-cidx"));
      const rec = cfg.getHistory().find((r) => r.id === cfg.reviewId);
      if (!rec) return;
      const item = rec.items.find((it) => it.id === qId);
      if (!item || !Array.isArray(item.achieved)) return;

      item.achieved[cIdx] = e.target.checked;
      recalcStructuredRecordTotals(cfg, rec);
      saveHistoryByMode(activeTab);
      renderStructuredReview(activeTab, rec);
    }
  });

  midtermWorkspaceEl.addEventListener("input", (e) => {
    if (!isStructuredTab(activeTab)) return;
    const cfg = structuredExams[activeTab];
    if (!cfg.active) return;

    if (e.target.hasAttribute("data-gk-essay")) {
      const qId = Number(e.target.getAttribute("data-gk-essay"));
      const val = e.target.value;
      cfg.active.essays[qId] = val;

      const charEl = midtermWorkspaceEl.querySelector(
        `[data-gk-charcount="${qId}"]`
      );
      if (charEl) charEl.textContent = `${val.trim().length} ký tự`;

      const navPill = midtermWorkspaceEl.querySelector(
        `[data-gk-navid="${qId}"]`
      );
      if (navPill) {
        navPill.classList.toggle("answered", val.trim().length > 0);
      }

      const countEl = document.getElementById("gkAnsweredCount");
      if (countEl) {
        countEl.textContent = `${countStructuredAnswered(cfg, cfg.active)}/${cfg.data.questions.length}`;
      }
    }
  });

  midtermWorkspaceEl.addEventListener("click", (e) => {
    if (!isStructuredTab(activeTab)) return;
    const modeKey = activeTab;
    const cfg = structuredExams[modeKey];

    if (
      e.target.closest("#gkStartBtn") ||
      e.target.closest("#gkStartAgainBtn")
    ) {
      startStructuredExam(modeKey);
      return;
    }

    if (e.target.closest("#gkOpenPaperBtn")) {
      cfg.view = "paper";
      renderStructuredExamTab(modeKey);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (e.target.closest("#gkBackFromPaperBtn")) {
      cfg.view = "lobby";
      renderStructuredExamTab(modeKey);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (e.target.closest("#gkTogglePaperAnsBtn")) {
      if (cfg.getHistory().length > 0) {
        cfg.paperShowAnswers = !cfg.paperShowAnswers;
        renderStructuredExamTab(modeKey);
      }
      return;
    }

    if (
      e.target.closest("#gkSubmitBtn") ||
      e.target.closest("#gkSubmitBtnBottom")
    ) {
      submitStructuredExam(modeKey, false);
      return;
    }

    if (e.target.closest("#gkCancelBtn")) {
      cancelStructuredExam(modeKey);
      return;
    }

    if (e.target.closest("#gkBackToLobbyBtn")) {
      cfg.reviewId = null;
      cfg.view = "lobby";
      renderStructuredExamTab(modeKey);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (e.target.closest("#gkClearHistoryBtn")) {
      const ok = window.confirm(
        `Bạn có chắc muốn xóa toàn bộ lịch sử làm "${cfg.shortName}"?`
      );
      if (!ok) return;
      cfg.setHistory([]);
      cfg.reviewId = null;
      saveHistoryByMode(modeKey);
      renderAll();
      return;
    }

    const revBtn = e.target.closest("[data-gk-review]");
    if (revBtn) {
      cfg.reviewId = revBtn.getAttribute("data-gk-review");
      cfg.sectionFilter = "all";
      renderStructuredExamTab(modeKey);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const delBtn = e.target.closest("[data-gk-delete]");
    if (delBtn) {
      const targetId = delBtn.getAttribute("data-gk-delete");
      cfg.setHistory(cfg.getHistory().filter((r) => r.id !== targetId));
      if (cfg.reviewId === targetId) cfg.reviewId = null;
      saveHistoryByMode(modeKey);
      renderAll();
      return;
    }

    const secBtn = e.target.closest("[data-gk-secfilter]");
    if (secBtn) {
      cfg.sectionFilter = secBtn.getAttribute("data-gk-secfilter") || "all";
      renderStructuredExamTab(modeKey);
      return;
    }

    const jumpBtn = e.target.closest("[data-gk-jump]");
    if (jumpBtn) {
      const idx = jumpBtn.getAttribute("data-gk-jump");
      const targetEl = document.getElementById(`gk-q-${idx}`);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }

    const mcqBtn = e.target.closest("[data-gk-mcq]");
    if (mcqBtn && cfg.active) {
      const qId = Number(mcqBtn.getAttribute("data-gk-mcq"));
      const optIdx = Number(mcqBtn.getAttribute("data-gk-opt"));
      cfg.active.mcqAnswers[qId] = optIdx;

      const card = mcqBtn.closest(".exam-question-card");
      if (card) {
        card
          .querySelectorAll("[data-gk-mcq]")
          .forEach((b) => b.classList.remove("selected"));
        mcqBtn.classList.add("selected");
      }

      const navPill = midtermWorkspaceEl.querySelector(
        `[data-gk-navid="${qId}"]`
      );
      if (navPill) navPill.classList.add("answered");

      const countEl = document.getElementById("gkAnsweredCount");
      if (countEl) {
        countEl.textContent = `${countStructuredAnswered(cfg, cfg.active)}/${cfg.data.questions.length}`;
      }
    }
  });

  // Sự kiện cho 2 tab Kiểm tra ("ck-exam" & "exam")
  examWorkspaceEl.addEventListener("change", (e) => {
    if (activeTab !== "ck-exam" && activeTab !== "exam") return;
    if (e.target.id === "examPoolSelect") {
      examModes.exam.pool = e.target.value;
    } else if (e.target.id === "ckTimedCheckbox") {
      examModes["ck-exam"].timed24m = e.target.checked;
    } else if (e.target.id === "ckShuffleCheckbox") {
      examModes["ck-exam"].shuffleOrder = e.target.checked;
    }
  });

  examWorkspaceEl.addEventListener("click", (e) => {
    if (activeTab !== "ck-exam" && activeTab !== "exam") return;
    const mode = activeTab;
    const st = examModes[mode];

    if (
      e.target.closest("#startExamBtn") ||
      e.target.closest("#startExamAgainBtn")
    ) {
      if (mode === "ck-exam") {
        startCkExam();
      } else {
        startRandomExam();
      }
      return;
    }

    if (
      e.target.closest("#submitExamBtn") ||
      e.target.closest("#submitExamBtnBottom")
    ) {
      submitExamForMode(mode, false);
      return;
    }

    if (e.target.closest("#cancelExamBtn")) {
      cancelExamForMode(mode);
      return;
    }

    if (e.target.closest("#backToExamLobbyBtn")) {
      st.reviewId = null;
      renderExamView(mode);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (e.target.closest("#clearHistoryBtn")) {
      const ok = window.confirm(
        "Bạn có chắc muốn xóa toàn bộ lịch sử của mục kiểm tra này?"
      );
      if (!ok) return;
      if (mode === "ck-exam") {
        ckExamHistory = [];
      } else {
        randomExamHistory = [];
      }
      st.reviewId = null;
      saveHistoryByMode(mode);
      renderAll();
      return;
    }

    const reviewBtn = e.target.closest("[data-review-exam]");
    if (reviewBtn) {
      st.reviewId = reviewBtn.getAttribute("data-review-exam");
      st.reviewFilter = "all";
      renderExamView(mode);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const delBtn = e.target.closest("[data-delete-exam]");
    if (delBtn) {
      const targetId = delBtn.getAttribute("data-delete-exam");
      if (mode === "ck-exam") {
        ckExamHistory = ckExamHistory.filter((r) => r.id !== targetId);
      } else {
        randomExamHistory = randomExamHistory.filter((r) => r.id !== targetId);
      }
      if (st.reviewId === targetId) st.reviewId = null;
      saveHistoryByMode(mode);
      renderAll();
      return;
    }

    const filterBtn = e.target.closest("[data-review-filter]");
    if (filterBtn) {
      st.reviewFilter = filterBtn.getAttribute("data-review-filter") || "all";
      renderExamView(mode);
      return;
    }

    const jumpBtn = e.target.closest("[data-jump-q]");
    if (jumpBtn) {
      const qIdx = jumpBtn.getAttribute("data-jump-q");
      const targetEl = document.getElementById(`exam-q-${qIdx}`);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }

    const examOptBtn = e.target.closest("[data-exam-qkey]");
    if (examOptBtn && st.active) {
      const qKey = examOptBtn.getAttribute("data-exam-qkey");
      const optIdx = Number(examOptBtn.getAttribute("data-exam-opt"));
      st.active.answers[qKey] = optIdx;

      const card = examOptBtn.closest(".exam-question-card");
      if (card) {
        card
          .querySelectorAll("[data-exam-qkey]")
          .forEach((b) => b.classList.remove("selected"));
        examOptBtn.classList.add("selected");
      }

      const navPill = examWorkspaceEl.querySelector(
        `[data-nav-qkey="${qKey}"]`
      );
      if (navPill) navPill.classList.add("answered");

      const countEl = document.getElementById("examAnsweredCount");
      if (countEl) {
        countEl.textContent = `${Object.keys(st.active.answers).length}/${st.active.items.length}`;
      }
    }
  });

  // Phím tắt 1-5 / A-E và Enter cho bài tập đơn lẻ
  document.addEventListener("keydown", (e) => {
    const parsed = parseExerciseTabKey(activeTab);
    if (!parsed) return;
    if (
      e.target.tagName === "INPUT" ||
      e.target.tagName === "TEXTAREA" ||
      e.target.tagName === "SELECT"
    ) {
      return;
    }

    const ex = getBankExercise(parsed.bank, parsed.id);
    if (!ex) return;
    const sess = getSession(parsed.bank, parsed.id);
    const key = e.key.toUpperCase();

    const keyMap = {
      "1": 0, A: 0,
      "2": 1, B: 1,
      "3": 2, C: 2,
      "4": 3, D: 3,
      "5": 4, E: 4,
    };

    if (
      Object.prototype.hasOwnProperty.call(keyMap, key) &&
      keyMap[key] < ex.options.length
    ) {
      sess.selectedIndex = keyMap[key];
      if (sess.feedback && sess.feedback.type === "wrong") {
        sess.feedback = null;
      }
      renderExerciseWorkspace(activeTab);
    } else if (e.key === "Enter" && sess.selectedIndex !== null) {
      if (e.target.tagName !== "BUTTON") {
        e.preventDefault();
        handleSubmitExercise(activeTab);
      }
    }
  });

  searchInputEl.addEventListener("input", (e) => {
    if (activeTab !== "list" && activeTab !== "ct-list") return;
    listFilters[activeTab].search = e.target.value;
    renderFilteredRows(activeTab);
  });

  document.querySelectorAll(".filter-chip[data-status]").forEach((chip) => {
    chip.addEventListener("click", () => {
      if (activeTab !== "list" && activeTab !== "ct-list") return;
      listFilters[activeTab].status = chip.getAttribute("data-status") || "all";
      document.querySelectorAll(".filter-chip[data-status]").forEach((c) => {
        c.classList.toggle("active", c === chip);
      });
      renderFilteredRows(activeTab);
    });
  });

  sectionSelectEl.addEventListener("change", (e) => {
    if (activeTab !== "list" && activeTab !== "ct-list") return;
    listFilters[activeTab].section = e.target.value;
    renderFilteredRows(activeTab);
  });

  newBrowserTabToggleEl.addEventListener("change", () => {
    try {
      localStorage.setItem(
        PREF_NEW_TAB_KEY,
        newBrowserTabToggleEl.checked ? "1" : "0"
      );
    } catch (_) {}
  });

  resetAllBtnEl.addEventListener("click", () => {
    const parsed = parseExerciseTabKey(activeTab);
    const targetBank =
      activeTab === "ct-list" || (parsed && parsed.bank === "ct") ? "ct" : "py";
    const bankName =
      targetBank === "ct"
        ? "Bộ 100 câu CT & Python UET"
        : "Bộ 120 bài tập Python";

    const ok = window.confirm(
      `Bạn có chắc muốn đặt lại tiến độ của "${bankName}" (xóa dấu tích xanh và khóa lại đáp án của bộ này)? Các bộ khác và lịch sử thi vẫn giữ nguyên.`
    );
    if (!ok) return;

    if (targetBank === "ct") {
      ctProgress = {};
    } else {
      pyProgress = {};
    }

    for (const k of Object.keys(sessionState)) {
      if (k.startsWith(`${targetBank}:`)) delete sessionState[k];
    }

    saveBankProgress(targetBank);
    renderAll();
  });

  function reloadAllFromStorage() {
    pyProgress = loadJson(STORAGE_KEY, {});
    ctProgress = loadJson(CT_STORAGE_KEY, {});
    randomExamHistory = loadArray(EXAM_HISTORY_KEY);
    ckExamHistory = loadArray(CK_HISTORY_KEY);
    gkExamHistory = loadArray(GK_HISTORY_KEY);
    mockExamHistory = loadArray(MOCK_HISTORY_KEY);
    renderAll();
  }

  window.addEventListener("storage", reloadAllFromStorage);
  if (syncChannel) {
    syncChannel.addEventListener("message", (e) => {
      if (e.data && e.data.type === "SYNC_STORAGE") {
        reloadAllFromStorage();
      }
    });
  }

  window.addEventListener("popstate", () => {
    initFromUrl();
    renderAll();
  });

  initFromUrl();
  syncUrl(true);
  renderAll();
})();
