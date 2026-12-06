(function () {
  "use strict";

  const STORAGE_KEY = "py_practice_progress_v1";
  const PREF_NEW_TAB_KEY = "py_practice_open_new_tab_v1";
  const OPEN_TABS_KEY = "py_practice_open_tabs_v1";

  const exercises = window.EXERCISES || [];
  const exerciseMap = new Map(exercises.map((ex) => [ex.id, ex]));
  const LETTERS = ["A", "B", "C", "D"];

  // Trạng thái lưu trữ: { [id]: { completed: boolean, validSubmissions: number, completedAt?: number } }
  let progress = loadProgress();
  let openTabs = loadOpenTabs(); // Danh sách ID bài tập đang mở trên thanh tab
  let activeTab = "list"; // "list" hoặc số ID bài tập

  // Trạng thái phiên làm bài tạm thời cho từng bài (lựa chọn đang chọn, báo sai tạm thời, ẩn/hiện đáp án sau khi xong)
  const sessionState = {};

  // Bộ lọc danh sách
  let filterStatus = "all"; // all | todo | done
  let filterSection = "all";
  let searchQuery = "";

  // Kênh đồng bộ thời gian thực giữa nhiều tab trình duyệt
  const syncChannel =
    typeof BroadcastChannel !== "undefined"
      ? new BroadcastChannel("py_practice_sync")
      : null;

  // DOM Elements
  const statCompletedEl = document.getElementById("statCompleted");
  const statSubmissionsEl = document.getElementById("statSubmissions");
  const progressPercentEl = document.getElementById("progressPercent");
  const progressBarFillEl = document.getElementById("progressBarFill");
  const progressBarTrackEl = document.getElementById("progressBarTrack");
  const tabBarEl = document.getElementById("tabBar");
  const listViewEl = document.getElementById("listView");
  const exerciseViewEl = document.getElementById("exerciseView");
  const exerciseListEl = document.getElementById("exerciseList");
  const exerciseWorkspaceEl = document.getElementById("exerciseWorkspace");
  const listMetaEl = document.getElementById("listMeta");
  const searchInputEl = document.getElementById("searchInput");
  const sectionSelectEl = document.getElementById("sectionSelect");
  const newBrowserTabToggleEl = document.getElementById("newBrowserTabToggle");
  const resetAllBtnEl = document.getElementById("resetAllBtn");

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      if (syncChannel) {
        syncChannel.postMessage({ type: "PROGRESS_UPDATED" });
      }
    } catch (_) {}
  }

  function loadOpenTabs() {
    try {
      const raw = sessionStorage.getItem(OPEN_TABS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed)
        ? parsed.filter((id) => exerciseMap.has(id))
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

  function getItemProgress(id) {
    return progress[id] || { completed: false, validSubmissions: 0 };
  }

  function getSession(id) {
    if (!sessionState[id]) {
      const itemProg = getItemProgress(id);
      sessionState[id] = {
        selectedIndex: itemProg.completed
          ? exerciseMap.get(id).correctIndex
          : null,
        feedback: null, // { type: 'wrong' | 'correct', message: string, wrongIndex?: number }
        showAnswer: itemProg.completed,
      };
    }
    return sessionState[id];
  }

  function formatNum(id) {
    return String(id).padStart(3, "0");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // ==================== ĐỒNG BỘ URL (?bai=ID) ====================
  function initFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const baiParam = Number(params.get("bai"));
    if (baiParam && exerciseMap.has(baiParam)) {
      if (!openTabs.includes(baiParam)) {
        openTabs.push(baiParam);
        saveOpenTabs();
      }
      activeTab = baiParam;
    } else {
      activeTab = "list";
    }

    try {
      newBrowserTabToggleEl.checked =
        localStorage.getItem(PREF_NEW_TAB_KEY) === "1";
    } catch (_) {}
  }

  function syncUrl(replace) {
    const url = new URL(window.location.href);
    if (activeTab === "list") {
      url.searchParams.delete("bai");
      document.title = "Luyện Bài Tập Python — 120 Bài Tập Chọn Lọc";
    } else {
      const ex = exerciseMap.get(activeTab);
      url.searchParams.set("bai", String(activeTab));
      if (ex) {
        document.title = `Bài ${formatNum(ex.id)}: ${ex.title} — Luyện Tập Python`;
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

  // ==================== RENDER THỐNG KÊ & TIẾN ĐỘ ====================
  function renderStats() {
    let completedCount = 0;
    let totalValidSubmissions = 0;

    for (const ex of exercises) {
      const p = getItemProgress(ex.id);
      if (p.completed) completedCount++;
      totalValidSubmissions += p.validSubmissions || 0;
    }

    const total = exercises.length;
    const pct = total > 0 ? Math.round((completedCount / total) * 100) : 0;

    statCompletedEl.textContent = `${completedCount}/${total}`;
    statSubmissionsEl.textContent = String(totalValidSubmissions);
    progressPercentEl.textContent = `${pct}%`;
    progressBarFillEl.style.width = `${pct}%`;
    progressBarTrackEl.setAttribute("aria-valuenow", String(completedCount));
  }

  // ==================== RENDER THANH TAB ====================
  function renderTabBar() {
    let completedCount = 0;
    for (const ex of exercises) {
      if (getItemProgress(ex.id).completed) completedCount++;
    }

    let html = `
      <button type="button" class="tab-item ${activeTab === "list" ? "active" : ""}" data-tab="list">
        <span>📋</span>
        <span class="tab-label">Danh sách bài tập (${completedCount}/${exercises.length})</span>
      </button>
    `;

    for (const id of openTabs) {
      const ex = exerciseMap.get(id);
      if (!ex) continue;
      const done = getItemProgress(id).completed;
      const isActive = activeTab === id;
      html += `
        <div class="tab-item ${isActive ? "active" : ""} ${done ? "completed-tab" : ""}" data-tab="${id}" role="button" tabindex="0">
          <span class="tab-mini-check" aria-hidden="true">${done ? "✓" : ""}</span>
          <span class="tab-label">Bài ${formatNum(id)}: ${escapeHtml(ex.title)}</span>
          <button type="button" class="tab-close" data-close-tab="${id}" title="Đóng tab bài này" aria-label="Đóng Bài ${id}">×</button>
        </div>
      `;
    }

    tabBarEl.innerHTML = html;
  }

  // ==================== RENDER DANH SÁCH BÀI TẬP ====================
  function getFilteredExercises() {
    const q = searchQuery.trim().toLowerCase();
    return exercises.filter((ex) => {
      const done = getItemProgress(ex.id).completed;
      if (filterStatus === "todo" && done) return false;
      if (filterStatus === "done" && !done) return false;

      if (filterSection === "part1" && ex.part !== 1) return false;
      if (filterSection === "part2" && ex.part !== 2) return false;
      if (
        filterSection !== "all" &&
        filterSection !== "part1" &&
        filterSection !== "part2" &&
        ex.section !== filterSection
      ) {
        return false;
      }

      if (q) {
        const numStr = `bài ${ex.id} bai ${ex.id} ${formatNum(ex.id)}`;
        const hay = `${numStr} ${ex.title} ${ex.section}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });
  }

  function renderList() {
    const filtered = getFilteredExercises();
    listMetaEl.textContent = `Hiển thị ${filtered.length} / ${exercises.length} bài tập`;

    if (filtered.length === 0) {
      exerciseListEl.innerHTML = `
        <div class="empty-state">
          Không tìm thấy bài tập nào khớp với bộ lọc hiện tại.
        </div>
      `;
      return;
    }

    const rowsHtml = filtered
      .map((ex) => {
        const p = getItemProgress(ex.id);
        const done = p.completed;
        const subs = p.validSubmissions || 0;
        const href = `?bai=${ex.id}`;

        return `
          <div class="exercise-row ${done ? "is-completed" : ""}" data-open-id="${ex.id}" role="listitem" tabindex="0">
            <div class="row-left">
              <span class="status-checkbox ${done ? "checked" : ""}" title="${done ? "Đã hoàn thành" : "Chưa hoàn thành"}" aria-hidden="true">
                <svg viewBox="0 0 20 20" fill="none">
                  <path d="M4.5 10.5L8.25 14.25L15.5 6.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </span>
              <span class="exercise-num">Bài ${formatNum(ex.id)}</span>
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

    exerciseListEl.innerHTML = rowsHtml;
  }

  // ==================== RENDER BÀI TẬP TRONG TAB ====================
  function renderExerciseWorkspace(id) {
    const ex = exerciseMap.get(id);
    if (!ex) return;

    const p = getItemProgress(id);
    const sess = getSession(id);
    const done = p.completed;
    const subs = p.validSubmissions || 0;

    const prevId = id > 1 ? id - 1 : null;
    const nextId = id < exercises.length ? id + 1 : null;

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

    // QUY TẮC NGHIÊM NGẶT: Chỉ khi bài tập ĐÃ HOÀN THÀNH (done === true) mới render đáp án & lời giải vào DOM!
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
          <button type="button" class="btn-back-list" id="backToListBtn">
            ← Quay lại danh sách bài tập
          </button>
          <div class="nav-arrows">
            <button type="button" class="btn-nav" data-goto-id="${prevId || ""}" ${!prevId ? "disabled" : ""}>
              ← Bài trước
            </button>
            <button type="button" class="btn-nav" data-goto-id="${nextId || ""}" ${!nextId ? "disabled" : ""}>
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
                  <span class="exercise-num">Bài ${formatNum(ex.id)} / ${exercises.length}</span>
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
                <span>Bài ${formatNum(ex.id)}</span>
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
              done && nextId
                ? `
              <button type="button" class="btn-next-green" data-goto-id="${nextId}">
                Sang Bài ${formatNum(nextId)} →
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

  // ==================== ĐIỀU HƯỚNG & HÀNH ĐỘNG ====================
  function renderAll() {
    renderStats();
    renderTabBar();

    if (activeTab === "list") {
      listViewEl.classList.remove("hidden");
      exerciseViewEl.classList.add("hidden");
      renderList();
    } else {
      listViewEl.classList.add("hidden");
      exerciseViewEl.classList.remove("hidden");
      renderExerciseWorkspace(activeTab);
    }
  }

  function openExerciseTab(id, pushHistory = true) {
    if (!exerciseMap.has(id)) return;
    if (!openTabs.includes(id)) {
      openTabs.push(id);
      saveOpenTabs();
    }
    activeTab = id;
    if (pushHistory) syncUrl(false);
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeExerciseTab(id) {
    const idx = openTabs.indexOf(id);
    if (idx === -1) return;
    openTabs.splice(idx, 1);
    saveOpenTabs();

    if (activeTab === id) {
      if (openTabs.length > 0) {
        activeTab = openTabs[Math.max(0, idx - 1)];
      } else {
        activeTab = "list";
      }
      syncUrl(false);
    }
    renderAll();
  }

  function handleSubmit(id) {
    const ex = exerciseMap.get(id);
    if (!ex) return;
    const sess = getSession(id);
    if (sess.selectedIndex === null) return;

    const currentProg = getItemProgress(id);

    if (sess.selectedIndex !== ex.correctIndex) {
      // LÀM SAI: KHÔNG tính là một lần nộp bài, KHÔNG mở khóa đáp án
      sess.feedback = {
        type: "wrong",
        wrongIndex: sess.selectedIndex,
        message: `<strong>Chưa chính xác!</strong> Phương án <strong>${LETTERS[sess.selectedIndex]}</strong> chưa đúng. Lần nộp sai này <strong>không bị tính</strong> vào số lần nộp bài (hiện tại: ${currentProg.validSubmissions || 0}). Hãy thử suy nghĩ và chọn lại nhé!`,
      };
      renderExerciseWorkspace(id);
      return;
    }

    // LÀM ĐÚNG: Tính +1 lượt nộp hợp lệ, đánh dấu ô tích xanh hoàn thành, mở khóa đáp án
    const nextSubs = (currentProg.validSubmissions || 0) + 1;
    progress[id] = {
      completed: true,
      validSubmissions: nextSubs,
      completedAt: Date.now(),
    };
    saveProgress();

    sess.showAnswer = true;
    sess.feedback = {
      type: "correct",
      message: `<strong>Chính xác! 🎉</strong> Bài ${formatNum(id)} đã được đánh dấu <strong>hoàn thành (ô tích xanh)</strong>. Đã ghi nhận 1 lần nộp bài hợp lệ và mở khóa đáp án bên dưới.`,
    };

    renderAll();
  }

  // ==================== EVENT LISTENERS ====================
  // Bấm trên thanh Tab Bar
  tabBarEl.addEventListener("click", (e) => {
    const closeBtn = e.target.closest("[data-close-tab]");
    if (closeBtn) {
      e.stopPropagation();
      const closeId = Number(closeBtn.getAttribute("data-close-tab"));
      closeExerciseTab(closeId);
      return;
    }

    const tabBtn = e.target.closest("[data-tab]");
    if (!tabBtn) return;
    const raw = tabBtn.getAttribute("data-tab");
    activeTab = raw === "list" ? "list" : Number(raw);
    syncUrl(false);
    renderAll();
  });

  // Bấm vào dòng tiêu đề bài tập trong danh sách
  exerciseListEl.addEventListener("click", (e) => {
    if (e.target.closest("[data-new-tab-link]")) {
      return; // Cho phép thẻ <a target="_blank"> mở tab trình duyệt mới bình thường
    }
    const row = e.target.closest("[data-open-id]");
    if (!row) return;
    const id = Number(row.getAttribute("data-open-id"));

    // Nếu người dùng bật chế độ mở tab trình duyệt mới hoặc giữ Ctrl / Cmd
    if (newBrowserTabToggleEl.checked || e.ctrlKey || e.metaKey) {
      window.open(`?bai=${id}`, "_blank", "noopener");
      return;
    }

    openExerciseTab(id, true);
  });

  exerciseListEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const row = e.target.closest("[data-open-id]");
      if (row && !e.target.closest("[data-new-tab-link]")) {
        e.preventDefault();
        openExerciseTab(Number(row.getAttribute("data-open-id")), true);
      }
    }
  });

  // Tương tác bên trong vùng làm bài tập
  exerciseWorkspaceEl.addEventListener("click", (e) => {
    if (activeTab === "list") return;
    const id = activeTab;
    const sess = getSession(id);

    const optBtn = e.target.closest("[data-select-opt]");
    if (optBtn) {
      sess.selectedIndex = Number(optBtn.getAttribute("data-select-opt"));
      // Xóa trạng thái báo đỏ cũ khi người dùng đổi lựa chọn
      if (sess.feedback && sess.feedback.type === "wrong") {
        sess.feedback = null;
      }
      renderExerciseWorkspace(id);
      return;
    }

    if (e.target.closest("#submitAnswerBtn")) {
      handleSubmit(id);
      return;
    }

    if (e.target.closest("#toggleAnswerBtn")) {
      if (getItemProgress(id).completed) {
        sess.showAnswer = !sess.showAnswer;
        renderExerciseWorkspace(id);
      }
      return;
    }

    if (e.target.closest("#backToListBtn")) {
      activeTab = "list";
      syncUrl(false);
      renderAll();
      return;
    }

    const gotoBtn = e.target.closest("[data-goto-id]");
    if (gotoBtn) {
      const targetId = Number(gotoBtn.getAttribute("data-goto-id"));
      if (targetId && exerciseMap.has(targetId)) {
        openExerciseTab(targetId, true);
      }
    }
  });

  // Phím tắt tiện lợi khi đang mở bài tập: 1-4 hoặc A-D để chọn, Enter để nộp
  document.addEventListener("keydown", (e) => {
    if (activeTab === "list") return;
    if (
      e.target.tagName === "INPUT" ||
      e.target.tagName === "TEXTAREA" ||
      e.target.tagName === "SELECT"
    ) {
      return;
    }

    const id = activeTab;
    const sess = getSession(id);
    const key = e.key.toUpperCase();

    const keyMap = { "1": 0, A: 0, "2": 1, B: 1, "3": 2, C: 2, "4": 3, D: 3 };
    if (Object.prototype.hasOwnProperty.call(keyMap, key)) {
      sess.selectedIndex = keyMap[key];
      if (sess.feedback && sess.feedback.type === "wrong") {
        sess.feedback = null;
      }
      renderExerciseWorkspace(id);
    } else if (e.key === "Enter" && sess.selectedIndex !== null) {
      // Tránh kích hoạt kép nếu đang focus vào một button khác
      if (e.target.tagName !== "BUTTON") {
        e.preventDefault();
        handleSubmit(id);
      }
    }
  });

  // Tìm kiếm & Bộ lọc
  searchInputEl.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    if (activeTab === "list") renderList();
  });

  document.querySelectorAll(".filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document
        .querySelectorAll(".filter-chip")
        .forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      filterStatus = chip.getAttribute("data-status") || "all";
      if (activeTab === "list") renderList();
    });
  });

  sectionSelectEl.addEventListener("change", (e) => {
    filterSection = e.target.value;
    if (activeTab === "list") renderList();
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
    const ok = window.confirm(
      "Bạn có chắc muốn đặt lại toàn bộ tiến độ (xóa dấu tích xanh và khóa lại tất cả đáp án)?"
    );
    if (!ok) return;
    progress = {};
    for (const k of Object.keys(sessionState)) {
      delete sessionState[k];
    }
    saveProgress();
    renderAll();
  });

  // Đồng bộ tự động khi làm xong ở một tab trình duyệt khác
  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEY) {
      progress = loadProgress();
      renderAll();
    }
  });

  if (syncChannel) {
    syncChannel.addEventListener("message", (e) => {
      if (e.data && e.data.type === "PROGRESS_UPDATED") {
        progress = loadProgress();
        renderAll();
      }
    });
  }

  window.addEventListener("popstate", () => {
    initFromUrl();
    renderAll();
  });

  // Khởi động
  initFromUrl();
  syncUrl(true);
  renderAll();
})();
