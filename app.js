(function () {
  "use strict";

  const STORAGE_KEY = "py_practice_progress_v1";
  const EXAM_HISTORY_KEY = "py_practice_exam_history_v1";
  const PREF_NEW_TAB_KEY = "py_practice_open_new_tab_v1";
  const OPEN_TABS_KEY = "py_practice_open_tabs_v1";
  const EXAM_QUESTION_COUNT = 20;

  const exercises = window.EXERCISES || [];
  const exerciseMap = new Map(exercises.map((ex) => [ex.id, ex]));
  const LETTERS = ["A", "B", "C", "D"];

  // Trạng thái lưu trữ tiến độ luyện tập: { [id]: { completed, validSubmissions, completedAt } }
  let progress = loadProgress();
  // Lịch sử kiểm tra 20 câu: Array<{ id, timestamp, poolLabel, durationSec, total, correct, score10, items }>
  let examHistory = loadExamHistory();
  let openTabs = loadOpenTabs(); // Danh sách ID bài tập đang mở trên thanh tab
  let activeTab = "list"; // "list" | "exam" | number (ID bài tập)

  // Trạng thái phiên làm bài tạm thời cho từng bài tập đơn lẻ
  const sessionState = {};

  // Trạng thái chế độ Kiểm tra 20 câu
  let examPool = "all"; // all | part1 | part2 | todo
  let activeExam = null; // { poolLabel, startedAt, questionIds, answers }
  let examTimerId = null;
  let reviewRecordId = null;
  let reviewFilter = "all"; // all | wrong | correct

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
  const examViewEl = document.getElementById("examView");
  const exerciseListEl = document.getElementById("exerciseList");
  const exerciseWorkspaceEl = document.getElementById("exerciseWorkspace");
  const examWorkspaceEl = document.getElementById("examWorkspace");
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

  function loadExamHistory() {
    try {
      const raw = localStorage.getItem(EXAM_HISTORY_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveExamHistory() {
    try {
      localStorage.setItem(EXAM_HISTORY_KEY, JSON.stringify(examHistory));
      if (syncChannel) {
        syncChannel.postMessage({ type: "EXAM_HISTORY_UPDATED" });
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
        feedback: null,
        showAnswer: itemProg.completed,
      };
    }
    return sessionState[id];
  }

  function formatNum(id) {
    return String(id).padStart(3, "0");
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

  // ==================== ĐỒNG BỘ URL (?bai=ID | ?tab=exam) ====================
  function initFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const baiParam = Number(params.get("bai"));
    const tabParam = params.get("tab");

    if (tabParam === "exam") {
      activeTab = "exam";
    } else if (baiParam && exerciseMap.has(baiParam)) {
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
    url.searchParams.delete("bai");
    url.searchParams.delete("tab");

    if (activeTab === "list") {
      document.title = "Luyện Bài Tập Python — 120 Bài Tập Chọn Lọc";
    } else if (activeTab === "exam") {
      url.searchParams.set("tab", "exam");
      document.title = "Kiểm Tra 20 Câu — Luyện Tập Python";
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

    const examBadge = activeExam
      ? " (Đang làm)"
      : examHistory.length > 0
      ? ` (${examHistory.length})`
      : "";

    let html = `
      <button type="button" class="tab-item ${activeTab === "list" ? "active" : ""}" data-tab="list">
        <span>📋</span>
        <span class="tab-label">Danh sách bài tập (${completedCount}/${exercises.length})</span>
      </button>
      <button type="button" class="tab-item ${activeTab === "exam" ? "active" : ""}" data-tab="exam">
        <span>📝</span>
        <span class="tab-label">Kiểm tra 20 câu${examBadge}</span>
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

  // ==================== RENDER BÀI TẬP ĐƠN LẺ TRONG TAB ====================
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

  // ==================== CHẾ ĐỘ KIỂM TRA 20 CÂU & LỊCH SỬ ====================
  function startExamTimer() {
    stopExamTimer();
    examTimerId = window.setInterval(() => {
      if (!activeExam) {
        stopExamTimer();
        return;
      }
      const el = document.getElementById("examTimerText");
      if (el) {
        const sec = Math.floor((Date.now() - activeExam.startedAt) / 1000);
        el.textContent = `⏱ ${formatDuration(sec)}`;
      }
    }, 1000);
  }

  function stopExamTimer() {
    if (examTimerId !== null) {
      window.clearInterval(examTimerId);
      examTimerId = null;
    }
  }

  function pickRandomExamQuestions(pool) {
    let candidates = [];
    let poolLabel = "Tất cả 120 bài";

    if (pool === "part1") {
      candidates = exercises.filter((ex) => ex.part === 1);
      poolLabel = "Phần 1: Python Hardcore (1–100)";
    } else if (pool === "part2") {
      candidates = exercises.filter((ex) => ex.part === 2);
      poolLabel = "Phần 2: Code & Lỗi Hệ Thống (101–120)";
    } else if (pool === "todo") {
      poolLabel = "Ưu tiên bài chưa hoàn thành";
      const unfinished = shuffleArray(
        exercises.filter((ex) => !getItemProgress(ex.id).completed)
      );
      if (unfinished.length >= EXAM_QUESTION_COUNT) {
        return {
          poolLabel,
          questionIds: unfinished.slice(0, EXAM_QUESTION_COUNT).map((e) => e.id),
        };
      }
      const finished = shuffleArray(
        exercises.filter((ex) => getItemProgress(ex.id).completed)
      );
      const combined = unfinished.concat(finished).slice(0, EXAM_QUESTION_COUNT);
      return {
        poolLabel,
        questionIds: combined.map((e) => e.id),
      };
    } else {
      candidates = exercises;
      poolLabel = "Tất cả 120 bài";
    }

    const picked = shuffleArray(candidates)
      .slice(0, Math.min(EXAM_QUESTION_COUNT, candidates.length))
      .map((e) => e.id);

    return { poolLabel, questionIds: picked };
  }

  function startNewExam() {
    const { poolLabel, questionIds } = pickRandomExamQuestions(examPool);
    activeExam = {
      poolLabel,
      startedAt: Date.now(),
      questionIds,
      answers: {},
    };
    reviewRecordId = null;
    startExamTimer();
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function submitActiveExam() {
    if (!activeExam) return;
    const total = activeExam.questionIds.length;
    const answeredCount = Object.keys(activeExam.answers).length;
    const unanswered = total - answeredCount;

    if (unanswered > 0) {
      const ok = window.confirm(
        `Bạn còn ${unanswered}/${total} câu chưa chọn đáp án. Bạn có chắc muốn nộp bài và chấm điểm ngay không?`
      );
      if (!ok) return;
    }

    let correct = 0;
    const items = activeExam.questionIds.map((qId) => {
      const ex = exerciseMap.get(qId);
      const sel = Object.prototype.hasOwnProperty.call(activeExam.answers, qId)
        ? activeExam.answers[qId]
        : null;
      if (ex && sel === ex.correctIndex) {
        correct++;
      }
      return {
        exerciseId: qId,
        selectedIndex: sel,
        correctIndex: ex ? ex.correctIndex : 0,
      };
    });

    const durationSec = Math.max(
      1,
      Math.floor((Date.now() - activeExam.startedAt) / 1000)
    );
    const score10 = Math.round((correct / total) * 100) / 10;

    const record = {
      id: `exam_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      timestamp: Date.now(),
      poolLabel: activeExam.poolLabel,
      durationSec,
      total,
      correct,
      score10,
      items,
    };

    examHistory.unshift(record);
    saveExamHistory();

    stopExamTimer();
    activeExam = null;
    reviewRecordId = record.id;
    reviewFilter = "all";

    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelActiveExam() {
    if (!activeExam) return;
    const ok = window.confirm(
      "Bạn có chắc muốn hủy bài kiểm tra đang làm? Bài này sẽ không được chấm điểm hoặc lưu vào lịch sử."
    );
    if (!ok) return;
    stopExamTimer();
    activeExam = null;
    renderAll();
  }

  function renderExamLobby() {
    const count = examHistory.length;
    let avgScore = 0;
    let bestScore = 0;
    if (count > 0) {
      let sum = 0;
      for (const rec of examHistory) {
        sum += rec.score10;
        if (rec.score10 > bestScore) bestScore = rec.score10;
      }
      avgScore = Math.round((sum / count) * 10) / 10;
    }

    const historyRowsHtml =
      count === 0
        ? `
          <div class="empty-state">
            Chưa có lịch sử kiểm tra nào. Hãy bấm <strong>"Bắt đầu kiểm tra (20 câu)"</strong> ở trên để thi thử ngay!
          </div>
        `
        : examHistory
            .map((rec, idx) => {
              const tier = getScoreTier(rec.score10);
              const attemptNo = count - idx;
              return `
                <div class="history-item">
                  <div class="history-left">
                    <div class="score-badge ${tier}">${rec.score10.toFixed(1)}đ</div>
                    <div>
                      <div class="history-info-title">
                        Lần thi #${attemptNo} — Đúng ${rec.correct}/${rec.total} câu (${getScoreLabel(rec.score10)})
                      </div>
                      <div class="history-info-meta">
                        ${formatDateTime(rec.timestamp)} • Thời gian: ${formatDuration(rec.durationSec)} • Nguồn: ${escapeHtml(rec.poolLabel || "Tất cả 120 bài")}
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

    examWorkspaceEl.innerHTML = `
      <div class="exam-hero">
        <div class="exam-hero-header">
          <div>
            <h2 class="exam-hero-title">📝 Kiểm tra ngẫu nhiên 20 câu</h2>
            <p class="exam-hero-desc">
              Mỗi bài kiểm tra tự động bốc ngẫu nhiên <strong>20 câu hỏi</strong> từ ngân hàng đề, tính giờ, chấm điểm theo <strong>thang điểm 10</strong> và tự động lưu toàn bộ kết quả vào lịch sử kiểm tra bên dưới.
            </p>
          </div>
        </div>

        <div class="exam-controls-row">
          <select id="examPoolSelect" class="section-select" aria-label="Chọn nguồn câu hỏi kiểm tra">
            <option value="all" ${examPool === "all" ? "selected" : ""}>Nguồn: Tất cả 120 bài (Ngẫu nhiên)</option>
            <option value="part1" ${examPool === "part1" ? "selected" : ""}>Nguồn: Phần 1 — Python Hardcore (Bài 1–100)</option>
            <option value="part2" ${examPool === "part2" ? "selected" : ""}>Nguồn: Phần 2 — Code &amp; Lỗi Hệ Thống (Bài 101–120)</option>
            <option value="todo" ${examPool === "todo" ? "selected" : ""}>Nguồn: Ưu tiên các bài chưa hoàn thành</option>
          </select>
          <button type="button" class="btn-start-exam" id="startExamBtn">
            🚀 Bắt đầu kiểm tra (20 câu)
          </button>
        </div>
      </div>

      <div class="exam-summary-grid">
        <div class="exam-stat-card">
          <div class="exam-stat-label">Tổng số lần kiểm tra</div>
          <div class="exam-stat-value">${count}</div>
        </div>
        <div class="exam-stat-card">
          <div class="exam-stat-label">Điểm trung bình</div>
          <div class="exam-stat-value">${count > 0 ? avgScore.toFixed(1) + " / 10" : "—"}</div>
        </div>
        <div class="exam-stat-card">
          <div class="exam-stat-label">Điểm cao nhất</div>
          <div class="exam-stat-value ${bestScore >= 8 ? "good" : ""}">${count > 0 ? bestScore.toFixed(1) + " / 10" : "—"}</div>
        </div>
      </div>

      <div class="history-card">
        <div class="history-header">
          <h3 class="history-title">📊 Lịch sử kiểm tra (${count})</h3>
          ${
            count > 0
              ? `<button type="button" class="btn-ghost-danger" id="clearHistoryBtn">Xóa toàn bộ lịch sử</button>`
              : ""
          }
        </div>
        <div class="history-list">
          ${historyRowsHtml}
        </div>
      </div>
    `;
  }

  function renderActiveExam() {
    const total = activeExam.questionIds.length;
    const answeredCount = Object.keys(activeExam.answers).length;
    const elapsedSec = Math.floor((Date.now() - activeExam.startedAt) / 1000);

    const navPillsHtml = activeExam.questionIds
      .map((qId, idx) => {
        const isAns = Object.prototype.hasOwnProperty.call(
          activeExam.answers,
          qId
        );
        return `
          <button type="button" class="qnav-pill ${isAns ? "answered" : ""}" data-jump-q="${idx}" data-nav-qid="${qId}">
            ${idx + 1}
          </button>
        `;
      })
      .join("");

    const questionsHtml = activeExam.questionIds
      .map((qId, idx) => {
        const ex = exerciseMap.get(qId);
        if (!ex) return "";
        const chosen = Object.prototype.hasOwnProperty.call(
          activeExam.answers,
          qId
        )
          ? activeExam.answers[qId]
          : null;

        const optsHtml = ex.options
          .map((optText, optIdx) => {
            const isSel = chosen === optIdx;
            return `
              <button type="button" class="option-card ${isSel ? "selected" : ""}" data-exam-qid="${qId}" data-exam-opt="${optIdx}">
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
                <span class="exam-q-num">Câu ${idx + 1} / ${total}</span>
                <span class="exercise-num">Bài ${formatNum(ex.id)}</span>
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
            <strong>Đề kiểm tra 20 câu</strong>
            <span class="tag-section">${escapeHtml(activeExam.poolLabel)}</span>
            <span>Đã chọn: <strong id="examAnsweredCount">${answeredCount}/${total}</strong></span>
            <span class="exam-timer" id="examTimerText">⏱ ${formatDuration(elapsedSec)}</span>
          </div>
          <div class="history-actions">
            <button type="button" class="btn-ghost-danger" id="cancelExamBtn">Hủy bài thi</button>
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
          Hoàn tất lựa chọn của bạn và bấm nộp bài để chấm điểm &amp; xem giải thích chi tiết.
        </span>
        <button type="button" class="btn-submit" id="submitExamBtnBottom">
          Nộp bài &amp; Chấm điểm
        </button>
      </div>
    `;
  }

  function renderExamReview(record) {
    const tier = getScoreTier(record.score10);
    const wrongCount = record.total - record.correct;

    const filteredItems = record.items
      .map((item, idx) => ({ ...item, idx }))
      .filter((item) => {
        const isCorrect = item.selectedIndex === item.correctIndex;
        if (reviewFilter === "wrong") return !isCorrect;
        if (reviewFilter === "correct") return isCorrect;
        return true;
      });

    const reviewCardsHtml =
      filteredItems.length === 0
        ? `<div class="empty-state">Không có câu hỏi nào trong mục lọc này.</div>`
        : filteredItems
            .map((item) => {
              const ex = exerciseMap.get(item.exerciseId);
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
                      <span class="option-text">
                        ${escapeHtml(optText)}
                        ${isRight ? " <strong>(Đáp án đúng)</strong>" : ""}
                        ${isUserWrong ? " <strong>(Bạn đã chọn)</strong>" : ""}
                      </span>
                    </div>
                  `;
                })
                .join("");

              return `
                <article class="exam-question-card ${isCorrect ? "review-correct" : "review-wrong"}">
                  <div class="exam-q-head">
                    <div class="exercise-meta-tags" style="margin-bottom: 0;">
                      <span class="exam-q-num">Câu ${item.idx + 1} / ${record.total}</span>
                      <span class="exercise-num">Bài ${formatNum(ex.id)}</span>
                      <span class="tag-section">${escapeHtml(ex.section)}</span>
                    </div>
                    <span class="review-status-pill ${isCorrect ? "ok" : "bad"}">
                      ${
                        isCorrect
                          ? "✓ Chính xác"
                          : item.selectedIndex === null
                          ? "✕ Bỏ trống"
                          : "✕ Chưa đúng"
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
                        <span>Bài ${formatNum(ex.id)}</span>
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
            <span class="tag-section">${escapeHtml(record.poolLabel || "Tất cả 120 bài")}</span>
            <span class="tag-submissions">${formatDateTime(record.timestamp)}</span>
            <span class="tag-submissions">⏱ ${formatDuration(record.durationSec)}</span>
          </div>
          <h2 style="font-size: 20px; font-weight: 700; margin-bottom: 4px;">
            Kết quả bài kiểm tra — ${getScoreLabel(record.score10)}
          </h2>
          <p style="font-size: 14px; color: var(--text-secondary);">
            Đúng <strong>${record.correct}/${record.total}</strong> câu • Sai/Bỏ trống <strong>${wrongCount}</strong> câu. Kết quả đã được lưu vào lịch sử kiểm tra.
          </p>
        </div>
        <div style="text-align: right;">
          <div class="exam-result-score-big ${tier}">${record.score10.toFixed(1)}<span style="font-size: 18px; color: var(--text-muted);">/10</span></div>
        </div>
      </div>

      <div class="toolbar" style="justify-content: space-between;">
        <div class="filter-group" role="tablist">
          <button type="button" class="filter-chip ${reviewFilter === "all" ? "active" : ""}" data-review-filter="all">Tất cả (${record.total})</button>
          <button type="button" class="filter-chip ${reviewFilter === "wrong" ? "active" : ""}" data-review-filter="wrong">Câu sai (${wrongCount})</button>
          <button type="button" class="filter-chip ${reviewFilter === "correct" ? "active" : ""}" data-review-filter="correct">Câu đúng (${record.correct})</button>
        </div>
        <div class="history-actions">
          <button type="button" class="btn-back-list" id="backToExamLobbyBtn">← Về lịch sử kiểm tra</button>
          <button type="button" class="btn-start-exam" id="startExamAgainBtn">🔄 Làm đề mới (20 câu)</button>
        </div>
      </div>

      <div class="exam-questions-stack">
        ${reviewCardsHtml}
      </div>
    `;
  }

  function renderExamWorkspace() {
    if (activeExam) {
      renderActiveExam();
      return;
    }

    if (reviewRecordId) {
      const rec = examHistory.find((r) => r.id === reviewRecordId);
      if (rec) {
        renderExamReview(rec);
        return;
      }
      reviewRecordId = null;
    }

    renderExamLobby();
  }

  // ==================== ĐIỀU HƯỚNG & HÀNH ĐỘNG CHUNG ====================
  function renderAll() {
    renderStats();
    renderTabBar();

    listViewEl.classList.add("hidden");
    exerciseViewEl.classList.add("hidden");
    examViewEl.classList.add("hidden");

    if (activeTab === "list") {
      listViewEl.classList.remove("hidden");
      renderList();
    } else if (activeTab === "exam") {
      examViewEl.classList.remove("hidden");
      renderExamWorkspace();
    } else {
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
      sess.feedback = {
        type: "wrong",
        wrongIndex: sess.selectedIndex,
        message: `<strong>Chưa chính xác!</strong> Phương án <strong>${LETTERS[sess.selectedIndex]}</strong> chưa đúng. Lần nộp sai này <strong>không bị tính</strong> vào số lần nộp bài (hiện tại: ${currentProg.validSubmissions || 0}). Hãy thử suy nghĩ và chọn lại nhé!`,
      };
      renderExerciseWorkspace(id);
      return;
    }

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
    if (raw === "list" || raw === "exam") {
      activeTab = raw;
    } else {
      activeTab = Number(raw);
    }
    syncUrl(false);
    renderAll();
  });

  exerciseListEl.addEventListener("click", (e) => {
    if (e.target.closest("[data-new-tab-link]")) {
      return;
    }
    const row = e.target.closest("[data-open-id]");
    if (!row) return;
    const id = Number(row.getAttribute("data-open-id"));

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

  // Tương tác trong bài tập đơn lẻ
  exerciseWorkspaceEl.addEventListener("click", (e) => {
    if (typeof activeTab !== "number") return;
    const id = activeTab;
    const sess = getSession(id);

    const optBtn = e.target.closest("[data-select-opt]");
    if (optBtn) {
      sess.selectedIndex = Number(optBtn.getAttribute("data-select-opt"));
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

  // Tương tác trong chế độ Kiểm tra 20 câu
  examWorkspaceEl.addEventListener("change", (e) => {
    if (e.target && e.target.id === "examPoolSelect") {
      examPool = e.target.value;
    }
  });

  examWorkspaceEl.addEventListener("click", (e) => {
    if (e.target.closest("#startExamBtn") || e.target.closest("#startExamAgainBtn")) {
      startNewExam();
      return;
    }

    if (e.target.closest("#submitExamBtn") || e.target.closest("#submitExamBtnBottom")) {
      submitActiveExam();
      return;
    }

    if (e.target.closest("#cancelExamBtn")) {
      cancelActiveExam();
      return;
    }

    if (e.target.closest("#backToExamLobbyBtn")) {
      reviewRecordId = null;
      renderExamWorkspace();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (e.target.closest("#clearHistoryBtn")) {
      const ok = window.confirm(
        "Bạn có chắc muốn xóa toàn bộ lịch sử kiểm tra?"
      );
      if (!ok) return;
      examHistory = [];
      reviewRecordId = null;
      saveExamHistory();
      renderAll();
      return;
    }

    const reviewBtn = e.target.closest("[data-review-exam]");
    if (reviewBtn) {
      reviewRecordId = reviewBtn.getAttribute("data-review-exam");
      reviewFilter = "all";
      renderExamWorkspace();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const delBtn = e.target.closest("[data-delete-exam]");
    if (delBtn) {
      const targetId = delBtn.getAttribute("data-delete-exam");
      examHistory = examHistory.filter((r) => r.id !== targetId);
      if (reviewRecordId === targetId) reviewRecordId = null;
      saveExamHistory();
      renderAll();
      return;
    }

    const filterBtn = e.target.closest("[data-review-filter]");
    if (filterBtn) {
      reviewFilter = filterBtn.getAttribute("data-review-filter") || "all";
      renderExamWorkspace();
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

    // Chọn đáp án khi đang làm bài kiểm tra (cập nhật trực tiếp DOM để không nhảy cuộn trang)
    const examOptBtn = e.target.closest("[data-exam-qid]");
    if (examOptBtn && activeExam) {
      const qId = Number(examOptBtn.getAttribute("data-exam-qid"));
      const optIdx = Number(examOptBtn.getAttribute("data-exam-opt"));
      activeExam.answers[qId] = optIdx;

      const card = examOptBtn.closest(".exam-question-card");
      if (card) {
        card
          .querySelectorAll("[data-exam-qid]")
          .forEach((b) => b.classList.remove("selected"));
        examOptBtn.classList.add("selected");
      }

      const navPill = examWorkspaceEl.querySelector(`[data-nav-qid="${qId}"]`);
      if (navPill) navPill.classList.add("answered");

      const countEl = document.getElementById("examAnsweredCount");
      if (countEl) {
        countEl.textContent = `${Object.keys(activeExam.answers).length}/${activeExam.questionIds.length}`;
      }
    }
  });

  // Phím tắt cho chế độ luyện tập từng bài
  document.addEventListener("keydown", (e) => {
    if (typeof activeTab !== "number") return;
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
      if (e.target.tagName !== "BUTTON") {
        e.preventDefault();
        handleSubmit(id);
      }
    }
  });

  // Tìm kiếm & Bộ lọc danh sách bài tập
  searchInputEl.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    if (activeTab === "list") renderList();
  });

  document.querySelectorAll(".filter-chip[data-status]").forEach((chip) => {
    chip.addEventListener("click", () => {
      document
        .querySelectorAll(".filter-chip[data-status]")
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
      "Bạn có chắc muốn đặt lại toàn bộ tiến độ luyện tập (xóa dấu tích xanh và khóa lại đáp án)? Lịch sử kiểm tra vẫn được giữ nguyên."
    );
    if (!ok) return;
    progress = {};
    for (const k of Object.keys(sessionState)) {
      delete sessionState[k];
    }
    saveProgress();
    renderAll();
  });

  // Đồng bộ tự động giữa nhiều tab trình duyệt
  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEY) {
      progress = loadProgress();
      renderAll();
    } else if (e.key === EXAM_HISTORY_KEY) {
      examHistory = loadExamHistory();
      renderAll();
    }
  });

  if (syncChannel) {
    syncChannel.addEventListener("message", (e) => {
      if (!e.data) return;
      if (e.data.type === "PROGRESS_UPDATED") {
        progress = loadProgress();
        renderAll();
      } else if (e.data.type === "EXAM_HISTORY_UPDATED") {
        examHistory = loadExamHistory();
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
