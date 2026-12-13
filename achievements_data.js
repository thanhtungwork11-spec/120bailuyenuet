(function () {
  "use strict";

  const CATEGORIES = [
    { key: "all", label: "Tất cả", icon: "emoji_events" },
    { key: "milestone", label: "Cột mốc", icon: "flag" },
    { key: "streak", label: "Chuỗi ngày", icon: "local_fire_department" },
    { key: "python_quiz", label: "120 Python", icon: "menu_book" },
    { key: "ct_quiz", label: "100 CT UET", icon: "psychology" },
    { key: "coding_py", label: "Code Python", icon: "terminal" },
    { key: "algo_lc", label: "Thuật toán & LC75", icon: "hub" },
    { key: "exams", label: "Phòng thi", icon: "fact_check" },
    { key: "special", label: "Đặc biệt & Noel", icon: "ac_unit" },
  ];

  const RARITY_META = {
    common: { label: "Đồng", xp: 10 },
    rare: { label: "Bạc", xp: 25 },
    epic: { label: "Vàng", xp: 50 },
    legendary: { label: "Huyền thoại", xp: 100 },
  };

  function countDone(mapObj) {
    if (!mapObj || typeof mapObj !== "object") return 0;
    let c = 0;
    for (const v of Object.values(mapObj)) {
      if (v && v.completed) c++;
    }
    return c;
  }

  function countSubs(mapObj) {
    if (!mapObj || typeof mapObj !== "object") return 0;
    let s = 0;
    for (const v of Object.values(mapObj)) {
      if (v) s += Number(v.validSubmissions) || 0;
    }
    return s;
  }

  function loadPyCodeExamHistorySafe() {
    try {
      const raw = localStorage.getItem("py_uet_random_code_exam_hist_v1");
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function computeMetrics(progress, breakdown, streakStats, activityMap) {
    const p = progress || {};
    const pyCodeExams = loadPyCodeExamHistorySafe();
    const pyCodeBest100 = pyCodeExams.reduce((mx, h) => Math.max(mx, Number(h.totalPoints) || 0), 0);
    const pyCodeBest10 = pyCodeExams.reduce((mx, h) => Math.max(mx, Number(h.score10) || 0), 0);

    const pyDone = breakdown.pyDone || 0;
    const ctDone = breakdown.ctDone || 0;
    const codeDone = breakdown.codeDone || 0;
    const algoDone = breakdown.algoDone || 0;
    const grandSolved = breakdown.grandSolved || 0;

    const pyQuizSubs = countSubs(p.pyProgress);
    const pyCodeStores = [
      p.codingProgress, p.coding2Progress, p.coding3Progress, p.coding4Progress, p.coding5Progress,
      p.coding6Progress, p.coding7Progress, p.coding8Progress, p.coding9Progress, p.coding10Progress,
    ];
    let codingPyDone = 0;
    for (const st of pyCodeStores) codingPyDone += countDone(st);

    const lc75Done = countDone(p.lc75Progress);
    const c1SetMap = countDone(p.codingProgress);
    const c2Matrix = countDone(p.coding2Progress);
    const c3String = countDone(p.coding3Progress);
    const c4Oop = countDone(p.coding4Progress);
    const c5Lab8 = countDone(p.coding5Progress);
    const c6Week6 = countDone(p.coding6Progress);
    const c7Loop = countDone(p.coding7Progress);
    const c8Func = countDone(p.coding8Progress);
    const c9Sieve = countDone(p.coding9Progress);
    const c10Sort = countDone(p.coding10Progress);

    let maxDailySubs = 0;
    let decSubs = 0;
    const activeMonthsSet = new Set();
    let totalActiveDaysAll = 0;
    for (const [k, v] of Object.entries(activityMap || {})) {
      const n = Number(v) || 0;
      if (n > 0) {
        totalActiveDaysAll++;
        if (n > maxDailySubs) maxDailySubs = n;
        if (k.slice(5, 7) === "12") decSubs += n;
        activeMonthsSet.add(k.slice(0, 7));
      }
    }

    const totalExams = (breakdown.examsCount || 0) + pyCodeExams.length;
    const bestScore10 = Math.max(breakdown.bestScore10 || 0, pyCodeBest10);
    const all3Fronts = pyDone >= 1 && ctDone >= 1 && codeDone >= 1 ? 1 : 0;

    return {
      grandSolved,
      totalValidSubs: breakdown.totalValidSubs || 0,
      maxStreak: streakStats.maxStreak || 0,
      currentStreak: streakStats.currentStreak || 0,
      activeDays: Math.max(streakStats.activeDays || 0, totalActiveDaysAll),
      pyDone,
      pyQuizSubs,
      ctDone,
      quizCombined: pyDone + ctDone,
      codeDone,
      codingPyDone,
      algoDone,
      lc75Done,
      c1SetMap,
      c2Matrix,
      c3String,
      c4Oop,
      c5Lab8,
      c6Week6,
      c7Loop,
      c8Func,
      c9Sieve,
      c10Sort,
      totalExams,
      bestScore10,
      pyCodeExamsCount: pyCodeExams.length,
      pyCodeBest100,
      maxDailySubs,
      decSubs,
      activeMonths: activeMonthsSet.size,
      all3Fronts,
    };
  }

  function makeDef(id, cat, rarity, icon, title, desc, metricKey, goal, opts) {
    return {
      id,
      cat,
      rarity,
      icon,
      title,
      desc,
      metricKey,
      goal,
      ...(opts || {}),
    };
  }

  const ACHIEVEMENT_DEFS = [
    // ==================== 1. CỘT MỐC TỔNG TIẾN ĐỘ (14) ====================
    makeDef("ms_1", "milestone", "common", "rocket_launch", "Khởi đầu rực rỡ", "Hoàn thành bài tập đầu tiên trên hệ thống", "grandSolved", 1),
    makeDef("ms_5", "milestone", "common", "looks_5", "Bước chạy đà", "Hoàn thành tổng cộng 5 bài tập bất kỳ", "grandSolved", 5),
    makeDef("ms_10", "milestone", "common", "stars", "Chạm mốc 10 bài", "Hoàn thành 10 bài tập trên hệ thống", "grandSolved", 10),
    makeDef("ms_20", "milestone", "common", "trending_up", "Vào guồng luyện đề", "Hoàn thành tổng cộng 20 bài tập", "grandSolved", 20),
    makeDef("ms_35", "milestone", "rare", "workspace_premium", "Tăng tốc ổn định", "Hoàn thành tổng cộng 35 bài tập", "grandSolved", 35),
    makeDef("ms_50", "milestone", "rare", "military_tech", "Cột mốc 50 bài", "Hoàn thành 50 bài tập trên toàn kho", "grandSolved", 50),
    makeDef("ms_75", "milestone", "rare", "auto_awesome", "Học giả cần mẫn", "Hoàn thành tổng cộng 75 bài tập", "grandSolved", 75),
    makeDef("ms_100", "milestone", "epic", "emoji_events", "Câu lạc bộ 100 Bài", "Vượt qua cột mốc 100 bài hoàn thành", "grandSolved", 100),
    makeDef("ms_150", "milestone", "epic", "diamond", "Chiến binh 150 Bài", "Hoàn thành 150 bài tập trắc nghiệm & code", "grandSolved", 150),
    makeDef("ms_200", "milestone", "epic", "verified", "Bậc thầy 200 Bài", "Hoàn thành 200 bài tập trên hệ thống", "grandSolved", 200),
    makeDef("ms_300", "milestone", "epic", "crown", "Thống lĩnh 300 Bài", "Hoàn thành 300 bài tập toàn hệ thống", "grandSolved", 300),
    makeDef("ms_400", "milestone", "legendary", "trophy", "Đại Kiện Tướng 400", "Chinh phục 400 bài tập UET", "grandSolved", 400),
    makeDef("ms_550", "milestone", "legendary", "social_leaderboard", "Huyền thoại 550+", "Hoàn thành 550 bài trên toàn nền tảng", "grandSolved", 550),
    makeDef("ms_726", "milestone", "legendary", "public", "Chinh Phục Tuyệt Đối", "Hoàn thành toàn bộ 726 bài tập của kho UET", "grandSolved", 726),

    // ==================== 2. CHUỖI NGÀY & CHĂM CHỈ (14) ====================
    makeDef("st_2", "streak", "common", "local_fire_department", "Hai ngày nối tiếp", "Duy trì chuỗi học 2 ngày liên tiếp", "maxStreak", 2),
    makeDef("st_3", "streak", "common", "local_fire_department", "Ba ngày bền bỉ", "Đạt chuỗi 3 ngày hoạt động liên tiếp", "maxStreak", 3),
    makeDef("st_5", "streak", "common", "local_fire_department", "Tuần học đầu tiên", "Đạt chuỗi 5 ngày liên tiếp", "maxStreak", 5),
    makeDef("st_7", "streak", "rare", "whatshot", "Ngọn lửa 7 ngày", "Đạt chuỗi 7 ngày học liên tiếp không nghỉ", "maxStreak", 7),
    makeDef("st_10", "streak", "rare", "whatshot", "Thói quen 10 ngày", "Đạt chuỗi 10 ngày hoạt động liên tiếp", "maxStreak", 10),
    makeDef("st_14", "streak", "rare", "bolt", "Hai tuần rực lửa", "Duy trì chuỗi 14 ngày liên tiếp", "maxStreak", 14),
    makeDef("st_21", "streak", "epic", "bolt", "Kỷ luật 21 ngày", "Hình thành thói quen thép 21 ngày liên tiếp", "maxStreak", 21),
    makeDef("st_30", "streak", "epic", "flare", "Tròn 1 tháng bất bại", "Đạt chuỗi 30 ngày học liên tiếp", "maxStreak", 30),
    makeDef("st_45", "streak", "epic", "flare", "Chiến thần 45 ngày", "Duy trì chuỗi 45 ngày liên tiếp", "maxStreak", 45),
    makeDef("st_60", "streak", "legendary", "auto_mode", "Hai tháng không nghỉ", "Đạt chuỗi 60 ngày học liên tiếp", "maxStreak", 60),
    makeDef("st_100", "streak", "legendary", "sunny", "Bất tử 100 ngày", "Đạt chuỗi 100 ngày học liên tiếp huyền thoại", "maxStreak", 100),
    makeDef("ad_5", "streak", "common", "calendar_today", "5 ngày lên lớp", "Tích lũy 5 ngày có lượt nộp bài", "activeDays", 5),
    makeDef("ad_15", "streak", "rare", "event_available", "15 ngày tích cực", "Tích lũy 15 ngày hoạt động trên hệ thống", "activeDays", 15),
    makeDef("ad_30", "streak", "epic", "date_range", "30 ngày luyện công", "Tích lũy 30 ngày hoạt động tích cực", "activeDays", 30),

    // ==================== 3. 120 BÀI PYTHON HARDCORE (14) ====================
    makeDef("py_1", "python_quiz", "common", "code", "Giải mã dòng đầu", "Hoàn thành bài đầu tiên trong 120 Bài Python", "pyDone", 1),
    makeDef("py_5", "python_quiz", "common", "code", "Khởi động Python", "Hoàn thành 5 bài trong 120 Bài Python", "pyDone", 5),
    makeDef("py_10", "python_quiz", "common", "code_blocks", "10 bài Trace Code", "Hoàn thành 10 bài trong 120 Bài Python", "pyDone", 10),
    makeDef("py_20", "python_quiz", "common", "code_blocks", "Nắm chắc nền tảng", "Hoàn thành 20 bài trong 120 Bài Python", "pyDone", 20),
    makeDef("py_30", "python_quiz", "rare", "integration_instructions", "Thợ săn 120 Python", "Hoàn thành 30 bài Python Hardcore", "pyDone", 30),
    makeDef("py_45", "python_quiz", "rare", "integration_instructions", "Chuyên sâu Python", "Hoàn thành 45 bài trong 120 Bài Python", "pyDone", 45),
    makeDef("py_60", "python_quiz", "rare", "star_half", "Nửa chặng 120 Bài", "Chinh phục 60/120 bài Python Hardcore", "pyDone", 60),
    makeDef("py_75", "python_quiz", "epic", "memory", "Bắt bài mọi bẫy", "Hoàn thành 75/120 bài Python Hardcore", "pyDone", 75),
    makeDef("py_90", "python_quiz", "epic", "memory", "Tinh thông lõi Python", "Hoàn thành 90/120 bài Python Hardcore", "pyDone", 90),
    makeDef("py_105", "python_quiz", "epic", "shield", "Cận đích 120 Bài", "Hoàn thành 105/120 bài Python Hardcore", "pyDone", 105),
    makeDef("py_120", "python_quiz", "legendary", "workspace_premium", "Vua 120 Bài Python", "Hoàn thành trọn vẹn 120/120 bài Python Hardcore", "pyDone", 120),
    makeDef("pysub_10", "python_quiz", "common", "send", "10 lượt nộp Python", "Đạt 10 lượt nộp hợp lệ phần 120 Python", "pyQuizSubs", 10),
    makeDef("pysub_50", "python_quiz", "rare", "send", "50 lượt nộp Python", "Đạt 50 lượt nộp hợp lệ phần 120 Python", "pyQuizSubs", 50),
    makeDef("pysub_150", "python_quiz", "epic", "send", "150 lượt nộp Python", "Đạt 150 lượt nộp hợp lệ phần 120 Python", "pyQuizSubs", 150),

    // ==================== 4. 100 CÂU TƯ DUY TÍNH TOÁN UET (12) ====================
    makeDef("ct_1", "ct_quiz", "common", "psychology", "Mở khóa Tư duy TT", "Hoàn thành câu đầu tiên trong 100 Câu CT UET", "ctDone", 1),
    makeDef("ct_5", "ct_quiz", "common", "psychology", "Làm quen 100 CT", "Hoàn thành 5 câu trong 100 Câu CT UET", "ctDone", 5),
    makeDef("ct_10", "ct_quiz", "common", "lightbulb", "Tư duy rõ nét", "Hoàn thành 10 câu trong 100 Câu CT UET", "ctDone", 10),
    makeDef("ct_20", "ct_quiz", "common", "lightbulb", "Vững lý thuyết UET", "Hoàn thành 20 câu trong 100 Câu CT UET", "ctDone", 20),
    makeDef("ct_30", "ct_quiz", "rare", "school", "Học viên 100 CT", "Hoàn thành 30 câu trong 100 Câu CT UET", "ctDone", 30),
    makeDef("ct_45", "ct_quiz", "rare", "school", "Sẵn sàng Giữa kỳ", "Hoàn thành 45/100 câu CT UET", "ctDone", 45),
    makeDef("ct_60", "ct_quiz", "rare", "auto_stories", "Vượt quá bán 100 CT", "Hoàn thành 60/100 câu CT UET", "ctDone", 60),
    makeDef("ct_75", "ct_quiz", "epic", "auto_stories", "Chuyên gia Tư duy TT", "Hoàn thành 75/100 câu CT UET", "ctDone", 75),
    makeDef("ct_90", "ct_quiz", "epic", "verified", "Chạm đỉnh 100 CT", "Hoàn thành 90/100 câu CT UET", "ctDone", 90),
    makeDef("ct_100", "ct_quiz", "legendary", "emoji_events", "Bậc Thầy 100 CT UET", "Hoàn thành trọn vẹn 100/100 câu CT UET", "ctDone", 100),
    makeDef("qz_50", "ct_quiz", "rare", "menu_book", "50 câu Trắc nghiệm", "Hoàn thành tổng 50 câu (120 Python + 100 CT)", "quizCombined", 50),
    makeDef("qz_220", "ct_quiz", "legendary", "military_tech", "Toàn Bích Trắc Nghiệm", "Hoàn thành trọn vẹn 220/220 câu Trắc nghiệm", "quizCombined", 220),

    // ==================== 5. LỘ TRÌNH VIẾT CODE PYTHON (16) ====================
    makeDef("cp_1", "coding_py", "common", "terminal", "Hello, Python IDE!", "AC bài Viết Code Python đầu tiên", "codingPyDone", 1),
    makeDef("cp_5", "coding_py", "common", "terminal", "5 bài AC đầu tay", "AC 5 bài trong lộ trình Lập trình Python", "codingPyDone", 5),
    makeDef("cp_15", "coding_py", "common", "developer_mode", "Lập trình viên tập sự", "AC 15 bài trong Lập trình Python", "codingPyDone", 15),
    makeDef("cp_30", "coding_py", "rare", "developer_mode", "Chiến binh Viết Code", "AC 30 bài trong Lập trình Python", "codingPyDone", 30),
    makeDef("cp_50", "coding_py", "rare", "laptop_mac", "50 bài AC sắc bén", "AC 50 bài trong Lập trình Python", "codingPyDone", 50),
    makeDef("cp_80", "coding_py", "epic", "laptop_mac", "Kỹ sư Python UET", "AC 80 bài trong Lập trình Python", "codingPyDone", 80),
    makeDef("cp_120", "coding_py", "epic", "data_object", "Cao thủ 120 bài Code", "AC 120 bài trong Lập trình Python", "codingPyDone", 120),
    makeDef("cp_180", "coding_py", "epic", "architecture", "Đại sư Lập trình Python", "AC 180 bài trong Lập trình Python", "codingPyDone", 180),
    makeDef("cp_266", "coding_py", "legendary", "diamond", "Chinh Phục 266 Bài Python", "Hoàn thành toàn bộ 266 bài Lộ trình Python", "codingPyDone", 266),
    makeDef("cp_loop", "coding_py", "rare", "loop", "Chúa tể Vòng lặp", "AC ít nhất 10 bài phần Bước 01 (Vòng lặp)", "c7Loop", 10),
    makeDef("cp_func", "coding_py", "rare", "calculate", "Bậc thầy Lý thuyết số", "AC ít nhất 10 bài phần Bước 02 (Hàm & Số học)", "c8Func", 10),
    makeDef("cp_str", "coding_py", "rare", "text_fields", "Nghệ nhân Xâu ký tự", "AC ít nhất 10 bài phần Bước 03 (Xâu ký tự)", "c3String", 10),
    makeDef("cp_set", "coding_py", "rare", "dataset", "Tối ưu Set & Dict", "AC ít nhất 7 bài phần Bước 05 (Set Map)", "c1SetMap", 7),
    makeDef("cp_mat", "coding_py", "rare", "grid_on", "Chinh phục Ma trận", "AC ít nhất 10 bài phần Bước 07 (Mảng 2 chiều)", "c2Matrix", 10),
    makeDef("cp_sort", "coding_py", "epic", "sort", "Tốc độ Sắp xếp", "AC ít nhất 10 bài phần Bước 09 (Sắp xếp & Tìm kiếm)", "c10Sort", 10),
    makeDef("cp_oop", "coding_py", "epic", "category", "Kiến trúc sư OOP", "AC ít nhất 10 bài phần Bước 10 (OOP & Kế thừa)", "c4Oop", 10),

    // ==================== 6. THUẬT TOÁN & LEETCODE 75 (14) ====================
    makeDef("al_1", "algo_lc", "common", "hub", "Thuật toán đầu tiên", "AC bài đầu tiên trong Roadmap Thuật toán", "algoDone", 1),
    makeDef("al_5", "algo_lc", "common", "hub", "Nhập môn Giải thuật", "AC 5 bài trong Roadmap Thuật toán", "algoDone", 5),
    makeDef("al_10", "algo_lc", "rare", "account_tree", "Kiến trúc sư Thuật toán", "AC 10 bài trong Roadmap Thuật toán", "algoDone", 10),
    makeDef("al_20", "algo_lc", "rare", "account_tree", "Tư duy Độ phức tạp", "AC 20 bài trong Roadmap Thuật toán", "algoDone", 20),
    makeDef("al_35", "algo_lc", "epic", "polyline", "Chuyên gia Đồ thị & QHD", "AC 35 bài trong Roadmap Thuật toán", "algoDone", 35),
    makeDef("al_55", "algo_lc", "epic", "polyline", "Vượt quá bán Thuật toán", "AC 55/110 bài Thuật toán TheAlgorithms", "algoDone", 55),
    makeDef("al_80", "algo_lc", "legendary", "bolt", "Chiến thần CP UET", "AC 80/110 bài Thuật toán TheAlgorithms", "algoDone", 80),
    makeDef("al_110", "algo_lc", "legendary", "trophy", "Thánh Nhân Giải Thuật", "Hoàn thành trọn bộ 110/110 bài Thuật toán", "algoDone", 110),
    makeDef("lc_1", "algo_lc", "common", "flash_on", "Chào sân LeetCode 75", "AC bài đầu tiên trong LeetCode 75", "lc75Done", 1),
    makeDef("lc_5", "algo_lc", "common", "flash_on", "5 bài Phỏng vấn", "AC 5 bài trong LeetCode 75", "lc75Done", 5),
    makeDef("lc_15", "algo_lc", "rare", "offline_bolt", "Vượt 15 bài LC75", "AC 15 bài trong LeetCode 75", "lc75Done", 15),
    makeDef("lc_30", "algo_lc", "epic", "offline_bolt", "Sẵn sàng Technical", "AC 30 bài trong LeetCode 75", "lc75Done", 30),
    makeDef("lc_50", "algo_lc", "epic", "stars", "Cao thủ Phỏng vấn", "AC 50/75 bài trong LeetCode 75", "lc75Done", 50),
    makeDef("lc_75", "algo_lc", "legendary", "workspace_premium", "Chinh Phục LeetCode 75", "Hoàn thành trọn vẹn 75/75 bài LeetCode 75", "lc75Done", 75),

    // ==================== 7. PHÒNG THI THỬ & ĐIỂM SỐ (14) ====================
    makeDef("ex_1", "exams", "common", "fact_check", "Thử sức Phòng thi", "Hoàn thành 1 bài thi thử bất kỳ", "totalExams", 1),
    makeDef("ex_2", "exams", "common", "fact_check", "Quen nhịp bấm giờ", "Hoàn thành 2 bài thi thử", "totalExams", 2),
    makeDef("ex_3", "exams", "common", "assignment_turned_in", "Sĩ tử Phòng thi", "Hoàn thành 3 bài thi thử/kiểm tra", "totalExams", 3),
    makeDef("ex_5", "exams", "rare", "assignment_turned_in", "Dày dạn trận mạc", "Hoàn thành 5 bài thi thử", "totalExams", 5),
    makeDef("ex_8", "exams", "rare", "grading", "8 lần vượt vũ môn", "Hoàn thành 8 bài thi thử", "totalExams", 8),
    makeDef("ex_12", "exams", "epic", "grading", "Bản lĩnh phòng thi", "Hoàn thành 12 bài thi thử", "totalExams", 12),
    makeDef("ex_20", "exams", "legendary", "military_tech", "Chiến binh 20 Đề thi", "Hoàn thành 20 bài thi thử trên hệ thống", "totalExams", 20),
    makeDef("sc_5", "exams", "common", "check_circle", "Vượt ngưỡng Đạt (5.0+)", "Đạt từ 5.0/10 trở lên trong 1 bài thi", "bestScore10", 5, { isScore: true }),
    makeDef("sc_65", "exams", "common", "thumb_up", "Xếp loại Khá (6.5+)", "Đạt từ 6.5/10 trở lên trong 1 bài thi", "bestScore10", 6.5, { isScore: true }),
    makeDef("sc_8", "exams", "rare", "star", "Xếp loại Giỏi (8.0+)", "Đạt từ 8.0/10 trở lên trong 1 bài thi", "bestScore10", 8, { isScore: true }),
    makeDef("sc_85", "exams", "rare", "workspace_premium", "Sĩ tử Điểm A (8.5+)", "Đạt từ 8.5/10 trở lên trong 1 bài thi", "bestScore10", 8.5, { isScore: true }),
    makeDef("sc_9", "exams", "epic", "auto_awesome", "Xuất sắc 9.0+", "Đạt từ 9.0/10 trở lên trong 1 bài thi", "bestScore10", 9, { isScore: true }),
    makeDef("sc_95", "exams", "epic", "diamond", "Thủ khoa UET (9.5+)", "Đạt từ 9.5/10 trở lên trong 1 bài thi", "bestScore10", 9.5, { isScore: true }),
    makeDef("sc_10", "exams", "legendary", "emoji_events", "Điểm 10 Tuyệt Đối", "Đạt trọn vẹn 10.0/10 trong 1 bài thi", "bestScore10", 10, { isScore: true }),

    // ==================== 8. ĐẶC BIỆT & MÙA LỄ HỘI NOEL (10) ====================
    makeDef("sp_noel1", "special", "common", "ac_unit", "Noel Không Ngủ · UET", "Có lượt nộp bài luyện tập trong tháng 12", "decSubs", 1),
    makeDef("sp_noel5", "special", "rare", "ac_unit", "Đêm Giáng Sinh Chăm Chỉ", "Đạt 5 lượt nộp bài trong tháng 12", "decSubs", 5),
    makeDef("sp_noel20", "special", "epic", "celebration", "Bão Tuyết 20 Lượt", "Đạt 20 lượt nộp bài trong mùa thi tháng 12", "decSubs", 20),
    makeDef("sp_day5", "special", "common", "speed", "Bùng nổ trong ngày", "Đạt 5 lượt nộp bài trong cùng 1 ngày", "maxDailySubs", 5),
    makeDef("sp_day10", "special", "rare", "speed", "Siêu tốc 10 bài/ngày", "Đạt 10 lượt nộp bài trong cùng 1 ngày", "maxDailySubs", 10),
    makeDef("sp_day20", "special", "epic", "electric_bolt", "Marathon 20 bài/ngày", "Đạt 20 lượt nộp bài trong cùng 1 ngày", "maxDailySubs", 20),
    makeDef("sp_tri", "special", "rare", "diversity_2", "Toàn diện 3 mặt trận", "Giải ít nhất 1 bài ở cả 120 Python, 100 CT và Viết Code", "all3Fronts", 1),
    makeDef("sp_codeexam1", "special", "rare", "timer", "Thí sinh 60 Phút", "Hoàn thành 1 bài thi Code Python 5 câu (60p)", "pyCodeExamsCount", 1),
    makeDef("sp_codeexam80", "special", "epic", "verified_user", "Cao thủ Đề Thi Code", "Đạt từ 80/100 điểm bài thi Code Python 5 câu", "pyCodeBest100", 80),
    makeDef("sp_months3", "special", "legendary", "calendar_month", "Huyền Thoại 3 Mùa", "Hoạt động tích cực ở ít nhất 3 tháng khác nhau", "activeMonths", 3),
  ];

  function evaluateAll(progress, breakdown, streakStats, activityMap) {
    const m = computeMetrics(progress, breakdown, streakStats, activityMap);
    let unlockedCount = 0;
    let totalXp = 0;
    let maxXp = 0;
    const rarityCounts = {
      common: { done: 0, total: 0 },
      rare: { done: 0, total: 0 },
      epic: { done: 0, total: 0 },
      legendary: { done: 0, total: 0 },
    };

    const items = ACHIEVEMENT_DEFS.map((def) => {
      const rawVal = Number(m[def.metricKey]) || 0;
      const done = rawVal >= def.goal;
      const cur = Math.min(def.goal, rawVal);
      const pct = def.goal > 0 ? Math.min(100, Math.round((cur / def.goal) * 100)) : 0;
      const rm = RARITY_META[def.rarity] || RARITY_META.common;

      maxXp += rm.xp;
      rarityCounts[def.rarity].total++;
      if (done) {
        unlockedCount++;
        totalXp += rm.xp;
        rarityCounts[def.rarity].done++;
      }

      const progressLabel = def.isScore
        ? `${rawVal > 0 ? rawVal : 0}/${def.goal}`
        : `${cur}/${def.goal}`;

      return {
        ...def,
        cur,
        rawVal,
        pct,
        done,
        xp: rm.xp,
        rarityLabel: rm.label,
        progressLabel,
      };
    });

    return {
      items,
      total: items.length,
      unlockedCount,
      totalXp,
      maxXp,
      rarityCounts,
      categories: CATEGORIES,
    };
  }

  window.UET_ACHIEVEMENTS = {
    CATEGORIES,
    RARITY_META,
    DEFS: ACHIEVEMENT_DEFS,
    evaluateAll,
  };
})();
