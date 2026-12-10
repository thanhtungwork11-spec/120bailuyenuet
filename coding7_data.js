// Bộ 31 bài tập Luyện Viết Code — Bài 7: Vòng Lặp (28Tech Contest 2)
window.CODING7_PROBLEMS = [
  {
    "id": 1,
    "code": "LP00",
    "topic": "Vòng lặp cơ bản & Tổng dãy",
    "difficulty": "Dễ",
    "title": "[Vòng lặp Cơ Bản]. Bài 3. Viết vòng lặp",
    "description": "Cho số tự nhiên N, hãy dùng vòng lặp `for` hoặc `while` in ra 7 dãy sau trên 7 dòng, mỗi phần tử cách nhau một dấu cách:\n• Dòng 1: Các số từ 1 tới N.\n• Dòng 2: Các số từ N về 0.\n• Dòng 3: Các số chẵn nhỏ hơn hoặc bằng N.\n• Dòng 4: Các số lẻ nhỏ hơn hoặc bằng N.\n• Dòng 5: Các bội số của 4 nhỏ hơn N.\n• Dòng 6: N chữ cái in thường đầu tiên.\n• Dòng 7: N chữ cái in thường cuối cùng theo thứ tự tăng dần.",
    "inputFormat": "Dòng duy nhất chứa số nguyên dương N.",
    "outputFormat": "In ra 7 dòng theo đúng yêu cầu.",
    "examplesInline": [
      "N = 5 → Dòng 1: 1 2 3 4 5 | Dòng 6: a b c d e | Dòng 7: v w x y z"
    ],
    "constraints": [
      "5 ≤ N ≤ 26"
    ],
    "note": "Chú ý Dòng 5 yêu cầu các bội số của 4 **nhỏ hơn N** (bắt đầu từ 0, bước nhảy 4, không lấy N nếu N chia hết cho 4). Với chữ cái dùng `chr(ord('a') + i)` và `chr(ord('z') - N + 1 + i)`.",
    "hints": [
      "Dùng `range(1, n + 1)`, `range(n, -1, -1)`, `range(0, n + 1, 2)`, `range(1, n + 1, 2)`, `range(0, n, 4)`.",
      "N chữ cái thường đầu tiên: `[chr(97 + i) for i in range(n)]`.",
      "N chữ cái thường cuối cùng tăng dần: `[chr(122 - n + 1 + i) for i in range(n)]`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\nprint(*range(1, n + 1))\nprint(*range(n, -1, -1))\nprint(*range(0, n + 1, 2))\nprint(*range(1, n + 1, 2))\nprint(*range(0, n, 4))\nprint(*(chr(ord('a') + i) for i in range(n)))\nprint(*(chr(ord('z') - n + 1 + i) for i in range(n)))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5",
        "expectedOutput": "1 2 3 4 5\n5 4 3 2 1 0\n0 2 4\n1 3 5\n0 4\na b c d e\nv w x y z",
        "explanation": "N = 5 cho ra đúng 7 dòng theo quy tắc (bội của 4 nhỏ hơn 5 là 0 và 4)."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "8",
        "expectedOutput": "1 2 3 4 5 6 7 8\n8 7 6 5 4 3 2 1 0\n0 2 4 6 8\n1 3 5 7\n0 4\na b c d e f g h\ns t u v w x y z"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "10",
        "expectedOutput": "1 2 3 4 5 6 7 8 9 10\n10 9 8 7 6 5 4 3 2 1 0\n0 2 4 6 8 10\n1 3 5 7 9\n0 4 8\na b c d e f g h i j\nq r s t u v w x y z"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "12",
        "expectedOutput": "1 2 3 4 5 6 7 8 9 10 11 12\n12 11 10 9 8 7 6 5 4 3 2 1 0\n0 2 4 6 8 10 12\n1 3 5 7 9 11\n0 4 8\na b c d e f g h i j k l\no p q r s t u v w x y z"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "26",
        "expectedOutput": "1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26\n26 25 24 23 22 21 20 19 18 17 16 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1 0\n0 2 4 6 8 10 12 14 16 18 20 22 24 26\n1 3 5 7 9 11 13 15 17 19 21 23 25\n0 4 8 12 16 20 24\na b c d e f g h i j k l m n o p q r s t u v w x y z\na b c d e f g h i j k l m n o p q r s t u v w x y z"
      }
    ]
  },
  {
    "id": 2,
    "code": "LP01",
    "topic": "Vòng lặp cơ bản & Tổng dãy",
    "difficulty": "Dễ",
    "title": "[Vòng lặp]. Bài 1. Tổng tự nhiên liên tiếp",
    "description": "Tính tổng $S(n) = 1 + 2 + 3 + \\dots + n$. Có thể dùng vòng lặp cộng dồn biến `tong` từ `1` tới `n` hoặc công thức tổng quát `n * (n + 1) // 2`.",
    "inputFormat": "Số nguyên dương N.",
    "outputFormat": "In ra kết quả S(n).",
    "examplesInline": [
      "Đầu vào: 6 → Đầu ra: 21",
      "Đầu vào: 10 → Đầu ra: 55"
    ],
    "constraints": [
      "1 ≤ N ≤ 10^6"
    ],
    "note": "Trong Python số nguyên không bị tràn bit, nhưng dùng `//` để chia nguyên giúp kết quả chính xác tuyệt đối với N lớn.",
    "hints": [
      "Khởi tạo `tong = 0`, lặp `for i in range(1, n + 1): tong += i`.",
      "Hoặc dùng công thức $O(1)$: `print(n * (n + 1) // 2)`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\nprint(n * (n + 1) // 2)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "6",
        "expectedOutput": "21",
        "explanation": "1 + 2 + 3 + 4 + 5 + 6 = 21."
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
        "input": "10",
        "expectedOutput": "55"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "100",
        "expectedOutput": "5050"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1000000",
        "expectedOutput": "500000500000"
      }
    ]
  },
  {
    "id": 3,
    "code": "LP02",
    "topic": "Vòng lặp cơ bản & Tổng dãy",
    "difficulty": "Dễ",
    "title": "[Vòng lặp]. Bài 2. Tổng bình phương",
    "description": "Tính tổng bình phương $S(n) = 1^2 + 2^2 + 3^2 + \\dots + n^2$.",
    "inputFormat": "Số nguyên dương n.",
    "outputFormat": "In ra giá trị S(n).",
    "examplesInline": [
      "Đầu vào: 3 → Đầu ra: 14",
      "Đầu vào: 5 → Đầu ra: 55"
    ],
    "constraints": [
      "1 ≤ N ≤ 10^5"
    ],
    "note": "Có thể lặp cộng `i * i` hoặc dùng công thức `n * (n + 1) * (2 * n + 1) // 6`.",
    "hints": [
      "Khởi tạo `tong = 0`, với mỗi `i` từ `1` đến `n` cộng `i * i` vào `tong`.",
      "Công thức $O(1)$: `n * (n + 1) * (2 * n + 1) // 6`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\nprint(n * (n + 1) * (2 * n + 1) // 6)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3",
        "expectedOutput": "14",
        "explanation": "1^2 + 2^2 + 3^2 = 1 + 4 + 9 = 14."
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
        "input": "5",
        "expectedOutput": "55"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "100",
        "expectedOutput": "338350"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "100000",
        "expectedOutput": "333338333350000"
      }
    ]
  },
  {
    "id": 4,
    "code": "LP03",
    "topic": "Vòng lặp cơ bản & Tổng dãy",
    "difficulty": "Dễ",
    "title": "[Vòng lặp]. Bài 3. Tổng bội của 3",
    "description": "Nhập vào giá trị của $n$ không quá $10^6$, tính tổng các số nguyên dương không vượt quá $n$ chia hết cho 3.",
    "inputFormat": "Số nguyên dương n.",
    "outputFormat": "In ra kết quả của bài toán.",
    "examplesInline": [
      "Đầu vào: 10 → Đầu ra: 18",
      "Đầu vào: 2 → Đầu ra: 0"
    ],
    "constraints": [
      "1 ≤ n ≤ 10^6"
    ],
    "note": "Có thể lặp `range(3, n + 1, 3)` để nhanh gấp 3 lần hoặc dùng công thức với `k = n // 3`: `3 * k * (k + 1) // 2`.",
    "hints": [
      "Duyệt `for i in range(3, n + 1, 3): tong += i`.",
      "Hoặc đặt `k = n // 3`, tổng là `3 * k * (k + 1) // 2`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\nk = n // 3\nprint(3 * k * (k + 1) // 2)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "10",
        "expectedOutput": "18",
        "explanation": "Các bội dương của 3 không quá 10 là 3 + 6 + 9 = 18."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1",
        "expectedOutput": "0"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2",
        "expectedOutput": "0"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "3",
        "expectedOutput": "3"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "99",
        "expectedOutput": "1683"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "1000000",
        "expectedOutput": "166666833333"
      }
    ]
  },
  {
    "id": 5,
    "code": "LP04",
    "topic": "Vòng lặp cơ bản & Tổng dãy",
    "difficulty": "Dễ",
    "title": "[Vòng lặp]. Bài 4. Tổng nghịch đảo",
    "description": "Tính tổng điều hòa $S = 1 + \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4} + \\dots + \\frac{1}{n}$.",
    "inputFormat": "Số nguyên dương n.",
    "outputFormat": "In ra kết quả lấy độ chính xác 3 chữ số sau dấu phẩy.",
    "examplesInline": [
      "Đầu vào: 2 → Đầu ra: 1.500",
      "Đầu vào: 1 → Đầu ra: 1.000"
    ],
    "constraints": [
      "1 ≤ n ≤ 10^5"
    ],
    "note": "Dùng f-string `f\"{tong:.3f}\"` để in đủ 3 chữ số thập phân kể cả chữ số 0 ở cuối.",
    "hints": [
      "Khởi tạo `tong = 0.0`, lặp `for i in range(1, n + 1): tong += 1 / i`.",
      "In ra `print(f'{tong:.3f}')`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\ns = 0.0\nfor i in range(1, n + 1):\n    s += 1.0 / i\nprint(f\"{s:.3f}\")\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "2",
        "expectedOutput": "1.500",
        "explanation": "1 + 1/2 = 1.500."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1",
        "expectedOutput": "1.000"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "5",
        "expectedOutput": "2.283"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "10",
        "expectedOutput": "2.929"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1000",
        "expectedOutput": "7.485"
      }
    ]
  },
  {
    "id": 6,
    "code": "LP05",
    "topic": "Vòng lặp cơ bản & Tổng dãy",
    "difficulty": "Dễ",
    "title": "[Vòng lặp]. Bài 5. Tổng nghịch đảo 2",
    "description": "Tính tổng $S = \\frac{1}{2} + \\frac{1}{4} + \\frac{1}{6} + \\frac{1}{8} + \\dots + \\frac{1}{2n}$.",
    "inputFormat": "Số nguyên dương n.",
    "outputFormat": "In ra kết quả S(n) lấy độ chính xác 5 chữ số sau dấu phẩy.",
    "examplesInline": [
      "Đầu vào: 993856 → Đầu ra: 7.19328",
      "Đầu vào: 2 → Đầu ra: 0.75000"
    ],
    "constraints": [
      "1 ≤ n ≤ 10^6"
    ],
    "note": "Dùng `f\"{s:.5f}\"` để làm tròn đúng 5 chữ số sau dấu phẩy.",
    "hints": [
      "Lặp `for i in range(1, n + 1): s += 1.0 / (2 * i)`.",
      "In `print(f'{s:.5f}')`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\ns = 0.0\nfor i in range(1, n + 1):\n    s += 1.0 / (2 * i)\nprint(f\"{s:.5f}\")\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "993856",
        "expectedOutput": "7.19328",
        "explanation": "Tổng 1/2 + 1/4 + ... + 1/(2*993856) ≈ 7.19328."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1",
        "expectedOutput": "0.50000"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2",
        "expectedOutput": "0.75000"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "10",
        "expectedOutput": "1.46448"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1000",
        "expectedOutput": "3.74274"
      }
    ]
  },
  {
    "id": 7,
    "code": "LP06",
    "topic": "Ước số & Số học",
    "difficulty": "Dễ",
    "title": "[Vòng lặp]. Bài 6. Tổng ước",
    "description": "Tính tổng tất cả các ước nguyên dương của số nguyên dương $N$. Do $N$ có thể lên tới $10^{10}$, cần duyệt $i$ từ $1$ đến $\\lfloor \\sqrt{N} \\rfloor$ thay vì duyệt tới $N$.",
    "inputFormat": "Số nguyên dương N.",
    "outputFormat": "In ra tổng các ước của N.",
    "examplesInline": [
      "Đầu vào: 28 → Đầu ra: 56",
      "Đầu vào: 16 → Đầu ra: 31"
    ],
    "constraints": [
      "1 ≤ N ≤ 10^10"
    ],
    "note": "Khi `i` là ước của `n` thì `n // i` cũng là ước. Chú ý trường hợp `n` là số chính phương (`i == n // i`) thì chỉ cộng `i` đúng 1 lần!",
    "hints": [
      "Dùng `math.isqrt(n)` để lấy căn bậc hai nguyên chính xác.",
      "Với mỗi `i` từ `1` đến `isqrt(n)`: nếu `n % i == 0`, cộng `i`; nếu `i != n // i`, cộng thêm `n // i`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import math\nn = int(input())\ns = 0\nfor i in range(1, math.isqrt(n) + 1):\n    if n % i == 0:\n        s += i\n        if i != n // i:\n            s += n // i\nprint(s)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "28",
        "expectedOutput": "56",
        "explanation": "Các ước của 28 là 1 + 2 + 4 + 7 + 14 + 28 = 56."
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
        "input": "16",
        "expectedOutput": "31"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "60",
        "expectedOutput": "168"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1000000007",
        "expectedOutput": "1000000008"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "10000000000",
        "expectedOutput": "24987792457"
      }
    ]
  },
  {
    "id": 8,
    "code": "LP07",
    "topic": "Ước số & Số học",
    "difficulty": "Dễ",
    "title": "[Vòng Lặp]. Bài 7. Liệt kê ước",
    "description": "Đếm số lượng ước và liệt kê các ước theo thứ tự tăng dần của số nguyên dương $N$.",
    "inputFormat": "Số nguyên dương N.",
    "outputFormat": "Dòng 1 in số lượng ước của N.\nDòng 2 in các ước của N theo thứ tự tăng dần, cách nhau một dấu cách.",
    "examplesInline": [
      "Đầu vào: 28 → Đầu ra:\n6\n1 2 4 7 14 28"
    ],
    "constraints": [
      "1 ≤ N ≤ 10^6"
    ],
    "note": "Để vừa nhanh $O(\\sqrt{N})$ vừa in đúng thứ tự tăng dần, có thể lưu các ước nhỏ vào `small` và ước lớn `n // i` vào `large`, rồi ghép `small + large[::-1]`.",
    "hints": [
      "Duyệt `i` từ `1` đến `math.isqrt(n)`.",
      "Nếu `n % i == 0`: thêm `i` vào `small`; nếu `i != n // i` thêm `n // i` vào `large`.",
      "Ghép `divs = small + large[::-1]`, in `len(divs)` và `print(*divs)`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import math\nn = int(input())\nsmall, large = [], []\nfor i in range(1, math.isqrt(n) + 1):\n    if n % i == 0:\n        small.append(i)\n        if i != n // i:\n            large.append(n // i)\ndivs = small + large[::-1]\nprint(len(divs))\nprint(*divs)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "28",
        "expectedOutput": "6\n1 2 4 7 14 28",
        "explanation": "28 có 6 ước tăng dần: 1, 2, 4, 7, 14, 28."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1",
        "expectedOutput": "1\n1"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "16",
        "expectedOutput": "5\n1 2 4 8 16"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "36",
        "expectedOutput": "9\n1 2 3 4 6 9 12 18 36"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "997",
        "expectedOutput": "2\n1 997"
      }
    ]
  },
  {
    "id": 9,
    "code": "LP08",
    "topic": "Ước số & Số học",
    "difficulty": "Dễ",
    "title": "[Vòng lặp]. Bài 8. Liệt kê số chính phương",
    "description": "Liệt kê tất cả các số chính phương dương không vượt quá $n$ theo thứ tự tăng dần.",
    "inputFormat": "Số nguyên dương n.",
    "outputFormat": "In ra các số chính phương dương ≤ n trên một dòng, cách nhau một dấu cách.",
    "examplesInline": [
      "Đầu vào: 50 → Đầu ra: 1 4 9 16 25 36 49"
    ],
    "constraints": [
      "1 ≤ n ≤ 10^10"
    ],
    "note": "Không duyệt từng số từ `1` tới `n` mà hãy duyệt `i` từ `1` đến `math.isqrt(n)` rồi in `i * i`.",
    "hints": [
      "Dùng `limit = math.isqrt(n)`.",
      "In `*(i * i for i in range(1, limit + 1))`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import math\nn = int(input())\nprint(*(i * i for i in range(1, math.isqrt(n) + 1)))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "50",
        "expectedOutput": "1 4 9 16 25 36 49",
        "explanation": "Các số chính phương dương ≤ 50 là 1², 2², ..., 7²."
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
        "input": "20",
        "expectedOutput": "1 4 9 16"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "100",
        "expectedOutput": "1 4 9 16 25 36 49 64 81 100"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "256",
        "expectedOutput": "1 4 9 16 25 36 49 64 81 100 121 144 169 196 225 256"
      }
    ]
  },
  {
    "id": 10,
    "code": "LP09",
    "topic": "Ước số & Số học",
    "difficulty": "Dễ",
    "title": "[Vòng Lặp]. Bài 9. Tích các ước",
    "description": "Tính tích tất cả các ước nguyên dương của số tự nhiên $N$.",
    "inputFormat": "Số nguyên dương N.",
    "outputFormat": "In ra tích các ước số của N.",
    "examplesInline": [
      "Đầu vào: 10 → Đầu ra: 100",
      "Đầu vào: 6 → Đầu ra: 36"
    ],
    "constraints": [
      "1 ≤ N ≤ 1000"
    ],
    "note": "Khởi tạo biến tích `prod = 1` (không khởi tạo bằng 0!).",
    "hints": [
      "Khởi tạo `prod = 1`.",
      "Lặp `for i in range(1, n + 1):` nếu `n % i == 0` thì `prod *= i`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\nprod = 1\nfor i in range(1, n + 1):\n    if n % i == 0:\n        prod *= i\nprint(prod)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "10",
        "expectedOutput": "100",
        "explanation": "Các ước của 10 là 1, 2, 5, 10 → tích = 100."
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
        "input": "6",
        "expectedOutput": "36"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "12",
        "expectedOutput": "1728"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "36",
        "expectedOutput": "10077696"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "100",
        "expectedOutput": "1000000000"
      }
    ]
  },
  {
    "id": 11,
    "code": "LP10",
    "topic": "Chữ số & Xử lý dãy",
    "difficulty": "Dễ",
    "title": "[Vòng lặp]. Bài 10. Kiểm tra số 2022",
    "description": "Nhập vào một dãy gồm $N$ số nguyên. Hãy xác định trong dãy vừa nhập có xuất hiện số `2022` hay không.",
    "inputFormat": "Dòng đầu tiên là số lượng số nguyên N.\nDòng thứ 2 là N số nguyên viết cách nhau một khoảng trắng.",
    "outputFormat": "In `YES` nếu trong các số vừa nhập có số 2022, ngược lại in `NO`.",
    "examplesInline": [
      "Đầu vào: N = 4, dãy [2019, 2020, 2021, 2022] → Đầu ra: YES"
    ],
    "constraints": [
      "1 ≤ N ≤ 10000",
      "Các số được nhập là số nguyên không quá 10^6"
    ],
    "note": "Dùng biến cờ `found = False`, duyệt qua dãy và đặt `found = True` khi gặp `2022` (hoặc dùng toán tử `2022 in a`).",
    "hints": [
      "Đọc `n = int(input())` và `a = list(map(int, input().split()))`.",
      "In `'YES' if 2022 in a else 'NO'`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\ndata = list(map(int, sys.stdin.read().split()))\nn = data[0]\narr = data[1:1 + n]\nprint('YES' if 2022 in arr else 'NO')\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "4\n2019 2020 2021 2022",
        "expectedOutput": "YES",
        "explanation": "Số 2022 có xuất hiện trong dãy."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "3\n2020 2021 2023",
        "expectedOutput": "NO"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1\n2022",
        "expectedOutput": "YES"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1\n2021",
        "expectedOutput": "NO"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "6\n1 2 2022 3 2022 4",
        "expectedOutput": "YES"
      }
    ]
  },
  {
    "id": 12,
    "code": "LP11",
    "topic": "Vòng lặp cơ bản & Tổng dãy",
    "difficulty": "Dễ",
    "title": "[Vòng lặp]. Bài 11. Tổng chẵn lẻ",
    "description": "Tính tổng đan dấu $S = -1 + 2 - 3 + 4 - 5 + \\dots + (-1)^n \\cdot n$.",
    "inputFormat": "Số nguyên dương n.",
    "outputFormat": "In ra kết quả của bài toán.",
    "examplesInline": [
      "Đầu vào: 6 → Đầu ra: 3",
      "Đầu vào: 5 → Đầu ra: -3"
    ],
    "constraints": [
      "1 ≤ n ≤ 10^6"
    ],
    "note": "Nhận xét: mỗi cặp `(-1 + 2)`, `(-3 + 4)` đều bằng `1`. Do đó nếu `n` chẵn thì `S = n // 2`, nếu `n` lẻ thì `S = -(n + 1) // 2`.",
    "hints": [
      "Cách vòng lặp: nếu `i % 2 == 0` cộng `i`, ngược lại trừ `i`.",
      "Cách $O(1)$: `n // 2 if n % 2 == 0 else -(n + 1) // 2`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\nprint(n // 2 if n % 2 == 0 else -(n + 1) // 2)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "6",
        "expectedOutput": "3",
        "explanation": "-1 + 2 - 3 + 4 - 5 + 6 = 3."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1",
        "expectedOutput": "-1"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2",
        "expectedOutput": "1"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "5",
        "expectedOutput": "-3"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "999999",
        "expectedOutput": "-500000"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "1000000",
        "expectedOutput": "500000"
      }
    ]
  },
  {
    "id": 13,
    "code": "LP12",
    "topic": "Vòng lặp cơ bản & Tổng dãy",
    "difficulty": "Dễ",
    "title": "[Vòng lặp]. Bài 12. Tổng bội 2",
    "description": "Nhập vào số nguyên dương $n$ không quá $10^6$, tính và in tổng $S = 2 + 4 + 6 + 8 + \\dots + 2n$.",
    "inputFormat": "Số nguyên dương n.",
    "outputFormat": "In ra kết quả của bài toán.",
    "examplesInline": [
      "Đầu vào: 4 → Đầu ra: 20",
      "Đầu vào: 1 → Đầu ra: 2"
    ],
    "constraints": [
      "1 ≤ n ≤ 10^6"
    ],
    "note": "$S = 2(1 + 2 + \\dots + n) = n(n + 1)$.",
    "hints": [
      "Dùng vòng lặp `for i in range(1, n + 1): s += 2 * i`.",
      "Hoặc công thức $O(1)$: `print(n * (n + 1))`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\nprint(n * (n + 1))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "4",
        "expectedOutput": "20",
        "explanation": "2 + 4 + 6 + 8 = 20."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1",
        "expectedOutput": "2"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "5",
        "expectedOutput": "30"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "100",
        "expectedOutput": "10100"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1000000",
        "expectedOutput": "1000001000000"
      }
    ]
  },
  {
    "id": 14,
    "code": "LP13",
    "topic": "Vòng lặp cơ bản & Tổng dãy",
    "difficulty": "Dễ",
    "title": "[Vòng lặp]. Bài 13. Tổng lẻ",
    "description": "Nhập vào số nguyên dương $n$ không quá $10^6$, tính và in tổng $n$ số lẻ đầu tiên: $S = 1 + 3 + 5 + 7 + \\dots + (2n - 1)$.",
    "inputFormat": "Số nguyên dương n.",
    "outputFormat": "In ra kết quả của bài toán.",
    "examplesInline": [
      "Đầu vào: 4 → Đầu ra: 16",
      "Đầu vào: 5 → Đầu ra: 25"
    ],
    "constraints": [
      "1 ≤ n ≤ 10^6"
    ],
    "note": "Tổng $n$ số lẻ dương đầu tiên luôn bằng $n^2$.",
    "hints": [
      "Dùng vòng lặp `for i in range(1, n + 1): s += 2 * i - 1`.",
      "Hoặc công thức $O(1)$: `print(n * n)`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\nprint(n * n)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "4",
        "expectedOutput": "16",
        "explanation": "1 + 3 + 5 + 7 = 16."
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
        "input": "5",
        "expectedOutput": "25"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "100",
        "expectedOutput": "10000"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1000000",
        "expectedOutput": "1000000000000"
      }
    ]
  },
  {
    "id": 15,
    "code": "LP14",
    "topic": "Vòng lặp cơ bản & Tổng dãy",
    "difficulty": "Dễ",
    "title": "[Vòng lặp]. Bài 14. Tổng lập phương",
    "description": "Nhập vào số nguyên dương $n$ không quá $1000$, tính và in tổng lập phương $S = 1^3 + 2^3 + 3^3 + \\dots + n^3$.",
    "inputFormat": "Số nguyên dương n.",
    "outputFormat": "In ra kết quả của bài toán.",
    "examplesInline": [
      "Đầu vào: 3 → Đầu ra: 36",
      "Đầu vào: 4 → Đầu ra: 100"
    ],
    "constraints": [
      "1 ≤ n ≤ 10^3"
    ],
    "note": "Theo đẳng thức Nicomachus: $1^3 + 2^3 + \\dots + n^3 = \\left(\\frac{n(n+1)}{2}\\right)^2$.",
    "hints": [
      "Dùng vòng lặp cộng `i ** 3` từ `1` đến `n`.",
      "Hoặc đặt `t = n * (n + 1) // 2` rồi in `t * t`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\nt = n * (n + 1) // 2\nprint(t * t)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3",
        "expectedOutput": "36",
        "explanation": "1^3 + 2^3 + 3^3 = 1 + 8 + 27 = 36."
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
        "input": "4",
        "expectedOutput": "100"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "10",
        "expectedOutput": "3025"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1000",
        "expectedOutput": "250500250000"
      }
    ]
  },
  {
    "id": 16,
    "code": "LP15",
    "topic": "Ước số & Số học",
    "difficulty": "Dễ",
    "title": "[Vòng lặp]. Bài 15. Tính giai thừa",
    "description": "Nhập số nguyên không âm $n$ không quá $15$, tính và in ra $n!$.",
    "inputFormat": "Số nguyên không âm n.",
    "outputFormat": "In ra giá trị n!.",
    "examplesInline": [
      "Đầu vào: 5 → Đầu ra: 120",
      "Đầu vào: 0 → Đầu ra: 1"
    ],
    "constraints": [
      "0 ≤ n ≤ 15"
    ],
    "note": "Quy ước $0! = 1$. Khởi tạo `gt = 1` rồi nhân dồn từ `1` đến `n`.",
    "hints": [
      "Khởi tạo `gt = 1`, lặp `for i in range(1, n + 1): gt *= i`.",
      "In `gt`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\ngt = 1\nfor i in range(1, n + 1):\n    gt *= i\nprint(gt)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5",
        "expectedOutput": "120",
        "explanation": "5! = 1 * 2 * 3 * 4 * 5 = 120."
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
        "input": "1",
        "expectedOutput": "1"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "10",
        "expectedOutput": "3628800"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "15",
        "expectedOutput": "1307674368000"
      }
    ]
  },
  {
    "id": 17,
    "code": "LP16",
    "topic": "Chữ số & Xử lý dãy",
    "difficulty": "Dễ",
    "title": "[Vòng lặp]. Bài 16. Đếm số lượng chữ số của N",
    "description": "Nhập vào số nguyên không âm $n$, đếm số lượng chữ số của $n$ và in ra kết quả.",
    "inputFormat": "Số nguyên không âm n.",
    "outputFormat": "In ra số lượng chữ số của n.",
    "examplesInline": [
      "Đầu vào: 123456789 → Đầu ra: 9",
      "Đầu vào: 0 → Đầu ra: 1"
    ],
    "constraints": [
      "0 ≤ n ≤ 10^18"
    ],
    "note": "Trường hợp biên rất dễ sai: khi `n = 0`, số lượng chữ số là `1` (nếu dùng `while n > 0` mà không xử lý riêng `n == 0` sẽ in sai ra `0`).",
    "hints": [
      "Nếu `n == 0`: in `1`.",
      "Ngược lại, lặp `while n > 0: cnt += 1; n //= 10` (hoặc đơn giản `len(str(n))`)."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\nif n == 0:\n    print(1)\nelse:\n    cnt = 0\n    while n > 0:\n        cnt += 1\n        n //= 10\n    print(cnt)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "123456789",
        "expectedOutput": "9",
        "explanation": "Số 123456789 có 9 chữ số."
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
        "input": "7",
        "expectedOutput": "1"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1000000000000000000",
        "expectedOutput": "19"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "987654321012345",
        "expectedOutput": "15"
      }
    ]
  },
  {
    "id": 18,
    "code": "LP17",
    "topic": "Chữ số & Xử lý dãy",
    "difficulty": "Dễ",
    "title": "[Vòng lặp]. Bài 17. Tính tổng chữ số của N",
    "description": "Nhập vào số nguyên không âm $n$, tính tổng các chữ số của $n$ và in ra kết quả.",
    "inputFormat": "Số nguyên không âm n.",
    "outputFormat": "In ra tổng chữ số của n.",
    "examplesInline": [
      "Đầu vào: 12341 → Đầu ra: 11",
      "Đầu vào: 0 → Đầu ra: 0"
    ],
    "constraints": [
      "0 ≤ n ≤ 10^18"
    ],
    "note": "Lấy chữ số hàng đơn vị bằng `n % 10`, cộng vào tổng rồi bỏ chữ số cuối bằng `n //= 10`.",
    "hints": [
      "Khởi tạo `tong = 0`, lặp `while n > 0: tong += n % 10; n //= 10`.",
      "Hoặc `sum(int(c) for c in str(n))`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\ns = 0\nwhile n > 0:\n    s += n % 10\n    n //= 10\nprint(s)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "12341",
        "expectedOutput": "11",
        "explanation": "1 + 2 + 3 + 4 + 1 = 11."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "0",
        "expectedOutput": "0"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "9",
        "expectedOutput": "9"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "999999999999999999",
        "expectedOutput": "162"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1000000000000000000",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "id": 19,
    "code": "LP18",
    "topic": "Chữ số & Xử lý dãy",
    "difficulty": "Dễ",
    "title": "[Vòng lặp]. Bài 18. Đếm chữ số nguyên tố của số nguyên",
    "description": "Nhập vào số nguyên không âm $n$. Đếm số lượng chữ số của $n$ là số nguyên tố.",
    "inputFormat": "Số nguyên không âm n.",
    "outputFormat": "In ra số lượng chữ số nguyên tố của n.",
    "examplesInline": [
      "Đầu vào: 1222333999888 → Đầu ra: 6",
      "Đầu vào: 2357 → Đầu ra: 4"
    ],
    "constraints": [
      "0 ≤ n ≤ 10^18"
    ],
    "note": "Trong 10 chữ số từ `0` đến `9`, chỉ có đúng 4 chữ số nguyên tố là `2`, `3`, `5`, `7` (chữ số `1` không phải số nguyên tố!).",
    "hints": [
      "Tách từng chữ số `d = n % 10` và kiểm tra `d in (2, 3, 5, 7)`.",
      "Cộng 1 vào biến đếm nếu thỏa mãn, rồi `n //= 10`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\ncnt = 0\nwhile n > 0:\n    if n % 10 in (2, 3, 5, 7):\n        cnt += 1\n    n //= 10\nprint(cnt)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "1222333999888",
        "expectedOutput": "6",
        "explanation": "Có ba chữ số 2 và ba chữ số 3 → tổng cộng 6 chữ số nguyên tố."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "0",
        "expectedOutput": "0"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "146890",
        "expectedOutput": "0"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "2357",
        "expectedOutput": "4"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "23572357014689",
        "expectedOutput": "8"
      }
    ]
  },
  {
    "id": 20,
    "code": "LP19",
    "topic": "Tư duy & Phương trình",
    "difficulty": "Dễ",
    "title": "[Vòng lặp]. Bài 19. Mua bia",
    "description": "Ở 28techland, mỗi chai bia có giá `28` xu và có chương trình khuyến mại: cứ `3` vỏ chai bia sẽ đổi được `1` chai bia mới. Với `N` xu cho trước, hãy xác định số chai bia tối đa bạn có thể mua được (tính cả việc đổi thưởng bằng vỏ chai).",
    "inputFormat": "Dòng duy nhất chứa N là số đồng xu ban đầu.",
    "outputFormat": "In ra số lượng chai bia tối đa có thể mua.",
    "examplesInline": [
      "Đầu vào: 138 → Đầu ra: 5",
      "Đầu vào: 27 → Đầu ra: 0"
    ],
    "constraints": [
      "1 ≤ N ≤ 10^6"
    ],
    "note": "Bước 1 mua được `ans = n // 28` chai, số vỏ hiện có `vo = ans`. Chừng nào `vo >= 3`, đổi được `them = vo // 3` chai, cộng vào `ans` và cập nhật `vo = vo % 3 + them`.",
    "hints": [
      "Khởi tạo `ans = n // 28`, `vo = ans`.",
      "Lặp `while vo >= 3:` tính `doi = vo // 3`, `ans += doi`, `vo = vo % 3 + doi`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\nans = n // 28\nvo = ans\nwhile vo >= 3:\n    doi = vo // 3\n    ans += doi\n    vo = vo % 3 + doi\nprint(ans)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "138",
        "expectedOutput": "5",
        "explanation": "138 xu mua được 4 chai, lấy 3 vỏ đổi thêm 1 chai → tổng 5 chai."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "27",
        "expectedOutput": "0"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "28",
        "expectedOutput": "1"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "84",
        "expectedOutput": "4"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "280",
        "expectedOutput": "14"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "1000000",
        "expectedOutput": "53570"
      }
    ]
  },
  {
    "id": 21,
    "code": "LP20",
    "topic": "Tư duy & Phương trình",
    "difficulty": "Trung bình",
    "title": "[Vòng lặp]. Bài 20. Biểu diễn số nguyên",
    "description": "Cho một số nguyên dương $n$, hãy biểu diễn $n$ dưới dạng tổng của các số nguyên tố sao cho **số lượng số hạng trong tổng là lớn nhất có thể**.",
    "inputFormat": "Số nguyên dương N trên 1 dòng.",
    "outputFormat": "Dòng đầu tiên in ra số lượng số hạng trong tổng (nếu không thể biểu diễn thì in `-1` và không in dòng 2).\nDòng 2 in ra các số hạng trong tổng theo thứ tự tăng dần, cách nhau một dấu cách.",
    "examplesInline": [
      "Đầu vào: 6 → Đầu ra:\n3\n2 2 2",
      "Đầu vào: 1 → Đầu ra: -1",
      "Đầu vào: 7 → Đầu ra:\n3\n2 2 3"
    ],
    "constraints": [
      "1 ≤ N ≤ 10^4"
    ],
    "note": "Để số lượng số hạng lớn nhất, dùng càng nhiều số nguyên tố nhỏ nhất (`2`) càng tốt:\n• `n == 1`: không biểu diễn được → `-1`.\n• `n` chẵn: gồm `n // 2` số `2`.\n• `n` lẻ (`≥ 3`): gồm `(n - 3) // 2` số `2` và một số `3` ở cuối (đúng thứ tự tăng dần).",
    "hints": [
      "Nếu `n == 1`: in `-1`.",
      "Nếu `n % 2 == 0`: in `n // 2` và `n // 2` số `2`.",
      "Nếu `n % 2 == 1`: in `n // 2`, sau đó `(n - 3) // 2` số `2` và một số `3` ở cuối."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\nif n == 1:\n    print(-1)\nelif n % 2 == 0:\n    k = n // 2\n    print(k)\n    print(*([2] * k))\nelse:\n    k = n // 2\n    print(k)\n    print(*([2] * (k - 1) + [3]))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "6",
        "expectedOutput": "3\n2 2 2",
        "explanation": "6 = 2 + 2 + 2 (tối đa 3 số nguyên tố)."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1",
        "expectedOutput": "-1"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2",
        "expectedOutput": "1\n2"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "3",
        "expectedOutput": "1\n3"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "7",
        "expectedOutput": "3\n2 2 3"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "11",
        "expectedOutput": "5\n2 2 2 2 3"
      }
    ]
  },
  {
    "id": 22,
    "code": "LP21",
    "topic": "Vẽ hình bằng vòng lặp",
    "difficulty": "Trung bình",
    "title": "[Vòng lặp]. Bài 21. Vẽ hình 1",
    "description": "Nhập số nguyên dương $n$ không quá $100$. In ra 4 hình vuông kích thước $n \\times n$ theo mẫu (mỗi hình cách nhau một dòng trống):\n1. Hình vuông đặc toàn dấu `*`.\n2. Hình vuông rỗng viền `*`, bên trong là dấu cách.\n3. Hình vuông viền `*`, bên trong điền dấu `#`.\n4. Hình vuông rỗng bằng số: hàng `i` (`1..n`) in số `i` ở viền (mỗi vị trí cách nhau 1 dấu cách, bên trong rỗng).",
    "inputFormat": "Số nguyên dương N.",
    "outputFormat": "In ra 4 hình theo mẫu, giữa các hình có 1 dòng trống.",
    "examplesInline": [
      "N = 5 → In 4 hình vuông 5×5 cách nhau 1 dòng trống (xem Sample Output 0)."
    ],
    "constraints": [
      "1 ≤ n ≤ 100"
    ],
    "note": "Với hình 4, ở hàng 1 và hàng `n`, in `n` số `i` cách nhau 1 dấu cách; các hàng ở giữa in số `i` ở cột 1 và cột `n`, giữa chúng là khoảng trắng.",
    "hints": [
      "Dùng vòng lặp lồng nhau `for i in range(1, n + 1):` và `for j in range(1, n + 1):`.",
      "Kiểm tra điều kiện nằm trên viền: `i == 1 or i == n or j == 1 or j == n`.",
      "Sau mỗi hình (trừ hình cuối) in thêm một `print()` để tạo dòng trống."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\n# Hình 1\nfor i in range(n):\n    print('*' * n)\nprint()\n# Hình 2\nfor i in range(1, n + 1):\n    row = ''\n    for j in range(1, n + 1):\n        row += '*' if (i == 1 or i == n or j == 1 or j == n) else ' '\n    print(row)\nprint()\n# Hình 3\nfor i in range(1, n + 1):\n    row = ''\n    for j in range(1, n + 1):\n        row += '*' if (i == 1 or i == n or j == 1 or j == n) else '#'\n    print(row)\nprint()\n# Hình 4\nfor i in range(1, n + 1):\n    parts = []\n    for j in range(1, n + 1):\n        parts.append(str(i) if (i == 1 or i == n or j == 1 or j == n) else ' ')\n    print(' '.join(parts))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5",
        "expectedOutput": "*****\n*****\n*****\n*****\n*****\n\n*****\n*   *\n*   *\n*   *\n*****\n\n*****\n*###*\n*###*\n*###*\n*****\n\n1 1 1 1 1\n2       2\n3       3\n4       4\n5 5 5 5 5",
        "explanation": "4 hình vuông 5×5 đúng mẫu đề bài."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1",
        "expectedOutput": "*\n\n*\n\n*\n\n1"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2",
        "expectedOutput": "**\n**\n\n**\n**\n\n**\n**\n\n1 1\n2 2"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "3",
        "expectedOutput": "***\n***\n***\n\n***\n* *\n***\n\n***\n*#*\n***\n\n1 1 1\n2   2\n3 3 3"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "4",
        "expectedOutput": "****\n****\n****\n****\n\n****\n*  *\n*  *\n****\n\n****\n*##*\n*##*\n****\n\n1 1 1 1\n2     2\n3     3\n4 4 4 4"
      }
    ]
  },
  {
    "id": 23,
    "code": "LP22",
    "topic": "Vẽ hình bằng vòng lặp",
    "difficulty": "Trung bình",
    "title": "[Vòng lặp]. Bài 22. Vẽ hình 2",
    "description": "Nhập số nguyên dương $n$ không quá $100$. In ra 5 hình tam giác sao kích thước $n$ theo mẫu, mỗi hình cách nhau một dòng trống:\n1. Tam giác vuông góc dưới-trái.\n2. Tam giác vuông góc trên-trái.\n3. Tam giác vuông góc dưới-phải.\n4. Tam giác vuông góc trên-phải.\n5. Tam giác vuông rỗng góc dưới-trái.",
    "inputFormat": "Số nguyên dương N.",
    "outputFormat": "In ra 5 hình sao theo mẫu, cách nhau 1 dòng trống.",
    "examplesInline": [
      "N = 5 → In 5 tam giác sao kích thước 5 cách nhau 1 dòng trống."
    ],
    "constraints": [
      "1 ≤ n ≤ 100"
    ],
    "note": "Hình 3 in `(n - i)` dấu cách rồi `i` dấu `*`; Hình 4 in `(i - 1)` dấu cách rồi `(n - i + 1)` dấu `*`; Hình 5 chỉ in `*` khi `j == 1`, `j == i`, hoặc `i == n`.",
    "hints": [
      "Hình 1: `'*' * i` với `i` từ `1..n`. Hình 2: `'*' * i` với `i` từ `n..1`.",
      "Hình 3: `' ' * (n - i) + '*' * i`. Hình 4: `' ' * (i - 1) + '*' * (n - i + 1)`.",
      "Hình 5: viền tại `j == 1 or j == i or i == n`, phần trong là dấu cách."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\n# Hình 1\nfor i in range(1, n + 1):\n    print('*' * i)\nprint()\n# Hình 2\nfor i in range(n, 0, -1):\n    print('*' * i)\nprint()\n# Hình 3\nfor i in range(1, n + 1):\n    print(' ' * (n - i) + '*' * i)\nprint()\n# Hình 4\nfor i in range(1, n + 1):\n    print(' ' * (i - 1) + '*' * (n - i + 1))\nprint()\n# Hình 5\nfor i in range(1, n + 1):\n    row = ''\n    for j in range(1, i + 1):\n        row += '*' if (j == 1 or j == i or i == n) else ' '\n    print(row)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5",
        "expectedOutput": "*\n**\n***\n****\n*****\n\n*****\n****\n***\n**\n*\n\n    *\n   **\n  ***\n ****\n*****\n\n*****\n ****\n  ***\n   **\n    *\n\n*\n**\n* *\n*  *\n*****",
        "explanation": "5 hình tam giác sao kích thước 5 đúng mẫu."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1",
        "expectedOutput": "*\n\n*\n\n*\n\n*\n\n*"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2",
        "expectedOutput": "*\n**\n\n**\n*\n\n *\n**\n\n**\n *\n\n*\n**"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "3",
        "expectedOutput": "*\n**\n***\n\n***\n**\n*\n\n  *\n **\n***\n\n***\n **\n  *\n\n*\n**\n***"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "4",
        "expectedOutput": "*\n**\n***\n****\n\n****\n***\n**\n*\n\n   *\n  **\n ***\n****\n\n****\n ***\n  **\n   *\n\n*\n**\n* *\n****"
      }
    ]
  },
  {
    "id": 24,
    "code": "LP23",
    "topic": "Vẽ hình bằng vòng lặp",
    "difficulty": "Trung bình",
    "title": "[Vòng lặp]. Bài 23. Vẽ hình 3",
    "description": "Nhập số nguyên dương $n$ không quá $100$. In ra 4 hình số theo mẫu, mỗi hình cách nhau một dòng trống:\n1. Ma trận $n \\times n$ chứa các số liên tiếp từ `1` đến $n^2$.\n2. Ma trận $n \\times n$ mà hàng `i` (`1..n`) in các số từ `i` đến `i + n - 1`.\n3. Tam giác `n` hàng: hàng `i` gồm `(n - i)` dấu `~` nối liền với `i` chữ số `i`.\n4. Tam giác số `n` hàng: hàng `i` bắt đầu bằng `i`, các số tiếp theo cộng thêm lần lượt `n - 1`, `n - 2`, ...",
    "inputFormat": "Số nguyên dương N.",
    "outputFormat": "In ra 4 hình số theo mẫu, cách nhau 1 dòng trống.",
    "examplesInline": [
      "N = 5 → Xem Sample Output 0 (4 hình số cách nhau 1 dòng trống)."
    ],
    "constraints": [
      "1 ≤ n ≤ 100"
    ],
    "note": "Ở hình 4 với `n = 5`, hàng 5 là: `5`, `5+4=9`, `9+3=12`, `12+2=14`, `14+1=15` → bước nhảy giảm dần từ `n - 1` mỗi cột.",
    "hints": [
      "Hình 1: dùng biến đếm `dem` tăng từ `1` đến `n * n`.",
      "Hình 2: hàng `i` in `range(i, i + n)`.",
      "Hình 3: `print('~' * (n - i) + str(i) * i)`.",
      "Hình 4: hàng `i` khởi tạo `val = i`, `step = n - 1`; sau mỗi lần in tăng `val += step; step -= 1`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\n# Hình 1\ndem = 1\nfor i in range(n):\n    print(*range(dem, dem + n))\n    dem += n\nprint()\n# Hình 2\nfor i in range(1, n + 1):\n    print(*range(i, i + n))\nprint()\n# Hình 3\nfor i in range(1, n + 1):\n    print('~' * (n - i) + str(i) * i)\nprint()\n# Hình 4\nfor i in range(1, n + 1):\n    row = []\n    val = i\n    step = n - 1\n    for j in range(1, i + 1):\n        row.append(val)\n        val += step\n        step -= 1\n    print(*row)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5",
        "expectedOutput": "1 2 3 4 5\n6 7 8 9 10\n11 12 13 14 15\n16 17 18 19 20\n21 22 23 24 25\n\n1 2 3 4 5\n2 3 4 5 6\n3 4 5 6 7\n4 5 6 7 8\n5 6 7 8 9\n\n~~~~1\n~~~22\n~~333\n~4444\n55555\n\n1\n2 6\n3 7 10\n4 8 11 13\n5 9 12 14 15",
        "explanation": "4 hình số với N = 5 đúng mẫu."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1",
        "expectedOutput": "1\n\n1\n\n1\n\n1"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2",
        "expectedOutput": "1 2\n3 4\n\n1 2\n2 3\n\n~1\n22\n\n1\n2 3"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "3",
        "expectedOutput": "1 2 3\n4 5 6\n7 8 9\n\n1 2 3\n2 3 4\n3 4 5\n\n~~1\n~22\n333\n\n1\n2 4\n3 5 6"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "4",
        "expectedOutput": "1 2 3 4\n5 6 7 8\n9 10 11 12\n13 14 15 16\n\n1 2 3 4\n2 3 4 5\n3 4 5 6\n4 5 6 7\n\n~~~1\n~~22\n~333\n4444\n\n1\n2 5\n3 6 8\n4 7 9 10"
      }
    ]
  },
  {
    "id": 25,
    "code": "LP24",
    "topic": "Ước số & Số học",
    "difficulty": "Dễ",
    "title": "[Vòng lặp]. Bài 24. Ước chung lớn nhất của giai thừa",
    "description": "Cho 2 số nguyên không âm $a$ và $b$. Nhiệm vụ của bạn là tính ước chung lớn nhất của $a!$ và $b!$.",
    "inputFormat": "2 số nguyên không âm a và b cách nhau một dấu cách.",
    "outputFormat": "In ra kết quả trên 1 dòng.",
    "examplesInline": [
      "Đầu vào: 2 5 → Đầu ra: 2",
      "Đầu vào: 4 1000000000000 → Đầu ra: 24"
    ],
    "constraints": [
      "0 ≤ a, b ≤ 10^12",
      "0 ≤ min(a, b) ≤ 12"
    ],
    "note": "Nếu $a \\le b$ thì $b! = a! \\times (a+1) \\times \\dots \\times b$ chia hết cho $a!$, do đó $\\gcd(a!, b!) = \\min(a, b)!$. Tuyệt đối không tính giai thừa của số lớn tới $10^{12}$!",
    "hints": [
      "Đặt `m = min(a, b)`.",
      "Tính `m!` bằng vòng lặp từ `1` đến `m` và in ra."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "a, b = map(int, input().split())\nm = min(a, b)\nres = 1\nfor i in range(1, m + 1):\n    res *= i\nprint(res)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "2 5",
        "expectedOutput": "2",
        "explanation": "2! = 2, 5! = 120 → ƯCLN(2, 120) = 2."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "0 1000000000000",
        "expectedOutput": "1"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "5 5",
        "expectedOutput": "120"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "12 1000000000000",
        "expectedOutput": "479001600"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1000000000000 7",
        "expectedOutput": "5040"
      }
    ]
  },
  {
    "id": 26,
    "code": "LP25",
    "topic": "Ước số & Số học",
    "difficulty": "Dễ",
    "title": "[Vòng lặp]. Bài 25. Thương giai thừa",
    "description": "Cho số nguyên dương $N$, hãy tính tổng $S(N) = \\frac{1}{0!} + \\frac{1}{1!} + \\frac{1}{2!} + \\frac{1}{3!} + \\dots + \\frac{1}{(N-1)!}$.",
    "inputFormat": "Dòng duy nhất chứa số nguyên dương N.",
    "outputFormat": "In ra kết quả lấy độ chính xác 4 chữ số đằng sau dấu thập phân.",
    "examplesInline": [
      "Đầu vào: 4 → Đầu ra: 2.6667",
      "Đầu vào: 2 → Đầu ra: 2.0000"
    ],
    "constraints": [
      "2 ≤ N ≤ 15"
    ],
    "note": "Chú ý số hạng đầu tiên là $1/0! = 1$ và số hạng cuối cùng là $1/(N-1)!$ (chạy `i` từ `0` đến `N - 1`).",
    "hints": [
      "Khởi tạo `s = 0.0`, `gt = 1`.",
      "Lặp `for i in range(n):`: nếu `i > 0` thì `gt *= i`; cộng `1.0 / gt` vào `s`.",
      "In `print(f'{s:.4f}')`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\ns = 0.0\ngt = 1\nfor i in range(n):\n    if i > 0:\n        gt *= i\n    s += 1.0 / gt\nprint(f\"{s:.4f}\")\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "4",
        "expectedOutput": "2.6667",
        "explanation": "1/0! + 1/1! + 1/2! + 1/3! = 1 + 1 + 0.5 + 0.16667 = 2.6667."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2",
        "expectedOutput": "2.0000"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "3",
        "expectedOutput": "2.5000"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "10",
        "expectedOutput": "2.7183"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "15",
        "expectedOutput": "2.7183"
      }
    ]
  },
  {
    "id": 27,
    "code": "LP26",
    "topic": "Tư duy & Phương trình",
    "difficulty": "Trung bình",
    "title": "[Vòng lặp]. Bài 26. Giải phương trình",
    "description": "Cho 3 số nguyên dương $a, b, n$. Nhiệm vụ của bạn là xác định xem phương trình $ax + by = n$ có tồn tại cặp nghiệm $(x, y)$ **nguyên không âm** hay không.",
    "inputFormat": "1 dòng duy nhất chứa 3 số a, b, n.",
    "outputFormat": "In ra `YES` nếu tồn tại cặp nghiệm nguyên không âm, ngược lại in ra `NO`.",
    "examplesInline": [
      "Đầu vào: 7 10 16 → Đầu ra: NO",
      "Đầu vào: 5 8 28 → Đầu ra: YES (x = 4, y = 1)"
    ],
    "constraints": [
      "1 ≤ a, b, n ≤ 1000"
    ],
    "note": "Thay vì 2 vòng lặp lồng nhau, chỉ cần duyệt `x` từ `0` đến `n // a`, tính `rem = n - a * x` rồi kiểm tra `rem % b == 0`.",
    "hints": [
      "Duyệt `for x in range(n // a + 1):`.",
      "Nếu `(n - a * x) % b == 0`: ghi nhận tồn tại nghiệm và `break`.",
      "In `'YES'` nếu tìm thấy, ngược lại `'NO'`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "a, b, n = map(int, input().split())\nok = False\nfor x in range(n // a + 1):\n    if (n - a * x) % b == 0:\n        ok = True\n        break\nprint('YES' if ok else 'NO')\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "7 10 16",
        "expectedOutput": "NO",
        "explanation": "Không có cặp số nguyên không âm (x, y) nào thỏa 7x + 10y = 16."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "5 8 28",
        "expectedOutput": "YES"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "3 5 1",
        "expectedOutput": "NO"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "4 6 12",
        "expectedOutput": "YES"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "7 11 1000",
        "expectedOutput": "YES"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "2 4 999",
        "expectedOutput": "NO"
      }
    ]
  },
  {
    "id": 28,
    "code": "LP27",
    "topic": "Chữ số & Xử lý dãy",
    "difficulty": "Dễ",
    "title": "[Vòng lặp]. Bài 27. Digital root",
    "description": "Cho số nguyên không âm $N$. Ở mỗi thao tác, bạn tính tổng các chữ số của $N$ rồi gán lại cho $N$, lặp lại cho tới khi $N$ chỉ còn 1 chữ số (gọi là dạng rút gọn hay Digital root của $N$). Ví dụ: `278 -> 17 -> 8`. Hãy tìm dạng rút gọn của $N$.",
    "inputFormat": "1 dòng chứa số nguyên không âm N.",
    "outputFormat": "In ra dạng rút gọn của N.",
    "examplesInline": [
      "Đầu vào: 999991020 → Đầu ra: 3 (999991020 -> 48 -> 12 -> 3)"
    ],
    "constraints": [
      "0 ≤ N ≤ 10^18"
    ],
    "note": "Ngoài vòng lặp `while n >= 10`, Digital root còn có công thức đồng dư modulo 9: nếu `n == 0` thì là `0`, ngược lại là `1 + (n - 1) % 9`.",
    "hints": [
      "Lặp `while n >= 10:` tính tổng chữ số của `n` rồi gán lại cho `n`.",
      "Hoặc công thức $O(1)$: `0 if n == 0 else 1 + (n - 1) % 9`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\nwhile n >= 10:\n    s = 0\n    while n > 0:\n        s += n % 10\n        n //= 10\n    n = s\nprint(n)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "999991020",
        "expectedOutput": "3",
        "explanation": "999991020 -> 48 -> 12 -> 3."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "0",
        "expectedOutput": "0"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "9",
        "expectedOutput": "9"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "278",
        "expectedOutput": "8"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "999999999999999999",
        "expectedOutput": "9"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "1000000000000000000",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "id": 29,
    "code": "LP28",
    "topic": "Ước số & Số học",
    "difficulty": "Dễ",
    "title": "[Vòng lặp]. Bài 28. Tìm tổng giai thừa",
    "description": "Tính tổng giai thừa $S(n) = 1 + 1 \\cdot 2 + 1 \\cdot 2 \\cdot 3 + \\dots + 1 \\cdot 2 \\cdot 3 \\cdots n = 1! + 2! + \\dots + n!$.",
    "inputFormat": "Số nguyên dương n.",
    "outputFormat": "In ra kết quả của S(n).",
    "examplesInline": [
      "Đầu vào: 5 → Đầu ra: 153",
      "Đầu vào: 3 → Đầu ra: 9"
    ],
    "constraints": [
      "1 ≤ n ≤ 12"
    ],
    "note": "Chỉ cần 1 vòng lặp duy nhất: ở mỗi bước cập nhật `gt *= i` rồi cộng `tong += gt`.",
    "hints": [
      "Khởi tạo `tong = 0`, `gt = 1`.",
      "Lặp `for i in range(1, n + 1): gt *= i; tong += gt`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\ntong = 0\ngt = 1\nfor i in range(1, n + 1):\n    gt *= i\n    tong += gt\nprint(tong)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5",
        "expectedOutput": "153",
        "explanation": "1! + 2! + 3! + 4! + 5! = 1 + 2 + 6 + 24 + 120 = 153."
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
        "input": "3",
        "expectedOutput": "9"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "10",
        "expectedOutput": "4037913"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "12",
        "expectedOutput": "522956313"
      }
    ]
  },
  {
    "id": 30,
    "code": "LP29",
    "topic": "Chữ số & Xử lý dãy",
    "difficulty": "Dễ",
    "title": "[Vòng lặp]. Bài 29. Tổng chẵn",
    "description": "Cho $N$ số nguyên dương, nhiệm vụ của bạn là tính tổng các số chẵn trong dãy được nhập vào.",
    "inputFormat": "Dòng đầu tiên là số nguyên dương N.\nDòng thứ 2 là N số nguyên dương cách nhau một khoảng trắng.",
    "outputFormat": "In ra tổng các số chẵn được nhập vào.",
    "examplesInline": [
      "Đầu vào: N = 8, dãy [8, 9, 4, 1, 5, 1, 6, 6] → Đầu ra: 24"
    ],
    "constraints": [
      "1 ≤ N ≤ 100000",
      "Các số được nhập là số nguyên dương không quá 10^6"
    ],
    "note": "Nếu dãy không có số chẵn nào thì tổng bằng `0`.",
    "hints": [
      "Đọc `n` và danh sách `a`.",
      "Tính `sum(x for x in a if x % 2 == 0)`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\ndata = list(map(int, sys.stdin.read().split()))\nn = data[0]\nprint(sum(x for x in data[1:1 + n] if x % 2 == 0))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "8\n8 9 4 1 5 1 6 6",
        "expectedOutput": "24",
        "explanation": "Các số chẵn: 8 + 4 + 6 + 6 = 24."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "4\n1 3 5 7",
        "expectedOutput": "0"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "5\n2 4 6 8 10",
        "expectedOutput": "30"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1\n1000000",
        "expectedOutput": "1000000"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "6\n11 22 33 44 55 66",
        "expectedOutput": "132"
      }
    ]
  },
  {
    "id": 31,
    "code": "LP30",
    "topic": "Chữ số & Xử lý dãy",
    "difficulty": "Dễ",
    "title": "[Vòng lặp]. Bài 30. Kiểm tra nhiều test case",
    "description": "Cho $T$ trường hợp kiểm tra, mỗi trường hợp gồm một số nguyên không âm $N$. Hãy kiểm tra xem mỗi số $N$ là số chẵn hay số lẻ.",
    "inputFormat": "Dòng đầu tiên là số lượng trường hợp T.\nT dòng tiếp theo, mỗi dòng là một số nguyên không âm N.",
    "outputFormat": "Với mỗi trường hợp in kết quả trên 1 dòng: in `EVEN` nếu chẵn, ngược lại in `ODD`.",
    "examplesInline": [
      "Đầu vào: T = 3, các số 166, 721, 665 → Đầu ra:\nEVEN\nODD\nODD"
    ],
    "constraints": [
      "1 ≤ T ≤ 100",
      "0 ≤ N ≤ 1000"
    ],
    "note": "Số `0` là số chẵn (`0 % 2 == 0` → `EVEN`).",
    "hints": [
      "Đọc `t = int(input())`.",
      "Lặp `t` lần: đọc `n = int(input())`, in `'EVEN' if n % 2 == 0 else 'ODD'`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\ndata = list(map(int, sys.stdin.read().split()))\nt = data[0]\nout = ['EVEN' if x % 2 == 0 else 'ODD' for x in data[1:1 + t]]\nprint('\\n'.join(out))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3\n166\n721\n665",
        "expectedOutput": "EVEN\nODD\nODD",
        "explanation": "166 chẵn (EVEN), 721 và 665 lẻ (ODD)."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1\n0",
        "expectedOutput": "EVEN"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "4\n0\n1\n2\n1000",
        "expectedOutput": "EVEN\nODD\nEVEN\nEVEN"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "5\n99\n100\n101\n102\n103",
        "expectedOutput": "ODD\nEVEN\nODD\nEVEN\nODD"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "2\n7\n8",
        "expectedOutput": "ODD\nEVEN"
      }
    ]
  }
];
