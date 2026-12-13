(function () {
  "use strict";

  const MONTH_LABELS = [
    "Th1", "Th2", "Th3", "Th4", "Th5", "Th6",
    "Th7", "Th8", "Th9", "Th10", "Th11", "Th12",
  ];

  // 12 LeetCode-inspired metallic ribbon palettes for monthly hexagonal badges
  const MONTH_BADGE_THEMES = [
    { c1: "#FACC15", c2: "#CA8A04", ring: "#FEF08A" }, // Th1 - Gold
    { c1: "#38B593", c2: "#0F766E", ring: "#99F6E4" }, // Th2 - Pine Mint
    { c1: "#EAB308", c2: "#A16207", ring: "#FDE047" }, // Th3 - Amber Gold
    { c1: "#F97316", c2: "#C2410C", ring: "#FDBA74" }, // Th4 - Sunset Orange
    { c1: "#FB923C", c2: "#B45309", ring: "#FED7AA" }, // Th5 - Copper
    { c1: "#F43F5E", c2: "#BE123C", ring: "#FDA4AF" }, // Th6 - Ruby Rose
    { c1: "#22D3EE", c2: "#0E7490", ring: "#A5F3FC" }, // Th7 - Frost Cyan
    { c1: "#3B82F6", c2: "#1D4ED8", ring: "#93C5FD" }, // Th8 - Cobalt
    { c1: "#2DD4BF", c2: "#0F766E", ring: "#99F6E4" }, // Th9 - Aurora Teal
    { c1: "#EF4444", c2: "#B91C1C", ring: "#FCA5A5" }, // Th10 - Crimson
    { c1: "#EC4899", c2: "#9D174D", ring: "#F9A8D4" }, // Th11 - Magenta
    { c1: "#A855F7", c2: "#6D28D9", ring: "#D8B4FE" }, // Th12 - Noel Violet
  ];

  const CODING_STORE_KEYS = [
    "codingProgress",
    "coding2Progress",
    "coding3Progress",
    "coding4Progress",
    "coding5Progress",
    "coding6Progress",
    "coding7Progress",
    "coding8Progress",
    "coding9Progress",
    "coding10Progress",
    "algo1Progress",
    "algoBankProgress",
    "exam1Progress",
    "examBankProgress",
    "lc75Progress",
  ];

  let selectedYearMode = "current";
  let achCategoryFilter = "all";
  let achStatusFilter = "all"; // "all" | "unlocked" | "locked"
  let achSearchQuery = "";
  let achShowAll = false;

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function toDateKey(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const d = String(dateObj.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function formatDateVi(dateKey) {
    const parts = String(dateKey).split("-");
    if (parts.length !== 3) return dateKey;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }

  function formatRelativeTime(ms) {
    if (!ms) return "Gần đây";
    const d = new Date(ms);
    if (Number.isNaN(d.getTime())) return "Gần đây";
    const todayKey = toDateKey(new Date());
    const yest = new Date();
    yest.setDate(yest.getDate() - 1);
    const yestKey = toDateKey(yest);
    const key = toDateKey(d);
    const hm = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
    if (key === todayKey) return `Hôm nay · ${hm}`;
    if (key === yestKey) return `Hôm qua · ${hm}`;
    return `${formatDateVi(key)} · ${hm}`;
  }

  function buildUnifiedActivityMap(progress) {
    const p = progress || {};
    const logged = p.activityLog && typeof p.activityLog === "object" ? p.activityLog : {};
    const derived = {};

    function bumpDerived(ts, weight = 1) {
      const n = Number(ts);
      if (!n || n < 1577836800000) return; // Ignore invalid/pre-2020 timestamps
      const d = new Date(n);
      if (Number.isNaN(d.getTime())) return;
      const key = toDateKey(d);
      derived[key] = (derived[key] || 0) + Math.max(1, Number(weight) || 1);
    }

    function scanMap(obj) {
      if (!obj || typeof obj !== "object") return;
      for (const v of Object.values(obj)) {
        if (!v || typeof v !== "object") continue;
        if (v.completedAt) {
          bumpDerived(v.completedAt, Math.max(1, Number(v.validSubmissions) || 1));
        }
      }
    }

    scanMap(p.pyProgress);
    scanMap(p.ctProgress);
    for (const k of CODING_STORE_KEYS) scanMap(p[k]);

    const histKeys = [
      "randomExamHistory",
      "ckExamHistory",
      "ck3ExamHistory",
      "tdtt100ExamHistory",
      "gkExamHistory",
      "mockExamHistory",
    ];
    for (const hk of histKeys) {
      const arr = Array.isArray(p[hk]) ? p[hk] : [];
      for (const rec of arr) {
        if (rec && (rec.timestamp || rec.submittedAt)) {
          bumpDerived(rec.timestamp || rec.submittedAt, 1);
        }
      }
    }

    const merged = {};
    const allKeys = new Set([...Object.keys(logged), ...Object.keys(derived)]);
    for (const k of allKeys) {
      const val = Math.max(Number(logged[k]) || 0, Number(derived[k]) || 0);
      if (val > 0) merged[k] = val;
    }
    return merged;
  }

  function computeStreaks(activityMap, startDate, endDate) {
    let totalSubs = 0;
    let activeDays = 0;
    let maxStreak = 0;
    let run = 0;

    const cur = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
    const end = new Date(endDate.getFullYear(), endDate.getMonth(), endDate.getDate());
    while (cur <= end) {
      const k = toDateKey(cur);
      const cnt = activityMap[k] || 0;
      if (cnt > 0) {
        totalSubs += cnt;
        activeDays++;
        run++;
        if (run > maxStreak) maxStreak = run;
      } else {
        run = 0;
      }
      cur.setDate(cur.getDate() + 1);
    }

    // Current streak ending today or yesterday across full activityMap
    let currentStreak = 0;
    const probe = new Date();
    probe.setHours(0, 0, 0, 0);
    if (!(activityMap[toDateKey(probe)] > 0)) {
      probe.setDate(probe.getDate() - 1);
    }
    while (activityMap[toDateKey(probe)] > 0) {
      currentStreak++;
      probe.setDate(probe.getDate() - 1);
    }

    return { totalSubs, activeDays, maxStreak, currentStreak };
  }

  function getIntensityLevel(count) {
    if (!count || count <= 0) return 0;
    if (count === 1) return 1;
    if (count <= 3) return 2;
    if (count <= 6) return 3;
    return 4;
  }

  function buildMonthWindows(yearMode) {
    const now = new Date();
    const months = [];
    if (yearMode === "current") {
      // Rolling 12 months ending at the current month (exact LeetCode "Current" behavior)
      const startMonthDate = new Date(now.getFullYear(), now.getMonth() - 11, 1);
      for (let i = 0; i < 12; i++) {
        const d = new Date(startMonthDate.getFullYear(), startMonthDate.getMonth() + i, 1);
        months.push({ year: d.getFullYear(), month: d.getMonth() });
      }
    } else {
      const yr = Number(yearMode) || now.getFullYear();
      for (let m = 0; m < 12; m++) {
        months.push({ year: yr, month: m });
      }
    }
    return months;
  }

  function renderMonthlyHexBadgeSvg(monthIdx, earned, isGoldStar) {
    const theme = MONTH_BADGE_THEMES[monthIdx % 12];
    const num = monthIdx + 1;
    if (!earned) {
      return `
        <svg class="lc-hex-svg is-locked" viewBox="0 0 32 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M16 2L29 9.5V26.5L16 34L3 26.5V9.5L16 2Z" fill="rgba(255,255,255,0.03)" stroke="rgba(157,179,174,0.22)" stroke-width="1.5"/>
          <text x="16" y="21.5" text-anchor="middle" fill="rgba(157,179,174,0.45)" font-size="10.5" font-weight="700" font-family="Be Vietnam Pro, sans-serif">${num}</text>
        </svg>
      `;
    }
    const gid = `hexGrad_${monthIdx}_${isGoldStar ? "s" : "n"}`;
    return `
      <svg class="lc-hex-svg is-earned" viewBox="0 0 32 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="${gid}" x1="4" y1="3" x2="28" y2="33" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="${theme.ring}"/>
            <stop offset="50%" stop-color="${theme.c1}"/>
            <stop offset="100%" stop-color="${theme.c2}"/>
          </linearGradient>
        </defs>
        <path d="M16 1.5L29.5 9.2V26.8L16 34.5L2.5 26.8V9.2L16 1.5Z" fill="#2A3434" stroke="url(#${gid})" stroke-width="2"/>
        <path d="M16 4.5L26.8 10.7V25.3L16 31.5L5.2 25.3V10.7L16 4.5Z" fill="url(#${gid})" fill-opacity="0.22"/>
        <path d="M5.5 21.5L22.5 29.8" stroke="url(#${gid})" stroke-width="2.4" stroke-linecap="round"/>
        <text x="16" y="20.5" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="800" font-family="Be Vietnam Pro, sans-serif">${num}</text>
      </svg>
    `;
  }

  function renderHeatmapCard(activityMap) {
    const now = new Date();
    const todayKey = toDateKey(now);
    const currentYear = now.getFullYear();

    // Available years in selector
    const yearSet = new Set([currentYear, currentYear - 1]);
    for (const k of Object.keys(activityMap)) {
      const y = Number(k.slice(0, 4));
      if (y >= 2024 && y <= currentYear + 1) yearSet.add(y);
    }
    const years = Array.from(yearSet).sort((a, b) => b - a);

    const monthWindows = buildMonthWindows(selectedYearMode);
    const firstWin = monthWindows[0];
    const lastWin = monthWindows[monthWindows.length - 1];
    const rangeStart = new Date(firstWin.year, firstWin.month, 1);
    const rangeEndRaw = new Date(lastWin.year, lastWin.month + 1, 0);
    const rangeEnd = selectedYearMode === "current" && rangeEndRaw > now ? now : rangeEndRaw;

    const stats = computeStreaks(activityMap, rangeStart, rangeEnd);

    let monthsHtml = "";
    let earnedBadgesCount = 0;

    for (const mw of monthWindows) {
      const firstDay = new Date(mw.year, mw.month, 1);
      const daysInMonth = new Date(mw.year, mw.month + 1, 0).getDate();
      const startDow = firstDay.getDay(); // 0=Sun..6=Sat

      let monthSubs = 0;
      let monthActiveDays = 0;
      const cells = [];

      // Leading invisible spacers so day 1 lands on its real weekday row
      for (let pad = 0; pad < startDow; pad++) {
        cells.push('<span class="lc-cell is-pad" aria-hidden="true"></span>');
      }

      for (let day = 1; day <= daysInMonth; day++) {
        const dObj = new Date(mw.year, mw.month, day);
        const key = toDateKey(dObj);
        const isFuture = selectedYearMode === "current" && dObj > now;
        const cnt = isFuture ? 0 : (activityMap[key] || 0);
        if (cnt > 0) {
          monthSubs += cnt;
          monthActiveDays++;
        }
        const lvl = getIntensityLevel(cnt);
        const isToday = key === todayKey;
        const tip = isFuture
          ? `${formatDateVi(key)}`
          : cnt > 0
            ? `${cnt} lượt nộp · ${formatDateVi(key)}`
            : `Chưa có lượt nộp · ${formatDateVi(key)}`;
        cells.push(
          `<span class="lc-cell lvl-${lvl}${isFuture ? " is-future" : ""}${isToday ? " is-today" : ""}" data-tip="${escapeHtml(tip)}" tabindex="0" role="img" aria-label="${escapeHtml(tip)}"></span>`
        );
      }

      const numCols = Math.ceil((startDow + daysInMonth) / 7);
      const earned = monthActiveDays >= 1;
      const isGoldStar = monthActiveDays >= 10;
      if (earned) earnedBadgesCount++;

      const badgeTip = earned
        ? `Huy hiệu ${MONTH_LABELS[mw.month]}/${mw.year}: ${monthActiveDays} ngày hoạt động · ${monthSubs} lượt nộp`
        : `${MONTH_LABELS[mw.month]}/${mw.year}: Chưa mở khóa huy hiệu tháng`;

      monthsHtml += `
        <div class="lc-month-block">
          <div class="lc-month-grid" style="--month-cols: ${numCols};">
            ${cells.join("")}
          </div>
          <div class="lc-month-footer" data-tip="${escapeHtml(badgeTip)}">
            ${renderMonthlyHexBadgeSvg(mw.month, earned, isGoldStar)}
            <span class="lc-month-label">${MONTH_LABELS[mw.month]}</span>
          </div>
        </div>
      `;
    }

    const rangeLabel =
      selectedYearMode === "current"
        ? "lượt nộp trong 1 năm qua"
        : `lượt nộp trong năm ${selectedYearMode}`;

    const yearOptionsHtml = [
      `<option value="current"${selectedYearMode === "current" ? " selected" : ""}>Hiện tại</option>`,
      ...years.map(
        (yr) =>
          `<option value="${yr}"${String(selectedYearMode) === String(yr) ? " selected" : ""}>${yr}</option>`
      ),
    ].join("");

    return `
      <section class="profile-card lc-heatmap-card" aria-label="Biểu đồ hoạt động luyện tập theo năm">
        <div class="lc-heatmap-header">
          <div class="lc-heatmap-title-wrap">
            <span class="lc-heatmap-big-num">${stats.totalSubs.toLocaleString("vi-VN")}</span>
            <span class="lc-heatmap-title-text">${rangeLabel}</span>
            <span class="lc-info-icon" data-tip="Ghi nhận tự động mỗi lần nộp bài hợp lệ (120 Python, 100 CT, 506 Viết Code và các đề thi thử)." aria-label="Thông tin cách tính lượt nộp">
              <span class="material-symbols-outlined" aria-hidden="true">info</span>
            </span>
          </div>

          <div class="lc-heatmap-meta">
            <span class="lc-meta-stat">Ngày hoạt động: <strong>${stats.activeDays}</strong></span>
            <span class="lc-meta-stat">Chuỗi dài nhất: <strong>${stats.maxStreak}</strong></span>
            <select id="profileHeatmapYearSelect" class="lc-year-select" aria-label="Chọn năm thống kê">
              ${yearOptionsHtml}
            </select>
          </div>
        </div>

        <div class="lc-heatmap-scroll">
          <div class="lc-heatmap-months">
            ${monthsHtml}
          </div>
        </div>

        <div class="lc-heatmap-legend-row">
          <span class="lc-badge-summary">
            <span class="material-symbols-outlined" aria-hidden="true">military_tech</span>
            <span>Huy hiệu tháng đã mở khóa: <strong>${earnedBadgesCount}/12</strong></span>
          </span>
          <div class="lc-legend-scale" aria-label="Thang mức độ hoạt động">
            <span>Ít</span>
            <span class="lc-cell lvl-0"></span>
            <span class="lc-cell lvl-1"></span>
            <span class="lc-cell lvl-2"></span>
            <span class="lc-cell lvl-3"></span>
            <span class="lc-cell lvl-4"></span>
            <span>Nhiều</span>
          </div>
        </div>
      </section>
    `;
  }

  function computeFullBreakdown(progress, totals) {
    const p = progress || {};
    const pyDone = Object.values(p.pyProgress || {}).filter((v) => v && v.completed).length;
    const ctDone = Object.values(p.ctProgress || {}).filter((v) => v && v.completed).length;

    let codeDone = 0;
    let algoDone = 0;
    let totalValidSubs = 0;

    for (const v of Object.values(p.pyProgress || {})) {
      totalValidSubs += Number(v && v.validSubmissions) || 0;
    }
    for (const v of Object.values(p.ctProgress || {})) {
      totalValidSubs += Number(v && v.validSubmissions) || 0;
    }

    for (const k of CODING_STORE_KEYS) {
      const store = p[k] || {};
      for (const v of Object.values(store)) {
        if (!v) continue;
        if (v.completed) {
          codeDone++;
          if (k === "algo1Progress" || k === "algoBankProgress") algoDone++;
        }
        totalValidSubs += Number(v.validSubmissions) || 0;
      }
    }

    const exams = [
      ...(Array.isArray(p.randomExamHistory) ? p.randomExamHistory.map((r) => ({ ...r, _label: "Thi ngẫu nhiên 20 câu" })) : []),
      ...(Array.isArray(p.ckExamHistory) ? p.ckExamHistory.map((r) => ({ ...r, _label: "Đề CK File 1" })) : []),
      ...(Array.isArray(p.ck3ExamHistory) ? p.ck3ExamHistory.map((r) => ({ ...r, _label: "Đề Ôn tập 50 câu TDTT" })) : []),
      ...(Array.isArray(p.tdtt100ExamHistory) ? p.tdtt100ExamHistory.map((r) => ({ ...r, _label: "Đề 100 câu TDTT" })) : []),
      ...(Array.isArray(p.gkExamHistory) ? p.gkExamHistory.map((r) => ({ ...r, _label: "Đề thi Giữa kỳ" })) : []),
      ...(Array.isArray(p.mockExamHistory) ? p.mockExamHistory.map((r) => ({ ...r, _label: "Đề thi thử 100đ" })) : []),
    ];

    let bestScore10 = 0;
    for (const r of exams) {
      let s10 = 0;
      if (typeof r.score10 === "number") s10 = r.score10;
      else if (typeof r.totalEarned === "number") s10 = r.totalEarned / 10;
      else if (typeof r.correct === "number" && typeof r.total === "number" && r.total > 0) {
        s10 = (r.correct / r.total) * 10;
      }
      if (s10 > bestScore10) bestScore10 = s10;
    }

    const pyTotal = (totals && totals.pyTotal) || 120;
    const ctTotal = (totals && totals.ctTotal) || 100;
    const codeTotal = (totals && totals.codingTotal) || 506;
    const grandSolved = pyDone + ctDone + codeDone;
    const grandTotal = pyTotal + ctTotal + codeTotal;

    return {
      pyDone,
      pyTotal,
      ctDone,
      ctTotal,
      codeDone,
      codeTotal,
      algoDone,
      grandSolved,
      grandTotal,
      totalValidSubs: totalValidSubs + exams.length,
      examsCount: exams.length,
      bestScore10: Math.round(bestScore10 * 10) / 10,
      allExams: exams,
    };
  }

  function getRankInfo(grandSolved) {
    if (grandSolved >= 350) return { title: "Đại Kiện Tướng UET", tier: "tier-legend", icon: "workspace_premium" };
    if (grandSolved >= 180) return { title: "Chiến Thần Thuật Toán", tier: "tier-master", icon: "auto_awesome" };
    if (grandSolved >= 70) return { title: "Học Giả Python UET", tier: "tier-scholar", icon: "school" };
    if (grandSolved >= 15) return { title: "Lập Trình Viên Chăm Chỉ", tier: "tier-rising", icon: "local_fire_department" };
    return { title: "Tân Binh Python UET", tier: "tier-novice", icon: "eco" };
  }

  function buildRecentFeed(progress, allExams) {
    const items = [];
    const p = progress || {};

    for (const [id, v] of Object.entries(p.pyProgress || {})) {
      if (v && v.completed && v.completedAt) {
        items.push({
          ts: Number(v.completedAt),
          kind: "py",
          badge: "120 Python",
          title: `Hoàn thành Bài ${String(id).padStart(3, "0")} — Python Hardcore`,
          meta: `${v.validSubmissions || 1} lượt nộp hợp lệ`,
        });
      }
    }

    for (const [id, v] of Object.entries(p.ctProgress || {})) {
      if (v && v.completed && v.completedAt) {
        items.push({
          ts: Number(v.completedAt),
          kind: "ct",
          badge: "100 CT UET",
          title: `Hoàn thành Câu ${String(id).padStart(3, "0")} — Tư duy Tính toán`,
          meta: `${v.validSubmissions || 1} lượt nộp hợp lệ`,
        });
      }
    }

    const storeLabels = {
      codingProgress: "Code Bài 01",
      coding2Progress: "Code Bài 02",
      coding3Progress: "Code Bài 03",
      coding4Progress: "Code Bài 04",
      coding5Progress: "Code Bài 05",
      coding6Progress: "Code Bài 06",
      coding7Progress: "Code Bài 07",
      coding8Progress: "Code Bài 08",
      coding9Progress: "Code Bài 09",
      coding10Progress: "Code Bài 10",
      algo1Progress: "Thuật toán · Binary Search",
      algoBankProgress: "Kho Thuật Toán",
      exam1Progress: "Đề Lập Trình 01",
      examBankProgress: "Kho Đề Lập Trình",
      lc75Progress: "LeetCode 75",
    };

    for (const k of CODING_STORE_KEYS) {
      const store = p[k] || {};
      for (const [id, v] of Object.entries(store)) {
        if (v && v.completed && v.completedAt) {
          items.push({
            ts: Number(v.completedAt),
            kind: "code",
            badge: storeLabels[k] || "Viết Code",
            title: `AC Bài #${id} (${v.lang === "javascript" ? "JavaScript" : "Python"})`,
            meta: `${v.validSubmissions || 1} lần Pass toàn bộ Test`,
          });
        }
      }
    }

    for (const rec of allExams || []) {
      const ts = Number(rec.timestamp || rec.submittedAt) || 0;
      let scoreText = "Đã hoàn thành";
      if (typeof rec.score10 === "number") scoreText = `Điểm: ${rec.score10.toFixed(1)}/10`;
      else if (typeof rec.correct === "number" && typeof rec.total === "number") {
        scoreText = `Đúng ${rec.correct}/${rec.total} câu`;
      } else if (typeof rec.totalEarned === "number") {
        scoreText = `Điểm: ${rec.totalEarned}/100`;
      }
      items.push({
        ts,
        kind: "exam",
        badge: "Đề thi",
        title: rec._label || "Hoàn thành bài kiểm tra",
        meta: scoreText,
      });
    }

    return items.sort((a, b) => (b.ts || 0) - (a.ts || 0)).slice(0, 8);
  }

  function renderAchievementsGrid(progress, breakdown, streakStats, activityMap) {
    const evalRes =
      window.UET_ACHIEVEMENTS && typeof window.UET_ACHIEVEMENTS.evaluateAll === "function"
        ? window.UET_ACHIEVEMENTS.evaluateAll(progress, breakdown, streakStats, activityMap)
        : { items: [], total: 0, unlockedCount: 0, totalXp: 0, maxXp: 0, rarityCounts: {}, categories: [] };

    const qNorm = achSearchQuery
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

    const filtered = evalRes.items
      .filter((a) => {
        if (achCategoryFilter !== "all" && a.cat !== achCategoryFilter) return false;
        if (achStatusFilter === "unlocked" && !a.done) return false;
        if (achStatusFilter === "locked" && a.done) return false;
        if (qNorm) {
          const hay = (a.title + " " + a.desc + " " + a.rarityLabel)
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");
          if (!hay.includes(qNorm)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (a.done !== b.done) return a.done ? -1 : 1;
        if (b.pct !== a.pct) return b.pct - a.pct;
        return 0;
      });

    const autoExpand = achCategoryFilter !== "all" || achStatusFilter !== "all" || Boolean(qNorm);
    const limit = achShowAll || autoExpand ? filtered.length : 18;
    const visible = filtered.slice(0, limit);
    const hasMore = !achShowAll && !autoExpand && filtered.length > limit;

    const catCounts = { all: evalRes.total };
    for (const it of evalRes.items) {
      catCounts[it.cat] = (catCounts[it.cat] || 0) + 1;
    }

    const catTabsHtml = (evalRes.categories || [])
      .map((c) => {
        const active = c.key === achCategoryFilter;
        const cnt = catCounts[c.key] || 0;
        return `
          <button type="button" class="ach-cat-pill ${active ? "is-active" : ""}" data-ach-cat="${c.key}">
            <span class="material-symbols-outlined" aria-hidden="true">${c.icon}</span>
            <span>${escapeHtml(c.label)}</span>
            <small>${cnt}</small>
          </button>
        `;
      })
      .join("");

    const rc = evalRes.rarityCounts || {};
    const raritySummaryHtml = [
      { k: "common", label: "Đồng" },
      { k: "rare", label: "Bạc" },
      { k: "epic", label: "Vàng" },
      { k: "legendary", label: "Huyền thoại" },
    ]
      .map((r) => {
        const st = rc[r.k] || { done: 0, total: 0 };
        return `<span class="ach-rarity-stat rarity-${r.k}"><i></i>${r.label}: <strong>${st.done}/${st.total}</strong></span>`;
      })
      .join("");

    const cardsHtml =
      visible.length === 0
        ? `<div class="ach-empty-state">Không có huy hiệu nào khớp với bộ lọc hiện tại.</div>`
        : visible
            .map((a) => {
              return `
                <div class="ach-item rarity-${a.rarity} ${a.done ? "is-unlocked" : "is-locked"}">
                  <div class="ach-icon-wrap" aria-hidden="true">
                    <span class="material-symbols-outlined">${a.icon}</span>
                  </div>
                  <div class="ach-body">
                    <div class="ach-title-row">
                      <span class="ach-title">${escapeHtml(a.title)}</span>
                      <span class="ach-xp-tag">+${a.xp} XP</span>
                    </div>
                    <p class="ach-desc">${escapeHtml(a.desc)}</p>
                    <div class="ach-meta-foot">
                      <span class="ach-tier-tag rarity-${a.rarity}">${escapeHtml(a.rarityLabel)}</span>
                      <span class="ach-count">${a.done ? "✓ Đã mở" : escapeHtml(a.progressLabel)}</span>
                    </div>
                    <div class="ach-bar-track">
                      <div class="ach-bar-fill" style="width: ${a.pct}%"></div>
                    </div>
                  </div>
                </div>
              `;
            })
            .join("");

    return `
      <section class="profile-card profile-ach-vault" aria-label="Kho thành tựu và huy hiệu">
        <div class="profile-section-head ach-vault-head">
          <div>
            <h2 class="profile-section-title">
              <span class="material-symbols-outlined" aria-hidden="true">emoji_events</span>
              <span>Kho Thành Tựu &amp; Huy Hiệu (${evalRes.total} Huy Hiệu)</span>
            </h2>
            <div class="ach-rarity-bar">${raritySummaryHtml}</div>
          </div>
          <div class="ach-vault-badges">
            <span class="ach-xp-total-pill">
              <span class="material-symbols-outlined" aria-hidden="true">auto_awesome</span>
              <strong>${evalRes.totalXp.toLocaleString("vi-VN")}</strong> / ${evalRes.maxXp.toLocaleString("vi-VN")} XP
            </span>
            <span class="profile-pill-count">${evalRes.unlockedCount} / ${evalRes.total} đã mở</span>
          </div>
        </div>

        <div class="ach-vault-controls">
          <div class="ach-cat-tabs" role="tablist" aria-label="Lọc danh mục thành tựu">
            ${catTabsHtml}
          </div>
          <div class="ach-filter-row">
            <div class="ach-search-wrap">
              <span class="material-symbols-outlined" aria-hidden="true">search</span>
              <input
                type="search"
                id="achSearchInput"
                class="ach-search-input"
                placeholder="Tìm trong ${evalRes.total} huy hiệu (VD: OOP, 100 ngày, Noel, Điểm 10)..."
                value="${escapeHtml(achSearchQuery)}"
              />
            </div>
            <div class="ach-status-group" role="tablist" aria-label="Lọc trạng thái mở khóa">
              <button type="button" class="ach-status-btn ${achStatusFilter === "all" ? "is-active" : ""}" data-ach-status="all">Tất cả (${filtered.length})</button>
              <button type="button" class="ach-status-btn ${achStatusFilter === "unlocked" ? "is-active" : ""}" data-ach-status="unlocked">Đã mở (${evalRes.unlockedCount})</button>
              <button type="button" class="ach-status-btn ${achStatusFilter === "locked" ? "is-active" : ""}" data-ach-status="locked">Chưa mở (${evalRes.total - evalRes.unlockedCount})</button>
            </div>
          </div>
        </div>

        <div class="ach-grid ach-grid-vault">
          ${cardsHtml}
        </div>

        ${
          hasMore
            ? `
          <div class="ach-expand-row">
            <button type="button" class="btn-bento-secondary" id="achExpandAllBtn">
              <span class="material-symbols-outlined" aria-hidden="true">unfold_more</span>
              <span>Xem toàn bộ ${filtered.length} huy hiệu</span>
            </button>
          </div>
        `
            : achShowAll && !autoExpand && filtered.length > 18
            ? `
          <div class="ach-expand-row">
            <button type="button" class="btn-bento-secondary" id="achCollapseBtn">
              <span class="material-symbols-outlined" aria-hidden="true">unfold_less</span>
              <span>Thu gọn hiển thị</span>
            </button>
          </div>
        `
            : ""
        }
      </section>
    `;
  }

  function renderRecentFeedCard(recentItems) {
    const bodyHtml =
      recentItems.length === 0
        ? `
          <div class="profile-empty-feed">
            <span class="material-symbols-outlined" aria-hidden="true">history_edu</span>
            <p>Chưa có hoạt động nào được ghi nhận. Hãy hoàn thành bài tập đầu tiên để thắp sáng ô xanh trên biểu đồ thành tựu nhé!</p>
            <button type="button" class="btn-profile-cta" data-profile-cmd="go-quiz">
              <span class="material-symbols-outlined" aria-hidden="true">play_arrow</span>
              <span>Bắt đầu luyện đề ngay</span>
            </button>
          </div>
        `
        : `<div class="recent-feed-list">
            ${recentItems
              .map(
                (it) => `
              <div class="recent-feed-item">
                <span class="recent-dot kind-${it.kind}" aria-hidden="true"></span>
                <div class="recent-item-main">
                  <div class="recent-item-top">
                    <span class="recent-badge kind-${it.kind}">${escapeHtml(it.badge)}</span>
                    <span class="recent-time">${escapeHtml(formatRelativeTime(it.ts))}</span>
                  </div>
                  <div class="recent-title">${escapeHtml(it.title)}</div>
                  <div class="recent-meta">${escapeHtml(it.meta)}</div>
                </div>
              </div>
            `
              )
              .join("")}
          </div>`;

    return `
      <section class="profile-card profile-feed-card" aria-label="Hoạt động gần đây">
        <div class="profile-section-head">
          <h2 class="profile-section-title">
            <span class="material-symbols-outlined" aria-hidden="true">schedule</span>
            <span>Hoạt động gần đây</span>
          </h2>
          <span class="profile-pill-count">${recentItems.length} mục mới nhất</span>
        </div>
        ${bodyHtml}
      </section>
    `;
  }

  function renderDonutSvg(breakdown) {
    const r = 52;
    const circ = 2 * Math.PI * r;
    const total = Math.max(1, breakdown.grandTotal);
    const pyLen = (breakdown.pyDone / total) * circ;
    const ctLen = (breakdown.ctDone / total) * circ;
    const codeLen = (breakdown.codeDone / total) * circ;

    return `
      <div class="profile-donut-wrap">
        <svg class="profile-donut-svg" viewBox="0 0 128 128" aria-hidden="true">
          <circle cx="64" cy="64" r="${r}" fill="none" stroke="rgba(157,179,174,0.14)" stroke-width="9"/>
          ${
            pyLen > 0
              ? `<circle cx="64" cy="64" r="${r}" fill="none" stroke="#38B593" stroke-width="9" stroke-linecap="round"
                  stroke-dasharray="${pyLen.toFixed(2)} ${circ.toFixed(2)}" stroke-dashoffset="0" transform="rotate(-90 64 64)"/>`
              : ""
          }
          ${
            ctLen > 0
              ? `<circle cx="64" cy="64" r="${r}" fill="none" stroke="#E6B85C" stroke-width="9" stroke-linecap="round"
                  stroke-dasharray="${ctLen.toFixed(2)} ${circ.toFixed(2)}" stroke-dashoffset="${(-pyLen).toFixed(2)}" transform="rotate(-90 64 64)"/>`
              : ""
          }
          ${
            codeLen > 0
              ? `<circle cx="64" cy="64" r="${r}" fill="none" stroke="#38BDF8" stroke-width="9" stroke-linecap="round"
                  stroke-dasharray="${codeLen.toFixed(2)} ${circ.toFixed(2)}" stroke-dashoffset="${(-(pyLen + ctLen)).toFixed(2)}" transform="rotate(-90 64 64)"/>`
              : ""
          }
        </svg>
        <div class="profile-donut-center">
          <div class="profile-donut-val">${breakdown.grandSolved}</div>
          <div class="profile-donut-sub">/ ${breakdown.grandTotal} bài</div>
        </div>
      </div>
    `;
  }

  function getInitials(name, email) {
    const raw = (name || email || "U").trim();
    const parts = raw.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return raw.slice(0, 2).toUpperCase();
  }

  function renderProfileWorkspace(containerEl, ctx) {
    if (!containerEl || !ctx || !ctx.user) return;

    const u = ctx.user;
    const isAdmin = u.role === "admin";
    const activityMap = buildUnifiedActivityMap(ctx.progress);
    const breakdown = computeFullBreakdown(ctx.progress, ctx.totals);

    // Overall streaks for hero card
    const now = new Date();
    const yearAgo = new Date(now.getFullYear(), now.getMonth() - 11, 1);
    const yearStats = computeStreaks(activityMap, yearAgo, now);
    const rank = getRankInfo(breakdown.grandSolved);
    const recentItems = buildRecentFeed(ctx.progress, breakdown.allExams);

    const pyPct = Math.round((breakdown.pyDone / Math.max(1, breakdown.pyTotal)) * 100);
    const ctPct = Math.round((breakdown.ctDone / Math.max(1, breakdown.ctTotal)) * 100);
    const codePct = Math.round((breakdown.codeDone / Math.max(1, breakdown.codeTotal)) * 100);

    const joinedStr = u.createdAt ? formatDateVi(toDateKey(new Date(u.createdAt))) : "UET 2026";

    containerEl.innerHTML = `
      <div class="profile-page-shell">
        <div class="profile-top-bar">
          <button type="button" class="btn-back-list" data-profile-cmd="back">
            <span class="material-symbols-outlined" aria-hidden="true">arrow_back</span>
            <span>Quay lại luyện tập</span>
          </button>
          <div class="profile-top-actions">
            <button type="button" class="btn-profile-ghost" data-profile-cmd="edit-account">
              <span class="material-symbols-outlined" aria-hidden="true">edit</span>
              <span>Đổi tên &amp; mật khẩu</span>
            </button>
            <button type="button" class="btn-profile-ghost" data-profile-cmd="sync-now">
              <span class="material-symbols-outlined" aria-hidden="true">cloud_sync</span>
              <span>Đồng bộ Cloud</span>
            </button>
            <button type="button" class="btn-profile-ghost danger" data-profile-cmd="logout">
              <span class="material-symbols-outlined" aria-hidden="true">logout</span>
              <span>Đăng xuất</span>
            </button>
          </div>
        </div>

        <!-- ROW 1: HERO IDENTITY + SOLVED OVERVIEW -->
        <div class="profile-hero-grid">
          <section class="profile-card profile-identity-card">
            <div class="profile-identity-top">
              <div class="profile-avatar-ring">
                <span class="profile-avatar-initials">${escapeHtml(getInitials(u.name, u.email))}</span>
                <img src="uet_logo.png" alt="" class="profile-avatar-crest" aria-hidden="true" />
              </div>
              <div class="profile-identity-meta">
                <div class="profile-name-row">
                  <h1 class="profile-display-name">${escapeHtml(u.name || u.email)}</h1>
                  <span class="role-badge ${isAdmin ? "admin" : "student"}">
                    ${isAdmin ? "Quản trị viên" : "Sinh viên UET"}
                  </span>
                </div>
                <p class="profile-email-line">${escapeHtml(u.email)} · Tham gia ${escapeHtml(joinedStr)}</p>
                <div class="profile-rank-pill ${rank.tier}">
                  <span class="material-symbols-outlined" aria-hidden="true">${rank.icon}</span>
                  <span>${escapeHtml(rank.title)}</span>
                </div>
              </div>
            </div>

            <div class="profile-quick-metrics">
              <div class="profile-metric-tile">
                <span class="profile-metric-label">Chuỗi hiện tại</span>
                <span class="profile-metric-val is-flame">
                  <span class="material-symbols-outlined" aria-hidden="true">local_fire_department</span>
                  ${yearStats.currentStreak} ngày
                </span>
              </div>
              <div class="profile-metric-tile">
                <span class="profile-metric-label">Tổng lượt nộp</span>
                <span class="profile-metric-val">${breakdown.totalValidSubs}</span>
              </div>
              <div class="profile-metric-tile">
                <span class="profile-metric-label">Đề thi đã nộp</span>
                <span class="profile-metric-val">${breakdown.examsCount}</span>
              </div>
              <div class="profile-metric-tile">
                <span class="profile-metric-label">Điểm cao nhất</span>
                <span class="profile-metric-val is-gold">${breakdown.bestScore10 > 0 ? breakdown.bestScore10 + "/10" : "—"}</span>
              </div>
            </div>
          </section>

          <section class="profile-card profile-solved-card" aria-label="Tổng quan tiến độ giải bài">
            <div class="profile-section-head">
              <h2 class="profile-section-title">
                <span class="material-symbols-outlined" aria-hidden="true">donut_large</span>
                <span>Tổng quan tiến độ</span>
              </h2>
              <span class="profile-pill-count">${Math.round((breakdown.grandSolved / Math.max(1, breakdown.grandTotal)) * 100)}% tổng kho</span>
            </div>

            <div class="profile-solved-body">
              ${renderDonutSvg(breakdown)}
              <div class="profile-breakdown-list">
                <div class="profile-bk-row">
                  <div class="profile-bk-head">
                    <span class="profile-bk-name"><i class="bk-dot dot-py"></i>120 Bài Python</span>
                    <span class="profile-bk-val"><strong>${breakdown.pyDone}</strong> / ${breakdown.pyTotal}</span>
                  </div>
                  <div class="profile-bk-track"><div class="profile-bk-fill fill-py" style="width:${pyPct}%"></div></div>
                </div>

                <div class="profile-bk-row">
                  <div class="profile-bk-head">
                    <span class="profile-bk-name"><i class="bk-dot dot-ct"></i>100 Câu Tư Duy TT</span>
                    <span class="profile-bk-val"><strong>${breakdown.ctDone}</strong> / ${breakdown.ctTotal}</span>
                  </div>
                  <div class="profile-bk-track"><div class="profile-bk-fill fill-ct" style="width:${ctPct}%"></div></div>
                </div>

                <div class="profile-bk-row">
                  <div class="profile-bk-head">
                    <span class="profile-bk-name"><i class="bk-dot dot-code"></i>Viết Code &amp; Thuật Toán</span>
                    <span class="profile-bk-val"><strong>${breakdown.codeDone}</strong> / ${breakdown.codeTotal}</span>
                  </div>
                  <div class="profile-bk-track"><div class="profile-bk-fill fill-code" style="width:${codePct}%"></div></div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <!-- ROW 2: LEETCODE-STYLE YEARLY ACTIVITY HEATMAP & MONTHLY HEX BADGES -->
        ${renderHeatmapCard(activityMap)}

        <!-- ROW 3: FULL 108-ACHIEVEMENT TROPHY VAULT -->
        ${renderAchievementsGrid(ctx.progress, breakdown, yearStats, activityMap)}

        <!-- ROW 4: RECENT ACTIVITY TIMELINE -->
        ${renderRecentFeedCard(recentItems)}
      </div>
    `;

    // Wire local controls cleanly (replace previous listeners via fresh DOM inside containerEl)
    const yearSel = containerEl.querySelector("#profileHeatmapYearSelect");
    if (yearSel) {
      yearSel.addEventListener("change", () => {
        selectedYearMode = yearSel.value || "current";
        renderProfileWorkspace(containerEl, ctx);
      });
    }

    containerEl.querySelectorAll("[data-ach-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        achCategoryFilter = btn.getAttribute("data-ach-cat") || "all";
        renderProfileWorkspace(containerEl, ctx);
      });
    });

    containerEl.querySelectorAll("[data-ach-status]").forEach((btn) => {
      btn.addEventListener("click", () => {
        achStatusFilter = btn.getAttribute("data-ach-status") || "all";
        renderProfileWorkspace(containerEl, ctx);
      });
    });

    const achInp = containerEl.querySelector("#achSearchInput");
    if (achInp) {
      achInp.addEventListener("input", () => {
        const pos = achInp.selectionStart;
        achSearchQuery = achInp.value || "";
        renderProfileWorkspace(containerEl, ctx);
        const fresh = containerEl.querySelector("#achSearchInput");
        if (fresh) {
          fresh.focus();
          try { fresh.setSelectionRange(pos, pos); } catch (_) {}
        }
      });
    }

    const expBtn = containerEl.querySelector("#achExpandAllBtn");
    if (expBtn) {
      expBtn.addEventListener("click", () => {
        achShowAll = true;
        renderProfileWorkspace(containerEl, ctx);
      });
    }

    const colBtn = containerEl.querySelector("#achCollapseBtn");
    if (colBtn) {
      colBtn.addEventListener("click", () => {
        achShowAll = false;
        renderProfileWorkspace(containerEl, ctx);
      });
    }

    containerEl.querySelectorAll("[data-profile-cmd]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cmd = btn.getAttribute("data-profile-cmd");
        const cb = ctx.callbacks || {};
        if (cmd === "back" && cb.onBack) cb.onBack();
        else if (cmd === "go-quiz" && cb.onGoQuiz) cb.onGoQuiz();
        else if (cmd === "edit-account" && cb.onEditAccount) cb.onEditAccount();
        else if (cmd === "sync-now" && cb.onSyncNow) cb.onSyncNow();
        else if (cmd === "logout" && cb.onLogout) cb.onLogout();
      });
    });
  }

  window.UET_PROFILE_UI = {
    render: renderProfileWorkspace,
    toDateKey,
    buildUnifiedActivityMap,
  };
})();
