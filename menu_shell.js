(function () {
  "use strict";

  const SIDEBAR_KEY = "py_uet_sidebar_collapsed_v1";
  const LAYOUT_KEY = "py_uet_list_layout_v1";

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  // ==================== 1. SIDEBAR COLLAPSE & MOBILE DRAWER ====================
  function applySidebarCollapsed(collapsed) {
    document.body.classList.toggle("sidebar-collapsed", Boolean(collapsed));
    try {
      localStorage.setItem(SIDEBAR_KEY, collapsed ? "1" : "0");
    } catch (_) {}
  }

  function setMobileSidebarOpen(open) {
    document.body.classList.toggle("sidebar-mobile-open", Boolean(open));
    const bd = document.getElementById("sidebarBackdrop");
    if (bd) bd.classList.toggle("hidden", !open);
  }

  function initSidebarState() {
    try {
      if (localStorage.getItem(SIDEBAR_KEY) === "1") {
        document.body.classList.add("sidebar-collapsed");
      }
    } catch (_) {}

    const collapseBtn = document.getElementById("sidebarCollapseBtn");
    if (collapseBtn) {
      collapseBtn.addEventListener("click", () => {
        applySidebarCollapsed(!document.body.classList.contains("sidebar-collapsed"));
      });
    }

    const mobileBtn = document.getElementById("sidebarMobileBtn");
    if (mobileBtn) {
      mobileBtn.addEventListener("click", () => {
        if (window.innerWidth <= 1040) {
          setMobileSidebarOpen(!document.body.classList.contains("sidebar-mobile-open"));
        } else {
          applySidebarCollapsed(!document.body.classList.contains("sidebar-collapsed"));
        }
      });
    }

    const bd = document.getElementById("sidebarBackdrop");
    if (bd) {
      bd.addEventListener("click", () => setMobileSidebarOpen(false));
    }
  }

  // ==================== 1B. SIDEBAR FLOATING HOVER BUBBLE ====================
  function initSidebarHoverBubble() {
    const nav = document.querySelector("#appSidebar .sidebar-nav");
    if (!nav || nav.querySelector(".sidebar-hover-bubble")) return;

    const bubble = document.createElement("div");
    bubble.className = "sidebar-hover-bubble";
    bubble.setAttribute("aria-hidden", "true");
    nav.prepend(bubble);
    nav.classList.add("has-hover-bubble");

    let activeHoverItem = null;
    let isVisible = false;
    let hideTimer = null;

    function placeBubble(item, instant) {
      if (!item || !nav.contains(item)) return;
      const navRect = nav.getBoundingClientRect();
      const itemRect = item.getBoundingClientRect();
      if (itemRect.width <= 0 || itemRect.height <= 0) return;

      const x = itemRect.left - navRect.left + nav.scrollLeft;
      const y = itemRect.top - navRect.top + nav.scrollTop;
      const w = itemRect.width;
      const h = itemRect.height;

      bubble.classList.toggle("is-exam", item.classList.contains("sidebar-item-exam"));
      bubble.classList.toggle("is-admin", item.classList.contains("sidebar-item-admin"));
      bubble.classList.toggle("is-on-active", item.classList.contains("is-active"));

      if (instant) {
        bubble.classList.add("is-snapping");
      }

      bubble.style.width = `${w}px`;
      bubble.style.height = `${h}px`;
      bubble.style.setProperty("--bubble-x", `${x}px`);
      bubble.style.setProperty("--bubble-y", `${y}px`);

      if (instant) {
        // Force reflow so the initial snap never flies in from (0, 0)
        void bubble.offsetWidth;
        bubble.classList.remove("is-snapping");
      }
    }

    function showForItem(item) {
      if (hideTimer) {
        clearTimeout(hideTimer);
        hideTimer = null;
      }
      const firstReveal = !isVisible;
      activeHoverItem = item;
      placeBubble(item, firstReveal);
      if (firstReveal) {
        isVisible = true;
        requestAnimationFrame(() => {
          if (activeHoverItem === item) {
            bubble.classList.add("is-visible");
          }
        });
      }
    }

    function hideBubble() {
      activeHoverItem = null;
      if (hideTimer) clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        if (!activeHoverItem) {
          isVisible = false;
          bubble.classList.remove("is-visible");
        }
      }, 60);
    }

    nav.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch") return;
      const item = e.target.closest(".sidebar-item");
      if (!item || !nav.contains(item)) return;
      if (item !== activeHoverItem) {
        showForItem(item);
      }
    });

    nav.addEventListener("pointerleave", () => {
      hideBubble();
    });

    nav.addEventListener("focusin", (e) => {
      const item = e.target.closest(".sidebar-item");
      if (item && nav.contains(item)) {
        showForItem(item);
      }
    });

    nav.addEventListener("focusout", (e) => {
      if (!nav.contains(e.relatedTarget)) {
        hideBubble();
      }
    });

    // Keep bubble aligned if user scrolls while hovering
    nav.addEventListener(
      "scroll",
      () => {
        if (activeHoverItem && isVisible) {
          placeBubble(activeHoverItem, true);
        }
      },
      { passive: true }
    );

    // Hide cleanly when sidebar collapses/expands
    const collapseBtn = document.getElementById("sidebarCollapseBtn");
    if (collapseBtn) {
      collapseBtn.addEventListener("click", () => {
        activeHoverItem = null;
        isVisible = false;
        bubble.classList.remove("is-visible");
      });
    }
  }

  // ==================== 2. 2-COLUMN BENTO GRID / 1-COLUMN LIST TOGGLE ====================
  function getListLayoutMode() {
    try {
      return localStorage.getItem(LAYOUT_KEY) === "list" ? "list" : "grid";
    } catch (_) {
      return "grid";
    }
  }

  function applyListLayoutMode(mode) {
    const m = mode === "list" ? "list" : "grid";
    try {
      localStorage.setItem(LAYOUT_KEY, m);
    } catch (_) {}

    ["exerciseList", "codingExerciseList"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.classList.toggle("layout-grid", m === "grid");
    });

    document.querySelectorAll("[data-layout-mode]").forEach((btn) => {
      const active = btn.getAttribute("data-layout-mode") === m;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  // ==================== 3. SIDEBAR ACTIVE SYNC & BREADCRUMB ====================
  const TAB_BREADCRUMBS = {
    home: "Tổng quan",
    list: "120 Bài Python",
    "ct-list": "100 Câu CT UET",
    "gk-midterm": "Đề GK UET",
    "mock-synth": "Đề Thi Thử 100đ",
    "ck-exam": "Đề CK UET (20 câu)",
    "ck3-exam": "Đề Ôn 50 Câu TDTT",
    "tdtt100-exam": "100 Câu TDTT",
    exam: "Thi Ngẫu Nhiên 20 Câu",
    profile: "Hồ sơ & Thành tựu",
    admin: "Quản lý User",
  };

  const CODING_CAT_LABELS = {
    python: "Viết Code · Lập trình Python",
    algorithm: "Viết Code · Thuật toán",
    exam: "Viết Code · Đề Lập Trình",
    lc75: "Viết Code · LeetCode 75",
  };

  function syncNavigationChrome(state) {
    if (!state) return;
    const { portal, tab, codingCategory, isAdmin } = state;

    const adminGroup = document.getElementById("sidebarAdminGroup");
    if (adminGroup) adminGroup.classList.toggle("hidden", !isAdmin);

    const crumbEl = document.getElementById("topBreadcrumbCurrent");
    if (crumbEl) {
      if (portal === "coding") {
        crumbEl.textContent = CODING_CAT_LABELS[codingCategory] || "Luyện Tập Viết Code";
      } else if (TAB_BREADCRUMBS[tab]) {
        crumbEl.textContent = TAB_BREADCRUMBS[tab];
      } else if (typeof tab === "string" && tab.startsWith("py:")) {
        crumbEl.textContent = `120 Bài Python · Bài ${tab.slice(3).padStart(3, "0")}`;
      } else if (typeof tab === "string" && tab.startsWith("ct:")) {
        crumbEl.textContent = `100 Câu CT · Câu ${tab.slice(3).padStart(3, "0")}`;
      } else {
        crumbEl.textContent = "Luyện Tập UET";
      }
    }

    // Highlight active Sidebar item
    document.querySelectorAll("#appSidebar .sidebar-item").forEach((btn) => {
      const navTab = btn.getAttribute("data-nav-tab");
      const navCode = btn.getAttribute("data-nav-coding");
      let active = false;
      if (portal === "coding") {
        active = Boolean(navCode) && navCode === (codingCategory || "python");
      } else if (navTab) {
        if (navTab === tab) active = true;
        else if (navTab === "list" && typeof tab === "string" && tab.startsWith("py:")) active = true;
        else if (navTab === "ct-list" && typeof tab === "string" && tab.startsWith("ct:")) active = true;
      }
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-current", active ? "page" : "false");
    });
  }

  // ==================== 4. BENTO STUDY DASHBOARD (HOME VIEW) ====================
  function computeMiniActivity(progress) {
    const map =
      window.UET_PROFILE_UI && typeof window.UET_PROFILE_UI.buildUnifiedActivityMap === "function"
        ? window.UET_PROFILE_UI.buildUnifiedActivityMap(progress)
        : {};
    const toKey =
      window.UET_PROFILE_UI && typeof window.UET_PROFILE_UI.toDateKey === "function"
        ? window.UET_PROFILE_UI.toDateKey
        : (d) =>
            `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

    let currentStreak = 0;
    const probe = new Date();
    probe.setHours(0, 0, 0, 0);
    if (!(map[toKey(probe)] > 0)) probe.setDate(probe.getDate() - 1);
    while (map[toKey(probe)] > 0) {
      currentStreak++;
      probe.setDate(probe.getDate() - 1);
    }

    const last14 = [];
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    for (let i = 13; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const k = toKey(d);
      const cnt = map[k] || 0;
      const lvl = cnt <= 0 ? 0 : cnt === 1 ? 1 : cnt <= 3 ? 2 : cnt <= 6 ? 3 : 4;
      last14.push({ key: k, cnt, lvl, isToday: i === 0 });
    }

    let activeDaysYear = 0;
    for (const v of Object.values(map)) {
      if (v > 0) activeDaysYear++;
    }

    return { currentStreak, activeDaysYear, last14 };
  }

  function renderBentoHome(containerEl, ctx) {
    if (!containerEl || !ctx) return;
    const {
      user,
      pyDone,
      pyTotal,
      ctDone,
      ctTotal,
      codeDone,
      codeTotal,
      totalSubmissions,
      examsCount,
      codingSummary,
      progress,
    } = ctx;

    const firstName = escapeHtml(
      ((user && (user.name || user.email)) || "Bạn").trim()
    );
    const pyPct = Math.round((pyDone / Math.max(1, pyTotal)) * 100);
    const ctPct = Math.round((ctDone / Math.max(1, ctTotal)) * 100);
    const codePct = Math.round((codeDone / Math.max(1, codeTotal)) * 100);

    const cats = (codingSummary && codingSummary.categories) || {
      python: { done: 0, total: 266, modules: 10 },
      algorithm: { done: 0, total: 110, modules: 10 },
      lc75: { done: 0, total: 75, modules: 10 },
      exam: { done: 0, total: 55, modules: 11 },
    };
    const pyCodePct = Math.round((cats.python.done / Math.max(1, cats.python.total)) * 100);
    const algoPct = Math.round((cats.algorithm.done / Math.max(1, cats.algorithm.total)) * 100);
    const lc75Pct = Math.round((cats.lc75.done / Math.max(1, cats.lc75.total)) * 100);
    const examCodePct = Math.round((cats.exam.done / Math.max(1, cats.exam.total)) * 100);

    const nextStep = codingSummary && codingSummary.nextStep ? codingSummary.nextStep : null;
    const roadmapSteps = (codingSummary && codingSummary.roadmapSteps) || [];
    const hasActivePyExam = Boolean(codingSummary && codingSummary.hasActivePyExam);

    const act = computeMiniActivity(progress);

    const nextCtaLabel = nextStep
      ? `Luyện Code · Bước ${nextStep.stepNum}`
      : "Mở Phòng Viết Code";
    const nextCtaSub = nextStep
      ? `Bước ${nextStep.stepNum} (${nextStep.lessonBadge}): ${nextStep.lessonTitle} · ${nextStep.done}/${nextStep.total} bài AC`
      : "266 bài Lập trình Python · 110 bài Thuật toán · LeetCode 75";

    const miniCellsHtml = act.last14
      .map(
        (c) =>
          `<span class="bento-mini-cell lvl-${c.lvl}${c.isToday ? " is-today" : ""}" title="${c.cnt} lượt nộp · ${c.key}"></span>`
      )
      .join("");

    const roadmapPillsHtml = roadmapSteps.length
      ? `
        <div class="bento-roadmap-box">
          <div class="bento-roadmap-head">
            <span class="bento-roadmap-title">
              <span class="material-symbols-outlined" aria-hidden="true">route</span>
              <span>Nhảy nhanh Lộ trình Python 10 Bước</span>
            </span>
            <button type="button" class="bento-roadmap-all-link" data-nav-coding="python">
              <span>Xem toàn bộ lộ trình</span>
              <span class="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
            </button>
          </div>
          <div class="bento-roadmap-grid">
            ${roadmapSteps
              .map((s) => {
                const stateCls = s.isComplete
                  ? "is-done"
                  : s.isNext
                  ? "is-next"
                  : "";
                return `
                  <button
                    type="button"
                    class="bento-step-chip ${stateCls}"
                    data-nav-coding-lesson="${escapeHtml(s.modKey)}"
                    title="Bước ${escapeHtml(s.stepNum)}: ${escapeHtml(s.lessonTitle)} (${s.done}/${s.total} bài)"
                  >
                    <span class="bento-step-num">${s.isComplete ? "✓" : `B${escapeHtml(s.stepNum)}`}</span>
                    <span class="bento-step-name">${escapeHtml(s.lessonTitle.replace(/^Bài\s+\d+\s*[—–-]\s*/i, ""))}</span>
                    <span class="bento-step-stat">${s.done}/${s.total}</span>
                  </button>
                `;
              })
              .join("")}
          </div>
        </div>
      `
      : "";

    containerEl.innerHTML = `
      <div class="bento-home-shell">
        <!-- ROW 1: CODE-FIRST HERO SPOTLIGHT + MINI STREAK WIDGET -->
        <div class="bento-row-top">
          <section class="bento-card bento-hero-card">
            <div class="bento-hero-ornament" aria-hidden="true">
              <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M60 10V110M10 60H110M24 24L96 96M96 24L24 96" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
                <circle cx="60" cy="60" r="10" stroke="currentColor" stroke-width="1.3"/>
              </svg>
            </div>

            <div class="noel-season-tag" aria-hidden="true">
              <span class="noel-season-dot"></span>
              <span>Code &amp; Algo Lab · Giáng Sinh UET</span>
            </div>

            <h1 class="bento-hero-title">Chào ${firstName}, mở VS Code IDE &amp; luyện code ngay!</h1>
            <p class="bento-hero-sub">
              Đã AC <strong>${codeDone}/${codeTotal}</strong> bài Viết Code (<strong>${codePct}%</strong>) · <strong>${totalSubmissions}</strong> lượt nộp hợp lệ · <strong>${examsCount}</strong> đề thi đã hoàn thành.
            </p>

            <div class="bento-continue-box">
              <div class="bento-continue-info">
                <span class="bento-continue-eyebrow">⚡ Lộ trình Viết Code gợi ý tiếp theo</span>
                <div class="bento-continue-title">${escapeHtml(nextCtaSub)}</div>
              </div>
              <div class="bento-hero-actions">
                <button type="button" class="btn-bento-primary btn-bento-cta-lg" data-bento-continue>
                  <span class="material-symbols-outlined" aria-hidden="true">terminal</span>
                  <span>${escapeHtml(nextCtaLabel)}</span>
                </button>
                <button type="button" class="btn-bento-exam-cta" data-start-py-code-exam>
                  <span class="material-symbols-outlined" aria-hidden="true">timer</span>
                  <span>${hasActivePyExam ? "Tiếp tục Thi Code 60p" : "Thi Code 5 Câu · 60p"}</span>
                </button>
              </div>
            </div>
          </section>

          <section class="bento-card bento-streak-card">
            <div class="bento-card-head">
              <span class="bento-eyebrow">Nhịp độ code mỗi ngày</span>
              <span class="bento-streak-badge">
                <span class="material-symbols-outlined" aria-hidden="true">local_fire_department</span>
                ${act.currentStreak} ngày
              </span>
            </div>

            <div class="bento-streak-big">
              <div class="bento-streak-num">${act.activeDaysYear}</div>
              <div class="bento-streak-meta">ngày hoạt động tích lũy</div>
            </div>

            <div class="bento-mini-heatmap" aria-label="Hoạt động 14 ngày gần nhất">
              ${miniCellsHtml}
            </div>
            <div class="bento-mini-caption">14 ngày gần nhất · Tự động đồng bộ Cloud</div>

            <button type="button" class="btn-bento-link" data-acct-cmd="goto-profile">
              <span>Hồ sơ, 108 Huy hiệu &amp; Heatmap</span>
              <span class="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
            </button>
          </section>
        </div>

        <!-- ROW 2 (PRIMARY FOCUS): TRUNG TÂM LUYỆN VIẾT CODE & GIẢI THUẬT -->
        <section class="bento-coding-showcase" aria-label="Trung tâm Luyện Viết Code và Giải Thuật">
          <div class="bento-section-banner">
            <div class="bento-section-banner-left">
              <span class="bento-section-kicker kicker-primary">TRỌNG TÂM</span>
              <h2 class="bento-section-heading">Trung Tâm Luyện Viết Code &amp; Giải Thuật</h2>
            </div>
            <span class="bento-section-meta">VS Code IDE · Chấm test Python 3.11 tự động · ${codeDone}/${codeTotal} AC</span>
          </div>

          <div class="bento-coding-primary-grid">
            <button type="button" class="bento-card bento-code-feature-card feat-python" data-nav-coding="python">
              <div class="bento-feat-top">
                <span class="bento-feat-icon"><span class="material-symbols-outlined" aria-hidden="true">terminal</span></span>
                <span class="bento-feat-pill">Roadmap 10 Bước</span>
                <span class="bento-feat-pct">${pyCodePct}%</span>
              </div>
              <div class="bento-feat-body">
                <h3 class="bento-feat-title">Lập Trình Python</h3>
                <p class="bento-feat-desc">Từ Vòng lặp, Hàm, Chuỗi, List/Dict, Ma trận đến Sắp xếp &amp; Lập trình Hướng đối tượng (OOP).</p>
              </div>
              <div class="bento-feat-foot">
                <div class="bento-bar-track"><div class="bento-bar-fill" style="width:${pyCodePct}%"></div></div>
                <div class="bento-feat-meta-row">
                  <span class="bento-track-count"><strong>${cats.python.done}</strong> / ${cats.python.total} bài</span>
                  <span class="bento-feat-cta">Vào luyện code <span class="material-symbols-outlined" aria-hidden="true">arrow_forward</span></span>
                </div>
              </div>
            </button>

            <button type="button" class="bento-card bento-code-feature-card feat-algo" data-nav-coding="algorithm">
              <div class="bento-feat-top">
                <span class="bento-feat-icon"><span class="material-symbols-outlined" aria-hidden="true">hub</span></span>
                <span class="bento-feat-pill">10 Chuyên đề CTDL&amp;GT</span>
                <span class="bento-feat-pct">${algoPct}%</span>
              </div>
              <div class="bento-feat-body">
                <h3 class="bento-feat-title">Thuật Toán &amp; CTDL</h3>
                <p class="bento-feat-desc">Binary Search, Đồ thị (BFS/DFS, Dijkstra), Quy hoạch động, Segment Tree, Trie, KMP &amp; Luồng mạng.</p>
              </div>
              <div class="bento-feat-foot">
                <div class="bento-bar-track"><div class="bento-bar-fill" style="width:${algoPct}%"></div></div>
                <div class="bento-feat-meta-row">
                  <span class="bento-track-count"><strong>${cats.algorithm.done}</strong> / ${cats.algorithm.total} bài</span>
                  <span class="bento-feat-cta">Mở chuyên đề <span class="material-symbols-outlined" aria-hidden="true">arrow_forward</span></span>
                </div>
              </div>
            </button>

            <button type="button" class="bento-card bento-code-feature-card feat-lc75" data-nav-coding="lc75">
              <div class="bento-feat-top">
                <span class="bento-feat-icon"><span class="material-symbols-outlined" aria-hidden="true">bolt</span></span>
                <span class="bento-feat-pill">Blind 75 Interview</span>
                <span class="bento-feat-pct">${lc75Pct}%</span>
              </div>
              <div class="bento-feat-body">
                <h3 class="bento-feat-title">LeetCode 75</h3>
                <p class="bento-feat-desc">75 bài phỏng vấn kinh điển chọn lọc theo 10 nhóm pattern: Two Pointers, Sliding Window, DP, Tree, Heap.</p>
              </div>
              <div class="bento-feat-foot">
                <div class="bento-bar-track"><div class="bento-bar-fill" style="width:${lc75Pct}%"></div></div>
                <div class="bento-feat-meta-row">
                  <span class="bento-track-count"><strong>${cats.lc75.done}</strong> / ${cats.lc75.total} bài</span>
                  <span class="bento-feat-cta">Luyện Blind 75 <span class="material-symbols-outlined" aria-hidden="true">arrow_forward</span></span>
                </div>
              </div>
            </button>

            <button type="button" class="bento-card bento-code-feature-card feat-exam" data-nav-coding="exam">
              <div class="bento-feat-top">
                <span class="bento-feat-icon"><span class="material-symbols-outlined" aria-hidden="true">assignment_turned_in</span></span>
                <span class="bento-feat-pill">COM1050 &amp; Kho đề</span>
                <span class="bento-feat-pct">${examCodePct}%</span>
              </div>
              <div class="bento-feat-body">
                <h3 class="bento-feat-title">Đề Kiểm Tra Lập Trình</h3>
                <p class="bento-feat-desc">Đề kiểm tra thực hành trên hệ thống UET Coding System kèm 10 bộ đề luyện tập tổng hợp chấm test.</p>
              </div>
              <div class="bento-feat-foot">
                <div class="bento-bar-track"><div class="bento-bar-fill" style="width:${examCodePct}%"></div></div>
                <div class="bento-feat-meta-row">
                  <span class="bento-track-count"><strong>${cats.exam.done}</strong> / ${cats.exam.total} bài</span>
                  <span class="bento-feat-cta">Mở đề code <span class="material-symbols-outlined" aria-hidden="true">arrow_forward</span></span>
                </div>
              </div>
            </button>
          </div>

          ${roadmapPillsHtml}
        </section>

        <!-- ROW 3 (SECONDARY / PUSHED DOWN): ÔN TẬP LÝ THUYẾT & TRẮC NGHIỆM BỔ TRỢ -->
        <section class="bento-theory-archive" aria-label="Ôn tập Lý thuyết và Trắc nghiệm bổ trợ">
          <div class="bento-section-banner is-secondary">
            <div class="bento-section-banner-left">
              <span class="bento-section-kicker kicker-secondary">BỔ TRỢ LÝ THUYẾT</span>
              <h2 class="bento-section-heading is-secondary">Ngân Hàng Trắc Nghiệm &amp; Đề Ôn Lý Thuyết</h2>
            </div>
            <span class="bento-section-meta">Ôn nhanh kiến thức nền &amp; phản xạ trắc nghiệm (${pyDone + ctDone}/${pyTotal + ctTotal} câu)</span>
          </div>

          <div class="bento-row-shortcuts bento-theory-grid">
            <div class="bento-card bento-theory-banks-card">
              <div class="bento-card-head">
                <h3 class="bento-sec-title is-compact">
                  <span class="material-symbols-outlined" aria-hidden="true">library_books</span>
                  <span>Câu Hỏi Lý Thuyết &amp; Trace Code</span>
                </h3>
                <span class="bento-eyebrow">220 câu</span>
              </div>
              <div class="bento-theory-rows">
                <button type="button" class="bento-theory-row-btn" data-nav-tab="list">
                  <span class="bento-theory-row-icon py"><span class="material-symbols-outlined" aria-hidden="true">menu_book</span></span>
                  <span class="bento-theory-row-main">
                    <strong>120 Câu Python &amp; Trace Code</strong>
                    <span>Đọc hiểu luồng chạy, biến đổi kiểu &amp; lỗi thường gặp</span>
                  </span>
                  <span class="bento-theory-row-stat">
                    <strong>${pyDone}/${pyTotal}</strong>
                    <small>${pyPct}%</small>
                  </span>
                  <span class="material-symbols-outlined bento-theory-arrow" aria-hidden="true">chevron_right</span>
                </button>

                <button type="button" class="bento-theory-row-btn" data-nav-tab="ct-list">
                  <span class="bento-theory-row-icon ct"><span class="material-symbols-outlined" aria-hidden="true">psychology</span></span>
                  <span class="bento-theory-row-main">
                    <strong>100 Câu Tư Duy Tính Toán UET</strong>
                    <span>Ngân hàng trắc nghiệm lý thuyết Tư duy Tính toán</span>
                  </span>
                  <span class="bento-theory-row-stat">
                    <strong>${ctDone}/${ctTotal}</strong>
                    <small>${ctPct}%</small>
                  </span>
                  <span class="material-symbols-outlined bento-theory-arrow" aria-hidden="true">chevron_right</span>
                </button>
              </div>
            </div>

            <div class="bento-card bento-shortcut-card bento-theory-exams-card">
              <div class="bento-card-head">
                <h3 class="bento-sec-title is-compact">
                  <span class="material-symbols-outlined" aria-hidden="true">fact_check</span>
                  <span>Đề Trắc Nghiệm Ôn Thi UET</span>
                </h3>
                <span class="bento-eyebrow">6 bộ đề</span>
              </div>
              <div class="bento-pill-grid">
                <button type="button" class="bento-shortcut-pill" data-nav-tab="gk-midterm">
                  <span class="material-symbols-outlined" aria-hidden="true">description</span>
                  <span>Đề GK UET (100đ)</span>
                </button>
                <button type="button" class="bento-shortcut-pill" data-nav-tab="mock-synth">
                  <span class="material-symbols-outlined" aria-hidden="true">assignment</span>
                  <span>Đề Thi Thử 100đ</span>
                </button>
                <button type="button" class="bento-shortcut-pill" data-nav-tab="ck-exam">
                  <span class="material-symbols-outlined" aria-hidden="true">school</span>
                  <span>Đề CK File 1 (20 câu)</span>
                </button>
                <button type="button" class="bento-shortcut-pill" data-nav-tab="ck3-exam">
                  <span class="material-symbols-outlined" aria-hidden="true">auto_stories</span>
                  <span>Đề Ôn 50 Câu TDTT</span>
                </button>
                <button type="button" class="bento-shortcut-pill" data-nav-tab="tdtt100-exam">
                  <span class="material-symbols-outlined" aria-hidden="true">quiz</span>
                  <span>100 Câu TDTT</span>
                </button>
                <button type="button" class="bento-shortcut-pill" data-nav-tab="exam">
                  <span class="material-symbols-outlined" aria-hidden="true">shuffle</span>
                  <span>Thi Ngẫu Nhiên 20</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    `;

    const contBtn = containerEl.querySelector("[data-bento-continue]");
    if (contBtn && ctx.onContinue) {
      contBtn.addEventListener("click", ctx.onContinue);
    }
  }

  // ==================== 5. COMMAND PALETTE (CTRL+K) ====================
  const cmdRoot = document.getElementById("cmdPaletteRoot");
  let cmdOpen = false;
  let cmdQuery = "";
  let cmdActiveIdx = 0;
  let cmdItemsCache = [];

  function buildCommandItems() {
    const items = [
      { kind: "code", icon: "terminal", title: "Viết Code · Lập trình Python (Roadmap 10 Bước)", sub: "266 bài thực hành VS Code IDE từ Cơ bản đến OOP", run: () => navigateCoding("python") },
      { kind: "exam", icon: "timer", title: "Thi thử Code Python ngẫu nhiên (5 câu · 60 phút)", sub: "2 Dễ + 3 Trung bình/Khó · Chấm test tự động thang 100đ", run: () => openRandomPyCodeExam() },
      { kind: "code", icon: "hub", title: "Viết Code · Thuật Toán & CTDL (TheAlgorithms)", sub: "110 bài: Binary Search, DP, Graph, Segment Tree, KMP", run: () => navigateCoding("algorithm") },
      { kind: "code", icon: "bolt", title: "Viết Code · LeetCode 75 (Blind 75)", sub: "75 bài lập trình phỏng vấn kinh điển", run: () => navigateCoding("lc75") },
      { kind: "code", icon: "assignment_turned_in", title: "Viết Code · Đề Kiểm Tra Lập Trình UET", sub: "55 bài đề thi thực hành COM1050 & Kho đề chấm test", run: () => navigateCoding("exam") },
      { kind: "nav", icon: "space_dashboard", title: "Tổng quan (Trang chủ Luyện Code)", sub: "Trung tâm Luyện Code & tiến độ học tập", run: () => navigateTab("home") },
      { kind: "nav", icon: "emoji_events", title: "Hồ sơ & Thành tựu (108 Huy hiệu & Heatmap)", sub: "Biểu đồ nhiệt 1 năm & kho huy hiệu", run: () => navigateTab("profile") },
      { kind: "nav", icon: "menu_book", title: "Ôn Lý Thuyết · 120 Câu Python & Trace Code", sub: "Trắc nghiệm đọc hiểu code & lỗi hệ thống", run: () => navigateTab("list") },
      { kind: "nav", icon: "psychology", title: "Ôn Lý Thuyết · 100 Câu Tư Duy Tính Toán UET", sub: "Ngân hàng câu hỏi lý thuyết bổ trợ", run: () => navigateTab("ct-list") },
      { kind: "exam", icon: "description", title: "Đề Trắc Nghiệm · Đề GK UET (100đ)", sub: "Phòng thi thử lý thuyết 60 phút", run: () => navigateTab("gk-midterm") },
      { kind: "exam", icon: "fact_check", title: "Đề Trắc Nghiệm · Đề Thi Thử Tổng Hợp (100đ)", sub: "Trắc nghiệm + Tự luận bổ trợ", run: () => navigateTab("mock-synth") },
      { kind: "exam", icon: "school", title: "Đề Trắc Nghiệm · Đề CK File 1 (20 câu)", sub: "Đề ôn cuối kỳ trắc nghiệm", run: () => navigateTab("ck-exam") },
      { kind: "exam", icon: "auto_stories", title: "Đề Trắc Nghiệm · Đề Ôn 50 Câu TDTT", sub: "Ôn thi cuối kỳ 50 câu", run: () => navigateTab("ck3-exam") },
      { kind: "exam", icon: "quiz", title: "Đề Trắc Nghiệm · 100 Câu TDTT Nâng Cao", sub: "100 câu trắc nghiệm tổng hợp", run: () => navigateTab("tdtt100-exam") },
      { kind: "exam", icon: "shuffle", title: "Đề Trắc Nghiệm · Thi Ngẫu Nhiên 20 Câu", sub: "Đề trộn ngẫu nhiên luyện phản xạ", run: () => navigateTab("exam") },
    ];

    const b = window.UET_APP_BRIDGE;
    // Index all 506 Coding Problems FIRST so searching in Ctrl+K prioritizes Coding!
    if (
      window.UET_CODING_UI &&
      typeof window.UET_CODING_UI.getCodingSearchCatalog === "function" &&
      b &&
      typeof b.openCodingProblem === "function"
    ) {
      for (const cp of window.UET_CODING_UI.getCodingSearchCatalog() || []) {
        const cleanTitle =
          cp.code && String(cp.title || "").includes(cp.code)
            ? cp.title
            : `[${cp.code}] ${cp.title}`;
        items.push({
          kind: "code",
          icon: "terminal",
          title: cleanTitle,
          sub: `${cp.catLabel} · ${cp.lessonBadge}${cp.topic ? ` · ${cp.topic}` : ""}`,
          run: () => b.openCodingProblem(cp.modKey, cp.probId),
        });
      }
    }

    if (b && typeof b.getSearchCatalog === "function") {
      const cat = b.getSearchCatalog();
      for (const ex of cat.py || []) {
        items.push({
          kind: "py",
          icon: "code_blocks",
          title: `Bài ${String(ex.id).padStart(3, "0")}: ${ex.title}`,
          sub: `Lý thuyết 120 Python · ${ex.section || "Python"}`,
          run: () => b.openExercise("py", ex.id),
        });
      }
      for (const ex of cat.ct || []) {
        items.push({
          kind: "ct",
          icon: "help_outline",
          title: `Câu ${String(ex.id).padStart(3, "0")}: ${ex.title}`,
          sub: `Lý thuyết 100 CT UET · ${ex.section || "TDTT"}`,
          run: () => b.openExercise("ct", ex.id),
        });
      }
    }

    return items;
  }

  function navigateTab(tab) {
    setMobileSidebarOpen(false);
    if (window.UET_APP_BRIDGE && typeof window.UET_APP_BRIDGE.navigateToTab === "function") {
      window.UET_APP_BRIDGE.navigateToTab(tab);
    }
  }

  function navigateCoding(cat) {
    setMobileSidebarOpen(false);
    if (window.UET_APP_BRIDGE && typeof window.UET_APP_BRIDGE.navigateToCodingCategory === "function") {
      window.UET_APP_BRIDGE.navigateToCodingCategory(cat);
    }
  }

  function openRandomPyCodeExam() {
    setMobileSidebarOpen(false);
    if (window.UET_APP_BRIDGE && typeof window.UET_APP_BRIDGE.navigateToCodingCategory === "function") {
      window.UET_APP_BRIDGE.navigateToCodingCategory("python");
    }
    if (window.UET_CODING_UI && typeof window.UET_CODING_UI.openRandomPythonExam === "function") {
      window.UET_CODING_UI.openRandomPythonExam();
    }
  }

  function filterCmdItems(q) {
    const norm = normalizeText(q.trim());
    if (!norm) return cmdItemsCache.slice(0, 12);
    const matches = [];
    for (const it of cmdItemsCache) {
      const hay = normalizeText(it.title + " " + it.sub);
      if (hay.includes(norm)) {
        matches.push(it);
        if (matches.length >= 16) break;
      }
    }
    return matches;
  }

  function renderCmdPaletteList() {
    if (!cmdRoot) return;
    const listEl = cmdRoot.querySelector("#cmdPaletteList");
    if (!listEl) return;
    const items = filterCmdItems(cmdQuery);
    if (cmdActiveIdx >= items.length) cmdActiveIdx = 0;

    if (items.length === 0) {
      listEl.innerHTML = `<div class="cmd-empty">Không tìm thấy kết quả phù hợp cho "<strong>${escapeHtml(cmdQuery)}</strong>"</div>`;
      return;
    }

    listEl.innerHTML = items
      .map(
        (it, idx) => `
        <button type="button" class="cmd-item ${idx === cmdActiveIdx ? "is-selected" : ""}" data-cmd-idx="${idx}">
          <span class="cmd-item-icon kind-${it.kind}" aria-hidden="true">
            <span class="material-symbols-outlined">${it.icon}</span>
          </span>
          <span class="cmd-item-copy">
            <span class="cmd-item-title">${escapeHtml(it.title)}</span>
            <span class="cmd-item-sub">${escapeHtml(it.sub)}</span>
          </span>
          <span class="material-symbols-outlined cmd-item-enter" aria-hidden="true">subdirectory_arrow_left</span>
        </button>
      `
      )
      .join("");

    listEl.querySelectorAll("[data-cmd-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.getAttribute("data-cmd-idx"));
        const target = items[i];
        closeCmdPalette();
        if (target && typeof target.run === "function") target.run();
      });
    });
  }

  function openCmdPalette() {
    if (!cmdRoot || document.body.classList.contains("auth-locked")) return;
    cmdItemsCache = buildCommandItems();
    cmdQuery = "";
    cmdActiveIdx = 0;
    cmdOpen = true;
    cmdRoot.classList.remove("hidden");
    cmdRoot.innerHTML = `
      <div class="cmd-palette-card" role="document">
        <div class="cmd-input-row">
          <span class="material-symbols-outlined cmd-search-ico" aria-hidden="true">search</span>
          <input type="text" id="cmdPaletteInput" class="cmd-input" placeholder="Nhập số bài, chủ đề, đề thi hoặc thuật toán..." autocomplete="off" />
          <kbd class="cmd-esc">ESC</kbd>
        </div>
        <div id="cmdPaletteList" class="cmd-list"></div>
        <div class="cmd-footer">
          <span><kbd>↑</kbd><kbd>↓</kbd> Di chuyển</span>
          <span><kbd>Enter</kbd> Mở ngay</span>
          <span><kbd>Esc</kbd> Đóng</span>
        </div>
      </div>
    `;
    renderCmdPaletteList();
    const inp = cmdRoot.querySelector("#cmdPaletteInput");
    if (inp) {
      inp.focus();
      inp.addEventListener("input", () => {
        cmdQuery = inp.value;
        cmdActiveIdx = 0;
        renderCmdPaletteList();
      });
    }
  }

  function closeCmdPalette() {
    if (!cmdRoot) return;
    cmdOpen = false;
    cmdRoot.classList.add("hidden");
    cmdRoot.innerHTML = "";
  }

  // ==================== GLOBAL DELEGATED LISTENERS ====================
  document.addEventListener("click", (e) => {
    const layoutBtn = e.target.closest("[data-layout-mode]");
    if (layoutBtn) {
      applyListLayoutMode(layoutBtn.getAttribute("data-layout-mode"));
      return;
    }

    const navTabBtn = e.target.closest("[data-nav-tab]");
    if (navTabBtn) {
      navigateTab(navTabBtn.getAttribute("data-nav-tab"));
      return;
    }

    const navCodeLessonBtn = e.target.closest("[data-nav-coding-lesson]");
    if (navCodeLessonBtn) {
      setMobileSidebarOpen(false);
      const modKey = navCodeLessonBtn.getAttribute("data-nav-coding-lesson");
      if (
        modKey &&
        window.UET_APP_BRIDGE &&
        typeof window.UET_APP_BRIDGE.navigateToCodingLesson === "function"
      ) {
        window.UET_APP_BRIDGE.navigateToCodingLesson(modKey);
      }
      return;
    }

    const navCodeBtn = e.target.closest("[data-nav-coding]");
    if (navCodeBtn) {
      navigateCoding(navCodeBtn.getAttribute("data-nav-coding"));
      return;
    }

    if (e.target.closest("[data-start-py-code-exam]")) {
      openRandomPyCodeExam();
      return;
    }

    const acctCmd = e.target.closest("#homeWorkspace [data-acct-cmd]");
    if (acctCmd && acctCmd.getAttribute("data-acct-cmd") === "goto-profile") {
      navigateTab("profile");
      return;
    }

    if (e.target.closest("#cmdPaletteTrigger")) {
      openCmdPalette();
      return;
    }

    if (cmdOpen && e.target === cmdRoot) {
      closeCmdPalette();
    }
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      if (document.body.classList.contains("ide-active-mode")) return;
      if (document.body.classList.contains("auth-locked")) return;
      e.preventDefault();
      if (cmdOpen) closeCmdPalette();
      else openCmdPalette();
      return;
    }

    if (e.key === "Escape") {
      if (cmdOpen) {
        e.preventDefault();
        closeCmdPalette();
        return;
      }
      if (document.body.classList.contains("sidebar-mobile-open")) {
        setMobileSidebarOpen(false);
      }
      return;
    }

    if (!cmdOpen) return;
    const items = filterCmdItems(cmdQuery);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      cmdActiveIdx = items.length ? (cmdActiveIdx + 1) % items.length : 0;
      renderCmdPaletteList();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      cmdActiveIdx = items.length ? (cmdActiveIdx - 1 + items.length) % items.length : 0;
      renderCmdPaletteList();
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = items[cmdActiveIdx];
      closeCmdPalette();
      if (target && typeof target.run === "function") target.run();
    }
  });

  initSidebarState();
  initSidebarHoverBubble();
  applyListLayoutMode(getListLayoutMode());

  window.UET_MENU_SHELL = {
    renderBentoHome,
    syncNavigationChrome,
    applyListLayoutMode,
    getListLayoutMode,
    openCmdPalette,
    closeCmdPalette,
  };
})();
