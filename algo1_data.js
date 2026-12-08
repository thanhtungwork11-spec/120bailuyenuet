// Bộ 24 bài tập Thuật Toán — Bài 1: Tìm Kiếm Nhị Phân (Binary Search: Dễ → Khó)
window.ALGO1_PROBLEMS = [
  {
    "id": 1,
    "code": "BS01",
    "topic": "Bisect & Insort",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "bisect_left",
    "title": "[Binary Search]. Bài 1. Tìm vị trí chèn trái (bisect_left)",
    "description": "Cho danh sách số nguyên đã sắp xếp tăng dần `sorted_collection` và giá trị `item`. Hãy viết hàm `bisect_left(sorted_collection, item, lo=0, hi=-1) -> int` tìm chỉ số chèn `i` đầu tiên sao cho mọi phần tử trong `sorted_collection[lo:i]` đều `< item` và mọi phần tử trong `sorted_collection[i:hi]` đều `>= item` (tức chỉ số phần tử **đầu tiên lớn hơn hoặc bằng** `item`). Nếu `hi < 0`, coi `hi = len(sorted_collection)`.",
    "inputFormat": "Hàm nhận `sorted_collection: list[int]`, `item: int`, và hai tham số tùy chọn `lo: int = 0`, `hi: int = -1`.",
    "outputFormat": "Trả về chỉ số nguyên `i` (`lo <= i <= hi`) là vị trí chèn bên trái của `item`.",
    "examplesInline": [
      "Đầu vào: [0, 5, 7, 10, 15], 6 → Đầu ra: 2",
      "Đầu vào: [1, 2, 2, 2, 4], 2 → Đầu ra: 1",
      "Đầu vào: [0, 5, 7, 10, 15], 15, lo=1, hi=3 → Đầu ra: 3"
    ],
    "constraints": [
      "Cài đặt bằng thuật toán tìm kiếm nhị phân với độ phức tạp $O(\\log n)$.",
      "Không sử dụng thư viện `bisect` có sẵn của Python."
    ],
    "note": "Duy trì khoảng tìm kiếm nửa mở `[lo, hi)`. Khi `sorted_collection[mid] < item` thì dịch `lo = mid + 1`, ngược lại thu hẹp `hi = mid`.",
    "hints": [
      "Nếu `hi < 0`, gán `hi = len(sorted_collection)`.",
      "Lặp `while lo < hi`: tính `mid = (lo + hi) // 2`.",
      "Nếu `sorted_collection[mid] < item`: `lo = mid + 1`; ngược lại: `hi = mid`. Kết thúc vòng lặp trả về `lo`."
    ],
    "starterPython": "def bisect_left(sorted_collection: list[int], item: int, lo: int = 0, hi: int = -1) -> int:\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Tìm Kiếm Nhị Phân chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def bisect_left(sorted_collection: list[int], item: int, lo: int = 0, hi: int = -1) -> int:\n    if hi < 0:\n        hi = len(sorted_collection)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if sorted_collection[mid] < item:\n            lo = mid + 1\n        else:\n            hi = mid\n    return lo\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "bisect_left([0, 5, 7, 10, 15], 0)",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(bisect_left([0, 5, 7, 10, 15], 0))",
        "explanation": "Phần tử 0 đứng tại chỉ số 0."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "bisect_left([0, 5, 7, 10, 15], 6)",
        "expectedOutput": "2",
        "testCode": "__judge_out__ = repr(bisect_left([0, 5, 7, 10, 15], 6))",
        "explanation": "Phần tử đầu tiên >= 6 là 7 tại chỉ số 2."
      },
      {
        "id": 3,
        "isSample": true,
        "input": "bisect_left([1, 2, 2, 2, 4], 2)",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(bisect_left([1, 2, 2, 2, 4], 2))",
        "explanation": "Với giá trị trùng lặp, bisect_left trả về vị trí đầu tiên (chỉ số 1)."
      },
      {
        "id": 4,
        "isSample": false,
        "input": "bisect_left([0, 5, 7, 10, 15], 20)",
        "expectedOutput": "5",
        "testCode": "__judge_out__ = repr(bisect_left([0, 5, 7, 10, 15], 20))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "bisect_left([0, 5, 7, 10, 15], 15, 1, 3)",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(bisect_left([0, 5, 7, 10, 15], 15, 1, 3))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "bisect_left([0, 5, 7, 10, 15], 6, 2)",
        "expectedOutput": "2",
        "testCode": "__judge_out__ = repr(bisect_left([0, 5, 7, 10, 15], 6, 2))"
      },
      {
        "id": 7,
        "isSample": false,
        "input": "bisect_left([], 2)",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(bisect_left([], 2))"
      },
      {
        "id": 8,
        "isSample": false,
        "input": "bisect_left([2, 2, 2], 2)",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(bisect_left([2, 2, 2], 2))"
      }
    ]
  },
  {
    "id": 2,
    "code": "BS02",
    "topic": "Bisect & Insort",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "bisect_right",
    "title": "[Binary Search]. Bài 2. Tìm vị trí chèn phải (bisect_right)",
    "description": "Cho danh sách số nguyên đã sắp xếp tăng dần `sorted_collection` và giá trị `item`. Hãy viết hàm `bisect_right(sorted_collection, item, lo=0, hi=-1) -> int` tìm chỉ số chèn `i` sau mọi phần tử bằng `item` — tức chỉ số của phần tử **đầu tiên lớn hơn hẳn** `item` (`sorted_collection[lo:i]` đều `<= item` và `sorted_collection[i:hi]` đều `> item`). Nếu `hi < 0`, coi `hi = len(sorted_collection)`.",
    "inputFormat": "Hàm nhận `sorted_collection: list[int]`, `item: int`, và hai tham số tùy chọn `lo: int = 0`, `hi: int = -1`.",
    "outputFormat": "Trả về chỉ số nguyên `i` (`lo <= i <= hi`) là vị trí chèn bên phải của `item`.",
    "examplesInline": [
      "Đầu vào: [0, 5, 7, 10, 15], 0 → Đầu ra: 1",
      "Đầu vào: [1, 2, 2, 2, 4], 2 → Đầu ra: 4",
      "Đầu vào: [2, 2, 2], 2 → Đầu ra: 3"
    ],
    "constraints": [
      "Cài đặt bằng thuật toán tìm kiếm nhị phân với độ phức tạp $O(\\log n)$.",
      "Không sử dụng thư viện `bisect` có sẵn của Python."
    ],
    "note": "Khác biệt duy nhất so với `bisect_left` là điều kiện so sánh: khi `sorted_collection[mid] <= item` (hoặc `item < sorted_collection[mid]` ở nhánh ngược lại) thì dịch `lo = mid + 1`.",
    "hints": [
      "Nếu `hi < 0`, gán `hi = len(sorted_collection)`.",
      "Lặp `while lo < hi`: tính `mid = (lo + hi) // 2`.",
      "Nếu `sorted_collection[mid] <= item`: `lo = mid + 1`; ngược lại: `hi = mid`. Trả về `lo`."
    ],
    "starterPython": "def bisect_right(sorted_collection: list[int], item: int, lo: int = 0, hi: int = -1) -> int:\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Tìm Kiếm Nhị Phân chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def bisect_right(sorted_collection: list[int], item: int, lo: int = 0, hi: int = -1) -> int:\n    if hi < 0:\n        hi = len(sorted_collection)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if sorted_collection[mid] <= item:\n            lo = mid + 1\n        else:\n            hi = mid\n    return lo\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "bisect_right([0, 5, 7, 10, 15], 0)",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(bisect_right([0, 5, 7, 10, 15], 0))",
        "explanation": "Phần tử đầu tiên > 0 là 5 tại chỉ số 1."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "bisect_right([1, 2, 2, 2, 4], 2)",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(bisect_right([1, 2, 2, 2, 4], 2))",
        "explanation": "Vị trí ngay sau nhóm số 2 là chỉ số 4."
      },
      {
        "id": 3,
        "isSample": true,
        "input": "bisect_right([2, 2, 2], 2)",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(bisect_right([2, 2, 2], 2))",
        "explanation": "Chèn sau tất cả các phần tử bằng 2 nên trả về 3."
      },
      {
        "id": 4,
        "isSample": false,
        "input": "bisect_right([0, 5, 7, 10, 15], 15)",
        "expectedOutput": "5",
        "testCode": "__judge_out__ = repr(bisect_right([0, 5, 7, 10, 15], 15))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "bisect_right([0, 5, 7, 10, 15], 6)",
        "expectedOutput": "2",
        "testCode": "__judge_out__ = repr(bisect_right([0, 5, 7, 10, 15], 6))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "bisect_right([0, 5, 7, 10, 15], 15, 1, 3)",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(bisect_right([0, 5, 7, 10, 15], 15, 1, 3))"
      },
      {
        "id": 7,
        "isSample": false,
        "input": "bisect_right([0, 5, 7, 10, 15], 6, 2)",
        "expectedOutput": "2",
        "testCode": "__judge_out__ = repr(bisect_right([0, 5, 7, 10, 15], 6, 2))"
      },
      {
        "id": 8,
        "isSample": false,
        "input": "bisect_right([], 2)",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(bisect_right([], 2))"
      }
    ]
  },
  {
    "id": 3,
    "code": "BS03",
    "topic": "Bisect & Insort",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "insort_left",
    "title": "[Binary Search]. Bài 3. Chèn tại chỗ bên trái (insort_left)",
    "description": "Viết hàm `insort_left(sorted_collection, item, lo=0, hi=-1) -> None` chèn `item` vào danh sách `sorted_collection` **tại chỗ (in-place)** sao cho danh sách vẫn giữ thứ tự tăng dần, đồng thời đặt `item` **trước** mọi phần tử đã có cùng giá trị. Hai tham số `lo`, `hi` giới hạn lát cắt `sorted_collection[lo:hi]` cần xét (nếu `hi < 0` thì `hi = len(sorted_collection)`).",
    "inputFormat": "Hàm nhận `sorted_collection: list`, `item`, và tùy chọn `lo: int = 0`, `hi: int = -1`.",
    "outputFormat": "Chỉnh sửa trực tiếp `sorted_collection` và trả về `None`.",
    "examplesInline": [
      "Đầu vào: arr=[0, 5, 7, 10, 15], item=6 → arr=[0, 5, 6, 7, 10, 15], trả về None",
      "Đầu vào: arr=[0, 5, 7, 10, 15], item=15, lo=1, hi=3 → arr=[0, 5, 7, 15, 10, 15]"
    ],
    "constraints": [
      "Sửa đổi trực tiếp `sorted_collection` (dùng `list.insert`), trả về `None`.",
      "Khi có phần tử trùng giá trị, đối tượng `item` mới phải nằm **trước** đối tượng cũ (kiểm tra bằng toán tử `is`)."
    ],
    "note": "Tìm vị trí chèn bằng logic `bisect_left` trong `[lo, hi)`, rồi gọi `sorted_collection.insert(lo, item)`.",
    "hints": [
      "Tìm vị trí `idx` bằng thuật toán `bisect_left` trên đoạn `[lo, hi)`.",
      "Gọi `sorted_collection.insert(idx, item)` và không trả về giá trị (mặc định trả về `None`)."
    ],
    "starterPython": "def insort_left(sorted_collection: list[int], item: int, lo: int = 0, hi: int = -1) -> None:\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Tìm Kiếm Nhị Phân chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def insort_left(sorted_collection: list[int], item: int, lo: int = 0, hi: int = -1) -> None:\n    if hi < 0:\n        hi = len(sorted_collection)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if sorted_collection[mid] < item:\n            lo = mid + 1\n        else:\n            hi = mid\n    sorted_collection.insert(lo, item)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "arr = [0, 5, 7, 10, 15]; insort_left(arr, 6)",
        "expectedOutput": "(None, [0, 5, 6, 7, 10, 15])",
        "testCode": "arr = [0, 5, 7, 10, 15]\nres = insort_left(arr, 6)\n__judge_out__ = repr((res, arr))",
        "explanation": "Chèn 6 vào giữa 5 và 7, hàm trả về None."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "tuples_arr = [(x, x) for x in (0, 5, 7, 10, 15)]; item = (5, 5); insort_left(tuples_arr, item)",
        "expectedOutput": "True",
        "testCode": "tuples_arr = [(x, x) for x in (0, 5, 7, 10, 15)]\nitem = (5, 5)\ninsort_left(tuples_arr, item)\nok = (tuples_arr == [(0, 0), (5, 5), (5, 5), (7, 7), (10, 10), (15, 15)] and (item is tuples_arr[1]) and (item is not tuples_arr[2]))\n__judge_out__ = repr(ok)",
        "explanation": "Kiểm tra danh tính đối tượng (is): item mới nằm ở chỉ số 1, trước phần tử (5, 5) cũ."
      },
      {
        "id": 3,
        "isSample": true,
        "input": "arr = [0, 5, 7, 10, 15]; insort_left(arr, 15, 1, 3)",
        "expectedOutput": "[0, 5, 7, 15, 10, 15]",
        "testCode": "arr = [0, 5, 7, 10, 15]\ninsort_left(arr, 15, 1, 3)\n__judge_out__ = repr(arr)",
        "explanation": "Chỉ xét lát cắt [1:3] nên chèn 15 tại chỉ số 3."
      },
      {
        "id": 4,
        "isSample": false,
        "input": "arr = [0, 5, 7, 10, 15]; insort_left(arr, 20)",
        "expectedOutput": "[0, 5, 7, 10, 15, 20]",
        "testCode": "arr = [0, 5, 7, 10, 15]\ninsort_left(arr, 20)\n__judge_out__ = repr(arr)"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "arr = []; insort_left(arr, 42)",
        "expectedOutput": "[42]",
        "testCode": "arr = []\ninsort_left(arr, 42)\n__judge_out__ = repr(arr)"
      }
    ]
  },
  {
    "id": 4,
    "code": "BS04",
    "topic": "Bisect & Insort",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "insort_right",
    "title": "[Binary Search]. Bài 4. Chèn tại chỗ bên phải (insort_right)",
    "description": "Viết hàm `insort_right(sorted_collection, item, lo=0, hi=-1) -> None` chèn `item` vào danh sách `sorted_collection` **tại chỗ (in-place)** sao cho danh sách vẫn giữ thứ tự tăng dần, đồng thời đặt `item` **sau** mọi phần tử đã có cùng giá trị. Hai tham số `lo`, `hi` giới hạn lát cắt `sorted_collection[lo:hi]` cần xét (nếu `hi < 0` thì `hi = len(sorted_collection)`).",
    "inputFormat": "Hàm nhận `sorted_collection: list`, `item`, và tùy chọn `lo: int = 0`, `hi: int = -1`.",
    "outputFormat": "Chỉnh sửa trực tiếp `sorted_collection` và trả về `None`.",
    "examplesInline": [
      "Đầu vào: arr=[0, 5, 7, 10, 15], item=6 → arr=[0, 5, 6, 7, 10, 15], trả về None",
      "Đầu vào: arr=[0, 5, 7, 10, 15], item=20 → arr=[0, 5, 7, 10, 15, 20]"
    ],
    "constraints": [
      "Sửa đổi trực tiếp `sorted_collection` (dùng `list.insert`), trả về `None`.",
      "Khi có phần tử trùng giá trị, đối tượng `item` mới phải nằm **sau** đối tượng cũ (kiểm tra bằng toán tử `is`)."
    ],
    "note": "Tìm vị trí chèn bằng logic `bisect_right` trong `[lo, hi)`, sau đó gọi `sorted_collection.insert(lo, item)`.",
    "hints": [
      "Tìm vị trí `idx` bằng thuật toán `bisect_right` trên đoạn `[lo, hi)`.",
      "Gọi `sorted_collection.insert(idx, item)` và trả về `None`."
    ],
    "starterPython": "def insort_right(sorted_collection: list[int], item: int, lo: int = 0, hi: int = -1) -> None:\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Tìm Kiếm Nhị Phân chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def insort_right(sorted_collection: list[int], item: int, lo: int = 0, hi: int = -1) -> None:\n    if hi < 0:\n        hi = len(sorted_collection)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if sorted_collection[mid] <= item:\n            lo = mid + 1\n        else:\n            hi = mid\n    sorted_collection.insert(lo, item)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "arr = [0, 5, 7, 10, 15]; insort_right(arr, 6)",
        "expectedOutput": "(None, [0, 5, 6, 7, 10, 15])",
        "testCode": "arr = [0, 5, 7, 10, 15]\nres = insort_right(arr, 6)\n__judge_out__ = repr((res, arr))",
        "explanation": "Chèn 6 vào giữa 5 và 7, hàm trả về None."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "tuples_arr = [(x, x) for x in (0, 5, 7, 10, 15)]; item = (5, 5); insort_right(tuples_arr, item)",
        "expectedOutput": "True",
        "testCode": "tuples_arr = [(x, x) for x in (0, 5, 7, 10, 15)]\nitem = (5, 5)\ninsort_right(tuples_arr, item)\nok = (tuples_arr == [(0, 0), (5, 5), (5, 5), (7, 7), (10, 10), (15, 15)] and (item is not tuples_arr[1]) and (item is tuples_arr[2]))\n__judge_out__ = repr(ok)",
        "explanation": "Kiểm tra danh tính đối tượng (is): item mới nằm ở chỉ số 2, sau phần tử (5, 5) cũ."
      },
      {
        "id": 3,
        "isSample": true,
        "input": "arr = [0, 5, 7, 10, 15]; insort_right(arr, 15, 1, 3)",
        "expectedOutput": "[0, 5, 7, 15, 10, 15]",
        "testCode": "arr = [0, 5, 7, 10, 15]\ninsort_right(arr, 15, 1, 3)\n__judge_out__ = repr(arr)",
        "explanation": "Chỉ xét lát cắt [1:3] nên chèn 15 tại chỉ số 3."
      },
      {
        "id": 4,
        "isSample": false,
        "input": "arr = [0, 5, 7, 10, 15]; insort_right(arr, 20)",
        "expectedOutput": "[0, 5, 7, 10, 15, 20]",
        "testCode": "arr = [0, 5, 7, 10, 15]\ninsort_right(arr, 20)\n__judge_out__ = repr(arr)"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "arr = []; insort_right(arr, 42)",
        "expectedOutput": "[42]",
        "testCode": "arr = []\ninsort_right(arr, 42)\n__judge_out__ = repr(arr)"
      }
    ]
  },
  {
    "id": 5,
    "code": "BS05",
    "topic": "Tìm kiếm nhị phân cơ bản",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "binary_search",
    "title": "[Binary Search]. Bài 5. Tìm kiếm nhị phân lặp (Iterative)",
    "description": "Cho danh sách số nguyên đã sắp xếp tăng dần `sorted_collection` và giá trị cần tìm `item`. Hãy viết hàm `binary_search(sorted_collection, item) -> int` sử dụng vòng lặp để trả về chỉ số của `item` (nếu có nhiều phần tử bằng `item`, trả về chỉ số **ngoài cùng bên trái**), hoặc `-1` nếu không tìm thấy. Nếu `sorted_collection` **không** được sắp xếp tăng dần, phải ném ngoại lệ `ValueError`.",
    "inputFormat": "Hàm nhận `sorted_collection: list[int]` và `item: int`.",
    "outputFormat": "Trả về chỉ số đầu tiên của `item`, hoặc `-1` nếu không tồn tại; ném `ValueError` nếu danh sách chưa tăng dần.",
    "examplesInline": [
      "Đầu vào: [0, 5, 7, 10, 15], 5 → Đầu ra: 1",
      "Đầu vào: [1, 2, 4, 4, 4, 6, 7], 4 → Đầu ra: 2",
      "Đầu vào: [3, 1, 2], 1 → Đầu ra: ValueError"
    ],
    "constraints": [
      "Cài đặt bằng vòng lặp (iterative).",
      "Kiểm tra danh sách đầu vào có tăng dần hay không; nếu vi phạm thì `raise ValueError`."
    ],
    "note": "Để luôn lấy vị trí ngoài cùng bên trái khi có phần tử trùng lặp, khi `sorted_collection[mid] == item` hãy lưu lại `ans = mid` và tiếp tục thu hẹp sang trái `right = mid - 1` (hoặc dùng kiểu lower bound).",
    "hints": [
      "Kiểm tra tăng dần: `if any(sorted_collection[i] > sorted_collection[i + 1] for i in range(len(sorted_collection) - 1)): raise ValueError(...)`.",
      "Tìm lower bound `lo` trong `[0, len(sorted_collection))`.",
      "Nếu `lo < len(sorted_collection)` và `sorted_collection[lo] == item` thì trả về `lo`, ngược lại trả về `-1`."
    ],
    "starterPython": "def binary_search(sorted_collection: list[int], item: int) -> int:\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Tìm Kiếm Nhị Phân chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def binary_search(sorted_collection: list[int], item: int) -> int:\n    for i in range(len(sorted_collection) - 1):\n        if sorted_collection[i] > sorted_collection[i + 1]:\n            raise ValueError(\"sorted_collection must be sorted in ascending order\")\n    lo, hi = 0, len(sorted_collection)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if sorted_collection[mid] < item:\n            lo = mid + 1\n        else:\n            hi = mid\n    if lo < len(sorted_collection) and sorted_collection[lo] == item:\n        return lo\n    return -1\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "binary_search([3, 1, 2], 1)",
        "expectedOutput": "ValueError",
        "testCode": "try:\n    binary_search([3, 1, 2], 1)\n    __judge_out__ = 'NO_ERROR'\nexcept ValueError:\n    __judge_out__ = 'ValueError'",
        "explanation": "Danh sách chưa sắp xếp tăng dần phải ném ValueError."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "binary_search([0, 5, 7, 10, 15], 5)",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(binary_search([0, 5, 7, 10, 15], 5))",
        "explanation": "Tìm thấy 5 tại chỉ số 1."
      },
      {
        "id": 3,
        "isSample": true,
        "input": "binary_search([1, 2, 4, 4, 4, 6, 7], 4)",
        "expectedOutput": "2",
        "testCode": "__judge_out__ = repr(binary_search([1, 2, 4, 4, 4, 6, 7], 4))",
        "explanation": "Trả về chỉ số đầu tiên (trái nhất) của 4 là 2."
      },
      {
        "id": 4,
        "isSample": false,
        "input": "binary_search([0, 5, 7, 10, 15], 0)",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(binary_search([0, 5, 7, 10, 15], 0))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "binary_search([0, 5, 7, 10, 15], 15)",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(binary_search([0, 5, 7, 10, 15], 15))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "binary_search([0, 5, 7, 10, 15], 6)",
        "expectedOutput": "-1",
        "testCode": "__judge_out__ = repr(binary_search([0, 5, 7, 10, 15], 6))"
      },
      {
        "id": 7,
        "isSample": false,
        "input": "binary_search([0, 5, 7, 10, 10, 10], 10)",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(binary_search([0, 5, 7, 10, 10, 10], 10))"
      },
      {
        "id": 8,
        "isSample": false,
        "input": "binary_search([], 1)",
        "expectedOutput": "-1",
        "testCode": "__judge_out__ = repr(binary_search([], 1))"
      },
      {
        "id": 9,
        "isSample": false,
        "input": "binary_search([0, 5, 7, 10, 15], -1)",
        "expectedOutput": "-1",
        "testCode": "__judge_out__ = repr(binary_search([0, 5, 7, 10, 15], -1))"
      },
      {
        "id": 10,
        "isSample": false,
        "input": "binary_search([0, 5, 7, 10, 15], 100)",
        "expectedOutput": "-1",
        "testCode": "__judge_out__ = repr(binary_search([0, 5, 7, 10, 15], 100))"
      }
    ]
  },
  {
    "id": 6,
    "code": "BS06",
    "topic": "Tìm kiếm nhị phân cơ bản",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "binary_search_std_lib",
    "title": "[Binary Search]. Bài 6. Tìm kiếm nhị phân bằng thư viện chuẩn (bisect)",
    "description": "Cài đặt hàm `binary_search_std_lib(sorted_collection, item) -> int` sử dụng mô-đun chuẩn `bisect` của Python (`bisect.bisect_left`) để trả về chỉ số đầu tiên của `item` trong `sorted_collection`, hoặc `-1` nếu không tìm thấy. Nếu `sorted_collection` chưa sắp xếp tăng dần thì ném ngoại lệ `ValueError`.",
    "inputFormat": "Hàm nhận `sorted_collection: list[int]` và `item: int`.",
    "outputFormat": "Trả về chỉ số đầu tiên của `item` hoặc `-1`; ném `ValueError` nếu danh sách không tăng dần.",
    "examplesInline": [
      "Đầu vào: [0, 5, 7, 10, 15], 15 → Đầu ra: 4",
      "Đầu vào: [1, 2, 2, 2, 3], 2 → Đầu ra: 1",
      "Đầu vào: [5, 2, 9], 2 → Đầu ra: ValueError"
    ],
    "constraints": [
      "Sử dụng `bisect.bisect_left` từ thư viện chuẩn Python.",
      "Ném `ValueError` nếu `sorted_collection` không được sắp xếp tăng dần."
    ],
    "note": "`bisect.bisect_left` có thể trả về `len(sorted_collection)` nếu `item` lớn hơn mọi phần tử; luôn kiểm tra `index != len(sorted_collection) and sorted_collection[index] == item` trước khi trả về.",
    "hints": [
      "`import bisect` rồi kiểm tra mảng tăng dần trước.",
      "Gọi `idx = bisect.bisect_left(sorted_collection, item)`.",
      "Trả về `idx` nếu `idx < len(sorted_collection)` và `sorted_collection[idx] == item`, ngược lại trả về `-1`."
    ],
    "starterPython": "import bisect\n\ndef binary_search_std_lib(sorted_collection: list[int], item: int) -> int:\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Tìm Kiếm Nhị Phân chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "import bisect\n\ndef binary_search_std_lib(sorted_collection: list[int], item: int) -> int:\n    for i in range(len(sorted_collection) - 1):\n        if sorted_collection[i] > sorted_collection[i + 1]:\n            raise ValueError(\"sorted_collection must be sorted in ascending order\")\n    idx = bisect.bisect_left(sorted_collection, item)\n    if idx != len(sorted_collection) and sorted_collection[idx] == item:\n        return idx\n    return -1\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "binary_search_std_lib([5, 2, 9], 2)",
        "expectedOutput": "ValueError",
        "testCode": "try:\n    binary_search_std_lib([5, 2, 9], 2)\n    __judge_out__ = 'NO_ERROR'\nexcept ValueError:\n    __judge_out__ = 'ValueError'",
        "explanation": "Danh sách chưa sắp xếp tăng dần phải ném ValueError."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "binary_search_std_lib([0, 5, 7, 10, 15], 15)",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(binary_search_std_lib([0, 5, 7, 10, 15], 15))",
        "explanation": "15 nằm ở chỉ số 4."
      },
      {
        "id": 3,
        "isSample": true,
        "input": "binary_search_std_lib([1, 2, 2, 2, 3], 2)",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(binary_search_std_lib([1, 2, 2, 2, 3], 2))",
        "explanation": "Trả về vị trí đầu tiên của 2 là 1."
      },
      {
        "id": 4,
        "isSample": false,
        "input": "binary_search_std_lib([0, 5, 7, 10, 15], 0)",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(binary_search_std_lib([0, 5, 7, 10, 15], 0))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "binary_search_std_lib([0, 5, 7, 10, 15], 5)",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(binary_search_std_lib([0, 5, 7, 10, 15], 5))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "binary_search_std_lib([0, 5, 7, 10, 15], 6)",
        "expectedOutput": "-1",
        "testCode": "__judge_out__ = repr(binary_search_std_lib([0, 5, 7, 10, 15], 6))"
      },
      {
        "id": 7,
        "isSample": false,
        "input": "binary_search_std_lib([], 10)",
        "expectedOutput": "-1",
        "testCode": "__judge_out__ = repr(binary_search_std_lib([], 10))"
      }
    ]
  },
  {
    "id": 7,
    "code": "BS07",
    "topic": "Tìm kiếm nhị phân cơ bản",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "binary_search_with_duplicates",
    "title": "[Binary Search]. Bài 7. Tìm tất cả vị trí xuất hiện (Duplicates)",
    "description": "Cho danh sách số nguyên đã sắp xếp tăng dần `sorted_collection` và giá trị `item`. Hãy viết hàm `binary_search_with_duplicates(sorted_collection, item) -> list[int]` trả về **danh sách toàn bộ các chỉ số** mà `item` xuất hiện (theo thứ tự tăng dần). Nếu không tìm thấy, trả về danh sách rỗng `[]`. Nếu `sorted_collection` chưa sắp xếp tăng dần thì ném `ValueError`.",
    "inputFormat": "Hàm nhận `sorted_collection: list[int]` và `item: int`.",
    "outputFormat": "Trả về `list[int]` gồm mọi chỉ số có giá trị bằng `item`, hoặc `[]`; ném `ValueError` nếu mảng chưa tăng dần.",
    "examplesInline": [
      "Đầu vào: [1, 2, 2, 2, 3], 2 → Đầu ra: [1, 2, 3]",
      "Đầu vào: [1, 2, 2, 2, 3], 4 → Đầu ra: []",
      "Đầu vào: [2, 1, 2], 2 → Đầu ra: ValueError"
    ],
    "constraints": [
      "Tìm cận dưới (`lower_bound`) và cận trên (`upper_bound`) bằng tìm kiếm nhị phân.",
      "Ném `ValueError` nếu danh sách đầu vào không tăng dần."
    ],
    "note": "Kết quả chính là `list(range(left_idx, right_idx))` với `left_idx` là vị trí `bisect_left` và `right_idx` là vị trí `bisect_right`.",
    "hints": [
      "Kiểm tra danh sách đã sắp xếp tăng dần chưa; nếu chưa thì `raise ValueError`.",
      "Tìm `left` = vị trí đầu tiên `>= item` và `right` = vị trí đầu tiên `> item` bằng tìm kiếm nhị phân.",
      "Trả về `list(range(left, right))`."
    ],
    "starterPython": "def binary_search_with_duplicates(sorted_collection: list[int], item: int) -> list[int]:\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Tìm Kiếm Nhị Phân chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def binary_search_with_duplicates(sorted_collection: list[int], item: int) -> list[int]:\n    for i in range(len(sorted_collection) - 1):\n        if sorted_collection[i] > sorted_collection[i + 1]:\n            raise ValueError(\"sorted_collection must be sorted in ascending order\")\n    n = len(sorted_collection)\n    lo, hi = 0, n\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if sorted_collection[mid] < item:\n            lo = mid + 1\n        else:\n            hi = mid\n    left = lo\n    lo, hi = 0, n\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if sorted_collection[mid] <= item:\n            lo = mid + 1\n        else:\n            hi = mid\n    right = lo\n    return list(range(left, right))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "binary_search_with_duplicates([2, 1, 2], 2)",
        "expectedOutput": "ValueError",
        "testCode": "try:\n    binary_search_with_duplicates([2, 1, 2], 2)\n    __judge_out__ = 'NO_ERROR'\nexcept ValueError:\n    __judge_out__ = 'ValueError'",
        "explanation": "Mảng chưa tăng dần phải ném ValueError."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "binary_search_with_duplicates([1, 2, 2, 2, 3], 2)",
        "expectedOutput": "[1, 2, 3]",
        "testCode": "__judge_out__ = repr(binary_search_with_duplicates([1, 2, 2, 2, 3], 2))",
        "explanation": "Số 2 xuất hiện tại các chỉ số 1, 2, 3."
      },
      {
        "id": 3,
        "isSample": true,
        "input": "binary_search_with_duplicates([1, 2, 2, 2, 3], 4)",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(binary_search_with_duplicates([1, 2, 2, 2, 3], 4))",
        "explanation": "Không tìm thấy 4 nên trả về []."
      },
      {
        "id": 4,
        "isSample": false,
        "input": "binary_search_with_duplicates([0, 5, 7, 10, 15], 0)",
        "expectedOutput": "[0]",
        "testCode": "__judge_out__ = repr(binary_search_with_duplicates([0, 5, 7, 10, 15], 0))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "binary_search_with_duplicates([0, 5, 7, 10, 15], 15)",
        "expectedOutput": "[4]",
        "testCode": "__judge_out__ = repr(binary_search_with_duplicates([0, 5, 7, 10, 15], 15))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "binary_search_with_duplicates([], 2)",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(binary_search_with_duplicates([], 2))"
      },
      {
        "id": 7,
        "isSample": false,
        "input": "binary_search_with_duplicates([5, 5, 5], 5)",
        "expectedOutput": "[0, 1, 2]",
        "testCode": "__judge_out__ = repr(binary_search_with_duplicates([5, 5, 5], 5))"
      }
    ]
  },
  {
    "id": 8,
    "code": "BS08",
    "topic": "Tìm kiếm nhị phân cơ bản",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "binary_search_by_recursion",
    "title": "[Binary Search]. Bài 8. Tìm kiếm nhị phân đệ quy (Recursion)",
    "description": "Cài đặt tìm kiếm nhị phân bằng **đệ quy** trong đoạn chỉ số đóng `[left, right]` trên danh sách tăng dần `sorted_collection`. Hàm `binary_search_by_recursion(sorted_collection, item, left=0, right=-1) -> int` trả về chỉ số **trái nhất** của `item`, hoặc `-1` nếu không tìm thấy. Nếu `right < 0`, coi `right = len(sorted_collection) - 1`. Nếu `sorted_collection` chưa sắp xếp tăng dần thì ném `ValueError`.",
    "inputFormat": "Hàm nhận `sorted_collection: list[int]`, `item: int`, và tùy chọn `left: int = 0`, `right: int = -1`.",
    "outputFormat": "Trả về chỉ số đầu tiên của `item` trong `[left, right]` hoặc `-1`; ném `ValueError` nếu mảng chưa tăng dần.",
    "examplesInline": [
      "Đầu vào: [0, 5, 7, 10, 15], 5, 0, 4 → Đầu ra: 1",
      "Đầu vào: [1, 2, 4, 4, 4, 6, 7], 4, 0, 6 → Đầu ra: 2",
      "Đầu vào: [10, 5, 1], 5, 0, 2 → Đầu ra: ValueError"
    ],
    "constraints": [
      "Sử dụng đệ quy (có thể viết hàm đệ quy lồng bên trong để tránh kiểm tra sắp xếp nhiều lần).",
      "Ném `ValueError` nếu `sorted_collection` không tăng dần."
    ],
    "note": "Chú ý trường hợp danh sách rỗng `[]`: khi `right < 0` thì `right = -1 < left = 0`, điều kiện dừng `l > r` sẽ trả về `-1` ngay.",
    "hints": [
      "Kiểm tra mảng tăng dần một lần ở hàm ngoài.",
      "Nếu `right < 0`, gán `right = len(sorted_collection) - 1`.",
      "Hàm đệ quy `_search(l, r)`: khi `sorted_collection[mid] == item`, tìm tiếp bên trái `_search(l, mid - 1)`; nếu bên trái trả về `-1` thì trả về `mid`, ngược lại trả về kết quả bên trái."
    ],
    "starterPython": "def binary_search_by_recursion(sorted_collection: list[int], item: int, left: int = 0, right: int = -1) -> int:\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Tìm Kiếm Nhị Phân chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def binary_search_by_recursion(sorted_collection: list[int], item: int, left: int = 0, right: int = -1) -> int:\n    for i in range(len(sorted_collection) - 1):\n        if sorted_collection[i] > sorted_collection[i + 1]:\n            raise ValueError(\"sorted_collection must be sorted in ascending order\")\n    if right < 0:\n        right = len(sorted_collection) - 1\n\n    def _helper(l: int, r: int) -> int:\n        if l > r:\n            return -1\n        mid = (l + r) // 2\n        if sorted_collection[mid] == item:\n            earlier = _helper(l, mid - 1)\n            return earlier if earlier != -1 else mid\n        if sorted_collection[mid] < item:\n            return _helper(mid + 1, r)\n        return _helper(l, mid - 1)\n\n    return _helper(left, right)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "binary_search_by_recursion([10, 5, 1], 5, 0, 2)",
        "expectedOutput": "ValueError",
        "testCode": "try:\n    binary_search_by_recursion([10, 5, 1], 5, 0, 2)\n    __judge_out__ = 'NO_ERROR'\nexcept ValueError:\n    __judge_out__ = 'ValueError'",
        "explanation": "Mảng giảm dần phải ném ValueError."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "binary_search_by_recursion([0, 5, 7, 10, 15], 5, 0, 4)",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(binary_search_by_recursion([0, 5, 7, 10, 15], 5, 0, 4))",
        "explanation": "Tìm thấy 5 ở chỉ số 1."
      },
      {
        "id": 3,
        "isSample": true,
        "input": "binary_search_by_recursion([1, 2, 4, 4, 4, 6, 7], 4, 0, 6)",
        "expectedOutput": "2",
        "testCode": "__judge_out__ = repr(binary_search_by_recursion([1, 2, 4, 4, 4, 6, 7], 4, 0, 6))",
        "explanation": "Phải trả về chỉ số trái nhất của 4 là 2."
      },
      {
        "id": 4,
        "isSample": false,
        "input": "binary_search_by_recursion([0, 5, 7, 10, 15], 0, 0, 4)",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(binary_search_by_recursion([0, 5, 7, 10, 15], 0, 0, 4))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "binary_search_by_recursion([0, 5, 7, 10, 15], 15, 0, 4)",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(binary_search_by_recursion([0, 5, 7, 10, 15], 15, 0, 4))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "binary_search_by_recursion([0, 5, 7, 10, 15], 6, 0, 4)",
        "expectedOutput": "-1",
        "testCode": "__judge_out__ = repr(binary_search_by_recursion([0, 5, 7, 10, 15], 6, 0, 4))"
      },
      {
        "id": 7,
        "isSample": false,
        "input": "binary_search_by_recursion([0, 5, 7, 10, 10, 10], 10, 0, 5)",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(binary_search_by_recursion([0, 5, 7, 10, 10, 10], 10, 0, 5))"
      },
      {
        "id": 8,
        "isSample": false,
        "input": "binary_search_by_recursion([0, 5, 7, 10, 15], 10)",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(binary_search_by_recursion([0, 5, 7, 10, 15], 10))"
      },
      {
        "id": 9,
        "isSample": false,
        "input": "binary_search_by_recursion([], 5)",
        "expectedOutput": "-1",
        "testCode": "__judge_out__ = repr(binary_search_by_recursion([], 5))"
      }
    ]
  },
  {
    "id": 9,
    "code": "BS09",
    "topic": "Tìm kiếm nhị phân cơ bản",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "exponential_search",
    "title": "[Binary Search]. Bài 9. Tìm kiếm lũy thừa (Exponential Search)",
    "description": "Cài đặt thuật toán **tìm kiếm lũy thừa (Exponential Search)** trên danh sách tăng dần `sorted_collection` để tìm `item`. Bắt đầu với `bound = 1`, nhân đôi `bound` liên tục khi `bound < len(sorted_collection)` và `sorted_collection[bound] < item`, sau đó tìm kiếm nhị phân trong đoạn `[bound // 2, min(bound, len(sorted_collection) - 1)]`. Trả về chỉ số trái nhất của `item`, hoặc `-1` nếu không có. Ném `ValueError` nếu mảng chưa sắp xếp tăng dần.",
    "inputFormat": "Hàm nhận `sorted_collection: list[int]` và `item: int`.",
    "outputFormat": "Trả về chỉ số đầu tiên của `item` hoặc `-1`; ném `ValueError` nếu mảng chưa tăng dần.",
    "examplesInline": [
      "Đầu vào: [0, 5, 7, 10, 15], 15 → Đầu ra: 4",
      "Đầu vào: [1, 2, 4, 4, 4, 6, 7], 4 → Đầu ra: 2",
      "Đầu vào: [4, 2, 8], 2 → Đầu ra: ValueError"
    ],
    "constraints": [
      "Độ phức tạp tìm kiếm $O(\\log I)$ với $I$ là vị trí của `item`.",
      "Ném `ValueError` nếu danh sách chưa sắp xếp tăng dần."
    ],
    "note": "Chú ý trường hợp mảng rỗng `[]` (trả về `-1` ngay) và trường hợp có phần tử trùng lặp (phải đảm bảo trả về chỉ số trái nhất trong đoạn tìm kiếm).",
    "hints": [
      "Kiểm tra mảng tăng dần; nếu `not sorted_collection` trả về `-1`.",
      "Đặt `bound = 1`; `while bound < len(sorted_collection) and sorted_collection[bound] < item: bound *= 2`.",
      "Tìm kiếm nhị phân (lower bound) trong đoạn `[bound // 2, min(bound, len(sorted_collection) - 1)]`."
    ],
    "starterPython": "def exponential_search(sorted_collection: list[int], item: int) -> int:\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Tìm Kiếm Nhị Phân chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def exponential_search(sorted_collection: list[int], item: int) -> int:\n    for i in range(len(sorted_collection) - 1):\n        if sorted_collection[i] > sorted_collection[i + 1]:\n            raise ValueError(\"sorted_collection must be sorted in ascending order\")\n    n = len(sorted_collection)\n    if n == 0:\n        return -1\n    bound = 1\n    while bound < n and sorted_collection[bound] < item:\n        bound *= 2\n    lo = bound // 2\n    hi = min(bound, n - 1)\n    ans = -1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if sorted_collection[mid] == item:\n            ans = mid\n            hi = mid - 1\n        elif sorted_collection[mid] < item:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return ans\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "exponential_search([4, 2, 8], 2)",
        "expectedOutput": "ValueError",
        "testCode": "try:\n    exponential_search([4, 2, 8], 2)\n    __judge_out__ = 'NO_ERROR'\nexcept ValueError:\n    __judge_out__ = 'ValueError'",
        "explanation": "Mảng chưa tăng dần phải ném ValueError."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "exponential_search([0, 5, 7, 10, 15], 15)",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(exponential_search([0, 5, 7, 10, 15], 15))",
        "explanation": "Tìm thấy 15 tại chỉ số 4."
      },
      {
        "id": 3,
        "isSample": true,
        "input": "exponential_search([1, 2, 4, 4, 4, 6, 7], 4)",
        "expectedOutput": "2",
        "testCode": "__judge_out__ = repr(exponential_search([1, 2, 4, 4, 4, 6, 7], 4))",
        "explanation": "Trả về vị trí trái nhất của 4 là 2."
      },
      {
        "id": 4,
        "isSample": false,
        "input": "exponential_search([0, 5, 7, 10, 15], 0)",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(exponential_search([0, 5, 7, 10, 15], 0))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "exponential_search([0, 5, 7, 10, 15], 5)",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(exponential_search([0, 5, 7, 10, 15], 5))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "exponential_search([0, 5, 7, 10, 15], 6)",
        "expectedOutput": "-1",
        "testCode": "__judge_out__ = repr(exponential_search([0, 5, 7, 10, 15], 6))"
      },
      {
        "id": 7,
        "isSample": false,
        "input": "exponential_search([], 5)",
        "expectedOutput": "-1",
        "testCode": "__judge_out__ = repr(exponential_search([], 5))"
      }
    ]
  },
  {
    "id": 10,
    "code": "BS10",
    "topic": "Ứng dụng Tìm kiếm nhị phân",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "search_insert_position",
    "title": "[Binary Search]. Bài 10. Vị trí chèn phần tử (Search Insert Position)",
    "description": "Cho danh sách số nguyên **phân biệt** đã sắp xếp tăng dần `nums` và số nguyên `target`. Hãy viết hàm `search_insert_position(nums, target) -> int` trả về chỉ số của `target` nếu tìm thấy, hoặc chỉ số mà `target` sẽ được chèn vào để giữ nguyên thứ tự tăng dần.",
    "inputFormat": "Hàm nhận `nums: list[int]` (tăng dần, các phần tử đôi một khác nhau) và `target: int`.",
    "outputFormat": "Trả về chỉ số nguyên `0 <= idx <= len(nums)`.",
    "examplesInline": [
      "Đầu vào: [1, 3, 5, 6], 5 → Đầu ra: 2",
      "Đầu vào: [1, 3, 5, 6], 2 → Đầu ra: 1",
      "Đầu vào: [1, 3, 5, 6], 7 → Đầu ra: 4"
    ],
    "constraints": [
      "Độ phức tạp thời gian $O(\\log n)$ bằng tìm kiếm nhị phân.",
      "Xử lý được cả danh sách rỗng và số âm."
    ],
    "note": "Đây chính là bài toán tìm `lower_bound` (phần tử đầu tiên `>= target`).",
    "hints": [
      "Đặt `lo, hi = 0, len(nums)`.",
      "Trong vòng `while lo < hi`, nếu `nums[mid] < target` thì `lo = mid + 1`, ngược lại `hi = mid`.",
      "Trả về `lo`."
    ],
    "starterPython": "def search_insert_position(nums: list[int], target: int) -> int:\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Tìm Kiếm Nhị Phân chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def search_insert_position(nums: list[int], target: int) -> int:\n    lo, hi = 0, len(nums)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if nums[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid\n    return lo\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "search_insert_position([1, 3, 5, 6], 5)",
        "expectedOutput": "2",
        "testCode": "__judge_out__ = repr(search_insert_position([1, 3, 5, 6], 5))",
        "explanation": "5 xuất hiện tại chỉ số 2."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "search_insert_position([1, 3, 5, 6], 2)",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(search_insert_position([1, 3, 5, 6], 2))",
        "explanation": "2 sẽ được chèn vào chỉ số 1."
      },
      {
        "id": 3,
        "isSample": true,
        "input": "search_insert_position([1, 3, 5, 6], 7)",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(search_insert_position([1, 3, 5, 6], 7))",
        "explanation": "7 lớn hơn tất cả nên chèn ở cuối (chỉ số 4)."
      },
      {
        "id": 4,
        "isSample": false,
        "input": "search_insert_position([1, 3, 5, 6], 0)",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(search_insert_position([1, 3, 5, 6], 0))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "search_insert_position([], 10)",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(search_insert_position([], 10))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "search_insert_position([-10, -3, 0, 4], -3)",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(search_insert_position([-10, -3, 0, 4], -3))"
      }
    ]
  },
  {
    "id": 11,
    "code": "BS11",
    "topic": "Ứng dụng Tìm kiếm nhị phân",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "my_sqrt",
    "title": "[Binary Search]. Bài 11. Căn bậc hai nguyên (Integer Square Root)",
    "description": "Cho số nguyên không âm `x`, hãy viết hàm `my_sqrt(x) -> int` tính và trả về phần nguyên của căn bậc hai $\\lfloor \\sqrt{x} \\rfloor$. Nếu `x < 0` phải ném ngoại lệ `ValueError`.",
    "inputFormat": "Hàm nhận số nguyên `x: int`.",
    "outputFormat": "Trả về số nguyên $\\lfloor \\sqrt{x} \\rfloor$; ném `ValueError` nếu `x < 0`.",
    "examplesInline": [
      "Đầu vào: 8 → Đầu ra: 2",
      "Đầu vào: 16 → Đầu ra: 4",
      "Đầu vào: -1 → Đầu ra: ValueError"
    ],
    "constraints": [
      "Sử dụng tìm kiếm nhị phân trong thời gian $O(\\log x)$.",
      "Không dùng `math.sqrt`, `math.isqrt` hay phép mũ `** 0.5`."
    ],
    "note": "Với `x < 2`, kết quả chính là `x`. Với `x >= 2`, tìm số nguyên lớn nhất `mid` trong `[1, x // 2]` thỏa `mid * mid <= x`.",
    "hints": [
      "Kiểm tra `if x < 0: raise ValueError(...)` và `if x < 2: return x`.",
      "Đặt `lo, hi, ans = 1, x // 2, 1`.",
      "Nếu `mid * mid <= x`, cập nhật `ans = mid` và `lo = mid + 1`; ngược lại `hi = mid - 1`."
    ],
    "starterPython": "def my_sqrt(x: int) -> int:\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Tìm Kiếm Nhị Phân chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def my_sqrt(x: int) -> int:\n    if x < 0:\n        raise ValueError(\"x must be non-negative\")\n    if x < 2:\n        return x\n    lo, hi = 1, x // 2\n    ans = 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        sq = mid * mid\n        if sq == x:\n            return mid\n        if sq < x:\n            ans = mid\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return ans\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "my_sqrt(-1)",
        "expectedOutput": "ValueError",
        "testCode": "try:\n    my_sqrt(-1)\n    __judge_out__ = 'NO_ERROR'\nexcept ValueError:\n    __judge_out__ = 'ValueError'",
        "explanation": "Số âm phải ném ValueError."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "my_sqrt(8)",
        "expectedOutput": "2",
        "testCode": "__judge_out__ = repr(my_sqrt(8))",
        "explanation": "Căn bậc hai của 8 là ~2.828 nên phần nguyên là 2."
      },
      {
        "id": 3,
        "isSample": true,
        "input": "my_sqrt(16)",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(my_sqrt(16))",
        "explanation": "4 * 4 = 16."
      },
      {
        "id": 4,
        "isSample": false,
        "input": "my_sqrt(0)",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(my_sqrt(0))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "my_sqrt(1)",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(my_sqrt(1))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "my_sqrt(4)",
        "expectedOutput": "2",
        "testCode": "__judge_out__ = repr(my_sqrt(4))"
      },
      {
        "id": 7,
        "isSample": false,
        "input": "my_sqrt(15)",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(my_sqrt(15))"
      },
      {
        "id": 8,
        "isSample": false,
        "input": "my_sqrt(2147395599)",
        "expectedOutput": "46339",
        "testCode": "__judge_out__ = repr(my_sqrt(2147395599))"
      }
    ]
  },
  {
    "id": 12,
    "code": "BS12",
    "topic": "Ứng dụng Tìm kiếm nhị phân",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "first_bad_version",
    "title": "[Binary Search]. Bài 12. Phiên bản lỗi đầu tiên (First Bad Version)",
    "description": "Bạn có `n` phiên bản đánh số từ `1` đến `n` và một hàm API `is_bad(version: int) -> bool` trả về `True` nếu phiên bản đó bị lỗi. Khi một phiên bản đã lỗi thì tất cả các phiên bản sau nó cũng lỗi. Hãy viết hàm `first_bad_version(n, is_bad) -> int` trả về phiên bản lỗi **đầu tiên**, hoặc `-1` nếu không có phiên bản nào lỗi.",
    "inputFormat": "Hàm nhận số nguyên `n: int` và hàm kiểm tra `is_bad(version) -> bool`.",
    "outputFormat": "Trả về số thứ tự phiên bản lỗi đầu tiên trong `1..n`, hoặc `-1` nếu không có.",
    "examplesInline": [
      "Đầu vào: n=5, is_bad=(v >= 4) → Đầu ra: 4",
      "Đầu vào: n=10, is_bad=(False) → Đầu ra: -1"
    ],
    "constraints": [
      "Số lần gọi `is_bad` phải đạt $O(\\log n)$ (với $n = 10^6$, tối đa $\\le 25$ lần gọi)."
    ],
    "note": "Dùng tìm kiếm nhị phân trên `[1, n]`: nếu `is_bad(mid)` đúng thì lưu `ans = mid` và tìm tiếp ở `[lo, mid - 1]`, ngược lại tìm ở `[mid + 1, hi]`.",
    "hints": [
      "Khởi tạo `lo, hi, ans = 1, n, -1`.",
      "Trong `while lo <= hi`: nếu `is_bad(mid)` là `True` thì `ans = mid; hi = mid - 1`, ngược lại `lo = mid + 1`.",
      "Trả về `ans`."
    ],
    "starterPython": "def first_bad_version(n: int, is_bad) -> int:\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Tìm Kiếm Nhị Phân chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def first_bad_version(n: int, is_bad) -> int:\n    lo, hi = 1, n\n    ans = -1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if is_bad(mid):\n            ans = mid\n            hi = mid - 1\n        else:\n            lo = mid + 1\n    return ans\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "first_bad_version(5, lambda v: v >= 4)",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(first_bad_version(5, lambda v: v >= 4))",
        "explanation": "Phiên bản 4 là bản lỗi đầu tiên."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "first_bad_version(10, lambda v: False)",
        "expectedOutput": "-1",
        "testCode": "__judge_out__ = repr(first_bad_version(10, lambda v: False))",
        "explanation": "Không có phiên bản nào lỗi nên trả về -1."
      },
      {
        "id": 3,
        "isSample": true,
        "input": "first_bad_version(1_000_000, checker_754321)  # <= 25 calls",
        "expectedOutput": "(754321, True)",
        "testCode": "cnt = [0]\ndef _chk(v):\n    cnt[0] += 1\n    return v >= 754321\nres = first_bad_version(1_000_000, _chk)\n__judge_out__ = repr((res, cnt[0] <= 25))",
        "explanation": "Kiểm tra kết quả 754321 và số lần gọi API <= 25 (đảm bảo O(log n))."
      },
      {
        "id": 4,
        "isSample": false,
        "input": "first_bad_version(1, lambda v: v >= 1)",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(first_bad_version(1, lambda v: v >= 1))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "first_bad_version(10, lambda v: v >= 1)",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(first_bad_version(10, lambda v: v >= 1))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "first_bad_version(10, lambda v: v >= 10)",
        "expectedOutput": "10",
        "testCode": "__judge_out__ = repr(first_bad_version(10, lambda v: v >= 10))"
      }
    ]
  },
  {
    "id": 13,
    "code": "BS13",
    "topic": "Ứng dụng Tìm kiếm nhị phân",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "next_greatest_letter",
    "title": "[Binary Search]. Bài 13. Ký tự nhỏ nhất lớn hơn Target",
    "description": "Cho danh sách không rỗng `letters` gồm các chữ cái thường đã sắp xếp không giảm và một ký tự `target`. Hãy viết hàm `next_greatest_letter(letters, target) -> str` trả về **ký tự nhỏ nhất** trong `letters` **lớn hơn hẳn** `target`. Nếu không tồn tại ký tự nào như vậy, quay vòng và trả về `letters[0]`.",
    "inputFormat": "Hàm nhận `letters: list[str]` (không rỗng, không giảm) và `target: str`.",
    "outputFormat": "Trả về 1 ký tự `str` thỏa mãn yêu cầu.",
    "examplesInline": [
      "Đầu vào: ['c', 'f', 'j'], 'a' → Đầu ra: 'c'",
      "Đầu vào: ['c', 'f', 'j'], 'c' → Đầu ra: 'f'",
      "Đầu vào: ['c', 'f', 'j'], 'j' → Đầu ra: 'c' (quay vòng)"
    ],
    "constraints": [
      "Sử dụng tìm kiếm nhị phân với độ phức tạp $O(\\log n)$.",
      "Xử lý đúng trường hợp có ký tự trùng lặp."
    ],
    "note": "Đây là bài toán `bisect_right` (upper bound): vị trí tìm được `idx` lấy theo `letters[idx % len(letters)]` sẽ tự động quay vòng về `letters[0]` khi `idx == len(letters)`!",
    "hints": [
      "Tìm `lo` nhỏ nhất sao cho `letters[lo] > target` trong `[0, len(letters))`.",
      "Trả về `letters[lo % len(letters)]`."
    ],
    "starterPython": "def next_greatest_letter(letters: list[str], target: str) -> str:\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Tìm Kiếm Nhị Phân chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def next_greatest_letter(letters: list[str], target: str) -> str:\n    lo, hi = 0, len(letters)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if letters[mid] <= target:\n            lo = mid + 1\n        else:\n            hi = mid\n    return letters[lo % len(letters)]\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "next_greatest_letter(['c', 'f', 'j'], 'a')",
        "expectedOutput": "'c'",
        "testCode": "__judge_out__ = repr(next_greatest_letter(['c', 'f', 'j'], 'a'))",
        "explanation": "'c' là ký tự nhỏ nhất > 'a'."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "next_greatest_letter(['c', 'f', 'j'], 'c')",
        "expectedOutput": "'f'",
        "testCode": "__judge_out__ = repr(next_greatest_letter(['c', 'f', 'j'], 'c'))",
        "explanation": "Cần lớn hơn hẳn 'c' nên chọn 'f'."
      },
      {
        "id": 3,
        "isSample": true,
        "input": "next_greatest_letter(['c', 'f', 'j'], 'j')",
        "expectedOutput": "'c'",
        "testCode": "__judge_out__ = repr(next_greatest_letter(['c', 'f', 'j'], 'j'))",
        "explanation": "Không có ký tự > 'j', quay vòng về letters[0] = 'c'."
      },
      {
        "id": 4,
        "isSample": false,
        "input": "next_greatest_letter(['c', 'f', 'j'], 'd')",
        "expectedOutput": "'f'",
        "testCode": "__judge_out__ = repr(next_greatest_letter(['c', 'f', 'j'], 'd'))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "next_greatest_letter(['x', 'x', 'y', 'y'], 'z')",
        "expectedOutput": "'x'",
        "testCode": "__judge_out__ = repr(next_greatest_letter(['x', 'x', 'y', 'y'], 'z'))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "next_greatest_letter(['e', 'e', 'e', 'n'], 'e')",
        "expectedOutput": "'n'",
        "testCode": "__judge_out__ = repr(next_greatest_letter(['e', 'e', 'e', 'n'], 'e'))"
      }
    ]
  },
  {
    "id": 14,
    "code": "BS14",
    "topic": "Ứng dụng Tìm kiếm nhị phân",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "count_occurrences",
    "title": "[Binary Search]. Bài 14. Đếm số lần xuất hiện trong mảng đã sắp xếp",
    "description": "Cho danh sách số nguyên đã sắp xếp tăng dần `nums` và số nguyên `target`. Hãy viết hàm `count_occurrences(nums, target) -> int` trả về **số lần xuất hiện** của `target` trong `nums`.",
    "inputFormat": "Hàm nhận `nums: list[int]` (đã sắp xếp tăng dần) và `target: int`.",
    "outputFormat": "Trả về số nguyên không âm là số lần `target` xuất hiện trong `nums`.",
    "examplesInline": [
      "Đầu vào: [1, 2, 2, 2, 3, 4], 2 → Đầu ra: 3",
      "Đầu vào: [1, 2, 2, 2, 3, 4], 5 → Đầu ra: 0"
    ],
    "constraints": [
      "Giải trong thời gian $O(\\log n)$ bằng tìm kiếm nhị phân.",
      "Không sử dụng `nums.count(target)` hay duyệt tuyến tính $O(n)$."
    ],
    "note": "Số lần xuất hiện của `target` chính bằng `upper_bound(nums, target) - lower_bound(nums, target)`.",
    "hints": [
      "Tìm `left` là vị trí đầu tiên `>= target`.",
      "Tìm `right` là vị trí đầu tiên `> target`.",
      "Trả về `right - left`."
    ],
    "starterPython": "def count_occurrences(nums: list[int], target: int) -> int:\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Tìm Kiếm Nhị Phân chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def count_occurrences(nums: list[int], target: int) -> int:\n    def _lower():\n        lo, hi = 0, len(nums)\n        while lo < hi:\n            mid = (lo + hi) // 2\n            if nums[mid] < target:\n                lo = mid + 1\n            else:\n                hi = mid\n        return lo\n\n    def _upper():\n        lo, hi = 0, len(nums)\n        while lo < hi:\n            mid = (lo + hi) // 2\n            if nums[mid] <= target:\n                lo = mid + 1\n            else:\n                hi = mid\n        return lo\n\n    return _upper() - _lower()\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "count_occurrences([1, 2, 2, 2, 3, 4], 2)",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(count_occurrences([1, 2, 2, 2, 3, 4], 2))",
        "explanation": "Số 2 xuất hiện 3 lần."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "count_occurrences([1, 2, 2, 2, 3, 4], 5)",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(count_occurrences([1, 2, 2, 2, 3, 4], 5))",
        "explanation": "Số 5 không có trong mảng."
      },
      {
        "id": 3,
        "isSample": true,
        "input": "count_occurrences([-5, -2, -2, 0, 3], -2)",
        "expectedOutput": "2",
        "testCode": "__judge_out__ = repr(count_occurrences([-5, -2, -2, 0, 3], -2))",
        "explanation": "Số -2 xuất hiện 2 lần."
      },
      {
        "id": 4,
        "isSample": false,
        "input": "count_occurrences([], 5)",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(count_occurrences([], 5))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "count_occurrences([7, 7, 7, 7], 7)",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(count_occurrences([7, 7, 7, 7], 7))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "count_occurrences([1, 3, 5, 7], 1)",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(count_occurrences([1, 3, 5, 7], 1))"
      }
    ]
  },
  {
    "id": 15,
    "code": "BS15",
    "topic": "Mảng xoay, Đỉnh & Ma trận",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "find_min_rotated",
    "title": "[Binary Search]. Bài 15. Giá trị nhỏ nhất trong mảng xoay (Rotated Array)",
    "description": "Một danh sách số nguyên **phân biệt** ban đầu được sắp xếp tăng dần rồi bị xoay vòng từ `1` đến `n` lần (ví dụ `[0, 1, 2, 4, 5, 6, 7]` xoay 4 lần thành `[4, 5, 6, 7, 0, 1, 2]`). Hãy viết hàm `find_min_rotated(nums) -> int` trả về **phần tử nhỏ nhất** của `nums`. Nếu `nums` rỗng, ném ngoại lệ `ValueError`.",
    "inputFormat": "Hàm nhận `nums: list[int]` gồm các số nguyên đôi một khác nhau.",
    "outputFormat": "Trả về giá trị nhỏ nhất trong `nums`; ném `ValueError` nếu `nums` rỗng.",
    "examplesInline": [
      "Đầu vào: [3, 4, 5, 1, 2] → Đầu ra: 1",
      "Đầu vào: [4, 5, 6, 7, 0, 1, 2] → Đầu ra: 0",
      "Đầu vào: [] → Đầu ra: ValueError"
    ],
    "constraints": [
      "Độ phức tạp thời gian $O(\\log n)$ bằng tìm kiếm nhị phân.",
      "Ném `ValueError` nếu danh sách đầu vào rỗng."
    ],
    "note": "So sánh `nums[mid]` với `nums[hi]`: nếu `nums[mid] > nums[hi]` thì điểm gãy (phần tử nhỏ nhất) chắc chắn nằm ở nửa phải `[mid + 1, hi]`, ngược lại nằm ở `[lo, mid]`.",
    "hints": [
      "Nếu `not nums`: `raise ValueError('Empty list')`.",
      "Đặt `lo, hi = 0, len(nums) - 1`.",
      "Trong `while lo < hi`: nếu `nums[mid] > nums[hi]` thì `lo = mid + 1`, ngược lại `hi = mid`. Trả về `nums[lo]`."
    ],
    "starterPython": "def find_min_rotated(nums: list[int]) -> int:\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Tìm Kiếm Nhị Phân chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def find_min_rotated(nums: list[int]) -> int:\n    if not nums:\n        raise ValueError(\"nums must not be empty\")\n    lo, hi = 0, len(nums) - 1\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if nums[mid] > nums[hi]:\n            lo = mid + 1\n        else:\n            hi = mid\n    return nums[lo]\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "find_min_rotated([])",
        "expectedOutput": "ValueError",
        "testCode": "try:\n    find_min_rotated([])\n    __judge_out__ = 'NO_ERROR'\nexcept ValueError:\n    __judge_out__ = 'ValueError'",
        "explanation": "Danh sách rỗng phải ném ValueError."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "find_min_rotated([3, 4, 5, 1, 2])",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(find_min_rotated([3, 4, 5, 1, 2]))",
        "explanation": "Phần tử nhỏ nhất là 1."
      },
      {
        "id": 3,
        "isSample": true,
        "input": "find_min_rotated([4, 5, 6, 7, 0, 1, 2])",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(find_min_rotated([4, 5, 6, 7, 0, 1, 2]))",
        "explanation": "Phần tử nhỏ nhất là 0."
      },
      {
        "id": 4,
        "isSample": false,
        "input": "find_min_rotated([11, 13, 15, 17])",
        "expectedOutput": "11",
        "testCode": "__judge_out__ = repr(find_min_rotated([11, 13, 15, 17]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "find_min_rotated([42])",
        "expectedOutput": "42",
        "testCode": "__judge_out__ = repr(find_min_rotated([42]))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "find_min_rotated([2, 1])",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(find_min_rotated([2, 1]))"
      }
    ]
  },
  {
    "id": 16,
    "code": "BS16",
    "topic": "Mảng xoay, Đỉnh & Ma trận",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "search_rotated",
    "title": "[Binary Search]. Bài 16. Tìm kiếm trong mảng xoay (Search in Rotated Array)",
    "description": "Cho danh sách số nguyên **phân biệt** đã sắp xếp tăng dần rồi bị xoay vòng `nums` và giá trị `target`. Hãy viết hàm `search_rotated(nums, target) -> int` trả về chỉ số của `target` trong `nums`, hoặc `-1` nếu không tồn tại.",
    "inputFormat": "Hàm nhận `nums: list[int]` (mảng xoay các số phân biệt) và `target: int`.",
    "outputFormat": "Trả về chỉ số của `target` hoặc `-1`.",
    "examplesInline": [
      "Đầu vào: [4, 5, 6, 7, 0, 1, 2], 0 → Đầu ra: 4",
      "Đầu vào: [4, 5, 6, 7, 0, 1, 2], 3 → Đầu ra: -1",
      "Đầu vào: [5, 1, 3], 3 → Đầu ra: 2"
    ],
    "constraints": [
      "Độ phức tạp thời gian $O(\\log n)$ bằng tìm kiếm nhị phân.",
      "Xử lý được cả mảng rỗng và mảng 1 phần tử."
    ],
    "note": "Tại mỗi bước chia đôi, ít nhất một trong hai nửa `[lo, mid]` hoặc `[mid, hi]` vẫn giữ nguyên thứ tự tăng dần. Xác định nửa đang tăng dần rồi kiểm tra xem `target` có nằm trong khoảng giá trị của nửa đó hay không.",
    "hints": [
      "Nếu `nums[lo] <= nums[mid]` thì nửa trái `[lo, mid]` đã sắp xếp: kiểm tra `nums[lo] <= target < nums[mid]` để thu hẹp `hi = mid - 1`, ngược lại `lo = mid + 1`.",
      "Ngược lại thì nửa phải `[mid, hi]` đã sắp xếp: kiểm tra `nums[mid] < target <= nums[hi]` để tăng `lo = mid + 1`, ngược lại `hi = mid - 1`."
    ],
    "starterPython": "def search_rotated(nums: list[int], target: int) -> int:\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Tìm Kiếm Nhị Phân chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def search_rotated(nums: list[int], target: int) -> int:\n    lo, hi = 0, len(nums) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if nums[mid] == target:\n            return mid\n        if nums[lo] <= nums[mid]:\n            if nums[lo] <= target < nums[mid]:\n                hi = mid - 1\n            else:\n                lo = mid + 1\n        else:\n            if nums[mid] < target <= nums[hi]:\n                lo = mid + 1\n            else:\n                hi = mid - 1\n    return -1\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "search_rotated([4, 5, 6, 7, 0, 1, 2], 0)",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(search_rotated([4, 5, 6, 7, 0, 1, 2], 0))",
        "explanation": "0 nằm tại chỉ số 4."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "search_rotated([4, 5, 6, 7, 0, 1, 2], 3)",
        "expectedOutput": "-1",
        "testCode": "__judge_out__ = repr(search_rotated([4, 5, 6, 7, 0, 1, 2], 3))",
        "explanation": "3 không có trong mảng."
      },
      {
        "id": 3,
        "isSample": true,
        "input": "search_rotated([5, 1, 3], 3)",
        "expectedOutput": "2",
        "testCode": "__judge_out__ = repr(search_rotated([5, 1, 3], 3))",
        "explanation": "3 nằm ở nửa phải đã sắp xếp [1, 3] tại chỉ số 2."
      },
      {
        "id": 4,
        "isSample": false,
        "input": "search_rotated([4, 5, 6, 7, 0, 1, 2], 4)",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(search_rotated([4, 5, 6, 7, 0, 1, 2], 4))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "search_rotated([1], 0)",
        "expectedOutput": "-1",
        "testCode": "__judge_out__ = repr(search_rotated([1], 0))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "search_rotated([1], 1)",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(search_rotated([1], 1))"
      },
      {
        "id": 7,
        "isSample": false,
        "input": "search_rotated([], 5)",
        "expectedOutput": "-1",
        "testCode": "__judge_out__ = repr(search_rotated([], 5))"
      }
    ]
  },
  {
    "id": 17,
    "code": "BS17",
    "topic": "Mảng xoay, Đỉnh & Ma trận",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "find_peak_element",
    "title": "[Binary Search]. Bài 17. Tìm phần tử đỉnh (Find Peak Element)",
    "description": "Một **phần tử đỉnh (peak element)** trong danh sách không rỗng `nums` là phần tử lớn hơn hẳn các phần tử kề nó (quy ước `nums[-1] = nums[n] = -∞`, và mọi cặp phần tử kề nhau đều khác nhau `nums[i] != nums[i + 1]`). Hãy viết hàm `find_peak_element(nums) -> int` trả về chỉ số của **một phần tử đỉnh bất kỳ**.",
    "inputFormat": "Hàm nhận `nums: list[int]` (không rỗng, hai phần tử kề nhau luôn khác nhau).",
    "outputFormat": "Trả về chỉ số `idx` hợp lệ (`0 <= idx < len(nums)`) là một phần tử đỉnh.",
    "examplesInline": [
      "Đầu vào: [1, 2, 3, 1] → Đầu ra: 2",
      "Đầu vào: [1, 2, 1, 3, 5, 6, 4] → Đầu ra: 1 hoặc 5 (đều hợp lệ)"
    ],
    "constraints": [
      "Độ phức tạp thời gian $O(\\log n)$ bằng tìm kiếm nhị phân."
    ],
    "note": "Nếu `nums[mid] < nums[mid + 1]`, dốc đang đi lên về bên phải nên chắc chắn tồn tại ít nhất một đỉnh ở nửa phải `[mid + 1, hi]`; ngược lại tồn tại đỉnh ở `[lo, mid]`.",
    "hints": [
      "Đặt `lo, hi = 0, len(nums) - 1`.",
      "Trong `while lo < hi`: tính `mid = (lo + hi) // 2`.",
      "Nếu `nums[mid] < nums[mid + 1]`: `lo = mid + 1`; ngược lại: `hi = mid`. Trả về `lo`."
    ],
    "starterPython": "def find_peak_element(nums: list[int]) -> int:\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Tìm Kiếm Nhị Phân chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def find_peak_element(nums: list[int]) -> int:\n    lo, hi = 0, len(nums) - 1\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if nums[mid] < nums[mid + 1]:\n            lo = mid + 1\n        else:\n            hi = mid\n    return lo\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "find_peak_element([1, 2, 3, 1])",
        "expectedOutput": "2",
        "testCode": "__judge_out__ = repr(find_peak_element([1, 2, 3, 1]))",
        "explanation": "nums[2] = 3 > 2 và > 1."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "is_peak([1, 2, 1, 3, 5, 6, 4], find_peak_element([1, 2, 1, 3, 5, 6, 4]))",
        "expectedOutput": "True",
        "testCode": "nums = [1, 2, 1, 3, 5, 6, 4]\nidx = find_peak_element(nums)\nok = (0 <= idx < len(nums)) and (idx == 0 or nums[idx] > nums[idx - 1]) and (idx == len(nums) - 1 or nums[idx] > nums[idx + 1])\n__judge_out__ = repr(ok)",
        "explanation": "Chỉ số 1 (giá trị 2) hoặc chỉ số 5 (giá trị 6) đều là đỉnh hợp lệ."
      },
      {
        "id": 3,
        "isSample": true,
        "input": "find_peak_element([5, 4, 3, 2, 1])",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(find_peak_element([5, 4, 3, 2, 1]))",
        "explanation": "Dãy giảm dần có đỉnh duy nhất tại chỉ số 0."
      },
      {
        "id": 4,
        "isSample": false,
        "input": "find_peak_element([10])",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(find_peak_element([10]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "find_peak_element([1, 2, 3, 4, 5])",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(find_peak_element([1, 2, 3, 4, 5]))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "is_peak([1, 3, 2, 4, 1], find_peak_element([1, 3, 2, 4, 1]))",
        "expectedOutput": "True",
        "testCode": "nums = [1, 3, 2, 4, 1]\nidx = find_peak_element(nums)\nok = (0 <= idx < len(nums)) and (idx == 0 or nums[idx] > nums[idx - 1]) and (idx == len(nums) - 1 or nums[idx] > nums[idx + 1])\n__judge_out__ = repr(ok)"
      }
    ]
  },
  {
    "id": 18,
    "code": "BS18",
    "topic": "Mảng xoay, Đỉnh & Ma trận",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "search_matrix",
    "title": "[Binary Search]. Bài 18. Tìm kiếm trong ma trận 2D đã sắp xếp",
    "description": "Cho ma trận số nguyên kích thước $m \\times n$ thỏa mãn: mỗi hàng được sắp xếp tăng dần, và phần tử đầu tiên của mỗi hàng lớn hơn phần tử cuối cùng của hàng ngay trước đó. Hãy viết hàm `search_matrix(matrix, target) -> bool` trả về `True` nếu `target` có trong `matrix`, ngược lại trả về `False`.",
    "inputFormat": "Hàm nhận `matrix: list[list[int]]` và `target: int`.",
    "outputFormat": "Trả về `bool` (`True` hoặc `False`).",
    "examplesInline": [
      "Đầu vào: [[1,3,5,7],[10,11,16,20],[23,30,34,60]], 3 → Đầu ra: True",
      "Đầu vào: [[1,3,5,7],[10,11,16,20],[23,30,34,60]], 13 → Đầu ra: False"
    ],
    "constraints": [
      "Độ phức tạp thời gian $O(\\log(m \\cdot n))$ bằng tìm kiếm nhị phân.",
      "Xử lý an toàn các trường hợp rỗng `[]` và `[[]]`."
    ],
    "note": "Có thể coi ma trận $m \\times n$ như một mảng 1 chiều tăng dần độ dài $m \\cdot n$, với chỉ số `mid` ánh xạ sang `(row, col) = divmod(mid, n)`.",
    "hints": [
      "Nếu `not matrix or not matrix[0]`: trả về `False`.",
      "Đặt `m, n = len(matrix), len(matrix[0])` và tìm kiếm nhị phân trên `lo = 0`, `hi = m * n - 1`.",
      "Lấy `val = matrix[mid // n][mid % n]` rồi so sánh với `target`."
    ],
    "starterPython": "def search_matrix(matrix: list[list[int]], target: int) -> bool:\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Tìm Kiếm Nhị Phân chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def search_matrix(matrix: list[list[int]], target: int) -> bool:\n    if not matrix or not matrix[0]:\n        return False\n    m, n = len(matrix), len(matrix[0])\n    lo, hi = 0, m * n - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        val = matrix[mid // n][mid % n]\n        if val == target:\n            return True\n        if val < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return False\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "search_matrix([[1,3,5,7],[10,11,16,20],[23,30,34,60]], 3)",
        "expectedOutput": "True",
        "testCode": "mat = [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]]\n__judge_out__ = repr(search_matrix(mat, 3))",
        "explanation": "3 nằm ở hàng 0, cột 1."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "search_matrix([[1,3,5,7],[10,11,16,20],[23,30,34,60]], 13)",
        "expectedOutput": "False",
        "testCode": "mat = [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]]\n__judge_out__ = repr(search_matrix(mat, 13))",
        "explanation": "13 không tồn tại trong ma trận."
      },
      {
        "id": 3,
        "isSample": true,
        "input": "search_matrix([[]], 5)",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(search_matrix([[]], 5))",
        "explanation": "Ma trận có hàng rỗng trả về False."
      },
      {
        "id": 4,
        "isSample": false,
        "input": "search_matrix([[1,3,5,7],[10,11,16,20],[23,30,34,60]], 60)",
        "expectedOutput": "True",
        "testCode": "mat = [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]]\n__judge_out__ = repr(search_matrix(mat, 60))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "search_matrix([[1,3,5,7],[10,11,16,20],[23,30,34,60]], 1)",
        "expectedOutput": "True",
        "testCode": "mat = [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]]\n__judge_out__ = repr(search_matrix(mat, 1))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "search_matrix([], 5)",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(search_matrix([], 5))"
      },
      {
        "id": 7,
        "isSample": false,
        "input": "search_matrix([[5]], 5)",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(search_matrix([[5]], 5))"
      }
    ]
  },
  {
    "id": 19,
    "code": "BS19",
    "topic": "Binary Search trên Đáp án",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "min_eating_speed",
    "title": "[Binary Search]. Bài 19. Koko ăn chuối (Koko Eating Bananas)",
    "description": "Có `n` nải chuối, nải thứ `i` có `piles[i]` quả chuối. Bảo vệ sẽ quay lại sau `h` giờ (`h >= len(piles)`). Mỗi giờ, Koko chọn một nải và ăn `k` quả (nếu nải có ít hơn `k` quả, Koko ăn hết nải đó và không ăn thêm trong giờ đó). Hãy viết hàm `min_eating_speed(piles, h) -> int` tìm **tốc độ ăn nguyên dương nhỏ nhất `k`** sao cho Koko ăn hết toàn bộ chuối trong tối đa `h` giờ.",
    "inputFormat": "Hàm nhận `piles: list[int]` và số nguyên `h: int` (`h >= len(piles)`).",
    "outputFormat": "Trả về tốc độ nguyên dương nhỏ nhất `k`.",
    "examplesInline": [
      "Đầu vào: [3, 6, 7, 11], h=8 → Đầu ra: 4",
      "Đầu vào: [30, 11, 23, 4, 20], h=5 → Đầu ra: 30",
      "Đầu vào: [30, 11, 23, 4, 20], h=6 → Đầu ra: 23"
    ],
    "constraints": [
      "Sử dụng tìm kiếm nhị phân trên không gian đáp án `[1, max(piles)]`."
    ],
    "note": "Với tốc độ `k`, số giờ cần để ăn hết một nải `p` quả là $\\lceil p / k \\rceil = (p + k - 1) // k$. Hàm kiểm tra tổng số giờ $\\le h$ có tính đơn điệu theo `k`.",
    "hints": [
      "Đặt `lo, hi = 1, max(piles)`.",
      "Tính `hours = sum((p + mid - 1) // mid for p in piles)`.",
      "Nếu `hours <= h`: `hi = mid`; ngược lại: `lo = mid + 1`. Trả về `lo`."
    ],
    "starterPython": "def min_eating_speed(piles: list[int], h: int) -> int:\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Tìm Kiếm Nhị Phân chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def min_eating_speed(piles: list[int], h: int) -> int:\n    lo, hi = 1, max(piles)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        hours = sum((p + mid - 1) // mid for p in piles)\n        if hours <= h:\n            hi = mid\n        else:\n            lo = mid + 1\n    return lo\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "min_eating_speed([3, 6, 7, 11], 8)",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(min_eating_speed([3, 6, 7, 11], 8))",
        "explanation": "Với k=4: 1 + 2 + 2 + 3 = 8 giờ."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "min_eating_speed([30, 11, 23, 4, 20], 5)",
        "expectedOutput": "30",
        "testCode": "__judge_out__ = repr(min_eating_speed([30, 11, 23, 4, 20], 5))",
        "explanation": "Chỉ có 5 giờ cho 5 nải nên k phải >= max(piles) = 30."
      },
      {
        "id": 3,
        "isSample": true,
        "input": "min_eating_speed([30, 11, 23, 4, 20], 6)",
        "expectedOutput": "23",
        "testCode": "__judge_out__ = repr(min_eating_speed([30, 11, 23, 4, 20], 6))",
        "explanation": "Với k=23: 2 + 1 + 1 + 1 + 1 = 6 giờ."
      },
      {
        "id": 4,
        "isSample": false,
        "input": "min_eating_speed([1, 1, 1, 1], 4)",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(min_eating_speed([1, 1, 1, 1], 4))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "min_eating_speed([100], 10)",
        "expectedOutput": "10",
        "testCode": "__judge_out__ = repr(min_eating_speed([100], 10))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "min_eating_speed([100], 9)",
        "expectedOutput": "12",
        "testCode": "__judge_out__ = repr(min_eating_speed([100], 9))"
      }
    ]
  },
  {
    "id": 20,
    "code": "BS20",
    "topic": "Binary Search trên Đáp án",
    "difficulty": "Khó",
    "judgeMode": "function",
    "functionName": "ship_within_days",
    "title": "[Binary Search]. Bài 20. Sức chứa tàu vận chuyển trong D ngày",
    "description": "Một băng chuyền chứa các kiện hàng có khối lượng `weights[i]` phải được vận chuyển **theo đúng thứ tự** trong tối đa `days` ngày. Mỗi ngày tàu xếp các kiện hàng liên tiếp sao cho tổng khối lượng không vượt quá sức chứa tối đa của tàu. Hãy viết hàm `ship_within_days(weights, days) -> int` trả về **sức chứa nhỏ nhất** của tàu để chuyển hết hàng trong `days` ngày.",
    "inputFormat": "Hàm nhận `weights: list[int]` và số nguyên `days: int`.",
    "outputFormat": "Trả về sức chứa nguyên dương nhỏ nhất của tàu.",
    "examplesInline": [
      "Đầu vào: [1,2,3,4,5,6,7,8,9,10], days=5 → Đầu ra: 15",
      "Đầu vào: [3,2,2,4,1,4], days=3 → Đầu ra: 6",
      "Đầu vào: [1,2,3,1,1], days=4 → Đầu ra: 3"
    ],
    "constraints": [
      "Sử dụng tìm kiếm nhị phân trên không gian đáp án `[max(weights), sum(weights)]`."
    ],
    "note": "Cận dưới bắt buộc là `max(weights)` vì không thể tách lẻ một kiện hàng; cận trên là `sum(weights)` khi chở hết trong 1 ngày.",
    "hints": [
      "Đặt `lo, hi = max(weights), sum(weights)`.",
      "Viết hàm tham lam đếm số ngày cần thiết với sức chứa `cap`: duyệt từng kiện, nếu `cur + w > cap` thì tăng số ngày và reset `cur = w`.",
      "Nếu số ngày cần `<= days` thì `hi = mid`, ngược lại `lo = mid + 1`."
    ],
    "starterPython": "def ship_within_days(weights: list[int], days: int) -> int:\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Tìm Kiếm Nhị Phân chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def ship_within_days(weights: list[int], days: int) -> int:\n    lo, hi = max(weights), sum(weights)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        needed = 1\n        cur = 0\n        for w in weights:\n            if cur + w > mid:\n                needed += 1\n                cur = w\n            else:\n                cur += w\n        if needed <= days:\n            hi = mid\n        else:\n            lo = mid + 1\n    return lo\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "ship_within_days([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5)",
        "expectedOutput": "15",
        "testCode": "__judge_out__ = repr(ship_within_days([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5))",
        "explanation": "Chia 5 ngày: [1..5], [6,7], [8], [9], [10] với sức chứa 15."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "ship_within_days([3, 2, 2, 4, 1, 4], 3)",
        "expectedOutput": "6",
        "testCode": "__judge_out__ = repr(ship_within_days([3, 2, 2, 4, 1, 4], 3))",
        "explanation": "Chia 3 ngày: [3,2], [2,4], [1,4] với sức chứa 6."
      },
      {
        "id": 3,
        "isSample": true,
        "input": "ship_within_days([1, 2, 3, 1, 1], 4)",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(ship_within_days([1, 2, 3, 1, 1], 4))",
        "explanation": "Chia 4 ngày: [1,2], [3], [1], [1] (hoặc [1,1]) với sức chứa 3."
      },
      {
        "id": 4,
        "isSample": false,
        "input": "ship_within_days([10], 1)",
        "expectedOutput": "10",
        "testCode": "__judge_out__ = repr(ship_within_days([10], 1))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "ship_within_days([5, 5, 5, 5], 4)",
        "expectedOutput": "5",
        "testCode": "__judge_out__ = repr(ship_within_days([5, 5, 5, 5], 4))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "ship_within_days([5, 5, 5, 5], 1)",
        "expectedOutput": "20",
        "testCode": "__judge_out__ = repr(ship_within_days([5, 5, 5, 5], 1))"
      }
    ]
  },
  {
    "id": 21,
    "code": "BS21",
    "topic": "Binary Search trên Đáp án",
    "difficulty": "Khó",
    "judgeMode": "function",
    "functionName": "max_min_distance",
    "title": "[Binary Search]. Bài 21. Xếp bò vào chuồng (Aggressive Cows)",
    "description": "Cho danh sách tọa độ các chuồng `stalls` (chưa chắc đã sắp xếp) và số lượng bò `cows` (`2 <= cows <= len(stalls)`). Hãy xếp tất cả `cows` con bò vào các chuồng khác nhau sao cho **khoảng cách nhỏ nhất giữa hai con bò bất kỳ là lớn nhất có thể**. Viết hàm `max_min_distance(stalls, cows) -> int` trả về khoảng cách tối ưu đó.",
    "inputFormat": "Hàm nhận `stalls: list[int]` và `cows: int` (`2 <= cows <= len(stalls)`).",
    "outputFormat": "Trả về giá trị lớn nhất có thể của khoảng cách nhỏ nhất giữa 2 con bò.",
    "examplesInline": [
      "Đầu vào: [1, 2, 8, 4, 9], cows=3 → Đầu ra: 3",
      "Đầu vào: [5, 4, 3, 2, 1, 1000000000], cows=2 → Đầu ra: 999999999"
    ],
    "constraints": [
      "Sắp xếp `stalls`, sau đó tìm kiếm nhị phân trên khoảng cách `[0, stalls[-1] - stalls[0]]` kết hợp kiểm tra tham lam."
    ],
    "note": "Bài toán tìm **giá trị lớn nhất** thỏa mãn điều kiện khả thi: khi `can_place(mid)` đúng thì lưu `ans = mid` và thử tăng `lo = mid + 1`.",
    "hints": [
      "Sắp xếp tạo bản sao `pos = sorted(stalls)`.",
      "Kiểm tra tham lam với khoảng cách `dist`: đặt con đầu tiên tại `pos[0]`, mỗi khi `p - last >= dist` thì đặt thêm 1 con và cập nhật `last = p`.",
      "Nếu xếp được `>= cows` con thì lưu `ans = mid`, `lo = mid + 1`; ngược lại `hi = mid - 1`."
    ],
    "starterPython": "def max_min_distance(stalls: list[int], cows: int) -> int:\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Tìm Kiếm Nhị Phân chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def max_min_distance(stalls: list[int], cows: int) -> int:\n    pos = sorted(stalls)\n    lo, hi = 0, pos[-1] - pos[0]\n    ans = 0\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        placed = 1\n        last = pos[0]\n        for p in pos[1:]:\n            if p - last >= mid:\n                placed += 1\n                last = p\n                if placed >= cows:\n                    break\n        if placed >= cows:\n            ans = mid\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return ans\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "max_min_distance([1, 2, 8, 4, 9], 3)",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(max_min_distance([1, 2, 8, 4, 9], 3))",
        "explanation": "Đặt bò tại các chuồng 1, 4, 8 (hoặc 1, 4, 9) → khoảng cách nhỏ nhất là 3."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "max_min_distance([5, 4, 3, 2, 1, 1000000000], 2)",
        "expectedOutput": "999999999",
        "testCode": "__judge_out__ = repr(max_min_distance([5, 4, 3, 2, 1, 1000000000], 2))",
        "explanation": "Đặt 2 con ở hai đầu mút 1 và 1000000000."
      },
      {
        "id": 3,
        "isSample": true,
        "input": "max_min_distance([0, 3, 4, 7, 10, 9], 4)",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(max_min_distance([0, 3, 4, 7, 10, 9], 4))",
        "explanation": "Đặt tại 0, 3, 7, 10 → khoảng cách nhỏ nhất là 3."
      },
      {
        "id": 4,
        "isSample": false,
        "input": "max_min_distance([1, 2, 3, 4, 7], 3)",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(max_min_distance([1, 2, 3, 4, 7], 3))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "max_min_distance([10, 20, 30, 40], 4)",
        "expectedOutput": "10",
        "testCode": "__judge_out__ = repr(max_min_distance([10, 20, 30, 40], 4))"
      }
    ]
  },
  {
    "id": 22,
    "code": "BS22",
    "topic": "Binary Search trên Đáp án",
    "difficulty": "Khó",
    "judgeMode": "function",
    "functionName": "split_array_largest_sum",
    "title": "[Binary Search]. Bài 22. Chia mảng sao cho tổng lớn nhất nhỏ nhất",
    "description": "Cho danh sách không rỗng `nums` gồm các số nguyên không âm và số nguyên `k` (`1 <= k <= len(nums)`). Hãy chia `nums` thành đúng `k` mảng con **liên tiếp** không rỗng sao cho **tổng lớn nhất** trong các mảng con là **nhỏ nhất có thể**. Viết hàm `split_array_largest_sum(nums, k) -> int` trả về giá trị tổng lớn nhất nhỏ nhất đó.",
    "inputFormat": "Hàm nhận `nums: list[int]` (số nguyên không âm, không rỗng) và `k: int`.",
    "outputFormat": "Trả về giá trị nhỏ nhất có thể của tổng mảng con lớn nhất.",
    "examplesInline": [
      "Đầu vào: [7, 2, 5, 10, 8], k=2 → Đầu ra: 18",
      "Đầu vào: [1, 2, 3, 4, 5], k=2 → Đầu ra: 9",
      "Đầu vào: [0, 0, 0], k=2 → Đầu ra: 0"
    ],
    "constraints": [
      "Sử dụng tìm kiếm nhị phân trên `[max(nums), sum(nums)]` với độ phức tạp $O(n \\log(\\text{sum}))$."
    ],
    "note": "Cấu trúc bài toán tương đồng với Bài 20 (Capacity to Ship Packages): kiểm tra xem với giới hạn tổng `mid` cho mỗi đoạn, ta cần tối thiểu bao nhiêu đoạn liên tiếp.",
    "hints": [
      "Đặt `lo, hi = max(nums), sum(nums)`.",
      "Đếm số mảng con cần thiết `parts` sao cho mỗi mảng con có tổng `<= mid`.",
      "Nếu `parts <= k` thì `hi = mid`, ngược lại `lo = mid + 1`. Trả về `lo`."
    ],
    "starterPython": "def split_array_largest_sum(nums: list[int], k: int) -> int:\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Tìm Kiếm Nhị Phân chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def split_array_largest_sum(nums: list[int], k: int) -> int:\n    lo, hi = max(nums), sum(nums)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        parts = 1\n        cur = 0\n        for x in nums:\n            if cur + x > mid:\n                parts += 1\n                cur = x\n            else:\n                cur += x\n        if parts <= k:\n            hi = mid\n        else:\n            lo = mid + 1\n    return lo\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "split_array_largest_sum([7, 2, 5, 10, 8], 2)",
        "expectedOutput": "18",
        "testCode": "__judge_out__ = repr(split_array_largest_sum([7, 2, 5, 10, 8], 2))",
        "explanation": "Chia thành [7, 2, 5] (tổng 14) và [10, 8] (tổng 18) → tối ưu là 18."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "split_array_largest_sum([1, 2, 3, 4, 5], 2)",
        "expectedOutput": "9",
        "testCode": "__judge_out__ = repr(split_array_largest_sum([1, 2, 3, 4, 5], 2))",
        "explanation": "Chia thành [1, 2, 3] (tổng 6) và [4, 5] (tổng 9)."
      },
      {
        "id": 3,
        "isSample": true,
        "input": "split_array_largest_sum([0, 0, 0], 2)",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(split_array_largest_sum([0, 0, 0], 2))",
        "explanation": "Mọi phần tử bằng 0 nên tổng lớn nhất là 0."
      },
      {
        "id": 4,
        "isSample": false,
        "input": "split_array_largest_sum([1, 4, 4], 3)",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(split_array_largest_sum([1, 4, 4], 3))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "split_array_largest_sum([10, 20, 30], 1)",
        "expectedOutput": "60",
        "testCode": "__judge_out__ = repr(split_array_largest_sum([10, 20, 30], 1))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "split_array_largest_sum([2, 3, 1, 2, 4, 3], 5)",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(split_array_largest_sum([2, 3, 1, 2, 4, 3], 5))"
      }
    ]
  },
  {
    "id": 23,
    "code": "BS23",
    "topic": "Nâng cao (Ma trận & Trung vị)",
    "difficulty": "Khó",
    "judgeMode": "function",
    "functionName": "kth_smallest_matrix",
    "title": "[Binary Search]. Bài 23. Phần tử nhỏ thứ K trong ma trận sắp xếp",
    "description": "Cho ma trận vuông $n \\times n$ trong đó **mỗi hàng** và **mỗi cột** đều được sắp xếp tăng dần. Hãy viết hàm `kth_smallest_matrix(matrix, k) -> int` trả về phần tử nhỏ thứ `k` (tính cả các phần tử trùng lặp, `1 <= k <= n * n`).",
    "inputFormat": "Hàm nhận `matrix: list[list[int]]` ($n \\times n$) và `k: int` (`1 <= k <= n * n`).",
    "outputFormat": "Trả về giá trị phần tử nhỏ thứ `k` trong ma trận.",
    "examplesInline": [
      "Đầu vào: [[1,5,9],[10,11,13],[12,13,15]], k=8 → Đầu ra: 13",
      "Đầu vào: [[1,2],[1,3]], k=2 → Đầu ra: 1"
    ],
    "constraints": [
      "Tìm kiếm nhị phân trên miền giá trị `[matrix[0][0], matrix[-1][-1]]` và đếm số phần tử `<= mid` trong $O(n)$ mỗi bước."
    ],
    "note": "Để đếm số phần tử `<= mid` trong $O(n)$, bắt đầu từ góc dưới-trái `(row = n - 1, col = 0)`: nếu `matrix[row][col] <= mid` thì cả cột `0..row` đều `<= mid` nên cộng `row + 1` và sang phải `col += 1`, ngược lại đi lên `row -= 1`.",
    "hints": [
      "Đặt `lo, hi = matrix[0][0], matrix[-1][-1]`.",
      "Đếm `cnt` = số phần tử `<= mid` bằng kỹ thuật 2 con trỏ đi từ góc dưới-trái trong $O(n)$.",
      "Nếu `cnt < k`: `lo = mid + 1`; ngược lại: `hi = mid`. Khi kết thúc, `lo` chắc chắn là một phần tử có trong ma trận."
    ],
    "starterPython": "def kth_smallest_matrix(matrix: list[list[int]], k: int) -> int:\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Tìm Kiếm Nhị Phân chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def kth_smallest_matrix(matrix: list[list[int]], k: int) -> int:\n    n = len(matrix)\n    lo, hi = matrix[0][0], matrix[-1][-1]\n    while lo < hi:\n        mid = (lo + hi) // 2\n        cnt = 0\n        r, c = n - 1, 0\n        while r >= 0 and c < n:\n            if matrix[r][c] <= mid:\n                cnt += r + 1\n                c += 1\n            else:\n                r -= 1\n        if cnt < k:\n            lo = mid + 1\n        else:\n            hi = mid\n    return lo\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "kth_smallest_matrix([[1, 5, 9], [10, 11, 13], [12, 13, 15]], 8)",
        "expectedOutput": "13",
        "testCode": "__judge_out__ = repr(kth_smallest_matrix([[1, 5, 9], [10, 11, 13], [12, 13, 15]], 8))",
        "explanation": "Dãy sắp xếp: [1, 5, 9, 10, 11, 12, 13, 13, 15] → phần tử thứ 8 là 13."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "kth_smallest_matrix([[1, 2], [1, 3]], 2)",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(kth_smallest_matrix([[1, 2], [1, 3]], 2))",
        "explanation": "Dãy sắp xếp: [1, 1, 2, 3] → phần tử nhỏ thứ 2 là 1."
      },
      {
        "id": 3,
        "isSample": true,
        "input": "kth_smallest_matrix([[-5]], 1)",
        "expectedOutput": "-5",
        "testCode": "__judge_out__ = repr(kth_smallest_matrix([[-5]], 1))",
        "explanation": "Ma trận 1x1 trả về -5."
      },
      {
        "id": 4,
        "isSample": false,
        "input": "kth_smallest_matrix([[1, 2], [1, 3]], 3)",
        "expectedOutput": "2",
        "testCode": "__judge_out__ = repr(kth_smallest_matrix([[1, 2], [1, 3]], 3))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "kth_smallest_matrix([[1, 3, 5], [6, 7, 12], [11, 14, 14]], 6)",
        "expectedOutput": "11",
        "testCode": "__judge_out__ = repr(kth_smallest_matrix([[1, 3, 5], [6, 7, 12], [11, 14, 14]], 6))"
      }
    ]
  },
  {
    "id": 24,
    "code": "BS24",
    "topic": "Nâng cao (Ma trận & Trung vị)",
    "difficulty": "Khó",
    "judgeMode": "function",
    "functionName": "find_median_sorted_arrays",
    "title": "[Binary Search]. Bài 24. Trung vị của hai mảng đã sắp xếp",
    "description": "Cho hai danh sách số nguyên đã sắp xếp tăng dần `nums1` và `nums2` (không đồng thời rỗng). Hãy viết hàm `find_median_sorted_arrays(nums1, nums2) -> float` trả về **trung vị (median)** của mảng gộp hai danh sách trên dưới dạng số thực `float`.",
    "inputFormat": "Hàm nhận `nums1: list[int]` và `nums2: list[int]` (không đồng thời rỗng).",
    "outputFormat": "Trả về giá trị trung vị kiểu `float`.",
    "examplesInline": [
      "Đầu vào: [1, 3], [2] → Đầu ra: 2.0",
      "Đầu vào: [1, 2], [3, 4] → Đầu ra: 2.5",
      "Đầu vào: [], [1] → Đầu ra: 1.0"
    ],
    "constraints": [
      "Đạt độ phức tạp thời gian $O(\\log(\\min(m, n)))$ bằng tìm kiếm nhị phân trên vị trí phân hoạch (partition).",
      "Giá trị trả về phải là kiểu `float`."
    ],
    "note": "Luôn hoán đổi để `nums1` là mảng ngắn hơn (`len(nums1) <= len(nums2)`). Chọn điểm cắt `i` trên `nums1` và `j = (m + n + 1) // 2 - i` trên `nums2` sao cho mọi phần tử nửa trái $\\le$ mọi phần tử nửa phải.",
    "hints": [
      "Nếu `len(nums1) > len(nums2)`, hoán đổi `nums1, nums2 = nums2, nums1`.",
      "Tìm kiếm nhị phân `i` trong `[0, m]`, đặt `j = (m + n + 1) // 2 - i`.",
      "So sánh `left1 = nums1[i-1]` (hoặc `-inf`), `right1 = nums1[i]` (hoặc `+inf`), tương tự cho `left2`, `right2`. Khi `left1 <= right2 and left2 <= right1`, nếu `(m + n) % 2 == 1` trả về `float(max(left1, left2))`, ngược lại trả về `(max(left1, left2) + min(right1, right2)) / 2.0`."
    ],
    "starterPython": "def find_median_sorted_arrays(nums1: list[int], nums2: list[int]) -> float:\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Tìm Kiếm Nhị Phân chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def find_median_sorted_arrays(nums1: list[int], nums2: list[int]) -> float:\n    if len(nums1) > len(nums2):\n        nums1, nums2 = nums2, nums1\n    m, n = len(nums1), len(nums2)\n    half = (m + n + 1) // 2\n    lo, hi = 0, m\n    neg_inf = float(\"-inf\")\n    pos_inf = float(\"inf\")\n    while lo <= hi:\n        i = (lo + hi) // 2\n        j = half - i\n        left1 = nums1[i - 1] if i > 0 else neg_inf\n        right1 = nums1[i] if i < m else pos_inf\n        left2 = nums2[j - 1] if j > 0 else neg_inf\n        right2 = nums2[j] if j < n else pos_inf\n        if left1 <= right2 and left2 <= right1:\n            if (m + n) % 2 == 1:\n                return float(max(left1, left2))\n            return (max(left1, left2) + min(right1, right2)) / 2.0\n        if left1 > right2:\n            hi = i - 1\n        else:\n            lo = i + 1\n    raise ValueError(\"Input arrays are not sorted\")\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "find_median_sorted_arrays([1, 3], [2])",
        "expectedOutput": "2.0",
        "testCode": "__judge_out__ = repr(float(find_median_sorted_arrays([1, 3], [2])))",
        "explanation": "Mảng gộp [1, 2, 3] có trung vị 2.0."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "find_median_sorted_arrays([1, 2], [3, 4])",
        "expectedOutput": "2.5",
        "testCode": "__judge_out__ = repr(float(find_median_sorted_arrays([1, 2], [3, 4])))",
        "explanation": "Mảng gộp [1, 2, 3, 4] có trung vị (2 + 3) / 2 = 2.5."
      },
      {
        "id": 3,
        "isSample": true,
        "input": "find_median_sorted_arrays([], [1])",
        "expectedOutput": "1.0",
        "testCode": "__judge_out__ = repr(float(find_median_sorted_arrays([], [1])))",
        "explanation": "Một mảng rỗng, trung vị là 1.0."
      },
      {
        "id": 4,
        "isSample": false,
        "input": "find_median_sorted_arrays([0, 0], [0, 0])",
        "expectedOutput": "0.0",
        "testCode": "__judge_out__ = repr(float(find_median_sorted_arrays([0, 0], [0, 0])))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "find_median_sorted_arrays([2], [])",
        "expectedOutput": "2.0",
        "testCode": "__judge_out__ = repr(float(find_median_sorted_arrays([2], [])))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "find_median_sorted_arrays([1, 2, 3, 4, 5], [6, 7, 8, 9, 10])",
        "expectedOutput": "5.5",
        "testCode": "__judge_out__ = repr(float(find_median_sorted_arrays([1, 2, 3, 4, 5], [6, 7, 8, 9, 10])))"
      },
      {
        "id": 7,
        "isSample": false,
        "input": "find_median_sorted_arrays([-5, -3, -1], [-2, 0, 2, 4])",
        "expectedOutput": "-1.0",
        "testCode": "__judge_out__ = repr(float(find_median_sorted_arrays([-5, -3, -1], [-2, 0, 2, 4])))"
      }
    ]
  }
];
