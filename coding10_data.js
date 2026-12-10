// Bộ 20 bài tập Luyện Viết Code — Bài 10: Sắp Xếp & Tìm Kiếm (28Tech Contest 7)
window.CODING10_PROBLEMS = [
  {
    "id": 1,
    "code": "SS01",
    "topic": "Sắp xếp cơ bản",
    "difficulty": "Dễ",
    "title": "[Sắp xếp - Tìm Kiếm]. Bài 1. Các số khác nhau trong mảng",
    "description": "Cho mảng số nguyên gồm $N$ phần tử. Hãy đếm xem mảng có bao nhiêu phần tử riêng biệt.",
    "inputFormat": "Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên a1, a2, ..., aN.",
    "outputFormat": "In ra số lượng phần tử riêng biệt trong mảng.",
    "examplesInline": [
      "N = 10, A = [2,2,2,1,3,2,5,1,4,2] → 5"
    ],
    "constraints": [
      "1 ≤ N ≤ 2 × 10^5",
      "1 ≤ a_i ≤ 10^9"
    ],
    "note": "Có thể dùng `len(set(a))` hoặc sắp xếp mảng rồi đếm số lần `a[i] != a[i-1]`.",
    "hints": [
      "Đọc mảng vào `set` và in `len(s)`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\ndata = sys.stdin.read().split()\nn = int(data[0])\nprint(len(set(data[1:1+n])))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "10\n2 2 2 1 3 2 5 1 4 2",
        "expectedOutput": "5",
        "explanation": "5 phần tử khác nhau là 1, 2, 3, 4, 5."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1\n42",
        "expectedOutput": "1"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "5\n7 7 7 7 7",
        "expectedOutput": "1"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "6\n10 20 30 40 50 60",
        "expectedOutput": "6"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "4\n1000000000 1 1000000000 2",
        "expectedOutput": "3"
      }
    ]
  },
  {
    "id": 2,
    "code": "SS02",
    "topic": "Sắp xếp tùy biến (Comparator)",
    "difficulty": "Dễ",
    "title": "[Sắp xếp - Tìm Kiếm]. Bài 2. Sắp xếp theo trị tuyệt đối",
    "description": "Cho mảng số nguyên $A$ có $N$ phần tử. Hãy sắp xếp các phần tử theo thứ tự **giá trị tuyệt đối tăng dần**. Nếu 2 số có cùng giá trị tuyệt đối thì số nào **xuất hiện trước** sẽ được in ra trước.",
    "inputFormat": "Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên trong mảng.",
    "outputFormat": "In ra các phần tử sau khi sắp xếp trên một dòng, cách nhau bởi dấu cách.",
    "examplesInline": [
      "5 / 1 -3 2 -5 4 → 1 2 -3 4 -5"
    ],
    "constraints": [
      "1 ≤ N ≤ 10^5",
      "-10^9 ≤ A[i] ≤ 10^9"
    ],
    "note": "Hàm `sort` / `sorted` trong Python (Timsort) có tính **ổn định (stable)** nên `sorted(a, key=abs)` tự động giữ nguyên thứ tự xuất hiện khi `abs(x)` bằng nhau.",
    "hints": [
      "Dùng `a.sort(key=abs)` và in `print(*a)`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\ndata = list(map(int, sys.stdin.read().split()))\nn = data[0]\na = data[1:1+n]\na.sort(key=abs)\nprint(*a)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5\n1 -3 2 -5 4",
        "expectedOutput": "1 2 -3 4 -5",
        "explanation": "Trị tuyệt đối tăng dần: 1, 2, 3, 4, 5."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "6\n-2 2 -1 1 0 -3",
        "expectedOutput": "0 -1 1 -2 2 -3"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "4\n-10 -5 -2 -1",
        "expectedOutput": "-1 -2 -5 -10"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "3\n5 -5 5",
        "expectedOutput": "5 -5 5"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1\n-99",
        "expectedOutput": "-99"
      }
    ]
  },
  {
    "id": 3,
    "code": "SS03",
    "topic": "Sắp xếp tùy biến (Comparator)",
    "difficulty": "Dễ",
    "title": "[Sắp xếp - Tìm Kiếm]. Bài 3. Sắp xếp theo tổng chữ số",
    "description": "Cho mảng số nguyên không âm $A$ có $N$ phần tử. Hãy sắp xếp các phần tử theo thứ tự **tổng chữ số tăng dần**; nếu 2 số có cùng tổng chữ số thì **số nhỏ hơn** được in trước.",
    "inputFormat": "Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên không âm.",
    "outputFormat": "In ra các phần tử sau khi sắp xếp trên một dòng, cách nhau bởi dấu cách.",
    "examplesInline": [
      "5 / 999976710 999982875 999974431 999984407 999972533 → 999974431 999972533 999976710 999984407 999982875"
    ],
    "constraints": [
      "1 ≤ N ≤ 10^5",
      "0 ≤ A[i] ≤ 10^9"
    ],
    "note": "Dùng khóa sắp xếp là tuple `(digit_sum(x), x)`.",
    "hints": [
      "`a.sort(key=lambda x: (sum(int(c) for c in str(x)), x))`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\ndata = list(map(int, sys.stdin.read().split()))\nn = data[0]\na = data[1:1+n]\ndef dsum(x):\n    s = 0\n    while x:\n        s += x % 10\n        x //= 10\n    return s\na.sort(key=lambda x: (dsum(x), x))\nprint(*a)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5\n999976710 999982875 999974431 999984407 999972533",
        "expectedOutput": "999974431 999972533 999976710 999984407 999982875",
        "explanation": "Tổng chữ số lần lượt là 55, 56, 57, 58, 66."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "5\n12 3 21 102 30",
        "expectedOutput": "3 12 21 30 102"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "4\n99 18 9 0",
        "expectedOutput": "0 9 18 99"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "3\n100 10 1",
        "expectedOutput": "1 10 100"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "4\n55 19 28 37",
        "expectedOutput": "19 28 37 55"
      }
    ]
  },
  {
    "id": 4,
    "code": "SS04",
    "topic": "Sắp xếp cơ bản",
    "difficulty": "Dễ",
    "title": "[Sắp xếp - Tìm Kiếm]. Bài 4. Khoảng cách nhỏ nhất",
    "description": "Cho mảng số nguyên $A$ có $N$ phần tử ($N \\ge 2$). Tìm độ chênh lệch nhỏ nhất $|A[i] - A[j]|$ giữa 2 phần tử bất kỳ khác vị trí ($i \\ne j$) trong mảng.",
    "inputFormat": "Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên không âm.",
    "outputFormat": "In ra độ lệch nhỏ nhất giữa 2 phần tử trong mảng.",
    "examplesInline": [
      "5 / 1 2 7 9 0 → 1"
    ],
    "constraints": [
      "2 ≤ N ≤ 10^6",
      "0 ≤ A[i] ≤ 10^9"
    ],
    "note": "Sau khi sắp xếp mảng tăng dần, cặp có độ lệch nhỏ nhất chắc chắn nằm kề nhau: `min(a[i] - a[i-1])`.",
    "hints": [
      "Sắp xếp `a.sort()` rồi tìm `min(a[i] - a[i - 1] for i in range(1, n))`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\ndata = list(map(int, sys.stdin.read().split()))\nn = data[0]\na = sorted(data[1:1+n])\nprint(min(a[i] - a[i - 1] for i in range(1, n)))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5\n1 2 7 9 0",
        "expectedOutput": "1",
        "explanation": "Cặp (0, 1) hoặc (1, 2) có hiệu bằng 1."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "4\n5 10 5 20",
        "expectedOutput": "0"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "3\n100 1 50",
        "expectedOutput": "49"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "2\n1000000000 0",
        "expectedOutput": "1000000000"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "6\n15 3 22 9 18 11",
        "expectedOutput": "2"
      }
    ]
  },
  {
    "id": 5,
    "code": "SS05",
    "topic": "Sắp xếp cơ bản",
    "difficulty": "Dễ",
    "title": "[Sắp xếp - Tìm Kiếm]. Bài 5. Số xuất hiện nhiều nhất trong mảng",
    "description": "Cho mảng số nguyên $A$ có $N$ phần tử. Hãy tìm số xuất hiện nhiều nhất trong mảng và tần suất tương ứng. Nếu có nhiều số có cùng tần suất lớn nhất thì in ra **số nhỏ nhất**.",
    "inputFormat": "Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên trong mảng.",
    "outputFormat": "In ra `gia_tri tan_suat` trên một dòng cách nhau bởi dấu cách.",
    "examplesInline": [
      "5 / 1 2 2 1 3 → 1 2"
    ],
    "constraints": [
      "1 ≤ N ≤ 10^5",
      "-10^9 ≤ A[i] ≤ 10^9"
    ],
    "note": "Dùng `collections.Counter` rồi chọn phần tử tối ưu theo khóa `(-freq, val)` (hoặc sắp xếp mảng rồi đếm đoạn liên tiếp).",
    "hints": [
      "`cnt = Counter(a); best = min(cnt.items(), key=lambda kv: (-kv[1], kv[0]))`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\nfrom collections import Counter\ndata = list(map(int, sys.stdin.read().split()))\nn = data[0]\ncnt = Counter(data[1:1+n])\nval, freq = min(cnt.items(), key=lambda kv: (-kv[1], kv[0]))\nprint(val, freq)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5\n1 2 2 1 3",
        "expectedOutput": "1 2",
        "explanation": "1 và 2 cùng xuất hiện 2 lần, chọn số nhỏ hơn là 1."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "6\n-5 -5 3 3 3 -5",
        "expectedOutput": "-5 3"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1\n99",
        "expectedOutput": "99 1"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "7\n4 1 4 2 4 3 1",
        "expectedOutput": "4 3"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "4\n10 20 30 40",
        "expectedOutput": "10 1"
      }
    ]
  },
  {
    "id": 6,
    "code": "SS09",
    "topic": "Tìm kiếm nhị phân",
    "difficulty": "Dễ",
    "title": "[Sắp xếp - Tìm Kiếm]. Bài 9. Tìm kiếm nhị phân",
    "description": "Cho mảng số nguyên $A$ gồm $N$ phần tử đã được sắp xếp theo thứ tự **giảm dần**. Có $Q$ truy vấn, mỗi truy vấn yêu cầu kiểm tra xem phần tử $X$ có xuất hiện trong mảng hay không.",
    "inputFormat": "Dòng 1: số nguyên dương N.\nDòng 2: N phần tử của mảng A (giảm dần).\nDòng 3: số lượng truy vấn Q.\nQ dòng tiếp theo, mỗi dòng chứa một số nguyên X.",
    "outputFormat": "Với mỗi truy vấn in `YES` nếu X xuất hiện trong mảng, ngược lại in `NO`.",
    "examplesInline": [
      "5 / 5 4 3 2 1 / Q=2 (2, 8) → YES / NO"
    ],
    "constraints": [
      "1 ≤ N ≤ 10^6",
      "1 ≤ Q ≤ 10^3",
      "0 ≤ A[i], X ≤ 10^9"
    ],
    "note": "Có thể đảo mảng (hoặc viết tìm kiếm nhị phân trên mảng giảm dần) để trả lời mỗi truy vấn trong $O(\\log N)$, hoặc lưu vào `set` để tra cứu $O(1)$.",
    "hints": [
      "Nếu dùng tìm kiếm nhị phân trực tiếp trên mảng giảm dần: khi `a[mid] < x` thì dịch `r = mid - 1`, ngược lại `l = mid + 1`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\ndata = list(map(int, sys.stdin.read().split()))\nn = data[0]\ns = set(data[1:1+n])\nq = data[1+n]\nqs = data[2+n:2+n+q]\nprint('\\n'.join('YES' if x in s else 'NO' for x in qs))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5\n5 4 3 2 1\n2\n2\n8",
        "expectedOutput": "YES\nNO",
        "explanation": "2 có trong mảng, 8 không có."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "4\n100 50 20 10\n3\n100\n10\n30",
        "expectedOutput": "YES\nYES\nNO"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1\n7\n2\n7\n0",
        "expectedOutput": "YES\nNO"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "6\n9 9 5 5 2 1\n3\n9\n5\n4",
        "expectedOutput": "YES\nYES\nNO"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "3\n30 20 10\n2\n20\n25",
        "expectedOutput": "YES\nNO"
      }
    ]
  },
  {
    "id": 7,
    "code": "SS11",
    "topic": "Hai con trỏ & Trộn dãy",
    "difficulty": "Dễ",
    "title": "[Sắp xếp - Tìm Kiếm]. Bài 11. Trộn 2 dãy",
    "description": "Cho mảng $B$ gồm $n$ phần tử đã sắp xếp tăng dần ($b_1, \\dots, b_n$) và mảng $C$ gồm $m$ phần tử đã sắp xếp tăng dần ($c_1, \\dots, c_m$). Hãy in ra dãy thứ tự trộn (theo chỉ số 1-indexed `b1..bn`, `c1..cm`) sao cho mảng kết quả thu được sắp xếp tăng dần. Nếu phần tử ở hai mảng có cùng giá trị thì in phần tử ở mảng `b` trước.",
    "inputFormat": "Dòng 1: hai số nguyên dương n và m.\nDòng 2: n số nguyên của mảng B.\nDòng 3: m số nguyên của mảng C.",
    "outputFormat": "In ra dãy thứ tự trộn trên một dòng, cách nhau bởi một dấu cách.",
    "examplesInline": [
      "5 5 / B=[4760,9724,9798,20124,25974], C=[3397,9166,13054,18273,30455] → c1 b1 c2 b2 b3 c3 c4 b4 b5 c5"
    ],
    "constraints": [
      "1 ≤ n, m ≤ 10^6",
      "0 ≤ b[i], c[i] ≤ 10^6"
    ],
    "note": "Dùng kỹ thuật 2 con trỏ `i = 0, j = 0`: nếu `b[i] <= c[j]` thì chọn `b{i+1}` và tăng `i`, ngược lại chọn `c{j+1}` và tăng `j`.",
    "hints": [
      "Sau vòng `while i < n and j < m`, nhớ in nốt phần còn lại của mảng `b` hoặc `c`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\ndata = list(map(int, sys.stdin.read().split()))\nn, m = data[0], data[1]\nb = data[2:2+n]\nc = data[2+n:2+n+m]\ni = j = 0\nres = []\nwhile i < n and j < m:\n    if b[i] <= c[j]:\n        res.append(f'b{i+1}')\n        i += 1\n    else:\n        res.append(f'c{j+1}')\n        j += 1\nwhile i < n:\n    res.append(f'b{i+1}')\n    i += 1\nwhile j < m:\n    res.append(f'c{j+1}')\n    j += 1\nprint(' '.join(res))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5 5\n4760 9724 9798 20124 25974\n3397 9166 13054 18273 30455",
        "expectedOutput": "c1 b1 c2 b2 b3 c3 c4 b4 b5 c5",
        "explanation": "Thứ tự trộn tăng dần của 2 mảng mẫu."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "4 4\n1 2 4 6\n3 5 8 9",
        "expectedOutput": "b1 b2 c1 b3 c2 b4 c3 c4"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "3 3\n1 2 3\n1 2 3",
        "expectedOutput": "b1 c1 b2 c2 b3 c3"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "2 3\n10 20\n1 2 3",
        "expectedOutput": "c1 c2 c3 b1 b2"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1 1\n5\n5",
        "expectedOutput": "b1 c1"
      }
    ]
  },
  {
    "id": 8,
    "code": "SS10",
    "topic": "Tìm kiếm nhị phân",
    "difficulty": "Trung bình",
    "title": "[Sắp xếp - Tìm Kiếm]. Bài 10. Tìm kiếm nhị phân biến đổi",
    "description": "Cho mảng số nguyên $A$ có $N$ phần tử đã được sắp xếp **tăng dần** (đánh chỉ số từ `0`). Hãy thực hiện 5 yêu cầu sau với độ phức tạp $O(\\log N)$:\n1. Vị trí xuất hiện đầu tiên của `X` trong mảng (không tồn tại in `-1`).\n2. Vị trí xuất hiện cuối cùng của `X` trong mảng (không tồn tại in `-1`).\n3. Vị trí xuất hiện đầu tiên của phần tử `>= X` (không tồn tại in `-1`).\n4. Vị trí xuất hiện đầu tiên của phần tử `> X` (không tồn tại in `-1`).\n5. Số lần xuất hiện của `X` trong mảng (tính từ kết quả 1 và 2).",
    "inputFormat": "Dòng 1: hai số nguyên N và X.\nDòng 2: N phần tử của mảng A (tăng dần).",
    "outputFormat": "In ra 5 dòng tương ứng với 5 yêu cầu trên.",
    "examplesInline": [
      "10 1160 / [19,1600,...] → -1 / -1 / 1 / 1 / 0"
    ],
    "constraints": [
      "1 ≤ N ≤ 10^6",
      "0 ≤ A[i], X ≤ 10^6"
    ],
    "note": "Có thể dùng `bisect_left(a, x)` (vị trí đầu tiên `>= x`) và `bisect_right(a, x)` (vị trí đầu tiên `> x`).",
    "hints": [
      "Gọi `lb = bisect_left(a, x)` và `ub = bisect_right(a, x)`: nếu `lb < n and a[lb] == x` thì vị trí đầu là `lb`, vị trí cuối là `ub - 1`, tần suất là `ub - lb`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\nfrom bisect import bisect_left, bisect_right\ndata = list(map(int, sys.stdin.read().split()))\nn, x = data[0], data[1]\na = data[2:2+n]\nlb = bisect_left(a, x)\nub = bisect_right(a, x)\nif lb < n and a[lb] == x:\n    first_eq, last_eq, cnt = lb, ub - 1, ub - lb\nelse:\n    first_eq, last_eq, cnt = -1, -1, 0\nfirst_ge = lb if lb < n else -1\nfirst_gt = ub if ub < n else -1\nprint(first_eq)\nprint(last_eq)\nprint(first_ge)\nprint(first_gt)\nprint(cnt)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "10 1160\n19 1600 2172 2921 3409 4185 4639 6096 6744 9192",
        "expectedOutput": "-1\n-1\n1\n1\n0",
        "explanation": "1160 không có trong mảng; phần tử đầu tiên ≥ 1160 và > 1160 đều là 1600 ở chỉ số 1."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "7 4\n1 2 4 4 4 7 9",
        "expectedOutput": "2\n4\n2\n5\n3"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "5 10\n1 2 3 4 5",
        "expectedOutput": "-1\n-1\n-1\n-1\n0"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "5 5\n5 5 5 5 5",
        "expectedOutput": "0\n4\n0\n-1\n5"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "4 1\n1 2 3 4",
        "expectedOutput": "0\n0\n0\n1\n1"
      }
    ]
  },
  {
    "id": 9,
    "code": "SS12",
    "topic": "Hai con trỏ & Tham lam",
    "difficulty": "Dễ",
    "title": "[Sắp xếp - Tìm Kiếm]. Bài 12. Khiêu vũ",
    "description": "Trong lớp học có $n$ bạn nam có chiều cao $a_1, \\dots, a_n$ và $m$ bạn nữ có chiều cao $b_1, \\dots, b_m$. Trong mỗi đôi khiêu vũ, **bạn nam phải cao hơn hẳn bạn nữ** ($a_i > b_j$) và mỗi bạn tham gia tối đa 1 đôi. Hãy tính số lượng cặp đôi nhiều nhất có thể ghép được.",
    "inputFormat": "Dòng 1: hai số nguyên dương n và m.\nDòng 2: n số nguyên là chiều cao các bạn nam.\nDòng 3: m số nguyên là chiều cao các bạn nữ.",
    "outputFormat": "In ra số lượng cặp khiêu vũ nhiều nhất ghép được.",
    "examplesInline": [
      "5 5 / nam=[2668,2956,20933,21199,24224], nữ=[11521,13084,19573,25628,28958] → 3"
    ],
    "constraints": [
      "1 ≤ n, m ≤ 10^5",
      "1 ≤ a[i], b[i] ≤ 10^6"
    ],
    "note": "Sắp xếp cả 2 mảng tăng dần, dùng 2 con trỏ `i, j`: nếu `a[i] > b[j]` thì ghép đôi (`ans += 1; i += 1; j += 1`), ngược lại tăng `i += 1` để tìm bạn nam cao hơn.",
    "hints": [
      "Sắp xếp tăng dần 2 mảng rồi ghép tham lam bằng 2 con trỏ."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\ndata = list(map(int, sys.stdin.read().split()))\nn, m = data[0], data[1]\na = sorted(data[2:2+n])\nb = sorted(data[2+n:2+n+m])\ni = j = ans = 0\nwhile i < n and j < m:\n    if a[i] > b[j]:\n        ans += 1\n        i += 1\n        j += 1\n    else:\n        i += 1\nprint(ans)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5 5\n2668 2956 20933 21199 24224\n11521 13084 19573 25628 28958",
        "expectedOutput": "3",
        "explanation": "3 bạn nam cao nhất ghép vừa khít với 3 bạn nữ thấp nhất."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "3 3\n1 2 3\n1 2 3",
        "expectedOutput": "2"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2 2\n10 20\n20 30",
        "expectedOutput": "0"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "4 3\n180 170 160 150\n155 165 175",
        "expectedOutput": "3"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1 1\n170\n169",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "id": 10,
    "code": "SS13",
    "topic": "Hai con trỏ & Tham lam",
    "difficulty": "Dễ",
    "title": "[Sắp xếp - Tìm Kiếm]. Bài 13. Xếp gạch",
    "description": "Nam có $n$ viên gạch có độ cứng lần lượt là $a_1, \\dots, a_n$. Một viên gạch có độ cứng $x$ có thể chịu được tối đa $x$ viên gạch khác xếp chồng lên trên nó. Hỏi Nam có thể xếp được chồng gạch cao nhất gồm bao nhiêu viên?",
    "inputFormat": "Dòng 1: số nguyên dương n.\nDòng 2: n số nguyên không âm là độ cứng của các viên gạch.",
    "outputFormat": "In ra chiều cao lớn nhất của chồng gạch.",
    "examplesInline": [
      "4 / 1 2 3 4 → 4"
    ],
    "constraints": [
      "1 ≤ n ≤ 10^5",
      "0 ≤ a[i] ≤ 10^6"
    ],
    "note": "Sắp xếp độ cứng **giảm dần**: đặt viên cứng nhất ở dưới cùng (`limit = a[0]`), mỗi viên tiếp theo đặt lên trên làm giới hạn còn lại `limit = min(limit - 1, a[i])`; dừng khi `limit == 0`.",
    "hints": [
      "Sắp xếp `a` giảm dần, theo dõi sức chịu còn lại `cap = a[0]`, mỗi bước nếu `cap > 0` thì tăng chiều cao và cập nhật `cap = min(cap - 1, a[i])`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\ndata = list(map(int, sys.stdin.read().split()))\nn = data[0]\na = sorted(data[1:1+n], reverse=True)\nans = 1\ncap = a[0]\nfor i in range(1, n):\n    if cap == 0:\n        break\n    ans += 1\n    cap = min(cap - 1, a[i])\nprint(ans)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "4\n1 2 3 4",
        "expectedOutput": "4",
        "explanation": "Xếp từ dưới lên: 4 → 3 → 2 → 1 (tổng 4 viên)."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "5\n0 0 0 0 0",
        "expectedOutput": "1"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "4\n2 2 2 2",
        "expectedOutput": "3"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "5\n5 1 1 1 1",
        "expectedOutput": "3"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1\n0",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "id": 11,
    "code": "SS14",
    "topic": "Hai con trỏ & Tham lam",
    "difficulty": "Dễ",
    "title": "[Sắp xếp - Tìm Kiếm]. Bài 14. Vắt sữa bò",
    "description": "Anh Bo có $n$ con bò, con thứ $i$ cho $a_i$ lít sữa. Mỗi khi vắt sữa xong 1 con, tất cả các con chưa vắt còn lại bị giảm đi `1` lít sữa (nếu đã về 0 thì không giảm nữa). Tính tổng số lít sữa nhiều nhất anh Bo có thể vắt được.",
    "inputFormat": "Dòng 1: số nguyên dương n.\nDòng 2: n số nguyên dương a1, ..., an.",
    "outputFormat": "In ra tổng số lít sữa nhiều nhất có thể vắt được.",
    "examplesInline": [
      "4 / 4 4 4 4 → 10 (4 + 3 + 2 + 1 = 10)"
    ],
    "constraints": [
      "1 ≤ n ≤ 10^5",
      "1 ≤ a[i] ≤ 10^6"
    ],
    "note": "Tham lam: vắt các con cho nhiều sữa nhất trước! Sắp xếp `a` **giảm dần**, con thứ `i` (0-indexed) cho `max(0, a[i] - i)` lít sữa.",
    "hints": [
      "Sắp xếp giảm dần rồi tính `sum(max(0, a[i] - i) for i in range(n))`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\ndata = list(map(int, sys.stdin.read().split()))\nn = data[0]\na = sorted(data[1:1+n], reverse=True)\nprint(sum(max(0, a[i] - i) for i in range(n)))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "4\n4 4 4 4",
        "expectedOutput": "10",
        "explanation": "4 + 3 + 2 + 1 = 10."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "3\n1 1 1",
        "expectedOutput": "1"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "5\n5 4 3 2 1",
        "expectedOutput": "9"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "4\n10 2 1 1",
        "expectedOutput": "11"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1\n7",
        "expectedOutput": "7"
      }
    ]
  },
  {
    "id": 12,
    "code": "SS17",
    "topic": "Tìm kiếm nhị phân & Đếm cặp",
    "difficulty": "Trung bình",
    "title": "[Sắp xếp - Tìm Kiếm]. Bài 17. Cặp số có tổng bằng K",
    "description": "Cho mảng $A$ gồm $n$ phần tử và số nguyên dương $k$. Đếm số lượng cặp chỉ số $(i, j)$ ($i < j$) có tổng $a_i + a_j = k$.",
    "inputFormat": "Dòng 1: hai số nguyên n và k.\nDòng 2: n phần tử của mảng A.",
    "outputFormat": "In ra số lượng cặp có tổng bằng k.",
    "examplesInline": [
      "4 4 / 2 2 2 2 → 6"
    ],
    "constraints": [
      "2 ≤ n ≤ 10^6",
      "1 ≤ k ≤ 10^6",
      "0 ≤ a[i] ≤ 10^6"
    ],
    "note": "Có thể dùng bảng băm (dictionary) đếm số lần xuất hiện của `k - x` trước đó trong $O(N)$, hoặc sắp xếp rồi dùng `bisect_right - bisect_left` trong $O(N \\log N)$.",
    "hints": [
      "Duyệt từng `x` trong `a`: cộng `seen.get(k - x, 0)` vào đáp án rồi tăng `seen[x]`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\ndata = list(map(int, sys.stdin.read().split()))\nn, k = data[0], data[1]\na = data[2:2+n]\nseen = {}\nans = 0\nfor x in a:\n    ans += seen.get(k - x, 0)\n    seen[x] = seen.get(x, 0) + 1\nprint(ans)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "4 4\n2 2 2 2",
        "expectedOutput": "6",
        "explanation": "C(4, 2) = 6 cặp đều có tổng 2 + 2 = 4."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "5 6\n1 5 7 1 5",
        "expectedOutput": "4"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "4 10\n1 2 3 4",
        "expectedOutput": "0"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "6 5\n0 5 2 3 2 3",
        "expectedOutput": "5"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "2 3\n1 2",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "id": 13,
    "code": "SS18",
    "topic": "Tìm kiếm nhị phân & Đếm cặp",
    "difficulty": "Trung bình",
    "title": "[Sắp xếp - Tìm Kiếm]. Bài 18. Cặp số có tổng nhỏ hơn K",
    "description": "Cho mảng $A$ gồm $n$ phần tử và số nguyên dương $k$. Đếm số lượng cặp chỉ số $(i, j)$ ($i < j$) có tổng $a_i + a_j < k$.",
    "inputFormat": "Dòng 1: hai số nguyên n và k.\nDòng 2: n phần tử của mảng A.",
    "outputFormat": "In ra số lượng cặp có tổng nhỏ hơn k.",
    "examplesInline": [
      "4 5 / 2 2 2 2 → 6"
    ],
    "constraints": [
      "2 ≤ n ≤ 10^6",
      "1 ≤ k ≤ 10^6",
      "0 ≤ a[i] ≤ 10^6"
    ],
    "note": "Sắp xếp mảng tăng dần rồi dùng 2 con trỏ `l = 0, r = n - 1`: nếu `a[l] + a[r] < k` thì mọi phần tử từ `l+1` tới `r` ghép với `a[l]` đều thỏa mãn (`ans += r - l; l += 1`), ngược lại `r -= 1`.",
    "hints": [
      "Dùng 2 con trỏ sau khi sắp xếp để đạt $O(N \\log N)$."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\ndata = list(map(int, sys.stdin.read().split()))\nn, k = data[0], data[1]\na = sorted(data[2:2+n])\nl, r = 0, n - 1\nans = 0\nwhile l < r:\n    if a[l] + a[r] < k:\n        ans += r - l\n        l += 1\n    else:\n        r -= 1\nprint(ans)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "4 5\n2 2 2 2",
        "expectedOutput": "6",
        "explanation": "Cả 6 cặp đều có tổng 4 < 5."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "5 5\n1 2 3 4 5",
        "expectedOutput": "2"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "4 3\n2 2 2 2",
        "expectedOutput": "0"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "5 10\n1 3 5 7 9",
        "expectedOutput": "4"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "3 4\n0 1 2",
        "expectedOutput": "3"
      }
    ]
  },
  {
    "id": 14,
    "code": "SS19",
    "topic": "Tìm kiếm nhị phân & Đếm cặp",
    "difficulty": "Trung bình",
    "title": "[Sắp xếp - Tìm Kiếm]. Bài 19. Cặp số có tổng lớn hơn k",
    "description": "Cho mảng $A$ gồm $n$ phần tử và số nguyên dương $k$. Đếm số lượng cặp chỉ số $(i, j)$ ($i < j$) có tổng $a_i + a_j > k$.",
    "inputFormat": "Dòng 1: hai số nguyên n và k.\nDòng 2: n phần tử của mảng A.",
    "outputFormat": "In ra số lượng cặp có tổng lớn hơn k.",
    "examplesInline": [
      "4 5 / 2 3 4 5 → 5"
    ],
    "constraints": [
      "2 ≤ n ≤ 10^6",
      "1 ≤ k ≤ 10^6",
      "0 ≤ a[i] ≤ 10^6"
    ],
    "note": "Sắp xếp mảng tăng dần rồi dùng 2 con trỏ `l = 0, r = n - 1`: nếu `a[l] + a[r] > k` thì mọi phần tử từ `l` tới `r-1` ghép với `a[r]` đều thỏa mãn (`ans += r - l; r -= 1`), ngược lại `l += 1`.",
    "hints": [
      "Có thể dùng 2 con trỏ hoặc `bisect_right(a, k - a[i], i + 1)`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\ndata = list(map(int, sys.stdin.read().split()))\nn, k = data[0], data[1]\na = sorted(data[2:2+n])\nl, r = 0, n - 1\nans = 0\nwhile l < r:\n    if a[l] + a[r] > k:\n        ans += r - l\n        r -= 1\n    else:\n        l += 1\nprint(ans)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "4 5\n2 3 4 5",
        "expectedOutput": "5",
        "explanation": "Chỉ có cặp (2, 3) có tổng 5 không lớn hơn 5; 5 cặp còn lại đều > 5."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "4 10\n1 2 3 4",
        "expectedOutput": "0"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "4 3\n2 2 2 2",
        "expectedOutput": "6"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "5 7\n1 2 4 5 6",
        "expectedOutput": "4"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "2 5\n3 3",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "id": 15,
    "code": "SS20",
    "topic": "Sắp xếp cơ bản",
    "difficulty": "Dễ",
    "title": "[Sắp xếp - Tìm Kiếm]. Bài 20. Điền số còn thiếu",
    "description": "Cho mảng $A$ gồm $n$ số nguyên không âm. Gọi $L = \\min(A)$ và $R = \\max(A)$. Tìm số lượng số nguyên cần thêm vào mảng để mảng chứa đầy đủ tất cả các số nguyên trong đoạn $[L, R]$.",
    "inputFormat": "Dòng 1: số nguyên dương n.\nDòng 2: n phần tử của mảng A.",
    "outputFormat": "In ra số lượng số còn thiếu.",
    "examplesInline": [
      "5 / 4 5 3 8 6 → 1 (thiếu số 7)"
    ],
    "constraints": [
      "1 ≤ n ≤ 10^6",
      "0 ≤ a[i] ≤ 10^6"
    ],
    "note": "Số lượng giá trị nguyên trong $[L, R]$ là `R - L + 1`, số giá trị đã có là `len(set(a))`, nên số còn thiếu là `(R - L + 1) - len(set(a))`.",
    "hints": [
      "Chú ý loại bỏ phần tử trùng bằng `set(a)` trước khi trừ."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\ndata = list(map(int, sys.stdin.read().split()))\nn = data[0]\ns = set(data[1:1+n])\nprint((max(s) - min(s) + 1) - len(s))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5\n4 5 3 8 6",
        "expectedOutput": "1",
        "explanation": "Đoạn [3, 8] có 6 số, mảng đã có 5 số khác nhau → thiếu 1 số (7)."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "6\n5 7 9 3 6 2",
        "expectedOutput": "2"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "5\n2 2 2 2 2",
        "expectedOutput": "0"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "4\n1 5 5 1",
        "expectedOutput": "3"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "3\n10 11 12",
        "expectedOutput": "0"
      }
    ]
  },
  {
    "id": 16,
    "code": "SS26",
    "topic": "Tìm kiếm nhị phân & Đếm cặp",
    "difficulty": "Dễ",
    "title": "[Sắp xếp - Tìm Kiếm]. Bài 26. Tìm kiếm cặp số có hiệu bằng X",
    "description": "Cho mảng $A$ gồm $N$ phần tử và số nguyên dương $X$. Kiểm tra xem có tồn tại cặp phần tử sao cho $A[i] - A[j] = X$ hay không. Nếu tồn tại in `1`, ngược lại in `-1`.",
    "inputFormat": "Dòng 1: hai số nguyên dương N và X.\nDòng 2: N phần tử của mảng A.",
    "outputFormat": "In ra `1` nếu tìm thấy, ngược lại in `-1`.",
    "examplesInline": [
      "5 3 / 1 1 2 3 5 → 1 (5 - 2 = 3)"
    ],
    "constraints": [
      "1 ≤ N ≤ 10^5",
      "1 ≤ X, A[i] ≤ 10^5"
    ],
    "note": "Lưu tất cả phần tử vào `s = set(a)` và kiểm tra `any((v + x) in s for v in s)` (vì $X \\ge 1$ nên `v + x != v`).",
    "hints": [
      "Dùng `set` để đạt độ phức tạp $O(N)$, hoặc sắp xếp và dùng 2 con trỏ / tìm kiếm nhị phân."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\ndata = list(map(int, sys.stdin.read().split()))\nn, x = data[0], data[1]\ns = set(data[2:2+n])\nprint(1 if any((v + x) in s for v in s) else -1)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5 3\n1 1 2 3 5",
        "expectedOutput": "1",
        "explanation": "5 - 2 = 3."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "4 10\n1 2 3 4",
        "expectedOutput": "-1"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "5 1\n10 20 30 40 41",
        "expectedOutput": "1"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "3 5\n5 5 5",
        "expectedOutput": "-1"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "2 7\n10 3",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "id": 17,
    "code": "SS30",
    "topic": "Sắp xếp ứng dụng",
    "difficulty": "Trung bình",
    "title": "[Sắp xếp - Tìm Kiếm]. Bài 30. Đèn lồng",
    "description": "Một con đường thẳng dài $l$ (từ tọa độ $0$ đến $l$) được thắp sáng bởi $n$ chiếc đèn lồng đặt tại các vị trí $a_1, \\dots, a_n$. Mỗi đèn chiếu sáng khoảng cách tối đa $d$ về cả hai phía. Hãy tìm bán kính ánh sáng tối thiểu $d$ để chiếu sáng toàn bộ con đường $[0, l]$.",
    "inputFormat": "Dòng 1: hai số nguyên n và l.\nDòng 2: n số nguyên a1, ..., an (0 ≤ ai ≤ l).",
    "outputFormat": "In ra bán kính d tối thiểu với đúng 10 chữ số sau dấu phẩy.",
    "examplesInline": [
      "7 15 / 15 5 3 7 9 14 0 → 2.5000000000"
    ],
    "constraints": [
      "1 ≤ n ≤ 10^5",
      "1 ≤ l ≤ 10^9",
      "0 ≤ a_i ≤ l"
    ],
    "note": "Sắp xếp các vị trí đèn tăng dần. Đáp án là giá trị lớn nhất giữa: khoảng cách đầu đường `a[0]`, khoảng cách cuối đường `l - a[-1]`, và nửa khoảng cách lớn nhất giữa 2 đèn liên tiếp `max(a[i] - a[i-1]) / 2`.",
    "hints": [
      "In kết quả bằng `print(f'{ans:.10f}')`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\ndata = list(map(int, sys.stdin.read().split()))\nn, l = data[0], data[1]\na = sorted(data[2:2+n])\nans = max(a[0], l - a[-1])\nfor i in range(1, n):\n    gap = (a[i] - a[i - 1]) / 2.0\n    if gap > ans:\n        ans = gap\nprint(f'{ans:.10f}')\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "7 15\n15 5 3 7 9 14 0",
        "expectedOutput": "2.5000000000",
        "explanation": "Khoảng hở lớn nhất giữa 2 đèn là 9 và 14 → d = (14 - 9)/2 = 2.5."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2 5\n2 5",
        "expectedOutput": "2.0000000000"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1 10\n3",
        "expectedOutput": "7.0000000000"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "3 10\n0 5 10",
        "expectedOutput": "2.5000000000"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "2 100\n0 100",
        "expectedOutput": "50.0000000000"
      }
    ]
  },
  {
    "id": 18,
    "code": "SS31",
    "topic": "Hai con trỏ & Tham lam",
    "difficulty": "Dễ",
    "title": "[Sắp xếp - Tìm Kiếm]. Bài 31. Dragon",
    "description": "Kirito có sức mạnh ban đầu là $s$ và cần đánh bại $n$ con rồng theo thứ tự bất kỳ. Con rồng thứ $i$ có sức mạnh $x_i$ và thưởng thêm sức mạnh $y_i$ khi bị đánh bại. Kirito thắng con rồng $i$ **khi và chỉ khi** sức mạnh hiện tại **lớn hơn hẳn** $x_i$ (`s > x_i`), khi đó `s += y_i`. Kiểm tra xem Kirito có thể đánh bại tất cả $n$ con rồng hay không.",
    "inputFormat": "Dòng 1: hai số nguyên n và s.\nN dòng tiếp theo, mỗi dòng chứa 2 số nguyên xi và yi.",
    "outputFormat": "In ra `YES` nếu Kirito đánh bại được tất cả, ngược lại in `NO`.",
    "examplesInline": [
      "n=2, s=2 / (1, 99), (100, 0) → YES"
    ],
    "constraints": [
      "1 ≤ s ≤ 10^6",
      "1 ≤ n ≤ 10^5",
      "1 ≤ x_i ≤ 10^4",
      "0 ≤ y_i ≤ 10^4"
    ],
    "note": "Tham lam: luôn đánh con rồng có sức mạnh $x_i$ nhỏ nhất trước! Sắp xếp các cặp `(x_i, y_i)` tăng dần theo `x_i`.",
    "hints": [
      "Chú ý điều kiện thắng là `s > x_i` (nếu `s <= x_i` là thua ngay và in `NO`)."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\ndata = list(map(int, sys.stdin.read().split()))\nn, s = data[0], data[1]\ndragons = [(data[2 + 2*i], data[3 + 2*i]) for i in range(n)]\ndragons.sort()\nok = True\nfor x, y in dragons:\n    if s > x:\n        s += y\n    else:\n        ok = False\n        break\nprint('YES' if ok else 'NO')\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "2 2\n1 99\n100 0",
        "expectedOutput": "YES",
        "explanation": "Đánh rồng (1, 99) → s = 101 > 100 → thắng rồng thứ 2."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2 10\n10 5\n5 1",
        "expectedOutput": "YES"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "3 5\n4 3\n7 10\n15 2",
        "expectedOutput": "YES"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1 10\n10 100",
        "expectedOutput": "NO"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "3 2\n1 1\n2 2\n4 5",
        "expectedOutput": "YES"
      }
    ]
  },
  {
    "id": 19,
    "code": "SS35",
    "topic": "Hai con trỏ & Tham lam",
    "difficulty": "Trung bình",
    "title": "[Sắp xếp - Tìm Kiếm]. Bài 35. Xếp trẻ",
    "description": "Có $n$ đứa trẻ với cân nặng $p_1, \\dots, p_n$ muốn đi đu quay. Mỗi chiếc thuyền gondola chở được **1 hoặc 2 đứa trẻ** và tổng cân nặng trên mỗi thuyền không được vượt quá $x$. Tính số lượng thuyền gondola tối thiểu cần thiết.",
    "inputFormat": "Dòng 1: hai số nguyên dương n và x.\nDòng 2: n số nguyên p1, ..., pn.",
    "outputFormat": "In ra số lượng thuyền gondola tối thiểu.",
    "examplesInline": [
      "4 10 / 7 2 3 9 → 3"
    ],
    "constraints": [
      "1 ≤ n ≤ 2 × 10^5",
      "1 ≤ p_i ≤ x ≤ 10^9"
    ],
    "note": "Sắp xếp cân nặng tăng dần, dùng 2 con trỏ `l = 0, r = n - 1`: luôn xếp trẻ nặng nhất `r` lên thuyền; nếu ghép được thêm trẻ nhẹ nhất `l` (`p[l] + p[r] <= x`) thì tăng `l += 1`, sau đó giảm `r -= 1` và tăng số thuyền.",
    "hints": [
      "Mỗi bước vòng `while l <= r` tương ứng đúng 1 chiếc thuyền."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\ndata = list(map(int, sys.stdin.read().split()))\nn, x = data[0], data[1]\np = sorted(data[2:2+n])\nl, r = 0, n - 1\nboats = 0\nwhile l <= r:\n    if l < r and p[l] + p[r] <= x:\n        l += 1\n    r -= 1\n    boats += 1\nprint(boats)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "4 10\n7 2 3 9",
        "expectedOutput": "3",
        "explanation": "3 thuyền: (2, 7), (3), (9)."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "4 10\n5 5 5 5",
        "expectedOutput": "2"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "5 10\n10 10 10 10 10",
        "expectedOutput": "5"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "6 10\n1 2 3 7 8 9",
        "expectedOutput": "3"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1 5\n5",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "id": 20,
    "code": "SS24",
    "topic": "Hai con trỏ & Tham lam",
    "difficulty": "Dễ",
    "title": "[Sắp xếp - Tìm Kiếm]. Bài 24. Biểu thức nhỏ nhất",
    "description": "Cho dãy $n$ số nguyên không âm $a_1, a_2, \\dots, a_n$ viết thành một hàng ngang. Giữa hai số liên tiếp có một khoảng trống (tổng cộng $n - 1$ khoảng trống). Hãy đặt đúng $k$ dấu cộng (`+`) và $(n - 1 - k)$ dấu trừ (`-`) vào các khoảng trống để nhận được biểu thức có **giá trị lớn nhất**.\n\nVí dụ: dãy `28, 9, 5, 1, 69` với $k = 2$: cách đặt `28 + 9 - 5 - 1 + 69 = 100` là lớn nhất.",
    "inputFormat": "Dòng 1: hai số nguyên dương n và k.\nDòng 2: n số nguyên không âm a1, ..., an.",
    "outputFormat": "In ra giá trị lớn nhất của biểu thức.",
    "examplesInline": [
      "6 3 / 9560 5571 9008 3649 1473 3782 → 22799"
    ],
    "constraints": [
      "1 ≤ k < n ≤ 10^5",
      "0 ≤ a[i] ≤ 10^6"
    ],
    "note": "Phần tử đầu tiên `a[0]` luôn mang dấu `+`. Trong `n - 1` phần tử còn lại `a[1:]`, sắp xếp **giảm dần**: lấy `k` số lớn nhất mang dấu `+` và `n - 1 - k` số còn lại mang dấu `-`.",
    "hints": [
      "`rest = sorted(a[1:], reverse=True); print(a[0] + sum(rest[:k]) - sum(rest[k:]))`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\ndata = list(map(int, sys.stdin.read().split()))\nn, k = data[0], data[1]\na = data[2:2+n]\nrest = sorted(a[1:], reverse=True)\nprint(a[0] + sum(rest[:k]) - sum(rest[k:]))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "6 3\n9560 5571 9008 3649 1473 3782",
        "expectedOutput": "22799",
        "explanation": "9560 + (9008 + 5571 + 3782) - (3649 + 1473) = 22799."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "5 2\n28 9 5 1 69",
        "expectedOutput": "100"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "3 1\n10 5 20",
        "expectedOutput": "25"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "4 3\n1 2 3 4",
        "expectedOutput": "10"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "4 1\n100 10 20 30",
        "expectedOutput": "100"
      }
    ]
  }
];
