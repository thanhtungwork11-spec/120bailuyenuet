// Bộ 22 bài tập Luyện Viết Code — Bài 6: Week 6 (List, Tuple, Dictionary & Ma trận 2D)
window.CODING6_PROBLEMS = [
  {
    "id": 1,
    "code": "W6A1",
    "topic": "List & Biến đổi dãy",
    "difficulty": "Dễ",
    "title": "[W6A1]. Loại bỏ phần tử trùng giữ nguyên thứ tự",
    "description": "Nhập vào một dòng gồm các số nguyên. Hãy loại bỏ các phần tử trùng lặp nhưng vẫn giữ nguyên thứ tự xuất hiện đầu tiên, rồi in ra kết quả đúng định dạng `list` của Python (ví dụ `[1, 2, 3]`).",
    "inputFormat": "Một dòng duy nhất chứa các số nguyên cách nhau bởi dấu cách.",
    "outputFormat": "In ra danh sách kết quả đúng dạng `list` Python.",
    "examplesInline": [
      "Đầu vào: 1 2 2 3 1 4 → Đầu ra: [1, 2, 3, 4]",
      "Đầu vào: 10 9 8 9 10 8 7 → Đầu ra: [10, 9, 8, 7]"
    ],
    "constraints": [
      "Dãy gồm ít nhất 1 số nguyên."
    ],
    "note": "Trong Python 3.7+, `list(dict.fromkeys(nums))` giữ nguyên thứ tự xuất hiện đầu tiên trong O(N).",
    "hints": [
      "Đọc dãy số nguyên bằng `nums = list(map(int, input().split()))`.",
      "Dùng tập `seen = set()` và danh sách `res = []`: chỉ thêm `x` vào `res` nếu `x not in seen`.",
      "Hoặc viết gọn 1 dòng: `print(list(dict.fromkeys(nums)))`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "nums = list(map(int, input().split()))\nprint(list(dict.fromkeys(nums)))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "1 2 2 3 1 4",
        "expectedOutput": "[1, 2, 3, 4]",
        "explanation": "Giữ lần xuất hiện đầu tiên của 1, 2, 3, 4."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "10 9 8 9 10 8 7",
        "expectedOutput": "[10, 9, 8, 7]",
        "explanation": "Loại bỏ các giá trị lặp 9, 10, 8."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "5 5 5 5",
        "expectedOutput": "[5]"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "0",
        "expectedOutput": "[0]"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1 2 3 4 5",
        "expectedOutput": "[1, 2, 3, 4, 5]"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "-3 -1 -3 0 -1 5 0",
        "expectedOutput": "[-3, -1, 0, 5]"
      }
    ]
  },
  {
    "id": 2,
    "code": "W6A2",
    "topic": "List & Biến đổi dãy",
    "difficulty": "Dễ",
    "title": "[W6A2]. Danh sách tổng tích lũy (Prefix Sum)",
    "description": "Nhập vào một dòng các số nguyên. Hãy tạo và in ra `list` tổng tích lũy (phần tử thứ `i` bằng tổng các phần tử từ đầu đến vị trí `i`), giữ nguyên thứ tự ban đầu.",
    "inputFormat": "Một dòng duy nhất chứa các số nguyên cách nhau bởi dấu cách.",
    "outputFormat": "In ra danh sách tổng tích lũy đúng định dạng `list` Python.",
    "examplesInline": [
      "Đầu vào: 1 2 3 4 → Đầu ra: [1, 3, 6, 10]",
      "Đầu vào: -1 1 -1 1 → Đầu ra: [-1, 0, -1, 0]"
    ],
    "constraints": [
      "Các phần tử là số nguyên (có thể âm, dương hoặc 0)."
    ],
    "note": "Có thể dùng biến cộng dồn `s += x` trong vòng lặp hoặc `itertools.accumulate(nums)`.",
    "hints": [
      "Khởi tạo biến `total = 0` và danh sách `res = []`.",
      "Duyệt từng số `x` trong mảng: cập nhật `total += x` rồi `res.append(total)`.",
      "In trực tiếp `print(res)` để đúng định dạng `list` Python."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "nums = list(map(int, input().split()))\nres = []\ntotal = 0\nfor x in nums:\n    total += x\n    res.append(total)\nprint(res)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "1 2 3 4",
        "expectedOutput": "[1, 3, 6, 10]",
        "explanation": "1, 1+2=3, 3+3=6, 6+4=10."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "-1 1 -1 1",
        "expectedOutput": "[-1, 0, -1, 0]",
        "explanation": "Tổng cộng dồn dao động giữa -1 và 0."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "0 0 0",
        "expectedOutput": "[0, 0, 0]"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "5",
        "expectedOutput": "[5]"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "10 -5 10",
        "expectedOutput": "[10, 5, 15]"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "-10 -20 30 5",
        "expectedOutput": "[-10, -30, 0, 5]"
      }
    ]
  },
  {
    "id": 3,
    "code": "W6A3",
    "topic": "Tuple & Xoay mảng",
    "difficulty": "Dễ",
    "title": "[W6A3]. Xoay trái tuple k vị trí",
    "description": "Nhập vào một `tuple` số nguyên trên dòng đầu và số nguyên không âm `k` ở dòng kế tiếp. Hãy in ra `tuple` sau khi xoay trái `k` vị trí (giữ nguyên thứ tự tương đối sau xoay, không sắp xếp).",
    "inputFormat": "Dòng 1: các số nguyên cách nhau bởi dấu cách.\nDòng 2: số nguyên `k` (số vị trí cần xoay trái).",
    "outputFormat": "In ra `tuple` kết quả đúng định dạng Python (ví dụ `(3, 4, 5, 1, 2)` hoặc `(10,)` nếu chỉ có 1 phần tử).",
    "examplesInline": [
      "Đầu vào: 1 2 3 4 5 | k = 2 → Đầu ra: (3, 4, 5, 1, 2)",
      "Đầu vào: 10 | k = 5 → Đầu ra: (10,)"
    ],
    "constraints": [
      "`k` có thể lớn hơn độ dài `tuple`, cần lấy dư `k % len(t)`."
    ],
    "note": "Trong Python, `tuple` có 1 phần tử khi in ra luôn có dấu phẩy ở cuối như `(10,)` — `print(tuple(...))` tự động xử lý đúng định dạng này.",
    "hints": [
      "Tạo tuple: `t = tuple(map(int, input().split()))` và đọc `k = int(input())`.",
      "Chuẩn hóa số bước xoay: `k %= len(t)` (khi `len(t) > 0`).",
      "Xoay trái `k` vị trí bằng cắt lát (slicing): `print(t[k:] + t[:k])`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "t = tuple(map(int, input().split()))\nk = int(input().strip())\nif t:\n    k %= len(t)\n    t = t[k:] + t[:k]\nprint(t)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "1 2 3 4 5\n2",
        "expectedOutput": "(3, 4, 5, 1, 2)",
        "explanation": "Chuyển 2 phần tử đầu (1, 2) xuống cuối."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "10\n5",
        "expectedOutput": "(10,)",
        "explanation": "Tuple 1 phần tử xoay 5 lần vẫn là (10,)."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "0 0 1\n1",
        "expectedOutput": "(0, 1, 0)"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "-1 -2 -3 -4\n3",
        "expectedOutput": "(-4, -1, -2, -3)"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "5 6\n0",
        "expectedOutput": "(5, 6)"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "7 8 9\n10",
        "expectedOutput": "(8, 9, 7)"
      }
    ]
  },
  {
    "id": 4,
    "code": "W6A4",
    "topic": "Dictionary & Ánh xạ",
    "difficulty": "Dễ",
    "title": "[W6A4]. Gom nhóm các cặp key:value vào Dictionary",
    "description": "Nhập vào một dòng gồm các cặp `key:value` cách nhau bởi dấu cách. Hãy tạo một `dictionary` ánh xạ mỗi `key` tới một `list` các `value` (dạng chuỗi) theo đúng thứ tự xuất hiện. Nếu `key` lặp lại thì thêm `value` mới vào cuối `list` của `key` đó.",
    "inputFormat": "Một dòng chứa các cặp `key:value` phân tách bởi dấu cách.",
    "outputFormat": "In ra `dictionary` kết quả theo đúng định dạng Python.",
    "examplesInline": [
      "Đầu vào: a:1 b:2 a:3 → Đầu ra: {'a': ['1', '3'], 'b': ['2']}",
      "Đầu vào: name:Alice name:Bob age:20 → Đầu ra: {'name': ['Alice', 'Bob'], 'age': ['20']}"
    ],
    "constraints": [
      "Mỗi token có đúng dạng `key:value`, giá trị giữ nguyên dưới dạng chuỗi `str`."
    ],
    "note": "Dùng `d.setdefault(k, []).append(v)` giúp code rất gọn và bảo toàn thứ tự xuất hiện của cả key lẫn value.",
    "hints": [
      "Tách từng cặp bằng `input().split()`, sau đó tách `k, v = pair.split(':', 1)`.",
      "Dùng `d.setdefault(k, []).append(v)` để thêm `v` vào danh sách tương ứng với `k`.",
      "In trực tiếp `print(d)`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "d = {}\nfor token in input().split():\n    k, v = token.split(\":\", 1)\n    d.setdefault(k, []).append(v)\nprint(d)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "a:1 b:2 a:3",
        "expectedOutput": "{'a': ['1', '3'], 'b': ['2']}",
        "explanation": "Key 'a' gom ['1', '3'], key 'b' gom ['2']."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "name:Alice name:Bob age:20",
        "expectedOutput": "{'name': ['Alice', 'Bob'], 'age': ['20']}",
        "explanation": "Key 'name' xuất hiện 2 lần với 'Alice' và 'Bob'."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "x:10 y:20 z:30",
        "expectedOutput": "{'x': ['10'], 'y': ['20'], 'z': ['30']}"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "id:1 id:2 id:1",
        "expectedOutput": "{'id': ['1', '2', '1']}"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "k:v",
        "expectedOutput": "{'k': ['v']}"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "lang:py lang:js os:win lang:cpp",
        "expectedOutput": "{'lang': ['py', 'js', 'cpp'], 'os': ['win']}"
      }
    ]
  },
  {
    "id": 5,
    "code": "W6A5",
    "topic": "Dictionary & Ánh xạ",
    "difficulty": "Dễ",
    "title": "[W6A5]. Đếm số dương, số âm và số 0 vào Dictionary",
    "description": "Nhập vào một danh sách số nguyên. Hãy đếm số lượng số dương (`> 0`), số âm (`< 0`) và số bằng `0`, sau đó in ra `dictionary` theo đúng định dạng `{'positives': ..., 'negatives': ..., 'zeros': ...}`.",
    "inputFormat": "Một dòng chứa các số nguyên cách nhau bởi dấu cách.",
    "outputFormat": "In ra `dictionary` gồm đúng 3 khóa `'positives'`, `'negatives'`, `'zeros'` theo thứ tự đó.",
    "examplesInline": [
      "Đầu vào: 1 -2 0 3 -4 0 0 → Đầu ra: {'positives': 2, 'negatives': 2, 'zeros': 3}"
    ],
    "constraints": [
      "Dãy gồm ít nhất 1 số nguyên."
    ],
    "note": "Khởi tạo sẵn `res = {'positives': 0, 'negatives': 0, 'zeros': 0}` để luôn đảm bảo đúng thứ tự 3 key khi in.",
    "hints": [
      "Khởi tạo `res = {'positives': 0, 'negatives': 0, 'zeros': 0}`.",
      "Duyệt từng `x` trong `map(int, input().split())` và tăng bộ đếm tương ứng với `x > 0`, `x < 0` hoặc `x == 0`.",
      "In `print(res)`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "res = {\"positives\": 0, \"negatives\": 0, \"zeros\": 0}\nfor x in map(int, input().split()):\n    if x > 0:\n        res[\"positives\"] += 1\n    elif x < 0:\n        res[\"negatives\"] += 1\n    else:\n        res[\"zeros\"] += 1\nprint(res)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "1 -2 0 3 -4 0 0",
        "expectedOutput": "{'positives': 2, 'negatives': 2, 'zeros': 3}",
        "explanation": "Có 2 số dương (1, 3), 2 số âm (-2, -4) và 3 số 0."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "0 0 0",
        "expectedOutput": "{'positives': 0, 'negatives': 0, 'zeros': 3}"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "-1 -2 -3",
        "expectedOutput": "{'positives': 0, 'negatives': 3, 'zeros': 0}"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "5",
        "expectedOutput": "{'positives': 1, 'negatives': 0, 'zeros': 0}"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1 -1 1 -1",
        "expectedOutput": "{'positives': 2, 'negatives': 2, 'zeros': 0}"
      }
    ]
  },
  {
    "id": 6,
    "code": "W6A6",
    "topic": "List & Biến đổi dãy",
    "difficulty": "Dễ",
    "title": "[W6A6]. Tính tổng các phần tử trong List",
    "description": "Viết chương trình nhập vào một danh sách các số nguyên, sau đó tính và in ra tổng các số trong danh sách đó.",
    "inputFormat": "Một dòng chứa các số nguyên cách nhau bởi dấu cách.",
    "outputFormat": "Một số nguyên duy nhất là tổng các phần tử trong danh sách.",
    "examplesInline": [
      "Đầu vào: 1 2 3 4 → Đầu ra: 10",
      "Đầu vào: -1 -2 3 → Đầu ra: 0"
    ],
    "constraints": [
      "Các phần tử là số nguyên."
    ],
    "note": "Dùng hàm dựng sẵn `sum(map(int, input().split()))`.",
    "hints": [
      "Chuyển dòng nhập thành danh sách số nguyên bằng `list(map(int, input().split()))`.",
      "Tính tổng bằng hàm `sum(...)`.",
      "In kết quả bằng `print(...)`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "print(sum(map(int, input().split())))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "1 2 3 4",
        "expectedOutput": "10",
        "explanation": "1 + 2 + 3 + 4 = 10."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "-1 -2 3",
        "expectedOutput": "0",
        "explanation": "-1 + (-2) + 3 = 0."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "0 0 0",
        "expectedOutput": "0"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "10",
        "expectedOutput": "10"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "100 200 300",
        "expectedOutput": "600"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "-50 25 -10 5",
        "expectedOutput": "-30"
      }
    ]
  },
  {
    "id": 7,
    "code": "W6A7",
    "topic": "Tuple & Xoay mảng",
    "difficulty": "Dễ",
    "title": "[W6A7]. Phần tử đầu, cuối và tuple đảo ngược",
    "description": "Viết chương trình nhập vào một `tuple` các phần tử (tách bởi dấu cách, lưu dưới dạng chuỗi `str`), sau đó in ra phần tử đầu tiên, phần tử cuối cùng và `tuple` đảo ngược trên cùng một dòng cách nhau bởi một dấu cách.",
    "inputFormat": "Một dòng chứa các phần tử (số hoặc chữ) cách nhau bởi dấu cách.",
    "outputFormat": "In trên một dòng: `<phần tử đầu> <phần tử cuối> <tuple đảo ngược>` (các phần tử bên trong tuple đảo ngược giữ dạng chuỗi `str`).",
    "examplesInline": [
      "Đầu vào: 5 8 2 7 1 4 → Đầu ra: 5 4 ('4', '1', '7', '2', '8', '5')",
      "Đầu vào: a b c → Đầu ra: a c ('c', 'b', 'a')"
    ],
    "constraints": [
      "Tuple gồm ít nhất 1 phần tử."
    ],
    "note": "Chú ý giữ các phần tử ở kiểu chuỗi `str` (`t = tuple(input().split())`) để xử lý được cả số lẫn chữ và khớp đúng dấu nháy đơn trong tuple đầu ra.",
    "hints": [
      "Đọc tuple chuỗi: `t = tuple(input().split())`.",
      "Phần tử đầu là `t[0]`, phần tử cuối là `t[-1]` và tuple đảo ngược là `t[::-1]`.",
      "In ra bằng `print(t[0], t[-1], t[::-1])`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "t = tuple(input().split())\nprint(t[0], t[-1], t[::-1])\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5 8 2 7 1 4",
        "expectedOutput": "5 4 ('4', '1', '7', '2', '8', '5')",
        "explanation": "Đầu là 5, cuối là 4, đảo ngược thành ('4', '1', '7', '2', '8', '5')."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "a b c",
        "expectedOutput": "a c ('c', 'b', 'a')",
        "explanation": "Đầu là a, cuối là c, đảo ngược thành ('c', 'b', 'a')."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1",
        "expectedOutput": "1 1 ('1',)"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "10 20",
        "expectedOutput": "10 20 ('20', '10')"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "3 6 9",
        "expectedOutput": "3 9 ('9', '6', '3')"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "py uet 2026",
        "expectedOutput": "py 2026 ('2026', 'uet', 'py')"
      }
    ]
  },
  {
    "id": 8,
    "code": "W6A8",
    "topic": "Dictionary & Ánh xạ",
    "difficulty": "Dễ",
    "title": "[W6A8]. Đếm tần suất xuất hiện của các chuỗi",
    "description": "Viết chương trình nhập vào một danh sách các chuỗi cách nhau bởi dấu cách, sau đó đếm số lần xuất hiện của từng chuỗi và lưu vào `dictionary` theo thứ tự xuất hiện đầu tiên rồi in ra.",
    "inputFormat": "Một dòng chứa các chuỗi cách nhau bởi dấu cách.",
    "outputFormat": "In ra `dictionary` ánh xạ mỗi chuỗi tới số lần xuất hiện của nó.",
    "examplesInline": [
      "Đầu vào: apple banana apple → Đầu ra: {'apple': 2, 'banana': 1}",
      "Đầu vào: cat cat mouse dog dog cat bird → Đầu ra: {'cat': 3, 'mouse': 1, 'dog': 2, 'bird': 1}"
    ],
    "constraints": [
      "Các chuỗi phân tách bằng khoảng trắng."
    ],
    "note": "Trong Python 3.7+, `dict` tự động giữ thứ tự thêm khóa lần đầu tiên.",
    "hints": [
      "Tách danh sách chuỗi bằng `words = input().split()`.",
      "Khởi tạo `cnt = {}` và lặp `for w in words: cnt[w] = cnt.get(w, 0) + 1`.",
      "In trực tiếp `print(cnt)`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "cnt = {}\nfor w in input().split():\n    cnt[w] = cnt.get(w, 0) + 1\nprint(cnt)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "apple banana apple",
        "expectedOutput": "{'apple': 2, 'banana': 1}",
        "explanation": "apple xuất hiện 2 lần, banana xuất hiện 1 lần."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "cat cat mouse dog dog cat bird",
        "expectedOutput": "{'cat': 3, 'mouse': 1, 'dog': 2, 'bird': 1}",
        "explanation": "Giữ thứ tự xuất hiện đầu tiên: cat, mouse, dog, bird."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "a b a a c",
        "expectedOutput": "{'a': 3, 'b': 1, 'c': 1}"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "x y z x y z",
        "expectedOutput": "{'x': 2, 'y': 2, 'z': 2}"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1 2 2 1 3 1",
        "expectedOutput": "{'1': 3, '2': 2, '3': 1}"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "solo",
        "expectedOutput": "{'solo': 1}"
      }
    ]
  },
  {
    "id": 9,
    "code": "W6A9",
    "topic": "Dictionary & Ánh xạ",
    "difficulty": "Trung bình",
    "title": "[W6A9]. Gộp hai Dictionary và cộng giá trị trùng key",
    "description": "Viết chương trình nhập vào hai `dictionary` (trên 2 dòng, viết theo cú pháp literal Python). Hãy gộp chúng thành một `dictionary` mới trong đó nếu một `key` xuất hiện ở cả hai `dict` thì cộng giá trị lại, nếu chỉ có ở một `dict` thì giữ nguyên. In ra `dictionary` mới với các `key` được sắp xếp tăng dần theo thứ tự từ điển.",
    "inputFormat": "Gồm 2 dòng, mỗi dòng chứa một `dictionary` Python (ví dụ `{'a': 1, 'b': 2}` hoặc `{}`).",
    "outputFormat": "In ra `dictionary` sau khi gộp và sắp xếp tăng dần theo `key`.",
    "examplesInline": [
      "Đầu vào: {'a': 1, 'b': 2} và {'c': 3, 'b': 4} → Đầu ra: {'a': 1, 'b': 6, 'c': 3}"
    ],
    "constraints": [
      "Các giá trị trong dictionary là số nguyên."
    ],
    "note": "Dùng `ast.literal_eval(input().strip())` để phân tích chuỗi `dictionary` an toàn (không nên dùng `eval`).",
    "hints": [
      "Đọc 2 dict bằng `d1 = ast.literal_eval(input().strip())` và `d2 = ast.literal_eval(input().strip())`.",
      "Gộp vào `merged = dict(d1)`, sau đó duyệt `for k, v in d2.items(): merged[k] = merged.get(k, 0) + v`.",
      "Sắp xếp theo key: `res = {k: merged[k] for k in sorted(merged)}` rồi in `print(res)`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "import ast\n\nd1 = ast.literal_eval(input().strip())\nd2 = ast.literal_eval(input().strip())\nmerged = dict(d1)\nfor k, v in d2.items():\n    merged[k] = merged.get(k, 0) + v\nres = {k: merged[k] for k in sorted(merged)}\nprint(res)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "{'a': 1, 'b': 2}\n{'c': 3, 'b': 4}",
        "expectedOutput": "{'a': 1, 'b': 6, 'c': 3}",
        "explanation": "Key 'b' trùng nhau → 2 + 4 = 6, sắp xếp key a, b, c."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "{'k': 1}\n{'m': 2, 'n': 3, 'k': 4}",
        "expectedOutput": "{'k': 5, 'm': 2, 'n': 3}",
        "explanation": "Key 'k' cộng thành 5, sắp xếp k < m < n."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "{'a': 1}\n{'a': 2}",
        "expectedOutput": "{'a': 3}"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "{}\n{'x': 1}",
        "expectedOutput": "{'x': 1}"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "{'x': 5}\n{}",
        "expectedOutput": "{'x': 5}"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "{}\n{}",
        "expectedOutput": "{}"
      }
    ]
  },
  {
    "id": 10,
    "code": "W6A10",
    "topic": "Tuple & Xoay mảng",
    "difficulty": "Trung bình",
    "title": "[W6A10]. Tìm các cặp số (tuple) có tổng bằng k",
    "description": "Viết chương trình nhập vào một danh sách số nguyên và số nguyên `k`. In ra `list` gồm các cặp số khác nhau có tổng bằng `k`. Mỗi cặp là một `tuple (a, b)` thỏa mãn hai phần tử có thể có giá trị giống nhau nhưng vị trí xuất hiện của `a` trong danh sách phải nhỏ hơn vị trí xuất hiện của `b` (`i < j`). Các `tuple` kết quả được sắp xếp tăng dần theo phần tử đầu tiên.",
    "inputFormat": "Dòng 1: các số nguyên cách nhau bởi dấu cách.\nDòng 2: số nguyên `k`.",
    "outputFormat": "In ra `list` các `tuple` thỏa mãn đã loại trùng và sắp xếp tăng dần theo phần tử thứ nhất.",
    "examplesInline": [
      "Đầu vào: 1 2 3 4 5 | k = 6 → Đầu ra: [(1, 5), (2, 4)]",
      "Đầu vào: 10 5 -5 0 | k = 5 → Đầu ra: [(5, 0), (10, -5)]",
      "Đầu vào: 1 2 3 2 1 | k = 4 → Đầu ra: [(1, 3), (2, 2), (3, 1)]"
    ],
    "constraints": [
      "Mỗi cặp `(a, b)` chỉ xuất hiện tối đa 1 lần trong danh sách kết quả."
    ],
    "note": "Để đạt độ phức tạp O(N), duyệt từng phần tử `x` từ trái sang phải đồng thời duy trì tập `seen` các giá trị đã đi qua trước `x`: nếu `k - x` nằm trong `seen` thì thêm `(k - x, x)` vào tập kết quả `pairs`!",
    "hints": [
      "Khởi tạo `seen = set()` và `pairs = set()`.",
      "Với mỗi `x` trong `nums`: nếu `(k - x) in seen` thì `pairs.add((k - x, x))`; sau đó `seen.add(x)`.",
      "In ra `print(sorted(pairs))` (mặc định sắp xếp tăng dần theo phần tử đầu tiên của tuple)."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "nums = list(map(int, input().split()))\nk = int(input().strip())\nseen = set()\npairs = set()\nfor x in nums:\n    if (k - x) in seen:\n        pairs.add((k - x, x))\n    seen.add(x)\nprint(sorted(pairs))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "1 2 3 4 5\n6",
        "expectedOutput": "[(1, 5), (2, 4)]",
        "explanation": "Các cặp (i < j) có tổng bằng 6 là (1, 5) và (2, 4)."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "10 5 -5 0\n5",
        "expectedOutput": "[(5, 0), (10, -5)]",
        "explanation": "5 đứng trước 0 tạo (5, 0); 10 đứng trước -5 tạo (10, -5); sắp xếp theo phần tử đầu."
      },
      {
        "id": 3,
        "isSample": true,
        "input": "1 2 3 2 1\n4",
        "expectedOutput": "[(1, 3), (2, 2), (3, 1)]",
        "explanation": "Cả (1, 3), (2, 2) và (3, 1) đều có i < j tương ứng."
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1 1 1 1 1\n2",
        "expectedOutput": "[(1, 1)]"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1 2 3 4\n10",
        "expectedOutput": "[]"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "3 3 1 5 2 4\n6",
        "expectedOutput": "[(1, 5), (2, 4), (3, 3)]"
      },
      {
        "id": 7,
        "isSample": false,
        "input": "-2 4 0 2 -4 6\n2",
        "expectedOutput": "[(-4, 6), (-2, 4), (0, 2)]"
      }
    ]
  },
  {
    "id": 11,
    "code": "W6A11",
    "topic": "Tuple & Xoay mảng",
    "difficulty": "Dễ",
    "title": "[W6A11]. Tách số chẵn và số lẻ từ Tuple",
    "description": "Nhập vào một `tuple` chứa các số nguyên. Hãy tạo ra hai `tuple` mới: một chứa tất cả các số chẵn và một chứa tất cả các số lẻ từ `tuple` ban đầu, giữ nguyên thứ tự tương đối. In ra hai `tuple` này trên hai dòng riêng biệt.",
    "inputFormat": "Một dòng chứa các số nguyên cách nhau bởi dấu cách.",
    "outputFormat": "Dòng 1: `tuple` các số chẵn.\nDòng 2: `tuple` các số lẻ.",
    "examplesInline": [
      "Đầu vào: 1 10 2 9 3 8 4 7 5 6 → Đầu ra: (10, 2, 8, 4, 6) và (1, 9, 3, 7, 5)"
    ],
    "constraints": [
      "Nếu không có số chẵn hoặc số lẻ nào thì in tuple rỗng `()`."
    ],
    "note": "Trong Python, số `0` và các số âm chẵn (như `-2`, `-4`) đều thỏa `x % 2 == 0`.",
    "hints": [
      "Đọc `t = tuple(map(int, input().split()))`.",
      "Tạo `evens = tuple(x for x in t if x % 2 == 0)` và `odds = tuple(x for x in t if x % 2 != 0)`.",
      "In `evens` ở dòng 1 và `odds` ở dòng 2."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "t = tuple(map(int, input().split()))\nevens = tuple(x for x in t if x % 2 == 0)\nodds = tuple(x for x in t if x % 2 != 0)\nprint(evens)\nprint(odds)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "1 10 2 9 3 8 4 7 5 6",
        "expectedOutput": "(10, 2, 8, 4, 6)\n(1, 9, 3, 7, 5)",
        "explanation": "Tách riêng chẵn và lẻ giữ nguyên thứ tự ban đầu."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "0 -1 -2 -3 -4 5",
        "expectedOutput": "(0, -2, -4)\n(-1, -3, 5)",
        "explanation": "Số 0 và số âm chẵn thuộc tuple chẵn."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2 4 6 8 10 12",
        "expectedOutput": "(2, 4, 6, 8, 10, 12)\n()"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1 3 5 7 9 11",
        "expectedOutput": "()\n(1, 3, 5, 7, 9, 11)"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "99",
        "expectedOutput": "()\n(99,)"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "0",
        "expectedOutput": "(0,)\n()"
      }
    ]
  },
  {
    "id": 12,
    "code": "W6A12",
    "topic": "Dictionary & Ánh xạ",
    "difficulty": "Dễ",
    "title": "[W6A12]. Tìm phần tử xuất hiện nhiều nhất",
    "description": "Nhập vào một danh sách các số nguyên. Hãy tìm số xuất hiện nhiều lần nhất trong danh sách. Nếu có nhiều số cùng có số lần xuất hiện lớn nhất, hãy in ra số có giá trị **nhỏ nhất** trong số đó.",
    "inputFormat": "Một dòng chứa các số nguyên cách nhau bởi dấu cách.",
    "outputFormat": "Một số nguyên duy nhất là kết quả cần tìm.",
    "examplesInline": [
      "Đầu vào: 5 5 5 1 1 1 8 9 → Đầu ra: 1",
      "Đầu vào: -1 -2 -3 -1 -3 -4 → Đầu ra: -3"
    ],
    "constraints": [
      "Dãy gồm ít nhất 1 số nguyên."
    ],
    "note": "Sử dụng `min(cnt, key=lambda x: (-cnt[x], x))` để chọn phần tử có tần suất cao nhất và giá trị nhỏ nhất khi hòa.",
    "hints": [
      "Đếm tần suất từng số bằng `collections.Counter` hoặc `dict`.",
      "Dùng `min(cnt.keys(), key=lambda x: (-cnt[x], x))`.",
      "In số tìm được."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "from collections import Counter\n\ncnt = Counter(map(int, input().split()))\nans = min(cnt, key=lambda x: (-cnt[x], x))\nprint(ans)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "1 2 3 2 4 2 5",
        "expectedOutput": "2",
        "explanation": "Số 2 xuất hiện 3 lần, nhiều nhất."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "5 5 5 1 1 1 8 9",
        "expectedOutput": "1",
        "explanation": "Cả 5 và 1 xuất hiện 3 lần → chọn số nhỏ hơn là 1."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "10 20 5 30 15",
        "expectedOutput": "5"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "-1 -2 -3 -1 -3 -4",
        "expectedOutput": "-3"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "100",
        "expectedOutput": "100"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "0 0 -1 -1 2 2",
        "expectedOutput": "-1"
      }
    ]
  },
  {
    "id": 13,
    "code": "W6A13",
    "topic": "Dictionary & Ánh xạ",
    "difficulty": "Dễ",
    "title": "[W6A13]. Đảo ngược key và value của Dictionary",
    "description": "Nhập vào một `dictionary` (trên một dòng gồm các cặp `key value` cách nhau bởi dấu cách, đảm bảo các `value` là duy nhất). Hãy tạo một `dictionary` mới bằng cách đảo ngược `key` và `value` của `dictionary` ban đầu rồi in ra.",
    "inputFormat": "Một dòng chứa các cặp `key value` xen kẽ nhau cách nhau bởi dấu cách (chẵn số token).",
    "outputFormat": "In ra `dictionary` mới sau khi hoán đổi `key` ↔ `value` (giữ kiểu chuỗi `str`).",
    "examplesInline": [
      "Đầu vào: a 1 b 2 c 3 → Đầu ra: {'1': 'a', '2': 'b', '3': 'c'}",
      "Đầu vào: code A-1 user B_2 → Đầu ra: {'A-1': 'code', 'B_2': 'user'}"
    ],
    "constraints": [
      "Tất cả các `value` ban đầu đều đôi một khác nhau."
    ],
    "note": "Duyệt bước nhảy 2 trên danh sách token: `tokens[i]` là key cũ, `tokens[i+1]` là value cũ.",
    "hints": [
      "Tách dòng thành mảng `tokens = input().split()`.",
      "Tạo dict đảo ngược bằng dict comprehension: `{tokens[i + 1]: tokens[i] for i in range(0, len(tokens), 2)}`.",
      "In trực tiếp `print(inv)`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "tokens = input().split()\ninv = {tokens[i + 1]: tokens[i] for i in range(0, len(tokens), 2)}\nprint(inv)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "a 1 b 2 c 3",
        "expectedOutput": "{'1': 'a', '2': 'b', '3': 'c'}",
        "explanation": "Đổi 'a':'1' thành '1':'a', tương tự với b và c."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "code A-1 user B_2",
        "expectedOutput": "{'A-1': 'code', 'B_2': 'user'}",
        "explanation": "Hoán đổi key và value dạng chuỗi."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1 10 2 20",
        "expectedOutput": "{'10': '1', '20': '2'}"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "k1 v1 k2 v2",
        "expectedOutput": "{'v1': 'k1', 'v2': 'k2'}"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "id 99",
        "expectedOutput": "{'99': 'id'}"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "one mot two hai three ba",
        "expectedOutput": "{'mot': 'one', 'hai': 'two', 'ba': 'three'}"
      }
    ]
  },
  {
    "id": 14,
    "code": "W6A14",
    "topic": "List & Biến đổi dãy",
    "difficulty": "Dễ",
    "title": "[W6A14]. Giao của hai danh sách số nguyên",
    "description": "Nhập vào hai dòng, mỗi dòng là một danh sách các số nguyên (một trong hai dòng có thể rỗng). Hãy tìm các phần tử chung (giao) của hai danh sách và in ra một `list` mới chứa các phần tử chung đó không trùng lặp, sắp xếp tăng dần.",
    "inputFormat": "Gồm 2 dòng, mỗi dòng chứa các số nguyên cách nhau bởi dấu cách (có thể rỗng).",
    "outputFormat": "In ra `list` các phần tử chung không trùng lặp theo thứ tự tăng dần.",
    "examplesInline": [
      "Đầu vào: (1 2 3 4 4 5) và (4 5 6 7 5 8) → Đầu ra: [4, 5]",
      "Đầu vào: (-1 -2 0 5 8) và (0 9 -1 10 -1) → Đầu ra: [-1, 0]"
    ],
    "constraints": [
      "Dòng thứ hai có thể để trống (khi đó giao bằng `[]`)."
    ],
    "note": "Nên đọc bằng `sys.stdin.read().splitlines()` để không bị lỗi `EOFError` khi dòng thứ hai rỗng.",
    "hints": [
      "Đọc các dòng đầu vào bằng `lines = sys.stdin.read().splitlines()`.",
      "Chuyển mỗi dòng sang `set` số nguyên: `s1 = set(map(int, lines[0].split()))` và `s2 = set(map(int, lines[1].split())) if len(lines) > 1 else set()`.",
      "In ra `print(sorted(s1 & s2))`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\n\nlines = sys.stdin.read().splitlines()\ns1 = set(map(int, lines[0].split())) if len(lines) > 0 and lines[0].strip() else set()\ns2 = set(map(int, lines[1].split())) if len(lines) > 1 and lines[1].strip() else set()\nprint(sorted(s1 & s2))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "1 2 3 4 4 5\n4 5 6 7 5 8",
        "expectedOutput": "[4, 5]",
        "explanation": "Các phần tử xuất hiện ở cả hai dãy là 4 và 5."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "-1 -2 0 5 8\n0 9 -1 10 -1",
        "expectedOutput": "[-1, 0]",
        "explanation": "Giao của hai dãy là -1 và 0, sắp xếp tăng dần."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1 2 3\n4 5 6",
        "expectedOutput": "[]"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "10 20 30\n30 20 10 20 30",
        "expectedOutput": "[10, 20, 30]"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1 2 3 4 5\n",
        "expectedOutput": "[]"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "7 7 7\n7 8 9",
        "expectedOutput": "[7]"
      }
    ]
  },
  {
    "id": 15,
    "code": "W6A15",
    "topic": "Dictionary & Ánh xạ",
    "difficulty": "Dễ",
    "title": "[W6A15]. Lọc Dictionary theo giá trị lớn hơn k",
    "description": "Nhập vào một `dictionary` (dòng 1 gồm các cặp `key value` cách nhau bởi dấu cách, trong đó `key` là chuỗi và `value` là số nguyên) và một số nguyên `k` ở dòng tiếp theo. Hãy tạo một `dictionary` mới chỉ chứa các cặp `key: value` có `value > k` (giữ nguyên thứ tự ban đầu) và in ra.",
    "inputFormat": "Dòng 1: các cặp `key value` cách nhau bởi dấu cách (`value` là số nguyên).\nDòng 2: số nguyên `k`.",
    "outputFormat": "In ra `dictionary` mới gồm các phần tử có `value > k`.",
    "examplesInline": [
      "Đầu vào: math 95 science 88 english 92 history 75 | k = 90 → Đầu ra: {'math': 95, 'english': 92}"
    ],
    "constraints": [
      "Chỉ giữ các cặp có `value > k` (lớn hơn hẳn, không lấy bằng `k`)."
    ],
    "note": "Chú ý chuyển `value` sang `int` trước khi so sánh với `k` và lưu trong dictionary đầu ra.",
    "hints": [
      "Đọc `tokens = input().split()` và `k = int(input())`.",
      "Tạo dict ban đầu: `d = {tokens[i]: int(tokens[i + 1]) for i in range(0, len(tokens), 2)}`.",
      "Lọc bằng dict comprehension: `print({key: val for key, val in d.items() if val > k})`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "tokens = input().split()\nk = int(input().strip())\nd = {tokens[i]: int(tokens[i + 1]) for i in range(0, len(tokens), 2)}\nprint({key: val for key, val in d.items() if val > k})\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "math 95 science 88 english 92 history 75\n90",
        "expectedOutput": "{'math': 95, 'english': 92}",
        "explanation": "Chỉ math (95) và english (92) lớn hơn 90."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "red 50 green 50 blue 60\n50",
        "expectedOutput": "{'blue': 60}",
        "explanation": "50 không lớn hơn hẳn 50 nên chỉ giữ lại blue: 60."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "apple 10 banana 20 orange 15\n5",
        "expectedOutput": "{'apple': 10, 'banana': 20, 'orange': 15}"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "a 10 b 20 c 30\n100",
        "expectedOutput": "{}"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "x -5 y -10 z -2\n-8",
        "expectedOutput": "{'x': -5, 'z': -2}"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "p 0 q -1 r 1\n0",
        "expectedOutput": "{'r': 1}"
      }
    ]
  },
  {
    "id": 16,
    "code": "W6A16",
    "topic": "Mảng 2 chiều cơ bản",
    "difficulty": "Dễ",
    "title": "[W6A16]. In ma trận 2D căn phải 4 ký tự",
    "description": "Nhập vào mảng 2 chiều gồm `n` hàng và `m` cột các số nguyên. Hãy in lại mảng ra màn hình dưới dạng ma trận 2 chiều gồm `n` dòng, định dạng mỗi phần tử chiếm 4 vị trí căn phải (`f'{x:>4d}'`).",
    "inputFormat": "Dòng đầu tiên chứa hai số nguyên `n` và `m`.\n`n` dòng tiếp theo, mỗi dòng chứa `m` số nguyên.",
    "outputFormat": "In ra `n` dòng biểu diễn ma trận, mỗi phần tử căn phải trong 4 ký tự.",
    "examplesInline": [
      "Đầu vào: n=2, m=3 | [1 2 3 / 40 500 -6] → in 2 hàng ma trận căn phải 4 vị trí"
    ],
    "constraints": [
      "1 ≤ n, m ≤ 50; các phần tử có tối đa 3 chữ số."
    ],
    "note": "Trong Python, dùng `''.join(f'{x:>4d}' for x in row)` để định dạng mỗi phần tử chiếm đúng 4 cột căn lề phải.",
    "hints": [
      "Đọc `n, m = map(int, input().split())` rồi đọc `n` hàng ma trận.",
      "Với mỗi hàng `row`, dùng `''.join(f'{x:>4d}' for x in row)`.",
      "In từng dòng bằng `print(...)`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "n, m = map(int, input().split())\nmat = [list(map(int, input().split())) for _ in range(n)]\nfor row in mat:\n    print(\"\".join(f\"{x:>4d}\" for x in row))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "2 3\n1 2 3\n40 500 -6",
        "expectedOutput": "   1   2   3\n  40 500  -6",
        "explanation": "Mỗi phần tử được căn phải trong đúng 4 vị trí."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1 1\n7",
        "expectedOutput": "   7"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "3 2\n10 20\n-5 0\n99 100",
        "expectedOutput": "  10  20\n  -5   0\n  99 100"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "2 4\n1 12 123 -9\n0 -1 -12 5",
        "expectedOutput": "   1  12 123  -9\n   0  -1 -12   5"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "3 3\n1 2 3\n4 5 6\n7 8 9",
        "expectedOutput": "   1   2   3\n   4   5   6\n   7   8   9"
      }
    ]
  },
  {
    "id": 17,
    "code": "W6A17",
    "topic": "Mảng 2 chiều cơ bản",
    "difficulty": "Dễ",
    "title": "[W6A17]. In đường chéo chính và đường chéo phụ của ma trận vuông",
    "description": "Nhập vào mảng vuông 2 chiều kích thước `n × n`. Hãy in ra các phần tử trên đường chéo chính (từ trên-trái xuống dưới-phải) ở dòng 1 và các phần tử trên đường chéo phụ (từ trên-phải xuống dưới-trái) ở dòng 2.",
    "inputFormat": "Dòng đầu tiên là số nguyên dương `n`.\n`n` dòng tiếp theo, mỗi dòng chứa `n` số nguyên.",
    "outputFormat": "Dòng 1: các phần tử trên đường chéo chính cách nhau bởi một dấu cách.\nDòng 2: các phần tử trên đường chéo phụ cách nhau bởi một dấu cách.",
    "examplesInline": [
      "Đầu vào: n=3 | [[1,2,3],[4,5,6],[7,8,9]] → Đầu ra: (1 5 9) và (3 5 7)"
    ],
    "constraints": [
      "1 ≤ n ≤ 100"
    ],
    "note": "Phần tử thuộc đường chéo chính có tọa độ `(i, i)` và thuộc đường chéo phụ có tọa độ `(i, n - 1 - i)` với `i = 0..n-1`.",
    "hints": [
      "Đọc ma trận `a` kích thước `n × n`.",
      "Đường chéo chính: `[a[i][i] for i in range(n)]`.",
      "Đường chéo phụ: `[a[i][n - 1 - i] for i in range(n)]`, in bằng `print(*...)`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input().strip())\na = [list(map(int, input().split())) for _ in range(n)]\nprint(*[a[i][i] for i in range(n)])\nprint(*[a[i][n - 1 - i] for i in range(n)])\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3\n1 2 3\n4 5 6\n7 8 9",
        "expectedOutput": "1 5 9\n3 5 7",
        "explanation": "Đường chéo chính: a[0][0]=1, a[1][1]=5, a[2][2]=9; phụ: 3, 5, 7."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1\n42",
        "expectedOutput": "42\n42"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2\n10 20\n30 40",
        "expectedOutput": "10 40\n20 30"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "4\n1 2 3 4\n5 6 7 8\n9 10 11 12\n13 14 15 16",
        "expectedOutput": "1 6 11 16\n4 7 10 13"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "3\n-1 0 2\n5 -3 8\n7 4 -9",
        "expectedOutput": "-1 -3 -9\n2 -3 7"
      }
    ]
  },
  {
    "id": 18,
    "code": "W6A18",
    "topic": "Mảng 2 chiều cơ bản",
    "difficulty": "Dễ",
    "title": "[W6A18]. Tổng các phần tử trên cột k và hàng k",
    "description": "Nhập vào mảng `n` hàng, `m` cột số nguyên và số nguyên `k` (`n, m, k` nhập trên cùng một dòng, đánh số hàng và cột bắt đầu từ `1`). Hãy tính và in ra tổng các phần tử trên **cột `k`** và tổng các phần tử trên **hàng `k`**.",
    "inputFormat": "Dòng 1: ba số nguyên `n`, `m`, `k` (1 ≤ k ≤ min(n, m)).\n`n` dòng tiếp theo, mỗi dòng chứa `m` số nguyên.",
    "outputFormat": "In ra 2 số nguyên trên cùng một dòng cách nhau bởi dấu cách: `<tổng cột k> <tổng hàng k>`.",
    "examplesInline": [
      "Đầu vào: n=3, m=3, k=2 | [[1,2,3],[4,5,6],[7,8,9]] → Đầu ra: 15 15"
    ],
    "constraints": [
      "1 ≤ n, m ≤ 100; 1 ≤ k ≤ min(n, m)."
    ],
    "note": "Vì hàng và cột đánh số từ `1`, chỉ số trong Python là `idx = k - 1`: tổng cột là `sum(a[i][idx] for i in range(n))` và tổng hàng là `sum(a[idx])`.",
    "hints": [
      "Đọc `n, m, k = map(int, input().split())` và đọc `n` hàng ma trận `a`.",
      "Tổng cột `k`: `col_sum = sum(a[i][k - 1] for i in range(n))`.",
      "Tổng hàng `k`: `row_sum = sum(a[k - 1])`, rồi `print(col_sum, row_sum)`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "n, m, k = map(int, input().split())\na = [list(map(int, input().split())) for _ in range(n)]\ncol_sum = sum(a[i][k - 1] for i in range(n))\nrow_sum = sum(a[k - 1])\nprint(col_sum, row_sum)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3 3 2\n1 2 3\n4 5 6\n7 8 9",
        "expectedOutput": "15 15",
        "explanation": "Cột 2 gồm (2, 5, 8) tổng 15; hàng 2 gồm (4, 5, 6) tổng 15."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2 3 1\n10 20 30\n5 15 25",
        "expectedOutput": "15 60"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "3 2 2\n1 -2\n3 -4\n5 -6",
        "expectedOutput": "-12 -1"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1 1 1\n-99",
        "expectedOutput": "-99 -99"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "3 4 3\n1 2 3 4\n5 6 7 8\n9 10 11 12",
        "expectedOutput": "21 42"
      }
    ]
  },
  {
    "id": 19,
    "code": "W6A19",
    "topic": "Tìm kiếm trong List",
    "difficulty": "Dễ",
    "title": "[W6A19]. Vị trí phần tử có giá trị lớn nhất trong List",
    "description": "Viết chương trình (có sử dụng hàm) nhận vào một danh sách số nguyên, tìm và trả về **vị trí đầu tiên** (đánh số bắt đầu từ `1`) của phần tử có giá trị lớn nhất trong danh sách rồi in ra.",
    "inputFormat": "Một dòng chứa các số nguyên cách nhau bởi dấu cách.",
    "outputFormat": "Một số nguyên dương là vị trí (1-based) của phần tử lớn nhất đầu tiên trong danh sách.",
    "examplesInline": [
      "Đầu vào: 1 2 3 4 5 -6 7 8 19 → Đầu ra: 9",
      "Đầu vào: 34 8 90 67 24 → Đầu ra: 3"
    ],
    "constraints": [
      "Danh sách gồm ít nhất 1 số nguyên; vị trí đánh số từ `1`."
    ],
    "note": "Hàm `nums.index(max(nums)) + 1` trả về đúng vị trí 1-based đầu tiên của giá trị lớn nhất.",
    "hints": [
      "Viết hàm `find_max_pos(nums)` tìm `best_idx = 0`, duyệt `i` từ `1` đến `len(nums) - 1`, cập nhật khi `nums[i] > nums[best_idx]`.",
      "Trả về `best_idx + 1` vì đề bài đánh số vị trí từ `1`.",
      "Chú ý với các số âm: không khởi tạo giá trị max bằng `0`, hãy khởi tạo bằng `nums[0]`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "def find_max_pos(nums):\n    best_idx = 0\n    for i in range(1, len(nums)):\n        if nums[i] > nums[best_idx]:\n            best_idx = i\n    return best_idx + 1\n\n\nnums = list(map(int, input().split()))\nprint(find_max_pos(nums))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "1 2 3 4 5 -6 7 8 19",
        "expectedOutput": "9",
        "explanation": "Giá trị lớn nhất là 19 nằm ở vị trí thứ 9 (đánh số từ 1)."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "34 8 90 67 24",
        "expectedOutput": "3",
        "explanation": "Giá trị lớn nhất là 90 nằm ở vị trí thứ 3."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "34 25 67 89 100 1000",
        "expectedOutput": "6"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "2 45 67 12 90 23",
        "expectedOutput": "5"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "-45 -78 -29 -78 -199 -199",
        "expectedOutput": "3"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "10 50 20 50 30",
        "expectedOutput": "2"
      }
    ]
  },
  {
    "id": 20,
    "code": "W6A20",
    "topic": "Tìm kiếm trong List",
    "difficulty": "Dễ",
    "title": "[W6A20]. Vị trí đầu tiên của phần tử có giá trị k",
    "description": "Viết chương trình (có sử dụng hàm) nhận vào một danh sách số nguyên và một số nguyên `k`. Hãy tìm và trả về **vị trí đầu tiên** (đánh số bắt đầu từ `1`) của phần tử có giá trị bằng `k` trong danh sách; nếu không tìm thấy thì trả về `-1`.",
    "inputFormat": "Dòng 1: các số nguyên cách nhau bởi dấu cách.\nDòng 2: số nguyên `k` cần tìm.",
    "outputFormat": "Vị trí (1-based) đầu tiên của `k` trong danh sách, hoặc `-1` nếu không có.",
    "examplesInline": [
      "Đầu vào: 2 45 67 12 90 23 | k = 23 → Đầu ra: 6",
      "Đầu vào: -45 -78 -29 -78 -199 -199 | k = -29 → Đầu ra: 3"
    ],
    "constraints": [
      "Vị trí đánh số từ `1`; nếu `k` không tồn tại thì in `-1`."
    ],
    "note": "Duyệt bằng `enumerate(nums, start=1)` sẽ trả về đúng chỉ số 1-based ngay khi gặp phần tử đầu tiên bằng `k`.",
    "hints": [
      "Viết hàm `find_first_pos(nums, k)` duyệt `for idx, val in enumerate(nums, start=1)`.",
      "Nếu `val == k` thì `return idx` ngay lập tức.",
      "Nếu duyệt hết danh sách mà không gặp thì `return -1`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "def find_first_pos(nums, k):\n    for idx, val in enumerate(nums, start=1):\n        if val == k:\n            return idx\n    return -1\n\n\nnums = list(map(int, input().split()))\nk = int(input().strip())\nprint(find_first_pos(nums, k))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "1 2 3 4 5 -6 7 8 19 1 2 3 4 5\n5",
        "expectedOutput": "5",
        "explanation": "Số 5 xuất hiện lần đầu ở vị trí thứ 5."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "2 45 67 12 90 23\n23",
        "expectedOutput": "6",
        "explanation": "Số 23 nằm ở vị trí thứ 6."
      },
      {
        "id": 3,
        "isSample": true,
        "input": "-45 -78 -29 -78 -199 -199\n-29",
        "expectedOutput": "3",
        "explanation": "Số -29 nằm ở vị trí thứ 3."
      },
      {
        "id": 4,
        "isSample": false,
        "input": "34 25 67 89 100 1000 34 25 67 89 100 1000\n89",
        "expectedOutput": "4"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "34 8 90 67 24\n34",
        "expectedOutput": "1"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "1 2 3 4 5\n99",
        "expectedOutput": "-1"
      },
      {
        "id": 7,
        "isSample": false,
        "input": "-10 -20 -30\n-10",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "id": 21,
    "code": "W6A21",
    "topic": "Dictionary & Ánh xạ",
    "difficulty": "Dễ",
    "title": "[W6A21]. Ánh xạ chuỗi tới Tuple các vị trí xuất hiện (0-based)",
    "description": "Nhập vào một dòng gồm các chuỗi tách nhau bởi dấu cách. Hãy tạo một `dictionary` ánh xạ mỗi chuỗi tới `tuple` chứa tất cả các vị trí (đánh số từ `0`) mà chuỗi đó xuất hiện theo thứ tự tăng dần rồi in ra.",
    "inputFormat": "Một dòng chứa các chuỗi cách nhau bởi dấu cách.",
    "outputFormat": "In ra `dictionary` ánh xạ `str -> tuple[int, ...]` theo đúng định dạng Python.",
    "examplesInline": [
      "Đầu vào: a b a c b a → Đầu ra: {'a': (0, 2, 5), 'b': (1, 4), 'c': (3,)}",
      "Đầu vào: cat dog cat mouse → Đầu ra: {'cat': (0, 2), 'dog': (1,), 'mouse': (3,)}"
    ],
    "constraints": [
      "Chỉ số vị trí bắt đầu từ `0` (0-based)."
    ],
    "note": "Gom các chỉ số vào `list` trước (`pos.setdefault(w, []).append(i)`), sau đó chuyển từng giá trị sang `tuple` trước khi in.",
    "hints": [
      "Duyệt `for i, w in enumerate(input().split()): pos.setdefault(w, []).append(i)`.",
      "Chuyển toàn bộ value từ `list` sang `tuple`: `res = {k: tuple(v) for k, v in pos.items()}`.",
      "In `print(res)`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "pos = {}\nfor i, w in enumerate(input().split()):\n    pos.setdefault(w, []).append(i)\nprint({k: tuple(v) for k, v in pos.items()})\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "a b a c b a",
        "expectedOutput": "{'a': (0, 2, 5), 'b': (1, 4), 'c': (3,)}",
        "explanation": "'a' ở vị trí 0, 2, 5; 'b' ở 1, 4; 'c' ở 3."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "cat dog cat mouse",
        "expectedOutput": "{'cat': (0, 2), 'dog': (1,), 'mouse': (3,)}",
        "explanation": "Tuple 1 phần tử có dạng (1,), (3,)."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "x",
        "expectedOutput": "{'x': (0,)}"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1 1 1",
        "expectedOutput": "{'1': (0, 1, 2)}"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "a b c d",
        "expectedOutput": "{'a': (0,), 'b': (1,), 'c': (2,), 'd': (3,)}"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "hi hello hi world hello hi",
        "expectedOutput": "{'hi': (0, 2, 5), 'hello': (1, 4), 'world': (3,)}"
      }
    ]
  },
  {
    "id": 22,
    "code": "W6A22",
    "topic": "Tìm kiếm trong List",
    "difficulty": "Dễ",
    "title": "[W6A22]. Hàm tìm vị trí phần tử lớn nhất (Luyện tập)",
    "description": "Viết hàm nhận vào một danh sách số nguyên, tìm và trả về vị trí (đánh số bắt đầu từ `1`) của phần tử có giá trị lớn nhất trong danh sách. Nếu có nhiều phần tử cùng đạt giá trị lớn nhất thì trả về vị trí xuất hiện đầu tiên.",
    "inputFormat": "Một dòng chứa các số nguyên cách nhau bởi dấu cách.",
    "outputFormat": "Một số nguyên dương là vị trí (1-based) đầu tiên của giá trị lớn nhất.",
    "examplesInline": [
      "Đầu vào: 34 25 67 89 100 1000 → Đầu ra: 6",
      "Đầu vào: 2 45 67 12 90 23 → Đầu ra: 5"
    ],
    "constraints": [
      "Danh sách gồm ít nhất 1 số nguyên; vị trí đánh số từ `1`."
    ],
    "note": "Khi so sánh dùng dấu lớn hơn hẳn `>` (`nums[i] > nums[best_idx]`) để đảm bảo khi có nhiều giá trị bằng max thì giữ vị trí xuất hiện đầu tiên.",
    "hints": [
      "Định nghĩa hàm `vi_tri_lon_nhat(lst)` trả về chỉ số 1-based của phần tử lớn nhất.",
      "Duyệt qua toàn bộ danh sách, chỉ cập nhật khi gặp phần tử lớn hơn hẳn giá trị lớn nhất hiện tại.",
      "Kiểm tra trường hợp toàn số âm hoặc tất cả phần tử bằng nhau."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "def vi_tri_lon_nhat(lst):\n    best = 0\n    for i in range(1, len(lst)):\n        if lst[i] > lst[best]:\n            best = i\n    return best + 1\n\n\nnums = list(map(int, input().split()))\nprint(vi_tri_lon_nhat(nums))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "34 25 67 89 100 1000",
        "expectedOutput": "6",
        "explanation": "1000 là giá trị lớn nhất, nằm ở vị trí thứ 6."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "2 45 67 12 90 23",
        "expectedOutput": "5",
        "explanation": "90 là giá trị lớn nhất, nằm ở vị trí thứ 5."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1 2 3 4 5 -6 7 8 19",
        "expectedOutput": "9"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "34 8 90 67 24",
        "expectedOutput": "3"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "-45 -78 -29 -78 -199 -199",
        "expectedOutput": "3"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "7 7 7 7",
        "expectedOutput": "1"
      },
      {
        "id": 7,
        "isSample": false,
        "input": "-100 -50 -50 -200",
        "expectedOutput": "2"
      }
    ]
  }
];
