// Bộ 65 bài tập Luyện Viết Code — Bài 7: Vòng Lặp (31 bài 28Tech Contest 2 + 34 bài Buổi 5 UET W4A1–W4A34)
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
  },
  {
    "id": 32,
    "code": "W4A1",
    "topic": "Buổi 5 UET — Vòng lặp cơ bản",
    "difficulty": "Dễ",
    "title": "[W4A1 — SumOfNumBers] Tính tổng từ 1 đến n",
    "description": "Viết chương trình Python sử dụng một trong 2 loại vòng lặp `for` hoặc `while` để tính tổng các số nguyên từ $1$ đến $n$ ($n \\le 1000$).",
    "inputFormat": "Dòng duy nhất chứa số nguyên dương n.",
    "outputFormat": "In ra một số nguyên là tổng 1 + 2 + ... + n.",
    "examplesInline": [
      "n = 3 → 6",
      "n = 100 → 5050"
    ],
    "constraints": [
      "1 ≤ n ≤ 1000"
    ],
    "note": "Khởi tạo biến `total = 0`, duyệt `i` từ `1` đến `n` và cộng dồn `total += i`.",
    "hints": [
      "Dùng `for i in range(1, n + 1): total += i`.",
      "Kiểm tra lại bằng công thức `n * (n + 1) // 2`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\ntotal = 0\nfor i in range(1, n + 1):\n    total += i\nprint(total)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3",
        "expectedOutput": "6",
        "explanation": "1 + 2 + 3 = 6."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "5",
        "expectedOutput": "15"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "100",
        "expectedOutput": "5050"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1000",
        "expectedOutput": "500500"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "50",
        "expectedOutput": "1275"
      }
    ]
  },
  {
    "id": 33,
    "code": "W4A2",
    "topic": "Buổi 5 UET — Số nguyên tố & Ước số",
    "difficulty": "Dễ",
    "title": "[W4A2 — PrimeNumber] Nhập số nguyên dương & kiểm tra số nguyên tố",
    "description": "Viết chương trình nhập vào một số nguyên tới khi được một số nguyên dương thì thôi. Kiểm tra số nguyên dương vừa nhập có phải là số nguyên tố hay không.",
    "inputFormat": "Gồm một hoặc nhiều dòng, mỗi dòng chứa một số nguyên; dừng đọc ngay khi gặp số nguyên dương đầu tiên.",
    "outputFormat": "In ra `True` nếu số đó là số nguyên tố, ngược lại in `False`.",
    "examplesInline": [
      "n = 7 → True",
      "n = 4 → False"
    ],
    "constraints": [
      "Các số nhập vào là số nguyên; số dương đầu tiên ≤ 10^9"
    ],
    "note": "Số nguyên tố là số nguyên dương lớn hơn 1 chỉ chia hết cho 1 và chính nó (số 1 không phải số nguyên tố).",
    "hints": [
      "Dùng vòng `while True` đọc số cho tới khi gặp `n > 0`.",
      "Kiểm tra ước từ `2` đến `int(n ** 0.5) + 1`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys, math\nnums = [int(x) for x in sys.stdin.read().split()]\nn = next(x for x in nums if x > 0)\nif n < 2:\n    print(False)\nelse:\n    ok = True\n    for i in range(2, math.isqrt(n) + 1):\n        if n % i == 0:\n            ok = False\n            break\n    print(ok)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "4",
        "expectedOutput": "False",
        "explanation": "4 chia hết cho 2 nên không phải số nguyên tố."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "7",
        "expectedOutput": "True"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "13",
        "expectedOutput": "True"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "9",
        "expectedOutput": "False"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "100",
        "expectedOutput": "False"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "-5\n0\n17",
        "expectedOutput": "True"
      }
    ]
  },
  {
    "id": 34,
    "code": "W4A3",
    "topic": "Buổi 5 UET — Vòng lặp cơ bản",
    "difficulty": "Dễ",
    "title": "[W4A3 — Factorial] Tính giai thừa n!",
    "description": "Viết chương trình tính giai thừa của một số nguyên dương $n$ cho trước ($n! = 1 \\times 2 \\times \\dots \\times n$) với $0 < n < 100$.",
    "inputFormat": "Dòng duy nhất chứa số nguyên dương n.",
    "outputFormat": "In ra giá trị của n!.",
    "examplesInline": [
      "n = 3 → 6",
      "n = 5 → 120"
    ],
    "constraints": [
      "0 < n < 100"
    ],
    "note": "Python hỗ trợ số nguyên lớn (big integer) nên tính trực tiếp `n!` với `n < 100` không lo tràn số.",
    "hints": [
      "Khởi tạo `res = 1`, duyệt `i` từ `2` đến `n` và nhân `res *= i`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\nres = 1\nfor i in range(2, n + 1):\n    res *= i\nprint(res)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3",
        "expectedOutput": "6",
        "explanation": "3! = 1 × 2 × 3 = 6."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "4",
        "expectedOutput": "24"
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
        "input": "5",
        "expectedOutput": "120"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "8",
        "expectedOutput": "40320"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "10",
        "expectedOutput": "3628800"
      }
    ]
  },
  {
    "id": 35,
    "code": "W4A4",
    "topic": "Buổi 5 UET — Phân tích chữ số",
    "difficulty": "Dễ",
    "title": "[W4A4 — CountingDigits] Đếm số chữ số (không dùng string)",
    "description": "Viết chương trình nhập vào một số nguyên $n$ và in ra màn hình số chữ số (trừ dấu âm) của số đó. **Không dùng kiểu dữ liệu string**.",
    "inputFormat": "Dòng duy nhất chứa số nguyên n (có thể âm, bằng 0 hoặc dương).",
    "outputFormat": "In ra một số nguyên là số chữ số của n.",
    "examplesInline": [
      "n = 234 → 3",
      "n = -1593 → 4"
    ],
    "constraints": [
      "|n| ≤ 10^18"
    ],
    "note": "Lấy trị tuyệt đối `n = abs(n)`. Nếu `n == 0` thì có 1 chữ số; ngược lại lặp `n //= 10` và tăng biến đếm cho đến khi `n == 0`.",
    "hints": [
      "Dùng `n = abs(int(input()))` rồi chia nguyên cho 10 trong vòng `while n > 0`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = abs(int(input()))\nif n == 0:\n    print(1)\nelse:\n    cnt = 0\n    while n > 0:\n        cnt += 1\n        n //= 10\n    print(cnt)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "234",
        "expectedOutput": "3",
        "explanation": "234 có 3 chữ số."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "-1593",
        "expectedOutput": "4"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1234567",
        "expectedOutput": "7"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "-1223240",
        "expectedOutput": "7"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "243430",
        "expectedOutput": "6"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "0",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "id": 36,
    "code": "W4A5",
    "topic": "Buổi 5 UET — Vòng lặp cơ bản",
    "difficulty": "Dễ",
    "title": "[W4A5 — MeaningOfLife] Tìm số 42 — Ý nghĩa cuộc sống",
    "description": "Trong cuốn *The Hitchhiker's Guide to the Galaxy* của Douglas Adams, câu trả lời cho câu hỏi lớn nhất về sự sống, vũ trụ và tất cả mọi thứ là **42**.\n\nHãy viết chương trình nhận vào một số nguyên dương $n$ và một dãy gồm $n$ số nguyên. Nếu trong $n$ số nguyên đó có số `42` thì in ra màn hình dòng chữ `I've found the meaning of life!`, ngược lại in ra dòng chữ `It's a joke!`.",
    "inputFormat": "Dòng 1: số nguyên dương n.\nDòng 2: n số nguyên cách nhau bởi dấu cách.",
    "outputFormat": "In ra `I've found the meaning of life!` nếu dãy chứa 42, ngược lại in `It's a joke!`.",
    "examplesInline": [
      "n = 5, dãy: 1 192 32 42 39 → I've found the meaning of life!",
      "n = 2, dãy: 3 4 → It's a joke!"
    ],
    "constraints": [
      "1 ≤ n ≤ 10^5"
    ],
    "note": "Chú ý dùng đúng dấu nháy đơn chuẩn ASCII `'` trong `I've` và `It's`.",
    "hints": [
      "Đọc `n` và danh sách `arr`, kiểm tra `42 in arr` hoặc duyệt vòng `for` tìm `x == 42`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\ndata = list(map(int, sys.stdin.read().split()))\nn = data[0]\narr = data[1:1 + n]\nprint(\"I've found the meaning of life!\" if 42 in arr else \"It's a joke!\")\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5\n1 192 32 42 39",
        "expectedOutput": "I've found the meaning of life!",
        "explanation": "Dãy có chứa số 42."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2\n3 4",
        "expectedOutput": "It's a joke!"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "5\n54 23 12 34 42",
        "expectedOutput": "I've found the meaning of life!"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "10\n1 2 3 4 4 5 6 7 8 9",
        "expectedOutput": "It's a joke!"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "7\n42 54 6 7 8 12 89",
        "expectedOutput": "I've found the meaning of life!"
      }
    ]
  },
  {
    "id": 37,
    "code": "W4A6",
    "topic": "Buổi 5 UET — Số nguyên tố & Ước số",
    "difficulty": "Dễ",
    "title": "[W4A6 — SumPrimesInRange] Tổng các số nguyên tố trong đoạn [a, b]",
    "description": "Nhập hai số nguyên dương $a, b$ ($a \\le b$). Hãy tính tổng các số nguyên tố trong đoạn $[a, b]$.",
    "inputFormat": "Một dòng chứa hai số nguyên dương a và b cách nhau bởi dấu cách.",
    "outputFormat": "In ra tổng các số nguyên tố thuộc đoạn [a, b].",
    "examplesInline": [
      "a = 2, b = 10 → 17 (2 + 3 + 5 + 7)",
      "a = 14, b = 16 → 0"
    ],
    "constraints": [
      "1 ≤ a ≤ b ≤ 10^5"
    ],
    "note": "Số 1 không phải là số nguyên tố; nếu không có số nguyên tố nào trong đoạn thì tổng là `0`.",
    "hints": [
      "Viết hàm `is_prime(x)` kiểm tra đến `isqrt(x)` rồi cộng dồn cho `x` trong `range(a, b + 1)`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import math\na, b = map(int, input().split())\ndef is_prime(x):\n    if x < 2:\n        return False\n    for i in range(2, math.isqrt(x) + 1):\n        if x % i == 0:\n            return False\n    return True\nprint(sum(x for x in range(a, b + 1) if is_prime(x)))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "2 10",
        "expectedOutput": "17",
        "explanation": "Các số nguyên tố trong [2, 10] là 2, 3, 5, 7 → tổng = 17."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1 1",
        "expectedOutput": "0"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "14 16",
        "expectedOutput": "0"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "10 20",
        "expectedOutput": "60"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "100 120",
        "expectedOutput": "533"
      }
    ]
  },
  {
    "id": 38,
    "code": "W4A7",
    "topic": "Buổi 5 UET — Số nguyên tố & Ước số",
    "difficulty": "Trung bình",
    "title": "[W4A7 — LargestPrimeFactor] Ước số nguyên tố lớn nhất của n",
    "description": "Nhập vào số nguyên dương $n$ ($n \\ge 2$). Hãy in ra ước số nguyên tố lớn nhất của $n$.",
    "inputFormat": "Dòng duy nhất chứa số nguyên dương n.",
    "outputFormat": "In ra ước số nguyên tố lớn nhất của n.",
    "examplesInline": [
      "n = 10 → 5",
      "n = 97 → 97"
    ],
    "constraints": [
      "2 ≤ n ≤ 10^12"
    ],
    "note": "Phân tích thừa số nguyên tố bằng cách chia liên tiếp cho `d` từ `2` tới `sqrt(n)`. Nếu sau vòng lặp `n > 1` thì phần còn lại `n` chính là ước nguyên tố lớn nhất.",
    "hints": [
      "Chia hết cho 2 trước, sau đó duyệt `d = 3, 5, 7, ...` khi `d * d <= n`.",
      "Mỗi khi `n % d == 0`, cập nhật `ans = d` và chia `n //= d` đến khi hết chia hết."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\nans = 1\nd = 2\nwhile d * d <= n:\n    while n % d == 0:\n        ans = d\n        n //= d\n    d += 1 if d == 2 else 2\nif n > 1:\n    ans = n\nprint(ans)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "10",
        "expectedOutput": "5",
        "explanation": "10 = 2 × 5 → ước nguyên tố lớn nhất là 5."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "27",
        "expectedOutput": "3"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "97",
        "expectedOutput": "97"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "64",
        "expectedOutput": "2"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "99991",
        "expectedOutput": "99991"
      }
    ]
  },
  {
    "id": 39,
    "code": "W4A8",
    "topic": "Buổi 5 UET — Phân tích chữ số",
    "difficulty": "Trung bình",
    "title": "[W4A8 — ReverseAddPalindrome] Cộng số đảo ngược tới khi đối xứng",
    "description": "Nhập số nguyên dương $n$. Lặp lại phép toán `n = n + reverse(n)` cho đến khi $n$ là số đối xứng (palindrome). In ra số bước đã thực hiện và giá trị palindrome thu được.",
    "inputFormat": "Dòng duy nhất chứa số nguyên dương n.",
    "outputFormat": "In ra hai số nguyên trên cùng một dòng cách nhau bởi dấu cách: số bước và số palindrome cuối cùng.",
    "examplesInline": [
      "n = 56 → 1 121 (56 + 65 = 121)",
      "n = 89 → 24 8813200023188"
    ],
    "constraints": [
      "1 ≤ n ≤ 10^6 (đảm bảo hội tụ về số đối xứng)"
    ],
    "note": "Nếu `n` ban đầu đã là số đối xứng thì số bước là `0` và kết quả là `0 n`.",
    "hints": [
      "Hàm đảo ngược số: `int(str(n)[::-1])` hoặc tách từng chữ số bằng `% 10` và `// 10`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\nsteps = 0\nwhile str(n) != str(n)[::-1]:\n    n += int(str(n)[::-1])\n    steps += 1\nprint(steps, n)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "56",
        "expectedOutput": "1 121",
        "explanation": "Bước 1: 56 + 65 = 121 (đối xứng)."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "57",
        "expectedOutput": "2 363"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "87",
        "expectedOutput": "4 4884"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "89",
        "expectedOutput": "24 8813200023188"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "195",
        "expectedOutput": "4 9339"
      }
    ]
  },
  {
    "id": 40,
    "code": "W4A9",
    "topic": "Buổi 5 UET — Phân tích chữ số",
    "difficulty": "Trung bình",
    "title": "[W4A9 — PerfectSquaresDistinctDigits] Số chính phương có các chữ số khác nhau",
    "description": "Nhập vào số nguyên dương $n$. In ra tất cả các số chính phương nguyên dương $\\le n$ có các chữ số đôi một khác nhau (in theo thứ tự tăng dần, trên cùng một hàng, cách nhau bởi một dấu cách). Nếu không có, in ra `(no number)`.",
    "inputFormat": "Dòng duy nhất chứa số nguyên n.",
    "outputFormat": "In các số chính phương thỏa mãn trên một dòng, cách nhau bởi 1 dấu cách; nếu không có thì in `(no number)`.",
    "examplesInline": [
      "n = 10 → 1 4 9",
      "n = 50 → 1 4 9 16 25 36 49"
    ],
    "constraints": [
      "1 ≤ n ≤ 10^7"
    ],
    "note": "Duyệt `k` từ `1` sao cho `k * k <= n`, kiểm tra `len(set(str(sq))) == len(str(sq))`.",
    "hints": [
      "Bắt đầu từ `k = 1`, dừng khi `k * k > n`.",
      "Dùng `set(str(sq))` để kiểm tra nhanh các chữ số đôi một khác nhau."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\nres = []\nk = 1\nwhile k * k <= n:\n    sq = k * k\n    s = str(sq)\n    if len(set(s)) == len(s):\n        res.append(str(sq))\n    k += 1\nprint(' '.join(res) if res else '(no number)')\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "10",
        "expectedOutput": "1 4 9",
        "explanation": "Các số chính phương ≤ 10 đều có các chữ số khác nhau: 1, 4, 9."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "50",
        "expectedOutput": "1 4 9 16 25 36 49"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "100",
        "expectedOutput": "1 4 9 16 25 36 49 64 81"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1000",
        "expectedOutput": "1 4 9 16 25 36 49 64 81 169 196 256 289 324 361 529 576 625 729 784 841 961"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "5000",
        "expectedOutput": "1 4 9 16 25 36 49 64 81 169 196 256 289 324 361 529 576 625 729 784 841 961 1024 1089 1296 1369 1764 1849 1936 2304 2401 2601 2704 2809 2916 3025 3249 3481 3721 4096 4356 4761"
      }
    ]
  },
  {
    "id": 41,
    "code": "W4A10",
    "topic": "Buổi 5 UET — Vòng lặp nâng cao",
    "difficulty": "Trung bình",
    "title": "[W4A10 — LongestCollatzUpToN] Dãy Collatz dài nhất trong [1, n]",
    "description": "Dãy Collatz bắt đầu từ số nguyên dương $x$ được xác định: nếu $x$ chẵn thì $x \\leftarrow x/2$, nếu $x$ lẻ thì $x \\leftarrow 3x + 1$, lặp cho đến khi $x = 1$. Độ dài dãy là số phần tử của dãy (tính cả $x$ ban đầu và số $1$).\n\nNhập vào số nguyên dương $n$. Tìm số $x \\in [1, n]$ có độ dài dãy Collatz lớn nhất và in ra `x L`. Nếu có nhiều số cùng độ dài lớn nhất, chọn số $x$ nhỏ nhất.",
    "inputFormat": "Dòng duy nhất chứa số nguyên dương n.",
    "outputFormat": "In ra `x L` cách nhau bởi một dấu cách.",
    "examplesInline": [
      "n = 10 → 9 20",
      "n = 50 → 27 112"
    ],
    "constraints": [
      "1 ≤ n ≤ 10^5"
    ],
    "note": "Dùng bảng ghi nhớ (`memo = {1: 1}`) để tránh tính lặp lại độ dài các số đã thăm, giúp chạy rất nhanh.",
    "hints": [
      "Độ dài của `1` là `1`.",
      "Chỉ cập nhật `best_len` khi `L > best_len` (dấu `>` nghiêm ngặt) để tự động giữ số `x` nhỏ nhất khi hòa."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\nmemo = {1: 1}\ndef collatz_len(x):\n    path = []\n    cur = x\n    while cur not in memo:\n        path.append(cur)\n        cur = cur // 2 if cur % 2 == 0 else 3 * cur + 1\n    length = memo[cur]\n    for v in reversed(path):\n        length += 1\n        memo[v] = length\n    return memo[x]\nbest_x, best_len = 1, 1\nfor i in range(1, n + 1):\n    l = collatz_len(i)\n    if l > best_len:\n        best_len = l\n        best_x = i\nprint(best_x, best_len)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "10",
        "expectedOutput": "9 20",
        "explanation": "Trong [1, 10], số 9 có dãy Collatz dài nhất gồm 20 phần tử."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "20",
        "expectedOutput": "18 21"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "50",
        "expectedOutput": "27 112"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "100",
        "expectedOutput": "97 119"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "200",
        "expectedOutput": "171 125"
      }
    ]
  },
  {
    "id": 42,
    "code": "W4A11",
    "topic": "Buổi 5 UET — Số nguyên tố & Ước số",
    "difficulty": "Dễ",
    "title": "[W4A11 — EvenDivisors] Đếm số lượng ước số chẵn của n",
    "description": "Viết chương trình đếm số lượng ước số chẵn của số nguyên dương $n$ với $n < 10^6$.",
    "inputFormat": "Dòng duy nhất chứa số nguyên dương n.",
    "outputFormat": "In ra một số nguyên là số lượng ước số chẵn của n.",
    "examplesInline": [
      "n = 8 → 3 (các ước chẵn: 2, 4, 8)",
      "n = 17 → 0"
    ],
    "constraints": [
      "1 ≤ n < 10^6"
    ],
    "note": "Nếu `n` lẻ thì không có ước chẵn nào (kết quả là 0). Nếu `n` chẵn, duyệt ước từ `1` đến `isqrt(n)` và đếm cả `i` lẫn `n // i` nếu chẵn.",
    "hints": [
      "Duyệt `i` từ `1` đến `math.isqrt(n)`, kiểm tra `n % i == 0`, cộng đếm cho `i` và `n // i` (nếu khác `i`) khi chúng chia hết cho 2."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import math\nn = int(input())\ncnt = 0\nfor i in range(1, math.isqrt(n) + 1):\n    if n % i == 0:\n        if i % 2 == 0:\n            cnt += 1\n        j = n // i\n        if j != i and j % 2 == 0:\n            cnt += 1\nprint(cnt)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "8",
        "expectedOutput": "3",
        "explanation": "Các ước chẵn của 8 là 2, 4, 8."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "17",
        "expectedOutput": "0"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1994",
        "expectedOutput": "2"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "2048",
        "expectedOutput": "11"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "10024",
        "expectedOutput": "12"
      }
    ]
  },
  {
    "id": 43,
    "code": "W4A12",
    "topic": "Buổi 5 UET — Vòng lặp cơ bản",
    "difficulty": "Dễ",
    "title": "[W4A12 — Interest] Tính tiền gửi tiết kiệm lãi kép 0.7%/tháng",
    "description": "Một người có tài khoản tiết kiệm ở ngân hàng và gửi vào $X$ đồng với lãi suất là $0.7\\%$ mỗi tháng (lãi kép hằng tháng). Viết chương trình tính số tiền sau $N$ tháng người ấy rút được (cả gốc và lãi, bỏ qua phần lẻ thập phân).",
    "inputFormat": "Một dòng chứa hai số nguyên X và N cách nhau bởi dấu cách.",
    "outputFormat": "In ra số tiền nguyên (bỏ phần lẻ thập phân) sau N tháng.",
    "examplesInline": [
      "X = 1000, N = 12 → 1087",
      "X = 2020, N = 0 → 2020"
    ],
    "constraints": [
      "0 ≤ X ≤ 10^9",
      "0 ≤ N ≤ 1000"
    ],
    "note": "Sau mỗi tháng, số tiền tăng thêm `0.7%`: `money *= 1.007`. Cuối cùng lấy phần nguyên `int(money)`.",
    "hints": [
      "Lặp `N` lần: `money = money * 1.007` rồi in `int(money)`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "x, n = map(float, input().split())\nn = int(n)\nfor _ in range(n):\n    x *= 1.007\nprint(int(x))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "1000 12",
        "expectedOutput": "1087",
        "explanation": "1000 × 1.007^12 ≈ 1087.31 → 1087."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1999 4",
        "expectedOutput": "2055"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2020 0",
        "expectedOutput": "2020"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "200000 12",
        "expectedOutput": "217462"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "7800 48",
        "expectedOutput": "10902"
      }
    ]
  },
  {
    "id": 44,
    "code": "W4A13",
    "topic": "Buổi 5 UET — Số nguyên tố & Ước số",
    "difficulty": "Dễ",
    "title": "[W4A13 — ClosePairNumber] Kiểm tra cặp số thân thiết",
    "description": "Hai số nguyên dương tạo thành một **cặp số thân thiết** khi số này bằng tổng tất cả các ước thực sự (trừ chính nó) của số kia và ngược lại.\n\nVí dụ: `220` và `284` là cặp số thân thiết vì tổng các ước thực sự của 220 là `1+2+4+5+10+11+20+44+55+110 = 284` và tổng các ước thực sự của 284 là `1+2+4+71+142 = 220`.\n\nNhập hai số nguyên dương từ bàn phím và kiểm tra xem chúng có phải cặp số thân thiết không. Nếu có in `true`, ngược lại in `false`.",
    "inputFormat": "Một dòng chứa hai số nguyên dương a và b cách nhau bởi dấu cách.",
    "outputFormat": "In ra `true` hoặc `false` (chữ thường).",
    "examplesInline": [
      "220 284 → true",
      "10 7 → false"
    ],
    "constraints": [
      "1 ≤ a, b ≤ 10^7"
    ],
    "note": "Chú ý yêu cầu in chữ thường `true` / `false` (không viết hoa chữ đầu).",
    "hints": [
      "Viết hàm `sum_proper_divisors(n)` duyệt đến `isqrt(n)` rồi kiểm tra `sum_proper_divisors(a) == b and sum_proper_divisors(b) == a`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import math\na, b = map(int, input().split())\ndef sum_div(n):\n    if n <= 1:\n        return 0\n    s = 1\n    for i in range(2, math.isqrt(n) + 1):\n        if n % i == 0:\n            s += i\n            if i != n // i:\n                s += n // i\n    return s\nprint('true' if sum_div(a) == b and sum_div(b) == a else 'false')\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "220 284",
        "expectedOutput": "true",
        "explanation": "220 và 284 là cặp số thân thiết kinh điển."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "10 7",
        "expectedOutput": "false"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1992 2012",
        "expectedOutput": "false"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1184 1210",
        "expectedOutput": "true"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "2620 2924",
        "expectedOutput": "true"
      }
    ]
  },
  {
    "id": 45,
    "code": "W4A14",
    "topic": "Buổi 5 UET — Số nguyên tố & Ước số",
    "difficulty": "Dễ",
    "title": "[W4A14 — GCD] Tìm ước chung lớn nhất của m và n",
    "description": "Cho hai số nguyên dương $m$ và $n$ nhập từ bàn phím. Viết chương trình tìm ước chung lớn nhất (UCLN) của hai số $m$ và $n$.",
    "inputFormat": "Một dòng chứa hai số nguyên dương m và n cách nhau bởi dấu cách.",
    "outputFormat": "In ra ước chung lớn nhất của m và n.",
    "examplesInline": [
      "15 42 → 3",
      "100024 1024 → 8"
    ],
    "constraints": [
      "1 ≤ m, n ≤ 10^12"
    ],
    "note": "Sử dụng thuật toán Euclid: lặp `m, n = n, m % n` cho đến khi `n == 0`, kết quả là `m`.",
    "hints": [
      "Dùng vòng `while n != 0: m, n = n, m % n` hoặc `math.gcd(m, n)`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "m, n = map(int, input().split())\nwhile n:\n    m, n = n, m % n\nprint(m)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3 1",
        "expectedOutput": "1",
        "explanation": "ƯCLN(3, 1) = 1."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "15 42",
        "expectedOutput": "3"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2048 197",
        "expectedOutput": "1"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "19876 248",
        "expectedOutput": "4"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "100024 1024",
        "expectedOutput": "8"
      }
    ]
  },
  {
    "id": 46,
    "code": "W4A15",
    "topic": "Buổi 5 UET — Vòng lặp cơ bản",
    "difficulty": "Dễ",
    "title": "[W4A15 — ChickenAndDog] Bài toán Vừa gà vừa chó",
    "description": "Từ bài toán dân gian *\"Vừa gà vừa chó, bó lại cho tròn, ba mươi sáu con, một trăm chân chẵn\"*, mở rộng thành chương trình nhận đầu vào là tổng số con $C$ và tổng số chân $L$ của gà (2 chân) và chó (4 chân).\n\nNếu tìm được số lượng gà và chó nguyên không âm phù hợp, in ra `so_ga so_cho`. Ngược lại, in ra `invalid`.",
    "inputFormat": "Một dòng chứa hai số nguyên C (tổng số con) và L (tổng số chân).",
    "outputFormat": "In ra `so_ga so_cho` nếu có nghiệm nguyên không âm, ngược lại in `invalid`.",
    "examplesInline": [
      "36 100 → 22 14",
      "52 117 → invalid"
    ],
    "constraints": [
      "0 ≤ C, L ≤ 10^6"
    ],
    "note": "Hệ phương trình: `g + c = C` và `2g + 4c = L` ⇒ `2c = L - 2C`. Nghiệm hợp lệ khi `L >= 2C`, `(L - 2C) % 2 == 0`, và `c <= C`.",
    "hints": [
      "Có thể giải trực tiếp bằng công thức hoặc duyệt số gà `g` từ `0` đến `C` kiểm tra `2*g + 4*(C - g) == L`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "total_con, total_chan = map(int, input().split())\nif total_chan >= 2 * total_con and (total_chan - 2 * total_con) % 2 == 0:\n    cho = (total_chan - 2 * total_con) // 2\n    ga = total_con - cho\n    if ga >= 0 and cho >= 0:\n        print(ga, cho)\n    else:\n        print('invalid')\nelse:\n    print('invalid')\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "36 100",
        "expectedOutput": "22 14",
        "explanation": "22 gà (44 chân) + 14 chó (56 chân) = 36 con, 100 chân."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "52 117",
        "expectedOutput": "invalid"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "26 67",
        "expectedOutput": "invalid"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "78 194",
        "expectedOutput": "59 19"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "120 242",
        "expectedOutput": "119 1"
      }
    ]
  },
  {
    "id": 47,
    "code": "W4A16",
    "topic": "Buổi 5 UET — Vòng lặp cơ bản",
    "difficulty": "Dễ",
    "title": "[W4A16] In các số chẵn chia hết cho 3 bé hơn 100",
    "description": "Viết chương trình in ra tất cả các số nguyên dương chẵn chia hết cho 3 và bé hơn 100.",
    "inputFormat": "Không có dữ liệu đầu vào.",
    "outputFormat": "In các số thỏa mãn theo thứ tự tăng dần trên một dòng, cách nhau bởi một dấu cách.",
    "examplesInline": [
      "Đầu ra: 6 12 18 24 30 36 42 48 54 60 66 72 78 84 90 96"
    ],
    "constraints": [
      "Các số nguyên dương x thỏa mãn x < 100, x % 2 == 0 và x % 3 == 0"
    ],
    "note": "Số nguyên dương vừa chẵn vừa chia hết cho 3 chính là bội dương của 6.",
    "hints": [
      "Dùng `range(6, 100, 6)` hoặc duyệt `for i in range(1, 100)` kiểm tra `i % 6 == 0`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "print(*range(6, 100, 6))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "",
        "expectedOutput": "6 12 18 24 30 36 42 48 54 60 66 72 78 84 90 96",
        "explanation": "Các bội dương của 6 nhỏ hơn 100."
      }
    ]
  },
  {
    "id": 48,
    "code": "W4A17",
    "topic": "Buổi 5 UET — Vòng lặp cơ bản",
    "difficulty": "Dễ",
    "title": "[W4A17] In bảng cửu chương của a",
    "description": "Nhập vào số nguyên dương $a$, in ra bảng cửu chương của $a$ (từ nhân 1 đến nhân 10).",
    "inputFormat": "Dòng duy nhất chứa số nguyên dương a.",
    "outputFormat": "In ra 10 dòng, dòng thứ i có định dạng `a x i = k` (với k = a * i, i từ 1 đến 10).",
    "examplesInline": [
      "a = 3 →\n3 x 1 = 3\n3 x 2 = 6\n...\n3 x 10 = 30"
    ],
    "constraints": [
      "1 ≤ a ≤ 1000"
    ],
    "note": "Chú ý định dạng dấu nhân là chữ cái thường `x` có dấu cách hai bên: `f\"{a} x {i} = {a * i}\"`.",
    "hints": [
      "Dùng `for i in range(1, 11): print(f'{a} x {i} = {a * i}')`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "a = int(input())\nfor i in range(1, 11):\n    print(f'{a} x {i} = {a * i}')\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3",
        "expectedOutput": "3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15\n3 x 6 = 18\n3 x 7 = 21\n3 x 8 = 24\n3 x 9 = 27\n3 x 10 = 30",
        "explanation": "Bảng cửu chương của 3 từ 1 đến 10."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "5",
        "expectedOutput": "5 x 1 = 5\n5 x 2 = 10\n5 x 3 = 15\n5 x 4 = 20\n5 x 5 = 25\n5 x 6 = 30\n5 x 7 = 35\n5 x 8 = 40\n5 x 9 = 45\n5 x 10 = 50"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1",
        "expectedOutput": "1 x 1 = 1\n1 x 2 = 2\n1 x 3 = 3\n1 x 4 = 4\n1 x 5 = 5\n1 x 6 = 6\n1 x 7 = 7\n1 x 8 = 8\n1 x 9 = 9\n1 x 10 = 10"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "9",
        "expectedOutput": "9 x 1 = 9\n9 x 2 = 18\n9 x 3 = 27\n9 x 4 = 36\n9 x 5 = 45\n9 x 6 = 54\n9 x 7 = 63\n9 x 8 = 72\n9 x 9 = 81\n9 x 10 = 90"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "12",
        "expectedOutput": "12 x 1 = 12\n12 x 2 = 24\n12 x 3 = 36\n12 x 4 = 48\n12 x 5 = 60\n12 x 6 = 72\n12 x 7 = 84\n12 x 8 = 96\n12 x 9 = 108\n12 x 10 = 120"
      }
    ]
  },
  {
    "id": 49,
    "code": "W4A18",
    "topic": "Buổi 5 UET — Số nguyên tố & Ước số",
    "difficulty": "Dễ",
    "title": "[W4A18] In toàn bộ ước chung của a và b",
    "description": "Nhập vào hai số nguyên dương $a$ và $b$, in ra toàn bộ các ước chung nguyên dương của $a$ và $b$ theo thứ tự tăng dần.",
    "inputFormat": "Một dòng chứa hai số nguyên dương a và b cách nhau bởi dấu cách.",
    "outputFormat": "In ra tất cả ước chung của a và b theo thứ tự tăng dần trên một dòng, cách nhau bởi một dấu cách.",
    "examplesInline": [
      "12 18 → 1 2 3 6",
      "7 13 → 1"
    ],
    "constraints": [
      "1 ≤ a, b ≤ 10^9"
    ],
    "note": "Mọi ước chung của `a` và `b` đều là ước của `g = gcd(a, b)`. Duyệt đến `isqrt(g)` rồi sắp xếp tăng dần để chạy nhanh với số lớn.",
    "hints": [
      "Tính `g = math.gcd(a, b)` rồi liệt kê toàn bộ ước của `g` theo thứ tự tăng dần."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import math\na, b = map(int, input().split())\ng = math.gcd(a, b)\ndivs = []\nfor i in range(1, math.isqrt(g) + 1):\n    if g % i == 0:\n        divs.append(i)\n        if i != g // i:\n            divs.append(g // i)\ndivs.sort()\nprint(*divs)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "12 18",
        "expectedOutput": "1 2 3 6",
        "explanation": "Các ước chung của 12 và 18 là 1, 2, 3, 6."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "7 13",
        "expectedOutput": "1"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "24 36",
        "expectedOutput": "1 2 3 4 6 12"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "100 50",
        "expectedOutput": "1 2 5 10 25 50"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "18 18",
        "expectedOutput": "1 2 3 6 9 18"
      }
    ]
  },
  {
    "id": 50,
    "code": "W4A19",
    "topic": "Buổi 5 UET — Vòng lặp cơ bản",
    "difficulty": "Dễ",
    "title": "[W4A19 — EvenNumBers] In các số dương chẵn ≤ n",
    "description": "Viết chương trình Python sử dụng một trong 2 loại vòng lặp `for` hoặc `while` để in ra các số nguyên dương chẵn nhỏ hơn hoặc bằng $n$ ($n \\le 1000$).",
    "inputFormat": "Dòng duy nhất chứa số nguyên dương n (n ≥ 2).",
    "outputFormat": "In các số dương chẵn ≤ n trên một dòng, cách nhau bởi một dấu cách.",
    "examplesInline": [
      "n = 8 → 2 4 6 8",
      "n = 3 → 2"
    ],
    "constraints": [
      "2 ≤ n ≤ 1000"
    ],
    "note": "Bắt đầu từ `2`, tăng mỗi bước `2` cho tới `n`.",
    "hints": [
      "Dùng `print(*range(2, n + 1, 2))`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\nprint(*range(2, n + 1, 2))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "8",
        "expectedOutput": "2 4 6 8",
        "explanation": "Các số dương chẵn ≤ 8 là 2, 4, 6, 8."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "20",
        "expectedOutput": "2 4 6 8 10 12 14 16 18 20"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "3",
        "expectedOutput": "2"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "9",
        "expectedOutput": "2 4 6 8"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "10",
        "expectedOutput": "2 4 6 8 10"
      }
    ]
  },
  {
    "id": 51,
    "code": "W4A20",
    "topic": "Buổi 5 UET — Vòng lặp cơ bản",
    "difficulty": "Dễ",
    "title": "[W4A20] Kiểm tra số có dạng 2^k",
    "description": "Nhập vào một số nguyên dương $n$, kiểm tra xem $n$ có phải là số có dạng $2^k$ (với $k$ là số nguyên không âm) hay không.",
    "inputFormat": "Dòng duy nhất chứa số nguyên dương n.",
    "outputFormat": "In ra `True` nếu n có dạng 2^k, ngược lại in `False`.",
    "examplesInline": [
      "n = 16 → True (2^4)",
      "n = 12 → False"
    ],
    "constraints": [
      "1 ≤ n ≤ 10^18"
    ],
    "note": "Số `1 = 2^0` cũng có dạng `2^k`. Có thể chia liên tiếp cho `2` khi `n % 2 == 0`, cuối cùng kiểm tra `n == 1` (hoặc dùng phép bit `n > 0 and (n & (n - 1)) == 0`).",
    "hints": [
      "Dùng vòng `while n % 2 == 0: n //= 2`, sau đó kiểm tra `n == 1`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\nwhile n > 1 and n % 2 == 0:\n    n //= 2\nprint(n == 1)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "16",
        "expectedOutput": "True",
        "explanation": "16 = 2^4."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1",
        "expectedOutput": "True"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "12",
        "expectedOutput": "False"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1024",
        "expectedOutput": "True"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "100",
        "expectedOutput": "False"
      }
    ]
  },
  {
    "id": 52,
    "code": "W4A21",
    "topic": "Buổi 5 UET — Phân tích chữ số",
    "difficulty": "Dễ",
    "title": "[W4A21] Tính tổng các chữ số của n",
    "description": "Nhập vào số nguyên dương $n$, tính tổng các chữ số của $n$.",
    "inputFormat": "Dòng duy nhất chứa số nguyên dương n.",
    "outputFormat": "In ra một số nguyên là tổng các chữ số của n.",
    "examplesInline": [
      "n = 12345 → 15",
      "n = 999 → 27"
    ],
    "constraints": [
      "1 ≤ n ≤ 10^18"
    ],
    "note": "Lặp lấy chữ số cuối `n % 10` cộng vào tổng rồi `n //= 10`.",
    "hints": [
      "Dùng vòng `while n > 0: s += n % 10; n //= 10`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\ns = 0\nwhile n > 0:\n    s += n % 10\n    n //= 10\nprint(s)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "12345",
        "expectedOutput": "15",
        "explanation": "1 + 2 + 3 + 4 + 5 = 15."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "999",
        "expectedOutput": "27"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "10000",
        "expectedOutput": "1"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "7",
        "expectedOutput": "7"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "987654321",
        "expectedOutput": "45"
      }
    ]
  },
  {
    "id": 53,
    "code": "W4A22",
    "topic": "Buổi 5 UET — Phân tích chữ số",
    "difficulty": "Dễ",
    "title": "[W4A22] Đếm số chữ số chẵn và số chữ số lẻ của n",
    "description": "Nhập vào số nguyên dương $n$, đếm xem $n$ có bao nhiêu chữ số chẵn và bao nhiêu chữ số lẻ.",
    "inputFormat": "Dòng duy nhất chứa số nguyên dương n.",
    "outputFormat": "In ra hai số nguyên trên một dòng cách nhau bởi dấu cách: `so_chu_so_chan so_chu_so_le`.",
    "examplesInline": [
      "n = 123456 → 3 3",
      "n = 24680 → 5 0"
    ],
    "constraints": [
      "1 ≤ n ≤ 10^18"
    ],
    "note": "Chữ số `0` là chữ số chẵn.",
    "hints": [
      "Tách từng chữ số `d = n % 10`: nếu `d % 2 == 0` tăng biến đếm chẵn, ngược lại tăng biến đếm lẻ."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\neven = odd = 0\nwhile n > 0:\n    if (n % 10) % 2 == 0:\n        even += 1\n    else:\n        odd += 1\n    n //= 10\nprint(even, odd)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "123456",
        "expectedOutput": "3 3",
        "explanation": "Chẵn: 2, 4, 6 (3 số); Lẻ: 1, 3, 5 (3 số)."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "24680",
        "expectedOutput": "5 0"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "13579",
        "expectedOutput": "0 5"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "102030",
        "expectedOutput": "4 2"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "7",
        "expectedOutput": "0 1"
      }
    ]
  },
  {
    "id": 54,
    "code": "W4A23",
    "topic": "Buổi 5 UET — Vòng lặp cơ bản",
    "difficulty": "Dễ",
    "title": "[W4A23] Tìm k lớn nhất sao cho 1 + 2 + ... + k < n",
    "description": "Nhập số nguyên dương $n$. Cho $S(k) = 1 + 2 + 3 + \\dots + k$. Hãy tìm số nguyên không âm $k$ lớn nhất sao cho $S(k) < n$.",
    "inputFormat": "Dòng duy nhất chứa số nguyên dương n.",
    "outputFormat": "In ra số nguyên k lớn nhất thỏa mãn S(k) < n.",
    "examplesInline": [
      "n = 10 → 3 (vì S(3) = 6 < 10 và S(4) = 10 không nhỏ hơn 10)",
      "n = 1 → 0"
    ],
    "constraints": [
      "1 ≤ n ≤ 10^9"
    ],
    "note": "Chú ý điều kiện là nhỏ hơn nghiêm ngặt (`S(k) < n`). Với `n = 1`, `S(0) = 0 < 1` nên `k = 0`.",
    "hints": [
      "Khởi tạo `s = 0, k = 0`; lặp `while s + (k + 1) < n: k += 1; s += k`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\ns = 0\nk = 0\nwhile s + (k + 1) < n:\n    k += 1\n    s += k\nprint(k)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "10",
        "expectedOutput": "3",
        "explanation": "S(3) = 1+2+3 = 6 < 10, còn S(4) = 10 không nhỏ hơn 10."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "11",
        "expectedOutput": "4"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1",
        "expectedOutput": "0"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "2",
        "expectedOutput": "1"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "100",
        "expectedOutput": "13"
      }
    ]
  },
  {
    "id": 55,
    "code": "W4A24",
    "topic": "Buổi 5 UET — Vòng lặp nâng cao",
    "difficulty": "Dễ",
    "title": "[W4A24] Tìm n nhỏ nhất để tổng điều hòa > A",
    "description": "Nhập vào số thực $A$, tìm số nguyên dương $n$ nhỏ nhất sao cho:\n$$1 + \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4} + \\dots + \\frac{1}{n} > A$$",
    "inputFormat": "Dòng duy nhất chứa số thực không âm A.",
    "outputFormat": "In ra số nguyên dương n nhỏ nhất thỏa mãn bất đẳng thức.",
    "examplesInline": [
      "A = 1 → 2 (1 + 1/2 = 1.5 > 1)",
      "A = 2 → 4 (1 + 1/2 + 1/3 + 1/4 = 2.083... > 2)"
    ],
    "constraints": [
      "0 ≤ A ≤ 12"
    ],
    "note": "Cộng dồn `s += 1.0 / n` cho tới khi `s > A` (nhỏ hơn hoặc bằng thì tiếp tục lặp).",
    "hints": [
      "Khởi tạo `s = 0.0, n = 0`; lặp `while s <= A: n += 1; s += 1.0 / n`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "A = float(input())\ns = 0.0\nn = 0\nwhile s <= A:\n    n += 1\n    s += 1.0 / n\nprint(n)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "1",
        "expectedOutput": "2",
        "explanation": "1 + 1/2 = 1.5 > 1 nên n = 2."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2",
        "expectedOutput": "4"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "0.5",
        "expectedOutput": "1"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "3",
        "expectedOutput": "11"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "5",
        "expectedOutput": "83"
      }
    ]
  },
  {
    "id": 56,
    "code": "W4A25",
    "topic": "Buổi 5 UET — Vòng lặp cơ bản",
    "difficulty": "Dễ",
    "title": "[W4A25] Nhập dãy số dừng khi gặp -1 — Tìm Max và Min",
    "description": "Nhập vào một dãy số nguyên, ngưng nhập khi người dùng nhập `-1` (không tính `-1` vào dãy). Sau khi nhập xong, in ra số lớn nhất và số nhỏ nhất trong những số vừa nhập.",
    "inputFormat": "Một dãy các số nguyên (mỗi số trên một dòng hoặc cách nhau bởi khoảng trắng), kết thúc bằng số -1. Đảm bảo có ít nhất 1 số trước -1.",
    "outputFormat": "In ra hai số nguyên trên cùng một dòng cách nhau bởi dấu cách: `so_lon_nhat so_nho_nhat`.",
    "examplesInline": [
      "Đầu vào: 5 12 -3 8 -1 → Đầu ra: 12 -3"
    ],
    "constraints": [
      "Số lượng phần tử ≤ 10^5",
      "|x| ≤ 10^9"
    ],
    "note": "Dừng ngay khi gặp `-1` đầu tiên; các số đứng sau `-1` (nếu có) không được xét.",
    "hints": [
      "Đọc từng số trong vòng lặp: nếu `x == -1` thì `break`, ngược lại cập nhật `mx` và `mn`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\nnums = []\nfor tok in sys.stdin.read().split():\n    x = int(tok)\n    if x == -1:\n        break\n    nums.append(x)\nprint(max(nums), min(nums))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5\n12\n-3\n8\n-1",
        "expectedOutput": "12 -3",
        "explanation": "Trước -1 có các số 5, 12, -3, 8 → max = 12, min = -3."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "7\n-1",
        "expectedOutput": "7 7"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "-10\n-5\n-20\n-1",
        "expectedOutput": "-5 -20"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "100 20 50 0 99 -1",
        "expectedOutput": "100 0"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "4 4 4 -1",
        "expectedOutput": "4 4"
      }
    ]
  },
  {
    "id": 57,
    "code": "W4A26",
    "topic": "Buổi 5 UET — Vòng lặp nâng cao",
    "difficulty": "Dễ",
    "title": "[W4A26 — Fibonaci1] Số Fibonacci lớn nhất không vượt quá A",
    "description": "Dãy số Fibonacci được định nghĩa: `1, 1, 2, 3, 5, 8, 13, ...` với mỗi số kể từ số thứ 3 bằng tổng hai số ngay trước nó.\n\nNhập vào số nguyên dương $A$, hãy tìm số trong dãy Fibonacci lớn nhất nhưng **không vượt quá** $A$.",
    "inputFormat": "Dòng duy nhất chứa số nguyên dương A.",
    "outputFormat": "In ra số Fibonacci lớn nhất ≤ A.",
    "examplesInline": [
      "A = 10 → 8",
      "A = 13 → 13"
    ],
    "constraints": [
      "1 ≤ A ≤ 10^18"
    ],
    "note": "Duyệt sinh cặp `(a, b) = (1, 1)` và lặp `while b <= A: a, b = b, a + b`. Khi dừng vòng lặp, `a` là số Fibonacci lớn nhất ≤ `A`.",
    "hints": [
      "Khởi tạo `a, b = 1, 1`; chừng nào `b <= A` thì cập nhật `a, b = b, a + b`; cuối cùng in `a`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "A = int(input())\na, b = 1, 1\nwhile b <= A:\n    a, b = b, a + b\nprint(a)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "10",
        "expectedOutput": "8",
        "explanation": "Dãy Fibonacci: 1, 1, 2, 3, 5, 8, 13... → lớn nhất ≤ 10 là 8."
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
        "expectedOutput": "89"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1000",
        "expectedOutput": "987"
      }
    ]
  },
  {
    "id": 58,
    "code": "W4A27",
    "topic": "Buổi 5 UET — Vòng lặp trên chuỗi",
    "difficulty": "Dễ",
    "title": "[W4A27] Đếm số từ trong chuỗi (không dùng split, len)",
    "description": "Nhập vào một chuỗi (quy định chuỗi chỉ gồm các ký tự chữ cái và khoảng trắng, không có ký tự đặc biệt, số hay dấu câu). Hãy đếm xem trong chuỗi có bao nhiêu từ.\n\n**Yêu cầu:** Dùng vòng lặp `for` duyệt theo chỉ số (hoặc duyệt ký tự), **KHÔNG dùng hàm `split()` và `len()`**.",
    "inputFormat": "Dòng duy nhất chứa một chuỗi ký tự (có thể có nhiều dấu cách liên tiếp hoặc dấu cách đầu/cuối).",
    "outputFormat": "In ra một số nguyên là số từ trong chuỗi.",
    "examplesInline": [
      "'  Xin   chao  Python  ' → 3"
    ],
    "constraints": [
      "Độ dài chuỗi ≤ 10^5"
    ],
    "note": "Để không dùng `len()`, bạn có thể tính độ dài bằng 1 vòng lặp `for _ in s: n += 1` hoặc dùng cờ trạng thái `in_word = False` khi duyệt từng ký tự.",
    "hints": [
      "Đếm độ dài thủ công: `n = 0; for _ in s: n += 1`.",
      "Một từ mới bắt đầu tại vị trí `i` khi `s[i] != ' '` và (`i == 0` hoặc `s[i - 1] == ' '`)."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst lines = fs.readFileSync(0, 'utf8').replace(/\\r/g, '').split('\\n');\n// Viết code của bạn tại đây\n",
    "solutionPython": "s = input()\nn = 0\nfor _ in s:\n    n += 1\ncnt = 0\nfor i in range(n):\n    if s[i] != ' ' and (i == 0 or s[i - 1] == ' '):\n        cnt += 1\nprint(cnt)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "Xin chao cac ban",
        "expectedOutput": "4",
        "explanation": "Chuỗi có 4 từ: Xin, chao, cac, ban."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "   Lap   trinh   Python  ",
        "expectedOutput": "3"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "Hello",
        "expectedOutput": "1"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "     ",
        "expectedOutput": "0"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "a b c d e",
        "expectedOutput": "5"
      }
    ]
  },
  {
    "id": 59,
    "code": "W4A28",
    "topic": "Buổi 5 UET — Vòng lặp trên chuỗi",
    "difficulty": "Dễ",
    "title": "[W4A28] In từ đầu tiên trong chuỗi (không dùng split)",
    "description": "Nhập vào một chuỗi, hãy in ra **từ đầu tiên** trong chuỗi.\n\n**Yêu cầu:** Dùng cách `for` trên index, **KHÔNG dùng hàm `split()`**.",
    "inputFormat": "Dòng duy nhất chứa chuỗi ký tự (có thể có dấu cách ở đầu chuỗi).",
    "outputFormat": "In ra từ đầu tiên của chuỗi.",
    "examplesInline": [
      "'   Python rat thu vi' → Python"
    ],
    "constraints": [
      "Chuỗi có ít nhất 1 từ, độ dài ≤ 10^5"
    ],
    "note": "Bỏ qua các dấu cách ở đầu chuỗi, sau đó ghép các ký tự cho đến khi gặp dấu cách tiếp theo hoặc hết chuỗi thì `break`.",
    "hints": [
      "Dùng biến cờ `started = False`: bỏ qua khoảng trắng khi chưa bắt đầu; khi đã bắt đầu mà gặp `' '` thì `break`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst lines = fs.readFileSync(0, 'utf8').replace(/\\r/g, '').split('\\n');\n// Viết code của bạn tại đây\n",
    "solutionPython": "s = input()\nword = ''\nstarted = False\nfor i in range(len(s)):\n    if s[i] != ' ':\n        started = True\n        word += s[i]\n    elif started:\n        break\nprint(word)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "Xin chao moi nguoi",
        "expectedOutput": "Xin",
        "explanation": "Từ đầu tiên là 'Xin'."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "   Python la ngon ngu tuyet voi",
        "expectedOutput": "Python"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "UET",
        "expectedOutput": "UET"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "  Hello   world  ",
        "expectedOutput": "Hello"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "Code2026 test",
        "expectedOutput": "Code2026"
      }
    ]
  },
  {
    "id": 60,
    "code": "W4A29",
    "topic": "Buổi 5 UET — Vòng lặp trên chuỗi",
    "difficulty": "Dễ",
    "title": "[W4A29] Tính tổng 3 số nguyên ngăn cách bởi dấu phẩy",
    "description": "Nhập vào một chuỗi có dạng 3 số nguyên, mỗi số nguyên cách nhau bởi một dấu phẩy (có thể kèm khoảng trắng). Hãy tính tổng 3 số nguyên đó.",
    "inputFormat": "Một dòng chứa chuỗi 3 số nguyên cách nhau bởi dấu phẩy (VD: `3, 12, 15`).",
    "outputFormat": "In ra một số nguyên là tổng 3 số.",
    "examplesInline": [
      "3, 12, 15 → 30",
      "-5, 10, 20 → 25"
    ],
    "constraints": [
      "Mỗi số nguyên có giá trị tuyệt đối ≤ 10^9"
    ],
    "note": "Tách chuỗi theo dấu `,`, loại bỏ khoảng trắng thừa bằng `.strip()` rồi ép kiểu `int` và cộng lại.",
    "hints": [
      "Dùng `sum(int(x.strip()) for x in input().split(','))`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst lines = fs.readFileSync(0, 'utf8').replace(/\\r/g, '').split('\\n');\n// Viết code của bạn tại đây\n",
    "solutionPython": "parts = input().split(',')\nprint(sum(int(x.strip()) for x in parts))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3, 12, 15",
        "expectedOutput": "30",
        "explanation": "3 + 12 + 15 = 30."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "-5, 10, 20",
        "expectedOutput": "25"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "100,200,300",
        "expectedOutput": "600"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "0, 0, 0",
        "expectedOutput": "0"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "-10, -20, -30",
        "expectedOutput": "-60"
      }
    ]
  },
  {
    "id": 61,
    "code": "W4A30",
    "topic": "Buổi 5 UET — Vòng lặp trên chuỗi",
    "difficulty": "Dễ",
    "title": "[W4A30] Đếm ký tự in hoa, in thường và chữ số trong chuỗi",
    "description": "Nhập vào một chuỗi, hãy đếm xem trong chuỗi có bao nhiêu ký tự in hoa, bao nhiêu ký tự in thường và bao nhiêu ký tự chữ số.",
    "inputFormat": "Dòng duy nhất chứa chuỗi ký tự s.",
    "outputFormat": "In ra 3 số nguyên trên một dòng cách nhau bởi dấu cách: `so_in_hoa so_in_thuong so_chu_so`.",
    "examplesInline": [
      "'Hello World 2026!' → 2 8 4"
    ],
    "constraints": [
      "Độ dài chuỗi ≤ 10^5"
    ],
    "note": "Kiểm tra từng ký tự `ch` bằng `ch.isupper()`, `ch.islower()`, `ch.isdigit()` (hoặc so sánh mã ASCII `'A' <= ch <= 'Z'`, `'a' <= ch <= 'z'`, `'0' <= ch <= '9'`).",
    "hints": [
      "Duyệt từng ký tự trong chuỗi và tăng biến đếm tương ứng với 3 nhóm."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst lines = fs.readFileSync(0, 'utf8').replace(/\\r/g, '').split('\\n');\n// Viết code của bạn tại đây\n",
    "solutionPython": "s = input()\nupper = lower = digit = 0\nfor ch in s:\n    if 'A' <= ch <= 'Z':\n        upper += 1\n    elif 'a' <= ch <= 'z':\n        lower += 1\n    elif '0' <= ch <= '9':\n        digit += 1\nprint(upper, lower, digit)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "Hello World 2026!",
        "expectedOutput": "2 8 4",
        "explanation": "In hoa: H, W (2); In thường: ello, orld (8); Chữ số: 2, 0, 2, 6 (4)."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "PYTHON123",
        "expectedOutput": "6 0 3"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "abcxyz",
        "expectedOutput": "0 6 0"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "987654",
        "expectedOutput": "0 0 6"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "!@#$%^&*()",
        "expectedOutput": "0 0 0"
      }
    ]
  },
  {
    "id": 62,
    "code": "W4A31",
    "topic": "Buổi 5 UET — Vòng lặp trên chuỗi",
    "difficulty": "Dễ",
    "title": "[W4A31] Tách và tính tổng các ký tự chữ số trong chuỗi",
    "description": "Nhập vào một chuỗi, hãy tách toàn bộ các ký tự chữ số (`0`–`9`) trong chuỗi ra rồi tính tổng của chúng.",
    "inputFormat": "Dòng duy nhất chứa chuỗi ký tự s.",
    "outputFormat": "In ra một số nguyên là tổng các ký tự chữ số trong chuỗi.",
    "examplesInline": [
      "abd45ecf47wde3s1 → 24 (4 + 5 + 4 + 7 + 3 + 1 = 24)"
    ],
    "constraints": [
      "Độ dài chuỗi ≤ 10^5"
    ],
    "note": "Mỗi ký tự số được tính riêng lẻ từng chữ số (ví dụ `45` là `4 + 5 = 9`, không phải 45).",
    "hints": [
      "Duyệt từng ký tự `ch` trong `s`: nếu `ch.isdigit()` thì `total += int(ch)`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst lines = fs.readFileSync(0, 'utf8').replace(/\\r/g, '').split('\\n');\n// Viết code của bạn tại đây\n",
    "solutionPython": "s = input()\nprint(sum(int(ch) for ch in s if '0' <= ch <= '9'))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "abd45ecf47wde3s1",
        "expectedOutput": "24",
        "explanation": "4 + 5 + 4 + 7 + 3 + 1 = 24."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "khongcosonao",
        "expectedOutput": "0"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2026UET",
        "expectedOutput": "10"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "999",
        "expectedOutput": "27"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "a1b2c3d4e5",
        "expectedOutput": "15"
      }
    ]
  },
  {
    "id": 63,
    "code": "W4A32",
    "topic": "Buổi 5 UET — Vòng lặp trên chuỗi",
    "difficulty": "Dễ",
    "title": "[W4A32] Kiểm tra mật khẩu mạnh",
    "description": "Nhập vào một chuỗi, kiểm tra chuỗi đó có phải là một **chuỗi mật khẩu mạnh** hay không.\n\nMột chuỗi mật khẩu mạnh cần thỏa mãn đồng thời cả 5 điều kiện:\n• Có độ dài **lớn hơn 6** ký tự (`len(s) > 6`).\n• Có ít nhất 1 ký tự in hoa.\n• Có ít nhất 1 ký tự in thường.\n• Có ít nhất 1 chữ số.\n• Có ít nhất 1 ký tự đặc biệt (không phải chữ cái hay chữ số).",
    "inputFormat": "Dòng duy nhất chứa chuỗi mật khẩu cần kiểm tra.",
    "outputFormat": "In ra `True` nếu là mật khẩu mạnh, ngược lại in `False`.",
    "examplesInline": [
      "Abc123! → True",
      "Abc123 → False (thiếu ký tự đặc biệt và độ dài = 6)"
    ],
    "constraints": [
      "Độ dài chuỗi ≤ 1000"
    ],
    "note": "Chú ý điều kiện độ dài là **lớn hơn 6** (tức từ 7 ký tự trở lên).",
    "hints": [
      "Dùng 4 biến cờ `has_upper`, `has_lower`, `has_digit`, `has_special` (kiểm tra `not ch.isalnum()`), và kiểm tra thêm `len(s) > 6`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst lines = fs.readFileSync(0, 'utf8').replace(/\\r/g, '').split('\\n');\n// Viết code của bạn tại đây\n",
    "solutionPython": "s = input()\nhas_u = any('A' <= c <= 'Z' for c in s)\nhas_l = any('a' <= c <= 'z' for c in s)\nhas_d = any('0' <= c <= '9' for c in s)\nhas_s = any(not c.isalnum() for c in s)\nprint(len(s) > 6 and has_u and has_l and has_d and has_s)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "Abc123!",
        "expectedOutput": "True",
        "explanation": "Độ dài 7 > 6, đủ chữ hoa, chữ thường, số và ký tự đặc biệt '!'."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "Ab1!xy",
        "expectedOutput": "False"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "abcdef123!",
        "expectedOutput": "False"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "ABCDEF123!",
        "expectedOutput": "False"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "Abcdefgh123",
        "expectedOutput": "False"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "Uet@2026Python",
        "expectedOutput": "True"
      }
    ]
  },
  {
    "id": 64,
    "code": "W4A33",
    "topic": "Buổi 5 UET — Vòng lặp trên chuỗi",
    "difficulty": "Dễ",
    "title": "[W4A33] Định dạng số phân cách phần ngàn bằng dấu chấm",
    "description": "Nhập vào một số nguyên, hãy chuyển số sang chuỗi rồi đặt dấu chấm `.` phân tách mỗi 3 chữ số (phân cách phần ngàn từ phải sang trái) rồi in ra màn hình.",
    "inputFormat": "Dòng duy nhất chứa một số nguyên n.",
    "outputFormat": "In ra chuỗi số đã được phân cách mỗi 3 chữ số bằng dấu chấm `.`.",
    "examplesInline": [
      "375469485 → 375.469.485",
      "1000 → 1.000"
    ],
    "constraints": [
      "|n| ≤ 10^18"
    ],
    "note": "Nếu số âm, giữ nguyên dấu `-` ở đầu rồi phân cách phần chữ số (ví dụ `-1234567` → `-1.234.567`).",
    "hints": [
      "Duyệt từ phải sang trái hoặc dùng `f'{n:,}'.replace(',', '.')`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\ns = str(abs(n))\nparts = []\nwhile len(s) > 3:\n    parts.append(s[-3:])\n    s = s[:-3]\nparts.append(s)\nres = '.'.join(reversed(parts))\nprint('-' + res if n < 0 else res)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "375469485",
        "expectedOutput": "375.469.485",
        "explanation": "Phân tách mỗi 3 chữ số từ phải sang trái bằng dấu chấm."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1000",
        "expectedOutput": "1.000"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "999",
        "expectedOutput": "999"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1000000000",
        "expectedOutput": "1.000.000.000"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "-1234567",
        "expectedOutput": "-1.234.567"
      }
    ]
  },
  {
    "id": 65,
    "code": "W4A34",
    "topic": "Buổi 5 UET — Vòng lặp trên chuỗi",
    "difficulty": "Trung bình",
    "title": "[W4A34] Xóa chuỗi con b khỏi chuỗi a (không dùng replace)",
    "description": "Nhập vào chuỗi `a` và chuỗi `b`. Hãy xóa tất cả các lần xuất hiện của chuỗi `b` trong chuỗi `a` rồi in lại chuỗi `a` ra màn hình (**không dùng hàm `replace()`**).",
    "inputFormat": "Dòng 1: chuỗi a.\nDòng 2: chuỗi b (khác rỗng).",
    "outputFormat": "In ra chuỗi a sau khi đã xóa chuỗi b.",
    "examplesInline": [
      "a = 'Xin chào mọi người!', b = 'Xin chào' → ' mọi người!'"
    ],
    "constraints": [
      "1 ≤ len(b) ≤ len(a) ≤ 10^5"
    ],
    "note": "Dùng vòng `while i < len(a)`: nếu `a[i:i+len(b)] == b` thì bỏ qua `len(b)` ký tự (`i += len(b)`), ngược lại giữ `a[i]` và tăng `i += 1`.",
    "hints": [
      "Dùng con trỏ `i = 0`, kiểm tra lát cắt `a[i:i + m] == b` rồi nhảy `i += m` hoặc nối `a[i]` và tăng `i += 1`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst lines = fs.readFileSync(0, 'utf8').replace(/\\r/g, '').split('\\n');\n// Viết code của bạn tại đây\n",
    "solutionPython": "a = input()\nb = input()\nres = []\ni = 0\nm = len(b)\nwhile i < len(a):\n    if m > 0 and a[i:i + m] == b:\n        i += m\n    else:\n        res.append(a[i])\n        i += 1\nprint(''.join(res))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "Xin chào mọi người!\nXin chào",
        "expectedOutput": " mọi người!",
        "explanation": "Xóa 'Xin chào' khỏi chuỗi ban đầu còn lại ' mọi người!'."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "hoc python rat vui\nrat ",
        "expectedOutput": "hoc python vui"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "abababa\nab",
        "expectedOutput": "a"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "Lap trinh UET\nJava",
        "expectedOutput": "Lap trinh UET"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "123-456-789\n-",
        "expectedOutput": "123456789"
      }
    ]
  }
];
