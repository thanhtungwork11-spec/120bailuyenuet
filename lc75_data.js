// 75 Problems LeetCode (Blind 75) — 75 bài tập, 225 test cases đã kiểm thử 100%
window.LC75_PROBLEMS = [
  {
    "code": "LC01",
    "topic": "Array",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "two_sum",
    "title": "Two Sum",
    "description": "Cho mảng số nguyên `nums` và số nguyên `target`. Hãy trả về chỉ số `[i, j]` (`i < j`) của đúng hai phần tử trong mảng có tổng bằng `target`. Đảm bảo mỗi bộ test luôn có duy nhất một nghiệm và không dùng lại cùng một phần tử hai lần.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/two-sum/",
    "inputFormat": "Hàm `two_sum(nums, target)` nhận `nums: list[int]` và `target: int`.",
    "outputFormat": "Trả về `list[int]` gồm 2 chỉ số `[i, j]` tăng dần.",
    "examplesInline": [
      "two_sum([2, 7, 11, 15], 9) → [0, 1]"
    ],
    "constraints": [
      "2 ≤ len(nums) ≤ 10^4",
      "-10^9 ≤ nums[i], target ≤ 10^9"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/two-sum/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `two_sum`.",
    "hints": [
      "Dùng từ điển `seen = {}` lưu `giá_trị -> chỉ_số` để tìm `target - x` trong O(1)."
    ],
    "starterPython": "def two_sum(nums, target):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def two_sum(nums, target):\n    seen = {}\n    for i, x in enumerate(nums):\n        if target - x in seen:\n            return [seen[target - x], i]\n        seen[x] = i\n    return []\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "two_sum([2, 7, 11, 15], 9)",
        "expectedOutput": "[0, 1]",
        "testCode": "__judge_out__ = repr(sorted(two_sum([2, 7, 11, 15], 9)))",
        "explanation": "nums[0] + nums[1] = 2 + 7 = 9."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "two_sum([3, 2, 4], 6)",
        "expectedOutput": "[1, 2]",
        "testCode": "__judge_out__ = repr(sorted(two_sum([3, 2, 4], 6)))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "two_sum([3, 3], 6)",
        "expectedOutput": "[0, 1]",
        "testCode": "__judge_out__ = repr(sorted(two_sum([3, 3], 6)))"
      }
    ],
    "id": 1
  },
  {
    "code": "LC02",
    "topic": "Array",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "max_profit",
    "title": "Best Time to Buy and Sell Stock",
    "description": "Cho mảng `prices` trong đó `prices[i]` là giá cổ phiếu vào ngày thứ `i`. Bạn chỉ được chọn **một ngày để mua** và **một ngày sau đó để bán** nhằm tối đa hóa lợi nhuận. Nếu không thể có lãi, trả về `0`.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
    "inputFormat": "Hàm `max_profit(prices)` nhận `prices: list[int]`.",
    "outputFormat": "Trả về số nguyên là lợi nhuận lớn nhất.",
    "examplesInline": [
      "max_profit([7, 1, 5, 3, 6, 4]) → 5"
    ],
    "constraints": [
      "1 ≤ len(prices) ≤ 10^5",
      "0 ≤ prices[i] ≤ 10^4"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/best-time-to-buy-and-sell-stock/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `max_profit`.",
    "hints": [
      "Duyệt một lần từ trái sang phải, cập nhật `min_price` nhỏ nhất đã gặp và `best = max(best, p - min_price)`."
    ],
    "starterPython": "def max_profit(prices):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def max_profit(prices):\n    min_p = float('inf')\n    best = 0\n    for p in prices:\n        if p < min_p: min_p = p\n        elif p - min_p > best: best = p - min_p\n    return best\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "max_profit([7, 1, 5, 3, 6, 4])",
        "expectedOutput": "5",
        "testCode": "__judge_out__ = repr(max_profit([7, 1, 5, 3, 6, 4]))",
        "explanation": "Mua ngày 2 (giá 1), bán ngày 5 (giá 6) → lãi 5."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "max_profit([7, 6, 4, 3, 1])",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(max_profit([7, 6, 4, 3, 1]))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "max_profit([2, 4, 1, 7])",
        "expectedOutput": "6",
        "testCode": "__judge_out__ = repr(max_profit([2, 4, 1, 7]))"
      }
    ],
    "id": 2
  },
  {
    "code": "LC03",
    "topic": "Array",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "contains_duplicate",
    "title": "Contains Duplicate",
    "description": "Cho mảng số nguyên `nums`. Trả về `True` nếu có bất kỳ giá trị nào xuất hiện **ít nhất hai lần** trong mảng, và `False` nếu mọi phần tử đều đôi một khác nhau.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/contains-duplicate/",
    "inputFormat": "Hàm `contains_duplicate(nums)` nhận `nums: list[int]`.",
    "outputFormat": "Trả về `bool` (`True` hoặc `False`).",
    "examplesInline": [
      "contains_duplicate([1, 2, 3, 1]) → True"
    ],
    "constraints": [
      "1 ≤ len(nums) ≤ 10^5"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/contains-duplicate/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `contains_duplicate`.",
    "hints": [
      "So sánh `len(set(nums)) < len(nums)`."
    ],
    "starterPython": "def contains_duplicate(nums):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def contains_duplicate(nums):\n    return len(set(nums)) < len(nums)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "contains_duplicate([1, 2, 3, 1])",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(contains_duplicate([1, 2, 3, 1]))",
        "explanation": "Số 1 xuất hiện 2 lần."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "contains_duplicate([1, 2, 3, 4])",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(contains_duplicate([1, 2, 3, 4]))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "contains_duplicate([1, 1, 1, 3, 3, 4, 3, 2, 4, 2])",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(contains_duplicate([1, 1, 1, 3, 3, 4, 3, 2, 4, 2]))"
      }
    ],
    "id": 3
  },
  {
    "code": "LC04",
    "topic": "Array",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "product_except_self",
    "title": "Product of Array Except Self",
    "description": "Cho mảng số nguyên `nums`. Hãy trả về mảng `answer` sao cho `answer[i]` bằng tích của tất cả phần tử trong `nums` **trừ `nums[i]`**, chạy trong `O(n)` và **không sử dụng phép chia**.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/product-of-array-except-self/",
    "inputFormat": "Hàm `product_except_self(nums)` nhận `nums: list[int]`.",
    "outputFormat": "Trả về `list[int]` có cùng độ dài với `nums`.",
    "examplesInline": [
      "product_except_self([1, 2, 3, 4]) → [24, 12, 8, 6]"
    ],
    "constraints": [
      "2 ≤ len(nums) ≤ 10^5",
      "-30 ≤ nums[i] ≤ 30"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/product-of-array-except-self/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `product_except_self`.",
    "hints": [
      "Duyệt 2 lượt: lượt trái→phải nhân tích tiền tố (prefix), lượt phải→trái nhân tích hậu tố (suffix)."
    ],
    "starterPython": "def product_except_self(nums):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def product_except_self(nums):\n    n = len(nums)\n    res = [1] * n\n    pref = 1\n    for i in range(n):\n        res[i] = pref\n        pref *= nums[i]\n    suff = 1\n    for i in range(n - 1, -1, -1):\n        res[i] *= suff\n        suff *= nums[i]\n    return res\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "product_except_self([1, 2, 3, 4])",
        "expectedOutput": "[24, 12, 8, 6]",
        "testCode": "__judge_out__ = repr(product_except_self([1, 2, 3, 4]))",
        "explanation": "Tích các phần tử còn lại lần lượt là 24, 12, 8, 6."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "product_except_self([-1, 1, 0, -3, 3])",
        "expectedOutput": "[0, 0, 9, 0, 0]",
        "testCode": "__judge_out__ = repr(product_except_self([-1, 1, 0, -3, 3]))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "product_except_self([2, 3, 5])",
        "expectedOutput": "[15, 10, 6]",
        "testCode": "__judge_out__ = repr(product_except_self([2, 3, 5]))"
      }
    ],
    "id": 4
  },
  {
    "code": "LC05",
    "topic": "Array",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "max_subarray",
    "title": "Maximum Subarray",
    "description": "Cho mảng số nguyên `nums`. Tìm mảng con liên tiếp (chứa ít nhất một phần tử) có **tổng lớn nhất** và trả về tổng đó (Thuật toán Kadane).\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/maximum-subarray/",
    "inputFormat": "Hàm `max_subarray(nums)` nhận `nums: list[int]`.",
    "outputFormat": "Trả về số nguyên là tổng mảng con lớn nhất.",
    "examplesInline": [
      "max_subarray([-2, 1, -3, 4, -1, 2, 1, -5, 4]) → 6"
    ],
    "constraints": [
      "1 ≤ len(nums) ≤ 10^5",
      "-10^4 ≤ nums[i] ≤ 10^4"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/maximum-subarray/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `max_subarray`.",
    "hints": [
      "Duy trì `cur = max(x, cur + x)` và cập nhật `best = max(best, cur)`."
    ],
    "starterPython": "def max_subarray(nums):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def max_subarray(nums):\n    cur = best = nums[0]\n    for x in nums[1:]:\n        cur = max(x, cur + x)\n        best = max(best, cur)\n    return best\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "max_subarray([-2, 1, -3, 4, -1, 2, 1, -5, 4])",
        "expectedOutput": "6",
        "testCode": "__judge_out__ = repr(max_subarray([-2, 1, -3, 4, -1, 2, 1, -5, 4]))",
        "explanation": "Mảng con [4, -1, 2, 1] có tổng lớn nhất bằng 6."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "max_subarray([1])",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(max_subarray([1]))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "max_subarray([-5, -2, -8])",
        "expectedOutput": "-2",
        "testCode": "__judge_out__ = repr(max_subarray([-5, -2, -8]))"
      }
    ],
    "id": 5
  },
  {
    "code": "LC06",
    "topic": "Array",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "max_product",
    "title": "Maximum Product Subarray",
    "description": "Cho mảng số nguyên `nums`. Tìm mảng con liên tiếp (khác rỗng) có **tích lớn nhất** và trả về tích đó.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/maximum-product-subarray/",
    "inputFormat": "Hàm `max_product(nums)` nhận `nums: list[int]`.",
    "outputFormat": "Trả về số nguyên là tích lớn nhất.",
    "examplesInline": [
      "max_product([2, 3, -2, 4]) → 6"
    ],
    "constraints": [
      "1 ≤ len(nums) ≤ 2 * 10^4",
      "-10 ≤ nums[i] ≤ 10"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/maximum-product-subarray/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `max_product`.",
    "hints": [
      "Vì số âm nhân số âm thành dương, cần theo dõi đồng thời cả `cur_max` và `cur_min` tại mỗi bước."
    ],
    "starterPython": "def max_product(nums):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def max_product(nums):\n    cur_max = cur_min = best = nums[0]\n    for x in nums[1:]:\n        cands = (x, cur_max * x, cur_min * x)\n        cur_max, cur_min = max(cands), min(cands)\n        best = max(best, cur_max)\n    return best\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "max_product([2, 3, -2, 4])",
        "expectedOutput": "6",
        "testCode": "__judge_out__ = repr(max_product([2, 3, -2, 4]))",
        "explanation": "Mảng con [2, 3] có tích lớn nhất là 6."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "max_product([-2, 0, -1])",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(max_product([-2, 0, -1]))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "max_product([-2, 3, -4])",
        "expectedOutput": "24",
        "testCode": "__judge_out__ = repr(max_product([-2, 3, -4]))"
      }
    ],
    "id": 6
  },
  {
    "code": "LC07",
    "topic": "Array",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "find_min",
    "title": "Find Minimum in Rotated Sorted Array",
    "description": "Một mảng tăng dần gồm các phần tử phân biệt được xoay phải từ `1` đến `n` lần (ví dụ `[0,1,2,4,5,6,7]` xoay thành `[4,5,6,7,0,1,2]`). Hãy tìm phần tử nhỏ nhất trong mảng với độ phức tạp `O(log n)`.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/",
    "inputFormat": "Hàm `find_min(nums)` nhận `nums: list[int]`.",
    "outputFormat": "Trả về số nguyên nhỏ nhất trong mảng.",
    "examplesInline": [
      "find_min([3, 4, 5, 1, 2]) → 1"
    ],
    "constraints": [
      "1 ≤ len(nums) ≤ 5000",
      "Các phần tử đôi một khác nhau"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `find_min`.",
    "hints": [
      "Tìm kiếm nhị phân: so sánh `nums[mid]` với `nums[r]` để biết nửa nào chứa điểm gãy."
    ],
    "starterPython": "def find_min(nums):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def find_min(nums):\n    l, r = 0, len(nums) - 1\n    while l < r:\n        m = (l + r) // 2\n        if nums[m] > nums[r]: l = m + 1\n        else: r = m\n    return nums[l]\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "find_min([3, 4, 5, 1, 2])",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(find_min([3, 4, 5, 1, 2]))",
        "explanation": "Phần tử nhỏ nhất là 1."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "find_min([4, 5, 6, 7, 0, 1, 2])",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(find_min([4, 5, 6, 7, 0, 1, 2]))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "find_min([11, 13, 15, 17])",
        "expectedOutput": "11",
        "testCode": "__judge_out__ = repr(find_min([11, 13, 15, 17]))"
      }
    ],
    "id": 7
  },
  {
    "code": "LC08",
    "topic": "Array",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "search_rotated",
    "title": "Search in Rotated Sorted Array",
    "description": "Cho mảng tăng dần gồm các phần tử phân biệt đã bị xoay tại một vị trí bất kỳ và giá trị `target`. Hãy tìm chỉ số của `target` trong mảng trong `O(log n)`, hoặc trả về `-1` nếu không tồn tại.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/search-in-rotated-sorted-array/",
    "inputFormat": "Hàm `search_rotated(nums, target)` nhận `nums: list[int]` và `target: int`.",
    "outputFormat": "Trả về chỉ số (int) hoặc `-1`.",
    "examplesInline": [
      "search_rotated([4, 5, 6, 7, 0, 1, 2], 0) → 4"
    ],
    "constraints": [
      "1 ≤ len(nums) ≤ 5000"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/search-in-rotated-sorted-array/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `search_rotated`.",
    "hints": [
      "Tại mỗi bước tìm kiếm nhị phân, ít nhất một trong hai nửa `[l..m]` hoặc `[m..r]` luôn có thứ tự tăng dần."
    ],
    "starterPython": "def search_rotated(nums, target):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def search_rotated(nums, target):\n    l, r = 0, len(nums) - 1\n    while l <= r:\n        m = (l + r) // 2\n        if nums[m] == target: return m\n        if nums[l] <= nums[m]:\n            if nums[l] <= target < nums[m]: r = m - 1\n            else: l = m + 1\n        else:\n            if nums[m] < target <= nums[r]: l = m + 1\n            else: r = m - 1\n    return -1\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "search_rotated([4, 5, 6, 7, 0, 1, 2], 0)",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(search_rotated([4, 5, 6, 7, 0, 1, 2], 0))",
        "explanation": "Số 0 nằm ở chỉ số 4."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "search_rotated([4, 5, 6, 7, 0, 1, 2], 3)",
        "expectedOutput": "-1",
        "testCode": "__judge_out__ = repr(search_rotated([4, 5, 6, 7, 0, 1, 2], 3))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "search_rotated([1], 0)",
        "expectedOutput": "-1",
        "testCode": "__judge_out__ = repr(search_rotated([1], 0))"
      }
    ],
    "id": 8
  },
  {
    "code": "LC09",
    "topic": "Array",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "three_sum",
    "title": "3Sum",
    "description": "Cho mảng số nguyên `nums`. Hãy trả về tất cả các bộ ba `[nums[i], nums[j], nums[k]]` với `i != j`, `i != k`, `j != k` sao cho `nums[i] + nums[j] + nums[k] == 0`. Kết quả không chứa bộ ba trùng lặp.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/3sum/",
    "inputFormat": "Hàm `three_sum(nums)` nhận `nums: list[int]`.",
    "outputFormat": "Trả về `list[list[int]]` (mỗi bộ ba sắp tăng dần, danh sách kết quả không trùng lặp).",
    "examplesInline": [
      "three_sum([-1, 0, 1, 2, -1, -4]) → [[-1, -1, 2], [-1, 0, 1]]"
    ],
    "constraints": [
      "3 ≤ len(nums) ≤ 3000"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/3sum/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `three_sum`.",
    "hints": [
      "Sắp xếp `nums`, cố định phần tử đầu `nums[i]` rồi dùng hai con trỏ `l, r` trên phần còn lại, nhớ bỏ qua giá trị trùng."
    ],
    "starterPython": "def three_sum(nums):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def three_sum(nums):\n    nums.sort()\n    res = []\n    n = len(nums)\n    for i in range(n - 2):\n        if i > 0 and nums[i] == nums[i - 1]: continue\n        l, r = i + 1, n - 1\n        while l < r:\n            s = nums[i] + nums[l] + nums[r]\n            if s == 0:\n                res.append([nums[i], nums[l], nums[r]])\n                l += 1; r -= 1\n                while l < r and nums[l] == nums[l - 1]: l += 1\n                while l < r and nums[r] == nums[r + 1]: r -= 1\n            elif s < 0: l += 1\n            else: r -= 1\n    return res\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "three_sum([-1, 0, 1, 2, -1, -4])",
        "expectedOutput": "[[-1, -1, 2], [-1, 0, 1]]",
        "testCode": "__judge_out__ = repr(sorted(sorted(t) for t in three_sum([-1, 0, 1, 2, -1, -4])))",
        "explanation": "Có 2 bộ ba duy nhất có tổng bằng 0."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "three_sum([0, 1, 1])",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(three_sum([0, 1, 1]))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "three_sum([0, 0, 0, 0])",
        "expectedOutput": "[[0, 0, 0]]",
        "testCode": "__judge_out__ = repr(three_sum([0, 0, 0, 0]))"
      }
    ],
    "id": 9
  },
  {
    "code": "LC10",
    "topic": "Array",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "max_area",
    "title": "Container With Most Water",
    "description": "Cho mảng số nguyên không âm `height` độ dài `n`, biểu thị `n` vách đứng tại các vị trí `0..n-1`. Hai vách `i` và `j` tạo thành bể chứa có lượng nước tối đa bằng `(j - i) * min(height[i], height[j])`. Tìm lượng nước lớn nhất có thể chứa.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/container-with-most-water/",
    "inputFormat": "Hàm `max_area(height)` nhận `height: list[int]`.",
    "outputFormat": "Trả về số nguyên là diện tích chứa nước lớn nhất.",
    "examplesInline": [
      "max_area([1, 8, 6, 2, 5, 4, 8, 3, 7]) → 49"
    ],
    "constraints": [
      "2 ≤ len(height) ≤ 10^5",
      "0 ≤ height[i] ≤ 10^4"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/container-with-most-water/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `max_area`.",
    "hints": [
      "Dùng hai con trỏ `l = 0`, `r = n - 1`, luôn dịch chuyển vách thấp hơn vào trong."
    ],
    "starterPython": "def max_area(height):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def max_area(height):\n    l, r = 0, len(height) - 1\n    best = 0\n    while l < r:\n        best = max(best, (r - l) * min(height[l], height[r]))\n        if height[l] < height[r]: l += 1\n        else: r -= 1\n    return best\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "max_area([1, 8, 6, 2, 5, 4, 8, 3, 7])",
        "expectedOutput": "49",
        "testCode": "__judge_out__ = repr(max_area([1, 8, 6, 2, 5, 4, 8, 3, 7]))",
        "explanation": "Chọn vách 1 (cao 8) và vách 8 (cao 7): (8-1)*7 = 49."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "max_area([1, 1])",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(max_area([1, 1]))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "max_area([4, 3, 2, 1, 4])",
        "expectedOutput": "16",
        "testCode": "__judge_out__ = repr(max_area([4, 3, 2, 1, 4]))"
      }
    ],
    "id": 10
  },
  {
    "code": "LC11",
    "topic": "Binary",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "get_sum",
    "title": "Sum of Two Integers",
    "description": "Tính tổng hai số nguyên `a` và `b` mà **không sử dụng** toán tử `+` hoặc `-` (sử dụng phép toán bit XOR `^`, AND `&` và dịch trái `<<` với mặt nạ 32-bit trong Python).\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/sum-of-two-integers/",
    "inputFormat": "Hàm `get_sum(a, b)` nhận hai số nguyên `a, b` (`-1000 <= a, b <= 1000`).",
    "outputFormat": "Trả về tổng `a + b` dạng số nguyên.",
    "examplesInline": [
      "get_sum(1, 2) → 3"
    ],
    "constraints": [
      "-1000 ≤ a, b ≤ 1000"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/sum-of-two-integers/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `get_sum`.",
    "hints": [
      "Trong Python số nguyên có độ dài tùy ý nên cần mặt nạ `MASK = 0xFFFFFFFF` và `MAX_INT = 0x7FFFFFFF`."
    ],
    "starterPython": "def get_sum(a, b):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def get_sum(a, b):\n    MASK = 0xFFFFFFFF\n    MAX_INT = 0x7FFFFFFF\n    while b != 0:\n        carry = ((a & b) << 1) & MASK\n        a = (a ^ b) & MASK\n        b = carry\n    return a if a <= MAX_INT else ~(a ^ MASK)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "get_sum(1, 2)",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(get_sum(1, 2))",
        "explanation": "1 + 2 = 3 bằng phép cộng bit."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "get_sum(-2, 3)",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(get_sum(-2, 3))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "get_sum(-10, -5)",
        "expectedOutput": "-15",
        "testCode": "__judge_out__ = repr(get_sum(-10, -5))"
      }
    ],
    "id": 11
  },
  {
    "code": "LC12",
    "topic": "Binary",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "hamming_weight",
    "title": "Number of 1 Bits",
    "description": "Cho một số nguyên dương `n`. Hãy trả về số lượng bit `1` (trọng số Hamming) trong biểu diễn nhị phân của `n`.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/number-of-1-bits/",
    "inputFormat": "Hàm `hamming_weight(n)` nhận số nguyên không âm `n` (`0 <= n < 2^32`).",
    "outputFormat": "Trả về số nguyên là số bit `1`.",
    "examplesInline": [
      "hamming_weight(11) → 3"
    ],
    "constraints": [
      "0 ≤ n < 2^32"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/number-of-1-bits/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `hamming_weight`.",
    "hints": [
      "Mẹo Brian Kernighan: lặp `n &= n - 1` để xóa bit 1 thấp nhất ở mỗi bước."
    ],
    "starterPython": "def hamming_weight(n):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def hamming_weight(n):\n    cnt = 0\n    while n:\n        n &= n - 1\n        cnt += 1\n    return cnt\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "hamming_weight(11)",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(hamming_weight(11))",
        "explanation": "11 = 1011₂ có 3 bit 1."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "hamming_weight(128)",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(hamming_weight(128))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "hamming_weight(2147483645)",
        "expectedOutput": "30",
        "testCode": "__judge_out__ = repr(hamming_weight(2147483645))"
      }
    ],
    "id": 12
  },
  {
    "code": "LC13",
    "topic": "Binary",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "count_bits",
    "title": "Counting Bits",
    "description": "Cho số nguyên không âm `n`. Trả về mảng `ans` độ dài `n + 1` sao cho với mọi `0 <= i <= n`, `ans[i]` là số lượng bit `1` trong biểu diễn nhị phân của `i`.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/counting-bits/",
    "inputFormat": "Hàm `count_bits(n)` nhận số nguyên `n` (`0 <= n <= 10^5`).",
    "outputFormat": "Trả về `list[int]` độ dài `n + 1`.",
    "examplesInline": [
      "count_bits(5) → [0, 1, 1, 2, 1, 2]"
    ],
    "constraints": [
      "0 ≤ n ≤ 10^5"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/counting-bits/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `count_bits`.",
    "hints": [
      "Quy hoạch động bit: `dp[i] = dp[i >> 1] + (i & 1)` chạy trong O(n)."
    ],
    "starterPython": "def count_bits(n):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def count_bits(n):\n    dp = [0] * (n + 1)\n    for i in range(1, n + 1):\n        dp[i] = dp[i >> 1] + (i & 1)\n    return dp\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "count_bits(5)",
        "expectedOutput": "[0, 1, 1, 2, 1, 2]",
        "testCode": "__judge_out__ = repr(count_bits(5))",
        "explanation": "0→0, 1→1, 2→1, 3→2, 4→1, 5→2."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "count_bits(2)",
        "expectedOutput": "[0, 1, 1]",
        "testCode": "__judge_out__ = repr(count_bits(2))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "count_bits(0)",
        "expectedOutput": "[0]",
        "testCode": "__judge_out__ = repr(count_bits(0))"
      }
    ],
    "id": 13
  },
  {
    "code": "LC14",
    "topic": "Binary",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "missing_number",
    "title": "Missing Number",
    "description": "Cho mảng `nums` gồm `n` số nguyên phân biệt nằm trong đoạn `[0, n]`. Hãy tìm số duy nhất trong đoạn `[0, n]` bị thiếu khỏi mảng.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/missing-number/",
    "inputFormat": "Hàm `missing_number(nums)` nhận `nums: list[int]`.",
    "outputFormat": "Trả về số nguyên bị thiếu.",
    "examplesInline": [
      "missing_number([3, 0, 1]) → 2"
    ],
    "constraints": [
      "1 ≤ len(nums) ≤ 10^4"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/missing-number/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `missing_number`.",
    "hints": [
      "Dùng tổng Gauss `n*(n+1)//2 - sum(nums)` hoặc phép XOR toàn bộ chỉ số và phần tử."
    ],
    "starterPython": "def missing_number(nums):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def missing_number(nums):\n    n = len(nums)\n    return n * (n + 1) // 2 - sum(nums)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "missing_number([3, 0, 1])",
        "expectedOutput": "2",
        "testCode": "__judge_out__ = repr(missing_number([3, 0, 1]))",
        "explanation": "Đoạn [0, 3] thiếu số 2."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "missing_number([0, 1])",
        "expectedOutput": "2",
        "testCode": "__judge_out__ = repr(missing_number([0, 1]))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "missing_number([9,6,4,2,3,5,7,0,1])",
        "expectedOutput": "8",
        "testCode": "__judge_out__ = repr(missing_number([9,6,4,2,3,5,7,0,1]))"
      }
    ],
    "id": 14
  },
  {
    "code": "LC15",
    "topic": "Binary",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "reverse_bits",
    "title": "Reverse Bits",
    "description": "Đảo ngược toàn bộ `32` bit của một số nguyên không dấu 32-bit `n` và trả về giá trị số nguyên tương ứng.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/reverse-bits/",
    "inputFormat": "Hàm `reverse_bits(n)` nhận số nguyên `n` (`0 <= n < 2^32`).",
    "outputFormat": "Trả về số nguyên sau khi đảo 32 bit.",
    "examplesInline": [
      "reverse_bits(43261596) → 964176192"
    ],
    "constraints": [
      "0 ≤ n < 2^32"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/reverse-bits/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `reverse_bits`.",
    "hints": [
      "Lặp 32 lần: `res = (res << 1) | (n & 1)` rồi `n >>= 1`."
    ],
    "starterPython": "def reverse_bits(n):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def reverse_bits(n):\n    res = 0\n    for _ in range(32):\n        res = (res << 1) | (n & 1)\n        n >>= 1\n    return res\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "reverse_bits(43261596)",
        "expectedOutput": "964176192",
        "testCode": "__judge_out__ = repr(reverse_bits(43261596))",
        "explanation": "Đảo 32 bit của 43261596 thu được 964176192."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "reverse_bits(4294967293)",
        "expectedOutput": "3221225471",
        "testCode": "__judge_out__ = repr(reverse_bits(4294967293))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "reverse_bits(1)",
        "expectedOutput": "2147483648",
        "testCode": "__judge_out__ = repr(reverse_bits(1))"
      }
    ],
    "id": 15
  },
  {
    "code": "LC16",
    "topic": "Dynamic Programming",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "climb_stairs",
    "title": "Climbing Stairs",
    "description": "Bạn cần leo lên một cầu thang gồm `n` bậc. Mỗi bước bạn có thể bước lên `1` bậc hoặc `2` bậc. Hỏi có bao nhiêu cách khác nhau để leo tới đỉnh?\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/climbing-stairs/",
    "inputFormat": "Hàm `climb_stairs(n)` nhận số nguyên dương `n` (`1 <= n <= 45`).",
    "outputFormat": "Trả về số nguyên là số cách leo cầu thang.",
    "examplesInline": [
      "climb_stairs(3) → 3"
    ],
    "constraints": [
      "1 ≤ n ≤ 45"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/climbing-stairs/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `climb_stairs`.",
    "hints": [
      "`dp[i] = dp[i-1] + dp[i-2]` (dãy Fibonacci)."
    ],
    "starterPython": "def climb_stairs(n):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def climb_stairs(n):\n    a, b = 1, 1\n    for _ in range(n - 1):\n        a, b = b, a + b\n    return b\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "climb_stairs(3)",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(climb_stairs(3))",
        "explanation": "3 cách: 1+1+1, 1+2, 2+1."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "climb_stairs(2)",
        "expectedOutput": "2",
        "testCode": "__judge_out__ = repr(climb_stairs(2))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "climb_stairs(10)",
        "expectedOutput": "89",
        "testCode": "__judge_out__ = repr(climb_stairs(10))"
      }
    ],
    "id": 16
  },
  {
    "code": "LC17",
    "topic": "Dynamic Programming",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "coin_change",
    "title": "Coin Change",
    "description": "Cho danh sách các mệnh giá xu `coins` (số lượng mỗi loại không giới hạn) và tổng tiền `amount`. Tìm **số lượng đồng xu ít nhất** để tạo thành đúng `amount`. Nếu không thể tạo được, trả về `-1`.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/coin-change/",
    "inputFormat": "Hàm `coin_change(coins, amount)` nhận `coins: list[int]` và `amount: int`.",
    "outputFormat": "Trả về số xu ít nhất hoặc `-1`.",
    "examplesInline": [
      "coin_change([1, 2, 5], 11) → 3"
    ],
    "constraints": [
      "1 ≤ len(coins) ≤ 12",
      "0 ≤ amount ≤ 10^4"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/coin-change/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `coin_change`.",
    "hints": [
      "Khởi tạo `dp = [inf]*(amount+1)`, `dp[0] = 0`, duyệt `a` từ `1..amount` và cập nhật `dp[a] = min(dp[a], dp[a-c]+1)`."
    ],
    "starterPython": "def coin_change(coins, amount):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def coin_change(coins, amount):\n    INF = amount + 1\n    dp = [INF] * (amount + 1)\n    dp[0] = 0\n    for a in range(1, amount + 1):\n        for c in coins:\n            if a >= c and dp[a - c] + 1 < dp[a]:\n                dp[a] = dp[a - c] + 1\n    return dp[amount] if dp[amount] <= amount else -1\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "coin_change([1, 2, 5], 11)",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(coin_change([1, 2, 5], 11))",
        "explanation": "11 = 5 + 5 + 1 (3 đồng xu)."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "coin_change([2], 3)",
        "expectedOutput": "-1",
        "testCode": "__judge_out__ = repr(coin_change([2], 3))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "coin_change([1], 0)",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(coin_change([1], 0))"
      }
    ],
    "id": 17
  },
  {
    "code": "LC18",
    "topic": "Dynamic Programming",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "length_of_lis",
    "title": "Longest Increasing Subsequence",
    "description": "Cho mảng số nguyên `nums`. Hãy tìm độ dài của **dãy con tăng nghiêm ngặt dài nhất** (subsequence — không nhất thiết phải liên tiếp).\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/longest-increasing-subsequence/",
    "inputFormat": "Hàm `length_of_lis(nums)` nhận `nums: list[int]`.",
    "outputFormat": "Trả về độ dài dãy con tăng dài nhất.",
    "examplesInline": [
      "length_of_lis([10, 9, 2, 5, 3, 7, 101, 18]) → 4"
    ],
    "constraints": [
      "1 ≤ len(nums) ≤ 2500"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/longest-increasing-subsequence/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `length_of_lis`.",
    "hints": [
      "Có thể dùng DP O(n²) hoặc tối ưu O(n log n) bằng `bisect.bisect_left` trên mảng `tails`."
    ],
    "starterPython": "def length_of_lis(nums):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "import bisect\ndef length_of_lis(nums):\n    tails = []\n    for x in nums:\n        i = bisect.bisect_left(tails, x)\n        if i == len(tails): tails.append(x)\n        else: tails[i] = x\n    return len(tails)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "length_of_lis([10, 9, 2, 5, 3, 7, 101, 18])",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(length_of_lis([10, 9, 2, 5, 3, 7, 101, 18]))",
        "explanation": "Dãy con tăng dài nhất là [2, 3, 7, 101] có độ dài 4."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "length_of_lis([0, 1, 0, 3, 2, 3])",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(length_of_lis([0, 1, 0, 3, 2, 3]))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "length_of_lis([7, 7, 7, 7])",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(length_of_lis([7, 7, 7, 7]))"
      }
    ],
    "id": 18
  },
  {
    "code": "LC19",
    "topic": "Dynamic Programming",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "longest_common_subsequence",
    "title": "Longest Common Subsequence",
    "description": "Cho hai chuỗi `text1` và `text2`. Hãy trả về độ dài của **xâu con chung dài nhất** (subsequence) của chúng; nếu không có xâu con chung nào thì trả về `0`.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/longest-common-subsequence/",
    "inputFormat": "Hàm `longest_common_subsequence(text1, text2)` nhận hai chuỗi `str`.",
    "outputFormat": "Trả về số nguyên là độ dài LCS.",
    "examplesInline": [
      "longest_common_subsequence('abcde', 'ace') → 3"
    ],
    "constraints": [
      "1 ≤ len(text1), len(text2) ≤ 1000"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/longest-common-subsequence/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `longest_common_subsequence`.",
    "hints": [
      "DP bảng 2D: nếu `text1[i-1] == text2[j-1]` thì `dp[i][j] = dp[i-1][j-1] + 1`, ngược lại `max(dp[i-1][j], dp[i][j-1])`."
    ],
    "starterPython": "def longest_common_subsequence(text1, text2):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def longest_common_subsequence(text1, text2):\n    m, n = len(text1), len(text2)\n    dp = [0] * (n + 1)\n    for ch1 in text1:\n        prev = 0\n        for j, ch2 in enumerate(text2, 1):\n            tmp = dp[j]\n            if ch1 == ch2: dp[j] = prev + 1\n            elif dp[j - 1] > dp[j]: dp[j] = dp[j - 1]\n            prev = tmp\n    return dp[n]\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "longest_common_subsequence('abcde', 'ace')",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(longest_common_subsequence('abcde', 'ace'))",
        "explanation": "Xâu con chung dài nhất là 'ace' (độ dài 3)."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "longest_common_subsequence('abc', 'abc')",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(longest_common_subsequence('abc', 'abc'))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "longest_common_subsequence('abc', 'def')",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(longest_common_subsequence('abc', 'def'))"
      }
    ],
    "id": 19
  },
  {
    "code": "LC20",
    "topic": "Dynamic Programming",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "word_break",
    "title": "Word Break Problem",
    "description": "Cho chuỗi `s` và từ điển `word_dict` (danh sách các từ). Trả về `True` nếu `s` có thể được tách thành một hoặc nhiều từ (có thể dùng lại nhiều lần) nằm trong `word_dict`, ngược lại `False`.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/word-break/",
    "inputFormat": "Hàm `word_break(s, word_dict)` nhận `s: str` và `word_dict: list[str]`.",
    "outputFormat": "Trả về `bool` (`True` / `False`).",
    "examplesInline": [
      "word_break('leetcode', ['leet', 'code']) → True"
    ],
    "constraints": [
      "1 ≤ len(s) ≤ 300",
      "1 ≤ len(word_dict) ≤ 1000"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/word-break/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `word_break`.",
    "hints": [
      "`dp[i]` là `True` nếu tiền tố `s[:i]` tách được. Chuyển `word_dict` sang `set` để tra nhanh."
    ],
    "starterPython": "def word_break(s, word_dict):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def word_break(s, word_dict):\n    ws = set(word_dict)\n    n = len(s)\n    dp = [False] * (n + 1)\n    dp[0] = True\n    for i in range(1, n + 1):\n        for j in range(i):\n            if dp[j] and s[j:i] in ws:\n                dp[i] = True\n                break\n    return dp[n]\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "word_break('leetcode', ['leet', 'code'])",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(word_break('leetcode', ['leet', 'code']))",
        "explanation": "'leetcode' tách thành 'leet' + 'code'."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "word_break('applepenapple', ['apple', 'pen'])",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(word_break('applepenapple', ['apple', 'pen']))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "word_break('catsandog', ['cats', 'dog', 'sand', 'and', 'cat'])",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(word_break('catsandog', ['cats', 'dog', 'sand', 'and', 'cat']))"
      }
    ],
    "id": 20
  },
  {
    "code": "LC21",
    "topic": "Dynamic Programming",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "combination_sum4",
    "title": "Combination Sum IV",
    "description": "Cho mảng `nums` gồm các số nguyên dương đôi một khác nhau và số nguyên `target`. Đếm số **dãy có thứ tự** (có thể lặp phần tử) lấy từ `nums` có tổng đúng bằng `target`.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/combination-sum-iv/",
    "inputFormat": "Hàm `combination_sum4(nums, target)` nhận `nums: list[int]` và `target: int`.",
    "outputFormat": "Trả về số nguyên là số cách tạo tổng `target`.",
    "examplesInline": [
      "combination_sum4([1, 2, 3], 4) → 7"
    ],
    "constraints": [
      "1 ≤ len(nums) ≤ 200",
      "1 ≤ target ≤ 1000"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/combination-sum-iv/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `combination_sum4`.",
    "hints": [
      "`dp[t] = sum(dp[t - x] for x in nums if t >= x)` với `dp[0] = 1`."
    ],
    "starterPython": "def combination_sum4(nums, target):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def combination_sum4(nums, target):\n    dp = [0] * (target + 1)\n    dp[0] = 1\n    for t in range(1, target + 1):\n        for x in nums:\n            if t >= x:\n                dp[t] += dp[t - x]\n    return dp[target]\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "combination_sum4([1, 2, 3], 4)",
        "expectedOutput": "7",
        "testCode": "__judge_out__ = repr(combination_sum4([1, 2, 3], 4))",
        "explanation": "Có 7 cách có thứ tự: (1,1,1,1), (1,1,2), (1,2,1), (2,1,1), (2,2), (1,3), (3,1)."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "combination_sum4([9], 3)",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(combination_sum4([9], 3))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "combination_sum4([1, 2], 5)",
        "expectedOutput": "8",
        "testCode": "__judge_out__ = repr(combination_sum4([1, 2], 5))"
      }
    ],
    "id": 21
  },
  {
    "code": "LC22",
    "topic": "Dynamic Programming",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "rob",
    "title": "House Robber",
    "description": "Một dãy nhà dọc theo con phố có số tiền trong mỗi nhà là `nums[i]`. Không thể chọn đồng thời **hai nhà liền kề nhau**. Hãy tìm tổng số tiền lớn nhất có thể lấy được.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/house-robber/",
    "inputFormat": "Hàm `rob(nums)` nhận `nums: list[int]`.",
    "outputFormat": "Trả về số nguyên là tổng tiền lớn nhất.",
    "examplesInline": [
      "rob([1, 2, 3, 1]) → 4"
    ],
    "constraints": [
      "1 ≤ len(nums) ≤ 100",
      "0 ≤ nums[i] ≤ 400"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/house-robber/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `rob`.",
    "hints": [
      "Tại mỗi nhà `x`: `prev2, prev1 = prev1, max(prev1, prev2 + x)`."
    ],
    "starterPython": "def rob(nums):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def rob(nums):\n    p2 = p1 = 0\n    for x in nums:\n        p2, p1 = p1, max(p1, p2 + x)\n    return p1\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "rob([1, 2, 3, 1])",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(rob([1, 2, 3, 1]))",
        "explanation": "Chọn nhà 0 (1) và nhà 2 (3) → tổng 4."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "rob([2, 7, 9, 3, 1])",
        "expectedOutput": "12",
        "testCode": "__judge_out__ = repr(rob([2, 7, 9, 3, 1]))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "rob([5])",
        "expectedOutput": "5",
        "testCode": "__judge_out__ = repr(rob([5]))"
      }
    ],
    "id": 22
  },
  {
    "code": "LC23",
    "topic": "Dynamic Programming",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "rob2",
    "title": "House Robber II",
    "description": "Tương tự bài House Robber, nhưng các ngôi nhà được xếp thành **vòng tròn** (nhà đầu tiên và nhà cuối cùng là liền kề nhau). Tìm tổng số tiền lớn nhất có thể lấy mà không chọn hai nhà kề nhau.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/house-robber-ii/",
    "inputFormat": "Hàm `rob2(nums)` nhận `nums: list[int]`.",
    "outputFormat": "Trả về số nguyên là tổng tiền lớn nhất.",
    "examplesInline": [
      "rob2([2, 3, 2]) → 3"
    ],
    "constraints": [
      "1 ≤ len(nums) ≤ 100"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/house-robber-ii/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `rob2`.",
    "hints": [
      "Nếu `len(nums) == 1` trả `nums[0]`; ngược lại lấy `max(rob(nums[:-1]), rob(nums[1:]))`."
    ],
    "starterPython": "def rob2(nums):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def rob2(nums):\n    if len(nums) == 1: return nums[0]\n    def linear(arr):\n        p2 = p1 = 0\n        for x in arr:\n            p2, p1 = p1, max(p1, p2 + x)\n        return p1\n    return max(linear(nums[:-1]), linear(nums[1:]))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "rob2([2, 3, 2])",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(rob2([2, 3, 2]))",
        "explanation": "Không thể chọn cả nhà 0 và nhà 2 vì xếp vòng tròn → chọn nhà 1 (3)."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "rob2([1, 2, 3, 1])",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(rob2([1, 2, 3, 1]))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "rob2([1, 2, 3])",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(rob2([1, 2, 3]))"
      }
    ],
    "id": 23
  },
  {
    "code": "LC24",
    "topic": "Dynamic Programming",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "num_decodings",
    "title": "Decode Ways",
    "description": "Các chữ cái `A..Z` được mã hóa thành `'1'..'26'`. Cho một chuỗi chỉ gồm chữ số `s`. Hãy đếm số cách giải mã chuỗi `s` thành dãy chữ cái hợp lệ (chú ý `'0'` không thể đứng một mình hoặc đứng đầu mã 2 chữ số như `'06'`).\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/decode-ways/",
    "inputFormat": "Hàm `num_decodings(s)` nhận `s: str`.",
    "outputFormat": "Trả về số nguyên là số cách giải mã.",
    "examplesInline": [
      "num_decodings('226') → 3"
    ],
    "constraints": [
      "1 ≤ len(s) ≤ 100"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/decode-ways/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `num_decodings`.",
    "hints": [
      "`dp[i]` cộng `dp[i-1]` nếu `s[i-1] != '0'`, và cộng `dp[i-2]` nếu `'10' <= s[i-2:i] <= '26'`."
    ],
    "starterPython": "def num_decodings(s):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def num_decodings(s):\n    if not s or s[0] == '0': return 0\n    n = len(s)\n    dp = [0] * (n + 1)\n    dp[0] = dp[1] = 1\n    for i in range(2, n + 1):\n        if s[i - 1] != '0': dp[i] += dp[i - 1]\n        if 10 <= int(s[i - 2:i]) <= 26: dp[i] += dp[i - 2]\n    return dp[n]\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "num_decodings('226')",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(num_decodings('226'))",
        "explanation": "'226' có 3 cách: BZ (2,26), VF (22,6), BBF (2,2,6)."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "num_decodings('12')",
        "expectedOutput": "2",
        "testCode": "__judge_out__ = repr(num_decodings('12'))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "num_decodings('06')",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(num_decodings('06'))"
      }
    ],
    "id": 24
  },
  {
    "code": "LC25",
    "topic": "Dynamic Programming",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "unique_paths",
    "title": "Unique Paths",
    "description": "Một robot đứng tại góc trên-trái `(0, 0)` của lưới `m × n` và chỉ được di chuyển **sang phải** hoặc **xuống dưới**. Đếm số đường đi phân biệt để tới góc dưới-phải `(m-1, n-1)`.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/unique-paths/",
    "inputFormat": "Hàm `unique_paths(m, n)` nhận hai số nguyên dương `m, n`.",
    "outputFormat": "Trả về số đường đi phân biệt.",
    "examplesInline": [
      "unique_paths(3, 7) → 28"
    ],
    "constraints": [
      "1 ≤ m, n ≤ 100"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/unique-paths/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `unique_paths`.",
    "hints": [
      "`dp[r][c] = dp[r-1][c] + dp[r][c-1]` hoặc tổ hợp `math.comb(m + n - 2, m - 1)`."
    ],
    "starterPython": "def unique_paths(m, n):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "import math\ndef unique_paths(m, n):\n    return math.comb(m + n - 2, m - 1)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "unique_paths(3, 7)",
        "expectedOutput": "28",
        "testCode": "__judge_out__ = repr(unique_paths(3, 7))",
        "explanation": "Lưới 3×7 có C(8, 2) = 28 đường đi."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "unique_paths(3, 2)",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(unique_paths(3, 2))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "unique_paths(1, 1)",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(unique_paths(1, 1))"
      }
    ],
    "id": 25
  },
  {
    "code": "LC26",
    "topic": "Dynamic Programming",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "can_jump",
    "title": "Jump Game",
    "description": "Cho mảng số nguyên không âm `nums`, trong đó `nums[i]` là độ dài bước nhảy tối đa từ vị trí `i`. Xuất phát từ chỉ số `0`, trả về `True` nếu bạn có thể đi tới chỉ số cuối cùng `len(nums) - 1`, ngược lại `False`.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/jump-game/",
    "inputFormat": "Hàm `can_jump(nums)` nhận `nums: list[int]`.",
    "outputFormat": "Trả về `bool` (`True` / `False`).",
    "examplesInline": [
      "can_jump([2, 3, 1, 1, 4]) → True"
    ],
    "constraints": [
      "1 ≤ len(nums) ≤ 10^4"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/jump-game/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `can_jump`.",
    "hints": [
      "Tham lam: duy trì tầm với xa nhất `reach = max(reach, i + nums[i])`; nếu gặp `i > reach` thì trả `False`."
    ],
    "starterPython": "def can_jump(nums):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def can_jump(nums):\n    reach = 0\n    for i, jump in enumerate(nums):\n        if i > reach: return False\n        reach = max(reach, i + jump)\n    return True\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "can_jump([2, 3, 1, 1, 4])",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(can_jump([2, 3, 1, 1, 4]))",
        "explanation": "0→1→4 đến được đích."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "can_jump([3, 2, 1, 0, 4])",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(can_jump([3, 2, 1, 0, 4]))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "can_jump([0])",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(can_jump([0]))"
      }
    ],
    "id": 26
  },
  {
    "code": "LC27",
    "topic": "Graph",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "clone_graph",
    "title": "Clone Graph",
    "description": "Cho một đỉnh `node` của đồ thị vô hướng liên thông (mỗi đỉnh thuộc lớp `Node(val, neighbors)`). Hãy trả về một **bản sao sâu (deep copy)** hoàn toàn độc lập của đồ thị đó (nếu `node is None` trả về `None`).\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/clone-graph/",
    "inputFormat": "Hàm `clone_graph(node)` nhận đối tượng `Node` (định nghĩa sẵn `class Node: def __init__(self, val=0, neighbors=None)`).",
    "outputFormat": "Trả về đỉnh `Node` tương ứng của đồ thị bản sao.",
    "examplesInline": [
      "adj = [[2,4],[1,3],[2,4],[1,3]] → (True, [[2, 4], [1, 3], [2, 4], [1, 3]])"
    ],
    "constraints": [
      "0 ≤ số đỉnh ≤ 100"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/clone-graph/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `clone_graph`.",
    "hints": [
      "Dùng từ điển `clones = {}` ánh xạ `old_node -> new_node` kết hợp DFS hoặc BFS để tránh vòng lặp vô hạn."
    ],
    "starterPython": "class Node:\n    def __init__(self, val=0, neighbors=None):\n        self.val = val\n        self.neighbors = neighbors if neighbors is not None else []\n\ndef clone_graph(node):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "class Node:\n    def __init__(self, val=0, neighbors=None):\n        self.val = val\n        self.neighbors = neighbors if neighbors is not None else []\n\ndef clone_graph(node):\n    if not node: return None\n    clones = {}\n    def dfs(u):\n        if u in clones: return clones[u]\n        cp = Node(u.val)\n        clones[u] = cp\n        for v in u.neighbors:\n            cp.neighbors.append(dfs(v))\n        return cp\n    return dfs(node)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "adj = [[2,4],[1,3],[2,4],[1,3]]",
        "expectedOutput": "(True, [[2, 4], [1, 3], [2, 4], [1, 3]])",
        "testCode": "def _b(adj):\n    if not adj: return None\n    ns = [Node(i+1) for i in range(len(adj))]\n    for i, nb in enumerate(adj): ns[i].neighbors = [ns[j-1] for j in nb]\n    return ns[0]\ndef _s(n):\n    if not n: return []\n    vis, q = {n.val: n}, [n]\n    while q:\n        u = q.pop(0)\n        for v in u.neighbors:\n            if v.val not in vis: vis[v.val] = v; q.append(v)\n    return [sorted(v.val for v in vis[i].neighbors) for i in range(1, len(vis)+1)]\n_g = _b([[2,4],[1,3],[2,4],[1,3]])\n_c = clone_graph(_g)\n__judge_out__ = repr((_c is not _g, _s(_c)))",
        "explanation": "Đồ thị sao chép có địa chỉ bộ nhớ mới (True) và danh sách kề giống hệt đồ thị gốc."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "adj = [[]]",
        "expectedOutput": "(True, 1, 0)",
        "testCode": "_g = Node(1)\n_c = clone_graph(_g)\n__judge_out__ = repr((_c is not _g, _c.val, len(_c.neighbors)))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "node = None",
        "expectedOutput": "None",
        "testCode": "__judge_out__ = repr(clone_graph(None))"
      }
    ],
    "id": 27
  },
  {
    "code": "LC28",
    "topic": "Graph",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "can_finish",
    "title": "Course Schedule",
    "description": "Có `num_courses` môn học đánh số từ `0` đến `num_courses - 1`. Mảng `prerequisites` gồm các cặp `[a, b]` nghĩa là phải học môn `b` trước khi học môn `a`. Trả về `True` nếu có thể hoàn thành tất cả các môn (đồ thị không có chu trình), ngược lại `False`.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/course-schedule/",
    "inputFormat": "Hàm `can_finish(num_courses, prerequisites)` nhận `int` và `list[list[int]]`.",
    "outputFormat": "Trả về `bool` (`True` / `False`).",
    "examplesInline": [
      "can_finish(2, [[1, 0]]) → True"
    ],
    "constraints": [
      "1 ≤ num_courses ≤ 2000"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/course-schedule/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `can_finish`.",
    "hints": [
      "Dùng thuật toán sắp xếp Topo Kahn (hàng đợi các đỉnh bậc vào bằng 0) hoặc DFS 3 màu phát hiện chu trình."
    ],
    "starterPython": "def can_finish(num_courses, prerequisites):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "from collections import deque\ndef can_finish(num_courses, prerequisites):\n    adj = [[] for _ in range(num_courses)]\n    indeg = [0] * num_courses\n    for a, b in prerequisites:\n        adj[b].append(a)\n        indeg[a] += 1\n    q = deque(i for i in range(num_courses) if indeg[i] == 0)\n    done = 0\n    while q:\n        u = q.popleft()\n        done += 1\n        for v in adj[u]:\n            indeg[v] -= 1\n            if indeg[v] == 0: q.append(v)\n    return done == num_courses\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "can_finish(2, [[1, 0]])",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(can_finish(2, [[1, 0]]))",
        "explanation": "Học môn 0 trước rồi học môn 1."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "can_finish(2, [[1, 0], [0, 1]])",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(can_finish(2, [[1, 0], [0, 1]]))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "can_finish(4, [[1,0],[2,1],[3,2]])",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(can_finish(4, [[1,0],[2,1],[3,2]]))"
      }
    ],
    "id": 28
  },
  {
    "code": "LC29",
    "topic": "Graph",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "pacific_atlantic",
    "title": "Pacific Atlantic Water Flow",
    "description": "Cho ma trận độ cao `heights` kích thước `m × n`. Cạnh trên và cạnh trái giáp Thái Bình Dương (Pacific), cạnh dưới và cạnh phải giáp Đại Tây Dương (Atlantic). Nước chảy từ ô sang 4 ô kề có độ cao **nhỏ hơn hoặc bằng**. Tìm danh sách tọa độ `[r, c]` mà nước có thể chảy tới **cả hai đại dương**.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/pacific-atlantic-water-flow/",
    "inputFormat": "Hàm `pacific_atlantic(heights)` nhận `heights: list[list[int]]`.",
    "outputFormat": "Trả về `list[list[int]]` các tọa độ `[r, c]` thỏa mãn.",
    "examplesInline": [
      "heights = [[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]] → [[0, 4], [1, 3], [1, 4], [2, 2], [3, 0], [3, 1], [4, 0]]"
    ],
    "constraints": [
      "1 ≤ m, n ≤ 200"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/pacific-atlantic-water-flow/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `pacific_atlantic`.",
    "hints": [
      "Loang ngược (BFS/DFS đi lên các ô cao hơn hoặc bằng) từ biên Pacific và từ biên Atlantic, rồi lấy giao hai tập hợp."
    ],
    "starterPython": "def pacific_atlantic(heights):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def pacific_atlantic(heights):\n    m, n = len(heights), len(heights[0])\n    def reach(starts):\n        vis = set(starts)\n        stack = list(starts)\n        while stack:\n            r, c = stack.pop()\n            for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):\n                nr, nc = r + dr, c + dc\n                if 0 <= nr < m and 0 <= nc < n and (nr, nc) not in vis and heights[nr][nc] >= heights[r][c]:\n                    vis.add((nr, nc)); stack.append((nr, nc))\n        return vis\n    pac = reach([(0, c) for c in range(n)] + [(r, 0) for r in range(m)])\n    atl = reach([(m-1, c) for c in range(n)] + [(r, n-1) for r in range(m)])\n    return sorted([r, c] for r, c in (pac & atl))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "heights = [[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]]",
        "expectedOutput": "[[0, 4], [1, 3], [1, 4], [2, 2], [3, 0], [3, 1], [4, 0]]",
        "testCode": "__judge_out__ = repr(sorted(pacific_atlantic([[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]])))",
        "explanation": "7 ô nằm trên sống núi chảy được về cả 2 đại dương."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "heights = [[1]]",
        "expectedOutput": "[[0, 0]]",
        "testCode": "__judge_out__ = repr(sorted(pacific_atlantic([[1]])))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "heights = [[2,1],[1,2]]",
        "expectedOutput": "[[0, 0], [0, 1], [1, 0], [1, 1]]",
        "testCode": "__judge_out__ = repr(sorted(pacific_atlantic([[2,1],[1,2]])))"
      }
    ],
    "id": 29
  },
  {
    "code": "LC30",
    "topic": "Graph",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "num_islands",
    "title": "Number of Islands",
    "description": "Cho lưới ký tự 2D `grid` gồm `'1'` (đất liền) và `'0'` (nước). Hãy đếm tổng số hòn đảo (mỗi đảo gồm các ô `'1'` nối nhau theo 4 hướng ngang/dọc).\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/number-of-islands/",
    "inputFormat": "Hàm `num_islands(grid)` nhận `grid: list[list[str]]`.",
    "outputFormat": "Trả về số nguyên là số hòn đảo.",
    "examplesInline": [
      "grid 4x5 (1 đảo) → 1"
    ],
    "constraints": [
      "1 ≤ m, n ≤ 300"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/number-of-islands/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `num_islands`.",
    "hints": [
      "Duyệt từng ô; mỗi khi gặp `'1'` chưa thăm, tăng biến đếm và dùng BFS/DFS đánh dấu toàn bộ đảo đó."
    ],
    "starterPython": "def num_islands(grid):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def num_islands(grid):\n    m, n = len(grid), len(grid[0])\n    vis = [[False]*n for _ in range(m)]\n    cnt = 0\n    for r in range(m):\n        for c in range(n):\n            if grid[r][c] == '1' and not vis[r][c]:\n                cnt += 1\n                st = [(r, c)]; vis[r][c] = True\n                while st:\n                    x, y = st.pop()\n                    for dx, dy in ((1,0),(-1,0),(0,1),(0,-1)):\n                        nx, ny = x+dx, y+dy\n                        if 0 <= nx < m and 0 <= ny < n and grid[nx][ny] == '1' and not vis[nx][ny]:\n                            vis[nx][ny] = True; st.append((nx, ny))\n    return cnt\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "grid 4x5 (1 đảo)",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(num_islands([['1','1','1','1','0'],['1','1','0','1','0'],['1','1','0','0','0'],['0','0','0','0','0']]))",
        "explanation": "Tất cả ô '1' nối liền thành 1 hòn đảo."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "grid 4x5 (3 đảo)",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(num_islands([['1','1','0','0','0'],['1','1','0','0','0'],['0','0','1','0','0'],['0','0','0','1','1']]))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "grid toàn 0",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(num_islands([['0','0'],['0','0']]))"
      }
    ],
    "id": 30
  },
  {
    "code": "LC31",
    "topic": "Graph",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "longest_consecutive",
    "title": "Longest Consecutive Sequence",
    "description": "Cho mảng số nguyên chưa sắp xếp `nums`. Tìm độ dài của chuỗi các số nguyên liên tiếp dài nhất (ví dụ `[1, 2, 3, 4]` có độ dài `4`) với độ phức tạp trung bình `O(n)`.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/longest-consecutive-sequence/",
    "inputFormat": "Hàm `longest_consecutive(nums)` nhận `nums: list[int]`.",
    "outputFormat": "Trả về số nguyên là độ dài chuỗi liên tiếp dài nhất.",
    "examplesInline": [
      "longest_consecutive([100, 4, 200, 1, 3, 2]) → 4"
    ],
    "constraints": [
      "0 ≤ len(nums) ≤ 10^5"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/longest-consecutive-sequence/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `longest_consecutive`.",
    "hints": [
      "Đưa `nums` vào `set`. Chỉ bắt đầu đếm từ phần tử `x` mà `x - 1` không nằm trong `set`."
    ],
    "starterPython": "def longest_consecutive(nums):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def longest_consecutive(nums):\n    s = set(nums)\n    best = 0\n    for x in s:\n        if x - 1 not in s:\n            y = x\n            while y in s: y += 1\n            if y - x > best: best = y - x\n    return best\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "longest_consecutive([100, 4, 200, 1, 3, 2])",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(longest_consecutive([100, 4, 200, 1, 3, 2]))",
        "explanation": "Chuỗi liên tiếp dài nhất là 1, 2, 3, 4."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "longest_consecutive([0,3,7,2,5,8,4,6,0,1])",
        "expectedOutput": "9",
        "testCode": "__judge_out__ = repr(longest_consecutive([0,3,7,2,5,8,4,6,0,1]))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "longest_consecutive([])",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(longest_consecutive([]))"
      }
    ],
    "id": 31
  },
  {
    "code": "LC32",
    "topic": "Graph",
    "difficulty": "Khó",
    "judgeMode": "function",
    "functionName": "alien_order",
    "title": "Alien Dictionary (LeetCode Premium)",
    "description": "Cho danh sách các từ `words` đã được sắp xếp theo thứ tự từ điển của một bảng chữ cái người ngoài hành tinh. Hãy suy ra một thứ tự hợp lệ của các ký tự xuất hiện trong `words`. Nếu không tồn tại thứ tự hợp lệ (có mâu thuẫn/chu trình hoặc từ dài hơn đứng trước tiền tố của nó như `['abc', 'ab']`), trả về chuỗi rỗng `''`.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/alien-dictionary/",
    "inputFormat": "Hàm `alien_order(words)` nhận `words: list[str]`.",
    "outputFormat": "Trả về chuỗi thứ tự các chữ cái hợp lệ hoặc `''`.",
    "examplesInline": [
      "alien_order(['wrt','wrf','er','ett','rftt']) → 'wertf'"
    ],
    "constraints": [
      "1 ≤ len(words) ≤ 100"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/alien-dictionary/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `alien_order`.",
    "hints": [
      "So sánh từng cặp từ kề nhau ở vị trí khác nhau đầu tiên để tạo cạnh có hướng, sau đó chạy sắp xếp Topo."
    ],
    "starterPython": "def alien_order(words):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "from collections import deque\ndef alien_order(words):\n    adj = {c: set() for w in words for c in w}\n    indeg = {c: 0 for c in adj}\n    for i in range(len(words) - 1):\n        w1, w2 = words[i], words[i + 1]\n        if len(w1) > len(w2) and w1.startswith(w2): return ''\n        for a, b in zip(w1, w2):\n            if a != b:\n                if b not in adj[a]:\n                    adj[a].add(b); indeg[b] += 1\n                break\n    q = deque(sorted(c for c, d in indeg.items() if d == 0))\n    res = []\n    while q:\n        u = q.popleft(); res.append(u)\n        for v in sorted(adj[u]):\n            indeg[v] -= 1\n            if indeg[v] == 0: q.append(v)\n    return ''.join(res) if len(res) == len(indeg) else ''\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "alien_order(['wrt','wrf','er','ett','rftt'])",
        "expectedOutput": "'wertf'",
        "testCode": "__judge_out__ = repr(alien_order(['wrt','wrf','er','ett','rftt']))",
        "explanation": "Thứ tự suy ra: w→e→r→t→f."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "alien_order(['z','x','z'])",
        "expectedOutput": "''",
        "testCode": "__judge_out__ = repr(alien_order(['z','x','z']))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "alien_order(['abc','ab'])",
        "expectedOutput": "''",
        "testCode": "__judge_out__ = repr(alien_order(['abc','ab']))"
      }
    ],
    "id": 32
  },
  {
    "code": "LC33",
    "topic": "Graph",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "valid_tree",
    "title": "Graph Valid Tree (LeetCode Premium)",
    "description": "Cho `n` đỉnh đánh số `0..n-1` và danh sách các cạnh vô hướng `edges`. Kiểm tra xem đồ thị có tạo thành một **cây hợp lệ** (liên thông và không có chu trình) hay không.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/graph-valid-tree/",
    "inputFormat": "Hàm `valid_tree(n, edges)` nhận `n: int` và `edges: list[list[int]]`.",
    "outputFormat": "Trả về `bool` (`True` / `False`).",
    "examplesInline": [
      "valid_tree(5, [[0,1],[0,2],[0,3],[1,4]]) → True"
    ],
    "constraints": [
      "1 ≤ n ≤ 2000"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/graph-valid-tree/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `valid_tree`.",
    "hints": [
      "Một đồ thị `n` đỉnh là cây khi và chỉ khi có đúng `n - 1` cạnh và liên thông (kiểm tra bằng DSU hoặc DFS)."
    ],
    "starterPython": "def valid_tree(n, edges):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def valid_tree(n, edges):\n    if len(edges) != n - 1: return False\n    parent = list(range(n))\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]; x = parent[x]\n        return x\n    for u, v in edges:\n        ru, rv = find(u), find(v)\n        if ru == rv: return False\n        parent[ru] = rv\n    return True\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "valid_tree(5, [[0,1],[0,2],[0,3],[1,4]])",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(valid_tree(5, [[0,1],[0,2],[0,3],[1,4]]))",
        "explanation": "5 đỉnh, 4 cạnh, liên thông và không có chu trình."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "valid_tree(5, [[0,1],[1,2],[2,3],[1,3],[1,4]])",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(valid_tree(5, [[0,1],[1,2],[2,3],[1,3],[1,4]]))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "valid_tree(4, [[0,1],[2,3]])",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(valid_tree(4, [[0,1],[2,3]]))"
      }
    ],
    "id": 33
  },
  {
    "code": "LC34",
    "topic": "Graph",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "count_components",
    "title": "Number of Connected Components in an Undirected Graph (LeetCode Premium)",
    "description": "Cho đồ thị vô hướng gồm `n` đỉnh (`0..n-1`) và danh sách cạnh `edges`. Hãy đếm số thành phần liên thông của đồ thị.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/",
    "inputFormat": "Hàm `count_components(n, edges)` nhận `n: int` và `edges: list[list[int]]`.",
    "outputFormat": "Trả về số nguyên là số thành phần liên thông.",
    "examplesInline": [
      "count_components(5, [[0,1],[1,2],[3,4]]) → 2"
    ],
    "constraints": [
      "1 ≤ n ≤ 2000"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `count_components`.",
    "hints": [
      "Dùng Disjoint Set Union (DSU) hoặc DFS/BFS đếm số lần khởi chạy loang."
    ],
    "starterPython": "def count_components(n, edges):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def count_components(n, edges):\n    parent = list(range(n))\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]; x = parent[x]\n        return x\n    comp = n\n    for u, v in edges:\n        ru, rv = find(u), find(v)\n        if ru != rv:\n            parent[ru] = rv\n            comp -= 1\n    return comp\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "count_components(5, [[0,1],[1,2],[3,4]])",
        "expectedOutput": "2",
        "testCode": "__judge_out__ = repr(count_components(5, [[0,1],[1,2],[3,4]]))",
        "explanation": "Hai thành phần liên thông: {0,1,2} và {3,4}."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "count_components(5, [[0,1],[1,2],[2,3],[3,4]])",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(count_components(5, [[0,1],[1,2],[2,3],[3,4]]))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "count_components(4, [])",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(count_components(4, []))"
      }
    ],
    "id": 34
  },
  {
    "code": "LC35",
    "topic": "Interval",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "insert_interval",
    "title": "Insert Interval",
    "description": "Cho danh sách các khoảng không giao nhau `intervals` đã được sắp xếp tăng dần theo điểm đầu, và một khoảng mới `new_interval = [start, end]`. Hãy chèn `new_interval` vào và gộp tất cả các khoảng giao nhau để kết quả vẫn tăng dần và không chồng lấn.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/insert-interval/",
    "inputFormat": "Hàm `insert_interval(intervals, new_interval)` nhận `list[list[int]]` và `list[int]`.",
    "outputFormat": "Trả về `list[list[int]]` sau khi chèn và gộp.",
    "examplesInline": [
      "insert_interval([[1,3],[6,9]], [2,5]) → [[1, 5], [6, 9]]"
    ],
    "constraints": [
      "0 ≤ len(intervals) ≤ 10^4"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/insert-interval/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `insert_interval`.",
    "hints": [
      "Thêm các khoảng kết thúc trước `new_interval[0]`, gộp mọi khoảng giao nhau với `new_interval`, rồi thêm phần còn lại."
    ],
    "starterPython": "def insert_interval(intervals, new_interval):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def insert_interval(intervals, new_interval):\n    res = []\n    s, e = new_interval\n    i, n = 0, len(intervals)\n    while i < n and intervals[i][1] < s:\n        res.append(intervals[i]); i += 1\n    while i < n and intervals[i][0] <= e:\n        s = min(s, intervals[i][0]); e = max(e, intervals[i][1]); i += 1\n    res.append([s, e])\n    res.extend(intervals[i:])\n    return res\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "insert_interval([[1,3],[6,9]], [2,5])",
        "expectedOutput": "[[1, 5], [6, 9]]",
        "testCode": "__judge_out__ = repr(insert_interval([[1,3],[6,9]], [2,5]))",
        "explanation": "[2,5] gộp với [1,3] thành [1,5]."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "insert_interval([[1,2],[3,5],[6,7],[8,10],[12,16]], [4,8])",
        "expectedOutput": "[[1, 2], [3, 10], [12, 16]]",
        "testCode": "__judge_out__ = repr(insert_interval([[1,2],[3,5],[6,7],[8,10],[12,16]], [4,8]))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "insert_interval([], [5,7])",
        "expectedOutput": "[[5, 7]]",
        "testCode": "__judge_out__ = repr(insert_interval([], [5,7]))"
      }
    ],
    "id": 35
  },
  {
    "code": "LC36",
    "topic": "Interval",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "merge_intervals",
    "title": "Merge Intervals",
    "description": "Cho danh sách các khoảng `intervals`, trong đó `intervals[i] = [start_i, end_i]`. Hãy gộp tất cả các khoảng giao nhau (kể cả chạm biên) và trả về danh sách các khoảng không giao nhau sắp xếp tăng dần.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/merge-intervals/",
    "inputFormat": "Hàm `merge_intervals(intervals)` nhận `list[list[int]]`.",
    "outputFormat": "Trả về `list[list[int]]` đã gộp.",
    "examplesInline": [
      "merge_intervals([[1,3],[2,6],[8,10],[15,18]]) → [[1, 6], [8, 10], [15, 18]]"
    ],
    "constraints": [
      "1 ≤ len(intervals) ≤ 10^4"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/merge-intervals/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `merge_intervals`.",
    "hints": [
      "Sắp xếp theo `start_i` tăng dần, sau đó duyệt và gộp vào phần tử cuối của `res` nếu `cur[0] <= res[-1][1]`."
    ],
    "starterPython": "def merge_intervals(intervals):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def merge_intervals(intervals):\n    intervals.sort()\n    res = [list(intervals[0])]\n    for s, e in intervals[1:]:\n        if s <= res[-1][1]: res[-1][1] = max(res[-1][1], e)\n        else: res.append([s, e])\n    return res\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "merge_intervals([[1,3],[2,6],[8,10],[15,18]])",
        "expectedOutput": "[[1, 6], [8, 10], [15, 18]]",
        "testCode": "__judge_out__ = repr(merge_intervals([[1,3],[2,6],[8,10],[15,18]]))",
        "explanation": "[1,3] và [2,6] gộp thành [1,6]."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "merge_intervals([[1,4],[4,5]])",
        "expectedOutput": "[[1, 5]]",
        "testCode": "__judge_out__ = repr(merge_intervals([[1,4],[4,5]]))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "merge_intervals([[5,7],[1,2]])",
        "expectedOutput": "[[1, 2], [5, 7]]",
        "testCode": "__judge_out__ = repr(merge_intervals([[5,7],[1,2]]))"
      }
    ],
    "id": 36
  },
  {
    "code": "LC37",
    "topic": "Interval",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "erase_overlap_intervals",
    "title": "Non-overlapping Intervals",
    "description": "Cho danh sách các khoảng `intervals`. Tìm **số lượng khoảng ít nhất cần loại bỏ** để các khoảng còn lại không chồng lấn nhau (chú ý hai khoảng chạm biên như `[1, 2]` và `[2, 3]` được coi là không chồng lấn).\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/non-overlapping-intervals/",
    "inputFormat": "Hàm `erase_overlap_intervals(intervals)` nhận `list[list[int]]`.",
    "outputFormat": "Trả về số nguyên là số khoảng tối thiểu phải xóa.",
    "examplesInline": [
      "erase_overlap_intervals([[1,2],[2,3],[3,4],[1,3]]) → 1"
    ],
    "constraints": [
      "1 ≤ len(intervals) ≤ 10^5"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/non-overlapping-intervals/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `erase_overlap_intervals`.",
    "hints": [
      "Tham lam: sắp xếp theo điểm kết thúc `end` tăng dần và giữ lại nhiều khoảng không giao nhau nhất có thể."
    ],
    "starterPython": "def erase_overlap_intervals(intervals):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def erase_overlap_intervals(intervals):\n    intervals.sort(key=lambda x: x[1])\n    end = float('-inf')\n    removed = 0\n    for s, e in intervals:\n        if s >= end: end = e\n        else: removed += 1\n    return removed\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "erase_overlap_intervals([[1,2],[2,3],[3,4],[1,3]])",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(erase_overlap_intervals([[1,2],[2,3],[3,4],[1,3]]))",
        "explanation": "Chỉ cần xóa [1,3]."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "erase_overlap_intervals([[1,2],[1,2],[1,2]])",
        "expectedOutput": "2",
        "testCode": "__judge_out__ = repr(erase_overlap_intervals([[1,2],[1,2],[1,2]]))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "erase_overlap_intervals([[1,2],[2,3]])",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(erase_overlap_intervals([[1,2],[2,3]]))"
      }
    ],
    "id": 37
  },
  {
    "code": "LC38",
    "topic": "Interval",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "can_attend_meetings",
    "title": "Meeting Rooms (LeetCode Premium)",
    "description": "Cho danh sách các khoảng thời gian họp `intervals = [[start_i, end_i], ...]`. Kiểm tra xem một người có thể tham dự **tất cả** các cuộc họp mà không bị trùng giờ hay không.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/meeting-rooms/",
    "inputFormat": "Hàm `can_attend_meetings(intervals)` nhận `list[list[int]]`.",
    "outputFormat": "Trả về `bool` (`True` / `False`).",
    "examplesInline": [
      "can_attend_meetings([[0,30],[5,10],[15,20]]) → False"
    ],
    "constraints": [
      "0 ≤ len(intervals) ≤ 10^4"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/meeting-rooms/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `can_attend_meetings`.",
    "hints": [
      "Sắp xếp theo `start` tăng dần, kiểm tra xem có cặp kề nhau nào thỏa `intervals[i][0] < intervals[i-1][1]` không."
    ],
    "starterPython": "def can_attend_meetings(intervals):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def can_attend_meetings(intervals):\n    intervals.sort()\n    for i in range(1, len(intervals)):\n        if intervals[i][0] < intervals[i - 1][1]:\n            return False\n    return True\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "can_attend_meetings([[0,30],[5,10],[15,20]])",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(can_attend_meetings([[0,30],[5,10],[15,20]]))",
        "explanation": "[0,30] trùng với [5,10] và [15,20]."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "can_attend_meetings([[7,10],[2,4]])",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(can_attend_meetings([[7,10],[2,4]]))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "can_attend_meetings([[1,5],[5,8]])",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(can_attend_meetings([[1,5],[5,8]]))"
      }
    ],
    "id": 38
  },
  {
    "code": "LC39",
    "topic": "Interval",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "min_meeting_rooms",
    "title": "Meeting Rooms II (LeetCode Premium)",
    "description": "Cho danh sách thời gian họp `intervals = [[start_i, end_i], ...]`. Tìm **số phòng họp ít nhất** cần thiết để tổ chức toàn bộ các cuộc họp.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/meeting-rooms-ii/",
    "inputFormat": "Hàm `min_meeting_rooms(intervals)` nhận `list[list[int]]`.",
    "outputFormat": "Trả về số nguyên là số phòng tối thiểu.",
    "examplesInline": [
      "min_meeting_rooms([[0,30],[5,10],[15,20]]) → 2"
    ],
    "constraints": [
      "0 ≤ len(intervals) ≤ 10^4"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/meeting-rooms-ii/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `min_meeting_rooms`.",
    "hints": [
      "Dùng min-heap lưu thời điểm kết thúc của các phòng đang họp, hoặc quét sự kiện `(start, +1)` và `(end, -1)`."
    ],
    "starterPython": "def min_meeting_rooms(intervals):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "import heapq\ndef min_meeting_rooms(intervals):\n    if not intervals: return 0\n    intervals.sort()\n    heap = []\n    for s, e in intervals:\n        if heap and heap[0] <= s:\n            heapq.heappop(heap)\n        heapq.heappush(heap, e)\n    return len(heap)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "min_meeting_rooms([[0,30],[5,10],[15,20]])",
        "expectedOutput": "2",
        "testCode": "__judge_out__ = repr(min_meeting_rooms([[0,30],[5,10],[15,20]]))",
        "explanation": "Cần tối thiểu 2 phòng: [0,30] một phòng, [5,10] và [15,20] dùng chung phòng thứ hai."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "min_meeting_rooms([[7,10],[2,4]])",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(min_meeting_rooms([[7,10],[2,4]]))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "min_meeting_rooms([])",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(min_meeting_rooms([]))"
      }
    ],
    "id": 39
  },
  {
    "code": "LC40",
    "topic": "Linked List",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "reverse_list",
    "title": "Reverse Linked List",
    "description": "Cho con trỏ đầu `head` của một danh sách liên kết đơn (`ListNode(val, next)`). Hãy đảo ngược danh sách liên kết và trả về nút đầu mới.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/reverse-linked-list/",
    "inputFormat": "Hàm `reverse_list(head)` nhận `head: ListNode | None`.",
    "outputFormat": "Trả về `ListNode | None` là nút đầu danh sách đã đảo ngược.",
    "examplesInline": [
      "head = [1, 2, 3, 4, 5] → [5, 4, 3, 2, 1]"
    ],
    "constraints": [
      "0 ≤ số nút ≤ 5000"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/reverse-linked-list/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `reverse_list`.",
    "hints": [
      "Dùng 3 con trỏ `prev = None`, `cur = head`, lặp đổi chiều `cur.next = prev`."
    ],
    "starterPython": "class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\ndef reverse_list(head):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\ndef reverse_list(head):\n    prev, cur = None, head\n    while cur:\n        nxt = cur.next; cur.next = prev; prev = cur; cur = nxt\n    return prev\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "head = [1, 2, 3, 4, 5]",
        "expectedOutput": "[5, 4, 3, 2, 1]",
        "testCode": "def _to_ll(arr):\n    d = ListNode(0); c = d\n    for x in arr: c.next = ListNode(x); c = c.next\n    return d.next\ndef _from_ll(h):\n    res = []\n    while h: res.append(h.val); h = h.next\n    return res\n__judge_out__ = repr(_from_ll(reverse_list(_to_ll([1,2,3,4,5]))))",
        "explanation": "Đảo ngược [1,2,3,4,5] thành [5,4,3,2,1]."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "head = [1, 2]",
        "expectedOutput": "[2, 1]",
        "testCode": "def _to_ll(arr):\n    d = ListNode(0); c = d\n    for x in arr: c.next = ListNode(x); c = c.next\n    return d.next\ndef _from_ll(h):\n    res = []\n    while h: res.append(h.val); h = h.next\n    return res\n__judge_out__ = repr(_from_ll(reverse_list(_to_ll([1,2]))))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "head = []",
        "expectedOutput": "[]",
        "testCode": "def _to_ll(arr):\n    d = ListNode(0); c = d\n    for x in arr: c.next = ListNode(x); c = c.next\n    return d.next\ndef _from_ll(h):\n    res = []\n    while h: res.append(h.val); h = h.next\n    return res\n__judge_out__ = repr(_from_ll(reverse_list(_to_ll([]))))"
      }
    ],
    "id": 40
  },
  {
    "code": "LC41",
    "topic": "Linked List",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "has_cycle",
    "title": "Linked List Cycle",
    "description": "Cho nút đầu `head` của một danh sách liên kết đơn. Kiểm tra xem danh sách liên kết có chứa **chu trình (cycle)** hay không (tức có nút nào mà đi theo `.next` quay lại chính nó).\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/linked-list-cycle/",
    "inputFormat": "Hàm `has_cycle(head)` nhận `head: ListNode | None`.",
    "outputFormat": "Trả về `bool` (`True` nếu có chu trình, ngược lại `False`).",
    "examplesInline": [
      "head = [3, 2, 0, -4], pos = 1 → True"
    ],
    "constraints": [
      "0 ≤ số nút ≤ 10^4"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/linked-list-cycle/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `has_cycle`.",
    "hints": [
      "Thuật toán Floyd (rùa và thỏ): `slow = slow.next`, `fast = fast.next.next`; nếu gặp nhau thì có chu trình."
    ],
    "starterPython": "class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\ndef has_cycle(head):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\ndef has_cycle(head):\n    slow = fast = head\n    while fast and fast.next:\n        slow = slow.next; fast = fast.next.next\n        if slow is fast: return True\n    return False\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "head = [3, 2, 0, -4], pos = 1",
        "expectedOutput": "True",
        "testCode": "ns = [ListNode(x) for x in [3,2,0,-4]]\nfor i in range(3): ns[i].next = ns[i+1]\nns[3].next = ns[1]\n__judge_out__ = repr(has_cycle(ns[0]))",
        "explanation": "Nút cuối trỏ về nút chỉ số 1 tạo thành chu trình."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "head = [1, 2], pos = -1",
        "expectedOutput": "False",
        "testCode": "ns = [ListNode(1), ListNode(2)]; ns[0].next = ns[1]\n__judge_out__ = repr(has_cycle(ns[0]))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "head = None",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(has_cycle(None))"
      }
    ],
    "id": 41
  },
  {
    "code": "LC42",
    "topic": "Linked List",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "merge_two_lists",
    "title": "Merge Two Sorted Lists",
    "description": "Cho hai danh sách liên kết đơn đã sắp xếp tăng dần `list1` và `list2`. Hãy gộp chúng thành một danh sách liên kết tăng dần duy nhất và trả về nút đầu.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/merge-two-sorted-lists/",
    "inputFormat": "Hàm `merge_two_lists(list1, list2)` nhận hai `ListNode | None`.",
    "outputFormat": "Trả về `ListNode | None` là nút đầu danh sách đã gộp.",
    "examplesInline": [
      "list1 = [1,2,4], list2 = [1,3,4] → [1, 1, 2, 3, 4, 4]"
    ],
    "constraints": [
      "0 ≤ số nút mỗi danh sách ≤ 50"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/merge-two-sorted-lists/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `merge_two_lists`.",
    "hints": [
      "Dùng nút giả `dummy = ListNode(0)` và con trỏ `tail`, lần lượt nối nút nhỏ hơn của `list1` hoặc `list2`."
    ],
    "starterPython": "class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\ndef merge_two_lists(list1, list2):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\ndef merge_two_lists(list1, list2):\n    dummy = ListNode(0); tail = dummy\n    while list1 and list2:\n        if list1.val <= list2.val: tail.next = list1; list1 = list1.next\n        else: tail.next = list2; list2 = list2.next\n        tail = tail.next\n    tail.next = list1 or list2\n    return dummy.next\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "list1 = [1,2,4], list2 = [1,3,4]",
        "expectedOutput": "[1, 1, 2, 3, 4, 4]",
        "testCode": "def _to_ll(arr):\n    d = ListNode(0); c = d\n    for x in arr: c.next = ListNode(x); c = c.next\n    return d.next\ndef _from_ll(h):\n    res = []\n    while h: res.append(h.val); h = h.next\n    return res\n__judge_out__ = repr(_from_ll(merge_two_lists(_to_ll([1,2,4]), _to_ll([1,3,4]))))",
        "explanation": "Gộp hai danh sách tăng dần thành [1,1,2,3,4,4]."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "list1 = [], list2 = []",
        "expectedOutput": "[]",
        "testCode": "def _to_ll(arr):\n    d = ListNode(0); c = d\n    for x in arr: c.next = ListNode(x); c = c.next\n    return d.next\ndef _from_ll(h):\n    res = []\n    while h: res.append(h.val); h = h.next\n    return res\n__judge_out__ = repr(_from_ll(merge_two_lists(None, None)))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "list1 = [], list2 = [0]",
        "expectedOutput": "[0]",
        "testCode": "def _to_ll(arr):\n    d = ListNode(0); c = d\n    for x in arr: c.next = ListNode(x); c = c.next\n    return d.next\ndef _from_ll(h):\n    res = []\n    while h: res.append(h.val); h = h.next\n    return res\n__judge_out__ = repr(_from_ll(merge_two_lists(None, _to_ll([0]))))"
      }
    ],
    "id": 42
  },
  {
    "code": "LC43",
    "topic": "Linked List",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "remove_nth_from_end",
    "title": "Remove Nth Node From End of List",
    "description": "Cho nút đầu `head` của danh sách liên kết đơn và số nguyên `n`. Hãy xóa **nút thứ `n` tính từ cuối danh sách** và trả về nút đầu mới.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/remove-nth-node-from-end-of-list/",
    "inputFormat": "Hàm `remove_nth_from_end(head, n)` nhận `ListNode` và `n: int`.",
    "outputFormat": "Trả về `ListNode | None` sau khi xóa.",
    "examplesInline": [
      "head = [1,2,3,4,5], n = 2 → [1, 2, 3, 5]"
    ],
    "constraints": [
      "1 ≤ n ≤ số nút ≤ 30"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/remove-nth-node-from-end-of-list/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `remove_nth_from_end`.",
    "hints": [
      "Dùng hai con trỏ cách nhau `n` bước cùng nút giả `dummy` trước `head` để xóa trong đúng 1 lượt duyệt."
    ],
    "starterPython": "class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\ndef remove_nth_from_end(head, n):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\ndef remove_nth_from_end(head, n):\n    dummy = ListNode(0, head)\n    fast = slow = dummy\n    for _ in range(n + 1): fast = fast.next\n    while fast: fast = fast.next; slow = slow.next\n    slow.next = slow.next.next\n    return dummy.next\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "head = [1,2,3,4,5], n = 2",
        "expectedOutput": "[1, 2, 3, 5]",
        "testCode": "def _to_ll(arr):\n    d = ListNode(0); c = d\n    for x in arr: c.next = ListNode(x); c = c.next\n    return d.next\ndef _from_ll(h):\n    res = []\n    while h: res.append(h.val); h = h.next\n    return res\n__judge_out__ = repr(_from_ll(remove_nth_from_end(_to_ll([1,2,3,4,5]), 2)))",
        "explanation": "Xóa nút thứ 2 từ cuối (giá trị 4)."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "head = [1], n = 1",
        "expectedOutput": "[]",
        "testCode": "def _to_ll(arr):\n    d = ListNode(0); c = d\n    for x in arr: c.next = ListNode(x); c = c.next\n    return d.next\ndef _from_ll(h):\n    res = []\n    while h: res.append(h.val); h = h.next\n    return res\n__judge_out__ = repr(_from_ll(remove_nth_from_end(_to_ll([1]), 1)))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "head = [1,2], n = 1",
        "expectedOutput": "[1]",
        "testCode": "def _to_ll(arr):\n    d = ListNode(0); c = d\n    for x in arr: c.next = ListNode(x); c = c.next\n    return d.next\ndef _from_ll(h):\n    res = []\n    while h: res.append(h.val); h = h.next\n    return res\n__judge_out__ = repr(_from_ll(remove_nth_from_end(_to_ll([1,2]), 1)))"
      }
    ],
    "id": 43
  },
  {
    "code": "LC44",
    "topic": "Linked List",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "reorder_list",
    "title": "Reorder List",
    "description": "Cho danh sách liên kết `L0 → L1 → … → Ln-1 → Ln`. Hãy sắp xếp lại tại chỗ (in-place) thành `L0 → Ln → L1 → Ln-1 → L2 → Ln-2 → …` (không thay đổi giá trị `.val`, chỉ đổi liên kết `.next`, trả về `head`).\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/reorder-list/",
    "inputFormat": "Hàm `reorder_list(head)` nhận `ListNode | None` và biến đổi tại chỗ.",
    "outputFormat": "Trả về `head` sau khi sắp xếp lại.",
    "examplesInline": [
      "head = [1,2,3,4] → [1, 4, 2, 3]"
    ],
    "constraints": [
      "1 ≤ số nút ≤ 5 * 10^4"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/reorder-list/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `reorder_list`.",
    "hints": [
      "3 bước: (1) Tìm giữa bằng rùa-thỏ, (2) Đảo ngược nửa sau, (3) Trộn xen kẽ hai nửa."
    ],
    "starterPython": "class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\ndef reorder_list(head):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\ndef reorder_list(head):\n    if not head or not head.next: return head\n    slow = fast = head\n    while fast.next and fast.next.next:\n        slow = slow.next; fast = fast.next.next\n    prev, cur = None, slow.next\n    slow.next = None\n    while cur:\n        nxt = cur.next; cur.next = prev; prev = cur; cur = nxt\n    first, second = head, prev\n    while second:\n        t1, t2 = first.next, second.next\n        first.next = second; second.next = t1\n        first, second = t1, t2\n    return head\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "head = [1,2,3,4]",
        "expectedOutput": "[1, 4, 2, 3]",
        "testCode": "def _to_ll(arr):\n    d = ListNode(0); c = d\n    for x in arr: c.next = ListNode(x); c = c.next\n    return d.next\ndef _from_ll(h):\n    res = []\n    while h: res.append(h.val); h = h.next\n    return res\nh = _to_ll([1,2,3,4]); reorder_list(h); __judge_out__ = repr(_from_ll(h))",
        "explanation": "Sắp lại thành 1→4→2→3."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "head = [1,2,3,4,5]",
        "expectedOutput": "[1, 5, 2, 4, 3]",
        "testCode": "def _to_ll(arr):\n    d = ListNode(0); c = d\n    for x in arr: c.next = ListNode(x); c = c.next\n    return d.next\ndef _from_ll(h):\n    res = []\n    while h: res.append(h.val); h = h.next\n    return res\nh = _to_ll([1,2,3,4,5]); reorder_list(h); __judge_out__ = repr(_from_ll(h))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "head = [1]",
        "expectedOutput": "[1]",
        "testCode": "def _to_ll(arr):\n    d = ListNode(0); c = d\n    for x in arr: c.next = ListNode(x); c = c.next\n    return d.next\ndef _from_ll(h):\n    res = []\n    while h: res.append(h.val); h = h.next\n    return res\nh = _to_ll([1]); reorder_list(h); __judge_out__ = repr(_from_ll(h))"
      }
    ],
    "id": 44
  },
  {
    "code": "LC45",
    "topic": "Matrix",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "set_zeroes",
    "title": "Set Matrix Zeroes",
    "description": "Cho ma trận số nguyên `matrix` kích thước `m × n`. Nếu một phần tử bằng `0`, hãy đặt toàn bộ **hàng và cột** chứa phần tử đó về `0` (trả về ma trận sau biến đổi).\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/set-matrix-zeroes/",
    "inputFormat": "Hàm `set_zeroes(matrix)` nhận `list[list[int]]`.",
    "outputFormat": "Trả về `list[list[int]]` sau khi biến đổi.",
    "examplesInline": [
      "matrix = [[1,1,1],[1,0,1],[1,1,1]] → [[1, 0, 1], [0, 0, 0], [1, 0, 1]]"
    ],
    "constraints": [
      "1 ≤ m, n ≤ 200"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/set-matrix-zeroes/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `set_zeroes`.",
    "hints": [
      "Ghi lại tập hợp các hàng và cột chứa số `0` (hoặc dùng hàng 0, cột 0 làm mảng đánh dấu O(1) bộ nhớ)."
    ],
    "starterPython": "def set_zeroes(matrix):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def set_zeroes(matrix):\n    m, n = len(matrix), len(matrix[0])\n    rows = {r for r in range(m) for c in range(n) if matrix[r][c] == 0}\n    cols = {c for r in range(m) for c in range(n) if matrix[r][c] == 0}\n    for r in range(m):\n        for c in range(n):\n            if r in rows or c in cols: matrix[r][c] = 0\n    return matrix\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "matrix = [[1,1,1],[1,0,1],[1,1,1]]",
        "expectedOutput": "[[1, 0, 1], [0, 0, 0], [1, 0, 1]]",
        "testCode": "__judge_out__ = repr(set_zeroes([[1,1,1],[1,0,1],[1,1,1]]))",
        "explanation": "Hàng 1 và cột 1 được gán về 0."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "matrix = [[0,1,2,0],[3,4,5,2],[1,3,1,5]]",
        "expectedOutput": "[[0, 0, 0, 0], [0, 4, 5, 0], [0, 3, 1, 0]]",
        "testCode": "__judge_out__ = repr(set_zeroes([[0,1,2,0],[3,4,5,2],[1,3,1,5]]))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "matrix = [[1,2],[3,4]]",
        "expectedOutput": "[[1, 2], [3, 4]]",
        "testCode": "__judge_out__ = repr(set_zeroes([[1,2],[3,4]]))"
      }
    ],
    "id": 45
  },
  {
    "code": "LC46",
    "topic": "Matrix",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "spiral_order",
    "title": "Spiral Matrix",
    "description": "Cho ma trận `matrix` kích thước `m × n`. Hãy trả về danh sách tất cả các phần tử của ma trận theo thứ tự duyệt **xoáy ốc** theo chiều kim đồng hồ từ ngoài vào trong.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/spiral-matrix/",
    "inputFormat": "Hàm `spiral_order(matrix)` nhận `list[list[int]]`.",
    "outputFormat": "Trả về `list[int]` theo thứ tự xoáy ốc.",
    "examplesInline": [
      "matrix = [[1,2,3],[4,5,6],[7,8,9]] → [1, 2, 3, 6, 9, 8, 7, 4, 5]"
    ],
    "constraints": [
      "1 ≤ m, n ≤ 10"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/spiral-matrix/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `spiral_order`.",
    "hints": [
      "Duy trì 4 biên `top, bottom, left, right` và thu hẹp dần sau mỗi cạnh."
    ],
    "starterPython": "def spiral_order(matrix):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def spiral_order(matrix):\n    res = []\n    top, bot, left, right = 0, len(matrix)-1, 0, len(matrix[0])-1\n    while top <= bot and left <= right:\n        for c in range(left, right+1): res.append(matrix[top][c])\n        top += 1\n        for r in range(top, bot+1): res.append(matrix[r][right])\n        right -= 1\n        if top <= bot:\n            for c in range(right, left-1, -1): res.append(matrix[bot][c])\n            bot -= 1\n        if left <= right:\n            for r in range(bot, top-1, -1): res.append(matrix[r][left])\n            left += 1\n    return res\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "matrix = [[1,2,3],[4,5,6],[7,8,9]]",
        "expectedOutput": "[1, 2, 3, 6, 9, 8, 7, 4, 5]",
        "testCode": "__judge_out__ = repr(spiral_order([[1,2,3],[4,5,6],[7,8,9]]))",
        "explanation": "Duyệt theo chiều kim đồng hồ từ ngoài vào trong."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "matrix = [[1,2,3,4],[5,6,7,8],[9,10,11,12]]",
        "expectedOutput": "[1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]",
        "testCode": "__judge_out__ = repr(spiral_order([[1,2,3,4],[5,6,7,8],[9,10,11,12]]))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "matrix = [[7]]",
        "expectedOutput": "[7]",
        "testCode": "__judge_out__ = repr(spiral_order([[7]]))"
      }
    ],
    "id": 46
  },
  {
    "code": "LC47",
    "topic": "Matrix",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "rotate_image",
    "title": "Rotate Image",
    "description": "Cho ma trận vuông `matrix` kích thước `n × n` biểu diễn một bức ảnh. Hãy xoay ma trận **90 độ theo chiều kim đồng hồ** tại chỗ (in-place) và trả về ma trận đó.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/rotate-image/",
    "inputFormat": "Hàm `rotate_image(matrix)` nhận `list[list[int]]` kích thước `n × n`.",
    "outputFormat": "Trả về `list[list[int]]` sau khi xoay 90°.",
    "examplesInline": [
      "matrix = [[1,2,3],[4,5,6],[7,8,9]] → [[7, 4, 1], [8, 5, 2], [9, 6, 3]]"
    ],
    "constraints": [
      "1 ≤ n ≤ 20"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/rotate-image/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `rotate_image`.",
    "hints": [
      "Hai bước đơn giản: chuyển vị ma trận (`matrix[i][j] <-> matrix[j][i]`) rồi đảo ngược từng hàng."
    ],
    "starterPython": "def rotate_image(matrix):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def rotate_image(matrix):\n    n = len(matrix)\n    for i in range(n):\n        for j in range(i + 1, n):\n            matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]\n    for row in matrix:\n        row.reverse()\n    return matrix\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "matrix = [[1,2,3],[4,5,6],[7,8,9]]",
        "expectedOutput": "[[7, 4, 1], [8, 5, 2], [9, 6, 3]]",
        "testCode": "__judge_out__ = repr(rotate_image([[1,2,3],[4,5,6],[7,8,9]]))",
        "explanation": "Xoay 90 độ theo chiều kim đồng hồ."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "matrix = [[5,1,9,11],[2,4,8,10],[13,3,6,7],[15,14,12,16]]",
        "expectedOutput": "[[15, 13, 2, 5], [14, 3, 4, 1], [12, 6, 8, 9], [16, 7, 10, 11]]",
        "testCode": "__judge_out__ = repr(rotate_image([[5,1,9,11],[2,4,8,10],[13,3,6,7],[15,14,12,16]]))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "matrix = [[1]]",
        "expectedOutput": "[[1]]",
        "testCode": "__judge_out__ = repr(rotate_image([[1]]))"
      }
    ],
    "id": 47
  },
  {
    "code": "LC48",
    "topic": "Matrix",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "exist_word",
    "title": "Word Search",
    "description": "Cho lưới chữ cái `board` kích thước `m × n` và chuỗi `word`. Trả về `True` nếu `word` có thể được tạo thành bằng cách đi qua các ô kề nhau (ngang/dọc), mỗi ô **không được dùng quá một lần** trong cùng một từ.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/word-search/",
    "inputFormat": "Hàm `exist_word(board, word)` nhận `list[list[str]]` và `str`.",
    "outputFormat": "Trả về `bool` (`True` / `False`).",
    "examplesInline": [
      "board, 'ABCCED' → True"
    ],
    "constraints": [
      "1 ≤ m, n ≤ 6",
      "1 ≤ len(word) ≤ 15"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/word-search/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `exist_word`.",
    "hints": [
      "Dùng quay lui DFS từ mọi ô khớp `word[0]`, tạm đánh dấu ô đã đi qua rồi khôi phục sau khi quay lui."
    ],
    "starterPython": "def exist_word(board, word):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def exist_word(board, word):\n    m, n = len(board), len(board[0])\n    def dfs(r, c, i):\n        if i == len(word): return True\n        if not (0 <= r < m and 0 <= c < n) or board[r][c] != word[i]: return False\n        tmp, board[r][c] = board[r][c], '#'\n        ok = dfs(r+1,c,i+1) or dfs(r-1,c,i+1) or dfs(r,c+1,i+1) or dfs(r,c-1,i+1)\n        board[r][c] = tmp\n        return ok\n    return any(dfs(r, c, 0) for r in range(m) for c in range(n))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "board, 'ABCCED'",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(exist_word([['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], 'ABCCED'))",
        "explanation": "Đi theo đường A→B→C→C→E→D."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "board, 'SEE'",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(exist_word([['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], 'SEE'))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "board, 'ABCB'",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(exist_word([['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], 'ABCB'))"
      }
    ],
    "id": 48
  },
  {
    "code": "LC49",
    "topic": "String",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "length_of_longest_substring",
    "title": "Longest Substring Without Repeating Characters",
    "description": "Cho chuỗi `s`. Tìm độ dài của **chuỗi con liên tiếp dài nhất** không chứa bất kỳ ký tự nào bị lặp lại.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/longest-substring-without-repeating-characters/",
    "inputFormat": "Hàm `length_of_longest_substring(s)` nhận `s: str`.",
    "outputFormat": "Trả về số nguyên là độ dài lớn nhất.",
    "examplesInline": [
      "length_of_longest_substring('abcabcbb') → 3"
    ],
    "constraints": [
      "0 ≤ len(s) ≤ 5 * 10^4"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/longest-substring-without-repeating-characters/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `length_of_longest_substring`.",
    "hints": [
      "Cửa sổ trượt (sliding window) kết hợp dict `last_pos` lưu vị trí xuất hiện gần nhất của từng ký tự."
    ],
    "starterPython": "def length_of_longest_substring(s):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def length_of_longest_substring(s):\n    last = {}\n    l = best = 0\n    for r, ch in enumerate(s):\n        if ch in last and last[ch] >= l: l = last[ch] + 1\n        last[ch] = r\n        if r - l + 1 > best: best = r - l + 1\n    return best\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "length_of_longest_substring('abcabcbb')",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(length_of_longest_substring('abcabcbb'))",
        "explanation": "Chuỗi con dài nhất là 'abc' (độ dài 3)."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "length_of_longest_substring('bbbbb')",
        "expectedOutput": "1",
        "testCode": "__judge_out__ = repr(length_of_longest_substring('bbbbb'))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "length_of_longest_substring('pwwkew')",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(length_of_longest_substring('pwwkew'))"
      }
    ],
    "id": 49
  },
  {
    "code": "LC50",
    "topic": "String",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "character_replacement",
    "title": "Longest Repeating Character Replacement",
    "description": "Cho chuỗi `s` chỉ gồm chữ cái in hoa `A–Z` và số nguyên `k`. Bạn được phép thay đổi tối đa `k` ký tự bất kỳ trong chuỗi thành chữ cái khác. Tìm độ dài chuỗi con liên tiếp dài nhất chỉ gồm **một loại ký tự giống nhau** sau khi thay đổi.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/longest-repeating-character-replacement/",
    "inputFormat": "Hàm `character_replacement(s, k)` nhận `s: str` và `k: int`.",
    "outputFormat": "Trả về độ dài lớn nhất.",
    "examplesInline": [
      "character_replacement('ABAB', 2) → 4"
    ],
    "constraints": [
      "1 ≤ len(s) ≤ 10^5",
      "0 ≤ k ≤ len(s)"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/longest-repeating-character-replacement/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `character_replacement`.",
    "hints": [
      "Cửa sổ trượt `[l..r]` hợp lệ khi `(r - l + 1) - max_freq <= k`."
    ],
    "starterPython": "def character_replacement(s, k):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def character_replacement(s, k):\n    cnt = {}\n    l = maxf = best = 0\n    for r, ch in enumerate(s):\n        cnt[ch] = cnt.get(ch, 0) + 1\n        if cnt[ch] > maxf: maxf = cnt[ch]\n        while (r - l + 1) - maxf > k:\n            cnt[s[l]] -= 1; l += 1\n        if r - l + 1 > best: best = r - l + 1\n    return best\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "character_replacement('ABAB', 2)",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(character_replacement('ABAB', 2))",
        "explanation": "Thay 2 chữ A thành B (hoặc ngược lại) được chuỗi dài 4."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "character_replacement('AABABBA', 1)",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(character_replacement('AABABBA', 1))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "character_replacement('AAAA', 0)",
        "expectedOutput": "4",
        "testCode": "__judge_out__ = repr(character_replacement('AAAA', 0))"
      }
    ],
    "id": 50
  },
  {
    "code": "LC51",
    "topic": "String",
    "difficulty": "Khó",
    "judgeMode": "function",
    "functionName": "min_window",
    "title": "Minimum Window Substring",
    "description": "Cho hai chuỗi `s` và `t`. Tìm **chuỗi con liên tiếp ngắn nhất** của `s` sao cho nó chứa đầy đủ mọi ký tự của `t` (tính cả số lần lặp). Nếu không tồn tại, trả về `''`.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/minimum-window-substring/",
    "inputFormat": "Hàm `min_window(s, t)` nhận hai chuỗi `s, t`.",
    "outputFormat": "Trả về chuỗi con ngắn nhất hoặc `''`.",
    "examplesInline": [
      "min_window('ADOBECODEBANC', 'ABC') → 'BANC'"
    ],
    "constraints": [
      "1 ≤ len(s), len(t) ≤ 10^5"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/minimum-window-substring/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `min_window`.",
    "hints": [
      "Cửa sổ trượt mở rộng con trỏ phải `r` đến khi đủ ký tự của `t`, sau đó co con trỏ trái `l` để tối ưu độ dài."
    ],
    "starterPython": "def min_window(s, t):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "from collections import Counter\ndef min_window(s, t):\n    if not t or not s: return ''\n    need = Counter(t)\n    missing = len(t)\n    l = best_l = 0; best_len = float('inf')\n    for r, ch in enumerate(s):\n        if need[ch] > 0: missing -= 1\n        need[ch] -= 1\n        while missing == 0:\n            if r - l + 1 < best_len:\n                best_len = r - l + 1; best_l = l\n            need[s[l]] += 1\n            if need[s[l]] > 0: missing += 1\n            l += 1\n    return '' if best_len == float('inf') else s[best_l:best_l + best_len]\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "min_window('ADOBECODEBANC', 'ABC')",
        "expectedOutput": "'BANC'",
        "testCode": "__judge_out__ = repr(min_window('ADOBECODEBANC', 'ABC'))",
        "explanation": "'BANC' là cửa sổ ngắn nhất chứa đủ A, B, C."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "min_window('a', 'a')",
        "expectedOutput": "'a'",
        "testCode": "__judge_out__ = repr(min_window('a', 'a'))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "min_window('a', 'aa')",
        "expectedOutput": "''",
        "testCode": "__judge_out__ = repr(min_window('a', 'aa'))"
      }
    ],
    "id": 51
  },
  {
    "code": "LC52",
    "topic": "String",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "is_anagram",
    "title": "Valid Anagram",
    "description": "Cho hai chuỗi `s` và `t`. Trả về `True` nếu `t` là một **hoán vị chữ cái (anagram)** của `s`, ngược lại `False`.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/valid-anagram/",
    "inputFormat": "Hàm `is_anagram(s, t)` nhận hai chuỗi `s, t`.",
    "outputFormat": "Trả về `bool` (`True` / `False`).",
    "examplesInline": [
      "is_anagram('anagram', 'nagaram') → True"
    ],
    "constraints": [
      "1 ≤ len(s), len(t) ≤ 5 * 10^4"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/valid-anagram/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `is_anagram`.",
    "hints": [
      "So sánh `Counter(s) == Counter(t)` trong O(n)."
    ],
    "starterPython": "def is_anagram(s, t):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "from collections import Counter\ndef is_anagram(s, t):\n    return Counter(s) == Counter(t)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "is_anagram('anagram', 'nagaram')",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(is_anagram('anagram', 'nagaram'))",
        "explanation": "Hai chuỗi có cùng tần suất chữ cái."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "is_anagram('rat', 'car')",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(is_anagram('rat', 'car'))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "is_anagram('a', 'ab')",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(is_anagram('a', 'ab'))"
      }
    ],
    "id": 52
  },
  {
    "code": "LC53",
    "topic": "String",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "group_anagrams",
    "title": "Group Anagrams",
    "description": "Cho danh sách các chuỗi `strs`. Hãy gom các chuỗi là **anagram** của nhau vào cùng một nhóm và trả về danh sách các nhóm đó.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/group-anagrams/",
    "inputFormat": "Hàm `group_anagrams(strs)` nhận `list[str]`.",
    "outputFormat": "Trả về `list[list[str]]` (thứ tự các nhóm và phần tử trong nhóm không quan trọng).",
    "examplesInline": [
      "group_anagrams(['eat','tea','tan','ate','nat','bat']) → [['ate', 'eat', 'tea'], ['bat'], ['nat', 'tan']]"
    ],
    "constraints": [
      "1 ≤ len(strs) ≤ 10^4"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/group-anagrams/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `group_anagrams`.",
    "hints": [
      "Dùng từ điển với khóa là `''.join(sorted(w))` để gom nhóm."
    ],
    "starterPython": "def group_anagrams(strs):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "from collections import defaultdict\ndef group_anagrams(strs):\n    g = defaultdict(list)\n    for w in strs: g[''.join(sorted(w))].append(w)\n    return list(g.values())\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "group_anagrams(['eat','tea','tan','ate','nat','bat'])",
        "expectedOutput": "[['ate', 'eat', 'tea'], ['bat'], ['nat', 'tan']]",
        "testCode": "__judge_out__ = repr(sorted(sorted(g) for g in group_anagrams(['eat','tea','tan','ate','nat','bat'])))",
        "explanation": "Gom thành 3 nhóm anagram."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "group_anagrams([''])",
        "expectedOutput": "[['']]",
        "testCode": "__judge_out__ = repr(group_anagrams(['']))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "group_anagrams(['a'])",
        "expectedOutput": "[['a']]",
        "testCode": "__judge_out__ = repr(group_anagrams(['a']))"
      }
    ],
    "id": 53
  },
  {
    "code": "LC54",
    "topic": "String",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "is_valid_parentheses",
    "title": "Valid Parentheses",
    "description": "Cho chuỗi `s` chỉ gồm các ký tự ngoặc `'('`, `')'`, `'{'`, `'}'`, `'['`, `']'`. Kiểm tra xem chuỗi ngoặc có đóng mở đúng thứ tự và khớp loại hay không.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/valid-parentheses/",
    "inputFormat": "Hàm `is_valid_parentheses(s)` nhận `s: str`.",
    "outputFormat": "Trả về `bool` (`True` / `False`).",
    "examplesInline": [
      "is_valid_parentheses('()[]{}') → True"
    ],
    "constraints": [
      "1 ≤ len(s) ≤ 10^4"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/valid-parentheses/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `is_valid_parentheses`.",
    "hints": [
      "Dùng ngăn xếp (stack): gặp ngoặc mở thì đẩy vào, gặp ngoặc đóng thì kiểm tra đỉnh stack có khớp không."
    ],
    "starterPython": "def is_valid_parentheses(s):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def is_valid_parentheses(s):\n    mp = {')': '(', '}': '{', ']': '['}\n    st = []\n    for ch in s:\n        if ch in mp:\n            if not st or st.pop() != mp[ch]: return False\n        else: st.append(ch)\n    return not st\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "is_valid_parentheses('()[]{}')",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(is_valid_parentheses('()[]{}'))",
        "explanation": "Mọi cặp ngoặc đều đóng mở hợp lệ."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "is_valid_parentheses('(]')",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(is_valid_parentheses('(]'))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "is_valid_parentheses('([{}])')",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(is_valid_parentheses('([{}])'))"
      }
    ],
    "id": 54
  },
  {
    "code": "LC55",
    "topic": "String",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "is_palindrome",
    "title": "Valid Palindrome",
    "description": "Một chuỗi được gọi là đối xứng (palindrome) nếu sau khi chuyển tất cả chữ hoa thành chữ thường và **bỏ qua mọi ký tự không phải chữ cái hoặc chữ số** (`isalnum()`), đọc xuôi và đọc ngược là giống hệt nhau.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/valid-palindrome/",
    "inputFormat": "Hàm `is_palindrome(s)` nhận `s: str`.",
    "outputFormat": "Trả về `bool` (`True` / `False`).",
    "examplesInline": [
      "is_palindrome('A man, a plan, a canal: Panama') → True"
    ],
    "constraints": [
      "1 ≤ len(s) ≤ 2 * 10^5"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/valid-palindrome/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `is_palindrome`.",
    "hints": [
      "Lọc `clean = [c.lower() for c in s if c.isalnum()]` và kiểm tra `clean == clean[::-1]`."
    ],
    "starterPython": "def is_palindrome(s):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def is_palindrome(s):\n    c = [ch.lower() for ch in s if ch.isalnum()]\n    return c == c[::-1]\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "is_palindrome('A man, a plan, a canal: Panama')",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(is_palindrome('A man, a plan, a canal: Panama'))",
        "explanation": "Sau khi lọc còn 'amanaplanacanalpanama' là chuỗi đối xứng."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "is_palindrome('race a car')",
        "expectedOutput": "False",
        "testCode": "__judge_out__ = repr(is_palindrome('race a car'))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "is_palindrome(' ')",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(is_palindrome(' '))"
      }
    ],
    "id": 55
  },
  {
    "code": "LC56",
    "topic": "String",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "longest_palindrome",
    "title": "Longest Palindromic Substring",
    "description": "Cho chuỗi `s`. Hãy tìm **chuỗi con đối xứng liên tiếp dài nhất** trong `s` (nếu có nhiều chuỗi cùng độ dài lớn nhất, trả về chuỗi xuất hiện sớm nhất).\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/longest-palindromic-substring/",
    "inputFormat": "Hàm `longest_palindrome(s)` nhận `s: str`.",
    "outputFormat": "Trả về chuỗi con đối xứng dài nhất.",
    "examplesInline": [
      "longest_palindrome('babad') → True"
    ],
    "constraints": [
      "1 ≤ len(s) ≤ 1000"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/longest-palindromic-substring/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `longest_palindrome`.",
    "hints": [
      "Mở rộng từ tâm (expand around center) cho cả tâm lẻ `(i, i)` và tâm chẵn `(i, i+1)`."
    ],
    "starterPython": "def longest_palindrome(s):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def longest_palindrome(s):\n    n = len(s)\n    best = ''\n    def exp(l, r):\n        while l >= 0 and r < n and s[l] == s[r]: l -= 1; r += 1\n        return s[l+1:r]\n    for i in range(n):\n        for cand in (exp(i, i), exp(i, i+1)):\n            if len(cand) > len(best): best = cand\n    return best\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "longest_palindrome('babad')",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(longest_palindrome('babad') in ('bab', 'aba'))",
        "explanation": "'bab' hoặc 'aba' đều có độ dài lớn nhất là 3."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "longest_palindrome('cbbd')",
        "expectedOutput": "'bb'",
        "testCode": "__judge_out__ = repr(longest_palindrome('cbbd'))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "longest_palindrome('racecar')",
        "expectedOutput": "'racecar'",
        "testCode": "__judge_out__ = repr(longest_palindrome('racecar'))"
      }
    ],
    "id": 56
  },
  {
    "code": "LC57",
    "topic": "String",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "count_substrings",
    "title": "Palindromic Substrings",
    "description": "Cho chuỗi `s`. Hãy đếm **tổng số chuỗi con liên tiếp đối xứng** trong `s` (các chuỗi con ở vị trí bắt đầu/kết thúc khác nhau được tính là khác nhau dù nội dung giống nhau).\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/palindromic-substrings/",
    "inputFormat": "Hàm `count_substrings(s)` nhận `s: str`.",
    "outputFormat": "Trả về số nguyên là số chuỗi con đối xứng.",
    "examplesInline": [
      "count_substrings('abc') → 3"
    ],
    "constraints": [
      "1 ≤ len(s) ≤ 1000"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/palindromic-substrings/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `count_substrings`.",
    "hints": [
      "Mở rộng từ mọi tâm lẻ `(i, i)` và tâm chẵn `(i, i+1)` rồi cộng dồn số lần khớp."
    ],
    "starterPython": "def count_substrings(s):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def count_substrings(s):\n    n = len(s); ans = 0\n    for i in range(n):\n        for l, r in ((i, i), (i, i+1)):\n            while l >= 0 and r < n and s[l] == s[r]:\n                ans += 1; l -= 1; r += 1\n    return ans\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "count_substrings('abc')",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(count_substrings('abc'))",
        "explanation": "3 chuỗi con: 'a', 'b', 'c'."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "count_substrings('aaa')",
        "expectedOutput": "6",
        "testCode": "__judge_out__ = repr(count_substrings('aaa'))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "count_substrings('abba')",
        "expectedOutput": "6",
        "testCode": "__judge_out__ = repr(count_substrings('abba'))"
      }
    ],
    "id": 57
  },
  {
    "code": "LC58",
    "topic": "String",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "encode_strings",
    "title": "Encode and Decode Strings (LeetCode Premium)",
    "description": "Thiết kế hai hàm `encode_strings(strs)` (mã hóa danh sách chuỗi thành một chuỗi duy nhất) và `decode_strings(s)` (giải mã chuỗi đó về đúng danh sách chuỗi ban đầu). Các chuỗi có thể chứa bất kỳ ký tự ASCII nào (kể cả `#`, `:`, dấu cách hoặc chuỗi rỗng).\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/encode-and-decode-strings/",
    "inputFormat": "Hai hàm `encode_strings(strs: list[str]) -> str` và `decode_strings(s: str) -> list[str]`.",
    "outputFormat": "`decode_strings(encode_strings(strs))` phải trả về đúng `strs` ban đầu.",
    "examplesInline": [
      "['lint', 'code', 'love', 'you'] → ['lint', 'code', 'love', 'you']"
    ],
    "constraints": [
      "0 ≤ len(strs) ≤ 200"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/encode-and-decode-strings/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `encode_strings`.",
    "hints": [
      "Dùng tiền tố độ dài `f'{len(w)}#{w}'` để không bị nhầm với ký tự phân cách bên trong chuỗi."
    ],
    "starterPython": "def encode_strings(strs):\n    pass\n\ndef decode_strings(s):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def encode_strings(strs):\n    return ''.join(f'{len(w)}#{w}' for w in strs)\n\ndef decode_strings(s):\n    res, i = [], 0\n    while i < len(s):\n        j = s.index('#', i)\n        ln = int(s[i:j])\n        res.append(s[j+1:j+1+ln])\n        i = j + 1 + ln\n    return res\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "['lint', 'code', 'love', 'you']",
        "expectedOutput": "['lint', 'code', 'love', 'you']",
        "testCode": "__judge_out__ = repr(decode_strings(encode_strings(['lint','code','love','you'])))",
        "explanation": "Mã hóa và giải mã khôi phục chính xác danh sách."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "['a#b', '', '12#34']",
        "expectedOutput": "['a#b', '', '12#34']",
        "testCode": "__judge_out__ = repr(decode_strings(encode_strings(['a#b', '', '12#34'])))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "[]",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(decode_strings(encode_strings([])))"
      }
    ],
    "id": 58
  },
  {
    "code": "LC59",
    "topic": "Tree",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "max_depth",
    "title": "Maximum Depth of Binary Tree",
    "description": "Cho nút gốc `root` của cây nhị phân (`TreeNode(val, left, right)`). Tìm **chiều sâu lớn nhất** (số nút trên đường đi dài nhất từ gốc tới lá).\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/maximum-depth-of-binary-tree/",
    "inputFormat": "Hàm `max_depth(root)` nhận `TreeNode | None`.",
    "outputFormat": "Trả về số nguyên là chiều sâu tối đa.",
    "examplesInline": [
      "root = [3, 9, 20, None, None, 15, 7] → 3"
    ],
    "constraints": [
      "0 ≤ số nút ≤ 10^4"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/maximum-depth-of-binary-tree/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `max_depth`.",
    "hints": [
      "Đệ quy: `0` nếu `root is None`, ngược lại `1 + max(max_depth(root.left), max_depth(root.right))`."
    ],
    "starterPython": "class TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\ndef max_depth(root):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "class TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\ndef max_depth(root):\n    if not root: return 0\n    return 1 + max(max_depth(root.left), max_depth(root.right))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "root = [3, 9, 20, None, None, 15, 7]",
        "expectedOutput": "3",
        "testCode": "def _to_tree(arr):\n    if not arr or arr[0] is None: return None\n    root = TreeNode(arr[0]); q = [root]; i = 1\n    while q and i < len(arr):\n        u = q.pop(0)\n        if i < len(arr) and arr[i] is not None: u.left = TreeNode(arr[i]); q.append(u.left)\n        i += 1\n        if i < len(arr) and arr[i] is not None: u.right = TreeNode(arr[i]); q.append(u.right)\n        i += 1\n    return root\ndef _from_tree(root):\n    if not root: return []\n    res, q = [], [root]\n    while q:\n        u = q.pop(0)\n        if u: res.append(u.val); q.append(u.left); q.append(u.right)\n        else: res.append(None)\n    while res and res[-1] is None: res.pop()\n    return res\n__judge_out__ = repr(max_depth(_to_tree([3,9,20,None,None,15,7])))",
        "explanation": "Đường dài nhất có 3 nút: 3→20→15."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "root = [1, None, 2]",
        "expectedOutput": "2",
        "testCode": "def _to_tree(arr):\n    if not arr or arr[0] is None: return None\n    root = TreeNode(arr[0]); q = [root]; i = 1\n    while q and i < len(arr):\n        u = q.pop(0)\n        if i < len(arr) and arr[i] is not None: u.left = TreeNode(arr[i]); q.append(u.left)\n        i += 1\n        if i < len(arr) and arr[i] is not None: u.right = TreeNode(arr[i]); q.append(u.right)\n        i += 1\n    return root\ndef _from_tree(root):\n    if not root: return []\n    res, q = [], [root]\n    while q:\n        u = q.pop(0)\n        if u: res.append(u.val); q.append(u.left); q.append(u.right)\n        else: res.append(None)\n    while res and res[-1] is None: res.pop()\n    return res\n__judge_out__ = repr(max_depth(_to_tree([1,None,2])))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "root = []",
        "expectedOutput": "0",
        "testCode": "def _to_tree(arr):\n    if not arr or arr[0] is None: return None\n    root = TreeNode(arr[0]); q = [root]; i = 1\n    while q and i < len(arr):\n        u = q.pop(0)\n        if i < len(arr) and arr[i] is not None: u.left = TreeNode(arr[i]); q.append(u.left)\n        i += 1\n        if i < len(arr) and arr[i] is not None: u.right = TreeNode(arr[i]); q.append(u.right)\n        i += 1\n    return root\ndef _from_tree(root):\n    if not root: return []\n    res, q = [], [root]\n    while q:\n        u = q.pop(0)\n        if u: res.append(u.val); q.append(u.left); q.append(u.right)\n        else: res.append(None)\n    while res and res[-1] is None: res.pop()\n    return res\n__judge_out__ = repr(max_depth(None))"
      }
    ],
    "id": 59
  },
  {
    "code": "LC60",
    "topic": "Tree",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "is_same_tree",
    "title": "Same Tree",
    "description": "Cho hai nút gốc `p` và `q` của hai cây nhị phân. Kiểm tra xem hai cây có **giống hệt nhau** cả về cấu trúc lẫn giá trị tại mọi nút hay không.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/same-tree/",
    "inputFormat": "Hàm `is_same_tree(p, q)` nhận hai `TreeNode | None`.",
    "outputFormat": "Trả về `bool` (`True` / `False`).",
    "examplesInline": [
      "p = [1,2,3], q = [1,2,3] → True"
    ],
    "constraints": [
      "0 ≤ số nút ≤ 100"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/same-tree/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `is_same_tree`.",
    "hints": [
      "So sánh đệ quy `p.val == q.val` cùng cây con trái và cây con phải."
    ],
    "starterPython": "class TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\ndef is_same_tree(p, q):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "class TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\ndef is_same_tree(p, q):\n    if not p and not q: return True\n    if not p or not q or p.val != q.val: return False\n    return is_same_tree(p.left, q.left) and is_same_tree(p.right, q.right)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "p = [1,2,3], q = [1,2,3]",
        "expectedOutput": "True",
        "testCode": "def _to_tree(arr):\n    if not arr or arr[0] is None: return None\n    root = TreeNode(arr[0]); q = [root]; i = 1\n    while q and i < len(arr):\n        u = q.pop(0)\n        if i < len(arr) and arr[i] is not None: u.left = TreeNode(arr[i]); q.append(u.left)\n        i += 1\n        if i < len(arr) and arr[i] is not None: u.right = TreeNode(arr[i]); q.append(u.right)\n        i += 1\n    return root\ndef _from_tree(root):\n    if not root: return []\n    res, q = [], [root]\n    while q:\n        u = q.pop(0)\n        if u: res.append(u.val); q.append(u.left); q.append(u.right)\n        else: res.append(None)\n    while res and res[-1] is None: res.pop()\n    return res\n__judge_out__ = repr(is_same_tree(_to_tree([1,2,3]), _to_tree([1,2,3])))",
        "explanation": "Hai cây giống hệt nhau."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "p = [1,2], q = [1,None,2]",
        "expectedOutput": "False",
        "testCode": "def _to_tree(arr):\n    if not arr or arr[0] is None: return None\n    root = TreeNode(arr[0]); q = [root]; i = 1\n    while q and i < len(arr):\n        u = q.pop(0)\n        if i < len(arr) and arr[i] is not None: u.left = TreeNode(arr[i]); q.append(u.left)\n        i += 1\n        if i < len(arr) and arr[i] is not None: u.right = TreeNode(arr[i]); q.append(u.right)\n        i += 1\n    return root\ndef _from_tree(root):\n    if not root: return []\n    res, q = [], [root]\n    while q:\n        u = q.pop(0)\n        if u: res.append(u.val); q.append(u.left); q.append(u.right)\n        else: res.append(None)\n    while res and res[-1] is None: res.pop()\n    return res\n__judge_out__ = repr(is_same_tree(_to_tree([1,2]), _to_tree([1,None,2])))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "p = [], q = []",
        "expectedOutput": "True",
        "testCode": "__judge_out__ = repr(is_same_tree(None, None))"
      }
    ],
    "id": 60
  },
  {
    "code": "LC61",
    "topic": "Tree",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "invert_tree",
    "title": "Invert Binary Tree",
    "description": "Cho nút gốc `root` của cây nhị phân. Hãy **lật đối xứng (invert)** cây (đổi chỗ nhánh trái và nhánh phải tại mọi nút) và trả về `root`.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/invert-binary-tree/",
    "inputFormat": "Hàm `invert_tree(root)` nhận `TreeNode | None`.",
    "outputFormat": "Trả về `TreeNode | None` của cây sau khi lật.",
    "examplesInline": [
      "root = [4,2,7,1,3,6,9] → [4, 7, 2, 9, 6, 3, 1]"
    ],
    "constraints": [
      "0 ≤ số nút ≤ 100"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/invert-binary-tree/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `invert_tree`.",
    "hints": [
      "Đệ quy đổi `root.left, root.right = invert_tree(root.right), invert_tree(root.left)`."
    ],
    "starterPython": "class TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\ndef invert_tree(root):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "class TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\ndef invert_tree(root):\n    if not root: return None\n    root.left, root.right = invert_tree(root.right), invert_tree(root.left)\n    return root\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "root = [4,2,7,1,3,6,9]",
        "expectedOutput": "[4, 7, 2, 9, 6, 3, 1]",
        "testCode": "def _to_tree(arr):\n    if not arr or arr[0] is None: return None\n    root = TreeNode(arr[0]); q = [root]; i = 1\n    while q and i < len(arr):\n        u = q.pop(0)\n        if i < len(arr) and arr[i] is not None: u.left = TreeNode(arr[i]); q.append(u.left)\n        i += 1\n        if i < len(arr) and arr[i] is not None: u.right = TreeNode(arr[i]); q.append(u.right)\n        i += 1\n    return root\ndef _from_tree(root):\n    if not root: return []\n    res, q = [], [root]\n    while q:\n        u = q.pop(0)\n        if u: res.append(u.val); q.append(u.left); q.append(u.right)\n        else: res.append(None)\n    while res and res[-1] is None: res.pop()\n    return res\n__judge_out__ = repr(_from_tree(invert_tree(_to_tree([4,2,7,1,3,6,9]))))",
        "explanation": "Các nhánh trái và phải được đảo đối xứng."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "root = [2,1,3]",
        "expectedOutput": "[2, 3, 1]",
        "testCode": "def _to_tree(arr):\n    if not arr or arr[0] is None: return None\n    root = TreeNode(arr[0]); q = [root]; i = 1\n    while q and i < len(arr):\n        u = q.pop(0)\n        if i < len(arr) and arr[i] is not None: u.left = TreeNode(arr[i]); q.append(u.left)\n        i += 1\n        if i < len(arr) and arr[i] is not None: u.right = TreeNode(arr[i]); q.append(u.right)\n        i += 1\n    return root\ndef _from_tree(root):\n    if not root: return []\n    res, q = [], [root]\n    while q:\n        u = q.pop(0)\n        if u: res.append(u.val); q.append(u.left); q.append(u.right)\n        else: res.append(None)\n    while res and res[-1] is None: res.pop()\n    return res\n__judge_out__ = repr(_from_tree(invert_tree(_to_tree([2,1,3]))))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "root = []",
        "expectedOutput": "[]",
        "testCode": "def _to_tree(arr):\n    if not arr or arr[0] is None: return None\n    root = TreeNode(arr[0]); q = [root]; i = 1\n    while q and i < len(arr):\n        u = q.pop(0)\n        if i < len(arr) and arr[i] is not None: u.left = TreeNode(arr[i]); q.append(u.left)\n        i += 1\n        if i < len(arr) and arr[i] is not None: u.right = TreeNode(arr[i]); q.append(u.right)\n        i += 1\n    return root\ndef _from_tree(root):\n    if not root: return []\n    res, q = [], [root]\n    while q:\n        u = q.pop(0)\n        if u: res.append(u.val); q.append(u.left); q.append(u.right)\n        else: res.append(None)\n    while res and res[-1] is None: res.pop()\n    return res\n__judge_out__ = repr(_from_tree(invert_tree(None)))"
      }
    ],
    "id": 61
  },
  {
    "code": "LC62",
    "topic": "Tree",
    "difficulty": "Khó",
    "judgeMode": "function",
    "functionName": "max_path_sum",
    "title": "Binary Tree Maximum Path Sum",
    "description": "Cho nút gốc `root` của cây nhị phân (giá trị nút có thể âm). Một đường đi (path) là dãy các nút liên kết không lặp lại (không nhất thiết đi qua gốc). Tìm **tổng đường đi lớn nhất** trên cây.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/binary-tree-maximum-path-sum/",
    "inputFormat": "Hàm `max_path_sum(root)` nhận `TreeNode`.",
    "outputFormat": "Trả về số nguyên là tổng đường đi lớn nhất.",
    "examplesInline": [
      "root = [-10,9,20,None,None,15,7] → 42"
    ],
    "constraints": [
      "1 ≤ số nút ≤ 3 * 10^4",
      "-1000 ≤ node.val ≤ 1000"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/binary-tree-maximum-path-sum/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `max_path_sum`.",
    "hints": [
      "DFS trả về nhánh tăng lớn nhất đi xuống `node.val + max(left_gain, right_gain)`, đồng thời cập nhật đáp án toàn cục với `node.val + left_gain + right_gain`."
    ],
    "starterPython": "class TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\ndef max_path_sum(root):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "class TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\ndef max_path_sum(root):\n    best = [float('-inf')]\n    def dfs(u):\n        if not u: return 0\n        lg = max(0, dfs(u.left))\n        rg = max(0, dfs(u.right))\n        best[0] = max(best[0], u.val + lg + rg)\n        return u.val + max(lg, rg)\n    dfs(root)\n    return best[0]\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "root = [-10,9,20,None,None,15,7]",
        "expectedOutput": "42",
        "testCode": "def _to_tree(arr):\n    if not arr or arr[0] is None: return None\n    root = TreeNode(arr[0]); q = [root]; i = 1\n    while q and i < len(arr):\n        u = q.pop(0)\n        if i < len(arr) and arr[i] is not None: u.left = TreeNode(arr[i]); q.append(u.left)\n        i += 1\n        if i < len(arr) and arr[i] is not None: u.right = TreeNode(arr[i]); q.append(u.right)\n        i += 1\n    return root\ndef _from_tree(root):\n    if not root: return []\n    res, q = [], [root]\n    while q:\n        u = q.pop(0)\n        if u: res.append(u.val); q.append(u.left); q.append(u.right)\n        else: res.append(None)\n    while res and res[-1] is None: res.pop()\n    return res\n__judge_out__ = repr(max_path_sum(_to_tree([-10,9,20,None,None,15,7])))",
        "explanation": "Đường đi 15→20→7 có tổng lớn nhất bằng 42."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "root = [1,2,3]",
        "expectedOutput": "6",
        "testCode": "def _to_tree(arr):\n    if not arr or arr[0] is None: return None\n    root = TreeNode(arr[0]); q = [root]; i = 1\n    while q and i < len(arr):\n        u = q.pop(0)\n        if i < len(arr) and arr[i] is not None: u.left = TreeNode(arr[i]); q.append(u.left)\n        i += 1\n        if i < len(arr) and arr[i] is not None: u.right = TreeNode(arr[i]); q.append(u.right)\n        i += 1\n    return root\ndef _from_tree(root):\n    if not root: return []\n    res, q = [], [root]\n    while q:\n        u = q.pop(0)\n        if u: res.append(u.val); q.append(u.left); q.append(u.right)\n        else: res.append(None)\n    while res and res[-1] is None: res.pop()\n    return res\n__judge_out__ = repr(max_path_sum(_to_tree([1,2,3])))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "root = [-3]",
        "expectedOutput": "-3",
        "testCode": "def _to_tree(arr):\n    if not arr or arr[0] is None: return None\n    root = TreeNode(arr[0]); q = [root]; i = 1\n    while q and i < len(arr):\n        u = q.pop(0)\n        if i < len(arr) and arr[i] is not None: u.left = TreeNode(arr[i]); q.append(u.left)\n        i += 1\n        if i < len(arr) and arr[i] is not None: u.right = TreeNode(arr[i]); q.append(u.right)\n        i += 1\n    return root\ndef _from_tree(root):\n    if not root: return []\n    res, q = [], [root]\n    while q:\n        u = q.pop(0)\n        if u: res.append(u.val); q.append(u.left); q.append(u.right)\n        else: res.append(None)\n    while res and res[-1] is None: res.pop()\n    return res\n__judge_out__ = repr(max_path_sum(_to_tree([-3])))"
      }
    ],
    "id": 62
  },
  {
    "code": "LC63",
    "topic": "Tree",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "level_order",
    "title": "Binary Tree Level Order Traversal",
    "description": "Cho nút gốc `root` của cây nhị phân. Trả về danh sách giá trị các nút theo **từng tầng (level order)** từ trên xuống dưới, từ trái sang phải.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/binary-tree-level-order-traversal/",
    "inputFormat": "Hàm `level_order(root)` nhận `TreeNode | None`.",
    "outputFormat": "Trả về `list[list[int]]`.",
    "examplesInline": [
      "root = [3,9,20,None,None,15,7] → [[3], [9, 20], [15, 7]]"
    ],
    "constraints": [
      "0 ≤ số nút ≤ 2000"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/binary-tree-level-order-traversal/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `level_order`.",
    "hints": [
      "Dùng BFS với hàng đợi `deque`, mỗi vòng xử lý đúng `len(q)` nút của tầng hiện tại."
    ],
    "starterPython": "class TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\ndef level_order(root):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "class TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\nfrom collections import deque\ndef level_order(root):\n    if not root: return []\n    res, q = [], deque([root])\n    while q:\n        lvl = []\n        for _ in range(len(q)):\n            u = q.popleft(); lvl.append(u.val)\n            if u.left: q.append(u.left)\n            if u.right: q.append(u.right)\n        res.append(lvl)\n    return res\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "root = [3,9,20,None,None,15,7]",
        "expectedOutput": "[[3], [9, 20], [15, 7]]",
        "testCode": "def _to_tree(arr):\n    if not arr or arr[0] is None: return None\n    root = TreeNode(arr[0]); q = [root]; i = 1\n    while q and i < len(arr):\n        u = q.pop(0)\n        if i < len(arr) and arr[i] is not None: u.left = TreeNode(arr[i]); q.append(u.left)\n        i += 1\n        if i < len(arr) and arr[i] is not None: u.right = TreeNode(arr[i]); q.append(u.right)\n        i += 1\n    return root\ndef _from_tree(root):\n    if not root: return []\n    res, q = [], [root]\n    while q:\n        u = q.pop(0)\n        if u: res.append(u.val); q.append(u.left); q.append(u.right)\n        else: res.append(None)\n    while res and res[-1] is None: res.pop()\n    return res\n__judge_out__ = repr(level_order(_to_tree([3,9,20,None,None,15,7])))",
        "explanation": "3 tầng: [3], [9,20], [15,7]."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "root = [1]",
        "expectedOutput": "[[1]]",
        "testCode": "def _to_tree(arr):\n    if not arr or arr[0] is None: return None\n    root = TreeNode(arr[0]); q = [root]; i = 1\n    while q and i < len(arr):\n        u = q.pop(0)\n        if i < len(arr) and arr[i] is not None: u.left = TreeNode(arr[i]); q.append(u.left)\n        i += 1\n        if i < len(arr) and arr[i] is not None: u.right = TreeNode(arr[i]); q.append(u.right)\n        i += 1\n    return root\ndef _from_tree(root):\n    if not root: return []\n    res, q = [], [root]\n    while q:\n        u = q.pop(0)\n        if u: res.append(u.val); q.append(u.left); q.append(u.right)\n        else: res.append(None)\n    while res and res[-1] is None: res.pop()\n    return res\n__judge_out__ = repr(level_order(_to_tree([1])))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "root = []",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(level_order(None))"
      }
    ],
    "id": 63
  },
  {
    "code": "LC64",
    "topic": "Tree",
    "difficulty": "Khó",
    "judgeMode": "function",
    "functionName": "Codec",
    "title": "Serialize and Deserialize Binary Tree",
    "description": "Thiết kế lớp `Codec` với hai phương thức `serialize(self, root) -> str` (chuyển cây nhị phân thành chuỗi) và `deserialize(self, data) -> TreeNode` (khôi phục lại chính xác cây nhị phân từ chuỗi đó).\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/serialize-and-deserialize-binary-tree/",
    "inputFormat": "Lớp `Codec` với `serialize(self, root)` và `deserialize(self, data)`.",
    "outputFormat": "`deserialize(serialize(root))` trả về cây có cấu trúc và giá trị giống hệt `root`.",
    "examplesInline": [
      "root = [1,2,3,None,None,4,5] → [1, 2, 3, None, None, 4, 5]"
    ],
    "constraints": [
      "0 ≤ số nút ≤ 10^4"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/serialize-and-deserialize-binary-tree/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `Codec`.",
    "hints": [
      "Duyệt tiền thứ tự (preorder) ghi `'#'` cho nút `None`, dùng iterator `iter(data.split(','))` để tái tạo cực gọn."
    ],
    "starterPython": "class TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\nclass Codec:\n    def serialize(self, root):\n        pass\n    def deserialize(self, data):\n        pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "class TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\nclass Codec:\n    def serialize(self, root):\n        out = []\n        def dfs(u):\n            if not u: out.append('#'); return\n            out.append(str(u.val)); dfs(u.left); dfs(u.right)\n        dfs(root)\n        return ','.join(out)\n    def deserialize(self, data):\n        it = iter(data.split(','))\n        def dfs():\n            v = next(it)\n            if v == '#': return None\n            u = TreeNode(int(v)); u.left = dfs(); u.right = dfs()\n            return u\n        return dfs()\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "root = [1,2,3,None,None,4,5]",
        "expectedOutput": "[1, 2, 3, None, None, 4, 5]",
        "testCode": "def _to_tree(arr):\n    if not arr or arr[0] is None: return None\n    root = TreeNode(arr[0]); q = [root]; i = 1\n    while q and i < len(arr):\n        u = q.pop(0)\n        if i < len(arr) and arr[i] is not None: u.left = TreeNode(arr[i]); q.append(u.left)\n        i += 1\n        if i < len(arr) and arr[i] is not None: u.right = TreeNode(arr[i]); q.append(u.right)\n        i += 1\n    return root\ndef _from_tree(root):\n    if not root: return []\n    res, q = [], [root]\n    while q:\n        u = q.pop(0)\n        if u: res.append(u.val); q.append(u.left); q.append(u.right)\n        else: res.append(None)\n    while res and res[-1] is None: res.pop()\n    return res\nc = Codec(); t = _to_tree([1,2,3,None,None,4,5]); __judge_out__ = repr(_from_tree(c.deserialize(c.serialize(t))))",
        "explanation": "Khôi phục nguyên vẹn cây gốc."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "root = []",
        "expectedOutput": "[]",
        "testCode": "def _to_tree(arr):\n    if not arr or arr[0] is None: return None\n    root = TreeNode(arr[0]); q = [root]; i = 1\n    while q and i < len(arr):\n        u = q.pop(0)\n        if i < len(arr) and arr[i] is not None: u.left = TreeNode(arr[i]); q.append(u.left)\n        i += 1\n        if i < len(arr) and arr[i] is not None: u.right = TreeNode(arr[i]); q.append(u.right)\n        i += 1\n    return root\ndef _from_tree(root):\n    if not root: return []\n    res, q = [], [root]\n    while q:\n        u = q.pop(0)\n        if u: res.append(u.val); q.append(u.left); q.append(u.right)\n        else: res.append(None)\n    while res and res[-1] is None: res.pop()\n    return res\nc = Codec(); __judge_out__ = repr(_from_tree(c.deserialize(c.serialize(None))))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "root = [-1,0,1]",
        "expectedOutput": "[-1, 0, 1]",
        "testCode": "def _to_tree(arr):\n    if not arr or arr[0] is None: return None\n    root = TreeNode(arr[0]); q = [root]; i = 1\n    while q and i < len(arr):\n        u = q.pop(0)\n        if i < len(arr) and arr[i] is not None: u.left = TreeNode(arr[i]); q.append(u.left)\n        i += 1\n        if i < len(arr) and arr[i] is not None: u.right = TreeNode(arr[i]); q.append(u.right)\n        i += 1\n    return root\ndef _from_tree(root):\n    if not root: return []\n    res, q = [], [root]\n    while q:\n        u = q.pop(0)\n        if u: res.append(u.val); q.append(u.left); q.append(u.right)\n        else: res.append(None)\n    while res and res[-1] is None: res.pop()\n    return res\nc = Codec(); t = _to_tree([-1,0,1]); __judge_out__ = repr(_from_tree(c.deserialize(c.serialize(t))))"
      }
    ],
    "id": 64
  },
  {
    "code": "LC65",
    "topic": "Tree",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "is_subtree",
    "title": "Subtree of Another Tree",
    "description": "Cho hai cây nhị phân `root` và `sub_root`. Trả về `True` nếu tồn tại một cây con của `root` có cấu trúc và giá trị **giống hệt** `sub_root`, ngược lại `False`.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/subtree-of-another-tree/",
    "inputFormat": "Hàm `is_subtree(root, sub_root)` nhận hai `TreeNode | None`.",
    "outputFormat": "Trả về `bool` (`True` / `False`).",
    "examplesInline": [
      "root=[3,4,5,1,2], sub=[4,1,2] → True"
    ],
    "constraints": [
      "1 ≤ số nút ≤ 2000"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/subtree-of-another-tree/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `is_subtree`.",
    "hints": [
      "Duyệt mọi nút của `root` và gọi hàm phụ `is_same(u, sub_root)`."
    ],
    "starterPython": "class TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\ndef is_subtree(root, sub_root):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "class TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\ndef is_subtree(root, sub_root):\n    def same(a, b):\n        if not a and not b: return True\n        if not a or not b or a.val != b.val: return False\n        return same(a.left, b.left) and same(a.right, b.right)\n    if not sub_root: return True\n    if not root: return False\n    return same(root, sub_root) or is_subtree(root.left, sub_root) or is_subtree(root.right, sub_root)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "root=[3,4,5,1,2], sub=[4,1,2]",
        "expectedOutput": "True",
        "testCode": "def _to_tree(arr):\n    if not arr or arr[0] is None: return None\n    root = TreeNode(arr[0]); q = [root]; i = 1\n    while q and i < len(arr):\n        u = q.pop(0)\n        if i < len(arr) and arr[i] is not None: u.left = TreeNode(arr[i]); q.append(u.left)\n        i += 1\n        if i < len(arr) and arr[i] is not None: u.right = TreeNode(arr[i]); q.append(u.right)\n        i += 1\n    return root\ndef _from_tree(root):\n    if not root: return []\n    res, q = [], [root]\n    while q:\n        u = q.pop(0)\n        if u: res.append(u.val); q.append(u.left); q.append(u.right)\n        else: res.append(None)\n    while res and res[-1] is None: res.pop()\n    return res\n__judge_out__ = repr(is_subtree(_to_tree([3,4,5,1,2]), _to_tree([4,1,2])))",
        "explanation": "Cây con gốc 4 khớp hoàn toàn."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "root=[3,4,5,1,2,None,None,None,None,0], sub=[4,1,2]",
        "expectedOutput": "False",
        "testCode": "def _to_tree(arr):\n    if not arr or arr[0] is None: return None\n    root = TreeNode(arr[0]); q = [root]; i = 1\n    while q and i < len(arr):\n        u = q.pop(0)\n        if i < len(arr) and arr[i] is not None: u.left = TreeNode(arr[i]); q.append(u.left)\n        i += 1\n        if i < len(arr) and arr[i] is not None: u.right = TreeNode(arr[i]); q.append(u.right)\n        i += 1\n    return root\ndef _from_tree(root):\n    if not root: return []\n    res, q = [], [root]\n    while q:\n        u = q.pop(0)\n        if u: res.append(u.val); q.append(u.left); q.append(u.right)\n        else: res.append(None)\n    while res and res[-1] is None: res.pop()\n    return res\n__judge_out__ = repr(is_subtree(_to_tree([3,4,5,1,2,None,None,None,None,0]), _to_tree([4,1,2])))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "root=[1,1], sub=[1]",
        "expectedOutput": "True",
        "testCode": "def _to_tree(arr):\n    if not arr or arr[0] is None: return None\n    root = TreeNode(arr[0]); q = [root]; i = 1\n    while q and i < len(arr):\n        u = q.pop(0)\n        if i < len(arr) and arr[i] is not None: u.left = TreeNode(arr[i]); q.append(u.left)\n        i += 1\n        if i < len(arr) and arr[i] is not None: u.right = TreeNode(arr[i]); q.append(u.right)\n        i += 1\n    return root\ndef _from_tree(root):\n    if not root: return []\n    res, q = [], [root]\n    while q:\n        u = q.pop(0)\n        if u: res.append(u.val); q.append(u.left); q.append(u.right)\n        else: res.append(None)\n    while res and res[-1] is None: res.pop()\n    return res\n__judge_out__ = repr(is_subtree(_to_tree([1,1]), _to_tree([1])))"
      }
    ],
    "id": 65
  },
  {
    "code": "LC66",
    "topic": "Tree",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "build_tree",
    "title": "Construct Binary Tree from Preorder and Inorder Traversal",
    "description": "Cho hai mảng số nguyên phân biệt `preorder` (duyệt tiền thứ tự) và `inorder` (duyệt trung thứ tự) của cùng một cây nhị phân. Hãy khôi phục lại cây nhị phân đó và trả về `root`.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/",
    "inputFormat": "Hàm `build_tree(preorder, inorder)` nhận hai `list[int]`.",
    "outputFormat": "Trả về `TreeNode | None`.",
    "examplesInline": [
      "preorder=[3,9,20,15,7], inorder=[9,3,15,20,7] → [3, 9, 20, None, None, 15, 7]"
    ],
    "constraints": [
      "1 ≤ len(preorder) ≤ 3000"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `build_tree`.",
    "hints": [
      "Phần tử đầu của `preorder` luôn là gốc; tra vị trí của gốc trong `inorder` (bằng dict) để tách nhánh trái và nhánh phải."
    ],
    "starterPython": "class TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\ndef build_tree(preorder, inorder):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "class TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\ndef build_tree(preorder, inorder):\n    idx = {v: i for i, v in enumerate(inorder)}\n    pos = [0]\n    def helper(l, r):\n        if l > r: return None\n        val = preorder[pos[0]]; pos[0] += 1\n        root = TreeNode(val)\n        m = idx[val]\n        root.left = helper(l, m - 1)\n        root.right = helper(m + 1, r)\n        return root\n    return helper(0, len(inorder) - 1)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "preorder=[3,9,20,15,7], inorder=[9,3,15,20,7]",
        "expectedOutput": "[3, 9, 20, None, None, 15, 7]",
        "testCode": "def _to_tree(arr):\n    if not arr or arr[0] is None: return None\n    root = TreeNode(arr[0]); q = [root]; i = 1\n    while q and i < len(arr):\n        u = q.pop(0)\n        if i < len(arr) and arr[i] is not None: u.left = TreeNode(arr[i]); q.append(u.left)\n        i += 1\n        if i < len(arr) and arr[i] is not None: u.right = TreeNode(arr[i]); q.append(u.right)\n        i += 1\n    return root\ndef _from_tree(root):\n    if not root: return []\n    res, q = [], [root]\n    while q:\n        u = q.pop(0)\n        if u: res.append(u.val); q.append(u.left); q.append(u.right)\n        else: res.append(None)\n    while res and res[-1] is None: res.pop()\n    return res\n__judge_out__ = repr(_from_tree(build_tree([3,9,20,15,7], [9,3,15,20,7])))",
        "explanation": "Dựng đúng cây gốc 3, trái 9, phải 20(15,7)."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "preorder=[-1], inorder=[-1]",
        "expectedOutput": "[-1]",
        "testCode": "def _to_tree(arr):\n    if not arr or arr[0] is None: return None\n    root = TreeNode(arr[0]); q = [root]; i = 1\n    while q and i < len(arr):\n        u = q.pop(0)\n        if i < len(arr) and arr[i] is not None: u.left = TreeNode(arr[i]); q.append(u.left)\n        i += 1\n        if i < len(arr) and arr[i] is not None: u.right = TreeNode(arr[i]); q.append(u.right)\n        i += 1\n    return root\ndef _from_tree(root):\n    if not root: return []\n    res, q = [], [root]\n    while q:\n        u = q.pop(0)\n        if u: res.append(u.val); q.append(u.left); q.append(u.right)\n        else: res.append(None)\n    while res and res[-1] is None: res.pop()\n    return res\n__judge_out__ = repr(_from_tree(build_tree([-1], [-1])))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "preorder=[1,2,3], inorder=[2,1,3]",
        "expectedOutput": "[1, 2, 3]",
        "testCode": "def _to_tree(arr):\n    if not arr or arr[0] is None: return None\n    root = TreeNode(arr[0]); q = [root]; i = 1\n    while q and i < len(arr):\n        u = q.pop(0)\n        if i < len(arr) and arr[i] is not None: u.left = TreeNode(arr[i]); q.append(u.left)\n        i += 1\n        if i < len(arr) and arr[i] is not None: u.right = TreeNode(arr[i]); q.append(u.right)\n        i += 1\n    return root\ndef _from_tree(root):\n    if not root: return []\n    res, q = [], [root]\n    while q:\n        u = q.pop(0)\n        if u: res.append(u.val); q.append(u.left); q.append(u.right)\n        else: res.append(None)\n    while res and res[-1] is None: res.pop()\n    return res\n__judge_out__ = repr(_from_tree(build_tree([1,2,3], [2,1,3])))"
      }
    ],
    "id": 66
  },
  {
    "code": "LC67",
    "topic": "Tree",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "is_valid_bst",
    "title": "Validate Binary Search Tree",
    "description": "Cho nút gốc `root` của cây nhị phân. Kiểm tra xem đó có phải là **cây tìm kiếm nhị phân (BST)** hợp lệ hay không (mọi nút bên trái đều nhỏ hơn nghiêm ngặt nút gốc, mọi nút bên phải đều lớn hơn nghiêm ngặt nút gốc).\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/validate-binary-search-tree/",
    "inputFormat": "Hàm `is_valid_bst(root)` nhận `TreeNode | None`.",
    "outputFormat": "Trả về `bool` (`True` / `False`).",
    "examplesInline": [
      "root = [2,1,3] → True"
    ],
    "constraints": [
      "1 ≤ số nút ≤ 10^4"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/validate-binary-search-tree/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `is_valid_bst`.",
    "hints": [
      "Truyền khoảng giới hạn `(low, high)` khi DFS: sang trái cập nhật `high = node.val`, sang phải cập nhật `low = node.val`."
    ],
    "starterPython": "class TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\ndef is_valid_bst(root):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "class TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\ndef is_valid_bst(root):\n    def dfs(u, lo, hi):\n        if not u: return True\n        if not (lo < u.val < hi): return False\n        return dfs(u.left, lo, u.val) and dfs(u.right, u.val, hi)\n    return dfs(root, float('-inf'), float('inf'))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "root = [2,1,3]",
        "expectedOutput": "True",
        "testCode": "def _to_tree(arr):\n    if not arr or arr[0] is None: return None\n    root = TreeNode(arr[0]); q = [root]; i = 1\n    while q and i < len(arr):\n        u = q.pop(0)\n        if i < len(arr) and arr[i] is not None: u.left = TreeNode(arr[i]); q.append(u.left)\n        i += 1\n        if i < len(arr) and arr[i] is not None: u.right = TreeNode(arr[i]); q.append(u.right)\n        i += 1\n    return root\ndef _from_tree(root):\n    if not root: return []\n    res, q = [], [root]\n    while q:\n        u = q.pop(0)\n        if u: res.append(u.val); q.append(u.left); q.append(u.right)\n        else: res.append(None)\n    while res and res[-1] is None: res.pop()\n    return res\n__judge_out__ = repr(is_valid_bst(_to_tree([2,1,3])))",
        "explanation": "1 < 2 < 3 là BST hợp lệ."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "root = [5,1,4,None,None,3,6]",
        "expectedOutput": "False",
        "testCode": "def _to_tree(arr):\n    if not arr or arr[0] is None: return None\n    root = TreeNode(arr[0]); q = [root]; i = 1\n    while q and i < len(arr):\n        u = q.pop(0)\n        if i < len(arr) and arr[i] is not None: u.left = TreeNode(arr[i]); q.append(u.left)\n        i += 1\n        if i < len(arr) and arr[i] is not None: u.right = TreeNode(arr[i]); q.append(u.right)\n        i += 1\n    return root\ndef _from_tree(root):\n    if not root: return []\n    res, q = [], [root]\n    while q:\n        u = q.pop(0)\n        if u: res.append(u.val); q.append(u.left); q.append(u.right)\n        else: res.append(None)\n    while res and res[-1] is None: res.pop()\n    return res\n__judge_out__ = repr(is_valid_bst(_to_tree([5,1,4,None,None,3,6])))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "root = [2,2,2]",
        "expectedOutput": "False",
        "testCode": "def _to_tree(arr):\n    if not arr or arr[0] is None: return None\n    root = TreeNode(arr[0]); q = [root]; i = 1\n    while q and i < len(arr):\n        u = q.pop(0)\n        if i < len(arr) and arr[i] is not None: u.left = TreeNode(arr[i]); q.append(u.left)\n        i += 1\n        if i < len(arr) and arr[i] is not None: u.right = TreeNode(arr[i]); q.append(u.right)\n        i += 1\n    return root\ndef _from_tree(root):\n    if not root: return []\n    res, q = [], [root]\n    while q:\n        u = q.pop(0)\n        if u: res.append(u.val); q.append(u.left); q.append(u.right)\n        else: res.append(None)\n    while res and res[-1] is None: res.pop()\n    return res\n__judge_out__ = repr(is_valid_bst(_to_tree([2,2,2])))"
      }
    ],
    "id": 67
  },
  {
    "code": "LC68",
    "topic": "Tree",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "kth_smallest",
    "title": "Kth Smallest Element in a BST",
    "description": "Cho cây tìm kiếm nhị phân `root` và số nguyên `k` (`1`-indexed). Tìm giá trị **nhỏ thứ `k`** trong cây.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/kth-smallest-element-in-a-bst/",
    "inputFormat": "Hàm `kth_smallest(root, k)` nhận `TreeNode` và `k: int`.",
    "outputFormat": "Trả về số nguyên là phần tử nhỏ thứ `k`.",
    "examplesInline": [
      "root=[3,1,4,None,2], k=1 → 1"
    ],
    "constraints": [
      "1 ≤ k ≤ số nút ≤ 10^4"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/kth-smallest-element-in-a-bst/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `kth_smallest`.",
    "hints": [
      "Duyệt trung thứ tự (Inorder: Trái → Gốc → Phải) trên BST luôn cho dãy tăng dần; dừng ngay ở nút thứ `k`."
    ],
    "starterPython": "class TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\ndef kth_smallest(root, k):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "class TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\ndef kth_smallest(root, k):\n    st = []; cur = root\n    while st or cur:\n        while cur: st.append(cur); cur = cur.left\n        cur = st.pop(); k -= 1\n        if k == 0: return cur.val\n        cur = cur.right\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "root=[3,1,4,None,2], k=1",
        "expectedOutput": "1",
        "testCode": "def _to_tree(arr):\n    if not arr or arr[0] is None: return None\n    root = TreeNode(arr[0]); q = [root]; i = 1\n    while q and i < len(arr):\n        u = q.pop(0)\n        if i < len(arr) and arr[i] is not None: u.left = TreeNode(arr[i]); q.append(u.left)\n        i += 1\n        if i < len(arr) and arr[i] is not None: u.right = TreeNode(arr[i]); q.append(u.right)\n        i += 1\n    return root\ndef _from_tree(root):\n    if not root: return []\n    res, q = [], [root]\n    while q:\n        u = q.pop(0)\n        if u: res.append(u.val); q.append(u.left); q.append(u.right)\n        else: res.append(None)\n    while res and res[-1] is None: res.pop()\n    return res\n__judge_out__ = repr(kth_smallest(_to_tree([3,1,4,None,2]), 1))",
        "explanation": "Dãy inorder: [1,2,3,4], phần tử thứ 1 là 1."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "root=[5,3,6,2,4,None,None,1], k=3",
        "expectedOutput": "3",
        "testCode": "def _to_tree(arr):\n    if not arr or arr[0] is None: return None\n    root = TreeNode(arr[0]); q = [root]; i = 1\n    while q and i < len(arr):\n        u = q.pop(0)\n        if i < len(arr) and arr[i] is not None: u.left = TreeNode(arr[i]); q.append(u.left)\n        i += 1\n        if i < len(arr) and arr[i] is not None: u.right = TreeNode(arr[i]); q.append(u.right)\n        i += 1\n    return root\ndef _from_tree(root):\n    if not root: return []\n    res, q = [], [root]\n    while q:\n        u = q.pop(0)\n        if u: res.append(u.val); q.append(u.left); q.append(u.right)\n        else: res.append(None)\n    while res and res[-1] is None: res.pop()\n    return res\n__judge_out__ = repr(kth_smallest(_to_tree([5,3,6,2,4,None,None,1]), 3))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "root=[2,1,3], k=3",
        "expectedOutput": "3",
        "testCode": "def _to_tree(arr):\n    if not arr or arr[0] is None: return None\n    root = TreeNode(arr[0]); q = [root]; i = 1\n    while q and i < len(arr):\n        u = q.pop(0)\n        if i < len(arr) and arr[i] is not None: u.left = TreeNode(arr[i]); q.append(u.left)\n        i += 1\n        if i < len(arr) and arr[i] is not None: u.right = TreeNode(arr[i]); q.append(u.right)\n        i += 1\n    return root\ndef _from_tree(root):\n    if not root: return []\n    res, q = [], [root]\n    while q:\n        u = q.pop(0)\n        if u: res.append(u.val); q.append(u.left); q.append(u.right)\n        else: res.append(None)\n    while res and res[-1] is None: res.pop()\n    return res\n__judge_out__ = repr(kth_smallest(_to_tree([2,1,3]), 3))"
      }
    ],
    "id": 68
  },
  {
    "code": "LC69",
    "topic": "Tree",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "lowest_common_ancestor",
    "title": "Lowest Common Ancestor of a BST",
    "description": "Cho cây tìm kiếm nhị phân `root` (các giá trị đôi một khác nhau) và hai giá trị `p_val`, `q_val` có mặt trong cây. Tìm **giá trị của tổ tiên chung gần nhất (LCA)** của hai nút đó.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/",
    "inputFormat": "Hàm `lowest_common_ancestor(root, p_val, q_val)` nhận `TreeNode`, `int`, `int`.",
    "outputFormat": "Trả về số nguyên là giá trị nút LCA.",
    "examplesInline": [
      "root=[6,2,8,0,4,7,9,None,None,3,5], p=2, q=8 → 6"
    ],
    "constraints": [
      "2 ≤ số nút ≤ 10^5"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `lowest_common_ancestor`.",
    "hints": [
      "Nếu cả `p_val, q_val < cur.val` thì đi sang trái; nếu cả hai `> cur.val` thì đi sang phải; ngược lại `cur.val` chính là LCA."
    ],
    "starterPython": "class TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\ndef lowest_common_ancestor(root, p_val, q_val):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "class TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\ndef lowest_common_ancestor(root, p_val, q_val):\n    cur = root\n    while cur:\n        if p_val < cur.val and q_val < cur.val: cur = cur.left\n        elif p_val > cur.val and q_val > cur.val: cur = cur.right\n        else: return cur.val\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "root=[6,2,8,0,4,7,9,None,None,3,5], p=2, q=8",
        "expectedOutput": "6",
        "testCode": "def _to_tree(arr):\n    if not arr or arr[0] is None: return None\n    root = TreeNode(arr[0]); q = [root]; i = 1\n    while q and i < len(arr):\n        u = q.pop(0)\n        if i < len(arr) and arr[i] is not None: u.left = TreeNode(arr[i]); q.append(u.left)\n        i += 1\n        if i < len(arr) and arr[i] is not None: u.right = TreeNode(arr[i]); q.append(u.right)\n        i += 1\n    return root\ndef _from_tree(root):\n    if not root: return []\n    res, q = [], [root]\n    while q:\n        u = q.pop(0)\n        if u: res.append(u.val); q.append(u.left); q.append(u.right)\n        else: res.append(None)\n    while res and res[-1] is None: res.pop()\n    return res\n__judge_out__ = repr(lowest_common_ancestor(_to_tree([6,2,8,0,4,7,9,None,None,3,5]), 2, 8))",
        "explanation": "LCA của 2 và 8 là 6."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "root=[6,2,8,0,4,7,9,None,None,3,5], p=2, q=4",
        "expectedOutput": "2",
        "testCode": "def _to_tree(arr):\n    if not arr or arr[0] is None: return None\n    root = TreeNode(arr[0]); q = [root]; i = 1\n    while q and i < len(arr):\n        u = q.pop(0)\n        if i < len(arr) and arr[i] is not None: u.left = TreeNode(arr[i]); q.append(u.left)\n        i += 1\n        if i < len(arr) and arr[i] is not None: u.right = TreeNode(arr[i]); q.append(u.right)\n        i += 1\n    return root\ndef _from_tree(root):\n    if not root: return []\n    res, q = [], [root]\n    while q:\n        u = q.pop(0)\n        if u: res.append(u.val); q.append(u.left); q.append(u.right)\n        else: res.append(None)\n    while res and res[-1] is None: res.pop()\n    return res\n__judge_out__ = repr(lowest_common_ancestor(_to_tree([6,2,8,0,4,7,9,None,None,3,5]), 2, 4))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "root=[2,1], p=2, q=1",
        "expectedOutput": "2",
        "testCode": "def _to_tree(arr):\n    if not arr or arr[0] is None: return None\n    root = TreeNode(arr[0]); q = [root]; i = 1\n    while q and i < len(arr):\n        u = q.pop(0)\n        if i < len(arr) and arr[i] is not None: u.left = TreeNode(arr[i]); q.append(u.left)\n        i += 1\n        if i < len(arr) and arr[i] is not None: u.right = TreeNode(arr[i]); q.append(u.right)\n        i += 1\n    return root\ndef _from_tree(root):\n    if not root: return []\n    res, q = [], [root]\n    while q:\n        u = q.pop(0)\n        if u: res.append(u.val); q.append(u.left); q.append(u.right)\n        else: res.append(None)\n    while res and res[-1] is None: res.pop()\n    return res\n__judge_out__ = repr(lowest_common_ancestor(_to_tree([2,1]), 2, 1))"
      }
    ],
    "id": 69
  },
  {
    "code": "LC70",
    "topic": "Tree",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "Trie",
    "title": "Implement Trie (Prefix Tree)",
    "description": "Cài đặt cấu trúc cây tiền tố `Trie` hỗ trợ 3 phương thức:\n- `insert(self, word)`: chèn từ `word` vào cây.\n- `search(self, word) -> bool`: kiểm tra từ `word` có tồn tại trọn vẹn trong cây không.\n- `starts_with(self, prefix) -> bool`: kiểm tra có từ nào bắt đầu bằng `prefix` không.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/implement-trie-prefix-tree/",
    "inputFormat": "Lớp `Trie` với `__init__`, `insert(word)`, `search(word)`, `starts_with(prefix)`.",
    "outputFormat": "`search` và `starts_with` trả về `bool`.",
    "examplesInline": [
      "insert('apple'), search('apple'), search('app'), starts_with('app'), insert('app'), search('app') → [True, False, True, True]"
    ],
    "constraints": [
      "Chỉ gồm chữ cái thường `a–z`"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/implement-trie-prefix-tree/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `Trie`.",
    "hints": [
      "Mỗi nút là một `dict` con cộng thêm khóa đánh dấu kết thúc từ (ví dụ `'#'`)."
    ],
    "starterPython": "class Trie:\n    def __init__(self):\n        pass\n    def insert(self, word):\n        pass\n    def search(self, word):\n        pass\n    def starts_with(self, prefix):\n        pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "class Trie:\n    def __init__(self):\n        self.root = {}\n    def insert(self, word):\n        cur = self.root\n        for ch in word: cur = cur.setdefault(ch, {})\n        cur['#'] = True\n    def search(self, word):\n        cur = self.root\n        for ch in word:\n            if ch not in cur: return False\n            cur = cur[ch]\n        return '#' in cur\n    def starts_with(self, prefix):\n        cur = self.root\n        for ch in prefix:\n            if ch not in cur: return False\n            cur = cur[ch]\n        return True\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "insert('apple'), search('apple'), search('app'), starts_with('app'), insert('app'), search('app')",
        "expectedOutput": "[True, False, True, True]",
        "testCode": "t = Trie(); t.insert('apple'); r = [t.search('apple'), t.search('app'), t.starts_with('app')]; t.insert('app'); r.append(t.search('app')); __judge_out__ = repr(r)",
        "explanation": "'app' ban đầu chỉ là tiền tố, sau khi insert mới search ra True."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "empty trie",
        "expectedOutput": "[False, False]",
        "testCode": "t = Trie(); __judge_out__ = repr([t.search('a'), t.starts_with('a')])"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "insert('hello'), starts_with('hel')",
        "expectedOutput": "[True, False]",
        "testCode": "t = Trie(); t.insert('hello'); __judge_out__ = repr([t.starts_with('hel'), t.starts_with('hex')])"
      }
    ],
    "id": 70
  },
  {
    "code": "LC71",
    "topic": "Tree",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "WordDictionary",
    "title": "Design Add and Search Words Data Structure",
    "description": "Cài đặt lớp `WordDictionary` hỗ trợ:\n- `add_word(self, word)`: thêm từ vào từ điển.\n- `search(self, word) -> bool`: tìm kiếm từ, trong đó ký tự đại diện `'.'` có thể khớp với **bất kỳ một chữ cái nào**.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/add-and-search-word-data-structure-design/",
    "inputFormat": "Lớp `WordDictionary` với `__init__`, `add_word(word)`, `search(word)`.",
    "outputFormat": "`search` trả về `bool`.",
    "examplesInline": [
      "add('bad','dad','mad'), search('pad','bad','.ad','b..') → [False, True, True, True]"
    ],
    "constraints": [
      "Chỉ gồm chữ thường `a–z` và dấu `'.'`"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/add-and-search-word-data-structure-design/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `WordDictionary`.",
    "hints": [
      "Dùng Trie kết hợp DFS: khi gặp `'.'`, thử đệ quy qua mọi nhánh ký tự con của nút hiện tại."
    ],
    "starterPython": "class WordDictionary:\n    def __init__(self):\n        pass\n    def add_word(self, word):\n        pass\n    def search(self, word):\n        pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "class WordDictionary:\n    def __init__(self):\n        self.root = {}\n    def add_word(self, word):\n        cur = self.root\n        for ch in word: cur = cur.setdefault(ch, {})\n        cur['#'] = True\n    def search(self, word):\n        def dfs(node, i):\n            if i == len(word): return '#' in node\n            ch = word[i]\n            if ch == '.':\n                return any(dfs(nxt, i + 1) for k, nxt in node.items() if k != '#')\n            return ch in node and dfs(node[ch], i + 1)\n        return dfs(self.root, 0)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "add('bad','dad','mad'), search('pad','bad','.ad','b..')",
        "expectedOutput": "[False, True, True, True]",
        "testCode": "wd = WordDictionary()\nfor w in ['bad','dad','mad']: wd.add_word(w)\n__judge_out__ = repr([wd.search(q) for q in ['pad','bad','.ad','b..']])",
        "explanation": "'.ad' và 'b..' khớp với các từ đã thêm."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "search('..')",
        "expectedOutput": "[True, False]",
        "testCode": "wd = WordDictionary(); wd.add_word('a'); __judge_out__ = repr([wd.search('.'), wd.search('..')])"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "add('code'), search('c.d.')",
        "expectedOutput": "True",
        "testCode": "wd = WordDictionary(); wd.add_word('code'); __judge_out__ = repr(wd.search('c.d.'))"
      }
    ],
    "id": 71
  },
  {
    "code": "LC72",
    "topic": "Tree",
    "difficulty": "Khó",
    "judgeMode": "function",
    "functionName": "find_words",
    "title": "Word Search II",
    "description": "Cho bảng chữ cái `board` (`m × n`) và danh sách các từ `words`. Hãy trả về danh sách **tất cả các từ trong `words` xuất hiện trên bảng** (đi qua các ô kề ngang/dọc, mỗi ô tối đa 1 lần cho mỗi từ).\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/word-search-ii/",
    "inputFormat": "Hàm `find_words(board, words)` nhận `list[list[str]]` và `list[str]`.",
    "outputFormat": "Trả về `list[str]` các từ tìm thấy (không trùng lặp).",
    "examplesInline": [
      "board 4x4, ['oath','pea','eat','rain'] → ['eat', 'oath']"
    ],
    "constraints": [
      "1 ≤ m, n ≤ 12",
      "1 ≤ len(words) ≤ 3 * 10^4"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/word-search-ii/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `find_words`.",
    "hints": [
      "Dựng cây Trie cho toàn bộ `words`, rồi DFS trên bảng đồng thời đi xuống trên Trie để cắt nhánh sớm."
    ],
    "starterPython": "def find_words(board, words):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "def find_words(board, words):\n    root = {}\n    for w in words:\n        cur = root\n        for ch in w: cur = cur.setdefault(ch, {})\n        cur['$'] = w\n    m, n = len(board), len(board[0])\n    res = []\n    def dfs(r, c, parent):\n        ch = board[r][c]\n        node = parent[ch]\n        if '$' in node: res.append(node.pop('$'))\n        board[r][c] = '#'\n        for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):\n            nr, nc = r+dr, c+dc\n            if 0 <= nr < m and 0 <= nc < n and board[nr][nc] in node:\n                dfs(nr, nc, node)\n        board[r][c] = ch\n        if not node: parent.pop(ch)\n    for r in range(m):\n        for c in range(n):\n            if board[r][c] in root: dfs(r, c, root)\n    return sorted(res)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "board 4x4, ['oath','pea','eat','rain']",
        "expectedOutput": "['eat', 'oath']",
        "testCode": "__judge_out__ = repr(sorted(find_words([['o','a','a','n'],['e','t','a','e'],['i','h','k','r'],['i','f','l','v']], ['oath','pea','eat','rain'])))",
        "explanation": "Tìm thấy 2 từ 'eat' và 'oath' trên bảng."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "board 2x2, ['abcb']",
        "expectedOutput": "[]",
        "testCode": "__judge_out__ = repr(sorted(find_words([['a','b'],['c','d']], ['abcb'])))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "board 1x2, ['ab','ba']",
        "expectedOutput": "['ab', 'ba']",
        "testCode": "__judge_out__ = repr(sorted(find_words([['a','b']], ['ab','ba'])))"
      }
    ],
    "id": 72
  },
  {
    "code": "LC73",
    "topic": "Heap",
    "difficulty": "Khó",
    "judgeMode": "function",
    "functionName": "merge_k_lists",
    "title": "Merge K Sorted Lists",
    "description": "Cho danh sách gồm `k` danh sách liên kết đơn `lists`, mỗi danh sách đã được sắp xếp tăng dần. Hãy gộp tất cả thành một danh sách liên kết tăng dần duy nhất và trả về nút đầu.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/merge-k-sorted-lists/",
    "inputFormat": "Hàm `merge_k_lists(lists)` nhận `list[ListNode | None]`.",
    "outputFormat": "Trả về `ListNode | None` của danh sách đã gộp.",
    "examplesInline": [
      "lists = [[1,4,5],[1,3,4],[2,6]] → [1, 1, 2, 3, 4, 4, 5, 6]"
    ],
    "constraints": [
      "0 ≤ k ≤ 10^4"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/merge-k-sorted-lists/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `merge_k_lists`.",
    "hints": [
      "Dùng `heapq` (min-heap) lưu bộ `(node.val, idx, node)` để lấy nút nhỏ nhất trong O(log k) mỗi bước."
    ],
    "starterPython": "class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\ndef merge_k_lists(lists):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\nimport heapq\ndef merge_k_lists(lists):\n    h = []\n    for i, node in enumerate(lists):\n        if node: heapq.heappush(h, (node.val, i, node))\n    dummy = ListNode(0); tail = dummy\n    while h:\n        _, i, node = heapq.heappop(h)\n        tail.next = node; tail = tail.next\n        if node.next: heapq.heappush(h, (node.next.val, i, node.next))\n    return dummy.next\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "lists = [[1,4,5],[1,3,4],[2,6]]",
        "expectedOutput": "[1, 1, 2, 3, 4, 4, 5, 6]",
        "testCode": "def _to_ll(arr):\n    d = ListNode(0); c = d\n    for x in arr: c.next = ListNode(x); c = c.next\n    return d.next\ndef _from_ll(h):\n    res = []\n    while h: res.append(h.val); h = h.next\n    return res\n__judge_out__ = repr(_from_ll(merge_k_lists([_to_ll(a) for a in [[1,4,5],[1,3,4],[2,6]]])))",
        "explanation": "Gộp 3 danh sách thành 1 danh sách tăng dần."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "lists = []",
        "expectedOutput": "[]",
        "testCode": "def _to_ll(arr):\n    d = ListNode(0); c = d\n    for x in arr: c.next = ListNode(x); c = c.next\n    return d.next\ndef _from_ll(h):\n    res = []\n    while h: res.append(h.val); h = h.next\n    return res\n__judge_out__ = repr(_from_ll(merge_k_lists([])))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "lists = [[]]",
        "expectedOutput": "[]",
        "testCode": "def _to_ll(arr):\n    d = ListNode(0); c = d\n    for x in arr: c.next = ListNode(x); c = c.next\n    return d.next\ndef _from_ll(h):\n    res = []\n    while h: res.append(h.val); h = h.next\n    return res\n__judge_out__ = repr(_from_ll(merge_k_lists([None])))"
      }
    ],
    "id": 73
  },
  {
    "code": "LC74",
    "topic": "Heap",
    "difficulty": "Trung bình",
    "judgeMode": "function",
    "functionName": "top_k_frequent",
    "title": "Top K Frequent Elements",
    "description": "Cho mảng số nguyên `nums` và số nguyên `k`. Hãy trả về `k` phần tử xuất hiện **nhiều lần nhất** trong mảng.\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/top-k-frequent-elements/",
    "inputFormat": "Hàm `top_k_frequent(nums, k)` nhận `nums: list[int]` và `k: int`.",
    "outputFormat": "Trả về `list[int]` gồm `k` phần tử phổ biến nhất.",
    "examplesInline": [
      "top_k_frequent([1,1,1,2,2,3], 2) → [1, 2]"
    ],
    "constraints": [
      "1 ≤ len(nums) ≤ 10^5",
      "1 ≤ k ≤ số phần tử phân biệt"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/top-k-frequent-elements/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `top_k_frequent`.",
    "hints": [
      "Dùng `Counter(nums)` kết hợp `heapq.nlargest(k, ...)` hoặc Bucket Sort trong O(n)."
    ],
    "starterPython": "def top_k_frequent(nums, k):\n    pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "from collections import Counter\nimport heapq\ndef top_k_frequent(nums, k):\n    cnt = Counter(nums)\n    return heapq.nlargest(k, cnt.keys(), key=cnt.get)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "top_k_frequent([1,1,1,2,2,3], 2)",
        "expectedOutput": "[1, 2]",
        "testCode": "__judge_out__ = repr(sorted(top_k_frequent([1,1,1,2,2,3], 2)))",
        "explanation": "1 xuất hiện 3 lần, 2 xuất hiện 2 lần."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "top_k_frequent([1], 1)",
        "expectedOutput": "[1]",
        "testCode": "__judge_out__ = repr(sorted(top_k_frequent([1], 1)))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "top_k_frequent([4,4,4,1,1,2,2,2,2], 2)",
        "expectedOutput": "[2, 4]",
        "testCode": "__judge_out__ = repr(sorted(top_k_frequent([4,4,4,1,1,2,2,2,2], 2)))"
      }
    ],
    "id": 74
  },
  {
    "code": "LC75",
    "topic": "Heap",
    "difficulty": "Khó",
    "judgeMode": "function",
    "functionName": "MedianFinder",
    "title": "Find Median from Data Stream",
    "description": "Thiết kế lớp `MedianFinder` hỗ trợ nhận dòng dữ liệu số nguyên liên tục:\n- `add_num(self, num)`: thêm số nguyên `num` vào luồng dữ liệu.\n- `find_median(self) -> float`: trả về **trung vị** của toàn bộ các số đã thêm (nếu số lượng chẵn thì lấy trung bình cộng của 2 số ở giữa).\n\n🔗 Nguồn LeetCode: https://leetcode.com/problems/find-median-from-data-stream/",
    "inputFormat": "Lớp `MedianFinder` với `__init__`, `add_num(num)`, `find_median()`.",
    "outputFormat": "`find_median()` trả về `float`.",
    "examplesInline": [
      "add(1), add(2), med(), add(3), med() → [1.5, 2.0]"
    ],
    "constraints": [
      "Số lệnh gọi tối đa 5 * 10^4"
    ],
    "note": "Bài tập chuẩn Blind 75 (https://leetcode.com/problems/find-median-from-data-stream/). Hệ thống chấm tự động gọi trực tiếp hàm/lớp `MedianFinder`.",
    "hints": [
      "Dùng hai heap: `lo` (max-heap lưu nửa nhỏ bằng số âm) và `hi` (min-heap lưu nửa lớn), luôn cân bằng `len(lo) >= len(hi)` và `len(lo) - len(hi) <= 1`."
    ],
    "starterPython": "class MedianFinder:\n    def __init__(self):\n        pass\n    def add_num(self, num):\n        pass\n    def find_median(self):\n        pass\n",
    "starterJs": "// Bộ 75 Problems LeetCode hỗ trợ chấm tự động bằng Python 3\n",
    "solutionPython": "import heapq\nclass MedianFinder:\n    def __init__(self):\n        self.lo = []\n        self.hi = []\n    def add_num(self, num):\n        heapq.heappush(self.lo, -num)\n        heapq.heappush(self.hi, -heapq.heappop(self.lo))\n        if len(self.hi) > len(self.lo):\n            heapq.heappush(self.lo, -heapq.heappop(self.hi))\n    def find_median(self):\n        if len(self.lo) > len(self.hi): return float(-self.lo[0])\n        return (-self.lo[0] + self.hi[0]) / 2.0\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "add(1), add(2), med(), add(3), med()",
        "expectedOutput": "[1.5, 2.0]",
        "testCode": "mf = MedianFinder(); mf.add_num(1); mf.add_num(2); r1 = mf.find_median(); mf.add_num(3); r2 = mf.find_median(); __judge_out__ = repr([r1, r2])",
        "explanation": "Trung vị của [1,2] là 1.5; của [1,2,3] là 2.0."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "add(5), med()",
        "expectedOutput": "5.0",
        "testCode": "mf = MedianFinder(); mf.add_num(5); __judge_out__ = repr(mf.find_median())"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "add(10), add(2), add(8), add(4), med()",
        "expectedOutput": "6.0",
        "testCode": "mf = MedianFinder()\nfor x in [10,2,8,4]: mf.add_num(x)\n__judge_out__ = repr(mf.find_median())"
      }
    ],
    "id": 75
  }
];

window.LC75_ARRAY_PROBLEMS = window.LC75_PROBLEMS.slice(0, 10);
window.LC75_BINARY_PROBLEMS = window.LC75_PROBLEMS.slice(10, 15);
window.LC75_DP_PROBLEMS = window.LC75_PROBLEMS.slice(15, 26);
window.LC75_GRAPH_PROBLEMS = window.LC75_PROBLEMS.slice(26, 34);
window.LC75_INTERVAL_PROBLEMS = window.LC75_PROBLEMS.slice(34, 39);
window.LC75_LINKEDLIST_PROBLEMS = window.LC75_PROBLEMS.slice(39, 44);
window.LC75_MATRIX_PROBLEMS = window.LC75_PROBLEMS.slice(44, 48);
window.LC75_STRING_PROBLEMS = window.LC75_PROBLEMS.slice(48, 58);
window.LC75_TREE_PROBLEMS = window.LC75_PROBLEMS.slice(58, 72);
window.LC75_HEAP_PROBLEMS = window.LC75_PROBLEMS.slice(72, 75);
