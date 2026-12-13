// ============================================================================
// KHO BÀI TẬP THUẬT TOÁN — THEALGORITHMS/PYTHON (Bài 02 – Bài 10 · 86 bài)
// Nguồn: https://github.com/TheAlgorithms/Python (Sorting, Stack/Queue, Greedy,
// Backtracking, Graphs, DP, Advanced DS, Strings, CP Math/Bit/Geometry, Flow)
// ============================================================================

window.ALGO2_PROBLEMS = [
  {
    "id": 1,
    "code": "SA01",
    "topic": "Sắp xếp so sánh",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "merge_sort",
    "title": "[SA01]. Sắp xếp trộn (Merge Sort)",
    "description": "Cho danh sách số nguyên `arr`. Hãy cài đặt thuật toán **Merge Sort** (Chia để trị) trong hàm `merge_sort(arr) -> list[int]` trả về danh sách mới đã sắp xếp tăng dần mà không làm thay đổi `arr` gốc.\n\nNguồn tham khảo: `TheAlgorithms/Python · sorts/merge_sort.py`.",
    "inputFormat": "Hàm nhận `arr: list[int]` (có thể rỗng hoặc chứa số âm, trùng lặp).",
    "outputFormat": "Trả về `list[int]` mới đã sắp xếp tăng dần.",
    "examplesInline": [
      "merge_sort([0, 5, 3, 2, 2]) → [0, 2, 2, 3, 5]",
      "merge_sort([-2, -5, -45]) → [-45, -5, -2]"
    ],
    "constraints": [
      "Cài đặt thuật toán chia để trị `O(n log n)` — không gọi `sorted()` hay `list.sort()`.",
      "Sắp xếp ổn định, bộ nhớ phụ `O(n)`."
    ],
    "note": "Chia mảng thành 2 nửa tại `mid = len(arr) // 2`, đệ quy sắp xếp từng nửa rồi trộn hai mảng đã sắp xếp bằng hai con trỏ.",
    "hints": [
      "Điều kiện dừng: nếu `len(arr) <= 1`, trả về `arr[:]`.",
      "Gọi đệ quy `left = merge_sort(arr[:mid])` và `right = merge_sort(arr[mid:])`.",
      "Dùng 2 chỉ số `i, j` để trộn `left` và `right` vào mảng kết quả `res`."
    ],
    "starterPython": "def merge_sort(arr):\n    # Viết code Merge Sort của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def merge_sort(arr):\n    if len(arr) <= 1:\n        return arr[:]\n    mid = len(arr) // 2\n    left = merge_sort(arr[:mid])\n    right = merge_sort(arr[mid:])\n    res = []\n    i = j = 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            res.append(left[i])\n            i += 1\n        else:\n            res.append(right[j])\n            j += 1\n    res.extend(left[i:])\n    res.extend(right[j:])\n    return res\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "merge_sort([0, 5, 3, 2, 2])",
        "expectedOutput": "[0, 2, 2, 3, 5]",
        "testCode": "__judge_out__ = repr(merge_sort([0, 5, 3, 2, 2]))",
        "explanation": "Sắp xếp tăng dần có phần tử trùng."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "merge_sort([-2, -5, -45])",
        "expectedOutput": "[-45, -5, -2]",
        "testCode": "__judge_out__ = repr(merge_sort([-2, -5, -45]))",
        "explanation": "Xử lý số âm."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "merge_sort([])",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(merge_sort([]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "merge_sort([42])",
        "expectedOutput": "[42]",
        "testCode": "__judge_out__ = repr(merge_sort([42]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "merge_sort([9, 8, 7, 6, 5, 4, 3, 2, 1])",
        "expectedOutput": "[1, 2, 3, 4, 5, 6, 7, 8, 9]",
        "testCode": "__judge_out__ = repr(merge_sort([9, 8, 7, 6, 5, 4, 3, 2, 1]))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "merge_sort([5, 5, 5, 5])",
        "expectedOutput": "[5, 5, 5, 5]",
        "testCode": "__judge_out__ = repr(merge_sort([5, 5, 5, 5]))"
      },
      {
        "id": 7,
        "isSample": false,
        "input": "merge_sort([10, -1, 3, 7, 0, -10, 8, 3])",
        "expectedOutput": "[-10, -1, 0, 3, 3, 7, 8, 10]",
        "testCode": "__judge_out__ = repr(merge_sort([10, -1, 3, 7, 0, -10, 8, 3]))"
      }
    ]
  },
  {
    "id": 2,
    "code": "SA02",
    "topic": "Sắp xếp so sánh",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "quick_sort_3way",
    "title": "[SA02]. Quick Sort phân hoạch 3 phần (3-Way Quick Sort)",
    "description": "Cài đặt thuật toán **Quick Sort phân hoạch 3 phần** (`< pivot`, `== pivot`, `> pivot`) trong hàm `quick_sort_3way(arr) -> list[int]` trả về danh sách tăng dần. Kỹ thuật phân hoạch 3 phần giúp tránh suy biến `O(n²)` khi mảng có rất nhiều phần tử trùng nhau.\n\nNguồn tham khảo: `TheAlgorithms/Python · sorts/quick_sort_3_partition.py`.",
    "inputFormat": "Hàm nhận `arr: list[int]`.",
    "outputFormat": "Trả về `list[int]` đã sắp xếp tăng dần.",
    "examplesInline": [
      "quick_sort_3way([5, -1, -1, 5, 5, 24, 0]) → [-1, -1, 0, 5, 5, 5, 24]",
      "quick_sort_3way([3, 3, 3, 3]) → [3, 3, 3, 3]"
    ],
    "constraints": [
      "Độ phức tạp trung bình `O(n log n)`, xử lý nhanh mảng nhiều phần tử trùng.",
      "Không dùng `sorted()` hay `list.sort()`."
    ],
    "note": "Chọn `pivot = arr[len(arr) // 2]` rồi tách thành 3 nhóm `less`, `equal`, `greater`; chỉ đệ quy trên `less` và `greater`.",
    "hints": [
      "Nếu `len(arr) <= 1` trả về `arr[:]`.",
      "Chọn `pivot = arr[len(arr) // 2]` và chia làm `less`, `equal`, `greater`.",
      "Trả về `quick_sort_3way(less) + equal + quick_sort_3way(greater)`."
    ],
    "starterPython": "def quick_sort_3way(arr):\n    # Viết code Quick Sort 3-way của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def quick_sort_3way(arr):\n    if len(arr) <= 1:\n        return arr[:]\n    pivot = arr[len(arr) // 2]\n    less = [x for x in arr if x < pivot]\n    equal = [x for x in arr if x == pivot]\n    greater = [x for x in arr if x > pivot]\n    return quick_sort_3way(less) + equal + quick_sort_3way(greater)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "quick_sort_3way([5, -1, -1, 5, 5, 24, 0])",
        "expectedOutput": "[-1, -1, 0, 5, 5, 5, 24]",
        "testCode": "__judge_out__ = repr(quick_sort_3way([5, -1, -1, 5, 5, 24, 0]))",
        "explanation": "Phân hoạch 3 phần gom nhóm các giá trị trùng."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "quick_sort_3way([3, 3, 3, 3])",
        "expectedOutput": "[3, 3, 3, 3]",
        "testCode": "__judge_out__ = repr(quick_sort_3way([3, 3, 3, 3]))",
        "explanation": "Toàn phần tử giống nhau chạy trong O(n)."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "quick_sort_3way([])",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(quick_sort_3way([]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "quick_sort_3way([1])",
        "expectedOutput": "[1]",
        "testCode": "__judge_out__ = repr(quick_sort_3way([1]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "quick_sort_3way([10, 9, 8, 7, 6, 5])",
        "expectedOutput": "[5, 6, 7, 8, 9, 10]",
        "testCode": "__judge_out__ = repr(quick_sort_3way([10, 9, 8, 7, 6, 5]))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "quick_sort_3way([2, 1] * 500)",
        "expectedOutput": "[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2]",
        "testCode": "__judge_out__ = repr(quick_sort_3way([2, 1] * 500))"
      }
    ]
  },
  {
    "id": 3,
    "code": "SA03",
    "topic": "Sắp xếp so sánh",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "heap_sort",
    "title": "[SA03]. Sắp xếp vun đống (Heap Sort)",
    "description": "Cài đặt thuật toán **Heap Sort** bằng Max-Heap trong hàm `heap_sort(arr) -> list[int]` trả về danh sách tăng dần với độ phức tạp thời gian `O(n log n)` trong mọi trường hợp và bộ nhớ phụ `O(1)` (trên bản sao mảng).\n\nNguồn tham khảo: `TheAlgorithms/Python · sorts/heap_sort.py`.",
    "inputFormat": "Hàm nhận `arr: list[int]`.",
    "outputFormat": "Trả về `list[int]` đã sắp xếp tăng dần.",
    "examplesInline": [
      "heap_sort([0, 5, 3, 2, 2]) → [0, 2, 2, 3, 5]",
      "heap_sort([12, 11, 13, 5, 6, 7]) → [5, 6, 7, 11, 12, 13]"
    ],
    "constraints": [
      "Tự cài đặt thao tác `heapify` (sift-down), độ phức tạp `O(n log n)`."
    ],
    "note": "Bước 1: Xây Max-Heap từ `n // 2 - 1` về `0` trong `O(n)`. Bước 2: Lần lượt đổi phần tử gốc `a[0]` xuống cuối đoạn chưa sắp xếp và `heapify` lại gốc.",
    "hints": [
      "Viết hàm `heapify(a, idx, size)` tìm lớn nhất trong `{idx, 2*idx+1, 2*idx+2}`.",
      "Xây heap: `for i in range(n // 2 - 1, -1, -1): heapify(a, i, n)`.",
      "Rút dần gốc: `for i in range(n - 1, 0, -1): a[0], a[i] = a[i], a[0]; heapify(a, 0, i)`."
    ],
    "starterPython": "def heap_sort(arr):\n    # Viết code Heap Sort của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def heap_sort(arr):\n    a = arr[:]\n    n = len(a)\n\n    def heapify(idx, size):\n        while True:\n            largest = idx\n            left = 2 * idx + 1\n            right = 2 * idx + 2\n            if left < size and a[left] > a[largest]:\n                largest = left\n            if right < size and a[right] > a[largest]:\n                largest = right\n            if largest == idx:\n                break\n            a[idx], a[largest] = a[largest], a[idx]\n            idx = largest\n\n    for i in range(n // 2 - 1, -1, -1):\n        heapify(i, n)\n    for i in range(n - 1, 0, -1):\n        a[0], a[i] = a[i], a[0]\n        heapify(0, i)\n    return a\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "heap_sort([0, 5, 3, 2, 2])",
        "expectedOutput": "[0, 2, 2, 3, 5]",
        "testCode": "__judge_out__ = repr(heap_sort([0, 5, 3, 2, 2]))",
        "explanation": "Sắp xếp bằng Max-Heap."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "heap_sort([12, 11, 13, 5, 6, 7])",
        "expectedOutput": "[5, 6, 7, 11, 12, 13]",
        "testCode": "__judge_out__ = repr(heap_sort([12, 11, 13, 5, 6, 7]))",
        "explanation": "Ví dụ chuẩn của Heap Sort."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "heap_sort([])",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(heap_sort([]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "heap_sort([-5, 10, -3, 0, 2, -5])",
        "expectedOutput": "[-5, -5, -3, 0, 2, 10]",
        "testCode": "__judge_out__ = repr(heap_sort([-5, 10, -3, 0, 2, -5]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "heap_sort([1, 2, 3, 4, 5])",
        "expectedOutput": "[1, 2, 3, 4, 5]",
        "testCode": "__judge_out__ = repr(heap_sort([1, 2, 3, 4, 5]))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "heap_sort([5, 4, 3, 2, 1])",
        "expectedOutput": "[1, 2, 3, 4, 5]",
        "testCode": "__judge_out__ = repr(heap_sort([5, 4, 3, 2, 1]))"
      }
    ]
  },
  {
    "id": 4,
    "code": "SA04",
    "topic": "Sắp xếp tuyến tính",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "counting_sort",
    "title": "[SA04]. Sắp xếp đếm (Counting Sort — hỗ trợ số âm)",
    "description": "Cài đặt thuật toán **Counting Sort** trong hàm `counting_sort(arr) -> list[int]` sắp xếp tăng dần mảng số nguyên (bao gồm cả **số âm**) trong thời gian tuyến tính `O(n + k)` với `k = max(arr) - min(arr) + 1`.\n\nNguồn tham khảo: `TheAlgorithms/Python · sorts/counting_sort.py`.",
    "inputFormat": "Hàm nhận `arr: list[int]` có miền giá trị `max - min <= 10^5`.",
    "outputFormat": "Trả về `list[int]` tăng dần.",
    "examplesInline": [
      "counting_sort([0, 5, 3, 2, 2]) → [0, 2, 2, 3, 5]",
      "counting_sort([-2, -5, -45]) → [-45, -5, -2]"
    ],
    "constraints": [
      "Hỗ trợ cả mảng rỗng và số nguyên âm bằng kỹ thuật dịch chỉ số `-min_val`."
    ],
    "note": "Tạo mảng đếm `counts` kích thước `max_val - min_val + 1`; phần tử `x` được ánh xạ vào chỉ số `x - min_val`.",
    "hints": [
      "Nếu `not arr` trả về `[]`.",
      "Tính `lo, hi = min(arr), max(arr)` và `counts = [0] * (hi - lo + 1)`.",
      "Đếm tần suất `counts[x - lo] += 1`, sau đó duyệt ngược hoặc xây mảng kết quả theo thứ tự."
    ],
    "starterPython": "def counting_sort(arr):\n    # Viết code Counting Sort của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def counting_sort(arr):\n    if not arr:\n        return []\n    lo = min(arr)\n    hi = max(arr)\n    counts = [0] * (hi - lo + 1)\n    for x in arr:\n        counts[x - lo] += 1\n    res = []\n    for i, c in enumerate(counts):\n        if c:\n            res.extend([i + lo] * c)\n    return res\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "counting_sort([0, 5, 3, 2, 2])",
        "expectedOutput": "[0, 2, 2, 3, 5]",
        "testCode": "__judge_out__ = repr(counting_sort([0, 5, 3, 2, 2]))",
        "explanation": "Đếm tần suất từng giá trị."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "counting_sort([-2, -5, -45])",
        "expectedOutput": "[-45, -5, -2]",
        "testCode": "__judge_out__ = repr(counting_sort([-2, -5, -45]))",
        "explanation": "Dịch offset theo min_val để hỗ trợ số âm."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "counting_sort([])",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(counting_sort([]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "counting_sort([7])",
        "expectedOutput": "[7]",
        "testCode": "__judge_out__ = repr(counting_sort([7]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "counting_sort([100, -100, 0, 50, -50, 0])",
        "expectedOutput": "[-100, -50, 0, 0, 50, 100]",
        "testCode": "__judge_out__ = repr(counting_sort([100, -100, 0, 50, -50, 0]))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "counting_sort([4, 2, 2, 8, 3, 3, 1])",
        "expectedOutput": "[1, 2, 2, 3, 3, 4, 8]",
        "testCode": "__judge_out__ = repr(counting_sort([4, 2, 2, 8, 3, 3, 1]))"
      }
    ]
  },
  {
    "id": 5,
    "code": "SA05",
    "topic": "Sắp xếp tuyến tính",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "radix_sort",
    "title": "[SA05]. Sắp xếp theo cơ số (LSD Radix Sort)",
    "description": "Cài đặt thuật toán **LSD Radix Sort** (sắp xếp theo từng chữ số từ hàng đơn vị lên hàng lớn nhất với cơ số 10) trong hàm `radix_sort(arr) -> list[int]` cho mảng các **số nguyên không âm**.\n\nNguồn tham khảo: `TheAlgorithms/Python · sorts/radix_sort.py`.",
    "inputFormat": "Hàm nhận `arr: list[int]` gồm các số nguyên `>= 0`.",
    "outputFormat": "Trả về `list[int]` tăng dần.",
    "examplesInline": [
      "radix_sort([170, 45, 75, 90, 802, 24, 2, 66]) → [2, 24, 45, 66, 75, 90, 170, 802]",
      "radix_sort([0, 5, 3, 2, 2]) → [0, 2, 2, 3, 5]"
    ],
    "constraints": [
      "Độ phức tạp `O(d · (n + 10))` với `d` là số chữ số của phần tử lớn nhất."
    ],
    "note": "Ở mỗi vòng `exp = 1, 10, 100, ...` chia phần tử vào 10 thùng `buckets[0..9]` theo chữ số `(x // exp) % 10` rồi nối lại theo thứ tự.",
    "hints": [
      "Nếu mảng rỗng trả về `[]`; tìm `max_val = max(arr)`.",
      "Lặp `exp = 1` khi `exp <= max_val` (hoặc `max_val // exp > 0`).",
      "Phân phối vào 10 bucket theo `(x // exp) % 10` rồi gộp lại và nhân `exp *= 10`."
    ],
    "starterPython": "def radix_sort(arr):\n    # Viết code Radix Sort của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def radix_sort(arr):\n    if not arr:\n        return []\n    a = arr[:]\n    max_val = max(a)\n    exp = 1\n    while max_val // exp > 0:\n        buckets = [[] for _ in range(10)]\n        for x in a:\n            buckets[(x // exp) % 10].append(x)\n        a = [x for b in buckets for x in b]\n        exp *= 10\n    return a\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "radix_sort([170, 45, 75, 90, 802, 24, 2, 66])",
        "expectedOutput": "[2, 24, 45, 66, 75, 90, 170, 802]",
        "testCode": "__judge_out__ = repr(radix_sort([170, 45, 75, 90, 802, 24, 2, 66]))",
        "explanation": "Sắp xếp lần lượt theo hàng đơn vị, chục, trăm."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "radix_sort([0, 5, 3, 2, 2])",
        "expectedOutput": "[0, 2, 2, 3, 5]",
        "testCode": "__judge_out__ = repr(radix_sort([0, 5, 3, 2, 2]))",
        "explanation": "Có số 0 và số trùng."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "radix_sort([])",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(radix_sort([]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "radix_sort([0, 0, 0])",
        "expectedOutput": "[0, 0, 0]",
        "testCode": "__judge_out__ = repr(radix_sort([0, 0, 0]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "radix_sort([999999, 1, 100, 10, 1000, 50])",
        "expectedOutput": "[1, 10, 50, 100, 1000, 999999]",
        "testCode": "__judge_out__ = repr(radix_sort([999999, 1, 100, 10, 1000, 50]))"
      }
    ]
  },
  {
    "id": 6,
    "code": "SA06",
    "topic": "Sắp xếp tuyến tính",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "dutch_national_flag_sort",
    "title": "[SA06]. Sắp xếp Cờ Hà Lan (Dutch National Flag — 0, 1, 2)",
    "description": "Cho danh sách `arr` chỉ gồm 3 giá trị `0, 1, 2`. Hãy cài đặt thuật toán **3 con trỏ (Dijkstra's Dutch National Flag)** trong hàm `dutch_national_flag_sort(arr) -> list[int]` sắp xếp mảng chỉ trong **1 lượt duyệt** `O(n)` và `O(1)` bộ nhớ phụ.\n\nNguồn tham khảo: `TheAlgorithms/Python · sorts/dutch_national_flag_sort.py`.",
    "inputFormat": "Hàm nhận `arr: list[int]` với các phần tử thuộc `{0, 1, 2}`.",
    "outputFormat": "Trả về `list[int]` đã sắp xếp tăng dần.",
    "examplesInline": [
      "dutch_national_flag_sort([2, 0, 2, 1, 1, 0]) → [0, 0, 1, 1, 2, 2]",
      "dutch_national_flag_sort([2, 0, 1]) → [0, 1, 2]"
    ],
    "constraints": [
      "Duyệt 1 lượt `O(n)`, dùng 3 con trỏ `low`, `mid`, `high`."
    ],
    "note": "Bất biến: `a[0..low-1]` là `0`, `a[low..mid-1]` là `1`, `a[mid..high]` chưa xét, `a[high+1..n-1]` là `2`.",
    "hints": [
      "Khởi tạo `low = mid = 0`, `high = len(a) - 1`.",
      "Nếu `a[mid] == 0`: đổi `a[low]` với `a[mid]`, tăng cả `low` và `mid`.",
      "Nếu `a[mid] == 1`: tăng `mid`. Nếu `a[mid] == 2`: đổi `a[mid]` với `a[high]`, giảm `high` (KHÔNG tăng `mid`)."
    ],
    "starterPython": "def dutch_national_flag_sort(arr):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def dutch_national_flag_sort(arr):\n    a = arr[:]\n    low = mid = 0\n    high = len(a) - 1\n    while mid <= high:\n        if a[mid] == 0:\n            a[low], a[mid] = a[mid], a[low]\n            low += 1\n            mid += 1\n        elif a[mid] == 1:\n            mid += 1\n        else:\n            a[mid], a[high] = a[high], a[mid]\n            high -= 1\n    return a\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "dutch_national_flag_sort([2, 0, 2, 1, 1, 0])",
        "expectedOutput": "[0, 0, 1, 1, 2, 2]",
        "testCode": "__judge_out__ = repr(dutch_national_flag_sort([2, 0, 2, 1, 1, 0]))",
        "explanation": "Gom 0 về đầu, 1 ở giữa, 2 về cuối."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "dutch_national_flag_sort([2, 0, 1])",
        "expectedOutput": "[0, 1, 2]",
        "testCode": "__judge_out__ = repr(dutch_national_flag_sort([2, 0, 1]))",
        "explanation": "3 phần tử khác nhau."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "dutch_national_flag_sort([])",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(dutch_national_flag_sort([]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "dutch_national_flag_sort([2, 2, 2, 0, 0])",
        "expectedOutput": "[0, 0, 2, 2, 2]",
        "testCode": "__judge_out__ = repr(dutch_national_flag_sort([2, 2, 2, 0, 0]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "dutch_national_flag_sort([1, 2, 0, 1, 2, 0, 1, 0, 2])",
        "expectedOutput": "[0, 0, 0, 1, 1, 1, 2, 2, 2]",
        "testCode": "__judge_out__ = repr(dutch_national_flag_sort([1, 2, 0, 1, 2, 0, 1, 0, 2]))"
      }
    ]
  },
  {
    "id": 7,
    "code": "SA07",
    "topic": "Chia để trị",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "quick_select",
    "title": "[SA07]. Quick Select — Tìm phần tử nhỏ thứ k",
    "description": "Cho danh sách số nguyên `arr` và số nguyên `k` (`1 <= k <= len(arr)`). Hãy viết hàm `quick_select(arr, k) -> int` trả về phần tử **nhỏ thứ `k`** (1-based) trong mảng với thời gian trung bình `O(n)` bằng thuật toán **Quick Select**.\n\nNguồn tham khảo: `TheAlgorithms/Python · searches/quick_select.py`.",
    "inputFormat": "Hàm nhận `arr: list[int]` khác rỗng và `k: int` (`1 <= k <= len(arr)`).",
    "outputFormat": "Trả về `int` — phần tử nhỏ thứ `k` (1-based).",
    "examplesInline": [
      "quick_select([2, 4, 5, 7, 899, 54, 32], 5) → 32",
      "quick_select([3, 2, 1, 5, 6, 4], 2) → 2"
    ],
    "constraints": [
      "Thời gian trung bình `O(n)` bằng phân hoạch quanh pivot."
    ],
    "note": "Sau khi tách `less`, `equal`, `greater` quanh `pivot`: nếu `k <= len(less)` thì tìm trong `less`; nếu `k <= len(less) + len(equal)` thì trả về `pivot`; ngược lại tìm trong `greater` với `k - len(less) - len(equal)`.",
    "hints": [
      "Chọn `pivot = a[len(a) // 2]` và chia thành `less`, `equal`, `greater`.",
      "So sánh `k` với `len(less)` và `len(less) + len(equal)` để chỉ đệ quy vào 1 phía duy nhất.",
      "Cẩn thận với chỉ số 1-based (`k = 1` là phần tử nhỏ nhất)."
    ],
    "starterPython": "def quick_select(arr, k):\n    # Viết code Quick Select của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def quick_select(arr, k):\n    a = arr[:]\n    target = k\n    while True:\n        pivot = a[len(a) // 2]\n        less = [x for x in a if x < pivot]\n        equal = [x for x in a if x == pivot]\n        greater = [x for x in a if x > pivot]\n        if target <= len(less):\n            a = less\n        elif target <= len(less) + len(equal):\n            return pivot\n        else:\n            target -= len(less) + len(equal)\n            a = greater\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "quick_select([2, 4, 5, 7, 899, 54, 32], 5)",
        "expectedOutput": "32",
        "testCode": "__judge_out__ = repr(quick_select([2, 4, 5, 7, 899, 54, 32], 5))",
        "explanation": "Sắp xếp: [2, 4, 5, 7, 32, 54, 899] → nhỏ thứ 5 là 32."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "quick_select([3, 2, 1, 5, 6, 4], 2)",
        "expectedOutput": "2",
        "testCode": "__judge_out__ = repr(quick_select([3, 2, 1, 5, 6, 4], 2))",
        "explanation": "Nhỏ thứ 2 là 2."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "quick_select([9], 1)",
        "expectedOutput": "9",
        "testCode": "__judge_out__ = repr(quick_select([9], 1))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "quick_select([5, 5, 1, 5, 9, 1], 4)",
        "expectedOutput": "5",
        "testCode": "__judge_out__ = repr(quick_select([5, 5, 1, 5, 9, 1], 4))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "quick_select([-10, -20, 0, 5, -5], 3)",
        "expectedOutput": "-5",
        "testCode": "__judge_out__ = repr(quick_select([-10, -20, 0, 5, -5], 3))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "quick_select([7, 10, 4, 3, 20, 15], 3)",
        "expectedOutput": "7",
        "testCode": "__judge_out__ = repr(quick_select([7, 10, 4, 3, 20, 15], 3))"
      }
    ]
  },
  {
    "id": 8,
    "code": "SA08",
    "topic": "Chia để trị",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "count_inversions",
    "title": "[SA08]. Đếm số cặp nghịch thế (Count Inversions)",
    "description": "Một **cặp nghịch thế** trong mảng `arr` là cặp chỉ số `(i, j)` sao cho `i < j` nhưng `arr[i] > arr[j]`. Hãy viết hàm `count_inversions(arr) -> int` đếm tổng số cặp nghịch thế trong `O(n log n)` bằng kỹ thuật **Merge Sort**.\n\nNguồn tham khảo: `TheAlgorithms/Python · divide_and_conquer/inversions.py`.",
    "inputFormat": "Hàm nhận `arr: list[int]`.",
    "outputFormat": "Trả về `int` — số cặp nghịch thế.",
    "examplesInline": [
      "count_inversions([10, 2, 1, 5, 5, 2, 11]) → 8",
      "count_inversions([5, 4, 3, 2, 1]) → 10"
    ],
    "constraints": [
      "Độ phức tạp `O(n log n)` (mảng có thể tới vài nghìn phần tử)."
    ],
    "note": "Trong bước trộn hai nửa đã sắp xếp `left` và `right`: khi `left[i] > right[j]`, tất cả phần tử còn lại từ `left[i]` đến cuối `left` đều lớn hơn `right[j]`, nên cộng thêm `len(left) - i` nghịch thế!",
    "hints": [
      "Viết hàm đệ quy `sort_count(a)` trả về `(mảng_đã_sắp_xếp, số_nghịch_thế)`.",
      "Khi `left[i] <= right[j]`: lấy `left[i]`, không thêm nghịch thế.",
      "Khi `left[i] > right[j]`: lấy `right[j]` và cộng `inv += len(left) - i`."
    ],
    "starterPython": "def count_inversions(arr):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def count_inversions(arr):\n    def sort_count(a):\n        if len(a) <= 1:\n            return a, 0\n        mid = len(a) // 2\n        left, inv_l = sort_count(a[:mid])\n        right, inv_r = sort_count(a[mid:])\n        merged = []\n        i = j = 0\n        inv = inv_l + inv_r\n        while i < len(left) and j < len(right):\n            if left[i] <= right[j]:\n                merged.append(left[i])\n                i += 1\n            else:\n                merged.append(right[j])\n                inv += len(left) - i\n                j += 1\n        merged.extend(left[i:])\n        merged.extend(right[j:])\n        return merged, inv\n\n    return sort_count(arr)[1]\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "count_inversions([10, 2, 1, 5, 5, 2, 11])",
        "expectedOutput": "8",
        "testCode": "__judge_out__ = repr(count_inversions([10, 2, 1, 5, 5, 2, 11]))",
        "explanation": "Có đúng 8 cặp (i < j, a[i] > a[j])."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "count_inversions([5, 4, 3, 2, 1])",
        "expectedOutput": "10",
        "testCode": "__judge_out__ = repr(count_inversions([5, 4, 3, 2, 1]))",
        "explanation": "Mảng giảm dần có 5*4/2 = 10 cặp nghịch thế."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "count_inversions([])",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(count_inversions([]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "count_inversions([1, 2, 3, 4, 5])",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(count_inversions([1, 2, 3, 4, 5]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "count_inversions([2, 2, 2, 2])",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(count_inversions([2, 2, 2, 2]))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "count_inversions(list(range(200, 0, -1)))",
        "expectedOutput": "19900",
        "testCode": "__judge_out__ = repr(count_inversions(list(range(200, 0, -1))))"
      }
    ]
  },
  {
    "id": 9,
    "code": "SA09",
    "topic": "Chia để trị",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "ternary_search_max",
    "title": "[SA09]. Tìm kiếm tam phân (Ternary Search cực trị hàm đơn đỉnh)",
    "description": "Cho một hàm thực liên tục **đơn đỉnh** (unimodal — tăng ngặt rồi giảm ngặt) `f(x)` trên đoạn `[left, right]`. Hãy viết hàm `ternary_search_max(f, left, right, eps=1e-6) -> float` dùng **Tìm kiếm tam phân** để tìm điểm `x` đạt giá trị lớn nhất của `f(x)` (làm tròn 4 chữ số thập phân bằng `round(x, 4)`).\n\nNguồn tham khảo: `TheAlgorithms/Python · searches/ternary_search.py`.",
    "inputFormat": "Hàm nhận `f` (hàm thực 1 biến), `left: float`, `right: float`, `eps: float = 1e-6`.",
    "outputFormat": "Trả về `float` — tọa độ `x` cực đại đã làm tròn `round(x, 4)`.",
    "examplesInline": [
      "ternary_search_max(lambda x: -(x - 3)**2 + 10, -10.0, 10.0) → 3.0",
      "ternary_search_max(lambda x: -2*x*x + 5*x - 1, -5.0, 5.0) → 1.25"
    ],
    "constraints": [
      "Mỗi bước thu hẹp đoạn tìm kiếm còn `2/3` độ dài ban đầu: `O(log((right - left) / eps))`."
    ],
    "note": "Chia đoạn `[lo, hi]` tại 2 điểm `m1 = lo + (hi - lo) / 3` và `m2 = hi - (hi - lo) / 3`. Nếu `f(m1) < f(m2)` thì cực đại không thể nằm trong `[lo, m1]` → `lo = m1`, ngược lại `hi = m2`.",
    "hints": [
      "Lặp `while hi - lo > eps:` (nên dùng `eps / 10` hoặc 100 vòng lặp để đảm bảo sai số < 1e-6).",
      "`m1 = lo + (hi - lo) / 3`, `m2 = hi - (hi - lo) / 3`.",
      "Nếu `f(m1) < f(m2)` thì `lo = m1`, ngược lại `hi = m2`. Cuối cùng trả về `round((lo + hi) / 2, 4)`."
    ],
    "starterPython": "def ternary_search_max(f, left, right, eps=1e-6):\n    # Viết code Ternary Search của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def ternary_search_max(f, left, right, eps=1e-6):\n    lo, hi = float(left), float(right)\n    tol = min(eps, 1e-7)\n    while hi - lo > tol:\n        m1 = lo + (hi - lo) / 3.0\n        m2 = hi - (hi - lo) / 3.0\n        if f(m1) < f(m2):\n            lo = m1\n        else:\n            hi = m2\n    return round((lo + hi) / 2.0, 4)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "ternary_search_max(lambda x: -(x - 3)**2 + 10, -10.0, 10.0)",
        "expectedOutput": "3.0",
        "testCode": "__judge_out__ = repr(ternary_search_max(lambda x: -(x - 3)**2 + 10, -10.0, 10.0))",
        "explanation": "Parabol đạt đỉnh tại x = 3.0."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "ternary_search_max(lambda x: -2*x*x + 5*x - 1, -5.0, 5.0)",
        "expectedOutput": "1.25",
        "testCode": "__judge_out__ = repr(ternary_search_max(lambda x: -2*x*x + 5*x - 1, -5.0, 5.0))",
        "explanation": "Đỉnh tại -b/(2a) = 5/4 = 1.25."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "ternary_search_max(lambda x: -abs(x + 2.5), -10.0, 10.0)",
        "expectedOutput": "-2.5",
        "testCode": "__judge_out__ = repr(ternary_search_max(lambda x: -abs(x + 2.5), -10.0, 10.0))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "ternary_search_max(lambda x: 10.0 - (x - 0.1234)**2, -2.0, 2.0)",
        "expectedOutput": "0.1234",
        "testCode": "__judge_out__ = repr(ternary_search_max(lambda x: 10.0 - (x - 0.1234)**2, -2.0, 2.0))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "ternary_search_max(lambda x: -x*x*x*x + 4*x, 0.0, 5.0)",
        "expectedOutput": "1.0",
        "testCode": "__judge_out__ = repr(ternary_search_max(lambda x: -x*x*x*x + 4*x, 0.0, 5.0))"
      }
    ]
  },
  {
    "id": 10,
    "code": "SA10",
    "topic": "Chia để trị",
    "difficulty": "Khá",
    "judgeMode": "function",
    "functionName": "closest_pair_distance",
    "title": "[SA10]. Cặp điểm gần nhất trên mặt phẳng (Closest Pair of Points)",
    "description": "Cho danh sách `points` gồm `n >= 2` điểm `(x, y)` trên mặt phẳng 2D. Hãy viết hàm `closest_pair_distance(points) -> float` trả về **khoảng cách Euclid nhỏ nhất** giữa hai điểm bất kỳ (làm tròn 4 chữ số thập phân) bằng thuật toán **Chia để trị** `O(n log n)`.\n\nNguồn tham khảo: `TheAlgorithms/Python · divide_and_conquer/closest_pair_of_points.py`.",
    "inputFormat": "Hàm nhận `points: list[tuple[float, float]]` có ít nhất 2 điểm.",
    "outputFormat": "Trả về `float` — khoảng cách Euclid nhỏ nhất làm tròn `round(d, 4)`.",
    "examplesInline": [
      "closest_pair_distance([(2, 3), (12, 30), (40, 50), (5, 1), (12, 10), (3, 4)]) → 1.4142",
      "closest_pair_distance([(0, 0), (3, 4), (10, 10)]) → 5.0"
    ],
    "constraints": [
      "Sắp xếp theo `x`, chia đôi mặt phẳng, chỉ kiểm tra dải băng độ rộng `2d` quanh đường chia (`<= 7` điểm tiếp theo theo `y`)."
    ],
    "note": "Trong dải trung tâm (`|x - mid_x| < d`) đã sắp theo `y`, mỗi điểm chỉ cần so sánh với các điểm sau có `y_j - y_i < d` (tối đa 7 điểm), đảm bảo tổng độ phức tạp `O(n log n)`.",
    "hints": [
      "Sắp xếp `px = sorted(points)` theo hoành độ `x`.",
      "Nếu `len(px) <= 3`: duyệt đôi trực tiếp để lấy khoảng cách nhỏ nhất.",
      "Chia đôi tại `mid`, lấy `d = min(solve(left), solve(right))`, lọc dải `|p[0] - mid_x| < d` rồi sắp theo `y` và cập nhật `d`."
    ],
    "starterPython": "import math\n\ndef closest_pair_distance(points):\n    # Viết code Chia để trị của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "import math\n\n\ndef closest_pair_distance(points):\n    px = sorted(points, key=lambda p: (p[0], p[1]))\n\n    def dist(a, b):\n        return math.hypot(a[0] - b[0], a[1] - b[1])\n\n    def solve(pts):\n        n = len(pts)\n        if n <= 3:\n            best = float(\"inf\")\n            for i in range(n):\n                for j in range(i + 1, n):\n                    d = dist(pts[i], pts[j])\n                    if d < best:\n                        best = d\n            return best\n        mid = n // 2\n        mid_x = pts[mid][0]\n        d = min(solve(pts[:mid]), solve(pts[mid:]))\n        strip = [p for p in pts if abs(p[0] - mid_x) < d]\n        strip.sort(key=lambda p: p[1])\n        m = len(strip)\n        for i in range(m):\n            j = i + 1\n            while j < m and strip[j][1] - strip[i][1] < d:\n                cand = dist(strip[i], strip[j])\n                if cand < d:\n                    d = cand\n                j += 1\n        return d\n\n    return round(solve(px), 4)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "closest_pair_distance([(2, 3), (12, 30), (40, 50), (5, 1), (12, 10), (3, 4)])",
        "expectedOutput": "1.4142",
        "testCode": "__judge_out__ = repr(closest_pair_distance([(2, 3), (12, 30), (40, 50), (5, 1), (12, 10), (3, 4)]))",
        "explanation": "Gần nhất là (2, 3) và (3, 4) với khoảng cách √2 ≈ 1.4142."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "closest_pair_distance([(0, 0), (3, 4), (10, 10)])",
        "expectedOutput": "5.0",
        "testCode": "__judge_out__ = repr(closest_pair_distance([(0, 0), (3, 4), (10, 10)]))",
        "explanation": "Khoảng cách (0, 0)-(3, 4) là 5.0."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "closest_pair_distance([(1, 1), (1, 1), (5, 5)])",
        "expectedOutput": "0.0",
        "testCode": "__judge_out__ = repr(closest_pair_distance([(1, 1), (1, 1), (5, 5)]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "closest_pair_distance([(0, 0), (10, 0), (5, 1), (5, -1)])",
        "expectedOutput": "2.0",
        "testCode": "__judge_out__ = repr(closest_pair_distance([(0, 0), (10, 0), (5, 1), (5, -1)]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "closest_pair_distance([(i, (i * 7) % 13) for i in range(40)])",
        "expectedOutput": "2.2361",
        "testCode": "__judge_out__ = repr(closest_pair_distance([(i, (i * 7) % 13) for i in range(40)]))"
      }
    ]
  }
];

window.ALGO3_PROBLEMS = [
  {
    "id": 11,
    "code": "SQ01",
    "topic": "Stack cơ bản",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "is_balanced_parentheses",
    "title": "[SQ01]. Kiểm tra dấu ngoặc hợp lệ (Balanced Parentheses)",
    "description": "Cho chuỗi `s` có thể chứa các dấu ngoặc `()`, `[]`, `{}` cùng các ký tự khác. Hãy viết hàm `is_balanced_parentheses(s) -> bool` kiểm tra xem mọi dấu ngoặc trong `s` có được đóng mở đúng thứ tự và khớp cặp hay không.\n\nNguồn tham khảo: `TheAlgorithms/Python · data_structures/stacks/balanced_parentheses.py`.",
    "inputFormat": "Hàm nhận chuỗi `s: str`.",
    "outputFormat": "Trả về `True` nếu hợp lệ, ngược lại `False`.",
    "examplesInline": [
      "is_balanced_parentheses('([{}])') → True",
      "is_balanced_parentheses('([)]') → False"
    ],
    "constraints": [
      "Sử dụng ngăn xếp (Stack) với độ phức tạp `O(n)`."
    ],
    "note": "Gặp ngoặc mở thì đẩy vào stack; gặp ngoặc đóng thì kiểm tra đỉnh stack có phải ngoặc mở tương ứng không; bỏ qua ký tự không phải ngoặc.",
    "hints": [
      "Tạo ánh xạ `pair = {')': '(', ']': '[', '}': '{'}`.",
      "Duyệt từng ký tự `ch`: nếu `ch in '([{'` → `stack.append(ch)`; nếu `ch in pair` → kiểm tra stack không rỗng và `stack.pop() == pair[ch]`.",
      "Cuối cùng trả về `len(stack) == 0`."
    ],
    "starterPython": "def is_balanced_parentheses(s):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def is_balanced_parentheses(s):\n    pair = {\")\": \"(\", \"]\": \"[\", \"}\": \"{\"}\n    stack = []\n    for ch in s:\n        if ch in \"([{\":\n            stack.append(ch)\n        elif ch in pair:\n            if not stack or stack.pop() != pair[ch]:\n                return False\n    return not stack\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "is_balanced_parentheses('([{}])')",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(is_balanced_parentheses('([{}])'))",
        "explanation": "Các cặp ngoặc lồng nhau đúng thứ tự."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "is_balanced_parentheses('([)]')",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(is_balanced_parentheses('([)]'))",
        "explanation": "Đóng `)` trước khi đóng `]` → False."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "is_balanced_parentheses('')",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(is_balanced_parentheses(''))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "is_balanced_parentheses('a*(b+c)-[d/{e+f}]')",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(is_balanced_parentheses('a*(b+c)-[d/{e+f}]'))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "is_balanced_parentheses('(((')",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(is_balanced_parentheses('((('))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "is_balanced_parentheses('))')",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(is_balanced_parentheses('))'))"
      }
    ]
  },
  {
    "id": 12,
    "code": "SQ02",
    "topic": "Stack cơ bản",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "infix_to_postfix",
    "title": "[SQ02]. Chuyển biểu thức Trung tố sang Hậu tố (Shunting Yard)",
    "description": "Cho biểu thức trung tố `expr` gồm các toán hạng 1 ký tự (chữ cái/chữ số), các toán tử `+`, `-`, `*`, `/`, `^` và dấu ngoặc `(` `)` (có thể có khoảng trắng). Hãy viết hàm `infix_to_postfix(expr) -> str` chuyển sang dạng **Hậu tố (Reverse Polish Notation)** với các token cách nhau bởi 1 dấu cách.\n\nĐộ ưu tiên: `^` (ưu tiên 3, **kết hợp phải**) > `*`, `/` (ưu tiên 2, kết hợp trái) > `+`, `-` (ưu tiên 1, kết hợp trái).\n\nNguồn tham khảo: `TheAlgorithms/Python · data_structures/stacks/infix_to_postfix_conversion.py`.",
    "inputFormat": "Hàm nhận chuỗi `expr: str`.",
    "outputFormat": "Trả về chuỗi hậu tố, các token cách nhau 1 dấu cách.",
    "examplesInline": [
      "infix_to_postfix('a+b*(c^d-e)') → 'a b c d ^ e - * +'",
      "infix_to_postfix('2^3^2') → '2 3 2 ^ ^'"
    ],
    "constraints": [
      "Cài đặt thuật toán Shunting Yard bằng Stack trong `O(n)`."
    ],
    "note": "Toán tử `^` kết hợp phải nên khi gặp `^`, chỉ pop các toán tử ở đỉnh stack có độ ưu tiên **lớn hơn hẳn** `^`; các toán tử khác pop khi độ ưu tiên **lớn hơn hoặc bằng**.",
    "hints": [
      "Đặt `prec = {'+': 1, '-': 1, '*': 2, '/': 2, '^': 3}`.",
      "Gặp chữ/số → đưa vào `out`. Gặp `(` → đẩy vào `ops`. Gặp `)` → pop tới khi gặp `(`.",
      "Gặp toán tử `op`: pop đỉnh stack khi ưu tiên đỉnh `>` (nếu `op == '^'`) hoặc `>=` (nếu khác `^`), rồi push `op`."
    ],
    "starterPython": "def infix_to_postfix(expr):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def infix_to_postfix(expr):\n    prec = {\"+\": 1, \"-\": 1, \"*\": 2, \"/\": 2, \"^\": 3}\n    out = []\n    ops = []\n    for ch in expr:\n        if ch.isspace():\n            continue\n        if ch.isalnum():\n            out.append(ch)\n        elif ch == \"(\":\n            ops.append(ch)\n        elif ch == \")\":\n            while ops and ops[-1] != \"(\":\n                out.append(ops.pop())\n            if ops:\n                ops.pop()\n        elif ch in prec:\n            while ops and ops[-1] != \"(\" and (\n                prec[ops[-1]] > prec[ch] or (prec[ops[-1]] == prec[ch] and ch != \"^\")\n            ):\n                out.append(ops.pop())\n            ops.append(ch)\n    while ops:\n        out.append(ops.pop())\n    return \" \".join(out)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "infix_to_postfix('a+b*(c^d-e)')",
        "expectedOutput": "'a b c d ^ e - * +'",
        "testCode": "__judge_out__ = repr(infix_to_postfix('a+b*(c^d-e)'))",
        "explanation": "Xử lý đúng độ ưu tiên ^, *, +, - và ngoặc."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "infix_to_postfix('2^3^2')",
        "expectedOutput": "'2 3 2 ^ ^'",
        "testCode": "__judge_out__ = repr(infix_to_postfix('2^3^2'))",
        "explanation": "Phép mũ `^` kết hợp phải → 2^(3^2)."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "infix_to_postfix('(a+b)*(c+d)')",
        "expectedOutput": "'a b + c d + *'",
        "testCode": "__judge_out__ = repr(infix_to_postfix('(a+b)*(c+d)'))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "infix_to_postfix('a - b - c')",
        "expectedOutput": "'a b - c -'",
        "testCode": "__judge_out__ = repr(infix_to_postfix('a - b - c'))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "infix_to_postfix('x + y * z / w')",
        "expectedOutput": "'x y z * w / +'",
        "testCode": "__judge_out__ = repr(infix_to_postfix('x + y * z / w'))"
      }
    ]
  },
  {
    "id": 13,
    "code": "SQ03",
    "topic": "Stack cơ bản",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "evaluate_postfix",
    "title": "[SQ03]. Tính giá trị biểu thức Hậu tố (Postfix Evaluation)",
    "description": "Cho danh sách token `tokens` biểu diễn một biểu thức hậu tố hợp lệ gồm số nguyên và 4 phép toán `+`, `-`, `*`, `/` (phép chia `/` **lấy phần nguyên hướng về 0**, tức `int(a / b)`). Hãy viết hàm `evaluate_postfix(tokens) -> int` trả về kết quả.\n\nNguồn tham khảo: `TheAlgorithms/Python · data_structures/stacks/postfix_evaluation.py`.",
    "inputFormat": "Hàm nhận `tokens: list[str]` (ví dụ `['2', '1', '+', '3', '*']`).",
    "outputFormat": "Trả về `int` — giá trị biểu thức.",
    "examplesInline": [
      "evaluate_postfix(['2', '1', '+', '3', '*']) → 9",
      "evaluate_postfix(['4', '13', '5', '/', '+']) → 6"
    ],
    "constraints": [
      "Sử dụng Stack `O(n)`. Chú ý thứ tự 2 toán hạng khi pop (`b` trước, `a` sau → `a op b`)."
    ],
    "note": "Trong Python, `int(a / b)` cắt phần thập phân hướng về 0 (khác với `a // b` làm tròn xuống với số âm, ví dụ `int(-7 / 2) == -3`).",
    "hints": [
      "Duyệt từng `tok` trong `tokens`.",
      "Nếu `tok in {'+', '-', '*', '/'}`: lấy `b = stack.pop()`, `a = stack.pop()` rồi tính `a op b`.",
      "Ngược lại đẩy `int(tok)` vào stack."
    ],
    "starterPython": "def evaluate_postfix(tokens):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def evaluate_postfix(tokens):\n    stack = []\n    for tok in tokens:\n        if tok in {\"+\", \"-\", \"*\", \"/\"}:\n            b = stack.pop()\n            a = stack.pop()\n            if tok == \"+\":\n                stack.append(a + b)\n            elif tok == \"-\":\n                stack.append(a - b)\n            elif tok == \"*\":\n                stack.append(a * b)\n            else:\n                stack.append(int(a / b))\n        else:\n            stack.append(int(tok))\n    return stack[0]\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "evaluate_postfix(['2', '1', '+', '3', '*'])",
        "expectedOutput": "9",
        "testCode": "__judge_out__ = repr(evaluate_postfix(['2', '1', '+', '3', '*']))",
        "explanation": "(2 + 1) * 3 = 9."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "evaluate_postfix(['4', '13', '5', '/', '+'])",
        "expectedOutput": "6",
        "testCode": "__judge_out__ = repr(evaluate_postfix(['4', '13', '5', '/', '+']))",
        "explanation": "4 + int(13/5) = 6."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "evaluate_postfix(['10', '6', '9', '3', '+', '-11', '*', '/', '*', '17', '+', '5', '+'])",
        "expectedOutput": "22",
        "testCode": "__judge_out__ = repr(evaluate_postfix(['10', '6', '9', '3', '+', '-11', '*', '/', '*', '17', '+', '5', '+']))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "evaluate_postfix(['-7', '2', '/'])",
        "expectedOutput": "-3",
        "testCode": "__judge_out__ = repr(evaluate_postfix(['-7', '2', '/']))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "evaluate_postfix(['42'])",
        "expectedOutput": "42",
        "testCode": "__judge_out__ = repr(evaluate_postfix(['42']))"
      }
    ]
  },
  {
    "id": 14,
    "code": "SQ04",
    "topic": "Monotonic Stack",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "next_greater_elements",
    "title": "[SQ04]. Phần tử lớn hơn tiếp theo (Next Greater Element)",
    "description": "Cho danh sách số nguyên `nums`. Với mỗi vị trí `i`, hãy tìm **phần tử đầu tiên nằm bên phải `i` lớn hơn hẳn `nums[i]`**; nếu không tồn tại thì ghi `-1`. Viết hàm `next_greater_elements(nums) -> list[int]` trong thời gian `O(n)` bằng **Monotonic Stack**.\n\nNguồn tham khảo: `TheAlgorithms/Python · data_structures/stacks/next_greater_element.py`.",
    "inputFormat": "Hàm nhận `nums: list[int]`.",
    "outputFormat": "Trả về `list[int]` cùng độ dài `nums`.",
    "examplesInline": [
      "next_greater_elements([4, 5, 2, 25]) → [5, 25, 25, -1]",
      "next_greater_elements([13, 7, 6, 12]) → [-1, 12, 12, -1]"
    ],
    "constraints": [
      "Độ phức tạp thời gian `O(n)` (mỗi phần tử chỉ push/pop tối đa 1 lần)."
    ],
    "note": "Duy trì stack lưu các chỉ số đang chờ tìm phần tử lớn hơn (giá trị giảm dần từ đáy lên đỉnh). Khi gặp `nums[i] > nums[stack[-1]]`, pop ra và gán đáp án cho chỉ số đó bằng `nums[i]`.",
    "hints": [
      "Khởi tạo `res = [-1] * len(nums)` và `stack = []` (lưu chỉ số).",
      "Với mỗi `(i, val)`: `while stack and nums[stack[-1]] < val: res[stack.pop()] = val`.",
      "Sau đó `stack.append(i)`."
    ],
    "starterPython": "def next_greater_elements(nums):\n    # Viết code Monotonic Stack của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def next_greater_elements(nums):\n    res = [-1] * len(nums)\n    stack = []\n    for i, val in enumerate(nums):\n        while stack and nums[stack[-1]] < val:\n            res[stack.pop()] = val\n        stack.append(i)\n    return res\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "next_greater_elements([4, 5, 2, 25])",
        "expectedOutput": "[5, 25, 25, -1]",
        "testCode": "__judge_out__ = repr(next_greater_elements([4, 5, 2, 25]))",
        "explanation": "4→5, 5→25, 2→25, 25→-1."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "next_greater_elements([13, 7, 6, 12])",
        "expectedOutput": "[-1, 12, 12, -1]",
        "testCode": "__judge_out__ = repr(next_greater_elements([13, 7, 6, 12]))",
        "explanation": "7 và 6 đều gặp 12 ở bên phải."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "next_greater_elements([])",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(next_greater_elements([]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "next_greater_elements([5, 4, 3, 2, 1])",
        "expectedOutput": "[-1, -1, -1, -1, -1]",
        "testCode": "__judge_out__ = repr(next_greater_elements([5, 4, 3, 2, 1]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "next_greater_elements([2, 2, 2, 3])",
        "expectedOutput": "[3, 3, 3, -1]",
        "testCode": "__judge_out__ = repr(next_greater_elements([2, 2, 2, 3]))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "next_greater_elements([-10, -5, -15, 0, -2, 1])",
        "expectedOutput": "[-5, 0, 0, 1, 1, -1]",
        "testCode": "__judge_out__ = repr(next_greater_elements([-10, -5, -15, 0, -2, 1]))"
      }
    ]
  },
  {
    "id": 15,
    "code": "SQ05",
    "topic": "Monotonic Stack",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "stock_span",
    "title": "[SQ05]. Bài toán Nhịp chứng khoán (Stock Span Problem)",
    "description": "Cho danh sách giá cổ phiếu theo từng ngày `prices`. **Nhịp chứng khoán (span)** của ngày thứ `i` là số ngày liên tiếp tối đa tính ngược từ ngày `i` (bao gồm cả ngày `i`) mà giá cổ phiếu đều `<= prices[i]`.\n\nHãy viết hàm `stock_span(prices) -> list[int]` trong thời gian `O(n)` bằng **Monotonic Stack**.\n\nNguồn tham khảo: `TheAlgorithms/Python · data_structures/stacks/stock_span_problem.py`.",
    "inputFormat": "Hàm nhận `prices: list[int]`.",
    "outputFormat": "Trả về `list[int]` — nhịp chứng khoán của từng ngày.",
    "examplesInline": [
      "stock_span([100, 80, 60, 70, 60, 75, 85]) → [1, 1, 1, 2, 1, 4, 6]",
      "stock_span([10, 4, 5, 90, 120, 80]) → [1, 1, 2, 4, 5, 1]"
    ],
    "constraints": [
      "Độ phức tạp `O(n)` — dùng stack giảm ngặt lưu chỉ số ngày gần nhất có giá `> prices[i]`."
    ],
    "note": "Nếu chỉ số ngày gần nhất bên trái có giá lớn hơn hẳn `prices[i]` là `prev` (hoặc `-1` nếu không có), thì `span[i] = i - prev`.",
    "hints": [
      "Duy trì `stack` lưu chỉ số các ngày có giá giảm ngặt.",
      "Khi duyệt ngày `i`: `while stack and prices[stack[-1]] <= prices[i]: stack.pop()`.",
      "`span = i - stack[-1] if stack else i + 1`, rồi `stack.append(i)`."
    ],
    "starterPython": "def stock_span(prices):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def stock_span(prices):\n    res = []\n    stack = []\n    for i, p in enumerate(prices):\n        while stack and prices[stack[-1]] <= p:\n            stack.pop()\n        res.append(i - stack[-1] if stack else i + 1)\n        stack.append(i)\n    return res\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "stock_span([100, 80, 60, 70, 60, 75, 85])",
        "expectedOutput": "[1, 1, 1, 2, 1, 4, 6]",
        "testCode": "__judge_out__ = repr(stock_span([100, 80, 60, 70, 60, 75, 85]))",
        "explanation": "Ngày cuối giá 85 >= 75,60,70,60,80 → span = 6."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "stock_span([10, 4, 5, 90, 120, 80])",
        "expectedOutput": "[1, 1, 2, 4, 5, 1]",
        "testCode": "__judge_out__ = repr(stock_span([10, 4, 5, 90, 120, 80]))",
        "explanation": "Ngày 120 cao nhất từ đầu → span = 5."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "stock_span([])",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(stock_span([]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "stock_span([5, 5, 5, 5])",
        "expectedOutput": "[1, 2, 3, 4]",
        "testCode": "__judge_out__ = repr(stock_span([5, 5, 5, 5]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "stock_span([50, 40, 30, 20])",
        "expectedOutput": "[1, 1, 1, 1]",
        "testCode": "__judge_out__ = repr(stock_span([50, 40, 30, 20]))"
      }
    ]
  },
  {
    "id": 16,
    "code": "SQ06",
    "topic": "Monotonic Stack",
    "difficulty": "Khá",
    "judgeMode": "function",
    "functionName": "largest_rectangle_area",
    "title": "[SQ06]. Hình chữ nhật lớn nhất trong biểu đồ cột (Histogram)",
    "description": "Cho danh sách `heights` biểu diễn chiều cao của `n` cột liên tiếp (mỗi cột có bề rộng `1`). Hãy viết hàm `largest_rectangle_area(heights) -> int` tìm diện tích **hình chữ nhật lớn nhất** nằm gọn bên trong biểu đồ cột với độ phức tạp `O(n)`.\n\nNguồn tham khảo: `TheAlgorithms/Python · data_structures/stacks/largest_rectangle_histogram.py`.",
    "inputFormat": "Hàm nhận `heights: list[int]` (chiều cao không âm).",
    "outputFormat": "Trả về `int` — diện tích lớn nhất.",
    "examplesInline": [
      "largest_rectangle_area([2, 1, 5, 6, 2, 3]) → 10",
      "largest_rectangle_area([2, 4]) → 4"
    ],
    "constraints": [
      "Độ phức tạp `O(n)` bằng Monotonic Stack tăng dần."
    ],
    "note": "Thêm phần tử lính canh `0` vào cuối mảng để tự động xả hết stack. Khi gặp cột thấp hơn đỉnh stack, cột bị pop có biên phải là `i` và biên trái là đỉnh stack mới (hoặc `-1`), nên rộng `w = i - stack[-1] - 1`.",
    "hints": [
      "Duy trì `stack` lưu chỉ số các cột có chiều cao tăng dần.",
      "Duyệt `i` từ `0` đến `len(heights)` với `h = heights[i]` (và `0` tại `i == len(heights)`).",
      "Khi `stack and heights[stack[-1]] > h`: pop `top`, tính `w = i if not stack else i - stack[-1] - 1` và cập nhật `ans = max(ans, heights[top] * w)`."
    ],
    "starterPython": "def largest_rectangle_area(heights):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def largest_rectangle_area(heights):\n    stack = []\n    best = 0\n    n = len(heights)\n    for i in range(n + 1):\n        cur = heights[i] if i < n else 0\n        while stack and heights[stack[-1]] > cur:\n            h = heights[stack.pop()]\n            w = i if not stack else i - stack[-1] - 1\n            if h * w > best:\n                best = h * w\n        stack.append(i)\n    return best\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "largest_rectangle_area([2, 1, 5, 6, 2, 3])",
        "expectedOutput": "10",
        "testCode": "__judge_out__ = repr(largest_rectangle_area([2, 1, 5, 6, 2, 3]))",
        "explanation": "Hai cột 5 và 6 tạo hình chữ nhật 5 × 2 = 10."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "largest_rectangle_area([2, 4])",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(largest_rectangle_area([2, 4]))",
        "explanation": "Cột 4 (4×1) hoặc hai cột cao 2 (2×2) → 4."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "largest_rectangle_area([])",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(largest_rectangle_area([]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "largest_rectangle_area([6, 2, 5, 4, 5, 1, 6])",
        "expectedOutput": "12",
        "testCode": "__judge_out__ = repr(largest_rectangle_area([6, 2, 5, 4, 5, 1, 6]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "largest_rectangle_area([3, 3, 3, 3])",
        "expectedOutput": "12",
        "testCode": "__judge_out__ = repr(largest_rectangle_area([3, 3, 3, 3]))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "largest_rectangle_area([0, 9, 0])",
        "expectedOutput": "9",
        "testCode": "__judge_out__ = repr(largest_rectangle_area([0, 9, 0]))"
      }
    ]
  },
  {
    "id": 17,
    "code": "SQ07",
    "topic": "Monotonic Queue",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "sliding_window_maximum",
    "title": "[SQ07]. Giá trị lớn nhất cửa sổ trượt (Monotonic Deque)",
    "description": "Cho danh sách số nguyên `nums` và kích thước cửa sổ `k` (`1 <= k <= len(nums)`). Khi cửa sổ độ dài `k` trượt từ trái sang phải mỗi lần 1 vị trí, hãy viết hàm `sliding_window_maximum(nums, k) -> list[int]` trả về danh sách **giá trị lớn nhất** trong từng cửa sổ với độ phức tạp `O(n)`.\n\nNguồn tham khảo: `TheAlgorithms/Python · data_structures/queues/monotonic_queue.py`.",
    "inputFormat": "Hàm nhận `nums: list[int]` và `k: int`.",
    "outputFormat": "Trả về `list[int]` gồm `len(nums) - k + 1` giá trị lớn nhất.",
    "examplesInline": [
      "sliding_window_maximum([1, 3, -1, -3, 5, 3, 6, 7], 3) → [3, 3, 5, 5, 6, 7]",
      "sliding_window_maximum([9, 11], 2) → [11]"
    ],
    "constraints": [
      "Dùng `collections.deque` (hàng đợi đơn điệu giảm) đạt `O(n)`."
    ],
    "note": "Lưu chỉ số trong `deque` sao cho `nums[dq[0]]` luôn là lớn nhất của cửa sổ hiện tại: loại đầu nếu `dq[0] <= i - k`, loại cuối mọi chỉ số có giá trị `<= nums[i]` trước khi thêm `i`.",
    "hints": [
      "`from collections import deque`; khởi tạo `dq = deque()`.",
      "Loại chỉ số hết hạn bên trái: `if dq and dq[0] <= i - k: dq.popleft()`.",
      "Loại phần tử nhỏ hơn hoặc bằng bên phải: `while dq and nums[dq[-1]] <= nums[i]: dq.pop()`, sau đó `dq.append(i)`."
    ],
    "starterPython": "from collections import deque\n\ndef sliding_window_maximum(nums, k):\n    # Viết code Monotonic Deque của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "from collections import deque\n\n\ndef sliding_window_maximum(nums, k):\n    if not nums or k <= 0:\n        return []\n    dq = deque()\n    res = []\n    for i, x in enumerate(nums):\n        while dq and dq[0] <= i - k:\n            dq.popleft()\n        while dq and nums[dq[-1]] <= x:\n            dq.pop()\n        dq.append(i)\n        if i >= k - 1:\n            res.append(nums[dq[0]])\n    return res\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "sliding_window_maximum([1, 3, -1, -3, 5, 3, 6, 7], 3)",
        "expectedOutput": "[3, 3, 5, 5, 6, 7]",
        "testCode": "__judge_out__ = repr(sliding_window_maximum([1, 3, -1, -3, 5, 3, 6, 7], 3))",
        "explanation": "Các cửa sổ độ dài 3 có max lần lượt 3, 3, 5, 5, 6, 7."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "sliding_window_maximum([9, 11], 2)",
        "expectedOutput": "[11]",
        "testCode": "__judge_out__ = repr(sliding_window_maximum([9, 11], 2))",
        "explanation": "Một cửa sổ duy nhất [9, 11] → [11]."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "sliding_window_maximum([1], 1)",
        "expectedOutput": "[1]",
        "testCode": "__judge_out__ = repr(sliding_window_maximum([1], 1))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "sliding_window_maximum([7, 2, 4], 2)",
        "expectedOutput": "[7, 4]",
        "testCode": "__judge_out__ = repr(sliding_window_maximum([7, 2, 4], 2))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "sliding_window_maximum([5, 4, 3, 2, 1], 3)",
        "expectedOutput": "[5, 4, 3]",
        "testCode": "__judge_out__ = repr(sliding_window_maximum([5, 4, 3, 2, 1], 3))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "sliding_window_maximum([-7, -8, 7, 5, 7, 1, 6, 0], 4)",
        "expectedOutput": "[7, 7, 7, 7, 7]",
        "testCode": "__judge_out__ = repr(sliding_window_maximum([-7, -8, 7, 5, 7, 1, 6, 0], 4))"
      }
    ]
  },
  {
    "id": 18,
    "code": "SQ08",
    "topic": "Linked List & Hai con trỏ",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "detect_cycle_start",
    "title": "[SQ08]. Phát hiện chu trình Floyd (Thỏ & Rùa)",
    "description": "Một danh sách liên kết gồm `n` nút đánh số `0..n-1` (bắt đầu từ nút `0`) được biểu diễn bởi mảng `next_idx`, trong đó `next_idx[u]` là chỉ số nút kế tiếp của `u` (hoặc `-1` nếu `u` là nút cuối). Hãy viết hàm `detect_cycle_start(next_idx) -> int` dùng **thuật toán Floyd (Tortoise & Hare)** trả về chỉ số nút **bắt đầu chu trình**, hoặc `-1` nếu không có chu trình.\n\nNguồn tham khảo: `TheAlgorithms/Python · data_structures/linked_list/floyds_cycle_detection.py`.",
    "inputFormat": "Hàm nhận `next_idx: list[int]` (bắt đầu đi từ nút `0`).",
    "outputFormat": "Trả về `int` — chỉ số nút vào chu trình, hoặc `-1`.",
    "examplesInline": [
      "detect_cycle_start([1, 2, 3, 1]) → 1 (0→1→2→3→1)",
      "detect_cycle_start([1, 2, -1]) → -1 (không có chu trình)"
    ],
    "constraints": [
      "Thời gian `O(n)`, bộ nhớ phụ `O(1)` theo thuật toán Floyd (không dùng `set` lưu nút đã thăm)."
    ],
    "note": "Giai đoạn 1: `slow` đi 1 bước, `fast` đi 2 bước cho đến khi gặp nhau (hoặc chạm `-1`). Giai đoạn 2: đưa `slow = 0`, cả `slow` và `fast` cùng đi 1 bước — điểm gặp nhau thứ hai chính là nút đầu chu trình!",
    "hints": [
      "Nếu `not next_idx`: trả về `-1`. Khởi tạo `slow = fast = 0`.",
      "Lặp: nếu `fast == -1 or next_idx[fast] == -1` thì trả về `-1`; ngược lại `slow = next_idx[slow]`, `fast = next_idx[next_idx[fast]]`; dừng khi `slow == fast`.",
      "Đặt `slow = 0`, lặp `while slow != fast: slow = next_idx[slow]; fast = next_idx[fast]`, trả về `slow`."
    ],
    "starterPython": "def detect_cycle_start(next_idx):\n    # Viết code thuật toán Floyd (Thỏ & Rùa) của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def detect_cycle_start(next_idx):\n    if not next_idx:\n        return -1\n    slow = fast = 0\n    while True:\n        if fast == -1 or next_idx[fast] == -1:\n            return -1\n        slow = next_idx[slow]\n        fast = next_idx[next_idx[fast]]\n        if slow == fast:\n            break\n    slow = 0\n    while slow != fast:\n        slow = next_idx[slow]\n        fast = next_idx[fast]\n    return slow\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "detect_cycle_start([1, 2, 3, 1])",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(detect_cycle_start([1, 2, 3, 1]))",
        "explanation": "0 → 1 → 2 → 3 → 1: chu trình bắt đầu tại nút 1."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "detect_cycle_start([1, 2, -1])",
        "expectedOutput": "-1",
        "testCode": "__judge_out__ = repr(detect_cycle_start([1, 2, -1]))",
        "explanation": "Kết thúc ở -1 nên không có chu trình."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "detect_cycle_start([0])",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(detect_cycle_start([0]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "detect_cycle_start([-1])",
        "expectedOutput": "-1",
        "testCode": "__judge_out__ = repr(detect_cycle_start([-1]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "detect_cycle_start([1, 2, 3, 4, 2])",
        "expectedOutput": "2",
        "testCode": "__judge_out__ = repr(detect_cycle_start([1, 2, 3, 4, 2]))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "detect_cycle_start([1, 0])",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(detect_cycle_start([1, 0]))"
      }
    ]
  },
  {
    "id": 19,
    "code": "SQ09",
    "topic": "Linked List & Hai con trỏ",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "reverse_k_group_list",
    "title": "[SQ09]. Đảo ngược danh sách liên kết theo từng nhóm K",
    "description": "Cho danh sách giá trị `values` của một danh sách liên kết đơn và số nguyên dương `k`. Hãy viết hàm `reverse_k_group_list(values, k) -> list[int]` đảo ngược từng nhóm liên tiếp gồm đúng `k` nút; nếu phần dư cuối cùng có **ít hơn `k` nút** thì giữ nguyên thứ tự.\n\nNguồn tham khảo: `TheAlgorithms/Python · data_structures/linked_list/reverse_k_group.py`.",
    "inputFormat": "Hàm nhận `values: list[int]` và `k: int` (`k >= 1`).",
    "outputFormat": "Trả về `list[int]` kết quả sau khi đảo từng nhóm `k` phần tử.",
    "examplesInline": [
      "reverse_k_group_list([1, 2, 3, 4, 5], 2) → [2, 1, 4, 3, 5]",
      "reverse_k_group_list([1, 2, 3, 4, 5], 3) → [3, 2, 1, 4, 5]"
    ],
    "constraints": [
      "Thời gian `O(n)`. Có thể xây nút Linked List hoặc xử lý từng đoạn độ dài `k`."
    ],
    "note": "Nếu cài bằng nút Linked List: với mỗi nhóm kiểm tra đủ `k` nút rồi đảo con trỏ `next` của `k` nút đó và nối lại với phần trước/sau.",
    "hints": [
      "Nếu `k <= 1` hoặc `len(values) < k`, trả về `values[:]`.",
      "Xây các nút `Node(val, next)` hoặc duyệt từng block `i = 0, k, 2k, ...`.",
      "Chỉ đảo khi `i + k <= len(values)`; phần dư cuối giữ nguyên."
    ],
    "starterPython": "def reverse_k_group_list(values, k):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def reverse_k_group_list(values, k):\n    if k <= 1:\n        return values[:]\n    res = values[:]\n    n = len(res)\n    for i in range(0, n, k):\n        if i + k <= n:\n            res[i : i + k] = res[i : i + k][::-1]\n    return res\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "reverse_k_group_list([1, 2, 3, 4, 5], 2)",
        "expectedOutput": "[2, 1, 4, 3, 5]",
        "testCode": "__judge_out__ = repr(reverse_k_group_list([1, 2, 3, 4, 5], 2))",
        "explanation": "Đảo [1,2] và [3,4], giữ nguyên [5]."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "reverse_k_group_list([1, 2, 3, 4, 5], 3)",
        "expectedOutput": "[3, 2, 1, 4, 5]",
        "testCode": "__judge_out__ = repr(reverse_k_group_list([1, 2, 3, 4, 5], 3))",
        "explanation": "Đảo [1,2,3], giữ nguyên [4,5]."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "reverse_k_group_list([1, 2, 3, 4], 4)",
        "expectedOutput": "[4, 3, 2, 1]",
        "testCode": "__judge_out__ = repr(reverse_k_group_list([1, 2, 3, 4], 4))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "reverse_k_group_list([1, 2, 3], 1)",
        "expectedOutput": "[1, 2, 3]",
        "testCode": "__judge_out__ = repr(reverse_k_group_list([1, 2, 3], 1))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "reverse_k_group_list([], 3)",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(reverse_k_group_list([], 3))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "reverse_k_group_list([10, 20, 30, 40, 50, 60], 2)",
        "expectedOutput": "[20, 10, 40, 30, 60, 50]",
        "testCode": "__judge_out__ = repr(reverse_k_group_list([10, 20, 30, 40, 50, 60], 2))"
      }
    ]
  },
  {
    "id": 20,
    "code": "SQ10",
    "topic": "Linked List & Hai con trỏ",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "count_subarrays_with_sum",
    "title": "[SQ10]. Đếm đoạn con có tổng bằng K (Prefix Sum + Hash Map)",
    "description": "Cho danh sách số nguyên `nums` (có thể chứa **số âm và số 0**) và số nguyên `target`. Hãy viết hàm `count_subarrays_with_sum(nums, target) -> int` đếm số **mảng con liên tiếp** có tổng đúng bằng `target` trong thời gian `O(n)`.\n\nNguồn tham khảo: `TheAlgorithms/Python · data_structures/arrays/prefix_sum.py`.",
    "inputFormat": "Hàm nhận `nums: list[int]` và `target: int`.",
    "outputFormat": "Trả về `int` — số mảng con liên tiếp có tổng bằng `target`.",
    "examplesInline": [
      "count_subarrays_with_sum([1, 1, 1], 2) → 2",
      "count_subarrays_with_sum([1, 2, 3], 3) → 2 ([1,2] và [3])"
    ],
    "constraints": [
      "Thời gian `O(n)` bằng kỹ thuật mảng cộng dồn (Prefix Sum) kết hợp `dict`."
    ],
    "note": "Tổng đoạn `[l..r]` bằng `prefix[r] - prefix[l - 1] = target` ⇔ `prefix[l - 1] = prefix[r] - target`. Lưu tần suất các tổng tiền tố đã gặp vào `dict` (khởi tạo `{0: 1}`).",
    "hints": [
      "Khởi tạo `seen = {0: 1}`, `cur = 0`, `ans = 0`.",
      "Với mỗi `x` trong `nums`: `cur += x`, cộng `ans += seen.get(cur - target, 0)`.",
      "Cập nhật `seen[cur] = seen.get(cur, 0) + 1`."
    ],
    "starterPython": "def count_subarrays_with_sum(nums, target):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def count_subarrays_with_sum(nums, target):\n    seen = {0: 1}\n    cur = 0\n    ans = 0\n    for x in nums:\n        cur += x\n        ans += seen.get(cur - target, 0)\n        seen[cur] = seen.get(cur, 0) + 1\n    return ans\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "count_subarrays_with_sum([1, 1, 1], 2)",
        "expectedOutput": "2",
        "testCode": "__judge_out__ = repr(count_subarrays_with_sum([1, 1, 1], 2))",
        "explanation": "Hai đoạn [1, 1] tại (0..1) và (1..2)."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "count_subarrays_with_sum([1, 2, 3], 3)",
        "expectedOutput": "2",
        "testCode": "__judge_out__ = repr(count_subarrays_with_sum([1, 2, 3], 3))",
        "explanation": "Đoạn [1, 2] và đoạn [3]."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "count_subarrays_with_sum([0, 0, 0], 0)",
        "expectedOutput": "6",
        "testCode": "__judge_out__ = repr(count_subarrays_with_sum([0, 0, 0], 0))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "count_subarrays_with_sum([3, 4, 7, 2, -3, 1, 4, 2], 7)",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(count_subarrays_with_sum([3, 4, 7, 2, -3, 1, 4, 2], 7))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "count_subarrays_with_sum([-1, -1, 1], 0)",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(count_subarrays_with_sum([-1, -1, 1], 0))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "count_subarrays_with_sum([], 0)",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(count_subarrays_with_sum([], 0))"
      }
    ]
  }
];

window.ALGO4_PROBLEMS = [
  {
    "id": 21,
    "code": "GB01",
    "topic": "Tham lam (Greedy)",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "activity_selection",
    "title": "[GB01]. Lập lịch chọn nhiều hoạt động nhất (Activity Selection)",
    "description": "Cho danh sách các khoảng thời gian hoạt động `intervals = [(start, end), ...]` với `start < end`. Hai hoạt động không chồng lấn nếu hoạt động sau có `start >= end` của hoạt động trước. Hãy viết hàm `activity_selection(intervals) -> int` trả về **số lượng hoạt động tối đa** có thể chọn.\n\nNguồn tham khảo: `TheAlgorithms/Python · greedy_methods/activity_selection.py`.",
    "inputFormat": "Hàm nhận `intervals: list[tuple[int, int]]`.",
    "outputFormat": "Trả về `int` — số lượng hoạt động tối đa không giao nhau.",
    "examplesInline": [
      "activity_selection([(1, 4), (3, 5), (0, 6), (5, 7), (8, 9), (5, 9)]) → 3",
      "activity_selection([(1, 2), (2, 3), (3, 4)]) → 3"
    ],
    "constraints": [
      "Sắp xếp theo thời điểm **kết thúc tăng dần** rồi chọn tham lam — `O(n log n)`."
    ],
    "note": "Chiến lược tham lam kinh điển: luôn ưu tiên chọn hoạt động kết thúc sớm nhất có thể để chừa nhiều thời gian nhất cho các hoạt động phía sau.",
    "hints": [
      "Sắp xếp `intervals` tăng dần theo `end` (`key=lambda x: x[1]`).",
      "Theo dõi `last_end = -inf` và `count = 0`.",
      "Nếu `start >= last_end`: tăng `count += 1` và cập nhật `last_end = end`."
    ],
    "starterPython": "def activity_selection(intervals):\n    # Viết code Tham lam của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def activity_selection(intervals):\n    sorted_iv = sorted(intervals, key=lambda x: (x[1], x[0]))\n    count = 0\n    last_end = float(\"-inf\")\n    for s, e in sorted_iv:\n        if s >= last_end:\n            count += 1\n            last_end = e\n    return count\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "activity_selection([(1, 4), (3, 5), (0, 6), (5, 7), (8, 9), (5, 9)])",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(activity_selection([(1, 4), (3, 5), (0, 6), (5, 7), (8, 9), (5, 9)]))",
        "explanation": "Chọn (1,4), (5,7), (8,9) → 3 hoạt động."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "activity_selection([(1, 2), (2, 3), (3, 4)])",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(activity_selection([(1, 2), (2, 3), (3, 4)]))",
        "explanation": "Tiếp giáp nhau vẫn hợp lệ → 3."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "activity_selection([])",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(activity_selection([]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "activity_selection([(1, 10), (2, 3), (4, 5), (6, 7)])",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(activity_selection([(1, 10), (2, 3), (4, 5), (6, 7)]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "activity_selection([(1, 5), (1, 5), (1, 5)])",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(activity_selection([(1, 5), (1, 5), (1, 5)]))"
      }
    ]
  },
  {
    "id": 22,
    "code": "GB02",
    "topic": "Tham lam (Greedy)",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "fractional_knapsack",
    "title": "[GB02]. Cái túi phân số (Fractional Knapsack)",
    "description": "Có `n` vật phẩm với khối lượng `weights[i]` và giá trị `values[i]`, cùng sức chứa túi `capacity`. Ta được phép **chia nhỏ vật phẩm** (lấy một phần tỷ lệ bất kỳ). Hãy viết hàm `fractional_knapsack(weights, values, capacity) -> float` trả về **tổng giá trị lớn nhất** (làm tròn 4 chữ số thập phân).\n\nNguồn tham khảo: `TheAlgorithms/Python · greedy_methods/fractional_knapsack.py`.",
    "inputFormat": "Hàm nhận `weights: list[float]`, `values: list[float]` và `capacity: float`.",
    "outputFormat": "Trả về `float` — tổng giá trị lớn nhất làm tròn `round(val, 4)`.",
    "examplesInline": [
      "fractional_knapsack([10, 20, 30], [60, 100, 120], 50) → 240.0",
      "fractional_knapsack([10, 20], [60, 100], 15) → 85.0"
    ],
    "constraints": [
      "Sắp xếp vật phẩm theo đơn giá `value / weight` giảm dần — `O(n log n)`."
    ],
    "note": "Khác với 0/1 Knapsack (cần Quy hoạch động), bài toán cái túi phân số giải tối ưu tuyệt đối bằng Tham lam theo tỷ lệ `value / weight` giảm dần.",
    "hints": [
      "Ghép `(v / w, w, v)` cho mỗi vật có `w > 0` và sắp xếp giảm dần theo `v / w`.",
      "Lấy trọn vật nếu `w <= rem`, ngược lại lấy phần `rem` với giá trị `v * (rem / w)` rồi dừng.",
      "Trả về `round(total, 4)`."
    ],
    "starterPython": "def fractional_knapsack(weights, values, capacity):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def fractional_knapsack(weights, values, capacity):\n    items = sorted(\n        [(v / w, w, v) for w, v in zip(weights, values) if w > 0],\n        key=lambda x: x[0],\n        reverse=True,\n    )\n    rem = float(capacity)\n    total = 0.0\n    for ratio, w, v in items:\n        if rem <= 0:\n            break\n        take = min(rem, float(w))\n        total += take * ratio\n        rem -= take\n    return round(total, 4)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "fractional_knapsack([10, 20, 30], [60, 100, 120], 50)",
        "expectedOutput": "240.0",
        "testCode": "__judge_out__ = repr(fractional_knapsack([10, 20, 30], [60, 100, 120], 50))",
        "explanation": "Lấy hết vật 1 (60), vật 2 (100) và 2/3 vật 3 (80) = 240.0."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "fractional_knapsack([10, 20], [60, 100], 15)",
        "expectedOutput": "85.0",
        "testCode": "__judge_out__ = repr(fractional_knapsack([10, 20], [60, 100], 15))",
        "explanation": "Lấy hết vật 1 (60) + 5/20 vật 2 (25) = 85.0."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "fractional_knapsack([10, 20], [60, 100], 0)",
        "expectedOutput": "0.0",
        "testCode": "__judge_out__ = repr(fractional_knapsack([10, 20], [60, 100], 0))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "fractional_knapsack([3, 5, 2], [10, 20, 7], 7)",
        "expectedOutput": "27.0",
        "testCode": "__judge_out__ = repr(fractional_knapsack([3, 5, 2], [10, 20, 7], 7))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "fractional_knapsack([5], [100], 100)",
        "expectedOutput": "100.0",
        "testCode": "__judge_out__ = repr(fractional_knapsack([5], [100], 100))"
      }
    ]
  },
  {
    "id": 23,
    "code": "GB03",
    "topic": "Tham lam (Greedy)",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "can_complete_circuit",
    "title": "[GB03]. Vòng tròn Trạm xăng (Gas Station)",
    "description": "Trên đường tròn có `n` trạm xăng. Trạm `i` cấp `gas[i]` lít xăng và cần `cost[i]` lít để đi tới trạm `(i + 1) % n`. Xe khởi hành với bình rỗng. Hãy viết hàm `can_complete_circuit(gas, cost) -> int` trả về **chỉ số trạm xuất phát nhỏ nhất** để đi trọn 1 vòng, hoặc `-1` nếu không thể.\n\nNguồn tham khảo: `TheAlgorithms/Python · greedy_methods/gas_station.py`.",
    "inputFormat": "Hàm nhận `gas: list[int]` và `cost: list[int]` cùng độ dài `n`.",
    "outputFormat": "Trả về `int` — chỉ số trạm xuất phát, hoặc `-1`.",
    "examplesInline": [
      "can_complete_circuit([1, 2, 3, 4, 5], [3, 4, 5, 1, 2]) → 3",
      "can_complete_circuit([2, 3, 4], [3, 4, 3]) → -1"
    ],
    "constraints": [
      "Độ phức tạp `O(n)` thời gian, `O(1)` bộ nhớ."
    ],
    "note": "Nếu `sum(gas) < sum(cost)` thì chắc chắn vô nghiệm (`-1`). Nếu đi từ `start` bị âm xăng tại `i` thì mọi trạm từ `start` đến `i` đều không thể làm điểm xuất phát → đặt `start = i + 1` và `tank = 0`.",
    "hints": [
      "Kiểm tra `if sum(gas) < sum(cost): return -1`.",
      "Duyệt `i` từ `0` đến `n - 1`: `tank += gas[i] - cost[i]`.",
      "Nếu `tank < 0`: đặt `start = i + 1` và `tank = 0`."
    ],
    "starterPython": "def can_complete_circuit(gas, cost):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def can_complete_circuit(gas, cost):\n    if sum(gas) < sum(cost):\n        return -1\n    start = 0\n    tank = 0\n    for i in range(len(gas)):\n        tank += gas[i] - cost[i]\n        if tank < 0:\n            start = i + 1\n            tank = 0\n    return start\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "can_complete_circuit([1, 2, 3, 4, 5], [3, 4, 5, 1, 2])",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(can_complete_circuit([1, 2, 3, 4, 5], [3, 4, 5, 1, 2]))",
        "explanation": "Xuất phát tại trạm 3 đi đủ 1 vòng."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "can_complete_circuit([2, 3, 4], [3, 4, 3])",
        "expectedOutput": "-1",
        "testCode": "__judge_out__ = repr(can_complete_circuit([2, 3, 4], [3, 4, 3]))",
        "explanation": "Tổng gas 9 < tổng cost 10 → -1."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "can_complete_circuit([5, 1, 2, 3, 4], [4, 4, 1, 5, 1])",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(can_complete_circuit([5, 1, 2, 3, 4], [4, 4, 1, 5, 1]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "can_complete_circuit([4], [4])",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(can_complete_circuit([4], [4]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "can_complete_circuit([2], [3])",
        "expectedOutput": "-1",
        "testCode": "__judge_out__ = repr(can_complete_circuit([2], [3]))"
      }
    ]
  },
  {
    "id": 24,
    "code": "GB04",
    "topic": "Tham lam (Greedy)",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "optimal_merge_cost",
    "title": "[GB04]. Nối dây / Gộp file chi phí nhỏ nhất (Optimal Merge Pattern)",
    "description": "Cho danh sách độ dài các đoạn dây (hoặc kích thước file) `lengths`. Mỗi lần bạn nối 2 đoạn có độ dài `a` và `b` thành 1 đoạn dài `a + b` với chi phí bằng `a + b`. Hãy viết hàm `optimal_merge_cost(lengths) -> int` tìm **tổng chi phí nhỏ nhất** để nối tất cả thành 1 đoạn duy nhất.\n\nNguồn tham khảo: `TheAlgorithms/Python · greedy_methods/optimal_merge_pattern.py`.",
    "inputFormat": "Hàm nhận `lengths: list[int]` (số nguyên dương).",
    "outputFormat": "Trả về `int` — tổng chi phí nhỏ nhất (nếu có `<= 1` đoạn thì chi phí là `0`).",
    "examplesInline": [
      "optimal_merge_cost([2, 3, 4]) → 14 (2+3=5, 5+4=9 → 14)",
      "optimal_merge_cost([5, 10, 20, 30, 30]) → 165"
    ],
    "constraints": [
      "Sử dụng Min-Heap (`heapq`) đạt `O(n log n)` — chính là nguyên lý cây Huffman!"
    ],
    "note": "Luôn chọn 2 đoạn ngắn nhất để nối trước bằng Min-Heap: rút 2 phần tử nhỏ nhất `a, b`, cộng `a + b` vào tổng chi phí rồi đẩy `a + b` lại vào heap.",
    "hints": [
      "`import heapq`; sao chép `h = lengths[:]`; `heapq.heapify(h)`.",
      "Lặp `while len(h) > 1`: lấy `a = heapq.heappop(h)`, `b = heapq.heappop(h)`.",
      "Cộng `cost += a + b` và đẩy `heapq.heappush(h, a + b)`."
    ],
    "starterPython": "import heapq\n\ndef optimal_merge_cost(lengths):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "import heapq\n\n\ndef optimal_merge_cost(lengths):\n    if len(lengths) <= 1:\n        return 0\n    h = lengths[:]\n    heapq.heapify(h)\n    cost = 0\n    while len(h) > 1:\n        merged = heapq.heappop(h) + heapq.heappop(h)\n        cost += merged\n        heapq.heappush(h, merged)\n    return cost\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "optimal_merge_cost([2, 3, 4])",
        "expectedOutput": "14",
        "testCode": "__judge_out__ = repr(optimal_merge_cost([2, 3, 4]))",
        "explanation": "(2+3)=5 rồi (5+4)=9 → tổng 14."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "optimal_merge_cost([5, 10, 20, 30, 30])",
        "expectedOutput": "205",
        "testCode": "__judge_out__ = repr(optimal_merge_cost([5, 10, 20, 30, 30]))",
        "explanation": "5+10=15, 15+20=35, 30+30=60, 35+60=95 → 165."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "optimal_merge_cost([])",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(optimal_merge_cost([]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "optimal_merge_cost([10])",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(optimal_merge_cost([10]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "optimal_merge_cost([4, 3, 2, 6])",
        "expectedOutput": "29",
        "testCode": "__judge_out__ = repr(optimal_merge_cost([4, 3, 2, 6]))"
      }
    ]
  },
  {
    "id": 25,
    "code": "GB05",
    "topic": "Quay lui (Backtracking)",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "all_permutations",
    "title": "[GB05]. Sinh tất cả hoán vị (All Permutations)",
    "description": "Cho danh sách gồm các số nguyên **phân biệt** `nums`. Hãy viết hàm `all_permutations(nums) -> list[list[int]]` sinh tất cả các hoán vị bằng **Quay lui (Backtracking)** và trả về theo **thứ tự từ điển tăng dần**.\n\nNguồn tham khảo: `TheAlgorithms/Python · backtracking/all_permutations.py`.",
    "inputFormat": "Hàm nhận `nums: list[int]` gồm các phần tử phân biệt (`0 <= len(nums) <= 7`).",
    "outputFormat": "Trả về `list[list[int]]` chứa đủ `n!` hoán vị theo thứ tự từ điển tăng dần.",
    "examplesInline": [
      "all_permutations([1, 2, 3]) → [[1,2,3], [1,3,2], [2,1,3], [2,3,1], [3,1,2], [3,2,1]]",
      "all_permutations([2, 1]) → [[1, 2], [2, 1]]"
    ],
    "constraints": [
      "Tự cài đặt bằng đệ quy quay lui — không dùng `itertools.permutations`."
    ],
    "note": "Sắp xếp `nums` tăng dần trước khi quay lui, dùng mảng `used` để đánh dấu phần tử đã chọn → các hoán vị sinh ra tự động theo đúng thứ tự từ điển.",
    "hints": [
      "Sắp xếp `a = sorted(nums)` và khởi tạo `used = [False] * len(a)`, `path = []`, `res = []`.",
      "Khi `len(path) == len(a)`: thêm `path[:]` vào `res`.",
      "Duyệt `i` từ `0..n-1`: nếu chưa `used[i]` thì đánh dấu, `path.append(a[i])`, đệ quy, rồi hoàn tác (backtrack)."
    ],
    "starterPython": "def all_permutations(nums):\n    # Viết code Quay lui của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def all_permutations(nums):\n    a = sorted(nums)\n    n = len(a)\n    used = [False] * n\n    path = []\n    res = []\n\n    def dfs():\n        if len(path) == n:\n            res.append(path[:])\n            return\n        for i in range(n):\n            if not used[i]:\n                used[i] = True\n                path.append(a[i])\n                dfs()\n                path.pop()\n                used[i] = False\n\n    dfs()\n    return res\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "all_permutations([1, 2, 3])",
        "expectedOutput": "[[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]",
        "testCode": "__judge_out__ = repr(all_permutations([1, 2, 3]))",
        "explanation": "3! = 6 hoán vị theo thứ tự từ điển."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "all_permutations([2, 1])",
        "expectedOutput": "[[1, 2], [2, 1]]",
        "testCode": "__judge_out__ = repr(all_permutations([2, 1]))",
        "explanation": "Sắp xếp trước để ra [[1, 2], [2, 1]]."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "all_permutations([5])",
        "expectedOutput": "[[5]]",
        "testCode": "__judge_out__ = repr(all_permutations([5]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "all_permutations([])",
        "expectedOutput": "[[]]",
        "testCode": "__judge_out__ = repr(all_permutations([]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "all_permutations([3, 1, 2, 4])",
        "expectedOutput": "[[1, 2, 3, 4], [1, 2, 4, 3], [1, 3, 2, 4], [1, 3, 4, 2], [1, 4, 2, 3], [1, 4, 3, 2], [2, 1, 3, 4], [2, 1, 4, 3], [2, 3, 1, 4], [2, 3, 4, 1], [2, 4, 1, 3], [2, 4, 3, 1], [3, 1, 2, 4], [3, 1, 4, 2], [3, 2, 1, 4], [3, 2, 4, 1], [3, 4, 1, 2], [3, 4, 2, 1], [4, 1, 2, 3], [4, 1, 3, 2], [4, 2, 1, 3], [4, 2, 3, 1], [4, 3, 1, 2], [4, 3, 2, 1]]",
        "testCode": "__judge_out__ = repr(all_permutations([3, 1, 2, 4]))"
      }
    ]
  },
  {
    "id": 26,
    "code": "GB06",
    "topic": "Quay lui (Backtracking)",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "combination_sum",
    "title": "[GB06]. Tổ hợp có tổng bằng Target (Combination Sum)",
    "description": "Cho danh sách số nguyên dương phân biệt `candidates` và số nguyên dương `target`. Mỗi số trong `candidates` có thể được **chọn nhiều lần**. Hãy viết hàm `combination_sum(candidates, target) -> list[list[int]]` trả về tất cả các tổ hợp (mỗi tổ hợp tăng dần, danh sách kết quả theo thứ tự từ điển) có tổng đúng bằng `target`.\n\nNguồn tham khảo: `TheAlgorithms/Python · backtracking/combination_sum.py`.",
    "inputFormat": "Hàm nhận `candidates: list[int]` và `target: int`.",
    "outputFormat": "Trả về `list[list[int]]` chứa mọi tổ hợp hợp lệ.",
    "examplesInline": [
      "combination_sum([2, 3, 6, 7], 7) → [[2, 2, 3], [7]]",
      "combination_sum([2, 3, 5], 8) → [[2, 2, 2, 2], [2, 3, 3], [3, 5]]"
    ],
    "constraints": [
      "Dùng quay lui kèm cắt nhánh (pruning) khi `candidates[i] > rem`."
    ],
    "note": "Sắp xếp `candidates` tăng dần. Khi gọi đệ quy chọn phần tử tại chỉ số `i`, truyền lại `start = i` (được phép chọn lại chính nó nhưng không quay về chỉ số `< i` để tránh trùng tổ hợp).",
    "hints": [
      "`cands = sorted(candidates)`.",
      "Hàm `dfs(start, rem)`: nếu `rem == 0` lưu `path[:]` và `return`.",
      "Duyệt `i` từ `start`: nếu `cands[i] > rem: break` (cắt nhánh), chọn `cands[i]` rồi gọi `dfs(i, rem - cands[i])`."
    ],
    "starterPython": "def combination_sum(candidates, target):\n    # Viết code Quay lui của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def combination_sum(candidates, target):\n    cands = sorted(candidates)\n    res = []\n    path = []\n\n    def dfs(start, rem):\n        if rem == 0:\n            res.append(path[:])\n            return\n        for i in range(start, len(cands)):\n            if cands[i] > rem:\n                break\n            path.append(cands[i])\n            dfs(i, rem - cands[i])\n            path.pop()\n\n    dfs(0, target)\n    return res\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "combination_sum([2, 3, 6, 7], 7)",
        "expectedOutput": "[[2, 2, 3], [7]]",
        "testCode": "__judge_out__ = repr(combination_sum([2, 3, 6, 7], 7))",
        "explanation": "2+2+3=7 và 7=7."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "combination_sum([2, 3, 5], 8)",
        "expectedOutput": "[[2, 2, 2, 2], [2, 3, 3], [3, 5]]",
        "testCode": "__judge_out__ = repr(combination_sum([2, 3, 5], 8))",
        "explanation": "3 tổ hợp hợp lệ."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "combination_sum([2], 1)",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(combination_sum([2], 1))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "combination_sum([3, 2], 6)",
        "expectedOutput": "[[2, 2, 2], [3, 3]]",
        "testCode": "__judge_out__ = repr(combination_sum([3, 2], 6))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "combination_sum([1, 4], 4)",
        "expectedOutput": "[[1, 1, 1, 1], [4]]",
        "testCode": "__judge_out__ = repr(combination_sum([1, 4], 4))"
      }
    ]
  },
  {
    "id": 27,
    "code": "GB07",
    "topic": "Quay lui (Backtracking)",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "generate_parentheses",
    "title": "[GB07]. Sinh tất cả dãy ngoặc hợp lệ (Generate Parentheses)",
    "description": "Cho số nguyên dương `n`. Hãy viết hàm `generate_parentheses(n) -> list[str]` sinh tất cả các chuỗi gồm `n` cặp dấu ngoặc tròn `(` `)` hợp lệ, theo thứ tự từ điển tăng dần (`'('` đứng trước `')'`).\n\nNguồn tham khảo: `TheAlgorithms/Python · backtracking/generate_parentheses.py`.",
    "inputFormat": "Hàm nhận `n: int` (`1 <= n <= 8`).",
    "outputFormat": "Trả về `list[str]` gồm `C_n` (số Catalan thứ `n`) chuỗi ngoặc hợp lệ.",
    "examplesInline": [
      "generate_parentheses(3) → ['((()))', '(()())', '(())()', '()(())', '()()()']",
      "generate_parentheses(1) → ['()']"
    ],
    "constraints": [
      "Dùng quay lui theo dõi số ngoặc mở `opened` và đóng `closed`."
    ],
    "note": "Ta chỉ được thêm `'('` khi `opened < n`, và chỉ được thêm `')'` khi `closed < opened`.",
    "hints": [
      "Hàm `dfs(opened, closed, cur)`: nếu `len(cur) == 2 * n` lưu lại.",
      "Nếu `opened < n`: thử thêm `'('` trước (để kết quả tự đúng thứ tự từ điển).",
      "Nếu `closed < opened`: thử thêm `')'`."
    ],
    "starterPython": "def generate_parentheses(n):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def generate_parentheses(n):\n    res = []\n\n    def dfs(opened, closed, cur):\n        if len(cur) == 2 * n:\n            res.append(\"\".join(cur))\n            return\n        if opened < n:\n            cur.append(\"(\")\n            dfs(opened + 1, closed, cur)\n            cur.pop()\n        if closed < opened:\n            cur.append(\")\")\n            dfs(opened, closed + 1, cur)\n            cur.pop()\n\n    dfs(0, 0, [])\n    return res\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "generate_parentheses(3)",
        "expectedOutput": "['((()))', '(()())', '(())()', '()(())', '()()()']",
        "testCode": "__judge_out__ = repr(generate_parentheses(3))",
        "explanation": "Số Catalan C_3 = 5 cách."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "generate_parentheses(1)",
        "expectedOutput": "['()']",
        "testCode": "__judge_out__ = repr(generate_parentheses(1))",
        "explanation": "1 cách duy nhất: ['()']."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "generate_parentheses(2)",
        "expectedOutput": "['(())', '()()']",
        "testCode": "__judge_out__ = repr(generate_parentheses(2))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "generate_parentheses(4)",
        "expectedOutput": "['(((())))', '((()()))', '((())())', '((()))()', '(()(()))', '(()()())', '(()())()', '(())(())', '(())()()', '()((()))', '()(()())', '()(())()', '()()(())', '()()()()']",
        "testCode": "__judge_out__ = repr(generate_parentheses(4))"
      }
    ]
  },
  {
    "id": 28,
    "code": "GB08",
    "topic": "Quay lui (Backtracking)",
    "difficulty": "Khá",
    "judgeMode": "function",
    "functionName": "count_n_queens",
    "title": "[GB08]. Bài toán N Quân Hậu (N-Queens)",
    "description": "Cho bàn cờ kích thước `n × n`. Hãy viết hàm `count_n_queens(n) -> int` đếm số cách đặt `n` quân hậu lên bàn cờ sao cho **không có hai quân hậu nào ăn nhau** (cùng hàng, cùng cột hoặc cùng đường chéo).\n\nNguồn tham khảo: `TheAlgorithms/Python · backtracking/n_queens.py`.",
    "inputFormat": "Hàm nhận `n: int` (`1 <= n <= 11`).",
    "outputFormat": "Trả về `int` — tổng số nghiệm hợp lệ.",
    "examplesInline": [
      "count_n_queens(4) → 2",
      "count_n_queens(8) → 92"
    ],
    "constraints": [
      "Dùng quay lui theo từng hàng, đánh dấu cột & hai đường chéo trong `O(1)`."
    ],
    "note": "Trên bàn cờ, các ô cùng đường chéo chính có `row - col` bằng nhau; cùng đường chéo phụ có `row + col` bằng nhau. Dùng 3 `set` (hoặc bitmask) kiểm tra va chạm trong `O(1)`.",
    "hints": [
      "Đặt từng quân hậu vào hàng `r = 0..n-1`.",
      "Dùng 3 tập `cols`, `diag1` (`r - c`), `diag2` (`r + c`).",
      "Nếu `c` hợp lệ thì đánh dấu, đệ quy sang `r + 1`, rồi bỏ đánh dấu."
    ],
    "starterPython": "def count_n_queens(n):\n    # Viết code N-Queens của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def count_n_queens(n):\n    cols = set()\n    diag1 = set()\n    diag2 = set()\n\n    def dfs(r):\n        if r == n:\n            return 1\n        total = 0\n        for c in range(n):\n            if c in cols or (r - c) in diag1 or (r + c) in diag2:\n                continue\n            cols.add(c)\n            diag1.add(r - c)\n            diag2.add(r + c)\n            total += dfs(r + 1)\n            cols.remove(c)\n            diag1.remove(r - c)\n            diag2.remove(r + c)\n        return total\n\n    return dfs(0)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "count_n_queens(4)",
        "expectedOutput": "2",
        "testCode": "__judge_out__ = repr(count_n_queens(4))",
        "explanation": "Bàn cờ 4×4 có 2 cách đặt."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "count_n_queens(8)",
        "expectedOutput": "92",
        "testCode": "__judge_out__ = repr(count_n_queens(8))",
        "explanation": "Bàn cờ 8×8 kinh điển có 92 nghiệm."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "count_n_queens(1)",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(count_n_queens(1))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "count_n_queens(2)",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(count_n_queens(2))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "count_n_queens(3)",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(count_n_queens(3))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "count_n_queens(5)",
        "expectedOutput": "10",
        "testCode": "__judge_out__ = repr(count_n_queens(5))"
      },
      {
        "id": 7,
        "isSample": false,
        "input": "count_n_queens(9)",
        "expectedOutput": "352",
        "testCode": "__judge_out__ = repr(count_n_queens(9))"
      }
    ]
  },
  {
    "id": 29,
    "code": "GB09",
    "topic": "Quay lui (Backtracking)",
    "difficulty": "Khá",
    "judgeMode": "function",
    "functionName": "solve_sudoku",
    "title": "[GB09]. Giải bảng Sudoku 9×9 (Sudoku Solver)",
    "description": "Cho ma trận `board` kích thước `9 × 9` chứa các số `0..9` (ô `0` là ô trống cần điền). Hãy viết hàm `solve_sudoku(board) -> list[list[int]]` giải bảng Sudoku hợp lệ và trả về ma trận `9 × 9` đã điền đầy đủ.\n\nNguồn tham khảo: `TheAlgorithms/Python · backtracking/sudoku.py`.",
    "inputFormat": "Hàm nhận `board: list[list[int]]` kích thước `9 × 9` (đảm bảo có nghiệm duy nhất).",
    "outputFormat": "Trả về ma trận `9 × 9` hoàn chỉnh.",
    "examplesInline": [
      "Điền các số 1..9 sao cho mỗi hàng, mỗi cột và mỗi khối 3×3 chứa đủ 1..9."
    ],
    "constraints": [
      "Dùng quay lui kèm mảng đánh dấu hàng/cột/khối 3×3 để kiểm tra nhanh trong `O(1)`."
    ],
    "note": "Ô `(r, c)` thuộc khối 3×3 có chỉ số `b = (r // 3) * 3 + (c // 3)`. Lưu danh sách các ô trống `empties` trước để điền lần lượt theo chỉ số.",
    "hints": [
      "Sao chép `grid = [row[:] for row in board]`, khởi tạo `rows, cols, boxes` (9 set mỗi loại) và danh sách ô trống `empties`.",
      "Hàm `dfs(idx)`: nếu `idx == len(empties)` trả về `True`.",
      "Thử `v` từ `1..9` chưa có trong `rows[r]`, `cols[c]`, `boxes[b]`; nếu đệ quy thất bại thì hoàn tác."
    ],
    "starterPython": "def solve_sudoku(board):\n    # Viết code giải Sudoku của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def solve_sudoku(board):\n    grid = [row[:] for row in board]\n    rows = [set() for _ in range(9)]\n    cols = [set() for _ in range(9)]\n    boxes = [set() for _ in range(9)]\n    empties = []\n    for r in range(9):\n        for c in range(9):\n            v = grid[r][c]\n            if v == 0:\n                empties.append((r, c))\n            else:\n                rows[r].add(v)\n                cols[c].add(v)\n                boxes[(r // 3) * 3 + (c // 3)].add(v)\n\n    def dfs(idx):\n        if idx == len(empties):\n            return True\n        r, c = empties[idx]\n        b = (r // 3) * 3 + (c // 3)\n        for v in range(1, 10):\n            if v not in rows[r] and v not in cols[c] and v not in boxes[b]:\n                grid[r][c] = v\n                rows[r].add(v)\n                cols[c].add(v)\n                boxes[b].add(v)\n                if dfs(idx + 1):\n                    return True\n                grid[r][c] = 0\n                rows[r].remove(v)\n                cols[c].remove(v)\n                boxes[b].remove(v)\n        return False\n\n    dfs(0)\n    return grid\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "solve_sudoku([[3,0,6,5,0,8,4,0,0],[5,2,0,0,0,0,0,0,0],[0,8,7,0,0,0,0,3,1],[0,0,3,0,1,0,0,8,0],[9,0,0,8,6,3,0,0,5],[0,5,0,0,9,0,6,0,0],[1,3,0,0,0,0,2,5,0],[0,0,0,0,0,0,0,7,4],[0,0,5,2,0,6,3,0,0]])",
        "expectedOutput": "[[3, 1, 6, 5, 7, 8, 4, 9, 2], [5, 2, 9, 1, 3, 4, 7, 6, 8], [4, 8, 7, 6, 2, 9, 5, 3, 1], [2, 6, 3, 4, 1, 5, 9, 8, 7], [9, 7, 4, 8, 6, 3, 1, 2, 5], [8, 5, 1, 7, 9, 2, 6, 4, 3], [1, 3, 8, 9, 4, 7, 2, 5, 6], [6, 9, 2, 3, 5, 1, 8, 7, 4], [7, 4, 5, 2, 8, 6, 3, 1, 9]]",
        "testCode": "__judge_out__ = repr(solve_sudoku([[3,0,6,5,0,8,4,0,0],[5,2,0,0,0,0,0,0,0],[0,8,7,0,0,0,0,3,1],[0,0,3,0,1,0,0,8,0],[9,0,0,8,6,3,0,0,5],[0,5,0,0,9,0,6,0,0],[1,3,0,0,0,0,2,5,0],[0,0,0,0,0,0,0,7,4],[0,0,5,2,0,6,3,0,0]]))",
        "explanation": "Bảng Sudoku chuẩn từ TheAlgorithms/Python."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "solve_sudoku([[5,3,0,0,7,0,0,0,0],[6,0,0,1,9,5,0,0,0],[0,9,8,0,0,0,0,6,0],[8,0,0,0,6,0,0,0,3],[4,0,0,8,0,3,0,0,1],[7,0,0,0,2,0,0,0,6],[0,6,0,0,0,0,2,8,0],[0,0,0,4,1,9,0,0,5],[0,0,0,0,8,0,0,7,9]])",
        "expectedOutput": "[[5, 3, 4, 6, 7, 8, 9, 1, 2], [6, 7, 2, 1, 9, 5, 3, 4, 8], [1, 9, 8, 3, 4, 2, 5, 6, 7], [8, 5, 9, 7, 6, 1, 4, 2, 3], [4, 2, 6, 8, 5, 3, 7, 9, 1], [7, 1, 3, 9, 2, 4, 8, 5, 6], [9, 6, 1, 5, 3, 7, 2, 8, 4], [2, 8, 7, 4, 1, 9, 6, 3, 5], [3, 4, 5, 2, 8, 6, 1, 7, 9]]",
        "testCode": "__judge_out__ = repr(solve_sudoku([[5,3,0,0,7,0,0,0,0],[6,0,0,1,9,5,0,0,0],[0,9,8,0,0,0,0,6,0],[8,0,0,0,6,0,0,0,3],[4,0,0,8,0,3,0,0,1],[7,0,0,0,2,0,0,0,6],[0,6,0,0,0,0,2,8,0],[0,0,0,4,1,9,0,0,5],[0,0,0,0,8,0,0,7,9]]))"
      }
    ]
  },
  {
    "id": 30,
    "code": "GB10",
    "topic": "Quay lui (Backtracking)",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "rat_in_maze_paths",
    "title": "[GB10]. Chuột tìm đường trong mê cung (Rat in a Maze)",
    "description": "Cho ma trận mê cung `maze` kích thước `n × n` gồm `1` (ô đi được) và `0` (tường). Con chuột bắt đầu ở `(0, 0)` và cần đi tới `(n - 1, n - 1)` bằng 4 hướng `'D'` (xuống), `'L'` (trái), `'R'` (phải), `'U'` (lên) mà không đi lại ô đã qua. Hãy viết hàm `rat_in_maze_paths(maze) -> list[str]` trả về tất cả các lộ trình theo **thứ tự từ điển tăng dần**.\n\nNguồn tham khảo: `TheAlgorithms/Python · backtracking/rat_in_maze.py`.",
    "inputFormat": "Hàm nhận `maze: list[list[int]]` kích thước `n × n` (`0` = tường, `1` = đường đi).",
    "outputFormat": "Trả về `list[str]` gồm các chuỗi hướng đi (`'D'`, `'L'`, `'R'`, `'U'`) sắp theo thứ tự từ điển.",
    "examplesInline": [
      "rat_in_maze_paths([[1,0,0,0],[1,1,0,1],[1,1,0,0],[0,1,1,1]]) → ['DDRDRR', 'DRDDRR']",
      "rat_in_maze_paths([[1,0],[0,1]]) → []"
    ],
    "constraints": [
      "Duyệt 4 hướng theo thứ tự chữ cái `'D', 'L', 'R', 'U'` để kết quả tự sắp xếp từ điển."
    ],
    "note": "Kiểm tra ngay đầu vào: nếu `maze[0][0] == 0` hoặc `maze[n-1][n-1] == 0` thì trả về `[]`. Nhớ đánh dấu đã thăm trước khi đệ quy và bỏ đánh dấu khi quay lui.",
    "hints": [
      "Thứ tự 4 hướng theo alphabet: `[('D', 1, 0), ('L', 0, -1), ('R', 0, 1), ('U', -1, 0)]`.",
      "Dùng mảng `visited[n][n]`, đánh dấu `(0, 0)` rồi gọi `dfs(0, 0, [])`.",
      "Khi `(r, c) == (n - 1, n - 1)` nối path và thêm vào `res`."
    ],
    "starterPython": "def rat_in_maze_paths(maze):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def rat_in_maze_paths(maze):\n    if not maze or not maze[0]:\n        return []\n    n = len(maze)\n    if maze[0][0] == 0 or maze[n - 1][n - 1] == 0:\n        return []\n    visited = [[False] * n for _ in range(n)]\n    res = []\n    dirs = [(\"D\", 1, 0), (\"L\", 0, -1), (\"R\", 0, 1), (\"U\", -1, 0)]\n\n    def dfs(r, c, path):\n        if r == n - 1 and c == n - 1:\n            res.append(\"\".join(path))\n            return\n        for ch, dr, dc in dirs:\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < n and 0 <= nc < n and maze[nr][nc] == 1 and not visited[nr][nc]:\n                visited[nr][nc] = True\n                path.append(ch)\n                dfs(nr, nc, path)\n                path.pop()\n                visited[nr][nc] = False\n\n    visited[0][0] = True\n    dfs(0, 0, [])\n    return res\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "rat_in_maze_paths([[1,0,0,0],[1,1,0,1],[1,1,0,0],[0,1,1,1]])",
        "expectedOutput": "['DDRDRR', 'DRDDRR']",
        "testCode": "__judge_out__ = repr(rat_in_maze_paths([[1,0,0,0],[1,1,0,1],[1,1,0,0],[0,1,1,1]]))",
        "explanation": "Hai đường đi hợp lệ: DDRDRR và DRDDRR."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "rat_in_maze_paths([[1,0],[0,1]])",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(rat_in_maze_paths([[1,0],[0,1]]))",
        "explanation": "Bị chặn hoàn toàn → []."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "rat_in_maze_paths([[1]])",
        "expectedOutput": "['']",
        "testCode": "__judge_out__ = repr(rat_in_maze_paths([[1]]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "rat_in_maze_paths([[0,1],[1,1]])",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(rat_in_maze_paths([[0,1],[1,1]]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "rat_in_maze_paths([[1,1,1],[1,0,1],[1,1,1]])",
        "expectedOutput": "['DDRR', 'RRDD']",
        "testCode": "__judge_out__ = repr(rat_in_maze_paths([[1,1,1],[1,0,1],[1,1,1]]))"
      }
    ]
  },
  {
    "id": 31,
    "code": "GB11",
    "topic": "Quay lui (Backtracking)",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "word_search",
    "title": "[GB11]. Tìm từ trên lưới chữ cái (Word Search)",
    "description": "Cho bảng ký tự `board` kích thước `m × n` và từ `word`. Hãy viết hàm `word_search(board, word) -> bool` kiểm tra xem có thể tạo thành `word` bằng cách đi qua các ô kề cạnh (trên, dưới, trái, phải) mà **không dùng lại cùng một ô** hay không.\n\nNguồn tham khảo: `TheAlgorithms/Python · backtracking/word_search.py`.",
    "inputFormat": "Hàm nhận `board: list[list[str]]` và `word: str`.",
    "outputFormat": "Trả về `bool` (`True` hoặc `False`).",
    "examplesInline": [
      "word_search([['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], 'ABCCED') → True",
      "word_search([['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], 'ABCB') → False"
    ],
    "constraints": [
      "Quay lui DFS 4 hướng, hoàn tác ô đã đánh dấu sau mỗi nhánh."
    ],
    "note": "Thử bắt đầu từ mọi ô `(r, c)` có `board[r][c] == word[0]`. Đánh dấu tạm trên bản sao (hoặc `set` visited) để không làm hỏng dữ liệu đầu vào.",
    "hints": [
      "Viết `dfs(r, c, idx)` kiểm tra đã khớp tới ký tự `word[idx]`.",
      "Nếu `idx == len(word)` trả về `True`.",
      "Kiểm tra biên, `board[r][c] == word[idx]` và chưa thăm; thử 4 hướng kề rồi hoàn tác."
    ],
    "starterPython": "def word_search(board, word):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def word_search(board, word):\n    if not word:\n        return True\n    if not board or not board[0]:\n        return False\n    m, n = len(board), len(board[0])\n    visited = [[False] * n for _ in range(m)]\n\n    def dfs(r, c, idx):\n        if idx == len(word):\n            return True\n        if r < 0 or r >= m or c < 0 or c >= n or visited[r][c] or board[r][c] != word[idx]:\n            return False\n        visited[r][c] = True\n        found = (\n            dfs(r + 1, c, idx + 1)\n            or dfs(r - 1, c, idx + 1)\n            or dfs(r, c + 1, idx + 1)\n            or dfs(r, c - 1, idx + 1)\n        )\n        visited[r][c] = False\n        return found\n\n    for r in range(m):\n        for c in range(n):\n            if dfs(r, c, 0):\n                return True\n    return False\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "word_search([['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], 'ABCCED')",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(word_search([['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], 'ABCCED'))",
        "explanation": "Tìm được đường đi hợp lệ."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "word_search([['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], 'ABCB')",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(word_search([['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], 'ABCB'))",
        "explanation": "Không được quay lại ô 'B' đã dùng → False."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "word_search([['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], 'SEE')",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(word_search([['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], 'SEE'))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "word_search([['a']], 'a')",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(word_search([['a']], 'a'))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "word_search([['a', 'b'], ['c', 'd']], 'acdb')",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(word_search([['a', 'b'], ['c', 'd']], 'acdb'))"
      }
    ]
  }
];

window.ALGO5_PROBLEMS = [
  {
    "id": 32,
    "code": "GR01",
    "topic": "Duyệt đồ thị (BFS/DFS)",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "bfs_shortest_path",
    "title": "[GR01]. BFS — Đường đi ngắn nhất đồ thị không trọng số",
    "description": "Cho đồ thị **vô hướng** gồm `n` đỉnh đánh số `0..n-1` và danh sách cạnh `edges = [(u, v), ...]`. Hãy viết hàm `bfs_shortest_path(n, edges, start, target) -> int` trả về **số cạnh ít nhất** đi từ `start` đến `target` bằng **BFS**, hoặc `-1` nếu không có đường đi.\n\nNguồn tham khảo: `TheAlgorithms/Python · graphs/breadth_first_search_shortest_path.py`.",
    "inputFormat": "Hàm nhận `n: int`, `edges: list[tuple[int, int]]`, `start: int`, `target: int`.",
    "outputFormat": "Trả về `int` — độ dài đường đi ngắn nhất (số cạnh), hoặc `-1`.",
    "examplesInline": [
      "bfs_shortest_path(5, [(0,1),(1,2),(0,3),(3,4),(4,2)], 0, 2) → 2 (0→1→2)",
      "bfs_shortest_path(4, [(0,1),(2,3)], 0, 3) → -1"
    ],
    "constraints": [
      "Độ phức tạp `O(V + E)` bằng `collections.deque`."
    ],
    "note": "BFS duyệt đồ thị theo từng lớp khoảng cách tăng dần nên lần đầu tiên chạm tới `target` chắc chắn là đường đi ngắn nhất.",
    "hints": [
      "Nếu `start == target` trả về `0`.",
      "Xây danh sách kề `adj` vô hướng; dùng `deque([(start, 0)])` và mảng `visited`.",
      "Đánh dấu `visited[v] = True` ngay khi đẩy vào hàng đợi để tránh lặp đỉnh."
    ],
    "starterPython": "from collections import deque\n\ndef bfs_shortest_path(n, edges, start, target):\n    # Viết code BFS của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "from collections import deque\n\n\ndef bfs_shortest_path(n, edges, start, target):\n    if start == target:\n        return 0\n    adj = [[] for _ in range(n)]\n    for u, v in edges:\n        adj[u].append(v)\n        adj[v].append(u)\n    dist = [-1] * n\n    dist[start] = 0\n    q = deque([start])\n    while q:\n        u = q.popleft()\n        for v in adj[u]:\n            if dist[v] == -1:\n                dist[v] = dist[u] + 1\n                if v == target:\n                    return dist[v]\n                q.append(v)\n    return -1\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "bfs_shortest_path(5, [(0,1),(1,2),(0,3),(3,4),(4,2)], 0, 2)",
        "expectedOutput": "2",
        "testCode": "__judge_out__ = repr(bfs_shortest_path(5, [(0,1),(1,2),(0,3),(3,4),(4,2)], 0, 2))",
        "explanation": "Đường 0→1→2 ngắn hơn 0→3→4→2 → 2 cạnh."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "bfs_shortest_path(4, [(0,1),(2,3)], 0, 3)",
        "expectedOutput": "-1",
        "testCode": "__judge_out__ = repr(bfs_shortest_path(4, [(0,1),(2,3)], 0, 3))",
        "explanation": "Hai thành phần rời nhau → -1."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "bfs_shortest_path(3, [], 1, 1)",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(bfs_shortest_path(3, [], 1, 1))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "bfs_shortest_path(6, [(0,1),(1,2),(2,3),(3,4),(4,5),(1,4)], 0, 5)",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(bfs_shortest_path(6, [(0,1),(1,2),(2,3),(3,4),(4,5),(1,4)], 0, 5))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "bfs_shortest_path(4, [(0,1),(1,2),(2,0)], 0, 3)",
        "expectedOutput": "-1",
        "testCode": "__judge_out__ = repr(bfs_shortest_path(4, [(0,1),(1,2),(2,0)], 0, 3))"
      }
    ]
  },
  {
    "id": 33,
    "code": "GR02",
    "topic": "Duyệt đồ thị (BFS/DFS)",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "count_connected_components",
    "title": "[GR02]. Đếm số thành phần liên thông (DFS/BFS)",
    "description": "Cho đồ thị vô hướng gồm `n` đỉnh `0..n-1` và danh sách cạnh `edges`. Hãy viết hàm `count_connected_components(n, edges) -> int` đếm số **thành phần liên thông** của đồ thị.\n\nNguồn tham khảo: `TheAlgorithms/Python · graphs/connected_components.py`.",
    "inputFormat": "Hàm nhận `n: int` và `edges: list[tuple[int, int]]`.",
    "outputFormat": "Trả về `int` — số thành phần liên thông.",
    "examplesInline": [
      "count_connected_components(5, [(0,1),(1,2),(3,4)]) → 2",
      "count_connected_components(4, []) → 4"
    ],
    "constraints": [
      "Độ phức tạp `O(V + E)` bằng DFS lặp hoặc BFS."
    ],
    "note": "Mỗi khi gặp đỉnh `u` chưa thăm, tăng biến đếm lên 1 và duyệt DFS/BFS để đánh dấu toàn bộ thành phần liên thông chứa `u`.",
    "hints": [
      "Xây danh sách kề `adj` và mảng `visited = [False] * n`.",
      "Duyệt `u` từ `0..n-1`: nếu chưa `visited[u]`, tăng `cnt += 1` và duyệt bằng stack/queue.",
      "Trả về `cnt`."
    ],
    "starterPython": "def count_connected_components(n, edges):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def count_connected_components(n, edges):\n    adj = [[] for _ in range(n)]\n    for u, v in edges:\n        adj[u].append(v)\n        adj[v].append(u)\n    visited = [False] * n\n    cnt = 0\n    for i in range(n):\n        if not visited[i]:\n            cnt += 1\n            stack = [i]\n            visited[i] = True\n            while stack:\n                u = stack.pop()\n                for v in adj[u]:\n                    if not visited[v]:\n                        visited[v] = True\n                        stack.append(v)\n    return cnt\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "count_connected_components(5, [(0,1),(1,2),(3,4)])",
        "expectedOutput": "2",
        "testCode": "__judge_out__ = repr(count_connected_components(5, [(0,1),(1,2),(3,4)]))",
        "explanation": "{0,1,2} và {3,4} → 2 thành phần."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "count_connected_components(4, [])",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(count_connected_components(4, []))",
        "explanation": "4 đỉnh cô lập → 4."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "count_connected_components(0, [])",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(count_connected_components(0, []))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "count_connected_components(5, [(0,1),(1,2),(2,3),(3,4)])",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(count_connected_components(5, [(0,1),(1,2),(2,3),(3,4)]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "count_connected_components(7, [(0,1),(2,3),(3,4),(5,6),(6,5)])",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(count_connected_components(7, [(0,1),(2,3),(3,4),(5,6),(6,5)]))"
      }
    ]
  },
  {
    "id": 34,
    "code": "GR03",
    "topic": "Duyệt đồ thị (BFS/DFS)",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "is_bipartite",
    "title": "[GR03]. Kiểm tra đồ thị hai phía (Bipartite Graph)",
    "description": "Cho đồ thị vô hướng `n` đỉnh `0..n-1` và danh sách cạnh `edges`. Đồ thị là **hai phía (bipartite)** nếu có thể tô các đỉnh bằng 2 màu `0` và `1` sao cho không có hai đỉnh kề nhau nào cùng màu (tương đương không có chu trình độ dài lẻ). Hãy viết hàm `is_bipartite(n, edges) -> bool`.\n\nNguồn tham khảo: `TheAlgorithms/Python · graphs/check_bipatrite.py`.",
    "inputFormat": "Hàm nhận `n: int` và `edges: list[tuple[int, int]]`.",
    "outputFormat": "Trả về `True` nếu là đồ thị 2 phía, ngược lại `False`.",
    "examplesInline": [
      "is_bipartite(4, [(0,1),(1,2),(2,3),(3,0)]) → True (chu trình độ dài 4)",
      "is_bipartite(3, [(0,1),(1,2),(2,0)]) → False (tam giác chu trình lẻ)"
    ],
    "constraints": [
      "Dùng BFS/DFS tô 2 màu trên mọi thành phần liên thông trong `O(V + E)`."
    ],
    "note": "Đừng quên đồ thị có thể **không liên thông** — cần lặp qua tất cả đỉnh `0..n-1`, đỉnh nào chưa tô màu (`-1`) thì bắt đầu BFS tô từ đó.",
    "hints": [
      "Khởi tạo `color = [-1] * n`.",
      "Với mỗi đỉnh `i` có `color[i] == -1`: gán `color[i] = 0`, đẩy vào `deque`.",
      "Với mỗi cạnh `(u, v)`: nếu `color[v] == -1` thì `color[v] = 1 - color[u]`; nếu `color[v] == color[u]` thì trả về `False`."
    ],
    "starterPython": "from collections import deque\n\ndef is_bipartite(n, edges):\n    # Viết code tô 2 màu của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "from collections import deque\n\n\ndef is_bipartite(n, edges):\n    adj = [[] for _ in range(n)]\n    for u, v in edges:\n        adj[u].append(v)\n        adj[v].append(u)\n    color = [-1] * n\n    for i in range(n):\n        if color[i] != -1:\n            continue\n        color[i] = 0\n        q = deque([i])\n        while q:\n            u = q.popleft()\n            for v in adj[u]:\n                if color[v] == -1:\n                    color[v] = 1 - color[u]\n                    q.append(v)\n                elif color[v] == color[u]:\n                    return False\n    return True\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "is_bipartite(4, [(0,1),(1,2),(2,3),(3,0)])",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(is_bipartite(4, [(0,1),(1,2),(2,3),(3,0)]))",
        "explanation": "Chu trình độ dài chẵn (4) tô được 2 màu."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "is_bipartite(3, [(0,1),(1,2),(2,0)])",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(is_bipartite(3, [(0,1),(1,2),(2,0)]))",
        "explanation": "Chu trình độ dài lẻ (3) → False."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "is_bipartite(5, [(0,1),(2,3),(3,4),(4,2)])",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(is_bipartite(5, [(0,1),(2,3),(3,4),(4,2)]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "is_bipartite(6, [(0,3),(0,4),(1,4),(1,5),(2,3),(2,5)])",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(is_bipartite(6, [(0,3),(0,4),(1,4),(1,5),(2,3),(2,5)]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "is_bipartite(2, [(0,0)])",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(is_bipartite(2, [(0,0)]))"
      }
    ]
  },
  {
    "id": 35,
    "code": "GR04",
    "topic": "Đường đi ngắn nhất",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "zero_one_bfs",
    "title": "[GR04]. 0-1 BFS — Đường đi ngắn nhất cạnh trọng số 0/1",
    "description": "Cho đồ thị **có hướng** `n` đỉnh `0..n-1` với các cạnh `edges = [(u, v, w), ...]` trong đó trọng số `w ∈ {0, 1}`. Hãy viết hàm `zero_one_bfs(n, edges, start) -> list[int]` trả về khoảng cách ngắn nhất từ `start` đến mọi đỉnh (`-1` nếu không đến được) trong thời gian tuyến tính `O(V + E)` bằng **0-1 BFS (Deque)**.\n\nNguồn tham khảo: `TheAlgorithms/Python · graphs/breadth_first_search_zero_one_shortest_path.py`.",
    "inputFormat": "Hàm nhận `n: int`, `edges: list[tuple[int, int, int]]` (`w` là `0` hoặc `1`), và `start: int`.",
    "outputFormat": "Trả về `list[int]` độ dài `n`, phần tử `i` là khoảng cách ngắn nhất từ `start` đến `i` (hoặc `-1`).",
    "examplesInline": [
      "zero_one_bfs(4, [(0,1,1),(0,2,0),(2,1,0),(1,3,1)], 0) → [0, 0, 0, 1]"
    ],
    "constraints": [
      "Dùng `deque`: cạnh trọng số `0` đẩy vào **đầu** (`appendleft`), cạnh trọng số `1` đẩy vào **cuối** (`append`)."
    ],
    "note": "0-1 BFS nhanh hơn Dijkstra (`O(V + E)` so với `O((V+E) log V)`) khi mọi trọng số cạnh chỉ là 0 hoặc 1.",
    "hints": [
      "Khởi tạo `INF = 10**18`, `dist = [INF] * n`, `dist[start] = 0`, `dq = deque([start])`.",
      "Khi nới lỏng `u -> v` với trọng số `w`: nếu `dist[u] + w < dist[v]`, cập nhật `dist[v]` rồi `dq.appendleft(v)` nếu `w == 0`, ngược lại `dq.append(v)`.",
      "Đổi các vị trí còn `INF` thành `-1` trước khi trả về."
    ],
    "starterPython": "from collections import deque\n\ndef zero_one_bfs(n, edges, start):\n    # Viết code 0-1 BFS của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "from collections import deque\n\n\ndef zero_one_bfs(n, edges, start):\n    adj = [[] for _ in range(n)]\n    for u, v, w in edges:\n        adj[u].append((v, w))\n    INF = 10**18\n    dist = [INF] * n\n    dist[start] = 0\n    dq = deque([start])\n    while dq:\n        u = dq.popleft()\n        for v, w in adj[u]:\n            nd = dist[u] + w\n            if nd < dist[v]:\n                dist[v] = nd\n                if w == 0:\n                    dq.appendleft(v)\n                else:\n                    dq.append(v)\n    return [-1 if d == INF else d for d in dist]\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "zero_one_bfs(4, [(0,1,1),(0,2,0),(2,1,0),(1,3,1)], 0)",
        "expectedOutput": "[0, 0, 0, 1]",
        "testCode": "__judge_out__ = repr(zero_one_bfs(4, [(0,1,1),(0,2,0),(2,1,0),(1,3,1)], 0))",
        "explanation": "Đi 0→2→1 tốn 0 thay vì 0→1 tốn 1."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "zero_one_bfs(5, [(0,1,1),(1,2,1),(2,3,0),(0,4,1)], 0)",
        "expectedOutput": "[0, 1, 2, 2, 1]",
        "testCode": "__judge_out__ = repr(zero_one_bfs(5, [(0,1,1),(1,2,1),(2,3,0),(0,4,1)], 0))",
        "explanation": "Đỉnh 3 có khoảng cách 2 (0→1→2→3)."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "zero_one_bfs(4, [(0,1,0),(1,2,0)], 0)",
        "expectedOutput": "[0, 0, 0, -1]",
        "testCode": "__judge_out__ = repr(zero_one_bfs(4, [(0,1,0),(1,2,0)], 0))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "zero_one_bfs(5, [(0,1,1),(0,2,1),(1,3,0),(2,3,1),(3,4,0),(1,4,1)], 0)",
        "expectedOutput": "[0, 1, 1, 1, 1]",
        "testCode": "__judge_out__ = repr(zero_one_bfs(5, [(0,1,1),(0,2,1),(1,3,0),(2,3,1),(3,4,0),(1,4,1)], 0))"
      }
    ]
  },
  {
    "id": 36,
    "code": "GR05",
    "topic": "DAG & Topo Sort",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "topological_sort_kahn",
    "title": "[GR05]. Sắp xếp Topo theo thứ tự từ điển (Thuật toán Kahn)",
    "description": "Cho đồ thị **có hướng** `n` đỉnh `0..n-1` và danh sách cạnh có hướng `edges = [(u, v), ...]` (`u` phải đứng trước `v`). Hãy viết hàm `topological_sort_kahn(n, edges) -> list[int]` trả về **thứ tự Topo nhỏ nhất theo thứ tự từ điển** (luôn chọn đỉnh có bậc vào `0` nhỏ nhất bằng Min-Heap), hoặc trả về `[]` nếu đồ thị có chu trình.\n\nNguồn tham khảo: `TheAlgorithms/Python · graphs/kahns_algorithm_topo.py`.",
    "inputFormat": "Hàm nhận `n: int` và `edges: list[tuple[int, int]]`.",
    "outputFormat": "Trả về `list[int]` (độ dài `n` nếu là DAG, hoặc `[]` nếu có chu trình).",
    "examplesInline": [
      "topological_sort_kahn(6, [(5,2),(5,0),(4,0),(4,1),(2,3),(3,1)]) → [4, 5, 0, 2, 3, 1]",
      "topological_sort_kahn(3, [(0,1),(1,2),(2,0)]) → [] (có chu trình)"
    ],
    "constraints": [
      "Dùng thuật toán Kahn kết hợp `heapq` đạt `O((V + E) log V)`."
    ],
    "note": "Nếu sau khi xử lý xong mà `len(order) < n` thì chứng tỏ tồn tại ít nhất một chu trình có hướng → trả về `[]`.",
    "hints": [
      "Tính `indeg[v]` cho mọi cạnh `(u, v)`.",
      "Đẩy tất cả đỉnh có `indeg[i] == 0` vào Min-Heap `heap`.",
      "Pop đỉnh nhỏ nhất `u`, thêm vào `order`, giảm `indeg[v]` các đỉnh kề; nếu `indeg[v] == 0` đẩy vào `heap`."
    ],
    "starterPython": "import heapq\n\ndef topological_sort_kahn(n, edges):\n    # Viết code thuật toán Kahn của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "import heapq\n\n\ndef topological_sort_kahn(n, edges):\n    adj = [[] for _ in range(n)]\n    indeg = [0] * n\n    for u, v in edges:\n        adj[u].append(v)\n        indeg[v] += 1\n    heap = [i for i in range(n) if indeg[i] == 0]\n    heapq.heapify(heap)\n    order = []\n    while heap:\n        u = heapq.heappop(heap)\n        order.append(u)\n        for v in adj[u]:\n            indeg[v] -= 1\n            if indeg[v] == 0:\n                heapq.heappush(heap, v)\n    return order if len(order) == n else []\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "topological_sort_kahn(6, [(5,2),(5,0),(4,0),(4,1),(2,3),(3,1)])",
        "expectedOutput": "[4, 5, 0, 2, 3, 1]",
        "testCode": "__judge_out__ = repr(topological_sort_kahn(6, [(5,2),(5,0),(4,0),(4,1),(2,3),(3,1)]))",
        "explanation": "Thứ tự Topo nhỏ nhất theo từ điển."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "topological_sort_kahn(3, [(0,1),(1,2),(2,0)])",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(topological_sort_kahn(3, [(0,1),(1,2),(2,0)]))",
        "explanation": "Chu trình 0→1→2→0 nên trả về []."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "topological_sort_kahn(4, [])",
        "expectedOutput": "[0, 1, 2, 3]",
        "testCode": "__judge_out__ = repr(topological_sort_kahn(4, []))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "topological_sort_kahn(4, [(0,1),(0,2),(1,3),(2,3)])",
        "expectedOutput": "[0, 1, 2, 3]",
        "testCode": "__judge_out__ = repr(topological_sort_kahn(4, [(0,1),(0,2),(1,3),(2,3)]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "topological_sort_kahn(4, [(0,1),(1,2),(2,1)])",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(topological_sort_kahn(4, [(0,1),(1,2),(2,1)]))"
      }
    ]
  },
  {
    "id": 37,
    "code": "GR06",
    "topic": "Đường đi ngắn nhất",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "dijkstra",
    "title": "[GR06]. Thuật toán Dijkstra (Đường đi ngắn nhất 1 nguồn)",
    "description": "Cho đồ thị **có hướng có trọng số không âm** gồm `n` đỉnh `0..n-1` và danh sách cạnh `edges = [(u, v, w), ...]` (`w >= 0`). Hãy viết hàm `dijkstra(n, edges, start) -> list[int]` trả về mảng khoảng cách ngắn nhất từ `start` tới mọi đỉnh (`-1` nếu không đến được) với độ phức tạp `O((V + E) log V)`.\n\nNguồn tham khảo: `TheAlgorithms/Python · graphs/dijkstra.py`.",
    "inputFormat": "Hàm nhận `n: int`, `edges: list[tuple[int, int, int]]`, `start: int`.",
    "outputFormat": "Trả về `list[int]` độ dài `n` (`-1` cho các đỉnh không tới được).",
    "examplesInline": [
      "dijkstra(5, [(0,1,4),(0,2,1),(2,1,2),(1,3,1),(2,3,5),(3,4,3)], 0) → [0, 3, 1, 4, 7]"
    ],
    "constraints": [
      "Dùng Min-Heap (`heapq`), nhớ bỏ qua mục cũ khi `d > dist[u]` (lazy deletion)."
    ],
    "note": "Trong Python, thay vì cập nhật key trực tiếp trong heap, ta cứ `heappush((nd, v))` và khi pop ra kiểm tra `if d != dist[u]: continue`.",
    "hints": [
      "Khởi tạo `dist = [INF] * n`, `dist[start] = 0`, `pq = [(0, start)]`.",
      "Lặp `while pq`: lấy `(d, u) = heappop(pq)`; nếu `d > dist[u]: continue`.",
      "Với mỗi `(v, w)` kề `u`: nếu `d + w < dist[v]` thì cập nhật `dist[v]` và push `(d + w, v)`."
    ],
    "starterPython": "import heapq\n\ndef dijkstra(n, edges, start):\n    # Viết code Dijkstra của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "import heapq\n\n\ndef dijkstra(n, edges, start):\n    adj = [[] for _ in range(n)]\n    for u, v, w in edges:\n        adj[u].append((v, w))\n    INF = 10**18\n    dist = [INF] * n\n    dist[start] = 0\n    pq = [(0, start)]\n    while pq:\n        d, u = heapq.heappop(pq)\n        if d > dist[u]:\n            continue\n        for v, w in adj[u]:\n            nd = d + w\n            if nd < dist[v]:\n                dist[v] = nd\n                heapq.heappush(pq, (nd, v))\n    return [-1 if d == INF else d for d in dist]\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "dijkstra(5, [(0,1,4),(0,2,1),(2,1,2),(1,3,1),(2,3,5),(3,4,3)], 0)",
        "expectedOutput": "[0, 3, 1, 4, 7]",
        "testCode": "__judge_out__ = repr(dijkstra(5, [(0,1,4),(0,2,1),(2,1,2),(1,3,1),(2,3,5),(3,4,3)], 0))",
        "explanation": "0→2→1→3→4 có độ dài 1+2+1+3 = 7."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "dijkstra(4, [(0,1,5),(1,2,3)], 0)",
        "expectedOutput": "[0, 5, 8, -1]",
        "testCode": "__judge_out__ = repr(dijkstra(4, [(0,1,5),(1,2,3)], 0))",
        "explanation": "Đỉnh 3 không đến được → -1."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "dijkstra(3, [(0,1,10),(0,1,2),(1,2,3)], 0)",
        "expectedOutput": "[0, 2, 5]",
        "testCode": "__judge_out__ = repr(dijkstra(3, [(0,1,10),(0,1,2),(1,2,3)], 0))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "dijkstra(1, [], 0)",
        "expectedOutput": "[0]",
        "testCode": "__judge_out__ = repr(dijkstra(1, [], 0))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "dijkstra(6, [(0,1,7),(0,2,9),(0,5,14),(1,2,10),(1,3,15),(2,3,11),(2,5,2),(3,4,6),(5,4,9)], 0)",
        "expectedOutput": "[0, 7, 9, 20, 20, 11]",
        "testCode": "__judge_out__ = repr(dijkstra(6, [(0,1,7),(0,2,9),(0,5,14),(1,2,10),(1,3,15),(2,3,11),(2,5,2),(3,4,6),(5,4,9)], 0))"
      }
    ]
  },
  {
    "id": 38,
    "code": "GR07",
    "topic": "Đường đi ngắn nhất",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "bellman_ford",
    "title": "[GR07]. Thuật toán Bellman-Ford (Trọng số âm & Chu trình âm)",
    "description": "Cho đồ thị có hướng `n` đỉnh `0..n-1` với các cạnh `edges = [(u, v, w), ...]` (có thể chứa **trọng số âm**) và đỉnh nguồn `start`. Hãy viết hàm `bellman_ford(n, edges, start) -> list[int] | None`:\n- Nếu tồn tại **chu trình âm đến được từ `start`**, trả về `None`.\n- Ngược lại, trả về mảng khoảng cách ngắn nhất từ `start` đến từng đỉnh (với đỉnh không đến được ghi `None`).\n\nNguồn tham khảo: `TheAlgorithms/Python · graphs/bellman_ford.py`.",
    "inputFormat": "Hàm nhận `n: int`, `edges: list[tuple[int, int, int]]`, `start: int`.",
    "outputFormat": "Trả về `None` nếu có chu trình âm tới được từ `start`, ngược lại `list[int | None]` độ dài `n`.",
    "examplesInline": [
      "bellman_ford(4, [(0,1,4),(0,2,5),(2,1,-3),(1,3,2)], 0) → [0, 2, 5, 4]",
      "bellman_ford(3, [(0,1,1),(1,2,-3),(2,0,1)], 0) → None (chu trình âm tổng -1)"
    ],
    "constraints": [
      "Nới lỏng tất cả cạnh tối đa `n - 1` lượt, lượt thứ `n` phát hiện chu trình âm — `O(V · E)`."
    ],
    "note": "Chỉ nới lỏng cạnh `(u, v, w)` khi `dist[u] is not None` (đỉnh `u` đi tới được từ `start`).",
    "hints": [
      "Khởi tạo `INF = 10**18`, `dist = [INF] * n`, `dist[start] = 0`.",
      "Lặp `n - 1` lần qua toàn bộ cạnh `(u, v, w)`: nếu `dist[u] < INF` và `dist[u] + w < dist[v]` thì cập nhật `dist[v]` (dừng sớm nếu không có cập nhật).",
      "Duyệt thêm 1 lượt nữa: nếu vẫn có cạnh giảm được `dist[v]` → trả về `None`."
    ],
    "starterPython": "def bellman_ford(n, edges, start):\n    # Viết code Bellman-Ford của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def bellman_ford(n, edges, start):\n    INF = 10**18\n    dist = [INF] * n\n    dist[start] = 0\n    for _ in range(n - 1):\n        updated = False\n        for u, v, w in edges:\n            if dist[u] < INF and dist[u] + w < dist[v]:\n                dist[v] = dist[u] + w\n                updated = True\n        if not updated:\n            break\n    for u, v, w in edges:\n        if dist[u] < INF and dist[u] + w < dist[v]:\n            return None\n    return [None if d == INF else d for d in dist]\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "bellman_ford(4, [(0,1,4),(0,2,5),(2,1,-3),(1,3,2)], 0)",
        "expectedOutput": "[0, 2, 5, 4]",
        "testCode": "__judge_out__ = repr(bellman_ford(4, [(0,1,4),(0,2,5),(2,1,-3),(1,3,2)], 0))",
        "explanation": "Đi 0→2→1→3 tốn 5-3+2 = 4."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "bellman_ford(3, [(0,1,1),(1,2,-3),(2,0,1)], 0)",
        "expectedOutput": "None",
        "testCode": "__judge_out__ = repr(bellman_ford(3, [(0,1,1),(1,2,-3),(2,0,1)], 0))",
        "explanation": "Chu trình 0→1→2→0 có tổng -1 → None."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "bellman_ford(4, [(0,1,2),(2,3,-5),(3,2,-5)], 0)",
        "expectedOutput": "[0, 2, None, None]",
        "testCode": "__judge_out__ = repr(bellman_ford(4, [(0,1,2),(2,3,-5),(3,2,-5)], 0))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "bellman_ford(5, [(0,1,-1),(0,2,4),(1,2,3),(1,3,2),(1,4,2),(3,2,5),(3,1,1),(4,3,-3)], 0)",
        "expectedOutput": "[0, -1, 2, -2, 1]",
        "testCode": "__judge_out__ = repr(bellman_ford(5, [(0,1,-1),(0,2,4),(1,2,3),(1,3,2),(1,4,2),(3,2,5),(3,1,1),(4,3,-3)], 0))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "bellman_ford(3, [(0,1,-2)], 0)",
        "expectedOutput": "[0, -2, None]",
        "testCode": "__judge_out__ = repr(bellman_ford(3, [(0,1,-2)], 0))"
      }
    ]
  },
  {
    "id": 39,
    "code": "GR08",
    "topic": "Đường đi ngắn nhất",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "floyd_warshall",
    "title": "[GR08]. Floyd-Warshall — Đường đi ngắn nhất mọi cặp đỉnh",
    "description": "Cho đồ thị có hướng `n` đỉnh `0..n-1` (không có chu trình âm) và danh sách cạnh `edges = [(u, v, w), ...]`. Hãy viết hàm `floyd_warshall(n, edges) -> list[list[int | None]]` trả về ma trận `n × n` khoảng cách ngắn nhất giữa mọi cặp đỉnh `(i, j)` (`None` nếu không có đường đi).\n\nNguồn tham khảo: `TheAlgorithms/Python · graphs/graphs_floyd_warshall.py`.",
    "inputFormat": "Hàm nhận `n: int` và `edges: list[tuple[int, int, int]]`.",
    "outputFormat": "Trả về ma trận `n × n`, ô `[i][j]` là khoảng cách ngắn nhất `i -> j` hoặc `None`.",
    "examplesInline": [
      "floyd_warshall(3, [(0,1,4),(1,2,2),(0,2,10)]) → [[0,4,6],[None,0,2],[None,None,0]]"
    ],
    "constraints": [
      "Độ phức tạp `O(V³)` — đỉnh trung gian `k` phải ở vòng lặp ngoài cùng!"
    ],
    "note": "Khi có nhiều cạnh song song giữa cùng cặp `(u, v)`, lấy trọng số nhỏ nhất `min(dist[u][v], w)`. Đường chéo `dist[i][i] = 0`.",
    "hints": [
      "Khởi tạo `dist[i][j] = INF`, `dist[i][i] = 0`, và gán `min(dist[u][v], w)` cho mỗi cạnh.",
      "3 vòng lặp `for k in range(n): for i in range(n): for j in range(n):`.",
      "Nếu `dist[i][k] < INF and dist[k][j] < INF`: cập nhật `dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])`."
    ],
    "starterPython": "def floyd_warshall(n, edges):\n    # Viết code Floyd-Warshall của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def floyd_warshall(n, edges):\n    INF = 10**18\n    dist = [[INF] * n for _ in range(n)]\n    for i in range(n):\n        dist[i][i] = 0\n    for u, v, w in edges:\n        if w < dist[u][v]:\n            dist[u][v] = w\n    for k in range(n):\n        dk = dist[k]\n        for i in range(n):\n            dik = dist[i][k]\n            if dik == INF:\n                continue\n            di = dist[i]\n            for j in range(n):\n                if dk[j] < INF and dik + dk[j] < di[j]:\n                    di[j] = dik + dk[j]\n    return [[None if x == INF else x for x in row] for row in dist]\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "floyd_warshall(3, [(0,1,4),(1,2,2),(0,2,10)])",
        "expectedOutput": "[[0, 4, 6], [None, 0, 2], [None, None, 0]]",
        "testCode": "__judge_out__ = repr(floyd_warshall(3, [(0,1,4),(1,2,2),(0,2,10)]))",
        "explanation": "0→1→2 = 6 ngắn hơn cạnh trực tiếp 10."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "floyd_warshall(4, [(0,1,5),(1,2,3),(2,3,1),(0,3,10)])",
        "expectedOutput": "[[0, 5, 8, 9], [None, 0, 3, 4], [None, None, 0, 1], [None, None, None, 0]]",
        "testCode": "__judge_out__ = repr(floyd_warshall(4, [(0,1,5),(1,2,3),(2,3,1),(0,3,10)]))",
        "explanation": "0→1→2→3 = 9 < 10."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "floyd_warshall(3, [(0,1,-2),(1,2,3),(0,2,5)])",
        "expectedOutput": "[[0, -2, 1], [None, 0, 3], [None, None, 0]]",
        "testCode": "__judge_out__ = repr(floyd_warshall(3, [(0,1,-2),(1,2,3),(0,2,5)]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "floyd_warshall(2, [])",
        "expectedOutput": "[[0, None], [None, 0]]",
        "testCode": "__judge_out__ = repr(floyd_warshall(2, []))"
      }
    ]
  },
  {
    "id": 40,
    "code": "GR09",
    "topic": "Cây khung nhỏ nhất (MST)",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "mst_kruskal",
    "title": "[GR09]. Cây khung nhỏ nhất — Thuật toán Kruskal (DSU)",
    "description": "Cho đồ thị vô hướng có trọng số `n` đỉnh `0..n-1` và danh sách cạnh `edges = [(u, v, w), ...]`. Hãy viết hàm `mst_kruskal(n, edges) -> int` trả về **tổng trọng số nhỏ nhất của cây khung (MST)** bằng thuật toán **Kruskal + Disjoint Set Union (DSU)**, hoặc `-1` nếu đồ thị không liên thông.\n\nNguồn tham khảo: `TheAlgorithms/Python · graphs/minimum_spanning_tree_kruskal.py`.",
    "inputFormat": "Hàm nhận `n: int` (`n >= 1`) và `edges: list[tuple[int, int, int]]`.",
    "outputFormat": "Trả về `int` — tổng trọng số MST, hoặc `-1` nếu không liên thông.",
    "examplesInline": [
      "mst_kruskal(4, [(0,1,10),(0,2,6),(0,3,5),(1,3,15),(2,3,4)]) → 19",
      "mst_kruskal(3, [(0,1,5)]) → -1 (không liên thông)"
    ],
    "constraints": [
      "Sắp xếp cạnh theo trọng số tăng dần + DSU nén đường đi: `O(E log E)`."
    ],
    "note": "Một cây khung của `n` đỉnh có đúng `n - 1` cạnh. Nếu sau khi duyệt hết mọi cạnh mà chọn được `< n - 1` cạnh thì đồ thị không liên thông → trả về `-1`.",
    "hints": [
      "Cài đặt `find(x)` (path compression) và `union(a, b)`.",
      "Sắp xếp `edges` theo trọng số `w` tăng dần.",
      "Nếu `union(u, v)` thành công (2 đỉnh khác thành phần) thì cộng `total += w`, tăng `used += 1`; dừng khi `used == n - 1`."
    ],
    "starterPython": "def mst_kruskal(n, edges):\n    # Viết code Kruskal + DSU của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def mst_kruskal(n, edges):\n    if n <= 1:\n        return 0\n    parent = list(range(n))\n    rank = [0] * n\n\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]\n            x = parent[x]\n        return x\n\n    def union(a, b):\n        ra, rb = find(a), find(b)\n        if ra == rb:\n            return False\n        if rank[ra] < rank[rb]:\n            ra, rb = rb, ra\n        parent[rb] = ra\n        if rank[ra] == rank[rb]:\n            rank[ra] += 1\n        return True\n\n    total = 0\n    used = 0\n    for u, v, w in sorted(edges, key=lambda e: e[2]):\n        if union(u, v):\n            total += w\n            used += 1\n            if used == n - 1:\n                return total\n    return -1\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "mst_kruskal(4, [(0,1,10),(0,2,6),(0,3,5),(1,3,15),(2,3,4)])",
        "expectedOutput": "19",
        "testCode": "__judge_out__ = repr(mst_kruskal(4, [(0,1,10),(0,2,6),(0,3,5),(1,3,15),(2,3,4)]))",
        "explanation": "Chọn cạnh (2,3)=4, (0,3)=5, (0,1)=10 → 19."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "mst_kruskal(3, [(0,1,5)])",
        "expectedOutput": "-1",
        "testCode": "__judge_out__ = repr(mst_kruskal(3, [(0,1,5)]))",
        "explanation": "Đỉnh 2 cô lập → -1."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "mst_kruskal(1, [])",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(mst_kruskal(1, []))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "mst_kruskal(5, [(0,1,2),(0,3,6),(1,2,3),(1,3,8),(1,4,5),(2,4,7),(3,4,9)])",
        "expectedOutput": "16",
        "testCode": "__judge_out__ = repr(mst_kruskal(5, [(0,1,2),(0,3,6),(1,2,3),(1,3,8),(1,4,5),(2,4,7),(3,4,9)]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "mst_kruskal(4, [(0,1,-3),(1,2,-2),(2,3,4),(0,3,1)])",
        "expectedOutput": "-4",
        "testCode": "__judge_out__ = repr(mst_kruskal(4, [(0,1,-3),(1,2,-2),(2,3,4),(0,3,1)]))"
      }
    ]
  },
  {
    "id": 41,
    "code": "GR10",
    "topic": "Cây khung nhỏ nhất (MST)",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "mst_prim",
    "title": "[GR10]. Cây khung nhỏ nhất — Thuật toán Prim (Min-Heap)",
    "description": "Cho đồ thị vô hướng có trọng số `n` đỉnh `0..n-1` và danh sách cạnh `edges = [(u, v, w), ...]`. Hãy viết hàm `mst_prim(n, edges) -> int` tìm tổng trọng số **cây khung nhỏ nhất (MST)** bằng thuật toán **Prim + Priority Queue**, hoặc `-1` nếu đồ thị không liên thông.\n\nNguồn tham khảo: `TheAlgorithms/Python · graphs/prim.py`.",
    "inputFormat": "Hàm nhận `n: int` (`n >= 1`) và `edges: list[tuple[int, int, int]]`.",
    "outputFormat": "Trả về `int` — tổng trọng số MST, hoặc `-1`.",
    "examplesInline": [
      "mst_prim(5, [(0,1,2),(0,3,6),(1,2,3),(1,3,8),(1,4,5),(2,4,7),(3,4,9)]) → 16"
    ],
    "constraints": [
      "Dùng `heapq` mở rộng dần từ đỉnh `0`: `O((V + E) log V)`."
    ],
    "note": "Bắt đầu từ đỉnh `0`, mỗi bước lấy cạnh nhẹ nhất nối từ cây khung hiện tại sang một đỉnh `u` chưa nằm trong cây (`in_mst[u] == False`), cộng trọng số rồi đẩy các cạnh kề của `u` vào Min-Heap.",
    "hints": [
      "Xây danh sách kề vô hướng `adj`.",
      "Khởi tạo `in_mst = [False] * n`, `pq = [(0, 0)]`, `total = 0`, `visited = 0`.",
      "Pop `(w, u)`: nếu `in_mst[u]: continue`; đánh dấu `in_mst[u] = True`, `total += w`, `visited += 1`, đẩy `(nw, v)` cho mọi `v` chưa thăm."
    ],
    "starterPython": "import heapq\n\ndef mst_prim(n, edges):\n    # Viết code Prim của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "import heapq\n\n\ndef mst_prim(n, edges):\n    if n <= 1:\n        return 0\n    adj = [[] for _ in range(n)]\n    for u, v, w in edges:\n        adj[u].append((v, w))\n        adj[v].append((u, w))\n    in_mst = [False] * n\n    pq = [(0, 0)]\n    total = 0\n    visited = 0\n    while pq and visited < n:\n        w, u = heapq.heappop(pq)\n        if in_mst[u]:\n            continue\n        in_mst[u] = True\n        total += w\n        visited += 1\n        for v, nw in adj[u]:\n            if not in_mst[v]:\n                heapq.heappush(pq, (nw, v))\n    return total if visited == n else -1\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "mst_prim(5, [(0,1,2),(0,3,6),(1,2,3),(1,3,8),(1,4,5),(2,4,7),(3,4,9)])",
        "expectedOutput": "16",
        "testCode": "__judge_out__ = repr(mst_prim(5, [(0,1,2),(0,3,6),(1,2,3),(1,3,8),(1,4,5),(2,4,7),(3,4,9)]))",
        "explanation": "Tổng MST = 2 + 3 + 5 + 6 = 16."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "mst_prim(4, [(0,1,1),(2,3,2)])",
        "expectedOutput": "-1",
        "testCode": "__judge_out__ = repr(mst_prim(4, [(0,1,1),(2,3,2)]))",
        "explanation": "Không liên thông → -1."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "mst_prim(1, [])",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(mst_prim(1, []))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "mst_prim(4, [(0,1,10),(0,2,6),(0,3,5),(1,3,15),(2,3,4)])",
        "expectedOutput": "19",
        "testCode": "__judge_out__ = repr(mst_prim(4, [(0,1,10),(0,2,6),(0,3,5),(1,3,15),(2,3,4)]))"
      }
    ]
  },
  {
    "id": 42,
    "code": "GR11",
    "topic": "Liên thông mạnh & Cầu/Khớp",
    "difficulty": "Khá",
    "judgeMode": "function",
    "functionName": "strongly_connected_components",
    "title": "[GR11]. Thành phần liên thông mạnh (Tarjan / Kosaraju SCC)",
    "description": "Cho đồ thị **có hướng** `n` đỉnh `0..n-1` và danh sách cạnh `edges = [(u, v), ...]`. Hãy viết hàm `strongly_connected_components(n, edges) -> list[list[int]]` tìm tất cả các **thành phần liên thông mạnh (SCC)** bằng thuật toán **Tarjan** hoặc **Kosaraju** trong `O(V + E)`. Mỗi SCC được sắp tăng dần theo đỉnh, và danh sách các SCC được sắp tăng dần theo phần tử đầu tiên.\n\nNguồn tham khảo: `TheAlgorithms/Python · graphs/tarjans_scc.py` & `scc_kosaraju.py`.",
    "inputFormat": "Hàm nhận `n: int` và `edges: list[tuple[int, int]]`.",
    "outputFormat": "Trả về `list[list[int]]` (mỗi thành phần sắp tăng dần, cả danh sách sắp tăng dần).",
    "examplesInline": [
      "strongly_connected_components(5, [(1,0),(0,2),(2,1),(0,3),(3,4)]) → [[0, 1, 2], [3], [4]]"
    ],
    "constraints": [
      "Độ phức tạp `O(V + E)` bằng Tarjan (1 lượt DFS) hoặc Kosaraju (2 lượt DFS)."
    ],
    "note": "Trong thuật toán Tarjan: `low[u]` là thời điểm thăm `disc` nhỏ nhất có thể đi tới từ cây con gốc `u` (chỉ qua các đỉnh đang trên stack). Khi `low[u] == disc[u]`, pop stack tới `u` để tạo 1 SCC.",
    "hints": [
      "Khởi tạo `disc = [-1]*n`, `low = [0]*n`, `on_stack = [False]*n`, `st = []`, `timer = 0`.",
      "Trong `dfs(u)`: gán `disc[u] = low[u] = timer; timer += 1`, đẩy `u` vào stack.",
      "Khi `low[u] == disc[u]`: pop dần tới `u` tạo 1 SCC, sắp xếp tăng dần và lưu vào `sccs`; cuối cùng `sccs.sort()`."
    ],
    "starterPython": "def strongly_connected_components(n, edges):\n    # Viết code Tarjan hoặc Kosaraju SCC của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def strongly_connected_components(n, edges):\n    adj = [[] for _ in range(n)]\n    for u, v in edges:\n        adj[u].append(v)\n    disc = [-1] * n\n    low = [0] * n\n    on_stack = [False] * n\n    stack = []\n    timer = [0]\n    sccs = []\n\n    def dfs(u):\n        disc[u] = low[u] = timer[0]\n        timer[0] += 1\n        stack.append(u)\n        on_stack[u] = True\n        for v in adj[u]:\n            if disc[v] == -1:\n                dfs(v)\n                if low[v] < low[u]:\n                    low[u] = low[v]\n            elif on_stack[v]:\n                if disc[v] < low[u]:\n                    low[u] = disc[v]\n        if low[u] == disc[u]:\n            comp = []\n            while True:\n                w = stack.pop()\n                on_stack[w] = False\n                comp.append(w)\n                if w == u:\n                    break\n            comp.sort()\n            sccs.append(comp)\n\n    for i in range(n):\n        if disc[i] == -1:\n            dfs(i)\n    sccs.sort()\n    return sccs\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "strongly_connected_components(5, [(1,0),(0,2),(2,1),(0,3),(3,4)])",
        "expectedOutput": "[[0, 1, 2], [3], [4]]",
        "testCode": "__judge_out__ = repr(strongly_connected_components(5, [(1,0),(0,2),(2,1),(0,3),(3,4)]))",
        "explanation": "{0,1,2} là một SCC, còn 3 và 4 đứng riêng."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "strongly_connected_components(4, [(0,1),(1,2),(2,3)])",
        "expectedOutput": "[[0], [1], [2], [3]]",
        "testCode": "__judge_out__ = repr(strongly_connected_components(4, [(0,1),(1,2),(2,3)]))",
        "explanation": "DAG nên mỗi đỉnh là 1 SCC riêng."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "strongly_connected_components(4, [(0,1),(1,2),(2,3),(3,0)])",
        "expectedOutput": "[[0, 1, 2, 3]]",
        "testCode": "__judge_out__ = repr(strongly_connected_components(4, [(0,1),(1,2),(2,3),(3,0)]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "strongly_connected_components(6, [(0,1),(1,2),(2,0),(2,3),(3,4),(4,5),(5,3)])",
        "expectedOutput": "[[0, 1, 2], [3, 4, 5]]",
        "testCode": "__judge_out__ = repr(strongly_connected_components(6, [(0,1),(1,2),(2,0),(2,3),(3,4),(4,5),(5,3)]))"
      }
    ]
  },
  {
    "id": 43,
    "code": "GR12",
    "topic": "Liên thông mạnh & Cầu/Khớp",
    "difficulty": "Khá",
    "judgeMode": "function",
    "functionName": "find_bridges_and_articulation",
    "title": "[GR12]. Tìm cạnh cầu & đỉnh khớp (Tarjan Bridges & Articulation Points)",
    "description": "Cho đồ thị **vô hướng đơn** `n` đỉnh `0..n-1` và danh sách cạnh `edges`. Hãy viết hàm `find_bridges_and_articulation(n, edges) -> tuple[list[tuple[int, int]], list[int]]` trả về `(bridges, articulation_points)`:\n- `bridges`: danh sách các **cạnh cầu** dạng `(min(u, v), max(u, v))` sắp xếp tăng dần.\n- `articulation_points`: danh sách các **đỉnh khớp** sắp xếp tăng dần.\n\nNguồn tham khảo: `TheAlgorithms/Python · graphs/finding_bridges.py` & `articulation_points.py`.",
    "inputFormat": "Hàm nhận `n: int` và `edges: list[tuple[int, int]]` (đồ thị vô hướng đơn).",
    "outputFormat": "Trả về `(bridges, articulation_points)` đã sắp xếp tăng dần.",
    "examplesInline": [
      "find_bridges_and_articulation(5, [(1,0),(0,2),(2,1),(0,3),(3,4)]) → ([(0, 3), (3, 4)], [0, 3])"
    ],
    "constraints": [
      "Dùng thuật toán Tarjan trong `O(V + E)`."
    ],
    "note": "Trên cây DFS: cạnh `(u, v)` là **cầu** nếu `low[v] > disc[u]`. Đỉnh `u` là **khớp** nếu: (1) `u` là gốc DFS và có `>= 2` nhánh con DFS, HOẶC (2) `u` không phải gốc và có con `v` thỏa `low[v] >= disc[u]`.",
    "hints": [
      "Duy trì `disc`, `low`, `timer` cho từng thành phần liên thông.",
      "Trong `dfs(u, parent)`: đếm `children` là số nhánh con mới chưa thăm.",
      "Cập nhật `low[u] = min(low[u], low[v])`, kiểm tra điều kiện cầu (`low[v] > disc[u]`) và khớp (`low[v] >= disc[u]`)."
    ],
    "starterPython": "def find_bridges_and_articulation(n, edges):\n    # Viết code Tarjan tìm cầu và khớp tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def find_bridges_and_articulation(n, edges):\n    adj = [[] for _ in range(n)]\n    for u, v in edges:\n        adj[u].append(v)\n        adj[v].append(u)\n    disc = [-1] * n\n    low = [0] * n\n    timer = [0]\n    bridges = []\n    arts = set()\n\n    def dfs(u, parent):\n        disc[u] = low[u] = timer[0]\n        timer[0] += 1\n        children = 0\n        for v in adj[u]:\n            if v == parent:\n                continue\n            if disc[v] == -1:\n                children += 1\n                dfs(v, u)\n                if low[v] < low[u]:\n                    low[u] = low[v]\n                if low[v] > disc[u]:\n                    bridges.append((min(u, v), max(u, v)))\n                if parent != -1 and low[v] >= disc[u]:\n                    arts.add(u)\n            else:\n                if disc[v] < low[u]:\n                    low[u] = disc[v]\n        if parent == -1 and children > 1:\n            arts.add(u)\n\n    for i in range(n):\n        if disc[i] == -1:\n            dfs(i, -1)\n    bridges.sort()\n    return bridges, sorted(arts)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "find_bridges_and_articulation(5, [(1,0),(0,2),(2,1),(0,3),(3,4)])",
        "expectedOutput": "([(0, 3), (3, 4)], [0, 3])",
        "testCode": "__judge_out__ = repr(find_bridges_and_articulation(5, [(1,0),(0,2),(2,1),(0,3),(3,4)]))",
        "explanation": "Cạnh cầu: (0,3), (3,4); Đỉnh khớp: 0, 3."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "find_bridges_and_articulation(4, [(0,1),(1,2),(2,3),(3,0)])",
        "expectedOutput": "([], [])",
        "testCode": "__judge_out__ = repr(find_bridges_and_articulation(4, [(0,1),(1,2),(2,3),(3,0)]))",
        "explanation": "Vòng tròn 4 đỉnh không có cầu và không có khớp."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "find_bridges_and_articulation(4, [(0,1),(1,2),(2,3)])",
        "expectedOutput": "([(0, 1), (1, 2), (2, 3)], [1, 2])",
        "testCode": "__judge_out__ = repr(find_bridges_and_articulation(4, [(0,1),(1,2),(2,3)]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "find_bridges_and_articulation(7, [(0,1),(1,2),(2,0),(1,3),(1,4),(1,6),(3,5),(4,5)])",
        "expectedOutput": "([(1, 6)], [1])",
        "testCode": "__judge_out__ = repr(find_bridges_and_articulation(7, [(0,1),(1,2),(2,0),(1,3),(1,4),(1,6),(3,5),(4,5)]))"
      }
    ]
  }
];

window.ALGO6_PROBLEMS = [
  {
    "id": 44,
    "code": "DP01",
    "topic": "DP 1D & Mảng",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "max_subarray_sum",
    "title": "[DP01]. Tổng mảng con liên tiếp lớn nhất (Kadane's Algorithm)",
    "description": "Cho danh sách số nguyên khác rỗng `nums` (có thể gồm toàn số âm). Hãy viết hàm `max_subarray_sum(nums) -> int` tìm **tổng lớn nhất của một mảng con liên tiếp khác rỗng** bằng thuật toán **Kadane** trong `O(n)`.\n\nNguồn tham khảo: `TheAlgorithms/Python · dynamic_programming/max_subarray_sum.py`.",
    "inputFormat": "Hàm nhận `nums: list[int]` khác rỗng.",
    "outputFormat": "Trả về `int` — tổng mảng con liên tiếp lớn nhất.",
    "examplesInline": [
      "max_subarray_sum([-2, 1, -3, 4, -1, 2, 1, -5, 4]) → 6 ([4, -1, 2, 1])",
      "max_subarray_sum([-5, -2, -8]) → -2"
    ],
    "constraints": [
      "Thời gian `O(n)`, bộ nhớ `O(1)`."
    ],
    "note": "Công thức chuyển trạng thái Kadane: `cur = max(x, cur + x)` và `best = max(best, cur)`. Nhờ khởi tạo `cur = best = nums[0]` nên xử lý chính xác cả mảng toàn số âm.",
    "hints": [
      "Khởi tạo `cur = best = nums[0]`.",
      "Duyệt `x` từ `nums[1:]`: `cur = max(x, cur + x)`, `best = max(best, cur)`.",
      "Trả về `best`."
    ],
    "starterPython": "def max_subarray_sum(nums):\n    # Viết code Kadane của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def max_subarray_sum(nums):\n    cur = best = nums[0]\n    for x in nums[1:]:\n        cur = x if cur + x < x else cur + x\n        if cur > best:\n            best = cur\n    return best\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "max_subarray_sum([-2, 1, -3, 4, -1, 2, 1, -5, 4])",
        "expectedOutput": "6",
        "testCode": "__judge_out__ = repr(max_subarray_sum([-2, 1, -3, 4, -1, 2, 1, -5, 4]))",
        "explanation": "Đoạn [4, -1, 2, 1] có tổng 6."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "max_subarray_sum([-5, -2, -8])",
        "expectedOutput": "-2",
        "testCode": "__judge_out__ = repr(max_subarray_sum([-5, -2, -8]))",
        "explanation": "Toàn số âm → chọn phần tử lớn nhất -2."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "max_subarray_sum([1])",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(max_subarray_sum([1]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "max_subarray_sum([5, 4, -1, 7, 8])",
        "expectedOutput": "23",
        "testCode": "__judge_out__ = repr(max_subarray_sum([5, 4, -1, 7, 8]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "max_subarray_sum([-1, 0, -2])",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(max_subarray_sum([-1, 0, -2]))"
      }
    ]
  },
  {
    "id": 45,
    "code": "DP02",
    "topic": "DP 1D & Mảng",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "min_coin_change",
    "title": "[DP02]. Đổi tiền dùng ít đồng xu nhất (Minimum Coin Change)",
    "description": "Cho danh sách mệnh giá đồng xu nguyên dương `coins` (mỗi loại có vô hạn đồng) và số tiền mục tiêu `amount >= 0`. Hãy viết hàm `min_coin_change(coins, amount) -> int` trả về **số đồng xu ít nhất** để tạo ra đúng `amount`, hoặc `-1` nếu không thể.\n\nNguồn tham khảo: `TheAlgorithms/Python · dynamic_programming/minimum_coin_change.py`.",
    "inputFormat": "Hàm nhận `coins: list[int]` và `amount: int`.",
    "outputFormat": "Trả về `int` — số đồng xu ít nhất, hoặc `-1`.",
    "examplesInline": [
      "min_coin_change([1, 2, 5], 11) → 3 (5 + 5 + 1)",
      "min_coin_change([1, 3, 4], 6) → 2 (3 + 3, tham lam sẽ sai ra 4+1+1)"
    ],
    "constraints": [
      "Quy hoạch động bottom-up `O(amount · len(coins))`."
    ],
    "note": "`dp[s]` là số đồng xu ít nhất để đổi ra tổng `s`. Khởi tạo `dp[0] = 0`, còn lại `INF`; với mỗi `c` trong `coins`, cập nhật `dp[s] = min(dp[s], dp[s - c] + 1)` cho `s = c..amount`.",
    "hints": [
      "Khởi tạo `INF = amount + 1`, `dp = [INF] * (amount + 1)`, `dp[0] = 0`.",
      "Duyệt `c` trong `coins`, rồi `s` từ `c` đến `amount`: `dp[s] = min(dp[s], dp[s - c] + 1)`.",
      "Trả về `dp[amount]` nếu `< INF`, ngược lại `-1`."
    ],
    "starterPython": "def min_coin_change(coins, amount):\n    # Viết code DP của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def min_coin_change(coins, amount):\n    INF = amount + 1\n    dp = [INF] * (amount + 1)\n    dp[0] = 0\n    for c in coins:\n        if c <= 0:\n            continue\n        for s in range(c, amount + 1):\n            if dp[s - c] + 1 < dp[s]:\n                dp[s] = dp[s - c] + 1\n    return dp[amount] if dp[amount] < INF else -1\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "min_coin_change([1, 2, 5], 11)",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(min_coin_change([1, 2, 5], 11))",
        "explanation": "5 + 5 + 1 = 11 (3 đồng)."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "min_coin_change([1, 3, 4], 6)",
        "expectedOutput": "2",
        "testCode": "__judge_out__ = repr(min_coin_change([1, 3, 4], 6))",
        "explanation": "3 + 3 = 6 (2 đồng, tối ưu hơn tham lam 4+1+1)."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "min_coin_change([2], 3)",
        "expectedOutput": "-1",
        "testCode": "__judge_out__ = repr(min_coin_change([2], 3))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "min_coin_change([1, 2, 5], 0)",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(min_coin_change([1, 2, 5], 0))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "min_coin_change([2, 5, 10, 1], 27)",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(min_coin_change([2, 5, 10, 1], 27))"
      }
    ]
  },
  {
    "id": 46,
    "code": "DP03",
    "topic": "Knapsack & Cắt đoạn",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "knapsack_01",
    "title": "[DP03]. Bài toán Cái túi 0/1 (0/1 Knapsack)",
    "description": "Có `n` đồ vật, vật thứ `i` có khối lượng `weights[i]` và giá trị `values[i]` (mỗi vật chỉ chọn **0 hoặc 1 lần**). Chiếc túi chịu tối đa khối lượng `capacity`. Hãy viết hàm `knapsack_01(weights, values, capacity) -> int` trả về **tổng giá trị lớn nhất** có thể mang theo.\n\nNguồn tham khảo: `TheAlgorithms/Python · knapsack/knapsack.py`.",
    "inputFormat": "Hàm nhận `weights: list[int]`, `values: list[int]`, `capacity: int`.",
    "outputFormat": "Trả về `int` — tổng giá trị lớn nhất.",
    "examplesInline": [
      "knapsack_01([10, 20, 30], [60, 100, 120], 50) → 220",
      "knapsack_01([1, 2, 3], [6, 10, 12], 5) → 22"
    ],
    "constraints": [
      "DP 1D tối ưu không gian `O(capacity)` bằng cách duyệt ngược `w` từ `capacity` về `weights[i]`."
    ],
    "note": "Trong 0/1 Knapsack, vòng lặp sức chứa `w` phải chạy **ngược từ `capacity` về `wt`** để mỗi vật chỉ được dùng tối đa 1 lần!",
    "hints": [
      "Khởi tạo `dp = [0] * (capacity + 1)`.",
      "Với mỗi `(wt, val)` trong `zip(weights, values)`: duyệt `for w in range(capacity, wt - 1, -1):`.",
      "Cập nhật `dp[w] = max(dp[w], dp[w - wt] + val)`."
    ],
    "starterPython": "def knapsack_01(weights, values, capacity):\n    # Viết code 0/1 Knapsack của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def knapsack_01(weights, values, capacity):\n    dp = [0] * (capacity + 1)\n    for wt, val in zip(weights, values):\n        for w in range(capacity, wt - 1, -1):\n            cand = dp[w - wt] + val\n            if cand > dp[w]:\n                dp[w] = cand\n    return dp[capacity]\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "knapsack_01([10, 20, 30], [60, 100, 120], 50)",
        "expectedOutput": "220",
        "testCode": "__judge_out__ = repr(knapsack_01([10, 20, 30], [60, 100, 120], 50))",
        "explanation": "Chọn vật 20 (100) + vật 30 (120) = 220."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "knapsack_01([1, 2, 3], [6, 10, 12], 5)",
        "expectedOutput": "22",
        "testCode": "__judge_out__ = repr(knapsack_01([1, 2, 3], [6, 10, 12], 5))",
        "explanation": "Chọn vật 2 (10) + vật 3 (12) = 22."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "knapsack_01([5, 4, 6, 3], [10, 40, 30, 50], 10)",
        "expectedOutput": "90",
        "testCode": "__judge_out__ = repr(knapsack_01([5, 4, 6, 3], [10, 40, 30, 50], 10))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "knapsack_01([], [], 10)",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(knapsack_01([], [], 10))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "knapsack_01([10, 20], [5, 10], 5)",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(knapsack_01([10, 20], [5, 10], 5))"
      }
    ]
  },
  {
    "id": 47,
    "code": "DP04",
    "topic": "Knapsack & Cắt đoạn",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "rod_cutting",
    "title": "[DP04]. Cắt thanh gỗ tối đa lợi nhuận (Rod Cutting)",
    "description": "Một thanh gỗ dài `n` mét; bảng giá `prices` độ dài `>= n` cho biết giá bán của đoạn dài `i` mét là `prices[i - 1]` (`1 <= i <= n`). Có thể cắt thanh gỗ thành nhiều đoạn nguyên tùy ý (hoặc không cắt). Hãy viết hàm `rod_cutting(prices, n) -> int` trả về **doanh thu lớn nhất**.\n\nNguồn tham khảo: `TheAlgorithms/Python · dynamic_programming/rod_cutting.py`.",
    "inputFormat": "Hàm nhận `prices: list[int]` và độ dài `n: int`.",
    "outputFormat": "Trả về `int` — tổng giá bán lớn nhất.",
    "examplesInline": [
      "rod_cutting([1, 5, 8, 9, 10, 17, 17, 20], 8) → 22 (cắt 2 + 6: 5 + 17)",
      "rod_cutting([3, 5, 8, 9, 10, 17, 17, 20], 8) → 24 (8 đoạn dài 1)"
    ],
    "constraints": [
      "Quy hoạch động Unbounded Knapsack trong `O(n²)`."
    ],
    "note": "`dp[L] = max(prices[cut - 1] + dp[L - cut] for cut in range(1, L + 1))`.",
    "hints": [
      "Khởi tạo `dp = [0] * (n + 1)`.",
      "Duyệt chiều dài `L` từ `1..n`, thử vết cắt đầu `cut` từ `1..L`.",
      "Cập nhật `dp[L] = max(dp[L], prices[cut - 1] + dp[L - cut])`."
    ],
    "starterPython": "def rod_cutting(prices, n):\n    # Viết code Rod Cutting của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def rod_cutting(prices, n):\n    dp = [0] * (n + 1)\n    for length in range(1, n + 1):\n        best = 0\n        for cut in range(1, length + 1):\n            cand = prices[cut - 1] + dp[length - cut]\n            if cand > best:\n                best = cand\n        dp[length] = best\n    return dp[n]\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "rod_cutting([1, 5, 8, 9, 10, 17, 17, 20], 8)",
        "expectedOutput": "22",
        "testCode": "__judge_out__ = repr(rod_cutting([1, 5, 8, 9, 10, 17, 17, 20], 8))",
        "explanation": "Cắt thành đoạn 2 (5) và đoạn 6 (17) → 22."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "rod_cutting([3, 5, 8, 9, 10, 17, 17, 20], 8)",
        "expectedOutput": "24",
        "testCode": "__judge_out__ = repr(rod_cutting([3, 5, 8, 9, 10, 17, 17, 20], 8))",
        "explanation": "8 đoạn độ dài 1 × giá 3 = 24."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "rod_cutting([2, 5, 7, 8], 4)",
        "expectedOutput": "10",
        "testCode": "__judge_out__ = repr(rod_cutting([2, 5, 7, 8], 4))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "rod_cutting([10], 1)",
        "expectedOutput": "10",
        "testCode": "__judge_out__ = repr(rod_cutting([10], 1))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "rod_cutting([1, 5, 8, 9], 0)",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(rod_cutting([1, 5, 8, 9], 0))"
      }
    ]
  },
  {
    "id": 48,
    "code": "DP05",
    "topic": "DP Chuỗi & Dãy con",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "longest_increasing_subsequence",
    "title": "[DP05]. Dãy con tăng ngặt dài nhất O(n log n) (LIS)",
    "description": "Cho danh sách số nguyên `nums`. Hãy viết hàm `longest_increasing_subsequence(nums) -> int` trả về độ dài **dãy con tăng ngặt dài nhất** (Longest Increasing Subsequence — không nhất thiết liên tiếp) với độ phức tạp **`O(n log n)`** (Patience Sorting + Binary Search).\n\nNguồn tham khảo: `TheAlgorithms/Python · dynamic_programming/longest_increasing_subsequence_o_nlogn.py`.",
    "inputFormat": "Hàm nhận `nums: list[int]`.",
    "outputFormat": "Trả về `int` — độ dài LIS.",
    "examplesInline": [
      "longest_increasing_subsequence([10, 9, 2, 5, 3, 7, 101, 18]) → 4 ([2, 3, 7, 101])",
      "longest_increasing_subsequence([7, 7, 7, 7]) → 1"
    ],
    "constraints": [
      "Độ phức tạp `O(n log n)` dùng `bisect_left` trên mảng `tails`."
    ],
    "note": "Mảng `tails[k]` lưu phần tử kết thúc nhỏ nhất có thể của một dãy tăng độ dài `k + 1`. Với mỗi `x`, tìm `idx = bisect_left(tails, x)`: nếu `idx == len(tails)` thì mở rộng `tails.append(x)`, ngược lại cập nhật `tails[idx] = x`.",
    "hints": [
      "`from bisect import bisect_left`; khởi tạo `tails = []`.",
      "Với mỗi `x` trong `nums`: `i = bisect_left(tails, x)`.",
      "Nếu `i == len(tails)` thì `tails.append(x)`, ngược lại `tails[i] = x`. Trả về `len(tails)`."
    ],
    "starterPython": "from bisect import bisect_left\n\ndef longest_increasing_subsequence(nums):\n    # Viết code LIS O(n log n) của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "from bisect import bisect_left\n\n\ndef longest_increasing_subsequence(nums):\n    tails = []\n    for x in nums:\n        i = bisect_left(tails, x)\n        if i == len(tails):\n            tails.append(x)\n        else:\n            tails[i] = x\n    return len(tails)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "longest_increasing_subsequence([10, 9, 2, 5, 3, 7, 101, 18])",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(longest_increasing_subsequence([10, 9, 2, 5, 3, 7, 101, 18]))",
        "explanation": "Dãy [2, 3, 7, 18] dài 4."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "longest_increasing_subsequence([7, 7, 7, 7])",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(longest_increasing_subsequence([7, 7, 7, 7]))",
        "explanation": "Tăng ngặt nên độ dài 1."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "longest_increasing_subsequence([])",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(longest_increasing_subsequence([]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "longest_increasing_subsequence([0, 1, 0, 3, 2, 3])",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(longest_increasing_subsequence([0, 1, 0, 3, 2, 3]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "longest_increasing_subsequence(list(range(2000)))",
        "expectedOutput": "2000",
        "testCode": "__judge_out__ = repr(longest_increasing_subsequence(list(range(2000))))"
      }
    ]
  },
  {
    "id": 49,
    "code": "DP06",
    "topic": "DP Chuỗi & Dãy con",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "longest_common_subsequence",
    "title": "[DP06]. Dãy con chung dài nhất (LCS)",
    "description": "Cho hai chuỗi `s1` và `s2`. Hãy viết hàm `longest_common_subsequence(s1, s2) -> int` trả về độ dài **dãy con chung dài nhất** (giữ thứ tự nhưng không cần liên tiếp) trong thời gian `O(n · m)`.\n\nNguồn tham khảo: `TheAlgorithms/Python · dynamic_programming/longest_common_subsequence.py`.",
    "inputFormat": "Hàm nhận `s1: str`, `s2: str`.",
    "outputFormat": "Trả về `int` — độ dài LCS.",
    "examplesInline": [
      "longest_common_subsequence('AGGTAB', 'GXTXAYB') → 4 ('GTAB')",
      "longest_common_subsequence('abc', 'def') → 0"
    ],
    "constraints": [
      "Quy hoạch động 2D (hoặc tối ưu 1D `O(min(n, m))` bộ nhớ)."
    ],
    "note": "Nếu `s1[i-1] == s2[j-1]` thì `dp[i][j] = dp[i-1][j-1] + 1`; ngược lại `dp[i][j] = max(dp[i-1][j], dp[i][j-1])`.",
    "hints": [
      "Khởi tạo bảng `(n+1) × (m+1)` toàn 0 (hoặc 2 hàng `prev`, `cur`).",
      "Duyệt `i` qua `s1`, `j` qua `s2` theo công thức chuyển trạng thái LCS.",
      "Trả về `dp[n][m]`."
    ],
    "starterPython": "def longest_common_subsequence(s1, s2):\n    # Viết code LCS của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def longest_common_subsequence(s1, s2):\n    m = len(s2)\n    prev = [0] * (m + 1)\n    for c1 in s1:\n        cur = [0] * (m + 1)\n        for j, c2 in enumerate(s2, 1):\n            if c1 == c2:\n                cur[j] = prev[j - 1] + 1\n            else:\n                cur[j] = prev[j] if prev[j] >= cur[j - 1] else cur[j - 1]\n        prev = cur\n    return prev[m]\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "longest_common_subsequence('AGGTAB', 'GXTXAYB')",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(longest_common_subsequence('AGGTAB', 'GXTXAYB'))",
        "explanation": "Dãy chung dài nhất là 'GTAB' (4 ký tự)."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "longest_common_subsequence('abc', 'def')",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(longest_common_subsequence('abc', 'def'))",
        "explanation": "Không có ký tự chung → 0."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "longest_common_subsequence('', 'abc')",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(longest_common_subsequence('', 'abc'))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "longest_common_subsequence('programming', 'gaming')",
        "expectedOutput": "6",
        "testCode": "__judge_out__ = repr(longest_common_subsequence('programming', 'gaming'))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "longest_common_subsequence('ABCBDAB', 'BDCABA')",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(longest_common_subsequence('ABCBDAB', 'BDCABA'))"
      }
    ]
  },
  {
    "id": 50,
    "code": "DP07",
    "topic": "DP Chuỗi & Dãy con",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "edit_distance",
    "title": "[DP07]. Khoảng cách biến đổi xâu (Edit Distance / Levenshtein)",
    "description": "Cho hai chuỗi `word1` và `word2`. Mỗi thao tác bạn có thể: **chèn** 1 ký tự, **xóa** 1 ký tự hoặc **thay thế** 1 ký tự. Hãy viết hàm `edit_distance(word1, word2) -> int` trả về **số thao tác tối thiểu** biến `word1` thành `word2`.\n\nNguồn tham khảo: `TheAlgorithms/Python · dynamic_programming/edit_distance.py`.",
    "inputFormat": "Hàm nhận `word1: str`, `word2: str`.",
    "outputFormat": "Trả về `int` — khoảng cách Levenshtein.",
    "examplesInline": [
      "edit_distance('horse', 'ros') → 3 (horse → rorse → rose → ros)",
      "edit_distance('intention', 'execution') → 5"
    ],
    "constraints": [
      "Quy hoạch động `O(n · m)`."
    ],
    "note": "`dp[i][0] = i`, `dp[0][j] = j`. Nếu `word1[i-1] == word2[j-1]` thì `dp[i][j] = dp[i-1][j-1]`, ngược lại `1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])`.",
    "hints": [
      "Khởi tạo hàng đầu `prev = list(range(m + 1))`.",
      "Với mỗi hàng `i` (`1..n`): `cur = [i] + [0] * m`.",
      "Nếu ký tự khớp lấy chéo `prev[j-1]`; ngược lại `1 + min(prev[j], cur[j-1], prev[j-1])`."
    ],
    "starterPython": "def edit_distance(word1, word2):\n    # Viết code Edit Distance của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def edit_distance(word1, word2):\n    m = len(word2)\n    prev = list(range(m + 1))\n    for i, c1 in enumerate(word1, 1):\n        cur = [i] + [0] * m\n        for j, c2 in enumerate(word2, 1):\n            if c1 == c2:\n                cur[j] = prev[j - 1]\n            else:\n                cur[j] = 1 + min(prev[j], cur[j - 1], prev[j - 1])\n        prev = cur\n    return prev[m]\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "edit_distance('horse', 'ros')",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(edit_distance('horse', 'ros'))",
        "explanation": "Thay h→r, xóa r, xóa e → 3 bước."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "edit_distance('intention', 'execution')",
        "expectedOutput": "5",
        "testCode": "__judge_out__ = repr(edit_distance('intention', 'execution'))",
        "explanation": "Tối thiểu 5 bước biến đổi."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "edit_distance('', 'abc')",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(edit_distance('', 'abc'))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "edit_distance('same', 'same')",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(edit_distance('same', 'same'))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "edit_distance('kitten', 'sitting')",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(edit_distance('kitten', 'sitting'))"
      }
    ]
  },
  {
    "id": 51,
    "code": "DP08",
    "topic": "DP Chuỗi & Dãy con",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "longest_palindromic_subsequence",
    "title": "[DP08]. Dãy con đối xứng dài nhất (Longest Palindromic Subsequence)",
    "description": "Cho chuỗi `s`. Hãy viết hàm `longest_palindromic_subsequence(s) -> int` trả về độ dài **dãy con đối xứng (palindrome) dài nhất** của `s` (không cần liên tiếp).\n\nNguồn tham khảo: `TheAlgorithms/Python · dynamic_programming/longest_palindromic_subsequence.py`.",
    "inputFormat": "Hàm nhận `s: str`.",
    "outputFormat": "Trả về `int` — độ dài dãy con đối xứng dài nhất.",
    "examplesInline": [
      "longest_palindromic_subsequence('bbbab') → 4 ('bbbb')",
      "longest_palindromic_subsequence('cbbd') → 2 ('bb')"
    ],
    "constraints": [
      "DP đoạn `O(n²)` (hoặc quy về `LCS(s, s[::-1])`)."
    ],
    "note": "`dp[i][j]` là độ dài LPS trong đoạn `s[i..j]`: nếu `s[i] == s[j]` thì `dp[i][j] = dp[i+1][j-1] + 2`, ngược lại `max(dp[i+1][j], dp[i][j-1])`.",
    "hints": [
      "Mẹo nhanh: LPS của `s` chính bằng `LCS(s, s[::-1])`!",
      "Hoặc dùng DP đoạn: `i` chạy ngược từ `n - 1` về `0`, `j` chạy từ `i + 1` đến `n - 1`.",
      "Cơ sở: `dp[i][i] = 1`."
    ],
    "starterPython": "def longest_palindromic_subsequence(s):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def longest_palindromic_subsequence(s):\n    n = len(s)\n    if n <= 1:\n        return n\n    dp = [[0] * n for _ in range(n)]\n    for i in range(n - 1, -1, -1):\n        dp[i][i] = 1\n        for j in range(i + 1, n):\n            if s[i] == s[j]:\n                dp[i][j] = dp[i + 1][j - 1] + 2\n            else:\n                dp[i][j] = dp[i + 1][j] if dp[i + 1][j] >= dp[i][j - 1] else dp[i][j - 1]\n    return dp[0][n - 1]\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "longest_palindromic_subsequence('bbbab')",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(longest_palindromic_subsequence('bbbab'))",
        "explanation": "'bbbb' có độ dài 4."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "longest_palindromic_subsequence('cbbd')",
        "expectedOutput": "2",
        "testCode": "__judge_out__ = repr(longest_palindromic_subsequence('cbbd'))",
        "explanation": "'bb' có độ dài 2."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "longest_palindromic_subsequence('')",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(longest_palindromic_subsequence(''))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "longest_palindromic_subsequence('a')",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(longest_palindromic_subsequence('a'))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "longest_palindromic_subsequence('agbdba')",
        "expectedOutput": "5",
        "testCode": "__judge_out__ = repr(longest_palindromic_subsequence('agbdba'))"
      }
    ]
  },
  {
    "id": 52,
    "code": "DP09",
    "topic": "DP Đoạn & Nâng cao",
    "difficulty": "Khá",
    "judgeMode": "function",
    "functionName": "matrix_chain_order",
    "title": "[DP09]. Nhân chuỗi ma trận (Matrix Chain Multiplication — Interval DP)",
    "description": "Cho danh sách kích thước `dims` độ dài `n + 1` biểu diễn `n` ma trận `A_1..A_n`, trong đó ma trận `A_i` có kích thước `dims[i - 1] × dims[i]`. Chi phí nhân hai ma trận `(p × q)` và `(q × r)` là `p * q * r`. Hãy viết hàm `matrix_chain_order(dims) -> int` trả về **số phép nhân vô hướng ít nhất** để nhân toàn bộ chuỗi ma trận.\n\nNguồn tham khảo: `TheAlgorithms/Python · dynamic_programming/matrix_chain_multiplication.py`.",
    "inputFormat": "Hàm nhận `dims: list[int]` (`len(dims) >= 2`).",
    "outputFormat": "Trả về `int` — số phép nhân tối thiểu.",
    "examplesInline": [
      "matrix_chain_order([40, 20, 30, 10, 30]) → 26000",
      "matrix_chain_order([10, 20, 30]) → 6000"
    ],
    "constraints": [
      "Quy hoạch động trên đoạn (Interval DP) độ phức tạp `O(n³)`."
    ],
    "note": "`dp[i][j]` là chi phí nhỏ nhất nhân các ma trận từ `i` đến `j`: thử mọi điểm tách `k ∈ [i, j - 1]` với chi phí `dp[i][k] + dp[k+1][j] + dims[i]*dims[k+1]*dims[j+1]`.",
    "hints": [
      "`n = len(dims) - 1`; nếu `n <= 1` trả về `0`.",
      "Duyệt độ dài đoạn `length` từ `2` đến `n`, đầu đoạn `i` từ `0` đến `n - length`, cuối `j = i + length - 1`.",
      "Thử điểm chia `k` từ `i` đến `j - 1` để lấy `min`."
    ],
    "starterPython": "def matrix_chain_order(dims):\n    # Viết code Interval DP của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def matrix_chain_order(dims):\n    n = len(dims) - 1\n    if n <= 1:\n        return 0\n    dp = [[0] * n for _ in range(n)]\n    for length in range(2, n + 1):\n        for i in range(n - length + 1):\n            j = i + length - 1\n            best = 10**18\n            for k in range(i, j):\n                cost = dp[i][k] + dp[k + 1][j] + dims[i] * dims[k + 1] * dims[j + 1]\n                if cost < best:\n                    best = cost\n            dp[i][j] = best\n    return dp[0][n - 1]\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "matrix_chain_order([40, 20, 30, 10, 30])",
        "expectedOutput": "26000",
        "testCode": "__judge_out__ = repr(matrix_chain_order([40, 20, 30, 10, 30]))",
        "explanation": "((A1(A2A3))A4) tốn 26000 phép nhân."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "matrix_chain_order([10, 20, 30])",
        "expectedOutput": "6000",
        "testCode": "__judge_out__ = repr(matrix_chain_order([10, 20, 30]))",
        "explanation": "2 ma trận (10×20) và (20×30) → 6000."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "matrix_chain_order([10, 20])",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(matrix_chain_order([10, 20]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "matrix_chain_order([10, 30, 5, 60])",
        "expectedOutput": "4500",
        "testCode": "__judge_out__ = repr(matrix_chain_order([10, 30, 5, 60]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "matrix_chain_order([1, 2, 3, 4, 3])",
        "expectedOutput": "30",
        "testCode": "__judge_out__ = repr(matrix_chain_order([1, 2, 3, 4, 3]))"
      }
    ]
  },
  {
    "id": 53,
    "code": "DP10",
    "topic": "DP 1D & Mảng",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "trapped_water",
    "title": "[DP10]. Nước mưa đọng lại (Trapping Rain Water)",
    "description": "Cho danh sách số nguyên không âm `heights` biểu diễn chiều cao các cột địa hình bề rộng 1. Hãy viết hàm `trapped_water(heights) -> int` tính tổng lượng nước mưa có thể đọng lại giữa các cột trong thời gian `O(n)`.\n\nNguồn tham khảo: `TheAlgorithms/Python · dynamic_programming/trapped_water.py`.",
    "inputFormat": "Hàm nhận `heights: list[int]`.",
    "outputFormat": "Trả về `int` — tổng đơn vị nước đọng lại.",
    "examplesInline": [
      "trapped_water([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]) → 6",
      "trapped_water([4, 2, 0, 3, 2, 5]) → 9"
    ],
    "constraints": [
      "Thời gian `O(n)` bằng mảng `left_max` / `right_max` hoặc 2 con trỏ `O(1)` bộ nhớ."
    ],
    "note": "Lượng nước đọng trên cột `i` bằng `max(0, min(left_max[i], right_max[i]) - heights[i])`.",
    "hints": [
      "Dùng 2 con trỏ `l = 0, r = n - 1` và `lmax = rmax = 0`.",
      "Nếu `heights[l] <= heights[r]`: cập nhật `lmax = max(lmax, heights[l])`, cộng `lmax - heights[l]`, tăng `l`.",
      "Ngược lại cập nhật `rmax = max(rmax, heights[r])`, cộng `rmax - heights[r]`, giảm `r`."
    ],
    "starterPython": "def trapped_water(heights):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def trapped_water(heights):\n    l, r = 0, len(heights) - 1\n    lmax = rmax = 0\n    water = 0\n    while l < r:\n        if heights[l] <= heights[r]:\n            if heights[l] > lmax:\n                lmax = heights[l]\n            else:\n                water += lmax - heights[l]\n            l += 1\n        else:\n            if heights[r] > rmax:\n                rmax = heights[r]\n            else:\n                water += rmax - heights[r]\n            r -= 1\n    return water\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "trapped_water([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1])",
        "expectedOutput": "6",
        "testCode": "__judge_out__ = repr(trapped_water([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]))",
        "explanation": "Tổng 6 đơn vị nước."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "trapped_water([4, 2, 0, 3, 2, 5])",
        "expectedOutput": "9",
        "testCode": "__judge_out__ = repr(trapped_water([4, 2, 0, 3, 2, 5]))",
        "explanation": "Tổng 9 đơn vị nước."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "trapped_water([])",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(trapped_water([]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "trapped_water([1, 2, 3, 4])",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(trapped_water([1, 2, 3, 4]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "trapped_water([3, 0, 2, 0, 4])",
        "expectedOutput": "7",
        "testCode": "__judge_out__ = repr(trapped_water([3, 0, 2, 0, 4]))"
      }
    ]
  },
  {
    "id": 54,
    "code": "DP11",
    "topic": "DP Chuỗi & Dãy con",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "word_break",
    "title": "[DP11]. Tách từ theo từ điển (Word Break)",
    "description": "Cho chuỗi `s` và danh sách từ hợp lệ `word_dict`. Hãy viết hàm `word_break(s, word_dict) -> bool` kiểm tra xem `s` có thể tách thành một hoặc nhiều từ (được dùng lặp lại) thuộc `word_dict` hay không.\n\nNguồn tham khảo: `TheAlgorithms/Python · dynamic_programming/word_break.py`.",
    "inputFormat": "Hàm nhận `s: str` và `word_dict: list[str]`.",
    "outputFormat": "Trả về `bool`.",
    "examplesInline": [
      "word_break('leetcode', ['leet', 'code']) → True",
      "word_break('catsandog', ['cats', 'dog', 'sand', 'and', 'cat']) → False"
    ],
    "constraints": [
      "Quy hoạch động `O(n · L)` với `L` là độ dài lớn nhất của từ trong từ điển."
    ],
    "note": "`dp[i]` cho biết tiền tố `s[:i]` có tách được không. `dp[0] = True`; `dp[i] = True` nếu tồn tại `j < i` mà `dp[j]` đúng và `s[j:i] in word_set`.",
    "hints": [
      "Chuyển `word_set = set(word_dict)` để tra cứu `O(1)`.",
      "Khởi tạo `dp = [False] * (len(s) + 1)`, `dp[0] = True`.",
      "Duyệt `i` từ `1..n` và thử tách đuôi theo các độ dài từ có trong `word_set`."
    ],
    "starterPython": "def word_break(s, word_dict):\n    # Viết code Word Break DP của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def word_break(s, word_dict):\n    words = set(word_dict)\n    if not s:\n        return True\n    if not words:\n        return False\n    lengths = {len(w) for w in words}\n    n = len(s)\n    dp = [False] * (n + 1)\n    dp[0] = True\n    for i in range(1, n + 1):\n        for l in lengths:\n            if i >= l and dp[i - l] and s[i - l : i] in words:\n                dp[i] = True\n                break\n    return dp[n]\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "word_break('leetcode', ['leet', 'code'])",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(word_break('leetcode', ['leet', 'code']))",
        "explanation": "'leet' + 'code' hợp lệ."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "word_break('catsandog', ['cats', 'dog', 'sand', 'and', 'cat'])",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(word_break('catsandog', ['cats', 'dog', 'sand', 'and', 'cat']))",
        "explanation": "Không tách hết được → False."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "word_break('applepenapple', ['apple', 'pen'])",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(word_break('applepenapple', ['apple', 'pen']))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "word_break('', ['a'])",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(word_break('', ['a']))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "word_break('aaaaaaa', ['aaaa', 'aaa'])",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(word_break('aaaaaaa', ['aaaa', 'aaa']))"
      }
    ]
  },
  {
    "id": 55,
    "code": "DP12",
    "topic": "DP Đoạn & Nâng cao",
    "difficulty": "Khá",
    "judgeMode": "function",
    "functionName": "tsp_min_cost",
    "title": "[DP12]. Bài toán Người du lịch — DP Bitmask (Held-Karp TSP)",
    "description": "Cho ma trận khoảng cách `dist` kích thước `n × n` giữa `n` thành phố `0..n-1` (`1 <= n <= 14`). Xuất phát từ thành phố `0`, đi thăm **mỗi thành phố đúng 1 lần** rồi quay về `0`. Hãy viết hàm `tsp_min_cost(dist) -> int` trả về **tổng chi phí chu trình nhỏ nhất** bằng **Bitmask DP (Held-Karp)** `O(n² · 2ⁿ)`.\n\nNguồn tham khảo: `TheAlgorithms/Python · dynamic_programming/bitmask.py` & `graphs/travelling_salesman_problem.py`.",
    "inputFormat": "Hàm nhận `dist: list[list[int]]` kích thước `n × n`.",
    "outputFormat": "Trả về `int` — tổng chi phí chu trình Hamilton ngắn nhất.",
    "examplesInline": [
      "tsp_min_cost([[0,10,15,20],[10,0,35,25],[15,35,0,30],[20,25,30,0]]) → 80 (0→1→3→2→0)"
    ],
    "constraints": [
      "Quy hoạch động trạng thái Bitmask `dp[mask][u]` — `O(n² · 2ⁿ)`."
    ],
    "note": "`dp[mask][u]` là chi phí nhỏ nhất đã đi qua tập đỉnh `mask` (bit `i` bật nếu đã thăm `i`) và đang đứng ở `u`. Khởi tạo `dp[1][0] = 0`; đáp án là `min(dp[(1<<n)-1][u] + dist[u][0])`.",
    "hints": [
      "Nếu `n <= 1` trả về `0`.",
      "Tạo bảng `dp` kích thước `(1 << n) × n` khởi tạo `INF`, gán `dp[1][0] = 0`.",
      "Duyệt `mask` từ `1` đến `(1 << n) - 1`, nếu `dp[mask][u] < INF`, chuyển sang đỉnh `v` chưa bật bit (`not (mask & (1 << v))`)."
    ],
    "starterPython": "def tsp_min_cost(dist):\n    # Viết code Held-Karp Bitmask DP của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def tsp_min_cost(dist):\n    n = len(dist)\n    if n <= 1:\n        return 0\n    INF = 10**18\n    full = (1 << n) - 1\n    dp = [[INF] * n for _ in range(1 << n)]\n    dp[1][0] = 0\n    for mask in range(1, 1 << n):\n        if not (mask & 1):\n            continue\n        row = dp[mask]\n        for u in range(n):\n            cur = row[u]\n            if cur == INF:\n                continue\n            for v in range(1, n):\n                if not (mask & (1 << v)):\n                    nmask = mask | (1 << v)\n                    cand = cur + dist[u][v]\n                    if cand < dp[nmask][v]:\n                        dp[nmask][v] = cand\n    return min(dp[full][u] + dist[u][0] for u in range(1, n))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "tsp_min_cost([[0,10,15,20],[10,0,35,25],[15,35,0,30],[20,25,30,0]])",
        "expectedOutput": "80",
        "testCode": "__judge_out__ = repr(tsp_min_cost([[0,10,15,20],[10,0,35,25],[15,35,0,30],[20,25,30,0]]))",
        "explanation": "0→1(10)→3(25)→2(30)→0(15) = 80."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "tsp_min_cost([[0,2,9,10],[1,0,6,4],[15,7,0,8],[6,3,12,0]])",
        "expectedOutput": "21",
        "testCode": "__judge_out__ = repr(tsp_min_cost([[0,2,9,10],[1,0,6,4],[15,7,0,8],[6,3,12,0]]))",
        "explanation": "Đồ thị có hướng bất đối xứng → 21."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "tsp_min_cost([[0]])",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(tsp_min_cost([[0]]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "tsp_min_cost([[0,5],[7,0]])",
        "expectedOutput": "12",
        "testCode": "__judge_out__ = repr(tsp_min_cost([[0,5],[7,0]]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "tsp_min_cost([[0,12,10,19,8],[12,0,3,7,2],[10,3,0,6,20],[19,7,6,0,4],[8,2,20,4,0]])",
        "expectedOutput": "32",
        "testCode": "__judge_out__ = repr(tsp_min_cost([[0,12,10,19,8],[12,0,3,7,2],[10,3,0,6,20],[19,7,6,0,4],[8,2,20,4,0]]))"
      }
    ]
  }
];

window.ALGO7_PROBLEMS = [
  {
    "id": 56,
    "code": "DS01",
    "topic": "DSU & Heap",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "process_dsu_queries",
    "title": "[DS01]. Disjoint Set Union (Union-Find — Path Compression & Rank)",
    "description": "Cho `n` phần tử đánh số `0..n-1` ban đầu thuộc `n` tập rời nhau và danh sách truy vấn `queries`:\n- `('union', u, v)`: hợp nhất 2 tập chứa `u` và `v`.\n- `('same', u, v)`: kiểm tra `u` và `v` có cùng tập hay không (thêm `True`/`False` vào kết quả).\n- `('count',)`: đếm số tập rời nhau hiện tại (thêm số nguyên vào kết quả).\n\nViết hàm `process_dsu_queries(n, queries) -> list` xử lý toàn bộ truy vấn với **DSU** `O(α(n))`.\n\nNguồn tham khảo: `TheAlgorithms/Python · data_structures/disjoint_set/disjoint_set.py`.",
    "inputFormat": "Hàm nhận `n: int` và `queries: list[tuple]`.",
    "outputFormat": "Trả về `list` chứa kết quả các truy vấn `'same'` và `'count'` theo thứ tự.",
    "examplesInline": [
      "process_dsu_queries(4, [('union',0,1),('same',0,1),('same',0,2),('count',)]) → [True, False, 3]"
    ],
    "constraints": [
      "Cài đặt Path Compression + Union by Rank/Size."
    ],
    "note": "Mỗi lần `union(u, v)` hợp nhất 2 gốc khác nhau thì giảm biến `components` đi 1.",
    "hints": [
      "Lưu `parent = list(range(n))`, `rank = [0] * n`, `components = n`.",
      "`find(x)` nén đường đi về gốc.",
      "Truy vấn `'same'` trả `find(u) == find(v)`, `'count'` trả `components`."
    ],
    "starterPython": "def process_dsu_queries(n, queries):\n    # Viết code DSU của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def process_dsu_queries(n, queries):\n    parent = list(range(n))\n    rank = [0] * n\n    components = n\n\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]\n            x = parent[x]\n        return x\n\n    def union(a, b):\n        nonlocal components\n        ra, rb = find(a), find(b)\n        if ra == rb:\n            return\n        if rank[ra] < rank[rb]:\n            ra, rb = rb, ra\n        parent[rb] = ra\n        if rank[ra] == rank[rb]:\n            rank[ra] += 1\n        components -= 1\n\n    res = []\n    for q in queries:\n        op = q[0]\n        if op == \"union\":\n            union(q[1], q[2])\n        elif op == \"same\":\n            res.append(find(q[1]) == find(q[2]))\n        elif op == \"count\":\n            res.append(components)\n    return res\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "process_dsu_queries(4, [('union',0,1),('same',0,1),('same',0,2),('count',)])",
        "expectedOutput": "[True, False, 3]",
        "testCode": "__judge_out__ = repr(process_dsu_queries(4, [('union',0,1),('same',0,1),('same',0,2),('count',)]))",
        "explanation": "Hợp 0-1 còn 3 tập."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "process_dsu_queries(5, [('union',0,1),('union',1,2),('union',0,2),('count',),('same',0,2)])",
        "expectedOutput": "[3, True]",
        "testCode": "__judge_out__ = repr(process_dsu_queries(5, [('union',0,1),('union',1,2),('union',0,2),('count',),('same',0,2)]))",
        "explanation": "Union trùng cạnh (0,2) không giảm số tập."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "process_dsu_queries(3, [('count',),('union',0,1),('union',1,2),('count',),('same',0,2)])",
        "expectedOutput": "[3, 1, True]",
        "testCode": "__judge_out__ = repr(process_dsu_queries(3, [('count',),('union',0,1),('union',1,2),('count',),('same',0,2)]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "process_dsu_queries(6, [('union',0,5),('union',2,3),('union',5,2),('same',0,3),('same',1,4),('count',)])",
        "expectedOutput": "[True, False, 3]",
        "testCode": "__judge_out__ = repr(process_dsu_queries(6, [('union',0,5),('union',2,3),('union',5,2),('same',0,3),('same',1,4),('count',)]))"
      }
    ]
  },
  {
    "id": 57,
    "code": "DS02",
    "topic": "DSU & Heap",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "process_min_heap_ops",
    "title": "[DS02]. Tự cài đặt cấu trúc Min-Heap (Binary Heap)",
    "description": "Hãy **tự cài đặt** cấu trúc dữ liệu **Min-Heap** (không dùng `heapq`) để xử lý danh sách thao tác `ops`:\n- `('push', x)`: chèn số nguyên `x` vào heap.\n- `('peek',)`: trả về phần tử nhỏ nhất (hoặc `None` nếu rỗng).\n- `('pop',)`: lấy và xóa phần tử nhỏ nhất (hoặc `None` nếu rỗng).\n\nViết hàm `process_min_heap_ops(ops) -> list` trả về kết quả của mọi thao tác `'peek'` và `'pop'`.\n\nNguồn tham khảo: `TheAlgorithms/Python · data_structures/heap/min_heap.py`.",
    "inputFormat": "Hàm nhận `ops: list[tuple]`.",
    "outputFormat": "Trả về `list` gồm kết quả các thao tác `'peek'` và `'pop'`.",
    "examplesInline": [
      "process_min_heap_ops([('push',5),('push',2),('push',8),('peek',),('pop',),('pop',)]) → [2, 2, 5]"
    ],
    "constraints": [
      "Tự cài `sift_up` (khi push) và `sift_down` (khi pop) đạt `O(log n)`."
    ],
    "note": "Trong mảng 0-based: cha của `i` là `(i - 1) // 2`, hai con của `i` là `2 * i + 1` và `2 * i + 2`.",
    "hints": [
      "`push(x)`: `h.append(x)` rồi đẩy ngược lên khi `h[i] < h[(i - 1) // 2]`.",
      "`pop()`: lưu `h[0]`, đưa phần tử cuối lên `h[0]` (nếu còn), rồi đẩy xuống con nhỏ hơn.",
      "Nhớ kiểm tra heap rỗng trả về `None`."
    ],
    "starterPython": "def process_min_heap_ops(ops):\n    # Tự cài đặt Min-Heap (không dùng heapq)\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def process_min_heap_ops(ops):\n    h = []\n\n    def push(x):\n        h.append(x)\n        i = len(h) - 1\n        while i > 0:\n            p = (i - 1) // 2\n            if h[i] < h[p]:\n                h[i], h[p] = h[p], h[i]\n                i = p\n            else:\n                break\n\n    def pop():\n        if not h:\n            return None\n        top = h[0]\n        last = h.pop()\n        if h:\n            h[0] = last\n            i = 0\n            n = len(h)\n            while True:\n                l = 2 * i + 1\n                r = 2 * i + 2\n                sm = i\n                if l < n and h[l] < h[sm]:\n                    sm = l\n                if r < n and h[r] < h[sm]:\n                    sm = r\n                if sm == i:\n                    break\n                h[i], h[sm] = h[sm], h[i]\n                i = sm\n        return top\n\n    res = []\n    for op in ops:\n        if op[0] == \"push\":\n            push(op[1])\n        elif op[0] == \"peek\":\n            res.append(h[0] if h else None)\n        elif op[0] == \"pop\":\n            res.append(pop())\n    return res\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "process_min_heap_ops([('push',5),('push',2),('push',8),('peek',),('pop',),('pop',)])",
        "expectedOutput": "[2, 2, 5]",
        "testCode": "__judge_out__ = repr(process_min_heap_ops([('push',5),('push',2),('push',8),('peek',),('pop',),('pop',)]))",
        "explanation": "Min là 2, pop ra 2 rồi pop tiếp ra 5."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "process_min_heap_ops([('pop',),('push',-3),('push',-10),('pop',),('peek',)])",
        "expectedOutput": "[None, -10, -3]",
        "testCode": "__judge_out__ = repr(process_min_heap_ops([('pop',),('push',-3),('push',-10),('pop',),('peek',)]))",
        "explanation": "Heap rỗng trả về None; số âm xử lý đúng."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "process_min_heap_ops([('push',4),('push',1),('push',3),('push',1),('pop',),('pop',),('pop',),('pop',),('pop',)])",
        "expectedOutput": "[1, 1, 3, 4, None]",
        "testCode": "__judge_out__ = repr(process_min_heap_ops([('push',4),('push',1),('push',3),('push',1),('pop',),('pop',),('pop',),('pop',),('pop',)]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "process_min_heap_ops([('push',10),('push',7),('push',20),('pop',),('push',5),('pop',),('pop',)])",
        "expectedOutput": "[7, 5, 10]",
        "testCode": "__judge_out__ = repr(process_min_heap_ops([('push',10),('push',7),('push',20),('pop',),('push',5),('pop',),('pop',)]))"
      }
    ]
  },
  {
    "id": 58,
    "code": "DS03",
    "topic": "Cây & LCA",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "tree_diameter",
    "title": "[DS03]. Đường kính của cây (Tree Diameter — 2 lần BFS)",
    "description": "Cho một **cây** vô hướng gồm `n` đỉnh `0..n-1` và `n - 1` cạnh `edges = [(u, v), ...]`. **Đường kính của cây** là độ dài (số cạnh) của đường đi đơn dài nhất giữa hai đỉnh bất kỳ. Hãy viết hàm `tree_diameter(n, edges) -> int` trong `O(n)`.\n\nNguồn tham khảo: `TheAlgorithms/Python · data_structures/binary_tree/diameter_of_binary_tree.py`.",
    "inputFormat": "Hàm nhận `n: int` (`n >= 1`) và `edges: list[tuple[int, int]]`.",
    "outputFormat": "Trả về `int` — số cạnh trên đường kính cây.",
    "examplesInline": [
      "tree_diameter(5, [(0,1),(1,2),(1,3),(3,4)]) → 3 (2—1—3—4)",
      "tree_diameter(1, []) → 0"
    ],
    "constraints": [
      "Dùng kỹ thuật **2 lần BFS** đạt `O(n)`."
    ],
    "note": "Định lý kinh điển trên cây: chạy BFS từ đỉnh `0` tìm đỉnh xa nhất `a`; chạy BFS lần 2 từ `a` tìm đỉnh xa nhất `b` — khoảng cách `dist(a, b)` chính là đường kính của cây!",
    "hints": [
      "Nếu `n <= 1` trả về `0`.",
      "Viết hàm `farthest(src)` chạy BFS trả về `(đỉnh_xa_nhất, khoảng_cách)`.",
      "Gọi `a, _ = farthest(0)` rồi `_, diam = farthest(a)`."
    ],
    "starterPython": "from collections import deque\n\ndef tree_diameter(n, edges):\n    # Viết code 2 lần BFS của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "from collections import deque\n\n\ndef tree_diameter(n, edges):\n    if n <= 1:\n        return 0\n    adj = [[] for _ in range(n)]\n    for u, v in edges:\n        adj[u].append(v)\n        adj[v].append(u)\n\n    def farthest(src):\n        dist = [-1] * n\n        dist[src] = 0\n        q = deque([src])\n        far_node, far_dist = src, 0\n        while q:\n            u = q.popleft()\n            if dist[u] > far_dist:\n                far_dist = dist[u]\n                far_node = u\n            for v in adj[u]:\n                if dist[v] == -1:\n                    dist[v] = dist[u] + 1\n                    q.append(v)\n        return far_node, far_dist\n\n    a, _ = farthest(0)\n    _, diam = farthest(a)\n    return diam\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "tree_diameter(5, [(0,1),(1,2),(1,3),(3,4)])",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(tree_diameter(5, [(0,1),(1,2),(1,3),(3,4)]))",
        "explanation": "Đường dài nhất 2-1-3-4 có 3 cạnh."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "tree_diameter(1, [])",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(tree_diameter(1, []))",
        "explanation": "Cây 1 đỉnh có đường kính 0."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "tree_diameter(6, [(0,1),(0,2),(0,3),(0,4),(0,5)])",
        "expectedOutput": "2",
        "testCode": "__judge_out__ = repr(tree_diameter(6, [(0,1),(0,2),(0,3),(0,4),(0,5)]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "tree_diameter(6, [(0,1),(1,2),(2,3),(3,4),(4,5)])",
        "expectedOutput": "5",
        "testCode": "__judge_out__ = repr(tree_diameter(6, [(0,1),(1,2),(2,3),(3,4),(4,5)]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "tree_diameter(7, [(0,1),(1,2),(1,3),(3,4),(4,5),(2,6)])",
        "expectedOutput": "5",
        "testCode": "__judge_out__ = repr(tree_diameter(7, [(0,1),(1,2),(1,3),(3,4),(4,5),(2,6)]))"
      }
    ]
  },
  {
    "id": 59,
    "code": "DS04",
    "topic": "Cây & LCA",
    "difficulty": "Khá",
    "judgeMode": "function",
    "functionName": "tree_lca_queries",
    "title": "[DS04]. Tổ tiên chung gần nhất (LCA — Binary Lifting)",
    "description": "Cho một cây có gốc `root` gồm `n` đỉnh `0..n-1`, danh sách cạnh `edges`, và danh sách truy vấn `queries = [(u, v), ...]`. Hãy viết hàm `tree_lca_queries(n, edges, root, queries) -> list[int]` trả về **Tổ tiên chung gần nhất (Lowest Common Ancestor)** của mỗi cặp `(u, v)` bằng kỹ thuật **Binary Lifting** (`O(n log n)` tiền xử lý, `O(log n)` mỗi truy vấn).\n\nNguồn tham khảo: `TheAlgorithms/Python · data_structures/binary_tree/lowest_common_ancestor.py`.",
    "inputFormat": "Hàm nhận `n: int`, `edges: list[tuple[int, int]]`, `root: int`, `queries: list[tuple[int, int]]`.",
    "outputFormat": "Trả về `list[int]` — LCA của từng truy vấn.",
    "examplesInline": [
      "tree_lca_queries(7, [(0,1),(0,2),(1,3),(1,4),(2,5),(2,6)], 0, [(3,4),(3,5),(4,1)]) → [1, 0, 1]"
    ],
    "constraints": [
      "Dùng bảng nhảy nhị phân `up[k][u]` (tổ tiên thứ `2^k` của `u`)."
    ],
    "note": "Bước 1: BFS từ `root` tính `depth[u]` và `up[0][u] = parent`. Bước 2: `up[k][u] = up[k-1][up[k-1][u]]`. Bước 3: nâng đỉnh sâu hơn lên cùng độ sâu rồi cùng nhảy lên cho đến ngay dưới LCA.",
    "hints": [
      "`LOG = max(1, n.bit_length())`, tạo `up = [[root] * n for _ in range(LOG)]`.",
      "Cân bằng độ sâu: nếu `depth[u] < depth[v]` đổi chỗ; nhảy `diff = depth[u] - depth[v]` theo từng bit.",
      "Nếu `u == v` trả về `u`; ngược lại lặp `k` từ `LOG - 1` về `0`: nếu `up[k][u] != up[k][v]` thì nhảy cả hai; cuối cùng trả `up[0][u]`."
    ],
    "starterPython": "from collections import deque\n\ndef tree_lca_queries(n, edges, root, queries):\n    # Viết code LCA Binary Lifting của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "from collections import deque\n\n\ndef tree_lca_queries(n, edges, root, queries):\n    adj = [[] for _ in range(n)]\n    for u, v in edges:\n        adj[u].append(v)\n        adj[v].append(u)\n    LOG = max(1, n.bit_length())\n    up = [[root] * n for _ in range(LOG)]\n    depth = [-1] * n\n    depth[root] = 0\n    q = deque([root])\n    while q:\n        u = q.popleft()\n        for v in adj[u]:\n            if depth[v] == -1:\n                depth[v] = depth[u] + 1\n                up[0][v] = u\n                q.append(v)\n    for k in range(1, LOG):\n        prev = up[k - 1]\n        cur = up[k]\n        for u in range(n):\n            cur[u] = prev[prev[u]]\n\n    def lca(u, v):\n        if depth[u] < depth[v]:\n            u, v = v, u\n        diff = depth[u] - depth[v]\n        bit = 0\n        while diff:\n            if diff & 1:\n                u = up[bit][u]\n            diff >>= 1\n            bit += 1\n        if u == v:\n            return u\n        for k in range(LOG - 1, -1, -1):\n            if up[k][u] != up[k][v]:\n                u = up[k][u]\n                v = up[k][v]\n        return up[0][u]\n\n    return [lca(u, v) for u, v in queries]\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "tree_lca_queries(7, [(0,1),(0,2),(1,3),(1,4),(2,5),(2,6)], 0, [(3,4),(3,5),(4,1)])",
        "expectedOutput": "[1, 0, 1]",
        "testCode": "__judge_out__ = repr(tree_lca_queries(7, [(0,1),(0,2),(1,3),(1,4),(2,5),(2,6)], 0, [(3,4),(3,5),(4,1)]))",
        "explanation": "LCA(3,4)=1, LCA(3,5)=0, LCA(4,1)=1."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "tree_lca_queries(5, [(0,1),(1,2),(2,3),(3,4)], 0, [(4,2),(3,3),(0,4)])",
        "expectedOutput": "[2, 3, 0]",
        "testCode": "__judge_out__ = repr(tree_lca_queries(5, [(0,1),(1,2),(2,3),(3,4)], 0, [(4,2),(3,3),(0,4)]))",
        "explanation": "Cây đường thẳng."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "tree_lca_queries(7, [(0,1),(0,2),(1,3),(1,4),(2,5),(2,6)], 2, [(3,4),(3,5),(5,6)])",
        "expectedOutput": "[1, 2, 2]",
        "testCode": "__judge_out__ = repr(tree_lca_queries(7, [(0,1),(0,2),(1,3),(1,4),(2,5),(2,6)], 2, [(3,4),(3,5),(5,6)]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "tree_lca_queries(1, [], 0, [(0,0)])",
        "expectedOutput": "[0]",
        "testCode": "__judge_out__ = repr(tree_lca_queries(1, [], 0, [(0,0)]))"
      }
    ]
  },
  {
    "id": 60,
    "code": "DS05",
    "topic": "Truy vấn đoạn (RMQ / BIT / SegTree)",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "sparse_table_rmq",
    "title": "[DS05]. Sparse Table — Truy vấn Min trên đoạn tĩnh O(1)",
    "description": "Cho mảng tĩnh `arr` và danh sách truy vấn `queries = [(l, r), ...]` (`0 <= l <= r < len(arr)`). Hãy viết hàm `sparse_table_rmq(arr, queries) -> list[int]` dùng **Sparse Table** (`O(n log n)` xây dựng, **`O(1)` mỗi truy vấn**) trả về giá trị nhỏ nhất trên từng đoạn `[l, r]`.\n\nNguồn tham khảo: `TheAlgorithms/Python · data_structures/arrays/sparse_table.py`.",
    "inputFormat": "Hàm nhận `arr: list[int]` và `queries: list[tuple[int, int]]` (0-based, bao gồm 2 đầu).",
    "outputFormat": "Trả về `list[int]` — giá trị nhỏ nhất của từng đoạn `[l, r]`.",
    "examplesInline": [
      "sparse_table_rmq([7, 2, 3, 0, 5, 10, 3, 12, 18], [(0, 4), (4, 7), (7, 8)]) → [0, 3, 12]"
    ],
    "constraints": [
      "Trả lời mỗi truy vấn trong `O(1)` bằng hai khoảng chồng lấn độ dài `2^k`."
    ],
    "note": "`st[k][i]` lưu `min` của đoạn dài `2^k` bắt đầu tại `i`. Với truy vấn `[l, r]`, đặt `k = (r - l + 1).bit_length() - 1`, đáp án là `min(st[k][l], st[k][r - (1 << k) + 1])`.",
    "hints": [
      "`st = [arr[:]]`; với `k = 1, 2, ...` khi `(1 << k) <= n`, xây `st[k][i] = min(st[k-1][i], st[k-1][i + (1 << (k-1))])`.",
      "Với mỗi `(l, r)`: `k = (r - l + 1).bit_length() - 1`.",
      "Kết quả: `min(st[k][l], st[k][r - (1 << k) + 1])`."
    ],
    "starterPython": "def sparse_table_rmq(arr, queries):\n    # Viết code Sparse Table RMQ của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def sparse_table_rmq(arr, queries):\n    n = len(arr)\n    if n == 0:\n        return []\n    st = [arr[:]]\n    k = 1\n    while (1 << k) <= n:\n        prev = st[k - 1]\n        step = 1 << (k - 1)\n        cur = [min(prev[i], prev[i + step]) for i in range(n - (1 << k) + 1)]\n        st.append(cur)\n        k += 1\n    res = []\n    for l, r in queries:\n        j = (r - l + 1).bit_length() - 1\n        res.append(min(st[j][l], st[j][r - (1 << j) + 1]))\n    return res\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "sparse_table_rmq([7, 2, 3, 0, 5, 10, 3, 12, 18], [(0, 4), (4, 7), (7, 8)])",
        "expectedOutput": "[0, 3, 12]",
        "testCode": "__judge_out__ = repr(sparse_table_rmq([7, 2, 3, 0, 5, 10, 3, 12, 18], [(0, 4), (4, 7), (7, 8)]))",
        "explanation": "Min trên [0..4]=0, [4..7]=3, [7..8]=12."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "sparse_table_rmq([5, -2, 4, -7, 1], [(0, 0), (0, 2), (1, 4), (2, 2)])",
        "expectedOutput": "[5, -2, -7, 4]",
        "testCode": "__judge_out__ = repr(sparse_table_rmq([5, -2, 4, -7, 1], [(0, 0), (0, 2), (1, 4), (2, 2)]))",
        "explanation": "Hỗ trợ số âm và đoạn độ dài 1."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "sparse_table_rmq([10, 9, 8, 7, 6, 5, 4, 3], [(0, 7), (0, 3), (4, 7), (2, 5)])",
        "expectedOutput": "[3, 7, 3, 5]",
        "testCode": "__judge_out__ = repr(sparse_table_rmq([10, 9, 8, 7, 6, 5, 4, 3], [(0, 7), (0, 3), (4, 7), (2, 5)]))"
      }
    ]
  },
  {
    "id": 61,
    "code": "DS06",
    "topic": "Truy vấn đoạn (RMQ / BIT / SegTree)",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "fenwick_tree_queries",
    "title": "[DS06]. Fenwick Tree (Binary Indexed Tree — BIT)",
    "description": "Cho mảng số nguyên `arr` (0-based) và danh sách truy vấn `queries`:\n- `('add', idx, delta)`: cộng thêm `delta` vào `arr[idx]`.\n- `('sum', l, r)`: tính tổng `arr[l] + arr[l+1] + ... + arr[r]` (0-based).\n\nHãy viết hàm `fenwick_tree_queries(arr, queries) -> list[int]` dùng **Fenwick Tree (BIT)** đạt `O(log n)` mỗi thao tác.\n\nNguồn tham khảo: `TheAlgorithms/Python · data_structures/binary_tree/fenwick_tree.py`.",
    "inputFormat": "Hàm nhận `arr: list[int]` và `queries: list[tuple]`.",
    "outputFormat": "Trả về `list[int]` kết quả của các truy vấn `'sum'`.",
    "examplesInline": [
      "fenwick_tree_queries([1, 3, 5, 7, 9], [('sum', 1, 3), ('add', 2, 5), ('sum', 1, 3)]) → [15, 20]"
    ],
    "constraints": [
      "Dùng BIT 1-based với phép toán bit `i += i & -i` và `i -= i & -i` — `O(log n)`."
    ],
    "note": "`sum(l, r) = prefix(r) - prefix(l - 1)`. Mảng `bit` dùng chỉ số `1..n` nên khi ánh xạ từ `idx` (0-based) ta cộng `1`.",
    "hints": [
      "Khởi tạo `bit = [0] * (n + 1)` và nạp từng phần tử ban đầu bằng `add(i, val)`.",
      "`add(i, delta)`: `i += 1`; `while i <= n: bit[i] += delta; i += i & -i`.",
      "`prefix(i)`: `i += 1; s = 0; while i > 0: s += bit[i]; i -= i & -i`."
    ],
    "starterPython": "def fenwick_tree_queries(arr, queries):\n    # Viết code Fenwick Tree (BIT) của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def fenwick_tree_queries(arr, queries):\n    n = len(arr)\n    bit = [0] * (n + 1)\n\n    def add(idx, delta):\n        i = idx + 1\n        while i <= n:\n            bit[i] += delta\n            i += i & -i\n\n    def prefix(idx):\n        i = idx + 1\n        s = 0\n        while i > 0:\n            s += bit[i]\n            i -= i & -i\n        return s\n\n    for i, v in enumerate(arr):\n        add(i, v)\n\n    res = []\n    for q in queries:\n        if q[0] == \"add\":\n            add(q[1], q[2])\n        elif q[0] == \"sum\":\n            l, r = q[1], q[2]\n            res.append(prefix(r) - (prefix(l - 1) if l > 0 else 0))\n    return res\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "fenwick_tree_queries([1, 3, 5, 7, 9], [('sum', 1, 3), ('add', 2, 5), ('sum', 1, 3)])",
        "expectedOutput": "[15, 20]",
        "testCode": "__judge_out__ = repr(fenwick_tree_queries([1, 3, 5, 7, 9], [('sum', 1, 3), ('add', 2, 5), ('sum', 1, 3)]))",
        "explanation": "3+5+7=15, tăng arr[2] thêm 5 → 20."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "fenwick_tree_queries([2, -1, 4, 0, -3], [('sum', 0, 4), ('add', 1, 6), ('sum', 0, 2)])",
        "expectedOutput": "[2, 11]",
        "testCode": "__judge_out__ = repr(fenwick_tree_queries([2, -1, 4, 0, -3], [('sum', 0, 4), ('add', 1, 6), ('sum', 0, 2)]))",
        "explanation": "Hỗ trợ số âm và cộng âm/dương."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "fenwick_tree_queries([10], [('sum', 0, 0), ('add', 0, -4), ('sum', 0, 0)])",
        "expectedOutput": "[10, 6]",
        "testCode": "__judge_out__ = repr(fenwick_tree_queries([10], [('sum', 0, 0), ('add', 0, -4), ('sum', 0, 0)]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "fenwick_tree_queries([1, 2, 3, 4, 5, 6, 7, 8], [('sum', 2, 6), ('add', 4, 10), ('add', 0, -1), ('sum', 0, 7)])",
        "expectedOutput": "[25, 45]",
        "testCode": "__judge_out__ = repr(fenwick_tree_queries([1, 2, 3, 4, 5, 6, 7, 8], [('sum', 2, 6), ('add', 4, 10), ('add', 0, -1), ('sum', 0, 7)]))"
      }
    ]
  },
  {
    "id": 62,
    "code": "DS07",
    "topic": "Truy vấn đoạn (RMQ / BIT / SegTree)",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "segment_tree_queries",
    "title": "[DS07]. Segment Tree — Cập nhật điểm & Truy vấn Max trên đoạn",
    "description": "Cho mảng số nguyên `arr` (0-based) và danh sách truy vấn `queries`:\n- `('update', idx, val)`: gán `arr[idx] = val`.\n- `('max', l, r)`: tìm giá trị lớn nhất trong đoạn `[l, r]` (0-based).\n\nHãy viết hàm `segment_tree_queries(arr, queries) -> list[int]` sử dụng **Segment Tree** `O(log n)` mỗi thao tác.\n\nNguồn tham khảo: `TheAlgorithms/Python · data_structures/binary_tree/segment_tree.py`.",
    "inputFormat": "Hàm nhận `arr: list[int]` và `queries: list[tuple]`.",
    "outputFormat": "Trả về `list[int]` kết quả của các truy vấn `'max'`.",
    "examplesInline": [
      "segment_tree_queries([1, 3, 2, 7, 9, 11], [('max', 1, 4), ('update', 2, 15), ('max', 0, 3)]) → [9, 15]"
    ],
    "constraints": [
      "Cây phân đoạn (Segment Tree) mảng `2 * size` (iterative) hoặc `4 * n` (recursive) đạt `O(log n)`."
    ],
    "note": "Bản Segment Tree không đệ quy (bottom-up): đặt lá tại `n..2n-1`, cha của `i` là `i // 2` — code chỉ ~20 dòng mà cực nhanh!",
    "hints": [
      "Tạo `tree = [0] * (2 * n)` với `tree[n + i] = arr[i]`, rồi `for i in range(n - 1, 0, -1): tree[i] = max(tree[2*i], tree[2*i+1])`.",
      "`update(idx, val)`: gán `p = idx + n; tree[p] = val`, cập nhật cha `p >>= 1`.",
      "`query(l, r)`: đặt `l += n; r += n + 1`, trong khi `l < r`, nếu `l & 1` lấy `tree[l]; l += 1`, nếu `r & 1` giảm `r` lấy `tree[r]`, rồi `l >>= 1; r >>= 1`."
    ],
    "starterPython": "def segment_tree_queries(arr, queries):\n    # Viết code Segment Tree của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def segment_tree_queries(arr, queries):\n    n = len(arr)\n    if n == 0:\n        return []\n    tree = [0] * (2 * n)\n    for i in range(n):\n        tree[n + i] = arr[i]\n    for i in range(n - 1, 0, -1):\n        tree[i] = tree[2 * i] if tree[2 * i] >= tree[2 * i + 1] else tree[2 * i + 1]\n\n    def update(idx, val):\n        p = idx + n\n        tree[p] = val\n        p >>= 1\n        while p:\n            tree[p] = tree[2 * p] if tree[2 * p] >= tree[2 * p + 1] else tree[2 * p + 1]\n            p >>= 1\n\n    def query_max(l, r):\n        l += n\n        r += n + 1\n        ans = -10**18\n        while l < r:\n            if l & 1:\n                if tree[l] > ans:\n                    ans = tree[l]\n                l += 1\n            if r & 1:\n                r -= 1\n                if tree[r] > ans:\n                    ans = tree[r]\n            l >>= 1\n            r >>= 1\n        return ans\n\n    res = []\n    for q in queries:\n        if q[0] == \"update\":\n            update(q[1], q[2])\n        elif q[0] == \"max\":\n            res.append(query_max(q[1], q[2]))\n    return res\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "segment_tree_queries([1, 3, 2, 7, 9, 11], [('max', 1, 4), ('update', 2, 15), ('max', 0, 3)])",
        "expectedOutput": "[9, 15]",
        "testCode": "__judge_out__ = repr(segment_tree_queries([1, 3, 2, 7, 9, 11], [('max', 1, 4), ('update', 2, 15), ('max', 0, 3)]))",
        "explanation": "Max[1..4]=9; sau khi cập nhật arr[2]=15 → Max[0..3]=15."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "segment_tree_queries([-5, -2, -9, -1], [('max', 0, 2), ('update', 1, -10), ('max', 0, 2)])",
        "expectedOutput": "[-2, -5]",
        "testCode": "__judge_out__ = repr(segment_tree_queries([-5, -2, -9, -1], [('max', 0, 2), ('update', 1, -10), ('max', 0, 2)]))",
        "explanation": "Hỗ trợ toàn số âm."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "segment_tree_queries([4, 4, 4], [('max', 0, 2), ('update', 0, 1), ('max', 0, 0)])",
        "expectedOutput": "[4, 1]",
        "testCode": "__judge_out__ = repr(segment_tree_queries([4, 4, 4], [('max', 0, 2), ('update', 0, 1), ('max', 0, 0)]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "segment_tree_queries([10, 20, 30, 40, 50], [('max', 1, 3), ('update', 3, 5), ('max', 1, 3), ('update', 1, 99), ('max', 0, 4)])",
        "expectedOutput": "[40, 30, 99]",
        "testCode": "__judge_out__ = repr(segment_tree_queries([10, 20, 30, 40, 50], [('max', 1, 3), ('update', 3, 5), ('max', 1, 3), ('update', 1, 99), ('max', 0, 4)]))"
      }
    ]
  },
  {
    "id": 63,
    "code": "DS08",
    "topic": "Truy vấn đoạn (RMQ / BIT / SegTree)",
    "difficulty": "Khá",
    "judgeMode": "function",
    "functionName": "lazy_segment_tree_queries",
    "title": "[DS08]. Lazy Segment Tree — Cộng trên đoạn & Truy vấn Tổng đoạn",
    "description": "Cho mảng số nguyên `arr` (0-based) và danh sách truy vấn `queries`:\n- `('range_add', l, r, val)`: cộng thêm `val` vào **mọi phần tử** trong đoạn `[l, r]`.\n- `('range_sum', l, r)`: tính tổng các phần tử trong đoạn `[l, r]`.\n\nHãy viết hàm `lazy_segment_tree_queries(arr, queries) -> list[int]` dùng **Segment Tree + Lazy Propagation** đạt `O(log n)` cho cả 2 thao tác.\n\nNguồn tham khảo: `TheAlgorithms/Python · data_structures/binary_tree/lazy_segment_tree.py`.",
    "inputFormat": "Hàm nhận `arr: list[int]` và `queries: list[tuple]` (0-based, bao gồm 2 đầu).",
    "outputFormat": "Trả về `list[int]` kết quả các truy vấn `'range_sum'`.",
    "examplesInline": [
      "lazy_segment_tree_queries([1, 2, 3, 4, 5], [('range_sum', 0, 4), ('range_add', 1, 3, 10), ('range_sum', 0, 4), ('range_sum', 2, 4)]) → [15, 45, 32]"
    ],
    "constraints": [
      "Lazy Propagation đảm bảo cập nhật cả đoạn chỉ mất `O(log n)` thay vì `O(n)`."
    ],
    "note": "Mỗi nút giữ `tree[node]` (tổng đoạn) và `lazy[node]` (giá trị cộng dồn chưa đẩy xuống con). Trước khi đi xuống 2 con, gọi `push(node, l, r)` để đẩy `lazy` xuống trái/phải.",
    "hints": [
      "Tạo `tree = [0] * (4 * n)` và `lazy = [0] * (4 * n)`.",
      "`apply(node, l, r, val)`: `tree[node] += val * (r - l + 1)` và `lazy[node] += val`.",
      "`push(node, l, r)`: nếu `lazy[node] != 0`, gọi `apply` cho 2 con rồi gán `lazy[node] = 0`."
    ],
    "starterPython": "def lazy_segment_tree_queries(arr, queries):\n    # Viết code Lazy Segment Tree của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def lazy_segment_tree_queries(arr, queries):\n    n = len(arr)\n    if n == 0:\n        return []\n    tree = [0] * (4 * n)\n    lazy = [0] * (4 * n)\n\n    def build(node, l, r):\n        if l == r:\n            tree[node] = arr[l]\n            return\n        mid = (l + r) // 2\n        build(2 * node, l, mid)\n        build(2 * node + 1, mid + 1, r)\n        tree[node] = tree[2 * node] + tree[2 * node + 1]\n\n    def apply(node, l, r, val):\n        tree[node] += val * (r - l + 1)\n        lazy[node] += val\n\n    def push(node, l, r):\n        if lazy[node] != 0:\n            mid = (l + r) // 2\n            apply(2 * node, l, mid, lazy[node])\n            apply(2 * node + 1, mid + 1, r, lazy[node])\n            lazy[node] = 0\n\n    def update(node, l, r, ql, qr, val):\n        if ql <= l and r <= qr:\n            apply(node, l, r, val)\n            return\n        push(node, l, r)\n        mid = (l + r) // 2\n        if ql <= mid:\n            update(2 * node, l, mid, ql, qr, val)\n        if qr > mid:\n            update(2 * node + 1, mid + 1, r, ql, qr, val)\n        tree[node] = tree[2 * node] + tree[2 * node + 1]\n\n    def query(node, l, r, ql, qr):\n        if ql <= l and r <= qr:\n            return tree[node]\n        push(node, l, r)\n        mid = (l + r) // 2\n        s = 0\n        if ql <= mid:\n            s += query(2 * node, l, mid, ql, qr)\n        if qr > mid:\n            s += query(2 * node + 1, mid + 1, r, ql, qr)\n        return s\n\n    build(1, 0, n - 1)\n    res = []\n    for q in queries:\n        if q[0] == \"range_add\":\n            update(1, 0, n - 1, q[1], q[2], q[3])\n        elif q[0] == \"range_sum\":\n            res.append(query(1, 0, n - 1, q[1], q[2]))\n    return res\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "lazy_segment_tree_queries([1, 2, 3, 4, 5], [('range_sum', 0, 4), ('range_add', 1, 3, 10), ('range_sum', 0, 4), ('range_sum', 2, 4)])",
        "expectedOutput": "[15, 45, 32]",
        "testCode": "__judge_out__ = repr(lazy_segment_tree_queries([1, 2, 3, 4, 5], [('range_sum', 0, 4), ('range_add', 1, 3, 10), ('range_sum', 0, 4), ('range_sum', 2, 4)]))",
        "explanation": "Cộng 10 cho [1..3] làm tổng tăng 30 thành 45; đoạn [2..4] = 13+14+5 = 32."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "lazy_segment_tree_queries([0, 0, 0, 0], [('range_add', 0, 2, 5), ('range_add', 1, 3, -2), ('range_sum', 0, 3), ('range_sum', 1, 2)])",
        "expectedOutput": "[9, 6]",
        "testCode": "__judge_out__ = repr(lazy_segment_tree_queries([0, 0, 0, 0], [('range_add', 0, 2, 5), ('range_add', 1, 3, -2), ('range_sum', 0, 3), ('range_sum', 1, 2)]))",
        "explanation": "Hỗ trợ cộng giá trị âm chồng lấn nhiều đoạn."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "lazy_segment_tree_queries([7], [('range_add', 0, 0, 3), ('range_sum', 0, 0)])",
        "expectedOutput": "[10]",
        "testCode": "__judge_out__ = repr(lazy_segment_tree_queries([7], [('range_add', 0, 0, 3), ('range_sum', 0, 0)]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "lazy_segment_tree_queries([1, 1, 1, 1, 1, 1], [('range_add', 0, 5, 2), ('range_add', 2, 4, 3), ('range_sum', 0, 2), ('range_sum', 3, 5)])",
        "expectedOutput": "[12, 15]",
        "testCode": "__judge_out__ = repr(lazy_segment_tree_queries([1, 1, 1, 1, 1, 1], [('range_add', 0, 5, 2), ('range_add', 2, 4, 3), ('range_sum', 0, 2), ('range_sum', 3, 5)]))"
      }
    ]
  },
  {
    "id": 64,
    "code": "DS09",
    "topic": "Trie (Cây tiền tố)",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "trie_operations",
    "title": "[DS09]. Trie — Cây tiền tố & Đếm từ theo tiền tố",
    "description": "Cài đặt cấu trúc dữ liệu **Trie (Prefix Tree)** để xử lý danh sách thao tác `ops`:\n- `('insert', word)`: chèn từ `word` vào Trie.\n- `('search', word)`: kiểm tra từ `word` có tồn tại trọn vẹn không (`True`/`False`).\n- `('starts_with', prefix)`: kiểm tra có từ nào bắt đầu bằng `prefix` không (`True`/`False`).\n- `('count_prefix', prefix)`: đếm **số lượt từ đã chèn** có tiền tố `prefix`.\n\nViết hàm `trie_operations(ops) -> list` trả về kết quả các thao tác truy vấn (`search`, `starts_with`, `count_prefix`).\n\nNguồn tham khảo: `TheAlgorithms/Python · data_structures/trie/trie.py`.",
    "inputFormat": "Hàm nhận `ops: list[tuple]`.",
    "outputFormat": "Trả về `list` kết quả các thao tác truy vấn theo thứ tự.",
    "examplesInline": [
      "trie_operations([('insert','apple'),('insert','app'),('search','app'),('starts_with','ap'),('count_prefix','ap')]) → [True, True, 2]"
    ],
    "constraints": [
      "Mỗi thao tác chạy trong `O(len(word))`."
    ],
    "note": "Mỗi nút Trie lưu `children = {}`, `is_end = False` và bộ đếm `pass_count = 0` tăng lên 1 mỗi khi có từ đi qua nút đó → `count_prefix` trả về `node.pass_count` ngay trong `O(len(prefix))`!",
    "hints": [
      "Tạo lớp `TrieNode` gồm `children = {}`, `is_end = False`, `pass_count = 0`.",
      "Khi `insert(word)`: đi qua từng ký tự, tạo nút nếu chưa có và tăng `node.pass_count += 1`; cuối từ đặt `node.is_end = True`.",
      "Khi `count_prefix(prefix)`: duyệt tới cuối `prefix` rồi trả `node.pass_count` (hoặc `0` nếu không có đường đi)."
    ],
    "starterPython": "def trie_operations(ops):\n    # Viết code Trie của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def trie_operations(ops):\n    class Node:\n        __slots__ = (\"children\", \"is_end\", \"pass_count\")\n\n        def __init__(self):\n            self.children = {}\n            self.is_end = False\n            self.pass_count = 0\n\n    root = Node()\n\n    def insert(word):\n        cur = root\n        cur.pass_count += 1\n        for ch in word:\n            if ch not in cur.children:\n                cur.children[ch] = Node()\n            cur = cur.children[ch]\n            cur.pass_count += 1\n        cur.is_end = True\n\n    def find_node(s):\n        cur = root\n        for ch in s:\n            if ch not in cur.children:\n                return None\n            cur = cur.children[ch]\n        return cur\n\n    res = []\n    for op in ops:\n        kind, arg = op[0], op[1]\n        if kind == \"insert\":\n            insert(arg)\n        elif kind == \"search\":\n            nd = find_node(arg)\n            res.append(bool(nd and nd.is_end))\n        elif kind == \"starts_with\":\n            res.append(find_node(arg) is not None)\n        elif kind == \"count_prefix\":\n            nd = find_node(arg)\n            res.append(nd.pass_count if nd else 0)\n    return res\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "trie_operations([('insert','apple'),('insert','app'),('search','app'),('starts_with','ap'),('count_prefix','ap')])",
        "expectedOutput": "[True, True, 2]",
        "testCode": "__judge_out__ = repr(trie_operations([('insert','apple'),('insert','app'),('search','app'),('starts_with','ap'),('count_prefix','ap')]))",
        "explanation": "'app' tồn tại, có 2 từ bắt đầu bằng 'ap'."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "trie_operations([('insert','cat'),('insert','car'),('insert','cart'),('search','ca'),('count_prefix','ca'),('count_prefix','car')])",
        "expectedOutput": "[False, 3, 2]",
        "testCode": "__judge_out__ = repr(trie_operations([('insert','cat'),('insert','car'),('insert','cart'),('search','ca'),('count_prefix','ca'),('count_prefix','car')]))",
        "explanation": "'ca' chưa phải từ hoàn chỉnh (False), có 3 từ tiền tố 'ca' và 2 từ tiền tố 'car'."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "trie_operations([('search','a'),('starts_with','a'),('count_prefix','a')])",
        "expectedOutput": "[False, False, 0]",
        "testCode": "__judge_out__ = repr(trie_operations([('search','a'),('starts_with','a'),('count_prefix','a')]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "trie_operations([('insert','hi'),('insert','hi'),('count_prefix','hi'),('search','hi')])",
        "expectedOutput": "[2, True]",
        "testCode": "__judge_out__ = repr(trie_operations([('insert','hi'),('insert','hi'),('count_prefix','hi'),('search','hi')]))"
      }
    ]
  }
];

window.ALGO8_PROBLEMS = [
  {
    "id": 65,
    "code": "ST01",
    "topic": "So khớp mẫu (KMP / Z / Hash)",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "kmp_search",
    "title": "[ST01]. Thuật toán KMP & Prefix Function (Knuth-Morris-Pratt)",
    "description": "Cho chuỗi văn bản `text` và chuỗi mẫu khác rỗng `pattern`. Hãy viết hàm `kmp_search(text, pattern) -> list[int]` trả về **danh sách tất cả các chỉ số bắt đầu (0-based)** nơi `pattern` xuất hiện trong `text` (tính cả các lần chồng lấn) bằng thuật toán **KMP** `O(n + m)`.\n\nNguồn tham khảo: `TheAlgorithms/Python · strings/knuth_morris_pratt.py` & `prefix_function.py`.",
    "inputFormat": "Hàm nhận `text: str` và `pattern: str` (khác rỗng).",
    "outputFormat": "Trả về `list[int]` các vị trí xuất hiện tăng dần.",
    "examplesInline": [
      "kmp_search('ababcabcabababd', 'ababd') → [10]",
      "kmp_search('aaaaa', 'aa') → [0, 1, 2, 3]"
    ],
    "constraints": [
      "Xây mảng tiền tố `lps` (prefix function) rồi so khớp trong `O(n + m)`."
    ],
    "note": "`lps[i]` là độ dài tiền tố thực sự dài nhất của `pattern[:i+1]` đồng thời là hậu tố của nó. Khi khớp đủ `j == len(pattern)`, ghi nhận `i - j + 1` và nhảy `j = lps[j - 1]`.",
    "hints": [
      "Xây `lps = [0] * m` với 2 con trỏ `length = 0`, `i = 1..m-1`.",
      "Duyệt `text`: khi không khớp lùi `j = lps[j - 1]` (nếu `j > 0`).",
      "Khi `j == m`: lưu `i - m + 1` rồi đặt `j = lps[j - 1]` để tìm tiếp (hỗ trợ chồng lấn)."
    ],
    "starterPython": "def kmp_search(text, pattern):\n    # Viết code KMP của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def kmp_search(text, pattern):\n    if not pattern:\n        return []\n    m = len(pattern)\n    lps = [0] * m\n    k = 0\n    for i in range(1, m):\n        while k > 0 and pattern[i] != pattern[k]:\n            k = lps[k - 1]\n        if pattern[i] == pattern[k]:\n            k += 1\n            lps[i] = k\n    res = []\n    j = 0\n    for i, ch in enumerate(text):\n        while j > 0 and ch != pattern[j]:\n            j = lps[j - 1]\n        if ch == pattern[j]:\n            j += 1\n            if j == m:\n                res.append(i - m + 1)\n                j = lps[j - 1]\n    return res\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "kmp_search('ababcabcabababd', 'ababd')",
        "expectedOutput": "[10]",
        "testCode": "__judge_out__ = repr(kmp_search('ababcabcabababd', 'ababd'))",
        "explanation": "'ababd' xuất hiện tại chỉ số 10."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "kmp_search('aaaaa', 'aa')",
        "expectedOutput": "[0, 1, 2, 3]",
        "testCode": "__judge_out__ = repr(kmp_search('aaaaa', 'aa'))",
        "explanation": "Tính cả chồng lấn → [0, 1, 2, 3]."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "kmp_search('abcdef', 'xyz')",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(kmp_search('abcdef', 'xyz'))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "kmp_search('ababa', 'aba')",
        "expectedOutput": "[0, 2]",
        "testCode": "__judge_out__ = repr(kmp_search('ababa', 'aba'))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "kmp_search('a' * 5000 + 'b', 'a' * 100 + 'b')",
        "expectedOutput": "[4900]",
        "testCode": "__judge_out__ = repr(kmp_search('a' * 5000 + 'b', 'a' * 100 + 'b'))"
      }
    ]
  },
  {
    "id": 66,
    "code": "ST02",
    "topic": "So khớp mẫu (KMP / Z / Hash)",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "z_function",
    "title": "[ST02]. Thuật toán Z (Z-Function)",
    "description": "Cho chuỗi `s` độ dài `n`. **Mảng Z** (`z[0..n-1]`) được định nghĩa: `z[0] = 0`, và với `i >= 1`, `z[i]` là độ dài tiền tố chung dài nhất (LCP) giữa `s` và hậu tố `s[i:]`. Hãy viết hàm `z_function(s) -> list[int]` tính mảng Z trong thời gian tuyến tính `O(n)`.\n\nNguồn tham khảo: `TheAlgorithms/Python · strings/z_function.py`.",
    "inputFormat": "Hàm nhận chuỗi `s: str`.",
    "outputFormat": "Trả về `list[int]` độ dài `len(s)` với `z[0] = 0`.",
    "examplesInline": [
      "z_function('aabxaabxcaabxaabxay') → [0, 1, 0, 0, 4, 1, 0, 0, 0, 8, 1, 0, 0, 5, 1, 0, 0, 1, 0]",
      "z_function('aaaaa') → [0, 4, 3, 2, 1]"
    ],
    "constraints": [
      "Duy trì đoạn khớp phải nhất `[l, r]` (Z-box) đạt `O(n)`."
    ],
    "note": "Nếu `i <= r`, ta tái sử dụng ngay giá trị `z[i] = min(r - i + 1, z[i - l])`, sau đó mở rộng trực tiếp khi `s[z[i]] == s[i + z[i]]` rồi cập nhật `[l, r]`.",
    "hints": [
      "Khởi tạo `z = [0] * n`, `l = r = 0`.",
      "Với `i` từ `1..n-1`: nếu `i <= r`, đặt `z[i] = min(r - i + 1, z[i - l])`.",
      "`while i + z[i] < n and s[z[i]] == s[i + z[i]]: z[i] += 1`; nếu `i + z[i] - 1 > r` cập nhật `l, r = i, i + z[i] - 1`."
    ],
    "starterPython": "def z_function(s):\n    # Viết code Z-Algorithm của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def z_function(s):\n    n = len(s)\n    z = [0] * n\n    l = r = 0\n    for i in range(1, n):\n        if i <= r:\n            z[i] = min(r - i + 1, z[i - l])\n        while i + z[i] < n and s[z[i]] == s[i + z[i]]:\n            z[i] += 1\n        if i + z[i] - 1 > r:\n            l, r = i, i + z[i] - 1\n    return z\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "z_function('aabxaabxcaabxaabxay')",
        "expectedOutput": "[0, 1, 0, 0, 4, 1, 0, 0, 0, 8, 1, 0, 0, 5, 1, 0, 0, 1, 0]",
        "testCode": "__judge_out__ = repr(z_function('aabxaabxcaabxaabxay'))",
        "explanation": "Ví dụ chuẩn của Z-Algorithm."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "z_function('aaaaa')",
        "expectedOutput": "[0, 4, 3, 2, 1]",
        "testCode": "__judge_out__ = repr(z_function('aaaaa'))",
        "explanation": "z[0]=0, các vị trí sau khớp hết phần còn lại."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "z_function('')",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(z_function(''))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "z_function('abacaba')",
        "expectedOutput": "[0, 0, 1, 0, 3, 0, 1]",
        "testCode": "__judge_out__ = repr(z_function('abacaba'))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "z_function('abcdef')",
        "expectedOutput": "[0, 0, 0, 0, 0, 0]",
        "testCode": "__judge_out__ = repr(z_function('abcdef'))"
      }
    ]
  },
  {
    "id": 67,
    "code": "ST03",
    "topic": "So khớp mẫu (KMP / Z / Hash)",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "rabin_karp_search",
    "title": "[ST03]. Thuật toán Rabin-Karp (Rolling Hash)",
    "description": "Hãy cài đặt thuật toán **Rabin-Karp (Rolling Hash)** trong hàm `rabin_karp_search(text, pattern) -> list[int]` trả về danh sách tất cả các chỉ số (0-based) nơi `pattern` xuất hiện trong `text` trong thời gian trung bình `O(n + m)`.\n\nNguồn tham khảo: `TheAlgorithms/Python · strings/rabin_karp.py`.",
    "inputFormat": "Hàm nhận `text: str` và `pattern: str`.",
    "outputFormat": "Trả về `list[int]` các vị trí khớp tăng dần.",
    "examplesInline": [
      "rabin_karp_search('abracadabra', 'abra') → [0, 7]",
      "rabin_karp_search('banana', 'ana') → [1, 3]"
    ],
    "constraints": [
      "Dùng Rolling Hash cơ số `base` modulo số nguyên tố lớn `MOD` (nhớ đối chiếu lại chuỗi khi trùng hash để tránh collision)."
    ],
    "note": "Trượt cửa sổ độ dài `m`: `h = ((h - ord(text[i]) * high_pow) * base + ord(text[i + m])) % MOD`.",
    "hints": [
      "Chọn `base = 256`, `MOD = 10**9 + 7`, tính `high = pow(base, m - 1, MOD)`.",
      "Tính hash ban đầu của `pattern` và `text[:m]`.",
      "Tại mỗi vị trí, nếu `t_hash == p_hash` và `text[i:i+m] == pattern` thì thêm `i` vào kết quả; cập nhật rolling hash."
    ],
    "starterPython": "def rabin_karp_search(text, pattern):\n    # Viết code Rabin-Karp Rolling Hash của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def rabin_karp_search(text, pattern):\n    n, m = len(text), len(pattern)\n    if m == 0 or m > n:\n        return []\n    base = 256\n    mod = 10**9 + 7\n    high = pow(base, m - 1, mod)\n    p_hash = 0\n    t_hash = 0\n    for i in range(m):\n        p_hash = (p_hash * base + ord(pattern[i])) % mod\n        t_hash = (t_hash * base + ord(text[i])) % mod\n    res = []\n    for i in range(n - m + 1):\n        if p_hash == t_hash and text[i : i + m] == pattern:\n            res.append(i)\n        if i < n - m:\n            t_hash = ((t_hash - ord(text[i]) * high) * base + ord(text[i + m])) % mod\n    return res\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "rabin_karp_search('abracadabra', 'abra')",
        "expectedOutput": "[0, 7]",
        "testCode": "__judge_out__ = repr(rabin_karp_search('abracadabra', 'abra'))",
        "explanation": "Xuất hiện ở đầu (0) và cuối (7)."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "rabin_karp_search('banana', 'ana')",
        "expectedOutput": "[1, 3]",
        "testCode": "__judge_out__ = repr(rabin_karp_search('banana', 'ana'))",
        "explanation": "Hai vị trí chồng lấn [1, 3]."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "rabin_karp_search('hello', 'world')",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(rabin_karp_search('hello', 'world'))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "rabin_karp_search('abc', 'abcd')",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(rabin_karp_search('abc', 'abcd'))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "rabin_karp_search('xyzxyzxyz', 'xyz')",
        "expectedOutput": "[0, 3, 6]",
        "testCode": "__judge_out__ = repr(rabin_karp_search('xyzxyzxyz', 'xyz'))"
      }
    ]
  },
  {
    "id": 68,
    "code": "ST04",
    "topic": "Palindrome & Cửa sổ trượt",
    "difficulty": "Khá",
    "judgeMode": "function",
    "functionName": "longest_palindromic_substring",
    "title": "[ST04]. Thuật toán Manacher — Xâu con đối xứng dài nhất O(n)",
    "description": "Cho chuỗi `s`. Hãy viết hàm `longest_palindromic_substring(s) -> str` tìm **xâu con liên tiếp đối xứng dài nhất** trong `s` bằng **thuật toán Manacher** với độ phức tạp tuyến tính `O(n)`. Nếu có nhiều xâu con cùng độ dài lớn nhất, trả về xâu xuất hiện **sớm nhất (trái nhất)**.\n\nNguồn tham khảo: `TheAlgorithms/Python · strings/manacher.py`.",
    "inputFormat": "Hàm nhận chuỗi `s: str`.",
    "outputFormat": "Trả về `str` — xâu con đối xứng dài nhất đầu tiên.",
    "examplesInline": [
      "longest_palindromic_substring('babad') → 'bab'",
      "longest_palindromic_substring('cbbd') → 'bb'"
    ],
    "constraints": [
      "Thời gian tuyến tính `O(n)` bằng biến đổi chèn ký tự ngăn cách `#` của Manacher."
    ],
    "note": "Chèn `#` giữa mọi ký tự (kèm lính canh `^` ở đầu và `$` ở cuối): `t = '^#' + '#'.join(s) + '#$'` giúp xử lý đồng nhất cả palindrome chẵn và lẻ! Bán kính `p[i]` chính là độ dài palindrome trong `s` gốc.",
    "hints": [
      "Tạo `t = '^#' + '#'.join(s) + '#$'` và mảng bán kính `p = [0] * len(t)`.",
      "Duy trì tâm `center` và biên phải `right`: nếu `i < right` lấy `p[i] = min(right - i, p[2*center - i])`.",
      "Mở rộng `while t[i + 1 + p[i]] == t[i - 1 - p[i]]: p[i] += 1`; vị trí bắt đầu trong `s` là `(best_center - best_len) // 2`."
    ],
    "starterPython": "def longest_palindromic_substring(s):\n    # Viết code thuật toán Manacher của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def longest_palindromic_substring(s):\n    if len(s) <= 1:\n        return s\n    t = \"^#\" + \"#\".join(s) + \"#$\"\n    n = len(t)\n    p = [0] * n\n    center = right = 0\n    best_len = 0\n    best_center = 0\n    for i in range(1, n - 1):\n        if i < right:\n            p[i] = min(right - i, p[2 * center - i])\n        while t[i + 1 + p[i]] == t[i - 1 - p[i]]:\n            p[i] += 1\n        if i + p[i] > right:\n            center, right = i, i + p[i]\n        if p[i] > best_len:\n            best_len = p[i]\n            best_center = i\n    start = (best_center - best_len) // 2\n    return s[start : start + best_len]\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "longest_palindromic_substring('babad')",
        "expectedOutput": "'bab'",
        "testCode": "__judge_out__ = repr(longest_palindromic_substring('babad'))",
        "explanation": "'bab' và 'aba' đều dài 3 → chọn xâu trái nhất 'bab'."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "longest_palindromic_substring('cbbd')",
        "expectedOutput": "'bb'",
        "testCode": "__judge_out__ = repr(longest_palindromic_substring('cbbd'))",
        "explanation": "Palindrome độ dài chẵn 'bb'."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "longest_palindromic_substring('')",
        "expectedOutput": "''",
        "testCode": "__judge_out__ = repr(longest_palindromic_substring(''))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "longest_palindromic_substring('racecar')",
        "expectedOutput": "'racecar'",
        "testCode": "__judge_out__ = repr(longest_palindromic_substring('racecar'))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "longest_palindromic_substring('abacdfgdcaba')",
        "expectedOutput": "'aba'",
        "testCode": "__judge_out__ = repr(longest_palindromic_substring('abacdfgdcaba'))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "longest_palindromic_substring('a' * 1000 + 'b')",
        "expectedOutput": "'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa'",
        "testCode": "__judge_out__ = repr(longest_palindromic_substring('a' * 1000 + 'b'))"
      }
    ]
  },
  {
    "id": 69,
    "code": "ST05",
    "topic": "Palindrome & Cửa sổ trượt",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "min_window_substring",
    "title": "[ST05]. Xâu con cửa sổ ngắn nhất (Minimum Window Substring)",
    "description": "Cho hai chuỗi `s` và `t`. Hãy viết hàm `min_window_substring(s, t) -> str` tìm **xâu con liên tiếp ngắn nhất** của `s` chứa đầy đủ mọi ký tự của `t` (tính cả số lần lặp). Nếu không tồn tại, trả về `''`; nếu nhiều xâu cùng ngắn nhất, trả về xâu trái nhất.\n\nNguồn tham khảo: `TheAlgorithms/Python · strings/min_window_substring.py`.",
    "inputFormat": "Hàm nhận `s: str`, `t: str`.",
    "outputFormat": "Trả về `str` — cửa sổ ngắn nhất hoặc `''`.",
    "examplesInline": [
      "min_window_substring('ADOBECODEBANC', 'ABC') → 'BANC'",
      "min_window_substring('a', 'aa') → ''"
    ],
    "constraints": [
      "Kỹ thuật Sliding Window hai con trỏ trong `O(|s| + |t|)`."
    ],
    "note": "Mở rộng con trỏ phải `r` cho đến khi đủ tất cả ký tự cần thiết (`missing == 0`), sau đó co con trỏ trái `l` nhỏ nhất có thể để cập nhật đáp án tối ưu.",
    "hints": [
      "Đếm nhu cầu ký tự bằng `collections.Counter(t)`, `missing = len(t)`.",
      "Khi thêm `s[r]`: nếu `need[ch] > 0` giảm `missing -= 1`; luôn giảm `need[ch] -= 1`.",
      "Khi `missing == 0`: co `l` chừng nào `need[s[l]] < 0`, cập nhật `(best_l, best_r)` rồi nhả `s[l]` tăng `missing += 1`."
    ],
    "starterPython": "from collections import Counter\n\ndef min_window_substring(s, t):\n    # Viết code Sliding Window của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "from collections import Counter\n\n\ndef min_window_substring(s, t):\n    if not s or not t:\n        return \"\"\n    need = Counter(t)\n    missing = len(t)\n    left = 0\n    best_l = 0\n    best_len = len(s) + 1\n    for right, ch in enumerate(s):\n        if need[ch] > 0:\n            missing -= 1\n        need[ch] -= 1\n        if missing == 0:\n            while need[s[left]] < 0:\n                need[s[left]] += 1\n                left += 1\n            if right - left + 1 < best_len:\n                best_len = right - left + 1\n                best_l = left\n            need[s[left]] += 1\n            missing += 1\n            left += 1\n    return \"\" if best_len > len(s) else s[best_l : best_l + best_len]\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "min_window_substring('ADOBECODEBANC', 'ABC')",
        "expectedOutput": "'BANC'",
        "testCode": "__judge_out__ = repr(min_window_substring('ADOBECODEBANC', 'ABC'))",
        "explanation": "'BANC' là cửa sổ ngắn nhất chứa A, B, C."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "min_window_substring('a', 'aa')",
        "expectedOutput": "''",
        "testCode": "__judge_out__ = repr(min_window_substring('a', 'aa'))",
        "explanation": "Thiếu ký tự 'a' → ''."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "min_window_substring('a', 'a')",
        "expectedOutput": "'a'",
        "testCode": "__judge_out__ = repr(min_window_substring('a', 'a'))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "min_window_substring('aaflslflsldkalskaaa', 'aaa')",
        "expectedOutput": "'aaa'",
        "testCode": "__judge_out__ = repr(min_window_substring('aaflslflsldkalskaaa', 'aaa'))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "min_window_substring('cabwefgewcwaefgcf', 'cae')",
        "expectedOutput": "'cwae'",
        "testCode": "__judge_out__ = repr(min_window_substring('cabwefgewcwaefgcf', 'cae'))"
      }
    ]
  },
  {
    "id": 70,
    "code": "ST06",
    "topic": "Automaton nâng cao (CP)",
    "difficulty": "Khá",
    "judgeMode": "function",
    "functionName": "aho_corasick_search",
    "title": "[ST06]. Aho-Corasick — So khớp nhiều mẫu đồng thời",
    "description": "Cho văn bản `text` và danh sách nhiều mẫu khác rỗng phân biệt `patterns`. Hãy viết hàm `aho_corasick_search(text, patterns) -> dict[str, list[int]]` sử dụng **thuật toán Aho-Corasick (Trie + Failure Links)** tìm tất cả các vị trí bắt đầu (0-based) của từng mẫu xuất hiện trong `text` (chỉ đưa vào `dict` những mẫu có xuất hiện ít nhất 1 lần).\n\nNguồn tham khảo: `TheAlgorithms/Python · strings/aho_corasick.py`.",
    "inputFormat": "Hàm nhận `text: str` và `patterns: list[str]`.",
    "outputFormat": "Trả về `dict[str, list[int]]` ánh xạ mỗi mẫu xuất hiện sang danh sách chỉ số bắt đầu tăng dần.",
    "examplesInline": [
      "aho_corasick_search('ushers', ['he', 'she', 'his', 'hers']) → {'she': [1], 'he': [2], 'hers': [2]}"
    ],
    "constraints": [
      "Thời gian tuyến tính `O(|text| + sum(|patterns|) + số_lần_khớp)`."
    ],
    "note": "Xây Trie cho tất cả `patterns`, sau đó dùng BFS xây liên kết thất bại `fail[u]` (tương tự KMP trên nhiều chuỗi) và gộp `out[u].extend(out[fail[u]])`.",
    "hints": [
      "Mỗi trạng thái `u` lưu `next[ch]`, `fail`, và `out` (danh sách mẫu kết thúc tại `u`).",
      "BFS từ các con trực tiếp của gốc (có `fail = 0`): với mỗi `v = next[u][ch]`, tìm tổ tiên `f = fail[u]` có cạnh `ch`, đặt `fail[v]` và nối `out[fail[v]]` vào `out[v]`.",
      "Duyệt từng ký tự của `text`, chuyển trạng thái và ghi nhận `i - len(p) + 1` cho mỗi `p` trong `out[state]`."
    ],
    "starterPython": "from collections import deque\n\ndef aho_corasick_search(text, patterns):\n    # Viết code Aho-Corasick của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "from collections import deque\n\n\ndef aho_corasick_search(text, patterns):\n    nxt = [{}]\n    fail = [0]\n    out = [[]]\n\n    for pat in patterns:\n        if not pat:\n            continue\n        cur = 0\n        for ch in pat:\n            if ch not in nxt[cur]:\n                nxt[cur][ch] = len(nxt)\n                nxt.append({})\n                fail.append(0)\n                out.append([])\n            cur = nxt[cur][ch]\n        out[cur].append(pat)\n\n    q = deque()\n    for ch, v in nxt[0].items():\n        fail[v] = 0\n        q.append(v)\n\n    while q:\n        u = q.popleft()\n        for ch, v in nxt[u].items():\n            q.append(v)\n            f = fail[u]\n            while f and ch not in nxt[f]:\n                f = fail[f]\n            fail[v] = nxt[f].get(ch, 0)\n            if out[fail[v]]:\n                out[v].extend(out[fail[v]])\n\n    res = {}\n    state = 0\n    for i, ch in enumerate(text):\n        while state and ch not in nxt[state]:\n            state = fail[state]\n        state = nxt[state].get(ch, 0)\n        for pat in out[state]:\n            res.setdefault(pat, []).append(i - len(pat) + 1)\n    return res\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "aho_corasick_search('ushers', ['he', 'she', 'his', 'hers'])",
        "expectedOutput": "{'she': [1], 'he': [2], 'hers': [2]}",
        "testCode": "__judge_out__ = repr(aho_corasick_search('ushers', ['he', 'she', 'his', 'hers']))",
        "explanation": "Khớp đồng thời 'she', 'he', 'hers' trong 1 lượt duyệt."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "aho_corasick_search('abababa', ['aba', 'bab'])",
        "expectedOutput": "{'aba': [0, 2, 4], 'bab': [1, 3]}",
        "testCode": "__judge_out__ = repr(aho_corasick_search('abababa', ['aba', 'bab']))",
        "explanation": "Tìm đủ mọi vị trí chồng lấn."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "aho_corasick_search('abcdef', ['xyz', 'uvw'])",
        "expectedOutput": "{}",
        "testCode": "__judge_out__ = repr(aho_corasick_search('abcdef', ['xyz', 'uvw']))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "aho_corasick_search('aaaa', ['a', 'aa', 'aaa'])",
        "expectedOutput": "{'a': [0, 1, 2, 3], 'aa': [0, 1, 2], 'aaa': [0, 1]}",
        "testCode": "__judge_out__ = repr(aho_corasick_search('aaaa', ['a', 'aa', 'aaa']))"
      }
    ]
  },
  {
    "id": 71,
    "code": "ST07",
    "topic": "Automaton nâng cao (CP)",
    "difficulty": "Khá",
    "judgeMode": "function",
    "functionName": "count_distinct_substrings",
    "title": "[ST07]. Suffix Automaton — Đếm số xâu con phân biệt O(n)",
    "description": "Cho chuỗi `s`. Hãy viết hàm `count_distinct_substrings(s) -> int` đếm số **xâu con liên tiếp khác rỗng phân biệt** của `s` trong thời gian tuyến tính `O(n)` bằng **Suffix Automaton (SAM)**.\n\nNguồn tham khảo: `TheAlgorithms/Python · strings/suffix_automaton.py`.",
    "inputFormat": "Hàm nhận chuỗi `s: str` (độ dài có thể tới hàng chục nghìn ký tự).",
    "outputFormat": "Trả về `int` — số xâu con khác rỗng phân biệt.",
    "examplesInline": [
      "count_distinct_substrings('ababa') → 9 ('a','b','ab','ba','aba','bab','abab','baba','ababa')",
      "count_distinct_substrings('aaa') → 3 ('a','aa','aaa')"
    ],
    "constraints": [
      "Dùng Suffix Automaton `O(n)` — không liệt kê tất cả `O(n²)` xâu con!"
    ],
    "note": "Mỗi trạng thái `v != 0` trong Suffix Automaton đại diện cho đúng `len[v] - len[link[v]]` xâu con phân biệt. Tổng số xâu con phân biệt = `sum(len[v] - len[link[v]] for v in range(1, num_states))`!",
    "hints": [
      "Mỗi trạng thái lưu `next = {}`, `link = -1`, `length = 0`; khởi tạo gốc `0` và `last = 0`.",
      "Hàm `extend(ch)`: tạo trạng thái mới `cur`, cập nhật các cạnh chưa có `ch` dọc theo suffix link; xử lý nhân bản (clone) khi `length[q] != length[p] + 1`.",
      "Cuối cùng cộng `st[v]['len'] - st[st[v]['link']]['len']` cho mọi `v >= 1`."
    ],
    "starterPython": "def count_distinct_substrings(s):\n    # Viết code Suffix Automaton của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def count_distinct_substrings(s):\n    if not s:\n        return 0\n    nxt = [{}]\n    link = [-1]\n    length = [0]\n    last = 0\n\n    for ch in s:\n        cur = len(nxt)\n        nxt.append({})\n        link.append(0)\n        length.append(length[last] + 1)\n        p = last\n        while p != -1 and ch not in nxt[p]:\n            nxt[p][ch] = cur\n            p = link[p]\n        if p == -1:\n            link[cur] = 0\n        else:\n            q = nxt[p][ch]\n            if length[p] + 1 == length[q]:\n                link[cur] = q\n            else:\n                clone = len(nxt)\n                nxt.append(nxt[q].copy())\n                link.append(link[q])\n                length.append(length[p] + 1)\n                while p != -1 and nxt[p].get(ch) == q:\n                    nxt[p][ch] = clone\n                    p = link[p]\n                link[q] = link[cur] = clone\n        last = cur\n\n    return sum(length[v] - length[link[v]] for v in range(1, len(nxt)))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "count_distinct_substrings('ababa')",
        "expectedOutput": "9",
        "testCode": "__judge_out__ = repr(count_distinct_substrings('ababa'))",
        "explanation": "9 xâu con khác rỗng phân biệt."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "count_distinct_substrings('aaa')",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(count_distinct_substrings('aaa'))",
        "explanation": "3 xâu con: 'a', 'aa', 'aaa'."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "count_distinct_substrings('')",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(count_distinct_substrings(''))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "count_distinct_substrings('abcdef')",
        "expectedOutput": "21",
        "testCode": "__judge_out__ = repr(count_distinct_substrings('abcdef'))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "count_distinct_substrings('banana')",
        "expectedOutput": "15",
        "testCode": "__judge_out__ = repr(count_distinct_substrings('banana'))"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "count_distinct_substrings('abacaba' * 300)",
        "expectedOutput": "14672",
        "testCode": "__judge_out__ = repr(count_distinct_substrings('abacaba' * 300))"
      }
    ]
  }
];

window.ALGO9_PROBLEMS = [
  {
    "id": 72,
    "code": "MT01",
    "topic": "Số học & Modulo",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "mod_inverse",
    "title": "[MT01]. Thuật toán Euclid mở rộng & Nghịch đảo Modulo",
    "description": "Cho hai số nguyên `a` và `m > 0`. Hãy viết hàm `mod_inverse(a, m) -> int | None` dùng **thuật toán Euclid mở rộng (Extended Euclidean Algorithm)** tìm số nguyên `x ∈ [0, m - 1]` thỏa `(a * x) % m == 1`, hoặc trả về `None` nếu không tồn tại (tức `gcd(a, m) != 1`).\n\nNguồn tham khảo: `TheAlgorithms/Python · maths/extended_euclidean_algorithm.py`.",
    "inputFormat": "Hàm nhận `a: int`, `m: int` (`m >= 2`).",
    "outputFormat": "Trả về `int` trong `[0, m - 1]`, hoặc `None`.",
    "examplesInline": [
      "mod_inverse(3, 11) → 4 (vì 3 × 4 = 12 ≡ 1 mod 11)",
      "mod_inverse(6, 9) → None (gcd(6, 9) = 3 ≠ 1)"
    ],
    "constraints": [
      "Tự cài đặt Extended Euclid `O(log m)` — không dùng `pow(a, -1, m)`."
    ],
    "note": "Extended Euclid tìm `(g, x, y)` thỏa `a*x + m*y = g = gcd(a, m)`. Khi `g == 1`, nghịch đảo modulo là `x % m`.",
    "hints": [
      "Viết `ext_gcd(a, b)`: nếu `b == 0` trả `(a, 1, 0)`; ngược lại `g, x1, y1 = ext_gcd(b, a % b)`, trả `(g, y1, x1 - (a // b) * y1)`.",
      "Gọi `g, x, _ = ext_gcd(a % m, m)`.",
      "Nếu `g != 1` trả `None`, ngược lại trả `x % m`."
    ],
    "starterPython": "def mod_inverse(a, m):\n    # Viết code Extended Euclid của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def mod_inverse(a, m):\n    def ext_gcd(x, y):\n        if y == 0:\n            return x, 1, 0\n        g, x1, y1 = ext_gcd(y, x % y)\n        return g, y1, x1 - (x // y) * y1\n\n    g, x, _ = ext_gcd(a % m, m)\n    if g != 1:\n        return None\n    return x % m\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "mod_inverse(3, 11)",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(mod_inverse(3, 11))",
        "explanation": "3 × 4 = 12 ≡ 1 (mod 11)."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "mod_inverse(6, 9)",
        "expectedOutput": "None",
        "testCode": "__judge_out__ = repr(mod_inverse(6, 9))",
        "explanation": "gcd(6, 9) = 3 ≠ 1 → None."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "mod_inverse(10, 17)",
        "expectedOutput": "12",
        "testCode": "__judge_out__ = repr(mod_inverse(10, 17))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "mod_inverse(-3, 11)",
        "expectedOutput": "7",
        "testCode": "__judge_out__ = repr(mod_inverse(-3, 11))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "mod_inverse(7, 1000000007)",
        "expectedOutput": "142857144",
        "testCode": "__judge_out__ = repr(mod_inverse(7, 1000000007))"
      }
    ]
  },
  {
    "id": 73,
    "code": "MT02",
    "topic": "Số học & Modulo",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "mod_pow",
    "title": "[MT02]. Lũy thừa nhị phân Modulo (Binary Exponentiation)",
    "description": "Cho ba số nguyên `base`, `exp >= 0` và `mod >= 1`. Hãy viết hàm `mod_pow(base, exp, mod) -> int` tính `(base ^ exp) % mod` bằng thuật toán **Lũy thừa nhị phân (Square-and-Multiply)** trong `O(log exp)` mà không dùng hàm `pow(base, exp, mod)`.\n\nNguồn tham khảo: `TheAlgorithms/Python · maths/modular_exponential.py` & `binary_exponentiation.py`.",
    "inputFormat": "Hàm nhận `base: int`, `exp: int` (`>= 0`), `mod: int` (`>= 1`).",
    "outputFormat": "Trả về `int` — giá trị `(base ** exp) % mod`.",
    "examplesInline": [
      "mod_pow(2, 10, 1000) → 24",
      "mod_pow(3, 1000000000, 1000000007) → 396605212"
    ],
    "constraints": [
      "Thời gian `O(log exp)`, xử lý `exp` tới `10^18`."
    ],
    "note": "Chú ý trường hợp `mod == 1` luôn trả về `0`, và `base = base % mod` trước vòng lặp.",
    "hints": [
      "`res = 1 % mod`; `b = base % mod`.",
      "Lặp `while exp > 0`: nếu `exp & 1`, nhân `res = (res * b) % mod`; rồi `b = (b * b) % mod`, `exp >>= 1`.",
      "Trả về `res`."
    ],
    "starterPython": "def mod_pow(base, exp, mod):\n    # Viết code Lũy thừa nhị phân của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def mod_pow(base, exp, mod):\n    if mod == 1:\n        return 0\n    res = 1\n    b = base % mod\n    e = exp\n    while e > 0:\n        if e & 1:\n            res = (res * b) % mod\n        b = (b * b) % mod\n        e >>= 1\n    return res\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "mod_pow(2, 10, 1000)",
        "expectedOutput": "24",
        "testCode": "__judge_out__ = repr(mod_pow(2, 10, 1000))",
        "explanation": "1024 % 1000 = 24."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "mod_pow(3, 1000000000, 1000000007)",
        "expectedOutput": "235939645",
        "testCode": "__judge_out__ = repr(mod_pow(3, 1000000000, 1000000007))",
        "explanation": "Số mũ 10^9 tính tức thì trong ~30 phép nhân."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "mod_pow(5, 0, 7)",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(mod_pow(5, 0, 7))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "mod_pow(123456, 789012345, 1)",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(mod_pow(123456, 789012345, 1))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "mod_pow(2, 10**18, 1000000007)",
        "expectedOutput": "719476260",
        "testCode": "__judge_out__ = repr(mod_pow(2, 10**18, 1000000007))"
      }
    ]
  },
  {
    "id": 74,
    "code": "MT03",
    "topic": "Số học & Modulo",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "segmented_sieve",
    "title": "[MT03]. Sàng Eratosthenes trên đoạn (Segmented Sieve)",
    "description": "Cho hai số nguyên `left <= right` (`right` có thể lên tới `10^12`, độ dài đoạn `right - left <= 10^5`). Hãy viết hàm `segmented_sieve(left, right) -> list[int]` trả về danh sách tất cả **số nguyên tố trong đoạn `[left, right]`** bằng thuật toán **Sàng trên đoạn (Segmented Sieve)**.\n\nNguồn tham khảo: `TheAlgorithms/Python · maths/segmented_sieve.py`.",
    "inputFormat": "Hàm nhận `left: int`, `right: int` (`left <= right`).",
    "outputFormat": "Trả về `list[int]` các số nguyên tố tăng dần trong `[left, right]`.",
    "examplesInline": [
      "segmented_sieve(10, 30) → [11, 13, 17, 19, 23, 29]",
      "segmented_sieve(1000000000, 1000000030) → [1000000007, 1000000009, 1000000021]"
    ],
    "constraints": [
      "Sàng các số nguyên tố cơ sở tới `⌊√right⌋`, rồi gạch bội số của chúng trên đoạn `[left, right]`."
    ],
    "note": "Với mỗi số nguyên tố `p <= √right`, bội đầu tiên trong đoạn là `start = max(p * p, ((left + p - 1) // p) * p)`. Nhớ xử lý `left < 2` (số `<= 1` không phải số nguyên tố).",
    "hints": [
      "Đặt `lo = max(2, left)`; nếu `lo > right` trả về `[]`.",
      "Sàng Eratosthenes thường tới `limit = math.isqrt(right)` để lấy danh sách `base_primes`.",
      "Tạo mảng `is_p = [True] * (right - lo + 1)`, gạch từ `max(p*p, ((lo + p - 1)//p)*p)` bước nhảy `p`."
    ],
    "starterPython": "import math\n\ndef segmented_sieve(left, right):\n    # Viết code Segmented Sieve của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "import math\n\n\ndef segmented_sieve(left, right):\n    lo = max(2, left)\n    if lo > right:\n        return []\n    limit = math.isqrt(right)\n    small = [True] * (limit + 1)\n    if limit >= 0:\n        small[0] = False\n    if limit >= 1:\n        small[1] = False\n    for i in range(2, math.isqrt(limit) + 1):\n        if small[i]:\n            for j in range(i * i, limit + 1, i):\n                small[j] = False\n    base_primes = [i for i in range(2, limit + 1) if small[i]]\n\n    seg = [True] * (right - lo + 1)\n    for p in base_primes:\n        start = max(p * p, ((lo + p - 1) // p) * p)\n        for m in range(start, right + 1, p):\n            seg[m - lo] = False\n    return [lo + i for i, ok in enumerate(seg) if ok]\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "segmented_sieve(10, 30)",
        "expectedOutput": "[11, 13, 17, 19, 23, 29]",
        "testCode": "__judge_out__ = repr(segmented_sieve(10, 30))",
        "explanation": "Các số nguyên tố từ 10 đến 30."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "segmented_sieve(1000000000, 1000000030)",
        "expectedOutput": "[1000000007, 1000000009, 1000000021]",
        "testCode": "__judge_out__ = repr(segmented_sieve(1000000000, 1000000030))",
        "explanation": "Sàng trên đoạn gần 10^9 mà không cần cấp phát mảng 10^9."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "segmented_sieve(0, 10)",
        "expectedOutput": "[2, 3, 5, 7]",
        "testCode": "__judge_out__ = repr(segmented_sieve(0, 10))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "segmented_sieve(2, 2)",
        "expectedOutput": "[2]",
        "testCode": "__judge_out__ = repr(segmented_sieve(2, 2))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "segmented_sieve(14, 16)",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(segmented_sieve(14, 16))"
      }
    ]
  },
  {
    "id": 75,
    "code": "MT04",
    "topic": "Số học & Modulo",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "euler_totient",
    "title": "[MT04]. Phi hàm Euler φ(n) (Euler's Totient Function)",
    "description": "Cho số nguyên dương `n`. **Phi hàm Euler `φ(n)`** là số lượng số nguyên dương `<= n` nguyên tố cùng nhau với `n` (`gcd(k, n) == 1`). Hãy viết hàm `euler_totient(n) -> int` tính `φ(n)` trong `O(√n)` bằng công thức tích phân tích thừa số nguyên tố.\n\nNguồn tham khảo: `TheAlgorithms/Python · maths/eulers_totient.py`.",
    "inputFormat": "Hàm nhận `n: int` (`n >= 1`).",
    "outputFormat": "Trả về `int` — giá trị `φ(n)`.",
    "examplesInline": [
      "euler_totient(9) → 6 (1, 2, 4, 5, 7, 8)",
      "euler_totient(36) → 12"
    ],
    "constraints": [
      "Độ phức tạp `O(√n)` theo công thức `φ(n) = n · Π(1 - 1/p)`."
    ],
    "note": "Khởi tạo `res = n`; mỗi khi tìm thấy ước nguyên tố `p` của `n`, chia sạch `p` khỏi `n` và cập nhật `res -= res // p`. Nếu sau vòng lặp `n > 1` thì còn 1 ước nguyên tố cuối → `res -= res // n`.",
    "hints": [
      "`res = n`, `temp = n`, `p = 2`.",
      "Lặp `while p * p <= temp`: nếu `temp % p == 0`, chia hết cho `p` rồi `res -= res // p`.",
      "Sau vòng lặp nếu `temp > 1`: `res -= res // temp`."
    ],
    "starterPython": "def euler_totient(n):\n    # Viết code Phi hàm Euler của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def euler_totient(n):\n    res = n\n    x = n\n    p = 2\n    while p * p <= x:\n        if x % p == 0:\n            while x % p == 0:\n                x //= p\n            res -= res // p\n        p += 1\n    if x > 1:\n        res -= res // x\n    return res\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "euler_totient(9)",
        "expectedOutput": "6",
        "testCode": "__judge_out__ = repr(euler_totient(9))",
        "explanation": "9 = 3² → φ(9) = 9 - 3 = 6."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "euler_totient(36)",
        "expectedOutput": "12",
        "testCode": "__judge_out__ = repr(euler_totient(36))",
        "explanation": "36 = 2² × 3² → 36 × (1/2) × (2/3) = 12."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "euler_totient(1)",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(euler_totient(1))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "euler_totient(1000000007)",
        "expectedOutput": "1000000006",
        "testCode": "__judge_out__ = repr(euler_totient(1000000007))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "euler_totient(1000000)",
        "expectedOutput": "400000",
        "testCode": "__judge_out__ = repr(euler_totient(1000000))"
      }
    ]
  },
  {
    "id": 76,
    "code": "MT05",
    "topic": "Số học & Modulo",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "ncr_mod",
    "title": "[MT05]. Tổ hợp C(n, r) Modulo số nguyên tố (Định lý Fermat nhỏ)",
    "description": "Cho hai số nguyên `0 <= r <= n` (`n <= 200000`) và một **số nguyên tố** `mod` (`mod > n`, ví dụ `10^9 + 7`). Hãy viết hàm `ncr_mod(n, r, mod) -> int` tính tổ hợp `C(n, r) % mod` trong `O(n)` bằng mảng giai thừa và nghịch đảo modulo theo **Định lý Fermat nhỏ**.\n\nNguồn tham khảo: `TheAlgorithms/Python · maths/ncr_combinations.py` & `fermat_little_theorem.py`.",
    "inputFormat": "Hàm nhận `n: int`, `r: int`, `mod: int` (số nguyên tố `> n`).",
    "outputFormat": "Trả về `int` — `C(n, r) % mod` (trả `0` nếu `r < 0` hoặc `r > n`).",
    "examplesInline": [
      "ncr_mod(10, 3, 1000000007) → 120",
      "ncr_mod(1000, 500, 1000000007) → 159835829"
    ],
    "constraints": [
      "Dùng `a^(-1) ≡ a^(mod - 2) (mod p)` (Fermat nhỏ), không tính giai thừa nguyên khổng lồ."
    ],
    "note": "Để tính nhanh hơn nữa, dùng `r = min(r, n - r)` rồi tính tử số `num = n*(n-1)*...*(n-r+1) % mod` và mẫu số `den = r! % mod`, kết quả `num * pow(den, mod - 2, mod) % mod` trong `O(r)`!",
    "hints": [
      "Nếu `r < 0 or r > n`: trả về `0`. Đặt `r = min(r, n - r)`.",
      "Tính `num = 1`, `den = 1` qua vòng lặp `i` từ `1..r`: `num = num * (n - r + i) % mod`, `den = den * i % mod`.",
      "Trả về `num * pow(den, mod - 2, mod) % mod`."
    ],
    "starterPython": "def ncr_mod(n, r, mod):\n    # Viết code tính C(n, r) % mod tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def ncr_mod(n, r, mod):\n    if r < 0 or r > n:\n        return 0\n    r = min(r, n - r)\n    num = 1\n    den = 1\n    for i in range(1, r + 1):\n        num = (num * (n - r + i)) % mod\n        den = (den * i) % mod\n    return (num * pow(den, mod - 2, mod)) % mod\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "ncr_mod(10, 3, 1000000007)",
        "expectedOutput": "120",
        "testCode": "__judge_out__ = repr(ncr_mod(10, 3, 1000000007))",
        "explanation": "C(10, 3) = 120."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "ncr_mod(1000, 500, 1000000007)",
        "expectedOutput": "159835829",
        "testCode": "__judge_out__ = repr(ncr_mod(1000, 500, 1000000007))",
        "explanation": "Tổ hợp lớn modulo 10^9 + 7."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "ncr_mod(5, 0, 1000000007)",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(ncr_mod(5, 0, 1000000007))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "ncr_mod(5, 6, 1000000007)",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(ncr_mod(5, 6, 1000000007))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "ncr_mod(100000, 50000, 1000000007)",
        "expectedOutput": "149033233",
        "testCode": "__judge_out__ = repr(ncr_mod(100000, 50000, 1000000007))"
      }
    ]
  },
  {
    "id": 77,
    "code": "MT06",
    "topic": "Số học & Modulo",
    "difficulty": "Khá",
    "judgeMode": "function",
    "functionName": "chinese_remainder_theorem",
    "title": "[MT06]. Định lý Số dư Trung Hoa (Chinese Remainder Theorem)",
    "description": "Cho hệ phương trình đồng dư `x ≡ remainders[i] (mod moduli[i])` với các `moduli[i] > 1` **đôi một nguyên tố cùng nhau**. Hãy viết hàm `chinese_remainder_theorem(remainders, moduli) -> int` tìm nghiệm nguyên không âm nhỏ nhất `x ∈ [0, Π moduli - 1]`.\n\nNguồn tham khảo: `TheAlgorithms/Python · maths/chinese_remainder_theorem.py`.",
    "inputFormat": "Hàm nhận `remainders: list[int]` và `moduli: list[int]` cùng độ dài `k >= 1`.",
    "outputFormat": "Trả về `int` — nghiệm nhỏ nhất không âm.",
    "examplesInline": [
      "chinese_remainder_theorem([2, 3, 2], [3, 5, 7]) → 23 (23%3=2, 23%5=3, 23%7=2)"
    ],
    "constraints": [
      "Tính tích `M = Π m_i`, đặt `M_i = M // m_i` và tìm nghịch đảo `y_i = M_i^(-1) mod m_i`."
    ],
    "note": "Công thức CRT: `x = (Σ r_i * M_i * y_i) % M`, trong đó `y_i` là nghịch đảo modulo của `M_i` theo `m_i` (dùng Extended Euclid).",
    "hints": [
      "Tính `M = 1`; nhân lần lượt tất cả `m` trong `moduli`.",
      "Với mỗi `(r, m)`: tính `Mi = M // m`, tìm nghịch đảo `yi = pow(Mi, -1, m)` (hoặc Extended Euclid).",
      "Cộng dồn `x = (x + r * Mi * yi) % M`."
    ],
    "starterPython": "def chinese_remainder_theorem(remainders, moduli):\n    # Viết code CRT của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def chinese_remainder_theorem(remainders, moduli):\n    M = 1\n    for m in moduli:\n        M *= m\n    x = 0\n    for r, m in zip(remainders, moduli):\n        Mi = M // m\n        yi = pow(Mi, -1, m)\n        x = (x + r * Mi * yi) % M\n    return x\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "chinese_remainder_theorem([2, 3, 2], [3, 5, 7])",
        "expectedOutput": "23",
        "testCode": "__judge_out__ = repr(chinese_remainder_theorem([2, 3, 2], [3, 5, 7]))",
        "explanation": "Bài toán cổ Hàn Tín điểm binh: 23."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "chinese_remainder_theorem([1, 4, 6], [3, 5, 7])",
        "expectedOutput": "34",
        "testCode": "__judge_out__ = repr(chinese_remainder_theorem([1, 4, 6], [3, 5, 7]))",
        "explanation": "34 % 3 = 1, 34 % 5 = 4, 34 % 7 = 6."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "chinese_remainder_theorem([0, 3, 4], [3, 4, 5])",
        "expectedOutput": "39",
        "testCode": "__judge_out__ = repr(chinese_remainder_theorem([0, 3, 4], [3, 4, 5]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "chinese_remainder_theorem([5], [7])",
        "expectedOutput": "5",
        "testCode": "__judge_out__ = repr(chinese_remainder_theorem([5], [7]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "chinese_remainder_theorem([1, 2, 3, 4], [5, 7, 9, 11])",
        "expectedOutput": "1731",
        "testCode": "__judge_out__ = repr(chinese_remainder_theorem([1, 2, 3, 4], [5, 7, 9, 11]))"
      }
    ]
  },
  {
    "id": 78,
    "code": "MT07",
    "topic": "Số học & Modulo",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "fast_fibonacci_mod",
    "title": "[MT07]. Nhân ma trận lũy thừa — Fibonacci thứ n trong O(log n)",
    "description": "Cho số nguyên không âm `n` (có thể lên tới `10^18`) và số nguyên dương `mod`. Hãy viết hàm `fast_fibonacci_mod(n, mod) -> int` tính số Fibonacci thứ `n` theo modulo `mod` (`F(0)=0, F(1)=1, F(n)=F(n-1)+F(n-2)`) trong **`O(log n)`** bằng **Lũy thừa ma trận 2×2**.\n\nNguồn tham khảo: `TheAlgorithms/Python · maths/matrix_exponentiation.py` & `dynamic_programming/fast_fibonacci.py`.",
    "inputFormat": "Hàm nhận `n: int` (`0 <= n <= 10^18`) và `mod: int` (`>= 1`).",
    "outputFormat": "Trả về `int` — `F(n) % mod`.",
    "examplesInline": [
      "fast_fibonacci_mod(10, 1000000007) → 55",
      "fast_fibonacci_mod(1000000000000000000, 1000000007) → 209783453"
    ],
    "constraints": [
      "Dùng lũy thừa ma trận `[[1, 1], [1, 0]]^n` (hoặc Fast Doubling) đạt `O(log n)`."
    ],
    "note": "Nhân ma trận `[[1, 1], [1, 0]]^n` cho `[[F(n+1), F(n)], [F(n), F(n-1)]]`. Lũy thừa ma trận cũng áp dụng tổng quát cho mọi dãy truy hồi tuyến tính!",
    "hints": [
      "Viết hàm nhân 2 ma trận `2×2` lấy dư `mod`.",
      "Khởi tạo ma trận đơn vị `res = [[1, 0], [0, 1]]` và cơ sở `base = [[1, 1], [1, 0]]`.",
      "Lũy thừa nhị phân `base^n`, trả về `res[0][1] % mod`."
    ],
    "starterPython": "def fast_fibonacci_mod(n, mod):\n    # Viết code Lũy thừa ma trận 2x2 tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def fast_fibonacci_mod(n, mod):\n    if mod == 1:\n        return 0\n    if n == 0:\n        return 0\n\n    def mat_mul(A, B):\n        return [\n            [\n                (A[0][0] * B[0][0] + A[0][1] * B[1][0]) % mod,\n                (A[0][0] * B[0][1] + A[0][1] * B[1][1]) % mod,\n            ],\n            [\n                (A[1][0] * B[0][0] + A[1][1] * B[1][0]) % mod,\n                (A[1][0] * B[0][1] + A[1][1] * B[1][1]) % mod,\n            ],\n        ]\n\n    res = [[1, 0], [0, 1]]\n    base = [[1, 1], [1, 0]]\n    e = n\n    while e > 0:\n        if e & 1:\n            res = mat_mul(res, base)\n        base = mat_mul(base, base)\n        e >>= 1\n    return res[0][1]\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "fast_fibonacci_mod(10, 1000000007)",
        "expectedOutput": "55",
        "testCode": "__judge_out__ = repr(fast_fibonacci_mod(10, 1000000007))",
        "explanation": "F(10) = 55."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "fast_fibonacci_mod(10**18, 1000000007)",
        "expectedOutput": "209783453",
        "testCode": "__judge_out__ = repr(fast_fibonacci_mod(10**18, 1000000007))",
        "explanation": "n = 10^18 chạy trong ~60 bước nhân ma trận."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "fast_fibonacci_mod(0, 1000000007)",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(fast_fibonacci_mod(0, 1000000007))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "fast_fibonacci_mod(1, 1000000007)",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(fast_fibonacci_mod(1, 1000000007))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "fast_fibonacci_mod(50, 1000000007)",
        "expectedOutput": "586268941",
        "testCode": "__judge_out__ = repr(fast_fibonacci_mod(50, 1000000007))"
      }
    ]
  },
  {
    "id": 79,
    "code": "MT08",
    "topic": "Thao tác Bit",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "bit_toolkit",
    "title": "[MT08]. Bộ công cụ Thao tác Bit (Brian Kernighan, XOR Unique & Gray Code)",
    "description": "Cho số nguyên không âm `n` (`0 <= n <= 10`) và danh sách số nguyên `nums` (trong đó mọi phần tử xuất hiện đúng 2 lần ngoại trừ đúng **1 phần tử xuất hiện 1 lần**). Hãy viết hàm `bit_toolkit(n, nums) -> tuple[int, bool, int, list[int]]` trả về bộ 4 giá trị:\n1. `set_bits`: số bit `1` trong `n` (thuật toán **Brian Kernighan**: `x &= x - 1`).\n2. `is_pow2`: `True` nếu `n` là lũy thừa của `2` (`n > 0 and (n & (n - 1)) == 0`), ngược lại `False`.\n3. `unique_num`: phần tử duy nhất xuất hiện 1 lần trong `nums` (dùng **XOR**).\n4. `gray`: dãy **Mã Gray `n`-bit** gồm `2^n` số (với `i = 0..2^n - 1`, công thức `i ^ (i >> 1)`).\n\nNguồn tham khảo: `TheAlgorithms/Python · bit_manipulation/` (`count_1s_brian_kernighan_method.py`, `find_unique_number.py`, `gray_code_sequence.py`).",
    "inputFormat": "Hàm nhận `n: int` (`0 <= n <= 10`) và `nums: list[int]`.",
    "outputFormat": "Trả về `(set_bits, is_pow2, unique_num, gray_list)`.",
    "examplesInline": [
      "bit_toolkit(2, [4, 1, 2, 1, 2]) → (1, True, 4, [0, 1, 3, 2])",
      "bit_toolkit(3, [7, 3, 7]) → (2, False, 3, [0, 1, 3, 2, 6, 7, 5, 4])"
    ],
    "constraints": [
      "Sử dụng trực tiếp các phép toán bit `&`, `^`, `>>`, `<<`."
    ],
    "note": "Trong mã Gray, hai số liên tiếp chỉ khác nhau đúng **1 bit** — công thức đóng cực gọn là `g(i) = i ^ (i >> 1)`.",
    "hints": [
      "Brian Kernighan: `x = n; cnt = 0; while x: x &= x - 1; cnt += 1`.",
      "XOR tích lũy toàn bộ `nums`: các cặp giống nhau tự triệt tiêu (`a ^ a == 0`), còn lại số duy nhất.",
      "Gray code `n`-bit: `[i ^ (i >> 1) for i in range(1 << n)]`."
    ],
    "starterPython": "def bit_toolkit(n, nums):\n    # Viết code Thao tác Bit của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def bit_toolkit(n, nums):\n    x = n\n    set_bits = 0\n    while x:\n        x &= x - 1\n        set_bits += 1\n    is_pow2 = n > 0 and (n & (n - 1)) == 0\n    unique_num = 0\n    for v in nums:\n        unique_num ^= v\n    gray = [i ^ (i >> 1) for i in range(1 << n)]\n    return set_bits, is_pow2, unique_num, gray\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "bit_toolkit(2, [4, 1, 2, 1, 2])",
        "expectedOutput": "(1, True, 4, [0, 1, 3, 2])",
        "testCode": "__judge_out__ = repr(bit_toolkit(2, [4, 1, 2, 1, 2]))",
        "explanation": "2 = 10₂ (1 bit 1, lũy thừa 2), duy nhất 4, Gray 2-bit."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "bit_toolkit(3, [7, 3, 7])",
        "expectedOutput": "(2, False, 3, [0, 1, 3, 2, 6, 7, 5, 4])",
        "testCode": "__judge_out__ = repr(bit_toolkit(3, [7, 3, 7]))",
        "explanation": "3 = 11₂ (2 bit 1, không phải lũy thừa 2), duy nhất 3, Gray 3-bit."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "bit_toolkit(0, [99])",
        "expectedOutput": "(0, False, 99, [0])",
        "testCode": "__judge_out__ = repr(bit_toolkit(0, [99]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "bit_toolkit(1, [-5, 10, -5])",
        "expectedOutput": "(1, True, 10, [0, 1])",
        "testCode": "__judge_out__ = repr(bit_toolkit(1, [-5, 10, -5]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "bit_toolkit(4, [1, 2, 3, 4, 3, 2, 1])",
        "expectedOutput": "(1, True, 4, [0, 1, 3, 2, 6, 7, 5, 4, 12, 13, 15, 14, 10, 11, 9, 8])",
        "testCode": "__judge_out__ = repr(bit_toolkit(4, [1, 2, 3, 4, 3, 2, 1]))"
      }
    ]
  },
  {
    "id": 80,
    "code": "MT09",
    "topic": "Hình học tính toán",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "segments_intersect",
    "title": "[MT09]. Kiểm tra hai đoạn thẳng cắt nhau (Orientation & CCW)",
    "description": "Cho 4 điểm trên mặt phẳng 2D: `p1, p2` (đoạn thẳng 1) và `p3, p4` (đoạn thẳng 2), mỗi điểm là tuple `(x, y)`. Hãy viết hàm `segments_intersect(p1, p2, p3, p4) -> bool` kiểm tra xem hai đoạn thẳng `p1p2` và `p3p4` có **giao nhau** hay không (tính cả chạm đầu mút và chồng lên nhau trên cùng đường thẳng).\n\nNguồn tham khảo: `TheAlgorithms/Python · geometry/segment_intersection.py`.",
    "inputFormat": "Hàm nhận 4 tuple `(x, y)` nguyên: `p1, p2, p3, p4`.",
    "outputFormat": "Trả về `True` nếu hai đoạn có ít nhất 1 điểm chung, ngược lại `False`.",
    "examplesInline": [
      "segments_intersect((0, 0), (4, 4), (0, 4), (4, 0)) → True",
      "segments_intersect((0, 0), (2, 0), (3, 0), (5, 0)) → False"
    ],
    "constraints": [
      "Dùng tích có hướng (Cross Product / Orientation) — **không chia số thực** để tránh sai số!"
    ],
    "note": "Định hướng `orient(a, b, c) = (b.x - a.x)*(c.y - a.y) - (b.y - a.y)*(c.x - a.x)` (dấu `+1`, `-1`, `0`). Hai đoạn cắt nhau tổng quát nếu `o1 != o2` và `o3 != o4`; trường hợp đặc biệt khi có 3 điểm thẳng hàng (`o == 0`) thì kiểm tra điểm đó có nằm trong hộp bao (bounding box) của đoạn kia không.",
    "hints": [
      "Viết `orient(a, b, c)` trả `0`, `1` hoặc `-1` theo dấu tích có hướng.",
      "Viết `on_seg(a, b, p)` kiểm tra `p` nằm trong hình chữ nhật bao bởi `a` và `b`.",
      "Kiểm tra `o1 != o2 and o3 != o4` hoặc một trong 4 trường hợp thẳng hàng + `on_seg`."
    ],
    "starterPython": "def segments_intersect(p1, p2, p3, p4):\n    # Viết code kiểm tra giao đoạn thẳng tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def segments_intersect(p1, p2, p3, p4):\n    def orient(a, b, c):\n        v = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])\n        return 0 if v == 0 else (1 if v > 0 else -1)\n\n    def on_seg(a, b, p):\n        return (\n            min(a[0], b[0]) <= p[0] <= max(a[0], b[0])\n            and min(a[1], b[1]) <= p[1] <= max(a[1], b[1])\n        )\n\n    o1 = orient(p1, p2, p3)\n    o2 = orient(p1, p2, p4)\n    o3 = orient(p3, p4, p1)\n    o4 = orient(p3, p4, p2)\n\n    if o1 != o2 and o3 != o4:\n        return True\n    if o1 == 0 and on_seg(p1, p2, p3):\n        return True\n    if o2 == 0 and on_seg(p1, p2, p4):\n        return True\n    if o3 == 0 and on_seg(p3, p4, p1):\n        return True\n    if o4 == 0 and on_seg(p3, p4, p2):\n        return True\n    return False\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "segments_intersect((0, 0), (4, 4), (0, 4), (4, 0))",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(segments_intersect((0, 0), (4, 4), (0, 4), (4, 0)))",
        "explanation": "Hai đường chéo cắt nhau tại (2, 2)."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "segments_intersect((0, 0), (2, 0), (3, 0), (5, 0))",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(segments_intersect((0, 0), (2, 0), (3, 0), (5, 0)))",
        "explanation": "Cùng đường thẳng nhưng tách rời → False."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "segments_intersect((0, 0), (3, 0), (2, 0), (5, 0))",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(segments_intersect((0, 0), (3, 0), (2, 0), (5, 0)))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "segments_intersect((0, 0), (2, 2), (2, 2), (4, 0))",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(segments_intersect((0, 0), (2, 2), (2, 2), (4, 0)))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "segments_intersect((0, 0), (4, 0), (0, 2), (4, 2))",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(segments_intersect((0, 0), (4, 0), (0, 2), (4, 2)))"
      }
    ]
  },
  {
    "id": 81,
    "code": "MT10",
    "topic": "Hình học tính toán",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "polygon_area",
    "title": "[MT10]. Diện tích đa giác — Công thức dây giày (Shoelace Formula)",
    "description": "Cho danh sách đỉnh `points = [(x, y), ...]` của một **đa giác đơn** liệt kê theo thứ tự liên tiếp (thuận hoặc ngược chiều kim đồng hồ). Hãy viết hàm `polygon_area(points) -> float` tính **diện tích đa giác** bằng **công thức Shoelace** trong `O(n)`.\n\nNguồn tham khảo: `TheAlgorithms/Python · geometry/shoelace.py`.",
    "inputFormat": "Hàm nhận `points: list[tuple[float, float]]`.",
    "outputFormat": "Trả về `float` — diện tích đa giác (trả `0.0` nếu `< 3` đỉnh).",
    "examplesInline": [
      "polygon_area([(0, 0), (4, 0), (4, 3), (0, 3)]) → 12.0",
      "polygon_area([(0, 0), (4, 0), (0, 3)]) → 6.0"
    ],
    "constraints": [
      "Công thức Shoelace: `Area = 0.5 * |Σ (x_i * y_{i+1} - x_{i+1} * y_i)|`."
    ],
    "note": "Chỉ số `i + 1` lấy vòng về `0` khi ở đỉnh cuối (`(i + 1) % n`). Lấy giá trị tuyệt đối `abs(...) / 2.0` nên không phụ thuộc chiều duyệt đỉnh.",
    "hints": [
      "Nếu `len(points) < 3` trả về `0.0`.",
      "Cộng dồn `s += x1 * y2 - x2 * y1` cho mọi cạnh liên tiếp `(points[i], points[(i + 1) % n])`.",
      "Trả về `abs(s) / 2.0`."
    ],
    "starterPython": "def polygon_area(points):\n    # Viết code công thức Shoelace của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def polygon_area(points):\n    n = len(points)\n    if n < 3:\n        return 0.0\n    total = 0.0\n    for i in range(n):\n        x1, y1 = points[i]\n        x2, y2 = points[(i + 1) % n]\n        total += x1 * y2 - x2 * y1\n    return abs(total) / 2.0\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "polygon_area([(0, 0), (4, 0), (4, 3), (0, 3)])",
        "expectedOutput": "12.0",
        "testCode": "__judge_out__ = repr(polygon_area([(0, 0), (4, 0), (4, 3), (0, 3)]))",
        "explanation": "Hình chữ nhật 4 × 3 = 12.0."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "polygon_area([(0, 0), (4, 0), (0, 3)])",
        "expectedOutput": "6.0",
        "testCode": "__judge_out__ = repr(polygon_area([(0, 0), (4, 0), (0, 3)]))",
        "explanation": "Tam giác vuông 1/2 × 4 × 3 = 6.0."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "polygon_area([(0, 0), (1, 1)])",
        "expectedOutput": "0.0",
        "testCode": "__judge_out__ = repr(polygon_area([(0, 0), (1, 1)]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "polygon_area([(3, 4), (5, 11), (12, 8), (9, 5), (5, 6)])",
        "expectedOutput": "30.0",
        "testCode": "__judge_out__ = repr(polygon_area([(3, 4), (5, 11), (12, 8), (9, 5), (5, 6)]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "polygon_area([(0, 0), (0, 2), (2, 2), (2, 0)])",
        "expectedOutput": "4.0",
        "testCode": "__judge_out__ = repr(polygon_area([(0, 0), (0, 2), (2, 2), (2, 0)]))"
      }
    ]
  },
  {
    "id": 82,
    "code": "MT11",
    "topic": "Hình học tính toán",
    "difficulty": "Khá",
    "judgeMode": "function",
    "functionName": "convex_hull",
    "title": "[MT11]. Bao lồi — Thuật toán Andrew's Monotone Chain",
    "description": "Cho tập điểm 2D `points = [(x, y), ...]`. Hãy viết hàm `convex_hull(points) -> list[tuple[int, int]]` tìm **các đỉnh của Bao lồi (Convex Hull)** bằng thuật toán **Monotone Chain** `O(n log n)`:\n- Loại bỏ điểm trùng và loại bỏ các điểm thẳng hàng nằm giữa cạnh bao lồi (chỉ giữ các đỉnh góc thực sự).\n- Trả về danh sách đỉnh theo thứ tự **ngược chiều kim đồng hồ (CCW)** bắt đầu từ điểm nhỏ nhất theo `(x, y)`.\n\nNguồn tham khảo: `TheAlgorithms/Python · geometry/monotone_chain.py`.",
    "inputFormat": "Hàm nhận `points: list[tuple[int, int]]`.",
    "outputFormat": "Trả về `list[tuple[int, int]]` các đỉnh bao lồi theo chiều CCW bắt đầu từ điểm nhỏ nhất `(x, y)`.",
    "examplesInline": [
      "convex_hull([(0,0),(2,0),(2,2),(0,2),(1,1),(1,0)]) → [(0, 0), (2, 0), (2, 2), (0, 2)]"
    ],
    "constraints": [
      "Sắp xếp điểm theo `(x, y)` rồi xây bao dưới (`lower`) và bao trên (`upper`) trong `O(n log n)`."
    ],
    "note": "Trong vòng lặp xây `lower` và `upper`: chừng nào `len(hull) >= 2` và tích có hướng `cross(hull[-2], hull[-1], p) <= 0` (rẽ phải hoặc thẳng hàng) thì `hull.pop()`. Kết quả là `lower[:-1] + upper[:-1]`.",
    "hints": [
      "Loại trùng và sắp xếp: `pts = sorted(set(points))`; nếu `len(pts) <= 1` trả về `pts`.",
      "Hàm `cross(o, a, b) = (a[0] - o[0])*(b[1] - o[1]) - (a[1] - o[1])*(b[0] - o[0])`.",
      "Xây `lower` duyệt xuôi `pts`, xây `upper` duyệt ngược `reversed(pts)`, ghép `lower[:-1] + upper[:-1]`."
    ],
    "starterPython": "def convex_hull(points):\n    # Viết code Monotone Chain Convex Hull của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def convex_hull(points):\n    pts = sorted(set(points))\n    if len(pts) <= 1:\n        return pts\n\n    def cross(o, a, b):\n        return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])\n\n    lower = []\n    for p in pts:\n        while len(lower) >= 2 and cross(lower[-2], lower[-1], p) <= 0:\n            lower.pop()\n        lower.append(p)\n\n    upper = []\n    for p in reversed(pts):\n        while len(upper) >= 2 and cross(upper[-2], upper[-1], p) <= 0:\n            upper.pop()\n        upper.append(p)\n\n    return lower[:-1] + upper[:-1]\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "convex_hull([(0,0),(2,0),(2,2),(0,2),(1,1),(1,0)])",
        "expectedOutput": "[(0, 0), (2, 0), (2, 2), (0, 2)]",
        "testCode": "__judge_out__ = repr(convex_hull([(0,0),(2,0),(2,2),(0,2),(1,1),(1,0)]))",
        "explanation": "Loại điểm trong (1,1) và điểm giữa cạnh (1,0) → 4 đỉnh hình vuông CCW."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "convex_hull([(0,3),(2,2),(1,1),(2,1),(3,0),(0,0),(3,3)])",
        "expectedOutput": "[(0, 0), (3, 0), (3, 3), (0, 3)]",
        "testCode": "__judge_out__ = repr(convex_hull([(0,3),(2,2),(1,1),(2,1),(3,0),(0,0),(3,3)]))",
        "explanation": "Bao lồi là 4 góc hình vuông 3×3."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "convex_hull([(0,0),(1,1),(2,2),(3,3)])",
        "expectedOutput": "[(0, 0), (3, 3)]",
        "testCode": "__judge_out__ = repr(convex_hull([(0,0),(1,1),(2,2),(3,3)]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "convex_hull([(5,5),(5,5)])",
        "expectedOutput": "[(5, 5)]",
        "testCode": "__judge_out__ = repr(convex_hull([(5,5),(5,5)]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "convex_hull([(0,0),(4,0),(5,2),(3,5),(1,4),(2,2),(3,1)])",
        "expectedOutput": "[(0, 0), (4, 0), (5, 2), (3, 5), (1, 4)]",
        "testCode": "__judge_out__ = repr(convex_hull([(0,0),(4,0),(5,2),(3,5),(1,4),(2,2),(3,1)]))"
      }
    ]
  }
];

window.ALGO10_PROBLEMS = [
  {
    "id": 83,
    "code": "NF01",
    "topic": "Luồng cực đại (Max Flow)",
    "difficulty": "Khá",
    "judgeMode": "function",
    "functionName": "max_flow_edmonds_karp",
    "title": "[NF01]. Luồng cực đại — Thuật toán Edmonds-Karp (BFS)",
    "description": "Cho mạng có hướng gồm `n` đỉnh `0..n-1` và các cung `edges = [(u, v, cap), ...]` (`cap >= 0`, có thể có nhiều cung song song). Hãy viết hàm `max_flow_edmonds_karp(n, edges, source, sink) -> int` tính **giá trị luồng cực đại** từ `source` đến `sink` bằng thuật toán **Edmonds-Karp (Ford-Fulkerson dùng BFS tìm đường tăng luồng ít cạnh nhất)** `O(V · E²)`.\n\nNguồn tham khảo: `TheAlgorithms/Python · networking_flow/ford_fulkerson.py`.",
    "inputFormat": "Hàm nhận `n: int`, `edges: list[tuple[int, int, int]]`, `source: int`, `sink: int`.",
    "outputFormat": "Trả về `int` — giá trị luồng cực đại.",
    "examplesInline": [
      "max_flow_edmonds_karp(6, [(0,1,16),(0,2,13),(1,2,10),(1,3,12),(2,1,4),(2,4,14),(3,2,9),(3,5,20),(4,3,7),(4,5,4)], 0, 5) → 23"
    ],
    "constraints": [
      "Dùng đồ thị thặng dư (residual graph) và BFS tìm đường tăng luồng ngắn nhất."
    ],
    "note": "Dùng ma trận/dict sức chứa thặng dư `cap[u][v] += w` (cộng dồn nếu có cạnh song song). Mỗi lượt BFS tìm được đường đi `source -> sink`, tăng luồng thêm `bottleneck` rồi trừ cạnh xuôi và cộng cạnh ngược.",
    "hints": [
      "Tạo ma trận `cap = [[0]*n for _ in range(n)]` và danh sách kề `adj` (thêm cả `u->v` và `v->u`).",
      "Viết BFS tìm `parent` từ `source` đến `sink` chỉ qua các cạnh có `cap[u][v] > 0`.",
      "Lần ngược từ `sink` về `source` lấy `flow = min(cap[p][v])`, cập nhật `cap[p][v] -= flow; cap[v][p] += flow`."
    ],
    "starterPython": "from collections import deque\n\ndef max_flow_edmonds_karp(n, edges, source, sink):\n    # Viết code Edmonds-Karp của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "from collections import deque\n\n\ndef max_flow_edmonds_karp(n, edges, source, sink):\n    if source == sink:\n        return 0\n    cap = [[0] * n for _ in range(n)]\n    adj = [set() for _ in range(n)]\n    for u, v, c in edges:\n        if c > 0:\n            cap[u][v] += c\n            adj[u].add(v)\n            adj[v].add(u)\n\n    total = 0\n    while True:\n        parent = [-1] * n\n        parent[source] = source\n        q = deque([(source, 10**18)])\n        pushed = 0\n        while q:\n            u, flow = q.popleft()\n            for v in adj[u]:\n                if parent[v] == -1 and cap[u][v] > 0:\n                    parent[v] = u\n                    nf = flow if flow < cap[u][v] else cap[u][v]\n                    if v == sink:\n                        pushed = nf\n                        break\n                    q.append((v, nf))\n            if pushed:\n                break\n        if not pushed:\n            break\n        total += pushed\n        cur = sink\n        while cur != source:\n            prev = parent[cur]\n            cap[prev][cur] -= pushed\n            cap[cur][prev] += pushed\n            cur = prev\n    return total\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "max_flow_edmonds_karp(6, [(0,1,16),(0,2,13),(1,2,10),(1,3,12),(2,1,4),(2,4,14),(3,2,9),(3,5,20),(4,3,7),(4,5,4)], 0, 5)",
        "expectedOutput": "23",
        "testCode": "__judge_out__ = repr(max_flow_edmonds_karp(6, [(0,1,16),(0,2,13),(1,2,10),(1,3,12),(2,1,4),(2,4,14),(3,2,9),(3,5,20),(4,3,7),(4,5,4)], 0, 5))",
        "explanation": "Ví dụ CLRS kinh điển: luồng cực đại = 23."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "max_flow_edmonds_karp(4, [(0,1,10),(0,2,10),(1,2,1),(1,3,10),(2,3,10)], 0, 3)",
        "expectedOutput": "20",
        "testCode": "__judge_out__ = repr(max_flow_edmonds_karp(4, [(0,1,10),(0,2,10),(1,2,1),(1,3,10),(2,3,10)], 0, 3))",
        "explanation": "Hai nhánh song song mỗi nhánh 10 → 20."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "max_flow_edmonds_karp(4, [(0,1,5),(2,3,5)], 0, 3)",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(max_flow_edmonds_karp(4, [(0,1,5),(2,3,5)], 0, 3))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "max_flow_edmonds_karp(4, [(0,1,3),(0,1,4),(1,3,6)], 0, 3)",
        "expectedOutput": "6",
        "testCode": "__judge_out__ = repr(max_flow_edmonds_karp(4, [(0,1,3),(0,1,4),(1,3,6)], 0, 3))"
      }
    ]
  },
  {
    "id": 84,
    "code": "NF02",
    "topic": "Luồng cực đại (Max Flow)",
    "difficulty": "Khá",
    "judgeMode": "function",
    "functionName": "max_flow_dinic",
    "title": "[NF02]. Luồng cực đại — Thuật toán Dinic (Level Graph & Blocking Flow)",
    "description": "Cài đặt **thuật toán Dinic** trong hàm `max_flow_dinic(n, edges, source, sink) -> int` tính luồng cực đại trên mạng có hướng `n` đỉnh `0..n-1` với các cung `edges = [(u, v, cap), ...]`. Thuật toán Dinic xây đồ thị phân tầng bằng BFS rồi đẩy luồng chặn (blocking flow) bằng DFS kèm con trỏ hiện tại (`current arc optimization`) đạt `O(V² · E)`.\n\nNguồn tham khảo: `TheAlgorithms/Python · networking_flow/dinic.py`.",
    "inputFormat": "Hàm nhận `n: int`, `edges: list[tuple[int, int, int]]`, `source: int`, `sink: int`.",
    "outputFormat": "Trả về `int` — giá trị luồng cực đại.",
    "examplesInline": [
      "max_flow_dinic(6, [(0,1,16),(0,2,13),(1,2,10),(1,3,12),(2,1,4),(2,4,14),(3,2,9),(3,5,20),(4,3,7),(4,5,4)], 0, 5) → 23"
    ],
    "constraints": [
      "Dùng danh sách kề cạnh thặng dư + BFS phân tầng `level[]` + DFS với mảng `ptr[]`."
    ],
    "note": "Trong Dinic, mỗi pha BFS xây đồ thị phân tầng `level[v] = level[u] + 1`; sau đó lặp DFS đẩy luồng dọc theo các cung thỏa `level[v] == level[u] + 1` và `cap > 0` cho đến khi không đẩy thêm được nữa.",
    "hints": [
      "Biểu diễn mỗi cung là `[to, cap, rev_idx]` trong `adj[u]`.",
      "BFS tính `level`; nếu `level[sink] == -1` thì kết thúc thuật toán.",
      "Reset `ptr = [0] * n`, gọi `dfs(source, INF)` nhiều lần cộng dồn vào `total`."
    ],
    "starterPython": "from collections import deque\n\ndef max_flow_dinic(n, edges, source, sink):\n    # Viết code Dinic của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "from collections import deque\n\n\ndef max_flow_dinic(n, edges, source, sink):\n    if source == sink:\n        return 0\n    adj = [[] for _ in range(n)]\n\n    def add_edge(u, v, c):\n        adj[u].append([v, c, len(adj[v])])\n        adj[v].append([u, 0, len(adj[u]) - 1])\n\n    for u, v, c in edges:\n        if c > 0:\n            add_edge(u, v, c)\n\n    def bfs():\n        level = [-1] * n\n        level[source] = 0\n        q = deque([source])\n        while q:\n            u = q.popleft()\n            for v, c, _ in adj[u]:\n                if c > 0 and level[v] == -1:\n                    level[v] = level[u] + 1\n                    q.append(v)\n        return level\n\n    def dfs(u, pushed, level, ptr):\n        if u == sink or pushed == 0:\n            return pushed\n        while ptr[u] < len(adj[u]):\n            edge = adj[u][ptr[u]]\n            v, c, rev = edge\n            if c > 0 and level[v] == level[u] + 1:\n                tr = dfs(v, pushed if pushed < c else c, level, ptr)\n                if tr > 0:\n                    edge[1] -= tr\n                    adj[v][rev][1] += tr\n                    return tr\n            ptr[u] += 1\n        return 0\n\n    total = 0\n    INF = 10**18\n    while True:\n        level = bfs()\n        if level[sink] == -1:\n            break\n        ptr = [0] * n\n        while True:\n            pushed = dfs(source, INF, level, ptr)\n            if pushed == 0:\n                break\n            total += pushed\n    return total\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "max_flow_dinic(6, [(0,1,16),(0,2,13),(1,2,10),(1,3,12),(2,1,4),(2,4,14),(3,2,9),(3,5,20),(4,3,7),(4,5,4)], 0, 5)",
        "expectedOutput": "23",
        "testCode": "__judge_out__ = repr(max_flow_dinic(6, [(0,1,16),(0,2,13),(1,2,10),(1,3,12),(2,1,4),(2,4,14),(3,2,9),(3,5,20),(4,3,7),(4,5,4)], 0, 5))",
        "explanation": "Dinic cho cùng luồng cực đại 23."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "max_flow_dinic(4, [(0,1,1000000),(0,2,1000000),(1,2,1),(1,3,1000000),(2,3,1000000)], 0, 3)",
        "expectedOutput": "2000000",
        "testCode": "__judge_out__ = repr(max_flow_dinic(4, [(0,1,1000000),(0,2,1000000),(1,2,1),(1,3,1000000),(2,3,1000000)], 0, 3))",
        "explanation": "Đồ thị hình thoi sức chứa lớn (10^6) → 2000000 tức thì."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "max_flow_dinic(5, [(0,1,10),(0,2,5),(1,3,15),(2,1,4),(2,4,8),(3,4,10)], 0, 4)",
        "expectedOutput": "15",
        "testCode": "__judge_out__ = repr(max_flow_dinic(5, [(0,1,10),(0,2,5),(1,3,15),(2,1,4),(2,4,8),(3,4,10)], 0, 4))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "max_flow_dinic(3, [(0,1,7)], 0, 2)",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(max_flow_dinic(3, [(0,1,7)], 0, 2))"
      }
    ]
  },
  {
    "id": 85,
    "code": "NF03",
    "topic": "Lát cắt cực tiểu (Min-Cut)",
    "difficulty": "Khá",
    "judgeMode": "function",
    "functionName": "min_cut_edges",
    "title": "[NF03]. Lát cắt cực tiểu s-t (Max-Flow Min-Cut Theorem)",
    "description": "Cho mạng có hướng `n` đỉnh `0..n-1` với các cung `edges = [(u, v, cap), ...]`, nguồn `source` và đích `sink`. Theo **Định lý Max-Flow Min-Cut**, sau khi chạy luồng cực đại, tập các đỉnh đến được từ `source` trên đồ thị thặng dư tạo thành tập `S`, phần còn lại là `T = V \\ S`; các cung gốc đi từ `S` sang `T` tạo thành **lát cắt cực tiểu**.\n\nHãy viết hàm `min_cut_edges(n, edges, source, sink) -> tuple[int, list[tuple[int, int]]]` trả về `(min_cut_capacity, cut_edges)` với `cut_edges` là danh sách `(u, v)` không trùng, sắp xếp tăng dần.\n\nNguồn tham khảo: `TheAlgorithms/Python · networking_flow/minimum_cut.py`.",
    "inputFormat": "Hàm nhận `n: int`, `edges: list[tuple[int, int, int]]`, `source: int`, `sink: int`.",
    "outputFormat": "Trả về `(tong_suc_chua_lat_cat, danh_sach_canh_u_v)`.",
    "examplesInline": [
      "min_cut_edges(6, [(0,1,16),(0,2,13),(1,2,10),(1,3,12),(2,1,4),(2,4,14),(3,2,9),(3,5,20),(4,3,7),(4,5,4)], 0, 5) → (23, [(1, 3), (4, 3), (4, 5)])"
    ],
    "constraints": [
      "Chạy Edmonds-Karp/Dinic trước, sau đó BFS từ `source` trên các cạnh còn `cap[u][v] > 0` để tìm tập `S`."
    ],
    "note": "Một cung gốc `(u, v)` (có sức chứa ban đầu `> 0`) thuộc lát cắt cực tiểu khi và chỉ khi `u ∈ S` (đến được từ `source` trên đồ thị thặng dư) và `v ∉ S`.",
    "hints": [
      "Tính luồng cực đại `max_flow` trên ma trận thặng dư `cap`.",
      "BFS từ `source` đi qua các cạnh `cap[u][v] > 0` để đánh dấu `reachable[u] = True`.",
      "Lọc các cung gốc `(u, v, c)` thỏa `c > 0 and reachable[u] and not reachable[v]`, loại trùng và sắp xếp."
    ],
    "starterPython": "from collections import deque\n\ndef min_cut_edges(n, edges, source, sink):\n    # Viết code Max-Flow Min-Cut của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "from collections import deque\n\n\ndef min_cut_edges(n, edges, source, sink):\n    cap = [[0] * n for _ in range(n)]\n    orig = [[0] * n for _ in range(n)]\n    for u, v, c in edges:\n        if c > 0:\n            cap[u][v] += c\n            orig[u][v] += c\n\n    total = 0\n    while True:\n        parent = [-1] * n\n        parent[source] = source\n        q = deque([(source, 10**18)])\n        pushed = 0\n        while q:\n            u, flow = q.popleft()\n            for v in range(n):\n                if parent[v] == -1 and cap[u][v] > 0:\n                    parent[v] = u\n                    nf = flow if flow < cap[u][v] else cap[u][v]\n                    if v == sink:\n                        pushed = nf\n                        break\n                    q.append((v, nf))\n            if pushed:\n                break\n        if not pushed:\n            break\n        total += pushed\n        cur = sink\n        while cur != source:\n            prev = parent[cur]\n            cap[prev][cur] -= pushed\n            cap[cur][prev] += pushed\n            cur = prev\n\n    reachable = [False] * n\n    reachable[source] = True\n    q = deque([source])\n    while q:\n        u = q.popleft()\n        for v in range(n):\n            if not reachable[v] and cap[u][v] > 0:\n                reachable[v] = True\n                q.append(v)\n\n    cuts = []\n    for u in range(n):\n        if reachable[u]:\n            for v in range(n):\n                if not reachable[v] and orig[u][v] > 0:\n                    cuts.append((u, v))\n    cuts.sort()\n    return total, cuts\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "min_cut_edges(6, [(0,1,16),(0,2,13),(1,2,10),(1,3,12),(2,1,4),(2,4,14),(3,2,9),(3,5,20),(4,3,7),(4,5,4)], 0, 5)",
        "expectedOutput": "(23, [(1, 3), (4, 3), (4, 5)])",
        "testCode": "__judge_out__ = repr(min_cut_edges(6, [(0,1,16),(0,2,13),(1,2,10),(1,3,12),(2,1,4),(2,4,14),(3,2,9),(3,5,20),(4,3,7),(4,5,4)], 0, 5))",
        "explanation": "Lát cắt cực tiểu tổng 23 gồm 3 cung (1,3)=12, (4,3)=7, (4,5)=4."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "min_cut_edges(4, [(0,1,3),(1,2,2),(2,3,5)], 0, 3)",
        "expectedOutput": "(2, [(1, 2)])",
        "testCode": "__judge_out__ = repr(min_cut_edges(4, [(0,1,3),(1,2,2),(2,3,5)], 0, 3))",
        "explanation": "Nút thắt cổ chai ở cung (1,2) sức chứa 2."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "min_cut_edges(4, [(0,1,4),(0,2,3),(1,3,2),(2,3,5)], 0, 3)",
        "expectedOutput": "(5, [(0, 2), (1, 3)])",
        "testCode": "__judge_out__ = repr(min_cut_edges(4, [(0,1,4),(0,2,3),(1,3,2),(2,3,5)], 0, 3))"
      }
    ]
  },
  {
    "id": 86,
    "code": "NF04",
    "topic": "Ghép cặp cực đại (Matching)",
    "difficulty": "Khá",
    "judgeMode": "function",
    "functionName": "max_bipartite_matching",
    "title": "[NF04]. Ghép cặp cực đại đồ thị hai phía (Hopcroft-Karp)",
    "description": "Cho đồ thị hai phía gồm `n_left` đỉnh bên trái (`0..n_left-1`), `n_right` đỉnh bên phải (`0..n_right-1`) và danh sách cạnh nối `edges = [(u, v), ...]` (`u` bên trái, `v` bên phải). Hãy viết hàm `max_bipartite_matching(n_left, n_right, edges) -> int` tìm **kích thước ghép cặp cực đại** (số cạnh lớn nhất không chung đỉnh) bằng thuật toán **Hopcroft-Karp** `O(E · √V)`.\n\nNguồn tham khảo: `TheAlgorithms/Python · graphs/hopcroft_karp.py`.",
    "inputFormat": "Hàm nhận `n_left: int`, `n_right: int` và `edges: list[tuple[int, int]]`.",
    "outputFormat": "Trả về `int` — số cặp ghép tối đa.",
    "examplesInline": [
      "max_bipartite_matching(4, 4, [(0,0),(0,1),(1,0),(2,1),(2,2),(3,2),(3,3)]) → 4",
      "max_bipartite_matching(3, 3, [(0,0),(1,0),(2,0)]) → 1"
    ],
    "constraints": [
      "Dùng Hopcroft-Karp (BFS phân tầng các đường mở ngắn nhất + DFS tìm đồng thời nhiều đường mở) đạt `O(E · √V)`."
    ],
    "note": "Trong mỗi pha của Hopcroft-Karp: BFS tìm khoảng cách ngắn nhất từ mọi đỉnh trái tự do tới một đỉnh phải tự do; sau đó DFS tăng ghép cặp dọc theo các đường ngắn nhất đó.",
    "hints": [
      "Lưu `pair_u = [-1] * n_left`, `pair_v = [-1] * n_right`, `dist = [0] * n_left`.",
      "BFS đẩy tất cả đỉnh trái tự do (`pair_u[u] == -1`) vào hàng đợi với `dist[u] = 0`; trả `True` nếu chạm được ít nhất 1 đỉnh phải tự do.",
      "DFS từ mỗi đỉnh trái tự do theo tầng `dist[pair_v[v]] == dist[u] + 1`; nếu không mở được, đặt `dist[u] = INF` để cắt nhánh."
    ],
    "starterPython": "from collections import deque\n\ndef max_bipartite_matching(n_left, n_right, edges):\n    # Viết code Hopcroft-Karp của bạn tại đây\n    pass\n",
    "starterJs": "// Bài Thuật toán chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "from collections import deque\n\n\ndef max_bipartite_matching(n_left, n_right, edges):\n    adj = [[] for _ in range(n_left)]\n    for u, v in edges:\n        adj[u].append(v)\n    pair_u = [-1] * n_left\n    pair_v = [-1] * n_right\n    INF = 10**9\n    dist = [0] * n_left\n\n    def bfs():\n        q = deque()\n        found_free = False\n        for u in range(n_left):\n            if pair_u[u] == -1:\n                dist[u] = 0\n                q.append(u)\n            else:\n                dist[u] = INF\n        while q:\n            u = q.popleft()\n            for v in adj[u]:\n                pu = pair_v[v]\n                if pu == -1:\n                    found_free = True\n                elif dist[pu] == INF:\n                    dist[pu] = dist[u] + 1\n                    q.append(pu)\n        return found_free\n\n    def dfs(u):\n        for v in adj[u]:\n            pu = pair_v[v]\n            if pu == -1 or (dist[pu] == dist[u] + 1 and dfs(pu)):\n                pair_u[u] = v\n                pair_v[v] = u\n                return True\n        dist[u] = INF\n        return False\n\n    matching = 0\n    while bfs():\n        for u in range(n_left):\n            if pair_u[u] == -1 and dfs(u):\n                matching += 1\n    return matching\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "max_bipartite_matching(4, 4, [(0,0),(0,1),(1,0),(2,1),(2,2),(3,2),(3,3)])",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(max_bipartite_matching(4, 4, [(0,0),(0,1),(1,0),(2,1),(2,2),(3,2),(3,3)]))",
        "explanation": "Ghép hoàn hảo 4 cặp: (0,1), (1,0), (2,2), (3,3)."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "max_bipartite_matching(3, 3, [(0,0),(1,0),(2,0)])",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(max_bipartite_matching(3, 3, [(0,0),(1,0),(2,0)]))",
        "explanation": "Cả 3 đỉnh trái đều chỉ nối tới đỉnh phải 0 → tối đa 1 cặp."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "max_bipartite_matching(3, 3, [])",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(max_bipartite_matching(3, 3, []))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "max_bipartite_matching(4, 3, [(0,0),(0,1),(1,0),(2,1),(2,2),(3,2)])",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(max_bipartite_matching(4, 3, [(0,0),(0,1),(1,0),(2,1),(2,2),(3,2)]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "max_bipartite_matching(5, 5, [(0,1),(0,2),(1,0),(2,1),(2,3),(3,2),(3,4),(4,3)])",
        "expectedOutput": "5",
        "testCode": "__judge_out__ = repr(max_bipartite_matching(5, 5, [(0,1),(0,2),(1,0),(2,1),(2,3),(3,2),(3,4),(4,3)]))"
      }
    ]
  }
];

window.ALGO_BANK_PROBLEMS = [].concat(window.ALGO2_PROBLEMS, window.ALGO3_PROBLEMS, window.ALGO4_PROBLEMS, window.ALGO5_PROBLEMS, window.ALGO6_PROBLEMS, window.ALGO7_PROBLEMS, window.ALGO8_PROBLEMS, window.ALGO9_PROBLEMS, window.ALGO10_PROBLEMS);
