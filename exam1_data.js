// Bộ 5 bài tập Kiểm tra Tiến độ Tuần 8 (COM1050)
window.EXAM1_PROBLEMS = [
  {
    "id": 1,
    "code": "W8P1",
    "topic": "Tuần 8 — Nhập xuất & Tính toán",
    "difficulty": "Dễ",
    "title": "[Week 8 — Bài 1] Tính tiền in tài liệu",
    "description": "Một tài liệu có $a$ trang đen trắng và $b$ trang màu. Giá in một trang đen trắng là $x$ đồng, giá in một trang màu là $y$ đồng.\n\nHãy tính tổng số tiền in tài liệu và số tiền trung bình trên một trang.",
    "inputFormat": "Một dòng gồm bốn số nguyên `a b x y`, cách nhau một dấu cách. Không in lời nhắc khi nhập.",
    "outputFormat": "In trên một dòng tổng số tiền (số nguyên), một dấu cách, rồi đến số tiền trung bình (đồng/trang) với đúng 2 chữ số sau dấu chấm theo định dạng `f\"{trung_binh:.2f}\"`. Bỏ đơn vị khi in.",
    "examplesInline": [
      "7 3 500 1500 → 8000 800.00"
    ],
    "constraints": [
      "0 ≤ a, b ≤ 1000",
      "a + b ≥ 1",
      "1 ≤ x, y ≤ 10000"
    ],
    "note": "Tổng số trang là `a + b`. Chú ý in tổng tiền dạng số nguyên và trung bình dùng `f\"{tb:.2f}\"`.",
    "hints": [
      "Đọc 4 số nguyên: `a, b, x, y = map(int, input().split())`.",
      "`tong = a * x + b * y` và `tb = tong / (a + b)`.",
      "In `print(f\"{tong} {tb:.2f}\")`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "a, b, x, y = map(int, input().split())\ntong = a * x + b * y\ntb = tong / (a + b)\nprint(f\"{tong} {tb:.2f}\")\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "7 3 500 1500",
        "expectedOutput": "8000 800.00",
        "explanation": "7×500 + 3×1500 = 8000 đồng; 8000 / 10 = 800.00 đồng/trang."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "10 0 300 1000",
        "expectedOutput": "3000 300.00"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "0 4 500 2000",
        "expectedOutput": "8000 2000.00"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "2 1 500 1000",
        "expectedOutput": "2000 666.67"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "100 50 450 1250",
        "expectedOutput": "107500 716.67"
      }
    ]
  },
  {
    "id": 2,
    "code": "W8P2",
    "topic": "Tuần 8 — Rẽ nhánh & So sánh",
    "difficulty": "Dễ",
    "title": "[Week 8 — Bài 2] Thời gian nhận thẻ nhanh nhất (3 quầy A, B, C)",
    "description": "Ba quầy `A`, `B`, `C` cùng phát thẻ. Thời gian nhận thẻ tại mỗi quầy bằng **thời gian chờ** cộng với **thời gian làm thủ tục** ở quầy đó.\n\nHãy tìm quầy có thời gian nhận thẻ ngắn nhất. Nếu nhiều quầy cùng nhanh nhất, hãy báo hòa (`BANG`).",
    "inputFormat": "Dòng thứ nhất gồm ba số nguyên `a b c` là thời gian chờ tại A, B, C.\nDòng thứ hai gồm ba số nguyên `x y z` là thời gian làm thủ tục tại A, B, C.\nCác số trên cùng một dòng cách nhau một dấu cách. Không in lời nhắc khi nhập.",
    "outputFormat": "In một dòng gồm hai giá trị cách nhau một dấu cách: tên quầy (`A`, `B` hoặc `C`) nếu chỉ một quầy nhanh nhất, hoặc `BANG` nếu có hai hoặc ba quầy cùng nhanh nhất; theo sau là thời gian ngắn nhất (phút, số nguyên).",
    "examplesInline": [
      "2 5 8 / 8 2 1 → B 7"
    ],
    "constraints": [
      "0 ≤ a, b, c ≤ 180",
      "1 ≤ x, y, z ≤ 60"
    ],
    "note": "Đếm số quầy đạt giá trị nhỏ nhất `mn = min(tA, tB, tC)`: nếu có từ 2 quầy trở lên đạt `mn` thì in `BANG`, ngược lại in tên quầy duy nhất đó.",
    "hints": [
      "Tính `tA = a + x`, `tB = b + y`, `tC = c + z`.",
      "Tìm `mn = min(tA, tB, tC)` và lọc các tên quầy có thời gian bằng `mn`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "a, b, c = map(int, input().split())\nx, y, z = map(int, input().split())\ntimes = [('A', a + x), ('B', b + y), ('C', c + z)]\nmn = min(t for _, t in times)\nwinners = [name for name, t in times if t == mn]\nprint(('BANG' if len(winners) > 1 else winners[0]), mn)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "2 5 8\n8 2 1",
        "expectedOutput": "B 7",
        "explanation": "Quầy A: 10 phút, Quầy B: 7 phút, Quầy C: 9 phút → B nhanh nhất với 7 phút."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "5 5 10\n5 5 2",
        "expectedOutput": "BANG 10"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "10 10 10\n5 5 5",
        "expectedOutput": "BANG 15"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "0 10 20\n3 2 1",
        "expectedOutput": "A 3"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "30 20 10\n15 15 15",
        "expectedOutput": "C 25"
      }
    ]
  },
  {
    "id": 3,
    "code": "W8P3",
    "topic": "Tuần 8 — Hàm & Xử lý danh sách",
    "difficulty": "Dễ",
    "judgeMode": "function",
    "functionName": "thong_ke",
    "title": "[Week 8 — Bài 3] Thống kê nhiệt độ phòng thực hành (thong_ke)",
    "description": "Phòng thực hành ghi lại nhiệt độ theo thứ tự thời gian. Hoàn thành hàm `thong_ke(ds)`, trong đó `ds` là danh sách các nhiệt độ nguyên theo thứ tự đo.\n\nHàm trả về ba số nguyên theo thứ tự (dạng tuple 3 phần tử):\n1. Số lần đo âm (`< 0`).\n2. Số lần đo dương (`> 0`).\n3. Số lần đo trong dãy âm liên tiếp dài nhất.\n\nMỗi giá trị bằng `0` ngắt dãy âm và **không** được tính vào hai nhóm âm, dương. Nếu không có lần đo âm, độ dài dãy âm dài nhất bằng `0`.",
    "inputFormat": "Hàm `thong_ke(ds)` nhận tham số `ds` là `list[int]` gồm $n$ nhiệt độ ($1 \\le n \\le 100$, $-30 \\le x \\le 50$).",
    "outputFormat": "Trả về tuple `(so_am, so_duong, max_am_lien_tiep)` gồm 3 số nguyên.",
    "examplesInline": [
      "thong_ke([-3, -2, 0, 4, -1, -5, -2, 6]) → (5, 2, 3)"
    ],
    "constraints": [
      "1 ≤ len(ds) ≤ 100",
      "-30 ≤ ds[i] ≤ 50"
    ],
    "note": "Chú ý giá trị `0` vừa không phải số âm, vừa không phải số dương, và làm ngắt chuỗi âm liên tiếp (`cur = 0`).",
    "hints": [
      "Duyệt từng nhiệt độ `t` trong `ds`: nếu `t < 0` thì tăng `neg`, tăng `cur` và cập nhật `best = max(best, cur)`.",
      "Nếu `t > 0` thì tăng `pos` và đặt lại `cur = 0`; nếu `t == 0` thì chỉ đặt lại `cur = 0`.",
      "Cuối hàm `return neg, pos, best`."
    ],
    "starterPython": "def thong_ke(ds):\n    # Trả về (so_am, so_duong, max_am_lien_tiep)\n    pass\n",
    "starterJs": "// Bài tập viết hàm này chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def thong_ke(ds):\n    neg = pos = cur = best = 0\n    for x in ds:\n        if x < 0:\n            neg += 1\n            cur += 1\n            if cur > best:\n                best = cur\n        elif x > 0:\n            pos += 1\n            cur = 0\n        else:\n            cur = 0\n    return neg, pos, best\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "thong_ke([-3, -2, 0, 4, -1, -5, -2, 6])",
        "expectedOutput": "(5, 2, 3)",
        "testCode": "__judge_out__ = repr(thong_ke([-3, -2, 0, 4, -1, -5, -2, 6]))",
        "explanation": "5 lần âm, 2 lần dương (4, 6), 1 lần bằng 0; dãy âm dài nhất là -1, -5, -2 (độ dài 3)."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "thong_ke([0, 5, 10, 0, 2])",
        "expectedOutput": "(0, 3, 0)",
        "testCode": "__judge_out__ = repr(thong_ke([0, 5, 10, 0, 2]))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "thong_ke([-1, -2, -3, -4])",
        "expectedOutput": "(4, 0, 4)",
        "testCode": "__judge_out__ = repr(thong_ke([-1, -2, -3, -4]))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "thong_ke([0, 0, 0])",
        "expectedOutput": "(0, 0, 0)",
        "testCode": "__judge_out__ = repr(thong_ke([0, 0, 0]))"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "thong_ke([-10, -20, 1, -5, 0, -1, -2, -3, -4])",
        "expectedOutput": "(7, 1, 4)",
        "testCode": "__judge_out__ = repr(thong_ke([-10, -20, 1, -5, 0, -1, -2, -3, -4]))"
      }
    ]
  },
  {
    "id": 4,
    "code": "W8P4",
    "topic": "Tuần 8 — Vòng lặp & Mảng 2 chiều",
    "difficulty": "Dễ",
    "title": "[Week 8 — Bài 4] Đếm ngày dùng điện vượt ngưỡng k kWh",
    "description": "Mỗi phòng có một công tơ điện. Người trực ghi chỉ số đầu kỳ rồi ghi chỉ số vào cuối mỗi ngày. Lượng điện dùng trong một ngày bằng chỉ số cuối ngày trừ chỉ số liền trước của cùng phòng.\n\nVới mỗi phòng, hãy đếm số ngày dùng **nhiều hơn** $k$ kWh (ngày dùng đúng bằng $k$ kWh không được tính).",
    "inputFormat": "Dòng đầu gồm ba số nguyên `n d k`: số phòng, số ngày theo dõi và ngưỡng điện năng.\nMỗi dòng trong `n` dòng tiếp theo mô tả một phòng, gồm đúng `d + 1` số nguyên (số đầu tiên là chỉ số đầu kỳ, theo sau là `d` chỉ số cuối ngày).",
    "outputFormat": "In đúng `n` dòng theo thứ tự các phòng trong đầu vào. Mỗi dòng chứa một số nguyên là số ngày phòng tương ứng dùng nhiều hơn `k` kWh.",
    "examplesInline": [
      "2 3 5 / 120 125 125 133 / 40 46 51 58 → 1 / 2"
    ],
    "constraints": [
      "1 ≤ n, d ≤ 20",
      "1 ≤ k ≤ 100",
      "0 ≤ chỉ số ≤ 10000 và không giảm trong cùng phòng"
    ],
    "note": "Chú ý điều kiện là lớn hơn nghiêm ngặt (`chi_so[i] - chi_so[i - 1] > k`), không tính dấu `=`.",
    "hints": [
      "Với mỗi dòng gồm `d + 1` số `a`, duyệt `i` từ `1` đến `d`.",
      "Đếm số lần `a[i] - a[i - 1] > k` và in kết quả trên từng dòng."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n, d, k = map(int, input().split())\nout = []\nfor _ in range(n):\n    vals = list(map(int, input().split()))\n    cnt = sum(1 for i in range(1, d + 1) if vals[i] - vals[i - 1] > k)\n    out.append(str(cnt))\nprint('\\n'.join(out))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "2 3 5\n120 125 125 133\n40 46 51 58",
        "expectedOutput": "1\n2",
        "explanation": "Phòng 1 dùng 5, 0, 8 kWh (chỉ ngày 3 > 5); Phòng 2 dùng 6, 5, 7 kWh (ngày 1 và 3 > 5)."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1 4 10\n0 10 20 30 40",
        "expectedOutput": "0"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "3 2 3\n10 14 18\n5 8 11\n100 100 105",
        "expectedOutput": "2\n0\n1"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "2 1 5\n100 106\n200 205",
        "expectedOutput": "1\n0"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1 5 2\n1 4 6 9 10 15",
        "expectedOutput": "3"
      }
    ]
  },
  {
    "id": 5,
    "code": "W8P5",
    "topic": "Tuần 8 — Chuỗi & Mô phỏng",
    "difficulty": "Trung bình",
    "title": "[Week 8 — Bài 5] Mô phỏng bản ghi trận đấu bóng (A / B)",
    "description": "Mỗi trận có một bản ghi gồm các chữ `A` và `B`. Đọc từ trái sang phải, mỗi chữ cho biết người thắng một lượt bóng. Mỗi trận bắt đầu với `0` ván thắng và `0` điểm cho cả hai người.\n\n• **Thắng ván:** Mỗi lượt bóng đem lại `1` điểm cho người thắng lượt. Ván kết thúc ngay khi một người có **ít nhất 5 điểm** và **hơn đối phương ít nhất 2 điểm**. Người đó được cộng `1` ván thắng, điểm của cả hai trở về `0` để bắt đầu ván kế tiếp.\n• **Thắng trận:** Người đầu tiên thắng `2` ván sẽ thắng trận. Nếu bản ghi kết thúc trước thời điểm đó, trận vẫn đang chơi (`PLAYING`). Ván đang chơi dở chưa được tính cho bên nào.",
    "inputFormat": "Dòng đầu chứa số nguyên `n` (`1 ≤ n ≤ 20`).\nMỗi dòng trong `n` dòng tiếp theo là bản ghi của một trận độc lập, gồm từ `1` đến `100` ký tự `A` hoặc `B` viết liền nhau. Nếu trận đã kết thúc, ký tự cuối cùng của dòng là lượt bóng quyết định trận.",
    "outputFormat": "In ra `n` dòng tương ứng với `n` trận. Mỗi dòng gồm `<TRANG_THAI> <van_A> <van_B>`, trong đó `<TRANG_THAI>` là `A` (nếu A thắng trận), `B` (nếu B thắng trận) hoặc `PLAYING` (nếu trận đang chơi dở), kèm số ván thắng của A và B.",
    "examplesInline": [
      "AAAAABBBBBBB → B 0 1 (A thắng ván 1? Không, ở lượt 5 A đạt 5-0 thắng ván 1, rồi B thắng 7 lượt...)",
      "AAAAAAAAAAB → A 2 0"
    ],
    "constraints": [
      "1 ≤ n ≤ 20",
      "1 ≤ len(record) ≤ 100",
      "Ký tự chỉ gồm 'A' hoặc 'B'"
    ],
    "note": "Do ảnh đề gốc bị cắt phần cuối mục Đầu ra, bài tập chuẩn hóa đầu ra thành `<TRANG_THAI> <van_A> <van_B>` (ví dụ `A 2 0`, `B 1 2`, hoặc `PLAYING 1 0`) để phản ánh đầy đủ cả người thắng trận lẫn số ván thắng mỗi bên.",
    "hints": [
      "Khởi tạo `sA = sB = 0` (số ván thắng) và `pA = pB = 0` (điểm ván hiện tại).",
      "Sau mỗi ký tự `ch`, cộng điểm tương ứng, rồi kiểm tra: nếu `pA >= 5 and pA - pB >= 2` thì `sA += 1; pA = pB = 0` (tương tự cho B).",
      "Nếu `sA == 2` hoặc `sB == 2` thì dừng trận và kết luận người thắng; nếu hết chuỗi mà chưa ai đạt 2 ván thắng thì trạng thái là `PLAYING`."
    ],
    "starterPython": "import sys\n\n# Viết code của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\nout = []\nfor _ in range(n):\n    rec = input().strip()\n    sA = sB = pA = pB = 0\n    status = 'PLAYING'\n    for ch in rec:\n        if ch == 'A':\n            pA += 1\n        else:\n            pB += 1\n        if pA >= 5 and pA - pB >= 2:\n            sA += 1\n            pA = pB = 0\n        elif pB >= 5 and pB - pA >= 2:\n            sB += 1\n            pA = pB = 0\n        if sA == 2:\n            status = 'A'\n            break\n        if sB == 2:\n            status = 'B'\n            break\n    out.append(f'{status} {sA} {sB}')\nprint('\\n'.join(out))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3\nAAAAAAAAAA\nAAAAABBBBBBB\nABABABABAA",
        "expectedOutput": "A 2 0\nPLAYING 1 1\nPLAYING 1 0",
        "explanation": "Trận 1: A thắng liền 2 ván (5-0, 5-0). Trận 2: A thắng ván 1 (5-0), B thắng ván 2 (5-0), còn 2 lượt BB chưa xong ván 3 → PLAYING 1 1. Trận 3: hòa 4-4 rồi A ăn 2 điểm (6-4) thắng ván 1 → PLAYING 1 0."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2\nBBBBBBBBBB\nABABABABBB",
        "expectedOutput": "B 0 2\nPLAYING 0 1"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1\nAAAAABBBBBAB",
        "expectedOutput": "PLAYING 1 1"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1\nAAAAABBBBBABABABABAA",
        "expectedOutput": "A 2 1"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "2\nAAAA\nBBBBA",
        "expectedOutput": "PLAYING 0 0\nPLAYING 0 0"
      }
    ]
  }
];
