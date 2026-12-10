// Bộ 6 bài tập Luyện Viết Code — Bài 9: Sàng Số Nguyên Tố & Mảng Cộng Dồn (28Tech Contest 6)
window.CODING9_PROBLEMS = [
  {
    "id": 1,
    "code": "DP01",
    "topic": "Mảng cộng dồn & Tiền xử lý",
    "difficulty": "Dễ",
    "title": "[QHD Basic]. Bài 1. Giai Thừa Chia Dư",
    "description": "Tính $N! \\bmod (10^9 + 7)$ cho nhiều bộ test $T$.\n\nGợi ý: Xây dựng trước mảng `F[]` với `F[i] = i! % (10^9 + 7)` để mỗi truy vấn chỉ tốn $O(1)$.",
    "inputFormat": "Dòng 1: số bộ test T.\nT dòng tiếp theo, mỗi dòng chứa một số nguyên không âm N.",
    "outputFormat": "In ra kết quả của mỗi test trên 1 dòng.",
    "examplesInline": [
      "T = 5 (11, 6, 8, 10, 13) → 39916800 / 720 / 40320 / 3628800 / 227020758"
    ],
    "constraints": [
      "1 ≤ T ≤ 10000",
      "0 ≤ N ≤ 10^6"
    ],
    "note": "Quy ước `0! = 1`. Tiền xử lý tới `max(N)` trong $O(\\max N)$.",
    "hints": [
      "Tính `F[0] = 1` và `F[i] = (F[i - 1] * i) % MOD` với `MOD = 10**9 + 7`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\nMOD = 10**9 + 7\ndata = list(map(int, sys.stdin.read().split()))\nt = data[0]\nqs = data[1:1+t]\nmx = max(qs) if qs else 0\nf = [1] * (mx + 1)\nfor i in range(1, mx + 1):\n    f[i] = (f[i - 1] * i) % MOD\nprint('\\n'.join(str(f[x]) for x in qs))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5\n11\n6\n8\n10\n13",
        "expectedOutput": "39916800\n720\n40320\n3628800\n227020758",
        "explanation": "13! = 6227020800 ≡ 227020758 (mod 10^9+7)."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "3\n0\n1\n5",
        "expectedOutput": "1\n1\n120"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2\n20\n100",
        "expectedOutput": "146326063\n437918130"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1\n1000",
        "expectedOutput": "641419708"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "2\n15\n10000",
        "expectedOutput": "674358851\n531950728"
      }
    ]
  },
  {
    "id": 2,
    "code": "DP02",
    "topic": "Mảng cộng dồn & Tiền xử lý",
    "difficulty": "Dễ",
    "title": "[QHD Basic]. Bài 2. Fibonacci",
    "description": "Cho dãy số Fibonacci với $F[0] = 0, F[1] = 1, F[n] = F[n-1] + F[n-2]$ với $n \\ge 2$. Hãy tính $F[N] \\bmod (10^9 + 7)$ cho $T$ truy vấn.",
    "inputFormat": "Dòng 1: số bộ test T.\nT dòng tiếp theo, mỗi dòng là một số nguyên không âm N.",
    "outputFormat": "In ra kết quả của mỗi test trên 1 dòng.",
    "examplesInline": [
      "T = 6 (5, 13, 10, 14, 8, 11) → 5 / 233 / 55 / 377 / 21 / 89"
    ],
    "constraints": [
      "1 ≤ T ≤ 10000",
      "0 ≤ N ≤ 10^6"
    ],
    "note": "Tiền xử lý mảng `F` một lần duy nhất tới `max(N)` rồi trả lời từng truy vấn trong $O(1)$.",
    "hints": [
      "`F[0] = 0, F[1] = 1`; với `i >= 2`: `F[i] = (F[i - 1] + F[i - 2]) % MOD`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\nMOD = 10**9 + 7\ndata = list(map(int, sys.stdin.read().split()))\nt = data[0]\nqs = data[1:1+t]\nmx = max(qs) if qs else 1\nf = [0] * (max(mx, 1) + 1)\nf[1] = 1\nfor i in range(2, mx + 1):\n    f[i] = (f[i - 1] + f[i - 2]) % MOD\nprint('\\n'.join(str(f[x]) for x in qs))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "6\n5\n13\n10\n14\n8\n11",
        "expectedOutput": "5\n233\n55\n377\n21\n89",
        "explanation": "Các giá trị F[5]=5, F[13]=233, F[10]=55..."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "3\n0\n1\n2",
        "expectedOutput": "0\n1\n1"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2\n50\n100",
        "expectedOutput": "586268941\n687995182"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1\n1000",
        "expectedOutput": "517691607"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "2\n20\n30",
        "expectedOutput": "6765\n832040"
      }
    ]
  },
  {
    "id": 3,
    "code": "DP03",
    "topic": "Mảng cộng dồn & Tiền xử lý",
    "difficulty": "Dễ",
    "title": "[QHD Basic]. Bài 3. Tribonacci",
    "description": "Cho dãy số Tribonacci với $F[0] = 0, F[1] = 0, F[2] = 1, F[n] = F[n-1] + F[n-2] + F[n-3]$ với $n \\ge 3$. Hãy tính $F[N] \\bmod (10^9 + 7)$ cho $T$ truy vấn.",
    "inputFormat": "Dòng 1: số bộ test T.\nT dòng tiếp theo, mỗi dòng là một số nguyên không âm N.",
    "outputFormat": "In ra kết quả của mỗi test trên 1 dòng.",
    "examplesInline": [
      "T = 7 (8, 14, 12, 7, 9, 7, 12) → 24 / 927 / 274 / 13 / 44 / 13 / 274"
    ],
    "constraints": [
      "1 ≤ T ≤ 10000",
      "0 ≤ N ≤ 10^6"
    ],
    "note": "Tiền xử lý mảng `F` một lần duy nhất tới `max(N)` với `MOD = 10^9 + 7`.",
    "hints": [
      "Khởi tạo `F[0] = 0, F[1] = 0, F[2] = 1` và cộng 3 phần tử liền trước mod `10**9 + 7`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\nMOD = 10**9 + 7\ndata = list(map(int, sys.stdin.read().split()))\nt = data[0]\nqs = data[1:1+t]\nmx = max(qs) if qs else 2\nf = [0] * (max(mx, 2) + 1)\nf[2] = 1\nfor i in range(3, mx + 1):\n    f[i] = (f[i - 1] + f[i - 2] + f[i - 3]) % MOD\nprint('\\n'.join(str(f[x]) for x in qs))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "7\n8\n14\n12\n7\n9\n7\n12",
        "expectedOutput": "24\n927\n274\n13\n44\n13\n274",
        "explanation": "Khớp đúng 7 truy vấn mẫu."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "4\n0\n1\n2\n3",
        "expectedOutput": "0\n0\n1\n1"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2\n20\n50",
        "expectedOutput": "35890\n171507379"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1\n100",
        "expectedOutput": "180948981"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "2\n10\n15",
        "expectedOutput": "81\n1705"
      }
    ]
  },
  {
    "id": 4,
    "code": "DP04",
    "topic": "Sàng số nguyên tố & Cộng dồn",
    "difficulty": "Dễ",
    "title": "[QHD Basic]. Bài 4. Prime 1",
    "description": "Cho $T$ truy vấn, mỗi truy vấn cho số nguyên không âm $N$. Hãy đếm xem trong đoạn từ $0$ tới $N$ có bao nhiêu số nguyên tố.\n\nHướng dẫn: Dùng Sàng Eratosthenes kết hợp mảng cộng dồn `F[i]` lưu số lượng số nguyên tố từ `0` tới `i`.",
    "inputFormat": "Dòng 1: số bộ test T.\nT dòng tiếp theo, mỗi dòng là một số nguyên không âm N.",
    "outputFormat": "In ra kết quả của mỗi test trên 1 dòng.",
    "examplesInline": [
      "T = 5 (39, 68, 26, 87, 6) → 12 / 19 / 9 / 23 / 3"
    ],
    "constraints": [
      "1 ≤ T ≤ 10000",
      "0 ≤ N ≤ 10^6"
    ],
    "note": "Bước 1: Sàng số nguyên tố tới `max(N)`. Bước 2: `pref[i] = pref[i - 1] + sieve[i]`. Mỗi truy vấn in `pref[N]` trong $O(1)$.",
    "hints": [
      "Dùng `bytearray` cho Sàng Eratosthenes để tiết kiệm bộ nhớ và chạy cực nhanh trong Python."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\ndata = list(map(int, sys.stdin.read().split()))\nt = data[0]\nqs = data[1:1+t]\nmx = max(qs) if qs else 2\nsieve = bytearray(b'\\x01') * (mx + 1)\nsieve[0] = 0\nif mx >= 1: sieve[1] = 0\nfor i in range(2, int(mx ** 0.5) + 1):\n    if sieve[i]:\n        sieve[i * i : mx + 1 : i] = b'\\x00' * (((mx - i * i) // i) + 1)\npref = [0] * (mx + 1)\ncnt = 0\nfor i in range(mx + 1):\n    cnt += sieve[i]\n    pref[i] = cnt\nprint('\\n'.join(str(pref[x]) for x in qs))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5\n39\n68\n26\n87\n6",
        "expectedOutput": "12\n19\n9\n23\n3",
        "explanation": "Trong [0, 6] có 3 số nguyên tố: 2, 3, 5."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "4\n0\n1\n2\n10",
        "expectedOutput": "0\n0\n1\n4"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2\n100\n1000",
        "expectedOutput": "25\n168"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1\n10000",
        "expectedOutput": "1229"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "2\n50\n97",
        "expectedOutput": "15\n25"
      }
    ]
  },
  {
    "id": 5,
    "code": "DP05",
    "topic": "Sàng số nguyên tố & Cộng dồn",
    "difficulty": "Dễ",
    "title": "[QHD Basic]. Bài 5. Prime 2",
    "description": "Cho $T$ truy vấn, mỗi truy vấn gồm hai số nguyên không âm $L, R$. Hãy đếm xem trong đoạn $[L, R]$ có bao nhiêu số nguyên tố.\n\nGợi ý: Sàng số nguyên tố và xây dựng mảng cộng dồn `F[i]`; đáp án của đoạn $[L, R]$ là `F[R] - F[L - 1]` (nếu `L == 0` thì là `F[R]`).",
    "inputFormat": "Dòng 1: số bộ test T.\nT dòng tiếp theo, mỗi dòng chứa 2 số nguyên không âm L và R.",
    "outputFormat": "In ra kết quả của mỗi test trên 1 dòng.",
    "examplesInline": [
      "T = 5: (3,19)→7, (4,65)→16, (4,44)→12, (1,17)→7, (1,7)→4"
    ],
    "constraints": [
      "1 ≤ T ≤ 10000",
      "0 ≤ L ≤ R ≤ 10^6"
    ],
    "note": "Chú ý trường hợp `L == 0` để không truy cập chỉ số âm `F[-1]`!",
    "hints": [
      "Nếu `L == 0` đáp án là `pref[R]`, ngược lại là `pref[R] - pref[L - 1]`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\ndata = list(map(int, sys.stdin.read().split()))\nt = data[0]\npairs = [(data[1 + 2*i], data[2 + 2*i]) for i in range(t)]\nmx = max((r for _, r in pairs), default=2)\nsieve = bytearray(b'\\x01') * (mx + 1)\nsieve[0] = 0\nif mx >= 1: sieve[1] = 0\nfor i in range(2, int(mx ** 0.5) + 1):\n    if sieve[i]:\n        sieve[i * i : mx + 1 : i] = b'\\x00' * (((mx - i * i) // i) + 1)\npref = [0] * (mx + 1)\ncnt = 0\nfor i in range(mx + 1):\n    cnt += sieve[i]\n    pref[i] = cnt\nout = [str(pref[r] - (pref[l - 1] if l > 0 else 0)) for l, r in pairs]\nprint('\\n'.join(out))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5\n3 19\n4 65\n4 44\n1 17\n1 7",
        "expectedOutput": "7\n16\n12\n7\n4",
        "explanation": "Trong [3, 19] có 7 số nguyên tố: 3, 5, 7, 11, 13, 17, 19."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "3\n0 1\n0 2\n0 10",
        "expectedOutput": "0\n1\n4"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2\n10 20\n100 200",
        "expectedOutput": "4\n21"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "2\n2 2\n14 16",
        "expectedOutput": "1\n0"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1\n1 1000",
        "expectedOutput": "168"
      }
    ]
  },
  {
    "id": 6,
    "code": "DP06",
    "topic": "Sàng số nguyên tố & Cộng dồn",
    "difficulty": "Trung bình",
    "title": "[QHD Basic]. Bài 6. Prime 3",
    "description": "Cho $T$ truy vấn, mỗi truy vấn cho số nguyên không âm $N$. Hãy tính **tích các số nguyên tố trong đoạn $[0, N]$** chia dư cho $10^9 + 7$. Khi $N = 0$ hoặc $N = 1$ thì đáp án là `0`.",
    "inputFormat": "Dòng 1: số bộ test T.\nT dòng tiếp theo, mỗi dòng là một số nguyên không âm N.",
    "outputFormat": "In ra kết quả mỗi test trên một dòng (chia dư cho 10^9 + 7).",
    "examplesInline": [
      "T = 5 (20, 16, 10, 22, 29) → 9699690 / 30030 / 210 / 9699690 / 469693188"
    ],
    "constraints": [
      "1 ≤ T ≤ 10000",
      "0 ≤ N ≤ 10^6"
    ],
    "note": "Tạo mảng tích cộng dồn `prod[i]`: `prod[0] = prod[1] = 0`, `prod[2] = 2`, với `i >= 3` nếu `i` nguyên tố thì `prod[i] = prod[i-1] * i % MOD`, ngược lại `prod[i] = prod[i-1]`.",
    "hints": [
      "Chú ý đặt riêng `prod[0] = prod[1] = 0` đúng theo đề bài."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\nMOD = 10**9 + 7\ndata = list(map(int, sys.stdin.read().split()))\nt = data[0]\nqs = data[1:1+t]\nmx = max(qs) if qs else 2\nsieve = bytearray(b'\\x01') * (mx + 1)\nsieve[0] = 0\nif mx >= 1: sieve[1] = 0\nfor i in range(2, int(mx ** 0.5) + 1):\n    if sieve[i]:\n        sieve[i * i : mx + 1 : i] = b'\\x00' * (((mx - i * i) // i) + 1)\nprod = [0] * (mx + 1)\ncur = 1\nfor i in range(2, mx + 1):\n    if sieve[i]:\n        cur = (cur * i) % MOD\n    prod[i] = cur\nprint('\\n'.join(str(prod[x]) for x in qs))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5\n20\n16\n10\n22\n29",
        "expectedOutput": "9699690\n30030\n210\n9699690\n469693188",
        "explanation": "Tích số nguyên tố ≤ 10 là 2×3×5×7 = 210."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "4\n0\n1\n2\n3",
        "expectedOutput": "0\n0\n2\n6"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2\n5\n7",
        "expectedOutput": "30\n210"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "2\n50\n100",
        "expectedOutput": "284262964\n580637758"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1\n1000",
        "expectedOutput": "237762415"
      }
    ]
  }
];
