(function () {
  "use strict";

  const CODING_CATEGORIES = {
    python: {
      key: "python",
      label: "Lập trình Python",
      icon: "code",
      heading: "Lập trình Python — Danh sách các Bài (Bài 1–10)",
      desc: "Chọn từng Bài bên dưới để mở danh sách bài tập lập trình Python. Hoàn thành hết các bài tập trong một Bài sẽ tự động đánh dấu hoàn thành.",
    },
    algorithm: {
      key: "algorithm",
      label: "Thuật toán",
      icon: "account_tree",
      heading: "Thuật toán — Lộ trình CTDL&GT & Lập trình thi đấu (TheAlgorithms)",
      desc: "Tổng hợp 10 chuyên đề thuật toán kinh điển từ TheAlgorithms/Python (110 bài viết hàm Python 3 chấm tự động) chia thành 3 chặng: Nền tảng CTDL&GT → Đồ thị, QHD & CTDL → CP Nâng cao.",
    },
    exam: {
      key: "exam",
      label: "Bài kiểm tra",
      icon: "assignment_turned_in",
      heading: "Bài kiểm tra — Đề thi & Kiểm tra tiến độ UET",
      desc: "Tổng hợp các bài thi kiểm tra tiến độ thực hành trên hệ thống UET Coding System (COM1050).",
    },
    lc75: {
      key: "lc75",
      label: "75 problems leetcode",
      icon: "terminal",
      heading: "75 Problems LeetCode (Blind 75)",
      desc: "Bộ 75 bài tập kinh điển luyện phỏng vấn thuật toán (Blind 75) chia theo 10 chủ đề từ Array, Binary, DP, Graph đến Tree và Heap. Tài liệu tham khảo: 14 Patterns to Ace Any Coding Interview Question.",
    },
  };

  const CODING_CATEGORY_ORDER = ["python", "algorithm", "exam", "lc75"];

  const EXAM_SUBTABS = {
    official: {
      key: "official",
      label: "Đề chính thức",
      icon: "verified",
      heading: "Bài kiểm tra — Đề chính thức UET",
      desc: "Tổng hợp các bài thi kiểm tra tiến độ thực hành trên hệ thống UET Coding System (COM1050).",
    },
    bank: {
      key: "bank",
      label: "Kho đề",
      icon: "library_books",
      heading: "Bài kiểm tra — Kho đề luyện tập (Đề 07–16)",
      desc: "10 đề luyện tập mở rộng (50 bài tập) bám sát nền tảng Python COM1050 với bối cảnh thực tế và độ đa dạng kiến thức cao.",
    },
  };
  const EXAM_SUBTAB_ORDER = ["official", "bank"];

  const ALGO_SUBTABS = {
    all: {
      key: "all",
      label: "Tất cả lộ trình",
      icon: "apps",
      heading: "Thuật toán — Toàn bộ Lộ trình CTDL&GT & CP (TheAlgorithms)",
      desc: "10 chuyên đề (110 bài tập) tuyển chọn từ TheAlgorithms/Python, sắp xếp theo lộ trình 3 chặng từ Nền tảng CTDL&GT đến Lập trình thi đấu nâng cao.",
    },
    foundation: {
      key: "foundation",
      label: "Chặng 1 · Nền tảng",
      shortTag: "Nền tảng",
      icon: "foundation",
      heading: "Chặng 1: Nền tảng CTDL&GT (Bài 01–04)",
      desc: "Tìm kiếm nhị phân, Sắp xếp & Chia để trị, Stack/Queue đơn điệu, Linked List, Tham lam & Quay lui.",
    },
    core: {
      key: "core",
      label: "Chặng 2 · Đồ thị & QHD",
      shortTag: "Trọng tâm",
      icon: "hub",
      heading: "Chặng 2: Đồ thị, Quy hoạch động & CTDL nâng cao (Bài 05–07)",
      desc: "BFS/DFS, Dijkstra, Bellman-Ford, Floyd, MST, SCC, Knapsack, LIS/LCS, Bitmask DP, DSU, LCA, BIT, Segment Tree & Trie.",
    },
    advanced: {
      key: "advanced",
      label: "Chặng 3 · CP Nâng cao",
      shortTag: "CP Nâng cao",
      icon: "bolt",
      heading: "Chặng 3: Chuỗi, Số học CP, Hình học & Luồng mạng (Bài 08–10)",
      desc: "KMP, Z-Algorithm, Rabin-Karp, Manacher, Aho-Corasick, Suffix Automaton, Euclid mở rộng, CRT, Bao lồi, Dinic & Hopcroft-Karp.",
    },
  };
  const ALGO_SUBTAB_ORDER = ["all", "foundation", "core", "advanced"];
  const ALGO_TRACK_GROUPS = ["foundation", "core", "advanced"];

  const PYTHON_SUBTABS = {
    all: {
      key: "all",
      label: "Toàn bộ lộ trình",
      icon: "route",
      heading: "Lộ trình Lập Trình Python — Từ Cơ Bản Đến Nâng Cao (10 Bước)",
      desc: "Sắp xếp 10 chuyên đề thực hành Python theo đúng trình tự tư duy: Nền tảng Vòng lặp & Hàm → Cấu trúc Dữ liệu (List, Set, Dict, Ma trận) → Tối ưu Truy vấn, Sắp xếp & OOP.",
    },
    foundation: {
      key: "foundation",
      label: "Chặng 1 · Cơ bản",
      shortTag: "Cơ bản",
      icon: "eco",
      heading: "Chặng 1: Nền tảng Python (Bước 1–3)",
      desc: "Làm chủ vòng lặp for/while, tách hàm, lý thuyết số sơ cấp và kỹ năng xử lý xâu ký tự chuẩn xác.",
    },
    core: {
      key: "core",
      label: "Chặng 2 · Trung cấp",
      shortTag: "Trung cấp",
      icon: "data_object",
      heading: "Chặng 2: Cấu trúc Dữ liệu Python (Bước 4–7)",
      desc: "Thành thạo List, Tuple, Set, Dictionary, List Comprehension và kỹ thuật duyệt Mảng 2 chiều / Ma trận.",
    },
    advanced: {
      key: "advanced",
      label: "Chặng 3 · Nâng cao",
      shortTag: "Nâng cao",
      icon: "rocket_launch",
      heading: "Chặng 3: Tư duy Tối ưu & OOP (Bước 8–10)",
      desc: "Tăng tốc độ chương trình với Sàng Eratosthenes, Mảng cộng dồn, Sắp xếp tùy biến, Hai con trỏ và Lập trình Hướng đối tượng (OOP).",
    },
  };
  const PYTHON_SUBTAB_ORDER = ["all", "foundation", "core", "advanced"];
  const PYTHON_TRACK_GROUPS = ["foundation", "core", "advanced"];
  const PYTHON_ROADMAP_ORDER = [
    "coding-7",  // Bước 1: Vòng lặp
    "coding-8",  // Bước 2: Hàm & Lý thuyết số
    "coding-3",  // Bước 3: Xâu ký tự
    "coding-6",  // Bước 4: List, Tuple, Dict & Ma trận (Week 6)
    "coding",    // Bước 5: Set Map & Mảng 1 chiều
    "coding-5",  // Bước 6: Lab 08 — Viết hàm & Comprehension
    "coding-2",  // Bước 7: Mảng 2 chiều
    "coding-9",  // Bước 8: Sàng NT & Mảng cộng dồn
    "coding-10", // Bước 9: Sắp xếp & Tìm kiếm
    "coding-4",  // Bước 10: OOP & Kế thừa - Đa hình
  ];

  const CODING_MODULES = {
    coding: {
      key: "coding",
      category: "python",
      pyTrack: "core",
      pyStep: 5,
      pyIcon: "dataset",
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
      category: "python",
      pyTrack: "core",
      pyStep: 7,
      pyIcon: "grid_on",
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
    "coding-3": {
      key: "coding-3",
      category: "python",
      pyTrack: "foundation",
      pyStep: 3,
      pyIcon: "text_fields",
      lessonNum: 3,
      lessonBadge: "Bài 03",
      lessonTitle: "Xâu Ký Tự",
      lessonDesc:
        "40 bài tập xử lý ký tự, đếm tần suất, chuẩn hóa tên/email, xâu con, ghép xâu và số nguyên lớn chia hết.",
      topicsTag: "Xâu • Chuẩn hóa • BigInt",
      heading: "Bài 3: Xâu Ký Tự",
      shortLabel: "Bài 3 (Xâu Ký Tự)",
      bannerTheme: "theme-coding-3",
      problems: window.CODING3_PROBLEMS || [],
    },
    "coding-4": {
      key: "coding-4",
      category: "python",
      pyTrack: "advanced",
      pyStep: 10,
      pyIcon: "category",
      lessonNum: 4,
      lessonBadge: "Bài 04",
      lessonTitle: "OOP & Kế Thừa - Đa Hình",
      lessonDesc:
        "30 bài tập lập trình hướng đối tượng: khai báo lớp, chuẩn hóa dữ liệu, sắp xếp danh sách đối tượng, kế thừa lớp Person và đa hình Vehicle.",
      topicsTag: "Class • Sắp xếp • Kế thừa",
      heading: "Bài 4: OOP & Kế Thừa - Đa Hình",
      shortLabel: "Bài 4 (OOP & Kế Thừa)",
      bannerTheme: "theme-coding-4",
      problems: window.CODING4_PROBLEMS || [],
    },
    "coding-5": {
      key: "coding-5",
      category: "python",
      pyTrack: "core",
      pyStep: 6,
      pyIcon: "functions",
      lessonNum: 5,
      lessonBadge: "Bài 05",
      lessonTitle: "Lab 08: Set, Dict, Tuple & Comprehension",
      lessonDesc:
        "13 bài tập viết hàm Python chuẩn Colab Lab 08 về Set, Dict/Map, Tuple, List Comprehension và tư duy thuật toán.",
      topicsTag: "Function • Set/Dict • Comprehension",
      heading: "Bài 5: Lab 08 — Tư Duy Python (Viết Hàm)",
      shortLabel: "Bài 5 (Lab 08 — Viết Hàm)",
      bannerTheme: "theme-coding-5",
      problems: window.CODING5_PROBLEMS || [],
    },
    "coding-6": {
      key: "coding-6",
      category: "python",
      pyTrack: "core",
      pyStep: 4,
      pyIcon: "data_array",
      lessonNum: 6,
      lessonBadge: "Bài 06",
      lessonTitle: "Week 6: List, Tuple, Dictionary & Ma Trận",
      lessonDesc:
        "22 bài tập Week 6 (W6A1–W6A22) về List, Tuple, Dictionary, tổng tích lũy, gộp/lọc từ điển, đường chéo ma trận và tìm kiếm.",
      topicsTag: "List • Tuple • Dict • Ma trận",
      heading: "Bài 6: Week 6 — List, Tuple & Dictionary",
      shortLabel: "Bài 6 (Week 6 — List/Tuple/Dict)",
      bannerTheme: "theme-coding-6",
      problems: window.CODING6_PROBLEMS || [],
    },
    "coding-7": {
      key: "coding-7",
      category: "python",
      pyTrack: "foundation",
      pyStep: 1,
      pyIcon: "loop",
      lessonNum: 7,
      lessonBadge: "Bài 07",
      lessonTitle: "Vòng Lặp (28Tech Contest 2 & Buổi 5 UET)",
      lessonDesc:
        "65 bài tập Vòng lặp toàn diện: 31 bài 28Tech Contest 2 (LP00–LP30) và 34 bài Buổi 5 UET (W4A1–W4A34) gồm tổng dãy, số nguyên tố, Collatz, Fibonacci, vẽ hình và vòng lặp trên chuỗi.",
      topicsTag: "Vòng lặp • Số học • Vẽ hình • Chuỗi",
      heading: "Bài 7: Vòng Lặp (28Tech Contest 2 & Buổi 5 UET)",
      shortLabel: "Bài 7 (Vòng Lặp — 65 bài)",
      bannerTheme: "theme-coding-7",
      problems: window.CODING7_PROBLEMS || [],
    },
    "coding-8": {
      key: "coding-8",
      category: "python",
      pyTrack: "foundation",
      pyStep: 2,
      pyIcon: "calculate",
      lessonNum: 8,
      lessonBadge: "Bài 08",
      lessonTitle: "Hàm & Lý Thuyết Số (Contest 3 — 28Tech)",
      lessonDesc:
        "31 bài tập Hàm & Lý thuyết số (Contest 3 — 28Tech): kiểm tra số nguyên tố, phân tích thừa số nguyên tố, số Sphenic/Smith/Hoàn hảo/Chính phương, Goldbach, Fibonacci và tổng hợp 13 hàm.",
      topicsTag: "Hàm • Số nguyên tố • Fibonacci",
      heading: "Bài 8: Hàm & Lý Thuyết Số (Contest 3 — 28Tech)",
      shortLabel: "Bài 8 (Hàm & Lý Thuyết Số)",
      bannerTheme: "theme-coding-8",
      problems: window.CODING8_PROBLEMS || [],
    },
    "coding-9": {
      key: "coding-9",
      category: "python",
      pyTrack: "advanced",
      pyStep: 8,
      pyIcon: "speed",
      lessonNum: 9,
      lessonBadge: "Bài 09",
      lessonTitle: "Sàng Số Nguyên Tố & Mảng Cộng Dồn (Contest 6 — 28Tech)",
      lessonDesc:
        "6 bài tập QHD cơ bản, Sàng số nguyên tố & Mảng cộng dồn (Contest 6 — 28Tech): Giai thừa chia dư, Fibonacci, Tribonacci, đếm & tích số nguyên tố trên đoạn với T ≤ 10^4 truy vấn.",
      topicsTag: "Sàng Eratosthenes • Prefix Sum • QHD",
      heading: "Bài 9: Sàng Số Nguyên Tố & Mảng Cộng Dồn (Contest 6)",
      shortLabel: "Bài 9 (Sàng NT & Cộng Dồn)",
      bannerTheme: "theme-coding-9",
      problems: window.CODING9_PROBLEMS || [],
    },
    "coding-10": {
      key: "coding-10",
      category: "python",
      pyTrack: "advanced",
      pyStep: 9,
      pyIcon: "sort",
      lessonNum: 10,
      lessonBadge: "Bài 10",
      lessonTitle: "Sắp Xếp & Tìm Kiếm (Contest 7 — 28Tech)",
      lessonDesc:
        "20 bài tập Sắp xếp, Tìm kiếm nhị phân & Hai con trỏ (Contest 7 — 28Tech): sắp xếp tùy biến, trộn 2 dãy, đếm cặp tổng/hiệu K, khiêu vũ, xếp gạch, vắt sữa bò, đèn lồng, Dragon và xếp trẻ.",
      topicsTag: "Sắp xếp • Binary Search • Hai con trỏ",
      heading: "Bài 10: Sắp Xếp & Tìm Kiếm (Contest 7 — 28Tech)",
      shortLabel: "Bài 10 (Sắp Xếp & Tìm Kiếm)",
      bannerTheme: "theme-coding-10",
      problems: window.CODING10_PROBLEMS || [],
    },
    "algo-1": {
      key: "algo-1",
      category: "algorithm",
      algoTrack: "foundation",
      algoIcon: "search",
      repoSource: "searches/binary_search.py",
      lessonNum: "algo-1",
      lessonBadge: "Bài 01",
      lessonTitle: "Tìm Kiếm Nhị Phân (Binary Search)",
      lessonDesc:
        "24 bài tập Tìm kiếm nhị phân từ Dễ đến Khó: bisect/insort, tìm kiếm lặp & đệ quy, Exponential Search, mảng xoay, ma trận 2D, Binary Search trên đáp án và trung vị 2 mảng.",
      topicsTag: "Binary Search • Bisect • Đáp án",
      heading: "Thuật toán — Bài 1: Tìm Kiếm Nhị Phân (Binary Search)",
      shortLabel: "Thuật toán B1 (Binary Search)",
      bannerTheme: "theme-algo-1",
      problems: window.ALGO1_PROBLEMS || [],
    },
    "algo-2": {
      key: "algo-2",
      category: "algorithm",
      algoTrack: "foundation",
      algoIcon: "sort",
      repoSource: "sorts/ · divide_and_conquer/",
      lessonNum: "algo-2",
      lessonBadge: "Bài 02",
      lessonTitle: "Sắp Xếp & Chia Để Trị",
      lessonDesc:
        "10 bài chuẩn TheAlgorithms: Merge Sort, Quick Sort 3-way, Heap Sort, Counting/Radix Sort, Dutch Flag, Quick Select, Đếm nghịch thế, Ternary Search và Cặp điểm gần nhất.",
      topicsTag: "Merge/Quick/Heap • Inversions • D&C",
      heading: "Thuật toán — Bài 2: Sắp Xếp & Chia Để Trị",
      shortLabel: "Thuật toán B2 (Sorting & D&C)",
      bannerTheme: "theme-algo-1",
      problems: window.ALGO2_PROBLEMS || [],
    },
    "algo-3": {
      key: "algo-3",
      category: "algorithm",
      algoTrack: "foundation",
      algoIcon: "layers",
      repoSource: "data_structures/stacks · queues · linked_list",
      lessonNum: "algo-3",
      lessonBadge: "Bài 03",
      lessonTitle: "Stack, Queue, Linked List & Prefix Sum",
      lessonDesc:
        "10 bài cấu trúc tuyến tính trọng tâm: Ngoặc hợp lệ, Shunting Yard (Trung tố → Hậu tố), Monotonic Stack (Next Greater, Stock Span, Histogram), Monotonic Deque, Floyd Cycle và Prefix Sum.",
      topicsTag: "Monotonic Stack/Queue • Floyd • Prefix",
      heading: "Thuật toán — Bài 3: Stack, Queue, Linked List & Prefix Sum",
      shortLabel: "Thuật toán B3 (Stack/Queue/LL)",
      bannerTheme: "theme-algo-1",
      problems: window.ALGO3_PROBLEMS || [],
    },
    "algo-4": {
      key: "algo-4",
      category: "algorithm",
      algoTrack: "foundation",
      algoIcon: "alt_route",
      repoSource: "greedy_methods/ · backtracking/",
      lessonNum: "algo-4",
      lessonBadge: "Bài 04",
      lessonTitle: "Tham Lam & Quay Lui (Greedy & Backtracking)",
      lessonDesc:
        "11 bài kinh điển: Activity Selection, Fractional Knapsack, Gas Station, Optimal Merge (Huffman), Hoán vị, Combination Sum, Sinh ngoặc, N-Queens, Sudoku, Rat in Maze và Word Search.",
      topicsTag: "Greedy • Huffman • N-Queens • Sudoku",
      heading: "Thuật toán — Bài 4: Tham Lam & Quay Lui",
      shortLabel: "Thuật toán B4 (Greedy & Backtracking)",
      bannerTheme: "theme-algo-1",
      problems: window.ALGO4_PROBLEMS || [],
    },
    "algo-5": {
      key: "algo-5",
      category: "algorithm",
      algoTrack: "core",
      algoIcon: "share",
      repoSource: "graphs/",
      lessonNum: "algo-5",
      lessonBadge: "Bài 05",
      lessonTitle: "Đồ Thị & Đường Đi Ngắn Nhất (Graphs)",
      lessonDesc:
        "12 bài đồ thị cốt lõi: BFS/DFS, Thành phần liên thông, Bipartite, 0-1 BFS, Kahn Topo Sort, Dijkstra, Bellman-Ford, Floyd-Warshall, Kruskal & Prim MST, Tarjan SCC và Cầu/Khớp.",
      topicsTag: "BFS/DFS • Dijkstra • MST • Tarjan",
      heading: "Thuật toán — Bài 5: Đồ Thị & Đường Đi Ngắn Nhất",
      shortLabel: "Thuật toán B5 (Graphs)",
      bannerTheme: "theme-algo-1",
      problems: window.ALGO5_PROBLEMS || [],
    },
    "algo-6": {
      key: "algo-6",
      category: "algorithm",
      algoTrack: "core",
      algoIcon: "grid_on",
      repoSource: "dynamic_programming/ · knapsack/",
      lessonNum: "algo-6",
      lessonBadge: "Bài 06",
      lessonTitle: "Quy Hoạch Động (Dynamic Programming)",
      lessonDesc:
        "12 bài DP xương sống: Kadane, Coin Change, 0/1 Knapsack, Rod Cutting, LIS O(n log n), LCS, Edit Distance, LPS, Matrix Chain (Interval DP), Trapping Rain Water, Word Break và TSP Bitmask.",
      topicsTag: "Knapsack • LIS/LCS • Interval & Bitmask DP",
      heading: "Thuật toán — Bài 6: Quy Hoạch Động (DP)",
      shortLabel: "Thuật toán B6 (Dynamic Programming)",
      bannerTheme: "theme-algo-1",
      problems: window.ALGO6_PROBLEMS || [],
    },
    "algo-7": {
      key: "algo-7",
      category: "algorithm",
      algoTrack: "core",
      algoIcon: "account_tree",
      repoSource: "data_structures/binary_tree · disjoint_set · trie",
      lessonNum: "algo-7",
      lessonBadge: "Bài 07",
      lessonTitle: "CTDL Nâng Cao: DSU, Cây, BIT, SegTree & Trie",
      lessonDesc:
        "9 bài CTDL trọng điểm CP: Disjoint Set Union, tự cài Min-Heap, Đường kính cây, LCA Binary Lifting, Sparse Table RMQ O(1), Fenwick Tree (BIT), Segment Tree, Lazy Propagation và Trie.",
      topicsTag: "DSU • LCA • BIT • Lazy SegTree • Trie",
      heading: "Thuật toán — Bài 7: Cấu Trúc Dữ Liệu Nâng Cao",
      shortLabel: "Thuật toán B7 (Advanced DS)",
      bannerTheme: "theme-algo-1",
      problems: window.ALGO7_PROBLEMS || [],
    },
    "algo-8": {
      key: "algo-8",
      category: "algorithm",
      algoTrack: "advanced",
      algoIcon: "text_fields",
      repoSource: "strings/",
      lessonNum: "algo-8",
      lessonBadge: "Bài 08",
      lessonTitle: "Xử Lý Chuỗi Nâng Cao (Advanced Strings)",
      lessonDesc:
        "7 bài chuỗi kinh điển CP: KMP & Prefix Function, Z-Algorithm, Rabin-Karp Rolling Hash, Manacher O(n), Minimum Window Substring, Aho-Corasick đa mẫu và Suffix Automaton.",
      topicsTag: "KMP • Z • Rabin-Karp • Manacher • SAM",
      heading: "Thuật toán — Bài 8: Xử Lý Chuỗi Nâng Cao",
      shortLabel: "Thuật toán B8 (Strings CP)",
      bannerTheme: "theme-algo-1",
      problems: window.ALGO8_PROBLEMS || [],
    },
    "algo-9": {
      key: "algo-9",
      category: "algorithm",
      algoTrack: "advanced",
      algoIcon: "calculate",
      repoSource: "maths/ · bit_manipulation/ · geometry/",
      lessonNum: "algo-9",
      lessonBadge: "Bài 09",
      lessonTitle: "Toán Học CP, Thao Tác Bit & Hình Học",
      lessonDesc:
        "11 bài Toán & Hình học: Extended Euclid & Nghịch đảo Modulo, Lũy thừa nhị phân, Segmented Sieve, Phi hàm Euler, nCr mod p, CRT, Lũy thừa Ma trận Fibonacci, Bit/Gray Code, Giao đoạn thẳng, Shoelace và Bao lồi Monotone Chain.",
      topicsTag: "Number Theory • Bit • Convex Hull",
      heading: "Thuật toán — Bài 9: Toán Học CP, Bit & Hình Học",
      shortLabel: "Thuật toán B9 (Math/Bit/Geometry)",
      bannerTheme: "theme-algo-1",
      problems: window.ALGO9_PROBLEMS || [],
    },
    "algo-10": {
      key: "algo-10",
      category: "algorithm",
      algoTrack: "advanced",
      algoIcon: "water",
      repoSource: "networking_flow/ · graphs/hopcroft_karp.py",
      lessonNum: "algo-10",
      lessonBadge: "Bài 10",
      lessonTitle: "Luồng Mạng & Ghép Cặp Cực Đại (Flow)",
      lessonDesc:
        "4 bài Luồng mạng kinh điển CP: Luồng cực đại Edmonds-Karp, Thuật toán Dinic (Level Graph & Blocking Flow), Lát cắt cực tiểu Min-Cut và Ghép cặp cực đại đồ thị 2 phía Hopcroft-Karp.",
      topicsTag: "Edmonds-Karp • Dinic • Min-Cut • Matching",
      heading: "Thuật toán — Bài 10: Luồng Mạng & Ghép Cặp",
      shortLabel: "Thuật toán B10 (Network Flow)",
      bannerTheme: "theme-algo-1",
      problems: window.ALGO10_PROBLEMS || [],
    },
    "exam-1": {
      key: "exam-1",
      category: "exam",
      examSubTab: "official",
      lessonNum: "exam-1",
      lessonBadge: "Đề 01",
      lessonTitle: "Kiểm tra Tiến độ Tuần 8 (COM1050)",
      lessonDesc:
        "5 bài tập thực tế từ kỳ kiểm tra tiến độ Tuần 8 (2627I_COM1050_12_week8_progress): tính tiền in, chọn quầy nhanh nhất, hàm thong_ke(ds), đếm ngày vượt ngưỡng điện năng và mô phỏng trận đấu A/B.",
      topicsTag: "Week 8 • Hàm • Mô phỏng",
      heading: "Bài kiểm tra — Đề 01: Kiểm tra Tiến độ Tuần 8 (COM1050)",
      shortLabel: "Kiểm tra Tuần 8 (COM1050)",
      bannerTheme: "theme-exam-1",
      problems: window.EXAM1_PROBLEMS || [],
    },
    "exam-7": {
      key: "exam-7",
      category: "exam",
      examSubTab: "bank",
      lessonNum: "exam-7",
      lessonBadge: "Đề 07",
      lessonTitle: "Đời sống Sinh viên & Ký túc xá",
      lessonDesc:
        "5 bài tập thực tế: tiền điện bậc thang KTX, bắt chuyến xe buýt cuối, hàm thống kê điểm danh, chấm vệ sinh phòng và mô phỏng máy giặt dùng xu.",
      topicsTag: "Bậc thang • Giờ/Phút • Mô phỏng",
      heading: "Kho đề — Đề 07: Đời sống Sinh viên & Ký túc xá",
      shortLabel: "Kho đề — Đề 07",
      bannerTheme: "theme-exam-1",
      problems: window.EXAM7_PROBLEMS || [],
    },
    "exam-8": {
      key: "exam-8",
      category: "exam",
      examSubTab: "bank",
      lessonNum: "exam-8",
      lessonBadge: "Đề 08",
      lessonTitle: "Giao thông & Vận hành Đô thị",
      lessonDesc:
        "5 bài tập giao thông: cước taxi giờ cao điểm, hiệu suất 3 shipper, hàm phân tích lưu lượng xe, kiểm tra tải trọng xe tải và mô phỏng bãi đỗ xe.",
      topicsTag: "Taxi • Hiệu suất • Bãi đỗ xe",
      heading: "Kho đề — Đề 08: Giao thông & Vận hành Đô thị",
      shortLabel: "Kho đề — Đề 08",
      bannerTheme: "theme-exam-1",
      problems: window.EXAM8_PROBLEMS || [],
    },
    "exam-9": {
      key: "exam-9",
      category: "exam",
      examSubTab: "bank",
      lessonNum: "exam-9",
      lessonBadge: "Đề 09",
      lessonTitle: "Thương mại Điện tử & Dịch vụ",
      lessonDesc:
        "5 bài tập dịch vụ: hóa đơn cà phê, chọn mã giảm giá TMĐT, hàm thống kê đánh giá sao, tổng kết ca thu ngân và mô phỏng thang máy chung cư.",
      topicsTag: "Voucher • Đánh giá • Thang máy",
      heading: "Kho đề — Đề 09: Thương mại Điện tử & Dịch vụ",
      shortLabel: "Kho đề — Đề 09",
      bannerTheme: "theme-exam-1",
      problems: window.EXAM9_PROBLEMS || [],
    },
    "exam-10": {
      key: "exam-10",
      category: "exam",
      examSubTab: "bank",
      lessonNum: "exam-10",
      lessonBadge: "Đề 10",
      lessonTitle: "Sức khỏe, Thể thao & Học tập",
      lessonDesc:
        "5 bài tập sức khỏe & học tập: tính lượng nước uống, xếp hạng 3 VĐV bơi lội, hàm thống kê nhịp tim, đếm tiến bộ quiz và hàng đợi ưu tiên phòng khám.",
      topicsTag: "Nhịp tim • Xếp hạng • Hàng đợi",
      heading: "Kho đề — Đề 10: Sức khỏe, Thể thao & Học tập",
      shortLabel: "Kho đề — Đề 10",
      bannerTheme: "theme-exam-1",
      problems: window.EXAM10_PROBLEMS || [],
    },
    "exam-11": {
      key: "exam-11",
      category: "exam",
      examSubTab: "bank",
      lessonNum: "exam-11",
      lessonBadge: "Đề 11",
      lessonTitle: "Môi trường & Nông nghiệp Thông minh",
      lessonDesc:
        "5 bài tập IoT & môi trường: sản lượng điện mặt trời áp mái, so sánh AQI 3 quận, hàm thống kê độ ẩm, giám sát tủ vắc-xin và hệ thống tưới cây tự động.",
      topicsTag: "AQI • Tủ vắc-xin • Tưới cây",
      heading: "Kho đề — Đề 11: Môi trường & Nông nghiệp Thông minh",
      shortLabel: "Kho đề — Đề 11",
      bannerTheme: "theme-exam-1",
      problems: window.EXAM11_PROBLEMS || [],
    },
    "exam-12": {
      key: "exam-12",
      category: "exam",
      examSubTab: "bank",
      lessonNum: "exam-12",
      lessonBadge: "Đề 12",
      lessonTitle: "Đời sống Đại học & Thư viện",
      lessonDesc:
        "5 bài tập đa dạng Python: kiểm tra mã sinh viên, máy trả tiền thừa căn-tin, hàm chuẩn hóa họ tên, thống kê mượn sách (Dict) và tìm cụm ghế trống 2D.",
      topicsTag: "Chuỗi • Đổi tiền • Dict • Mảng 2D",
      heading: "Kho đề — Đề 12: Đời sống Đại học & Thư viện",
      shortLabel: "Kho đề — Đề 12",
      bannerTheme: "theme-exam-1",
      problems: window.EXAM12_PROBLEMS || [],
    },
    "exam-13": {
      key: "exam-13",
      category: "exam",
      examSubTab: "bank",
      lessonNum: "exam-13",
      lessonBadge: "Đề 13",
      lessonTitle: "Tài chính Cá nhân & Mua sắm",
      lessonDesc:
        "5 bài tập tài chính: vòng lặp while tiết kiệm lãi kép, so sánh khuyến mãi bằng Set, hàm tính thuế lũy tiến, tổng hợp chi tiêu đa tiêu chí và cửa sổ trượt.",
      topicsTag: "While • Set • Thuế • Cửa sổ trượt",
      heading: "Kho đề — Đề 13: Tài chính Cá nhân & Mua sắm",
      shortLabel: "Kho đề — Đề 13",
      bannerTheme: "theme-exam-1",
      problems: window.EXAM13_PROBLEMS || [],
    },
    "exam-14": {
      key: "exam-14",
      category: "exam",
      examSubTab: "bank",
      lessonNum: "exam-14",
      lessonBadge: "Đề 14",
      lessonTitle: "Du lịch, Lịch trình & Thời gian",
      lessonDesc:
        "5 bài tập lịch trình: tính ngày trả phòng năm nhuận, kiểm tra trùng lịch HH:MM, hàm lọc hành lý quá cước, trạm sạc gần nhất và giải mã lộ trình robot RLE.",
      topicsTag: "Năm nhuận • Trùng lịch • Robot RLE",
      heading: "Kho đề — Đề 14: Du lịch, Lịch trình & Thời gian",
      shortLabel: "Kho đề — Đề 14",
      bannerTheme: "theme-exam-1",
      problems: window.EXAM14_PROBLEMS || [],
    },
    "exam-15": {
      key: "exam-15",
      category: "exam",
      examSubTab: "bank",
      lessonNum: "exam-15",
      lessonBadge: "Đề 15",
      lessonTitle: "Công nghệ, Dữ liệu & Bảo mật",
      lessonDesc:
        "5 bài tập công nghệ: đánh giá độ mạnh mật khẩu, kiểm tra checksum thẻ bảo hành, hàm nén chuỗi RLE, phát hiện IP đăng nhập bất thường và chia khối GCD.",
      topicsTag: "Mật khẩu • Checksum • RLE • GCD",
      heading: "Kho đề — Đề 15: Công nghệ, Dữ liệu & Bảo mật",
      shortLabel: "Kho đề — Đề 15",
      bannerTheme: "theme-exam-1",
      problems: window.EXAM15_PROBLEMS || [],
    },
    "exam-16": {
      key: "exam-16",
      category: "exam",
      examSubTab: "bank",
      lessonNum: "exam-16",
      lessonBadge: "Đề 16",
      lessonTitle: "Giáo dục, Trò chơi & Đô thị",
      lessonDesc:
        "5 bài tập tổng hợp: tính GPA hệ 4, kiểm tra đảo chữ Anagram, hàm đếm cặp voucher, bảng xếp hạng bóng đá mini và bản đồ cảnh báo ngập úng 8 hướng.",
      topicsTag: "GPA • Anagram • BXH • Ma trận 8 hướng",
      heading: "Kho đề — Đề 16: Giáo dục, Trò chơi & Đô thị",
      shortLabel: "Kho đề — Đề 16",
      bannerTheme: "theme-exam-1",
      problems: window.EXAM16_PROBLEMS || [],
    },
    "lc75-array": {
      key: "lc75-array",
      category: "lc75",
      lessonNum: "lc75-array",
      lessonBadge: "Chủ đề 01",
      lessonTitle: "Array",
      lessonDesc:
        "10 bài tập kinh điển về mảng: Two Sum, Best Time to Buy & Sell Stock, Product Except Self, Kadane, Rotated Sorted Array, 3Sum và Container With Most Water.",
      topicsTag: "Two Pointers • Prefix • Kadane",
      heading: "75 Problems LeetCode — Array",
      shortLabel: "LeetCode 75 — Array",
      bannerTheme: "theme-algo-1",
      problems: window.LC75_ARRAY_PROBLEMS || [],
    },
    "lc75-binary": {
      key: "lc75-binary",
      category: "lc75",
      lessonNum: "lc75-binary",
      lessonBadge: "Chủ đề 02",
      lessonTitle: "Binary",
      lessonDesc:
        "5 bài tập thao tác bit: Sum of Two Integers, Number of 1 Bits, Counting Bits, Missing Number và Reverse Bits.",
      topicsTag: "Bit Manipulation • XOR",
      heading: "75 Problems LeetCode — Binary",
      shortLabel: "LeetCode 75 — Binary",
      bannerTheme: "theme-algo-1",
      problems: window.LC75_BINARY_PROBLEMS || [],
    },
    "lc75-dp": {
      key: "lc75-dp",
      category: "lc75",
      lessonNum: "lc75-dp",
      lessonBadge: "Chủ đề 03",
      lessonTitle: "Dynamic Programming",
      lessonDesc:
        "11 bài tập Quy hoạch động kinh điển: Climbing Stairs, Coin Change, LIS, LCS, Word Break, Combination Sum IV, House Robber I/II, Decode Ways, Unique Paths và Jump Game.",
      topicsTag: "DP 1D/2D • Knapsack • Greedy",
      heading: "75 Problems LeetCode — Dynamic Programming",
      shortLabel: "LeetCode 75 — Dynamic Programming",
      bannerTheme: "theme-algo-1",
      problems: window.LC75_DP_PROBLEMS || [],
    },
    "lc75-graph": {
      key: "lc75-graph",
      category: "lc75",
      lessonNum: "lc75-graph",
      lessonBadge: "Chủ đề 04",
      lessonTitle: "Graph",
      lessonDesc:
        "8 bài tập Đồ thị: Clone Graph, Course Schedule, Pacific Atlantic Water Flow, Number of Islands, Longest Consecutive Sequence, Alien Dictionary, Valid Tree và Connected Components.",
      topicsTag: "BFS/DFS • Topo Sort • DSU",
      heading: "75 Problems LeetCode — Graph",
      shortLabel: "LeetCode 75 — Graph",
      bannerTheme: "theme-algo-1",
      problems: window.LC75_GRAPH_PROBLEMS || [],
    },
    "lc75-interval": {
      key: "lc75-interval",
      category: "lc75",
      lessonNum: "lc75-interval",
      lessonBadge: "Chủ đề 05",
      lessonTitle: "Interval",
      lessonDesc:
        "5 bài tập xử lý khoảng: Insert Interval, Merge Intervals, Non-overlapping Intervals và Meeting Rooms I/II.",
      topicsTag: "Sorting • Sweep Line • Heap",
      heading: "75 Problems LeetCode — Interval",
      shortLabel: "LeetCode 75 — Interval",
      bannerTheme: "theme-algo-1",
      problems: window.LC75_INTERVAL_PROBLEMS || [],
    },
    "lc75-linkedlist": {
      key: "lc75-linkedlist",
      category: "lc75",
      lessonNum: "lc75-linkedlist",
      lessonBadge: "Chủ đề 06",
      lessonTitle: "Linked List",
      lessonDesc:
        "5 bài tập Danh sách liên kết: Reverse Linked List, Linked List Cycle, Merge Two Sorted Lists, Remove Nth Node From End và Reorder List.",
      topicsTag: "ListNode • Fast/Slow Pointer",
      heading: "75 Problems LeetCode — Linked List",
      shortLabel: "LeetCode 75 — Linked List",
      bannerTheme: "theme-algo-1",
      problems: window.LC75_LINKEDLIST_PROBLEMS || [],
    },
    "lc75-matrix": {
      key: "lc75-matrix",
      category: "lc75",
      lessonNum: "lc75-matrix",
      lessonBadge: "Chủ đề 07",
      lessonTitle: "Matrix",
      lessonDesc:
        "4 bài tập Ma trận 2D: Set Matrix Zeroes, Spiral Matrix, Rotate Image và Word Search.",
      topicsTag: "2D Array • Backtracking",
      heading: "75 Problems LeetCode — Matrix",
      shortLabel: "LeetCode 75 — Matrix",
      bannerTheme: "theme-algo-1",
      problems: window.LC75_MATRIX_PROBLEMS || [],
    },
    "lc75-string": {
      key: "lc75-string",
      category: "lc75",
      lessonNum: "lc75-string",
      lessonBadge: "Chủ đề 08",
      lessonTitle: "String",
      lessonDesc:
        "10 bài tập Xâu ký tự: Sliding Window, Minimum Window Substring, Anagram, Valid Parentheses, Palindrome và Encode/Decode Strings.",
      topicsTag: "Sliding Window • Stack • Palindrome",
      heading: "75 Problems LeetCode — String",
      shortLabel: "LeetCode 75 — String",
      bannerTheme: "theme-algo-1",
      problems: window.LC75_STRING_PROBLEMS || [],
    },
    "lc75-tree": {
      key: "lc75-tree",
      category: "lc75",
      lessonNum: "lc75-tree",
      lessonBadge: "Chủ đề 09",
      lessonTitle: "Tree",
      lessonDesc:
        "14 bài tập Cây nhị phân, BST & Trie: Max Depth, Invert Tree, Max Path Sum, Level Order, Serialize/Deserialize, Validate BST, LCA, Trie, WordDictionary và Word Search II.",
      topicsTag: "TreeNode • BST • Trie",
      heading: "75 Problems LeetCode — Tree",
      shortLabel: "LeetCode 75 — Tree",
      bannerTheme: "theme-algo-1",
      problems: window.LC75_TREE_PROBLEMS || [],
    },
    "lc75-heap": {
      key: "lc75-heap",
      category: "lc75",
      lessonNum: "lc75-heap",
      lessonBadge: "Chủ đề 10",
      lessonTitle: "Heap",
      lessonDesc:
        "3 bài tập Hàng đợi ưu tiên (Heap): Merge K Sorted Lists, Top K Frequent Elements và Find Median from Data Stream.",
      topicsTag: "Priority Queue • Two Heaps",
      heading: "75 Problems LeetCode — Heap",
      shortLabel: "LeetCode 75 — Heap",
      bannerTheme: "theme-algo-1",
      problems: window.LC75_HEAP_PROBLEMS || [],
    },
  };

  const CODING_MODULE_ORDER = ["coding", "coding-2", "coding-3", "coding-4", "coding-5", "coding-6", "coding-7", "coding-8", "coding-9", "coding-10", "algo-1", "algo-2", "algo-3", "algo-4", "algo-5", "algo-6", "algo-7", "algo-8", "algo-9", "algo-10", "exam-1", "exam-7", "exam-8", "exam-9", "exam-10", "exam-11", "exam-12", "exam-13", "exam-14", "exam-15", "exam-16", "lc75-array", "lc75-binary", "lc75-dp", "lc75-graph", "lc75-interval", "lc75-linkedlist", "lc75-matrix", "lc75-string", "lc75-tree", "lc75-heap"];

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
  const codingLessonQuizFooterEl = document.getElementById("codingLessonQuizFooter");
  const resetCodingBtnEl = document.getElementById("resetCodingBtn");

  // State: activeCategory = "python" | "algorithm" | "exam" | "lc75"; activeModule = null | "coding" | ... | "algo-10"
  let activeCategory = "python";
  let activeExamSubTab = "official";
  let activeAlgoSubTab = "all";
  let algoHubSearch = "";
  let activePythonSubTab = "all";
  let pythonHubSearch = "";

  // ==================== 60-MINUTE RANDOM 5-QUESTION PYTHON CODING EXAM ====================
  const PY_RANDOM_EXAM_SESSION_KEY = "py_uet_random_code_exam_v1";
  const PY_RANDOM_EXAM_HISTORY_KEY = "py_uet_random_code_exam_hist_v1";
  const PY_EXAM_DURATION_SEC = 60 * 60;
  const PY_EXAM_POINTS_PER_Q = 20;

  let pyRandomExam = null;
  let pyRandomExamTimerId = null;

  function ensureExamResultViewEl() {
    let el = document.getElementById("codingExamResultView");
    if (!el && codingLessonsViewEl && codingLessonsViewEl.parentElement) {
      el = document.createElement("div");
      el.id = "codingExamResultView";
      el.className = "main-container hidden";
      codingLessonsViewEl.parentElement.appendChild(el);
      el.addEventListener("click", (e) => {
        if (e.target.closest("#startRandomPyCodeExamBtn")) {
          const scopeKey = pyRandomExam && pyRandomExam.scopeModKey ? pyRandomExam.scopeModKey : null;
          startNewRandomPythonExam(scopeKey);
          return;
        }
        if (e.target.closest("#backToPythonFromExamBtn") || e.target.closest("#backToPythonFromExamBtn2")) {
          el.classList.add("hidden");
          const scopeKey = pyRandomExam && pyRandomExam.scopeModKey ? pyRandomExam.scopeModKey : null;
          if (scopeKey && CODING_MODULES[scopeKey]) {
            openLesson(scopeKey, true);
            return;
          }
          activeCategory = (pyRandomExam && pyRandomExam.scopeCategory) || "python";
          activeModule = null;
          openLessonsHub(true);
          return;
        }
        const revBtn = e.target.closest("[data-open-py-exam-review]");
        if (revBtn) {
          const [mKey, pidStr] = (revBtn.getAttribute("data-open-py-exam-review") || "").split(":");
          const pid = Number(pidStr);
          if (mKey && pid && CODING_MODULES[mKey]) {
            el.classList.add("hidden");
            openProblem(pid, true, mKey);
          }
        }
      });
    }
    return el;
  }

  function hideExamResultView() {
    const el = document.getElementById("codingExamResultView");
    if (el) el.classList.add("hidden");
  }

  function loadPyRandomExamHistory() {
    try {
      const raw = localStorage.getItem(PY_RANDOM_EXAM_HISTORY_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  let pyRandomExamHistory = loadPyRandomExamHistory();

  function savePyRandomExamHistory() {
    try {
      localStorage.setItem(
        PY_RANDOM_EXAM_HISTORY_KEY,
        JSON.stringify(pyRandomExamHistory.slice(0, 30))
      );
    } catch (_) {}
  }

  function savePyRandomExamSession() {
    try {
      if (!pyRandomExam) {
        sessionStorage.removeItem(PY_RANDOM_EXAM_SESSION_KEY);
      } else {
        sessionStorage.setItem(PY_RANDOM_EXAM_SESSION_KEY, JSON.stringify(pyRandomExam));
      }
    } catch (_) {}
  }

  function shuffleCopy(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function getExamPointsPerQuestion(examObj) {
    const ex = examObj || pyRandomExam;
    const count = ex && Array.isArray(ex.items) && ex.items.length > 0 ? ex.items.length : 5;
    return Math.round((100 / count) * 10) / 10;
  }

  function getScopeMetaForModKey(scopeModKey) {
    if (scopeModKey && CODING_MODULES[scopeModKey]) {
      const cfg = CODING_MODULES[scopeModKey];
      const cat = cfg.category || "python";
      const cleanTitle = String(cfg.lessonTitle || cfg.shortLabel || cfg.lessonBadge || "").trim();
      const shortBadge = cfg.lessonBadge || cleanTitle;
      const scopeLabel = cleanTitle.toLowerCase().includes(String(shortBadge).toLowerCase())
        ? cleanTitle
        : `${shortBadge} · ${cleanTitle}`;
      return {
        scopeModKey,
        scopeCategory: cat,
        scopeLabel,
        backLabel: `Quay lại ${shortBadge}`,
      };
    }
    return {
      scopeModKey: null,
      scopeCategory: "python",
      scopeLabel: "Toàn bộ Lập trình Python",
      backLabel: "Quay lại Lộ trình Python",
    };
  }

  function drawRandom5PythonItems(scopeModKey = null) {
    const easyPool = [];
    const medHardPool = [];
    const modKeys =
      scopeModKey && CODING_MODULES[scopeModKey]
        ? [scopeModKey]
        : PYTHON_ROADMAP_ORDER;

    for (const mKey of modKeys) {
      const cfg = CODING_MODULES[mKey];
      if (!cfg || !Array.isArray(cfg.problems)) continue;
      const tKey = cfg.pyTrack || cfg.algoTrack || "foundation";
      const badgeLabel = cfg.pyStep
        ? `Bước ${String(cfg.pyStep).padStart(2, "0")} · ${cfg.lessonBadge}`
        : `${cfg.lessonBadge || cfg.shortLabel || ""}`;
      for (const p of cfg.problems) {
        const diffCls = getDiffClass(p.difficulty);
        const entry = {
          sourceModKey: mKey,
          sourceBadge: badgeLabel,
          trackKey: tKey,
          origProbId: p.id,
          code: p.code,
          title: p.title,
          difficulty: p.difficulty,
          diffRank: diffCls === "easy" ? 0 : diffCls === "hard" ? 2 : 1,
          totalTests: Array.isArray(p.testCases) ? p.testCases.length : 0,
        };
        if (diffCls === "easy") {
          easyPool.push(entry);
        } else {
          medHardPool.push(entry);
        }
      }
    }

    const targetCount = Math.min(5, easyPool.length + medHardPool.length);
    const seen = new Set();
    const takeFrom = (pool, count, outArr) => {
      const shuffled = shuffleCopy(pool);
      const usedMods = new Set(outArr.map((x) => x.sourceModKey));
      let remaining = count;
      // Pass 1: prefer distinct lessons for better topic diversity (when drawing across modules)
      for (const entry of shuffled) {
        if (remaining <= 0) break;
        const uid = `${entry.sourceModKey}:${entry.origProbId}`;
        if (seen.has(uid) || usedMods.has(entry.sourceModKey)) continue;
        seen.add(uid);
        usedMods.add(entry.sourceModKey);
        outArr.push(entry);
        remaining--;
      }
      // Pass 2: fill any remaining slots regardless of lesson
      for (const entry of shuffled) {
        if (remaining <= 0) break;
        const uid = `${entry.sourceModKey}:${entry.origProbId}`;
        if (seen.has(uid)) continue;
        seen.add(uid);
        outArr.push(entry);
        remaining--;
      }
    };

    // Exam difficulty structure:
    // Câu 1–2: Dễ (easy)
    // Câu 3–5: Trung bình / Khá-Khó (medium / hard), sorted ascending so Khá/Khó sits at the end
    const firstTwo = [];
    const lastThree = [];
    const wantEasy = Math.min(2, targetCount);
    const wantMedHard = Math.max(0, targetCount - wantEasy);
    takeFrom(easyPool, wantEasy, firstTwo);
    takeFrom(medHardPool, wantMedHard, lastThree);

    let picked = [...firstTwo, ...lastThree];
    if (picked.length < targetCount) {
      takeFrom([...medHardPool, ...easyPool], targetCount - picked.length, picked);
    }
    // Keep ascending difficulty order: Dễ first -> Trung bình -> Khá/Khó last
    picked.sort((a, b) => a.diffRank - b.diffRank);

    return picked.map((entry, idx) => ({
      slot: idx + 1,
      sourceModKey: entry.sourceModKey,
      sourceBadge: entry.sourceBadge,
      trackKey: entry.trackKey,
      origProbId: entry.origProbId,
      code: entry.code,
      title: entry.title,
      difficulty: entry.difficulty,
      totalTests: entry.totalTests,
      bestPassed: 0,
      bestPoints: 0,
      ac: false,
      attempts: 0,
      draftCode: "",
    }));
  }

  function hydratePyRandomExamModule() {
    if (!pyRandomExam || !Array.isArray(pyRandomExam.items)) return false;
    const probs = [];
    for (const item of pyRandomExam.items) {
      const srcMod = CODING_MODULES[item.sourceModKey];
      const orig = srcMod && srcMod.probMap ? srcMod.probMap.get(item.origProbId) : null;
      if (!orig) continue;
      probs.push({
        ...orig,
        id: item.slot,
        _origModKey: item.sourceModKey,
        _origProbId: item.origProbId,
        _sourceBadge: item.sourceBadge,
      });
    }
    if (probs.length === 0) return false;
    const meta = getScopeMetaForModKey(pyRandomExam.scopeModKey || null);
    const qCount = probs.length;
    CODING_MODULES["py-random-exam"] = {
      key: "py-random-exam",
      category: meta.scopeCategory || "python",
      lessonNum: "py-random-exam",
      lessonBadge: `Kiểm tra ${qCount} Câu · 60p`,
      lessonTitle: `Kiểm Tra Ngẫu Nhiên ${qCount} Câu — ${meta.scopeLabel}`,
      lessonDesc: `Đề kiểm tra ngẫu nhiên ${qCount} bài từ ${meta.scopeLabel}, chấm test tự động theo thang 100 điểm.`,
      topicsTag: `Random ${qCount} Câu • 60 Phút • 100 Điểm`,
      heading: `Kiểm Tra ${qCount} Câu — ${meta.scopeLabel}`,
      shortLabel: `Thi ${qCount} Câu (60p)`,
      bannerTheme: "",
      problems: probs,
      probMap: new Map(probs.map((p) => [p.id, p])),
      filter: { status: "all", topic: "all", search: "" },
      activeProbId: (pyRandomExam.activeIndex || 0) + 1,
    };
    return true;
  }

  function getPyExamRemainingSec() {
    if (!pyRandomExam || !pyRandomExam.active) return 0;
    return Math.max(0, Math.ceil((pyRandomExam.endsAt - Date.now()) / 1000));
  }

  function formatPyExamMmSs(totalSec) {
    const s = Math.max(0, Math.floor(totalSec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function getPyExamTotals(examObj) {
    const ex = examObj || pyRandomExam;
    if (!ex || !Array.isArray(ex.items)) {
      return { totalPoints: 0, score10: 0, acCount: 0, attemptedCount: 0, totalQuestions: 5 };
    }
    let totalPoints = 0;
    let acCount = 0;
    let attemptedCount = 0;
    for (const it of ex.items) {
      totalPoints += Number(it.bestPoints) || 0;
      if (it.ac) acCount++;
      if ((Number(it.attempts) || 0) > 0) attemptedCount++;
    }
    const totalQuestions = ex.items.length || 5;
    totalPoints = acCount === totalQuestions && totalQuestions > 0
      ? 100
      : Math.min(100, Math.round(totalPoints * 10) / 10);
    const score10 = Math.round((totalPoints / 10) * 10) / 10;
    return { totalPoints, score10, acCount, attemptedCount, totalQuestions };
  }

  function getPyExamGradeLabel(score10) {
    if (score10 >= 9) return { label: "Xuất sắc", cls: "high" };
    if (score10 >= 8) return { label: "Giỏi", cls: "high" };
    if (score10 >= 6.5) return { label: "Khá", cls: "mid" };
    if (score10 >= 5) return { label: "Đạt", cls: "mid" };
    return { label: "Cần ôn thêm", cls: "low" };
  }

  function stopPyExamCountdown() {
    if (pyRandomExamTimerId) {
      clearInterval(pyRandomExamTimerId);
      pyRandomExamTimerId = null;
    }
  }

  function updatePyExamCountdownDom() {
    const el = document.getElementById("pyExamCountdownVal");
    const pill = document.getElementById("pyExamCountdownPill");
    if (!pyRandomExam || !pyRandomExam.active) return;
    const rem = getPyExamRemainingSec();
    if (el) el.textContent = formatPyExamMmSs(rem);
    if (pill) {
      pill.classList.toggle("is-warn", rem <= 600 && rem > 180);
      pill.classList.toggle("is-danger", rem <= 180);
    }
    if (rem <= 0) {
      finishRandomPythonExam(true);
    }
  }

  function startPyExamCountdown() {
    stopPyExamCountdown();
    if (!pyRandomExam || !pyRandomExam.active) return;
    updatePyExamCountdownDom();
    pyRandomExamTimerId = setInterval(updatePyExamCountdownDom, 1000);
  }

  function startNewRandomPythonExam(scopeModKey = null) {
    const normalizedScope =
      scopeModKey && CODING_MODULES[scopeModKey] ? scopeModKey : null;
    if (
      pyRandomExam &&
      pyRandomExam.active &&
      getPyExamRemainingSec() > 0 &&
      (pyRandomExam.scopeModKey || null) !== normalizedScope
    ) {
      const curMeta = getScopeMetaForModKey(pyRandomExam.scopeModKey || null);
      const ok = window.confirm(
        `Bạn đang có bài kiểm tra dở dang (${curMeta.scopeLabel}, còn ${formatPyExamMmSs(getPyExamRemainingSec())}). Bắt đầu đề kiểm tra mới sẽ thay thế phiên đang làm — bạn có muốn tiếp tục?`
      );
      if (!ok) return;
    }
    hideExamResultView();
    const items = drawRandom5PythonItems(normalizedScope);
    if (items.length === 0) return;
    const meta = getScopeMetaForModKey(normalizedScope);
    const now = Date.now();
    pyRandomExam = {
      id: `pycode_${now}`,
      scopeModKey: meta.scopeModKey,
      scopeCategory: meta.scopeCategory,
      scopeLabel: meta.scopeLabel,
      active: true,
      finished: false,
      autoSubmitted: false,
      startedAt: now,
      durationSec: PY_EXAM_DURATION_SEC,
      endsAt: now + PY_EXAM_DURATION_SEC * 1000,
      submittedAt: null,
      activeIndex: 0,
      items,
    };
    for (const k of Object.keys(ideSession)) {
      if (k.startsWith("py-random-exam:")) delete ideSession[k];
    }
    hydratePyRandomExamModule();
    savePyRandomExamSession();
    startPyExamCountdown();
    activeCategory = meta.scopeCategory || "python";
    activeModule = "py-random-exam";
    CODING_MODULES["py-random-exam"].activeProbId = 1;
    renderCodingPortal("py-random-exam");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function finishRandomPythonExam(autoByTimeout = false) {
    if (!pyRandomExam || !pyRandomExam.active) return;
    if (activeModule === "py-random-exam" && CODING_MODULES["py-random-exam"]) {
      const curSlot = CODING_MODULES["py-random-exam"].activeProbId;
      if (curSlot && pyRandomExam.items[curSlot - 1]) {
        const latest = getEditorCodeValue();
        if (latest) pyRandomExam.items[curSlot - 1].draftCode = latest;
      }
    }
    stopPyExamCountdown();
    const now = Date.now();
    pyRandomExam.active = false;
    pyRandomExam.finished = true;
    pyRandomExam.autoSubmitted = Boolean(autoByTimeout);
    pyRandomExam.submittedAt = now;
    const usedSec = Math.min(
      pyRandomExam.durationSec,
      Math.max(1, Math.round((now - pyRandomExam.startedAt) / 1000))
    );
    pyRandomExam.usedSec = usedSec;

    const totals = getPyExamTotals(pyRandomExam);
    const meta = getScopeMetaForModKey(pyRandomExam.scopeModKey || null);
    const record = {
      id: pyRandomExam.id,
      scopeModKey: meta.scopeModKey,
      scopeCategory: meta.scopeCategory,
      scopeLabel: meta.scopeLabel,
      timestamp: now,
      usedSec,
      totalPoints: totals.totalPoints,
      score10: totals.score10,
      acCount: totals.acCount,
      totalQuestions: pyRandomExam.items.length,
      autoSubmitted: Boolean(autoByTimeout),
      items: pyRandomExam.items.map((it) => ({
        slot: it.slot,
        sourceModKey: it.sourceModKey,
        sourceBadge: it.sourceBadge,
        origProbId: it.origProbId,
        code: it.code,
        title: it.title,
        bestPassed: it.bestPassed,
        totalTests: it.totalTests,
        bestPoints: it.bestPoints,
        ac: it.ac,
      })),
    };
    pyRandomExamHistory.unshift(record);
    savePyRandomExamHistory();
    savePyRandomExamSession();

    const b = getBridge();
    if (b && typeof b.recordActivity === "function") {
      b.recordActivity(1, now);
    }

    disposeActiveVsCodeEditor();
    activeModule = "py-random-exam";
    if (CODING_MODULES["py-random-exam"]) {
      CODING_MODULES["py-random-exam"].activeProbId = null;
    }
    renderPyRandomExamResultView(pyRandomExam);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openRandomPythonExam(scopeModKey = null) {
    const normalizedScope =
      scopeModKey && CODING_MODULES[scopeModKey] ? scopeModKey : null;
    hideExamResultView();
    if (
      pyRandomExam &&
      pyRandomExam.active &&
      (pyRandomExam.scopeModKey || null) === normalizedScope
    ) {
      if (getPyExamRemainingSec() <= 0) {
        finishRandomPythonExam(true);
        return;
      }
      hydratePyRandomExamModule();
      startPyExamCountdown();
      activeCategory = pyRandomExam.scopeCategory || "python";
      activeModule = "py-random-exam";
      CODING_MODULES["py-random-exam"].activeProbId = (pyRandomExam.activeIndex || 0) + 1;
      renderCodingPortal("py-random-exam");
      return;
    }
    startNewRandomPythonExam(normalizedScope);
  }

  function renderPyRandomExamResultView(examObj) {
    const resEl = ensureExamResultViewEl();
    if (!resEl || !codingLessonsViewEl || !codingListViewEl || !codingIdeViewEl) return;
    const ex = examObj || pyRandomExam;
    if (!ex) {
      openLessonsHub(true);
      return;
    }
    const totals = getPyExamTotals(ex);
    const ptsPerQ = getExamPointsPerQuestion(ex);
    const qTotal = totals.totalQuestions;
    const grade = getPyExamGradeLabel(totals.score10);
    const usedText = formatPyExamMmSs(ex.usedSec || 0);
    const meta = getScopeMetaForModKey(ex.scopeModKey || null);
    const isLessonScoped = Boolean(meta.scopeModKey);

    codingLessonsViewEl.classList.add("hidden");
    codingListViewEl.classList.add("hidden");
    codingIdeViewEl.classList.add("hidden");
    resEl.classList.remove("hidden");

    const breakdownHtml = ex.items
      .map((it) => {
        const stCls = it.ac ? "is-ac" : it.bestPassed > 0 ? "is-partial" : "is-zero";
        return `
          <div class="py-exam-res-row ${stCls}">
            <div class="py-exam-res-left">
              <span class="py-step-badge">Câu ${it.slot}</span>
              <span class="exercise-num">${escapeHtml(it.code)}</span>
              <div class="py-exam-res-info">
                <div class="py-exam-res-title">${escapeHtml(it.title)}</div>
                <div class="py-exam-res-sub">${escapeHtml(it.sourceBadge)} · ${escapeHtml(it.difficulty || "")} · Pass ${it.bestPassed}/${it.totalTests} test cases</div>
              </div>
            </div>
            <div class="py-exam-res-right">
              <span class="py-exam-pts-pill ${stCls}">${it.bestPoints}/${ptsPerQ}đ</span>
              <button type="button" class="btn-profile-ghost" data-open-py-exam-review="${it.sourceModKey}:${it.origProbId}">
                <span class="material-symbols-outlined" aria-hidden="true">code</span>
                <span>Xem lại &amp; Đáp án</span>
              </button>
            </div>
          </div>
        `;
      })
      .join("");

    const scopedHistory = isLessonScoped
      ? pyRandomExamHistory.filter((h) => h.scopeModKey === meta.scopeModKey)
      : pyRandomExamHistory;

    const histHtml = scopedHistory
      .slice(0, 6)
      .map((h) => {
        const d = new Date(h.timestamp);
        const dtStr = Number.isNaN(d.getTime())
          ? ""
          : `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
        const g = getPyExamGradeLabel(h.score10);
        const hScopeTag = !isLessonScoped && h.scopeLabel
          ? `<span class="py-exam-hist-scope">${escapeHtml(h.scopeLabel)}</span>`
          : "";
        return `
          <div class="py-exam-hist-item">
            <div>
              <strong>${h.totalPoints}/100 điểm (${h.score10}/10)</strong>
              <span> · AC ${h.acCount}/${h.totalQuestions} câu · Thời gian ${formatPyExamMmSs(h.usedSec || 0)}</span>
              ${hScopeTag}
            </div>
            <div class="py-exam-hist-right">
              <span class="score-badge ${g.cls}">${g.label}</span>
              <span class="py-exam-hist-date">${escapeHtml(dtStr)}</span>
            </div>
          </div>
        `;
      })
      .join("");

    resEl.innerHTML = `
      <div class="py-exam-result-shell">
        <div class="coding-lesson-crumb-row">
          <button type="button" class="btn-back-list" id="backToPythonFromExamBtn">
            <span class="material-symbols-outlined" aria-hidden="true">arrow_back</span>
            <span>${escapeHtml(meta.backLabel)}</span>
          </button>
        </div>

        <section class="py-exam-score-hero">
          <div class="py-exam-score-left">
            <span class="noel-season-tag" style="margin-bottom:8px;">
              <span class="noel-season-dot"></span>
              <span>${ex.autoSubmitted ? "Hết 60 phút · Tự động nộp bài" : "Đã hoàn thành bài kiểm tra 60 phút"}</span>
            </span>
            <h1 class="py-exam-score-title">${
              isLessonScoped
                ? `Kết Quả Kiểm Tra ${qTotal} Câu — ${escapeHtml(meta.scopeLabel)}`
                : `Kết Quả Thi Thử Code Python (${qTotal} Câu)`
            }</h1>
            <p class="py-exam-score-sub">
              Hoàn thành trọn vẹn <strong>${totals.acCount}/${qTotal}</strong> câu · Thời gian làm bài <strong>${usedText} / 60:00</strong> · Xếp loại: <strong>${grade.label}</strong>
            </p>
            <div class="py-exam-score-actions">
              <button type="button" class="btn-bento-primary" id="startRandomPyCodeExamBtn">
                <span class="material-symbols-outlined" aria-hidden="true">casino</span>
                <span>Tạo đề mới (Random ${qTotal} câu · 60p)</span>
              </button>
              <button type="button" class="btn-bento-secondary" id="backToPythonFromExamBtn2">
                <span>${escapeHtml(meta.backLabel)}</span>
              </button>
            </div>
          </div>

          <div class="py-exam-score-box tier-${grade.cls}">
            <div class="py-exam-score-big">${totals.score10}<span>/10</span></div>
            <div class="py-exam-score-100">${totals.totalPoints} / 100 điểm</div>
            <div class="py-exam-score-grade">${grade.label}</div>
          </div>
        </section>

        <section class="profile-card">
          <div class="profile-section-head">
            <h2 class="profile-section-title">
              <span class="material-symbols-outlined" aria-hidden="true">fact_check</span>
              <span>Chi tiết chấm điểm ${qTotal} câu</span>
            </h2>
            <span class="profile-pill-count">${totals.acCount}/${qTotal} AC · ${totals.totalPoints}/100đ</span>
          </div>
          <div class="py-exam-res-list">
            ${breakdownHtml}
          </div>
        </section>

        ${
          histHtml
            ? `
          <section class="profile-card">
            <div class="profile-section-head">
              <h2 class="profile-section-title">
                <span class="material-symbols-outlined" aria-hidden="true">history</span>
                <span>${
                  isLessonScoped
                    ? `Lịch sử kiểm tra ${escapeHtml(meta.scopeLabel)}`
                    : "Lịch sử thi thử Code (60p)"
                }</span>
              </h2>
              <span class="profile-pill-count">${scopedHistory.length} lần thi</span>
            </div>
            <div class="py-exam-hist-list">${histHtml}</div>
          </section>
        `
            : ""
        }
      </div>
    `;
  }

  function restorePyRandomExamSession() {
    try {
      const raw = sessionStorage.getItem(PY_RANDOM_EXAM_SESSION_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.items) && parsed.items.length > 0) {
        pyRandomExam = parsed;
        hydratePyRandomExamModule();
        if (pyRandomExam.active && getPyExamRemainingSec() > 0) {
          startPyExamCountdown();
        }
      }
    } catch (_) {}
  }
  let activeModule = null;
  let rightSubTab = "desc"; // "desc" | "hint"
  let showStarterRefSol = false;

  // Per-problem transient IDE state keyed by `${moduleKey}:${id}`
  const ideSession = {};
  let draftSaveTimer = null;

  // VS Code Workbench state
  let activeVsCodeEditor = null;
  let editorFontSize = 14;
  let editorMinimapEnabled = false;
  let editorExpandedLayout = false;
  let terminalTabMode = "results"; // "results" | "stdin"
  let snippetMenuOpen = false;

  // ==================== CODING TIMER & COUNTDOWN ====================
  const codeTimer = {
    mode: "stopwatch", // "stopwatch" | "countdown"
    running: false,
    elapsedSec: 0,
    targetSec: 50 * 60,
    remainingSec: 50 * 60,
    soundOn: true,
    popoverOpen: false,
    expired: false,
    toastVisible: false,
    intervalId: null,
  };

  function formatTimerClock(totalSec) {
    const s = Math.max(0, Math.floor(totalSec || 0));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return hrs > 0 ? `${hrs}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
  }

  function playTimerBeep() {
    if (!codeTimer.soundOn) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      [0, 0.22, 0.44].forEach((offset, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = idx === 2 ? 1046.5 : 880;
        gain.gain.setValueAtTime(0.18, ctx.currentTime + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + offset + 0.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + offset);
        osc.stop(ctx.currentTime + offset + 0.21);
      });
    } catch (_e) {}
  }

  function stopCodeTimerInterval() {
    if (codeTimer.intervalId) {
      clearInterval(codeTimer.intervalId);
      codeTimer.intervalId = null;
    }
    codeTimer.running = false;
  }

  function startCodeTimer() {
    if (codeTimer.running) return;
    if (codeTimer.mode === "countdown" && codeTimer.remainingSec <= 0) {
      codeTimer.remainingSec = codeTimer.targetSec;
      codeTimer.expired = false;
    }
    codeTimer.running = true;
    codeTimer.expired = false;
    codeTimer.toastVisible = false;
    codeTimer.intervalId = setInterval(() => {
      if (codeTimer.mode === "stopwatch") {
        codeTimer.elapsedSec += 1;
      } else {
        if (codeTimer.remainingSec > 0) {
          codeTimer.remainingSec -= 1;
        }
        if (codeTimer.remainingSec <= 0) {
          stopCodeTimerInterval();
          codeTimer.expired = true;
          codeTimer.toastVisible = true;
          playTimerBeep();
        }
      }
      updateCodingTimerDom();
    }, 1000);
    updateCodingTimerDom();
  }

  function pauseCodeTimer() {
    stopCodeTimerInterval();
    updateCodingTimerDom();
  }

  function resetCodeTimer() {
    stopCodeTimerInterval();
    codeTimer.expired = false;
    codeTimer.toastVisible = false;
    if (codeTimer.mode === "stopwatch") {
      codeTimer.elapsedSec = 0;
    } else {
      codeTimer.remainingSec = codeTimer.targetSec;
    }
    updateCodingTimerDom();
  }

  function setCountdownMinutes(mins, autoStart = true) {
    const clamped = Math.max(1, Math.min(180, Math.round(Number(mins) || 30)));
    stopCodeTimerInterval();
    codeTimer.mode = "countdown";
    codeTimer.targetSec = clamped * 60;
    codeTimer.remainingSec = clamped * 60;
    codeTimer.expired = false;
    codeTimer.toastVisible = false;
    codeTimer.popoverOpen = false;
    if (autoStart) startCodeTimer();
    else updateCodingTimerDom();
  }

  function renderCodingTimerInnerHtml() {
    const isCd = codeTimer.mode === "countdown";
    const curSec = isCd ? codeTimer.remainingSec : codeTimer.elapsedSec;
    const warnThresh = Math.min(300, Math.floor(codeTimer.targetSec * 0.2));
    let stateCls = "";
    if (isCd && (codeTimer.expired || (curSec <= 60 && codeTimer.running))) {
      stateCls = "is-danger";
    } else if (isCd && curSec <= warnThresh && curSec > 0 && (codeTimer.running || curSec < codeTimer.targetSec)) {
      stateCls = "is-warning";
    } else if (codeTimer.running) {
      stateCls = "is-running";
    }

    const presets = [15, 30, 45, 50, 60];
    const curMins = Math.round(codeTimer.targetSec / 60);

    const popoverHtml = codeTimer.popoverOpen
      ? `
        <div class="coding-timer-popover" id="codingTimerPopover">
          <div class="timer-mode-switch" role="tablist">
            <button type="button" class="timer-mode-btn ${!isCd ? "active" : ""}" data-timer-mode="stopwatch">
              <span class="material-symbols-outlined" aria-hidden="true">timer</span>
              <span>Đếm giờ</span>
            </button>
            <button type="button" class="timer-mode-btn ${isCd ? "active" : ""}" data-timer-mode="countdown">
              <span class="material-symbols-outlined" aria-hidden="true">hourglass_bottom</span>
              <span>Hẹn giờ</span>
            </button>
          </div>
          ${
            isCd
              ? `
                <div>
                  <div class="timer-section-label">Chọn nhanh thời gian hẹn giờ</div>
                  <div class="timer-preset-grid">
                    ${presets
                      .map(
                        (m) => `
                          <button type="button" class="timer-preset-btn ${curMins === m ? "active" : ""}" data-timer-preset="${m}">${m}p</button>
                        `
                      )
                      .join("")}
                  </div>
                </div>
                <div>
                  <div class="timer-section-label">Tùy chỉnh số phút (1–180)</div>
                  <div class="timer-custom-row">
                    <input type="number" min="1" max="180" value="${curMins}" id="timerCustomMinInput" class="timer-custom-input" />
                    <button type="button" id="timerApplyCustomBtn" class="timer-custom-apply">Bắt đầu</button>
                  </div>
                </div>
              `
              : `
                <div style="font-size: 12.5px; color: var(--text-secondary); line-height: 1.45;">
                  Chế độ <strong>Đếm giờ</strong> đo thời gian bạn giải bài. Đồng hồ vẫn tiếp tục chạy khi bạn chuyển giữa các bài trong cùng đề.
                </div>
              `
          }
          <div class="timer-footer-row">
            <span>Âm báo hết giờ</span>
            <button type="button" id="timerSoundToggleBtn" class="timer-sound-btn">
              <span class="material-symbols-outlined" style="font-size:15px;" aria-hidden="true">${codeTimer.soundOn ? "volume_up" : "volume_off"}</span>
              <span>${codeTimer.soundOn ? "Đang bật" : "Đang tắt"}</span>
            </button>
          </div>
        </div>
      `
      : "";

    const toastHtml = codeTimer.toastVisible
      ? `
        <div class="coding-timer-toast" id="codingTimerToast" role="alert">
          <span class="material-symbols-outlined" aria-hidden="true">alarm</span>
          <span>Hết giờ hẹn (${curMins} phút)! Bạn vẫn có thể tiếp tục code hoặc đặt lại đồng hồ.</span>
          <button type="button" id="timerToastCloseBtn">Đóng</button>
        </div>
      `
      : "";

    return `
      <div class="coding-timer-pill ${stateCls}">
        <button type="button" class="timer-clock-btn" id="timerClockDisplay" title="Mở cài đặt Đếm giờ / Hẹn giờ">
          <span class="material-symbols-outlined" aria-hidden="true">${isCd ? "hourglass_bottom" : "timer"}</span>
          <span>${formatTimerClock(curSec)}</span>
          <span class="timer-mode-tag">${isCd ? "Hẹn giờ" : "Đếm giờ"}</span>
        </button>
        <button type="button" class="timer-icon-btn ${codeTimer.running ? "" : "primary"}" id="timerToggleRunBtn" title="${codeTimer.running ? "Tạm dừng" : "Bắt đầu"}">
          <span class="material-symbols-outlined" aria-hidden="true">${codeTimer.running ? "pause" : "play_arrow"}</span>
        </button>
        <button type="button" class="timer-icon-btn" id="timerResetBtn" title="Đặt lại đồng hồ">
          <span class="material-symbols-outlined" aria-hidden="true">restart_alt</span>
        </button>
        <button type="button" class="timer-icon-btn" id="timerToggleMenuBtn" title="Cài đặt Đếm giờ / Hẹn giờ">
          <span class="material-symbols-outlined" aria-hidden="true">tune</span>
        </button>
      </div>
      ${popoverHtml}
      ${toastHtml}
    `;
  }

  function updateCodingTimerDom() {
    const wrap = document.getElementById("codingTimerWrap");
    if (wrap) {
      wrap.innerHTML = renderCodingTimerInnerHtml();
    }
  }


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
    if (modKey === "py-random-exam" && pyRandomExam && Array.isArray(pyRandomExam.items)) {
      const item = pyRandomExam.items[Number(id) - 1];
      if (!item) return { completed: false, validSubmissions: 0, savedCode: "", lang: "python" };
      return {
        completed: Boolean(item.ac),
        validSubmissions: Number(item.attempts) || 0,
        savedCode: item.draftCode || "",
        lang: "python",
      };
    }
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
    const isFnOnly = prob.judgeMode === "function";
    const lang = !isFnOnly && prog.lang === "javascript" ? "javascript" : "python";
    if (prog.savedCode && prog.savedCode.length > 0) {
      return prog.savedCode;
    }
    return lang === "javascript" ? prob.starterJs : prob.starterPython;
  }

  function saveDraftCode(probId, code, lang, syncCloud = false, modKey = activeModule) {
    if (modKey === "py-random-exam" && pyRandomExam && Array.isArray(pyRandomExam.items)) {
      const item = pyRandomExam.items[Number(probId) - 1];
      if (item) {
        item.draftCode = code;
        savePyRandomExamSession();
      }
      return;
    }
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
      resetCodingBtnEl.innerHTML = `<span class="material-symbols-outlined" aria-hidden="true">restart_alt</span><span>Đặt lại ${escapeHtml(cfg.lessonBadge || `Bài ${cfg.lessonNum}`)}</span>`;
    }

    let doneCount = 0;
    for (const p of list) {
      if (getProbProgress(p.id, cfg.key).completed) doneCount++;
    }
    const total = list.length;
    const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;

    if (codingProgressPercentEl) codingProgressPercentEl.textContent = `${pct}%`;
    const codingSubCountEl = document.getElementById("codingProgressSubCount");
    if (codingSubCountEl) codingSubCountEl.textContent = `${doneCount} / ${total} bài`;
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
      codingListMetaEl.textContent = `Hiển thị ${filtered.length} / ${total} bài tập · Đã hoàn thành (AC): ${doneCount} bài`;
    }

    if (filtered.length === 0) {
      codingExerciseListEl.innerHTML = `
        <div class="empty-state">
          Không tìm thấy bài tập viết code nào khớp với bộ lọc hiện tại.
        </div>
      `;
      renderLessonQuizFooter(cfg);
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
            <div class="exercise-main">
              <span class="material-symbols-outlined row-check-icon ${done ? "icon-filled" : ""}" aria-hidden="true">${done ? "check_box" : "check_box_outline_blank"}</span>
              <span class="exercise-num">${escapeHtml(p.code)}</span>
              <div class="row-title-group">
                <span class="exercise-title-text">${escapeHtml(p.title)}</span>
                <span class="exercise-sub">Bài ${numStr} · ${escapeHtml(p.topic)}</span>
              </div>
            </div>

            <div class="exercise-right">
              <span class="diff-tag ${getDiffClass(p.difficulty)}">${escapeHtml(p.difficulty)}</span>
              ${
                subs > 0
                  ? `<span class="tag-submissions" title="Số lần nộp Accepted">Đã AC: ${subs}</span>`
                  : ""
              }
              ${
                done
                  ? `<span class="open-action-hint"><span class="material-symbols-outlined" aria-hidden="true">check</span><span>Đã hoàn thành</span></span>`
                  : `<span class="open-action-hint">Chưa làm</span>`
              }
              <span class="material-symbols-outlined row-trailing-arrow" aria-hidden="true">arrow_forward</span>
            </div>
          </div>
        `;
      })
      .join("");

    renderLessonQuizFooter(cfg);
  }

  function renderLessonQuizFooter(cfg) {
    if (!codingLessonQuizFooterEl) return;
    if (!cfg || cfg.key === "py-random-exam" || !Array.isArray(cfg.problems) || cfg.problems.length === 0) {
      codingLessonQuizFooterEl.classList.add("hidden");
      codingLessonQuizFooterEl.innerHTML = "";
      return;
    }

    const total = cfg.problems.length;
    const qCount = Math.min(5, total);
    const ptsPerQ = Math.round((100 / Math.max(1, qCount)) * 10) / 10;
    let easyCnt = 0;
    let medHardCnt = 0;
    for (const p of cfg.problems) {
      if (getDiffClass(p.difficulty) === "easy") easyCnt++;
      else medHardCnt++;
    }
    const drawEasy = Math.min(Math.min(2, qCount), easyCnt);
    const drawMedHard = Math.min(qCount - drawEasy, medHardCnt);
    const fillExtra = qCount - drawEasy - drawMedHard;
    const finalEasy = drawEasy + (easyCnt > drawEasy ? Math.min(fillExtra, easyCnt - drawEasy) : 0);
    const finalMedHard = qCount - finalEasy;

    const mixLabel =
      finalEasy > 0 && finalMedHard > 0
        ? `${finalEasy} câu Dễ đầu + ${finalMedHard} câu Trung bình/Khó cuối`
        : finalEasy > 0
        ? `${finalEasy} câu ngẫu nhiên từ bài này`
        : `${finalMedHard} câu Trung bình/Khó ngẫu nhiên từ bài này`;

    const isActiveForThisLesson = Boolean(
      pyRandomExam &&
        pyRandomExam.active &&
        pyRandomExam.scopeModKey === cfg.key &&
        getPyExamRemainingSec() > 0
    );
    const hasRecentResultForThisLesson = Boolean(
      pyRandomExam &&
        pyRandomExam.finished &&
        pyRandomExam.scopeModKey === cfg.key
    );
    const lessonHistory = pyRandomExamHistory.filter((h) => h.scopeModKey === cfg.key);
    const bestLessonScore = lessonHistory.reduce(
      (mx, h) => Math.max(mx, Number(h.score10) || 0),
      0
    );

    const meta = getScopeMetaForModKey(cfg.key);
    codingLessonQuizFooterEl.classList.remove("hidden");
    codingLessonQuizFooterEl.innerHTML = `
      <div class="lesson-quiz-card">
        <div class="lesson-quiz-left">
          <div class="lesson-quiz-icon" aria-hidden="true">
            <span class="material-symbols-outlined">casino</span>
          </div>
          <div class="lesson-quiz-copy">
            <div class="lesson-quiz-title-row">
              <h2 class="lesson-quiz-title">Kiểm Tra Ngẫu Nhiên ${qCount} Câu — ${escapeHtml(meta.scopeLabel)}</h2>
              <span class="lesson-quiz-badge">${qCount} câu · 60 phút · Thang 100đ</span>
            </div>
            <p class="lesson-quiz-desc">
              Bốc ngẫu nhiên <strong>${qCount}/${total}</strong> bài trong chuyên đề này (${escapeHtml(mixLabel)}), chấm test tự động Python 3.11 &amp; tính điểm từng test case (${ptsPerQ}đ/câu).${
                lessonHistory.length > 0
                  ? ` Đã kiểm tra <strong>${lessonHistory.length}</strong> lần · Cao nhất: <strong>${bestLessonScore}/10</strong>.`
                  : ""
              }
            </p>
          </div>
        </div>
        <div class="lesson-quiz-actions">
          ${
            isActiveForThisLesson
              ? `
            <button type="button" class="btn-bento-primary" data-lesson-quiz-resume="${escapeHtml(cfg.key)}">
              <span class="material-symbols-outlined" aria-hidden="true">play_arrow</span>
              <span>Tiếp tục kiểm tra (${formatPyExamMmSs(getPyExamRemainingSec())})</span>
            </button>
            <button type="button" class="btn-bento-secondary" data-lesson-quiz-start="${escapeHtml(cfg.key)}">
              <span>Tạo đề mới</span>
            </button>
          `
              : `
            <button type="button" class="btn-bento-primary" data-lesson-quiz-start="${escapeHtml(cfg.key)}">
              <span class="material-symbols-outlined" aria-hidden="true">timer</span>
              <span>Bắt đầu kiểm tra ${qCount} câu (60p)</span>
            </button>
            ${
              hasRecentResultForThisLesson
                ? `<button type="button" class="btn-bento-secondary" data-lesson-quiz-result="1"><span>Xem kết quả gần nhất</span></button>`
                : ""
            }
          `
          }
        </div>
      </div>
    `;
  }

  // ==================== SPLIT-SCREEN IDE VIEW ====================
  function updateRuntimeBadgeDom() {
    const el = document.getElementById("pyRuntimeBadge");
    if (!el) return;
    if (pyRuntimeStatus === "ready") {
      el.className = "runtime-badge ready";
      el.textContent = "Sẵn sàng (Python 3.11)";
    } else if (pyRuntimeStatus === "loading") {
      el.className = "runtime-badge loading";
      el.textContent = "Đang nạp Python 3.11...";
    } else if (pyRuntimeStatus === "error") {
      el.className = "runtime-badge";
      el.textContent = "Lỗi tải runtime (Bấm Chạy để thử lại)";
    } else {
      el.className = "runtime-badge";
      el.textContent = "Sẵn sàng (Python 3.11)";
    }
  }

  function disposeActiveVsCodeEditor() {
    if (activeVsCodeEditor && typeof activeVsCodeEditor.dispose === "function") {
      try {
        activeVsCodeEditor.dispose();
      } catch (_) {}
    }
    activeVsCodeEditor = null;
  }

  function getEditorCodeValue() {
    if (activeVsCodeEditor && typeof activeVsCodeEditor.getValue === "function") {
      return activeVsCodeEditor.getValue();
    }
    const ta = document.getElementById("codeEditorTextarea");
    return ta ? ta.value : "";
  }

  function updateEngineBadgeDom(engine) {
    const el = document.getElementById("vscEngineBadge");
    if (!el) return;
    if (engine === "monaco") {
      el.textContent = "VS Code Engine (Monaco Dark+)";
      el.title = "Monaco Editor + Tô màu Python built-in & Pylance IntelliSense";
    } else {
      el.textContent = "VS Code Dark+ Highlight";
      el.title = "Bộ tô màu Dark+ tức thì (đang tải Monaco hoặc offline)";
    }
  }

  function getCodeSnippets(lang) {
    if (lang === "javascript") {
      return [
        {
          label: "Đọc toàn bộ Input (tokens)",
          preview: "fs.readFileSync(0, 'utf8')",
          code: "const data = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/);\n",
        },
        {
          label: "Khởi tạo Set / Map",
          preview: "new Set() / new Map()",
          code: "const s = new Set();\nconst freq = new Map();\n",
        },
      ];
    }
    return [
      {
        label: "Nhập n và mảng 1D",
        preview: "n = int(input()); a = list(...)",
        code: "n = int(input())\na = list(map(int, input().split()))\n",
      },
      {
        label: "Nhập 2 số n, m",
        preview: "n, m = map(int, input().split())",
        code: "n, m = map(int, input().split())\n",
      },
      {
        label: "Nhập ma trận n×m (2D)",
        preview: "[list(map(int, ...)) for _ in range(n)]",
        code: "n, m = map(int, input().split())\na = [list(map(int, input().split())) for _ in range(n)]\n",
      },
      {
        label: "Đếm tần suất (Counter)",
        preview: "from collections import Counter",
        code: "from collections import Counter\ncnt = Counter(a)\n",
      },
      {
        label: "Đọc nhanh sys.stdin",
        preview: "sys.stdin.read().split()",
        code: "import sys\ndata = sys.stdin.read().split()\n",
      },
      {
        label: "Sắp xếp & Lọc trùng (set)",
        preview: "sorted(set(a))",
        code: "res = sorted(set(a))\nprint(*res)\n",
      },
    ];
  }

  function updateCursorPosInfo(ln, col) {
    const posEl = document.getElementById("editorCursorInfo");
    if (!posEl) return;
    if (typeof ln === "number" && typeof col === "number") {
      posEl.textContent = `Ln ${ln}, Col ${col}`;
      return;
    }
    const ta = document.getElementById("codeEditorTextarea");
    if (!ta) {
      posEl.textContent = "Ln 1, Col 1";
      return;
    }
    const upto = ta.value.slice(0, ta.selectionStart || 0);
    const lines = upto.split("\n");
    posEl.textContent = `Ln ${lines.length}, Col ${lines[lines.length - 1].length + 1}`;
  }

  function renderJudgeConsoleHtml(prob) {
    const sess = getIdeSession(prob);
    if (terminalTabMode === "stdin") {
      return `
        <div class="custom-input-drawer">
          <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap;">
            <label for="customStdinTextarea" style="font-size: 12.5px; font-weight: 600; color: #C4C5D7;">Nhập dữ liệu đầu vào tùy chỉnh:</label>
            <div style="display: flex; gap: 6px; flex-wrap: wrap;">
              <button type="button" class="btn-copy-mini" id="resetCustomToSampleBtn">Lấy lại Input mẫu</button>
              <button type="button" class="btn-copy-mini" id="disableCustomStdinBtn">Về Test mẫu</button>
            </div>
          </div>
          <textarea id="customStdinTextarea" class="custom-stdin-area" rows="4" placeholder="Nhập dữ liệu stdin thử nghiệm tại đây...">${escapeHtml(sess.customStdin)}</textarea>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 8px; gap: 8px; flex-wrap: wrap;">
            <span style="font-size: 12px; color: #8E90A0;">Đang bật Input tùy chỉnh khi chạy thử.</span>
            <button type="button" class="btn-code-run" id="runCustomNowBtn" style="height: 30px; font-size: 12.5px;">
              <span class="material-symbols-outlined" aria-hidden="true">play_arrow</span>
              <span>Chạy với Input này</span>
            </button>
          </div>
        </div>
      `;
    }

    const customActiveBar = sess.customOpen
      ? `<div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; padding: 6px 10px; margin-bottom: 10px; border-radius: 6px; background: rgba(183, 196, 255, 0.12); border: 1px solid rgba(183, 196, 255, 0.3); font-size: 12px; color: #B7C4FF;">
          <span>Đang dùng <strong>Input tùy chỉnh</strong> khi bấm Chạy thử</span>
          <span style="display: inline-flex; gap: 6px;">
            <button type="button" class="btn-copy-mini" id="openStdinTabBtn">Sửa Input</button>
            <button type="button" class="btn-copy-mini" id="disableCustomStdinBtn">Về Test mẫu</button>
          </span>
        </div>`
      : "";

    if (sess.running) {
      return `
        ${customActiveBar}
        <div class="verdict-banner info">
          <span>Đang biên dịch và thực thi code của bạn...</span>
        </div>
      `;
    }

    const res = sess.consoleResult;
    if (!res) {
      return `
        ${customActiveBar}
        <p style="font-size: 14px; line-height: 21px; color: #C4C5D7;">
          Bấm <strong style="color: #E2E1ED;">Chạy thử</strong> (<code>Ctrl+Enter</code>) để kiểm tra với test case mẫu, hoặc bấm <strong style="color: #FFB599;">Nộp bài</strong> (<code>Ctrl+Shift+Enter</code>) để chấm toàn bộ ${prob.testCases.length} test cases.
        </p>
      `;
    }

    if (!res.ok) {
      return `
        ${customActiveBar}
        <div class="verdict-banner re">
          <span>Không thể thực thi: ${escapeHtml(res.error || "Lỗi không xác định")}</span>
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
        ${customActiveBar}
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
      ${customActiveBar}
      <div class="verdict-banner ${bannerCls}">
        <span>${headline}</span>
        <span style="font-size: 12.5px;">Tổng thời gian: ${totalTime} ms</span>
      </div>
      <div class="tc-pills-row">${pillsHtml}</div>
      ${failDetailHtml}
    `;
  }

  function formatRichProblemProse(rawText) {
    const escaped = escapeHtml(rawText || "");
    const segments = escaped.split(/(`[^`]+`)/g);
    return segments
      .map((seg) => {
        if (seg.startsWith("`") && seg.endsWith("`") && seg.length > 2) {
          return `<code class="prob-inline-code">${seg.slice(1, -1)}</code>`;
        }
        return seg
          .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
          .replace(
            /(?<![\p{L}\p{N}_])([A-Z]\[\]|[A-Z]\[i\]\[j\]|[A-Z]\[i\]|O\([NMLK0-9\s*+^log]+\)|[NMKST])(?![\p{L}\p{N}_])/gu,
            '<code class="prob-inline-code">$1</code>'
          );
      })
      .join("");
  }

  function renderExampleCardHtml(exStr, idx) {
    const raw = String(exStr || "").replace(/`/g, "").trim();
    const arrowIdx = raw.indexOf("→");
    if (arrowIdx !== -1) {
      const leftRaw = raw
        .slice(0, arrowIdx)
        .trim()
        .replace(/^Đầu vào:\s*/i, "")
        .trim();
      const rightRaw = raw
        .slice(arrowIdx + 1)
        .trim()
        .replace(/^Đầu ra:\s*/i, "Kết quả: ")
        .trim();
      const leftLines = leftRaw
        .split(/,\s*(?=[A-Za-z_]\w*\s*=)/)
        .map((s) => `<div>${escapeHtml(s.trim())}</div>`)
        .join("");
      return `<article class="prob-example-card"><span class="prob-example-label">Ví dụ ${idx + 1}</span><div class="prob-example-surface">${leftLines}<div class="prob-example-arrow">→ ${escapeHtml(rightRaw)}</div></div></article>`;
    }
    return `<article class="prob-example-card"><span class="prob-example-label">Ví dụ ${idx + 1}</span><div class="prob-example-surface"><div>${escapeHtml(raw)}</div></div></article>`;
  }

  function renderRightProblemPaneBodyHtml(prob) {
    const prog = getProbProgress(prob.id);
    const sampleTcs = prob.testCases.filter((t) => t.isSample);

    if (rightSubTab === "hint") {
      const hintsHtml = (prob.hints || [])
        .map(
          (h, idx) => `
          <div class="hint-step-card">
            <div class="hint-step-num">${idx + 1}. Hướng tiếp cận #${idx + 1}:</div>
            <div>${formatRichProblemProse(h)}</div>
          </div>
        `
        )
        .join("");

      const isActiveExam = activeModule === "py-random-exam" && pyRandomExam && pyRandomExam.active;
      const refBoxHtml = isActiveExam
        ? `
          <div style="margin-top: 14px; padding: 12px 14px; border-radius: var(--radius-md); background: var(--surface-low); border: 1px dashed var(--border); font-size: 13px; color: var(--text-secondary);">
            Đang trong thời gian làm bài kiểm tra 60 phút. Code Python tham khảo sẽ mở khóa sau khi bạn bấm <strong>Nộp bài thi</strong>.
          </div>
        `
        : prog.completed
        ? `
          <div style="margin-top: 16px; padding-top: 16px; border-top: 1px solid var(--border-subtle);">
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 10px; flex-wrap: wrap;">
              <strong style="color: var(--green); font-size: 14px;">Đã hoàn thành bài tập — Mở khóa Code tham khảo</strong>
              <button type="button" class="btn-toggle-answer" id="toggleRefCodeBtn">
                ${showStarterRefSol ? "Ẩn code mẫu" : "Xem code Python mẫu"}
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
          <div style="margin-top: 14px; padding: 12px 14px; border-radius: var(--radius-md); background: var(--surface-low); border: 1px dashed var(--border); font-size: 13px; color: var(--text-secondary);">
            Hoàn thành bài tập (nộp đạt <strong>Accepted</strong>) để mở khóa code Python tham khảo tối ưu.
          </div>
        `;

      return `
        <div style="display: flex; flex-direction: column; gap: 10px;">
          <h2 class="prob-bold-heading">Định hướng thuật toán &amp; cấu trúc dữ liệu</h2>
          <p class="prob-body-muted" style="margin-bottom: 4px;">
            Tham khảo từng gợi ý dưới đây để lựa chọn cách cài đặt tối ưu cho bài toán:
          </p>
          ${hintsHtml}
          ${refBoxHtml}
        </div>
      `;
    }

    // Default: "desc" (Mô tả bài toán, Đầu vào, Đầu ra, Ví dụ 2 cột, Ràng buộc chip, Lưu ý & Test mẫu)
    const examplesCardsHtml = (prob.examplesInline || [])
      .map((ex, idx) => renderExampleCardHtml(ex, idx))
      .join("");

    const constraintsListHtml = (prob.constraints || [])
      .map((c) => `<li>${formatRichProblemProse(c)}</li>`)
      .join("");

    const isFnMode = prob.judgeMode === "function";
    const sampleCardsHtml = sampleTcs
      .map(
        (tc, idx) => `
        <div class="sample-example-card">
          <div class="sample-example-title">Test mẫu #${idx + 1}</div>
          ${
            tc.explanation
              ? `<div class="sample-example-desc">${escapeHtml(tc.explanation)}</div>`
              : ""
          }
          <div style="margin-bottom: 10px;">
            <div class="sample-io-header">
              <span style="font-size: 12.5px; font-weight: 600; color: var(--text-secondary);">${isFnMode ? "Lệnh gọi hàm (Python)" : "Input (Stdin)"}</span>
              <button type="button" class="btn-copy-mini" data-copy-text="${escapeHtml(tc.input)}">Sao chép</button>
            </div>
            <pre class="io-pre-box">${escapeHtml(tc.input)}</pre>
          </div>
          <div>
            <div class="sample-io-header">
              <span style="font-size: 12.5px; font-weight: 600; color: var(--text-secondary);">${isFnMode ? "Giá trị trả về mong đợi" : "Expected Output"}</span>
              <button type="button" class="btn-copy-mini" data-copy-text="${escapeHtml(tc.displayExpected || tc.expectedOutput)}">Sao chép</button>
            </div>
            <pre class="io-pre-box">${escapeHtml(tc.displayExpected || tc.expectedOutput)}</pre>
          </div>
        </div>
      `
      )
      .join("");

    return `
      <div class="prob-lead-text">${formatRichProblemProse(prob.description)}</div>

      <div class="prob-io-stack">
        <div class="prob-section-block">
          <h2 class="prob-bold-heading">Đầu vào:</h2>
          <div class="prob-body-muted">${formatRichProblemProse(prob.inputFormat)}</div>
        </div>

        <div class="prob-section-block">
          <h2 class="prob-bold-heading">Đầu ra:</h2>
          <div class="prob-body-muted">${formatRichProblemProse(prob.outputFormat)}</div>
        </div>
      </div>

      ${
        examplesCardsHtml
          ? `
        <div class="prob-section-block">
          <h2 class="prob-bold-heading">Ví dụ</h2>
          <div class="prob-examples-grid">${examplesCardsHtml}</div>
        </div>
      `
          : ""
      }

      ${
        constraintsListHtml
          ? `
        <div class="prob-section-block">
          <h2 class="prob-bold-heading">Ràng buộc</h2>
          <ul class="prob-constraints-list">${constraintsListHtml}</ul>
        </div>
      `
          : ""
      }

      ${
        prob.note
          ? `
        <div class="prob-section-block">
          <h2 class="prob-bold-heading">Lưu ý</h2>
          <div class="prob-note-callout">${formatRichProblemProse(prob.note)}</div>
        </div>
      `
          : ""
      }

      ${
        sampleCardsHtml
          ? `
        <hr class="prob-divider" />
        <div>
          <h3 class="sample-tc-heading">Dữ liệu Test mẫu (${sampleTcs.length})</h3>
          ${sampleCardsHtml}
        </div>
      `
          : ""
      }
    `;
  }

  function renderCodingIde() {
    if (!codingIdeViewEl) return;
    const cfg = getModConfig();
    const prob = cfg.probMap.get(cfg.activeProbId);
    if (!prob) {
      disposeActiveVsCodeEditor();
      cfg.activeProbId = null;
      renderCodingPortal(cfg.key);
      return;
    }

    disposeActiveVsCodeEditor();
    snippetMenuOpen = false;

    const prog = getProbProgress(prob.id, cfg.key);
    const isFnOnly = prob.judgeMode === "function";
    const lang = !isFnOnly && prog.lang === "javascript" ? "javascript" : "python";
    const codeText = getCurrentCode(prob, cfg.key);
    const sess = getIdeSession(prob, cfg.key);

    const list = cfg.problems;
    const curIdx = list.findIndex((x) => x.id === prob.id);
    const prevProb = curIdx > 0 ? list[curIdx - 1] : null;
    const nextProb = curIdx < list.length - 1 ? list[curIdx + 1] : null;
    const fileExt = lang === "javascript" ? "js" : "py";
    const safeSlug = String(prob.code || curIdx + 1)
      .toLowerCase()
      .replace(/[^a-z0-9_]+/g, "_")
      .replace(/^_+|_+$/g, "");
    const fileName = `bai_${safeSlug || curIdx + 1}.${fileExt}`;
    const lessonShort = cfg.lessonBadge || `Bài ${cfg.lessonNum}`;
    const hintCount = (prob.hints || []).length;
    const snippetsHtml = getCodeSnippets(lang)
      .map(
        (sn, idx) => `
          <button type="button" class="vsc-snippet-item" data-snippet-idx="${idx}">
            <span>${escapeHtml(sn.label)}</span>
            <small>${escapeHtml(sn.preview)}</small>
          </button>
        `
      )
      .join("");

    const isPyRandomExamMode = cfg.key === "py-random-exam" && pyRandomExam && pyRandomExam.active;
    if (isPyRandomExamMode) {
      pyRandomExam.activeIndex = Math.max(0, curIdx);
      savePyRandomExamSession();
    }

    const topbarHtml = isPyRandomExamMode
      ? (() => {
          const totals = getPyExamTotals(pyRandomExam);
          const rem = getPyExamRemainingSec();
          const timerCls = rem <= 180 ? "is-danger" : rem <= 600 ? "is-warn" : "";
          const pillsHtml = pyRandomExam.items
            .map((it) => {
              const isCur = it.slot === prob.id;
              const stCls = it.ac ? "is-ac" : it.bestPassed > 0 ? "is-partial" : "";
              const badge = it.ac
                ? `✓ ${it.bestPoints}đ`
                : it.bestPassed > 0
                ? `${it.bestPoints}đ`
                : "";
              return `
                <button type="button" class="py-exam-q-pill ${isCur ? "is-current" : ""} ${stCls}" data-py-exam-slot="${it.slot}" title="${escapeHtml(it.code + ": " + it.title)}">
                  <span>Câu ${it.slot}</span>
                  ${badge ? `<small>${badge}</small>` : ""}
                </button>
              `;
            })
            .join("");
          const meta = getScopeMetaForModKey(pyRandomExam.scopeModKey || null);
          const ptsPerQ = getExamPointsPerQuestion(pyRandomExam);
          return `
            <nav aria-label="Điều hướng bài thi 60 phút" class="coding-topbar py-exam-topbar">
              <div class="py-exam-topbar-left">
                <button type="button" class="btn-back-list" id="exitPyRandomExamBtn" title="Tạm thoát về ${escapeHtml(meta.scopeLabel)} (đồng hồ vẫn chạy)">
                  <span class="material-symbols-outlined" aria-hidden="true">arrow_back</span>
                  <span>Thoát</span>
                </button>
                <div class="py-exam-q-strip" role="tablist" aria-label="Danh sách ${pyRandomExam.items.length} câu thi">
                  ${pillsHtml}
                </div>
              </div>
              <div class="py-exam-topbar-right">
                <div class="py-exam-live-score" id="pyExamLiveScorePill" title="Tổng điểm tạm tính (${ptsPerQ}đ/câu)">
                  <span>Điểm:</span>
                  <strong>${totals.totalPoints}/100</strong>
                </div>
                <div class="py-exam-countdown ${timerCls}" id="pyExamCountdownPill" title="Thời gian còn lại (tự nộp khi về 00:00)">
                  <span class="material-symbols-outlined" aria-hidden="true">timer</span>
                  <strong id="pyExamCountdownVal">${formatPyExamMmSs(rem)}</strong>
                </div>
                <button type="button" class="btn-py-exam-finish" id="submitPyRandomExamBtn">
                  <span class="material-symbols-outlined" aria-hidden="true">task_alt</span>
                  <span>Nộp bài thi</span>
                </button>
              </div>
            </nav>
          `;
        })()
      : `
      <!-- 2. Streamlined Problem Navigation Bar -->
      <nav aria-label="Điều hướng bài tập" class="coding-topbar">
        <div class="coding-topbar-left">
          <button type="button" class="btn-back-list" id="backToCodeListBtn">
            <span class="material-symbols-outlined" aria-hidden="true">arrow_back</span>
            <span>Danh sách ${escapeHtml(lessonShort)}</span>
          </button>

          <div class="coding-prob-meta">
            <span class="exercise-num">${escapeHtml(prob.code)}</span>
            <h1 class="coding-prob-heading">${escapeHtml(prob.title)}</h1>
            <span class="diff-tag ${getDiffClass(prob.difficulty)}">${escapeHtml(prob.difficulty)}</span>
            ${
              prog.completed
                ? `<span class="status-pill-badge active">✓ Đã hoàn thành (AC)</span>`
                : ""
            }
          </div>
        </div>

        <div class="coding-topbar-right">
          <div class="coding-timer-wrap" id="codingTimerWrap">${renderCodingTimerInnerHtml()}</div>
          <button type="button" class="btn-nav" data-goto-code="${prevProb ? prevProb.id : ""}" ${!prevProb ? "disabled" : ""}>
            <span class="material-symbols-outlined" aria-hidden="true">chevron_left</span>
            <span>Bài trước</span>
          </button>
          <button type="button" class="btn-nav" data-goto-code="${nextProb ? nextProb.id : ""}" ${!nextProb ? "disabled" : ""}>
            <span>Bài tiếp</span>
            <span class="material-symbols-outlined" aria-hidden="true">chevron_right</span>
          </button>
        </div>
      </nav>`;

    codingIdeViewEl.innerHTML = `
      ${topbarHtml}

      <!-- 3. Main 7/5 Split Workspace -->
      <div class="coding-split-grid ${editorExpandedLayout ? "code-expanded" : ""}" id="codingSplitGrid">
        <!-- Left Pane: Dark Slate Code Editor & Terminal -->
        <section aria-label="Trình soạn thảo code" class="vscode-workbench">
          <!-- Unified Single-Row Editor Toolbar -->
          <div class="vsc-unified-toolbar">
            <div class="vsc-toolbar-left">
              <div class="vsc-file-pill">
                <span class="material-symbols-outlined" aria-hidden="true">code</span>
                <span id="vscActiveFileName">${escapeHtml(fileName)}</span>
              </div>

              <select id="codeLangSelect" class="vsc-lang-select" aria-label="Chọn ngôn ngữ lập trình">
                <option value="python" ${lang === "python" ? "selected" : ""}>Python 3.11</option>
                ${isFnOnly ? "" : `<option value="javascript" ${lang === "javascript" ? "selected" : ""}>JavaScript</option>`}
              </select>

              <span class="vsc-autosave-indicator">
                <span class="material-symbols-outlined" aria-hidden="true">check_circle</span>
                <span id="vscSaveStatus">Đã lưu tự động</span>
              </span>
            </div>

            <div class="vsc-toolbar-right">
              <div class="vsc-snippet-wrap">
                <button type="button" class="vsc-tool-btn" id="toggleSnippetMenuBtn" title="Chèn nhanh mẫu code">
                  <span class="material-symbols-outlined" aria-hidden="true">bolt</span>
                  <span>Snippets</span>
                </button>
                <div id="vscSnippetMenu" class="vsc-snippet-menu hidden">
                  ${snippetsHtml}
                </div>
              </div>
              <button type="button" class="vsc-tool-btn" id="vscSuggestBtn" title="Gợi ý code & built-in (Ctrl+Space)">
                <span class="material-symbols-outlined" aria-hidden="true">lightbulb</span>
                <span>Gợi ý</span>
              </button>
              <button type="button" class="vsc-tool-btn" id="vscFindBtn" title="Tìm kiếm & thay thế (Ctrl+F)">
                <span class="material-symbols-outlined" aria-hidden="true">search</span>
                <span>Tìm</span>
              </button>
              <button type="button" class="vsc-tool-btn" id="vscFontMinusBtn" aria-label="Thu nhỏ cỡ chữ" title="Giảm cỡ chữ">A-</button>
              <button type="button" class="vsc-tool-btn" id="vscFontPlusBtn" aria-label="Tăng cỡ chữ" title="Tăng cỡ chữ">A+</button>
              <button type="button" class="vsc-tool-btn ${editorMinimapEnabled ? "active" : ""}" id="vscToggleMinimapBtn" title="Bật / tắt Minimap">
                <span class="material-symbols-outlined" aria-hidden="true">map</span>
              </button>
              <button type="button" class="vsc-tool-btn ${editorExpandedLayout ? "active" : ""}" id="vscToggleExpandBtn" title="Mở rộng / thu gọn khung code">
                <span class="material-symbols-outlined" aria-hidden="true">open_in_full</span>
              </button>
              <button type="button" class="vsc-tool-btn" id="resetCodeTemplateBtn" title="Khôi phục lại khung code ban đầu">
                <span class="material-symbols-outlined" aria-hidden="true">restart_alt</span>
              </button>
            </div>
          </div>

          <!-- Monaco / Dark+ Code Editor Host -->
          <div id="vscEditorHost" class="vsc-editor-host"></div>

          <!-- Action & Integrated Terminal Panel -->
          <div class="vsc-terminal-panel">
            <div class="vsc-terminal-header">
              <div class="vsc-terminal-tabs" role="tablist" aria-label="Bảng kết quả">
                <button type="button" role="tab" class="vsc-term-tab ${terminalTabMode === "results" ? "active" : ""}" data-term-tab="results">
                  Terminal · Kết quả chấm
                </button>
                <button type="button" role="tab" class="vsc-term-tab ${terminalTabMode === "stdin" ? "active" : ""}" data-term-tab="stdin" id="vscStdinTabBtn">
                  Input tự nhập (Stdin)${sess.customOpen ? " ●" : ""}
                </button>
              </div>

              <div class="vsc-terminal-actions">
                <button type="button" class="btn-code-run" id="runSampleBtn" ${sess.running ? "disabled" : ""} title="Chạy thử với Test mẫu hoặc Input tự nhập (Ctrl + Enter)">
                  <span class="material-symbols-outlined" aria-hidden="true">play_arrow</span>
                  <span>Chạy thử (Ctrl+Enter)</span>
                </button>
                <button type="button" class="btn-code-submit" id="submitJudgeBtn" ${sess.running ? "disabled" : ""} title="Nộp bài chấm toàn bộ Test Cases (Ctrl + Shift + Enter)">
                  <span class="material-symbols-outlined" aria-hidden="true">send</span>
                  <span>Nộp bài (Ctrl+Shift+Enter)</span>
                </button>
              </div>
            </div>

            <div class="vsc-terminal-meta">
              <span>UTF-8 · Stdout &amp; Judge</span>
              <span id="pyRuntimeBadge" class="runtime-badge">Sẵn sàng (Python 3.11)</span>
            </div>

            <div id="judgeConsoleBox" class="vsc-terminal-body">
              ${renderJudgeConsoleHtml(prob)}
            </div>
          </div>

          <!-- Sleek Dark Slate Micro Status Strip -->
          <div class="vsc-statusbar">
            <div class="vsc-status-group">
              <span id="vscEngineBadge">VS Code Engine (Monaco Dark+)</span>
              <span>·</span>
              <span>${prog.completed ? "✓ Accepted" : `${prob.testCases.length} Test cases`}</span>
            </div>
            <div class="vsc-status-group">
              <span id="editorCursorInfo">Ln 1, Col 1</span>
              <span>Spaces: 4</span>
              <span id="vscFontSizeLabel">${editorFontSize}px</span>
              <span id="vscStatusLangLabel">${lang === "javascript" ? "JavaScript" : "Python 3.11"}</span>
            </div>
          </div>
        </section>

        <!-- Right Pane: Problem Description (Light Reading Surface) -->
        <section aria-label="Đề bài" class="ide-problem-light-pane">
          <div class="problem-tabs-header">
            <div class="problem-subtabs" role="tablist" aria-label="Thông tin bài toán">
              <button type="button" role="tab" class="problem-subtab-btn ${rightSubTab === "desc" ? "active" : ""}" data-prob-subtab="desc">
                Mô tả bài toán
              </button>
              <button type="button" role="tab" class="problem-subtab-btn ${rightSubTab === "hint" ? "active" : ""}" data-prob-subtab="hint">
                Gợi ý (${hintCount} cách)
              </button>
            </div>

            <span class="problem-topic-pill">${escapeHtml(prob.topic)}</span>
          </div>

          <div id="rightProblemPaneBody" class="problem-pane-body">
            ${renderRightProblemPaneBodyHtml(prob)}
          </div>
        </section>
      </div>
    `;

    updateRuntimeBadgeDom();
    updateCursorPosInfo(1, 1);
    bindEditorEvents(prob, codeText);
  }

  function refreshJudgeConsoleOnly(prob, modKey = activeModule) {
    const sess = getIdeSession(prob, modKey);
    const box = document.getElementById("judgeConsoleBox");
    if (box && activeModule === modKey && getModConfig(modKey).activeProbId === prob.id) {
      box.innerHTML = renderJudgeConsoleHtml(prob);
    }
    const runBtn = document.getElementById("runSampleBtn");
    const subBtn = document.getElementById("submitJudgeBtn");
    if (runBtn) runBtn.disabled = sess.running;
    if (subBtn) subBtn.disabled = sess.running;

    const resultsTab = document.querySelector('.vsc-term-tab[data-term-tab="results"]');
    const stdinTab = document.getElementById("vscStdinTabBtn");
    if (resultsTab) resultsTab.classList.toggle("active", terminalTabMode === "results");
    if (stdinTab) {
      stdinTab.classList.toggle("active", terminalTabMode === "stdin");
      stdinTab.textContent = `Input tự nhập (Stdin)${sess.customOpen ? " ●" : ""}`;
    }
    const customToggleBtn = document.getElementById("toggleCustomStdinBtn");
    if (customToggleBtn) {
      customToggleBtn.classList.toggle("active", sess.customOpen);
      customToggleBtn.textContent = sess.customOpen ? "Đang dùng Input tự nhập" : "Input tự nhập";
    }
  }

  async function handleRunSample(prob) {
    const modKey = activeModule;
    const sess = getIdeSession(prob, modKey);
    if (sess.running) return;
    const langSel = document.getElementById("codeLangSelect");
    const customTa = document.getElementById("customStdinTextarea");
    if (!langSel) return;

    const code = getEditorCodeValue();
    const lang = langSel.value === "javascript" ? "javascript" : "python";
    if (customTa) sess.customStdin = customTa.value;
    saveDraftCode(prob.id, code, lang, false, modKey);
    terminalTabMode = "results";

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
    let testToRun = sampleTc;
    if (useCustom) {
      if (prob.judgeMode === "function") {
        const expr = (sess.customStdin || "").trim();
        const isMatchedSample = sampleTc && expr === sampleTc.input.trim();
        testToRun = {
          id: 1,
          isSample: false,
          input: expr,
          testCode: isMatchedSample && sampleTc.testCode
            ? sampleTc.testCode
            : expr.includes("\n")
            ? expr
            : `__judge_out__ = repr(${expr})`,
          expectedOutput: isMatchedSample ? sampleTc.expectedOutput : null,
        };
      } else {
        testToRun = {
          id: 1,
          isSample: false,
          input: sess.customStdin,
          expectedOutput:
            sampleTc && sess.customStdin.trim() === sampleTc.input.trim()
              ? sampleTc.expectedOutput
              : null,
        };
      }
    }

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
    const langSel = document.getElementById("codeLangSelect");
    if (!langSel) return;

    const code = getEditorCodeValue();
    const lang = langSel.value === "javascript" ? "javascript" : "python";
    terminalTabMode = "results";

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

    if (modKey === "py-random-exam" && pyRandomExam && Array.isArray(pyRandomExam.items)) {
      const item = pyRandomExam.items[prob.id - 1];
      if (item) {
        const totalTc = Math.max(1, prob.testCases.length);
        const passedTc = Array.isArray(execRes.results)
          ? execRes.results.filter((r) => r.verdict === "AC").length
          : 0;
        const ptsPerQ = getExamPointsPerQuestion(pyRandomExam);
        const pts = allPassed
          ? ptsPerQ
          : Math.round(((ptsPerQ * passedTc) / totalTc) * 10) / 10;
        item.attempts = (Number(item.attempts) || 0) + 1;
        item.draftCode = code;
        if (passedTc > item.bestPassed) item.bestPassed = passedTc;
        if (pts > item.bestPoints) item.bestPoints = pts;
        if (allPassed) item.ac = true;
        savePyRandomExamSession();

        const bMirror = getBridge();
        if (allPassed && bMirror && item.sourceModKey && item.origProbId) {
          const prevOrig = bMirror.getCodingItem(item.origProbId, item.sourceModKey);
          bMirror.setCodingItem(
            item.origProbId,
            {
              completed: true,
              validSubmissions: (Number(prevOrig.validSubmissions) || 0) + 1,
              completedAt: Date.now(),
              savedCode: code,
              lang: "python",
            },
            true,
            item.sourceModKey
          );
        }
      }
      if (activeModule === modKey && getModConfig(modKey).activeProbId === prob.id) {
        renderCodingIde();
      }
      return;
    }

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

  function bindEditorEvents(prob, initialCode) {
    const host = document.getElementById("vscEditorHost");
    const langSel = document.getElementById("codeLangSelect");
    if (!host) return;

    disposeActiveVsCodeEditor();

    const lang = langSel && langSel.value === "javascript" ? "javascript" : "python";
    const initVal = typeof initialCode === "string" ? initialCode : getCurrentCode(prob, activeModule);

    if (window.UET_VSCODE && typeof window.UET_VSCODE.createEditor === "function") {
      activeVsCodeEditor = window.UET_VSCODE.createEditor({
        container: host,
        initialCode: initVal,
        language: lang,
        fontSize: editorFontSize,
        minimap: editorMinimapEnabled,
        onChange: (val) => {
          const saveEl = document.getElementById("vscSaveStatus");
          if (saveEl) saveEl.textContent = "Đang lưu...";
          if (draftSaveTimer) clearTimeout(draftSaveTimer);
          draftSaveTimer = setTimeout(() => {
            const curLang = langSel && langSel.value === "javascript" ? "javascript" : "python";
            saveDraftCode(prob.id, val, curLang, false);
            const savedEl = document.getElementById("vscSaveStatus");
            if (savedEl) savedEl.textContent = "Đã lưu tự động";
          }, 300);
        },
        onCursorChange: (ln, col) => {
          updateCursorPosInfo(ln, col);
        },
        onRunShortcut: () => {
          handleRunSample(prob);
        },
        onSubmitShortcut: () => {
          handleSubmitJudge(prob);
        },
        onEngineChange: (engine) => {
          updateEngineBadgeDom(engine);
        },
      });
      updateEngineBadgeDom(activeVsCodeEditor.getEngine ? activeVsCodeEditor.getEngine() : "fallback");
    } else {
      host.innerHTML = `<textarea id="codeEditorTextarea" class="code-textarea-dark" spellcheck="false">${escapeHtml(initVal)}</textarea>`;
    }
  }

  function renderLessonsHub() {
    if (!codingLessonsViewEl) return;

    const catStats = {};
    for (const cKey of CODING_CATEGORY_ORDER) {
      catStats[cKey] = { total: 0, done: 0, lessonsTotal: 0, lessonsDone: 0 };
    }

    for (const mKey of CODING_MODULE_ORDER) {
      const cfg = CODING_MODULES[mKey];
      const cKey = cfg.category || "python";
      const total = cfg.problems.length;
      let done = 0;
      for (const p of cfg.problems) {
        if (getProbProgress(p.id, cfg.key).completed) done++;
      }
      if (!catStats[cKey]) {
        catStats[cKey] = { total: 0, done: 0, lessonsTotal: 0, lessonsDone: 0 };
      }
      catStats[cKey].total += total;
      catStats[cKey].done += done;
      catStats[cKey].lessonsTotal += 1;
      if (total > 0 && done === total) catStats[cKey].lessonsDone += 1;
    }

    const curCat = CODING_CATEGORIES[activeCategory] || CODING_CATEGORIES.python;
    let curHeading = curCat.heading;
    let curDesc = curCat.desc;
    let curLabel = curCat.label;
    let curStat = catStats[curCat.key] || { total: 0, done: 0, lessonsTotal: 0, lessonsDone: 0 };
    let curKeys = CODING_MODULE_ORDER.filter(
      (mKey) => (CODING_MODULES[mKey].category || "python") === curCat.key
    );
    let subTabsHtml = "";

    if (curCat.key === "exam") {
      const subStats = {
        official: { total: 0, done: 0, lessonsTotal: 0, lessonsDone: 0 },
        bank: { total: 0, done: 0, lessonsTotal: 0, lessonsDone: 0 },
      };
      for (const mKey of curKeys) {
        const cfg = CODING_MODULES[mKey];
        const sKey = cfg.examSubTab || "official";
        const total = cfg.problems.length;
        let done = 0;
        for (const p of cfg.problems) {
          if (getProbProgress(p.id, cfg.key).completed) done++;
        }
        subStats[sKey].total += total;
        subStats[sKey].done += done;
        subStats[sKey].lessonsTotal += 1;
        if (total > 0 && done === total) subStats[sKey].lessonsDone += 1;
      }
      const curSub = EXAM_SUBTABS[activeExamSubTab] || EXAM_SUBTABS.official;
      curHeading = curSub.heading;
      curDesc = curSub.desc;
      curLabel = `${curCat.label} · ${curSub.label}`;
      curStat = subStats[curSub.key];
      curKeys = curKeys.filter((mKey) => (CODING_MODULES[mKey].examSubTab || "official") === curSub.key);

      subTabsHtml = `
        <div class="coding-sub-tabs" role="tablist" aria-label="Phân mục Bài kiểm tra">
          ${EXAM_SUBTAB_ORDER.map((sKey) => {
            const sub = EXAM_SUBTABS[sKey];
            const st = subStats[sKey];
            const isAct = sKey === curSub.key;
            return `
              <button
                type="button"
                role="tab"
                aria-selected="${isAct ? "true" : "false"}"
                class="coding-sub-tab ${isAct ? "active" : ""}"
                data-exam-subtab="${sub.key}"
              >
                <span class="material-symbols-outlined" aria-hidden="true">${sub.icon}</span>
                <span>${escapeHtml(sub.label)}</span>
                <span class="coding-sub-badge">${st.done}/${st.total}</span>
              </button>
            `;
          }).join("")}
        </div>
      `;
    }

    let pythonTrackStats = null;
    let nextRecommendedPyKey = null;
    if (curCat.key === "python") {
      curKeys = PYTHON_ROADMAP_ORDER.filter((k) => CODING_MODULES[k]);
      pythonTrackStats = {
        all: { total: 0, done: 0, lessonsTotal: 0, lessonsDone: 0 },
        foundation: { total: 0, done: 0, lessonsTotal: 0, lessonsDone: 0 },
        core: { total: 0, done: 0, lessonsTotal: 0, lessonsDone: 0 },
        advanced: { total: 0, done: 0, lessonsTotal: 0, lessonsDone: 0 },
      };
      for (const mKey of curKeys) {
        const cfg = CODING_MODULES[mKey];
        const tKey = cfg.pyTrack || "foundation";
        const total = cfg.problems.length;
        let done = 0;
        for (const p of cfg.problems) {
          if (getProbProgress(p.id, cfg.key).completed) done++;
        }
        if (!nextRecommendedPyKey && total > 0 && done < total) {
          nextRecommendedPyKey = mKey;
        }
        for (const bucket of ["all", tKey]) {
          pythonTrackStats[bucket].total += total;
          pythonTrackStats[bucket].done += done;
          pythonTrackStats[bucket].lessonsTotal += 1;
          if (total > 0 && done === total) pythonTrackStats[bucket].lessonsDone += 1;
        }
      }
      const curSub = PYTHON_SUBTABS[activePythonSubTab] || PYTHON_SUBTABS.all;
      curHeading = curSub.heading;
      curDesc = curSub.desc;
      curLabel = curSub.key === "all" ? curCat.label : `${curCat.label} · ${curSub.label}`;
      curStat = pythonTrackStats[curSub.key];
      if (curSub.key !== "all") {
        curKeys = curKeys.filter((mKey) => (CODING_MODULES[mKey].pyTrack || "foundation") === curSub.key);
      }

      const hasActivePyExam = Boolean(
        pyRandomExam &&
          pyRandomExam.active &&
          !pyRandomExam.scopeModKey &&
          getPyExamRemainingSec() > 0
      );
      const bestHistScore = pyRandomExamHistory.reduce(
        (mx, h) => Math.max(mx, Number(h.score10) || 0),
        0
      );
      const pyRandomBannerHtml = `
        <section class="py-random-exam-banner" aria-label="Thi thử 5 câu ngẫu nhiên 60 phút">
          <div class="py-random-exam-left">
            <span class="py-random-exam-icon" aria-hidden="true">
              <span class="material-symbols-outlined">timer</span>
            </span>
            <div>
              <div class="py-random-exam-title">
                <span>Kiểm Tra Ngẫu Nhiên 5 Câu Lập Trình Python</span>
                <span class="py-next-step-pill">60 phút · Thang 100đ</span>
              </div>
              <p class="py-random-exam-desc">
                Bốc ngẫu nhiên 5 bài phân tầng độ khó (Câu 1–2: Dễ · Câu 3–5: Trung bình / Khó), chấm test tự động Python 3.11 &amp; tính điểm từng test case (20đ/câu).${
                  pyRandomExamHistory.length > 0
                    ? ` Đã thi <strong>${pyRandomExamHistory.length}</strong> lần · Cao nhất: <strong>${bestHistScore}/10</strong>.`
                    : ""
                }
              </p>
            </div>
          </div>
          <div class="py-random-exam-actions">
            ${
              hasActivePyExam
                ? `
              <button type="button" class="btn-bento-primary" id="resumeRandomPyCodeExamBtn">
                <span class="material-symbols-outlined" aria-hidden="true">play_arrow</span>
                <span>Tiếp tục bài thi (${formatPyExamMmSs(getPyExamRemainingSec())})</span>
              </button>
              <button type="button" class="btn-bento-secondary" id="startRandomPyCodeExamBtn">
                <span>Tạo đề mới</span>
              </button>
            `
                : `
              <button type="button" class="btn-bento-primary" id="startRandomPyCodeExamBtn">
                <span class="material-symbols-outlined" aria-hidden="true">casino</span>
                <span>Bắt đầu thi ngay (5 câu · 60p)</span>
              </button>
              ${
                pyRandomExam && pyRandomExam.finished
                  ? `<button type="button" class="btn-bento-secondary" id="viewLastPyExamResultBtn"><span>Xem kết quả gần nhất</span></button>`
                  : ""
              }
            `
            }
          </div>
        </section>
      `;

      subTabsHtml = `
        ${pyRandomBannerHtml}
        <div class="algo-controls-bar">
          <div class="coding-sub-tabs" style="margin: 0;" role="tablist" aria-label="Lộ trình Lập trình Python">
            ${PYTHON_SUBTAB_ORDER.map((sKey) => {
              const sub = PYTHON_SUBTABS[sKey];
              const st = pythonTrackStats[sKey];
              const isAct = sKey === curSub.key;
              return `
                <button
                  type="button"
                  role="tab"
                  aria-selected="${isAct ? "true" : "false"}"
                  class="coding-sub-tab ${isAct ? "active" : ""}"
                  data-python-subtab="${sub.key}"
                >
                  <span class="material-symbols-outlined" aria-hidden="true">${sub.icon}</span>
                  <span>${escapeHtml(sub.label)}</span>
                  <span class="coding-sub-badge">${st.done}/${st.total}</span>
                </button>
              `;
            }).join("")}
          </div>
          <div class="algo-hub-search-wrap">
            <span class="material-symbols-outlined" aria-hidden="true">search</span>
            <input
              type="search"
              id="pythonHubSearchInput"
              class="algo-hub-search-input"
              placeholder="Tìm bài Python (Fibonacci, Ma trận, Set, OOP...)"
              value="${escapeHtml(pythonHubSearch)}"
              aria-label="Tìm nhanh bài tập Lập trình Python"
            />
          </div>
        </div>
      `;
    }

    let algoTrackStats = null;
    if (curCat.key === "algorithm") {
      algoTrackStats = {
        all: { total: 0, done: 0, lessonsTotal: 0, lessonsDone: 0 },
        foundation: { total: 0, done: 0, lessonsTotal: 0, lessonsDone: 0 },
        core: { total: 0, done: 0, lessonsTotal: 0, lessonsDone: 0 },
        advanced: { total: 0, done: 0, lessonsTotal: 0, lessonsDone: 0 },
      };
      for (const mKey of curKeys) {
        const cfg = CODING_MODULES[mKey];
        const tKey = cfg.algoTrack || "foundation";
        const total = cfg.problems.length;
        let done = 0;
        for (const p of cfg.problems) {
          if (getProbProgress(p.id, cfg.key).completed) done++;
        }
        for (const bucket of ["all", tKey]) {
          algoTrackStats[bucket].total += total;
          algoTrackStats[bucket].done += done;
          algoTrackStats[bucket].lessonsTotal += 1;
          if (total > 0 && done === total) algoTrackStats[bucket].lessonsDone += 1;
        }
      }
      const curSub = ALGO_SUBTABS[activeAlgoSubTab] || ALGO_SUBTABS.all;
      curHeading = curSub.heading;
      curDesc = curSub.desc;
      curLabel = curSub.key === "all" ? curCat.label : `${curCat.label} · ${curSub.label}`;
      curStat = algoTrackStats[curSub.key];
      if (curSub.key !== "all") {
        curKeys = curKeys.filter((mKey) => (CODING_MODULES[mKey].algoTrack || "foundation") === curSub.key);
      }

      const hasActivePyExam = Boolean(
        pyRandomExam &&
          pyRandomExam.active &&
          !pyRandomExam.scopeModKey &&
          getPyExamRemainingSec() > 0
      );
      const bestHistScore = pyRandomExamHistory.reduce(
        (mx, h) => Math.max(mx, Number(h.score10) || 0),
        0
      );
      const pyRandomBannerHtml = `
        <section class="py-random-exam-banner" aria-label="Thi thử 5 câu ngẫu nhiên 60 phút">
          <div class="py-random-exam-left">
            <span class="py-random-exam-icon" aria-hidden="true">
              <span class="material-symbols-outlined">timer</span>
            </span>
            <div>
              <div class="py-random-exam-title">
                <span>Kiểm Tra Ngẫu Nhiên 5 Câu Lập Trình Python</span>
                <span class="py-next-step-pill">60 phút · Thang 100đ</span>
              </div>
              <p class="py-random-exam-desc">
                Bốc ngẫu nhiên 5 bài phân tầng độ khó (Câu 1–2: Dễ · Câu 3–5: Trung bình / Khó), chấm test tự động Python 3.11 &amp; tính điểm từng test case (20đ/câu).${
                  pyRandomExamHistory.length > 0
                    ? ` Đã thi <strong>${pyRandomExamHistory.length}</strong> lần · Cao nhất: <strong>${bestHistScore}/10</strong>.`
                    : ""
                }
              </p>
            </div>
          </div>
          <div class="py-random-exam-actions">
            ${
              hasActivePyExam
                ? `
              <button type="button" class="btn-bento-primary" id="resumeRandomPyCodeExamBtn">
                <span class="material-symbols-outlined" aria-hidden="true">play_arrow</span>
                <span>Tiếp tục bài thi (${formatPyExamMmSs(getPyExamRemainingSec())})</span>
              </button>
              <button type="button" class="btn-bento-secondary" id="startRandomPyCodeExamBtn">
                <span>Tạo đề mới</span>
              </button>
            `
                : `
              <button type="button" class="btn-bento-primary" id="startRandomPyCodeExamBtn">
                <span class="material-symbols-outlined" aria-hidden="true">casino</span>
                <span>Bắt đầu thi ngay (5 câu · 60p)</span>
              </button>
              ${
                pyRandomExam && pyRandomExam.finished
                  ? `<button type="button" class="btn-bento-secondary" id="viewLastPyExamResultBtn"><span>Xem kết quả gần nhất</span></button>`
                  : ""
              }
            `
            }
          </div>
        </section>
      `;

      subTabsHtml = `
        ${pyRandomBannerHtml}
        <div class="algo-controls-bar">
          <div class="coding-sub-tabs" style="margin: 0;" role="tablist" aria-label="Lộ trình Thuật toán">
            ${ALGO_SUBTAB_ORDER.map((sKey) => {
              const sub = ALGO_SUBTABS[sKey];
              const st = algoTrackStats[sKey];
              const isAct = sKey === curSub.key;
              return `
                <button
                  type="button"
                  role="tab"
                  aria-selected="${isAct ? "true" : "false"}"
                  class="coding-sub-tab ${isAct ? "active" : ""}"
                  data-algo-subtab="${sub.key}"
                >
                  <span class="material-symbols-outlined" aria-hidden="true">${sub.icon}</span>
                  <span>${escapeHtml(sub.label)}</span>
                  <span class="coding-sub-badge">${st.done}/${st.total}</span>
                </button>
              `;
            }).join("")}
          </div>
          <div class="algo-hub-search-wrap">
            <span class="material-symbols-outlined" aria-hidden="true">search</span>
            <input
              type="search"
              id="algoHubSearchInput"
              class="algo-hub-search-input"
              placeholder="Tìm thuật toán (Dijkstra, KMP, Segment Tree...)"
              value="${escapeHtml(algoHubSearch)}"
              aria-label="Tìm nhanh bài tập thuật toán"
            />
          </div>
        </div>
      `;
    }

    const catTabsHtml = CODING_CATEGORY_ORDER.map((cKey) => {
      const cat = CODING_CATEGORIES[cKey];
      const st = catStats[cKey] || { total: 0, done: 0 };
      const isAct = cKey === curCat.key;
      return `
        <button
          type="button"
          role="tab"
          aria-selected="${isAct ? "true" : "false"}"
          class="coding-cat-tab ${isAct ? "active" : ""}"
          data-coding-cat="${cat.key}"
        >
          <span class="material-symbols-outlined" aria-hidden="true">${cat.icon}</span>
          <span>${escapeHtml(cat.label)}</span>
          <span class="coding-cat-badge">${st.done}/${st.total}</span>
        </button>
      `;
    }).join("");

    const renderAlgoCard = (mKey) => {
      const cfg = CODING_MODULES[mKey];
      const total = cfg.problems.length;
      let done = 0;
      let subs = 0;
      for (const p of cfg.problems) {
        const pr = getProbProgress(p.id, cfg.key);
        if (pr.completed) done++;
        subs += Number(pr.validSubmissions) || 0;
      }
      const isLessonDone = total > 0 && done === total;
      const lessonPct = total > 0 ? Math.round((done / total) * 100) : 0;
      const trackKey = cfg.algoTrack || "foundation";
      const trackMeta = ALGO_SUBTABS[trackKey] || ALGO_SUBTABS.foundation;

      return `
        <article
          class="algo-module-card track-${trackKey} ${isLessonDone ? "is-completed" : ""}"
          role="listitem"
          tabindex="0"
          data-open-lesson="${cfg.key}"
        >
          <div class="algo-card-top">
            <div class="algo-card-badges">
              <span class="algo-card-icon track-${trackKey}">
                <span class="material-symbols-outlined" aria-hidden="true">${cfg.algoIcon || "code"}</span>
              </span>
              <span class="exercise-num">${escapeHtml(cfg.lessonBadge)}</span>
              <span class="algo-track-pill track-${trackKey}">${escapeHtml(trackMeta.shortTag || trackMeta.label)}</span>
            </div>
            <span class="material-symbols-outlined row-check-icon ${isLessonDone ? "icon-filled" : ""}" aria-hidden="true">${isLessonDone ? "check_circle" : "radio_button_unchecked"}</span>
          </div>

          <h3 class="algo-card-title">${escapeHtml(cfg.lessonTitle)}</h3>
          <p class="algo-card-desc">${escapeHtml(cfg.lessonDesc)}</p>

          <div class="algo-card-tags">
            <span class="tag-section">${escapeHtml(cfg.topicsTag)}</span>
            ${cfg.repoSource ? `<span class="algo-repo-chip" title="Nguồn TheAlgorithms/Python">${escapeHtml(cfg.repoSource)}</span>` : ""}
          </div>

          <div class="algo-card-footer">
            <div class="algo-card-prog-wrap">
              <div class="lesson-mini-track" style="width: 100%;">
                <div class="lesson-mini-fill track-${trackKey}" style="width: ${lessonPct}%"></div>
              </div>
              <span class="algo-card-prog-text">${done}/${total} bài (${lessonPct}%)${subs > 0 ? ` · ${subs} AC` : ""}</span>
            </div>
            <span class="algo-card-open">
              <span>${isLessonDone ? "Xem lại" : "Luyện tập"}</span>
              <span class="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
            </span>
          </div>
        </article>
      `;
    };

    const renderPythonCard = (mKey) => {
      const cfg = CODING_MODULES[mKey];
      const total = cfg.problems.length;
      let done = 0;
      let subs = 0;
      for (const p of cfg.problems) {
        const pr = getProbProgress(p.id, cfg.key);
        if (pr.completed) done++;
        subs += Number(pr.validSubmissions) || 0;
      }
      const isLessonDone = total > 0 && done === total;
      const isNextStep = mKey === nextRecommendedPyKey && !isLessonDone;
      const lessonPct = total > 0 ? Math.round((done / total) * 100) : 0;
      const trackKey = cfg.pyTrack || "foundation";
      const trackMeta = PYTHON_SUBTABS[trackKey] || PYTHON_SUBTABS.foundation;
      const stepNum = String(cfg.pyStep || cfg.lessonNum).padStart(2, "0");

      return `
        <article
          class="algo-module-card track-${trackKey} ${isLessonDone ? "is-completed" : ""} ${isNextStep ? "is-next-step" : ""}"
          role="listitem"
          tabindex="0"
          data-open-lesson="${cfg.key}"
        >
          <div class="algo-card-top">
            <div class="algo-card-badges">
              <span class="algo-card-icon track-${trackKey}">
                <span class="material-symbols-outlined" aria-hidden="true">${cfg.pyIcon || "code"}</span>
              </span>
              <span class="py-step-badge">Bước ${stepNum}</span>
              <span class="exercise-num">${escapeHtml(cfg.lessonBadge)}</span>
              <span class="algo-track-pill track-${trackKey}">${escapeHtml(trackMeta.shortTag || trackMeta.label)}</span>
              ${isNextStep ? `<span class="py-next-step-pill">Gợi ý học tiếp</span>` : ""}
            </div>
            <span class="material-symbols-outlined row-check-icon ${isLessonDone ? "icon-filled" : ""}" aria-hidden="true">${isLessonDone ? "check_circle" : "radio_button_unchecked"}</span>
          </div>

          <h3 class="algo-card-title">${escapeHtml(cfg.lessonTitle)}</h3>
          <p class="algo-card-desc">${escapeHtml(cfg.lessonDesc)}</p>

          <div class="algo-card-tags">
            <span class="tag-section">${escapeHtml(cfg.topicsTag)}</span>
          </div>

          <div class="algo-card-footer">
            <div class="algo-card-prog-wrap">
              <div class="lesson-mini-track" style="width: 100%;">
                <div class="lesson-mini-fill track-${trackKey}" style="width: ${lessonPct}%"></div>
              </div>
              <span class="algo-card-prog-text">${done}/${total} bài (${lessonPct}%)${subs > 0 ? ` · ${subs} AC` : ""}</span>
            </div>
            <span class="algo-card-open">
              <span>${isLessonDone ? "Xem lại" : isNextStep ? "Bắt đầu ngay" : "Luyện tập"}</span>
              <span class="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
            </span>
          </div>
        </article>
      `;
    };

    let mainListHtml = "";
    if (curCat.key === "python") {
      const q = pythonHubSearch.trim().toLowerCase();
      if (q) {
        const matchedProbs = [];
        for (const mKey of curKeys) {
          const cfg = CODING_MODULES[mKey];
          for (const p of cfg.problems) {
            const hay = `${p.code} ${p.title} ${p.topic} ${p.functionName || ""} ${cfg.lessonTitle} ${cfg.topicsTag}`.toLowerCase();
            if (hay.includes(q)) {
              matchedProbs.push({ mKey, cfg, prob: p });
            }
          }
        }
        mainListHtml = `
          <div class="algo-search-results-box">
            <div class="list-meta-row" style="margin-bottom: 10px;">
              <div class="list-meta">
                Tìm thấy <strong>${matchedProbs.length}</strong> bài Lập trình Python khớp từ khóa "<strong>${escapeHtml(pythonHubSearch.trim())}</strong>"
              </div>
              <button type="button" class="btn-reset-mini" id="clearPythonHubSearchBtn">Xóa tìm kiếm</button>
            </div>
            ${
              matchedProbs.length === 0
                ? `<div class="empty-state">Không tìm thấy bài Python nào khớp. Thử từ khóa khác như <strong>Fibonacci</strong>, <strong>Ma trận</strong>, <strong>Set</strong>, <strong>Chuỗi</strong> hoặc <strong>OOP</strong>.</div>`
                : `<div class="exercise-list" role="list">
                    ${matchedProbs
                      .map(({ mKey, cfg, prob }) => {
                        const pr = getProbProgress(prob.id, mKey);
                        const done = Boolean(pr.completed);
                        const diffCls = getDiffClass(prob.difficulty);
                        return `
                          <div class="exercise-row ${done ? "is-completed" : ""}" role="listitem" tabindex="0" data-open-py-prob="${mKey}:${prob.id}">
                            <div class="exercise-main">
                              <span class="material-symbols-outlined row-check-icon ${done ? "icon-filled" : ""}" aria-hidden="true">${done ? "check_box" : "check_box_outline_blank"}</span>
                              <span class="exercise-num">${escapeHtml(prob.code)}</span>
                              <div class="row-title-group">
                                <span class="exercise-title-text">${escapeHtml(prob.title)}</span>
                                <div class="lesson-row-sub">Bước ${String(cfg.pyStep || cfg.lessonNum).padStart(2, "0")} · ${escapeHtml(cfg.lessonBadge)} · ${escapeHtml(cfg.lessonTitle)}</div>
                              </div>
                            </div>
                            <div class="exercise-right">
                              <span class="tag-section">${escapeHtml(prob.topic)}</span>
                              <span class="diff-tag ${diffCls}">${escapeHtml(prob.difficulty)}</span>
                              <span class="material-symbols-outlined row-trailing-arrow" aria-hidden="true">arrow_forward</span>
                            </div>
                          </div>
                        `;
                      })
                      .join("")}
                  </div>`
            }
          </div>
        `;
      } else if (activePythonSubTab === "all") {
        mainListHtml = PYTHON_TRACK_GROUPS.map((tKey, idx) => {
          const tMeta = PYTHON_SUBTABS[tKey];
          const tSt = pythonTrackStats[tKey];
          const groupKeys = curKeys.filter((mKey) => (CODING_MODULES[mKey].pyTrack || "foundation") === tKey);
          if (groupKeys.length === 0) return "";
          const tPct = tSt.total > 0 ? Math.round((tSt.done / tSt.total) * 100) : 0;
          return `
            <section class="algo-track-section">
              <div class="algo-track-header">
                <div class="algo-track-heading-group">
                  <span class="algo-track-step track-${tKey}">Chặng ${idx + 1}</span>
                  <div>
                    <h2 class="algo-track-title">${escapeHtml(tMeta.heading)}</h2>
                    <p class="algo-track-sub">${escapeHtml(tMeta.desc)}</p>
                  </div>
                </div>
                <span class="algo-track-stat">${tSt.done}/${tSt.total} bài (${tPct}%)</span>
              </div>
              <div class="algo-cards-grid" role="list">
                ${groupKeys.map(renderPythonCard).join("")}
              </div>
            </section>
          `;
        }).join("");
      } else {
        mainListHtml = `
          <div class="algo-cards-grid" id="codingLessonList" role="list">
            ${curKeys.map(renderPythonCard).join("")}
          </div>
        `;
      }
    } else if (curCat.key === "algorithm") {
      const q = algoHubSearch.trim().toLowerCase();
      if (q) {
        const matchedProbs = [];
        for (const mKey of curKeys) {
          const cfg = CODING_MODULES[mKey];
          for (const p of cfg.problems) {
            const hay = `${p.code} ${p.title} ${p.topic} ${p.functionName || ""} ${cfg.lessonTitle} ${cfg.topicsTag} ${cfg.repoSource || ""}`.toLowerCase();
            if (hay.includes(q)) {
              matchedProbs.push({ mKey, cfg, prob: p });
            }
          }
        }
        mainListHtml = `
          <div class="algo-search-results-box">
            <div class="list-meta-row" style="margin-bottom: 10px;">
              <div class="list-meta">
                Tìm thấy <strong>${matchedProbs.length}</strong> bài thuật toán khớp từ khóa "<strong>${escapeHtml(algoHubSearch.trim())}</strong>"
              </div>
              <button type="button" class="btn-reset-mini" id="clearAlgoHubSearchBtn">Xóa tìm kiếm</button>
            </div>
            ${
              matchedProbs.length === 0
                ? `<div class="empty-state">Không tìm thấy thuật toán nào khớp. Thử từ khóa khác như <strong>Dijkstra</strong>, <strong>KMP</strong>, <strong>Knapsack</strong>, <strong>Segment Tree</strong> hoặc <strong>Dinic</strong>.</div>`
                : `<div class="exercise-list" role="list">
                    ${matchedProbs
                      .map(({ mKey, cfg, prob }) => {
                        const pr = getProbProgress(prob.id, mKey);
                        const done = Boolean(pr.completed);
                        const diffCls = getDiffClass(prob.difficulty);
                        return `
                          <div class="exercise-row ${done ? "is-completed" : ""}" role="listitem" tabindex="0" data-open-algo-prob="${mKey}:${prob.id}">
                            <div class="exercise-main">
                              <span class="material-symbols-outlined row-check-icon ${done ? "icon-filled" : ""}" aria-hidden="true">${done ? "check_box" : "check_box_outline_blank"}</span>
                              <span class="exercise-num">${escapeHtml(prob.code)}</span>
                              <div class="row-title-group">
                                <span class="exercise-title-text">${escapeHtml(prob.title)}</span>
                                <div class="lesson-row-sub">${escapeHtml(cfg.lessonBadge)} · ${escapeHtml(cfg.lessonTitle)}</div>
                              </div>
                            </div>
                            <div class="exercise-right">
                              <span class="tag-section">${escapeHtml(prob.topic)}</span>
                              <span class="diff-tag ${diffCls}">${escapeHtml(prob.difficulty)}</span>
                              <span class="material-symbols-outlined row-trailing-arrow" aria-hidden="true">arrow_forward</span>
                            </div>
                          </div>
                        `;
                      })
                      .join("")}
                  </div>`
            }
          </div>
        `;
      } else if (activeAlgoSubTab === "all") {
        mainListHtml = ALGO_TRACK_GROUPS.map((tKey, idx) => {
          const tMeta = ALGO_SUBTABS[tKey];
          const tSt = algoTrackStats[tKey];
          const groupKeys = curKeys.filter((mKey) => (CODING_MODULES[mKey].algoTrack || "foundation") === tKey);
          if (groupKeys.length === 0) return "";
          const tPct = tSt.total > 0 ? Math.round((tSt.done / tSt.total) * 100) : 0;
          return `
            <section class="algo-track-section">
              <div class="algo-track-header">
                <div class="algo-track-heading-group">
                  <span class="algo-track-step track-${tKey}">Chặng ${idx + 1}</span>
                  <div>
                    <h2 class="algo-track-title">${escapeHtml(tMeta.heading)}</h2>
                    <p class="algo-track-sub">${escapeHtml(tMeta.desc)}</p>
                  </div>
                </div>
                <span class="algo-track-stat">${tSt.done}/${tSt.total} bài (${tPct}%)</span>
              </div>
              <div class="algo-cards-grid" role="list">
                ${groupKeys.map(renderAlgoCard).join("")}
              </div>
            </section>
          `;
        }).join("");
      } else {
        mainListHtml = `
          <div class="algo-cards-grid" id="codingLessonList" role="list">
            ${curKeys.map(renderAlgoCard).join("")}
          </div>
        `;
      }
    } else {
      const rowsHtml = curKeys.map((mKey) => {
        const cfg = CODING_MODULES[mKey];
        const total = cfg.problems.length;
        let done = 0;
        let subs = 0;
        for (const p of cfg.problems) {
          const pr = getProbProgress(p.id, cfg.key);
          if (pr.completed) done++;
          subs += Number(pr.validSubmissions) || 0;
        }
        const isLessonDone = total > 0 && done === total;
        const lessonPct = total > 0 ? Math.round((done / total) * 100) : 0;

        return `
          <div
            class="exercise-row ${isLessonDone ? "is-completed" : ""}"
            role="listitem"
            tabindex="0"
            data-open-lesson="${cfg.key}"
          >
            <div class="exercise-main">
              <span class="material-symbols-outlined row-check-icon ${isLessonDone ? "icon-filled" : ""}" aria-hidden="true">${isLessonDone ? "check_box" : "check_box_outline_blank"}</span>
              <span class="exercise-num">${escapeHtml(cfg.lessonBadge)}</span>
              <div class="row-title-group">
                <span class="exercise-title-text">${escapeHtml(cfg.lessonTitle)}</span>
                <div class="lesson-row-sub">${escapeHtml(cfg.lessonDesc)}</div>
                <div class="lesson-card-progress">
                  <div class="lesson-mini-track">
                    <div class="lesson-mini-fill" style="width: ${lessonPct}%"></div>
                  </div>
                  <span style="font-size: 11.5px; color: var(--text-secondary); font-variant-numeric: tabular-nums;">${done}/${total} bài (${lessonPct}%)</span>
                </div>
              </div>
            </div>

            <div class="exercise-right">
              <span class="tag-section">${escapeHtml(cfg.topicsTag)}</span>
              ${
                subs > 0
                  ? `<span class="tag-submissions">Đã AC: ${subs}</span>`
                  : ""
              }
              ${
                isLessonDone
                  ? `<span class="open-action-hint"><span class="material-symbols-outlined" aria-hidden="true">check</span><span>Đã hoàn thành</span></span>`
                  : `<span class="open-action-hint">Mở danh sách</span>`
              }
              <span class="material-symbols-outlined row-trailing-arrow" aria-hidden="true">arrow_forward</span>
            </div>
          </div>
        `;
      }).join("");

      mainListHtml = `
        <div class="exercise-list" id="codingLessonList" role="list">
          ${rowsHtml}
        </div>
      `;
    }

    const catPct = curStat.total > 0 ? Math.round((curStat.done / curStat.total) * 100) : 0;

    codingLessonsViewEl.innerHTML = `
      <div class="coding-cat-tabs" role="tablist" aria-label="Danh mục luyện viết code">
        ${catTabsHtml}
      </div>
      ${subTabsHtml}

      <div class="progress-banner coding-banner">
        <div class="progress-info">
          <div class="progress-copy">
            <h1 class="progress-heading">${escapeHtml(curHeading)}</h1>
            <p class="progress-desc">${escapeHtml(curDesc)}</p>
          </div>
          <div class="progress-RightStat">
            <div class="progress-percent">${catPct}%</div>
            <p class="progress-subcount">${curStat.done} / ${curStat.total} bài</p>
          </div>
        </div>
        <div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="${curStat.total}" aria-valuenow="${curStat.done}">
          <div class="progress-fill" style="width: ${catPct}%"></div>
        </div>
      </div>

      <div class="list-meta-row">
        <div class="list-meta">
          Tab ${escapeHtml(curLabel)}: ${curStat.lessonsTotal} Chuyên đề (${curStat.total} bài tập) · Đã hoàn thành: ${curStat.done}/${curStat.total} bài tập (${curStat.lessonsDone}/${curStat.lessonsTotal} Chuyên đề)
        </div>
      </div>

      ${mainListHtml}
    `;
  }

  function renderCodingPortal(modKey) {
    const b = getBridge();
    if (!b || (typeof b.isLoggedIn === "function" && !b.isLoggedIn())) {
      disposeActiveVsCodeEditor();
      return;
    }
    if (modKey === null) {
      activeModule = null;
    } else if (modKey && CODING_MODULES[modKey]) {
      activeModule = modKey;
    }
    if (!codingLessonsViewEl || !codingListViewEl || !codingIdeViewEl) return;
    hideExamResultView();

    ensureWorker(true);
    if (window.UET_VSCODE && typeof window.UET_VSCODE.preload === "function") {
      window.UET_VSCODE.preload();
    }

    if (!activeModule || !CODING_MODULES[activeModule]) {
      disposeActiveVsCodeEditor();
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
      disposeActiveVsCodeEditor();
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
    activeCategory = CODING_MODULES[modKey].category || "python";
    if (CODING_MODULES[modKey].examSubTab) activeExamSubTab = CODING_MODULES[modKey].examSubTab;
    activeModule = modKey;
    CODING_MODULES[modKey].activeProbId = null;
    const b = getBridge();
    if (pushUrl && b) b.syncCodingUrl(false);
    renderCodingPortal(modKey);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openProblem(probId, pushUrl = true, modKey = activeModule) {
    if (modKey && CODING_MODULES[modKey]) {
      activeModule = modKey;
      const cat = CODING_MODULES[modKey].category;
      if (cat && CODING_CATEGORIES[cat]) activeCategory = cat;
      if (CODING_MODULES[modKey].examSubTab) activeExamSubTab = CODING_MODULES[modKey].examSubTab;
    }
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
    const lessonRaw = params.get("lesson");
    const lessonParam = Number(lessonRaw);
    const probParam = Number(params.get("prob"));
    const catParam = params.get("cat");

    if (catParam && CODING_CATEGORIES[catParam]) {
      activeCategory = catParam;
    }

    if ((portalParam && portalParam.startsWith("lc75-") && CODING_MODULES[portalParam]) || (lessonRaw && lessonRaw.startsWith("lc75-") && CODING_MODULES[lessonRaw])) {
      activeModule = (portalParam && CODING_MODULES[portalParam]) ? portalParam : lessonRaw;
      activeCategory = "lc75";
    } else if (portalParam === "exam-1" || lessonRaw === "exam-1") {
      activeModule = "exam-1";
      activeCategory = "exam";
      activeExamSubTab = "official";
    } else if (/^exam-(?:[789]|1[0-6])$/.test(portalParam || "") || /^exam-(?:[789]|1[0-6])$/.test(lessonRaw || "")) {
      activeModule = /^exam-(?:[789]|1[0-6])$/.test(portalParam || "") ? portalParam : lessonRaw;
      activeCategory = "exam";
      activeExamSubTab = "bank";
    } else if (/^algo-(?:[1-9]|10)$/.test(portalParam || "") || /^algo-(?:[1-9]|10)$/.test(lessonRaw || "")) {
      activeModule = /^algo-(?:[1-9]|10)$/.test(portalParam || "") ? portalParam : lessonRaw;
      activeCategory = "algorithm";
    } else if (portalParam === "coding-10" || lessonParam === 10) {
      activeModule = "coding-10";
      activeCategory = "python";
    } else if (portalParam === "coding-9" || lessonParam === 9) {
      activeModule = "coding-9";
      activeCategory = "python";
    } else if (portalParam === "coding-8" || lessonParam === 8) {
      activeModule = "coding-8";
      activeCategory = "python";
    } else if (portalParam === "coding-7" || lessonParam === 7) {
      activeModule = "coding-7";
      activeCategory = "python";
    } else if (portalParam === "coding-6" || lessonParam === 6) {
      activeModule = "coding-6";
      activeCategory = "python";
    } else if (portalParam === "coding-5" || lessonParam === 5) {
      activeModule = "coding-5";
      activeCategory = "python";
    } else if (portalParam === "coding-4" || lessonParam === 4) {
      activeModule = "coding-4";
      activeCategory = "python";
    } else if (portalParam === "coding-3" || lessonParam === 3) {
      activeModule = "coding-3";
      activeCategory = "python";
    } else if (portalParam === "coding-2" || lessonParam === 2) {
      activeModule = "coding-2";
      activeCategory = "python";
    } else if (lessonParam === 1 || (portalParam === "coding" && probParam > 0)) {
      activeModule = "coding";
      activeCategory = "python";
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
      const catBtn = e.target.closest("[data-coding-cat]");
      if (catBtn) {
        const nextCat = catBtn.getAttribute("data-coding-cat");
        if (nextCat && CODING_CATEGORIES[nextCat] && nextCat !== activeCategory) {
          activeCategory = nextCat;
          const b = getBridge();
          if (b) b.syncCodingUrl(false);
          renderLessonsHub();
          if (window.UET_MENU_SHELL && typeof window.UET_MENU_SHELL.syncNavigationChrome === "function") {
            window.UET_MENU_SHELL.syncNavigationChrome({
              portal: "coding",
              tab: "list",
              codingCategory: activeCategory,
              isAdmin: Boolean(document.getElementById("sidebarAdminGroup") && !document.getElementById("sidebarAdminGroup").classList.contains("hidden")),
            });
          }
        }
        return;
      }
      const subBtn = e.target.closest("[data-exam-subtab]");
      if (subBtn) {
        const nextSub = subBtn.getAttribute("data-exam-subtab");
        if (nextSub && EXAM_SUBTABS[nextSub] && nextSub !== activeExamSubTab) {
          activeExamSubTab = nextSub;
          renderLessonsHub();
        }
        return;
      }
      if (e.target.closest("#startRandomPyCodeExamBtn")) {
        startNewRandomPythonExam();
        return;
      }
      if (e.target.closest("#resumeRandomPyCodeExamBtn")) {
        openRandomPythonExam();
        return;
      }
      if (e.target.closest("#viewLastPyExamResultBtn")) {
        if (pyRandomExam && pyRandomExam.finished) {
          renderPyRandomExamResultView(pyRandomExam);
        }
        return;
      }
      const pySubBtn = e.target.closest("[data-python-subtab]");
      if (pySubBtn) {
        const nextSub = pySubBtn.getAttribute("data-python-subtab");
        if (nextSub && PYTHON_SUBTABS[nextSub] && nextSub !== activePythonSubTab) {
          activePythonSubTab = nextSub;
          renderLessonsHub();
        }
        return;
      }
      if (e.target.closest("#clearPythonHubSearchBtn")) {
        pythonHubSearch = "";
        renderLessonsHub();
        return;
      }
      const pyProbRow = e.target.closest("[data-open-py-prob]");
      if (pyProbRow) {
        const [mKey, pidStr] = (pyProbRow.getAttribute("data-open-py-prob") || "").split(":");
        const pid = Number(pidStr);
        if (mKey && pid && CODING_MODULES[mKey]) {
          activeCategory = "python";
          openProblem(pid, true, mKey);
        }
        return;
      }
      const algoSubBtn = e.target.closest("[data-algo-subtab]");
      if (algoSubBtn) {
        const nextSub = algoSubBtn.getAttribute("data-algo-subtab");
        if (nextSub && ALGO_SUBTABS[nextSub] && nextSub !== activeAlgoSubTab) {
          activeAlgoSubTab = nextSub;
          renderLessonsHub();
        }
        return;
      }
      if (e.target.closest("#clearAlgoHubSearchBtn")) {
        algoHubSearch = "";
        renderLessonsHub();
        return;
      }
      const algoProbRow = e.target.closest("[data-open-algo-prob]");
      if (algoProbRow) {
        const [mKey, pidStr] = (algoProbRow.getAttribute("data-open-algo-prob") || "").split(":");
        const pid = Number(pidStr);
        if (mKey && pid && CODING_MODULES[mKey]) {
          activeCategory = "algorithm";
          openProblem(pid, true, mKey);
        }
        return;
      }
      const row = e.target.closest("[data-open-lesson]");
      if (!row) return;
      openLesson(row.getAttribute("data-open-lesson"), true);
    });

    codingLessonsViewEl.addEventListener("input", (e) => {
      if (e.target && e.target.id === "pythonHubSearchInput") {
        pythonHubSearch = e.target.value || "";
        const selStart = e.target.selectionStart;
        const selEnd = e.target.selectionEnd;
        renderLessonsHub();
        const fresh = document.getElementById("pythonHubSearchInput");
        if (fresh) {
          fresh.focus();
          try {
            fresh.setSelectionRange(selStart, selEnd);
          } catch (_) {}
        }
        return;
      }
      if (e.target && e.target.id === "algoHubSearchInput") {
        algoHubSearch = e.target.value || "";
        const selStart = e.target.selectionStart;
        const selEnd = e.target.selectionEnd;
        renderLessonsHub();
        const fresh = document.getElementById("algoHubSearchInput");
        if (fresh) {
          fresh.focus();
          try {
            fresh.setSelectionRange(selStart, selEnd);
          } catch (_) {}
        }
      }
    });

    codingLessonsViewEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const pyProbRow = e.target.closest("[data-open-py-prob]");
        if (pyProbRow) {
          e.preventDefault();
          const [mKey, pidStr] = (pyProbRow.getAttribute("data-open-py-prob") || "").split(":");
          const pid = Number(pidStr);
          if (mKey && pid && CODING_MODULES[mKey]) {
            activeCategory = "python";
            openProblem(pid, true, mKey);
          }
          return;
        }
        const algoProbRow = e.target.closest("[data-open-algo-prob]");
        if (algoProbRow) {
          e.preventDefault();
          const [mKey, pidStr] = (algoProbRow.getAttribute("data-open-algo-prob") || "").split(":");
          const pid = Number(pidStr);
          if (mKey && pid && CODING_MODULES[mKey]) {
            activeCategory = "algorithm";
            openProblem(pid, true, mKey);
          }
          return;
        }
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

  if (codingLessonQuizFooterEl) {
    codingLessonQuizFooterEl.addEventListener("click", (e) => {
      const resumeBtn = e.target.closest("[data-lesson-quiz-resume]");
      if (resumeBtn) {
        openRandomPythonExam(resumeBtn.getAttribute("data-lesson-quiz-resume"));
        return;
      }
      const startBtn = e.target.closest("[data-lesson-quiz-start]");
      if (startBtn) {
        startNewRandomPythonExam(startBtn.getAttribute("data-lesson-quiz-start"));
        return;
      }
      if (e.target.closest("[data-lesson-quiz-result]")) {
        if (pyRandomExam && pyRandomExam.finished) {
          renderPyRandomExamResultView(pyRandomExam);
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
        const rawCode = getEditorCodeValue();
        const curCode = rawCode.trim();
        const isDefaultPy = curCode === prob.starterPython.trim();
        const isDefaultJs = curCode === prob.starterJs.trim();
        let nextCode = rawCode;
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
      const slotBtn = e.target.closest("[data-py-exam-slot]");
      if (slotBtn && activeModule === "py-random-exam" && pyRandomExam && pyRandomExam.active) {
        const nextSlot = Number(slotBtn.getAttribute("data-py-exam-slot"));
        const curSlot = CODING_MODULES["py-random-exam"].activeProbId;
        if (curSlot && pyRandomExam.items[curSlot - 1]) {
          const latest = getEditorCodeValue();
          if (latest) pyRandomExam.items[curSlot - 1].draftCode = latest;
          savePyRandomExamSession();
        }
        if (nextSlot >= 1 && nextSlot <= pyRandomExam.items.length && nextSlot !== curSlot) {
          CODING_MODULES["py-random-exam"].activeProbId = nextSlot;
          renderCodingIde();
        }
        return;
      }
      if (e.target.closest("#submitPyRandomExamBtn")) {
        if (!pyRandomExam || !pyRandomExam.active) return;
        const totals = getPyExamTotals(pyRandomExam);
        const qTotal = totals.totalQuestions || pyRandomExam.items.length || 5;
        const msg =
          totals.acCount < qTotal
            ? `Bạn hiện đạt ${totals.totalPoints}/100 điểm (${totals.acCount}/${qTotal} câu AC). Bạn có chắc chắn muốn nộp bài kiểm tra và kết thúc tính giờ?`
            : `Chúc mừng bạn đã AC trọn ${qTotal}/${qTotal} câu (100/100 điểm)! Bấm OK để nộp bài và lưu kết quả.`;
        if (window.confirm(msg)) {
          finishRandomPythonExam(false);
        }
        return;
      }
      if (e.target.closest("#exitPyRandomExamBtn")) {
        let returnModKey = null;
        let returnCat = "python";
        if (activeModule === "py-random-exam" && pyRandomExam) {
          returnModKey = pyRandomExam.scopeModKey || null;
          returnCat = pyRandomExam.scopeCategory || "python";
          if (pyRandomExam.active) {
            const curSlot = CODING_MODULES["py-random-exam"].activeProbId;
            if (curSlot && pyRandomExam.items[curSlot - 1]) {
              const latest = getEditorCodeValue();
              if (latest) pyRandomExam.items[curSlot - 1].draftCode = latest;
              savePyRandomExamSession();
            }
          }
        }
        if (returnModKey && CODING_MODULES[returnModKey]) {
          openLesson(returnModKey, true);
        } else {
          activeCategory = returnCat;
          openLessonsHub(true);
        }
        return;
      }
      const cfg = getModConfig();
      const prob = cfg.probMap.get(cfg.activeProbId);
      if (!prob) return;

      if (!e.target.closest("#vscSnippetMenu") && !e.target.closest("#toggleSnippetMenuBtn")) {
        snippetMenuOpen = false;
        const menuEl = document.getElementById("vscSnippetMenu");
        if (menuEl) menuEl.classList.add("hidden");
      }

      if (e.target.closest("#toggleSnippetMenuBtn")) {
        snippetMenuOpen = !snippetMenuOpen;
        const menuEl = document.getElementById("vscSnippetMenu");
        if (menuEl) menuEl.classList.toggle("hidden", !snippetMenuOpen);
        return;
      }

      const snippetBtn = e.target.closest("[data-snippet-idx]");
      if (snippetBtn) {
        const idx = Number(snippetBtn.getAttribute("data-snippet-idx"));
        const langSel = document.getElementById("codeLangSelect");
        const lang = langSel && langSel.value === "javascript" ? "javascript" : "python";
        const list = getCodeSnippets(lang);
        const picked = list[idx];
        if (picked && activeVsCodeEditor && typeof activeVsCodeEditor.insertSnippet === "function") {
          activeVsCodeEditor.insertSnippet(picked.code);
        }
        snippetMenuOpen = false;
        const menuEl = document.getElementById("vscSnippetMenu");
        if (menuEl) menuEl.classList.add("hidden");
        return;
      }

      if (e.target.closest("#vscSuggestBtn")) {
        if (activeVsCodeEditor && typeof activeVsCodeEditor.triggerSuggest === "function") {
          activeVsCodeEditor.triggerSuggest();
        }
        return;
      }

      if (e.target.closest("#vscFindBtn")) {
        if (activeVsCodeEditor && typeof activeVsCodeEditor.triggerFind === "function") {
          activeVsCodeEditor.triggerFind();
        }
        return;
      }

      if (e.target.closest("#vscFontMinusBtn") || e.target.closest("#vscFontPlusBtn")) {
        const delta = e.target.closest("#vscFontPlusBtn") ? 1 : -1;
        editorFontSize = Math.max(12, Math.min(22, editorFontSize + delta));
        if (activeVsCodeEditor && typeof activeVsCodeEditor.setFontSize === "function") {
          activeVsCodeEditor.setFontSize(editorFontSize);
        }
        const fsEl = document.getElementById("vscFontSizeLabel");
        if (fsEl) fsEl.textContent = `${editorFontSize}px`;
        return;
      }

      if (e.target.closest("#vscToggleMinimapBtn")) {
        editorMinimapEnabled = !editorMinimapEnabled;
        if (activeVsCodeEditor && typeof activeVsCodeEditor.setMinimap === "function") {
          activeVsCodeEditor.setMinimap(editorMinimapEnabled);
        }
        const mmBtn = document.getElementById("vscToggleMinimapBtn");
        if (mmBtn) mmBtn.classList.toggle("active", editorMinimapEnabled);
        return;
      }

      if (e.target.closest("#vscToggleExpandBtn")) {
        editorExpandedLayout = !editorExpandedLayout;
        const grid = document.getElementById("codingSplitGrid");
        if (grid) grid.classList.toggle("code-expanded", editorExpandedLayout);
        const expBtn = document.getElementById("vscToggleExpandBtn");
        if (expBtn) expBtn.classList.toggle("active", editorExpandedLayout);
        setTimeout(() => {
          if (activeVsCodeEditor && typeof activeVsCodeEditor.layout === "function") {
            activeVsCodeEditor.layout();
          }
        }, 40);
        return;
      }

      const termTabBtn = e.target.closest("[data-term-tab]");
      if (termTabBtn) {
        const tab = termTabBtn.getAttribute("data-term-tab");
        if (tab === "stdin") {
          terminalTabMode = "stdin";
          getIdeSession(prob, cfg.key).customOpen = true;
        } else {
          terminalTabMode = "results";
        }
        refreshJudgeConsoleOnly(prob, cfg.key);
        return;
      }

      if (e.target.closest("#openStdinTabBtn")) {
        terminalTabMode = "stdin";
        getIdeSession(prob, cfg.key).customOpen = true;
        refreshJudgeConsoleOnly(prob, cfg.key);
        return;
      }

      if (e.target.closest("#disableCustomStdinBtn")) {
        getIdeSession(prob, cfg.key).customOpen = false;
        terminalTabMode = "results";
        refreshJudgeConsoleOnly(prob, cfg.key);
        return;
      }

      if (e.target.closest("#runCustomNowBtn")) {
        await handleRunSample(prob);
        return;
      }

      if (e.target.closest("#timerToggleRunBtn")) {
        if (codeTimer.running) pauseCodeTimer();
        else startCodeTimer();
        return;
      }

      if (e.target.closest("#timerResetBtn")) {
        resetCodeTimer();
        return;
      }

      if (e.target.closest("#timerToggleMenuBtn") || e.target.closest("#timerClockDisplay")) {
        codeTimer.popoverOpen = !codeTimer.popoverOpen;
        updateCodingTimerDom();
        return;
      }

      const tModeBtn = e.target.closest("[data-timer-mode]");
      if (tModeBtn) {
        const nextMode = tModeBtn.getAttribute("data-timer-mode");
        if (nextMode && nextMode !== codeTimer.mode) {
          stopCodeTimerInterval();
          codeTimer.mode = nextMode;
          codeTimer.expired = false;
          codeTimer.toastVisible = false;
          if (nextMode === "countdown" && codeTimer.remainingSec <= 0) {
            codeTimer.remainingSec = codeTimer.targetSec;
          }
          updateCodingTimerDom();
        }
        return;
      }

      const tPresetBtn = e.target.closest("[data-timer-preset]");
      if (tPresetBtn) {
        setCountdownMinutes(Number(tPresetBtn.getAttribute("data-timer-preset")), true);
        return;
      }

      if (e.target.closest("#timerApplyCustomBtn")) {
        const inp = document.getElementById("timerCustomMinInput");
        setCountdownMinutes(inp ? Number(inp.value) : 30, true);
        return;
      }

      if (e.target.closest("#timerSoundToggleBtn")) {
        codeTimer.soundOn = !codeTimer.soundOn;
        updateCodingTimerDom();
        return;
      }

      if (e.target.closest("#timerToastCloseBtn")) {
        codeTimer.toastVisible = false;
        updateCodingTimerDom();
        return;
      }

      if (codeTimer.popoverOpen && !e.target.closest("#codingTimerWrap")) {
        codeTimer.popoverOpen = false;
        updateCodingTimerDom();
      }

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
        terminalTabMode = sess.customOpen ? "stdin" : "results";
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

  restorePyRandomExamSession();

  function getDashboardSummary() {
    const cats = {
      python: { done: 0, total: 0, modules: 0 },
      algorithm: { done: 0, total: 0, modules: 0 },
      lc75: { done: 0, total: 0, modules: 0 },
      exam: { done: 0, total: 0, modules: 0 },
    };

    for (const [mKey, cfg] of Object.entries(CODING_MODULES)) {
      if (!cfg || mKey === "py-random-exam" || !cats[cfg.category]) continue;
      const bucket = cats[cfg.category];
      const probs = Array.isArray(cfg.problems) ? cfg.problems : [];
      bucket.modules++;
      bucket.total += probs.length;
      for (const p of probs) {
        if (getProbProgress(p.id, mKey).completed) bucket.done++;
      }
    }

    const roadmapSteps = [];
    let nextStep = null;
    for (const mKey of PYTHON_ROADMAP_ORDER) {
      const cfg = CODING_MODULES[mKey];
      if (!cfg) continue;
      const probs = Array.isArray(cfg.problems) ? cfg.problems : [];
      let done = 0;
      let firstUnfinishedProb = null;
      for (const p of probs) {
        if (getProbProgress(p.id, mKey).completed) {
          done++;
        } else if (!firstUnfinishedProb) {
          firstUnfinishedProb = p;
        }
      }
      const total = probs.length;
      const stepNum = String(cfg.pyStep || cfg.lessonNum).padStart(2, "0");
      const isComplete = total > 0 && done === total;
      const isNext = !nextStep && !isComplete;
      const stepObj = {
        modKey: mKey,
        stepNum,
        lessonBadge: cfg.lessonBadge,
        lessonTitle: cfg.lessonTitle,
        trackKey: cfg.pyTrack || "foundation",
        icon: cfg.pyIcon || "code",
        done,
        total,
        isComplete,
        isNext,
        nextProbId: firstUnfinishedProb ? firstUnfinishedProb.id : probs[0] ? probs[0].id : null,
        nextProbCode: firstUnfinishedProb ? firstUnfinishedProb.code : probs[0] ? probs[0].code : "",
        nextProbTitle: firstUnfinishedProb ? firstUnfinishedProb.title : probs[0] ? probs[0].title : "",
      };
      if (isNext) nextStep = stepObj;
      roadmapSteps.push(stepObj);
    }

    if (!nextStep && roadmapSteps.length > 0) {
      nextStep = roadmapSteps[0];
    }

    const pyExamBest10 = pyRandomExamHistory.reduce(
      (mx, h) => Math.max(mx, Number(h.score10) || 0),
      0
    );

    return {
      categories: cats,
      roadmapSteps,
      nextStep,
      pyExamCount: pyRandomExamHistory.length,
      pyExamBest10,
      hasActivePyExam: Boolean(pyRandomExam && pyRandomExam.active && getPyExamRemainingSec() > 0),
    };
  }

  function getCodingSearchCatalog() {
    const out = [];
    for (const [mKey, cfg] of Object.entries(CODING_MODULES)) {
      if (!cfg || mKey === "py-random-exam" || !Array.isArray(cfg.problems)) continue;
      const catLabel =
        cfg.category === "algorithm"
          ? "Thuật toán"
          : cfg.category === "lc75"
          ? "LeetCode 75"
          : cfg.category === "exam"
          ? "Đề Lập Trình"
          : "Code Python";
      for (const p of cfg.problems) {
        out.push({
          modKey: mKey,
          probId: p.id,
          code: p.code,
          title: p.title,
          topic: p.topic || "",
          difficulty: p.difficulty || "",
          catLabel,
          lessonBadge: cfg.lessonBadge || "",
        });
      }
    }
    return out;
  }

  window.UET_CODING_UI = {
    render: renderCodingPortal,
    openLessonsHub,
    openRandomPythonExam,
    startNewRandomPythonExam,
    getDashboardSummary,
    getCodingSearchCatalog,
    openCategory: (cat) => {
      activeCategory = CODING_CATEGORIES[cat] ? cat : "python";
      activeModule = null;
      const b = getBridge();
      if (b) b.syncCodingUrl(false);
      renderCodingPortal();
    },
    openLesson,
    openProblem,
    openList,
    syncFromUrl,
    getActiveCategory: () => activeCategory,
    getActiveLessonNum: () =>
      activeModule && CODING_MODULES[activeModule]
        ? CODING_MODULES[activeModule].lessonNum
        : null,
    getActiveProbId: (modKey = activeModule) =>
      modKey && CODING_MODULES[modKey] ? CODING_MODULES[modKey].activeProbId : null,
  };

  // Re-render if initial URL already pointed to ?portal=coding / coding-2 / coding-3 / coding-4
  const initPortal = new URLSearchParams(window.location.search).get("portal");
  const initBridge = getBridge();
  if (
    initBridge &&
    typeof initBridge.isLoggedIn === "function" &&
    initBridge.isLoggedIn() &&
    (initPortal === "coding" ||
      initPortal === "coding-2" ||
      initPortal === "coding-3" ||
      initPortal === "coding-4" ||
      initPortal === "coding-5" ||
      initPortal === "coding-6" ||
      initPortal === "coding-7" ||
      initPortal === "coding-8" ||
      initPortal === "coding-9" ||
      initPortal === "coding-10" ||
      /^algo-(?:[1-9]|10)$/.test(initPortal || "") ||
      initPortal === "exam-1")
  ) {
    renderCodingPortal();
  }
})();
