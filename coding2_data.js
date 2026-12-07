// Bộ 25 bài tập Luyện Viết Code — Bài 2: Mảng 2 Chiều (kèm Test Cases chuẩn)
window.CODING2_PROBLEMS = [
  {
    "id": 1,
    "code": "M2D01",
    "topic": "Ma trận cơ bản",
    "difficulty": "Dễ",
    "title": "[Mảng 2 Chiều]. Bài 1. Liệt kê các số nguyên tố trong mảng 2 chiều",
    "description": "Cho ma trận cỡ N×M gồm N hàng, mỗi hàng M cột. Hãy liệt kê các số nguyên tố theo từng hàng trong ma trận.",
    "inputFormat": "Dòng đầu tiên là 2 số N và M.\nN dòng tiếp theo, mỗi dòng gồm M số nguyên dương.",
    "outputFormat": "In ra các số nguyên tố trong ma trận theo từng dòng (mỗi hàng của ma trận in trên một dòng, các số cách nhau bằng dấu cách).",
    "examplesInline": [
      "Ma trận 3×3 chứa 1..9 → Hàng 1: 2 3; Hàng 2: 5; Hàng 3: 7"
    ],
    "constraints": [
      "1 ≤ N, M ≤ 500",
      "Các phần tử trong ma trận là số dương không quá 10^9"
    ],
    "note": "Một hàng có thể không chứa số nguyên tố nào; khi đó in xuống dòng trống cho hàng đó. Các phần tử lên tới 10^9 nên hàm kiểm tra nguyên tố cần chạy đến √x.",
    "hints": [
      "Viết hàm `is_prime(x)` kiểm tra `x >= 2` và thử chia tới `math.isqrt(x)`.",
      "Duyệt từng hàng `i`, lọc ra `[str(x) for x in row if is_prime(x)]` và in ra `' '.join(...)`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\nimport math\n\ndef is_prime(n):\n    if n < 2: return False\n    if n < 4: return True\n    if n % 2 == 0 or n % 3 == 0: return False\n    r = math.isqrt(n)\n    i = 5\n    while i <= r:\n        if n % i == 0 or n % (i + 2) == 0: return False\n        i += 6\n    return True\n\ntoks = list(map(int, sys.stdin.read().split()))\nn, m = toks[0], toks[1]\nidx = 2\nfor _ in range(n):\n    row = toks[idx:idx + m]\n    idx += m\n    print(' '.join(str(x) for x in row if is_prime(x)))",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3 3\n1 2 3\n4 5 6\n7 8 9",
        "expectedOutput": "2 3\n5\n7",
        "explanation": "Hàng 1 có số nguyên tố 2, 3; hàng 2 có 5; hàng 3 có 7."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2 4\n11 4 13 6\n1 17 20 23",
        "expectedOutput": "11 13\n17 23"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "3 2\n999999937 1000000000\n2 4\n9 31",
        "expectedOutput": "999999937\n2\n31"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "3 3\n4 6 8\n2 4 6\n1 9 11",
        "expectedOutput": "\n2\n11"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1 5\n2 3 5 7 11",
        "expectedOutput": "2 3 5 7 11"
      }
    ]
  },
  {
    "id": 2,
    "code": "M2D02",
    "topic": "Ma trận cơ bản",
    "difficulty": "Dễ",
    "title": "[Mảng 2 Chiều]. Bài 2. Tổng hàng, tổng cột trên ma trận",
    "description": "Cho ma trận cỡ N×M gồm N hàng, mỗi hàng M cột. Hãy tính tổng các phần tử trên từng hàng và tổng các phần tử trên từng cột của ma trận.",
    "inputFormat": "Dòng đầu tiên là 2 số N và M.\nN dòng tiếp theo, mỗi dòng gồm M số.",
    "outputFormat": "Dòng đầu tiên in ra N số là tổng của N hàng.\nDòng thứ 2 in ra M số là tổng của M cột.",
    "examplesInline": [
      "Ma trận 1..9 (3×3) → Tổng hàng: 6 15 24 | Tổng cột: 12 15 18"
    ],
    "constraints": [
      "1 ≤ N, M ≤ 200",
      "Các phần tử là số dương không quá 10^9"
    ],
    "note": "Trong C++/Java tổng có thể vượt 32-bit int (tối đa 200 × 10^9 = 2×10^11) nên dùng `long long`; trong Python kiểu `int` tự động hỗ trợ số lớn.",
    "hints": [
      "Tổng hàng `i` chính là `sum(a[i])`.",
      "Tổng cột `j` có thể cộng dồn vào mảng `col_sum = [0] * m` trong lúc duyệt từng phần tử `a[i][j]`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\n\ntoks = list(map(int, sys.stdin.read().split()))\nn, m = toks[0], toks[1]\nidx = 2\nrow_s = []\ncol_s = [0] * m\nfor _ in range(n):\n    row = toks[idx:idx + m]\n    idx += m\n    row_s.append(str(sum(row)))\n    for j, v in enumerate(row):\n        col_s[j] += v\nprint(' '.join(row_s))\nprint(' '.join(map(str, col_s)))",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3 3\n1 2 3\n4 5 6\n7 8 9",
        "expectedOutput": "6 15 24\n12 15 18",
        "explanation": "3 hàng có tổng 6, 15, 24; 3 cột có tổng 12, 15, 18."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2 4\n10 20 30 40\n1 2 3 4",
        "expectedOutput": "100 10\n11 22 33 44"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1 1\n1000000000",
        "expectedOutput": "1000000000\n1000000000"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "3 2\n1000000000 1000000000\n500000000 500000000\n1 2",
        "expectedOutput": "2000000000 1000000000 3\n1500000001 1500000002"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "4 3\n1 0 1\n2 3 4\n5 6 7\n8 9 10",
        "expectedOutput": "2 9 18 27\n16 18 22"
      }
    ]
  },
  {
    "id": 3,
    "code": "M2D03",
    "topic": "Ma trận cơ bản",
    "difficulty": "Dễ",
    "title": "[Mảng 2 Chiều]. Bài 3. Số lớn nhất và nhỏ nhất trong ma trận",
    "description": "Cho ma trận cỡ N×M gồm N hàng, mỗi hàng M cột. Hãy tìm số nhỏ nhất trong ma trận và số lớn nhất trong ma trận, sau đó liệt kê các vị trí xuất hiện của các phần tử này trong ma trận (chỉ số hàng và cột tính từ 1).",
    "inputFormat": "Dòng đầu tiên là 2 số N và M.\nN dòng tiếp theo, mỗi dòng gồm M số.",
    "outputFormat": "• Dòng đầu tiên in ra số nhỏ nhất trong ma trận; các dòng tiếp theo liệt kê tọa độ `<hàng> <cột>` (1-indexed) của tất cả vị trí đạt giá trị nhỏ nhất theo thứ tự từ trên xuống dưới, từ trái sang phải.\n• Tiếp theo in ra số lớn nhất và các dòng tọa độ của giá trị lớn nhất tương tự.",
    "examplesInline": [
      "Ma trận 3×3 có số nhỏ nhất 1 tại (1,1) và (1,3); số lớn nhất 9 tại (3,3)"
    ],
    "constraints": [
      "1 ≤ N, M ≤ 205",
      "Các phần tử trong ma trận là số dương không quá 10^9"
    ],
    "note": "Lưu ý chỉ số hàng và cột đánh số bắt đầu từ 1 (`i + 1`, `j + 1`). Nếu tất cả phần tử bằng nhau thì `min == max` và tọa độ được in cho cả hai phần.",
    "hints": [
      "Tìm `mn = min(...)` và `mx = max(...)` toàn ma trận trước.",
      "Duyệt 2 vòng `for i in range(n): for j in range(m):` để liệt kê đúng thứ tự từ trên xuống dưới, trái sang phải với chỉ số `i + 1, j + 1`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\n\ntoks = list(map(int, sys.stdin.read().split()))\nn, m = toks[0], toks[1]\ngrid = [toks[2 + i * m : 2 + (i + 1) * m] for i in range(n)]\nmn = min(min(r) for r in grid)\nmx = max(max(r) for r in grid)\nprint(mn)\nfor i in range(n):\n    for j in range(m):\n        if grid[i][j] == mn:\n            print(i + 1, j + 1)\nprint(mx)\nfor i in range(n):\n    for j in range(m):\n        if grid[i][j] == mx:\n            print(i + 1, j + 1)",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3 3\n1 2 1\n4 5 6\n7 8 9",
        "expectedOutput": "1\n1 1\n1 3\n9\n3 3",
        "explanation": "Giá trị nhỏ nhất là 1 tại (1,1) và (1,3); lớn nhất là 9 tại (3,3)."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2 3\n5 5 5\n5 5 5",
        "expectedOutput": "5\n1 1\n1 2\n1 3\n2 1\n2 2\n2 3\n5\n1 1\n1 2\n1 3\n2 1\n2 2\n2 3"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "3 4\n10 2 8 99\n2 50 99 3\n4 99 2 7",
        "expectedOutput": "2\n1 2\n2 1\n3 3\n99\n1 4\n2 3\n3 2"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1 4\n1000000000 1 1000000000 1",
        "expectedOutput": "1\n1 2\n1 4\n1000000000\n1 1\n1 3"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "2 2\n42 17\n17 42",
        "expectedOutput": "17\n1 2\n2 1\n42\n1 1\n2 2"
      }
    ]
  },
  {
    "id": 4,
    "code": "M2D04",
    "topic": "Ma trận vuông & Đường chéo",
    "difficulty": "Dễ",
    "title": "[Mảng 2 Chiều]. Bài 4. Số thuận nghịch trong tam giác dưới",
    "description": "Cho ma trận vuông cỡ N×N gồm N hàng, mỗi hàng N cột. Hãy đếm số lượng các số thuận nghịch thuộc tam giác dưới của ma trận (bao gồm cả đường chéo chính).",
    "inputFormat": "Dòng đầu tiên là số nguyên N.\nN dòng tiếp theo, mỗi dòng gồm N số nguyên dương.",
    "outputFormat": "In ra số lượng số thuận nghịch nằm trong tam giác dưới của ma trận.",
    "examplesInline": [
      "Ma trận [[1,2,3],[22,14,56],[76,5,4]] → Tam giác dưới có 4 số thuận nghịch: 1, 22, 5, 4"
    ],
    "constraints": [
      "1 ≤ N ≤ 205",
      "Các phần tử là số dương không quá 10^9"
    ],
    "note": "Tam giác dưới của ma trận vuông gồm các ô `(i, j)` thỏa mãn chỉ số cột không vượt quá chỉ số hàng (`j <= i`). Mọi số có 1 chữ số đều là số thuận nghịch.",
    "hints": [
      "Duyệt `for i in range(n): for j in range(i + 1):` để xét đúng các ô thuộc tam giác dưới (tính cả đường chéo chính).",
      "Kiểm tra số thuận nghịch nhanh bằng chuỗi: `s = str(x); s == s[::-1]`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\n\ntoks = list(map(int, sys.stdin.read().split()))\nn = toks[0]\nidx = 1\ncnt = 0\nfor i in range(n):\n    row = toks[idx:idx + n]\n    idx += n\n    for j in range(i + 1):\n        s = str(row[j])\n        if s == s[::-1]:\n            cnt += 1\nprint(cnt)",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3\n1 2 3\n22 14 56\n76 5 4",
        "expectedOutput": "4",
        "explanation": "4 số thuận nghịch trong tam giác dưới là: 1, 22, 4, 5."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1\n121",
        "expectedOutput": "1"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "4\n11 23 44 55\n12 33 45 66\n101 20 9 77\n12321 10 88 99",
        "expectedOutput": "7"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "3\n12 9 8\n23 45 7\n10 20 30",
        "expectedOutput": "0"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "2\n999999999 12\n100000001 13",
        "expectedOutput": "2"
      }
    ]
  },
  {
    "id": 5,
    "code": "M2D05",
    "topic": "Biến đổi ma trận",
    "difficulty": "Trung bình",
    "title": "[Mảng 2 Chiều]. Bài 5. In ra ma trận theo mẫu",
    "description": "Cho ma trận vuông cỡ N×N gồm N hàng, mỗi hàng N cột. Hãy in ra ma trận theo 4 mẫu (Pattern 1, Pattern 2, Pattern 3, Pattern 4) như minh họa trong test mẫu.",
    "inputFormat": "Dòng đầu tiên là số N.\nN dòng tiếp theo mỗi dòng có N số.",
    "outputFormat": "In lần lượt `Pattern 1:`, `Pattern 2:`, `Pattern 3:`, `Pattern 4:` kèm N dòng ma trận tương ứng theo đúng định dạng mẫu.",
    "examplesInline": [
      "Pattern 1: Chuyển vị | Pattern 2: Xoay 180° | Pattern 3: Cột phải về trái | Pattern 4: Lật ngang từng hàng"
    ],
    "constraints": [
      "1 ≤ N ≤ 500",
      "Các phần tử là số dương không quá 10^9"
    ],
    "note": "Quan sát kỹ quy luật biến đổi chỉ số (i, j) trên Pattern 1..4:\n• Pattern 1: Cột 0..N-1 từ trên xuống (`a[j][i]`).\n• Pattern 2: Hàng N-1..0, cột N-1..0 (`a[i][j]` ngược cả hai chiều).\n• Pattern 3: Cột N-1..0 từ trên xuống (`a[j][i]` với `i` từ `N-1` về `0`).\n• Pattern 4: Hàng 0..N-1, cột N-1..0 (đảo ngược từng hàng).",
    "hints": [
      "Pattern 1: `for i in range(n):` in `a[j][i]` với `j` từ `0` đến `n-1`.",
      "Pattern 2: `for i in range(n-1, -1, -1):` in `a[i][j]` với `j` từ `n-1` về `0`.",
      "Pattern 3: `for i in range(n-1, -1, -1):` in `a[j][i]` với `j` từ `0` đến `n-1`.",
      "Pattern 4: `for i in range(n):` in `a[i][j]` với `j` từ `n-1` về `0`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\n\ntoks = list(map(int, sys.stdin.read().split()))\nn = toks[0]\na = [toks[1 + i * n : 1 + (i + 1) * n] for i in range(n)]\nprint('Pattern 1:')\nfor i in range(n): print(' '.join(str(a[j][i]) for j in range(n)))\nprint('Pattern 2:')\nfor i in range(n - 1, -1, -1): print(' '.join(str(a[i][j]) for j in range(n - 1, -1, -1)))\nprint('Pattern 3:')\nfor i in range(n - 1, -1, -1): print(' '.join(str(a[j][i]) for j in range(n)))\nprint('Pattern 4:')\nfor i in range(n): print(' '.join(str(a[i][j]) for j in range(n - 1, -1, -1)))",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5\n510 745 649 186 313\n474 22 168 18 787\n905 958 391 202 625\n477 414 314 824 334\n874 372 159 833 70",
        "expectedOutput": "Pattern 1:\n510 474 905 477 874\n745 22 958 414 372\n649 168 391 314 159\n186 18 202 824 833\n313 787 625 334 70\nPattern 2:\n70 833 159 372 874\n334 824 314 414 477\n625 202 391 958 905\n787 18 168 22 474\n313 186 649 745 510\nPattern 3:\n313 787 625 334 70\n186 18 202 824 833\n649 168 391 314 159\n745 22 958 414 372\n510 474 905 477 874\nPattern 4:\n313 186 649 745 510\n787 18 168 22 474\n625 202 391 958 905\n334 824 314 414 477\n70 833 159 372 874",
        "explanation": "In đủ 4 mẫu biến đổi ma trận 5×5 tương ứng Pattern 1, 2, 3, 4."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "3\n1 2 3\n4 5 6\n7 8 9",
        "expectedOutput": "Pattern 1:\n1 4 7\n2 5 8\n3 6 9\nPattern 2:\n9 8 7\n6 5 4\n3 2 1\nPattern 3:\n3 6 9\n2 5 8\n1 4 7\nPattern 4:\n3 2 1\n6 5 4\n9 8 7"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1\n42",
        "expectedOutput": "Pattern 1:\n42\nPattern 2:\n42\nPattern 3:\n42\nPattern 4:\n42"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "2\n10 20\n30 40",
        "expectedOutput": "Pattern 1:\n10 30\n20 40\nPattern 2:\n40 30\n20 10\nPattern 3:\n20 40\n10 30\nPattern 4:\n20 10\n40 30"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "4\n1 2 3 4\n5 6 7 8\n9 10 11 12\n13 14 15 16",
        "expectedOutput": "Pattern 1:\n1 5 9 13\n2 6 10 14\n3 7 11 15\n4 8 12 16\nPattern 2:\n16 15 14 13\n12 11 10 9\n8 7 6 5\n4 3 2 1\nPattern 3:\n4 8 12 16\n3 7 11 15\n2 6 10 14\n1 5 9 13\nPattern 4:\n4 3 2 1\n8 7 6 5\n12 11 10 9\n16 15 14 13"
      }
    ]
  },
  {
    "id": 6,
    "code": "M2D06",
    "topic": "Ma trận vuông & Đường chéo",
    "difficulty": "Dễ",
    "title": "[Mảng 2 Chiều]. Bài 6. Hoán vị đường chéo",
    "description": "Cho ma trận vuông cỡ N×N gồm N hàng, mỗi hàng N cột. Hãy hoán vị các phần tử trên 2 đường chéo chính và đường chéo phụ của ma trận.",
    "inputFormat": "Dòng đầu tiên là số N.\nN dòng tiếp theo mỗi dòng có N số.",
    "outputFormat": "In ra ma trận sau khi hoán vị 2 đường chéo.",
    "examplesInline": [
      "Trên mỗi hàng i, hoán vị a[i][i] với a[i][N - 1 - i]"
    ],
    "constraints": [
      "1 ≤ N ≤ 300",
      "Các phần tử là số dương không quá 10^9"
    ],
    "note": "Trên mỗi hàng `i` (0-indexed), đường chéo chính ở cột `i` còn đường chéo phụ ở cột `N - 1 - i`. Chỉ cần đổi chỗ 2 phần tử này trên cùng hàng `i`.",
    "hints": [
      "Với mỗi `i` từ `0` đến `N - 1`: thực hiện `a[i][i], a[i][n - 1 - i] = a[i][n - 1 - i], a[i][i]`.",
      "Khi N lẻ, phần tử tâm `(N//2, N//2)` tự đổi chỗ với chính nó nên vẫn giữ nguyên giá trị."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\n\ntoks = list(map(int, sys.stdin.read().split()))\nn = toks[0]\na = [toks[1 + i * n : 1 + (i + 1) * n] for i in range(n)]\nfor i in range(n):\n    a[i][i], a[i][n - 1 - i] = a[i][n - 1 - i], a[i][i]\nfor r in a:\n    print(' '.join(map(str, r)))",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "8\n519 178 774 271 764 669 193 986\n103 481 214 628 803 100 528 626\n544 925 24 973 62 182 4 433\n506 594 726 32 493 143 223 287\n65 901 188 361 414 975 271 171\n236 834 712 761 897 668 286 551\n141 695 696 625 20 126 577 695\n659 303 372 467 679 594 852 485",
        "expectedOutput": "986 178 774 271 764 669 193 519\n103 528 214 628 803 100 481 626\n544 925 182 973 62 24 4 433\n506 594 726 493 32 143 223 287\n65 901 188 414 361 975 271 171\n236 834 668 761 897 712 286 551\n141 577 696 625 20 126 695 695\n485 303 372 467 679 594 852 659",
        "explanation": "Hoán vị phần tử trên đường chéo chính và phụ ở từng hàng (VD hàng 1: 519 ↔ 986, hàng 2: 481 ↔ 528...)."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "3\n1 2 3\n4 5 6\n7 8 9",
        "expectedOutput": "3 2 1\n4 5 6\n9 8 7"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1\n99",
        "expectedOutput": "99"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "4\n1 2 3 4\n5 6 7 8\n9 10 11 12\n13 14 15 16",
        "expectedOutput": "4 2 3 1\n5 7 6 8\n9 11 10 12\n16 14 15 13"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "2\n10 20\n30 40",
        "expectedOutput": "20 10\n40 30"
      }
    ]
  },
  {
    "id": 7,
    "code": "M2D07",
    "topic": "Biến đổi ma trận",
    "difficulty": "Dễ",
    "title": "[Mảng 2 Chiều]. Bài 7. Hoán vị 2 hàng của ma trận",
    "description": "Cho ma trận vuông cỡ N×N gồm N hàng, mỗi hàng N cột. Hãy hoán vị các phần tử trên 2 hàng u và v của ma trận.",
    "inputFormat": "Dòng đầu tiên là số N.\nN dòng tiếp theo mỗi dòng có N số.\nDòng tiếp theo là 2 hàng u, v cần hoán vị (đánh số từ 1).",
    "outputFormat": "In ra ma trận sau khi hoán vị 2 hàng u và v.",
    "examplesInline": [
      "Ma trận 3×3, u = 1, v = 3 → Đổi chỗ hàng 1 (1 2 3) và hàng 3 (7 8 9)"
    ],
    "constraints": [
      "1 ≤ N ≤ 300",
      "Các phần tử là số dương không quá 10^9",
      "1 ≤ u, v ≤ N"
    ],
    "note": "Chú ý u, v trong dữ liệu đầu vào đánh số từ 1 nên trong Python cần đổi về chỉ số `u - 1` và `v - 1`.",
    "hints": [
      "Đọc ma trận `a`, sau đó đọc `u, v` và trừ 1 mỗi số.",
      "Trong Python có thể hoán vị trực tiếp cả hai hàng bằng `a[u], a[v] = a[v], a[u]`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\n\ntoks = list(map(int, sys.stdin.read().split()))\nn = toks[0]\na = [toks[1 + i * n : 1 + (i + 1) * n] for i in range(n)]\nu, v = toks[1 + n * n] - 1, toks[2 + n * n] - 1\na[u], a[v] = a[v], a[u]\nfor r in a:\n    print(' '.join(map(str, r)))",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3\n1 2 3\n4 5 6\n7 8 9\n1 3",
        "expectedOutput": "7 8 9\n4 5 6\n1 2 3",
        "explanation": "Đổi chỗ hàng 1 và hàng 3 cho nhau."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "3\n1 2 3\n4 5 6\n7 8 9\n2 2",
        "expectedOutput": "1 2 3\n4 5 6\n7 8 9"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "4\n10 20 30 40\n50 60 70 80\n90 100 110 120\n130 140 150 160\n2 4",
        "expectedOutput": "10 20 30 40\n130 140 150 160\n90 100 110 120\n50 60 70 80"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "2\n5 9\n1 3\n1 2",
        "expectedOutput": "1 3\n5 9"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1\n77\n1 1",
        "expectedOutput": "77"
      }
    ]
  },
  {
    "id": 8,
    "code": "M2D08",
    "topic": "Biến đổi ma trận",
    "difficulty": "Dễ",
    "title": "[Mảng 2 Chiều]. Bài 8. Hoán vị 2 cột của ma trận",
    "description": "Cho ma trận vuông cỡ N×N gồm N hàng, mỗi hàng N cột. Hãy hoán vị các phần tử trên 2 cột u và v của ma trận.",
    "inputFormat": "Dòng đầu tiên là số N.\nN dòng tiếp theo mỗi dòng có N số.\nDòng tiếp theo là 2 cột u, v cần hoán vị (đánh số từ 1).",
    "outputFormat": "In ra ma trận sau khi hoán vị 2 cột u và v.",
    "examplesInline": [
      "Ma trận 3×3, u = 1, v = 3 → Đổi cột 1 và cột 3 được: 3 2 1 / 6 5 4 / 9 8 7"
    ],
    "constraints": [
      "1 ≤ N ≤ 200",
      "Các phần tử là số dương không quá 10^9",
      "1 ≤ u, v ≤ N"
    ],
    "note": "Chú ý u, v đánh số từ 1 (`u - 1`, `v - 1`) và cần duyệt qua từng hàng `i` để hoán vị `a[i][u]` với `a[i][v]`.",
    "hints": [
      "Duyệt `for i in range(n): a[i][u - 1], a[i][v - 1] = a[i][v - 1], a[i][u - 1]`.",
      "Sau đó in lại toàn bộ ma trận theo từng hàng."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\n\ntoks = list(map(int, sys.stdin.read().split()))\nn = toks[0]\na = [toks[1 + i * n : 1 + (i + 1) * n] for i in range(n)]\nu, v = toks[1 + n * n] - 1, toks[2 + n * n] - 1\nfor i in range(n):\n    a[i][u], a[i][v] = a[i][v], a[i][u]\nfor r in a:\n    print(' '.join(map(str, r)))",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3\n1 2 3\n4 5 6\n7 8 9\n1 3",
        "expectedOutput": "3 2 1\n6 5 4\n9 8 7",
        "explanation": "Hoán vị cột 1 và cột 3 trên cả 3 hàng."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "3\n1 2 3\n4 5 6\n7 8 9\n2 3",
        "expectedOutput": "1 3 2\n4 6 5\n7 9 8"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "4\n10 11 12 13\n20 21 22 23\n30 31 32 33\n40 41 42 43\n1 4",
        "expectedOutput": "13 11 12 10\n23 21 22 20\n33 31 32 30\n43 41 42 40"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "2\n9 8\n7 6\n1 1",
        "expectedOutput": "9 8\n7 6"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1\n55\n1 1",
        "expectedOutput": "55"
      }
    ]
  },
  {
    "id": 9,
    "code": "M2D09",
    "topic": "Ma trận vuông & Đường chéo",
    "difficulty": "Dễ",
    "title": "[Mảng 2 Chiều]. Bài 9. Đếm các phần tử là số nguyên tố trên đường chéo chính và phụ",
    "description": "Cho ma trận vuông cỡ N×N gồm N hàng, mỗi hàng N cột. Hãy đếm số lượng phần tử là số nguyên tố nằm trên đường chéo chính và đường chéo phụ; mỗi vị trí (ô) thỏa mãn chỉ đếm đúng 1 lần.",
    "inputFormat": "Dòng đầu tiên là số N.\nN dòng tiếp theo mỗi dòng có N số.",
    "outputFormat": "In ra số lượng vị trí chứa số nguyên tố trên đường chéo chính và đường chéo phụ.",
    "examplesInline": [
      "Ma trận 4×4 mẫu: chéo chính có 7; chéo phụ có 7 và 2 → Đáp án: 3"
    ],
    "constraints": [
      "1 ≤ N ≤ 200",
      "Các phần tử là số dương không quá 10^9"
    ],
    "note": "Phân biệt Bài 9 và Bài 10:\n• Bài 9: Mỗi VỊ TRÍ (ô) chỉ đếm 1 lần (tránh đếm trùng ô giao nhau ở tâm khi N lẻ), nhưng hai ô khác nhau có giá trị nguyên tố giống nhau vẫn đếm cả 2.\n• Bài 10: Mỗi GIÁ TRỊ chỉ đếm 1 lần.",
    "hints": [
      "Với mỗi hàng `i`: kiểm tra ô `(i, i)` trên đường chéo chính; nếu `n - 1 - i != i` thì kiểm tra thêm ô `(i, n - 1 - i)` trên đường chéo phụ.",
      "Cẩn thận khi N lẻ: ô giữa `(N//2, N//2)` thuộc cả hai đường chéo nên điều kiện `j != i` đảm bảo không đếm 2 lần."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\nimport math\n\ndef is_prime(n):\n    if n < 2: return False\n    if n < 4: return True\n    if n % 2 == 0 or n % 3 == 0: return False\n    r = math.isqrt(n)\n    i = 5\n    while i <= r:\n        if n % i == 0 or n % (i + 2) == 0: return False\n        i += 6\n    return True\n\ntoks = list(map(int, sys.stdin.read().split()))\nn = toks[0]\na = [toks[1 + i * n : 1 + (i + 1) * n] for i in range(n)]\ncnt = 0\nfor i in range(n):\n    if is_prime(a[i][i]): cnt += 1\n    j = n - 1 - i\n    if j != i and is_prime(a[i][j]): cnt += 1\nprint(cnt)",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "4\n1 2 3 4\n5 6 7 8\n9 10 1 2\n2 3 5 7",
        "expectedOutput": "3",
        "explanation": "Các phần tử nguyên tố trên đường chéo chính là: 7. Trên đường chéo phụ là: 2, 7. Tổng cộng 3 vị trí."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "3\n1 2 3\n4 5 6\n7 8 9",
        "expectedOutput": "3"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "3\n7 1 7\n1 7 1\n7 1 7",
        "expectedOutput": "5"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1\n2",
        "expectedOutput": "1"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1\n1",
        "expectedOutput": "0"
      }
    ]
  },
  {
    "id": 10,
    "code": "M2D10",
    "topic": "Ma trận vuông & Đường chéo",
    "difficulty": "Dễ",
    "title": "[Mảng 2 Chiều]. Bài 10. Đếm các phần tử là số nguyên tố trên đường chéo chính và phụ 2",
    "description": "Cho ma trận vuông cỡ N×N gồm N hàng, mỗi hàng N cột. Hãy đếm các giá trị số nguyên tố xuất hiện trên đường chéo chính và đường chéo phụ, mỗi GIÁ TRỊ số nguyên tố thỏa mãn chỉ đếm đúng 1 lần.",
    "inputFormat": "Dòng đầu tiên là số N.\nN dòng tiếp theo mỗi dòng có N số.",
    "outputFormat": "In ra số lượng giá trị số nguyên tố phân biệt trên hai đường chéo.",
    "examplesInline": [
      "Ma trận 3×3 (1..9) → Đường chéo chính: {1, 5, 9}, chéo phụ: {3, 5, 7} → 3 số nguyên tố phân biệt (3, 5, 7)"
    ],
    "constraints": [
      "1 ≤ N ≤ 200",
      "Các phần tử là số dương không quá 10^9"
    ],
    "note": "Nếu cùng một giá trị nguyên tố (ví dụ số 7) xuất hiện ở nhiều vị trí trên đường chéo chính/phụ, ở Bài 10 chỉ tính là 1 giá trị duy nhất.",
    "hints": [
      "Tạo một `set` rỗng `primes = set()`.",
      "Khi xét ô `(i, i)` hoặc `(i, n - 1 - i)` thỏa `is_prime(val)`, thêm vào tập hợp `primes.add(val)`. Đáp án là `len(primes)`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\nimport math\n\ndef is_prime(n):\n    if n < 2: return False\n    if n < 4: return True\n    if n % 2 == 0 or n % 3 == 0: return False\n    r = math.isqrt(n)\n    i = 5\n    while i <= r:\n        if n % i == 0 or n % (i + 2) == 0: return False\n        i += 6\n    return True\n\ntoks = list(map(int, sys.stdin.read().split()))\nn = toks[0]\na = [toks[1 + i * n : 1 + (i + 1) * n] for i in range(n)]\ns = set()\nfor i in range(n):\n    if is_prime(a[i][i]): s.add(a[i][i])\n    if is_prime(a[i][n - 1 - i]): s.add(a[i][n - 1 - i])\nprint(len(s))",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3\n1 2 3\n4 5 6\n7 8 9",
        "expectedOutput": "3",
        "explanation": "Các giá trị nguyên tố khác nhau trên hai đường chéo là 3, 5 và 7."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "4\n1 2 3 4\n5 6 7 8\n9 10 1 2\n2 3 5 7",
        "expectedOutput": "2"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "3\n7 1 7\n1 7 1\n7 1 7",
        "expectedOutput": "1"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "2\n4 6\n8 9",
        "expectedOutput": "0"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "3\n999999937 4 2\n1 2 1\n11 4 999999937",
        "expectedOutput": "3"
      }
    ]
  },
  {
    "id": 11,
    "code": "M2D11",
    "topic": "Biến đổi ma trận",
    "difficulty": "Dễ",
    "title": "[Mảng 2 Chiều]. Bài 11. Sắp xếp các hàng của ma trận",
    "description": "Cho ma trận vuông cỡ N×N gồm N hàng, mỗi hàng N cột. Hãy sắp xếp các phần tử của từng hàng của ma trận theo thứ tự tăng dần.",
    "inputFormat": "Dòng đầu tiên là số N.\nN dòng tiếp theo mỗi dòng có N số.",
    "outputFormat": "In ra ma trận sau khi đã sắp xếp từng hàng tăng dần.",
    "examplesInline": [
      "[[2,7,6],[1,2,3],[9,8,1]] → [[2,6,7],[1,2,3],[1,8,9]]"
    ],
    "constraints": [
      "1 ≤ N ≤ 200",
      "Các phần tử là số dương không quá 10^9"
    ],
    "note": "Mỗi hàng được sắp xếp độc lập theo giá trị số tăng dần.",
    "hints": [
      "Đọc từng hàng `row` có `N` phần tử, gọi `row.sort()` hoặc `sorted(row)` rồi in ra trên 1 dòng."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\n\ntoks = list(map(int, sys.stdin.read().split()))\nn = toks[0]\nfor i in range(n):\n    row = sorted(toks[1 + i * n : 1 + (i + 1) * n])\n    print(' '.join(map(str, row)))",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3\n2 7 6\n1 2 3\n9 8 1",
        "expectedOutput": "2 6 7\n1 2 3\n1 8 9",
        "explanation": "Mỗi hàng được sắp xếp tăng dần độc lập."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2\n100 20\n999 1",
        "expectedOutput": "20 100\n1 999"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "4\n9 5 2 8\n1 4 3 2\n10 10 5 1\n1000000000 1 50 25",
        "expectedOutput": "2 5 8 9\n1 2 3 4\n1 5 10 10\n1 25 50 1000000000"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1\n7",
        "expectedOutput": "7"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "3\n3 2 1\n6 5 4\n9 8 7",
        "expectedOutput": "1 2 3\n4 5 6\n7 8 9"
      }
    ]
  },
  {
    "id": 12,
    "code": "M2D12",
    "topic": "Biến đổi ma trận",
    "difficulty": "Trung bình",
    "title": "[Mảng 2 Chiều]. Bài 12. Sắp xếp các phần tử theo cột",
    "description": "Cho ma trận vuông cỡ N×N gồm N hàng, mỗi hàng N cột. Hãy sắp xếp các phần tử trong ma trận theo từng cột theo thứ tự tăng dần từ trên xuống dưới.",
    "inputFormat": "Dòng đầu tiên là số N.\nN dòng tiếp theo mỗi dòng có N số.",
    "outputFormat": "In ra ma trận sau khi đã sắp xếp theo cột tăng dần.",
    "examplesInline": [
      "Cột 1: [1,5,1] → [1,1,5]; Cột 2: [2,5,4] → [2,4,5]; Cột 3: [3,2,7] → [2,3,7]"
    ],
    "constraints": [
      "1 ≤ N ≤ 200",
      "Các phần tử là số dương không quá 10^9"
    ],
    "note": "Một mẹo gọn là chuyển vị ma trận để biến cột thành hàng, sắp xếp từng hàng rồi chuyển vị ngược lại (hoặc trích từng cột `col = sorted(a[r][c] for r in range(n))`).",
    "hints": [
      "Với mỗi chỉ số cột `c` từ `0` đến `N - 1`: lấy danh sách `[a[r][c] for r in range(n)]`, sắp xếp tăng dần rồi gán ngược lại vào cột `c`.",
      "Hoặc dùng chuyển vị trong Python: `cols = [sorted(col) for col in zip(*a)]`, rồi in `zip(*cols)`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\n\ntoks = list(map(int, sys.stdin.read().split()))\nn = toks[0]\na = [toks[1 + i * n : 1 + (i + 1) * n] for i in range(n)]\ncols = [sorted(a[r][c] for r in range(n)) for c in range(n)]\nfor r in range(n):\n    print(' '.join(str(cols[c][r]) for c in range(n)))",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3\n1 2 3\n5 5 2\n1 4 7",
        "expectedOutput": "1 2 2\n1 4 3\n5 5 7",
        "explanation": "Mỗi cột đều tăng dần từ trên xuống dưới."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "3\n9 8 7\n6 5 4\n3 2 1",
        "expectedOutput": "3 2 1\n6 5 4\n9 8 7"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "4\n10 2 30 4\n1 20 3 40\n5 6 7 8\n2 1 1 2",
        "expectedOutput": "1 1 1 2\n2 2 3 4\n5 6 7 8\n10 20 30 40"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "2\n50 10\n10 50",
        "expectedOutput": "10 10\n50 50"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1\n88",
        "expectedOutput": "88"
      }
    ]
  },
  {
    "id": 13,
    "code": "M2D13",
    "topic": "Biến đổi ma trận",
    "difficulty": "Trung bình",
    "title": "[Mảng 2 Chiều]. Bài 13. Nhân 2 ma trận",
    "description": "Cho ma trận A cỡ N×M và ma trận B cỡ M×P. Hãy tính ma trận tích C = A × B (cỡ N×P).",
    "inputFormat": "Dòng đầu tiên là 3 số N, M, P.\nN dòng tiếp theo, mỗi dòng gồm M số của ma trận A.\nM dòng tiếp theo, mỗi dòng gồm P số của ma trận B.",
    "outputFormat": "In ra ma trận tích A × B cỡ N×P.",
    "examplesInline": [
      "A (3×4) × B (4×5) → Ma trận kết quả cỡ 3×5"
    ],
    "constraints": [
      "1 ≤ N, M, P ≤ 50",
      "Các phần tử trong ma trận là số dương không quá 100.000"
    ],
    "note": "Phần tử `C[i][j] = sum(A[i][k] * B[k][j] với k = 0..M-1)`. Với giới hạn 50 × 100000 × 100000 = 5×10^11, ngôn ngữ C++/Java cần dùng `long long`, còn Python xử lý tự nhiên.",
    "hints": [
      "Khởi tạo ma trận kết quả `C = [[0] * p for _ in range(n)]`.",
      "Dùng 3 vòng lặp `for i in range(n): for j in range(p): for k in range(m): C[i][j] += A[i][k] * B[k][j]`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\n\ntoks = list(map(int, sys.stdin.read().split()))\nn, m, p = toks[0], toks[1], toks[2]\nidx = 3\nA = [toks[idx + i * m : idx + (i + 1) * m] for i in range(n)]\nidx += n * m\nB = [toks[idx + i * p : idx + (i + 1) * p] for i in range(m)]\nfor i in range(n):\n    row = []\n    for j in range(p):\n        s = 0\n        for k in range(m):\n            s += A[i][k] * B[k][j]\n        row.append(str(s))\n    print(' '.join(row))",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3 4 5\n1 2 3 4\n5 6 7 8\n9 10 11 12\n1 2 3 4 5\n6 7 8 9 10\n11 12 13 14 15\n16 17 18 19 20",
        "expectedOutput": "110 120 130 140 150\n246 272 298 324 350\n382 424 466 508 550",
        "explanation": "VD phần tử C[0][0] = 1×1 + 2×6 + 3×11 + 4×16 = 110."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2 2 2\n1 0\n0 1\n5 6\n7 8",
        "expectedOutput": "5 6\n7 8"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1 3 1\n2 3 4\n5\n6\n7",
        "expectedOutput": "56"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "2 3 2\n100000 100000 100000\n1 2 3\n100000 1\n100000 2\n100000 3",
        "expectedOutput": "30000000000 600000\n600000 14"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1 1 1\n99\n101",
        "expectedOutput": "9999"
      }
    ]
  },
  {
    "id": 14,
    "code": "M2D14",
    "topic": "Ma trận xoáy ốc",
    "difficulty": "Trung bình",
    "title": "[Mảng 2 Chiều]. Bài 14. Ma trận xoáy ốc",
    "description": "Xây dựng ma trận vuông xoáy ốc cấp N chứa các số từ 1 đến N^2 điền theo chiều kim đồng hồ từ ngoài vào trong.",
    "inputFormat": "Số nguyên dương N là cấp của ma trận xoáy ốc cần xây dựng.",
    "outputFormat": "In ra ma trận xoáy ốc cấp N gồm N dòng, mỗi dòng N số.",
    "examplesInline": [
      "N = 3 → 1 2 3 / 8 9 4 / 7 6 5"
    ],
    "constraints": [
      "1 ≤ N ≤ 100"
    ],
    "note": "Quản lý 4 biên `top = 0, bot = n - 1, left = 0, right = n - 1` và thu hẹp dần sau mỗi cạnh điền xong.",
    "hints": [
      "Mỗi vòng lặp điền đủ 4 cạnh theo thứ tự: cạnh trên (trái → phải), cạnh phải (trên → dưới), cạnh dưới (phải → trái), cạnh trái (dưới → trên).",
      "Kiểm tra `if top <= bot:` trước cạnh dưới và `if left <= right:` trước cạnh trái (hoặc dùng vòng `while val <= n * n`)."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\na = [[0] * n for _ in range(n)]\ntop, bot, left, right = 0, n - 1, 0, n - 1\nval = 1\nwhile top <= bot and left <= right:\n    for j in range(left, right + 1):\n        a[top][j] = val; val += 1\n    top += 1\n    for i in range(top, bot + 1):\n        a[i][right] = val; val += 1\n    right -= 1\n    if top <= bot:\n        for j in range(right, left - 1, -1):\n            a[bot][j] = val; val += 1\n        bot -= 1\n    if left <= right:\n        for i in range(bot, top - 1, -1):\n            a[i][left] = val; val += 1\n        left += 1\nfor r in a:\n    print(' '.join(map(str, r)))",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3",
        "expectedOutput": "1 2 3\n8 9 4\n7 6 5",
        "explanation": "Điền các số 1..9 theo chiều xoáy ốc thuận kim đồng hồ."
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
        "expectedOutput": "1 2\n4 3"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "4",
        "expectedOutput": "1 2 3 4\n12 13 14 5\n11 16 15 6\n10 9 8 7"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "5",
        "expectedOutput": "1 2 3 4 5\n16 17 18 19 6\n15 24 25 20 7\n14 23 22 21 8\n13 12 11 10 9"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "6",
        "expectedOutput": "1 2 3 4 5 6\n20 21 22 23 24 7\n19 32 33 34 25 8\n18 31 36 35 26 9\n17 30 29 28 27 10\n16 15 14 13 12 11"
      }
    ]
  },
  {
    "id": 15,
    "code": "M2D15",
    "topic": "Ma trận xoáy ốc",
    "difficulty": "Trung bình",
    "title": "[Mảng 2 Chiều]. Bài 15. Ma trận xoáy ốc Fibonacci",
    "description": "In ra ma trận xoáy ốc cấp N (điền theo chiều kim đồng hồ từ ngoài vào trong), với các số trong ma trận đều là các số trong dãy Fibonacci bắt đầu từ 0, 1, 1, 2, 3, 5...",
    "inputFormat": "Số nguyên dương N.",
    "outputFormat": "Ma trận xoáy ốc Fibonacci cấp N.",
    "examplesInline": [
      "N = 3 (9 số Fibonacci đầu tiên: 0, 1, 1, 2, 3, 5, 8, 13, 21) → 0 1 1 / 13 21 2 / 8 5 3"
    ],
    "constraints": [
      "1 ≤ N ≤ 9"
    ],
    "note": "Với N = 9, ma trận chứa 81 số Fibonacci đầu tiên; số thứ 81 khoảng 2.3×10^16 (C++ phải dùng `unsigned long long` hoặc `long long`).",
    "hints": [
      "Tạo trước mảng `fib` gồm `N * N` số Fibonacci đầu tiên (`fib[0] = 0, fib[1] = 1, fib[i] = fib[i-1] + fib[i-2]`).",
      "Áp dụng đúng khung xoáy ốc 4 biên như Bài 14, thay giá trị `val` bằng `fib[k]`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\nfib = [0, 1]\nwhile len(fib) < n * n:\n    fib.append(fib[-1] + fib[-2])\na = [[0] * n for _ in range(n)]\ntop, bot, left, right = 0, n - 1, 0, n - 1\nk = 0\nwhile top <= bot and left <= right:\n    for j in range(left, right + 1):\n        a[top][j] = fib[k]; k += 1\n    top += 1\n    for i in range(top, bot + 1):\n        a[i][right] = fib[k]; k += 1\n    right -= 1\n    if top <= bot:\n        for j in range(right, left - 1, -1):\n            a[bot][j] = fib[k]; k += 1\n        bot -= 1\n    if left <= right:\n        for i in range(bot, top - 1, -1):\n            a[i][left] = fib[k]; k += 1\n        left += 1\nfor r in a:\n    print(' '.join(map(str, r)))",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3",
        "expectedOutput": "0 1 1\n13 21 2\n8 5 3",
        "explanation": "9 số Fibonacci đầu tiên (0, 1, 1, 2, 3, 5, 8, 13, 21) điền theo xoáy ốc cấp 3."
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
        "expectedOutput": "0 1\n2 1"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "4",
        "expectedOutput": "0 1 1 2\n89 144 233 3\n55 610 377 5\n34 21 13 8"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "6",
        "expectedOutput": "0 1 1 2 3 5\n4181 6765 10946 17711 28657 8\n2584 1346269 2178309 3524578 46368 13\n1597 832040 9227465 5702887 75025 21\n987 514229 317811 196418 121393 34\n610 377 233 144 89 55"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "9",
        "expectedOutput": "0 1 1 2 3 5 8 13 21\n1346269 2178309 3524578 5702887 9227465 14930352 24157817 39088169 34\n832040 139583862445 225851433717 365435296162 591286729879 956722026041 1548008755920 63245986 55\n514229 86267571272 308061521170129 498454011879264 806515533049393 1304969544928657 2504730781961 102334155 89\n317811 53316291173 190392490709135 14472334024676221 23416728348467685 2111485077978050 4052739537881 165580141 144\n196418 32951280099 117669030460994 8944394323791464 5527939700884757 3416454622906707 6557470319842 267914296 233\n121393 20365011074 72723460248141 44945570212853 27777890035288 17167680177565 10610209857723 433494437 377\n75025 12586269025 7778742049 4807526976 2971215073 1836311903 1134903170 701408733 610\n46368 28657 17711 10946 6765 4181 2584 1597 987"
      }
    ]
  },
  {
    "id": 16,
    "code": "M2D16",
    "topic": "Loang trên lưới (DFS / BFS)",
    "difficulty": "Khá",
    "title": "[Mảng 2 Chiều]. Bài 16. Count Island 1",
    "description": "Cho ma trận nhị phân gồm N hàng và M cột chỉ bao gồm các số 0 và 1. Hãy đếm số lượng miền các số 1 trong ma trận, biết các ô số 1 được coi là cùng miền nếu chúng có CHUNG CẠNH (4 hướng: trên, dưới, trái, phải).",
    "inputFormat": "Dòng đầu tiên là N và M.\nN dòng tiếp theo mỗi dòng gồm M phần tử (0 hoặc 1).",
    "outputFormat": "In ra số lượng miền số 1 trong ma trận.",
    "examplesInline": [
      "Lưới 4×7 mẫu có 2 miền liên thông 4 hướng"
    ],
    "constraints": [
      "1 ≤ N, M ≤ 50"
    ],
    "note": "Cẩn thận: trong Python, nếu dùng đệ quy DFS trên ma trận 50×50 có thể chạm giới hạn đệ quy mặc định (1000). Hãy dùng BFS với `collections.deque` hoặc DFS lặp bằng stack để an toàn tuyệt đối!",
    "hints": [
      "Duyệt toàn ma trận: mỗi khi gặp ô `a[i][j] == 1`, tăng biến đếm `count += 1`.",
      "Dùng BFS/DFS loang từ `(i, j)` theo 4 hướng `[(-1,0), (1,0), (0,-1), (0,1)]` và đánh dấu các ô đi qua thành `0` để không đếm lại."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\nfrom collections import deque\n\ntoks = list(map(int, sys.stdin.read().split()))\nn, m = toks[0], toks[1]\na = [toks[2 + i * m : 2 + (i + 1) * m] for i in range(n)]\ncnt = 0\ndirs = [(-1, 0), (1, 0), (0, -1), (0, 1)]\nfor i in range(n):\n    for j in range(m):\n        if a[i][j] == 1:\n            cnt += 1\n            q = deque([(i, j)])\n            a[i][j] = 0\n            while q:\n                r, c = q.popleft()\n                for dr, dc in dirs:\n                    nr, nc = r + dr, c + dc\n                    if 0 <= nr < n and 0 <= nc < m and a[nr][nc] == 1:\n                        a[nr][nc] = 0\n                        q.append((nr, nc))\nprint(cnt)",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "4 7\n0 1 1 0 1 1 0\n1 1 1 1 1 1 1\n1 0 0 0 0 1 1\n1 1 0 1 0 0 0",
        "expectedOutput": "2",
        "explanation": "Có 1 miền lớn ở phía trên/trái và 1 ô số 1 cô lập ở vị trí (4, 4)."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "8 8\n1 1 0 1 1 1 1 0\n0 1 1 1 0 0 0 1\n1 1 0 0 0 0 1 1\n0 1 0 1 0 0 1 1\n1 0 0 1 0 0 0 1\n0 1 0 1 1 1 1 0\n0 0 0 0 1 0 1 1\n1 0 0 0 0 0 0 0",
        "expectedOutput": "6",
        "explanation": "Ví dụ 2 trên lưới 8×8 có đúng 6 miền số 1 chung cạnh."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "3 3\n1 0 1\n0 1 0\n1 0 1",
        "expectedOutput": "5"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "3 4\n0 0 0 0\n0 0 0 0\n0 0 0 0",
        "expectedOutput": "0"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "3 3\n1 1 1\n1 1 1\n1 1 1",
        "expectedOutput": "1"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "1 6\n1 0 1 1 0 1",
        "expectedOutput": "3"
      }
    ]
  },
  {
    "id": 17,
    "code": "M2D17",
    "topic": "Loang trên lưới (DFS / BFS)",
    "difficulty": "Khá",
    "title": "[Mảng 2 Chiều]. Bài 17. Count Island 2",
    "description": "Cho ma trận nhị phân gồm N hàng và M cột chỉ bao gồm các số 0 và 1. Hãy đếm số lượng miền các số 1 trong ma trận, biết các ô số 1 được coi là cùng miền nếu chúng CHUNG ĐỈNH (8 hướng xung quanh).",
    "inputFormat": "Dòng đầu tiên là N và M.\nN dòng tiếp theo mỗi dòng gồm M phần tử.",
    "outputFormat": "In ra số lượng miền số 1 trong ma trận.",
    "examplesInline": [
      "3×3 [[1,0,1],[0,0,1],[1,1,0]] → Miền 1: {(1,1)}, Miền 2: {(1,3),(2,3),(3,2),(3,1)} → 2 miền"
    ],
    "constraints": [
      "1 ≤ N, M ≤ 50"
    ],
    "note": "Khác với Bài 16 (4 hướng), ở Bài 17 hai ô chéo góc (chung đỉnh) cũng tính là cùng một miền → sử dụng mảng 8 hướng loang.",
    "hints": [
      "Dùng 8 hướng dịch chuyển `dr, dc in [-1, 0, 1]` (trừ `(0, 0)`).",
      "Khi gặp `a[i][j] == 1`, tăng biến đếm và loang BFS/DFS chuyển toàn bộ miền thành `0`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\nfrom collections import deque\n\ntoks = list(map(int, sys.stdin.read().split()))\nn, m = toks[0], toks[1]\na = [toks[2 + i * m : 2 + (i + 1) * m] for i in range(n)]\ncnt = 0\ndirs = [(dr, dc) for dr in (-1, 0, 1) for dc in (-1, 0, 1) if dr or dc]\nfor i in range(n):\n    for j in range(m):\n        if a[i][j] == 1:\n            cnt += 1\n            q = deque([(i, j)])\n            a[i][j] = 0\n            while q:\n                r, c = q.popleft()\n                for dr, dc in dirs:\n                    nr, nc = r + dr, c + dc\n                    if 0 <= nr < n and 0 <= nc < m and a[nr][nc] == 1:\n                        a[nr][nc] = 0\n                        q.append((nr, nc))\nprint(cnt)",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3 3\n1 0 1\n0 0 1\n1 1 0",
        "expectedOutput": "2",
        "explanation": "Ô (1,1) đứng riêng; các ô (1,3), (2,3), (3,2), (3,1) nối nhau qua đường chéo tạo thành miền thứ 2."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "3 3\n1 0 1\n0 1 0\n1 0 1",
        "expectedOutput": "1"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "4 7\n0 1 1 0 1 1 0\n1 1 1 1 1 1 1\n1 0 0 0 0 1 1\n1 1 0 1 0 0 0",
        "expectedOutput": "2"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "3 3\n0 0 0\n0 0 0\n0 0 0",
        "expectedOutput": "0"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "4 4\n1 0 0 1\n0 0 0 0\n0 0 0 0\n1 0 0 1",
        "expectedOutput": "4"
      }
    ]
  },
  {
    "id": 18,
    "code": "M2D18",
    "topic": "Ma trận cơ bản",
    "difficulty": "Trung bình",
    "title": "[Mảng 2 Chiều]. Bài 18. Số điểm cực đại",
    "description": "Cho ma trận A các số nguyên có N hàng và M cột. Một điểm được coi là cực đại trong ma trận nếu nó LỚN HƠN HẲN tất cả các số ở các ô xung quanh chung đỉnh với nó (tối đa 8 ô lân cận hợp lệ). Hãy đếm xem trong ma trận có bao nhiêu điểm cực đại.",
    "inputFormat": "Dòng đầu tiên là N và M.\nN dòng tiếp theo mỗi dòng gồm M phần tử.",
    "outputFormat": "In ra số lượng các điểm cực đại của ma trận.",
    "examplesInline": [
      "Ma trận 3×3 [[1,2,1],[1,5,1],[1,0,3]] → Điểm cực đại duy nhất là ô (2,2) có giá trị 5 → 1"
    ],
    "constraints": [
      "1 ≤ N, M ≤ 100",
      "1 ≤ A[i][j] ≤ 10^9"
    ],
    "note": "Lưu ý: Điều kiện là 'lớn hơn hẳn' (`>`), tức là nếu có ô chung đỉnh bằng giá trị với nó (`>=`) thì KHÔNG phải điểm cực đại! Các ô ở biên/góc chỉ cần lớn hơn các ô lân cận nằm trong ma trận.",
    "hints": [
      "Với mỗi ô `(i, j)`, duyệt 8 ô lân cận `(i + dr, j + dc)` hợp lệ trong biên `[0, N) × [0, M)`.",
      "Nếu tồn tại bất kỳ ô lân cận nào có `a[nr][nc] >= a[i][j]` thì ô `(i, j)` không phải cực đại."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\n\ntoks = list(map(int, sys.stdin.read().split()))\nn, m = toks[0], toks[1]\na = [toks[2 + i * m : 2 + (i + 1) * m] for i in range(n)]\ndirs = [(dr, dc) for dr in (-1, 0, 1) for dc in (-1, 0, 1) if dr or dc]\ncnt = 0\nfor i in range(n):\n    for j in range(m):\n        if all(a[i][j] > a[i + dr][j + dc] for dr, dc in dirs if 0 <= i + dr < n and 0 <= j + dc < m):\n            cnt += 1\nprint(cnt)",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5 3\n1 1 2\n1 1 1\n1 1 2\n2 2 1\n2 1 2",
        "expectedOutput": "1",
        "explanation": "Có 1 điểm cực đại duy nhất là điểm (1, 3) có giá trị 2."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "3 3\n1 2 1\n1 5 1\n1 0 3",
        "expectedOutput": "1",
        "explanation": "Có 1 điểm cực đại là điểm (2, 2) có giá trị 5."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1 1\n10",
        "expectedOutput": "1"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "3 3\n9 1 9\n1 1 1\n9 1 9",
        "expectedOutput": "4"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "2 4\n5 5 1 8\n2 3 4 2",
        "expectedOutput": "1"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "3 4\n10 2 8 1\n3 4 5 9\n7 1 2 3",
        "expectedOutput": "3"
      }
    ]
  },
  {
    "id": 19,
    "code": "M2D19",
    "topic": "Quy hoạch động lưới",
    "difficulty": "Khá",
    "title": "[Mảng 2 Chiều]. Bài 19. Maximum path sum",
    "description": "Cho ma trận A các số nguyên có N hàng và M cột. Tìm đường đi từ ô (1, 1) tới ô (N, M) sao cho tổng các số trên đường đi là lớn nhất có thể, biết rằng ở mỗi bước chỉ có thể đi từ ô hiện tại XUỐNG ô phía dưới hoặc SANG PHẢI.",
    "inputFormat": "Dòng đầu tiên là N và M.\nN dòng tiếp theo mỗi dòng gồm M phần tử.",
    "outputFormat": "In ra tổng lớn nhất của đường đi từ (1, 1) đến (N, M).",
    "examplesInline": [
      "Lưới 3×3 [[1,2,2],[3,10,2],[5,7,2]] → Đường đi (1,1)→(2,1)→(2,2)→(3,2)→(3,3) có tổng 23"
    ],
    "constraints": [
      "1 ≤ N, M ≤ 100",
      "1 ≤ A[i][j] ≤ 10^9"
    ],
    "note": "Đây là bài toán Quy hoạch động cơ bản trên lưới: tổng tối đa đến ô `(i, j)` bằng giá trị ô hiện tại cộng với `max` tổng tối đa đến được từ ô phía trên `(i-1, j)` và ô bên trái `(i, j-1)`.",
    "hints": [
      "Gọi `dp[i][j]` là tổng đường đi lớn nhất từ `(0, 0)` đến `(i, j)`.",
      "Công thức truy hồi: `dp[i][j] = a[i][j] + max(dp[i-1][j] nếu i > 0, dp[i][j-1] nếu j > 0)`.",
      "Kết quả cuối cùng nằm ở `dp[N - 1][M - 1]`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\n\ntoks = list(map(int, sys.stdin.read().split()))\nn, m = toks[0], toks[1]\na = [toks[2 + i * m : 2 + (i + 1) * m] for i in range(n)]\ndp = [[0] * m for _ in range(n)]\nfor i in range(n):\n    for j in range(m):\n        best = 0\n        if i > 0: best = max(best, dp[i - 1][j])\n        if j > 0: best = max(best, dp[i][j - 1])\n        dp[i][j] = best + a[i][j]\nprint(dp[n - 1][m - 1])",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3 3\n1 2 2\n3 10 2\n5 7 2",
        "expectedOutput": "23",
        "explanation": "Đường đi tối ưu: (1,1) → (2,1) → (2,2) → (3,2) → (3,3) = 1 + 3 + 10 + 7 + 2 = 23."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1 4\n5 10 15 20",
        "expectedOutput": "50"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "4 1\n100\n200\n300\n400",
        "expectedOutput": "1000"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "3 3\n1000000000 1 1\n1000000000 1000000000 1\n1 1000000000 1000000000",
        "expectedOutput": "5000000000"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "4 4\n1 3 1 5\n2 2 4 1\n5 0 2 3\n0 6 1 2",
        "expectedOutput": "17"
      }
    ]
  },
  {
    "id": 20,
    "code": "M2D20",
    "topic": "Loang trên lưới (DFS / BFS)",
    "difficulty": "Khá",
    "title": "[Mảng 2 Chiều]. Bài 20. Tìm đường đi",
    "description": "Cho một ma trận nhị phân có N hàng và M cột, một con chuột bắt đầu từ ô có tọa độ (s, t) và tìm đường đi tới ô (u, v), biết rằng ở mỗi bước con chuột có thể di chuyển sang các ô CHUNG CẠNH với ô hiện tại sao cho ô đích có giá trị là 1. Mỗi ô chỉ được đi qua đúng 1 lần. Kiểm tra xem con chuột có thể đi tới (u, v) hay không?",
    "inputFormat": "Dòng đầu tiên là N và M.\nDòng thứ 2 là 4 số nguyên s, t, u, v (1-indexed).\nN dòng tiếp theo mỗi dòng gồm M phần tử (0 hoặc 1).",
    "outputFormat": "In YES nếu con chuột có thể tìm được đường đi tới (u, v), ngược lại in NO.",
    "examplesInline": [
      "Lưới 3×5 từ (1,1) đến (3,5): ô (1,1) bị cô lập bởi số 0 xung quanh → NO"
    ],
    "constraints": [
      "1 ≤ N, M ≤ 100",
      "1 ≤ s, u ≤ N; 1 ≤ t, v ≤ M",
      "Dữ liệu đảm bảo ô (s, t) và (u, v) đều bằng 1"
    ],
    "note": "Chú ý tọa độ (s, t) và (u, v) bắt đầu từ 1 nên nhớ trừ 1 trước khi truy cập mảng. Di chuyển 4 hướng chung cạnh.",
    "hints": [
      "Dùng thuật toán BFS hoặc DFS bắt đầu từ `(s - 1, t - 1)` đi qua các ô giá trị `1` theo 4 hướng.",
      "Đánh dấu ô đã thăm bằng cách đổi thành `0` (hoặc mảng `visited`). Nếu chạm tới `(u - 1, v - 1)` thì in `YES`, đi hết không tới được thì in `NO`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\nfrom collections import deque\n\ntoks = list(map(int, sys.stdin.read().split()))\nn, m = toks[0], toks[1]\ns, t, u, v = toks[2] - 1, toks[3] - 1, toks[4] - 1, toks[5] - 1\na = [toks[6 + i * m : 6 + (i + 1) * m] for i in range(n)]\nq = deque([(s, t)])\na[s][t] = 0\nfound = False\nwhile q:\n    r, c = q.popleft()\n    if r == u and c == v:\n        found = True\n        break\n    for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):\n        nr, nc = r + dr, c + dc\n        if 0 <= nr < n and 0 <= nc < m and a[nr][nc] == 1:\n            a[nr][nc] = 0\n            q.append((nr, nc))\nprint('YES' if found else 'NO')",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3 5\n1 1 3 5\n1 0 1 0 0\n0 1 1 1 1\n1 0 0 0 1",
        "expectedOutput": "NO",
        "explanation": "Ô (1, 1) có hai ô kề là (1, 2) = 0 và (2, 1) = 0 nên không thể di chuyển sang ô nào khác."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "3 5\n1 1 3 5\n1 1 1 0 0\n0 0 1 1 1\n1 0 0 0 1",
        "expectedOutput": "YES"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1 1\n1 1 1 1\n1",
        "expectedOutput": "YES"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "4 4\n1 1 4 4\n1 1 0 0\n0 1 1 0\n0 0 1 1\n1 1 0 1",
        "expectedOutput": "YES"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "4 4\n1 1 4 4\n1 1 1 1\n1 0 0 0\n1 0 1 1\n1 0 1 1",
        "expectedOutput": "NO"
      }
    ]
  },
  {
    "id": 21,
    "code": "M2D21",
    "topic": "Loang trên lưới (DFS / BFS)",
    "difficulty": "Khá",
    "title": "[Mảng 2 Chiều]. Bài 21. Đường đi của quân Mã",
    "description": "Cho bàn cờ vua cỡ N×N, các ô trên bàn cờ có giá trị là 0 hoặc 1. Một con Mã xuất phát từ ô (s, t) và muốn di chuyển tới ô (u, v), biết con Mã chỉ có thể đi tới những ô có giá trị là 1 theo nước đi hình chữ L của quân Mã trong cờ vua. Hãy xác định xem con Mã có thể tìm được đường đi tới (u, v) hay không?",
    "inputFormat": "Dòng đầu tiên là số N.\nDòng thứ 2 là 4 số s, t, u, v (1-indexed).\nN dòng tiếp theo mỗi dòng gồm N phần tử (0 hoặc 1).",
    "outputFormat": "In YES nếu con Mã tìm được đường đi tới (u, v), ngược lại in NO.",
    "examplesInline": [
      "Bàn cờ 9×9: Mã đi (7,5) → (6,7) → (5,5) → (4,3) toàn qua ô giá trị 1 → YES"
    ],
    "constraints": [
      "1 ≤ N ≤ 100",
      "1 ≤ s, t, u, v ≤ N",
      "0 ≤ A[i][j] ≤ 1",
      "Ô (s, t) và (u, v) đều có giá trị bằng 1"
    ],
    "note": "Tuy đề nói có thể qua lại nhiều lần, nhưng để kiểm tra khả năng đến đích ta chỉ cần tìm xem `(u, v)` có thuộc cùng thành phần liên thông theo bước nhảy quân Mã với `(s, t)` hay không — tức mỗi ô chỉ cần thăm 1 lần bằng BFS/DFS!",
    "hints": [
      "Quân Mã có tối đa 8 bước nhảy: `(-2,-1), (-2,1), (-1,-2), (-1,2), (1,-2), (1,2), (2,-1), (2,1)`.",
      "Chạy BFS từ `(s - 1, t - 1)`, đánh dấu `a[nr][nc] = 0` khi cho vào hàng đợi để tránh lặp vô hạn."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\nfrom collections import deque\n\ntoks = list(map(int, sys.stdin.read().split()))\nn = toks[0]\ns, t, u, v = toks[1] - 1, toks[2] - 1, toks[3] - 1, toks[4] - 1\na = [toks[5 + i * n : 5 + (i + 1) * n] for i in range(n)]\nmoves = [(-2,-1),(-2,1),(-1,-2),(-1,2),(1,-2),(1,2),(2,-1),(2,1)]\nq = deque([(s, t)])\na[s][t] = 0\nfound = False\nwhile q:\n    r, c = q.popleft()\n    if r == u and c == v:\n        found = True\n        break\n    for dr, dc in moves:\n        nr, nc = r + dr, c + dc\n        if 0 <= nr < n and 0 <= nc < n and a[nr][nc] == 1:\n            a[nr][nc] = 0\n            q.append((nr, nc))\nprint('YES' if found else 'NO')",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "9\n7 5 4 3\n1 0 1 0 1 0 1 1 1\n1 1 1 1 0 0 0 0 1\n1 0 1 1 1 0 1 1 1\n1 0 1 0 1 0 0 0 0\n0 1 1 0 1 1 0 1 1\n1 0 0 0 0 1 1 0 1\n1 0 1 0 1 0 1 1 0\n0 1 1 0 0 0 0 1 1\n0 0 1 1 0 0 0 0 1",
        "expectedOutput": "YES",
        "explanation": "Con Mã có thể di chuyển theo lộ trình hợp lệ: (7, 5) → (6, 7) → (5, 5) → (4, 3)."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "4\n1 1 4 4\n1 0 0 0\n0 0 0 0\n0 0 0 0\n0 0 0 1",
        "expectedOutput": "NO"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "4\n1 1 4 4\n1 0 0 0\n0 0 1 0\n0 1 0 0\n0 0 0 1",
        "expectedOutput": "YES"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "3\n2 2 1 1\n1 1 1\n1 1 1\n1 1 1",
        "expectedOutput": "NO"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "5\n1 1 5 5\n1 0 0 0 0\n0 0 1 0 0\n0 1 0 0 1\n0 0 1 0 0\n0 0 0 0 1",
        "expectedOutput": "YES"
      }
    ]
  },
  {
    "id": 22,
    "code": "M2D22",
    "topic": "Biến đổi ma trận",
    "difficulty": "Dễ",
    "title": "[Mảng 2 Chiều]. Bài 22. Snake",
    "description": "Cho ma trận vuông A[N][N]. Hãy in các phần tử của ma trận theo hình con rắn (hàng chẵn 0-indexed in từ trái qua phải, hàng lẻ in từ phải qua trái).",
    "inputFormat": "Dòng đầu tiên đưa vào N là cấp của ma trận vuông.\nN dòng tiếp theo mỗi dòng gồm N số nguyên.",
    "outputFormat": "In ra ma trận theo dạng hình con rắn gồm N dòng.",
    "examplesInline": [
      "Hàng 1: trái → phải | Hàng 2: phải → trái | Hàng 3: trái → phải ..."
    ],
    "constraints": [
      "1 ≤ N ≤ 100",
      "0 ≤ A[i][j] ≤ 1.000.000"
    ],
    "note": "Hàng đầu tiên (chỉ số 0) giữ nguyên chiều trái → phải, hàng thứ hai (chỉ số 1) đảo ngược phải → trái, tiếp tục xen kẽ như vậy.",
    "hints": [
      "Với mỗi hàng thứ `i` (0-indexed): nếu `i % 2 == 0` in xuôi `row`; nếu `i % 2 == 1` in ngược `row[::-1]`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\n\ntoks = list(map(int, sys.stdin.read().split()))\nn = toks[0]\nfor i in range(n):\n    row = toks[1 + i * n : 1 + (i + 1) * n]\n    if i % 2 == 1:\n        row = row[::-1]\n    print(' '.join(map(str, row)))",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3\n1 2 3\n4 5 6\n7 8 9",
        "expectedOutput": "1 2 3\n6 5 4\n7 8 9",
        "explanation": "Hàng 1 in 1 2 3, hàng 2 đảo ngược thành 6 5 4, hàng 3 giữ nguyên 7 8 9."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "4\n10 20 30 40\n50 60 70 80\n27 29 47 48\n32 33 39 50",
        "expectedOutput": "10 20 30 40\n80 70 60 50\n27 29 47 48\n50 39 33 32",
        "explanation": "Minh họa đúng theo sơ đồ hình con rắn 4×4 trong đề bài."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1\n100",
        "expectedOutput": "100"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "2\n1 2\n3 4",
        "expectedOutput": "1 2\n4 3"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "5\n1 2 3 4 5\n6 7 8 9 10\n11 12 13 14 15\n16 17 18 19 20\n21 22 23 24 25",
        "expectedOutput": "1 2 3 4 5\n10 9 8 7 6\n11 12 13 14 15\n20 19 18 17 16\n21 22 23 24 25"
      }
    ]
  },
  {
    "id": 23,
    "code": "M2D23",
    "topic": "Ma trận cơ bản",
    "difficulty": "Dễ",
    "title": "[Mảng 2 Chiều]. Bài 23. Biên của ma trận",
    "description": "Cho ma trận vuông A[N][N]. Hãy in ra các phần tử thuộc vùng biên của ma trận (hàng đầu, hàng cuối, cột đầu, cột cuối) theo thứ tự duyệt từ trên xuống dưới, từ trái qua phải.",
    "inputFormat": "Dòng đầu tiên đưa vào N là cấp của ma trận A[N][N].\nN dòng tiếp mỗi dòng gồm N số nguyên.",
    "outputFormat": "In ra các phần tử thuộc vùng biên trên 1 dòng duy nhất, cách nhau bởi dấu cách.",
    "examplesInline": [
      "Ma trận 3×3 (1..9) → Loại bỏ tâm (5), còn biên: 1 2 3 4 6 7 8 9"
    ],
    "constraints": [
      "1 ≤ N ≤ 100",
      "0 ≤ A[i][j] ≤ 1.000.000"
    ],
    "note": "Một phần tử nằm trên đường biên khi chỉ số hàng `i == 0` hoặc `i == N - 1`, hoặc chỉ số cột `j == 0` hoặc `j == N - 1`.",
    "hints": [
      "Dùng 2 vòng lặp chuẩn `for i in range(n): for j in range(n):`.",
      "Nếu `i == 0 or i == n - 1 or j == 0 or j == n - 1`, thêm `a[i][j]` vào kết quả."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\n\ntoks = list(map(int, sys.stdin.read().split()))\nn = toks[0]\nres = []\nfor i in range(n):\n    row = toks[1 + i * n : 1 + (i + 1) * n]\n    for j in range(n):\n        if i == 0 or i == n - 1 or j == 0 or j == n - 1:\n            res.append(str(row[j]))\nprint(' '.join(res))",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3\n1 2 3\n4 5 6\n7 8 9",
        "expectedOutput": "1 2 3 4 6 7 8 9",
        "explanation": "Tất cả phần tử trừ ô ở giữa (5) đều nằm trên đường biên."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "4\n1 2 3 4\n5 6 7 8\n1 2 3 4\n5 6 7 8",
        "expectedOutput": "1 2 3 4 5 8 1 4 5 6 7 8"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1\n7",
        "expectedOutput": "7"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "2\n10 20\n30 40",
        "expectedOutput": "10 20 30 40"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "5\n1 1 1 1 1\n1 0 0 0 1\n1 0 9 0 1\n1 0 0 0 1\n1 1 1 1 1",
        "expectedOutput": "1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1"
      }
    ]
  },
  {
    "id": 24,
    "code": "M2D24",
    "topic": "Set & Map trên ma trận",
    "difficulty": "Trung bình",
    "title": "[Mảng 2 Chiều]. Bài 24. Phần tử xuất hiện ở mọi hàng",
    "description": "Cho ma trận vuông A[N][N]. Hãy in ra các số xuất hiện ở TẤT CẢ mọi hàng theo thứ tự từ bé đến lớn, mỗi giá trị thỏa mãn chỉ liệt kê 1 lần.",
    "inputFormat": "Dòng đầu tiên đưa vào N là cấp của ma trận A[N][N].\nN dòng tiếp mỗi dòng gồm N số nguyên.",
    "outputFormat": "In ra các giá trị xuất hiện trên mọi dòng theo thứ tự tăng dần, cách nhau một dấu cách. Nếu không tồn tại giá trị nào thỏa mãn, in ra \"NOT FOUND\".",
    "examplesInline": [
      "Ma trận 4×4 mẫu → Chỉ số 1 và 2 xuất hiện ở cả 4 hàng → 1 2"
    ],
    "constraints": [
      "1 ≤ N ≤ 100",
      "0 ≤ A[i][j] ≤ 100"
    ],
    "note": "Một số có thể xuất hiện nhiều lần trong cùng một hàng (ví dụ số 2 xuất hiện 2 lần ở hàng 1), do đó cần loại trùng trong từng hàng trước khi đếm hoặc lấy giao các tập hợp.",
    "hints": [
      "Cách 1 (Set Intersection): Biến mỗi hàng thành `set(row)`, sau đó lấy giao `&` của tất cả N tập hợp rồi sắp xếp `sorted(...)`.",
      "Cách 2 (Mảng đánh dấu): Dùng `cnt[x]` đếm xem giá trị `x` đã xuất hiện tới hàng thứ `i` chưa (`if cnt[x] == i: cnt[x] = i + 1`). Cuối cùng những `x` có `cnt[x] == N` là đáp án."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\n\ntoks = list(map(int, sys.stdin.read().split()))\nn = toks[0]\ncommon = set(toks[1:1 + n])\nfor i in range(1, n):\n    common &= set(toks[1 + i * n : 1 + (i + 1) * n])\nif common:\n    print(' '.join(map(str, sorted(common))))\nelse:\n    print('NOT FOUND')",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "4\n1 2 2 3\n2 1 2 4\n1 4 5 2\n2 2 3 1",
        "expectedOutput": "1 2",
        "explanation": "Cả 4 hàng đều có mặt số 1 và số 2."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "3\n1 2 3\n4 5 6\n7 8 9",
        "expectedOutput": "NOT FOUND"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "3\n5 5 5\n5 1 2\n3 4 5",
        "expectedOutput": "5"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1\n42",
        "expectedOutput": "42"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "4\n10 20 30 40\n40 30 20 10\n20 10 30 40\n30 40 20 10",
        "expectedOutput": "10 20 30 40"
      }
    ]
  },
  {
    "id": 25,
    "code": "M2D25",
    "topic": "Loang trên lưới (DFS / BFS)",
    "difficulty": "Khá",
    "title": "[Mảng 2 Chiều]. Bài 25. Diện tích",
    "description": "Cho một ma trận nhị phân cỡ N×M chỉ bao gồm các số 0 và 1. Hãy xác định miền chứa nhiều số 1 nhất trên ma trận và in ra diện tích (số lượng ô số 1) của miền đó, biết rằng các ô có CHUNG CẠNH (4 hướng) được coi là cùng một miền.",
    "inputFormat": "Dòng đầu tiên là N và M tương ứng với số hàng, số cột của ma trận.\nN dòng tiếp theo mỗi dòng gồm M số (0 hoặc 1).",
    "outputFormat": "In ra diện tích miền có nhiều số 1 nhất (nếu không có số 1 nào thì in 0).",
    "examplesInline": [
      "Lưới 5×6 mẫu có các miền diện tích 1, 5, 1, 4 → Diện tích lớn nhất là 5"
    ],
    "constraints": [
      "1 ≤ N, M ≤ 500",
      "Các phần tử có giá trị 0 hoặc 1"
    ],
    "note": "Vì N, M lên tới 500 (tối đa 250.000 ô), không nên dùng DFS đệ quy trong Python vì dễ bị `RecursionError` — hãy sử dụng BFS (`deque`) hoặc stack lặp!",
    "hints": [
      "Mỗi khi bắt đầu loang từ một ô `a[i][j] == 1`, khởi tạo `area = 0`.",
      "Mỗi lần lấy một ô từ hàng đợi BFS (4 hướng), tăng `area += 1`. Kết thúc loang, cập nhật `max_area = max(max_area, area)`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\nfrom collections import deque\n\ntoks = list(map(int, sys.stdin.read().split()))\nn, m = toks[0], toks[1]\na = [toks[2 + i * m : 2 + (i + 1) * m] for i in range(n)]\nbest = 0\nfor i in range(n):\n    for j in range(m):\n        if a[i][j] == 1:\n            area = 0\n            q = deque([(i, j)])\n            a[i][j] = 0\n            while q:\n                r, c = q.popleft()\n                area += 1\n                for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):\n                    nr, nc = r + dr, c + dc\n                    if 0 <= nr < n and 0 <= nc < m and a[nr][nc] == 1:\n                        a[nr][nc] = 0\n                        q.append((nr, nc))\n            if area > best:\n                best = area\nprint(best)",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5 6\n0 1 0 1 0 1\n0 0 0 1 1 0\n0 1 1 0 1 1\n0 1 1 0 0 0\n0 0 0 0 0 0",
        "expectedOutput": "5",
        "explanation": "Miền lớn nhất gồm 5 ô số 1 nối với nhau ở góc trên bên phải (cùng miền 4 hướng)."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "3 3\n0 0 0\n0 0 0\n0 0 0",
        "expectedOutput": "0"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "3 3\n1 1 1\n1 1 1\n1 1 1",
        "expectedOutput": "9"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "4 4\n1 0 1 0\n0 1 0 1\n1 0 1 0\n0 1 0 1",
        "expectedOutput": "1"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "4 5\n1 1 0 0 1\n1 0 0 1 1\n0 0 1 1 1\n1 1 0 0 0",
        "expectedOutput": "6"
      }
    ]
  }
];
