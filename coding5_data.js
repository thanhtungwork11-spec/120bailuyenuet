// Bộ 13 bài tập Luyện Viết Code — Bài 5: Lab 08 (Set, Dict, Tuples, List Comprehensions)
window.CODING5_PROBLEMS = [
  {
    "id": 1,
    "code": "LAB01",
    "topic": "Set & Tập hợp",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "unique_sorted_student_ids",
    "title": "[Lab 08]. Bài 1. Danh sách mã sinh viên duy nhất & sắp xếp",
    "description": "Cho hai danh sách mã sinh viên `list1` và `list2` (các phần tử có thể là chuỗi `str` hoặc số nguyên `int`). Hãy viết hàm `unique_sorted_student_ids(list1, list2) -> list[str]` trả về danh sách các mã sinh viên duy nhất (dạng chuỗi `str`) xuất hiện ở ít nhất một trong hai danh sách và được sắp xếp tăng dần (ưu tiên so sánh theo giá trị số nguyên nếu chuyển đổi được sang `int`).",
    "inputFormat": "Hàm nhận 2 tham số `list1`, `list2` là các danh sách chứa mã sinh viên (`str` hoặc `int`).",
    "outputFormat": "Trả về `list[str]` gồm các mã sinh viên không trùng lặp, đã chuẩn hóa sang `str` và sắp xếp tăng dần (sắp xếp theo giá trị số nếu mã là số, ví dụ `'2'` đứng trước `'10'`).",
    "examplesInline": [
      "Đầu vào: ['25020003', '25020001', '25020001'], ['25020002'] → Đầu ra: ['25020001', '25020002', '25020003']",
      "Đầu vào: ['10', '2'], ['3'] → Đầu ra: ['2', '3', '10']"
    ],
    "constraints": [
      "Ưu tiên sử dụng kiểu `set` để lọc phần tử trùng lặp.",
      "Cần xử lý được cả danh sách rỗng và dữ liệu trộn lẫn `int` với `str`."
    ],
    "note": "Khi sắp xếp chuỗi số như `'10'` và `'2'`, nếu chỉ dùng `sorted(s)` theo thứ tự từ điển thì `'10'` sẽ đứng trước `'2'`. Hãy dùng khóa sắp xếp chuyển sang `int` nếu chuỗi là số nguyên hợp lệ!",
    "hints": [
      "Chuyển toàn bộ phần tử của cả hai danh sách sang `str` và gom vào một `set`: `uniq = {str(x) for x in list1} | {str(x) for x in list2}`.",
      "Viết hàm khóa `sort_key(s)`: nếu chuyển sang `int(s)` thành công thì trả về `(0, int(s))`, ngược lại trả về `(1, s)`.",
      "Trả về `sorted(uniq, key=sort_key)`."
    ],
    "starterPython": "def unique_sorted_student_ids(list1, list2):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Lab 08 chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def unique_sorted_student_ids(list1, list2):\n    uniq = {str(x) for x in list1} | {str(x) for x in list2}\n\n    def sort_key(s):\n        try:\n            return (0, int(s))\n        except ValueError:\n            return (1, s)\n\n    return sorted(uniq, key=sort_key)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "unique_sorted_student_ids([\"25020003\", \"25020001\", \"25020001\"], [\"25020002\"])",
        "expectedOutput": "['25020001', '25020002', '25020003']",
        "testCode": "__judge_out__ = repr(unique_sorted_student_ids([\"25020003\", \"25020001\", \"25020001\"], [\"25020002\"]))",
        "explanation": "Lọc trùng mã 25020001 và sắp xếp tăng dần."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "unique_sorted_student_ids([25020005, \"25020004\"], [\"25020004\", \"25020006\"])",
        "expectedOutput": "['25020004', '25020005', '25020006']",
        "testCode": "__judge_out__ = repr(unique_sorted_student_ids([25020005, \"25020004\"], [\"25020004\", \"25020006\"]))",
        "explanation": "Xử lý trộn lẫn kiểu int và str, chuẩn hóa tất cả về str."
      },
      {
        "id": 3,
        "isSample": true,
        "input": "unique_sorted_student_ids([\"10\", \"2\"], [\"3\"])",
        "expectedOutput": "['2', '3', '10']",
        "testCode": "__judge_out__ = repr(unique_sorted_student_ids([\"10\", \"2\"], [\"3\"]))",
        "explanation": "Sắp xếp theo giá trị số nguyên: '2' < '3' < '10'."
      },
      {
        "id": 4,
        "isSample": false,
        "input": "unique_sorted_student_ids([], [])",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(unique_sorted_student_ids([], []))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "unique_sorted_student_ids([\"25020001\"], [])",
        "expectedOutput": "['25020001']",
        "testCode": "__judge_out__ = repr(unique_sorted_student_ids([\"25020001\"], []))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "unique_sorted_student_ids([100, 20, \"5\", 20], [\"5\", 1])",
        "expectedOutput": "['1', '5', '20', '100']",
        "testCode": "__judge_out__ = repr(unique_sorted_student_ids([100, 20, \"5\", 20], [\"5\", 1]))"
      },
      {
        "id": 7,
        "isSample": false,
        "input": "unique_sorted_student_ids([\"SV02\", \"10\", \"2\"], [\"SV01\", \"2\"])",
        "expectedOutput": "['2', '10', 'SV01', 'SV02']",
        "testCode": "__judge_out__ = repr(unique_sorted_student_ids([\"SV02\", \"10\", \"2\"], [\"SV01\", \"2\"]))"
      }
    ]
  },
  {
    "id": 2,
    "code": "LAB02",
    "topic": "Dict & Đếm tần suất",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "top3_frequent_names",
    "title": "[Lab 08]. Bài 2. Top 3 tên xuất hiện nhiều nhất",
    "description": "Cho danh sách tên sinh viên `names`. Hãy viết hàm `top3_frequent_names(names) -> list[str]` trả về tối đa **3 tên** xuất hiện nhiều lần nhất theo tần suất giảm dần. Nếu có ít hơn 3 tên khác nhau thì trả về tất cả; nếu cùng tần suất thì sắp xếp theo thứ tự từ điển tăng dần (có phân biệt chữ hoa/thường).",
    "inputFormat": "Hàm nhận tham số `names: list[str]`.",
    "outputFormat": "Trả về `list[str]` chứa tối đa 3 tên xuất hiện nhiều nhất theo thứ tự tần suất giảm dần, hòa tần suất xếp theo thứ tự từ điển tăng dần.",
    "examplesInline": [
      "Đầu vào: ['A', 'B', 'A', 'C', 'B', 'A'] → Đầu ra: ['A', 'B', 'C']",
      "Đầu vào: ['Bob', 'Ann', 'Bob', 'Ann', 'Chris'] → Đầu ra: ['Ann', 'Bob', 'Chris']"
    ],
    "constraints": [
      "Ưu tiên sử dụng `dict` hoặc `collections.Counter` để đếm tần suất.",
      "Phân biệt chữ hoa, chữ thường (ví dụ `'Ann'`, `'ann'`, `'ANN'` là 3 tên khác nhau)."
    ],
    "note": "Trong bảng mã ASCII, chữ in hoa đứng trước chữ in thường nên `'Ann' < 'ann'`.",
    "hints": [
      "Dùng `dict` (hoặc `Counter`) để đếm số lần xuất hiện `freq[name]` của từng tên trong `names`.",
      "Sắp xếp các khóa bằng `sorted(freq.keys(), key=lambda x: (-freq[x], x))`.",
      "Cắt lấy tối đa 3 phần tử đầu bằng `[:3]`."
    ],
    "starterPython": "def top3_frequent_names(names):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Lab 08 chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def top3_frequent_names(names):\n    freq = {}\n    for name in names:\n        freq[name] = freq.get(name, 0) + 1\n    return sorted(freq.keys(), key=lambda x: (-freq[x], x))[:3]\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "top3_frequent_names([\"A\", \"B\", \"A\", \"C\", \"B\", \"A\"])",
        "expectedOutput": "['A', 'B', 'C']",
        "testCode": "__judge_out__ = repr(top3_frequent_names([\"A\", \"B\", \"A\", \"C\", \"B\", \"A\"]))",
        "explanation": "Tần suất: A(3), B(2), C(1)."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "top3_frequent_names([\"Bob\", \"Ann\", \"Bob\", \"Ann\", \"Chris\"])",
        "expectedOutput": "['Ann', 'Bob', 'Chris']",
        "testCode": "__judge_out__ = repr(top3_frequent_names([\"Bob\", \"Ann\", \"Bob\", \"Ann\", \"Chris\"]))",
        "explanation": "Bob và Ann đều xuất hiện 2 lần → Ann đứng trước Bob theo alphabet."
      },
      {
        "id": 3,
        "isSample": true,
        "input": "top3_frequent_names([\"ann\", \"Ann\", \"ann\", \"ANN\", \"Ann\"])",
        "expectedOutput": "['Ann', 'ann', 'ANN']",
        "testCode": "__judge_out__ = repr(top3_frequent_names([\"ann\", \"Ann\", \"ann\", \"ANN\", \"Ann\"]))",
        "explanation": "Phân biệt hoa/thường: Ann(2), ann(2), ANN(1)."
      },
      {
        "id": 4,
        "isSample": false,
        "input": "top3_frequent_names([])",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(top3_frequent_names([]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "top3_frequent_names([\"A\"])",
        "expectedOutput": "['A']",
        "testCode": "__judge_out__ = repr(top3_frequent_names([\"A\"]))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "top3_frequent_names([\"Z\", \"Y\", \"X\", \"W\", \"V\"])",
        "expectedOutput": "['V', 'W', 'X']",
        "testCode": "__judge_out__ = repr(top3_frequent_names([\"Z\", \"Y\", \"X\", \"W\", \"V\"]))"
      },
      {
        "id": 7,
        "isSample": false,
        "input": "top3_frequent_names([\"An\", \"Binh\", \"Chi\", \"An\", \"Chi\", \"Dung\", \"Chi\", \"Binh\", \"Binh\"])",
        "expectedOutput": "['Binh', 'Chi', 'An']",
        "testCode": "__judge_out__ = repr(top3_frequent_names([\"An\", \"Binh\", \"Chi\", \"An\", \"Chi\", \"Dung\", \"Chi\", \"Binh\", \"Binh\"]))"
      }
    ]
  },
  {
    "id": 3,
    "code": "LAB03",
    "topic": "Dict & Đếm tần suất",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "most_frequent_triple",
    "title": "[Lab 08]. Bài 3. Bộ ba số xuất hiện nhiều nhất",
    "description": "Cho danh sách `triples` gồm các bộ ba số nguyên dạng `tuple[int, int, int]`. Hãy viết hàm `most_frequent_triple(triples) -> tuple[int, int, int]` trả về bộ ba xuất hiện nhiều lần nhất. Nếu danh sách đầu vào rỗng thì phát sinh ngoại lệ `ValueError`.",
    "inputFormat": "Hàm nhận tham số `triples: list[tuple[int, int, int]]`.",
    "outputFormat": "Trả về `tuple[int, int, int]` có tần suất lớn nhất; ném `ValueError` nếu `triples` rỗng.",
    "examplesInline": [
      "Đầu vào: [(1,2,3), (1,2,3), (0,0,0)] → Đầu ra: (1, 2, 3)",
      "Đầu vào: [] → Đầu ra: ValueError"
    ],
    "constraints": [
      "`tuple` là bất biến (hashable) nên dùng trực tiếp làm key của `dict`."
    ],
    "note": "Kiểm tra `if not triples: raise ValueError('Input list is empty')` ngay ở đầu hàm.",
    "hints": [
      "Kiểm tra nếu `not triples` thì `raise ValueError('Empty list')`.",
      "Dùng `dict` đếm số lần xuất hiện của từng `triple` trong `triples`.",
      "Trả về `max(freq, key=freq.get)`."
    ],
    "starterPython": "def most_frequent_triple(triples):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Lab 08 chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def most_frequent_triple(triples):\n    if not triples:\n        raise ValueError(\"triples must not be empty\")\n    freq = {}\n    for t in triples:\n        freq[t] = freq.get(t, 0) + 1\n    return max(freq, key=freq.get)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "most_frequent_triple([(1,2,3),(1,2,3),(0,0,0)])",
        "expectedOutput": "(1, 2, 3)",
        "testCode": "__judge_out__ = repr(most_frequent_triple([(1,2,3),(1,2,3),(0,0,0)]))",
        "explanation": "(1, 2, 3) xuất hiện 2 lần, nhiều nhất."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "most_frequent_triple([(-1,0,1),(-1,0,1),(0,0,0),(0,0,0),(0,0,0)])",
        "expectedOutput": "(0, 0, 0)",
        "testCode": "__judge_out__ = repr(most_frequent_triple([(-1,0,1),(-1,0,1),(0,0,0),(0,0,0),(0,0,0)]))",
        "explanation": "(0, 0, 0) xuất hiện 3 lần > (-1, 0, 1) xuất hiện 2 lần."
      },
      {
        "id": 3,
        "isSample": true,
        "input": "most_frequent_triple([])",
        "expectedOutput": "ValueError",
        "testCode": "try:\n    most_frequent_triple([])\n    __judge_out__ = \"NO_ERROR\"\nexcept ValueError:\n    __judge_out__ = \"ValueError\"\n",
        "explanation": "Danh sách rỗng phải ném ra ngoại lệ ValueError."
      },
      {
        "id": 4,
        "isSample": false,
        "input": "most_frequent_triple([(1,2,3)])",
        "expectedOutput": "(1, 2, 3)",
        "testCode": "__judge_out__ = repr(most_frequent_triple([(1,2,3)]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "most_frequent_triple([(2,2,2),(1,9,9),(1,9,9)])",
        "expectedOutput": "(1, 9, 9)",
        "testCode": "__judge_out__ = repr(most_frequent_triple([(2,2,2),(1,9,9),(1,9,9)]))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "most_frequent_triple([(5,5,5),(1,2,3),(5,5,5),(1,2,3),(5,5,5)])",
        "expectedOutput": "(5, 5, 5)",
        "testCode": "__judge_out__ = repr(most_frequent_triple([(5,5,5),(1,2,3),(5,5,5),(1,2,3),(5,5,5)]))"
      }
    ]
  },
  {
    "id": 4,
    "code": "LAB04",
    "topic": "Set & Tập hợp",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "reconcile_users",
    "title": "[Lab 08]. Bài 4. Đối soát người dùng đăng ký & thanh toán",
    "description": "Cho hai danh sách người dùng: `registered` (đã đăng ký) và `paid` (đã thanh toán). Hãy viết hàm `reconcile_users(registered, paid) -> tuple[list, list, list]` trả về một bộ 3 danh sách (mỗi danh sách đã loại trùng và sắp xếp tăng dần):\n1. Người dùng **đã thanh toán nhưng chưa đăng ký**\n2. Người dùng **đã đăng ký nhưng chưa thanh toán**\n3. Người dùng **thực hiện cả hai**.",
    "inputFormat": "Hàm nhận 2 danh sách `registered` và `paid` (có thể chứa phần tử trùng lặp hoặc rỗng).",
    "outputFormat": "Trả về bộ 3 `(paid_only, registered_only, both)`, mỗi phần tử là một `list` gồm các giá trị duy nhất và đã sắp xếp tăng dần.",
    "examplesInline": [
      "Đầu vào: [1,2,3], [3,4] → Đầu ra: ([4], [1, 2], [3])",
      "Đầu vào: ['u1','u1','u2'], ['u2','u3','u3'] → Đầu ra: (['u3'], ['u1'], ['u2'])"
    ],
    "constraints": [
      "Sử dụng các phép toán tập hợp: hiệu (`-`) và giao (`&`)."
    ],
    "note": "Chú ý đúng **thứ tự** 3 danh sách trả về: phần tử thứ nhất là `paid - registered`, phần tử thứ hai là `registered - paid`, phần tử thứ ba là `registered & paid`.",
    "hints": [
      "Chuyển hai danh sách thành tập hợp: `reg_set = set(registered)` và `paid_set = set(paid)`.",
      "Tính 3 tập hợp: `paid_set - reg_set`, `reg_set - paid_set`, `reg_set & paid_set`.",
      "Sắp xếp từng tập bằng `sorted(...)` và trả về dạng tuple 3 phần tử."
    ],
    "starterPython": "def reconcile_users(registered, paid):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Lab 08 chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def reconcile_users(registered, paid):\n    reg_set = set(registered)\n    paid_set = set(paid)\n    return (\n        sorted(paid_set - reg_set),\n        sorted(reg_set - paid_set),\n        sorted(reg_set & paid_set),\n    )\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "reconcile_users([1,2,3], [3,4])",
        "expectedOutput": "([4], [1, 2], [3])",
        "testCode": "__judge_out__ = repr(reconcile_users([1,2,3], [3,4]))",
        "explanation": "Chỉ paid: [4]; chỉ registered: [1, 2]; cả hai: [3]."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "reconcile_users([\"u1\",\"u1\",\"u2\"], [\"u2\",\"u3\",\"u3\"])",
        "expectedOutput": "(['u3'], ['u1'], ['u2'])",
        "testCode": "__judge_out__ = repr(reconcile_users([\"u1\",\"u1\",\"u2\"], [\"u2\",\"u3\",\"u3\"]))",
        "explanation": "Tự động loại phần tử trùng trong input."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "reconcile_users([], [])",
        "expectedOutput": "([], [], [])",
        "testCode": "__judge_out__ = repr(reconcile_users([], []))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "reconcile_users([1,2], [2,1,1])",
        "expectedOutput": "([], [], [1, 2])",
        "testCode": "__judge_out__ = repr(reconcile_users([1,2], [2,1,1]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "reconcile_users([\"a\"], [])",
        "expectedOutput": "([], ['a'], [])",
        "testCode": "__judge_out__ = repr(reconcile_users([\"a\"], []))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "reconcile_users([], [\"x\", \"a\", \"x\"])",
        "expectedOutput": "(['a', 'x'], [], [])",
        "testCode": "__judge_out__ = repr(reconcile_users([], [\"x\", \"a\", \"x\"]))"
      }
    ]
  },
  {
    "id": 5,
    "code": "LAB05",
    "topic": "Set & Tập hợp",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "contains_duplicate",
    "title": "[Lab 08]. Bài 5. Kiểm tra phần tử trùng lặp",
    "description": "Cho danh sách số nguyên `nums`. Hãy viết hàm `contains_duplicate(nums) -> bool` trả về `True` nếu có ít nhất một giá trị xuất hiện từ 2 lần trở lên, ngược lại trả về `False` nếu mọi phần tử đều đôi một khác nhau.",
    "inputFormat": "Hàm nhận tham số `nums: list[int]`.",
    "outputFormat": "Trả về kiểu boolean `True` hoặc `False`.",
    "examplesInline": [
      "Đầu vào: [1, 2, 2, 3] → Đầu ra: True",
      "Đầu vào: [1, 2, 3] → Đầu ra: False"
    ],
    "constraints": [
      "Độ phức tạp tối ưu O(N) dùng `set`."
    ],
    "note": "Một cách cực ngắn gọn trong Python là so sánh `len(set(nums)) < len(nums)`.",
    "hints": [
      "Nếu mọi phần tử đều khác nhau thì kích thước của `set(nums)` sẽ bằng đúng `len(nums)`.",
      "Ngược lại, nếu có phần tử trùng thì `len(set(nums)) < len(nums)`.",
      "Hoặc duyệt từng phần tử `x` với tập `seen` để dừng sớm ngay khi phát hiện trùng."
    ],
    "starterPython": "def contains_duplicate(nums):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Lab 08 chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def contains_duplicate(nums):\n    return len(set(nums)) < len(nums)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "contains_duplicate([1,2,2,3])",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(contains_duplicate([1,2,2,3]))",
        "explanation": "Số 2 xuất hiện 2 lần → True."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "contains_duplicate([1,2,3])",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(contains_duplicate([1,2,3]))",
        "explanation": "Các phần tử đều phân biệt → False."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "contains_duplicate([])",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(contains_duplicate([]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "contains_duplicate([1])",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(contains_duplicate([1]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "contains_duplicate([0,0])",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(contains_duplicate([0,0]))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "contains_duplicate([-5, -2, 0, 3, -5])",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(contains_duplicate([-5, -2, 0, 3, -5]))"
      }
    ]
  },
  {
    "id": 6,
    "code": "LAB06",
    "topic": "List Comprehension",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "squares_div_by3_not6",
    "title": "[Lab 08]. Bài 6. Lọc bình phương chia hết cho 3 nhưng không chia hết cho 6",
    "description": "Cho danh sách số nguyên `arr`. Hãy viết hàm `squares_div_by3_not6(arr) -> list[int]` trả về danh sách **bình phương** của các số chia hết cho **3** nhưng **không** chia hết cho **6** (bắt buộc sử dụng **list comprehension**, không dùng vòng lặp `for` thông thường).",
    "inputFormat": "Hàm nhận tham số `arr: list[int]` (có thể chứa số âm và số 0).",
    "outputFormat": "Trả về `list[int]` là bình phương các số thỏa điều kiện, giữ nguyên thứ tự xuất hiện.",
    "examplesInline": [
      "Đầu vào: [3, 6, 9, 12] → Đầu ra: [9, 81]",
      "Đầu vào: [-3, -6, -9] → Đầu ra: [9, 81]"
    ],
    "constraints": [
      "Yêu cầu dùng **list comprehension** (ví dụ `[x * x for x in arr if ...]`).",
      "Lưu ý số `0` chia hết cho 6 nên bị loại."
    ],
    "note": "Một số chia hết cho 3 nhưng không chia hết cho 6 chính là bội lẻ của 3 (`x % 3 == 0 and x % 6 != 0`).",
    "hints": [
      "Cú pháp list comprehension: `[x * x for x in arr if điều_kiện]`.",
      "Điều kiện lọc: `x % 3 == 0 and x % 6 != 0`.",
      "Kiểm tra số âm: với `-3`, `(-3) % 3 == 0` và `(-3) % 6 == 3 != 0`, bình phương bằng `9`."
    ],
    "starterPython": "def squares_div_by3_not6(arr):\n    # Dùng list comprehension tại đây\n    pass\n",
    "starterJs": "// Bài Lab 08 chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def squares_div_by3_not6(arr):\n    return [x * x for x in arr if x % 3 == 0 and x % 6 != 0]\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "squares_div_by3_not6([3,6,9,12])",
        "expectedOutput": "[9, 81]",
        "testCode": "__judge_out__ = repr(squares_div_by3_not6([3,6,9,12]))",
        "explanation": "Chỉ 3 và 9 thỏa mãn → [9, 81]."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "squares_div_by3_not6([-3,-6,-9])",
        "expectedOutput": "[9, 81]",
        "testCode": "__judge_out__ = repr(squares_div_by3_not6([-3,-6,-9]))",
        "explanation": "Với số âm: -3 và -9 thỏa mãn → [9, 81]."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "squares_div_by3_not6([])",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(squares_div_by3_not6([]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "squares_div_by3_not6([1,2,4,5])",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(squares_div_by3_not6([1,2,4,5]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "squares_div_by3_not6([0,3])",
        "expectedOutput": "[9]",
        "testCode": "__judge_out__ = repr(squares_div_by3_not6([0,3]))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "squares_div_by3_not6([15, 18, -15, 21, 0, 6])",
        "expectedOutput": "[225, 225, 441]",
        "testCode": "__judge_out__ = repr(squares_div_by3_not6([15, 18, -15, 21, 0, 6]))"
      }
    ]
  },
  {
    "id": 7,
    "code": "LAB07",
    "topic": "List Comprehension",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "even_numbers_in_matrix",
    "title": "[Lab 08]. Bài 7. Lọc số chẵn trong ma trận 2D",
    "description": "Cho ma trận 2 chiều `matrix` (danh sách các danh sách số nguyên, các hàng có thể có độ dài không bằng nhau). Hãy viết hàm `even_numbers_in_matrix(matrix) -> list[int]` trả về danh sách phẳng 1 chiều chỉ gồm các **số chẵn** theo thứ tự từng hàng, sử dụng **nested list comprehension**.",
    "inputFormat": "Hàm nhận tham số `matrix: list[list[int]]`.",
    "outputFormat": "Trả về `list[int]` chứa tất cả các phần tử chẵn (kể cả số 0 và số chẵn âm) theo thứ tự duyệt từ trên xuống dưới, trái sang phải.",
    "examplesInline": [
      "Đầu vào: [[1,2,3], [4,5,6]] → Đầu ra: [2, 4, 6]",
      "Đầu vào: [[-2,-1], [0,1]] → Đầu ra: [-2, 0]"
    ],
    "constraints": [
      "Sử dụng nested list comprehension: `[x for row in matrix for x in row if x % 2 == 0]`."
    ],
    "note": "Trong nested list comprehension, vòng `for` ngoài (`for row in matrix`) viết **trước** vòng `for` trong (`for x in row`).",
    "hints": [
      "Duyệt lần lượt từng hàng `row` trong `matrix`, rồi từng phần tử `x` trong `row`.",
      "Lọc điều kiện số chẵn: `x % 2 == 0`.",
      "Trả về `[x for row in matrix for x in row if x % 2 == 0]`."
    ],
    "starterPython": "def even_numbers_in_matrix(matrix):\n    # Dùng nested list comprehension tại đây\n    pass\n",
    "starterJs": "// Bài Lab 08 chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def even_numbers_in_matrix(matrix):\n    return [x for row in matrix for x in row if x % 2 == 0]\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "even_numbers_in_matrix([[1,2,3],[4,5,6]])",
        "expectedOutput": "[2, 4, 6]",
        "testCode": "__judge_out__ = repr(even_numbers_in_matrix([[1,2,3],[4,5,6]]))",
        "explanation": "Các số chẵn theo thứ tự hàng là 2, 4, 6."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "even_numbers_in_matrix([[2],[3,4,5],[6,7]])",
        "expectedOutput": "[2, 4, 6]",
        "testCode": "__judge_out__ = repr(even_numbers_in_matrix([[2],[3,4,5],[6,7]]))",
        "explanation": "Xử lý được ma trận có các hàng độ dài khác nhau."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "even_numbers_in_matrix([])",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(even_numbers_in_matrix([]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "even_numbers_in_matrix([[]])",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(even_numbers_in_matrix([[]]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "even_numbers_in_matrix([[-2,-1],[0,1]])",
        "expectedOutput": "[-2, 0]",
        "testCode": "__judge_out__ = repr(even_numbers_in_matrix([[-2,-1],[0,1]]))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "even_numbers_in_matrix([[1,3,5],[7,9]])",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(even_numbers_in_matrix([[1,3,5],[7,9]]))"
      }
    ]
  },
  {
    "id": 8,
    "code": "LAB08",
    "topic": "List Comprehension",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "flatten_2d",
    "title": "[Lab 08]. Bài 8. Làm phẳng mảng 2D thành 1D",
    "description": "Cho mảng 2 chiều `matrix` (danh sách các danh sách, phần tử có thể thuộc nhiều kiểu dữ liệu khác nhau). Hãy viết hàm `flatten_2d(matrix) -> list` chuyển mảng 2D thành danh sách 1D theo thứ tự từng hàng (row-major) bằng **list comprehension**.",
    "inputFormat": "Hàm nhận tham số `matrix: list[list]`.",
    "outputFormat": "Trả về `list` 1 chiều chứa toàn bộ phần tử theo thứ tự duyệt từng hàng.",
    "examplesInline": [
      "Đầu vào: [[1,2], [3,4]] → Đầu ra: [1, 2, 3, 4]",
      "Đầu vào: [['a','b'], ['c']] → Đầu ra: ['a', 'b', 'c']"
    ],
    "constraints": [
      "Sử dụng list comprehension, giữ nguyên kiểu dữ liệu của các phần tử."
    ],
    "note": "Trường hợp `[]` hoặc `[[]]` đều trả về danh sách rỗng `[]`.",
    "hints": [
      "Duyệt `for row in matrix` trước, sau đó `for item in row`.",
      "Cú pháp một dòng: `return [item for row in matrix for item in row]`.",
      "Không cần điều kiện `if` vì giữ lại tất cả mọi phần tử."
    ],
    "starterPython": "def flatten_2d(matrix):\n    # Dùng list comprehension tại đây\n    pass\n",
    "starterJs": "// Bài Lab 08 chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def flatten_2d(matrix):\n    return [item for row in matrix for item in row]\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "flatten_2d([[1,2],[3,4]])",
        "expectedOutput": "[1, 2, 3, 4]",
        "testCode": "__judge_out__ = repr(flatten_2d([[1,2],[3,4]]))",
        "explanation": "Nối các hàng lại thành [1, 2, 3, 4]."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "flatten_2d([[\"a\",\"b\"],[\"c\"]])",
        "expectedOutput": "['a', 'b', 'c']",
        "testCode": "__judge_out__ = repr(flatten_2d([[\"a\",\"b\"],[\"c\"]]))",
        "explanation": "Hỗ trợ mọi kiểu phần tử, kể cả chuỗi."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "flatten_2d([])",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(flatten_2d([]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "flatten_2d([[]])",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(flatten_2d([[]]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "flatten_2d([[1],[2],[3]])",
        "expectedOutput": "[1, 2, 3]",
        "testCode": "__judge_out__ = repr(flatten_2d([[1],[2],[3]]))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "flatten_2d([[1, \"x\"], [], [True, 3.5]])",
        "expectedOutput": "[1, 'x', True, 3.5]",
        "testCode": "__judge_out__ = repr(flatten_2d([[1, \"x\"], [], [True, 3.5]]))"
      }
    ]
  },
  {
    "id": 9,
    "code": "LAB09",
    "topic": "Dict & Đếm tần suất",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "contains_nearby_duplicate",
    "title": "[Lab 08]. Bài 9. Trùng lặp trong khoảng cách k",
    "description": "Cho danh sách số nguyên `nums` và số nguyên `k`. Hãy viết hàm `contains_nearby_duplicate(nums, k) -> bool` trả về `True` nếu tồn tại hai chỉ số phân biệt `i != j` sao cho `nums[i] == nums[j]` và `abs(i - j) <= k`; ngược lại trả về `False`.",
    "inputFormat": "Hàm nhận 2 tham số: `nums: list[int]` và `k: int` (lưu ý `k` có thể bằng `0` hoặc âm).",
    "outputFormat": "Trả về `True` hoặc `False`.",
    "examplesInline": [
      "Đầu vào: [1, 2, 3, 1], k = 3 → Đầu ra: True",
      "Đầu vào: [1, 2, 3, 1], k = 2 → Đầu ra: False"
    ],
    "constraints": [
      "Với `k <= 0`, không thể tồn tại hai chỉ số phân biệt `i != j` có `|i - j| <= k`, nên luôn trả về `False`.",
      "Nên đạt độ phức tạp O(N) dùng `dict` lưu vị trí xuất hiện gần nhất."
    ],
    "note": "Dùng `last_pos = {}` lưu chỉ số xuất hiện gần nhất của từng giá trị `x`: khi gặp lại `x` ở chỉ số `i`, chỉ cần kiểm tra `i - last_pos[x] <= k` rồi cập nhật `last_pos[x] = i`.",
    "hints": [
      "Nếu `k <= 0` thì trả về `False` ngay.",
      "Khởi tạo `last_pos = {}` và duyệt `for i, val in enumerate(nums)`.",
      "Nếu `val in last_pos and i - last_pos[val] <= k` trả về `True`; sau đó gán `last_pos[val] = i`."
    ],
    "starterPython": "def contains_nearby_duplicate(nums, k):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Lab 08 chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def contains_nearby_duplicate(nums, k):\n    if k <= 0:\n        return False\n    last_pos = {}\n    for i, val in enumerate(nums):\n        if val in last_pos and i - last_pos[val] <= k:\n            return True\n        last_pos[val] = i\n    return False\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "contains_nearby_duplicate([1,2,3,1], 3)",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(contains_nearby_duplicate([1,2,3,1], 3))",
        "explanation": "nums[0] == nums[3] == 1 và |0 - 3| = 3 <= 3 → True."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "contains_nearby_duplicate([1,2,3,1], 2)",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(contains_nearby_duplicate([1,2,3,1], 2))",
        "explanation": "|0 - 3| = 3 > 2 → False."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "contains_nearby_duplicate([], 3)",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(contains_nearby_duplicate([], 3))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "contains_nearby_duplicate([1], 0)",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(contains_nearby_duplicate([1], 0))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "contains_nearby_duplicate([1,1], 0)",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(contains_nearby_duplicate([1,1], 0))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "contains_nearby_duplicate([1,1], -1)",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(contains_nearby_duplicate([1,1], -1))"
      },
      {
        "id": 7,
        "isSample": false,
        "input": "contains_nearby_duplicate([1,0,1,1], 1)",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(contains_nearby_duplicate([1,0,1,1], 1))"
      }
    ]
  },
  {
    "id": 10,
    "code": "LAB10",
    "topic": "Dict & Đếm tần suất",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "merge_similar_items",
    "title": "[Lab 08]. Bài 10. Gộp vật phẩm cùng giá trị",
    "description": "Cho hai mảng 2D `items1` và `items2`, mỗi phần tử có dạng `[value, weight]` (các `value` đôi một khác nhau trong cùng một mảng). Hãy viết hàm `merge_similar_items(items1, items2) -> list[list[int]]` trả về danh sách `ret` gồm các phần tử `[value, total_weight]` (tổng trọng số của `value` từ cả hai mảng), được sắp xếp theo `value` tăng dần.",
    "inputFormat": "Hàm nhận 2 danh sách `items1`, `items2` dạng `list[list[int]]`.",
    "outputFormat": "Trả về `list[list[int]]` gồm `[value, total_weight]` sắp xếp tăng dần theo `value`.",
    "examplesInline": [
      "Đầu vào: [[1,1],[4,5],[3,8]], [[3,1],[1,5]] → Đầu ra: [[1, 6], [3, 9], [4, 5]]"
    ],
    "constraints": [
      "Ưu tiên sử dụng `dict` để cộng dồn trọng số theo `value`."
    ],
    "note": "Duyệt nối cả hai danh sách `items1 + items2` và cộng dồn `totals[v] = totals.get(v, 0) + w`.",
    "hints": [
      "Khởi tạo `totals = {}`.",
      "Lặp `for v, w in items1 + items2: totals[v] = totals.get(v, 0) + w`.",
      "Trả về `[[v, totals[v]] for v in sorted(totals)]`."
    ],
    "starterPython": "def merge_similar_items(items1, items2):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Lab 08 chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def merge_similar_items(items1, items2):\n    totals = {}\n    for v, w in items1:\n        totals[v] = totals.get(v, 0) + w\n    for v, w in items2:\n        totals[v] = totals.get(v, 0) + w\n    return [[v, totals[v]] for v in sorted(totals)]\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "merge_similar_items([[1,1],[4,5],[3,8]], [[3,1],[1,5]])",
        "expectedOutput": "[[1, 6], [3, 9], [4, 5]]",
        "testCode": "__judge_out__ = repr(merge_similar_items([[1,1],[4,5],[3,8]], [[3,1],[1,5]]))",
        "explanation": "value 1: 1+5=6; value 3: 8+1=9; value 4: 5."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "merge_similar_items([[1,3],[2,2]], [[7,1],[2,2],[1,4]])",
        "expectedOutput": "[[1, 7], [2, 4], [7, 1]]",
        "testCode": "__judge_out__ = repr(merge_similar_items([[1,3],[2,2]], [[7,1],[2,2],[1,4]]))",
        "explanation": "Gộp trọng số và sắp xếp theo value: 1, 2, 7."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "merge_similar_items([], [])",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(merge_similar_items([], []))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "merge_similar_items([[1,1],[3,2],[2,3]], [[2,1],[3,2],[1,3]])",
        "expectedOutput": "[[1, 4], [2, 4], [3, 4]]",
        "testCode": "__judge_out__ = repr(merge_similar_items([[1,1],[3,2],[2,3]], [[2,1],[3,2],[1,3]]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "merge_similar_items([[5,10]], [])",
        "expectedOutput": "[[5, 10]]",
        "testCode": "__judge_out__ = repr(merge_similar_items([[5,10]], []))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "merge_similar_items([], [[10,2],[3,7]])",
        "expectedOutput": "[[3, 7], [10, 2]]",
        "testCode": "__judge_out__ = repr(merge_similar_items([], [[10,2],[3,7]]))"
      }
    ]
  },
  {
    "id": 11,
    "code": "LAB11",
    "topic": "Tư duy Thuật toán",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "farm_configurations",
    "title": "[Lab 08]. Bài 11. Các cấu hình Gà và Bò",
    "description": "Tại trang trại của bác nông dân John, tổng cộng đếm được `n` cái chân. Trang trại chỉ có gà (mỗi con **2 chân**) và bò (mỗi con **4 chân**). Hãy viết hàm `farm_configurations(n) -> list[tuple[int, int]]` trả về tất cả các cặp `(chickens, cows)` nguyên không âm thỏa mãn `2 * chickens + 4 * cows == n` (được phép 0 gà hoặc 0 bò), liệt kê theo thứ tự số bò tăng dần từ `0`.",
    "inputFormat": "Hàm nhận số nguyên `n` là tổng số chân.",
    "outputFormat": "Trả về `list[tuple[int, int]]` gồm các cặp `(chickens, cows)` hợp lệ theo thứ tự `cows` tăng dần; nếu không có cách nào (ví dụ `n` lẻ hoặc âm) thì trả về `[]`.",
    "examplesInline": [
      "Đầu vào: n = 4 → Đầu ra: [(2, 0), (0, 1)]",
      "Đầu vào: n = 10 → Đầu ra: [(5, 0), (3, 1), (1, 2)]"
    ],
    "constraints": [
      "Nếu `n` lẻ hoặc `n < 0` thì không tồn tại nghiệm nguyên không âm."
    ],
    "note": "Thứ tự trả về chuẩn theo đề: duyệt `cows` từ `0` đến `n // 4`, khi đó `chickens = (n - 4 * cows) // 2`.",
    "hints": [
      "Nếu `n < 0` hoặc `n % 2 != 0` thì trả về `[]` ngay lập tức.",
      "Với mỗi số bò `cows` chạy từ `0` đến `n // 4`, số gà tương ứng là `(n - 4 * cows) // 2`.",
      "Có thể viết ngắn gọn bằng list comprehension: `[((n - 4 * c) // 2, c) for c in range(n // 4 + 1)]`."
    ],
    "starterPython": "def farm_configurations(n):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Lab 08 chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def farm_configurations(n):\n    if n < 0 or n % 2 != 0:\n        return []\n    return [((n - 4 * cows) // 2, cows) for cows in range(n // 4 + 1)]\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "farm_configurations(4)",
        "expectedOutput": "[(2, 0), (0, 1)]",
        "testCode": "__judge_out__ = repr(farm_configurations(4))",
        "explanation": "Có 2 cấu hình: 2 gà 0 bò, hoặc 0 gà 1 bò."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "farm_configurations(10)",
        "expectedOutput": "[(5, 0), (3, 1), (1, 2)]",
        "testCode": "__judge_out__ = repr(farm_configurations(10))",
        "explanation": "cows = 0, 1, 2 → [(5, 0), (3, 1), (1, 2)]."
      },
      {
        "id": 3,
        "isSample": true,
        "input": "farm_configurations(5)",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(farm_configurations(5))",
        "explanation": "Số chân lẻ nên không có nghiệm → []."
      },
      {
        "id": 4,
        "isSample": false,
        "input": "farm_configurations(0)",
        "expectedOutput": "[(0, 0)]",
        "testCode": "__judge_out__ = repr(farm_configurations(0))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "farm_configurations(2)",
        "expectedOutput": "[(1, 0)]",
        "testCode": "__judge_out__ = repr(farm_configurations(2))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "farm_configurations(12)",
        "expectedOutput": "[(6, 0), (4, 1), (2, 2), (0, 3)]",
        "testCode": "__judge_out__ = repr(farm_configurations(12))"
      },
      {
        "id": 7,
        "isSample": false,
        "input": "farm_configurations(-2)",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(farm_configurations(-2))"
      }
    ]
  },
  {
    "id": 12,
    "code": "LAB12",
    "topic": "Tư duy Thuật toán",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "can_make_odd_sum",
    "title": "[Lab 08]. Bài 12. Biến đổi mảng thành tổng lẻ",
    "description": "Cho mảng `a` gồm `n` số nguyên. Trong mỗi thao tác, bạn được chọn hai chỉ số `i != j` bất kỳ và gán `a[i] := a[j]`. Bạn có thể thực hiện số thao tác tùy ý (kể cả 0 lần). Hãy viết hàm `can_make_odd_sum(a) -> bool` trả về `True` nếu có thể thu được một mảng có **tổng là số lẻ**, ngược lại trả về `False`.",
    "inputFormat": "Hàm nhận tham số `a: list[int]`.",
    "outputFormat": "Trả về `True` nếu có thể biến đổi để tổng mảng lẻ, ngược lại `False`.",
    "examplesInline": [
      "Đầu vào: [1, 3, 5] → Đầu ra: True",
      "Đầu vào: [1, 3] → Đầu ra: False",
      "Đầu vào: [2, 3, 4] → Đầu ra: True"
    ],
    "constraints": [
      "Nếu mảng rỗng `[]`, tổng bằng 0 (chẵn) → `False`."
    ],
    "note": "Chỉ có 2 trường hợp tạo được tổng lẻ: (1) Mảng có **cả số chẵn lẫn số lẻ** (ta đổi 1 phần tử lẻ và toàn bộ phần tử còn lại thành chẵn); hoặc (2) Mảng **toàn số lẻ** nhưng độ dài `n` là số lẻ.",
    "hints": [
      "Đếm xem trong mảng có số lẻ (`has_odd`) và có số chẵn (`has_even`) hay không.",
      "Nếu không có số lẻ nào (`not has_odd`) thì mọi phép gán đều chỉ cho ra số chẵn → `False`.",
      "Nếu có số lẻ: trả về `True` khi `has_even` đúng HOẶC `len(a) % 2 == 1`."
    ],
    "starterPython": "def can_make_odd_sum(a):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Lab 08 chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def can_make_odd_sum(a):\n    if not a:\n        return False\n    has_odd = any(x % 2 != 0 for x in a)\n    has_even = any(x % 2 == 0 for x in a)\n    return has_odd and (has_even or len(a) % 2 == 1)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "can_make_odd_sum([1,3,5])",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(can_make_odd_sum([1,3,5]))",
        "explanation": "Toàn số lẻ và n = 3 (lẻ) nên tổng bằng 9 (lẻ) → True."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "can_make_odd_sum([1,3])",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(can_make_odd_sum([1,3]))",
        "explanation": "Toàn số lẻ nhưng n = 2 (chẵn), mọi phép gán vẫn cho tổng chẵn → False."
      },
      {
        "id": 3,
        "isSample": true,
        "input": "can_make_odd_sum([2,3,4])",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(can_make_odd_sum([2,3,4]))",
        "explanation": "Có cả chẵn lẫn lẻ → luôn tạo được tổng lẻ → True."
      },
      {
        "id": 4,
        "isSample": false,
        "input": "can_make_odd_sum([])",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(can_make_odd_sum([]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "can_make_odd_sum([2,4,6])",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(can_make_odd_sum([2,4,6]))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "can_make_odd_sum([7])",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(can_make_odd_sum([7]))"
      },
      {
        "id": 7,
        "isSample": false,
        "input": "can_make_odd_sum([1,1,1,1])",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(can_make_odd_sum([1,1,1,1]))"
      },
      {
        "id": 8,
        "isSample": false,
        "input": "can_make_odd_sum([2,2,2,5])",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(can_make_odd_sum([2,2,2,5]))"
      }
    ]
  },
  {
    "id": 13,
    "code": "LAB13",
    "topic": "Tư duy Thuật toán",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "balanced_array",
    "title": "[Lab 08]. Bài 13. Xây dựng mảng cân bằng (Balanced Array)",
    "description": "Cho số nguyên dương chẵn `n`. Hãy viết hàm `balanced_array(n) -> tuple[str, list[int]]` xây dựng mảng `a` gồm `n` phần tử thỏa mãn đồng thời:\n- `n/2` phần tử đầu là **số chẵn**\n- `n/2` phần tử cuối là **số lẻ**\n- Tất cả `n` phần tử đều **nguyên dương** và **đôi một khác nhau**\n- Tổng nửa đầu bằng tổng nửa sau (`sum(a[:n//2]) == sum(a[n//2:])`).\nNếu không tồn tại mảng thỏa mãn, trả về `('NO', [])`; ngược lại trả về `('YES', a)` (chấp nhận mọi mảng hợp lệ!).",
    "inputFormat": "Hàm nhận số nguyên dương chẵn `n`.",
    "outputFormat": "Trả về `('NO', [])` nếu không xây dựng được, hoặc `('YES', a)` với `a` là một mảng cân bằng hợp lệ bất kỳ độ dài `n`.",
    "examplesInline": [
      "Đầu vào: n = 4 → Đầu ra: ('YES', [2, 4, 1, 5])",
      "Đầu vào: n = 6 → Đầu ra: ('NO', [])"
    ],
    "constraints": [
      "`n` là số nguyên dương chẵn; bộ chấm kiểm tra tự động mọi nghiệm hợp lệ."
    ],
    "note": "Tổng của `k = n/2` số chẵn luôn là số chẵn, còn tổng của `k` số lẻ chỉ chẵn khi `k` chẵn (tức `n` chia hết cho `4`). Khi `n % 4 == 0`, chọn nửa đầu là `2, 4, ..., 2k`, `k - 1` phần tử tiếp theo là `1, 3, ..., 2k - 3`, và phần tử cuối là `3k - 1`.",
    "hints": [
      "Kiểm tra điều kiện tồn tại: nửa độ dài `half = n // 2` phải là số chẵn (tức `n % 4 == 0`). Nếu không, trả về `('NO', [])`.",
      "Tạo nửa đầu gồm `half` số chẵn dương đầu tiên: `evens = [2 * i for i in range(1, half + 1)]`.",
      "Tạo `half - 1` số lẻ dương đầu tiên `odds = [2 * i - 1 for i in range(1, half)]`, rồi thêm phần tử cuối `sum(evens) - sum(odds)` (chính bằng `3 * half - 1`, luôn lẻ và lớn hơn mọi phần tử trước đó)."
    ],
    "starterPython": "def balanced_array(n):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Lab 08 chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def balanced_array(n):\n    if n <= 0 or n % 4 != 0:\n        return (\"NO\", [])\n    half = n // 2\n    evens = [2 * i for i in range(1, half + 1)]\n    odds = [2 * i - 1 for i in range(1, half)]\n    odds.append(sum(evens) - sum(odds))\n    return (\"YES\", evens + odds)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "balanced_array(4)",
        "expectedOutput": "VALID_YES",
        "testCode": "ans = balanced_array(4)\nstatus, arr = ans\nok = (\n    status == \"YES\"\n    and isinstance(arr, list)\n    and len(arr) == 4\n    and all(isinstance(x, int) and x > 0 for x in arr)\n    and len(set(arr)) == 4\n    and all(x % 2 == 0 for x in arr[:2])\n    and all(x % 2 == 1 for x in arr[2:])\n    and sum(arr[:2]) == sum(arr[2:])\n)\n__judge_out__ = \"VALID_YES\" if ok else f\"INVALID: {ans!r}\"\n",
        "displayExpected": "('YES', [2, 4, 1, 5])  # Mọi mảng cân bằng hợp lệ đều được chấp nhận",
        "explanation": "n = 4 chia hết cho 4 → tồn tại nghiệm hợp lệ, ví dụ ('YES', [2, 4, 1, 5])."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "balanced_array(6)",
        "expectedOutput": "('NO', [])",
        "testCode": "__judge_out__ = repr(balanced_array(6))",
        "explanation": "n = 6 có n/2 = 3 (lẻ) → tổng 3 số lẻ luôn lẻ ≠ tổng 3 số chẵn → ('NO', [])."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "balanced_array(2)",
        "expectedOutput": "('NO', [])",
        "testCode": "__judge_out__ = repr(balanced_array(2))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "balanced_array(8)",
        "expectedOutput": "VALID_YES",
        "testCode": "ans = balanced_array(8)\nstatus, arr = ans\nok = (\n    status == \"YES\"\n    and isinstance(arr, list)\n    and len(arr) == 8\n    and all(isinstance(x, int) and x > 0 for x in arr)\n    and len(set(arr)) == 8\n    and all(x % 2 == 0 for x in arr[:4])\n    and all(x % 2 == 1 for x in arr[4:])\n    and sum(arr[:4]) == sum(arr[4:])\n)\n__judge_out__ = \"VALID_YES\" if ok else f\"INVALID: {ans!r}\"\n"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "balanced_array(12)",
        "expectedOutput": "VALID_YES",
        "testCode": "ans = balanced_array(12)\nstatus, arr = ans\nok = (\n    status == \"YES\"\n    and isinstance(arr, list)\n    and len(arr) == 12\n    and all(isinstance(x, int) and x > 0 for x in arr)\n    and len(set(arr)) == 12\n    and all(x % 2 == 0 for x in arr[:6])\n    and all(x % 2 == 1 for x in arr[6:])\n    and sum(arr[:6]) == sum(arr[6:])\n)\n__judge_out__ = \"VALID_YES\" if ok else f\"INVALID: {ans!r}\"\n"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "balanced_array(10)",
        "expectedOutput": "('NO', [])",
        "testCode": "__judge_out__ = repr(balanced_array(10))"
      },
      {
        "id": 7,
        "isSample": false,
        "input": "balanced_array(20)",
        "expectedOutput": "VALID_YES",
        "testCode": "ans = balanced_array(20)\nstatus, arr = ans\nok = (\n    status == \"YES\"\n    and isinstance(arr, list)\n    and len(arr) == 20\n    and all(isinstance(x, int) and x > 0 for x in arr)\n    and len(set(arr)) == 20\n    and all(x % 2 == 0 for x in arr[:10])\n    and all(x % 2 == 1 for x in arr[10:])\n    and sum(arr[:10]) == sum(arr[10:])\n)\n__judge_out__ = \"VALID_YES\" if ok else f\"INVALID: {ans!r}\"\n"
      }
    ]
  }
];
