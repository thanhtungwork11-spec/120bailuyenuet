(function () {
  "use strict";

  // Bảo toàn 100% các khóa lưu trữ cũ của người dùng trên Vercel
  const STORAGE_KEY = "py_practice_progress_v1"; // Tiến độ 120 bài Python
  const CT_STORAGE_KEY = "py_ct_uet_progress_v1"; // Tiến độ 100 câu CT UET
  const EXAM_HISTORY_KEY = "py_practice_exam_history_v1"; // Lịch sử thi ngẫu nhiên 20 câu
  const CK_HISTORY_KEY = "py_ck_exam_history_v1"; // Lịch sử làm Đề CK File 1 (20 câu)
  const CK3_HISTORY_KEY = "py_ck3_exam_history_v1"; // Lịch sử làm Đề Ôn CK 003 (50 câu)
  const TDTT100_HISTORY_KEY = "py_tdtt100_exam_history_v1"; // Lịch sử làm Bộ 100 Câu TDTT & Python Nâng Cao
  const GK_HISTORY_KEY = "py_gk_midterm_history_v1"; // Lịch sử làm Đề GK Tiếng Việt (100 điểm)
  const MOCK_HISTORY_KEY = "py_mock_synth_history_v1"; // Lịch sử làm Đề Thi Thử Tổng Hợp (100 điểm)
  const CODING_STORAGE_KEY = "py_coding_progress_v1"; // Tiến độ Luyện Viết Code - Bài 1
  const CODING2_STORAGE_KEY = "py_coding2_progress_v1"; // Tiến độ Luyện Viết Code - Bài 2 (Mảng 2 Chiều)
  const CODING3_STORAGE_KEY = "py_coding3_progress_v1"; // Tiến độ Luyện Viết Code - Bài 3 (Xâu Ký Tự)
  const CODING4_STORAGE_KEY = "py_coding4_progress_v1"; // Tiến độ Luyện Viết Code - Bài 4 (OOP & Kế Thừa)
  const CODING5_STORAGE_KEY = "py_coding5_progress_v1"; // Tiến độ Luyện Viết Code - Bài 5 (Lab 08)
  const CODING6_STORAGE_KEY = "py_coding6_progress_v1"; // Tiến độ Luyện Viết Code - Bài 6 (Week 6)
  const CODING7_STORAGE_KEY = "py_coding7_progress_v1"; // Tiến độ Luyện Viết Code - Bài 7 (Vòng Lặp 28Tech & UET)
  const CODING8_STORAGE_KEY = "py_coding8_progress_v1"; // Tiến độ Luyện Viết Code - Bài 8 (Hàm & Lý Thuyết Số)
  const CODING9_STORAGE_KEY = "py_coding9_progress_v1"; // Tiến độ Luyện Viết Code - Bài 9 (Sàng NT & Cộng Dồn)
  const CODING10_STORAGE_KEY = "py_coding10_progress_v1"; // Tiến độ Luyện Viết Code - Bài 10 (Sắp Xếp & Tìm Kiếm)
  const ALGO1_STORAGE_KEY = "py_algo1_progress_v1"; // Tiến độ Thuật Toán - Bài 1 (Binary Search)
  const ALGO_BANK_STORAGE_KEY = "py_algo_bank_progress_v1"; // Tiến độ Kho Thuật Toán TheAlgorithms (Bài 2–10)
  const EXAM1_STORAGE_KEY = "py_exam1_progress_v1"; // Tiến độ Bài Kiểm Tra - Tuần 8 (COM1050)
  const EXAM_BANK_STORAGE_KEY = "py_exam_bank_progress_v1"; // Tiến độ Kho đề (Đề 07-16)
  const LC75_STORAGE_KEY = "py_lc75_progress_v1"; // Tiến độ 75 Problems LeetCode (Blind 75)
  const PREF_NEW_TAB_KEY = "py_practice_open_new_tab_v1";
  const OPEN_TABS_KEY = "py_practice_open_tabs_v2";
  const AUTH_SESSION_KEY = "py_auth_session_v1";
  const USER_CACHE_PREFIX = "py_user_cache_v1:";
  const EXAM_QUESTION_COUNT = 20;
  const CK_TIME_LIMIT_SEC = 24 * 60; // 24 phút chuẩn đề CK UET File 1
  const CK3_TIME_LIMIT_SEC = 60 * 60; // 60 phút chuẩn Đề Ôn CK 003 (50 câu)
  const TDTT100_TIME_LIMIT_SEC = 90 * 60; // 90 phút chuẩn Bộ 100 Câu TDTT & Python

  const pyExercises = window.EXERCISES || [];
  const ctExercises = window.CT_EXERCISES || [];
  const ckQuestions = window.CK_EXAM_QUESTIONS || [];
  const ck3Questions = window.CK3_EXAM_QUESTIONS || [];
  const tdtt100Questions = window.TDTT100_EXAM_QUESTIONS || [];
  const codingProblems = window.CODING_PROBLEMS || [];
  const coding2Problems = window.CODING2_PROBLEMS || [];
  const coding3Problems = window.CODING3_PROBLEMS || [];
  const coding4Problems = window.CODING4_PROBLEMS || [];
  const coding5Problems = window.CODING5_PROBLEMS || [];
  const coding6Problems = window.CODING6_PROBLEMS || [];
  const coding7Problems = window.CODING7_PROBLEMS || [];
  const coding8Problems = window.CODING8_PROBLEMS || [];
  const coding9Problems = window.CODING9_PROBLEMS || [];
  const coding10Problems = window.CODING10_PROBLEMS || [];
  const algo1Problems = window.ALGO1_PROBLEMS || [];
  const algoBankProblems = window.ALGO_BANK_PROBLEMS || [];
  const exam1Problems = window.EXAM1_PROBLEMS || [];
  const examBankProblems = window.EXAM_BANK_PROBLEMS || [];
  const lc75Problems = window.LC75_PROBLEMS || [];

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
  const ck3Map = new Map(ck3Questions.map((q) => [q.id, q]));
  const tdtt100Map = new Map(tdtt100Questions.map((q) => [q.id, q]));

  const LETTERS = ["A", "B", "C", "D", "E", "F"];

  // Dữ liệu lưu trữ
  let pyProgress = loadJson(STORAGE_KEY, {});
  let ctProgress = loadJson(CT_STORAGE_KEY, {});
  let codingProgress = loadJson(CODING_STORAGE_KEY, {});
  let coding2Progress = loadJson(CODING2_STORAGE_KEY, {});
  let coding3Progress = loadJson(CODING3_STORAGE_KEY, {});
  let coding4Progress = loadJson(CODING4_STORAGE_KEY, {});
  let coding5Progress = loadJson(CODING5_STORAGE_KEY, {});
  let coding6Progress = loadJson(CODING6_STORAGE_KEY, {});
  let coding7Progress = loadJson(CODING7_STORAGE_KEY, {});
  let coding8Progress = loadJson(CODING8_STORAGE_KEY, {});
  let coding9Progress = loadJson(CODING9_STORAGE_KEY, {});
  let coding10Progress = loadJson(CODING10_STORAGE_KEY, {});
  let algo1Progress = loadJson(ALGO1_STORAGE_KEY, {});
  let algoBankProgress = loadJson(ALGO_BANK_STORAGE_KEY, {});
  let exam1Progress = loadJson(EXAM1_STORAGE_KEY, {});
  let examBankProgress = loadJson(EXAM_BANK_STORAGE_KEY, {});
  let lc75Progress = loadJson(LC75_STORAGE_KEY, {});
  let randomExamHistory = loadArray(EXAM_HISTORY_KEY);
  let ckExamHistory = loadArray(CK_HISTORY_KEY);
  let ck3ExamHistory = loadArray(CK3_HISTORY_KEY);
  let tdtt100ExamHistory = loadArray(TDTT100_HISTORY_KEY);
  let gkExamHistory = loadArray(GK_HISTORY_KEY);
  let mockExamHistory = loadArray(MOCK_HISTORY_KEY);
  let activityLog = {};
  let profileReturnState = { portal: "quiz", tab: "list" };

  function recordActivityEvent(count = 1, ts = Date.now()) {
    const d = new Date(Number(ts) || Date.now());
    if (Number.isNaN(d.getTime())) return;
    const key =
      window.UET_PROFILE_UI && typeof window.UET_PROFILE_UI.toDateKey === "function"
        ? window.UET_PROFILE_UI.toDateKey(d)
        : `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    if (!activityLog || typeof activityLog !== "object") activityLog = {};
    activityLog[key] = Math.min(500, (Number(activityLog[key]) || 0) + Math.max(1, Number(count) || 1));
  }

  // Chuyên mục chính đang mở: "quiz" | "coding" (Bài 1) | "coding-2" (Bài 2)
  let activePortal = "quiz";

  // Danh sách tab bài tập đang mở: "py:1", "ct:5"
  let openTabs = loadOpenTabs();
  // activeTab: "list" | "ct-list" | "gk-midterm" | "mock-synth" | "ck-exam" | "exam" | "py:<id>" | "ct:<id>"
  let activeTab = "home";
  let lastListTab = "list";

  const sessionState = {};

  const listFilters = {
    list: { status: "all", section: "all", search: "" },
    "ct-list": { status: "all", section: "all", search: "" },
  };

  // Trạng thái cho các tab Kiểm tra trắc nghiệm ("ck-exam", "ck3-exam", "tdtt100-exam" và "exam")
  const examModes = {
    "ck-exam": {
      timed24m: true,
      shuffleOrder: false,
      active: null,
      reviewId: null,
      reviewFilter: "all",
    },
    "ck3-exam": {
      timed60m: true,
      shuffleOrder: false,
      active: null,
      reviewId: null,
      reviewFilter: "all",
    },
    "tdtt100-exam": {
      timed90m: true,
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
  const homeViewEl = document.getElementById("homeView");
  const homeWorkspaceEl = document.getElementById("homeWorkspace");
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
  const accountBarEl = document.getElementById("accountBar");
  const adminViewEl = document.getElementById("adminView");
  const adminWorkspaceEl = document.getElementById("adminWorkspace");
  const profileViewEl = document.getElementById("profileView");
  const profileWorkspaceEl = document.getElementById("profileWorkspace");
  const modalRootEl = document.getElementById("modalRoot");
  const authGateViewEl = document.getElementById("authGateView");
  const statCodingCompletedEl = document.getElementById("statCodingCompleted");
  const portalQuizBtnEl = document.getElementById("portalQuizBtn");
  const portalCodingBtnEl = document.getElementById("portalCodingBtn");
  const portalCodingBadgeEl = document.getElementById("portalCodingBadge");
  const quizMainContainerEl = document.getElementById("quizMainContainer");
  const codingPortalEl = document.getElementById("codingPortal");

  // ==================== TRẠNG THÁI XÁC THỰC & ADMIN ====================
  const authState = {
    token: null,
    user: null, // { id, email, name, role, blacklisted, stats, ... }
    syncStatus: "idle", // "idle" | "syncing" | "synced" | "error"
    syncError: "",
    storageConfigured: true,
  };

  const adminState = {
    users: [],
    loading: false,
    loadedOnce: false,
    error: "",
    search: "",
    filter: "all", // "all" | "active" | "blacklisted" | "admin"
  };

  let modalState = null;
  let cloudSyncTimer = null;

  const authGateState = {
    tab: "login", // "login" | "signup"
    busy: false,
    showPw: false,
    mergeGuest: true,
    alert: null,
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  };

  function isAdminUser() {
    return Boolean(authState.user && authState.user.role === "admin");
  }

  function isLoggedIn() {
    return Boolean(authState.user && authState.token);
  }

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

  function loadAuthSessionFromStorage() {
    const saved = loadJson(AUTH_SESSION_KEY, null);
    if (saved && saved.token && saved.user && saved.user.email) {
      authState.token = saved.token;
      authState.user = saved.user;
      authState.syncStatus = "synced";
    } else {
      authState.token = null;
      authState.user = null;
      authState.syncStatus = "idle";
    }
  }

  function saveAuthSessionToStorage() {
    try {
      if (authState.token && authState.user) {
        localStorage.setItem(
          AUTH_SESSION_KEY,
          JSON.stringify({
            token: authState.token,
            user: authState.user,
          })
        );
      } else {
        localStorage.removeItem(AUTH_SESSION_KEY);
      }
    } catch (_) {}
  }

  function buildProgressPayload() {
    return {
      pyProgress: pyProgress || {},
      ctProgress: ctProgress || {},
      codingProgress: codingProgress || {},
      coding2Progress: coding2Progress || {},
      coding3Progress: coding3Progress || {},
      coding4Progress: coding4Progress || {},
      coding5Progress: coding5Progress || {},
      coding6Progress: coding6Progress || {},
      coding7Progress: coding7Progress || {},
      coding8Progress: coding8Progress || {},
      coding9Progress: coding9Progress || {},
      coding10Progress: coding10Progress || {},
      algo1Progress: algo1Progress || {},
      algoBankProgress: algoBankProgress || {},
      exam1Progress: exam1Progress || {},
      examBankProgress: examBankProgress || {},
      lc75Progress: lc75Progress || {},
      randomExamHistory: Array.isArray(randomExamHistory)
        ? randomExamHistory
        : [],
      ckExamHistory: Array.isArray(ckExamHistory) ? ckExamHistory : [],
      ck3ExamHistory: Array.isArray(ck3ExamHistory) ? ck3ExamHistory : [],
      tdtt100ExamHistory: Array.isArray(tdtt100ExamHistory) ? tdtt100ExamHistory : [],
      gkExamHistory: Array.isArray(gkExamHistory) ? gkExamHistory : [],
      mockExamHistory: Array.isArray(mockExamHistory) ? mockExamHistory : [],
      activityLog: activityLog && typeof activityLog === "object" ? activityLog : {},
      updatedAt: Date.now(),
    };
  }

  function applyProgressPayload(payload) {
    const p = payload && typeof payload === "object" ? payload : {};
    pyProgress = p.pyProgress && typeof p.pyProgress === "object" ? p.pyProgress : {};
    ctProgress = p.ctProgress && typeof p.ctProgress === "object" ? p.ctProgress : {};
    codingProgress = p.codingProgress && typeof p.codingProgress === "object" ? p.codingProgress : {};
    coding2Progress = p.coding2Progress && typeof p.coding2Progress === "object" ? p.coding2Progress : {};
    coding3Progress = p.coding3Progress && typeof p.coding3Progress === "object" ? p.coding3Progress : {};
    coding4Progress = p.coding4Progress && typeof p.coding4Progress === "object" ? p.coding4Progress : {};
    coding5Progress = p.coding5Progress && typeof p.coding5Progress === "object" ? p.coding5Progress : {};
    coding6Progress = p.coding6Progress && typeof p.coding6Progress === "object" ? p.coding6Progress : {};
    coding7Progress = p.coding7Progress && typeof p.coding7Progress === "object" ? p.coding7Progress : {};
    coding8Progress = p.coding8Progress && typeof p.coding8Progress === "object" ? p.coding8Progress : {};
    coding9Progress = p.coding9Progress && typeof p.coding9Progress === "object" ? p.coding9Progress : {};
    coding10Progress = p.coding10Progress && typeof p.coding10Progress === "object" ? p.coding10Progress : {};
    algo1Progress = p.algo1Progress && typeof p.algo1Progress === "object" ? p.algo1Progress : {};
    algoBankProgress = p.algoBankProgress && typeof p.algoBankProgress === "object" ? p.algoBankProgress : {};
    exam1Progress = p.exam1Progress && typeof p.exam1Progress === "object" ? p.exam1Progress : {};
    examBankProgress = p.examBankProgress && typeof p.examBankProgress === "object" ? p.examBankProgress : {};
    lc75Progress = p.lc75Progress && typeof p.lc75Progress === "object" ? p.lc75Progress : {};
    randomExamHistory = Array.isArray(p.randomExamHistory) ? p.randomExamHistory : [];
    ckExamHistory = Array.isArray(p.ckExamHistory) ? p.ckExamHistory : [];
    ck3ExamHistory = Array.isArray(p.ck3ExamHistory) ? p.ck3ExamHistory : [];
    tdtt100ExamHistory = Array.isArray(p.tdtt100ExamHistory) ? p.tdtt100ExamHistory : [];
    gkExamHistory = Array.isArray(p.gkExamHistory) ? p.gkExamHistory : [];
    mockExamHistory = Array.isArray(p.mockExamHistory) ? p.mockExamHistory : [];
    activityLog = p.activityLog && typeof p.activityLog === "object" ? { ...p.activityLog } : {};
  }

  function loadGuestSnapshot() {
    return {
      pyProgress: loadJson(STORAGE_KEY, {}),
      ctProgress: loadJson(CT_STORAGE_KEY, {}),
      codingProgress: loadJson(CODING_STORAGE_KEY, {}),
      coding2Progress: loadJson(CODING2_STORAGE_KEY, {}),
      coding3Progress: loadJson(CODING3_STORAGE_KEY, {}),
      coding4Progress: loadJson(CODING4_STORAGE_KEY, {}),
      coding5Progress: loadJson(CODING5_STORAGE_KEY, {}),
      coding6Progress: loadJson(CODING6_STORAGE_KEY, {}),
      coding7Progress: loadJson(CODING7_STORAGE_KEY, {}),
      coding8Progress: loadJson(CODING8_STORAGE_KEY, {}),
      coding9Progress: loadJson(CODING9_STORAGE_KEY, {}),
      coding10Progress: loadJson(CODING10_STORAGE_KEY, {}),
      algo1Progress: loadJson(ALGO1_STORAGE_KEY, {}),
      algoBankProgress: loadJson(ALGO_BANK_STORAGE_KEY, {}),
      exam1Progress: loadJson(EXAM1_STORAGE_KEY, {}),
      examBankProgress: loadJson(EXAM_BANK_STORAGE_KEY, {}),
      lc75Progress: loadJson(LC75_STORAGE_KEY, {}),
      randomExamHistory: loadArray(EXAM_HISTORY_KEY),
      ckExamHistory: loadArray(CK_HISTORY_KEY),
      ck3ExamHistory: loadArray(CK3_HISTORY_KEY),
      tdtt100ExamHistory: loadArray(TDTT100_HISTORY_KEY),
      gkExamHistory: loadArray(GK_HISTORY_KEY),
      mockExamHistory: loadArray(MOCK_HISTORY_KEY),
    };
  }

  function clearGuestStorage() {
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(CT_STORAGE_KEY);
      localStorage.removeItem(CODING_STORAGE_KEY);
      localStorage.removeItem(CODING2_STORAGE_KEY);
      localStorage.removeItem(CODING3_STORAGE_KEY);
      localStorage.removeItem(CODING4_STORAGE_KEY);
      localStorage.removeItem(CODING5_STORAGE_KEY);
      localStorage.removeItem(CODING6_STORAGE_KEY);
      localStorage.removeItem(CODING7_STORAGE_KEY);
      localStorage.removeItem(CODING8_STORAGE_KEY);
      localStorage.removeItem(CODING9_STORAGE_KEY);
      localStorage.removeItem(CODING10_STORAGE_KEY);
      localStorage.removeItem(ALGO1_STORAGE_KEY);
      localStorage.removeItem(ALGO_BANK_STORAGE_KEY);
      localStorage.removeItem(EXAM1_STORAGE_KEY);
      localStorage.removeItem(EXAM_BANK_STORAGE_KEY);
      localStorage.removeItem(LC75_STORAGE_KEY);
      localStorage.removeItem(EXAM_HISTORY_KEY);
      localStorage.removeItem(CK_HISTORY_KEY);
      localStorage.removeItem(CK3_HISTORY_KEY);
      localStorage.removeItem(TDTT100_HISTORY_KEY);
      localStorage.removeItem(GK_HISTORY_KEY);
      localStorage.removeItem(MOCK_HISTORY_KEY);
    } catch (_) {}
  }

  function getGuestProgressSummary() {
    const snap = loadGuestSnapshot();
    const pyDone = Object.values(snap.pyProgress || {}).filter(
      (v) => v && v.completed
    ).length;
    const ctDone = Object.values(snap.ctProgress || {}).filter(
      (v) => v && v.completed
    ).length;
    const codeDone =
      Object.values(snap.codingProgress || {}).filter((v) => v && v.completed)
        .length +
      Object.values(snap.coding2Progress || {}).filter((v) => v && v.completed)
        .length +
      Object.values(snap.coding3Progress || {}).filter((v) => v && v.completed)
        .length +
      Object.values(snap.coding4Progress || {}).filter((v) => v && v.completed)
        .length +
      Object.values(snap.coding5Progress || {}).filter((v) => v && v.completed)
        .length +
      Object.values(snap.coding6Progress || {}).filter((v) => v && v.completed)
        .length +
      Object.values(snap.coding7Progress || {}).filter((v) => v && v.completed)
        .length +
      Object.values(snap.coding8Progress || {}).filter((v) => v && v.completed)
        .length +
      Object.values(snap.coding9Progress || {}).filter((v) => v && v.completed)
        .length +
      Object.values(snap.coding10Progress || {}).filter((v) => v && v.completed)
        .length +
      Object.values(snap.algo1Progress || {}).filter((v) => v && v.completed)
        .length +
      Object.values(snap.algoBankProgress || {}).filter((v) => v && v.completed)
        .length +
      Object.values(snap.exam1Progress || {}).filter((v) => v && v.completed)
        .length +
      Object.values(snap.examBankProgress || {}).filter((v) => v && v.completed)
        .length +
      Object.values(snap.lc75Progress || {}).filter((v) => v && v.completed)
        .length;
    const exams =
      snap.randomExamHistory.length +
      snap.ckExamHistory.length +
      snap.ck3ExamHistory.length +
      snap.tdtt100ExamHistory.length +
      snap.gkExamHistory.length +
      snap.mockExamHistory.length;
    const hasAny = pyDone > 0 || ctDone > 0 || codeDone > 0 || exams > 0;
    const parts = [];
    if (pyDone > 0) parts.push(`${pyDone} bài Python`);
    if (ctDone > 0) parts.push(`${ctDone} câu CT`);
    if (codeDone > 0) parts.push(`${codeDone} bài Code`);
    if (exams > 0) parts.push(`${exams} lượt thi`);
    return {
      hasAny,
      label: parts.join(", "),
      snapshot: snap,
    };
  }

  function saveUserCache(email, payload) {
    if (!email) return;
    try {
      localStorage.setItem(
        USER_CACHE_PREFIX + email.toLowerCase(),
        JSON.stringify(payload)
      );
    } catch (_) {}
  }

  function loadActiveStore() {
    if (isLoggedIn()) {
      const cached = loadJson(
        USER_CACHE_PREFIX + authState.user.email.toLowerCase(),
        null
      );
      if (cached) {
        applyProgressPayload(cached);
      } else {
        applyProgressPayload({});
      }
    } else {
      applyProgressPayload({});
    }
  }

  function clearInMemoryAttemptSession() {
    for (const k of Object.keys(sessionState)) {
      delete sessionState[k];
    }
  }

  function notifySync() {
    if (syncChannel) {
      try {
        syncChannel.postMessage({ type: "SYNC_STORAGE" });
      } catch (_) {}
    }
  }

  function scheduleCloudSync() {
    if (!isLoggedIn()) return;
    authState.syncStatus = "syncing";
    authState.syncError = "";
    renderAccountBar();

    if (cloudSyncTimer) clearTimeout(cloudSyncTimer);
    cloudSyncTimer = setTimeout(() => {
      flushCloudSyncNow();
    }, 350);
  }

  async function flushCloudSyncNow() {
    if (!isLoggedIn()) return;
    if (cloudSyncTimer) {
      clearTimeout(cloudSyncTimer);
      cloudSyncTimer = null;
    }
    authState.syncStatus = "syncing";
    renderAccountBar();

    const payload = buildProgressPayload();
    saveUserCache(authState.user.email, payload);

    const res = await callCloudApi("save_progress", { progress: payload });
    if (!isLoggedIn()) return; // Có thể vừa bị đăng xuất / blacklist

    if (res.ok) {
      authState.syncStatus = "synced";
      authState.syncError = "";
      if (res.stats && authState.user) {
        authState.user.stats = res.stats;
        saveAuthSessionToStorage();
      }
    } else {
      authState.syncStatus = "error";
      authState.syncError = res.error || "Không thể đồng bộ lên Cloud.";
    }
    renderAccountBar();
  }

  function persistAllCurrentData(syncCloud = true) {
    if (!isLoggedIn()) return;
    saveUserCache(authState.user.email, buildProgressPayload());
    notifySync();
    if (syncCloud) scheduleCloudSync();
  }

  function saveBankProgress(_bank) {
    persistAllCurrentData(true);
  }

  function saveHistoryByMode(_mode) {
    persistAllCurrentData(true);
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

  function isCodingPortal(portal) {
    return (
      portal === "coding" ||
      portal === "coding-2" ||
      portal === "coding-3" ||
      portal === "coding-4" ||
      portal === "coding-5" ||
      portal === "coding-6" ||
      portal === "coding-7" ||
      portal === "coding-8" ||
      portal === "coding-9" ||
      portal === "coding-10" ||
      portal === "algo-1" ||
      /^algo-(?:[2-9]|10)$/.test(portal) ||
      portal === "exam-1" ||
      /^exam-(?:[789]|1[0-6])$/.test(portal) ||
      /^lc75-[a-z]+$/.test(portal)
    );
  }

  function isExamBankModule(modKey) {
    return /^exam-(?:[789]|1[0-6])$/.test(modKey || "");
  }

  function isLc75Module(modKey) {
    return /^lc75-[a-z]+$/.test(modKey || "");
  }

  const LC75_ID_RANGES = {
    "lc75-array": [1, 10],
    "lc75-binary": [11, 15],
    "lc75-dp": [16, 26],
    "lc75-graph": [27, 34],
    "lc75-interval": [35, 39],
    "lc75-linkedlist": [40, 44],
    "lc75-matrix": [45, 48],
    "lc75-string": [49, 58],
    "lc75-tree": [59, 72],
    "lc75-heap": [73, 75],
  };

  function isAlgoBankModule(modKey) {
    return /^algo-(?:[2-9]|10)$/.test(modKey || "");
  }

  const ALGO_BANK_ID_RANGES = {
    "algo-2": [1, 10],
    "algo-3": [11, 20],
    "algo-4": [21, 31],
    "algo-5": [32, 43],
    "algo-6": [44, 55],
    "algo-7": [56, 64],
    "algo-8": [65, 71],
    "algo-9": [72, 82],
    "algo-10": [83, 86],
  };

  function getCodingStore(modKey) {
    if (isLc75Module(modKey)) return lc75Progress;
    if (isExamBankModule(modKey)) return examBankProgress;
    if (modKey === "exam-1") return exam1Progress;
    if (isAlgoBankModule(modKey)) return algoBankProgress;
    if (modKey === "algo-1") return algo1Progress;
    if (modKey === "coding-10") return coding10Progress;
    if (modKey === "coding-9") return coding9Progress;
    if (modKey === "coding-8") return coding8Progress;
    if (modKey === "coding-7") return coding7Progress;
    if (modKey === "coding-6") return coding6Progress;
    if (modKey === "coding-5") return coding5Progress;
    if (modKey === "coding-4") return coding4Progress;
    if (modKey === "coding-3") return coding3Progress;
    if (modKey === "coding-2") return coding2Progress;
    return codingProgress;
  }

  function setCodingStore(modKey, nextObj) {
    if (isLc75Module(modKey)) lc75Progress = nextObj;
    else if (isExamBankModule(modKey)) examBankProgress = nextObj;
    else if (modKey === "exam-1") exam1Progress = nextObj;
    else if (isAlgoBankModule(modKey)) algoBankProgress = nextObj;
    else if (modKey === "algo-1") algo1Progress = nextObj;
    else if (modKey === "coding-10") coding10Progress = nextObj;
    else if (modKey === "coding-9") coding9Progress = nextObj;
    else if (modKey === "coding-8") coding8Progress = nextObj;
    else if (modKey === "coding-7") coding7Progress = nextObj;
    else if (modKey === "coding-6") coding6Progress = nextObj;
    else if (modKey === "coding-5") coding5Progress = nextObj;
    else if (modKey === "coding-4") coding4Progress = nextObj;
    else if (modKey === "coding-3") coding3Progress = nextObj;
    else if (modKey === "coding-2") coding2Progress = nextObj;
    else codingProgress = nextObj;
  }

  // ==================== ĐỒNG BỘ URL ====================
  function initFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const portalParam = params.get("portal");
    const baiParam = Number(params.get("bai"));
    const ctParam = Number(params.get("ct"));
    const tabParam = params.get("tab");

    activePortal = isCodingPortal(portalParam) ? "coding" : "quiz";

    if (
      tabParam === "home" ||
      tabParam === "list" ||
      tabParam === "ct-list" ||
      tabParam === "gk-midterm" ||
      tabParam === "mock-synth" ||
      tabParam === "ck-exam" ||
      tabParam === "ck3-exam" ||
      tabParam === "tdtt100-exam" ||
      tabParam === "exam" ||
      tabParam === "profile" ||
      (tabParam === "admin" && isAdminUser())
    ) {
      activeTab = tabParam;
      if (tabParam === "ct-list" || tabParam === "list") lastListTab = tabParam;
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
      activeTab = "home";
      lastListTab = "list";
    }

    try {
      newBrowserTabToggleEl.checked =
        localStorage.getItem(PREF_NEW_TAB_KEY) === "1";
    } catch (_) {}
  }

  function syncUrl(replace) {
    const url = new URL(window.location.href);
    if (isCodingPortal(activePortal)) {
      url.searchParams.delete("bai");
      url.searchParams.delete("ct");
      url.searchParams.delete("tab");
      url.searchParams.set("portal", "coding");
      let lessonNum = null;
      let pid = null;
      let catKey = null;
      if (window.UET_CODING_UI) {
        if (typeof window.UET_CODING_UI.getActiveCategory === "function") {
          catKey = window.UET_CODING_UI.getActiveCategory();
        }
        if (typeof window.UET_CODING_UI.getActiveLessonNum === "function") {
          lessonNum = window.UET_CODING_UI.getActiveLessonNum();
        }
        if (typeof window.UET_CODING_UI.getActiveProbId === "function") {
          pid = window.UET_CODING_UI.getActiveProbId();
        }
        if (catKey === "algorithm" || catKey === "exam" || catKey === "lc75") url.searchParams.set("cat", catKey);
        else url.searchParams.delete("cat");
        if (lessonNum) url.searchParams.set("lesson", String(lessonNum));
        else url.searchParams.delete("lesson");
        if (pid) url.searchParams.set("prob", String(pid));
        else url.searchParams.delete("prob");
      } else {
        const lStr = url.searchParams.get("lesson");
        const lRaw = Number(lStr);
        const pRaw = Number(url.searchParams.get("prob"));
        lessonNum =
          lStr === "exam-1" || url.searchParams.get("portal") === "exam-1"
            ? "exam-1"
            : lStr === "algo-1" || url.searchParams.get("portal") === "algo-1"
            ? "algo-1"
            : isAlgoBankModule(lStr)
            ? lStr
            : isAlgoBankModule(url.searchParams.get("portal"))
            ? url.searchParams.get("portal")
            : lRaw === 10 || url.searchParams.get("portal") === "coding-10"
            ? 10
            : lRaw === 9 || url.searchParams.get("portal") === "coding-9"
            ? 9
            : lRaw === 8 || url.searchParams.get("portal") === "coding-8"
            ? 8
            : lRaw === 7 || url.searchParams.get("portal") === "coding-7"
            ? 7
            : lRaw === 6 || url.searchParams.get("portal") === "coding-6"
            ? 6
            : lRaw === 5 || url.searchParams.get("portal") === "coding-5"
            ? 5
            : lRaw === 4 || url.searchParams.get("portal") === "coding-4"
            ? 4
            : lRaw === 3 || url.searchParams.get("portal") === "coding-3"
            ? 3
            : lRaw === 2 || url.searchParams.get("portal") === "coding-2"
            ? 2
            : lRaw === 1
            ? 1
            : null;
        pid = pRaw > 0 ? pRaw : null;
      }

      document.title =
        lessonNum === "exam-1"
          ? "Bài kiểm tra: Tuần 8 (COM1050) — Python UET"
          : lessonNum === "algo-1"
          ? "Thuật toán Bài 1: Tìm Kiếm Nhị Phân (Binary Search) — Python UET"
          : isAlgoBankModule(String(lessonNum || ""))
          ? `Thuật toán (${lessonNum.toUpperCase()}) — TheAlgorithms Python UET`
          : lessonNum === 10
          ? "Viết Code Bài 10: Sắp Xếp & Tìm Kiếm (Contest 7 — 28Tech) — Python UET"
          : lessonNum === 9
          ? "Viết Code Bài 9: Sàng Số Nguyên Tố & Mảng Cộng Dồn (Contest 6) — Python UET"
          : lessonNum === 8
          ? "Viết Code Bài 8: Hàm & Lý Thuyết Số (Contest 3 — 28Tech) — Python UET"
          : lessonNum === 7
          ? "Viết Code Bài 7: Vòng Lặp (Contest 2 — 28Tech) — Python UET"
          : lessonNum === 6
          ? "Viết Code Bài 6: Week 6 — List, Tuple & Dictionary — Python UET"
          : lessonNum === 5
          ? "Viết Code Bài 5: Lab 08 — Tư Duy Python — Python UET"
          : lessonNum === 4
          ? "Viết Code Bài 4: OOP & Kế Thừa - Đa Hình — Python UET"
          : lessonNum === 3
          ? "Viết Code Bài 3: Xâu Ký Tự — Python UET"
          : lessonNum === 2
          ? "Viết Code Bài 2: Mảng 2 Chiều — Python UET"
          : lessonNum === 1
          ? "Viết Code Bài 1: Set Map & Mảng 1D — Python UET"
          : "Luyện Tập Viết Code — Python UET";
      try {
        if (replace) window.history.replaceState({ activePortal, lessonNum, pid }, "", url.toString());
        else window.history.pushState({ activePortal, lessonNum, pid }, "", url.toString());
      } catch (_) {}
      return;
    }

    url.searchParams.delete("portal");
    url.searchParams.delete("cat");
    url.searchParams.delete("lesson");
    url.searchParams.delete("prob");
    url.searchParams.delete("bai");
    url.searchParams.delete("ct");
    url.searchParams.delete("tab");

    const parsedEx = parseExerciseTabKey(activeTab);
    if (activeTab === "home") {
      document.title = "Tổng Quan Học Tập — Python UET";
    } else if (activeTab === "list") {
      url.searchParams.set("tab", "list");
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
    } else if (activeTab === "ck3-exam") {
      url.searchParams.set("tab", "ck3-exam");
      document.title = "Đề Ôn Thi Cuối Kỳ Số 3 — Tư Duy Tính Toán (50 Câu)";
    } else if (activeTab === "tdtt100-exam") {
      url.searchParams.set("tab", "tdtt100-exam");
      document.title = "Bộ 100 Câu Trắc Nghiệm Tư Duy Tính Toán & Python Nâng Cao";
    } else if (activeTab === "exam") {
      url.searchParams.set("tab", "exam");
      document.title = "Thi Thử Ngẫu Nhiên 20 Câu — Python UET";
    } else if (activeTab === "admin" && isAdminUser()) {
      url.searchParams.set("tab", "admin");
      document.title = "Quản Lý Người Dùng & Blacklist (Admin) — Python UET";
    } else if (activeTab === "profile") {
      url.searchParams.set("tab", "profile");
      document.title = "Hồ Sơ & Thành Tựu Cá Nhân — Python UET";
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

  function countCodingStats(list, progMap) {
    let completed = 0;
    let submissions = 0;
    for (const prob of list) {
      const p = progMap[prob.id];
      if (p && p.completed) completed++;
      if (p) submissions += Number(p.validSubmissions) || 0;
    }
    return { completed, total: list.length, submissions };
  }

  function renderHeaderStats() {
    const pyStats = countBankStats("py");
    const ctStats = countBankStats("ct");
    const code1Stats = countCodingStats(codingProblems, codingProgress);
    const code2Stats = countCodingStats(coding2Problems, coding2Progress);
    const code3Stats = countCodingStats(coding3Problems, coding3Progress);
    const code4Stats = countCodingStats(coding4Problems, coding4Progress);
    const code5Stats = countCodingStats(coding5Problems, coding5Progress);
    const code6Stats = countCodingStats(coding6Problems, coding6Progress);
    const code7Stats = countCodingStats(coding7Problems, coding7Progress);
    const code8Stats = countCodingStats(coding8Problems, coding8Progress);
    const code9Stats = countCodingStats(coding9Problems, coding9Progress);
    const code10Stats = countCodingStats(coding10Problems, coding10Progress);
    const algo1Stats = countCodingStats(algo1Problems, algo1Progress);
    const algoBankStats = countCodingStats(algoBankProblems, algoBankProgress);
    const exam1Stats = countCodingStats(exam1Problems, exam1Progress);
    const examBankStats = countCodingStats(examBankProblems, examBankProgress);
    const lc75Stats = countCodingStats(lc75Problems, lc75Progress);
    statCompletedEl.textContent = `${pyStats.completed}/${pyStats.total}`;
    statCtCompletedEl.textContent = `${ctStats.completed}/${ctStats.total}`;
    const totalCodingDone =
      code1Stats.completed +
      code2Stats.completed +
      code3Stats.completed +
      code4Stats.completed +
      code5Stats.completed +
      code6Stats.completed +
      code7Stats.completed +
      code8Stats.completed +
      code9Stats.completed +
      code10Stats.completed +
      algo1Stats.completed +
      algoBankStats.completed +
      exam1Stats.completed +
      examBankStats.completed +
      lc75Stats.completed;
    const totalCodingProblems =
      code1Stats.total +
      code2Stats.total +
      code3Stats.total +
      code4Stats.total +
      code5Stats.total +
      code6Stats.total +
      code7Stats.total +
      code8Stats.total +
      code9Stats.total +
      code10Stats.total +
      algo1Stats.total +
      algoBankStats.total +
      exam1Stats.total +
      examBankStats.total +
      lc75Stats.total;
    if (statCodingCompletedEl) {
      statCodingCompletedEl.textContent = `${totalCodingDone}/${totalCodingProblems}`;
    }
    if (portalCodingBadgeEl) {
      portalCodingBadgeEl.textContent = `${totalCodingDone}/${totalCodingProblems}`;
    }
    statSubmissionsEl.textContent = String(
      pyStats.submissions +
        ctStats.submissions +
        code1Stats.submissions +
        code2Stats.submissions +
        code3Stats.submissions +
        code4Stats.submissions +
        code5Stats.submissions +
        code6Stats.submissions +
        code7Stats.submissions +
        code8Stats.submissions +
        code9Stats.submissions +
        code10Stats.submissions +
        algo1Stats.submissions +
        algoBankStats.submissions +
        exam1Stats.submissions +
        examBankStats.submissions +
        lc75Stats.submissions
    );
  }

  function renderTabBar() {
    if (!tabBarEl) return;
    if (!openTabs || openTabs.length === 0) {
      tabBarEl.innerHTML = "";
      tabBarEl.classList.add("hidden");
      return;
    }

    let html = `
      <span class="tab-open-label">
        <span class="material-symbols-outlined" aria-hidden="true">tab</span>
        <span>Đang mở:</span>
      </span>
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
    tabBarEl.classList.remove("hidden");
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
    const subCountEl = document.getElementById("progressSubCount");
    if (subCountEl) {
      subCountEl.textContent = `${stats.completed} / ${stats.total} ${isCt ? "câu" : "bài"}`;
    }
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
              <span class="material-symbols-outlined row-check-icon ${done ? "icon-filled" : ""}" aria-hidden="true">${done ? "check_box" : "check_box_outline_blank"}</span>
              <span class="exercise-num">${formatPrefix(bank, ex.id)}</span>
              <div class="row-title-group">
                <div class="exercise-title">${escapeHtml(ex.title)}</div>
                <div class="exercise-sub">${escapeHtml(ex.section)}</div>
              </div>
            </div>
            <div class="row-right">
              ${
                done || subs > 0
                  ? `<span class="submission-badge" title="Số lần nộp bài hợp lệ (làm sai không tính)">Đã nộp: ${subs}</span>`
                  : ""
              }
              ${
                done
                  ? `<span class="status-label"><span class="material-symbols-outlined" aria-hidden="true">check</span><span>Đã hoàn thành</span></span>`
                  : `<span class="status-label">Chưa làm</span>`
              }
              <a href="${href}" target="_blank" rel="noopener" class="btn-new-tab-icon" data-new-tab-link="1" title="Mở bài tập này trong tab trình duyệt mới">
                <span class="material-symbols-outlined" aria-hidden="true">${done ? "open_in_new" : "arrow_forward"}</span>
              </a>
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
      examModes["ck3-exam"].active ||
      examModes["tdtt100-exam"].active ||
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
      // Hết giờ tự nộp Đề CK File 1, Đề Ôn CK 003 & Bộ 100 Câu TDTT
      for (const mKey of ["ck-exam", "ck3-exam", "tdtt100-exam"]) {
        const mAct = examModes[mKey].active;
        if (mAct && mAct.limitSec > 0) {
          const remain =
            mAct.limitSec - Math.floor((Date.now() - mAct.startedAt) / 1000);
          if (remain <= 0) {
            submitExamForMode(mKey, true);
            return;
          }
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
        isMcqExamTab(activeTab) &&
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
    recordActivityEvent(1, record.timestamp);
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
        <div class="exam-qnav" aria-label="Điều hướng nhanh ${totalQ} câu hỏi">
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

  // ==================== ĐỀ CK FILE 1, ĐỀ ÔN CK 003, 100 CÂU TDTT & THI NGẪU NHIÊN ====================
  function isMcqExamTab(tab) {
    return (
      tab === "ck-exam" ||
      tab === "ck3-exam" ||
      tab === "tdtt100-exam" ||
      tab === "exam"
    );
  }

  function getHistoryList(mode) {
    if (mode === "ck-exam") return ckExamHistory;
    if (mode === "ck3-exam") return ck3ExamHistory;
    if (mode === "tdtt100-exam") return tdtt100ExamHistory;
    return randomExamHistory;
  }

  function resolveSnapshotQuestion(snap) {
    if (snap.source === "tdtt100") {
      return { prefix: `100 Câu TDTT #${snap.id}`, ex: tdtt100Map.get(snap.id) };
    }
    if (snap.source === "ck3") {
      return { prefix: `Đề 003 #${snap.id}`, ex: ck3Map.get(snap.id) };
    }
    if (snap.source === "ck") {
      return { prefix: `Câu CK ${formatNum(snap.id)}`, ex: ckMap.get(snap.id) };
    }
    if (snap.source === "ct") {
      return { prefix: `CT ${formatNum(snap.id)}`, ex: ctMap.get(snap.id) };
    }
    const id = snap.id || snap.exerciseId;
    return { prefix: `Bài ${formatNum(id)}`, ex: pyMap.get(id) };
  }

  function startTdtt100Exam() {
    const st = examModes["tdtt100-exam"];
    const ordered = st.shuffleOrder
      ? shuffleArray(tdtt100Questions)
      : tdtt100Questions.slice();

    st.active = {
      mode: "tdtt100-exam",
      titleLabel: st.timed90m
        ? "Bộ 100 Câu TDTT & Python Nâng Cao (90 phút)"
        : "Bộ 100 Câu TDTT & Python Nâng Cao (Tự do)",
      startedAt: Date.now(),
      limitSec: st.timed90m ? TDTT100_TIME_LIMIT_SEC : 0,
      items: ordered.map((q) => ({
        key: `tdtt100:${q.id}`,
        source: "tdtt100",
        id: q.id,
        prefix: `Câu ${q.id}`,
        ex: q,
      })),
      answers: {},
    };
    st.reviewId = null;
    syncExamTimer();
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startCk3Exam() {
    const st = examModes["ck3-exam"];
    const ordered = st.shuffleOrder
      ? shuffleArray(ck3Questions)
      : ck3Questions.slice();

    st.active = {
      mode: "ck3-exam",
      titleLabel: st.timed60m
        ? "Đề Ôn Thi CK Số 3 — Mã 003 (60 phút)"
        : "Đề Ôn Thi CK Số 3 — Mã 003 (Tự do)",
      startedAt: Date.now(),
      limitSec: st.timed60m ? CK3_TIME_LIMIT_SEC : 0,
      items: ordered.map((q) => ({
        key: `ck3:${q.id}`,
        source: "ck3",
        id: q.id,
        prefix: `Câu ${q.id}`,
        ex: q,
      })),
      answers: {},
    };
    st.reviewId = null;
    syncExamTimer();
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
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
    recordActivityEvent(1, record.timestamp);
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
    const isCk3 = mode === "ck3-exam";
    const isTdtt100 = mode === "tdtt100-exam";
    const isFixedExam = isCk || isCk3 || isTdtt100;
    const st = examModes[mode];
    const hist = getHistoryList(mode);
    const count = hist.length;
    const fixedTotal = isTdtt100
      ? tdtt100Questions.length || 100
      : isCk3
      ? ck3Questions.length || 50
      : ckQuestions.length || 20;

    let avgScore10 = 0;
    let avgCorrect = 0;
    let bestScore10 = 0;
    let bestCorrect = 0;
    if (count > 0) {
      let sum = 0;
      let sumCorrect = 0;
      for (const rec of hist) {
        sum += rec.score10;
        sumCorrect += rec.correct || 0;
        if (rec.score10 > bestScore10) bestScore10 = rec.score10;
        if (rec.correct > bestCorrect) bestCorrect = rec.correct;
      }
      avgScore10 = Math.round((sum / count) * 10) / 10;
      avgCorrect = Math.round((sumCorrect / count) * 10) / 10;
    }

    const historyRowsHtml =
      count === 0
        ? `
          <div class="empty-state">
            ${
              isTdtt100
                ? 'Chưa có lượt làm Bộ 100 Câu TDTT nào. Bấm <strong>"Bắt đầu làm 100 Câu TDTT"</strong> ở trên để làm bài và chấm điểm!'
                : isCk3
                ? 'Chưa có lượt làm Đề Ôn CK 003 nào. Bấm <strong>"Bắt đầu làm Đề Ôn CK 003 (50 câu)"</strong> ở trên để làm bài và chấm điểm!'
                : isCk
                ? 'Chưa có lượt làm Đề CK File 1 nào. Bấm <strong>"Bắt đầu làm Đề CK (20 câu)"</strong> ở trên để làm bài và chấm điểm!'
                : 'Chưa có lịch sử thi ngẫu nhiên nào. Bấm <strong>"Bắt đầu kiểm tra (20 câu)"</strong> ở trên để thi thử ngay!'
            }
          </div>
        `
        : hist
            .map((rec, idx) => {
              const tier = getScoreTier(rec.score10);
              const attemptNo = count - idx;
              const badgeMain = isFixedExam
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

    const controlsHtml = isTdtt100
      ? `
        <div class="exam-controls-row">
          <label class="open-mode-toggle">
            <input type="checkbox" id="tdtt100TimedCheckbox" ${st.timed90m ? "checked" : ""} />
            <span>Giới hạn thời gian 90 phút (100 câu)</span>
          </label>
          <label class="open-mode-toggle">
            <input type="checkbox" id="tdtt100ShuffleCheckbox" ${st.shuffleOrder ? "checked" : ""} />
            <span>Xáo trộn thứ tự 100 câu hỏi</span>
          </label>
          <button type="button" class="btn-start-exam" id="startExamBtn">
            🚀 Bắt đầu làm 100 Câu TDTT
          </button>
        </div>
      `
      : isCk3
      ? `
        <div class="exam-controls-row">
          <label class="open-mode-toggle">
            <input type="checkbox" id="ck3TimedCheckbox" ${st.timed60m ? "checked" : ""} />
            <span>Giới hạn thời gian 60 phút (Chuẩn Đề 003)</span>
          </label>
          <label class="open-mode-toggle">
            <input type="checkbox" id="ck3ShuffleCheckbox" ${st.shuffleOrder ? "checked" : ""} />
            <span>Xáo trộn thứ tự 50 câu hỏi</span>
          </label>
          <button type="button" class="btn-start-exam" id="startExamBtn">
            🚀 Bắt đầu làm Đề Ôn CK 003 (50 câu)
          </button>
        </div>
      `
      : isCk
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
                isTdtt100
                  ? "🎯 Bộ 100 Câu Trắc Nghiệm Tư Duy Tính Toán & Python Nâng Cao (100 Câu)"
                  : isCk3
                  ? "📘 Đề Ôn Thi Cuối Kỳ Số 3 — Môn Tư Duy Tính Toán (Mã đề 003 • 50 Câu)"
                  : isCk
                  ? "🎓 Đề Kiểm Tra CK Tư Duy Tính Toán UET — File 1 (20 Câu • 20 Điểm)"
                  : "🎲 Kiểm tra ngẫu nhiên 20 câu"
              }
            </h2>
            <p class="exam-hero-desc">
              ${
                isTdtt100
                  ? "Tổng hợp trọn bộ <strong>100 câu trắc nghiệm chuyên sâu</strong> (Python cốt lõi, hành vi bộ nhớ &amp; kiểu dữ liệu, OOP &amp; Magic Methods, độ phức tạp Big-O, CTDL &amp; thuật toán, Python 3.8+ nâng cao), toàn bộ đoạn code đã được kiểm chứng thực thi Python 3 kèm giải thích chi tiết từng câu."
                  : isCk3
                  ? "Đề ôn thi cuối kỳ gồm trọn bộ <strong>50 câu hỏi trắc nghiệm</strong> (Tư duy tính toán &amp; AI, cú pháp Python, vòng lặp, hàm, cấu trúc dữ liệu, tìm kiếm/sắp xếp, OOP, đệ quy, ngoại lệ &amp; tập tin), giới hạn chuẩn <strong>60 phút</strong>, chấm điểm tự động kèm giải thích chi tiết từng câu."
                  : isCk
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
              ? isFixedExam
                ? `${avgCorrect} / ${fixedTotal} (${avgScore10.toFixed(1)}đ)`
                : `${avgScore10.toFixed(1)} / 10`
              : "—"
          }</div>
        </div>
        <div class="exam-stat-card">
          <div class="exam-stat-label">Điểm cao nhất</div>
          <div class="exam-stat-value ${bestScore10 >= 8 ? "good" : ""}">${
            count > 0
              ? isFixedExam
                ? `${bestCorrect} / ${fixedTotal} (${bestScore10.toFixed(1)}đ)`
                : `${bestScore10.toFixed(1)} / 10`
              : "—"
          }</div>
        </div>
      </div>

      <div class="history-card">
        <div class="history-header">
          <h3 class="history-title">📊 ${
            isTdtt100
              ? "Lịch sử làm Bộ 100 Câu TDTT"
              : isCk3
              ? "Lịch sử làm Đề Ôn CK 003 (50 câu)"
              : isCk
              ? "Lịch sử làm Đề CK File 1"
              : "Lịch sử kiểm tra ngẫu nhiên"
          } (${count})</h3>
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
        <div class="exam-qnav" aria-label="Điều hướng nhanh ${total} câu hỏi">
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
    const isCk3 = mode === "ck3-exam";
    const isTdtt100 = mode === "tdtt100-exam";
    const isFixedExam = isCk || isCk3 || isTdtt100;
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
            ${isFixedExam ? record.correct : record.score10.toFixed(1)}<span style="font-size: 18px; color: var(--text-muted);">/${isFixedExam ? record.total : "10"}</span>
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
            ${isTdtt100 ? "🔄 Làm lại Bộ 100 Câu TDTT" : isCk3 ? "🔄 Làm lại Đề Ôn CK 003 (50 câu)" : isCk ? "🔄 Làm lại Đề CK (20 câu)" : "🔄 Làm đề ngẫu nhiên mới"}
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
  function renderAuthGate() {
    if (!authGateViewEl) return;
    const isLogin = authGateState.tab === "login";
    const legacyInfo = getGuestProgressSummary();
    const alertHtml = authGateState.alert
      ? `<div class="auth-alert ${authGateState.alert.kind}">${authGateState.alert.html}</div>`
      : "";

    authGateViewEl.classList.remove("hidden");
    authGateViewEl.innerHTML = `
      <div class="auth-gate-spotlight">
        <div class="auth-spotlight-head">
          <div class="auth-gate-noel-pill" aria-hidden="true">
            <span class="material-symbols-outlined">ac_unit</span>
            <span>Giáng Sinh An Lành · Mùa Thi UET</span>
          </div>
          <div class="auth-spotlight-brand">
            <div class="auth-gate-brand-logo" aria-hidden="true">
              <img src="uet_logo.png" alt="Logo Đại học Công nghệ - UET" />
            </div>
            <div>
              <div class="auth-gate-brand-title">Python UET</div>
              <div class="auth-gate-brand-sub">Luyện Viết Code Python, Thuật Toán &amp; Ôn Thi UET</div>
            </div>
          </div>
          <div class="auth-spotlight-chips" aria-hidden="true">
            <span>506+ Bài Viết Code</span>
            <span>·</span>
            <span>VS Code IDE</span>
            <span>·</span>
            <span>LeetCode 75</span>
            <span>·</span>
            <span>Cloud Sync</span>
          </div>
        </div>

        <section class="auth-gate-panel">
          <div class="auth-gate-panel-header">
            <h2 class="auth-gate-panel-title">${isLogin ? "Chào mừng trở lại" : "Tạo tài khoản mới"}</h2>
            <p class="auth-gate-panel-sub">${
              isLogin
                ? "Nhập email và mật khẩu để vào hệ thống luyện tập."
                : "Đăng ký tài khoản miễn phí để lưu tiến độ học tập của bạn."
            }</p>
          </div>

          <div class="modal-tabs">
            <button type="button" class="modal-tab-btn ${isLogin ? "active" : ""}" data-gate-switch="login">Đăng nhập</button>
            <button type="button" class="modal-tab-btn ${!isLogin ? "active" : ""}" data-gate-switch="signup">Đăng ký tài khoản</button>
          </div>

          ${renderStorageGuideHtml()}
          ${alertHtml}

          <form id="authGateForm" autocomplete="on">
            ${
              !isLogin
                ? `
              <div class="form-group">
                <label class="form-label" for="gateNameInput">Họ tên / Tên hiển thị</label>
                <input id="gateNameInput" class="form-input" type="text" required minlength="2" maxlength="60" placeholder="Ví dụ: Nguyễn Văn A" value="${escapeHtml(authGateState.name || "")}" />
              </div>
            `
                : ""
            }

            <div class="form-group">
              <label class="form-label" for="gateEmailInput">Địa chỉ Email</label>
              <input id="gateEmailInput" class="form-input" type="email" required placeholder="sinhvien@vnu.edu.vn" value="${escapeHtml(authGateState.email || "")}" />
            </div>

            <div class="form-group">
              <label class="form-label" for="gatePwInput">Mật khẩu</label>
              <div class="pw-field-wrap">
                <input id="gatePwInput" class="form-input" type="${authGateState.showPw ? "text" : "password"}" required minlength="6" placeholder="Nhập mật khẩu (tối thiểu 6 ký tự)" value="${escapeHtml(authGateState.password || "")}" />
                <button type="button" class="pw-toggle-btn" data-gate-toggle-pw title="Hiện / Ẩn mật khẩu">${authGateState.showPw ? "🙈" : "👁️"}</button>
              </div>
            </div>

            ${
              !isLogin
                ? `
              <div class="form-group">
                <label class="form-label" for="gateConfirmPwInput">Xác nhận mật khẩu</label>
                <input id="gateConfirmPwInput" class="form-input" type="${authGateState.showPw ? "text" : "password"}" required minlength="6" placeholder="Nhập lại mật khẩu" value="${escapeHtml(authGateState.confirmPassword || "")}" />
              </div>
            `
                : ""
            }

            ${
              legacyInfo.hasAny
                ? `
              <label class="merge-guest-box">
                <input type="checkbox" id="gateMergeLegacyChk" ${authGateState.mergeGuest ? "checked" : ""} />
                <span>Chuyển dữ liệu đã làm trước đây trên trình duyệt này (<strong>${escapeHtml(legacyInfo.label)}</strong>) vào tài khoản.</span>
              </label>
            `
                : ""
            }

            <button type="submit" class="btn-full-primary" ${authGateState.busy ? "disabled" : ""}>
              ${
                authGateState.busy
                  ? "⏳ Đang xử lý..."
                  : isLogin
                  ? "Đăng nhập vào hệ thống"
                  : "Đăng ký & Bắt đầu học"
              }
            </button>
          </form>

          <div class="auth-gate-footer-hint">
            ${
              isLogin
                ? `Chưa có tài khoản? <button type="button" class="auth-gate-link-btn" data-gate-switch="signup">Đăng ký ngay</button>`
                : `Đã có tài khoản? <button type="button" class="auth-gate-link-btn" data-gate-switch="login">Đăng nhập ngay</button>`
            }
          </div>
        </section>
      </div>
    `;
  }

  function renderAll() {
    if (!isLoggedIn()) {
      document.body.classList.add("auth-locked");
      if (modalState) {
        modalState = null;
        renderModal();
      }
      renderAccountBar();
      renderAuthGate();
      document.title = "Đăng nhập — Luyện Tập Python UET";
      return;
    }

    document.body.classList.remove("auth-locked");
    if (authGateViewEl) {
      authGateViewEl.classList.add("hidden");
      authGateViewEl.innerHTML = "";
    }

    if (activeTab === "admin" && !isAdminUser()) {
      activeTab = "list";
      syncUrl(true);
    }

    renderHeaderStats();
    renderAccountBar();

    if (portalQuizBtnEl) {
      const isQuiz =
        activePortal === "quiz" &&
        (activeTab === "list" || (typeof activeTab === "string" && activeTab.startsWith("py:")));
      portalQuizBtnEl.classList.toggle("active", isQuiz);
      portalQuizBtnEl.setAttribute("aria-selected", isQuiz ? "true" : "false");
    }
    if (portalCodingBtnEl) {
      const isCode = activePortal === "coding";
      portalCodingBtnEl.classList.toggle("active", isCode);
      portalCodingBtnEl.setAttribute("aria-selected", isCode ? "true" : "false");
    }

    if (isCodingPortal(activePortal)) {
      tabBarEl.classList.add("hidden");
      if (quizMainContainerEl) quizMainContainerEl.classList.add("hidden");
      if (codingPortalEl) codingPortalEl.classList.remove("hidden");
      if (
        window.UET_CODING_UI &&
        typeof window.UET_CODING_UI.render === "function"
      ) {
        window.UET_CODING_UI.render();
      }
      if (
        window.UET_MENU_SHELL &&
        typeof window.UET_MENU_SHELL.syncNavigationChrome === "function"
      ) {
        const curCat =
          window.UET_CODING_UI && typeof window.UET_CODING_UI.getActiveCategory === "function"
            ? window.UET_CODING_UI.getActiveCategory()
            : "python";
        window.UET_MENU_SHELL.syncNavigationChrome({
          portal: "coding",
          tab: activeTab,
          codingCategory: curCat,
          isAdmin: isAdminUser(),
        });
      }
      return;
    }

    if (quizMainContainerEl) quizMainContainerEl.classList.remove("hidden");
    if (codingPortalEl) codingPortalEl.classList.add("hidden");

    if (activeTab === "profile" || activeTab === "home") {
      tabBarEl.classList.add("hidden");
    } else {
      renderTabBar();
    }

    if (homeViewEl) homeViewEl.classList.add("hidden");
    listViewEl.classList.add("hidden");
    exerciseViewEl.classList.add("hidden");
    examViewEl.classList.add("hidden");
    midtermViewEl.classList.add("hidden");
    adminViewEl.classList.add("hidden");
    if (profileViewEl) profileViewEl.classList.add("hidden");

    if (activeTab === "home" && homeViewEl && homeWorkspaceEl) {
      homeViewEl.classList.remove("hidden");
      renderHomeView();
    } else if (activeTab === "profile" && profileViewEl && profileWorkspaceEl) {
      profileViewEl.classList.remove("hidden");
      renderProfileView();
    } else if (activeTab === "list" || activeTab === "ct-list") {
      lastListTab = activeTab;
      listViewEl.classList.remove("hidden");
      renderListView(activeTab);
    } else if (activeTab === "admin" && isAdminUser()) {
      adminViewEl.classList.remove("hidden");
      renderAdminWorkspace();
      if (!adminState.loadedOnce && !adminState.loading) {
        fetchAdminUsers();
      }
    } else if (isStructuredTab(activeTab)) {
      midtermViewEl.classList.remove("hidden");
      renderStructuredExamTab(activeTab);
    } else if (isMcqExamTab(activeTab)) {
      examViewEl.classList.remove("hidden");
      renderExamView(activeTab);
    } else {
      exerciseViewEl.classList.remove("hidden");
      renderExerciseWorkspace(activeTab);
    }

    if (
      window.UET_MENU_SHELL &&
      typeof window.UET_MENU_SHELL.syncNavigationChrome === "function"
    ) {
      window.UET_MENU_SHELL.syncNavigationChrome({
        portal: "quiz",
        tab: activeTab,
        codingCategory: null,
        isAdmin: isAdminUser(),
      });
    }
  }

  function renderHomeView() {
    if (!homeWorkspaceEl || !isLoggedIn()) return;
    if (
      !window.UET_MENU_SHELL ||
      typeof window.UET_MENU_SHELL.renderBentoHome !== "function"
    ) {
      return;
    }
    const pyStats = countBankStats("py");
    const ctStats = countBankStats("ct");
    const payload = buildProgressPayload();
    const codingTotal = getCodingTotalProblemsCount();
    const codingStores = [
      codingProgress, coding2Progress, coding3Progress, coding4Progress, coding5Progress,
      coding6Progress, coding7Progress, coding8Progress, coding9Progress, coding10Progress,
      algo1Progress, algoBankProgress, exam1Progress, examBankProgress, lc75Progress,
    ];
    let codeDone = 0;
    for (const st of codingStores) {
      for (const v of Object.values(st || {})) {
        if (v && v.completed) codeDone++;
      }
    }
    const examsCount =
      randomExamHistory.length +
      ckExamHistory.length +
      ck3ExamHistory.length +
      tdtt100ExamHistory.length +
      gkExamHistory.length +
      mockExamHistory.length;

    let nextExercise = null;
    for (const ex of pyExercises) {
      if (!getItemProgress("py", ex.id).completed) {
        nextExercise = { bank: "py", id: ex.id, label: `Bài ${String(ex.id).padStart(3, "0")}`, title: ex.title };
        break;
      }
    }
    if (!nextExercise) {
      for (const ex of ctExercises) {
        if (!getItemProgress("ct", ex.id).completed) {
          nextExercise = { bank: "ct", id: ex.id, label: `Câu ${String(ex.id).padStart(3, "0")}`, title: ex.title };
          break;
        }
      }
    }

    const codingSummary =
      window.UET_CODING_UI && typeof window.UET_CODING_UI.getDashboardSummary === "function"
        ? window.UET_CODING_UI.getDashboardSummary()
        : null;
    const totalExamsWithCode =
      examsCount + ((codingSummary && codingSummary.pyExamCount) || 0);

    window.UET_MENU_SHELL.renderBentoHome(homeWorkspaceEl, {
      user: authState.user,
      pyDone: pyStats.completed,
      pyTotal: pyStats.total,
      ctDone: ctStats.completed,
      ctTotal: ctStats.total,
      codeDone,
      codeTotal: codingTotal,
      totalSubmissions: Number(statSubmissionsEl && statSubmissionsEl.textContent) || 0,
      examsCount: totalExamsWithCode,
      nextExercise,
      codingSummary,
      progress: payload,
      onContinue: () => {
        if (codingSummary && codingSummary.nextStep && window.UET_APP_BRIDGE) {
          window.UET_APP_BRIDGE.navigateToCodingLesson(codingSummary.nextStep.modKey);
        } else if (window.UET_APP_BRIDGE) {
          window.UET_APP_BRIDGE.navigateToCodingCategory("python");
        }
      },
    });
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
    recordActivityEvent(1);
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

  // Sự kiện cho các tab Kiểm tra ("ck-exam", "ck3-exam" & "exam")
  examWorkspaceEl.addEventListener("change", (e) => {
    if (!isMcqExamTab(activeTab)) return;
    if (e.target.id === "examPoolSelect") {
      examModes.exam.pool = e.target.value;
    } else if (e.target.id === "ckTimedCheckbox") {
      examModes["ck-exam"].timed24m = e.target.checked;
    } else if (e.target.id === "ckShuffleCheckbox") {
      examModes["ck-exam"].shuffleOrder = e.target.checked;
    } else if (e.target.id === "ck3TimedCheckbox") {
      examModes["ck3-exam"].timed60m = e.target.checked;
    } else if (e.target.id === "ck3ShuffleCheckbox") {
      examModes["ck3-exam"].shuffleOrder = e.target.checked;
    } else if (e.target.id === "tdtt100TimedCheckbox") {
      examModes["tdtt100-exam"].timed90m = e.target.checked;
    } else if (e.target.id === "tdtt100ShuffleCheckbox") {
      examModes["tdtt100-exam"].shuffleOrder = e.target.checked;
    }
  });

  examWorkspaceEl.addEventListener("click", (e) => {
    if (!isMcqExamTab(activeTab)) return;
    const mode = activeTab;
    const st = examModes[mode];

    if (
      e.target.closest("#startExamBtn") ||
      e.target.closest("#startExamAgainBtn")
    ) {
      if (mode === "ck-exam") {
        startCkExam();
      } else if (mode === "ck3-exam") {
        startCk3Exam();
      } else if (mode === "tdtt100-exam") {
        startTdtt100Exam();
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
      } else if (mode === "ck3-exam") {
        ck3ExamHistory = [];
      } else if (mode === "tdtt100-exam") {
        tdtt100ExamHistory = [];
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
      } else if (mode === "ck3-exam") {
        ck3ExamHistory = ck3ExamHistory.filter((r) => r.id !== targetId);
      } else if (mode === "tdtt100-exam") {
        tdtt100ExamHistory = tdtt100ExamHistory.filter((r) => r.id !== targetId);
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

  // ==================== XÁC THỰC, ĐỒNG BỘ CLOUD & ADMIN ====================
  function getInitials(nameOrEmail) {
    const cleaned = String(nameOrEmail || "?")
      .replace(/\([^)]*\)/g, " ")
      .replace(/\[[^\]]*\]/g, " ")
      .trim();
    const str = cleaned || String(nameOrEmail || "?").trim();
    const parts = str
      .split(/\s+/)
      .map((p) => p.replace(/^[^\p{L}\p{N}]+/u, ""))
      .filter(Boolean);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return (parts[0] || str).slice(0, 2).toUpperCase();
  }

  async function callCloudApi(action, payload = {}, opts = {}) {
    const headers = { "Content-Type": "application/json" };
    if (authState.token) {
      headers.Authorization = `Bearer ${authState.token}`;
    }

    try {
      const resp = await fetch("/api/cloud", {
        method: "POST",
        headers,
        body: JSON.stringify({ action, ...payload }),
      });
      const data = await resp.json().catch(() => ({
        ok: false,
        error: `Phản hồi không hợp lệ từ máy chủ (HTTP ${resp.status}).`,
      }));

      if (data && data.code === "STORAGE_NOT_CONFIGURED") {
        authState.storageConfigured = false;
      } else if (resp.ok) {
        authState.storageConfigured = true;
      }

      if (!opts.skipGlobalAuthTrap && isLoggedIn()) {
        if (data && data.code === "USER_BLACKLISTED") {
          forceLogoutDueToBlacklist(
            data.reason ||
              data.error ||
              "Tài khoản của bạn đã bị Quản trị viên đưa vào Blacklist."
          );
          return data;
        }
        if (
          data &&
          (data.code === "UNAUTHORIZED" ||
            data.code === "ACCOUNT_NOT_FOUND" ||
            data.code === "SESSION_INVALIDATED")
        ) {
          performImmediateSessionReset();
          return data;
        }
      }

      return data;
    } catch (_) {
      return {
        ok: false,
        code: "NETWORK_ERROR",
        error: "Không thể kết nối tới máy chủ. Vui lòng kiểm tra mạng và thử lại.",
      };
    }
  }

  function resetAllExamRuntimeStates() {
    examModes["ck-exam"].active = null;
    examModes["ck-exam"].reviewId = null;
    examModes["ck3-exam"].active = null;
    examModes["ck3-exam"].reviewId = null;
    examModes["tdtt100-exam"].active = null;
    examModes["tdtt100-exam"].reviewId = null;
    examModes.exam.active = null;
    examModes.exam.reviewId = null;
    structuredExams["gk-midterm"].active = null;
    structuredExams["gk-midterm"].reviewId = null;
    structuredExams["mock-synth"].active = null;
    structuredExams["mock-synth"].reviewId = null;
    syncExamTimer();
  }

  function performImmediateSessionReset() {
    if (cloudSyncTimer) {
      clearTimeout(cloudSyncTimer);
      cloudSyncTimer = null;
    }
    authState.token = null;
    authState.user = null;
    authState.syncStatus = "idle";
    authState.syncError = "";
    saveAuthSessionToStorage();

    adminState.users = [];
    adminState.loadedOnce = false;

    clearInMemoryAttemptSession();
    resetAllExamRuntimeStates();
    loadActiveStore();
    authGateState.busy = false;
    authGateState.password = "";
    authGateState.confirmPassword = "";

    if (activeTab === "admin") {
      activeTab = "list";
      syncUrl(true);
    }
    notifySync();
    renderAll();
  }

  function forceLogoutDueToBlacklist(reason) {
    authGateState.tab = "login";
    authGateState.alert = {
      kind: "error",
      html: `<strong>🚫 Tài khoản đã bị hạn chế (Blacklist)</strong><br/>${escapeHtml(
        reason || "Tài khoản của bạn đã bị Quản trị viên đưa vào Blacklist."
      )}<br/><span style="font-size:12px;">Phiên đăng nhập đã bị ngắt tự động. Vui lòng liên hệ Quản trị viên để được hỗ trợ.</span>`,
    };
    performImmediateSessionReset();
  }

  async function handleUserLogout() {
    const hasActiveExam =
      examModes["ck-exam"].active ||
      examModes["ck3-exam"].active ||
      examModes["tdtt100-exam"].active ||
      examModes.exam.active ||
      structuredExams["gk-midterm"].active ||
      structuredExams["mock-synth"].active;

    if (hasActiveExam) {
      const ok = window.confirm(
        "Bạn đang có bài thi chưa nộp. Đăng xuất ngay sẽ hủy lượt đang làm dở. Bạn có chắc muốn đăng xuất?"
      );
      if (!ok) return;
    }

    if (cloudSyncTimer && isLoggedIn()) {
      await flushCloudSyncNow();
    }
    authGateState.tab = "login";
    authGateState.alert = null;
    performImmediateSessionReset();
  }

  function activateAuthenticatedSession(token, user, progressPayload, clearedGuest = false) {
    if (clearedGuest) {
      clearGuestStorage();
    }
    authState.token = token;
    authState.user = user;
    authState.syncStatus = "synced";
    authState.syncError = "";
    authGateState.alert = null;
    authGateState.password = "";
    authGateState.confirmPassword = "";
    saveAuthSessionToStorage();

    clearInMemoryAttemptSession();
    resetAllExamRuntimeStates();
    applyProgressPayload(progressPayload);
    saveUserCache(user.email, buildProgressPayload());

    if (user.role === "admin") {
      adminState.loadedOnce = false;
    }
    notifySync();
    syncUrl(true);
    renderAll();
  }

  function renderAccountBar() {
    if (!accountBarEl) return;
    const moreSlotEl = document.getElementById("headerMoreAccountSlot");

    if (!isLoggedIn()) {
      accountBarEl.innerHTML = "";
      if (moreSlotEl) moreSlotEl.innerHTML = "";
      return;
    }

    const u = authState.user;
    const isAdmin = u.role === "admin";
    let syncHtml = "";
    if (authState.syncStatus === "syncing") {
      syncHtml = `
        <span class="sync-pill syncing">
          <span class="material-symbols-outlined" aria-hidden="true">cloud_sync</span>
          <span>Đang lưu Cloud...</span>
        </span>
      `;
    } else if (authState.syncStatus === "error") {
      syncHtml = `
        <button type="button" class="sync-pill error" data-acct-cmd="sync-now" title="${escapeHtml(authState.syncError || "Bấm để thử đồng bộ lại")}">
          <span class="material-symbols-outlined" aria-hidden="true">cloud_off</span>
          <span>Thử đồng bộ lại</span>
        </button>
      `;
    } else {
      syncHtml = `
        <span class="sync-pill synced" title="Tiến độ làm bài tự động lưu vào tài khoản ${escapeHtml(u.email)}">
          <span class="material-symbols-outlined" aria-hidden="true">cloud_done</span>
          <span>Đã lưu Cloud</span>
        </span>
      `;
    }

    const displayName = escapeHtml(u.name || u.email);
    const isProfileOpen = activePortal === "quiz" && activeTab === "profile";
    const userInitial = escapeHtml(getInitials(u.name || u.email));
    accountBarEl.innerHTML = `
      ${syncHtml}
      <button type="button" class="user-chip-btn ${isProfileOpen ? "is-active" : ""}" data-acct-cmd="goto-profile" aria-current="${isProfileOpen ? "page" : "false"}" title="Hồ sơ & Thành tựu: ${escapeHtml(u.email)}">
        <span class="user-chip-avatar" aria-hidden="true">${userInitial}</span>
        <span class="user-chip-name">${displayName}${isAdmin && !/admin/i.test(u.name || "") ? " · Admin" : ""}</span>
        <span class="user-chip-tag">Hồ sơ</span>
      </button>
      ${
        isAdmin
          ? `<button type="button" class="btn-admin-jump" data-acct-cmd="goto-admin">
              <span class="material-symbols-outlined" aria-hidden="true">manage_accounts</span>
              <span>Quản lý User</span>
            </button>`
          : ""
      }
    `;

    if (moreSlotEl) {
      moreSlotEl.innerHTML = `
        <div class="more-menu-divider"></div>
        <div class="more-menu-section-label">Tài khoản (${escapeHtml(u.email)})</div>
        <button type="button" class="more-menu-item" data-acct-cmd="goto-profile">
          <span class="material-symbols-outlined" aria-hidden="true">emoji_events</span>
          <span>Hồ sơ &amp; Thành tựu cá nhân</span>
        </button>
        <button type="button" class="more-menu-item" data-acct-cmd="open-profile">
          <span class="material-symbols-outlined" aria-hidden="true">manage_accounts</span>
          <span>Đổi tên &amp; Đổi mật khẩu</span>
        </button>
        <button type="button" class="more-menu-item" data-acct-cmd="sync-now">
          <span class="material-symbols-outlined" aria-hidden="true">sync</span>
          <span>Đồng bộ Cloud ngay</span>
        </button>
        ${
          isAdmin
            ? `<button type="button" class="more-menu-item" data-acct-cmd="goto-admin">
                <span class="material-symbols-outlined" aria-hidden="true">admin_panel_settings</span>
                <span>Bảng Quản lý User</span>
              </button>`
            : ""
        }
        <button type="button" class="more-menu-item danger" data-acct-cmd="logout">
          <span class="material-symbols-outlined" aria-hidden="true">logout</span>
          <span>Đăng xuất</span>
        </button>
      `;
    }
  }

  // ==================== HỆ THỐNG MODAL ====================
  function closeModal() {
    modalState = null;
    renderModal();
  }

  function openAuthModal(tab = "login", alertObj = null) {
    const guestInfo = getGuestProgressSummary();
    modalState = {
      type: "auth",
      tab, // "login" | "signup"
      busy: false,
      showPw: false,
      mergeGuest: guestInfo.hasAny,
      alert: alertObj, // { kind: "error"|"success"|"warning", html: string }
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    };
    renderModal();
  }

  function openProfileModal(alertObj = null) {
    if (!isLoggedIn()) return;
    modalState = {
      type: "profile",
      busy: false,
      alert: alertObj,
      name: authState.user.name || "",
      currentPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    };
    renderModal();
  }

  function renderStorageGuideHtml() {
    if (authState.storageConfigured) return "";
    return `
      <div class="auth-alert warning">
        <strong>⚙️ Cần bật Cloud Database trên Vercel (1 phút):</strong><br/>
        Vào dự án <code>120bailuyenuet</code> trên Vercel &rarr; mục <strong>Storage</strong> (hoặc Marketplace) &rarr; chọn <strong>Upstash (Serverless Redis - Free)</strong> &rarr; bấm <strong>Connect Project</strong> rồi <strong>Redeploy</strong>. Sau đó tính năng Đăng ký / Đăng nhập / Admin sẽ hoạt động toàn web!
      </div>
    `;
  }

  function renderModal() {
    if (!modalRootEl) return;
    if (!modalState) {
      modalRootEl.classList.add("hidden");
      modalRootEl.innerHTML = "";
      return;
    }

    modalRootEl.classList.remove("hidden");

    if (modalState.type === "blacklisted_notice") {
      modalRootEl.innerHTML = `
        <div class="modal-card">
          <div class="modal-header">
            <h3 class="modal-title" style="color: var(--danger);">🚫 Tài khoản đã bị hạn chế (Blacklist)</h3>
            <button type="button" class="modal-close-btn" data-modal-close aria-label="Đóng">×</button>
          </div>
          <div class="modal-body">
            <div class="auth-alert error">
              <strong>Thông báo từ Quản trị viên:</strong><br/>
              ${escapeHtml(modalState.reason)}
            </div>
            <p style="font-size: 13.5px; color: var(--text-secondary); margin-bottom: 16px;">
              Phiên đăng nhập của tài khoản này đã bị ngắt tự động. Nếu bạn cho rằng đây là sự nhầm lẫn, vui lòng liên hệ Quản trị viên để được gỡ khỏi Blacklist.
            </p>
            <button type="button" class="btn-full-primary" data-modal-close>Đã hiểu</button>
          </div>
        </div>
      `;
      return;
    }

    if (modalState.type === "auth") {
      const isLogin = modalState.tab === "login";
      const guestInfo = getGuestProgressSummary();
      const alertHtml = modalState.alert
        ? `<div class="auth-alert ${modalState.alert.kind}">${modalState.alert.html}</div>`
        : "";

      modalRootEl.innerHTML = `
        <div class="modal-card">
          <div class="modal-header">
            <h3 class="modal-title">${isLogin ? "🔐 Đăng nhập tài khoản" : "✨ Đăng ký tài khoản mới"}</h3>
            <button type="button" class="modal-close-btn" data-modal-close aria-label="Đóng">×</button>
          </div>
          <div class="modal-body">
            <div class="modal-tabs">
              <button type="button" class="modal-tab-btn ${isLogin ? "active" : ""}" data-auth-switch="login">Đăng nhập</button>
              <button type="button" class="modal-tab-btn ${!isLogin ? "active" : ""}" data-auth-switch="signup">Đăng ký tài khoản</button>
            </div>

            ${renderStorageGuideHtml()}
            ${alertHtml}

            <form id="authModalForm" autocomplete="on">
              ${
                !isLogin
                  ? `
                <div class="form-group">
                  <label class="form-label" for="authNameInput">Họ tên / Tên hiển thị</label>
                  <input id="authNameInput" class="form-input" type="text" required minlength="2" maxlength="60" placeholder="Ví dụ: Nguyễn Văn A" value="${escapeHtml(modalState.name || "")}" />
                </div>
              `
                  : ""
              }

              <div class="form-group">
                <label class="form-label" for="authEmailInput">Địa chỉ Email</label>
                <input id="authEmailInput" class="form-input" type="email" required placeholder="sinhvien@vnu.edu.vn" value="${escapeHtml(modalState.email || "")}" />
              </div>

              <div class="form-group">
                <label class="form-label" for="authPwInput">Mật khẩu</label>
                <div class="pw-field-wrap">
                  <input id="authPwInput" class="form-input" type="${modalState.showPw ? "text" : "password"}" required minlength="6" placeholder="Nhập mật khẩu (tối thiểu 6 ký tự)" value="${escapeHtml(modalState.password || "")}" />
                  <button type="button" class="pw-toggle-btn" data-toggle-pw title="Hiện / Ẩn mật khẩu">${modalState.showPw ? "🙈" : "👁️"}</button>
                </div>
              </div>

              ${
                !isLogin
                  ? `
                <div class="form-group">
                  <label class="form-label" for="authConfirmPwInput">Xác nhận mật khẩu</label>
                  <input id="authConfirmPwInput" class="form-input" type="${modalState.showPw ? "text" : "password"}" required minlength="6" placeholder="Nhập lại mật khẩu" value="${escapeHtml(modalState.confirmPassword || "")}" />
                </div>
              `
                  : ""
              }

              ${
                guestInfo.hasAny
                  ? `
                <label class="merge-guest-box">
                  <input type="checkbox" id="authMergeGuestChk" ${modalState.mergeGuest ? "checked" : ""} />
                  <span>Gộp tiến độ đang làm ở chế độ Khách trên máy này (<strong>${escapeHtml(guestInfo.label)}</strong>) vào tài khoản khi ${isLogin ? "đăng nhập" : "đăng ký"}.</span>
                </label>
              `
                  : ""
              }

              <button type="submit" class="btn-full-primary" ${modalState.busy ? "disabled" : ""}>
                ${
                  modalState.busy
                    ? "⏳ Đang xử lý..."
                    : isLogin
                    ? "Đăng nhập & Đồng bộ tiến độ"
                    : "Tạo tài khoản & Lưu tiến độ"
                }
              </button>
            </form>
          </div>
        </div>
      `;
      return;
    }

    if (modalState.type === "profile" && isLoggedIn()) {
      const u = authState.user;
      const alertHtml = modalState.alert
        ? `<div class="auth-alert ${modalState.alert.kind}">${modalState.alert.html}</div>`
        : "";

      modalRootEl.innerHTML = `
        <div class="modal-card">
          <div class="modal-header">
            <h3 class="modal-title">⚙️ Quản lý tài khoản cá nhân</h3>
            <button type="button" class="modal-close-btn" data-modal-close aria-label="Đóng">×</button>
          </div>
          <div class="modal-body">
            ${alertHtml}

            <div style="padding: 12px 14px; border-radius: 10px; background: var(--bg-subtle); border: 1px solid var(--border); margin-bottom: 16px;">
              <div style="font-size: 13px; color: var(--text-muted);">Email đăng nhập:</div>
              <div style="font-weight: 700; font-family: 'JetBrains Mono', monospace; margin-bottom: 6px;">${escapeHtml(u.email)}</div>
              <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;">
                <span class="role-badge ${u.role === "admin" ? "admin" : ""}">${u.role === "admin" ? "👑 Quản trị viên (Admin)" : "👤 Học viên"}</span>
                <button type="button" class="btn-nav" data-profile-sync-now ${modalState.busy ? "disabled" : ""}>🔄 Đồng bộ Cloud ngay</button>
              </div>
            </div>

            <form id="profileNameForm" style="margin-bottom: 18px; padding-bottom: 16px; border-bottom: 1px solid var(--border);">
              <div class="form-group">
                <label class="form-label" for="profNameInput">Tên hiển thị</label>
                <input id="profNameInput" class="form-input" type="text" required minlength="2" maxlength="60" value="${escapeHtml(modalState.name || "")}" />
              </div>
              <button type="submit" class="btn-nav" ${modalState.busy ? "disabled" : ""}>Lưu tên hiển thị</button>
            </form>

            <form id="profilePwForm">
              <div style="font-size: 14px; font-weight: 700; margin-bottom: 10px;">🔑 Đổi mật khẩu</div>
              <div class="form-group">
                <label class="form-label" for="profCurPw">Mật khẩu hiện tại</label>
                <input id="profCurPw" class="form-input" type="password" required placeholder="Nhập mật khẩu đang dùng" />
              </div>
              <div class="form-group">
                <label class="form-label" for="profNewPw">Mật khẩu mới</label>
                <input id="profNewPw" class="form-input" type="password" required minlength="6" placeholder="Tối thiểu 6 ký tự" />
              </div>
              <div class="form-group">
                <label class="form-label" for="profConfPw">Xác nhận mật khẩu mới</label>
                <input id="profConfPw" class="form-input" type="password" required minlength="6" placeholder="Nhập lại mật khẩu mới" />
              </div>
              <button type="submit" class="btn-full-primary" ${modalState.busy ? "disabled" : ""}>Cập nhật mật khẩu</button>
            </form>
          </div>
        </div>
      `;
      return;
    }

    if (modalState.type === "admin_blacklist") {
      const alertHtml = modalState.alert
        ? `<div class="auth-alert ${modalState.alert.kind}">${modalState.alert.html}</div>`
        : "";
      modalRootEl.innerHTML = `
        <div class="modal-card">
          <div class="modal-header">
            <h3 class="modal-title" style="color: var(--danger);">🚫 Đưa người dùng vào Blacklist</h3>
            <button type="button" class="modal-close-btn" data-modal-close aria-label="Đóng">×</button>
          </div>
          <div class="modal-body">
            ${alertHtml}
            <p style="font-size: 13.5px; color: var(--text-secondary); margin-bottom: 14px;">
              Tài khoản <strong>${escapeHtml(modalState.targetName || modalState.targetEmail)}</strong> (<code>${escapeHtml(modalState.targetEmail)}</code>) sẽ bị khóa đăng nhập và ngắt phiên làm việc ngay lập tức trên mọi thiết bị.
            </p>
            <form id="adminBlacklistForm">
              <div class="form-group">
                <label class="form-label" for="blacklistReasonInput">Lý do hạn chế (hiển thị cho người dùng khi họ đăng nhập):</label>
                <input id="blacklistReasonInput" class="form-input" type="text" maxlength="200" placeholder="Ví dụ: Vi phạm quy định sử dụng hệ thống" value="${escapeHtml(modalState.reason || "Tài khoản bị khóa quyền truy cập bởi Quản trị viên")}" />
              </div>
              <div style="display: flex; justify-content: flex-end; gap: 8px;">
                <button type="button" class="btn-acct-action" data-modal-close>Hủy</button>
                <button type="submit" class="btn-danger-solid" ${modalState.busy ? "disabled" : ""}>
                  ${modalState.busy ? "Đang khóa..." : "🚫 Xác nhận Blacklist"}
                </button>
              </div>
            </form>
          </div>
        </div>
      `;
      return;
    }

    if (modalState.type === "admin_create_user") {
      const alertHtml = modalState.alert
        ? `<div class="auth-alert ${modalState.alert.kind}">${modalState.alert.html}</div>`
        : "";
      modalRootEl.innerHTML = `
        <div class="modal-card">
          <div class="modal-header">
            <h3 class="modal-title">➕ Tạo tài khoản người dùng mới</h3>
            <button type="button" class="modal-close-btn" data-modal-close aria-label="Đóng">×</button>
          </div>
          <div class="modal-body">
            ${alertHtml}
            <form id="adminCreateUserForm">
              <div class="form-group">
                <label class="form-label" for="admNewName">Họ tên hiển thị</label>
                <input id="admNewName" class="form-input" type="text" required minlength="2" maxlength="60" placeholder="Ví dụ: Trần Thị B" />
              </div>
              <div class="form-group">
                <label class="form-label" for="admNewEmail">Email</label>
                <input id="admNewEmail" class="form-input" type="email" required placeholder="hocvien@example.com" />
              </div>
              <div class="form-group">
                <label class="form-label" for="admNewPw">Mật khẩu khởi tạo</label>
                <input id="admNewPw" class="form-input" type="text" required minlength="6" placeholder="Tối thiểu 6 ký tự" />
              </div>
              <button type="submit" class="btn-full-primary" ${modalState.busy ? "disabled" : ""}>
                ${modalState.busy ? "Đang tạo..." : "Tạo tài khoản"}
              </button>
            </form>
          </div>
        </div>
      `;
      return;
    }

    if (modalState.type === "admin_reset_pw") {
      const alertHtml = modalState.alert
        ? `<div class="auth-alert ${modalState.alert.kind}">${modalState.alert.html}</div>`
        : "";
      modalRootEl.innerHTML = `
        <div class="modal-card">
          <div class="modal-header">
            <h3 class="modal-title">🔑 Đặt lại mật khẩu cho người dùng</h3>
            <button type="button" class="modal-close-btn" data-modal-close aria-label="Đóng">×</button>
          </div>
          <div class="modal-body">
            ${alertHtml}
            <p style="font-size: 13.5px; color: var(--text-secondary); margin-bottom: 12px;">
              Đặt mật khẩu mới cho <strong>${escapeHtml(modalState.targetName || modalState.targetEmail)}</strong> (<code>${escapeHtml(modalState.targetEmail)}</code>):
            </p>
            <form id="adminResetPwForm">
              <div class="form-group">
                <label class="form-label" for="admResetPwInput">Mật khẩu mới</label>
                <input id="admResetPwInput" class="form-input" type="text" required minlength="6" placeholder="Nhập mật khẩu mới (ít nhất 6 ký tự)" />
              </div>
              <button type="submit" class="btn-full-primary" ${modalState.busy ? "disabled" : ""}>
                ${modalState.busy ? "Đang lưu..." : "Lưu mật khẩu mới"}
              </button>
            </form>
          </div>
        </div>
      `;
      return;
    }

    if (modalState.type === "admin_inspect") {
      const u = modalState.user;
      const p = modalState.progress || {};
      const pyDoneIds = Object.entries(p.pyProgress || {})
        .filter(([, v]) => v && v.completed)
        .map(([k]) => Number(k))
        .sort((a, b) => a - b);
      const ctDoneIds = Object.entries(p.ctProgress || {})
        .filter(([, v]) => v && v.completed)
        .map(([k]) => Number(k))
        .sort((a, b) => a - b);
      const codeDoneIds = Object.entries(p.codingProgress || {})
        .filter(([, v]) => v && v.completed)
        .map(([k]) => Number(k))
        .sort((a, b) => a - b);
      const code2DoneIds = Object.entries(p.coding2Progress || {})
        .filter(([, v]) => v && v.completed)
        .map(([k]) => Number(k))
        .sort((a, b) => a - b);
      const code3DoneIds = Object.entries(p.coding3Progress || {})
        .filter(([, v]) => v && v.completed)
        .map(([k]) => Number(k))
        .sort((a, b) => a - b);
      const code4DoneIds = Object.entries(p.coding4Progress || {})
        .filter(([, v]) => v && v.completed)
        .map(([k]) => Number(k))
        .sort((a, b) => a - b);
      const code5DoneIds = Object.entries(p.coding5Progress || {})
        .filter(([, v]) => v && v.completed)
        .map(([k]) => Number(k))
        .sort((a, b) => a - b);
      const code6DoneIds = Object.entries(p.coding6Progress || {})
        .filter(([, v]) => v && v.completed)
        .map(([k]) => Number(k))
        .sort((a, b) => a - b);
      const code7DoneIds = Object.entries(p.coding7Progress || {})
        .filter(([, v]) => v && v.completed)
        .map(([k]) => Number(k))
        .sort((a, b) => a - b);
      const code8DoneIds = Object.entries(p.coding8Progress || {})
        .filter(([, v]) => v && v.completed)
        .map(([k]) => Number(k))
        .sort((a, b) => a - b);
      const code9DoneIds = Object.entries(p.coding9Progress || {})
        .filter(([, v]) => v && v.completed)
        .map(([k]) => Number(k))
        .sort((a, b) => a - b);
      const code10DoneIds = Object.entries(p.coding10Progress || {})
        .filter(([, v]) => v && v.completed)
        .map(([k]) => Number(k))
        .sort((a, b) => a - b);
      const algo1DoneIds = Object.entries(p.algo1Progress || {})
        .filter(([, v]) => v && v.completed)
        .map(([k]) => Number(k))
        .sort((a, b) => a - b);
      const algoBankDoneIds = Object.entries(p.algoBankProgress || {})
        .filter(([, v]) => v && v.completed)
        .map(([k]) => Number(k))
        .sort((a, b) => a - b);
      const exam1DoneIds = Object.entries(p.exam1Progress || {})
        .filter(([, v]) => v && v.completed)
        .map(([k]) => Number(k))
        .sort((a, b) => a - b);
      const examBankDoneIds = Object.entries(p.examBankProgress || {})
        .filter(([, v]) => v && v.completed)
        .map(([k]) => Number(k))
        .sort((a, b) => a - b);
      const lc75DoneIds = Object.entries(p.lc75Progress || {})
        .filter(([, v]) => v && v.completed)
        .map(([k]) => Number(k))
        .sort((a, b) => a - b);

      const allExams = [
        ...(p.gkExamHistory || []).map((r) => ({
          kind: "📕 Đề GK UET (100đ)",
          scoreText: `${formatMarks(r.totalEarned)}/100 điểm`,
          ts: r.timestamp,
          dur: r.durationSec,
        })),
        ...(p.mockExamHistory || []).map((r) => ({
          kind: "📙 Đề Thi Thử Tổng Hợp (100đ)",
          scoreText: `${formatMarks(r.totalEarned)}/100 điểm`,
          ts: r.timestamp,
          dur: r.durationSec,
        })),
        ...(p.ckExamHistory || []).map((r) => ({
          kind: "🎓 Đề CK File 1 (20 câu)",
          scoreText: `${r.correct}/${r.total} (${Number(r.score10 || 0).toFixed(1)}đ)`,
          ts: r.timestamp,
          dur: r.durationSec,
        })),
        ...(p.ck3ExamHistory || []).map((r) => ({
          kind: "📘 Đề Ôn CK 003 (50 câu)",
          scoreText: `${r.correct}/${r.total} (${Number(r.score10 || 0).toFixed(1)}đ)`,
          ts: r.timestamp,
          dur: r.durationSec,
        })),
        ...(p.tdtt100ExamHistory || []).map((r) => ({
          kind: "🎯 Bộ 100 Câu TDTT",
          scoreText: `${r.correct}/${r.total} (${Number(r.score10 || 0).toFixed(1)}đ)`,
          ts: r.timestamp,
          dur: r.durationSec,
        })),
        ...(p.randomExamHistory || []).map((r) => ({
          kind: "🎲 Thi ngẫu nhiên 20 câu",
          scoreText: `${r.correct}/${r.total} (${Number(r.score10 || 0).toFixed(1)}đ)`,
          ts: r.timestamp,
          dur: r.durationSec,
        })),
      ].sort((a, b) => (b.ts || 0) - (a.ts || 0));

      modalRootEl.innerHTML = `
        <div class="modal-card wide">
          <div class="modal-header">
            <h3 class="modal-title">📊 Chi tiết tiến độ: ${escapeHtml(u.name)} (${escapeHtml(u.email)})</h3>
            <button type="button" class="modal-close-btn" data-modal-close aria-label="Đóng">×</button>
          </div>
          <div class="modal-body">
            <div class="admin-progress-grid" style="border-top: none; padding-top: 0; margin-bottom: 16px;">
              <div class="admin-prog-cell">
                <div class="admin-prog-label">120 Bài Python</div>
                <div class="admin-prog-val">${pyDoneIds.length} / 120 bài</div>
              </div>
              <div class="admin-prog-cell">
                <div class="admin-prog-label">100 Câu CT UET</div>
                <div class="admin-prog-val">${ctDoneIds.length} / 100 câu</div>
              </div>
              <div class="admin-prog-cell">
                <div class="admin-prog-label">Viết Code (Python B1–B10 &amp; Thuật toán)</div>
                <div class="admin-prog-val">B1: ${codeDoneIds.length}/${codingProblems.length} • B2: ${code2DoneIds.length}/${coding2Problems.length} • B3: ${code3DoneIds.length}/${coding3Problems.length} • B4: ${code4DoneIds.length}/${coding4Problems.length} • B5: ${code5DoneIds.length}/${coding5Problems.length} • B6: ${code6DoneIds.length}/${coding6Problems.length} • B7: ${code7DoneIds.length}/${coding7Problems.length} • B8: ${code8DoneIds.length}/${coding8Problems.length} • B9: ${code9DoneIds.length}/${coding9Problems.length} • B10: ${code10DoneIds.length}/${coding10Problems.length} • Thuật toán: ${algo1DoneIds.length + algoBankDoneIds.length}/${algo1Problems.length + algoBankProblems.length} • KT1: ${exam1DoneIds.length}/${exam1Problems.length} • Kho đề: ${examBankDoneIds.length}/${examBankProblems.length} • LC75: ${lc75DoneIds.length}/${lc75Problems.length}</div>
              </div>
              <div class="admin-prog-cell">
                <div class="admin-prog-label">Lượt nộp đúng</div>
                <div class="admin-prog-val">${u.stats ? u.stats.validSubmissions : 0} lần</div>
              </div>
              <div class="admin-prog-cell">
                <div class="admin-prog-label">Tổng số đề đã thi</div>
                <div class="admin-prog-val">${allExams.length} lượt</div>
              </div>
            </div>

            <div style="font-size: 13.5px; font-weight: 700; margin-bottom: 6px;">
              📋 Các bài Python đã hoàn thành (${pyDoneIds.length}/120):
            </div>
            <div class="completed-pills-wrap" style="margin-bottom: 14px;">
              ${
                pyDoneIds.length === 0
                  ? `<span style="font-size: 12.5px; color: var(--text-muted);">Chưa hoàn thành bài nào.</span>`
                  : pyDoneIds
                      .map((id) => `<span class="done-ex-pill">Bài ${formatNum(id)} ✓</span>`)
                      .join("")
              }
            </div>

            <div style="font-size: 13.5px; font-weight: 700; margin-bottom: 6px;">
              📘 Các câu CT UET đã hoàn thành (${ctDoneIds.length}/100):
            </div>
            <div class="completed-pills-wrap" style="margin-bottom: 16px;">
              ${
                ctDoneIds.length === 0
                  ? `<span style="font-size: 12.5px; color: var(--text-muted);">Chưa hoàn thành câu nào.</span>`
                  : ctDoneIds
                      .map((id) => `<span class="done-ex-pill">CT ${formatNum(id)} ✓</span>`)
                      .join("")
              }
            </div>

            <div style="font-size: 13.5px; font-weight: 700; margin-bottom: 6px;">
              💻 Code Bài 1 (Set Map &amp; Mảng 1D) đã xong (${codeDoneIds.length}/${codingProblems.length}):
            </div>
            <div class="completed-pills-wrap" style="margin-bottom: 14px;">
              ${
                codeDoneIds.length === 0
                  ? `<span style="font-size: 12.5px; color: var(--text-muted);">Chưa hoàn thành bài nào.</span>`
                  : codeDoneIds
                      .map((id) => `<span class="done-ex-pill">B1 #${formatNum(id)} ✓</span>`)
                      .join("")
              }
            </div>

            <div style="font-size: 13.5px; font-weight: 700; margin-bottom: 6px;">
              🧩 Code Bài 2 (Mảng 2 Chiều) đã xong (${code2DoneIds.length}/${coding2Problems.length}):
            </div>
            <div class="completed-pills-wrap" style="margin-bottom: 14px;">
              ${
                code2DoneIds.length === 0
                  ? `<span style="font-size: 12.5px; color: var(--text-muted);">Chưa hoàn thành bài nào.</span>`
                  : code2DoneIds
                      .map((id) => `<span class="done-ex-pill">B2 #${formatNum(id)} ✓</span>`)
                      .join("")
              }
            </div>

            <div style="font-size: 13.5px; font-weight: 700; margin-bottom: 6px;">
              🔤 Code Bài 3 (Xâu Ký Tự) đã xong (${code3DoneIds.length}/${coding3Problems.length}):
            </div>
            <div class="completed-pills-wrap" style="margin-bottom: 14px;">
              ${
                code3DoneIds.length === 0
                  ? `<span style="font-size: 12.5px; color: var(--text-muted);">Chưa hoàn thành bài nào.</span>`
                  : code3DoneIds
                      .map((id) => `<span class="done-ex-pill">B3 #${formatNum(id)} ✓</span>`)
                      .join("")
              }
            </div>

            <div style="font-size: 13.5px; font-weight: 700; margin-bottom: 6px;">
              🧱 Code Bài 4 (OOP &amp; Kế Thừa) đã xong (${code4DoneIds.length}/${coding4Problems.length}):
            </div>
            <div class="completed-pills-wrap" style="margin-bottom: 14px;">
              ${
                code4DoneIds.length === 0
                  ? `<span style="font-size: 12.5px; color: var(--text-muted);">Chưa hoàn thành bài nào.</span>`
                  : code4DoneIds
                      .map((id) => `<span class="done-ex-pill">B4 #${formatNum(id)} ✓</span>`)
                      .join("")
              }
            </div>

            <div style="font-size: 13.5px; font-weight: 700; margin-bottom: 6px;">
              🧪 Code Bài 5 (Lab 08 — Viết Hàm) đã xong (${code5DoneIds.length}/${coding5Problems.length}):
            </div>
            <div class="completed-pills-wrap" style="margin-bottom: 14px;">
              ${
                code5DoneIds.length === 0
                  ? `<span style="font-size: 12.5px; color: var(--text-muted);">Chưa hoàn thành bài nào.</span>`
                  : code5DoneIds
                      .map((id) => `<span class="done-ex-pill">B5 #${formatNum(id)} ✓</span>`)
                      .join("")
              }
            </div>

            <div style="font-size: 13.5px; font-weight: 700; margin-bottom: 6px;">
              📦 Code Bài 6 (Week 6 — List/Tuple/Dict) đã xong (${code6DoneIds.length}/${coding6Problems.length}):
            </div>
            <div class="completed-pills-wrap" style="margin-bottom: 14px;">
              ${
                code6DoneIds.length === 0
                  ? `<span style="font-size: 12.5px; color: var(--text-muted);">Chưa hoàn thành bài nào.</span>`
                  : code6DoneIds
                      .map((id) => `<span class="done-ex-pill">B6 #${formatNum(id)} ✓</span>`)
                      .join("")
              }
            </div>

            <div style="font-size: 13.5px; font-weight: 700; margin-bottom: 6px;">
              🔁 Code Bài 7 (Vòng Lặp — 28Tech & Buổi 5 UET) đã xong (${code7DoneIds.length}/${coding7Problems.length}):
            </div>
            <div class="completed-pills-wrap" style="margin-bottom: 14px;">
              ${
                code7DoneIds.length === 0
                  ? `<span style="font-size: 12.5px; color: var(--text-muted);">Chưa hoàn thành bài nào.</span>`
                  : code7DoneIds
                      .map((id) => `<span class="done-ex-pill">B7 #${formatNum(id)} ✓</span>`)
                      .join("")
              }
            </div>

            <div style="font-size: 13.5px; font-weight: 700; margin-bottom: 6px;">
              🔢 Code Bài 8 (Hàm &amp; Lý Thuyết Số) đã xong (${code8DoneIds.length}/${coding8Problems.length}):
            </div>
            <div class="completed-pills-wrap" style="margin-bottom: 14px;">
              ${
                code8DoneIds.length === 0
                  ? `<span style="font-size: 12.5px; color: var(--text-muted);">Chưa hoàn thành bài nào.</span>`
                  : code8DoneIds
                      .map((id) => `<span class="done-ex-pill">B8 #${formatNum(id)} ✓</span>`)
                      .join("")
              }
            </div>

            <div style="font-size: 13.5px; font-weight: 700; margin-bottom: 6px;">
              ⚡ Code Bài 9 (Sàng NT &amp; Mảng Cộng Dồn) đã xong (${code9DoneIds.length}/${coding9Problems.length}):
            </div>
            <div class="completed-pills-wrap" style="margin-bottom: 14px;">
              ${
                code9DoneIds.length === 0
                  ? `<span style="font-size: 12.5px; color: var(--text-muted);">Chưa hoàn thành bài nào.</span>`
                  : code9DoneIds
                      .map((id) => `<span class="done-ex-pill">B9 #${formatNum(id)} ✓</span>`)
                      .join("")
              }
            </div>

            <div style="font-size: 13.5px; font-weight: 700; margin-bottom: 6px;">
              🔍 Code Bài 10 (Sắp Xếp &amp; Tìm Kiếm) đã xong (${code10DoneIds.length}/${coding10Problems.length}):
            </div>
            <div class="completed-pills-wrap" style="margin-bottom: 14px;">
              ${
                code10DoneIds.length === 0
                  ? `<span style="font-size: 12.5px; color: var(--text-muted);">Chưa hoàn thành bài nào.</span>`
                  : code10DoneIds
                      .map((id) => `<span class="done-ex-pill">B10 #${formatNum(id)} ✓</span>`)
                      .join("")
              }
            </div>

            <div style="font-size: 13.5px; font-weight: 700; margin-bottom: 6px;">
              🌳 Thuật toán Bài 1 (Tìm Kiếm Nhị Phân) đã xong (${algo1DoneIds.length}/${algo1Problems.length}):
            </div>
            <div class="completed-pills-wrap" style="margin-bottom: 14px;">
              ${
                algo1DoneIds.length === 0
                  ? `<span style="font-size: 12.5px; color: var(--text-muted);">Chưa hoàn thành bài nào.</span>`
                  : algo1DoneIds
                      .map((id) => `<span class="done-ex-pill">BS${formatNum(id)} ✓</span>`)
                      .join("")
              }
            </div>

            <div style="font-size: 13.5px; font-weight: 700; margin-bottom: 6px;">
              ⚡ Kho Thuật toán TheAlgorithms (Bài 2–10) đã xong (${algoBankDoneIds.length}/${algoBankProblems.length}):
            </div>
            <div class="completed-pills-wrap" style="margin-bottom: 14px;">
              ${
                algoBankDoneIds.length === 0
                  ? `<span style="font-size: 12.5px; color: var(--text-muted);">Chưa hoàn thành bài nào.</span>`
                  : algoBankDoneIds
                      .map((id) => {
                        const pr = algoBankProblems.find((x) => x.id === id);
                        return `<span class="done-ex-pill">${pr ? escapeHtml(pr.code) : `ALGO #${id}`} ✓</span>`;
                      })
                      .join("")
              }
            </div>

            <div style="font-size: 13.5px; font-weight: 700; margin-bottom: 6px;">
              📝 Bài kiểm tra Đề 01 (Tuần 8 COM1050) đã xong (${exam1DoneIds.length}/${exam1Problems.length}):
            </div>
            <div class="completed-pills-wrap" style="margin-bottom: 16px;">
              ${
                exam1DoneIds.length === 0
                  ? `<span style="font-size: 12.5px; color: var(--text-muted);">Chưa hoàn thành bài nào.</span>`
                  : exam1DoneIds
                      .map((id) => `<span class="done-ex-pill">W8P${id} ✓</span>`)
                      .join("")
              }
            </div>

            <div style="font-size: 13.5px; font-weight: 700; margin-bottom: 6px;">
              🏆 Lịch sử làm đề kiểm tra (${allExams.length} lượt):
            </div>
            <div style="max-height: 220px; overflow-y: auto; border: 1px solid var(--border); border-radius: 8px; padding: 8px 12px;">
              ${
                allExams.length === 0
                  ? `<div style="font-size: 12.5px; color: var(--text-muted); padding: 6px 0;">Chưa có lịch sử làm đề thi nào.</div>`
                  : allExams
                      .map(
                        (ex) => `
                        <div style="display: flex; justify-content: space-between; gap: 10px; padding: 7px 0; border-bottom: 1px solid var(--border); font-size: 13px; flex-wrap: wrap;">
                          <span><strong>${escapeHtml(ex.kind)}</strong> — ${escapeHtml(ex.scoreText)}</span>
                          <span style="color: var(--text-muted);">${ex.ts ? formatDateTime(ex.ts) : ""} (${formatDuration(ex.dur)})</span>
                        </div>
                      `
                      )
                      .join("")
              }
            </div>
          </div>
        </div>
      `;
    }
  }

  // ==================== BẢNG QUẢN TRỊ USER & BLACKLIST (ADMIN) ====================
  async function fetchAdminUsers() {
    if (!isAdminUser()) return;
    adminState.loading = true;
    adminState.error = "";
    if (activeTab === "admin") renderAdminWorkspace();

    const res = await callCloudApi("admin_list_users");
    adminState.loading = false;
    adminState.loadedOnce = true;

    if (res.ok && Array.isArray(res.users)) {
      adminState.users = res.users;
      adminState.error = "";
    } else {
      adminState.error = res.error || "Không thể tải danh sách người dùng.";
    }
    renderTabBar();
    if (activeTab === "admin") renderAdminWorkspace();
  }

  function getFilteredAdminUsers() {
    const q = adminState.search.trim().toLowerCase();
    return adminState.users.filter((u) => {
      if (adminState.filter === "active" && u.blacklisted) return false;
      if (adminState.filter === "blacklisted" && !u.blacklisted) return false;
      if (adminState.filter === "admin" && u.role !== "admin") return false;
      if (q) {
        const hay = `${u.name || ""} ${u.email || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderAdminUserCardsHtml() {
    if (adminState.loading && !adminState.loadedOnce) {
      return `<div class="empty-state">⏳ Đang tải danh sách người dùng từ Cloud...</div>`;
    }
    if (adminState.error) {
      return `<div class="auth-alert error">${escapeHtml(adminState.error)}</div>`;
    }

    const filtered = getFilteredAdminUsers();
    if (filtered.length === 0) {
      return `<div class="empty-state">Không tìm thấy người dùng nào khớp với bộ lọc hiện tại.</div>`;
    }

    return filtered
      .map((u) => {
        const isRootAdmin = u.role === "admin";
        const st = u.stats || {};
        const pyDone = st.pyCompleted || 0;
        const ctDone = st.ctCompleted || 0;
        const codeDone = st.codingCompleted || 0;
        const code2Done = st.coding2Completed || 0;
        const code3Done = st.coding3Completed || 0;
        const code4Done = st.coding4Completed || 0;
        const code5Done = st.coding5Completed || 0;
        const code6Done = st.coding6Completed || 0;
        const code7Done = st.coding7Completed || 0;
        const code8Done = st.coding8Completed || 0;
        const code9Done = st.coding9Completed || 0;
        const code10Done = st.coding10Completed || 0;
        const algo1Done = st.algo1Completed || 0;
        const algoBankDone = st.algoBankCompleted || 0;
        const exam1Done = st.exam1Completed || 0;
        const examBankDone = st.examBankCompleted || 0;
        const lc75Done = st.lc75Completed || 0;
        const codeTotal = codingProblems.length || 14;
        const code2Total = coding2Problems.length || 25;
        const code3Total = coding3Problems.length || 40;
        const code4Total = coding4Problems.length || 30;
        const code5Total = coding5Problems.length || 13;
        const code6Total = coding6Problems.length || 22;
        const code7Total = coding7Problems.length || 65;
        const code8Total = coding8Problems.length || 31;
        const code9Total = coding9Problems.length || 6;
        const code10Total = coding10Problems.length || 20;
        const algo1Total = algo1Problems.length || 24;
        const algoBankTotal = algoBankProblems.length || 86;
        const exam1Total = exam1Problems.length || 5;
        const examBankTotal = examBankProblems.length || 50;
        const lc75Total = lc75Problems.length || 75;
        const pyPct = Math.min(100, Math.round((pyDone / 120) * 100));
        const ctPct = Math.min(100, Math.round((ctDone / 100) * 100));
        const allCodeTotal =
          codeTotal + code2Total + code3Total + code4Total + code5Total + code6Total + code7Total + code8Total + code9Total + code10Total + algo1Total + algoBankTotal + exam1Total + examBankTotal + lc75Total;
        const allCodePct = Math.min(
          100,
          Math.round(
            ((codeDone + code2Done + code3Done + code4Done + code5Done + code6Done + code7Done + code8Done + code9Done + code10Done + algo1Done + algoBankDone + exam1Done + examBankDone + lc75Done) /
              allCodeTotal) *
              100
          )
        );

        const avatarCls = isRootAdmin
          ? "is-admin"
          : u.blacklisted
          ? "is-blocked"
          : "";

        const statusBadge = u.blacklisted
          ? `<span class="status-pill-badge blacklisted">🚫 Đã Blacklist</span>`
          : `<span class="status-pill-badge active">● Hoạt động</span>`;

        const actionBtns = isRootAdmin
          ? `
            <button type="button" class="btn-nav" data-admin-inspect="${escapeHtml(u.email)}">
              👁️ Xem tiến độ
            </button>
            <span style="font-size: 12px; color: #6d28d9; font-weight: 600; padding: 4px 8px;">🛡️ Tài khoản Admin gốc</span>
          `
          : `
            <button type="button" class="btn-nav" data-admin-inspect="${escapeHtml(u.email)}">
              👁️ Xem tiến độ
            </button>
            ${
              u.blacklisted
                ? `<button type="button" class="btn-success-solid" data-admin-unblacklist="${escapeHtml(u.email)}">✅ Gỡ Blacklist</button>`
                : `<button type="button" class="btn-danger-solid" data-admin-blacklist="${escapeHtml(u.email)}" data-admin-name="${escapeHtml(u.name || "")}">🚫 Blacklist</button>`
            }
            <button type="button" class="btn-acct-action" data-admin-resetpw="${escapeHtml(u.email)}" data-admin-name="${escapeHtml(u.name || "")}">
              🔑 Đặt lại MK
            </button>
            <button type="button" class="btn-ghost-danger" data-admin-delete="${escapeHtml(u.email)}">
              Xóa
            </button>
          `;

        return `
          <article class="admin-user-card ${u.blacklisted ? "is-blacklisted" : ""}">
            <div class="admin-user-top">
              <div class="admin-user-identity">
                <div class="admin-user-avatar ${avatarCls}">${escapeHtml(getInitials(u.name || u.email))}</div>
                <div>
                  <div class="admin-user-name-row">
                    <span class="admin-user-name">${escapeHtml(u.name || "Chưa đặt tên")}</span>
                    <span class="role-badge ${isRootAdmin ? "admin" : ""}">${isRootAdmin ? "👑 Admin" : "User"}</span>
                    ${statusBadge}
                  </div>
                  <div class="admin-user-email">${escapeHtml(u.email)}</div>
                  <div class="admin-user-meta">
                    Đăng ký: ${u.createdAt ? formatDateTime(u.createdAt) : "—"} • Hoạt động gần nhất: ${u.lastActiveAt ? formatDateTime(u.lastActiveAt) : "Chưa có"}
                  </div>
                </div>
              </div>
              <div class="admin-actions-row">
                ${actionBtns}
              </div>
            </div>

            ${
              u.blacklisted
                ? `
              <div class="blacklist-reason-banner">
                <strong>🚫 Lý do Blacklist:</strong> ${escapeHtml(u.blacklistReason || "Bị hạn chế bởi Quản trị viên")}
                ${u.blacklistedAt ? ` • <em>Thời điểm khóa: ${formatDateTime(u.blacklistedAt)}</em>` : ""}
              </div>
            `
                : ""
            }

            <div class="admin-progress-grid">
              <div class="admin-prog-cell">
                <div class="admin-prog-label">📋 120 Bài Python</div>
                <div class="admin-prog-val">${pyDone} / 120 (${pyPct}%)</div>
                <div class="mini-prog-track"><div class="mini-prog-fill" style="width: ${pyPct}%"></div></div>
              </div>
              <div class="admin-prog-cell">
                <div class="admin-prog-label">📘 100 Câu CT UET</div>
                <div class="admin-prog-val">${ctDone} / 100 (${ctPct}%)</div>
                <div class="mini-prog-track"><div class="mini-prog-fill" style="width: ${ctPct}%"></div></div>
              </div>
              <div class="admin-prog-cell">
                <div class="admin-prog-label">💻 Viết Code (Python &amp; Thuật toán)</div>
                <div class="admin-prog-val">B1: ${codeDone}/${codeTotal} • B2: ${code2Done}/${code2Total} • B3: ${code3Done}/${code3Total} • B4: ${code4Done}/${code4Total} • B5: ${code5Done}/${code5Total} • B6: ${code6Done}/${code6Total} • B7: ${code7Done}/${code7Total} • B8: ${code8Done}/${code8Total} • B9: ${code9Done}/${code9Total} • B10: ${code10Done}/${code10Total} • Thuật toán: ${algo1Done + algoBankDone}/${algo1Total + algoBankTotal} • KT1: ${exam1Done}/${exam1Total} • Kho đề: ${examBankDone}/${examBankTotal} • LC75: ${lc75Done}/${lc75Total}</div>
                <div class="mini-prog-track"><div class="mini-prog-fill" style="width: ${allCodePct}%"></div></div>
              </div>
              <div class="admin-prog-cell">
                <div class="admin-prog-label">📕 Đề GK / 📙 Thi Thử (100đ)</div>
                <div class="admin-prog-val">GK: ${st.gkExams ? formatMarks(st.gkBest100) + "/100" : "—"} • Thử: ${st.mockExams ? formatMarks(st.mockBest100) + "/100" : "—"}</div>
                <div class="admin-prog-label" style="margin-top: 2px;">(${(st.gkExams || 0) + (st.mockExams || 0)} lượt nộp)</div>
              </div>
              <div class="admin-prog-cell">
                <div class="admin-prog-label">🎓 Đề CK / CK 003 / 100Q / 🎲 Rand</div>
                <div class="admin-prog-val">CK: ${st.ckExams ? st.ckBest20 + "/20" : "—"} • CK3: ${st.ck3Exams ? st.ck3Best50 + "/50" : "—"} • 100Q: ${st.tdtt100Exams ? st.tdtt100Best100 + "/100" : "—"} • Rand: ${st.randomExams ? Number(st.randomBest10 || 0).toFixed(1) + "đ" : "—"}</div>
                <div class="admin-prog-label" style="margin-top: 2px;">Tổng nộp bài lẻ: ${st.validSubmissions || 0} lần</div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function updateAdminListOnly() {
    const listBox = document.getElementById("adminUserListContainer");
    const metaBox = document.getElementById("adminListMeta");
    if (listBox) listBox.innerHTML = renderAdminUserCardsHtml();
    if (metaBox) {
      metaBox.textContent = `Hiển thị ${getFilteredAdminUsers().length} / ${adminState.users.length} tài khoản`;
    }
  }

  function renderAdminWorkspace() {
    if (!adminWorkspaceEl || !isAdminUser()) return;

    const totalUsers = adminState.users.length;
    const blockedCount = adminState.users.filter((u) => u.blacklisted).length;
    const activeCount = totalUsers - blockedCount;
    let totalDoneExercises = 0;
    let totalExamRuns = 0;
    for (const u of adminState.users) {
      if (u.stats) {
        totalDoneExercises +=
          (u.stats.pyCompleted || 0) +
          (u.stats.ctCompleted || 0) +
          (u.stats.codingCompleted || 0) +
          (u.stats.coding2Completed || 0) +
          (u.stats.coding3Completed || 0) +
          (u.stats.coding4Completed || 0) +
          (u.stats.coding5Completed || 0) +
          (u.stats.coding6Completed || 0) +
          (u.stats.coding7Completed || 0) +
          (u.stats.coding8Completed || 0) +
          (u.stats.coding9Completed || 0) +
          (u.stats.coding10Completed || 0) +
          (u.stats.algo1Completed || 0) +
          (u.stats.algoBankCompleted || 0) +
          (u.stats.exam1Completed || 0) +
          (u.stats.examBankCompleted || 0) +
          (u.stats.lc75Completed || 0);
        totalExamRuns += u.stats.totalExams || 0;
      }
    }

    adminWorkspaceEl.innerHTML = `
      <div class="admin-hero">
        <div style="display: flex; align-items: flex-start; justify-content: space-between; gap: 14px; flex-wrap: wrap;">
          <div>
            <h2 class="exam-hero-title">🛡️ Quản Lý Người Dùng &amp; Tiến Độ Toàn Hệ Thống</h2>
            <p class="exam-hero-desc">
              Tài khoản Quản trị viên: <strong>${escapeHtml(authState.user.email)}</strong> — Xem tiến độ học tập chi tiết của từng học viên, cấp tài khoản mới và khóa/mở khóa người dùng bằng <strong>Blacklist</strong>.
            </p>
          </div>
          <div class="admin-actions-row">
            <button type="button" class="btn-nav" id="adminRefreshBtn">
              ${adminState.loading ? "⏳ Đang tải..." : "🔄 Làm mới dữ liệu"}
            </button>
            <button type="button" class="btn-start-exam" id="adminOpenCreateBtn">
              ➕ Tạo User mới
            </button>
          </div>
        </div>
      </div>

      <div class="admin-stat-grid">
        <div class="exam-stat-card">
          <div class="exam-stat-label">Tổng số tài khoản</div>
          <div class="exam-stat-value">${totalUsers}</div>
        </div>
        <div class="exam-stat-card">
          <div class="exam-stat-label">Đang hoạt động</div>
          <div class="exam-stat-value good">${activeCount}</div>
        </div>
        <div class="exam-stat-card">
          <div class="exam-stat-label">Đang bị Blacklist</div>
          <div class="exam-stat-value" style="color: ${blockedCount > 0 ? "var(--danger)" : "var(--text-main)"};">${blockedCount}</div>
        </div>
        <div class="exam-stat-card">
          <div class="exam-stat-label">Tổng bài hoàn thành / Đề đã nộp</div>
          <div class="exam-stat-value">${totalDoneExercises} bài • ${totalExamRuns} đề</div>
        </div>
      </div>

      <div class="toolbar">
        <div class="search-wrap">
          <span class="material-symbols-outlined search-icon" aria-hidden="true">search</span>
          <input
            type="search"
            id="adminSearchInput"
            class="search-input"
            placeholder="Tìm người dùng theo Email hoặc Họ tên..."
            value="${escapeHtml(adminState.search)}"
          />
        </div>

        <div class="filter-group" role="tablist">
          <button type="button" class="filter-chip ${adminState.filter === "all" ? "active" : ""}" data-admin-filter="all">Tất cả (${totalUsers})</button>
          <button type="button" class="filter-chip ${adminState.filter === "active" ? "active" : ""}" data-admin-filter="active">Hoạt động (${activeCount})</button>
          <button type="button" class="filter-chip ${adminState.filter === "blacklisted" ? "active" : ""}" data-admin-filter="blacklisted">🚫 Blacklist (${blockedCount})</button>
          <button type="button" class="filter-chip ${adminState.filter === "admin" ? "active" : ""}" data-admin-filter="admin">👑 Admin</button>
        </div>
      </div>

      <div class="list-meta" id="adminListMeta">
        Hiển thị ${getFilteredAdminUsers().length} / ${totalUsers} tài khoản
      </div>

      <div id="adminUserListContainer" class="admin-user-stack">
        ${renderAdminUserCardsHtml()}
      </div>
    `;
  }

  function getCodingTotalProblemsCount() {
    return (
      codingProblems.length +
      coding2Problems.length +
      coding3Problems.length +
      coding4Problems.length +
      coding5Problems.length +
      coding6Problems.length +
      coding7Problems.length +
      coding8Problems.length +
      coding9Problems.length +
      coding10Problems.length +
      algo1Problems.length +
      algoBankProblems.length +
      exam1Problems.length +
      examBankProblems.length +
      lc75Problems.length
    );
  }

  function renderProfileView() {
    if (!profileWorkspaceEl || !isLoggedIn()) return;
    if (
      !window.UET_PROFILE_UI ||
      typeof window.UET_PROFILE_UI.render !== "function"
    ) {
      return;
    }
    window.UET_PROFILE_UI.render(profileWorkspaceEl, {
      user: authState.user,
      progress: buildProgressPayload(),
      totals: {
        pyTotal: pyExercises.length,
        ctTotal: ctExercises.length,
        codingTotal: getCodingTotalProblemsCount(),
      },
      callbacks: {
        onBack: () => {
          if (profileReturnState && isCodingPortal(profileReturnState.portal)) {
            activePortal = "coding";
          } else {
            activePortal = "quiz";
            activeTab =
              profileReturnState &&
              profileReturnState.tab &&
              profileReturnState.tab !== "profile"
                ? profileReturnState.tab
                : lastListTab || "list";
          }
          syncUrl(false);
          renderAll();
        },
        onGoQuiz: () => {
          activePortal = "quiz";
          activeTab = lastListTab || "list";
          syncUrl(false);
          renderAll();
        },
        onEditAccount: () => {
          openProfileModal();
        },
        onSyncNow: async () => {
          await flushCloudSyncNow();
          if (activeTab === "profile") renderProfileView();
        },
        onLogout: async () => {
          await handleUserLogout();
        },
      },
    });
  }

  // ==================== SỰ KIỆN CHO ACCOUNT BAR, MENU TÙY CHỌN, MODAL & ADMIN ====================
  async function dispatchAccountCommand(cmd) {
    if (cmd === "open-login") {
      openAuthModal("login");
    } else if (cmd === "open-signup") {
      openAuthModal("signup");
    } else if (cmd === "goto-profile") {
      if (isLoggedIn()) {
        if (!(activePortal === "quiz" && activeTab === "profile")) {
          profileReturnState = {
            portal: activePortal,
            tab: activeTab === "profile" ? lastListTab || "list" : activeTab,
          };
        }
        activePortal = "quiz";
        activeTab = "profile";
        syncUrl(false);
        renderAll();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } else if (cmd === "open-profile") {
      openProfileModal();
    } else if (cmd === "goto-admin") {
      if (isAdminUser()) {
        activePortal = "quiz";
        activeTab = "admin";
        syncUrl(false);
        renderAll();
        fetchAdminUsers();
      }
    } else if (cmd === "sync-now") {
      await flushCloudSyncNow();
    } else if (cmd === "logout") {
      await handleUserLogout();
    }
  }

  if (accountBarEl) {
    accountBarEl.addEventListener("click", async (e) => {
      const btn = e.target.closest("[data-acct-cmd]");
      if (!btn) return;
      await dispatchAccountCommand(btn.getAttribute("data-acct-cmd"));
    });
  }

  const headerMoreBtnEl = document.getElementById("headerMoreBtn");
  const headerMoreDropdownEl = document.getElementById("headerMoreDropdown");
  const headerMoreWrapEl = document.getElementById("headerMoreWrap");

  function closeHeaderMoreMenu() {
    if (headerMoreDropdownEl) headerMoreDropdownEl.classList.add("hidden");
    if (headerMoreBtnEl) headerMoreBtnEl.setAttribute("aria-expanded", "false");
  }

  if (headerMoreBtnEl && headerMoreDropdownEl) {
    headerMoreBtnEl.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = headerMoreDropdownEl.classList.contains("hidden");
      headerMoreDropdownEl.classList.toggle("hidden", !willOpen);
      headerMoreBtnEl.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });

    headerMoreDropdownEl.addEventListener("click", async (e) => {
      const btn = e.target.closest("[data-acct-cmd]");
      if (btn) {
        closeHeaderMoreMenu();
        await dispatchAccountCommand(btn.getAttribute("data-acct-cmd"));
        return;
      }
      if (e.target.closest("#resetAllBtn")) {
        closeHeaderMoreMenu();
      }
    });

    document.addEventListener("click", (e) => {
      if (headerMoreWrapEl && !headerMoreWrapEl.contains(e.target)) {
        closeHeaderMoreMenu();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeHeaderMoreMenu();
    });
  }

  if (authGateViewEl) {
    authGateViewEl.addEventListener("click", (e) => {
      const sw = e.target.closest("[data-gate-switch]");
      if (sw && !authGateState.busy) {
        const nameEl = document.getElementById("gateNameInput");
        const emailEl = document.getElementById("gateEmailInput");
        if (nameEl) authGateState.name = nameEl.value;
        if (emailEl) authGateState.email = emailEl.value;
        authGateState.tab = sw.getAttribute("data-gate-switch") === "signup" ? "signup" : "login";
        authGateState.alert = null;
        authGateState.password = "";
        authGateState.confirmPassword = "";
        renderAuthGate();
        return;
      }

      if (e.target.closest("[data-gate-toggle-pw]") && !authGateState.busy) {
        const nameEl = document.getElementById("gateNameInput");
        const emailEl = document.getElementById("gateEmailInput");
        const pwEl = document.getElementById("gatePwInput");
        const confEl = document.getElementById("gateConfirmPwInput");
        if (nameEl) authGateState.name = nameEl.value;
        if (emailEl) authGateState.email = emailEl.value;
        if (pwEl) authGateState.password = pwEl.value;
        if (confEl) authGateState.confirmPassword = confEl.value;
        authGateState.showPw = !authGateState.showPw;
        renderAuthGate();
      }
    });

    authGateViewEl.addEventListener("submit", async (e) => {
      if (e.target.id !== "authGateForm") return;
      e.preventDefault();
      if (authGateState.busy) return;

      const isLogin = authGateState.tab === "login";
      const nameEl = document.getElementById("gateNameInput");
      const emailEl = document.getElementById("gateEmailInput");
      const pwEl = document.getElementById("gatePwInput");
      const confEl = document.getElementById("gateConfirmPwInput");
      const mergeEl = document.getElementById("gateMergeLegacyChk");

      authGateState.name = nameEl ? nameEl.value.trim() : "";
      authGateState.email = emailEl ? emailEl.value.trim() : "";
      authGateState.password = pwEl ? pwEl.value : "";
      authGateState.confirmPassword = confEl ? confEl.value : "";
      authGateState.mergeGuest = mergeEl ? mergeEl.checked : false;

      if (!isLogin && authGateState.password !== authGateState.confirmPassword) {
        authGateState.alert = {
          kind: "error",
          html: "Mật khẩu xác nhận không khớp. Vui lòng kiểm tra lại.",
        };
        renderAuthGate();
        return;
      }

      authGateState.busy = true;
      authGateState.alert = null;
      renderAuthGate();

      const legacySummary = getGuestProgressSummary();
      const shouldSendLegacy = authGateState.mergeGuest && legacySummary.hasAny;

      const payload = isLogin
        ? {
            email: authGateState.email,
            password: authGateState.password,
            mergeGuest: shouldSendLegacy,
            guestProgress: shouldSendLegacy ? legacySummary.snapshot : null,
          }
        : {
            name: authGateState.name,
            email: authGateState.email,
            password: authGateState.password,
            guestProgress: shouldSendLegacy ? legacySummary.snapshot : null,
          };

      const res = await callCloudApi(isLogin ? "login" : "signup", payload, {
        skipGlobalAuthTrap: true,
      });

      authGateState.busy = false;

      if (res.ok && res.token && res.user) {
        activateAuthenticatedSession(
          res.token,
          res.user,
          res.progress,
          shouldSendLegacy
        );
        return;
      }

      if (res.code === "USER_BLACKLISTED") {
        authGateState.alert = {
          kind: "error",
          html: `<strong>🚫 Tài khoản đã bị Blacklist!</strong><br/>Lý do: ${escapeHtml(
            res.reason || res.error || "Bị khóa quyền truy cập bởi Quản trị viên."
          )}`,
        };
      } else {
        authGateState.alert = {
          kind: "error",
          html: escapeHtml(res.error || "Đăng nhập / Đăng ký thất bại."),
        };
      }
      renderAuthGate();
    });
  }

  if (modalRootEl) {
    modalRootEl.addEventListener("click", async (e) => {
      if (e.target === modalRootEl || e.target.closest("[data-modal-close]")) {
        if (!modalState || !modalState.busy) closeModal();
        return;
      }

      const sw = e.target.closest("[data-auth-switch]");
      if (sw && modalState && modalState.type === "auth" && !modalState.busy) {
        modalState.tab = sw.getAttribute("data-auth-switch");
        modalState.alert = null;
        renderModal();
        return;
      }

      if (e.target.closest("[data-toggle-pw]") && modalState && modalState.type === "auth") {
        const nameEl = document.getElementById("authNameInput");
        const emailEl = document.getElementById("authEmailInput");
        const pwEl = document.getElementById("authPwInput");
        const confEl = document.getElementById("authConfirmPwInput");
        if (nameEl) modalState.name = nameEl.value;
        if (emailEl) modalState.email = emailEl.value;
        if (pwEl) modalState.password = pwEl.value;
        if (confEl) modalState.confirmPassword = confEl.value;
        modalState.showPw = !modalState.showPw;
        renderModal();
        return;
      }

      if (e.target.closest("[data-profile-sync-now]") && modalState && modalState.type === "profile") {
        modalState.busy = true;
        renderModal();
        await flushCloudSyncNow();
        const res = await callCloudApi("bootstrap");
        modalState.busy = false;
        if (res.ok) {
          authState.user = res.user;
          saveAuthSessionToStorage();
          applyProgressPayload(res.progress);
          saveUserCache(res.user.email, buildProgressPayload());
          renderAll();
          modalState.alert = {
            kind: "success",
            html: "✅ Đã đồng bộ mới nhất dữ liệu tài khoản với Cloud!",
          };
        } else {
          modalState.alert = {
            kind: "error",
            html: escapeHtml(res.error || "Không thể đồng bộ."),
          };
        }
        renderModal();
      }
    });

    modalRootEl.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!modalState || modalState.busy) return;

      // 1. Đăng nhập / Đăng ký
      if (e.target.id === "authModalForm") {
        const isLogin = modalState.tab === "login";
        const nameEl = document.getElementById("authNameInput");
        const emailEl = document.getElementById("authEmailInput");
        const pwEl = document.getElementById("authPwInput");
        const confEl = document.getElementById("authConfirmPwInput");
        const mergeEl = document.getElementById("authMergeGuestChk");

        modalState.name = nameEl ? nameEl.value.trim() : "";
        modalState.email = emailEl ? emailEl.value.trim() : "";
        modalState.password = pwEl ? pwEl.value : "";
        modalState.confirmPassword = confEl ? confEl.value : "";
        modalState.mergeGuest = mergeEl ? mergeEl.checked : false;

        if (!isLogin && modalState.password !== modalState.confirmPassword) {
          modalState.alert = {
            kind: "error",
            html: "Mật khẩu xác nhận không khớp. Vui lòng kiểm tra lại.",
          };
          renderModal();
          return;
        }

        modalState.busy = true;
        modalState.alert = null;
        renderModal();

        const guestSummary = getGuestProgressSummary();
        const shouldSendGuest = modalState.mergeGuest && guestSummary.hasAny;

        const payload = isLogin
          ? {
              email: modalState.email,
              password: modalState.password,
              mergeGuest: shouldSendGuest,
              guestProgress: shouldSendGuest ? guestSummary.snapshot : null,
            }
          : {
              name: modalState.name,
              email: modalState.email,
              password: modalState.password,
              guestProgress: shouldSendGuest ? guestSummary.snapshot : null,
            };

        const res = await callCloudApi(
          isLogin ? "login" : "signup",
          payload,
          { skipGlobalAuthTrap: true }
        );

        if (!modalState) return;
        modalState.busy = false;

        if (res.ok && res.token && res.user) {
          activateAuthenticatedSession(
            res.token,
            res.user,
            res.progress,
            shouldSendGuest
          );
          closeModal();
          return;
        }

        if (res.code === "USER_BLACKLISTED") {
          modalState.alert = {
            kind: "error",
            html: `<strong>🚫 Tài khoản đã bị Blacklist!</strong><br/>Lý do: ${escapeHtml(
              res.reason || res.error || "Bị khóa quyền truy cập bởi Quản trị viên."
            )}`,
          };
        } else {
          modalState.alert = {
            kind: "error",
            html: escapeHtml(res.error || "Đăng nhập / Đăng ký thất bại."),
          };
        }
        renderModal();
        return;
      }

      // 2. Đổi tên hiển thị
      if (e.target.id === "profileNameForm") {
        const nameVal = document.getElementById("profNameInput").value.trim();
        modalState.name = nameVal;
        modalState.busy = true;
        renderModal();

        const res = await callCloudApi("update_profile", { name: nameVal });
        if (!modalState) return;
        modalState.busy = false;
        if (res.ok && res.user) {
          authState.user = res.user;
          saveAuthSessionToStorage();
          renderAll();
          modalState.alert = {
            kind: "success",
            html: "✅ Đã cập nhật tên hiển thị thành công!",
          };
        } else {
          modalState.alert = {
            kind: "error",
            html: escapeHtml(res.error || "Không thể cập nhật tên."),
          };
        }
        renderModal();
        return;
      }

      // 3. Đổi mật khẩu
      if (e.target.id === "profilePwForm") {
        const curPw = document.getElementById("profCurPw").value;
        const newPw = document.getElementById("profNewPw").value;
        const confPw = document.getElementById("profConfPw").value;

        if (newPw !== confPw) {
          modalState.alert = {
            kind: "error",
            html: "Mật khẩu mới xác nhận không khớp.",
          };
          renderModal();
          return;
        }

        modalState.busy = true;
        renderModal();
        const res = await callCloudApi("change_password", {
          currentPassword: curPw,
          newPassword: newPw,
        });
        if (!modalState) return;
        modalState.busy = false;

        if (res.ok && res.token) {
          authState.token = res.token;
          authState.user = res.user;
          saveAuthSessionToStorage();
          modalState.alert = {
            kind: "success",
            html: "✅ Đã đổi mật khẩu thành công!",
          };
        } else {
          modalState.alert = {
            kind: "error",
            html: escapeHtml(res.error || "Đổi mật khẩu thất bại."),
          };
        }
        renderModal();
        return;
      }

      // 4. Admin xác nhận Blacklist
      if (e.target.id === "adminBlacklistForm") {
        const reason = document.getElementById("blacklistReasonInput").value.trim();
        modalState.reason = reason;
        modalState.busy = true;
        renderModal();

        const res = await callCloudApi("admin_toggle_blacklist", {
          targetEmail: modalState.targetEmail,
          blacklisted: true,
          reason,
        });
        if (!modalState) return;
        modalState.busy = false;

        if (res.ok && res.user) {
          adminState.users = adminState.users.map((u) =>
            u.email === res.user.email ? res.user : u
          );
          closeModal();
          renderAdminWorkspace();
        } else {
          modalState.alert = {
            kind: "error",
            html: escapeHtml(res.error || "Không thể Blacklist người dùng này."),
          };
          renderModal();
        }
        return;
      }

      // 5. Admin tạo tài khoản mới
      if (e.target.id === "adminCreateUserForm") {
        const name = document.getElementById("admNewName").value.trim();
        const email = document.getElementById("admNewEmail").value.trim();
        const password = document.getElementById("admNewPw").value;

        modalState.busy = true;
        renderModal();
        const res = await callCloudApi("admin_create_user", {
          name,
          email,
          password,
        });
        if (!modalState) return;
        modalState.busy = false;

        if (res.ok && res.user) {
          closeModal();
          await fetchAdminUsers();
        } else {
          modalState.alert = {
            kind: "error",
            html: escapeHtml(res.error || "Không thể tạo tài khoản."),
          };
          renderModal();
        }
        return;
      }

      // 6. Admin đặt lại mật khẩu
      if (e.target.id === "adminResetPwForm") {
        const newPassword = document.getElementById("admResetPwInput").value;
        modalState.busy = true;
        renderModal();
        const res = await callCloudApi("admin_reset_password", {
          targetEmail: modalState.targetEmail,
          newPassword,
        });
        if (!modalState) return;
        modalState.busy = false;

        if (res.ok) {
          modalState.alert = {
            kind: "success",
            html: `✅ Đã đặt lại mật khẩu mới cho <strong>${escapeHtml(modalState.targetEmail)}</strong>!`,
          };
          renderModal();
        } else {
          modalState.alert = {
            kind: "error",
            html: escapeHtml(res.error || "Không thể đặt lại mật khẩu."),
          };
          renderModal();
        }
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalState && !modalState.busy) {
      closeModal();
    }
  });

  if (adminWorkspaceEl) {
    adminWorkspaceEl.addEventListener("input", (e) => {
      if (e.target.id === "adminSearchInput") {
        adminState.search = e.target.value;
        updateAdminListOnly();
      }
    });

    adminWorkspaceEl.addEventListener("click", async (e) => {
      if (!isAdminUser()) return;

      if (e.target.closest("#adminRefreshBtn")) {
        await fetchAdminUsers();
        return;
      }

      if (e.target.closest("#adminOpenCreateBtn")) {
        modalState = {
          type: "admin_create_user",
          busy: false,
          alert: null,
        };
        renderModal();
        return;
      }

      const filterBtn = e.target.closest("[data-admin-filter]");
      if (filterBtn) {
        adminState.filter = filterBtn.getAttribute("data-admin-filter") || "all";
        renderAdminWorkspace();
        return;
      }

      const inspectBtn = e.target.closest("[data-admin-inspect]");
      if (inspectBtn) {
        const email = inspectBtn.getAttribute("data-admin-inspect");
        inspectBtn.disabled = true;
        inspectBtn.textContent = "⏳ Đang tải...";
        const res = await callCloudApi("admin_get_user_progress", {
          targetEmail: email,
        });
        renderAdminWorkspace();
        if (res.ok && res.user) {
          modalState = {
            type: "admin_inspect",
            user: res.user,
            progress: res.progress,
          };
          renderModal();
        } else {
          window.alert(res.error || "Không thể tải tiến độ của người dùng này.");
        }
        return;
      }

      const blBtn = e.target.closest("[data-admin-blacklist]");
      if (blBtn) {
        modalState = {
          type: "admin_blacklist",
          targetEmail: blBtn.getAttribute("data-admin-blacklist"),
          targetName: blBtn.getAttribute("data-admin-name") || "",
          reason: "Tài khoản bị khóa quyền truy cập bởi Quản trị viên",
          busy: false,
          alert: null,
        };
        renderModal();
        return;
      }

      const unblBtn = e.target.closest("[data-admin-unblacklist]");
      if (unblBtn) {
        const email = unblBtn.getAttribute("data-admin-unblacklist");
        const ok = window.confirm(
          `Gỡ tài khoản "${email}" khỏi Blacklist để người dùng có thể đăng nhập trở lại?`
        );
        if (!ok) return;
        const res = await callCloudApi("admin_toggle_blacklist", {
          targetEmail: email,
          blacklisted: false,
          reason: "",
        });
        if (res.ok && res.user) {
          adminState.users = adminState.users.map((u) =>
            u.email === res.user.email ? res.user : u
          );
          renderAdminWorkspace();
        } else {
          window.alert(res.error || "Không thể gỡ Blacklist.");
        }
        return;
      }

      const resetPwBtn = e.target.closest("[data-admin-resetpw]");
      if (resetPwBtn) {
        modalState = {
          type: "admin_reset_pw",
          targetEmail: resetPwBtn.getAttribute("data-admin-resetpw"),
          targetName: resetPwBtn.getAttribute("data-admin-name") || "",
          busy: false,
          alert: null,
        };
        renderModal();
        return;
      }

      const delBtn = e.target.closest("[data-admin-delete]");
      if (delBtn) {
        const email = delBtn.getAttribute("data-admin-delete");
        const ok = window.confirm(
          `Bạn có chắc chắn muốn XÓA VĨNH VIỄN tài khoản "${email}" và toàn bộ tiến độ của người này khỏi hệ thống?`
        );
        if (!ok) return;
        const res = await callCloudApi("admin_delete_user", {
          targetEmail: email,
        });
        if (res.ok) {
          adminState.users = adminState.users.filter((u) => u.email !== email);
          renderAll();
        } else {
          window.alert(res.error || "Không thể xóa tài khoản.");
        }
      }
    });
  }

  async function bootstrapAuthOnStartup() {
    const requestedTab = new URLSearchParams(window.location.search).get("tab");
    const health = await callCloudApi("health", {}, { skipGlobalAuthTrap: true });
    if (health && typeof health.storageConfigured === "boolean") {
      authState.storageConfigured = health.storageConfigured;
    }

    if (!isLoggedIn()) {
      renderAuthGate();
      return;
    }

    authState.syncStatus = "syncing";
    renderAccountBar();

    const res = await callCloudApi("bootstrap");
    if (!isLoggedIn()) return; // Đã bị đăng xuất nếu tài khoản bị Blacklist

    if (res.ok && res.user) {
      authState.user = res.user;
      authState.syncStatus = "synced";
      authState.syncError = "";
      saveAuthSessionToStorage();

      applyProgressPayload(res.progress);
      saveUserCache(res.user.email, buildProgressPayload());

      if (requestedTab === "admin" && isAdminUser()) {
        activeTab = "admin";
        syncUrl(true);
      } else if (requestedTab === "profile") {
        activeTab = "profile";
        syncUrl(true);
      }
      renderAll();
    } else {
      authState.syncStatus = "error";
      authState.syncError = res.error || "Không thể kết nối đồng bộ Cloud.";
      renderAccountBar();
    }
  }

  // Tự động kiểm tra trạng thái tài khoản / Blacklist khi quay lại tab hoặc định kỳ 30s
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && isLoggedIn() && !cloudSyncTimer) {
      callCloudApi("bootstrap").then((res) => {
        if (res && res.ok && res.user && isLoggedIn()) {
          authState.user = res.user;
          saveAuthSessionToStorage();
        }
      });
    }
  });

  setInterval(() => {
    if (
      document.visibilityState === "visible" &&
      isLoggedIn() &&
      !cloudSyncTimer
    ) {
      callCloudApi("bootstrap");
    }
  }, 30000);

  function reloadAllFromStorage() {
    loadAuthSessionFromStorage();
    loadActiveStore();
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

  document.querySelectorAll(".portal-switch-btn[data-portal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetPortal = btn.getAttribute("data-portal") || "quiz";
      if (targetPortal === "quiz") {
        if (activePortal === "quiz" && activeTab !== "profile") return;
        activePortal = "quiz";
        if (activeTab === "profile") {
          activeTab = lastListTab || "list";
        }
        syncUrl(false);
        renderAll();
        return;
      }
      if (isCodingPortal(targetPortal)) {
        activePortal = "coding";
        if (
          window.UET_CODING_UI &&
          typeof window.UET_CODING_UI.openLessonsHub === "function"
        ) {
          window.UET_CODING_UI.openLessonsHub(false);
        }
        syncUrl(false);
        renderAll();
      }
    });
  });

  window.UET_APP_BRIDGE = {
    isLoggedIn: () => isLoggedIn(),
    getActiveModule: () =>
      isCodingPortal(activePortal) ? activePortal : "coding",
    getCodingProgress: (modKey = "coding") => getCodingStore(modKey),
    getCodingItem: (id, modKey = "coding") =>
      getCodingStore(modKey)[id] || {
        completed: false,
        validSubmissions: 0,
        savedCode: "",
        lang: "python",
      },
    setCodingItem: (id, itemData, syncCloud = true, modKey = "coding") => {
      const store = getCodingStore(modKey);
      const prev = store[id];
      const prevSubs = Number(prev && prev.validSubmissions) || 0;
      const nextSubs = Number(itemData && itemData.validSubmissions) || 0;
      if (nextSubs > prevSubs) {
        recordActivityEvent(nextSubs - prevSubs, (itemData && itemData.completedAt) || Date.now());
      }
      store[id] = itemData;
      persistAllCurrentData(syncCloud);
      renderHeaderStats();
    },
    resetCodingProgress: (modKey = "coding") => {
      if (isLc75Module(modKey)) {
        const rng = LC75_ID_RANGES[modKey];
        if (rng) {
          for (let i = rng[0]; i <= rng[1]; i++) delete lc75Progress[i];
        }
      } else if (isAlgoBankModule(modKey)) {
        const rng = ALGO_BANK_ID_RANGES[modKey];
        if (rng) {
          for (let i = rng[0]; i <= rng[1]; i++) delete algoBankProgress[i];
        }
      } else if (isExamBankModule(modKey)) {
        const num = Number(modKey.split("-")[1]);
        const startId = (num - 7) * 5 + 1;
        for (let i = startId; i < startId + 5; i++) {
          delete examBankProgress[i];
        }
      } else {
        setCodingStore(modKey, {});
      }
      persistAllCurrentData(true);
      renderHeaderStats();
    },
    syncCodingUrl: (replace = false) => {
      if (isCodingPortal(activePortal)) {
        syncUrl(replace);
      }
    },
    navigateToTab: (tab) => {
      if (!isLoggedIn()) return;
      if (tab === "admin" && !isAdminUser()) return;
      if (tab === "profile") {
        dispatchAccountCommand("goto-profile");
        return;
      }
      activePortal = "quiz";
      activeTab = tab || "home";
      if (activeTab === "list" || activeTab === "ct-list") {
        lastListTab = activeTab;
      }
      syncUrl(false);
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    navigateToCodingCategory: (cat) => {
      if (!isLoggedIn()) return;
      activePortal = "coding";
      if (
        window.UET_CODING_UI &&
        typeof window.UET_CODING_UI.openCategory === "function"
      ) {
        window.UET_CODING_UI.openCategory(cat || "python");
      } else if (
        window.UET_CODING_UI &&
        typeof window.UET_CODING_UI.openLessonsHub === "function"
      ) {
        window.UET_CODING_UI.openLessonsHub(false);
      }
      syncUrl(false);
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    navigateToCodingLesson: (modKey) => {
      if (!isLoggedIn()) return;
      activePortal = "coding";
      renderAll();
      if (
        window.UET_CODING_UI &&
        typeof window.UET_CODING_UI.openLesson === "function"
      ) {
        window.UET_CODING_UI.openLesson(modKey, true);
      }
      syncUrl(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    openCodingProblem: (modKey, probId) => {
      if (!isLoggedIn()) return;
      activePortal = "coding";
      renderAll();
      if (
        window.UET_CODING_UI &&
        typeof window.UET_CODING_UI.openProblem === "function"
      ) {
        window.UET_CODING_UI.openProblem(Number(probId) || probId, true, modKey);
      }
      syncUrl(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    openExercise: (bank, id) => {
      if (!isLoggedIn()) return;
      activePortal = "quiz";
      openExerciseTab(`${bank}:${id}`, true);
    },
    getSearchCatalog: () => ({
      py: pyExercises,
      ct: ctExercises,
    }),
    recordActivity: (count = 1, ts = Date.now()) => {
      recordActivityEvent(count, ts);
      persistAllCurrentData(true);
    },
  };

  window.addEventListener("popstate", () => {
    initFromUrl();
    if (
      window.UET_CODING_UI &&
      typeof window.UET_CODING_UI.syncFromUrl === "function"
    ) {
      window.UET_CODING_UI.syncFromUrl();
    }
    renderAll();
  });

  loadAuthSessionFromStorage();
  loadActiveStore();
  initFromUrl();
  syncUrl(true);
  renderAll();
  bootstrapAuthOnStartup();
})();
