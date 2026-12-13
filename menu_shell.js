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
      nextExercise,
      progress,
    } = ctx;

    const firstName = escapeHtml(
      ((user && (user.name || user.email)) || "Bạn").trim()
    );
    const pyPct = Math.round((pyDone / Math.max(1, pyTotal)) * 100);
    const ctPct = Math.round((ctDone / Math.max(1, ctTotal)) * 100);
    const codePct = Math.round((codeDone / Math.max(1, codeTotal)) * 100);
    const grandDone = pyDone + ctDone + codeDone;
    const grandTotal = pyTotal + ctTotal + codeTotal;

    const act = computeMiniActivity(progress);

    const nextCtaLabel = nextExercise
      ? `Tiếp tục ${nextExercise.label}`
      : "Mở kho 120 Bài Python";
    const nextCtaSub = nextExercise
      ? nextExercise.title
      : "Bạn đã hoàn thành hết — ôn tập thêm đề thi thử nhé!";

    const miniCellsHtml = act.last14
      .map(
        (c) =>
          `<span class="bento-mini-cell lvl-${c.lvl}${c.isToday ? " is-today" : ""}" title="${c.cnt} lượt nộp · ${c.key}"></span>`
      )
      .join("");

    containerEl.innerHTML = `
      <div class="bento-home-shell">
        <!-- ROW 1: HERO CONTINUE + MINI STREAK WIDGET -->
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
              <span>Giáng Sinh An Lành · Mùa Thi UET</span>
            </div>

            <h1 class="bento-hero-title">Chào ${firstName}, sẵn sàng chinh phục mục tiêu hôm nay?</h1>
            <p class="bento-hero-sub">
              Đã hoàn thành <strong>${grandDone}/${grandTotal}</strong> bài tập · <strong>${totalSubmissions}</strong> lượt nộp hợp lệ · <strong>${examsCount}</strong> đề thi đã làm.
            </p>

            <div class="bento-continue-box">
              <div class="bento-continue-info">
                <span class="bento-continue-eyebrow">Gợi ý học tiếp</span>
                <div class="bento-continue-title">${escapeHtml(nextCtaSub)}</div>
              </div>
              <div class="bento-hero-actions">
                <button type="button" class="btn-bento-primary" data-bento-continue>
                  <span class="material-symbols-outlined" aria-hidden="true">play_arrow</span>
                  <span>${escapeHtml(nextCtaLabel)}</span>
                </button>
                <button type="button" class="btn-bento-secondary" data-nav-coding="python">
                  <span class="material-symbols-outlined" aria-hidden="true">terminal</span>
                  <span>Phòng Viết Code</span>
                </button>
              </div>
            </div>
          </section>

          <section class="bento-card bento-streak-card">
            <div class="bento-card-head">
              <span class="bento-eyebrow">Nhịp độ học tập</span>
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
              <span>Mở Hồ sơ &amp; Heatmap 1 năm</span>
              <span class="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
            </button>
          </section>
        </div>

        <!-- ROW 2: 3 TRACK PROGRESS BENTO CARDS -->
        <div class="bento-row-tracks">
          <button type="button" class="bento-card bento-track-card track-py" data-nav-tab="list">
            <div class="bento-track-top">
              <span class="bento-track-icon"><span class="material-symbols-outlined" aria-hidden="true">menu_book</span></span>
              <span class="bento-track-pct">${pyPct}%</span>
            </div>
            <div class="bento-track-title">120 Bài Python</div>
            <div class="bento-track-desc">Trace code, Hardcore &amp; Lỗi hệ thống</div>
            <div class="bento-track-foot">
              <div class="bento-bar-track"><div class="bento-bar-fill" style="width:${pyPct}%"></div></div>
              <span class="bento-track-count"><strong>${pyDone}</strong> / ${pyTotal} bài</span>
            </div>
          </button>

          <button type="button" class="bento-card bento-track-card track-ct" data-nav-tab="ct-list">
            <div class="bento-track-top">
              <span class="bento-track-icon"><span class="material-symbols-outlined" aria-hidden="true">psychology</span></span>
              <span class="bento-track-pct">${ctPct}%</span>
            </div>
            <div class="bento-track-title">100 Câu CT UET</div>
            <div class="bento-track-desc">Tư duy Tính toán &amp; Ôn tập trắc nghiệm</div>
            <div class="bento-track-foot">
              <div class="bento-bar-track"><div class="bento-bar-fill" style="width:${ctPct}%"></div></div>
              <span class="bento-track-count"><strong>${ctDone}</strong> / ${ctTotal} câu</span>
            </div>
          </button>

          <button type="button" class="bento-card bento-track-card track-code" data-nav-coding="python">
            <div class="bento-track-top">
              <span class="bento-track-icon"><span class="material-symbols-outlined" aria-hidden="true">terminal</span></span>
              <span class="bento-track-pct">${codePct}%</span>
            </div>
            <div class="bento-track-title">Viết Code &amp; Thuật Toán</div>
            <div class="bento-track-desc">VS Code IDE chấm test tự động Python</div>
            <div class="bento-track-foot">
              <div class="bento-bar-track"><div class="bento-bar-fill" style="width:${codePct}%"></div></div>
              <span class="bento-track-count"><strong>${codeDone}</strong> / ${codeTotal} bài</span>
            </div>
          </button>
        </div>

        <!-- ROW 3: EXAM ROOM SHORTCUTS + CODING ROADMAP SHORTCUTS -->
        <div class="bento-row-shortcuts">
          <section class="bento-card bento-shortcut-card">
            <div class="bento-card-head">
              <h2 class="bento-sec-title">
                <span class="material-symbols-outlined" aria-hidden="true">fact_check</span>
                <span>Phòng Thi Thử &amp; Đề Ôn UET</span>
              </h2>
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
          </section>

          <section class="bento-card bento-shortcut-card">
            <div class="bento-card-head">
              <h2 class="bento-sec-title">
                <span class="material-symbols-outlined" aria-hidden="true">hub</span>
                <span>Lộ Trình Viết Code &amp; Giải Thuật</span>
              </h2>
              <span class="bento-eyebrow">VS Code IDE</span>
            </div>
            <div class="bento-code-grid">
              <button type="button" class="bento-code-tile" data-nav-coding="python">
                <span class="material-symbols-outlined" aria-hidden="true">code</span>
                <div>
                  <strong>Lập trình Python</strong>
                  <span>10 bài học từ cơ bản → OOP</span>
                </div>
              </button>
              <button type="button" class="bento-code-tile" data-nav-coding="algorithm">
                <span class="material-symbols-outlined" aria-hidden="true">account_tree</span>
                <div>
                  <strong>Roadmap Thuật Toán</strong>
                  <span>Binary Search, DP, Graph, Tree</span>
                </div>
              </button>
              <button type="button" class="bento-code-tile" data-nav-coding="exam">
                <span class="material-symbols-outlined" aria-hidden="true">assignment_turned_in</span>
                <div>
                  <strong>Đề Lập Trình</strong>
                  <span>Thực hành đề thi chấm test</span>
                </div>
              </button>
              <button type="button" class="bento-code-tile" data-nav-coding="lc75">
                <span class="material-symbols-outlined" aria-hidden="true">bolt</span>
                <div>
                  <strong>LeetCode 75</strong>
                  <span>75 bài phỏng vấn kinh điển</span>
                </div>
              </button>
            </div>
          </section>
        </div>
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
      { kind: "nav", icon: "space_dashboard", title: "Tổng quan (Bento Home)", sub: "Màn hình chính & tiến độ nhanh", run: () => navigateTab("home") },
      { kind: "nav", icon: "emoji_events", title: "Hồ sơ & Thành tựu (Heatmap LeetCode)", sub: "Biểu đồ nhiệt 1 năm & huy hiệu tháng", run: () => navigateTab("profile") },
      { kind: "nav", icon: "menu_book", title: "120 Bài Tập Python", sub: "Trắc nghiệm Hardcore & Trace Code", run: () => navigateTab("list") },
      { kind: "nav", icon: "psychology", title: "100 Câu Tư Duy Tính Toán UET", sub: "Ngân hàng câu hỏi lý thuyết & ứng dụng", run: () => navigateTab("ct-list") },
      { kind: "exam", icon: "description", title: "Đề Thi Giữa Kỳ UET (100đ)", sub: "Phòng thi thử 60 phút", run: () => navigateTab("gk-midterm") },
      { kind: "exam", icon: "fact_check", title: "Đề Thi Thử Tổng Hợp (100đ)", sub: "Trắc nghiệm + Tự luận", run: () => navigateTab("mock-synth") },
      { kind: "exam", icon: "school", title: "Đề Kiểm Tra CK File 1 (20 câu)", sub: "Đề thi cuối kỳ trắc nghiệm", run: () => navigateTab("ck-exam") },
      { kind: "exam", icon: "auto_stories", title: "Đề Ôn Tập 50 Câu TDTT", sub: "Ôn thi cuối kỳ 50 câu", run: () => navigateTab("ck3-exam") },
      { kind: "exam", icon: "quiz", title: "Bộ 100 Câu TDTT Nâng Cao", sub: "100 câu trắc nghiệm tổng hợp", run: () => navigateTab("tdtt100-exam") },
      { kind: "exam", icon: "shuffle", title: "Thi Ngẫu Nhiên 20 Câu", sub: "Đề trộn ngẫu nhiên luyện phản xạ", run: () => navigateTab("exam") },
      { kind: "code", icon: "terminal", title: "Viết Code · Lập trình Python", sub: "10 bài thực hành VS Code IDE", run: () => navigateCoding("python") },
      { kind: "code", icon: "hub", title: "Viết Code · Roadmap Thuật Toán", sub: "Binary Search, DP, Graph, Tree, Greedy", run: () => navigateCoding("algorithm") },
      { kind: "code", icon: "assignment_turned_in", title: "Viết Code · Đề Lập Trình", sub: "Đề kiểm tra thực hành chấm test", run: () => navigateCoding("exam") },
      { kind: "code", icon: "bolt", title: "Viết Code · LeetCode 75", sub: "75 bài lập trình phỏng vấn", run: () => navigateCoding("lc75") },
      { kind: "exam", icon: "timer", title: "Thi thử Code Python ngẫu nhiên (5 câu · 60 phút)", sub: "Random 5 bài Python chấm test tự động thang 100 điểm", run: () => openRandomPyCodeExam() },
    ];

    const b = window.UET_APP_BRIDGE;
    if (b && typeof b.getSearchCatalog === "function") {
      const cat = b.getSearchCatalog();
      for (const ex of cat.py || []) {
        items.push({
          kind: "py",
          icon: "code_blocks",
          title: `Bài ${String(ex.id).padStart(3, "0")}: ${ex.title}`,
          sub: `120 Python · ${ex.section || "Python"}`,
          run: () => b.openExercise("py", ex.id),
        });
      }
      for (const ex of cat.ct || []) {
        items.push({
          kind: "ct",
          icon: "help_outline",
          title: `Câu ${String(ex.id).padStart(3, "0")}: ${ex.title}`,
          sub: `100 CT UET · ${ex.section || "TDTT"}`,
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
