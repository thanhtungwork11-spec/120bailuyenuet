// Bộ 31 bài tập Luyện Viết Code — Bài 8: Hàm & Lý Thuyết Số (28Tech Contest 3)
window.CODING8_PROBLEMS = [
  {
    "id": 1,
    "code": "NT01",
    "topic": "Số nguyên tố",
    "difficulty": "Dễ",
    "title": "[Hàm, Lý Thuyết Số]. Bài 1. Kiểm Tra Số Nguyên Tố",
    "description": "Kiểm tra một số nguyên không âm $N$ có phải là số nguyên tố hay không.",
    "inputFormat": "Dòng duy nhất chứa số nguyên không âm N.",
    "outputFormat": "In ra `YES` nếu N là số nguyên tố, ngược lại in `NO`.",
    "examplesInline": [
      "999999999 → NO",
      "17 → YES"
    ],
    "constraints": [
      "0 ≤ N ≤ 10^9"
    ],
    "note": "Số 0 và 1 không phải số nguyên tố. Kiểm tra chia hết tới `math.isqrt(n)` có độ phức tạp $O(\\sqrt{N})$.",
    "hints": [
      "Viết hàm `is_prime(n)` duyệt `i` từ `2` tới `math.isqrt(n)`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import math\nn = int(input())\ndef is_prime(x):\n    if x < 2: return False\n    for i in range(2, math.isqrt(x) + 1):\n        if x % i == 0: return False\n    return True\nprint('YES' if is_prime(n) else 'NO')\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "999999999",
        "expectedOutput": "NO",
        "explanation": "999999999 chia hết cho 9 nên không phải số nguyên tố."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "17",
        "expectedOutput": "YES"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "0",
        "expectedOutput": "NO"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1",
        "expectedOutput": "NO"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "2",
        "expectedOutput": "YES"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "1000000007",
        "expectedOutput": "YES"
      }
    ]
  },
  {
    "id": 2,
    "code": "NT15",
    "topic": "Phân tích thừa số nguyên tố",
    "difficulty": "Trung bình",
    "title": "[Hàm, Lý Thuyết Số]. Bài 15. Số Sphenic",
    "description": "Số nguyên dương $N$ được gọi là **số Sphenic** nếu $N$ được phân tích duy nhất dưới dạng tích của **ba thừa số nguyên tố khác nhau**. Ví dụ $N = 30 = 2 \\times 3 \\times 5$ là số Sphenic; $N = 60 = 2 \\times 2 \\times 3 \\times 5$ không phải số Sphenic.\n\nCho số tự nhiên $N$, kiểm tra xem $N$ có phải số Sphenic hay không.",
    "inputFormat": "Một số nguyên dương N.",
    "outputFormat": "Đưa ra `1` nếu N là số Sphenic, ngược lại đưa ra `0`.",
    "examplesInline": [
      "30 → 1",
      "999923001838986077 → 1"
    ],
    "constraints": [
      "1 ≤ N ≤ 10^18"
    ],
    "note": "Phân tích thừa số nguyên tố của $N$: nếu có bất kỳ thừa số nào có số mũ $\\ge 2$ thì trả về `0`; cuối cùng kiểm tra tổng số thừa số nguyên tố phân biệt đúng bằng `3`.",
    "hints": [
      "Duyệt `i` từ `2` đến `isqrt(n)`: nếu `n % i == 0`, đếm số mũ `cnt`; nếu `cnt > 1` trả `0`, ngược lại tăng số thừa số phân biệt."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\ndistinct = 0\nok = True\nd = 2\nwhile d * d <= n:\n    if n % d == 0:\n        cnt = 0\n        while n % d == 0:\n            cnt += 1\n            n //= d\n        if cnt > 1:\n            ok = False\n            break\n        distinct += 1\n        if distinct > 3:\n            ok = False\n            break\n    d += 1 if d == 2 else 2\nif ok and n > 1:\n    distinct += 1\nprint(1 if (ok and distinct == 3) else 0)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "999923001838986077",
        "expectedOutput": "1",
        "explanation": "999923001838986077 = 999979 × 999983 × 1000003 (3 số nguyên tố khác nhau)."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "30",
        "expectedOutput": "1"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "60",
        "expectedOutput": "0"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "42",
        "expectedOutput": "1"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1",
        "expectedOutput": "0"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "210",
        "expectedOutput": "0"
      }
    ]
  },
  {
    "id": 3,
    "code": "NT12",
    "topic": "Phân tích thừa số nguyên tố",
    "difficulty": "Dễ",
    "title": "[Hàm, Lý Thuyết Số]. Bài 12. Phân tích thừa số nguyên tố",
    "description": "Hãy phân tích một số nguyên dương $N$ thành tích các thừa số nguyên tố kèm số mũ.",
    "inputFormat": "Một số nguyên dương N.",
    "outputFormat": "In ra phân tích thừa số nguyên tố của N theo định dạng `p1^e1 * p2^e2 * ...`.",
    "examplesInline": [
      "60 → 2^2 * 3^1 * 5^1"
    ],
    "constraints": [
      "2 ≤ N ≤ 10^16"
    ],
    "note": "Giữa các thừa số có dấu cách và dấu sao: `' * '.join(parts)`.",
    "hints": [
      "Duyệt `d` từ `2` đến `isqrt(n)`, đếm số mũ `e` của mỗi thừa số chia hết và lưu `f'{d}^{e}'`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\nparts = []\nd = 2\nwhile d * d <= n:\n    if n % d == 0:\n        cnt = 0\n        while n % d == 0:\n            cnt += 1\n            n //= d\n        parts.append(f'{d}^{cnt}')\n    d += 1 if d == 2 else 2\nif n > 1:\n    parts.append(f'{n}^1')\nprint(' * '.join(parts))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "60",
        "expectedOutput": "2^2 * 3^1 * 5^1",
        "explanation": "60 = 2² × 3¹ × 5¹."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2",
        "expectedOutput": "2^1"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "100",
        "expectedOutput": "2^2 * 5^2"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "999999937",
        "expectedOutput": "999999937^1"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "360",
        "expectedOutput": "2^3 * 3^2 * 5^1"
      }
    ]
  },
  {
    "id": 4,
    "code": "NT17",
    "topic": "Phân tích thừa số nguyên tố",
    "difficulty": "Dễ",
    "title": "[Hàm, Lý Thuyết Số]. Bài 17. Ước số nguyên tố lớn nhất",
    "description": "Tìm ước số nguyên tố lớn nhất của một số nguyên dương $N$ cho nhiều bộ test.",
    "inputFormat": "Dòng đầu tiên là số lượng test case T.\nT dòng tiếp theo, mỗi dòng là một số nguyên dương N.",
    "outputFormat": "Với mỗi test case in ra ước số nguyên tố lớn nhất của N trên một dòng.",
    "examplesInline": [
      "T = 2, N = 10, 17 →\n5\n17"
    ],
    "constraints": [
      "1 ≤ T ≤ 500",
      "2 ≤ N ≤ 10^7"
    ],
    "note": "Với mỗi số $N$, phân tích thừa số nguyên tố tới $\\sqrt{N}$ để lấy thừa số lớn nhất.",
    "hints": [
      "Viết hàm `largest_prime_factor(n)` rồi gọi cho từng test case."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\ndata = list(map(int, sys.stdin.read().split()))\nt = data[0]\ndef lpf(n):\n    ans = 1\n    d = 2\n    while d * d <= n:\n        while n % d == 0:\n            ans = d\n            n //= d\n        d += 1 if d == 2 else 2\n    return n if n > 1 else ans\nprint('\\n'.join(str(lpf(x)) for x in data[1:1+t]))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "2\n10\n17",
        "expectedOutput": "5\n17",
        "explanation": "Ước nguyên tố lớn nhất của 10 là 5, của 17 là 17."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "3\n2\n100\n9999991",
        "expectedOutput": "2\n5\n9999991"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "4\n64\n81\n30\n13195",
        "expectedOutput": "2\n3\n5\n29"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1\n999999",
        "expectedOutput": "37"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "2\n49\n121",
        "expectedOutput": "7\n11"
      }
    ]
  },
  {
    "id": 5,
    "code": "NT16",
    "topic": "Phân tích thừa số nguyên tố",
    "difficulty": "Trung bình",
    "title": "[Hàm, Lý Thuyết Số]. Bài 16. Số Smith",
    "description": "Cho số tự nhiên $N$. Một số được gọi là **số Smith** nếu $N$ **không phải là số nguyên tố** (và $N > 1$) và có tổng các chữ số của $N$ bằng tổng các chữ số của tất cả các thừa số nguyên tố trong phân tích của $N$. Ví dụ $N = 666 = 2 \\times 3 \\times 3 \\times 37$ có tổng chữ số $6+6+6=18$ và $2+3+3+(3+7)=18$.",
    "inputFormat": "Dòng duy nhất chứa số nguyên dương N.",
    "outputFormat": "In ra `YES` nếu N là số Smith, ngược lại in `NO`.",
    "examplesInline": [
      "22 → YES (2+2 = 2 + (1+1) = 4)",
      "666 → YES"
    ],
    "constraints": [
      "1 ≤ N ≤ 10^8"
    ],
    "note": "Chú ý số nguyên tố (như 2, 3, 5, 7, 11) và số 1 KHÔNG phải là số Smith.",
    "hints": [
      "Kiểm tra `not is_prime(n)` và `n > 1`, sau đó phân tích thừa số nguyên tố cộng dồn `digit_sum(p)`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\ndef dsum(x):\n    s = 0\n    while x:\n        s += x % 10\n        x //= 10\n    return s\ntmp = n\np_sum = 0\nfactors = 0\nd = 2\nwhile d * d <= tmp:\n    while tmp % d == 0:\n        p_sum += dsum(d)\n        factors += 1\n        tmp //= d\n    d += 1 if d == 2 else 2\nif tmp > 1:\n    p_sum += dsum(tmp)\n    factors += 1\nprint('YES' if (factors >= 2 and p_sum == dsum(n)) else 'NO')\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "22",
        "expectedOutput": "YES",
        "explanation": "22 = 2 × 11; 2+2 = 4 và 2 + (1+1) = 4."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "666",
        "expectedOutput": "YES"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "7",
        "expectedOutput": "NO"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "4",
        "expectedOutput": "YES"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "12",
        "expectedOutput": "NO"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "1",
        "expectedOutput": "NO"
      }
    ]
  },
  {
    "id": 6,
    "code": "NT23",
    "topic": "Ước số & Số chính phương",
    "difficulty": "Dễ",
    "title": "[Hàm, Lý Thuyết Số]. Bài 23. Tổng ước số",
    "description": "Tính tổng tất cả các ước số nguyên dương của số nguyên dương $N$.",
    "inputFormat": "Một dòng chứa số nguyên dương N.",
    "outputFormat": "In ra tổng các ước số của N.",
    "examplesInline": [
      "100 → 217",
      "28 → 56"
    ],
    "constraints": [
      "1 ≤ N ≤ 10^12"
    ],
    "note": "Duyệt `i` từ `1` tới `math.isqrt(n)`: nếu `n % i == 0`, cộng `i` và nếu `i != n // i` thì cộng thêm `n // i`.",
    "hints": [
      "Dùng vòng lặp `range(1, math.isqrt(n) + 1)` để đạt độ phức tạp $O(\\sqrt{N})$."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import math\nn = int(input())\ns = 0\nfor i in range(1, math.isqrt(n) + 1):\n    if n % i == 0:\n        s += i\n        if i != n // i:\n            s += n // i\nprint(s)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "100",
        "expectedOutput": "217",
        "explanation": "1+2+4+5+10+20+25+50+100 = 217."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "28",
        "expectedOutput": "56"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1",
        "expectedOutput": "1"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "12",
        "expectedOutput": "28"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "999999937",
        "expectedOutput": "999999938"
      }
    ]
  },
  {
    "id": 7,
    "code": "NT20",
    "topic": "Ước số & Số chính phương",
    "difficulty": "Dễ",
    "title": "[Hàm, Lý Thuyết Số]. Bài 20. Số Chính Phương",
    "description": "Kiểm tra một số nguyên dương $N$ có phải là số chính phương hay không.",
    "inputFormat": "Dòng duy nhất chứa số nguyên dương N.",
    "outputFormat": "In ra `YES` nếu N là số chính phương, ngược lại in `NO`.",
    "examplesInline": [
      "169 → YES"
    ],
    "constraints": [
      "1 ≤ N ≤ 10^18"
    ],
    "note": "Với $N \\le 10^{18}$, **không dùng `int(n ** 0.5)`** vì sai số dấu phẩy động float 64-bit; hãy dùng `math.isqrt(n)`!",
    "hints": [
      "Tính `r = math.isqrt(n)` rồi kiểm tra `r * r == n`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import math\nn = int(input())\nr = math.isqrt(n)\nprint('YES' if r * r == n else 'NO')\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "169",
        "expectedOutput": "YES",
        "explanation": "169 = 13²."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "100",
        "expectedOutput": "YES"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "99",
        "expectedOutput": "NO"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1000000000000000000",
        "expectedOutput": "YES"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "999999999999999999",
        "expectedOutput": "NO"
      }
    ]
  },
  {
    "id": 8,
    "code": "NT21",
    "topic": "Ước số & Số chính phương",
    "difficulty": "Dễ",
    "title": "[Hàm, Lý Thuyết Số]. Bài 21. Số Chính Phương trong đoạn",
    "description": "In ra tất cả các số chính phương nằm trong đoạn $[a, b]$.",
    "inputFormat": "Một dòng chứa hai số nguyên dương a và b.",
    "outputFormat": "In ra các số chính phương trong đoạn [a, b] trên một dòng, cách nhau bởi một dấu cách.",
    "examplesInline": [
      "10 20 → 16"
    ],
    "constraints": [
      "1 ≤ a ≤ b ≤ 10^12"
    ],
    "note": "Tìm `lo = math.isqrt(a)` (nếu `lo * lo < a` thì `lo += 1`) và `hi = math.isqrt(b)`, rồi in `k * k` với `k` từ `lo` đến `hi`.",
    "hints": [
      "Duyệt theo căn bậc hai `k` thay vì duyệt từng số từ `a` đến `b`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import math\na, b = map(int, input().split())\nlo = math.isqrt(a)\nif lo * lo < a:\n    lo += 1\nhi = math.isqrt(b)\nprint(*(k * k for k in range(lo, hi + 1)))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "10 20",
        "expectedOutput": "16",
        "explanation": "Chỉ có 16 = 4² trong đoạn [10, 20]."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1 25",
        "expectedOutput": "1 4 9 16 25"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "9 36",
        "expectedOutput": "9 16 25 36"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "100 150",
        "expectedOutput": "100 121 144"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "999990000000 1000000000000",
        "expectedOutput": "999990000025 999992000016 999994000009 999996000004 999998000001 1000000000000"
      }
    ]
  },
  {
    "id": 9,
    "code": "NT22",
    "topic": "Ước số & Số chính phương",
    "difficulty": "Dễ",
    "title": "[Hàm, Lý Thuyết Số]. Bài 22. Số Chính Phương 3",
    "description": "Đếm số lượng các số chính phương nằm trong đoạn $[a, b]$.",
    "inputFormat": "Một dòng chứa hai số nguyên dương a và b.",
    "outputFormat": "In ra số lượng số chính phương trong đoạn [a, b].",
    "examplesInline": [
      "1 1000000000 → 31622"
    ],
    "constraints": [
      "1 ≤ a ≤ b ≤ 10^18"
    ],
    "note": "Số lượng số chính phương trong $[a, b]$ là `math.isqrt(b) - math.isqrt(a - 1)` — độ phức tạp $O(1)$!",
    "hints": [
      "Dùng công thức `math.isqrt(b) - math.isqrt(a - 1)` để tránh sai số float với $10^{18}$."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import math\na, b = map(int, input().split())\nprint(math.isqrt(b) - math.isqrt(a - 1))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "1 1000000000",
        "expectedOutput": "31622",
        "explanation": "isqrt(10^9) - isqrt(0) = 31622."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "10 20",
        "expectedOutput": "1"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1 100",
        "expectedOutput": "10"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "10 15",
        "expectedOutput": "0"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1 1000000000000000000",
        "expectedOutput": "1000000000"
      }
    ]
  },
  {
    "id": 10,
    "code": "NT25",
    "topic": "Ước số & Số chính phương",
    "difficulty": "Dễ",
    "title": "[Hàm, Lý Thuyết Số]. Bài 25. Số có số lượng ước là số lẻ",
    "description": "Kiểm tra xem một số nguyên dương $N$ có số lượng ước số là số lẻ hay không.",
    "inputFormat": "Dòng duy nhất chứa số nguyên dương N.",
    "outputFormat": "In ra `YES` nếu N có số lượng ước là số lẻ, ngược lại in `NO`.",
    "examplesInline": [
      "100 → YES (100 có 9 ước)"
    ],
    "constraints": [
      "1 ≤ N ≤ 10^18"
    ],
    "note": "Các ước của $N$ luôn đi theo từng cặp $(d, N/d)$, nên $N$ có số lượng ước lẻ **khi và chỉ khi** $N$ là số chính phương.",
    "hints": [
      "Kiểm tra `r = math.isqrt(n); r * r == n`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import math\nn = int(input())\nr = math.isqrt(n)\nprint('YES' if r * r == n else 'NO')\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "100",
        "expectedOutput": "YES",
        "explanation": "100 = 10² có 9 ước số (lẻ)."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1",
        "expectedOutput": "YES"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "12",
        "expectedOutput": "NO"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "999999998000000001",
        "expectedOutput": "YES"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "999999998000000002",
        "expectedOutput": "NO"
      }
    ]
  },
  {
    "id": 11,
    "code": "NT06",
    "topic": "Số nguyên tố",
    "difficulty": "Trung bình",
    "title": "[Hàm, Lý Thuyết Số]. Bài 6. Số thuần nguyên tố",
    "description": "Một số được coi là **thuần nguyên tố** nếu nó là số nguyên tố, tất cả các chữ số của nó đều là số nguyên tố (`2, 3, 5, 7`) và tổng các chữ số của nó cũng là một số nguyên tố.\n\nĐếm xem trong đoạn $[a, b]$ có bao nhiêu số thuần nguyên tố.",
    "inputFormat": "Một dòng chứa hai số nguyên dương a và b cách nhau một khoảng trắng.",
    "outputFormat": "In ra số lượng các số thuần nguyên tố trong đoạn [a, b].",
    "examplesInline": [
      "2345 6789 → 15"
    ],
    "constraints": [
      "1 ≤ a ≤ b ≤ 10^7"
    ],
    "note": "Kiểm tra điều kiện chữ số và tổng chữ số **trước** khi kiểm tra tính nguyên tố của bản thân số $x$ để tiết kiệm thời gian rất nhiều!",
    "hints": [
      "Viết hàm kiểm tra chữ số thuộc `{2, 3, 5, 7}` và tổng chữ số nguyên tố trước, sau đó mới gọi `is_prime(x)`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import math\na, b = map(int, input().split())\ndef is_prime(x):\n    if x < 2: return False\n    if x % 2 == 0: return x == 2\n    for i in range(3, math.isqrt(x) + 1, 2):\n        if x % i == 0: return False\n    return True\nPRIME_DIGITS = {'2', '3', '5', '7'}\ncnt = 0\nfor x in range(a, b + 1):\n    s = str(x)\n    if all(ch in PRIME_DIGITS for ch in s):\n        if is_prime(sum(int(ch) for ch in s)) and is_prime(x):\n            cnt += 1\nprint(cnt)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "2345 6789",
        "expectedOutput": "15",
        "explanation": "Trong [2345, 6789] có đúng 15 số thuần nguyên tố."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1 100",
        "expectedOutput": "5"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "10 50",
        "expectedOutput": "1"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "100 500",
        "expectedOutput": "5"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1 10",
        "expectedOutput": "4"
      }
    ]
  },
  {
    "id": 12,
    "code": "NT27",
    "topic": "Số đẹp & Thuận nghịch",
    "difficulty": "Trung bình",
    "title": "[Hàm, Lý Thuyết Số]. Bài 27. Số thuận nghịch có 3 ước nguyên tố",
    "description": "Một số được coi là **đẹp** nếu nó là số thuận nghịch và có **ít nhất 3 ước số nguyên tố khác nhau**. Viết chương trình in ra các số đẹp trong đoạn $[a, b]$; nếu không tồn tại số nào thì in `-1`.",
    "inputFormat": "Một dòng chứa hai số nguyên dương a và b.",
    "outputFormat": "In ra các số đẹp trên một dòng cách nhau bởi dấu cách; nếu không có in `-1`.",
    "examplesInline": [
      "1 1000 → 66 222 252 282 414 ... 969"
    ],
    "constraints": [
      "1 ≤ a ≤ b ≤ 10^7"
    ],
    "note": "Kiểm tra thuận nghịch `str(x) == str(x)[::-1]` trước (rất ít số thuận nghịch), sau đó mới đếm số ước nguyên tố phân biệt của $x$.",
    "hints": [
      "Duyệt `x` từ `a` đến `b` (hoặc sinh trực tiếp số thuận nghịch) rồi đếm số ước nguyên tố phân biệt `>= 3`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "a, b = map(int, input().split())\ndef has_3_prime_factors(x):\n    cnt = 0\n    d = 2\n    while d * d <= x:\n        if x % d == 0:\n            cnt += 1\n            if cnt >= 3: return True\n            while x % d == 0:\n                x //= d\n        d += 1 if d == 2 else 2\n    if x > 1:\n        cnt += 1\n    return cnt >= 3\nres = []\nfor x in range(a, b + 1):\n    s = str(x)\n    if s == s[::-1] and has_3_prime_factors(x):\n        res.append(str(x))\nprint(' '.join(res) if res else '-1')\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "1 1000",
        "expectedOutput": "66 222 252 282 414 434 444 474 494 525 555 585 595 606 616 636 646 666 696 777 828 858 868 888 969",
        "explanation": "Các số thuận nghịch có ≥ 3 ước nguyên tố trong [1, 1000]."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1 50",
        "expectedOutput": "-1"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "50 300",
        "expectedOutput": "66 222 252 282"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1000 2000",
        "expectedOutput": "1001 1221 1551 1771 1881"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "60 70",
        "expectedOutput": "66"
      }
    ]
  },
  {
    "id": 13,
    "code": "NT28",
    "topic": "Số đẹp & Thuận nghịch",
    "difficulty": "Dễ",
    "title": "[Hàm, Lý Thuyết Số]. Bài 28. Số Lộc Phát",
    "description": "Một số được gọi là **số lộc phát** nếu nó chỉ chứa các chữ số `0`, `6`, `8`. Nhập vào một số nguyên không âm $N$, kiểm tra xem $N$ có phải số lộc phát hay không.",
    "inputFormat": "Dòng duy nhất chứa số nguyên không âm N.",
    "outputFormat": "In ra `1` nếu N là số lộc phát, ngược lại in `0`.",
    "examplesInline": [
      "60806 → 1",
      "168 → 0"
    ],
    "constraints": [
      "0 ≤ N ≤ 10^18"
    ],
    "note": "Kiểm tra mọi chữ số trong `str(n)` đều thuộc tập `{'0', '6', '8'}`.",
    "hints": [
      "Dùng `all(c in '068' for c in input().strip())`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "s = input().strip()\nprint(1 if all(c in '068' for c in s) else 0)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "60806",
        "expectedOutput": "1",
        "explanation": "60806 chỉ gồm các chữ số 0, 6, 8."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "0",
        "expectedOutput": "1"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "888866660000",
        "expectedOutput": "1"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "168",
        "expectedOutput": "0"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "689",
        "expectedOutput": "0"
      }
    ]
  },
  {
    "id": 14,
    "code": "NT29",
    "topic": "Số đẹp & Thuận nghịch",
    "difficulty": "Dễ",
    "title": "[Hàm, Lý Thuyết Số]. Bài 29. Số thuận nghịch, lộc phát",
    "description": "Một số được coi là **đẹp** nếu thỏa mãn đồng thời 3 điều kiện:\n• Là số thuận nghịch.\n• Có chứa ít nhất một chữ số `6`.\n• Tổng các chữ số của nó có chữ số cuối cùng là `8` (`sum_digits % 10 == 8`).\n\nLiệt kê tất cả các số đẹp trong đoạn $[a, b]$.",
    "inputFormat": "Một dòng chứa hai số nguyên dương a và b.",
    "outputFormat": "Liệt kê các số đẹp trong đoạn [a, b] trên một dòng, cách nhau bởi dấu cách.",
    "examplesInline": [
      "1 400 → 161"
    ],
    "constraints": [
      "1 ≤ a ≤ b ≤ 10^6"
    ],
    "note": "Số 161 là thuận nghịch, có chữ số 6 và tổng chữ số `1+6+1 = 8` tận cùng bằng 8.",
    "hints": [
      "Kiểm tra chuỗi `s == s[::-1]`, `'6' in s` và `sum(int(c) for c in s) % 10 == 8`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "a, b = map(int, input().split())\nres = []\nfor x in range(a, b + 1):\n    s = str(x)\n    if s == s[::-1] and '6' in s and sum(int(c) for c in s) % 10 == 8:\n        res.append(s)\nprint(' '.join(res))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "1 400",
        "expectedOutput": "161",
        "explanation": "Trong [1, 400] chỉ có 161 thỏa mãn cả 3 điều kiện."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1 1000",
        "expectedOutput": "161 666"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2000 5000",
        "expectedOutput": "3663"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1 5000",
        "expectedOutput": "161 666 3663"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "500 2000",
        "expectedOutput": "666"
      }
    ]
  },
  {
    "id": 15,
    "code": "NT30",
    "topic": "Số nguyên tố",
    "difficulty": "Trung bình",
    "title": "[Hàm, Lý Thuyết Số]. Bài 30. Chữ số cuối cùng lớn nhất",
    "description": "Viết chương trình nhập vào số nguyên dương $n$ và liệt kê tất cả các số nguyên tố $\\le n$ có **chữ số cuối cùng lớn nhất** (tức chữ số hàng đơn vị $\\ge$ mọi chữ số còn lại của nó), đồng thời in ra số lượng các số thỏa mãn.",
    "inputFormat": "Dòng duy nhất chứa số nguyên dương n.",
    "outputFormat": "Dòng 1: liệt kê các số thỏa mãn cách nhau bởi dấu cách.\nDòng 2: số lượng số thỏa mãn.",
    "examplesInline": [
      "200 → 29 số (2 3 5 7 11 ... 199)"
    ],
    "constraints": [
      "1 ≤ n ≤ 10^7"
    ],
    "note": "Dùng Sàng Eratosthenes để lọc nhanh các số nguyên tố $\\le n$, rồi kiểm tra `last >= max_other_digits`.",
    "hints": [
      "Sàng số nguyên tố tới `n`, với mỗi số nguyên tố `p`, kiểm tra `s[-1] == max(s)`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\nsieve = bytearray(b'\\x01') * (n + 1)\nsieve[0:2] = b'\\x00\\x00'\nfor i in range(2, int(n ** 0.5) + 1):\n    if sieve[i]:\n        sieve[i * i : n + 1 : i] = b'\\x00' * (((n - i * i) // i) + 1)\nres = []\nfor p in range(2, n + 1):\n    if sieve[p]:\n        s = str(p)\n        if s[-1] == max(s):\n            res.append(s)\nprint(' '.join(res))\nprint(len(res))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "200",
        "expectedOutput": "2 3 5 7 11 13 17 19 23 29 37 47 59 67 79 89 101 103 107 109 113 127 137 139 149 157 167 179 199\n29",
        "explanation": "Có 29 số nguyên tố ≤ 200 có chữ số cuối lớn nhất."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "10",
        "expectedOutput": "2 3 5 7\n4"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "30",
        "expectedOutput": "2 3 5 7 11 13 17 19 23 29\n10"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "50",
        "expectedOutput": "2 3 5 7 11 13 17 19 23 29 37 47\n12"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "2",
        "expectedOutput": "2\n1"
      }
    ]
  },
  {
    "id": 16,
    "code": "NT41",
    "topic": "Số đẹp & Thuận nghịch",
    "difficulty": "Dễ",
    "title": "[Hàm, Lý Thuyết Số]. Bài 41. Số gần thuận nghịch",
    "description": "Một số được coi là **đẹp** (gần thuận nghịch) nếu chữ số đầu gấp đôi chữ số cuối hoặc ngược lại (`first == 2 * last` hoặc `last == 2 * first`), đồng thời các chữ số từ vị trí thứ 2 đến gần cuối tạo thành một số thuận nghịch.\n\nVí dụ: `36788766` và `12345654322` là các số đẹp.",
    "inputFormat": "Dòng duy nhất chứa số nguyên dương n.",
    "outputFormat": "In ra `YES` nếu n là số đẹp, ngược lại in `NO`.",
    "examplesInline": [
      "122222 → YES (1×2 = 2 và phần giữa 2222 thuận nghịch)"
    ],
    "constraints": [
      "99 ≤ n ≤ 10^18"
    ],
    "note": "Xử lý dưới dạng chuỗi `s`: kiểm tra `a = int(s[0])`, `b = int(s[-1])`, `(a == 2*b or b == 2*a)` và `mid = s[1:-1]; mid == mid[::-1]`.",
    "hints": [
      "Cắt phần giữa `mid = s[1:-1]` và kiểm tra `mid == mid[::-1]`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "s = input().strip()\na, b = int(s[0]), int(s[-1])\nmid = s[1:-1]\nprint('YES' if (a == 2 * b or b == 2 * a) and mid == mid[::-1] else 'NO')\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "122222",
        "expectedOutput": "YES",
        "explanation": "Chữ số cuối 2 = 2×1, phần giữa 2222 đối xứng."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "36788766",
        "expectedOutput": "YES"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "12345654322",
        "expectedOutput": "YES"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "12345",
        "expectedOutput": "NO"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "4002",
        "expectedOutput": "YES"
      }
    ]
  },
  {
    "id": 17,
    "code": "NT35",
    "topic": "Ước số & Bội số",
    "difficulty": "Dễ",
    "title": "[Hàm, Lý Thuyết Số]. Bài 35. Ước chung lớn nhất, bội chung nhỏ nhất",
    "description": "Tìm ước chung lớn nhất (UCLN) và bội chung nhỏ nhất (BCNN) của 2 số nguyên dương $a$ và $b$.",
    "inputFormat": "Một dòng chứa hai số nguyên dương a và b.",
    "outputFormat": "In ra `UCLN BCNN` trên cùng một dòng cách nhau bởi dấu cách.",
    "examplesInline": [
      "20 50 → 10 100"
    ],
    "constraints": [
      "1 ≤ a, b ≤ 10^12"
    ],
    "note": "Tính `g = math.gcd(a, b)` và `l = a // g * b`.",
    "hints": [
      "Dùng thuật toán Euclid hoặc `math.gcd(a, b)`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import math\na, b = map(int, input().split())\ng = math.gcd(a, b)\nprint(g, a // g * b)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "20 50",
        "expectedOutput": "10 100",
        "explanation": "ƯCLN(20, 50) = 10, BCNN(20, 50) = 100."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "12 18",
        "expectedOutput": "6 36"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "7 13",
        "expectedOutput": "1 91"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1000000000000 500000000000",
        "expectedOutput": "500000000000 1000000000000"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1 1",
        "expectedOutput": "1 1"
      }
    ]
  },
  {
    "id": 18,
    "code": "NT45",
    "topic": "Lý thuyết số nâng cao",
    "difficulty": "Trung bình",
    "title": "[Hàm, Lý Thuyết Số]. Bài 45. Biểu diễn số",
    "description": "Bạn được cung cấp một số nguyên dương $N$. Kiểm tra xem có thể biểu diễn $N$ dưới dạng tổng các số chỉ gồm toàn chữ số 1 như `11, 111, 1111, 11111, ...` (mỗi số dùng bao nhiêu lần tùy ý) hay không.\n\nVí dụ: `33 = 11 + 11 + 11`, `144 = 111 + 11 + 11 + 11`.",
    "inputFormat": "Dòng duy nhất chứa số nguyên dương N.",
    "outputFormat": "In ra `YES` nếu có thể biểu diễn, ngược lại in `NO`.",
    "examplesInline": [
      "144 → YES",
      "69 → NO"
    ],
    "constraints": [
      "1 ≤ N ≤ 10^9"
    ],
    "note": "Mọi số dạng `1111...` có $\\ge 4$ chữ số đều tách được thành tổng của `11` và `111` (ví dụ `1111 = 101×11`, `11111 = 1000×11 + 111`). Do đó chỉ cần kiểm tra xem có tồn tại `y` từ `0` đến `10` sao cho `N >= 111 * y` và `(N - 111 * y) % 11 == 0`.",
    "hints": [
      "Duyệt `y` từ `0` đến `10` (hoặc `N // 111` nếu nhỏ): kiểm tra `N - 111 * y >= 0` và `(N - 111 * y) % 11 == 0`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\nok = any(n >= 111 * y and (n - 111 * y) % 11 == 0 for y in range(11))\nprint('YES' if ok else 'NO')\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "144",
        "expectedOutput": "YES",
        "explanation": "144 = 111 + 11 + 11 + 11."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "69",
        "expectedOutput": "NO"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "33",
        "expectedOutput": "YES"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1111",
        "expectedOutput": "YES"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1099",
        "expectedOutput": "NO"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "1100",
        "expectedOutput": "YES"
      }
    ]
  },
  {
    "id": 19,
    "code": "NT26",
    "topic": "Lý thuyết số nâng cao",
    "difficulty": "Trung bình",
    "title": "[Hàm, Lý Thuyết Số]. Bài 26. Số Hoàn Hảo",
    "description": "**Số hoàn hảo** là số có tổng các ước thực sự (không tính chính nó) bằng chính số đó.\n\nTheo định lý Euclid–Euler, nếu $p$ và $2^p - 1$ đều là số nguyên tố thì $2^{p-1}(2^p - 1)$ là một số hoàn hảo. Kiểm tra xem $N$ ($1 \\le N \\le 9 \\times 10^{18}$) có phải số hoàn hảo hay không.",
    "inputFormat": "Dòng duy nhất chứa số nguyên dương N.",
    "outputFormat": "In ra `YES` nếu N là số hoàn hảo, ngược lại in `NO`.",
    "examplesInline": [
      "28 → YES (1 + 2 + 4 + 7 + 14 = 28)"
    ],
    "constraints": [
      "1 ≤ N ≤ 9 × 10^18"
    ],
    "note": "Vì $N$ có thể lên tới $9 \\times 10^{18}$, duyệt ước $O(\\sqrt{N})$ sẽ bị quá thời gian! Hãy sinh các số hoàn hảo theo công thức Euclid–Euler với $p \\in [2, 31]$.",
    "hints": [
      "Duyệt `p` từ `2` đến `31`: nếu `is_prime(p)` và `is_prime(2**p - 1)` thì `2**(p-1) * (2**p - 1)` là số hoàn hảo."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import math\nn = int(input())\ndef is_prime(x):\n    if x < 2: return False\n    for i in range(2, math.isqrt(x) + 1):\n        if x % i == 0: return False\n    return True\nperfect = set()\nfor p in range(2, 32):\n    if is_prime(p) and is_prime((1 << p) - 1):\n        perfect.add((1 << (p - 1)) * ((1 << p) - 1))\nprint('YES' if n in perfect else 'NO')\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "28",
        "expectedOutput": "YES",
        "explanation": "28 = 2² × (2³ - 1) là số hoàn hảo."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "6",
        "expectedOutput": "YES"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "496",
        "expectedOutput": "YES"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "2305843008139952128",
        "expectedOutput": "YES"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "100",
        "expectedOutput": "NO"
      }
    ]
  },
  {
    "id": 20,
    "code": "NT32",
    "topic": "Phân tích thừa số nguyên tố",
    "difficulty": "Dễ",
    "title": "[Hàm, Lý Thuyết Số]. Bài 32. Thừa số nguyên tố thứ K",
    "description": "Đưa ra thừa số nguyên tố thứ $k$ trong phân tích thừa số nguyên tố (tính cả các thừa số lặp lại theo thứ tự tăng dần) của số nguyên dương $n$. Ví dụ $n = 28 = 2 \\times 2 \\times 7$, với $k = 3$ kết quả là `7`.",
    "inputFormat": "Một dòng chứa hai số nguyên dương n và k.",
    "outputFormat": "In ra thừa số nguyên tố thứ k của n; nếu n có ít hơn k thừa số nguyên tố thì in `-1`.",
    "examplesInline": [
      "28 3 → 7",
      "8 5 → -1"
    ],
    "constraints": [
      "1 ≤ n, k ≤ 10^9"
    ],
    "note": "Trong lúc phân tích thừa số nguyên tố, mỗi lần chia hết cho `d` thì tăng biến đếm `cnt`; ngay khi `cnt == k` thì in `d` và dừng.",
    "hints": [
      "Đừng quên xét phần dư `n > 1` sau vòng lặp: nếu `cnt + 1 == k` thì kết quả là `n`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n, k = map(int, input().split())\ncnt = 0\nans = -1\nd = 2\nwhile d * d <= n:\n    while n % d == 0:\n        cnt += 1\n        if cnt == k:\n            ans = d\n            break\n        n //= d\n    if ans != -1:\n        break\n    d += 1 if d == 2 else 2\nif ans == -1 and n > 1:\n    cnt += 1\n    if cnt == k:\n        ans = n\nprint(ans)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "28 3",
        "expectedOutput": "7",
        "explanation": "28 = 2 × 2 × 7 → thừa số thứ 3 là 7."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "8 5",
        "expectedOutput": "-1"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "60 2",
        "expectedOutput": "2"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "60 4",
        "expectedOutput": "5"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "17 1",
        "expectedOutput": "17"
      }
    ]
  },
  {
    "id": 21,
    "code": "NT18",
    "topic": "Phân tích thừa số nguyên tố",
    "difficulty": "Trung bình",
    "title": "[Hàm, Lý Thuyết Số]. Bài 18. Bình phương nguyên tố 1",
    "description": "Một số được coi là **đẹp** khi nó đồng thời chia hết cho một số nguyên tố và chia hết cho bình phương của số nguyên tố đó (tức tồn tại ít nhất một ước nguyên tố $p$ sao cho $p^2 \\mid x$). Liệt kê các số đẹp trong đoạn $[a, b]$.",
    "inputFormat": "Một dòng chứa hai số nguyên dương a và b.",
    "outputFormat": "In ra các số đẹp trong đoạn [a, b] trên một dòng, cách nhau bởi dấu cách.",
    "examplesInline": [
      "4 50 → 4 8 9 12 16 18 20 24 25 27 28 32 36 40 44 45 48 49 50"
    ],
    "constraints": [
      "1 ≤ a ≤ b ≤ 10^6"
    ],
    "note": "Với mỗi số $x$ trong $[a, b]$, phân tích thừa số nguyên tố; hễ gặp thừa số nào có số mũ $\\ge 2$ thì $x$ là số đẹp.",
    "hints": [
      "Kiểm tra nếu tồn tại ước `d` sao cho `x % (d * d) == 0` trong lúc phân tích thừa số nguyên tố."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "a, b = map(int, input().split())\ndef is_beauty(x):\n    d = 2\n    while d * d <= x:\n        if x % d == 0:\n            cnt = 0\n            while x % d == 0:\n                cnt += 1\n                x //= d\n            if cnt >= 2:\n                return True\n        d += 1 if d == 2 else 2\n    return False\nprint(' '.join(str(x) for x in range(a, b + 1) if is_beauty(x)))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "4 50",
        "expectedOutput": "4 8 9 12 16 18 20 24 25 27 28 32 36 40 44 45 48 49 50",
        "explanation": "Mọi số trong kết quả đều chia hết cho ít nhất một p²."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1 10",
        "expectedOutput": "4 8 9"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "10 20",
        "expectedOutput": "12 16 18 20"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "24 30",
        "expectedOutput": "24 25 27 28"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "95 105",
        "expectedOutput": "96 98 99 100 104"
      }
    ]
  },
  {
    "id": 22,
    "code": "NT19",
    "topic": "Phân tích thừa số nguyên tố",
    "difficulty": "Trung bình",
    "title": "[Hàm, Lý Thuyết Số]. Bài 19. Bình phương số nguyên tố 2",
    "description": "Một số nguyên dương $x > 1$ được coi là **đẹp** khi **nếu** nó chia hết cho một số nguyên tố $p$ bất kỳ **thì cũng phải** chia hết cho $p^2$ (tức mọi thừa số nguyên tố trong phân tích của $x$ đều có số mũ $\\ge 2$). Liệt kê các số đẹp trong đoạn $[a, b]$.",
    "inputFormat": "Một dòng chứa hai số nguyên dương a và b.",
    "outputFormat": "In ra các số đẹp trong đoạn [a, b] trên một dòng, cách nhau bởi dấu cách.",
    "examplesInline": [
      "3 49 → 4 8 9 16 25 27 32 36 49"
    ],
    "constraints": [
      "1 ≤ a ≤ b ≤ 10^6"
    ],
    "note": "Khác với Bài 18 (chỉ cần *tồn tại* 1 ước nguyên tố mũ $\\ge 2$), Bài 19 yêu cầu *tất cả* các ước nguyên tố đều có mũ $\\ge 2$ (và có ít nhất 1 ước nguyên tố, nên không tính 1).",
    "hints": [
      "Phân tích thừa số nguyên tố: nếu có thừa số nào chỉ xuất hiện đúng 1 lần (`cnt == 1`) hoặc cuối cùng còn `x > 1` thì trả về `False`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "a, b = map(int, input().split())\ndef is_powerful(x):\n    if x < 4: return False\n    d = 2\n    while d * d <= x:\n        if x % d == 0:\n            cnt = 0\n            while x % d == 0:\n                cnt += 1\n                x //= d\n            if cnt < 2:\n                return False\n        d += 1 if d == 2 else 2\n    return x == 1\nprint(' '.join(str(x) for x in range(a, b + 1) if is_powerful(x)))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3 49",
        "expectedOutput": "4 8 9 16 25 27 32 36 49",
        "explanation": "Ví dụ 12 = 2²×3 bị loại vì 3 chỉ có mũ 1; 36 = 2²×3² thỏa mãn."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1 20",
        "expectedOutput": "4 8 9 16"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "50 100",
        "expectedOutput": "64 72 81 100"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "100 150",
        "expectedOutput": "100 108 121 125 128 144"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "20 30",
        "expectedOutput": "25 27"
      }
    ]
  },
  {
    "id": 23,
    "code": "NT05",
    "topic": "Số nguyên tố",
    "difficulty": "Trung bình",
    "title": "[Hàm, Lý Thuyết Số]. Bài 5. Goldbach conjecture",
    "description": "Theo giả thuyết Goldbach, mọi số nguyên dương chẵn $N \\ge 4$ đều biểu diễn được dưới dạng tổng của 2 số nguyên tố. Cho $T$ test case, mỗi test là một số chẵn $N \\ge 4$. Hãy liệt kê tất cả các cặp số nguyên tố $(p, q)$ với $p \\le q$ có tổng đúng bằng $N$.",
    "inputFormat": "Dòng 1: số bộ test T.\nT dòng tiếp theo, mỗi dòng chứa một số nguyên dương chẵn N.",
    "outputFormat": "Với mỗi test case, in mỗi cặp `p q` trên một dòng theo thứ tự tăng dần của p.",
    "examplesInline": [
      "T = 1, N = 10 →\n3 7\n5 5"
    ],
    "constraints": [
      "1 ≤ T ≤ 1000",
      "4 ≤ N ≤ 10^6"
    ],
    "note": "Sàng số nguyên tố một lần duy nhất tới `max(N)`, sau đó với mỗi `N` duyệt `p` từ `2` tới `N // 2` kiểm tra `sieve[p] and sieve[N - p]`.",
    "hints": [
      "Dùng Sàng Eratosthenes trước khi xử lý T test case."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\ndata = list(map(int, sys.stdin.read().split()))\nt = data[0]\nqs = data[1:1+t]\nmx = max(qs) if qs else 4\nsieve = bytearray(b'\\x01') * (mx + 1)\nsieve[0:2] = b'\\x00\\x00'\nfor i in range(2, int(mx ** 0.5) + 1):\n    if sieve[i]:\n        sieve[i * i : mx + 1 : i] = b'\\x00' * (((mx - i * i) // i) + 1)\nout = []\nfor n in qs:\n    for p in range(2, n // 2 + 1):\n        if sieve[p] and sieve[n - p]:\n            out.append(f'{p} {n - p}')\nprint('\\n'.join(out))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "1\n10",
        "expectedOutput": "3 7\n5 5",
        "explanation": "10 = 3 + 7 = 5 + 5."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2\n4\n6",
        "expectedOutput": "2 2\n3 3"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1\n20",
        "expectedOutput": "3 17\n7 13"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1\n30",
        "expectedOutput": "7 23\n11 19\n13 17"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "2\n8\n12",
        "expectedOutput": "3 5\n5 7"
      }
    ]
  },
  {
    "id": 24,
    "code": "NT34",
    "topic": "Ước số & Bội số",
    "difficulty": "Dễ",
    "title": "[Hàm, Lý Thuyết Số]. Bài 34. Số nguyên dương nhỏ nhất chia hết cho x, y, z",
    "description": "Cho 4 số nguyên dương $x, y, z, n$. Tìm số nguyên dương nhỏ nhất có **đúng $n$ chữ số** chia hết cho cả $x, y$ và $z$. Nếu không tồn tại, in `-1`.",
    "inputFormat": "Một dòng chứa 4 số nguyên dương x, y, z, n.",
    "outputFormat": "In ra số nhỏ nhất thỏa mãn, hoặc `-1` nếu không tồn tại.",
    "examplesInline": [
      "2 3 5 4 → 1020",
      "3 5 7 2 → -1"
    ],
    "constraints": [
      "1 ≤ x, y, z ≤ 10^4",
      "1 ≤ n ≤ 16"
    ],
    "note": "Gọi `L = lcm(x, y, z)` và `lo = 10**(n - 1)`, `hi = 10**n - 1`. Bội nhỏ nhất của `L` không nhỏ hơn `lo` là `((lo + L - 1) // L) * L`. Nếu kết quả `<= hi` thì in ra, ngược lại in `-1`.",
    "hints": [
      "Tính `L = math.lcm(x, y, z)` rồi tìm `ans = ((10**(n-1) + L - 1) // L) * L`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import math\nx, y, z, n = map(int, input().split())\nl = math.lcm(x, y, z)\nlo = 10 ** (n - 1)\nhi = 10 ** n - 1\nans = ((lo + l - 1) // l) * l\nprint(ans if ans <= hi else -1)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "2 3 5 4",
        "expectedOutput": "1020",
        "explanation": "BCNN(2,3,5) = 30; bội 4 chữ số nhỏ nhất là 1020."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "3 5 7 2",
        "expectedOutput": "-1"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2 4 6 3",
        "expectedOutput": "108"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1 1 1 1",
        "expectedOutput": "1"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "12 18 24 5",
        "expectedOutput": "10008"
      }
    ]
  },
  {
    "id": 25,
    "code": "NT07",
    "topic": "Ước số & Bội số",
    "difficulty": "Dễ",
    "title": "[Hàm, Lý Thuyết Số]. Bài 7. Cặp số nguyên tố cùng nhau",
    "description": "Hãy liệt kê tất cả các cặp số nguyên tố cùng nhau $(i, j)$ với $a \\le i < j \\le b$ theo thứ tự từ điển tăng dần.",
    "inputFormat": "Một dòng chứa hai số nguyên dương a và b.",
    "outputFormat": "Mỗi cặp số thỏa mãn in trên một dòng theo đúng định dạng `(i,j)` (không có khoảng trắng sau dấu phẩy).",
    "examplesInline": [
      "5 8 →\n(5,6)\n(5,7)\n(5,8)\n(6,7)\n(7,8)"
    ],
    "constraints": [
      "1 ≤ a ≤ b ≤ 1000"
    ],
    "note": "Hai số nguyên tố cùng nhau khi `math.gcd(i, j) == 1`. Chú ý in đúng định dạng `(i,j)` không khoảng trắng.",
    "hints": [
      "Dùng 2 vòng lặp `for i in range(a, b)` và `for j in range(i + 1, b + 1)` kiểm tra `math.gcd(i, j) == 1`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import math\na, b = map(int, input().split())\nout = []\nfor i in range(a, b):\n    for j in range(i + 1, b + 1):\n        if math.gcd(i, j) == 1:\n            out.append(f'({i},{j})')\nprint('\\n'.join(out))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5 8",
        "expectedOutput": "(5,6)\n(5,7)\n(5,8)\n(6,7)\n(7,8)",
        "explanation": "Các cặp i < j trong [5, 8] có ƯCLN = 1."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1 4",
        "expectedOutput": "(1,2)\n(1,3)\n(1,4)\n(2,3)\n(3,4)"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "4 6",
        "expectedOutput": "(4,5)\n(5,6)"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "10 12",
        "expectedOutput": "(10,11)\n(11,12)"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "2 5",
        "expectedOutput": "(2,3)\n(2,5)\n(3,4)\n(3,5)\n(4,5)"
      }
    ]
  },
  {
    "id": 26,
    "code": "NT_F1",
    "topic": "Dãy Fibonacci",
    "difficulty": "Dễ",
    "title": "[Hàm, Lý Thuyết Số]. Fibonacci 1",
    "description": "In ra $N$ số Fibonacci đầu tiên, biết các số đầu tiên của dãy là `1, 1, 2, 3, 5, 8, ...`.",
    "inputFormat": "Dòng duy nhất chứa số nguyên dương N.",
    "outputFormat": "In ra N số Fibonacci đầu tiên, mỗi số trên một dòng.",
    "examplesInline": [
      "6 →\n1\n1\n2\n3\n5\n8"
    ],
    "constraints": [
      "1 ≤ N ≤ 92"
    ],
    "note": "Khởi tạo `a, b = 1, 1`, lặp `N` lần in `a` rồi cập nhật `a, b = b, a + b`.",
    "hints": [
      "Chú ý dãy bắt đầu từ `1, 1` (không có số 0)."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\na, b = 1, 1\nout = []\nfor _ in range(n):\n    out.append(str(a))\n    a, b = b, a + b\nprint('\\n'.join(out))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "6",
        "expectedOutput": "1\n1\n2\n3\n5\n8",
        "explanation": "6 số Fibonacci đầu tiên."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1",
        "expectedOutput": "1"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2",
        "expectedOutput": "1\n1"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "10",
        "expectedOutput": "1\n1\n2\n3\n5\n8\n13\n21\n34\n55"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "5",
        "expectedOutput": "1\n1\n2\n3\n5"
      }
    ]
  },
  {
    "id": 27,
    "code": "NT_F2",
    "topic": "Dãy Fibonacci",
    "difficulty": "Dễ",
    "title": "[Hàm, Lý Thuyết Số]. Bài 64. Số Fibonacci 2",
    "description": "Nhập vào một số nguyên không âm $n$ và kiểm tra xem $n$ có phải là một số trong dãy Fibonacci hay không (biết dãy bắt đầu bằng `0` và `1`).",
    "inputFormat": "Dòng duy nhất chứa số nguyên không âm n.",
    "outputFormat": "In ra `YES` nếu n là số Fibonacci, ngược lại in `NO`.",
    "examplesInline": [
      "0 → YES",
      "18636 → NO"
    ],
    "constraints": [
      "0 ≤ n ≤ 9 × 10^18"
    ],
    "note": "Chỉ có khoảng 93 số Fibonacci $\\le 9 \\times 10^{18}$, nên sinh dần tới khi `a >= n` rất nhanh.",
    "hints": [
      "Khởi tạo `a, b = 0, 1`, lặp `while a < n: a, b = b, a + b`, cuối cùng kiểm tra `a == n`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\na, b = 0, 1\nwhile a < n:\n    a, b = b, a + b\nprint('YES' if a == n else 'NO')\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "0",
        "expectedOutput": "YES",
        "explanation": "0 là số Fibonacci đầu tiên."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "18636",
        "expectedOutput": "NO"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1",
        "expectedOutput": "YES"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "89",
        "expectedOutput": "YES"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "7540113804746346429",
        "expectedOutput": "YES"
      }
    ]
  },
  {
    "id": 28,
    "code": "NT_F3",
    "topic": "Dãy Fibonacci",
    "difficulty": "Dễ",
    "title": "[Hàm, Lý Thuyết Số]. Fibonacci 3",
    "description": "Tìm số thuộc dãy Fibonacci **nhỏ nhất lớn hơn hoặc bằng** số nguyên dương $N$ đã cho (dãy bắt đầu bằng `1, 1, 2, 3, 5, 8, 13, ...`).",
    "inputFormat": "Dòng duy nhất chứa số nguyên dương N.",
    "outputFormat": "In ra số Fibonacci nhỏ nhất ≥ N.",
    "examplesInline": [
      "12 → 13"
    ],
    "constraints": [
      "1 ≤ N ≤ 10^18"
    ],
    "note": "Lặp `while a < n: a, b = b, a + b` rồi in `a`.",
    "hints": [
      "Bắt đầu `a, b = 1, 1`, dừng ngay khi `a >= n`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\na, b = 1, 1\nwhile a < n:\n    a, b = b, a + b\nprint(a)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "12",
        "expectedOutput": "13",
        "explanation": "Số Fibonacci nhỏ nhất ≥ 12 là 13."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "13",
        "expectedOutput": "13"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1",
        "expectedOutput": "1"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "100",
        "expectedOutput": "144"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1000000000",
        "expectedOutput": "1134903170"
      }
    ]
  },
  {
    "id": 29,
    "code": "NT_F4",
    "topic": "Dãy Fibonacci",
    "difficulty": "Dễ",
    "title": "[Hàm, Lý Thuyết Số]. Fibonacci 4",
    "description": "Liệt kê những số nguyên tố **nhỏ hơn $N$** có tổng các chữ số là một số thuộc dãy Fibonacci.",
    "inputFormat": "Dòng duy nhất chứa số nguyên dương N.",
    "outputFormat": "In ra các số thỏa mãn trên một dòng, cách nhau bởi một khoảng trắng.",
    "examplesInline": [
      "114 → 2 3 5 11 17 23 41 53 67 71 101 107 113"
    ],
    "constraints": [
      "1 ≤ N ≤ 10000"
    ],
    "note": "Vì $N \\le 10000$, tổng chữ số tối đa là $36$, các số Fibonacci khả dĩ chỉ gồm `{1, 2, 3, 5, 8, 13, 21, 34}`.",
    "hints": [
      "Kiểm tra `is_prime(x)` và `digit_sum(x) in {1, 2, 3, 5, 8, 13, 21, 34}` cho `x` từ `2` đến `N - 1`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import math\nn = int(input())\nfib = {1, 2, 3, 5, 8, 13, 21, 34}\ndef is_prime(x):\n    if x < 2: return False\n    for i in range(2, math.isqrt(x) + 1):\n        if x % i == 0: return False\n    return True\nres = [str(x) for x in range(2, n) if sum(int(c) for c in str(x)) in fib and is_prime(x)]\nprint(' '.join(res))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "114",
        "expectedOutput": "2 3 5 11 17 23 41 53 67 71 101 107 113",
        "explanation": "Các số nguyên tố < 114 có tổng chữ số là số Fibonacci."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "20",
        "expectedOutput": "2 3 5 11 17"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "50",
        "expectedOutput": "2 3 5 11 17 23 41"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "10",
        "expectedOutput": "2 3 5"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "100",
        "expectedOutput": "2 3 5 11 17 23 41 53 67 71"
      }
    ]
  },
  {
    "id": 30,
    "code": "NT_F5",
    "topic": "Dãy Fibonacci",
    "difficulty": "Dễ",
    "title": "[Hàm, Lý Thuyết Số]. Fibonacci 5",
    "description": "Kiểm tra nhiều số nguyên dương $N$ xem mỗi số có phải số Fibonacci hay không.",
    "inputFormat": "Dòng 1: số lượng bộ test T.\nT dòng tiếp theo, mỗi dòng chứa một số nguyên dương N.",
    "outputFormat": "Với mỗi test case in `YES` nếu là số Fibonacci, ngược lại in `NO`.",
    "examplesInline": [
      "T = 5 (89, 754, 399, 34, 661) → YES / NO / NO / YES / NO"
    ],
    "constraints": [
      "1 ≤ T ≤ 100",
      "1 ≤ N ≤ 10^18"
    ],
    "note": "Sinh trước tập `fibs` gồm tất cả số Fibonacci $\\le 10^{18}$ rồi tra cứu `O(1)` cho mỗi test case.",
    "hints": [
      "Tạo `set` các số Fibonacci lên đến `10**18`, sau đó kiểm tra `x in fibs`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\ndata = list(map(int, sys.stdin.read().split()))\nt = data[0]\nfibs = set()\na, b = 0, 1\nwhile a <= 10**18:\n    fibs.add(a)\n    a, b = b, a + b\nprint('\\n'.join('YES' if x in fibs else 'NO' for x in data[1:1+t]))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5\n89\n754\n399\n34\n661",
        "expectedOutput": "YES\nNO\nNO\nYES\nNO",
        "explanation": "89 và 34 là số Fibonacci; các số còn lại không phải."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "3\n1\n2\n3",
        "expectedOutput": "YES\nYES\nYES"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "4\n4\n5\n6\n8",
        "expectedOutput": "NO\nYES\nNO\nYES"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "2\n144\n145",
        "expectedOutput": "YES\nNO"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "2\n6765\n10000",
        "expectedOutput": "YES\nNO"
      }
    ]
  },
  {
    "id": 31,
    "code": "NT_FN1",
    "topic": "Tổng hợp kỹ năng viết hàm",
    "difficulty": "Trung bình",
    "title": "[Hàm, Lý Thuyết Số]. Luyện tập viết hàm 1 (Quan trọng)",
    "description": "Cho số nguyên dương $n$. Hãy viết các hàm riêng biệt để xử lý và in ra **13 dòng** tương ứng với 13 yêu cầu sau:\n1. Kiểm tra $n$ là số nguyên tố (đúng in `1`, sai in `0`).\n2. In tổng chữ số của $n$.\n3. In tổng chữ số chẵn của $n$.\n4. In tổng chữ số là số nguyên tố của $n$.\n5. In số lật ngược của $n$ (VD `123` → `321`, bỏ số 0 vô nghĩa ở đầu).\n6. In số lượng ước nguyên tố khác nhau của $n$.\n7. In ước nguyên tố lớn nhất của $n$.\n8. Kiểm tra $n$ có chứa ít nhất 1 chữ số `6` hay không (`1`/`0`).\n9. Kiểm tra tổng chữ số của $n$ có chia hết cho 8 hay không (`1`/`0`).\n10. Tính tổng giai thừa các chữ số của $n$ (VD `123` → `1!+2!+3!`).\n11. Kiểm tra $n$ có chỉ được tạo bởi 1 chữ số duy nhất hay không (`1`/`0`).\n12. Kiểm tra $n$ có chữ số tận cùng là lớn nhất (không có chữ số nào lớn hơn chữ số hàng đơn vị) hay không (`1`/`0`).\n13. In tổng lũy thừa bậc $k$ của các chữ số của $n$ với $k$ là số chữ số của $n$ (VD `123` → `1^3+2^3+3^3`).",
    "inputFormat": "Dòng duy nhất chứa số nguyên dương n.",
    "outputFormat": "In ra đúng 13 dòng tương ứng với 13 yêu cầu trên.",
    "examplesInline": [
      "n = 36 → 0 / 9 / 6 / 3 / 63 / 2 / 3 / 1 / 0 / 726 / 0 / 1 / 45"
    ],
    "constraints": [
      "2 ≤ n ≤ 1000"
    ],
    "note": "Tách riêng từng hàm nhỏ để code rõ ràng và dễ kiểm lỗi. Chú ý dòng 5 in `int(str(n)[::-1])`.",
    "hints": [
      "Viết 13 hàm con `f1(n)` ... `f13(n)` rồi in lần lượt từng kết quả."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import math\nn = int(input())\ns = str(n)\ndigits = [int(c) for c in s]\ndef is_prime(x):\n    if x < 2: return False\n    for i in range(2, math.isqrt(x) + 1):\n        if x % i == 0: return False\n    return True\ndef prime_factors(x):\n    res = []\n    d = 2\n    while d * d <= x:\n        if x % d == 0:\n            res.append(d)\n            while x % d == 0: x //= d\n        d += 1 if d == 2 else 2\n    if x > 1: res.append(x)\n    return res\npf = prime_factors(n)\nprint(1 if is_prime(n) else 0)\nprint(sum(digits))\nprint(sum(d for d in digits if d % 2 == 0))\nprint(sum(d for d in digits if d in (2, 3, 5, 7)))\nprint(int(s[::-1]))\nprint(len(pf))\nprint(pf[-1])\nprint(1 if 6 in digits else 0)\nprint(1 if sum(digits) % 8 == 0 else 0)\nprint(sum(math.factorial(d) for d in digits))\nprint(1 if len(set(digits)) == 1 else 0)\nprint(1 if digits[-1] == max(digits) else 0)\nk = len(digits)\nprint(sum(d ** k for d in digits))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "36",
        "expectedOutput": "0\n9\n6\n3\n63\n2\n3\n1\n0\n726\n0\n1\n45",
        "explanation": "Khớp đúng 13 dòng của đề mẫu với n = 36."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2",
        "expectedOutput": "1\n2\n2\n2\n2\n1\n2\n0\n0\n2\n1\n1\n2"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "123",
        "expectedOutput": "0\n6\n2\n5\n321\n2\n41\n0\n0\n9\n0\n1\n36"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "666",
        "expectedOutput": "0\n18\n18\n0\n666\n3\n37\n1\n0\n2160\n1\n1\n648"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1000",
        "expectedOutput": "0\n1\n0\n0\n1\n2\n5\n0\n0\n4\n0\n0\n1"
      }
    ]
  }
];
