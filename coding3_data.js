// Bộ 40 bài tập Luyện Viết Code — Bài 3: Xâu Ký Tự (kèm Test Cases chuẩn)
window.CODING3_PROBLEMS = [
  {
    "id": 1,
    "code": "STR01",
    "topic": "Xử lý ký tự",
    "difficulty": "Dễ",
    "title": "[Xâu ký tự]. Bài 1. Đếm số loại ký tự trong xâu",
    "description": "Cho một xâu kí tự S, hãy đếm số lượng kí tự là chữ cái, chữ số và kí tự đặc biệt (các kí tự không phải là chữ cái và chữ số, bao gồm cả dấu cách).",
    "inputFormat": "Một dòng duy nhất chứa xâu kí tự S.",
    "outputFormat": "In ra 3 số nguyên lần lượt là số lượng chữ cái, chữ số và kí tự đặc biệt xuất hiện trong xâu, cách nhau bởi một dấu cách.",
    "examplesInline": [
      "Đầu vào: abcd123 $%^ a → Đầu ra: 5 3 5",
      "Đầu vào: Python3! → Đầu ra: 6 1 1"
    ],
    "constraints": [
      "1 ≤ len(S) ≤ 1000"
    ],
    "note": "Lưu ý đọc nguyên dòng để không làm mất dấu cách ở đầu/cuối xâu; dấu cách cũng được tính là kí tự đặc biệt.",
    "hints": [
      "Dùng input() để đọc cả dòng xâu S (giữ nguyên mọi dấu cách bên trong xâu).",
      "Duyệt từng ký tự c trong S: kiểm tra c.isalpha() cho chữ cái, c.isdigit() cho chữ số, ngược lại là ký tự đặc biệt.",
      "Độ phức tạp O(len(S))."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "s = input()\nalpha = sum(1 for c in s if c.isalpha())\ndigit = sum(1 for c in s if c.isdigit())\nspecial = len(s) - alpha - digit\nprint(alpha, digit, special)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "abcd123 $%^ a",
        "expectedOutput": "5 3 5",
        "explanation": "Chữ cái: a, b, c, d, a (5); chữ số: 1, 2, 3 (3); đặc biệt: ' ', $, %, ^, ' ' (5)."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "Python3!",
        "expectedOutput": "6 1 1"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "0123456789",
        "expectedOutput": "0 10 0"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "   !!!@@@###",
        "expectedOutput": "0 0 12"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "UET_2026 @ VNU-HN",
        "expectedOutput": "8 4 5"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "a",
        "expectedOutput": "1 0 0"
      }
    ]
  },
  {
    "id": 2,
    "code": "STR02",
    "topic": "Xử lý ký tự",
    "difficulty": "Dễ",
    "title": "[Xâu ký tự]. Bài 2. In hoa, in thường",
    "description": "Cho một xâu kí tự S, hãy viết hoa và viết thường các kí tự là chữ cái trong xâu; các kí tự không phải là chữ cái thì giữ nguyên không thay đổi.",
    "inputFormat": "Một dòng duy nhất chứa xâu kí tự S.",
    "outputFormat": "Dòng đầu tiên in ra xâu sau khi đổi mọi kí tự thường thành kí tự hoa.\nDòng thứ 2 in ra xâu sau khi đổi mọi kí tự hoa thành kí tự thường.",
    "examplesInline": [
      "Đầu vào: abcd ABCD → Đầu ra: ABCD ABCD / abcd abcd",
      "Đầu vào: PyThOn 123! → Đầu ra: PYTHON 123! / python 123!"
    ],
    "constraints": [
      "1 ≤ len(S) ≤ 1000"
    ],
    "note": "Các phương thức s.upper() và s.lower() trong Python tự động giữ nguyên chữ số, dấu cách và ký tự đặc biệt.",
    "hints": [
      "Đọc nguyên dòng xâu S bằng input().",
      "Dòng 1 in s.upper(), dòng 2 in s.lower().",
      "Hoặc duyệt bảng mã ASCII: 'a'..'z' trừ 32 thành chữ hoa, 'A'..'Z' cộng 32 thành chữ thường."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "s = input()\nprint(s.upper())\nprint(s.lower())\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "abcd ABCD",
        "expectedOutput": "ABCD ABCD\nabcd abcd",
        "explanation": "Dòng 1 đổi toàn bộ sang chữ in hoa, dòng 2 đổi toàn bộ sang chữ in thường."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "PyThOn 123!",
        "expectedOutput": "PYTHON 123!\npython 123!"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "uet@vnu.edu.vn",
        "expectedOutput": "UET@VNU.EDU.VN\nuet@vnu.edu.vn"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "HELLO WORLD 2026",
        "expectedOutput": "HELLO WORLD 2026\nhello world 2026"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "12345 !@#$%",
        "expectedOutput": "12345 !@#$%\n12345 !@#$%"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "aBcDeFgHiJ",
        "expectedOutput": "ABCDEFGHIJ\nabcdefghij"
      }
    ]
  },
  {
    "id": 3,
    "code": "STR03",
    "topic": "Xử lý ký tự",
    "difficulty": "Dễ",
    "title": "[Xâu ký tự]. Bài 3. Tần suất xuất hiện của ký tự",
    "description": "Cho một xâu kí tự S chỉ gồm chữ cái in hoa và in thường, hãy đếm tần suất xuất hiện của các kí tự trong xâu và in ra theo 2 thứ tự yêu cầu.",
    "inputFormat": "Một dòng duy nhất chứa xâu kí tự S chỉ gồm chữ cái in hoa và in thường.",
    "outputFormat": "Đầu tiên in ra các kí tự và tần suất xuất hiện theo thứ tự từ điển tăng dần (mã ASCII tăng dần).\nSau đó cách ra một dòng trống và in ra tần suất xuất hiện theo thứ tự xuất hiện đầu tiên trong xâu (mỗi kí tự chỉ in 1 lần).",
    "examplesInline": [
      "Đầu vào: abcdabcdA → Đầu ra: (A 1, a 2, b 2, c 2, d 2) rồi dòng trống rồi (a 2, b 2, c 2, d 2, A 1)"
    ],
    "constraints": [
      "1 ≤ len(S) ≤ 100000"
    ],
    "note": "Trong Python 3.7+, kiểu dict và collections.Counter tự động bảo toàn thứ tự chèn lần đầu của các khóa.",
    "hints": [
      "Dùng Counter(s) hoặc dict để đếm tần suất xuất hiện của từng ký tự trong O(N).",
      "Phần 1 duyệt for ch in sorted(cnt): print(ch, cnt[ch]).",
      "In một dòng trống bằng print(), sau đó phần 2 duyệt trực tiếp for ch, f in cnt.items(): print(ch, f)."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "from collections import Counter\n\ns = input().strip()\ncnt = Counter(s)\nfor ch in sorted(cnt):\n    print(ch, cnt[ch])\nprint()\nfor ch, f in cnt.items():\n    print(ch, f)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "abcdabcdA",
        "expectedOutput": "A 1\na 2\nb 2\nc 2\nd 2\n\na 2\nb 2\nc 2\nd 2\nA 1",
        "explanation": "Ký tự 'A' có mã ASCII 65 nhỏ hơn 'a' (97) nên đứng đầu ở phần sắp xếp từ điển, nhưng xuất hiện cuối ở phần thứ tự xuất hiện."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "zzzzAAAA",
        "expectedOutput": "A 4\nz 4\n\nz 4\nA 4"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "AaBbCcAa",
        "expectedOutput": "A 2\nB 1\nC 1\na 2\nb 1\nc 1\n\nA 2\na 2\nB 1\nb 1\nC 1\nc 1"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "UETuetUET",
        "expectedOutput": "E 2\nT 2\nU 2\ne 1\nt 1\nu 1\n\nU 2\nE 2\nT 2\nu 1\ne 1\nt 1"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "x",
        "expectedOutput": "x 1\n\nx 1"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "bBaAcC",
        "expectedOutput": "A 1\nB 1\nC 1\na 1\nb 1\nc 1\n\nb 1\nB 1\na 1\nA 1\nc 1\nC 1"
      }
    ]
  },
  {
    "id": 4,
    "code": "STR04",
    "topic": "Xử lý ký tự",
    "difficulty": "Dễ",
    "title": "[Xâu ký tự]. Bài 4. Ký tự xuất hiện nhiều nhất trong xâu",
    "description": "Cho một xâu kí tự S chỉ gồm chữ cái in hoa và in thường. Hãy tìm kí tự có số lần xuất hiện nhiều nhất và kí tự có số lần xuất hiện ít nhất trong xâu. Trong trường hợp có nhiều kí tự cùng tần suất lớn nhất hoặc nhỏ nhất thì chọn kí tự có thứ tự từ điển lớn nhất.",
    "inputFormat": "Một dòng duy nhất chứa xâu kí tự S chỉ gồm chữ cái in hoa và in thường.",
    "outputFormat": "Dòng 1 in ra kí tự xuất hiện nhiều nhất và tần suất của nó (nếu hòa chọn kí tự có thứ tự từ điển lớn nhất).\nDòng 2 in ra kí tự xuất hiện ít nhất và tần suất của nó (nếu hòa chọn kí tự có thứ tự từ điển lớn nhất).",
    "examplesInline": [
      "Đầu vào: aabbccZ → Đầu ra: c 2 / Z 1",
      "Đầu vào: abba → Đầu ra: b 2 / b 2"
    ],
    "constraints": [
      "1 ≤ len(S) ≤ 100000"
    ],
    "note": "Trong Python, tuple (freq, ch) khi dùng max sẽ ưu tiên freq lớn nhất và khi hòa chọn ch lớn nhất; với min cần dùng key=lambda kv: (kv[1], -ord(kv[0])) để ưu tiên freq nhỏ nhất nhưng ch lớn nhất.",
    "hints": [
      "Đếm tần suất mọi ký tự trong S bằng collections.Counter(s).",
      "Tìm max với key=(freq, ch) để ưu tiên tần suất lớn nhất, hòa thì ký tự lớn nhất.",
      "Tìm min với key=(freq, -ord(ch)) để ưu tiên tần suất nhỏ nhất, hòa thì ký tự lớn nhất."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "from collections import Counter\n\ns = input().strip()\ncnt = Counter(s)\nmx_ch, mx_f = max(cnt.items(), key=lambda kv: (kv[1], kv[0]))\nmn_ch, mn_f = min(cnt.items(), key=lambda kv: (kv[1], -ord(kv[0])))\nprint(mx_ch, mx_f)\nprint(mn_ch, mn_f)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "qEQTeEuAQcSWfFRfWRnKKeCZeUYlSGrXWvOGqEXsWMxLRtQPxBMtEHDpGBgKvkFIQLxUSuSZtMIjxEHuZtAZdBInYLeHWfWUwCVo",
        "expectedOutput": "W 6\nw 1",
        "explanation": "Ký tự 'W' xuất hiện nhiều nhất (6 lần); trong các ký tự xuất hiện 1 lần, 'w' có mã ASCII lớn nhất."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "aabbccZ",
        "expectedOutput": "c 2\nZ 1"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "abba",
        "expectedOutput": "b 2\nb 2"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "AAaaBBbb",
        "expectedOutput": "b 2\nb 2"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "z",
        "expectedOutput": "z 1\nz 1"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "ABCabcABCz",
        "expectedOutput": "C 2\nz 1"
      }
    ]
  },
  {
    "id": 5,
    "code": "STR05",
    "topic": "Xử lý ký tự",
    "difficulty": "Dễ",
    "title": "[Xâu ký tự]. Bài 5. Ký tự xuất hiện ở cả 2 xâu",
    "description": "Cho 2 xâu kí tự S1 và S2 chỉ gồm chữ cái in hoa hoặc in thường. Hãy liệt kê các kí tự xuất hiện ở cả 2 xâu (giao) theo thứ tự từ điển tăng dần, sau đó liệt kê các kí tự xuất hiện ở ít nhất 1 trong 2 xâu (hợp) theo thứ tự từ điển tăng dần. Mỗi kí tự chỉ liệt kê một lần.",
    "inputFormat": "Dòng đầu tiên là xâu S1.\nDòng thứ 2 là xâu S2.",
    "outputFormat": "Dòng 1 in ra các kí tự xuất hiện ở cả 2 xâu theo thứ tự từ điển tăng dần (viết liền nhau).\nDòng 2 in ra các kí tự xuất hiện ở 1 trong 2 xâu (hợp của 2 tập kí tự) theo thứ tự từ điển tăng dần (viết liền nhau).",
    "examplesInline": [
      "Đầu vào: nTOhOGvRBk / bUJtZSoONh → Đầu ra: Oh / BGJNORSTUZbhknotv"
    ],
    "constraints": [
      "1 ≤ len(S1) ≤ 100000",
      "1 ≤ len(S2) ≤ 100000"
    ],
    "note": "Phân biệt chữ hoa và chữ thường ('O' khác 'o'). Dùng phép giao (&) và hợp (|) của set trong Python.",
    "hints": [
      "Tạo 2 tập hợp set1 = set(s1) và set2 = set(s2).",
      "Dòng 1: ''.join(sorted(set1 & set2)).",
      "Dòng 2: ''.join(sorted(set1 | set2))."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "s1 = input().strip()\ns2 = input().strip()\na, b = set(s1), set(s2)\nprint(\"\".join(sorted(a & b)))\nprint(\"\".join(sorted(a | b)))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "nTOhOGvRBk\nbUJtZSoONh",
        "expectedOutput": "Oh\nBGJNORSTUZbhknotv",
        "explanation": "Ký tự chung là 'O' và 'h'; hợp của 2 xâu gồm 17 ký tự phân biệt xếp theo mã ASCII."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "abcDEF\nDEFghi",
        "expectedOutput": "DEF\nDEFabcghi"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "aaa\nbbb",
        "expectedOutput": "\nab"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "Python\nPython",
        "expectedOutput": "Phnoty\nPhnoty"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "AbCd\naBcD",
        "expectedOutput": "\nABCDabcd"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "zZ\nZz",
        "expectedOutput": "Zz\nZz"
      }
    ]
  },
  {
    "id": 6,
    "code": "STR06",
    "topic": "Xử lý ký tự",
    "difficulty": "Dễ",
    "title": "[Xâu ký tự]. Bài 6. Ký tự xuất hiện ở 2 xâu 2",
    "description": "Cho 2 xâu kí tự S1 và S2 chỉ bao gồm chữ cái in hoa và in thường. Hãy tìm các kí tự xuất hiện trong S1 mà không xuất hiện trong S2, và các kí tự chỉ xuất hiện trong S2 mà không xuất hiện trong S1. Các kí tự được in ra theo thứ tự từ điển tăng dần và mỗi kí tự chỉ liệt kê một lần.",
    "inputFormat": "Dòng đầu tiên là xâu S1.\nDòng thứ 2 là xâu S2.",
    "outputFormat": "Dòng 1 in ra các kí tự chỉ xuất hiện trong S1 mà không có trong S2 (viết liền).\nDòng 2 in ra các kí tự chỉ xuất hiện trong S2 mà không có trong S1 (viết liền).",
    "examplesInline": [
      "Đầu vào: fAOxTUeAIs / aVUkULeRYw → Đầu ra: AIOTfsx / LRVYakw"
    ],
    "constraints": [
      "1 ≤ len(S1) ≤ 100000",
      "1 ≤ len(S2) ≤ 100000"
    ],
    "note": "Dùng phép hiệu tập hợp (set1 - set2) và (set2 - set1).",
    "hints": [
      "Đưa hai xâu vào tập hợp a = set(s1), b = set(s2).",
      "Dòng 1: ''.join(sorted(a - b)).",
      "Dòng 2: ''.join(sorted(b - a))."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "s1 = input().strip()\ns2 = input().strip()\na, b = set(s1), set(s2)\nprint(\"\".join(sorted(a - b)))\nprint(\"\".join(sorted(b - a)))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "fAOxTUeAIs\naVUkULeRYw",
        "expectedOutput": "AIOTfsx\nLRVYakw",
        "explanation": "Hai xâu có chung 'U' và 'e'; loại bỏ chúng khỏi từng xâu rồi sắp xếp tăng dần."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "abcde\ncdefg",
        "expectedOutput": "ab\nfg"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "AAAA\nBBBB",
        "expectedOutput": "A\nB"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "Python\nPy",
        "expectedOutput": "hnot"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "ZzAa\nAaZz",
        "expectedOutput": ""
      },
      {
        "id": 6,
        "isSample": false,
        "input": "UET\nVNU",
        "expectedOutput": "ET\nNV"
      }
    ]
  },
  {
    "id": 7,
    "code": "STR07",
    "topic": "Xử lý ký tự",
    "difficulty": "Dễ",
    "title": "[Xâu ký tự]. Bài 7. Xâu đối xứng",
    "description": "Cho một xâu kí tự S chỉ bao gồm các chữ cái, hãy kiểm tra xem xâu nhập vào có phải là xâu đối xứng (đọc xuôi và đọc ngược đều giống nhau) hay không.",
    "inputFormat": "Dòng duy nhất là xâu S.",
    "outputFormat": "In ra YES nếu S đối xứng, ngược lại in NO.",
    "examplesInline": [
      "Đầu vào: cBGkXXqKWqqWKqXXkGBc → Đầu ra: YES",
      "Đầu vào: Abba → Đầu ra: NO"
    ],
    "constraints": [
      "1 ≤ len(S) ≤ 100000"
    ],
    "note": "Phân biệt chữ hoa và chữ thường khi so sánh đối xứng.",
    "hints": [
      "Trong Python, xâu đảo ngược của S là S[::-1].",
      "So sánh s == s[::-1], hoặc dùng 2 con trỏ l = 0, r = len(s) - 1 đi vào giữa.",
      "Độ phức tạp O(len(S))."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "s = input().strip()\nprint(\"YES\" if s == s[::-1] else \"NO\")\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "cBGkXXqKWqqWKqXXkGBc",
        "expectedOutput": "YES",
        "explanation": "Xâu đọc xuôi và đọc ngược giống hệt nhau."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "Abba",
        "expectedOutput": "NO"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "racecar",
        "expectedOutput": "YES"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "a",
        "expectedOutput": "YES"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "ab",
        "expectedOutput": "NO"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "aaBBaa",
        "expectedOutput": "YES"
      }
    ]
  },
  {
    "id": 8,
    "code": "STR08",
    "topic": "Xử lý ký tự",
    "difficulty": "Dễ",
    "title": "[Xâu ký tự]. Bài 8. Xâu pangram 1",
    "description": "Xâu pangram là xâu có chứa đầy đủ tất cả 26 kí tự chữ cái từ A tới Z không phân biệt chữ hoa hay thường. Nhập vào xâu S và kiểm tra xem S có phải là xâu pangram hay không.",
    "inputFormat": "Dòng duy nhất chứa xâu kí tự S chỉ bao gồm các kí tự in hoa hoặc in thường.",
    "outputFormat": "In ra YES nếu S là xâu pangram, ngược lại in NO.",
    "examplesInline": [
      "Đầu vào: abcdefghijklmnopqrstuvwxyz → Đầu ra: YES",
      "Đầu vào: abcdefghijklmnopqrstuvwxy → Đầu ra: NO"
    ],
    "constraints": [
      "1 ≤ len(S) ≤ 100000"
    ],
    "note": "Không phân biệt hoa thường nên chỉ cần chuyển toàn bộ sang chữ thường rồi đếm số chữ cái phân biệt.",
    "hints": [
      "Chuyển toàn bộ xâu sang chữ thường: s = input().strip().lower().",
      "Lọc tập các chữ cái: letters = {c for c in s if 'a' <= c <= 'z'}.",
      "Kiểm tra len(letters) == 26."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "s = input().strip().lower()\nletters = {c for c in s if 'a' <= c <= 'z'}\nprint(\"YES\" if len(letters) == 26 else \"NO\")\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "abcdefghijklmnopqrstuvwxyz",
        "expectedOutput": "YES",
        "explanation": "Chứa đủ cả 26 chữ cái từ a đến z."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "abcdefghijklmnopqrstuvwxy",
        "expectedOutput": "NO"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "TheQuickBrownFoxJumpsOverTheLazyDog",
        "expectedOutput": "YES"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "ABCDEFGHIJKLMNOPQRSTUVWXYZzzzzzz",
        "expectedOutput": "YES"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "aabbccddeeffgghhiijjkkllmmnnooppqqrrssttuuvvwwxxyy",
        "expectedOutput": "NO"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "z",
        "expectedOutput": "NO"
      }
    ]
  },
  {
    "id": 9,
    "code": "STR09",
    "topic": "Xử lý từ & Chuẩn hóa",
    "difficulty": "Dễ",
    "title": "[Xâu ký tự]. Bài 9. Đếm số lượng từ trong xâu",
    "description": "Cho một xâu kí tự S bao gồm các chữ cái và dấu cách (có thể kèm dấu câu liền từ). Một từ được định nghĩa là dãy các kí tự liên tiếp không chứa dấu cách. Hãy đếm số lượng từ xuất hiện trong xâu S.",
    "inputFormat": "Dòng duy nhất chứa xâu S.",
    "outputFormat": "In ra số lượng từ xuất hiện trong xâu S.",
    "examplesInline": [
      "Đầu vào: ngon ngu lap trinh java, python → Đầu ra: 6"
    ],
    "constraints": [
      "1 ≤ len(S) ≤ 100000"
    ],
    "note": "Phương thức s.split() không tham số sẽ tự động tách theo mọi khoảng trắng liên tiếp và bỏ khoảng trắng thừa ở đầu/cuối.",
    "hints": [
      "Dùng input().split() để tách xâu thành danh sách các từ.",
      "In ra len(words).",
      "Tránh dùng split(' ') vì nếu có nhiều dấu cách liên tiếp sẽ sinh chuỗi rỗng."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "print(len(input().split()))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "ngon ngu lap trinh java, python",
        "expectedOutput": "6",
        "explanation": "Có 6 từ: ngon, ngu, lap, trinh, java,, python."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "   python    is   awesome   ",
        "expectedOutput": "3"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "OneWord",
        "expectedOutput": "1"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "a b c d e f g",
        "expectedOutput": "7"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "UET   VNU   Hanoi",
        "expectedOutput": "3"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "hello,world",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "id": 10,
    "code": "STR10",
    "topic": "Xử lý từ & Chuẩn hóa",
    "difficulty": "Dễ",
    "title": "[Xâu ký tự]. Bài 10. Liệt kê các từ khác nhau trong xâu",
    "description": "Cho một xâu kí tự S bao gồm các chữ cái và dấu cách. Hãy liệt kê các từ khác nhau trong xâu S theo hai thứ tự: đầu tiên theo thứ tự từ điển tăng dần, sau đó theo thứ tự xuất hiện đầu tiên trong xâu.",
    "inputFormat": "Dòng duy nhất chứa xâu S.",
    "outputFormat": "Dòng 1 in ra các từ khác nhau theo thứ tự từ điển tăng dần.\nDòng 2 in ra các từ khác nhau theo thứ tự xuất hiện trong xâu.\nCác từ cách nhau bởi một dấu cách.",
    "examplesInline": [
      "Đầu vào: python java php php java python → Đầu ra: java php python / python java php"
    ],
    "constraints": [
      "1 ≤ len(S) ≤ 100000"
    ],
    "note": "dict.fromkeys(words) giữ nguyên thứ tự xuất hiện đầu tiên đồng thời loại bỏ trùng lặp trong O(N).",
    "hints": [
      "Tách danh sách từ bằng words = input().split().",
      "Lấy danh sách duy nhất theo thứ tự xuất hiện: unique_order = list(dict.fromkeys(words)).",
      "Dòng 1 in ' '.join(sorted(unique_order)), dòng 2 in ' '.join(unique_order)."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "words = input().split()\nuniq = list(dict.fromkeys(words))\nprint(\" \".join(sorted(uniq)))\nprint(\" \".join(uniq))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "python java php php java python",
        "expectedOutput": "java php python\npython java php",
        "explanation": "3 từ phân biệt: sắp xếp từ điển là java php python; theo thứ tự xuất hiện là python java php."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "a b a c b d a",
        "expectedOutput": "a b c d\na b c d"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "Python python PYTHON",
        "expectedOutput": "PYTHON Python python\nPython python PYTHON"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "hello",
        "expectedOutput": "hello\nhello"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "z y x y z w",
        "expectedOutput": "w x y z\nz y x w"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "uet vnu uet",
        "expectedOutput": "uet vnu\nuet vnu"
      }
    ]
  },
  {
    "id": 11,
    "code": "STR11",
    "topic": "Xử lý từ & Chuẩn hóa",
    "difficulty": "Dễ",
    "title": "[Xâu ký tự]. Bài 11. Sắp xếp các từ trong xâu 1",
    "description": "Cho một xâu kí tự S bao gồm các chữ cái và dấu cách. Đầu tiên hãy sắp xếp tất cả các từ trong xâu theo thứ tự từ điển tăng dần, sau đó sắp xếp theo thứ tự chiều dài tăng dần (nếu nhiều từ có cùng chiều dài thì từ có thứ tự từ điển nhỏ hơn in ra trước).",
    "inputFormat": "Dòng duy nhất chứa xâu S.",
    "outputFormat": "Dòng 1 in các từ theo thứ tự từ điển tăng dần.\nDòng 2 in các từ theo chiều dài tăng dần, cùng chiều dài thì theo thứ tự từ điển tăng dần.",
    "examplesInline": [
      "Đầu vào: hoc lap trinh php → Đầu ra: hoc lap php trinh / hoc lap php trinh"
    ],
    "constraints": [
      "1 ≤ len(S) ≤ 100000"
    ],
    "note": "Bài toán giữ nguyên các từ trùng lặp nếu có (không loại trùng).",
    "hints": [
      "Tách các từ: words = input().split().",
      "Dòng 1: sorted(words).",
      "Dòng 2: sorted(words, key=lambda w: (len(w), w))."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "words = input().split()\nprint(\" \".join(sorted(words)))\nprint(\" \".join(sorted(words, key=lambda w: (len(w), w))))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "hoc lap trinh php",
        "expectedOutput": "hoc lap php trinh\nhoc lap php trinh",
        "explanation": "Các từ dài 3 (hoc, lap, php) xếp trước trinh (dài 5)."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "python c java go rust cpp",
        "expectedOutput": "c cpp go java python rust\nc go cpp java rust python"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "bb a ccc dd a",
        "expectedOutput": "a a bb ccc dd\na a bb dd ccc"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "Z a AA b",
        "expectedOutput": "AA Z a b\nZ a b AA"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "trinh lap hoc php",
        "expectedOutput": "hoc lap php trinh\nhoc lap php trinh"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "one",
        "expectedOutput": "one\none"
      }
    ]
  },
  {
    "id": 12,
    "code": "STR12",
    "topic": "Xử lý từ & Chuẩn hóa",
    "difficulty": "Trung bình",
    "title": "[Xâu ký tự]. Bài 12. Sắp xếp các từ trong xâu 2",
    "description": "Cho một xâu kí tự S bao gồm các chữ cái và dấu cách. Hãy sắp xếp các từ thuận nghịch (đối xứng) khác nhau trong xâu theo thứ tự chiều dài tăng dần; nếu 2 từ thuận nghịch có cùng chiều dài thì từ nào xuất hiện trước trong xâu sẽ được in ra trước.",
    "inputFormat": "Dòng duy nhất chứa xâu S.",
    "outputFormat": "In ra các từ thuận nghịch khác nhau theo thứ tự sắp xếp yêu cầu, cách nhau bởi một dấu cách.",
    "examplesInline": [
      "Đầu vào: php aba aaaa nguyen huu hoc pop → Đầu ra: php aba pop aaaa"
    ],
    "constraints": [
      "1 ≤ len(S) ≤ 100000"
    ],
    "note": "Thuật toán Timsort của hàm sorted() trong Python có tính ổn định (stable sort), nên chỉ cần key=len trên danh sách đã lọc trùng theo thứ tự xuất hiện.",
    "hints": [
      "Lọc các từ w thỏa mãn w == w[::-1] và chỉ giữ lần xuất hiện đầu tiên (dùng set seen).",
      "Sắp xếp danh sách kết quả theo key=len (nhờ tính ổn định của Timsort, thứ tự xuất hiện ban đầu được giữ nguyên khi cùng độ dài).",
      "In kết quả cách nhau 1 dấu cách."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "words = input().split()\nseen = set()\npals = []\nfor w in words:\n    if w == w[::-1] and w not in seen:\n        seen.add(w)\n        pals.append(w)\npals.sort(key=len)\nprint(\" \".join(pals))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "php aba aaaa nguyen huu hoc pop",
        "expectedOutput": "php aba pop aaaa",
        "explanation": "Các từ thuận nghịch: php, aba, pop (dài 3, giữ thứ tự xuất hiện) rồi aaaa (dài 4)."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "madam level radar a bb a level",
        "expectedOutput": "a bb madam level radar"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "abcba xyx z xyx abcba",
        "expectedOutput": "z xyx abcba"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "noon civic deed refer",
        "expectedOutput": "noon deed civic refer"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "a aa aaa aaaa a",
        "expectedOutput": "a aa aaa aaaa"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "AbA aba aBa",
        "expectedOutput": "AbA aba aBa"
      }
    ]
  },
  {
    "id": 13,
    "code": "STR13",
    "topic": "Xử lý từ & Chuẩn hóa",
    "difficulty": "Dễ",
    "title": "[Xâu ký tự]. Bài 13. Tần suất các từ xuất hiện trong xâu",
    "description": "Cho một xâu kí tự S bao gồm các chữ cái và dấu cách. Hãy đếm xem mỗi từ trong xâu xuất hiện bao nhiêu lần. Đầu tiên liệt kê các từ kèm tần suất theo thứ tự từ điển tăng dần, sau đó bỏ trống 1 dòng và liệt kê các từ kèm tần suất theo thứ tự xuất hiện đầu tiên trong xâu.",
    "inputFormat": "Dòng duy nhất chứa xâu S.",
    "outputFormat": "Khối 1: Mỗi dòng gồm từ và tần suất, sắp xếp theo từ điển tăng dần.\nSau đó 1 dòng trống.\nKhối 2: Mỗi dòng gồm từ và tần suất theo thứ tự xuất hiện đầu tiên trong xâu.",
    "examplesInline": [
      "Đầu vào: bb aa bb cc aa bb cc → Đầu ra: (aa 2, bb 3, cc 2) rồi dòng trống rồi (bb 3, aa 2, cc 2)"
    ],
    "constraints": [
      "1 ≤ len(S) ≤ 100000"
    ],
    "note": "Tương tự Bài 3 nhưng áp dụng trên từng từ (tách bằng split()) thay vì ký tự.",
    "hints": [
      "Tách danh sách từ và đếm tần suất bằng cnt = Counter(input().split()).",
      "Khối 1 duyệt sorted(cnt), in w và cnt[w].",
      "In dòng trống print(), rồi Khối 2 duyệt cnt.items()."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "from collections import Counter\n\ncnt = Counter(input().split())\nfor w in sorted(cnt):\n    print(w, cnt[w])\nprint()\nfor w, f in cnt.items():\n    print(w, f)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "bb aa bb cc aa bb cc",
        "expectedOutput": "aa 2\nbb 3\ncc 2\n\nbb 3\naa 2\ncc 2",
        "explanation": "In tần suất các từ theo thứ tự từ điển trước, sau đó cách 1 dòng trống và in theo thứ tự xuất hiện."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "python java python c java python",
        "expectedOutput": "c 1\njava 2\npython 3\n\npython 3\njava 2\nc 1"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "uet",
        "expectedOutput": "uet 1\n\nuet 1"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "z a z b a",
        "expectedOutput": "a 2\nb 1\nz 2\n\nz 2\na 2\nb 1"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "AA aa AA",
        "expectedOutput": "AA 2\naa 1\n\nAA 2\naa 1"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "one two three two one",
        "expectedOutput": "one 2\nthree 1\ntwo 2\n\none 2\ntwo 2\nthree 1"
      }
    ]
  },
  {
    "id": 14,
    "code": "STR14",
    "topic": "Xử lý từ & Chuẩn hóa",
    "difficulty": "Dễ",
    "title": "[Xâu ký tự]. Bài 14. Từ xuất hiện nhiều nhất, ít nhất",
    "description": "Cho một xâu kí tự S bao gồm các chữ cái và dấu cách. Hãy tìm từ có số lần xuất hiện nhiều nhất và từ có số lần xuất hiện ít nhất trong xâu. Nếu có nhiều từ cùng số lần xuất hiện lớn nhất hoặc nhỏ nhất thì chọn từ có thứ tự từ điển lớn nhất làm kết quả.",
    "inputFormat": "Dòng duy nhất chứa xâu S.",
    "outputFormat": "Dòng 1 in ra từ xuất hiện nhiều nhất và số lần xuất hiện.\nDòng 2 in ra từ xuất hiện ít nhất và số lần xuất hiện.",
    "examplesInline": [
      "Đầu vào: aa bb cc aa bb aa aa cc → Đầu ra: aa 4 / cc 2"
    ],
    "constraints": [
      "1 ≤ len(S) ≤ 100000"
    ],
    "note": "Khi tìm từ có tần suất nhỏ nhất nhưng từ điển lớn nhất, có thể duyệt các cặp (w, f) đã sắp xếp theo w tăng dần và dùng dấu <= khi cập nhật min.",
    "hints": [
      "Đếm tần suất các từ bằng Counter(input().split()).",
      "Sắp xếp các từ theo thứ tự từ điển tăng dần: sorted(cnt.items()).",
      "Khi duyệt từ nhỏ đến lớn: cập nhật max nếu f >= max_f, cập nhật min nếu f <= min_f — nhờ đó luôn giữ từ có thứ tự từ điển lớn nhất khi hòa!"
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "from collections import Counter\n\ncnt = Counter(input().split())\nitems = sorted(cnt.items())\nmx_w, mx_f = items[0]\nmn_w, mn_f = items[0]\nfor w, f in items:\n    if f >= mx_f:\n        mx_w, mx_f = w, f\n    if f <= mn_f:\n        mn_w, mn_f = w, f\nprint(mx_w, mx_f)\nprint(mn_w, mn_f)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "aa bb cc aa bb aa aa cc",
        "expectedOutput": "aa 4\ncc 2",
        "explanation": "'aa' nhiều nhất (4 lần); 'bb' và 'cc' cùng ít nhất (2 lần) nên chọn 'cc' vì 'cc' > 'bb'."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "a b c",
        "expectedOutput": "c 1\nc 1"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "cat dog cat dog bird",
        "expectedOutput": "dog 2\nbird 1"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "uet uet uet",
        "expectedOutput": "uet 3\nuet 3"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "java python c java python c",
        "expectedOutput": "python 2\npython 2"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "xx yy zz yy zz",
        "expectedOutput": "zz 2\nxx 1"
      }
    ]
  },
  {
    "id": 15,
    "code": "STR15",
    "topic": "Xử lý từ & Chuẩn hóa",
    "difficulty": "Dễ",
    "title": "[Xâu ký tự]. Bài 15. Kiểm tra xâu con",
    "description": "Cho 2 xâu S và T chỉ bao gồm các chữ cái in hoa, in thường và dấu cách. Hãy kiểm tra xem xâu T có phải là xâu con liên tiếp (substring) của xâu S hay không.",
    "inputFormat": "Dòng đầu tiên là xâu S.\nDòng thứ 2 là xâu T.",
    "outputFormat": "In ra YES nếu xâu T xuất hiện trong xâu S, ngược lại in ra NO.",
    "examplesInline": [
      "Đầu vào: aabcacbdaa / cacb → Đầu ra: YES",
      "Đầu vào: hello world / Python → Đầu ra: NO"
    ],
    "constraints": [
      "1 ≤ len(S) ≤ 100000",
      "1 ≤ len(T) ≤ 100000"
    ],
    "note": "Toán tử `in` trên kiểu str trong Python được cài đặt tối ưu bằng thuật toán tìm kiếm xâu nhanh trong C.",
    "hints": [
      "Đọc 2 dòng s = input() và t = input().",
      "Kiểm tra t in s.",
      "In YES nếu đúng, ngược lại in NO."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "s = input()\nt = input()\nprint(\"YES\" if t in s else \"NO\")\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "aabcacbdaa\ncacb",
        "expectedOutput": "YES",
        "explanation": "Xâu 'cacb' nằm ở vị trí chỉ số 3..6 của S."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "hello world\nlo wo",
        "expectedOutput": "YES"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "hello world\nPython",
        "expectedOutput": "NO"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "abc\nabcd",
        "expectedOutput": "NO"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "Python UET\nUET",
        "expectedOutput": "YES"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "aaaaaa\naaa",
        "expectedOutput": "YES"
      }
    ]
  },
  {
    "id": 16,
    "code": "STR16",
    "topic": "Xử lý từ & Chuẩn hóa",
    "difficulty": "Dễ",
    "title": "[Xâu ký tự]. Bài 16. Chuẩn hóa tên 1",
    "description": "Cho một xâu là tên người (có thể tồn tại nhiều dấu cách thừa) và một xâu ngày sinh dạng d/m/yyyy phân cách bởi dấu '/'. Hãy chuẩn hóa tên người (viết hoa chữ cái đầu mỗi từ, các chữ cái còn lại viết thường, giữa các từ đúng 1 dấu cách) và chuẩn hóa ngày sinh về đúng dạng dd/mm/yyyy.",
    "inputFormat": "Dòng đầu tiên là tên người.\nDòng thứ 2 là ngày sinh có dấu '/' giữa ngày, tháng, năm.",
    "outputFormat": "Dòng đầu tiên in ra tên người sau khi chuẩn hóa.\nDòng thứ 2 in ra ngày sinh sau khi đưa về dạng chuẩn dd/mm/yyyy.",
    "examplesInline": [
      "Đầu vào: NgUYEN   Van   TECH28 / 1/1/2022 → Đầu ra: Nguyen Van Tech28 / 01/01/2022"
    ],
    "constraints": [
      "Tên người có không quá 2000 kí tự",
      "Ngày sinh có không quá 10 kí tự"
    ],
    "note": "Không dùng str.title() nếu từ chứa chữ số ở giữa (vd 28tech -> 28Tech), hãy dùng w.capitalize() cho từng từ.",
    "hints": [
      "Chuẩn hóa tên: ' '.join(w.capitalize() for w in name.split()).",
      "Tách ngày sinh bằng d, m, y = dob.strip().split('/').",
      "Dùng f'{int(d):02d}/{int(m):02d}/{int(y):04d}' hoặc zfill(2) để đủ 2 chữ số cho ngày và tháng."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "name = input()\ndob = input().strip()\nnorm_name = \" \".join(w.capitalize() for w in name.split())\nd, m, y = dob.split(\"/\")\nnorm_dob = f\"{d.zfill(2)}/{m.zfill(2)}/{y.zfill(4)}\"\nprint(norm_name)\nprint(norm_dob)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "NgUYEN   Van   TECH28\n1/1/2022",
        "expectedOutput": "Nguyen Van Tech28\n01/01/2022",
        "explanation": "Viết hoa chữ cái đầu từng từ và thêm số 0 ở đầu ngày/tháng."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "  tran   thi   MINH   anh \n9/12/2005",
        "expectedOutput": "Tran Thi Minh Anh\n09/12/2005"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "LE HOANG nam\n25/3/2004",
        "expectedOutput": "Le Hoang Nam\n25/03/2004"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "pham   VAN   long\n15/11/2003",
        "expectedOutput": "Pham Van Long\n15/11/2003"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "nGUYEN  a\n5/7/2001",
        "expectedOutput": "Nguyen A\n05/07/2001"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "  vo   MINH  tu  \n31/1/1999",
        "expectedOutput": "Vo Minh Tu\n31/01/1999"
      }
    ]
  },
  {
    "id": 17,
    "code": "STR17",
    "topic": "Xử lý từ & Chuẩn hóa",
    "difficulty": "Dễ",
    "title": "[Xâu ký tự]. Bài 17. Chuẩn hóa tên 2",
    "description": "Cho một xâu là tên người chỉ bao gồm các kí tự chữ cái (hoặc số gắn liền tên) và dấu cách, giữa các từ có thể tồn tại nhiều dấu cách. Hãy chuẩn hóa tên người theo 2 mẫu:\n• Mẫu 1: Họ Đệm, TÊN (từ cuối cùng viết IN HOA toàn bộ, có dấu phẩy sau phần Họ Đệm).\n• Mẫu 2: TÊN, Họ Đệm.",
    "inputFormat": "Dòng duy nhất là tên người.",
    "outputFormat": "Dòng đầu tiên in ra theo mẫu chuẩn hóa 1.\nDòng thứ 2 in ra theo mẫu chuẩn hóa 2.",
    "examplesInline": [
      "Đầu vào: tRAN   van  tECH28 → Đầu ra: Tran Van, TECH28 / TECH28, Tran Van"
    ],
    "constraints": [
      "Xâu kí tự tên người có không quá 1000 kí tự"
    ],
    "note": "Tách từ bằng split(), từ cuối cùng (words[-1]) viết .upper(), các từ còn lại (words[:-1]) viết .capitalize().",
    "hints": [
      "Tách các từ: words = input().split().",
      "Phần tên cuối: last = words[-1].upper(); phần họ đệm: front = ' '.join(w.capitalize() for w in words[:-1]).",
      "In ra f'{front}, {last}' ở dòng 1 và f'{last}, {front}' ở dòng 2."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "words = input().split()\nlast = words[-1].upper()\nfront = \" \".join(w.capitalize() for w in words[:-1])\nif front:\n    print(f\"{front}, {last}\")\n    print(f\"{last}, {front}\")\nelse:\n    print(last)\n    print(last)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "tRAN   van  tECH28",
        "expectedOutput": "Tran Van, TECH28\nTECH28, Tran Van",
        "explanation": "Từ cuối 'TECH28' in hoa toàn bộ, các từ trước viết hoa chữ cái đầu."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "  ngUYEN   thi   thU   ha  ",
        "expectedOutput": "Nguyen Thi Thu, HA\nHA, Nguyen Thi Thu"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "LE   nam",
        "expectedOutput": "Le, NAM\nNAM, Le"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "pham   hoang   MINH   quan",
        "expectedOutput": "Pham Hoang Minh, QUAN\nQUAN, Pham Hoang Minh"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "nguyen   van   a",
        "expectedOutput": "Nguyen Van, A\nA, Nguyen Van"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "HOANG   bao   ngoc",
        "expectedOutput": "Hoang Bao, NGOC\nNGOC, Hoang Bao"
      }
    ]
  },
  {
    "id": 18,
    "code": "STR18",
    "topic": "Xử lý từ & Chuẩn hóa",
    "difficulty": "Trung bình",
    "title": "[Xâu ký tự]. Bài 18. Tạo email và mật khẩu",
    "description": "Trường đại học XYZ cấp email và mật khẩu cho N sinh viên mới nhập học:\n• Email: lấy tên (từ cuối của họ tên) ghép với chữ cái đầu của họ và tên đệm, viết thường toàn bộ, nối đuôi '@xyz.edu.vn'. Ví dụ 'Nguyen Van Long' → 'longnv@xyz.edu.vn'.\n• Mật khẩu: ghép ngày, tháng, năm sinh (bỏ số 0 ở đầu ngày và tháng). Ví dụ '27/04/2002' → '2742002'.",
    "inputFormat": "Dòng đầu tiên là số lượng sinh viên N.\nN dòng tiếp theo, mỗi dòng gồm họ tên và ngày sinh chuẩn dd/mm/yyyy ở cuối dòng (giữa các từ có thể có nhiều dấu cách).",
    "outputFormat": "Đối với mỗi sinh viên in ra thông tin trên 2 dòng: dòng 1 là email, dòng 2 là mật khẩu.",
    "examplesInline": [
      "Đầu vào: 1 / nguyen VAN NAM 22/07/2002 → Đầu ra: namnv@xyz.edu.vn / 2272002"
    ],
    "constraints": [
      "1 ≤ N ≤ 5000",
      "Mỗi dòng không quá 1000 kí tự"
    ],
    "note": "Trong mỗi dòng, phần tử cuối sau khi split() luôn là ngày sinh; các phần tử trước đó là họ tên.",
    "hints": [
      "Với mỗi dòng, tách parts = line.split(): dob = parts[-1], name_parts = parts[:-1].",
      "Email: name_parts[-1].lower() + ''.join(w[0].lower() for w in name_parts[:-1]) + '@xyz.edu.vn'.",
      "Mật khẩu: d, m, y = dob.split('/'); pw = f'{int(d)}{int(m)}{int(y)}'."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\n\nlines = [line.strip() for line in sys.stdin if line.strip()]\nn = int(lines[0])\nfor i in range(1, n + 1):\n    parts = lines[i].split()\n    dob = parts[-1]\n    names = [w.lower() for w in parts[:-1]]\n    email = names[-1] + \"\".join(w[0] for w in names[:-1]) + \"@xyz.edu.vn\"\n    d, m, y = dob.split(\"/\")\n    pw = f\"{int(d)}{int(m)}{int(y)}\"\n    print(email)\n    print(pw)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "1\nnguyen  VAN  NAM   22/07/2002",
        "expectedOutput": "namnv@xyz.edu.vn\n2272002",
        "explanation": "Tên 'nam' + chữ cái đầu 'n','v' -> namnv@xyz.edu.vn; ngày 22/07/2002 bỏ số 0 ở tháng thành 2272002."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2\nNguyen Van Long 27/04/2002\nTran   Thi   Mai   Anh 05/09/2004",
        "expectedOutput": "longnv@xyz.edu.vn\n2742002\nanhttm@xyz.edu.vn\n592004"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "3\nLe   Minh 01/01/2000\nPham  Quoc  Huy 10/10/2001\nVO   GIA   BAO 09/12/2003",
        "expectedOutput": "minhl@xyz.edu.vn\n112000\nhuypq@xyz.edu.vn\n10102001\nbaovg@xyz.edu.vn\n9122003"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1\nDOAN   VAN   HAU 19/04/1999",
        "expectedOutput": "haudv@xyz.edu.vn\n1941999"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "2\nHoang   Anh   Tu 08/08/2008\nBui  Duc  Thang 30/03/2005",
        "expectedOutput": "tuha@xyz.edu.vn\n882008\nthangbd@xyz.edu.vn\n3032005"
      }
    ]
  },
  {
    "id": 19,
    "code": "STR19",
    "topic": "Xử lý từ & Chuẩn hóa",
    "difficulty": "Trung bình",
    "title": "[Xâu ký tự]. Bài 19. Tạo email và mật khẩu 2",
    "description": "Tương tự Bài 18 (tạo email dạng <tên><chữ cái đầu họ đệm>@xyz.edu.vn và mật khẩu ghép ngày tháng năm bỏ số 0 đầu ngày/tháng), nhưng bổ sung xử lý trùng lặp: theo thứ tự danh sách, nếu phần tên email đã được cấp cho sinh viên trước đó thì thêm số thứ tự (2, 3, ...) ngay trước '@xyz.edu.vn'.",
    "inputFormat": "Dòng đầu tiên là số lượng sinh viên N.\nN dòng tiếp theo, mỗi dòng gồm họ tên và ngày sinh chuẩn dd/mm/yyyy ở cuối dòng.",
    "outputFormat": "In ra email và mật khẩu của từng sinh viên trên 2 dòng. Chú ý các email trùng tên được đánh số thứ tự 2, 3, ...",
    "examplesInline": [
      "Đầu vào: 4 sinh viên (3 người cùng prefix longnv) → Đầu ra: longnv@, longnv2@, longnv3@, namhv@"
    ],
    "constraints": [
      "1 ≤ N ≤ 5000",
      "Mỗi dòng không quá 1000 kí tự"
    ],
    "note": "Dùng một từ điển (dict) để đếm số lần xuất hiện của từng tiền tố email trước dấu '@'.",
    "hints": [
      "Tạo prefix = names[-1] + ''.join(w[0] for w in names[:-1]).",
      "Tăng count[prefix] lên 1: nếu count[prefix] == 1 thì dùng prefix, ngược lại dùng f'{prefix}{count[prefix]}'.",
      "Mật khẩu vẫn tính bằng f'{int(d)}{int(m)}{int(y)}'."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\n\nlines = [line.strip() for line in sys.stdin if line.strip()]\nn = int(lines[0])\ncnt = {}\nfor i in range(1, n + 1):\n    parts = lines[i].split()\n    dob = parts[-1]\n    names = [w.lower() for w in parts[:-1]]\n    prefix = names[-1] + \"\".join(w[0] for w in names[:-1])\n    cnt[prefix] = cnt.get(prefix, 0) + 1\n    suffix = \"\" if cnt[prefix] == 1 else str(cnt[prefix])\n    print(f\"{prefix}{suffix}@xyz.edu.vn\")\n    d, m, y = dob.split(\"/\")\n    print(f\"{int(d)}{int(m)}{int(y)}\")\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "4\nnguyen   van LONg 20/10/2002\nngo Vang Long 20/12/2002\nNguyen  Vu Long 22/12/2003\nho van  nam 17/09/2002",
        "expectedOutput": "longnv@xyz.edu.vn\n20102002\nlongnv2@xyz.edu.vn\n20122002\nlongnv3@xyz.edu.vn\n22122003\nnamhv@xyz.edu.vn\n1792002",
        "explanation": "3 sinh viên đầu đều tạo ra tiền tố 'longnv' nên lần lượt được cấp longnv, longnv2 và longnv3."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "3\nTran Minh Anh 01/02/2003\nTruong Mai Anh 03/04/2004\nTa My Anh 05/06/2005",
        "expectedOutput": "anhtm@xyz.edu.vn\n122003\nanhtm2@xyz.edu.vn\n342004\nanhtm3@xyz.edu.vn\n562005"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2\nLe Nam 09/09/2000\nLy Nam 10/10/2001",
        "expectedOutput": "naml@xyz.edu.vn\n992000\nnaml2@xyz.edu.vn\n10102001"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "3\nPham Van A 01/01/2001\nNguyen Van B 02/02/2002\nPham Viet A 03/03/2003",
        "expectedOutput": "apv@xyz.edu.vn\n112001\nbnv@xyz.edu.vn\n222002\napv2@xyz.edu.vn\n332003"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1\nVo   Hoang   Yen 07/08/2002",
        "expectedOutput": "yenvh@xyz.edu.vn\n782002"
      }
    ]
  },
  {
    "id": 20,
    "code": "STR20",
    "topic": "Xử lý từ & Chuẩn hóa",
    "difficulty": "Dễ",
    "title": "[Xâu ký tự]. Bài 20. Ngôn ngữ lập trình Python",
    "description": "Cho một xâu kí tự S chỉ gồm các chữ cái in hoa hoặc in thường. Hãy xác định xem có thể xóa đi một số kí tự bất kì trong S (không được hoán đổi vị trí) để thu được xâu \"python\" hay không (tức kiểm tra \"python\" có phải là dãy con - subsequence của S).",
    "inputFormat": "Một dòng duy nhất chứa xâu kí tự S chỉ gồm chữ cái in hoa hoặc in thường.",
    "outputFormat": "In ra YES nếu có thể tạo ra xâu \"python\" bằng cách xóa các kí tự trong S, ngược lại in NO.",
    "examplesInline": [
      "Đầu vào: pyooooooonnnnnthhhhyonnn → Đầu ra: YES",
      "Đầu vào: pythoN → Đầu ra: NO"
    ],
    "constraints": [
      "1 ≤ len(S) ≤ 1000"
    ],
    "note": "Phân biệt chữ hoa và chữ thường: cần tìm đúng 6 chữ cái thường p, y, t, h, o, n xuất hiện theo đúng thứ tự từ trái sang phải.",
    "hints": [
      "Đặt target = 'python' và con trỏ idx = 0.",
      "Duyệt từng ký tự ch trong S: nếu ch == target[idx] thì tăng idx lên 1; nếu idx == 6 thì dừng và in YES.",
      "Nếu duyệt hết S mà idx < 6 thì in NO."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "s = input().strip()\ntarget = \"python\"\nidx = 0\nfor ch in s:\n    if ch == target[idx]:\n        idx += 1\n        if idx == len(target):\n            break\nprint(\"YES\" if idx == len(target) else \"NO\")\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "rRMssizYyAbYPbfYPwaamZFTLSoWSqCewiGIKymcnlVUuQqpXGinxSuPooRfuLjsZhjncyvWeDdgoOrDhEXlMbkNvThvDZLnFIteaOnWapaPjmHBFlqEwkWRWTSzZnyKkpNTpidcXxxptIenHGKovBporbkaoPjyLBZNrCzxGtZPMoQmgrpiihYRdGYUSRChscdQPvZYdaTAqyDBfSrBmqsEDjeSysMKIuQdggYoXxUMqleEigpllWAyPOGjHlrCRaPTuPgByGDokiPcoFHLhhVlIeGvzsSrOWVetiknhtuerNysZhcCCZyIuPUjhBOIvYnHYopsUZuptCQoxYBSodMAtXERREAgGNxtSjuOdyQCFlxYgGxsswbdHhWErcNjzdycpZYfCSvPPVgNqFNbLHegCSBNbDzhSDjGoPKLZCQDvFkeHokfDKwQWOZKhTftXGDCHtpopuyXabGgbyncHVKlPzrqtLGRUZDKKvGKZaeZaVRZvfeznbzBgwnNwprUEqupkVKrzZHEnzLZCITPGYsZPwqwmzcDCBkIVprSFWpISLgJAmZbcyIUOfmmuNDDDDDPGziCzztviOsHGjIzysPLyTczfWrWalbeLgnfLVhzLPfXhoQWiJVmJBAxyVbSczFhUXaRzBVmeWvlIgpQBDgZFtgeHLHZWMIRxiscYqTyKNuzucMczDycPWMYNYUHCVBUZZktqxtxNWyjyTQFAcPoKteBGTxhcdezFVzuNazipLGPtzZpNFVQaxEQwxbdatBjRCnccjjYLTfWbVgeiraCDLGTepgKoOWnGvawBXvTTUMAAnsWPmxFZqeLCQiPRzXUMhQMSUaslbNNgplnrVnpcbWcyZREbKSCArfKYblBlATNuycAQEXuf",
        "expectedOutput": "YES",
        "explanation": "Các ký tự p, y, t, h, o, n xuất hiện đúng thứ tự trong xâu dài."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "pyooooooonnnnnthhhhyonnn",
        "expectedOutput": "YES",
        "explanation": "Chọn p, y, t, h, o, n theo thứ tự từ trái sang phải."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "pythoN",
        "expectedOutput": "NO"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "nohtyp",
        "expectedOutput": "NO"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "pppYYYttthhhooonnn",
        "expectedOutput": "NO"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "aapbbycctddheefooghhn",
        "expectedOutput": "YES"
      },
      {
        "id": 7,
        "isSample": false,
        "input": "pythno",
        "expectedOutput": "NO"
      }
    ]
  },
  {
    "id": 21,
    "code": "STR21",
    "topic": "Xử lý từ & Chuẩn hóa",
    "difficulty": "Dễ",
    "title": "[Xâu ký tự]. Bài 21. Tập từ chung của 2 xâu",
    "description": "Cho 2 xâu kí tự S và T chỉ gồm chữ cái và dấu cách. Hãy liệt kê các từ xuất hiện ở cả 2 xâu không phân biệt chữ hoa chữ thường; mỗi từ liệt kê một lần ở dạng chữ in thường theo thứ tự từ điển tăng dần.",
    "inputFormat": "Dòng đầu tiên chứa xâu S.\nDòng thứ hai chứa xâu T.",
    "outputFormat": "In ra các từ xuất hiện ở cả 2 xâu theo thứ tự từ điển tăng dần, dạng chữ in thường, cách nhau bởi một dấu cách.",
    "examplesInline": [
      "Đầu vào: abc abc abcd abcd AB / abC CD ZAH abd ABcD → Đầu ra: abc abcd"
    ],
    "constraints": [
      "1 ≤ len(S) ≤ 10000",
      "1 ≤ len(T) ≤ 10000"
    ],
    "note": "Chuyển toàn bộ cả 2 xâu sang chữ thường trước khi tách từ và lấy giao 2 tập hợp.",
    "hints": [
      "Chuyển về chữ thường rồi tách từ thành set: set1 = set(input().lower().split()), set2 = set(input().lower().split()).",
      "Lấy giao của 2 tập hợp: common = sorted(set1 & set2).",
      "In ' '.join(common)."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "s1 = set(input().lower().split())\ns2 = set(input().lower().split())\nprint(\" \".join(sorted(s1 & s2)))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "abc abc abcd abcd AB\nabC CD ZAH abd ABcD",
        "expectedOutput": "abc abcd",
        "explanation": "Không phân biệt hoa thường nên 'abc' và 'abcd' cùng xuất hiện ở cả 2 xâu."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "Python Java Cpp\njava python Go",
        "expectedOutput": "java python"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "UET VNU HN\nhn uet",
        "expectedOutput": "hn uet"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "one two\nthree four",
        "expectedOutput": ""
      },
      {
        "id": 5,
        "isSample": false,
        "input": "A a B b\nb B",
        "expectedOutput": "b"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "hello world hello\nWORLD HELLO",
        "expectedOutput": "hello world"
      }
    ]
  },
  {
    "id": 22,
    "code": "STR22",
    "topic": "Xử lý từ & Chuẩn hóa",
    "difficulty": "Dễ",
    "title": "[Xâu ký tự]. Bài 22. Tập từ riêng của 2 xâu",
    "description": "Cho 2 xâu kí tự S và T chỉ gồm chữ cái và dấu cách. Hãy liệt kê các từ xuất hiện ở xâu S mà không xuất hiện ở xâu T (không phân biệt hoa thường), in ở dạng chữ in thường, mỗi từ một lần theo thứ tự từ điển tăng dần.",
    "inputFormat": "Dòng đầu tiên chứa xâu S.\nDòng thứ hai chứa xâu T.",
    "outputFormat": "In ra các từ chỉ xuất hiện trong S theo thứ tự từ điển tăng dần, cách nhau một dấu cách.",
    "examplesInline": [
      "Đầu vào: aa AA abc abcd zzaA / ABc ABCd uuzka aka opl → Đầu ra: aa zzaa"
    ],
    "constraints": [
      "1 ≤ len(S) ≤ 10000",
      "1 ≤ len(T) ≤ 10000"
    ],
    "note": "Dùng phép hiệu tập hợp (set1 - set2) sau khi đã chuyển toàn bộ sang chữ thường.",
    "hints": [
      "Tạo s1 = set(input().lower().split()) và s2 = set(input().lower().split()).",
      "Lấy hiệu tập hợp: diff = sorted(s1 - s2).",
      "In ' '.join(diff)."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "s1 = set(input().lower().split())\ns2 = set(input().lower().split())\nprint(\" \".join(sorted(s1 - s2)))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "aa AA abc abcd zzaA\nABc ABCd uuzka aka opl",
        "expectedOutput": "aa zzaa",
        "explanation": "Sau khi chuẩn hóa thường, chỉ 'aa' và 'zzaa' có trong S mà không có trong T."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "Python Java Rust\njava",
        "expectedOutput": "python rust"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "a b c\nA B C",
        "expectedOutput": ""
      },
      {
        "id": 4,
        "isSample": false,
        "input": "Hello World Python\npython",
        "expectedOutput": "hello world"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "uet vnu\nhust ptit",
        "expectedOutput": "uet vnu"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "cat dog bird dog\nBIRD",
        "expectedOutput": "cat dog"
      }
    ]
  },
  {
    "id": 23,
    "code": "STR23",
    "topic": "Xâu con & Ghép xâu",
    "difficulty": "Trung bình",
    "title": "[Xâu ký tự]. Bài 23. Ghép xâu",
    "description": "Cho N từ chỉ gồm chữ cái in hoa và in thường. Hãy ghép tất cả N từ này lại với nhau sao cho xâu kết quả thu được có thứ tự từ điển lớn nhất có thể.",
    "inputFormat": "Dòng đầu tiên là số nguyên dương N — số lượng từ.\nDòng thứ 2 gồm N từ, cách nhau bởi dấu cách.",
    "outputFormat": "In ra xâu lớn nhất thu được sau khi ghép.",
    "examplesInline": [
      "Đầu vào: N = 4, words = [ab, abc, abcd, aa] → Đầu ra: abcdabcabaa",
      "Đầu vào: N = 2, words = [b, ba] → Đầu ra: bba"
    ],
    "constraints": [
      "1 ≤ N ≤ 1000"
    ],
    "note": "Sắp xếp từ điển giảm dần đơn thuần sẽ SAI với cặp ('b', 'ba') vì 'ba' > 'b' nhưng 'bba' > 'bab'! Phải so sánh a + b với b + a.",
    "hints": [
      "Đừng chỉ dùng sorted(words, reverse=True) — hãy kiểm tra cặp 'b' và 'ba': 'b'+'ba' = 'bba' > 'ba'+'b' = 'bab'.",
      "Dùng functools.cmp_to_key với hàm so sánh trả về -1 nếu a + b > b + a, 1 nếu a + b < b + a, ngược lại 0.",
      "Ghép toàn bộ danh sách sau khi sắp xếp bằng ''.join(words)."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "from functools import cmp_to_key\nimport sys\n\ntokens = sys.stdin.read().split()\nn = int(tokens[0])\nwords = tokens[1 : n + 1]\n\ndef cmp(a, b):\n    if a + b > b + a:\n        return -1\n    if a + b < b + a:\n        return 1\n    return 0\n\nwords.sort(key=cmp_to_key(cmp))\nprint(\"\".join(words))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "4\nab abc abcd aa",
        "expectedOutput": "abcdabcabaa",
        "explanation": "Thứ tự ghép tối ưu: abcd + abc + ab + aa."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2\nb ba",
        "expectedOutput": "bba"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "3\nc ca cb",
        "expectedOutput": "ccbca"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "4\na aa aaa aaaa",
        "expectedOutput": "aaaaaaaaaa"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "3\nxy x xyz",
        "expectedOutput": "xyzxyx"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "5\nzz z za zb zc",
        "expectedOutput": "zzzzczbza"
      }
    ]
  },
  {
    "id": 24,
    "code": "STR24",
    "topic": "Xâu con & Ghép xâu",
    "difficulty": "Trung bình",
    "title": "[Xâu ký tự]. Bài 24. Xâu có đầu cuối giống nhau",
    "description": "Cho xâu S chỉ bao gồm các kí tự chữ cái in thường. Hãy đếm số lượng xâu con liên tiếp (substring) của S mà có kí tự đầu và kí tự cuối giống nhau.",
    "inputFormat": "Một dòng duy nhất chứa xâu S chỉ gồm chữ cái in thường.",
    "outputFormat": "In ra số lượng xâu con thỏa mãn.",
    "examplesInline": [
      "Đầu vào: abcda → Đầu ra: 6",
      "Đầu vào: aaa → Đầu ra: 6"
    ],
    "constraints": [
      "1 ≤ len(S) ≤ 100000"
    ],
    "note": "Mỗi ký tự đơn lẻ cũng là một xâu con hợp lệ (đầu và cuối trùng nhau). Với ký tự xuất hiện k lần, số cặp vị trí (i ≤ j) là k * (k + 1) / 2.",
    "hints": [
      "Duyệt 2 vòng lặp O(N^2) sẽ bị TLE vì N lên tới 10^5.",
      "Nếu một ký tự xuất hiện c lần trong xâu, có c xâu con độ dài 1 và C(c, 2) = c * (c - 1) // 2 xâu con độ dài ≥ 2 bắt đầu và kết thúc bởi ký tự đó.",
      "Tổng đáp án là sum(c * (c + 1) // 2 for c in Counter(s).values())."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "from collections import Counter\n\ns = input().strip()\ncnt = Counter(s)\nans = sum(c * (c + 1) // 2 for c in cnt.values())\nprint(ans)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "abcda",
        "expectedOutput": "6",
        "explanation": "Các xâu con có kí tự đầu cuối giống nhau: a, b, c, d, a, abcda."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "aaa",
        "expectedOutput": "6"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "abcdef",
        "expectedOutput": "6"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "aabbcc",
        "expectedOutput": "9"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "a",
        "expectedOutput": "1"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "abacaba",
        "expectedOutput": "14"
      }
    ]
  },
  {
    "id": 25,
    "code": "STR25",
    "topic": "Xâu con & Ghép xâu",
    "difficulty": "Trung bình",
    "title": "[Xâu ký tự]. Bài 25. Số lớn nhất, nhỏ nhất",
    "description": "Cho số tự nhiên m và số nguyên không âm s. Nhiệm vụ của bạn là tìm số nguyên nhỏ nhất và lớn nhất có đúng m chữ số (không có số 0 vô nghĩa ở đầu khi m > 1) sao cho tổng các chữ số bằng s. Nếu không tồn tại, in ra NOT FOUND.",
    "inputFormat": "Một dòng gồm 2 số nguyên m và s.",
    "outputFormat": "Dòng 1 in ra số nhỏ nhất, dòng 2 in ra số lớn nhất.\nNếu không tồn tại đáp án thì in ra 1 dòng duy nhất: NOT FOUND.",
    "examplesInline": [
      "Đầu vào: m = 2, s = 15 → Đầu ra: 69 / 96",
      "Đầu vào: m = 2, s = 30 → Đầu ra: NOT FOUND"
    ],
    "constraints": [
      "1 ≤ m ≤ 100",
      "0 ≤ s ≤ 900"
    ],
    "note": "Chú ý trường hợp biên m = 1, s = 0 thì số nhỏ nhất và lớn nhất đều là 0; còn m > 1, s = 0 hoặc s > 9 * m thì in NOT FOUND.",
    "hints": [
      "Điều kiện vô nghiệm: s > 9 * m hoặc (s == 0 và m > 1). Riêng m == 1 và s == 0 thì đáp án là 0 và 0.",
      "Tìm số lớn nhất (tham lam từ trái sang phải): mỗi vị trí đặt min(9, rem) rồi trừ dần vào rem.",
      "Tìm số nhỏ nhất: dành riêng 1 đơn vị cho chữ số đầu tiên (rem = s - 1), điền tham lam min(9, rem) từ phải sang trái, cuối cùng cộng 1 vào chữ số đầu tiên."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "m, s = map(int, input().split())\nif s > 9 * m or (s == 0 and m > 1):\n    print(\"NOT FOUND\")\nelif m == 1 and s == 0:\n    print(0)\n    print(0)\nelse:\n    # Số lớn nhất\n    rem = s\n    big = []\n    for _ in range(m):\n        d = min(9, rem)\n        big.append(str(d))\n        rem -= d\n\n    # Số nhỏ nhất\n    rem = s - 1\n    small = [0] * m\n    for i in range(m - 1, 0, -1):\n        d = min(9, rem)\n        small[i] = d\n        rem -= d\n    small[0] = 1 + rem\n\n    print(\"\".join(map(str, small)))\n    print(\"\".join(big))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "2 15",
        "expectedOutput": "69\n96",
        "explanation": "Số có 2 chữ số tổng bằng 15 nhỏ nhất là 69, lớn nhất là 96."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "2 30",
        "expectedOutput": "NOT FOUND",
        "explanation": "Tổng tối đa của 2 chữ số là 18 < 30 nên vô nghiệm."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1 0",
        "expectedOutput": "0\n0"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "2 0",
        "expectedOutput": "NOT FOUND"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "3 1",
        "expectedOutput": "100\n100"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "4 20",
        "expectedOutput": "1199\n9920"
      },
      {
        "id": 7,
        "isSample": false,
        "input": "5 45",
        "expectedOutput": "99999\n99999"
      }
    ]
  },
  {
    "id": 26,
    "code": "STR26",
    "topic": "Xâu con & Ghép xâu",
    "difficulty": "Dễ",
    "title": "[Xâu ký tự]. Bài 26. Xâu con liên tiếp các kí tự giống nhau",
    "description": "Cho một xâu kí tự S chỉ gồm các chữ cái in thường. Hãy tìm xâu con liên tiếp gồm các kí tự giống nhau có độ dài lớn nhất; nếu có nhiều xâu con cùng độ dài lớn nhất thì chọn xâu con có thứ tự từ điển lớn nhất.",
    "inputFormat": "Một dòng duy nhất chứa xâu S.",
    "outputFormat": "In ra xâu con tìm được.",
    "examplesInline": [
      "Đầu vào: zzaabc → Đầu ra: zz",
      "Đầu vào: aabbbcccdd → Đầu ra: ccc"
    ],
    "constraints": [
      "1 ≤ len(S) ≤ 100000"
    ],
    "note": "Khi hai đoạn đồng nhất có cùng độ dài, đoạn nào có ký tự lớn hơn sẽ có thứ tự từ điển lớn hơn.",
    "hints": [
      "Duyệt xâu S từ trái sang phải, duy trì độ dài đoạn liên tiếp hiện tại cur_len.",
      "Nếu s[i] == s[i-1] thì cur_len += 1, ngược lại cur_len = 1.",
      "Cập nhật đáp án (best_len, best_ch) khi (cur_len, s[i]) > (best_len, best_ch), cuối cùng in best_ch * best_len."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "s = input().strip()\nbest_len, best_ch = 1, s[0]\ncur_len = 1\nfor i in range(1, len(s)):\n    if s[i] == s[i - 1]:\n        cur_len += 1\n    else:\n        cur_len = 1\n    if (cur_len, s[i]) > (best_len, best_ch):\n        best_len, best_ch = cur_len, s[i]\nprint(best_ch * best_len)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "zzaabc",
        "expectedOutput": "zz",
        "explanation": "Có 2 đoạn dài nhất bằng 2 là 'zz' và 'aa'; chọn 'zz' vì lớn hơn theo từ điển."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "aabbbcccdd",
        "expectedOutput": "ccc"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "abcdef",
        "expectedOutput": "f"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "aaaaa",
        "expectedOutput": "aaaaa"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "x",
        "expectedOutput": "x"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "mmnnnooopppqq",
        "expectedOutput": "ppp"
      }
    ]
  },
  {
    "id": 27,
    "code": "STR27",
    "topic": "Xâu con & Ghép xâu",
    "difficulty": "Trung bình",
    "title": "[Xâu ký tự]. Bài 27. Xâu con liên tiếp các kí tự khác nhau",
    "description": "Cho một xâu kí tự S chỉ bao gồm các chữ cái in thường. Hãy tìm xâu con liên tiếp dài nhất sao cho không có 2 kí tự nào liền kề giống nhau; nếu có nhiều xâu con thỏa mãn cùng độ dài lớn nhất thì chọn xâu con có thứ tự từ điển lớn nhất.",
    "inputFormat": "Một dòng duy nhất chứa xâu S.",
    "outputFormat": "In ra xâu con là kết quả của bài toán.",
    "examplesInline": [
      "Đầu vào: zzaabc → Đầu ra: abc",
      "Đầu vào: aabbcc → Đầu ra: bc"
    ],
    "constraints": [
      "1 ≤ len(S) ≤ 100000"
    ],
    "note": "Chú ý định nghĩa: không có 2 ký tự LIỀN KỀ giống nhau (s[i] != s[i-1]), chứ không bắt buộc tất cả ký tự trong xâu con đều khác nhau.",
    "hints": [
      "Chia xâu S thành các đoạn cực đại tại những vị trí có s[i] == s[i-1].",
      "Lưu vị trí bắt đầu start của đoạn hiện tại; mỗi khi kết thúc đoạn (hoặc hết xâu), lấy ứng viên cand = s[start:end].",
      "So sánh theo (len(cand), cand) để chọn đoạn dài nhất và từ điển lớn nhất khi hòa."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "s = input().strip()\nbest = s[0]\nstart = 0\nfor i in range(1, len(s) + 1):\n    if i == len(s) or s[i] == s[i - 1]:\n        cand = s[start:i]\n        if len(cand) > len(best) or (len(cand) == len(best) and cand > best):\n            best = cand\n        start = i\nprint(best)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "zzaabc",
        "expectedOutput": "abc",
        "explanation": "Các đoạn không có 2 ký tự kề giống nhau là 'z', 'za', 'abc' -> dài nhất là 'abc'."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "aabbcc",
        "expectedOutput": "bc"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "ababa",
        "expectedOutput": "ababa"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "zzzzz",
        "expectedOutput": "z"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "abccba",
        "expectedOutput": "cba"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "xyyzw",
        "expectedOutput": "yzw"
      }
    ]
  },
  {
    "id": 28,
    "code": "STR28",
    "topic": "Xâu con & Ghép xâu",
    "difficulty": "Dễ",
    "title": "[Xâu ký tự]. Bài 28. Số lớn nhất xuất hiện trong xâu",
    "description": "Cho một xâu kí tự S chỉ bao gồm chữ cái và chữ số. Hãy tìm số nguyên không âm lớn nhất xuất hiện trong xâu. Nếu một số có các chữ số 0 đứng trước thì loại bỏ các số 0 ở đầu (ví dụ 099 tính là 99, 000 tính là 0).",
    "inputFormat": "Một dòng duy nhất chứa xâu S (dữ liệu đảm bảo có ít nhất 1 số xuất hiện trong xâu).",
    "outputFormat": "In ra số lớn nhất xuất hiện trong xâu.",
    "examplesInline": [
      "Đầu vào: abc123bba567ajsj50kkf099 → Đầu ra: 567",
      "Đầu vào: aa000bb00 → Đầu ra: 0"
    ],
    "constraints": [
      "1 ≤ len(S) ≤ 100000"
    ],
    "note": "Trong thực tế một số trong xâu có thể rất dài (nhiều hơn 18 chữ số), nên so sánh bằng (len(num), num) sau khi lstrip('0') vừa nhanh O(N) vừa không lo giới hạn int.",
    "hints": [
      "Dùng re.findall(r'\\d+', s) để tách mọi dãy chữ số liên tiếp.",
      "Chuẩn hóa mỗi số: num = num.lstrip('0') or '0'.",
      "Tìm max theo key=lambda x: (len(x), x) để so sánh chính xác kể cả số hàng nghìn chữ số."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "import re\n\ns = input().strip()\nnums = [m.lstrip(\"0\") or \"0\" for m in re.findall(r\"\\d+\", s)]\nprint(max(nums, key=lambda x: (len(x), x)))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "abc123bba567ajsj50kkf099",
        "expectedOutput": "567",
        "explanation": "Các số tách được: 123, 567, 50, 99 -> lớn nhất là 567."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "aa000bb00",
        "expectedOutput": "0"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "28techabc123bba567ajsj50kkf099",
        "expectedOutput": "567"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "x999999999999999999999y1000000000000000000000z",
        "expectedOutput": "1000000000000000000000"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "00042a00041b007",
        "expectedOutput": "42"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "9",
        "expectedOutput": "9"
      }
    ]
  },
  {
    "id": 29,
    "code": "STR29",
    "topic": "Xâu con & Ghép xâu",
    "difficulty": "Dễ",
    "title": "[Xâu ký tự]. Bài 29. Tính tổng các số xuất hiện trong xâu",
    "description": "Cho một xâu kí tự S chỉ bao gồm các chữ cái và chữ số. Hãy tính tổng tất cả các số nguyên không âm xuất hiện liên tiếp trong xâu (loại bỏ các chữ số 0 ở đầu mỗi số). Dữ liệu đảm bảo tổng không vượt quá 10^18.",
    "inputFormat": "Một dòng duy nhất chứa xâu S.",
    "outputFormat": "In ra tổng các số xuất hiện trong xâu.",
    "examplesInline": [
      "Đầu vào: abcd123aad22a05 → Đầu ra: 150",
      "Đầu vào: abcdef → Đầu ra: 0"
    ],
    "constraints": [
      "1 ≤ len(S) ≤ 100000"
    ],
    "note": "Nếu xâu không chứa chữ số nào thì tổng bằng 0.",
    "hints": [
      "Tách mọi dãy chữ số bằng re.findall(r'\\d+', s).",
      "Chuyển từng chuỗi số sang int (tự động bỏ các số 0 đứng đầu) rồi tính tổng bằng sum().",
      "Hoặc duyệt 1 vòng O(N) tích lũy cur = cur * 10 + int(ch) khi gặp chữ số."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "import re\n\ns = input().strip()\nprint(sum(int(x) for x in re.findall(r\"\\d+\", s)))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "abcd123aad22a05",
        "expectedOutput": "150",
        "explanation": "Tổng = 123 + 22 + 5 = 150."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "abcdef",
        "expectedOutput": "0"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "000a00b0",
        "expectedOutput": "0"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1000000000000a2000000000000b5",
        "expectedOutput": "3000000000005"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1a2b3c4d5",
        "expectedOutput": "15"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "9999",
        "expectedOutput": "9999"
      }
    ]
  },
  {
    "id": 30,
    "code": "STR30",
    "topic": "Xâu con & Ghép xâu",
    "difficulty": "Trung bình",
    "title": "[Xâu ký tự]. Bài 30. Ghép số",
    "description": "Cho một xâu kí tự S chỉ bao gồm các chữ cái và chữ số. Hãy tách tất cả các số xuất hiện trong xâu (loại bỏ các chữ số 0 vô nghĩa ở đầu mỗi số; riêng dãy toàn số 0 thành '0') và ghép chúng lại với nhau để tạo thành một số tự nhiên lớn nhất.",
    "inputFormat": "Một dòng duy nhất chứa xâu S.",
    "outputFormat": "In ra số lớn nhất ghép được.",
    "examplesInline": [
      "Đầu vào: 123abcda234kkf11 → Đầu ra: 23412311",
      "Đầu vào: a9b90c91 → Đầu ra: 99190"
    ],
    "constraints": [
      "1 ≤ len(S) ≤ 100000"
    ],
    "note": "Kết hợp kỹ thuật tách số (Bài 28) và sắp xếp ghép xâu theo a + b > b + a (Bài 23).",
    "hints": [
      "Tách các số bằng re.findall(r'\\d+', s) và chuẩn hóa x = x.lstrip('0') or '0'.",
      "Sắp xếp danh sách chuỗi số theo hàm so sánh cmp(a, b): ưu tiên a đứng trước nếu a + b > b + a.",
      "Ghép lại bằng ''.join(nums); nếu kết quả toàn số 0 thì chuẩn hóa thành '0'."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "from functools import cmp_to_key\nimport re\n\ns = input().strip()\nnums = [m.lstrip(\"0\") or \"0\" for m in re.findall(r\"\\d+\", s)]\n\ndef cmp(a, b):\n    if a + b > b + a:\n        return -1\n    if a + b < b + a:\n        return 1\n    return 0\n\nnums.sort(key=cmp_to_key(cmp))\nres = \"\".join(nums).lstrip(\"0\") or \"0\"\nprint(res)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "123abcda234kkf11",
        "expectedOutput": "23412311",
        "explanation": "Tách được 123, 234, 11 -> ghép tối ưu thành 23412311."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "a9b90c91",
        "expectedOutput": "99190"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "000a00b0",
        "expectedOutput": "0"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "a007b70c7",
        "expectedOutput": "7770"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "x3y30z34w5v9",
        "expectedOutput": "9534330"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "12ab121",
        "expectedOutput": "12121"
      }
    ]
  },
  {
    "id": 31,
    "code": "STR31",
    "topic": "Số nguyên lớn & Chia hết",
    "difficulty": "Dễ",
    "title": "[Xâu ký tự]. Bài 31. Tổng chữ số của số nguyên",
    "description": "Cho một số nguyên không âm N có thể lên tới 1000 chữ số. Hãy tính tổng các chữ số của N.",
    "inputFormat": "Một dòng duy nhất chứa số nguyên không âm N.",
    "outputFormat": "In ra tổng các chữ số của N.",
    "examplesInline": [
      "Đầu vào: 123456789 → Đầu ra: 45",
      "Đầu vào: 0 → Đầu ra: 0"
    ],
    "constraints": [
      "N có không quá 1000 chữ số"
    ],
    "note": "Đọc N dưới dạng xâu ký tự để xử lý cực nhanh và tương thích với cả ngôn ngữ không hỗ trợ BigInt mặc định.",
    "hints": [
      "Đọc s = input().strip() dưới dạng chuỗi.",
      "Tính tổng sum(int(c) for c in s).",
      "Độ phức tạp O(len(s))."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "s = input().strip()\nprint(sum(int(c) for c in s))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "123456789",
        "expectedOutput": "45",
        "explanation": "1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 = 45."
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
        "input": "9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999",
        "expectedOutput": "900"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "10000000000000000000000000000000000001",
        "expectedOutput": "2"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "9876543210123456789",
        "expectedOutput": "90"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "5",
        "expectedOutput": "5"
      }
    ]
  },
  {
    "id": 32,
    "code": "STR32",
    "topic": "Số nguyên lớn & Chia hết",
    "difficulty": "Dễ",
    "title": "[Xâu ký tự]. Bài 32. Số đẹp 1",
    "description": "Một số nguyên dương N được coi là số đẹp nếu tất cả các chữ số của nó đều là chữ số nguyên tố (2, 3, 5, 7) VÀ tổng các chữ số của nó cũng là một số nguyên tố. Hãy kiểm tra xem N có phải là số đẹp hay không.",
    "inputFormat": "Một dòng duy nhất chứa số nguyên dương N.",
    "outputFormat": "In ra YES nếu N là số đẹp, ngược lại in ra NO.",
    "examplesInline": [
      "Đầu vào: 373 → Đầu ra: YES",
      "Đầu vào: 2357 → Đầu ra: YES"
    ],
    "constraints": [
      "N có không quá 1000 chữ số"
    ],
    "note": "Tổng chữ số tối đa là 7 * 1000 = 7000 nên kiểm tra nguyên tố bằng chia thử tới căn bậc hai cực nhanh.",
    "hints": [
      "Kiểm tra mọi ký tự c trong s có thuộc tập {'2', '3', '5', '7'} hay không.",
      "Tính tổng chữ số total = sum(int(c) for c in s).",
      "Viết hàm is_prime(total) kiểm tra nguyên tố cho tổng chữ số."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "import math\n\ndef is_prime(n):\n    if n < 2:\n        return False\n    for i in range(2, math.isqrt(n) + 1):\n        if n % i == 0:\n            return False\n    return True\n\ns = input().strip()\nprime_digits = {\"2\", \"3\", \"5\", \"7\"}\nif all(c in prime_digits for c in s) and is_prime(sum(int(c) for c in s)):\n    print(\"YES\")\nelse:\n    print(\"NO\")\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "373",
        "expectedOutput": "YES",
        "explanation": "Các chữ số 3, 7, 3 đều nguyên tố và tổng 3 + 7 + 3 = 13 là số nguyên tố."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2357",
        "expectedOutput": "YES"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "22",
        "expectedOutput": "NO"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "137",
        "expectedOutput": "NO"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "7777777",
        "expectedOutput": "NO"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "2",
        "expectedOutput": "YES"
      }
    ]
  },
  {
    "id": 33,
    "code": "STR33",
    "topic": "Số nguyên lớn & Chia hết",
    "difficulty": "Dễ",
    "title": "[Xâu ký tự]. Bài 33. Số đẹp 2",
    "description": "Một số nguyên dương N được coi là số đẹp nếu nó là số thuận nghịch (đối xứng) VÀ chứa ít nhất một chữ số 6. Hãy kiểm tra xem N có phải là số đẹp hay không.",
    "inputFormat": "Một dòng duy nhất chứa số nguyên dương N.",
    "outputFormat": "In ra YES nếu N là số đẹp, ngược lại in ra NO.",
    "examplesInline": [
      "Đầu vào: 643398786...893346 → Đầu ra: YES",
      "Đầu vào: 12321 → Đầu ra: NO"
    ],
    "constraints": [
      "N có không quá 1000 chữ số"
    ],
    "note": "Kiểm tra trực tiếp trên xâu ký tự: s == s[::-1] và '6' in s.",
    "hints": [
      "Đọc N như chuỗi s = input().strip().",
      "Kiểm tra đồng thời s == s[::-1] và '6' in s.",
      "In YES hoặc NO."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "s = input().strip()\nprint(\"YES\" if s == s[::-1] and \"6\" in s else \"NO\")\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "6433987866217635596629171229463963223693649221719266955367126687893346",
        "expectedOutput": "YES",
        "explanation": "Số đối xứng hoàn toàn và có chứa chữ số 6."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "12321",
        "expectedOutput": "NO"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "126321",
        "expectedOutput": "NO"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "6",
        "expectedOutput": "YES"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1236321",
        "expectedOutput": "YES"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "666665",
        "expectedOutput": "NO"
      }
    ]
  },
  {
    "id": 34,
    "code": "STR34",
    "topic": "Số nguyên lớn & Chia hết",
    "difficulty": "Dễ",
    "title": "[Xâu ký tự]. Bài 34. Số đẹp 3",
    "description": "Một số nguyên dương N được coi là số đẹp nếu các chữ số của nó không giảm từ trái qua phải (ví dụ 1233345) HOẶC không tăng từ trái qua phải (ví dụ 55543). Hãy kiểm tra xem N có phải là số đẹp hay không.",
    "inputFormat": "Một dòng duy nhất chứa số nguyên dương N.",
    "outputFormat": "In ra YES nếu N là số đẹp, ngược lại in ra NO.",
    "examplesInline": [
      "Đầu vào: 123777888888889 → Đầu ra: YES",
      "Đầu vào: 812877788888889 → Đầu ra: NO"
    ],
    "constraints": [
      "N có không quá 1000 chữ số"
    ],
    "note": "Số chỉ có 1 chữ số hoặc toàn chữ số giống nhau thỏa mãn cả không giảm lẫn không tăng nên kết quả là YES.",
    "hints": [
      "Kiểm tra không giảm: all(s[i] <= s[i+1] for i in range(len(s) - 1)).",
      "Kiểm tra không tăng: all(s[i] >= s[i+1] for i in range(len(s) - 1)).",
      "Nếu thỏa 1 trong 2 điều kiện thì in YES, ngược lại in NO."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "s = input().strip()\nnon_dec = all(s[i] <= s[i + 1] for i in range(len(s) - 1))\nnon_inc = all(s[i] >= s[i + 1] for i in range(len(s) - 1))\nprint(\"YES\" if (non_dec or non_inc) else \"NO\")\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "123777888888888888888888888888888888888888888889",
        "expectedOutput": "YES",
        "explanation": "Các chữ số không giảm từ trái sang phải."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "812877788888889",
        "expectedOutput": "NO",
        "explanation": "Giảm từ 8 xuống 1 rồi lại tăng lên 2."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "9876543210",
        "expectedOutput": "YES"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "55555555",
        "expectedOutput": "YES"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "7",
        "expectedOutput": "YES"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "12321",
        "expectedOutput": "NO"
      },
      {
        "id": 7,
        "isSample": false,
        "input": "999888777111000",
        "expectedOutput": "YES"
      }
    ]
  },
  {
    "id": 35,
    "code": "STR35",
    "topic": "Số nguyên lớn & Chia hết",
    "difficulty": "Dễ",
    "title": "[Xâu ký tự]. Bài 35. Số chia hết cho 6",
    "description": "Kiểm tra một số nguyên dương N (có thể lên tới 1000 chữ số) có chia hết cho 6 hay không. Một số chia hết cho 6 khi và chỉ khi nó chia hết cho cả 2 và 3.",
    "inputFormat": "Một dòng duy nhất chứa số nguyên dương N.",
    "outputFormat": "In YES nếu N chia hết cho 6, ngược lại in NO.",
    "examplesInline": [
      "Đầu vào: 360 → Đầu ra: YES",
      "Đầu vào: 123 → Đầu ra: NO"
    ],
    "constraints": [
      "N có không quá 1000 chữ số"
    ],
    "note": "Chia hết cho 2: chữ số cuối chẵn ('0','2','4','6','8'); chia hết cho 3: tổng các chữ số chia hết cho 3.",
    "hints": [
      "Đọc s = input().strip().",
      "Kiểm tra int(s[-1]) % 2 == 0 và sum(int(c) for c in s) % 3 == 0.",
      "In YES hoặc NO."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "s = input().strip()\nok = (int(s[-1]) % 2 == 0) and (sum(int(c) for c in s) % 3 == 0)\nprint(\"YES\" if ok else \"NO\")\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "360",
        "expectedOutput": "YES",
        "explanation": "Tận cùng 0 (chẵn) và tổng chữ số 3 + 6 + 0 = 9 chia hết cho 3."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "123",
        "expectedOutput": "NO"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "124",
        "expectedOutput": "NO"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "999999999999999999999999999996",
        "expectedOutput": "YES"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "100000000000000000000000000002",
        "expectedOutput": "YES"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "6",
        "expectedOutput": "YES"
      }
    ]
  },
  {
    "id": 36,
    "code": "STR36",
    "topic": "Số nguyên lớn & Chia hết",
    "difficulty": "Dễ",
    "title": "[Xâu ký tự]. Bài 36. Số chia hết cho 4",
    "description": "Kiểm tra xem một số nguyên không âm N (có thể lên tới 1000 chữ số) có chia hết cho 4 hay không. Một số chia hết cho 4 khi có nhiều hơn 1 chữ số và 2 chữ số tận cùng chia hết cho 4, hoặc số có 1 chữ số chia hết cho 4.",
    "inputFormat": "Một dòng duy nhất chứa số nguyên không âm N.",
    "outputFormat": "In ra YES nếu N chia hết cho 4, ngược lại in ra NO.",
    "examplesInline": [
      "Đầu vào: 516 → Đầu ra: YES",
      "Đầu vào: 514 → Đầu ra: NO"
    ],
    "constraints": [
      "N có không quá 1000 chữ số"
    ],
    "note": "Trong Python, lát cắt s[-2:] hoạt động an toàn cho cả xâu 1 ký tự lẫn xâu dài 1000 ký tự!",
    "hints": [
      "Lấy tối đa 2 chữ số cuối bằng s[-2:].",
      "Kiểm tra int(s[-2:]) % 4 == 0.",
      "Nếu đúng in YES, ngược lại in NO."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "s = input().strip()\nprint(\"YES\" if int(s[-2:]) % 4 == 0 else \"NO\")\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "516",
        "expectedOutput": "YES",
        "explanation": "Hai chữ số cuối là 16 chia hết cho 4."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "0",
        "expectedOutput": "YES"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "4",
        "expectedOutput": "YES"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "6",
        "expectedOutput": "NO"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "999999999999999999999999900",
        "expectedOutput": "YES"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "1234567890123456789014",
        "expectedOutput": "NO"
      }
    ]
  },
  {
    "id": 37,
    "code": "STR37",
    "topic": "Số nguyên lớn & Chia hết",
    "difficulty": "Dễ",
    "title": "[Xâu ký tự]. Bài 37. Số chia hết cho 15",
    "description": "Kiểm tra xem một số nguyên không âm N (có thể lên tới 1000 chữ số) có chia hết cho 15 hay không. Số chia hết cho 15 khi và chỉ khi nó chia hết cho cả 3 và 5.",
    "inputFormat": "Một dòng duy nhất chứa số nguyên không âm N.",
    "outputFormat": "In ra YES nếu N chia hết cho 15, ngược lại in ra NO.",
    "examplesInline": [
      "Đầu vào: 150 → Đầu ra: YES",
      "Đầu vào: 155 → Đầu ra: NO"
    ],
    "constraints": [
      "N có không quá 1000 chữ số"
    ],
    "note": "Chia hết cho 5 khi chữ số cuối là '0' hoặc '5'; chia hết cho 3 khi tổng các chữ số chia hết cho 3.",
    "hints": [
      "Kiểm tra s[-1] in ('0', '5').",
      "Kiểm tra sum(int(c) for c in s) % 3 == 0.",
      "Cả hai điều kiện đúng thì in YES, ngược lại in NO."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "s = input().strip()\nok = (s[-1] in (\"0\", \"5\")) and (sum(int(c) for c in s) % 3 == 0)\nprint(\"YES\" if ok else \"NO\")\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "150",
        "expectedOutput": "YES",
        "explanation": "Tận cùng là 0 (chia hết cho 5) và tổng chữ số 1 + 5 + 0 = 6 chia hết cho 3."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "0",
        "expectedOutput": "YES"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "155",
        "expectedOutput": "NO"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1234567890123456789012345",
        "expectedOutput": "YES"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "9999999999999999999999995",
        "expectedOutput": "NO"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "333333333333333333333330",
        "expectedOutput": "YES"
      }
    ]
  },
  {
    "id": 38,
    "code": "STR38",
    "topic": "Số nguyên lớn & Chia hết",
    "difficulty": "Dễ",
    "title": "[Xâu ký tự]. Bài 38. Số chia hết cho 25",
    "description": "Kiểm tra xem một số nguyên không âm N (có thể lên tới 1000 chữ số) có chia hết cho 25 hay không. Một số chia hết cho 25 nếu 2 chữ số tận cùng của nó tạo thành số chia hết cho 25 (00, 25, 50, 75) hoặc N = 0.",
    "inputFormat": "Một dòng duy nhất chứa số nguyên không âm N.",
    "outputFormat": "In ra YES nếu N chia hết cho 25, ngược lại in ra NO.",
    "examplesInline": [
      "Đầu vào: 150 → Đầu ra: YES",
      "Đầu vào: 155 → Đầu ra: NO"
    ],
    "constraints": [
      "N có không quá 1000 chữ số"
    ],
    "note": "Kiểm tra int(s[-2:]) % 25 == 0 xử lý chuẩn cả trường hợp N = 0 lẫn N nhiều chữ số (tận cùng 00, 25, 50, 75).",
    "hints": [
      "Nếu số có 1 chữ số, chỉ N = '0' chia hết cho 25.",
      "Nếu số có từ 2 chữ số trở lên, chỉ cần 2 chữ số cuối là '00', '25', '50' hoặc '75'.",
      "Cả hai trường hợp gộp gọn thành: int(s[-2:]) % 25 == 0."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "s = input().strip()\nprint(\"YES\" if int(s[-2:]) % 25 == 0 else \"NO\")\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "150",
        "expectedOutput": "YES",
        "explanation": "Hai chữ số tận cùng là 50 chia hết cho 25."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "0",
        "expectedOutput": "YES"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "5",
        "expectedOutput": "NO"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "999999999999999999999975",
        "expectedOutput": "YES"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "100000000000000000000000",
        "expectedOutput": "YES"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "1234567890123456789015",
        "expectedOutput": "NO"
      }
    ]
  },
  {
    "id": 39,
    "code": "STR39",
    "topic": "Số nguyên lớn & Chia hết",
    "difficulty": "Dễ",
    "title": "[Xâu ký tự]. Bài 39. Số chia hết cho 11",
    "description": "Kiểm tra xem một số nguyên không âm N (có thể lên tới 1000 chữ số) có chia hết cho 11 hay không. Dấu hiệu chia hết cho 11: hiệu giữa tổng các chữ số ở vị trí chẵn và tổng các chữ số ở vị trí lẻ chia hết cho 11.",
    "inputFormat": "Một dòng duy nhất chứa số nguyên không âm N.",
    "outputFormat": "In ra YES nếu N chia hết cho 11, ngược lại in ra NO.",
    "examplesInline": [
      "Đầu vào: 121 → Đầu ra: YES",
      "Đầu vào: 8580 → Đầu ra: YES"
    ],
    "constraints": [
      "N có không quá 1000 chữ số"
    ],
    "note": "Ví dụ 8580 có tổng chữ số vị trí chẵn = 8 + 8 = 16, vị trí lẻ = 5 + 0 = 5, độ chênh lệch |16 - 5| = 11 chia hết cho 11.",
    "hints": [
      "Duyệt chỉ số i, c trong enumerate(s): cộng vào even nếu i % 2 == 0, ngược lại cộng vào odd.",
      "Kiểm tra abs(even - odd) % 11 == 0.",
      "In YES nếu đúng, ngược lại in NO."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "s = input().strip()\neven = sum(int(c) for c in s[0::2])\nodd = sum(int(c) for c in s[1::2])\nprint(\"YES\" if abs(even - odd) % 11 == 0 else \"NO\")\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "121",
        "expectedOutput": "YES",
        "explanation": "|(1 + 1) - 2| = 0 chia hết cho 11."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "8580",
        "expectedOutput": "YES"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1234567890",
        "expectedOutput": "NO"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "0",
        "expectedOutput": "YES"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1111111111111111111111",
        "expectedOutput": "YES"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "111111111111111111111",
        "expectedOutput": "NO"
      }
    ]
  },
  {
    "id": 40,
    "code": "STR40",
    "topic": "Số nguyên lớn & Chia hết",
    "difficulty": "Trung bình",
    "title": "[Xâu ký tự]. Bài 40. Số nhị phân chia hết cho 5",
    "description": "Cho số nguyên không âm N biểu diễn ở hệ nhị phân (có thể dài tới 1000 bit). Hãy kiểm tra xem giá trị thập phân của N có chia hết cho 5 hay không.",
    "inputFormat": "Một dòng duy nhất chứa chuỗi nhị phân N (gồm các ký tự '0' và '1').",
    "outputFormat": "In ra YES nếu N chia hết cho 5, ngược lại in ra NO.",
    "examplesInline": [
      "Đầu vào: 1010 → Đầu ra: YES",
      "Đầu vào: 1011 → Đầu ra: NO"
    ],
    "constraints": [
      "N có không quá 1000 bit"
    ],
    "note": "Không cần đổi sang số thập phân khổng lồ: dùng quy tắc Horner theo modulo 5 (rem = (rem * 2 + int(bit)) % 5).",
    "hints": [
      "Khởi tạo số dư rem = 0.",
      "Duyệt từng bit b từ trái sang phải: rem = (rem * 2 + int(b)) % 5.",
      "Sau khi duyệt hết xâu, nếu rem == 0 thì in YES, ngược lại in NO."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "s = input().strip()\nrem = 0\nfor b in s:\n    rem = (rem * 2 + int(b)) % 5\nprint(\"YES\" if rem == 0 else \"NO\")\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "1010",
        "expectedOutput": "YES",
        "explanation": "1010 (nhị phân) = 10 (thập phân), chia hết cho 5."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "0",
        "expectedOutput": "YES"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "101",
        "expectedOutput": "YES"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1011",
        "expectedOutput": "NO"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1111101000",
        "expectedOutput": "YES"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "10100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",
        "expectedOutput": "YES"
      }
    ]
  }
];
