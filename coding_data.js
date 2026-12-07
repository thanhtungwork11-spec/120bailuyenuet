// Bộ 14 bài tập Luyện Viết Code (Set & Map, Mảng 1 Chiều) kèm Test Cases chuẩn
window.CODING_PROBLEMS = [
  {
    "id": 1,
    "code": "SM01",
    "topic": "Set & Map",
    "difficulty": "Dễ",
    "title": "[Set Map]. Bài 1. Phần tử phân biệt",
    "description": "Cho dãy số A[] gồm có N phần tử, bạn hãy đếm xem trong mảng có bao nhiêu phần tử phân biệt.",
    "inputFormat": "Dòng đầu tiên là số nguyên N.\nDòng tiếp theo gồm N số nguyên A[i].",
    "outputFormat": "In ra một số nguyên duy nhất là số lượng phần tử khác nhau trong mảng.",
    "examplesInline": [
      "Đầu vào: N = 5, A = [2, 1, 2, 1, 3] → Đầu ra: 3",
      "Đầu vào: N = 4, A = [7, 7, 7, 7] → Đầu ra: 1"
    ],
    "constraints": [
      "1 ≤ N ≤ 10^5",
      "-10^9 ≤ A[i] ≤ 10^9"
    ],
    "note": "Bạn có thể giải bài này bằng 3 cách phổ biến: dùng cấu trúc tập hợp (set), bảng băm (dict/map), hoặc sắp xếp mảng (sort). Cả 3 cách đều đạt độ phức tạp O(N) hoặc O(N log N), đảm bảo chạy tốt với N = 10^5.",
    "hints": [
      "Trong Python, kiểu dữ liệu `set` tự động loại bỏ toàn bộ các phần tử trùng lặp.",
      "Đọc số nguyên N và danh sách N phần tử A, sau đó in ra `len(set(A))`.",
      "Cách 2 (không dùng set): Sắp xếp `A.sort()` rồi đếm số vị trí `i` mà `A[i] != A[i - 1]` (nhớ tính cả phần tử đầu tiên)."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\n\ndata = sys.stdin.read().split()\nif data:\n    n = int(data[0])\n    a = map(int, data[1:1 + n])\n    print(len(set(a)))",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5\n2 1 2 1 3",
        "expectedOutput": "3",
        "explanation": "Trong mảng [2, 1, 2, 1, 3] có 3 giá trị phân biệt là 1, 2 và 3."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1\n-1000000000",
        "expectedOutput": "1"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "6\n5 5 5 5 5 5",
        "expectedOutput": "1"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "8\n-5 0 5 -5 10 0 10 -10",
        "expectedOutput": "5"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "10\n1 2 3 4 5 6 7 8 9 10",
        "expectedOutput": "10"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "7\n1000000000 -1000000000 0 999999999 1000000000 0 -1",
        "expectedOutput": "5"
      }
    ]
  },
  {
    "id": 2,
    "code": "SM02",
    "topic": "Set & Map",
    "difficulty": "Dễ",
    "title": "[Set Map]. Bài 2. Truy vấn phần tử trong mảng",
    "description": "Cho dãy số A[] gồm có N phần tử, bạn hãy trả lời Q truy vấn để xác định xem phần tử X nào đó có nằm trong mảng A[] hay không.",
    "inputFormat": "• Dòng đầu tiên là số nguyên N.\n• Dòng thứ 2 gồm N số nguyên A[i].\n• Dòng thứ 3 là số lượng truy vấn Q.\n• Q dòng tiếp theo, mỗi dòng là một số nguyên X cần kiểm tra.",
    "outputFormat": "Đối với mỗi truy vấn, in ra YES nếu phần tử X xuất hiện trong mảng, ngược lại in ra NO (mỗi câu trả lời trên một dòng).",
    "examplesInline": [
      "Mảng A = [1, 2, 1, 3, 4], truy vấn X = 1 → YES; truy vấn X = 6 → NO"
    ],
    "constraints": [
      "1 ≤ N ≤ 10^5",
      "0 ≤ A[i], X ≤ 10^9",
      "1 ≤ Q ≤ 1000"
    ],
    "note": "Nếu dùng tìm kiếm tuyến tính trên mảng cho từng truy vấn sẽ mất O(N × Q), chậm hơn nhiều so với lưu mảng vào `set`/`dict` (O(1) trung bình mỗi truy vấn) hoặc sắp xếp kết hợp tìm kiếm nhị phân O(log N).",
    "hints": [
      "Chuyển mảng A thành tập hợp `s = set(A)` trước khi xử lý các truy vấn.",
      "Với mỗi truy vấn X, phép kiểm tra `X in s` trong Python có độ phức tạp trung bình O(1).",
      "Gom kết quả vào mảng `out` rồi in `\\n`.join(out) để tối ưu tốc độ xuất dữ liệu."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\n\ntokens = list(map(int, sys.stdin.read().split()))\nn = tokens[0]\ns = set(tokens[1:1 + n])\nq = tokens[1 + n]\nout = ['YES' if x in s else 'NO' for x in tokens[2 + n:2 + n + q]]\nprint('\\n'.join(out))",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5\n1 2 1 3 4\n2\n1\n6",
        "expectedOutput": "YES\nNO",
        "explanation": "Phần tử 1 xuất hiện trong mảng [1, 2, 1, 3, 4] nên in YES; phần tử 6 không xuất hiện nên in NO."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1\n0\n3\n0\n1\n1000000000",
        "expectedOutput": "YES\nNO\nNO"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "6\n10 20 30 40 50 1000000000\n5\n10\n25\n1000000000\n0\n50",
        "expectedOutput": "YES\nNO\nYES\nNO\nYES"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "4\n7 7 7 7\n3\n7\n8\n7",
        "expectedOutput": "YES\nNO\nYES"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "8\n99 12 45 67 89 23 12 0\n4\n0\n99\n100\n23",
        "expectedOutput": "YES\nYES\nNO\nYES"
      }
    ]
  },
  {
    "id": 3,
    "code": "SM03",
    "topic": "Set & Map",
    "difficulty": "Dễ",
    "title": "[Set Map]. Bài 3. Phần tử riêng biệt",
    "description": "Cho dãy số A[] gồm có N phần tử, bạn hãy liệt kê các giá trị xuất hiện trong dãy theo đúng thứ tự xuất hiện ban đầu, mỗi giá trị chỉ liệt kê một lần.",
    "inputFormat": "Dòng đầu tiên là số nguyên N.\nDòng thứ 2 gồm N số nguyên A[i].",
    "outputFormat": "In ra các giá trị phân biệt trong mảng theo thứ tự xuất hiện lần đầu tiên, cách nhau bởi một dấu cách.",
    "examplesInline": [
      "Đầu vào: 8 phần tử [1, 2, 3, 2, 1, 3, 4, 8] → Đầu ra: 1 2 3 4 8"
    ],
    "constraints": [
      "1 ≤ N ≤ 10^5",
      "0 ≤ A[i] ≤ 10^9"
    ],
    "note": "Lưu ý không in trực tiếp một `set` vì `set` không bảo toàn thứ tự xuất hiện ban đầu của các phần tử.",
    "hints": [
      "Dùng một tập `seen = set()` để ghi nhớ những số đã được đưa vào kết quả.",
      "Duyệt từng phần tử `x` của mảng A: nếu `x not in seen` thì thêm `x` vào danh sách đáp án và gọi `seen.add(x)`.",
      "Mẹo Python 3.7+: `dict.fromkeys(A)` cũng giữ nguyên thứ tự xuất hiện đầu tiên của các khóa!"
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\n\ntokens = list(map(int, sys.stdin.read().split()))\nn = tokens[0]\narr = tokens[1:1 + n]\nprint(' '.join(map(str, dict.fromkeys(arr))))",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "8\n1 2 3 2 1 3 4 8",
        "expectedOutput": "1 2 3 4 8",
        "explanation": "Lần lượt duyệt từ trái sang phải: gặp 1 (in 1), gặp 2 (in 2), gặp 3 (in 3), gặp lại 2, 1, 3 (bỏ qua), gặp 4 (in 4), gặp 8 (in 8)."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1\n42",
        "expectedOutput": "42"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "6\n9 9 9 9 9 9",
        "expectedOutput": "9"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "7\n5 4 3 2 1 2 5",
        "expectedOutput": "5 4 3 2 1"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "9\n1000000000 0 500 0 1000000000 7 500 8 7",
        "expectedOutput": "1000000000 0 500 7 8"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "5\n10 20 30 40 50",
        "expectedOutput": "10 20 30 40 50"
      }
    ]
  },
  {
    "id": 4,
    "code": "SM04",
    "topic": "Set & Map",
    "difficulty": "Trung bình",
    "title": "[Set Map]. Bài 4. Truy vấn trên mảng",
    "description": "Cho dãy số A[] gồm có N phần tử, hỗ trợ 3 loại thao tác:\n• Thao tác 1 X: Thêm 1 phần tử X vào mảng.\n• Thao tác 2 X: Xóa 1 phần tử X khỏi mảng. Nếu X không xuất hiện trong mảng thì bỏ qua; nếu trong mảng có nhiều phần tử X thì chỉ xóa đi đúng 1 phần tử X.\n• Thao tác 3 X: Truy vấn xem phần tử X hiện có xuất hiện trong mảng hay không?",
    "inputFormat": "• Dòng đầu tiên là số nguyên N.\n• Dòng thứ 2 gồm N số nguyên A[i].\n• Dòng thứ 3 là số lượng thao tác Q.\n• Q dòng tiếp theo, mỗi dòng gồm 2 số nguyên: loại thao tác (1, 2 hoặc 3) và giá trị X.",
    "outputFormat": "Đối với mỗi thao tác loại 3, in ra YES nếu X đang xuất hiện trong mảng, ngược lại in ra NO (mỗi kết quả trên một dòng).",
    "examplesInline": [
      "Mảng [1, 2, 3, 4, 5, 6] → Thêm 1 → Xóa 6 → Hỏi 1 (YES) → Hỏi 6 (NO)"
    ],
    "constraints": [
      "1 ≤ N ≤ 10^4",
      "0 ≤ A[i], X ≤ 10^9",
      "1 ≤ Q ≤ 1000"
    ],
    "note": "Cẩn thận ở thao tác 2: nếu dùng `set` thông thường, khi xóa X sẽ làm mất hết mọi bản sao của X (ví dụ có hai số 1, xóa một số 1 thì vẫn còn một số 1 trong mảng!).",
    "hints": [
      "Để vừa lưu số lượng bản sao trùng nhau (như `multiset`), vừa thêm/xóa/tra cứu trong O(1), hãy dùng bảng băm đếm tần suất `freq = Counter(A)` (hoặc `dict`).",
      "Thao tác `1 X`: tăng `freq[X] += 1`.",
      "Thao tác `2 X`: nếu `freq.get(X, 0) > 0` thì giảm `freq[X] -= 1`.",
      "Thao tác `3 X`: nếu `freq.get(X, 0) > 0` thì in `YES`, ngược lại in `NO`."
    ],
    "starterPython": "import sys\nfrom collections import Counter\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\nfrom collections import Counter\n\ntokens = list(map(int, sys.stdin.read().split()))\nn = tokens[0]\nfreq = Counter(tokens[1:1 + n])\nq = tokens[1 + n]\nidx = 2 + n\nout = []\nfor _ in range(q):\n    t, x = tokens[idx], tokens[idx + 1]\n    idx += 2\n    if t == 1:\n        freq[x] += 1\n    elif t == 2:\n        if freq[x] > 0:\n            freq[x] -= 1\n    else:\n        out.append('YES' if freq[x] > 0 else 'NO')\nprint('\\n'.join(out))",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "6\n1 2 3 4 5 6\n4\n1 1\n2 6\n3 1\n3 6",
        "expectedOutput": "YES\nNO",
        "explanation": "Ban đầu mảng là (1, 2, 3, 4, 5, 6). Sau `1 1` mảng thành (1, 1, 2, 3, 4, 5, 6). Sau `2 6` mảng thành (1, 1, 2, 3, 4, 5). Truy vấn `3 1` trả về YES; truy vấn `3 6` trả về NO."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "3\n5 5 10\n6\n2 5\n3 5\n2 5\n3 5\n2 5\n3 10",
        "expectedOutput": "YES\nNO\nYES"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2\n100 200\n5\n2 999\n3 999\n1 999\n3 999\n2 999",
        "expectedOutput": "NO\nYES"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "4\n0 0 1000000000 7\n6\n3 0\n2 0\n3 0\n2 0\n3 0\n3 1000000000",
        "expectedOutput": "YES\nYES\nNO\nYES"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1\n42\n5\n2 42\n3 42\n1 42\n1 42\n3 42",
        "expectedOutput": "NO\nYES"
      }
    ]
  },
  {
    "id": 5,
    "code": "SM09",
    "topic": "Set & Map",
    "difficulty": "Dễ",
    "title": "[Set Map]. Bài 9. Union",
    "description": "Cho mảng A[] và B[] lần lượt gồm N và M số nguyên. Nhiệm vụ của bạn là tìm tập hợp (Union) của 2 mảng này và in các phần tử phân biệt theo thứ tự từ lớn về nhỏ (giảm dần).",
    "inputFormat": "• Dòng 1 gồm hai số nguyên N và M.\n• Dòng 2 gồm N số nguyên trong mảng A[].\n• Dòng 3 gồm M số nguyên trong mảng B[].",
    "outputFormat": "In ra tập hợp của 2 mảng theo thứ tự giảm dần, các số cách nhau một dấu cách.",
    "examplesInline": [
      "A = [7, 9, 2, 0, 0, 5, 6, 4, 7], B = [9, 7, 3, 4, 5, 7] → Đầu ra: 9 7 6 5 4 3 2 0"
    ],
    "constraints": [
      "1 ≤ N, M ≤ 10^5",
      "-10^9 ≤ A[i], B[i] ≤ 10^9"
    ],
    "note": "Chú ý thứ tự in của bài này là GIẢM DẦN (từ lớn về nhỏ) và mảng có thể chứa cả số âm.",
    "hints": [
      "Đưa tất cả phần tử của cả mảng A và mảng B vào chung một `set` để loại bỏ trùng lặp.",
      "Sử dụng `sorted(u, reverse=True)` để sắp xếp tập hợp theo thứ tự giảm dần.",
      "Chú ý dùng `map(int, ...)` trước khi sắp xếp (không sắp xếp trên chuỗi vì `'-10' > '-2'` theo thứ tự từ điển!)."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\n\ntokens = list(map(int, sys.stdin.read().split()))\nn, m = tokens[0], tokens[1]\nu = set(tokens[2:2 + n]) | set(tokens[2 + n:2 + n + m])\nprint(' '.join(map(str, sorted(u, reverse=True))))",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "9 6\n7 9 2 0 0 5 6 4 7\n9 7 3 4 5 7",
        "expectedOutput": "9 7 6 5 4 3 2 0",
        "explanation": "Tập hợp các phần tử xuất hiện ở A hoặc B là {0, 2, 3, 4, 5, 6, 7, 9}, sắp xếp giảm dần được: 9 7 6 5 4 3 2 0."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "3 3\n-5 -10 0\n-1 -5 10",
        "expectedOutput": "10 0 -1 -5 -10"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1 1\n100\n100",
        "expectedOutput": "100"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "4 5\n1000000000 -1000000000 5 5\n0 5 -1000000000 99 -99",
        "expectedOutput": "1000000000 99 5 0 -99 -1000000000"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "5 2\n1 2 3 4 5\n6 7",
        "expectedOutput": "7 6 5 4 3 2 1"
      }
    ]
  },
  {
    "id": 6,
    "code": "SM10",
    "topic": "Set & Map",
    "difficulty": "Dễ",
    "title": "[Set Map]. Bài 10. Intersection",
    "description": "Cho mảng A[] và B[] lần lượt gồm N và M số nguyên. Nhiệm vụ của bạn là tìm tập giao (Intersection) của 2 mảng này và in ra theo đúng thứ tự xuất hiện trong mảng A[].",
    "inputFormat": "• Dòng 1 gồm hai số nguyên N và M.\n• Dòng 2 gồm N số nguyên trong mảng A[].\n• Dòng 3 gồm M số nguyên trong mảng B[].",
    "outputFormat": "In ra tập giao của 2 mảng theo thứ tự xuất hiện trong mảng A[] (mỗi giá trị chung chỉ in một lần).",
    "examplesInline": [
      "A = [7, 5, 0, 0, 1, 6, 2, 7, 3], B = [6, 4, 9, 4, 2, 8, 3, 5] → Đầu ra: 5 6 2 3"
    ],
    "constraints": [
      "1 ≤ N, M ≤ 10^5",
      "-10^9 ≤ A[i], B[i] ≤ 10^9"
    ],
    "note": "Không sắp xếp kết quả! Kết quả phải giữ đúng thứ tự xuất hiện lần đầu tiên của phần tử đó trong mảng A[].",
    "hints": [
      "Chuyển mảng B thành tập hợp `set_b = set(B)` để tra cứu trong O(1).",
      "Tạo thêm `printed = set()` để tránh in lặp lại một số xuất hiện nhiều lần trong A.",
      "Duyệt tuần tự từng `x` trong A: nếu `x in set_b` và `x not in printed`, thêm `x` vào kết quả và `printed.add(x)`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\n\ntokens = list(map(int, sys.stdin.read().split()))\nn, m = tokens[0], tokens[1]\na = tokens[2:2 + n]\nsb = set(tokens[2 + n:2 + n + m])\nseen = set()\nout = []\nfor x in a:\n    if x in sb and x not in seen:\n        seen.add(x)\n        out.append(str(x))\nprint(' '.join(out))",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "9 8\n7 5 0 0 1 6 2 7 3\n6 4 9 4 2 8 3 5",
        "expectedOutput": "5 6 2 3",
        "explanation": "Các phần tử vừa có mặt ở A vừa có mặt ở B là 5, 6, 2, 3 theo đúng thứ tự xuất hiện từ trái sang phải trong mảng A."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "6 5\n10 20 10 30 20 40\n40 20 99 10 10",
        "expectedOutput": "10 20 40"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "5 4\n-3 -1 -3 0 8\n8 -3 100 -1",
        "expectedOutput": "-3 -1 8"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "4 4\n9 8 7 6\n6 7 8 9",
        "expectedOutput": "9 8 7 6"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "3 3\n1000000000 -1000000000 0\n0 5 1000000000",
        "expectedOutput": "1000000000 0"
      }
    ]
  },
  {
    "id": 7,
    "code": "SM11",
    "topic": "Set & Map",
    "difficulty": "Dễ",
    "title": "[Set Map]. Bài 11. Difference",
    "description": "Cho mảng A[] và B[] lần lượt gồm N và M số nguyên. Nhiệm vụ của bạn là tìm những phần tử xuất hiện trong mảng thứ nhất (A[]) nhưng không xuất hiện trong mảng thứ hai (B[]), liệt kê theo thứ tự từ bé đến lớn.",
    "inputFormat": "• Dòng 1 gồm hai số nguyên N và M.\n• Dòng 2 gồm N số nguyên trong mảng A[].\n• Dòng 3 gồm M số nguyên trong mảng B[].",
    "outputFormat": "In ra các phần tử phân biệt thuộc A nhưng không thuộc B theo thứ tự tăng dần.",
    "examplesInline": [
      "A = [1, 9, 3, 8, 0, 7], B = [3, 1, 7, 3, 7, 5] → Đầu ra: 0 8 9"
    ],
    "constraints": [
      "1 ≤ N, M ≤ 10^5",
      "-10^9 ≤ A[i], B[i] ≤ 10^9"
    ],
    "note": "Mỗi giá trị thỏa mãn chỉ in một lần duy nhất và sắp xếp theo thứ tự tăng dần.",
    "hints": [
      "Dùng 2 tập hợp `sa = set(A)` và `sb = set(B)`.",
      "Phép hiệu tập hợp `sa - sb` trả về các phần tử thuộc `sa` mà không thuộc `sb`.",
      "Dùng `sorted(sa - sb)` để sắp xếp tăng dần trước khi in."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\n\ntokens = list(map(int, sys.stdin.read().split()))\nn, m = tokens[0], tokens[1]\nsa = set(tokens[2:2 + n])\nsb = set(tokens[2 + n:2 + n + m])\nprint(' '.join(map(str, sorted(sa - sb))))",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "6 6\n1 9 3 8 0 7\n3 1 7 3 7 5",
        "expectedOutput": "0 8 9",
        "explanation": "Trong mảng A có các số {0, 1, 3, 7, 8, 9}. Loại bỏ các số có trong B là {1, 3, 7}, còn lại {0, 8, 9}."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "5 3\n5 5 2 2 -4\n2 9 10",
        "expectedOutput": "-4 5"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "4 2\n-100 -50 0 50\n0 50",
        "expectedOutput": "-100 -50"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "6 4\n10 20 30 10 20 40\n10 30 50 60",
        "expectedOutput": "20 40"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "3 1\n1000000000 -1000000000 0\n0",
        "expectedOutput": "-1000000000 1000000000"
      }
    ]
  },
  {
    "id": 8,
    "code": "SM12",
    "topic": "Set & Map",
    "difficulty": "Dễ",
    "title": "[Set Map]. Bài 12. Symmetric difference",
    "description": "Cho mảng A[] và B[] lần lượt gồm N và M số nguyên. Nhiệm vụ của bạn là tìm những phần tử chỉ xuất hiện ở đúng 1 trong 2 mảng nhưng không được xuất hiện đồng thời ở cả 2 mảng (Hiệu đối xứng).",
    "inputFormat": "• Dòng 1 gồm hai số nguyên N và M.\n• Dòng 2 gồm N số nguyên trong mảng A[].\n• Dòng 3 gồm M số nguyên trong mảng B[].",
    "outputFormat": "In ra đáp án của bài toán theo thứ tự từ bé đến lớn (mỗi giá trị phân biệt liệt kê một lần).",
    "examplesInline": [
      "A = [9, 0, 2, 3, 9, 7, 8, 1, 4], B = [1, 0, 2, 1, 1, 2, 0, 5] → Đầu ra: 3 4 5 7 8 9"
    ],
    "constraints": [
      "1 ≤ N, M ≤ 10^5",
      "-10^9 ≤ A[i], B[i] ≤ 10^9"
    ],
    "note": "Một phần tử xuất hiện nhiều lần trong cùng mảng A (như số 9) nhưng không xuất hiện trong mảng B thì vẫn thuộc hiệu đối xứng và được in ra 1 lần.",
    "hints": [
      "Đầu tiên loại bỏ phần tử trùng trong nội bộ từng mảng bằng `sa = set(A)` và `sb = set(B)`.",
      "Toán tử hiệu đối xứng trong Python là `sa ^ sb` (tương đương `(sa - sb) | (sb - sa)`).",
      "Sắp xếp kết quả bằng `sorted(sa ^ sb)` rồi in ra."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\n\ntokens = list(map(int, sys.stdin.read().split()))\nn, m = tokens[0], tokens[1]\nsa = set(tokens[2:2 + n])\nsb = set(tokens[2 + n:2 + n + m])\nprint(' '.join(map(str, sorted(sa ^ sb))))",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "9 8\n9 0 2 3 9 7 8 1 4\n1 0 2 1 1 2 0 5",
        "expectedOutput": "3 4 5 7 8 9",
        "explanation": "Các số chung của cả hai mảng là {0, 1, 2} bị loại bỏ; các số chỉ thuộc A là {3, 4, 7, 8, 9} và chỉ thuộc B là {5}, gộp lại sắp tăng dần được: 3 4 5 7 8 9."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "4 4\n1 2 3 4\n3 4 5 6",
        "expectedOutput": "1 2 5 6"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "5 3\n-10 -5 0 5 10\n-5 0 5",
        "expectedOutput": "-10 10"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "3 3\n7 7 7\n8 8 8",
        "expectedOutput": "7 8"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "4 5\n1000000000 -1000000000 1 2\n1 2 3 -1000000000 99",
        "expectedOutput": "3 99 1000000000"
      }
    ]
  },
  {
    "id": 9,
    "code": "SM13",
    "topic": "Set & Map",
    "difficulty": "Trung bình",
    "title": "[Set Map]. Bài 13. Loại trừ",
    "description": "Cho mảng A[] và B[] có N và M phần tử là các số nguyên. Hãy tìm các phần tử xuất hiện trong mảng 1 mà không xuất hiện trong mảng 2 với giới hạn dữ liệu lớn.",
    "inputFormat": "Dòng đầu tiên là N và M; Dòng thứ 2 là N số của mảng A[]; Dòng thứ 3 là M số của mảng B[].",
    "outputFormat": "In ra các số xuất hiện trong mảng 1 mà không xuất hiện trong mảng 2 theo thứ tự từ bé đến lớn, mỗi giá trị thỏa mãn chỉ liệt kê 1 lần.",
    "examplesInline": [
      "A = [1, 2, 3], B = [1, 2, 4, 5] → Đầu ra: 3"
    ],
    "constraints": [
      "1 ≤ N, M ≤ 10^6",
      "-10^9 ≤ A[i], B[i] ≤ 10^9"
    ],
    "note": "Với N, M lên đến 10^6, cần đọc dữ liệu nhanh qua `sys.stdin.read().split()` và dùng cấu trúc tập hợp băm `set` để đảm bảo thời gian tuyến tính.",
    "hints": [
      "Sử dụng `sys.stdin.read().split()` để đọc nhanh hàng triệu số nguyên trong một lần.",
      "Tạo `sa = set(A)` và `sb = set(B)` rồi tính `sorted(sa - sb)`.",
      "Tránh dùng vòng lặp kiểm tra `x not in list_B` vì độ phức tạp O(N × M) sẽ bị quá thời gian (TLE)."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\n\ntokens = list(map(int, sys.stdin.read().split()))\nn, m = tokens[0], tokens[1]\nsa = set(tokens[2:2 + n])\nsb = set(tokens[2 + n:2 + n + m])\nprint(' '.join(map(str, sorted(sa - sb))))",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3 4\n1 2 3\n1 2 4 5",
        "expectedOutput": "3",
        "explanation": "Phần tử 1 và 2 đều có mặt trong mảng B nên bị loại trừ, chỉ còn lại phần tử 3."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "7 4\n9 1 5 9 1 -3 0\n1 9 100 200",
        "expectedOutput": "-3 0 5"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "5 5\n10 20 30 40 50\n20 40 60 80 100",
        "expectedOutput": "10 30 50"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "6 2\n-1000000000 0 1000000000 -5 -5 7\n0 7",
        "expectedOutput": "-1000000000 -5 1000000000"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "4 3\n8 8 8 2\n1 3 5",
        "expectedOutput": "2 8"
      }
    ]
  },
  {
    "id": 10,
    "code": "ARR09",
    "topic": "Mảng 1 Chiều",
    "difficulty": "Trung bình",
    "title": "[Mảng 1 Chiều]. Bài 9. Đếm tần suất",
    "description": "Cho mảng các số nguyên không âm gồm N phần tử, thực hiện đếm tần suất xuất hiện của các phần tử và in kết quả theo hai thứ tự quy định.",
    "inputFormat": "Dòng đầu tiên là số lượng phần tử N trong mảng.\nDòng thứ 2 là N phần tử số nguyên không âm trong mảng.",
    "outputFormat": "• Đầu tiên, in ra giá trị và tần suất xuất hiện của các phần tử theo thứ tự giá trị từ nhỏ tới lớn (mỗi phần tử một dòng: `<giá_trị> <tần_suất>`).\n• Sau đó bỏ trống đúng 1 dòng.\n• Tiếp theo, in ra giá trị và tần suất xuất hiện của các phần tử theo thứ tự xuất hiện lần đầu trong mảng (mỗi giá trị chỉ liệt kê 1 lần).",
    "examplesInline": [
      "N = 8, A = [2, 1, 2, 3, 4, 8, 2, 3] → Phần 1 in theo thứ tự 1, 2, 3, 4, 8; cách 1 dòng trống; Phần 2 in theo thứ tự 2, 1, 3, 4, 8"
    ],
    "constraints": [
      "2 ≤ N ≤ 10^6",
      "0 ≤ A[i] ≤ 10^7"
    ],
    "note": "Đừng quên in đúng 1 dòng trống ngăn cách giữa hai phần kết quả!",
    "hints": [
      "Dùng `dict` (hoặc `collections.Counter`) duyệt qua mảng để đếm số lần xuất hiện.",
      "Trong Python 3.7+, `dict` tự động ghi nhớ đúng thứ tự chèn khóa lần đầu tiên!",
      "Khối 1: duyệt `for k in sorted(freq): print(k, freq[k])`. Sau đó gọi `print()` để tạo dòng trống. Khối 2: duyệt `for k, v in freq.items(): print(k, v)`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\n\ntokens = list(map(int, sys.stdin.read().split()))\nn = tokens[0]\nfreq = {}\nfor x in tokens[1:1 + n]:\n    freq[x] = freq.get(x, 0) + 1\n\np1 = [f'{k} {freq[k]}' for k in sorted(freq)]\np2 = [f'{k} {v}' for k, v in freq.items()]\nprint('\\n'.join(p1) + '\\n\\n' + '\\n'.join(p2))",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "8\n2 1 2 3 4 8 2 3",
        "expectedOutput": "1 1\n2 3\n3 2\n4 1\n8 1\n\n2 3\n1 1\n3 2\n4 1\n8 1",
        "explanation": "Số 2 xuất hiện 3 lần, số 3 xuất hiện 2 lần, các số 1, 4, 8 mỗi số xuất hiện 1 lần. Khối đầu in tăng dần theo khóa; khối hai in theo thứ tự gặp lần đầu trong dãy."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "5\n0 10 0 10 0",
        "expectedOutput": "0 3\n10 2\n\n0 3\n10 2"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "6\n9 7 5 3 1 9",
        "expectedOutput": "1 1\n3 1\n5 1\n7 1\n9 2\n\n9 2\n7 1\n5 1\n3 1\n1 1"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "4\n10000000 10000000 5 5",
        "expectedOutput": "5 2\n10000000 2\n\n10000000 2\n5 2"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "7\n4 4 4 4 4 4 4",
        "expectedOutput": "4 7\n\n4 7"
      }
    ]
  },
  {
    "id": 11,
    "code": "ARR10",
    "topic": "Mảng 1 Chiều",
    "difficulty": "Trung bình",
    "title": "[Mảng 1 Chiều]. Bài 10. Tìm hợp và giao của 2 mảng 1",
    "description": "Cho 2 mảng số nguyên a và b gồm n và m phần tử (có thể chưa sắp xếp và có phần tử trùng nhau). Gọi mảng c và d lần lượt là mảng chỉ bao gồm các phần tử khác nhau của a và b. Hãy tìm mảng giao và mảng hợp của c và d, liệt kê theo thứ tự tăng dần.",
    "inputFormat": "• Dòng đầu tiên là số lượng phần tử của 2 dãy n và m.\n• Dòng thứ 2 là n phần tử trong dãy số 1.\n• Dòng thứ 3 là m phần tử trong dãy thứ 2.",
    "outputFormat": "• Dòng đầu tiên in ra mảng GIAO của c và d theo thứ tự tăng dần.\n• Dòng thứ 2 in ra mảng HỢP của c và d theo thứ tự tăng dần.",
    "examplesInline": [
      "a = [1, 2, 1, 2, 7], b = [1, 2, 3, 4, 5, 6] → Giao: 1 2 | Hợp: 1 2 3 4 5 6 7"
    ],
    "constraints": [
      "1 ≤ n, m ≤ 10^6",
      "0 ≤ a[i], b[i] ≤ 10^7"
    ],
    "note": "Chú ý thứ tự dòng của Bài 10: Dòng 1 in GIAO trước, Dòng 2 in HỢP sau!",
    "hints": [
      "Tạo hai tập hợp `sa = set(a)` và `sb = set(b)`.",
      "Dòng 1 (Giao): sắp xếp `sorted(sa & sb)` và in trên một dòng.",
      "Dòng 2 (Hợp): sắp xếp `sorted(sa | sb)` và in trên dòng tiếp theo."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\n\ntokens = list(map(int, sys.stdin.read().split()))\nn, m = tokens[0], tokens[1]\nsa = set(tokens[2:2 + n])\nsb = set(tokens[2 + n:2 + n + m])\nprint(' '.join(map(str, sorted(sa & sb))))\nprint(' '.join(map(str, sorted(sa | sb))))",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5 6\n1 2 1 2 7\n1 2 3 4 5 6",
        "expectedOutput": "1 2\n1 2 3 4 5 6 7",
        "explanation": "Tập phần tử phân biệt của a là {1, 2, 7}, của b là {1, 2, 3, 4, 5, 6}. Giao là {1, 2} và Hợp là {1, 2, 3, 4, 5, 6, 7}."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "4 4\n10 5 10 0\n0 20 5 20",
        "expectedOutput": "0 5\n0 5 10 20"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "3 5\n7 7 7\n1 3 5 7 9",
        "expectedOutput": "7\n1 3 5 7 9"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "6 4\n9 8 7 6 5 4\n4 6 8 10",
        "expectedOutput": "4 6 8\n4 5 6 7 8 9 10"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "2 2\n10000000 0\n0 9999999",
        "expectedOutput": "0\n0 9999999 10000000"
      }
    ]
  },
  {
    "id": 12,
    "code": "ARR11",
    "topic": "Mảng 1 Chiều",
    "difficulty": "Trung bình",
    "title": "[Mảng 1 Chiều]. Bài 11. Tìm hợp và giao của 2 mảng 2",
    "description": "Cho 2 mảng số nguyên a và b gồm n và m phần tử. Các phần tử trong cùng một mảng là đôi một khác nhau và cả hai mảng đều đã được sắp xếp theo thứ tự tăng dần. Hãy tìm mảng hợp và mảng giao của 2 mảng.",
    "inputFormat": "• Dòng đầu tiên là số lượng phần tử của 2 dãy n và m.\n• Dòng thứ 2 là n phần tử tăng dần trong dãy số 1.\n• Dòng thứ 3 là m phần tử tăng dần trong dãy thứ 2.",
    "outputFormat": "• Dòng đầu tiên in ra mảng HỢP của 2 mảng theo thứ tự tăng dần.\n• Dòng thứ 2 in ra mảng GIAO của 2 mảng theo thứ tự tăng dần.",
    "examplesInline": [
      "a = [1, 2, 3, 4], b = [2, 3, 5, 6, 7] → Hợp: 1 2 3 4 5 6 7 | Giao: 2 3"
    ],
    "constraints": [
      "1 ≤ n, m ≤ 10^7",
      "-10^7 ≤ a[i], b[i] ≤ 10^7"
    ],
    "note": "Chú ý thứ tự dòng của Bài 11 ngược với Bài 10: Dòng 1 in HỢP trước, Dòng 2 in GIAO sau! Ngoài ra mảng có thể chứa số âm.",
    "hints": [
      "Cách chuẩn O(n + m): Dùng hai con trỏ `i = 0`, `j = 0` duyệt song song trên hai mảng đã sắp xếp.",
      "Nếu `a[i] == b[j]`: thêm vào cả Hợp và Giao, tăng cả `i` và `j`. Nếu `a[i] < b[j]`: thêm `a[i]` vào Hợp và tăng `i`; ngược lại thêm `b[j]` vào Hợp và tăng `j`.",
      "Sau vòng lặp, nối nốt các phần tử còn lại của mảng chưa duyệt hết vào mảng Hợp."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\n\ntokens = list(map(int, sys.stdin.read().split()))\nn, m = tokens[0], tokens[1]\na = tokens[2:2 + n]\nb = tokens[2 + n:2 + n + m]\ni = j = 0\nuni = []\ninter = []\nwhile i < n and j < m:\n    if a[i] == b[j]:\n        uni.append(str(a[i]))\n        inter.append(str(a[i]))\n        i += 1\n        j += 1\n    elif a[i] < b[j]:\n        uni.append(str(a[i]))\n        i += 1\n    else:\n        uni.append(str(b[j]))\n        j += 1\nwhile i < n:\n    uni.append(str(a[i]))\n    i += 1\nwhile j < m:\n    uni.append(str(b[j]))\n    j += 1\nprint(' '.join(uni))\nprint(' '.join(inter))",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "4 5\n1 2 3 4\n2 3 5 6 7",
        "expectedOutput": "1 2 3 4 5 6 7\n2 3",
        "explanation": "Vì hai mảng đã tăng dần sẵn, có thể dùng kỹ thuật 2 con trỏ trộn hai dãy trong O(n + m): Hợp là [1, 2, 3, 4, 5, 6, 7], Giao là [2, 3]."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "4 4\n-10 -5 0 5\n-5 0 5 10",
        "expectedOutput": "-10 -5 0 5 10\n-5 0 5"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "3 3\n1 3 5\n2 3 4",
        "expectedOutput": "1 2 3 4 5\n3"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "5 2\n-10000000 -1 0 1 10000000\n-10000000 10000000",
        "expectedOutput": "-10000000 -1 0 1 10000000\n-10000000 10000000"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1 4\n7\n1 5 7 9",
        "expectedOutput": "1 5 7 9\n7"
      }
    ]
  },
  {
    "id": 13,
    "code": "ARR12",
    "topic": "Mảng 1 Chiều",
    "difficulty": "Trung bình",
    "title": "[Mảng 1 Chiều]. Bài 12. Đếm tần suất số nguyên tố",
    "description": "Cho một dãy số nguyên chưa biết trước số lượng phần tử, hãy đếm tần suất xuất hiện của các số nguyên tố trong dãy và in ra theo đúng thứ tự xuất hiện lần đầu tiên trong dãy.",
    "inputFormat": "Gồm một hoặc nhiều dòng chứa các số nguyên không âm trong dãy (đọc tới cuối luồng nhập EOF).",
    "outputFormat": "In ra các số nguyên tố trong dãy kèm theo tần suất của nó trên từng dòng (`<số_nguyên_tố> <tần_suất>`) theo thứ tự xuất hiện trong dãy.",
    "examplesInline": [
      "Đầu vào: 2 3 5 3 2 5 1 → Đầu ra: 2 2, 3 2, 5 2 (trên từng dòng; số 1 không phải số nguyên tố)"
    ],
    "constraints": [
      "Dãy không quá 10.000 số nguyên không âm.",
      "Các số trong dãy là số nguyên không âm không quá 10^9."
    ],
    "note": "Đề bài KHÔNG cho trước số lượng phần tử N ở dòng đầu và dữ liệu có thể nằm trên nhiều dòng, vì vậy hãy dùng `sys.stdin.read().split()`. Ngoài ra số lên tới 10^9 nên cần kiểm tra nguyên tố bằng vòng lặp tới căn bậc hai `isqrt(x)`.",
    "hints": [
      "Đọc toàn bộ các số từ luồng đầu vào: `nums = map(int, sys.stdin.read().split())`.",
      "Viết hàm `is_prime(n)` kiểm tra `n >= 2` và thử ước đến `math.isqrt(n)`.",
      "Tối ưu: Nếu `x` đã có sẵn trong từ điển `prime_freq` thì chỉ cần cộng `prime_freq[x] += 1` mà không cần gọi lại `is_prime(x)`!"
    ],
    "starterPython": "import sys\nimport math\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\nimport math\n\ndef is_prime(n: int) -> bool:\n    if n < 2:\n        return False\n    if n < 4:\n        return True\n    if n % 2 == 0 or n % 3 == 0:\n        return False\n    r = math.isqrt(n)\n    i = 5\n    while i <= r:\n        if n % i == 0 or n % (i + 2) == 0:\n            return False\n        i += 6\n    return True\n\nfreq = {}\nfor tok in sys.stdin.read().split():\n    x = int(tok)\n    if x in freq:\n        freq[x] += 1\n    elif is_prime(x):\n        freq[x] = 1\n\nprint('\\n'.join(f'{k} {v}' for k, v in freq.items()))",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "2 3 5 3 2 5 1",
        "expectedOutput": "2 2\n3 2\n5 2",
        "explanation": "Các số nguyên tố trong dãy [2, 3, 5, 3, 2, 5, 1] theo thứ tự xuất hiện là 2 (2 lần), 3 (2 lần), 5 (2 lần). Số 1 không phải là số nguyên tố."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "0 1 4 6 8 9 11\n13 11 2 9 49 121 2",
        "expectedOutput": "11 2\n13 1\n2 2"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "999999937 1000000000 999999937\n17 19 17",
        "expectedOutput": "999999937 2\n17 2\n19 1"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "7 7 7\n7 7",
        "expectedOutput": "7 5"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "29   31   25   31\n   2   29   15   29",
        "expectedOutput": "29 3\n31 2\n2 1"
      }
    ]
  },
  {
    "id": 14,
    "code": "ARR14",
    "topic": "Mảng 1 Chiều",
    "difficulty": "Khá",
    "title": "[Mảng 1 Chiều]. Bài 14. Liệt kê và đếm",
    "description": "Cho một dãy các số nguyên dương không quá 9 chữ số, mỗi số cách nhau vài khoảng trống và có thể xuống dòng. Hãy tìm các số không giảm (các chữ số theo thứ tự từ trái qua phải tạo thành dãy không giảm, tức chữ số đứng trước nhỏ hơn hoặc bằng chữ số đứng ngay sau) và đếm số lần xuất hiện của các số đó.",
    "inputFormat": "Gồm một hoặc nhiều dòng chứa dãy các số nguyên dương không quá 9 chữ số (đọc tới cuối luồng nhập EOF).",
    "outputFormat": "Ghi ra các số không giảm kèm theo số lần xuất hiện (`<số> <tần_suất>`). Các số được sắp xếp theo số lần xuất hiện giảm dần; nếu nhiều số có cùng số lần xuất hiện thì số có giá trị nhỏ hơn xếp trước.",
    "examplesInline": [
      "Đầu vào: 888 289 123 / 321 54 888 → Đầu ra: 888 2, 123 1, 289 1 (321 và 54 bị loại vì có chữ số giảm)"
    ],
    "constraints": [
      "Dãy không quá 100.000 số.",
      "Các số đều nguyên dương và không quá 9 chữ số (1 ≤ x ≤ 999.999.999)."
    ],
    "note": "Lưu ý: Khi hai số có cùng tần suất xuất hiện, phải so sánh theo GIÁ TRỊ SỐ NGUYÊN (`int`) tăng dần (ví dụ 59 < 123), không so sánh theo thứ tự chuỗi ký tự (`'123' < '59'`)!",
    "hints": [
      "Đọc hết các token chuỗi bằng `tokens = sys.stdin.read().split()`.",
      "Một chuỗi số `s` là số không giảm khi mọi vị trí `i` từ `0` đến `len(s) - 2` đều thỏa `s[i] <= s[i + 1]` (mọi số có 1 chữ số đều là số không giảm!).",
      "Lưu tần suất với khóa là số nguyên `val = int(s)`, sau đó sắp xếp `sorted(freq.items(), key=lambda item: (-item[1], item[0]))`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\n\nfreq = {}\nfor s in sys.stdin.read().split():\n    ok = True\n    for i in range(len(s) - 1):\n        if s[i] > s[i + 1]:\n            ok = False\n            break\n    if ok:\n        val = int(s)\n        freq[val] = freq.get(val, 0) + 1\n\nans = sorted(freq.items(), key=lambda kv: (-kv[1], kv[0]))\nprint('\\n'.join(f'{k} {v}' for k, v in ans))",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "888 289 123\n321 54 888",
        "expectedOutput": "888 2\n123 1\n289 1",
        "explanation": "Trong dãy có 888 (xuất hiện 2 lần), 289 (1 lần), 123 (1 lần) là các số không giảm. Sắp xếp tần suất giảm dần, bằng nhau xét số nhỏ trước: 888 2, rồi 123 1, rồi 289 1."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "59   123   59\n  9   123   9   9  43",
        "expectedOutput": "9 3\n59 2\n123 2"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "111111111 123456789 987654321\n123456789 7",
        "expectedOutput": "123456789 2\n7 1\n111111111 1"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1 2 3 2 1\n10 20 11 22 11",
        "expectedOutput": "1 2\n2 2\n11 2\n3 1\n22 1"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "44 333 44 333 5\n5 5 99",
        "expectedOutput": "5 3\n44 2\n333 2\n99 1"
      }
    ]
  }
];
