// Kho đề luyện tập COM1050 (Đề 07 -> Đề 16: 50 bài tập, 135 test cases đã kiểm thử 100%)
window.EXAM_BANK_PROBLEMS = [
  {
    "id": 1,
    "code": "D7B1",
    "topic": "Đề 07 — Đời sống Sinh viên & Ký túc xá",
    "difficulty": "Dễ",
    "title": "[Đề 07] Bài 1. Tính tiền điện bậc thang phòng ký túc xá",
    "description": "Cuối tháng, ban quản lý ký túc xá tính tiền điện cho mỗi phòng theo biểu giá hai bậc. Cụ thể, từ số điện thứ `1` đến số thứ `50` (tối đa `50` kWh đầu tiên) được tính với đơn giá `x` đồng/kWh; phần điện năng tiêu thụ vượt quá `50` kWh (nếu có) được tính với đơn giá `y` đồng/kWh. Ngoài ra, mỗi phòng phải đóng thêm phụ phí bảo trì cố định là `z` đồng/tháng.\n\nCho biết tổng số điện phòng đã dùng trong tháng là `k` kWh cùng các mức giá `x, y, z`. Hãy tính tổng số tiền điện phòng phải đóng và chi phí trung bình trên mỗi kWh.",
    "inputFormat": "Một dòng gồm bốn số nguyên `k x y z` cách nhau một dấu cách (`1 <= k <= 1000`, `1000 <= x <= y <= 10000`, `0 <= z <= 100000`). Không in lời nhắc khi nhập.",
    "outputFormat": "In trên một dòng tổng số tiền phải đóng (số nguyên), một dấu cách, rồi đến chi phí trung bình trên mỗi kWh theo định dạng `f\"{tb:.2f}\"`. Bỏ đơn vị khi in.",
    "examplesInline": [
      "70 2000 3000 20000 → 180000 2571.43"
    ],
    "constraints": [],
    "note": "50 kWh đầu × 2000 = 100000; 20 kWh sau × 3000 = 60000; cộng phụ phí 20000 → tổng 180000 đồng, trung bình 2571.43 đồng/kWh.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (50 kWh đầu × 2000 = 100000; 20 kWh sau × 3000 = 60000; cộng phụ phí 20000 → tổng 180000 đồng, trung bình 2571.43 đồng/kWh.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "k, x, y, z = map(int, input().split())\ntong = (min(k, 50) * x + max(0, k - 50) * y) + z\nprint(f\"{tong} {tong / k:.2f}\")\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "70 2000 3000 20000",
        "expectedOutput": "180000 2571.43",
        "explanation": "50 kWh đầu × 2000 = 100000; 20 kWh sau × 3000 = 60000; cộng phụ phí 20000 → tổng 180000 đồng, trung bình 2571.43 đồng/kWh."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "40 2000 3000 10000",
        "expectedOutput": "90000 2250.00"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "50 2500 3500 0",
        "expectedOutput": "125000 2500.00"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "100 1500 2500 25000",
        "expectedOutput": "225000 2250.00"
      }
    ]
  },
  {
    "id": 2,
    "code": "D7B2",
    "topic": "Đề 07 — Đời sống Sinh viên & Ký túc xá",
    "difficulty": "Dễ",
    "title": "[Đề 07] Bài 2. Bắt chuyến xe buýt cuối về ký túc xá",
    "description": "Sau buổi học nhóm buổi tối ở thư viện, Minh xem đồng hồ lúc `h` giờ `m` phút và cần đi bộ `w` phút mới ra tới bến xe buýt. Tại bến chỉ còn ba chuyến xe cuối cùng mang ký hiệu `A`, `B`, `C` với giờ xuất bến lần lượt được cho theo định dạng `giờ phút` trong cùng ngày. Minh chỉ có thể lên một chuyến xe nếu thời điểm Minh tới bến **nhỏ hơn hoặc bằng** giờ xuất bến của chuyến đó.\n\nHãy tìm chuyến xe xuất bến sớm nhất mà Minh kịp lên cùng số phút Minh phải chờ tại bến. Nếu có từ hai chuyến kịp lên có cùng giờ xuất bến sớm nhất thì in `BANG` kèm số phút chờ; nếu không kịp chuyến nào thì in `LO_CHUYEN`.",
    "inputFormat": "Dòng 1: ba số nguyên `h m w` (`0 <= h <= 23`, `0 <= m <= 59`, `0 <= w <= 60`).\nDòng 2: sáu số nguyên `hA mA hB mB hC mC` là giờ và phút xuất bến của ba chuyến A, B, C.",
    "outputFormat": "In `<TEN_CHUYEN_HOAC_BANG> <so_phut_cho>` nếu kịp lên xe, ngược lại in `LO_CHUYEN`.",
    "examplesInline": [
      "20 40 15 | 20 50 21 05 21 10 → B 10"
    ],
    "constraints": [],
    "note": "Minh tới bến lúc 20:55 → lỡ chuyến A (20:50), kịp B (21:05, chờ 10 phút) và C (21:10) → chọn B 10.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (Minh tới bến lúc 20:55 → lỡ chuyến A (20:50), kịp B (21:05, chờ 10 phút) và C (21:10) → chọn B 10.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "h, m, w = map(int, input().split())\nha, ma, hb, mb, hc, mc = map(int, input().split())\narr = h * 60 + m + w\ncands = [(name, hh * 60 + mm - arr) for name, hh, mm in [('A', ha, ma), ('B', hb, mb), ('C', hc, mc)] if hh * 60 + mm >= arr]\nif not cands:\n    print('LO_CHUYEN')\nelse:\n    mn = min(wait for _, wait in cands)\n    best = [name for name, wait in cands if wait == mn]\n    print('BANG' if len(best) > 1 else best[0], mn)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "20 40 15\n20 50 21 05 21 10",
        "expectedOutput": "B 10",
        "explanation": "Minh tới bến lúc 20:55 → lỡ chuyến A (20:50), kịp B (21:05, chờ 10 phút) và C (21:10) → chọn B 10."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "21 30 20\n21 40 21 45 21 49",
        "expectedOutput": "LO_CHUYEN"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "19 00 10\n19 10 19 10 19 25",
        "expectedOutput": "BANG 0"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "18 50 15\n19 20 19 10 19 05",
        "expectedOutput": "C 0"
      }
    ]
  },
  {
    "id": 3,
    "code": "D7B3",
    "topic": "Đề 07 — Đời sống Sinh viên & Ký túc xá",
    "difficulty": "Dễ",
    "title": "[Đề 07] Bài 3. Thống kê chuyên cần sinh viên (thong_ke_diem_danh)",
    "description": "Giảng viên lưu lịch sử điểm danh của một sinh viên qua từng buổi học trong danh sách `ds`, trong đó mỗi phần tử là một ký tự: `'P'` (có mặt đúng giờ), `'L'` (có mặt nhưng đi muộn), hoặc `'A'` (vắng mặt). Hãy hoàn thành hàm `thong_ke_diem_danh(ds)` trả về ba số nguyên theo thứ tự:\n1. Tổng số buổi sinh viên có tham gia lớp (tính cả `'P'` và `'L'`).\n2. Số buổi vắng mặt (`'A'`).\n3. Độ dài chuỗi buổi đi học **đúng giờ** (`'P'`) liên tiếp dài nhất (cả `'L'` và `'A'` đều làm ngắt chuỗi đúng giờ).",
    "inputFormat": "Hàm `thong_ke_diem_danh(ds)` nhận `ds: list[str]` gồm `1..100` ký tự thuộc `{'P', 'L', 'A'}`.",
    "outputFormat": "Trả về tuple `(so_buoi_tham_gia, so_buoi_vang, max_dung_gio_lien_tiep)`.",
    "examplesInline": [
      "thong_ke_diem_danh(['P', 'P', 'L', 'P', 'P', 'P', 'A', 'P']) → (7, 1, 3)"
    ],
    "constraints": [],
    "note": "Tham gia 7 buổi (6 P + 1 L), vắng 1 buổi, chuỗi đi đúng giờ liên tiếp dài nhất là 3 buổi.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (Tham gia 7 buổi (6 P + 1 L), vắng 1 buổi, chuỗi đi đúng giờ liên tiếp dài nhất là 3 buổi.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "def thong_ke_diem_danh(ds):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài tập viết hàm này chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def thong_ke_diem_danh(ds):\n    present = absent = cur = best = 0\n    for c in ds:\n        if c == 'P':\n            present += 1\n            cur += 1\n            if cur > best:\n                best = cur\n        elif c == 'L':\n            present += 1\n            cur = 0\n        else:\n            absent += 1\n            cur = 0\n    return present, absent, best\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "thong_ke_diem_danh(['P', 'P', 'L', 'P', 'P', 'P', 'A', 'P'])",
        "expectedOutput": "(7, 1, 3)",
        "explanation": "Tham gia 7 buổi (6 P + 1 L), vắng 1 buổi, chuỗi đi đúng giờ liên tiếp dài nhất là 3 buổi.",
        "testCode": "__judge_out__ = repr(thong_ke_diem_danh(['P', 'P', 'L', 'P', 'P', 'P', 'A', 'P']))"
      },
      {
        "id": 2,
        "isSample": false,
        "input": "thong_ke_diem_danh(['A', 'L', 'A', 'L'])",
        "expectedOutput": "(2, 2, 0)",
        "testCode": "__judge_out__ = repr(thong_ke_diem_danh(['A', 'L', 'A', 'L']))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "thong_ke_diem_danh(['P', 'P', 'P', 'P'])",
        "expectedOutput": "(4, 0, 4)",
        "testCode": "__judge_out__ = repr(thong_ke_diem_danh(['P', 'P', 'P', 'P']))"
      }
    ],
    "judgeMode": "function",
    "functionName": "thong_ke_diem_danh"
  },
  {
    "id": 4,
    "code": "D7B4",
    "topic": "Đề 07 — Đời sống Sinh viên & Ký túc xá",
    "difficulty": "Trung bình",
    "title": "[Đề 07] Bài 4. Chấm điểm vệ sinh các phòng ký túc xá",
    "description": "Trong tuần thi đua xanh – sạch – đẹp, tổ tự quản chấm điểm vệ sinh hằng ngày (thang điểm nguyên `0..100`) cho `n` phòng ký túc xá trong `d` ngày (`d >= 2`). Để giảm ảnh hưởng của một ngày đột xuất bận thi, điểm tổng kết tuần của mỗi phòng được tính bằng **tổng điểm của `d - 1` ngày cao nhất** (tức bỏ đúng một lần có điểm thấp nhất trong `d` ngày).\n\nVới mỗi phòng, hãy in ra điểm tổng kết tuần và cho biết phòng đó có đạt danh hiệu `DAT` hay `KHONG` (đạt khi điểm tổng kết `>= k`).",
    "inputFormat": "Dòng đầu: ba số nguyên `n d k` (`1 <= n <= 30`, `2 <= d <= 14`, `1 <= k <= 1400`).\n`n` dòng tiếp theo, mỗi dòng gồm `d` số nguyên là điểm từng ngày của một phòng.",
    "outputFormat": "In `n` dòng, mỗi dòng có dạng `<diem_tong_ket> <DAT_hoac_KHONG>`.",
    "examplesInline": [
      "2 4 250 | 80 90 60 85 | 70 75 80 70 → 255 DAT | 225 KHONG"
    ],
    "constraints": [],
    "note": "Phòng 1 bỏ 60 còn 80+90+85 = 255 ≥ 250 (DAT); Phòng 2 bỏ một lần 70 còn 225 < 250 (KHONG).",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (Phòng 1 bỏ 60 còn 80+90+85 = 255 ≥ 250 (DAT); Phòng 2 bỏ một lần 70 còn 225 < 250 (KHONG).).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "n, d, k = map(int, input().split())\nout = []\nfor _ in range(n):\n    a = list(map(int, input().split()))\n    score = sum(a) - min(a)\n    out.append(f\"{score} {'DAT' if score >= k else 'KHONG'}\")\nprint('\\n'.join(out))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "2 4 250\n80 90 60 85\n70 75 80 70",
        "expectedOutput": "255 DAT\n225 KHONG",
        "explanation": "Phòng 1 bỏ 60 còn 80+90+85 = 255 ≥ 250 (DAT); Phòng 2 bỏ một lần 70 còn 225 < 250 (KHONG)."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2 3 180\n90 90 90\n100 80 50",
        "expectedOutput": "180 DAT\n180 DAT"
      }
    ]
  },
  {
    "id": 5,
    "code": "D7B5",
    "topic": "Đề 07 — Đời sống Sinh viên & Ký túc xá",
    "difficulty": "Trung bình",
    "title": "[Đề 07] Bài 5. Mô phỏng máy giặt tự động dùng xu",
    "description": "Ký túc xá lắp đặt một máy giặt tự động hoạt động theo cơ chế nạp xu: mỗi lượt giặt tốn đúng `5` xu. Trong một phiên sử dụng, máy ghi lại một dãy lệnh gồm các thao tác viết cách nhau bởi dấu cách:\n- `I`: người dùng bỏ thêm `1` xu vào khe.\n- `W`: người dùng nhấn nút giặt — nếu số xu hiện có trong máy `>= 5` thì trừ `5` xu và tính thêm `1` lượt giặt thành công; nếu `< 5` xu thì máy báo lỗi và không trừ xu.\n- `C`: người dùng nhấn nút hủy — máy hoàn trả toàn bộ số xu đang còn trong khe về `0` (cộng vào tổng số xu đã hoàn trong phiên).\n\nCho nhật ký của `n` phiên độc lập (mỗi phiên bắt đầu với `0` xu). Hãy in ra số lượt giặt thành công, tổng xu đã hoàn và số xu còn kẹt lại trong máy cuối phiên.",
    "inputFormat": "Dòng đầu: `n` (`1 <= n <= 20`).\n`n` dòng tiếp theo, mỗi dòng là một chuỗi độ dài `1..100` gồm các ký tự `I`, `W`, `C` viết liền nhau.",
    "outputFormat": "In `n` dòng, mỗi dòng gồm ba số nguyên `<so_luot_giat> <tong_xu_hoan> <xu_con_lai>`.",
    "examplesInline": [
      "3 | IIIIIIWC | IIIWWIIW | IIIIIIIIIIWW → 1 1 0 | 1 0 0 | 2 0 0"
    ],
    "constraints": [],
    "note": "Phiên 1: nạp 6 xu, giặt 1 lần còn 1 xu, nhấn C hoàn 1 xu. Phiên 2: 3 xu nhấn W lỗi 2 lần, nạp thêm 2 xu thành 5 rồi giặt thành công. Phiên 3: 10 xu giặt 2 lần.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (Phiên 1: nạp 6 xu, giặt 1 lần còn 1 xu, nhấn C hoàn 1 xu. Phiên 2: 3 xu nhấn W lỗi 2 lần, nạp thêm 2 xu thành 5 rồi giặt thành công. Phiên 3: 10 xu giặt 2 lần.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\nout = []\nfor _ in range(n):\n    s = input().strip()\n    coins = washes = refunded = 0\n    for ch in s:\n        if ch == 'I':\n            coins += 1\n        elif ch == 'W':\n            if coins >= 5:\n                coins -= 5\n                washes += 1\n        elif ch == 'C':\n            refunded += coins\n            coins = 0\n    out.append(f'{washes} {refunded} {coins}')\nprint('\\n'.join(out))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3\nIIIIIIWC\nIIIWWIIW\nIIIIIIIIIIWW",
        "expectedOutput": "1 1 0\n1 0 0\n2 0 0",
        "explanation": "Phiên 1: nạp 6 xu, giặt 1 lần còn 1 xu, nhấn C hoàn 1 xu. Phiên 2: 3 xu nhấn W lỗi 2 lần, nạp thêm 2 xu thành 5 rồi giặt thành công. Phiên 3: 10 xu giặt 2 lần."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2\nIIIIWCI\nIIIIIIIIWCIII",
        "expectedOutput": "0 4 1\n1 3 3"
      }
    ]
  },
  {
    "id": 6,
    "code": "D8B1",
    "topic": "Đề 08 — Giao thông & Vận hành Đô thị",
    "difficulty": "Dễ",
    "title": "[Đề 08] Bài 1. Tính cước xe công nghệ giờ cao điểm",
    "description": "Một hãng xe công nghệ tính cước theo quy tắc: giá mở cửa cho `2` km đầu tiên là `a` đồng (đi dưới hoặc bằng `2` km vẫn trả đủ `a` đồng); mỗi km tiếp theo từ km thứ `3` trở đi có giá `b` đồng/km. Vào khung giờ cao điểm, tổng tiền cước sau khi tính theo quãng đường sẽ cộng thêm phụ phí `p%` (làm tròn xuống phần nguyên bằng phép chia nguyên `// 100`).\n\nCho quãng đường `d` km cùng các tham số `a, b, p`, hãy tính tổng cước hành khách phải trả (số nguyên) và cước trung bình mỗi km.",
    "inputFormat": "Một dòng gồm bốn số nguyên `d a b p` (`1 <= d <= 200`, `10000 <= a <= 50000`, `5000 <= b <= 30000`, `0 <= p <= 100`).",
    "outputFormat": "In `<tong_cuoc> <cuoc_trung_binh:.2f>` trên một dòng.",
    "examplesInline": [
      "5 20000 10000 20 → 60000 12000.00"
    ],
    "constraints": [],
    "note": "Cước gốc = 20000 + 3×10000 = 50000; phụ phí 20% = 10000 → tổng 60000 đồng, trung bình 12000.00 đồng/km.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (Cước gốc = 20000 + 3×10000 = 50000; phụ phí 20% = 10000 → tổng 60000 đồng, trung bình 12000.00 đồng/km.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "d, a, b, p = map(int, input().split())\nbase = a + max(0, d - 2) * b\ntong = base + (base * p) // 100\nprint(f\"{tong} {tong / d:.2f}\")\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5 20000 10000 20",
        "expectedOutput": "60000 12000.00",
        "explanation": "Cước gốc = 20000 + 3×10000 = 50000; phụ phí 20% = 10000 → tổng 60000 đồng, trung bình 12000.00 đồng/km."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1 25000 12000 0",
        "expectedOutput": "25000 25000.00"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "3 20000 10000 15",
        "expectedOutput": "34500 11500.00"
      }
    ]
  },
  {
    "id": 7,
    "code": "D8B2",
    "topic": "Đề 08 — Giao thông & Vận hành Đô thị",
    "difficulty": "Dễ",
    "title": "[Đề 08] Bài 2. Đánh giá hiệu suất 3 shipper nội thành",
    "description": "Cuối ngày, bưu cục chấm điểm hiệu suất cho ba shipper `A`, `B`, `C`. Mỗi đơn hàng giao thành công được cộng `10` điểm, nhưng mỗi đơn giao trễ giờ bị trừ `15` điểm. Điểm hiệu suất của mỗi người được tính bằng `10 * so_don - 15 * so_don_tre` (có thể âm).\n\nHãy tìm shipper có điểm hiệu suất cao nhất trong ngày; nếu có từ hai shipper cùng đạt điểm cao nhất thì in `BANG` kèm số điểm đó.",
    "inputFormat": "Dòng 1: ba số nguyên `dA dB dC` là số đơn giao thành công (`0 <= d <= 200`).\nDòng 2: ba số nguyên `tA tB tC` là số đơn giao trễ (`0 <= t <= d`).",
    "outputFormat": "In `<TEN_SHIPPER_HOAC_BANG> <diem_cao_nhat>`.",
    "examplesInline": [
      "20 25 18 | 1 4 0 → B 190"
    ],
    "constraints": [],
    "note": "Shipper A đạt 20*10 - 1*15 = 185 điểm, B đạt 25*10 - 4*15 = 190 điểm, C đạt 18*10 - 0*15 = 180 điểm → B cao nhất với 190 điểm.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (Shipper A đạt 20*10 - 1*15 = 185 điểm, B đạt 25*10 - 4*15 = 190 điểm, C đạt 18*10 - 0*15 = 180 điểm → B cao nhất với 190 điểm.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "da, db, dc = map(int, input().split())\nta, tb, tc = map(int, input().split())\nsc = [('A', 10 * da - 15 * ta), ('B', 10 * db - 15 * tb), ('C', 10 * dc - 15 * tc)]\nmx = max(v for _, v in sc)\nw = [k for k, v in sc if v == mx]\nprint('BANG' if len(w) > 1 else w[0], mx)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "20 25 18\n1 4 0",
        "expectedOutput": "B 190",
        "explanation": "Shipper A đạt 20*10 - 1*15 = 185 điểm, B đạt 25*10 - 4*15 = 190 điểm, C đạt 18*10 - 0*15 = 180 điểm → B cao nhất với 190 điểm."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "10 13 10\n0 2 0",
        "expectedOutput": "BANG 100"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "5 4 6\n5 4 6",
        "expectedOutput": "B -20"
      }
    ]
  },
  {
    "id": 8,
    "code": "D8B3",
    "topic": "Đề 08 — Giao thông & Vận hành Đô thị",
    "difficulty": "Dễ",
    "title": "[Đề 08] Bài 3. Phân tích lưu lượng xe nút giao thông (phan_tich_luu_luong)",
    "description": "Camera giao thông tại một ngã tư đếm số lượt xe đi qua theo từng phút và lưu vào danh sách `ds`. Một phút được xem là **thông thoáng** nếu số xe `< 30`, và được xem là **ùn tắc** nếu số xe `>= 80` (các phút từ `30` đến `79` xe là mức bình thường).\n\nHoàn thành hàm `phan_tich_luu_luong(ds)` trả về ba số nguyên: số phút thông thoáng, số phút ùn tắc, và độ dài đợt ùn tắc liên tiếp dài nhất (tính bằng phút).",
    "inputFormat": "Tham số `ds: list[int]` (`1 <= len(ds) <= 200`, `0 <= ds[i] <= 300`).",
    "outputFormat": "Trả về tuple `(so_phut_thong_thoang, so_phut_un_tac, max_un_tac_lien_tiep)`.",
    "examplesInline": [
      "phan_tich_luu_luong([20, 85, 90, 50, 80, 100, 95, 15]) → (2, 5, 3)"
    ],
    "constraints": [],
    "note": "2 phút thông thoáng (20, 15); 5 phút ùn tắc; đợt ùn tắc dài nhất kéo dài 3 phút (80, 100, 95).",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (2 phút thông thoáng (20, 15); 5 phút ùn tắc; đợt ùn tắc dài nhất kéo dài 3 phút (80, 100, 95).).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "def phan_tich_luu_luong(ds):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài tập viết hàm này chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def phan_tich_luu_luong(ds):\n    free = jam = cur = best = 0\n    for x in ds:\n        if x < 30:\n            free += 1\n            cur = 0\n        elif x >= 80:\n            jam += 1\n            cur += 1\n            if cur > best:\n                best = cur\n        else:\n            cur = 0\n    return free, jam, best\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "phan_tich_luu_luong([20, 85, 90, 50, 80, 100, 95, 15])",
        "expectedOutput": "(2, 5, 3)",
        "explanation": "2 phút thông thoáng (20, 15); 5 phút ùn tắc; đợt ùn tắc dài nhất kéo dài 3 phút (80, 100, 95).",
        "testCode": "__judge_out__ = repr(phan_tich_luu_luong([20, 85, 90, 50, 80, 100, 95, 15]))"
      },
      {
        "id": 2,
        "isSample": false,
        "input": "phan_tich_luu_luong([30, 50, 79])",
        "expectedOutput": "(0, 0, 0)",
        "testCode": "__judge_out__ = repr(phan_tich_luu_luong([30, 50, 79]))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "phan_tich_luu_luong([80, 81, 82, 83])",
        "expectedOutput": "(0, 4, 4)",
        "testCode": "__judge_out__ = repr(phan_tich_luu_luong([80, 81, 82, 83]))"
      }
    ],
    "judgeMode": "function",
    "functionName": "phan_tich_luu_luong"
  },
  {
    "id": 9,
    "code": "D8B4",
    "topic": "Đề 08 — Giao thông & Vận hành Đô thị",
    "difficulty": "Dễ",
    "title": "[Đề 08] Bài 4. Kiểm tra tải trọng xe tải qua trạm cân",
    "description": "Một trạm cân kiểm tra `n` chuyến xe tải, mỗi xe có tải trọng hàng hóa tối đa cho phép là `M` kg. Mỗi chuyến xe chở một số kiện hàng có khối lượng nguyên (kg). Hãy kiểm tra từng chuyến xe: nếu tổng khối lượng hàng `<= M` thì in `HOP_LE <tong_khoi_luong>`, ngược lại in `QUA_TAI <khoi_luong_vuot>` (bằng `tong_khoi_luong - M`).",
    "inputFormat": "Dòng 1: hai số nguyên `n M` (`1 <= n <= 30`, `1 <= M <= 100000`).\n`n` dòng tiếp theo, mỗi dòng bắt đầu bằng số kiện hàng `m` (`1 <= m <= 50`), theo sau là `m` số nguyên là khối lượng từng kiện hàng.",
    "outputFormat": "In `n` dòng theo đúng thứ tự các chuyến xe.",
    "examplesInline": [
      "2 1000 | 3 300 400 250 | 4 300 300 300 250 → HOP_LE 950 | QUA_TAI 150"
    ],
    "constraints": [],
    "note": "Xe 1 tổng 950 ≤ 1000; Xe 2 tổng 1150 vượt 150 kg.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (Xe 1 tổng 950 ≤ 1000; Xe 2 tổng 1150 vượt 150 kg.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "n, M = map(int, input().split())\nout = []\nfor _ in range(n):\n    vals = list(map(int, input().split()))\n    total = sum(vals[1:1 + vals[0]])\n    if total <= M:\n        out.append(f'HOP_LE {total}')\n    else:\n        out.append(f'QUA_TAI {total - M}')\nprint('\\n'.join(out))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "2 1000\n3 300 400 250\n4 300 300 300 250",
        "expectedOutput": "HOP_LE 950\nQUA_TAI 150",
        "explanation": "Xe 1 tổng 950 ≤ 1000; Xe 2 tổng 1150 vượt 150 kg."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2 500\n2 250 250\n1 501",
        "expectedOutput": "HOP_LE 500\nQUA_TAI 1"
      }
    ]
  },
  {
    "id": 10,
    "code": "D8B5",
    "topic": "Đề 08 — Giao thông & Vận hành Đô thị",
    "difficulty": "Trung bình",
    "title": "[Đề 08] Bài 5. Mô phỏng bãi đỗ xe thông minh",
    "description": "Một bãi đỗ xe tự động có sức chứa tối đa `C` xe, ban đầu trống (`0` xe). Hệ thống cổng ghi lại nhật ký trong ngày bằng một chuỗi gồm ký tự `E` (có một xe đến cổng xin vào) và `L` (có một xe rời khỏi bãi):\n- Khi gặp `E`: nếu bãi còn chỗ (`hien_tai < C`) thì cho xe vào (`hien_tai += 1`); nếu bãi đã đầy (`hien_tai == C`) thì xe bị từ chối (tăng biến đếm từ chối).\n- Khi gặp `L`: nếu trong bãi có xe (`hien_tai > 0`) thì giảm `hien_tai -= 1`; nếu bãi đang trống thì bỏ qua.\n\nCho `n` ngày độc lập (mỗi ngày đều có sức chứa `C`), hãy in ra cho từng ngày: số xe còn lại cuối ngày, số lượt xe bị từ chối, và số xe cao nhất cùng có mặt trong bãi tại một thời điểm.",
    "inputFormat": "Dòng 1: hai số nguyên `n C` (`1 <= n <= 20`, `1 <= C <= 50`).\n`n` dòng tiếp theo, mỗi dòng là chuỗi `E`/`L` độ dài `1..100`.",
    "outputFormat": "In `n` dòng, mỗi dòng gồm ba số nguyên `<con_lai> <bi_tu_choi> <dong_nhat>`.",
    "examplesInline": [
      "2 3 | EEEELE | LLEELL → 3 1 3 | 0 0 2"
    ],
    "constraints": [],
    "note": "Ngày 1: 3 xe vào đầy, xe thứ 4 bị từ chối, 1 xe ra, 1 xe vào → còn 3, từ chối 1, đỉnh 3. Ngày 2: 2 L đầu bị bỏ qua, 2 xe vào rồi 2 xe ra.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (Ngày 1: 3 xe vào đầy, xe thứ 4 bị từ chối, 1 xe ra, 1 xe vào → còn 3, từ chối 1, đỉnh 3. Ngày 2: 2 L đầu bị bỏ qua, 2 xe vào rồi 2 xe ra.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "n, C = map(int, input().split())\nout = []\nfor _ in range(n):\n    s = input().strip()\n    cur = rej = peak = 0\n    for c in s:\n        if c == 'E':\n            if cur < C:\n                cur += 1\n                if cur > peak: peak = cur\n            else:\n                rej += 1\n        elif c == 'L':\n            if cur > 0:\n                cur -= 1\n    out.append(f'{cur} {rej} {peak}')\nprint('\\n'.join(out))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "2 3\nEEEELE\nLLEELL",
        "expectedOutput": "3 1 3\n0 0 2",
        "explanation": "Ngày 1: 3 xe vào đầy, xe thứ 4 bị từ chối, 1 xe ra, 1 xe vào → còn 3, từ chối 1, đỉnh 3. Ngày 2: 2 L đầu bị bỏ qua, 2 xe vào rồi 2 xe ra."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2 2\nEEEE\nELEL",
        "expectedOutput": "2 2 2\n0 0 1"
      }
    ]
  },
  {
    "id": 11,
    "code": "D9B1",
    "topic": "Đề 09 — Thương mại Điện tử & Dịch vụ",
    "difficulty": "Dễ",
    "title": "[Đề 09] Bài 1. Hóa đơn quán cà phê có khuyến mãi 10%",
    "description": "Một nhóm bạn vào quán cà phê gọi `a` ly đồ uống (giá `x` đồng/ly) và `b` chiếc bánh ngọt (giá `y` đồng/chiếc). Quán đang có chương trình khuyến mãi: nếu tổng giá trị hóa đơn ban đầu đạt từ `100000` đồng trở lên thì khách được giảm `10%` trên toàn bộ hóa đơn; ngược lại không được giảm.\n\nHãy tính số tiền khách thực tế phải thanh toán (số nguyên, làm tròn xuống nếu có lẻ) và số tiền trung bình mỗi người/món (trên tổng `a + b` món) sau giảm giá.",
    "inputFormat": "Một dòng gồm bốn số nguyên `a b x y` (`0 <= a, b <= 100`, `a + b >= 1`, `1000 <= x, y <= 200000`).",
    "outputFormat": "In `<tien_thanh_toan> <trung_binh_moi_mon:.2f>` trên một dòng.",
    "examplesInline": [
      "3 2 30000 20000 → 117000 23400.00"
    ],
    "constraints": [],
    "note": "Tổng gốc = 130000 ≥ 100000 → giảm 10% còn 117000 đồng; trung bình 23400.00 đồng/món.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (Tổng gốc = 130000 ≥ 100000 → giảm 10% còn 117000 đồng; trung bình 23400.00 đồng/món.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "a, b, x, y = map(int, input().split())\ntong = a * x + b * y\npay = tong - (tong * 10) // 100 if tong >= 100000 else tong\nprint(f\"{pay} {pay / (a + b):.2f}\")\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3 2 30000 20000",
        "expectedOutput": "117000 23400.00",
        "explanation": "Tổng gốc = 130000 ≥ 100000 → giảm 10% còn 117000 đồng; trung bình 23400.00 đồng/món."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2 1 25000 20000",
        "expectedOutput": "70000 23333.33"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2 2 25000 25000",
        "expectedOutput": "90000 22500.00"
      }
    ]
  },
  {
    "id": 12,
    "code": "D9B2",
    "topic": "Đề 09 — Thương mại Điện tử & Dịch vụ",
    "difficulty": "Dễ",
    "title": "[Đề 09] Bài 2. Chọn mã giảm giá có lợi nhất",
    "description": "Khi đặt một đơn hàng có tiền hàng là `S` đồng và phí vận chuyển là `F` đồng trên sàn TMĐT, bạn chỉ được áp dụng **duy nhất một** trong ba mã giảm giá:\n- Mã `A`: giảm trực tiếp `d1` đồng nếu `S >= m1` (không đủ điều kiện thì giảm `0` đồng).\n- Mã `B`: giảm `p%` giá trị tiền hàng `S` (tính `S * p // 100`), nhưng giảm tối đa không quá `cap` đồng.\n- Mã `C`: giảm phí vận chuyển tối đa `fs` đồng (tức giảm `min(F, fs)` đồng).\n\nHãy tìm mã giúp giảm được nhiều tiền nhất cùng số tiền giảm được; nếu có từ hai mã giảm bằng nhau ở mức cao nhất thì in `BANG`.",
    "inputFormat": "Dòng 1: hai số nguyên `S F` (`1000 <= S <= 10000000`, `0 <= F <= 200000`).\nDòng 2: năm số nguyên `m1 d1 p cap fs`.",
    "outputFormat": "In `<MA_HOAC_BANG> <so_tien_giam>`.",
    "examplesInline": [
      "250000 30000 | 200000 25000 15 35000 30000 → B 35000"
    ],
    "constraints": [],
    "note": "A giảm 25000, B giảm min(37500, 35000) = 35000, C giảm 30000 → chọn B 35000.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (A giảm 25000, B giảm min(37500, 35000) = 35000, C giảm 30000 → chọn B 35000.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "S, F = map(int, input().split())\nm1, d1, p, cap, fs = map(int, input().split())\ngA = d1 if S >= m1 else 0\ngB = min((S * p) // 100, cap)\ngC = min(F, fs)\nopts = [('A', gA), ('B', gB), ('C', gC)]\nmx = max(v for _, v in opts)\nw = [k for k, v in opts if v == mx]\nprint('BANG' if len(w) > 1 else w[0], mx)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "250000 30000\n200000 25000 15 35000 30000",
        "expectedOutput": "B 35000",
        "explanation": "A giảm 25000, B giảm min(37500, 35000) = 35000, C giảm 30000 → chọn B 35000."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "150000 25000\n200000 40000 10 20000 25000",
        "expectedOutput": "C 25000"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "300000 20000\n100000 20000 10 20000 20000",
        "expectedOutput": "BANG 20000"
      }
    ]
  },
  {
    "id": 13,
    "code": "D9B3",
    "topic": "Đề 09 — Thương mại Điện tử & Dịch vụ",
    "difficulty": "Dễ",
    "title": "[Đề 09] Bài 3. Thống kê đánh giá sao sản phẩm (thong_ke_danh_gia)",
    "description": "Một gian hàng thu thập danh sách `ds` gồm các đánh giá sao nguyên (từ `1` đến `5` sao) theo thứ tự thời gian. Đánh giá **tốt** là `4` hoặc `5` sao, đánh giá **kém** là `1` hoặc `2` sao (đánh giá `3` sao là trung bình).\n\nHoàn thành hàm `thong_ke_danh_gia(ds)` trả về ba số nguyên: số đánh giá tốt, số đánh giá kém, và độ dài chuỗi đánh giá **5 sao** liên tiếp dài nhất.",
    "inputFormat": "Tham số `ds: list[int]` (`1 <= len(ds) <= 200`, `1 <= ds[i] <= 5`).",
    "outputFormat": "Trả về tuple `(so_tot, so_kem, max_5_sao_lien_tiep)`.",
    "examplesInline": [
      "thong_ke_danh_gia([5, 5, 4, 3, 5, 5, 5, 1, 2]) → (6, 2, 3)"
    ],
    "constraints": [],
    "note": "6 đánh giá tốt (4–5 sao), 2 đánh giá kém (1–2 sao), chuỗi 5 sao dài nhất là 3.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (6 đánh giá tốt (4–5 sao), 2 đánh giá kém (1–2 sao), chuỗi 5 sao dài nhất là 3.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "def thong_ke_danh_gia(ds):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài tập viết hàm này chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def thong_ke_danh_gia(ds):\n    good = bad = cur = best = 0\n    for x in ds:\n        if x >= 4:\n            good += 1\n        elif x <= 2:\n            bad += 1\n        if x == 5:\n            cur += 1\n            if cur > best:\n                best = cur\n        else:\n            cur = 0\n    return good, bad, best\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "thong_ke_danh_gia([5, 5, 4, 3, 5, 5, 5, 1, 2])",
        "expectedOutput": "(6, 2, 3)",
        "explanation": "6 đánh giá tốt (4–5 sao), 2 đánh giá kém (1–2 sao), chuỗi 5 sao dài nhất là 3.",
        "testCode": "__judge_out__ = repr(thong_ke_danh_gia([5, 5, 4, 3, 5, 5, 5, 1, 2]))"
      },
      {
        "id": 2,
        "isSample": false,
        "input": "thong_ke_danh_gia([3, 3, 4, 4])",
        "expectedOutput": "(2, 0, 0)",
        "testCode": "__judge_out__ = repr(thong_ke_danh_gia([3, 3, 4, 4]))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "thong_ke_danh_gia([5, 5, 5, 5])",
        "expectedOutput": "(4, 0, 4)",
        "testCode": "__judge_out__ = repr(thong_ke_danh_gia([5, 5, 5, 5]))"
      }
    ],
    "judgeMode": "function",
    "functionName": "thong_ke_danh_gia"
  },
  {
    "id": 14,
    "code": "D9B4",
    "topic": "Đề 09 — Thương mại Điện tử & Dịch vụ",
    "difficulty": "Dễ",
    "title": "[Đề 09] Bài 4. Tổng kết ca bán hàng của nhân viên thu ngân",
    "description": "Quản lý siêu thị theo dõi hiệu quả của `n` nhân viên thu ngân trong `d` ngày làm việc với chỉ tiêu mỗi ngày là `k` đơn hàng. Mỗi nhân viên có danh sách số đơn hàng xử lý được trong từng ngày.\n\nVới mỗi nhân viên, hãy tính tổng số đơn xử lý được trong cả `d` ngày và số ngày đạt hoặc vượt chỉ tiêu (`>= k`).",
    "inputFormat": "Dòng 1: `n d k` (`1 <= n, d <= 30`, `1 <= k <= 500`).\n`n` dòng tiếp theo, mỗi dòng gồm `d` số nguyên không âm.",
    "outputFormat": "In `n` dòng, mỗi dòng gồm `<tong_don> <so_ngay_dat_chi_tieu>`.",
    "examplesInline": [
      "2 4 20 | 18 20 25 19 | 22 24 20 30 → 82 2 | 96 4"
    ],
    "constraints": [],
    "note": "NV 1 tổng 82 đơn, 2 ngày ≥ 20; NV 2 tổng 96 đơn, cả 4 ngày ≥ 20.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (NV 1 tổng 82 đơn, 2 ngày ≥ 20; NV 2 tổng 96 đơn, cả 4 ngày ≥ 20.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "n, d, k = map(int, input().split())\nout = []\nfor _ in range(n):\n    a = list(map(int, input().split()))\n    out.append(f\"{sum(a)} {sum(1 for x in a if x >= k)}\")\nprint('\\n'.join(out))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "2 4 20\n18 20 25 19\n22 24 20 30",
        "expectedOutput": "82 2\n96 4",
        "explanation": "NV 1 tổng 82 đơn, 2 ngày ≥ 20; NV 2 tổng 96 đơn, cả 4 ngày ≥ 20."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1 3 50\n10 20 30",
        "expectedOutput": "60 0"
      }
    ]
  },
  {
    "id": 15,
    "code": "D9B5",
    "topic": "Đề 09 — Thương mại Điện tử & Dịch vụ",
    "difficulty": "Trung bình",
    "title": "[Đề 09] Bài 5. Mô phỏng thời gian hoạt động thang máy chung cư",
    "description": "Một thang máy chung cư (tầng `1` đến tầng `20`) bắt đầu mỗi phiên hoạt động ở tầng `1`. Trong một phiên, thang máy nhận lần lượt danh sách `m` yêu cầu tầng đến. Quy tắc tính thời gian:\n- Di chuyển giữa hai tầng tốn `2` giây cho mỗi tầng chênh lệch (`2 * |tầng_mới - tầng_hiện_tại|`).\n- Nếu tầng gọi khác tầng hiện tại, sau khi tới nơi thang máy dừng mở cửa tốn thêm `5` giây; nếu tầng gọi trùng đúng tầng đang đứng thì chỉ mất `0` giây (bỏ qua).\n\nCho `n` phiên độc lập, hãy tính tổng thời gian hoạt động (giây) và tầng dừng cuối cùng của thang máy ở mỗi phiên.",
    "inputFormat": "Dòng 1: `n` (`1 <= n <= 20`).\n`n` dòng tiếp theo, mỗi dòng gồm số lượng yêu cầu `m` (`1 <= m <= 50`) và `m` số nguyên trong `[1, 20]`.",
    "outputFormat": "In `n` dòng, mỗi dòng gồm `<tong_thoi_gian> <tang_cuoi>`.",
    "examplesInline": [
      "2 | 3 5 5 2 | 2 1 10 → 24 2 | 23 10"
    ],
    "constraints": [],
    "note": "Phiên 1: 1→5 mất 8+5=13s, gọi 5 trùng (0s), 5→2 mất 6+5=11s → tổng 24s, dừng tầng 2. Phiên 2: gọi 1 (0s), 1→10 mất 18+5=23s.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (Phiên 1: 1→5 mất 8+5=13s, gọi 5 trùng (0s), 5→2 mất 6+5=11s → tổng 24s, dừng tầng 2. Phiên 2: gọi 1 (0s), 1→10 mất 18+5=23s.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\nout = []\nfor _ in range(n):\n    vals = list(map(int, input().split()))\n    reqs = vals[1:1 + vals[0]]\n    cur = 1\n    sec = 0\n    for f in reqs:\n        if f != cur:\n            sec += abs(f - cur) * 2 + 5\n            cur = f\n    out.append(f'{sec} {cur}')\nprint('\\n'.join(out))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "2\n3 5 5 2\n2 1 10",
        "expectedOutput": "24 2\n23 10",
        "explanation": "Phiên 1: 1→5 mất 8+5=13s, gọi 5 trùng (0s), 5→2 mất 6+5=11s → tổng 24s, dừng tầng 2. Phiên 2: gọi 1 (0s), 1→10 mất 18+5=23s."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2\n1 1\n4 3 6 4 1",
        "expectedOutput": "0 1\n40 1"
      }
    ]
  },
  {
    "id": 16,
    "code": "D10B1",
    "topic": "Đề 10 — Sức khỏe, Thể thao & Học tập",
    "difficulty": "Dễ",
    "title": "[Đề 10] Bài 1. Theo dõi lượng nước uống trong ngày",
    "description": "Một ứng dụng sức khỏe tính lượng nước khuyến nghị cần uống mỗi ngày (đơn vị ml) theo công thức: `35 * w + 12 * t`, trong đó `w` là cân nặng (kg) và `t` là thời gian vận động (phút). Trong ngày hôm nay, người dùng đã uống `c` cốc nước, mỗi cốc có dung tích `v` ml.\n\nHãy tính lượng nước khuyến nghị (số nguyên, ml) và tỷ lệ phần trăm mục tiêu đã hoàn thành (`da_uong * 100 / khuyen_nghi`).",
    "inputFormat": "Một dòng gồm bốn số nguyên `w t c v` (`30 <= w <= 150`, `0 <= t <= 300`, `0 <= c <= 50`, `50 <= v <= 1000`).",
    "outputFormat": "In `<nhu_cau_ml> <phan_tram_hoan_thanh:.2f>` trên một dòng.",
    "examplesInline": [
      "60 30 8 250 → 2460 81.30"
    ],
    "constraints": [],
    "note": "Nhu cầu = 35×60 + 12×30 = 2460 ml; đã uống 2000 ml → đạt 81.30%.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (Nhu cầu = 35×60 + 12×30 = 2460 ml; đã uống 2000 ml → đạt 81.30%.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "w, t, c, v = map(int, input().split())\nneed = 35 * w + 12 * t\npct = (c * v) * 100.0 / need\nprint(f\"{need} {pct:.2f}\")\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "60 30 8 250",
        "expectedOutput": "2460 81.30",
        "explanation": "Nhu cầu = 35×60 + 12×30 = 2460 ml; đã uống 2000 ml → đạt 81.30%."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "50 0 7 250",
        "expectedOutput": "1750 100.00"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "70 50 10 300",
        "expectedOutput": "3050 98.36"
      }
    ]
  },
  {
    "id": 17,
    "code": "D10B2",
    "topic": "Đề 10 — Sức khỏe, Thể thao & Học tập",
    "difficulty": "Dễ",
    "title": "[Đề 10] Bài 2. Xếp hạng 3 vận động viên bơi lội",
    "description": "Ba vận động viên `A`, `B`, `C` thi bơi 2 lượt tính tổng thời gian (giây). Nếu vận động viên nào phạm lỗi chạm thành sớm (`loi = 1`), tổng thời gian của họ bị cộng phạt thêm `2` giây (`loi = 0` không bị phạt).\n\nHãy tìm vận động viên có tổng thành tích nhỏ nhất (nhanh nhất); nếu có từ hai vận động viên cùng thành tích tốt nhất thì in `BANG`.",
    "inputFormat": "Dòng 1: ba số nguyên `t1A t1B t1C` (lượt 1).\nDòng 2: ba số nguyên `t2A t2B t2C` (lượt 2).\nDòng 3: ba số nguyên `fA fB fC` (0 hoặc 1 cho biết có phạm lỗi không).",
    "outputFormat": "In `<TEN_VDV_HOAC_BANG> <tong_thoi_gian_nhanh_nhat>`.",
    "examplesInline": [
      "52 51 53 | 54 54 52 | 0 1 0 → C 105"
    ],
    "constraints": [],
    "note": "A: 106s, B: 51+54+2=107s, C: 105s → C nhanh nhất.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (A: 106s, B: 51+54+2=107s, C: 105s → C nhanh nhất.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "t1 = list(map(int, input().split()))\nt2 = list(map(int, input().split()))\nfl = list(map(int, input().split()))\nres = [(name, t1[i] + t2[i] + 2 * fl[i]) for i, name in enumerate(['A', 'B', 'C'])]\nmn = min(v for _, v in res)\nw = [k for k, v in res if v == mn]\nprint('BANG' if len(w) > 1 else w[0], mn)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "52 51 53\n54 54 52\n0 1 0",
        "expectedOutput": "C 105",
        "explanation": "A: 106s, B: 51+54+2=107s, C: 105s → C nhanh nhất."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "50 52 51\n52 50 49\n0 0 1",
        "expectedOutput": "BANG 102"
      }
    ]
  },
  {
    "id": 18,
    "code": "D10B3",
    "topic": "Đề 10 — Sức khỏe, Thể thao & Học tập",
    "difficulty": "Dễ",
    "title": "[Đề 10] Bài 3. Phân tích vùng nhịp tim khi chạy bộ (thong_ke_nhip_tim)",
    "description": "Đồng hồ thể thao ghi lại nhịp tim (nhịp/phút) theo từng phút trong buổi tập vào danh sách `ds`. Khoảng `[120, 150]` được gọi là **vùng đốt mỡ**, còn mức `> 170` được gọi là **vùng quá sức**.\n\nHoàn thành hàm `thong_ke_nhip_tim(ds)` trả về ba số nguyên: số phút ở vùng đốt mỡ, số phút ở vùng quá sức, và độ dài chuỗi phút liên tiếp nằm trong vùng đốt mỡ dài nhất.",
    "inputFormat": "Tham số `ds: list[int]` (`1 <= len(ds) <= 200`, `50 <= ds[i] <= 220`).",
    "outputFormat": "Trả về tuple `(so_phut_dot_mo, so_phut_qua_suc, max_dot_mo_lien_tiep)`.",
    "examplesInline": [
      "thong_ke_nhip_tim([110, 125, 140, 150, 175, 130, 135]) → (5, 1, 3)"
    ],
    "constraints": [],
    "note": "5 phút đốt mỡ, 1 phút quá sức (175), chuỗi đốt mỡ dài nhất là 3 phút (125, 140, 150).",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (5 phút đốt mỡ, 1 phút quá sức (175), chuỗi đốt mỡ dài nhất là 3 phút (125, 140, 150).).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "def thong_ke_nhip_tim(ds):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài tập viết hàm này chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def thong_ke_nhip_tim(ds):\n    fat = high = cur = best = 0\n    for x in ds:\n        if 120 <= x <= 150:\n            fat += 1\n            cur += 1\n            if cur > best:\n                best = cur\n        else:\n            cur = 0\n            if x > 170:\n                high += 1\n    return fat, high, best\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "thong_ke_nhip_tim([110, 125, 140, 150, 175, 130, 135])",
        "expectedOutput": "(5, 1, 3)",
        "explanation": "5 phút đốt mỡ, 1 phút quá sức (175), chuỗi đốt mỡ dài nhất là 3 phút (125, 140, 150).",
        "testCode": "__judge_out__ = repr(thong_ke_nhip_tim([110, 125, 140, 150, 175, 130, 135]))"
      },
      {
        "id": 2,
        "isSample": false,
        "input": "thong_ke_nhip_tim([90, 100, 171, 180])",
        "expectedOutput": "(0, 2, 0)",
        "testCode": "__judge_out__ = repr(thong_ke_nhip_tim([90, 100, 171, 180]))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "thong_ke_nhip_tim([120, 150, 120, 150])",
        "expectedOutput": "(4, 0, 4)",
        "testCode": "__judge_out__ = repr(thong_ke_nhip_tim([120, 150, 120, 150]))"
      }
    ],
    "judgeMode": "function",
    "functionName": "thong_ke_nhip_tim"
  },
  {
    "id": 19,
    "code": "D10B4",
    "topic": "Đề 10 — Sức khỏe, Thể thao & Học tập",
    "difficulty": "Dễ",
    "title": "[Đề 10] Bài 4. Đếm số lần tiến bộ rõ rệt qua các bài quiz",
    "description": "Giáo viên theo dõi điểm kiểm tra ngắn (quiz, thang `0..100`) của `n` học sinh trong `d` tuần liên tiếp. Một học sinh được xem là có một lần **tiến bộ rõ rệt** ở tuần `i` (`i >= 2`) nếu điểm tuần `i` cao hơn điểm tuần `i - 1` ít nhất `k` điểm (`a[i] - a[i - 1] >= k`).\n\nVới mỗi học sinh, hãy đếm số lần tiến bộ rõ rệt trong `d` tuần đó.",
    "inputFormat": "Dòng 1: `n d k` (`1 <= n <= 30`, `2 <= d <= 20`, `1 <= k <= 50`).\n`n` dòng tiếp theo, mỗi dòng gồm `d` số nguyên.",
    "outputFormat": "In `n` dòng, mỗi dòng là số lần tiến bộ rõ rệt của học sinh tương ứng.",
    "examplesInline": [
      "2 5 10 | 60 70 65 80 85 | 50 55 60 65 70 → 2 | 0"
    ],
    "constraints": [],
    "note": "HS 1 tăng +10 (tuần 2) và +15 (tuần 4) → 2 lần; HS 2 mỗi tuần chỉ tăng +5 → 0 lần.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (HS 1 tăng +10 (tuần 2) và +15 (tuần 4) → 2 lần; HS 2 mỗi tuần chỉ tăng +5 → 0 lần.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "n, d, k = map(int, input().split())\nout = []\nfor _ in range(n):\n    a = list(map(int, input().split()))\n    out.append(str(sum(1 for i in range(1, d) if a[i] - a[i - 1] >= k)))\nprint('\\n'.join(out))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "2 5 10\n60 70 65 80 85\n50 55 60 65 70",
        "expectedOutput": "2\n0",
        "explanation": "HS 1 tăng +10 (tuần 2) và +15 (tuần 4) → 2 lần; HS 2 mỗi tuần chỉ tăng +5 → 0 lần."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1 4 5\n10 15 20 25",
        "expectedOutput": "3"
      }
    ]
  },
  {
    "id": 20,
    "code": "D10B5",
    "topic": "Đề 10 — Sức khỏe, Thể thao & Học tập",
    "difficulty": "Trung bình",
    "title": "[Đề 10] Bài 5. Mô phỏng hàng đợi ưu tiên tại phòng khám",
    "description": "Một phòng khám tổ chức hai hàng đợi riêng: hàng **ưu tiên** (người cao tuổi, trẻ nhỏ) và hàng **thường**. Bản ghi hoạt động của một buổi khám là một chuỗi gồm các ký tự:\n- `U`: có thêm 1 bệnh nhân vào hàng ưu tiên.\n- `N`: có thêm 1 bệnh nhân vào hàng thường.\n- `D`: bác sĩ gọi 1 bệnh nhân vào khám — luôn gọi từ hàng ưu tiên trước nếu có; nếu hàng ưu tiên trống mới gọi từ hàng thường; nếu cả hai đều trống thì bỏ qua.\n\nCho `n` buổi khám độc lập (mỗi buổi bắt đầu với hai hàng đều trống). Với mỗi buổi, in ra tổng số bệnh nhân đã được khám, số người còn chờ ở hàng ưu tiên, và số người còn chờ ở hàng thường.",
    "inputFormat": "Dòng 1: `n` (`1 <= n <= 20`).\n`n` dòng tiếp theo, mỗi dòng là chuỗi `U`, `N`, `D` độ dài `1..100`.",
    "outputFormat": "In `n` dòng theo định dạng `<da_kham> <cho_uu_tien> <cho_thuong>`.",
    "examplesInline": [
      "2 | NNUDD | DDUNND → 2 0 1 | 1 0 2"
    ],
    "constraints": [],
    "note": "Buổi 1: N(2), U(1) rồi khám 2 lượt (1 U, 1 N) → khám 2, còn 0 U và 1 N. Buổi 2: 2 D đầu bỏ qua, sau đó 1 U, 2 N và khám 1 U.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (Buổi 1: N(2), U(1) rồi khám 2 lượt (1 U, 1 N) → khám 2, còn 0 U và 1 N. Buổi 2: 2 D đầu bỏ qua, sau đó 1 U, 2 N và khám 1 U.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\nout = []\nfor _ in range(n):\n    s = input().strip()\n    u = reg = done = 0\n    for c in s:\n        if c == 'U': u += 1\n        elif c == 'N': reg += 1\n        elif c == 'D':\n            if u > 0:\n                u -= 1; done += 1\n            elif reg > 0:\n                reg -= 1; done += 1\n    out.append(f'{done} {u} {reg}')\nprint('\\n'.join(out))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "2\nNNUDD\nDDUNND",
        "expectedOutput": "2 0 1\n1 0 2",
        "explanation": "Buổi 1: N(2), U(1) rồi khám 2 lượt (1 U, 1 N) → khám 2, còn 0 U và 1 N. Buổi 2: 2 D đầu bỏ qua, sau đó 1 U, 2 N và khám 1 U."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2\nUUUDD\nNNDDN",
        "expectedOutput": "2 1 0\n2 0 1"
      }
    ]
  },
  {
    "id": 21,
    "code": "D11B1",
    "topic": "Đề 11 — Môi trường & Nông nghiệp Thông minh",
    "difficulty": "Dễ",
    "title": "[Đề 11] Bài 1. Sản lượng điện mặt trời áp mái",
    "description": "Một hộ gia đình lắp đặt hệ thống điện mặt trời gồm `a` tấm pin loại nhỏ (mỗi tấm tạo trung bình `x` Wh/ngày) và `b` tấm pin loại lớn (mỗi tấm tạo trung bình `y` Wh/ngày). Hãy tính tổng sản lượng điện tạo ra trong một ngày theo đơn vị Wh (số nguyên) và quy đổi sang kWh (`tong_Wh / 1000`).",
    "inputFormat": "Một dòng gồm bốn số nguyên `a b x y` (`0 <= a, b <= 100`, `a + b >= 1`, `100 <= x, y <= 10000`).",
    "outputFormat": "In `<tong_Wh> <tong_kWh:.2f>` trên một dòng.",
    "examplesInline": [
      "4 6 1200 2500 → 19800 19.80"
    ],
    "constraints": [],
    "note": "4×1200 + 6×2500 = 19800 Wh = 19.80 kWh.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (4×1200 + 6×2500 = 19800 Wh = 19.80 kWh.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "a, b, x, y = map(int, input().split())\ntong = a * x + b * y\nprint(f\"{tong} {tong / 1000:.2f}\")\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "4 6 1200 2500",
        "expectedOutput": "19800 19.80",
        "explanation": "4×1200 + 6×2500 = 19800 Wh = 19.80 kWh."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2 0 750 2000",
        "expectedOutput": "1500 1.50"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1 3 550 1120",
        "expectedOutput": "3910 3.91"
      }
    ]
  },
  {
    "id": 22,
    "code": "D11B2",
    "topic": "Đề 11 — Môi trường & Nông nghiệp Thông minh",
    "difficulty": "Dễ",
    "title": "[Đề 11] Bài 2. So sánh mức ô nhiễm không khí (AQI) giữa 3 quận",
    "description": "Ba trạm quan trắc không khí `A`, `B`, `C` ghi nhận chỉ số AQI vào buổi sáng và buổi chiều trong ngày. Chỉ số cảnh báo đại diện cho cả ngày của mỗi trạm được lấy là **giá trị lớn hơn** giữa buổi sáng và buổi chiều (`max(sang, chieu)`).\n\nHãy xác định trạm có mức cảnh báo trong ngày **cao nhất** (ô nhiễm nặng nhất); nếu có từ hai trạm cùng đạt mức cao nhất thì in `BANG`.",
    "inputFormat": "Dòng 1: ba số nguyên `sA sB sC` (AQI buổi sáng, `0 <= s <= 500`).\nDòng 2: ba số nguyên `cA cB cC` (AQI buổi chiều, `0 <= c <= 500`).",
    "outputFormat": "In `<TRAM_HOAC_BANG> <aqi_cao_nhat>`.",
    "examplesInline": [
      "110 95 140 | 155 130 120 → A 155"
    ],
    "constraints": [],
    "note": "Mức ngày của A là 155, B là 130, C là 140 → A cao nhất.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (Mức ngày của A là 155, B là 130, C là 140 → A cao nhất.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "s = list(map(int, input().split()))\nc = list(map(int, input().split()))\nday = [(name, max(s[i], c[i])) for i, name in enumerate(['A', 'B', 'C'])]\nmx = max(v for _, v in day)\nw = [k for k, v in day if v == mx]\nprint('BANG' if len(w) > 1 else w[0], mx)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "110 95 140\n155 130 120",
        "expectedOutput": "A 155",
        "explanation": "Mức ngày của A là 155, B là 130, C là 140 → A cao nhất."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "120 100 80\n90 120 110",
        "expectedOutput": "BANG 120"
      }
    ]
  },
  {
    "id": 23,
    "code": "D11B3",
    "topic": "Đề 11 — Môi trường & Nông nghiệp Thông minh",
    "difficulty": "Dễ",
    "title": "[Đề 11] Bài 3. Giám sát độ ẩm đất nhà kính (thong_ke_do_am)",
    "description": "Cảm biến nhà kính đo độ ẩm đất (phần trăm nguyên `0..100`) mỗi giờ và lưu vào danh sách `ds`. Đất bị coi là **khô** khi độ ẩm `< 40`, và bị **ngập úng** khi độ ẩm `> 80` (từ `40` đến `80` là độ ẩm lý tưởng).\n\nHoàn thành hàm `thong_ke_do_am(ds)` trả về ba số nguyên: số giờ đất khô, số giờ đất ngập úng, và độ dài chuỗi giờ đất khô liên tiếp dài nhất.",
    "inputFormat": "Tham số `ds: list[int]` (`1 <= len(ds) <= 200`, `0 <= ds[i] <= 100`).",
    "outputFormat": "Trả về tuple `(so_gio_kho, so_gio_ung, max_kho_lien_tiep)`.",
    "examplesInline": [
      "thong_ke_do_am([35, 30, 50, 85, 25, 20, 15, 90]) → (5, 2, 3)"
    ],
    "constraints": [],
    "note": "5 giờ khô, 2 giờ úng (85, 90), chuỗi khô liên tiếp dài nhất là 3 giờ (25, 20, 15).",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (5 giờ khô, 2 giờ úng (85, 90), chuỗi khô liên tiếp dài nhất là 3 giờ (25, 20, 15).).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "def thong_ke_do_am(ds):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài tập viết hàm này chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def thong_ke_do_am(ds):\n    dry = wet = cur = best = 0\n    for x in ds:\n        if x < 40:\n            dry += 1\n            cur += 1\n            if cur > best:\n                best = cur\n        else:\n            cur = 0\n            if x > 80:\n                wet += 1\n    return dry, wet, best\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "thong_ke_do_am([35, 30, 50, 85, 25, 20, 15, 90])",
        "expectedOutput": "(5, 2, 3)",
        "explanation": "5 giờ khô, 2 giờ úng (85, 90), chuỗi khô liên tiếp dài nhất là 3 giờ (25, 20, 15).",
        "testCode": "__judge_out__ = repr(thong_ke_do_am([35, 30, 50, 85, 25, 20, 15, 90]))"
      },
      {
        "id": 2,
        "isSample": false,
        "input": "thong_ke_do_am([40, 60, 80])",
        "expectedOutput": "(0, 0, 0)",
        "testCode": "__judge_out__ = repr(thong_ke_do_am([40, 60, 80]))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "thong_ke_do_am([10, 20, 39])",
        "expectedOutput": "(3, 0, 3)",
        "testCode": "__judge_out__ = repr(thong_ke_do_am([10, 20, 39]))"
      }
    ],
    "judgeMode": "function",
    "functionName": "thong_ke_do_am"
  },
  {
    "id": 24,
    "code": "D11B4",
    "topic": "Đề 11 — Môi trường & Nông nghiệp Thông minh",
    "difficulty": "Dễ",
    "title": "[Đề 11] Bài 4. Giám sát nhiệt độ tủ bảo quản vắc-xin",
    "description": "Có `n` trạm y tế theo dõi nhiệt độ tủ bảo quản vắc-xin qua `d` lần đo trong ngày. Khoảng nhiệt độ an toàn tiêu chuẩn là từ `2` đến `8` độ C (`2 <= t <= 8`). Với mỗi trạm y tế, hãy đếm số lần đo **nằm ngoài** khoảng an toàn `[2, 8]` và tìm nhiệt độ cao nhất đã ghi nhận được.",
    "inputFormat": "Dòng 1: `n d` (`1 <= n <= 30`, `1 <= d <= 24`).\n`n` dòng tiếp theo, mỗi dòng gồm `d` số nguyên trong `[-10, 40]`.",
    "outputFormat": "In `n` dòng, mỗi dòng gồm `<so_lan_vi_pham> <nhiet_do_cao_nhat>`.",
    "examplesInline": [
      "2 5 | 3 5 8 9 1 | 4 6 7 2 8 → 2 9 | 0 8"
    ],
    "constraints": [],
    "note": "Trạm 1 vi phạm 2 lần (9 và 1), nhiệt cao nhất 9; Trạm 2 không vi phạm lần nào, cao nhất 8.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (Trạm 1 vi phạm 2 lần (9 và 1), nhiệt cao nhất 9; Trạm 2 không vi phạm lần nào, cao nhất 8.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "n, d = map(int, input().split())\nout = []\nfor _ in range(n):\n    a = list(map(int, input().split()))\n    bad = sum(1 for x in a if x < 2 or x > 8)\n    out.append(f'{bad} {max(a)}')\nprint('\\n'.join(out))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "2 5\n3 5 8 9 1\n4 6 7 2 8",
        "expectedOutput": "2 9\n0 8",
        "explanation": "Trạm 1 vi phạm 2 lần (9 và 1), nhiệt cao nhất 9; Trạm 2 không vi phạm lần nào, cao nhất 8."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1 3\n-2 0 1",
        "expectedOutput": "3 1"
      }
    ]
  },
  {
    "id": 25,
    "code": "D11B5",
    "topic": "Đề 11 — Môi trường & Nông nghiệp Thông minh",
    "difficulty": "Trung bình",
    "title": "[Đề 11] Bài 5. Mô phỏng hệ thống tưới cây tự động",
    "description": "Một khu vườn thông minh có bình chứa nước dung tích tối đa `15` lít, ban đầu chứa sẵn `10` lít nước. Mỗi ngày, cảm biến thời tiết gửi về một ký tự:\n- `S` (nắng nóng): hệ thống cần tưới `3` lít; nếu bình có `>= 3` lít thì trừ `3` lít, ngược lại không tưới và ghi nhận `1` ngày thiếu nước.\n- `C` (mát mẻ): hệ thống cần tưới `1` lít; nếu bình có `>= 1` lít thì trừ `1` lít, ngược lại không tưới và ghi nhận `1` ngày thiếu nước.\n- `R` (trời mưa): không cần tưới và bình hứng thêm `4` lít nước mưa (nhưng không vượt quá dung tích tối đa `15` lít).\n\nCho `n` đợt theo dõi độc lập (mỗi đợt đều bắt đầu với `10` lít nước). Với mỗi đợt, in ra số ngày thiếu nước và lượng nước còn lại trong bình cuối đợt.",
    "inputFormat": "Dòng 1: `n` (`1 <= n <= 20`).\n`n` dòng tiếp theo, mỗi dòng là chuỗi `S`, `C`, `R` độ dài `1..100`.",
    "outputFormat": "In `n` dòng, mỗi dòng gồm `<so_ngay_thieu_nuoc> <nuoc_con_lai>`.",
    "examplesInline": [
      "2 | SSSSCR | RRRSS → 1 4 | 0 9"
    ],
    "constraints": [],
    "note": "Đợt 1: 10→7→4→1→thiếu(1)→0→4; Đợt 2: 10→14→15→15→12→9.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (Đợt 1: 10→7→4→1→thiếu(1)→0→4; Đợt 2: 10→14→15→15→12→9.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\nout = []\nfor _ in range(n):\n    s = input().strip()\n    w = 10\n    miss = 0\n    for c in s:\n        if c == 'S':\n            if w >= 3: w -= 3\n            else: miss += 1\n        elif c == 'C':\n            if w >= 1: w -= 1\n            else: miss += 1\n        elif c == 'R':\n            w = min(15, w + 4)\n    out.append(f'{miss} {w}')\nprint('\\n'.join(out))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "2\nSSSSCR\nRRRSS",
        "expectedOutput": "1 4\n0 9",
        "explanation": "Đợt 1: 10→7→4→1→thiếu(1)→0→4; Đợt 2: 10→14→15→15→12→9."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2\nSSSSS\nCCCR",
        "expectedOutput": "2 1\n0 11"
      }
    ]
  },
  {
    "id": 26,
    "code": "D12B1",
    "topic": "Đề 12 — Đời sống Đại học & Thư viện",
    "difficulty": "Dễ",
    "title": "[Đề 12] Bài 1. Kiểm tra mã sinh viên và trích xuất khóa học",
    "description": "Phòng Đào tạo quy định mỗi mã sinh viên hợp lệ là một chuỗi gồm đúng `8` chữ số (không chứa chữ cái hay ký tự đặc biệt) có cấu trúc `YYKKNNNN`, trong đó:\n- `YY` (2 chữ số đầu): năm nhập học, hợp lệ khi nằm trong đoạn từ `18` đến `26` (tương ứng năm `2018` đến `2026`).\n- `KK` (2 chữ số tiếp theo): mã khoa, hợp lệ khi thuộc một trong năm mã `01`, `02`, `03`, `04`, `05`.\n- `NNNN` (4 chữ số cuối): số thứ tự sinh viên, hợp lệ khi khác `0000`.\n\nCho danh sách `n` chuỗi mã sinh viên thu thập từ biểu mẫu đăng ký trực tuyến. Với mỗi mã, hãy kiểm tra tính hợp lệ và in ra kết quả tương ứng.",
    "inputFormat": "Dòng đầu chứa số nguyên dương `n` (`1 <= n <= 50`).\n`n` dòng tiếp theo, mỗi dòng chứa một chuỗi mã sinh viên (độ dài `1..20`, không chứa dấu cách).",
    "outputFormat": "In ra `n` dòng tương ứng với `n` mã:\n- Nếu hợp lệ: in `HOP LE 20<YY> <KK>` (ví dụ `HOP LE 2024 02`).\n- Nếu không hợp lệ: in `KHONG HOP LE`.",
    "examplesInline": [
      "4 | 24020158 | 17010001 | 25060012 | 23050000 → HOP LE 2024 02 | KHONG HOP LE | KHONG..."
    ],
    "constraints": [],
    "note": "Mã 1 hợp lệ (khóa 2024, khoa 02). Mã 2 có YY=17 < 18, mã 3 có KK=06 không hợp lệ, mã 4 có 4 số cuối là 0000.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (Mã 1 hợp lệ (khóa 2024, khoa 02). Mã 2 có YY=17 < 18, mã 3 có KK=06 không hợp lệ, mã 4 có 4 số cuối là 0000.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\nvalid_k = {'01', '02', '03', '04', '05'}\nout = []\nfor _ in range(n):\n    s = input().strip()\n    if len(s) == 8 and s.isdigit():\n        yy = int(s[:2])\n        kk = s[2:4]\n        num = s[4:]\n        if 18 <= yy <= 26 and kk in valid_k and num != '0000':\n            out.append(f'HOP LE 20{s[:2]} {kk}')\n        else:\n            out.append('KHONG HOP LE')\n    else:\n        out.append('KHONG HOP LE')\nprint('\\n'.join(out))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "4\n24020158\n17010001\n25060012\n23050000",
        "expectedOutput": "HOP LE 2024 02\nKHONG HOP LE\nKHONG HOP LE\nKHONG HOP LE",
        "explanation": "Mã 1 hợp lệ (khóa 2024, khoa 02). Mã 2 có YY=17 < 18, mã 3 có KK=06 không hợp lệ, mã 4 có 4 số cuối là 0000."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "3\n18010001\n26059999\n2402A123",
        "expectedOutput": "HOP LE 2018 01\nHOP LE 2026 05\nKHONG HOP LE"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2\n2203123\n220312345",
        "expectedOutput": "KHONG HOP LE\nKHONG HOP LE"
      }
    ]
  },
  {
    "id": 27,
    "code": "D12B2",
    "topic": "Đề 12 — Đời sống Đại học & Thư viện",
    "difficulty": "Dễ",
    "title": "[Đề 12] Bài 2. Máy trả tiền thừa tự động tại căn-tin",
    "description": "Căn-tin trường lắp đặt máy thanh toán tự động sử dụng đơn vị tính là **nghìn đồng**. Khi khách mua suất ăn có tổng giá trị `T` nghìn đồng và đưa vào máy `M` nghìn đồng, máy sẽ xử lý như sau:\n- Nếu `M < T`: in `THIEU` kèm số nghìn đồng còn thiếu.\n- Nếu `M == T`: in `DU`.\n- Nếu `M > T`: máy trả lại số tiền thừa `C = M - T` bằng **ít tờ tiền nhất**, sử dụng các mệnh giá `50`, `20`, `10`, `5`, `2`, `1` (nghìn đồng, số lượng mỗi loại không giới hạn).\n\nHãy viết chương trình tính số tờ tiền ít nhất và chi tiết số tờ theo từng mệnh giá từ lớn đến nhỏ.",
    "inputFormat": "Một dòng gồm hai số nguyên `T M` (`1 <= T, M <= 100000`).",
    "outputFormat": "- Nếu `M < T`: in `THIEU <T - M>`.\n- Nếu `M == T`: in `DU`.\n- Nếu `M > T`: dòng 1 in tổng số tờ tiền trả lại; dòng 2 in đúng 6 số nguyên cách nhau một dấu cách là số tờ của các mệnh giá `50 20 10 5 2 1`.",
    "examplesInline": [
      "37 100 → 4 | 1 0 1 0 1 1"
    ],
    "constraints": [],
    "note": "Tiền thừa là 63 nghìn = 1×50 + 1×10 + 1×2 + 1×1, tổng cộng 4 tờ.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (Tiền thừa là 63 nghìn = 1×50 + 1×10 + 1×2 + 1×1, tổng cộng 4 tờ.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "T, M = map(int, input().split())\nif M < T:\n    print(f'THIEU {T - M}')\nelif M == T:\n    print('DU')\nelse:\n    c = M - T\n    denoms = [50, 20, 10, 5, 2, 1]\n    cnts = []\n    for d in denoms:\n        cnts.append(c // d)\n        c %= d\n    print(sum(cnts))\n    print(*cnts)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "37 100",
        "expectedOutput": "4\n1 0 1 0 1 1",
        "explanation": "Tiền thừa là 63 nghìn = 1×50 + 1×10 + 1×2 + 1×1, tổng cộng 4 tờ."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "45 45",
        "expectedOutput": "DU"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "50 35",
        "expectedOutput": "THIEU 15"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "12 100",
        "expectedOutput": "6\n1 1 1 1 1 1"
      }
    ]
  },
  {
    "id": 28,
    "code": "D12B3",
    "topic": "Đề 12 — Đời sống Đại học & Thư viện",
    "difficulty": "Dễ",
    "title": "[Đề 12] Bài 3. Chuẩn hóa họ tên sinh viên (chuan_hoa_ten)",
    "description": "Dữ liệu họ tên sinh viên nhập từ nhiều biểu mẫu khác nhau thường bị dư dấu cách ở đầu, cuối hoặc giữa các từ, đồng thời viết hoa/viết thường không thống nhất (ví dụ `'  nGuYeN   vAn   aN  '`).\n\nHãy hoàn thành hàm `chuan_hoa_ten(s)` nhận một chuỗi `s` và trả về một **tuple** `(ten_chuan, so_tu)` trong đó:\n- `ten_chuan`: chuỗi đã bỏ toàn bộ dấu cách thừa, các từ cách nhau đúng một dấu cách, chữ cái đầu mỗi từ viết hoa và các chữ cái còn lại viết thường.\n- `so_tu`: số lượng từ trong họ tên sau khi chuẩn hóa (nếu `s` chỉ gồm dấu cách thì trả về `('', 0)`).",
    "inputFormat": "Tham số hàm: chuỗi `s` có độ dài `0 <= len(s) <= 200` gồm các chữ cái Latin và dấu cách.",
    "outputFormat": "Hàm trả về tuple `(ten_chuan, so_tu)`.",
    "examplesInline": [
      "chuan_hoa_ten('  nGuYeN   vAn   aN  ') → ('Nguyen Van An', 3)"
    ],
    "constraints": [],
    "note": "Loại bỏ khoảng trắng thừa và viết hoa chữ cái đầu mỗi từ, thu được 3 từ.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (Loại bỏ khoảng trắng thừa và viết hoa chữ cái đầu mỗi từ, thu được 3 từ.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "def chuan_hoa_ten(s):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài tập viết hàm này chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def chuan_hoa_ten(s):\n    words = s.strip().split()\n    norm = [w[0].upper() + w[1:].lower() for w in words]\n    return (' '.join(norm), len(norm))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "chuan_hoa_ten('  nGuYeN   vAn   aN  ')",
        "expectedOutput": "('Nguyen Van An', 3)",
        "explanation": "Loại bỏ khoảng trắng thừa và viết hoa chữ cái đầu mỗi từ, thu được 3 từ.",
        "testCode": "__judge_out__ = repr(chuan_hoa_ten('  nGuYeN   vAn   aN  '))"
      },
      {
        "id": 2,
        "isSample": false,
        "input": "chuan_hoa_ten('   ')",
        "expectedOutput": "('', 0)",
        "testCode": "__judge_out__ = repr(chuan_hoa_ten('   '))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "chuan_hoa_ten('TRAN thi   b')",
        "expectedOutput": "('Tran Thi B', 3)",
        "testCode": "__judge_out__ = repr(chuan_hoa_ten('TRAN thi   b'))"
      }
    ],
    "judgeMode": "function",
    "functionName": "chuan_hoa_ten"
  },
  {
    "id": 29,
    "code": "D12B4",
    "topic": "Đề 12 — Đời sống Đại học & Thư viện",
    "difficulty": "Trung bình",
    "title": "[Đề 12] Bài 4. Thống kê đầu sách mượn nhiều nhất tại thư viện",
    "description": "Trong một tuần, thư viện ghi lại `n` lượt mượn sách, mỗi lượt ghi mã đầu sách (ví dụ `PY101`, `ALG02`). Thủ thư cần báo cáo hai thông tin:\n1. Mã đầu sách được mượn nhiều lượt nhất và số lượt mượn của nó. Nếu nhiều đầu sách cùng đạt số lượt cao nhất, chọn mã có **thứ tự từ điển nhỏ nhất**.\n2. Số lượng đầu sách khác nhau có số lượt mượn đạt **ít nhất `k` lượt** (để đề xuất mua thêm bản in).",
    "inputFormat": "Dòng đầu gồm hai số nguyên `n k` (`1 <= n <= 500`, `1 <= k <= n`).\n`n` dòng tiếp theo, mỗi dòng là một mã sách (chuỗi không chứa dấu cách, dài `1..20`).",
    "outputFormat": "Dòng 1: `<ma_sach_nhieu_nhat> <so_luot>`.\nDòng 2: một số nguyên là số đầu sách khác nhau được mượn ít nhất `k` lượt.",
    "examplesInline": [
      "7 2 | PY101 | CS202 | PY101 | ALG05 | CS202 | MATH1 | ALG05 → ALG05 2 | 3"
    ],
    "constraints": [],
    "note": "Ba đầu sách ALG05, CS202, PY101 đều được mượn 2 lần; theo thứ tự từ điển ALG05 nhỏ nhất. Có 3 đầu sách đạt >= 2 lượt.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (Ba đầu sách ALG05, CS202, PY101 đều được mượn 2 lần; theo thứ tự từ điển ALG05 nhỏ nhất. Có 3 đầu sách đạt >= 2 lượt.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "n, k = map(int, input().split())\nfreq = {}\nfor _ in range(n):\n    code = input().strip()\n    freq[code] = freq.get(code, 0) + 1\nbest_code, best_cnt = min(freq.items(), key=lambda x: (-x[1], x[0]))\npopular = sum(1 for c in freq.values() if c >= k)\nprint(best_code, best_cnt)\nprint(popular)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "7 2\nPY101\nCS202\nPY101\nALG05\nCS202\nMATH1\nALG05",
        "expectedOutput": "ALG05 2\n3",
        "explanation": "Ba đầu sách ALG05, CS202, PY101 đều được mượn 2 lần; theo thứ tự từ điển ALG05 nhỏ nhất. Có 3 đầu sách đạt >= 2 lượt."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "5 3\nB1\nB2\nB1\nB1\nB2",
        "expectedOutput": "B1 3\n1"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "4 5\nA\nB\nC\nD",
        "expectedOutput": "A 1\n0"
      }
    ]
  },
  {
    "id": 30,
    "code": "D12B5",
    "topic": "Đề 12 — Đời sống Đại học & Thư viện",
    "difficulty": "Trung bình",
    "title": "[Đề 12] Bài 5. Tìm cụm ghế trống cho nhóm học tại phòng tự học",
    "description": "Phòng tự học của trường bố trí `R` hàng ghế, mỗi hàng có `C` ghế liên tiếp được đánh số từ `1` đến `C`. Cảm biến ghi nhận trạng thái từng ghế: `0` là ghế trống, `1` là ghế đã có người ngồi.\n\nMột nhóm gồm `k` sinh viên muốn chọn đúng `k` ghế **liền kề nhau trên cùng một hàng** đều đang trống. Hãy tính:\n1. Tổng số cách chọn một cụm `k` ghế trống liền kề trên toàn phòng (hai cách chọn khác nhau nếu khác hàng hoặc khác vị trí cột bắt đầu).\n2. Chỉ số hàng (tính từ `1`) có **nhiều ghế trống nhất** trong phòng; nếu nhiều hàng cùng nhiều ghế trống nhất, chọn hàng có chỉ số nhỏ nhất.",
    "inputFormat": "Dòng đầu gồm ba số nguyên `R C k` (`1 <= R, C <= 50`, `1 <= k <= C`).\n`R` dòng tiếp theo, mỗi dòng gồm `C` số nguyên (`0` hoặc `1`) cách nhau một dấu cách.",
    "outputFormat": "In trên một dòng hai số nguyên: `<tong_so_cach_chon> <hang_nhieu_ghe_trong_nhat>`.",
    "examplesInline": [
      "3 5 3 | 0 0 0 1 0 | 1 0 0 0 0 | 0 1 0 0 1 → 3 1"
    ],
    "constraints": [],
    "note": "Hàng 1 có 1 cụm 3 ghế (cột 1-3) và 4 ghế trống; hàng 2 có 2 cụm (cột 2-4, 3-5) và 4 ghế trống; hàng 3 có 0 cụm và 3 ghế trống. Tổng 3 cách chọn, hàng 1 và 2 cùng có 4 ghế trống nên chọn hàng 1.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (Hàng 1 có 1 cụm 3 ghế (cột 1-3) và 4 ghế trống; hàng 2 có 2 cụm (cột 2-4, 3-5) và 4 ghế trống; hàng 3 có 0 cụm và 3 ghế trống. Tổng 3 cách chọn, hàng 1 và 2 cùng có 4 ghế trống nên chọn hàng 1.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "R, C, k = map(int, input().split())\nways = 0\nbest_row = 1\nbest_zeros = -1\nfor r in range(1, R + 1):\n    row = list(map(int, input().split()))\n    zeros = row.count(0)\n    if zeros > best_zeros:\n        best_zeros = zeros\n        best_row = r\n    streak = 0\n    for v in row:\n        if v == 0:\n            streak += 1\n            if streak >= k:\n                ways += 1\n        else:\n            streak = 0\nprint(ways, best_row)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3 5 3\n0 0 0 1 0\n1 0 0 0 0\n0 1 0 0 1",
        "expectedOutput": "3 1",
        "explanation": "Hàng 1 có 1 cụm 3 ghế (cột 1-3) và 4 ghế trống; hàng 2 có 2 cụm (cột 2-4, 3-5) và 4 ghế trống; hàng 3 có 0 cụm và 3 ghế trống. Tổng 3 cách chọn, hàng 1 và 2 cùng có 4 ghế trống nên chọn hàng 1."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2 4 2\n1 1 1 1\n0 1 0 1",
        "expectedOutput": "0 2"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2 4 1\n0 0 1 0\n0 0 0 0",
        "expectedOutput": "7 2"
      }
    ]
  },
  {
    "id": 31,
    "code": "D13B1",
    "topic": "Đề 13 — Tài chính Cá nhân & Mua sắm",
    "difficulty": "Dễ",
    "title": "[Đề 13] Bài 1. Kế hoạch tiết kiệm mua laptop có lãi suất hàng tháng",
    "description": "Minh đang có sẵn `S` triệu đồng trong sổ tiết kiệm và muốn mua một chiếc laptop giá `G` triệu đồng. Mỗi tháng, vào đầu tháng Minh gửi thêm đúng `M` triệu đồng vào tài khoản; cuối tháng ngân hàng cộng thêm lãi suất `r%` trên toàn bộ số dư hiện có trong tài khoản.\n\nCụ thể, nếu đầu tháng đang có `so_du` thì sau một tháng số dư mới là `(so_du + M) * (1 + r / 100)`. Hãy tính xem sau **ít nhất bao nhiêu tháng** Minh có đủ tiền mua laptop (`so_du >= G`). Nếu ngay từ đầu `S >= G` thì kết quả là `0`.",
    "inputFormat": "Một dòng gồm bốn số thực `S M r G` (`0 <= S <= 1000`, `0.1 <= M <= 100`, `0 <= r <= 20`, `1 <= G <= 10000`).",
    "outputFormat": "In một số nguyên là số tháng ít nhất cần tiết kiệm và số dư đạt được ở tháng đó (làm tròn 2 chữ số thập phân theo `f'{so_du:.2f}'`), cách nhau một dấu cách.",
    "examplesInline": [
      "5 2 1 12 → 4 13.41"
    ],
    "constraints": [],
    "note": "Tháng 1: (5+2)×1.01 = 7.07; Tháng 2: 9.1607; Tháng 3: 11.2723; Tháng 4: 13.4050 → đạt >= 12 triệu sau 4 tháng, làm tròn 13.41.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (Tháng 1: (5+2)×1.01 = 7.07; Tháng 2: 9.1607; Tháng 3: 11.2723; Tháng 4: 13.4050 → đạt >= 12 triệu sau 4 tháng, làm tròn 13.41.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "S, M, r, G = map(float, input().split())\nmonths = 0\nbal = S\nwhile bal + 1e-12 < G:\n    bal = (bal + M) * (1.0 + r / 100.0)\n    months += 1\nprint(f'{months} {bal:.2f}')\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5 2 1 12",
        "expectedOutput": "4 13.41",
        "explanation": "Tháng 1: (5+2)×1.01 = 7.07; Tháng 2: 9.1607; Tháng 3: 11.2723; Tháng 4: 13.4050 → đạt >= 12 triệu sau 4 tháng, làm tròn 13.41."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "15 2 1 12",
        "expectedOutput": "0 15.00"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "0 3 0 10",
        "expectedOutput": "4 12.00"
      }
    ]
  },
  {
    "id": 32,
    "code": "D13B2",
    "topic": "Đề 13 — Tài chính Cá nhân & Mua sắm",
    "difficulty": "Dễ",
    "title": "[Đề 13] Bài 2. So sánh danh mục khuyến mãi hai siêu thị",
    "description": "Hai siêu thị `A` và `B` cùng đăng danh sách mã sản phẩm đang giảm giá cuối tuần (trong mỗi danh sách có thể có mã bị lặp lại do hệ thống tổng hợp từ nhiều quầy).\n\nHãy sử dụng cấu trúc tập hợp để tìm:\n1. Số lượng mã sản phẩm khác nhau **chỉ giảm giá ở siêu thị A** (không có ở B).\n2. Danh sách các mã sản phẩm giảm giá ở **cả hai siêu thị**, sắp xếp tăng dần theo thứ tự từ điển (nếu không có mã chung nào thì in `KHONG CO`).",
    "inputFormat": "Dòng 1: số nguyên `n` (`1 <= n <= 200`), tiếp theo trên dòng 2 là `n` mã sản phẩm của siêu thị A cách nhau bởi dấu cách.\nDòng 3: số nguyên `m` (`1 <= m <= 200`), tiếp theo trên dòng 4 là `m` mã sản phẩm của siêu thị B cách nhau bởi dấu cách.",
    "outputFormat": "Dòng 1: một số nguyên là số mã chỉ có ở siêu thị A.\nDòng 2: các mã chung sắp xếp tăng dần, cách nhau một dấu cách (hoặc `KHONG CO`).",
    "examplesInline": [
      "5 | SUA BANH MI SUA TRA | 4 | TRA CA_PHE SUA SUA → 2 | SUA TRA"
    ],
    "constraints": [],
    "note": "Tập A = {BANH, MI, SUA, TRA}, tập B = {CA_PHE, SUA, TRA}. Chỉ có ở A: BANH, MI (2 mã). Chung: SUA, TRA.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (Tập A = {BANH, MI, SUA, TRA}, tập B = {CA_PHE, SUA, TRA}. Chỉ có ở A: BANH, MI (2 mã). Chung: SUA, TRA.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\nA = set(input().split())\nm = int(input())\nB = set(input().split())\nonly_a = len(A - B)\ncommon = sorted(A & B)\nprint(only_a)\nprint(' '.join(common) if common else 'KHONG CO')\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5\nSUA BANH MI SUA TRA\n4\nTRA CA_PHE SUA SUA",
        "expectedOutput": "2\nSUA TRA",
        "explanation": "Tập A = {BANH, MI, SUA, TRA}, tập B = {CA_PHE, SUA, TRA}. Chỉ có ở A: BANH, MI (2 mã). Chung: SUA, TRA."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "3\nSP1 SP2 SP3\n2\nSP4 SP5",
        "expectedOutput": "3\nKHONG CO"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2\nX X\n2\nX X",
        "expectedOutput": "0\nX"
      }
    ]
  },
  {
    "id": 33,
    "code": "D13B3",
    "topic": "Đề 13 — Tài chính Cá nhân & Mua sắm",
    "difficulty": "Dễ",
    "title": "[Đề 13] Bài 3. Tính thuế thu nhập cá nhân lũy tiến (tinh_thue_tncn)",
    "description": "Một mô hình rút gọn tính thuế thu nhập cá nhân theo biểu thuế lũy tiến từng phần (đơn vị: **triệu đồng/tháng**) như sau:\n- Phần thu nhập tính thuế đến `5` triệu: thuế suất `5%`.\n- Phần vượt trên `5` đến `10` triệu: thuế suất `10%`.\n- Phần vượt trên `10` đến `18` triệu: thuế suất `15%`.\n- Phần vượt trên `18` triệu: thuế suất `20%`.\n\nHãy hoàn thành hàm `tinh_thue_tncn(thu_nhap)` nhận `thu_nhap` (số thực không âm, đơn vị triệu đồng) và trả về số tiền thuế phải nộp được làm tròn đến `2` chữ số thập phân bằng `round(..., 2)`.",
    "inputFormat": "Tham số hàm: số thực `thu_nhap` (`0 <= thu_nhap <= 200`).",
    "outputFormat": "Hàm trả về một số thực (đã `round(..., 2)`).",
    "examplesInline": [
      "tinh_thue_tncn(12) → 1.05"
    ],
    "constraints": [],
    "note": "5 triệu đầu × 5% = 0.25; 5 triệu tiếp × 10% = 0.50; 2 triệu cuối × 15% = 0.30 → tổng 1.05 triệu.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (5 triệu đầu × 5% = 0.25; 5 triệu tiếp × 10% = 0.50; 2 triệu cuối × 15% = 0.30 → tổng 1.05 triệu.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "def tinh_thue_tncn(thu_nhap):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài tập viết hàm này chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def tinh_thue_tncn(thu_nhap):\n    tax = 0.0\n    if thu_nhap > 18:\n        tax += (thu_nhap - 18) * 0.20\n        thu_nhap = 18\n    if thu_nhap > 10:\n        tax += (thu_nhap - 10) * 0.15\n        thu_nhap = 10\n    if thu_nhap > 5:\n        tax += (thu_nhap - 5) * 0.10\n        thu_nhap = 5\n    if thu_nhap > 0:\n        tax += thu_nhap * 0.05\n    return round(tax, 2)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "tinh_thue_tncn(12)",
        "expectedOutput": "1.05",
        "explanation": "5 triệu đầu × 5% = 0.25; 5 triệu tiếp × 10% = 0.50; 2 triệu cuối × 15% = 0.30 → tổng 1.05 triệu.",
        "testCode": "__judge_out__ = repr(tinh_thue_tncn(12))"
      },
      {
        "id": 2,
        "isSample": false,
        "input": "tinh_thue_tncn(0)",
        "expectedOutput": "0.0",
        "testCode": "__judge_out__ = repr(tinh_thue_tncn(0))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "tinh_thue_tncn(25)",
        "expectedOutput": "3.35",
        "testCode": "__judge_out__ = repr(tinh_thue_tncn(25))"
      }
    ],
    "judgeMode": "function",
    "functionName": "tinh_thue_tncn"
  },
  {
    "id": 34,
    "code": "D13B4",
    "topic": "Đề 13 — Tài chính Cá nhân & Mua sắm",
    "difficulty": "Trung bình",
    "title": "[Đề 13] Bài 4. Tổng hợp chi tiêu hàng tháng theo danh mục",
    "description": "Ứng dụng quản lý tài chính cá nhân lưu lại `n` khoản chi trong tháng, mỗi khoản gồm tên danh mục (ví dụ `AnUong`, `DiLai`, `HocTap`) và số tiền chi (nghìn đồng).\n\nHãy viết chương trình cộng dồn tổng tiền chi theo từng danh mục và in báo cáo sắp xếp theo thứ tự:\n- Tổng số tiền chi **giảm dần**.\n- Nếu hai danh mục có cùng tổng tiền, sắp xếp theo **tên danh mục tăng dần** (thứ tự từ điển A–Z).",
    "inputFormat": "Dòng đầu chứa số nguyên `n` (`1 <= n <= 300`).\n`n` dòng tiếp theo, mỗi dòng gồm `<danh_muc> <so_tien>` (`1 <= so_tien <= 100000`).",
    "outputFormat": "In mỗi danh mục trên một dòng theo định dạng `<danh_muc> <tong_tien>` theo đúng thứ tự sắp xếp.",
    "examplesInline": [
      "5 | AnUong 120 | DiLai 50 | HocTap 170 | AnUong 50 | DiLai 30 → AnUong 170 | HocTap 170 | DiLai 80"
    ],
    "constraints": [],
    "note": "AnUong = 170, HocTap = 170, DiLai = 80. AnUong và HocTap cùng 170 nên AnUong đứng trước theo thứ tự từ điển.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (AnUong = 170, HocTap = 170, DiLai = 80. AnUong và HocTap cùng 170 nên AnUong đứng trước theo thứ tự từ điển.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\ntotals = {}\nfor _ in range(n):\n    cat, amt = input().split()\n    totals[cat] = totals.get(cat, 0) + int(amt)\nitems = sorted(totals.items(), key=lambda x: (-x[1], x[0]))\nfor cat, val in items:\n    print(cat, val)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5\nAnUong 120\nDiLai 50\nHocTap 170\nAnUong 50\nDiLai 30",
        "expectedOutput": "AnUong 170\nHocTap 170\nDiLai 80",
        "explanation": "AnUong = 170, HocTap = 170, DiLai = 80. AnUong và HocTap cùng 170 nên AnUong đứng trước theo thứ tự từ điển."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "3\nSach 100\nCafe 100\nAn 100",
        "expectedOutput": "An 100\nCafe 100\nSach 100"
      }
    ]
  },
  {
    "id": 35,
    "code": "D13B5",
    "topic": "Đề 13 — Tài chính Cá nhân & Mua sắm",
    "difficulty": "Trung bình",
    "title": "[Đề 13] Bài 5. Tìm chuỗi k ngày liên tiếp có doanh thu cao nhất",
    "description": "Một tiệm bánh ghi lại doanh thu (nghìn đồng) trong `n` ngày liên tiếp từ ngày `1` đến ngày `n`. Chủ tiệm muốn biết giai đoạn gồm đúng `k` ngày liên tiếp nào đạt **tổng doanh thu lớn nhất** để đánh giá hiệu quả đợt quảng bá.\n\nNếu có nhiều giai đoạn `k` ngày liên tiếp cùng đạt tổng doanh thu lớn nhất, hãy chọn giai đoạn có **ngày bắt đầu sớm nhất**.",
    "inputFormat": "Dòng 1: hai số nguyên `n k` (`1 <= k <= n <= 10000`).\nDòng 2: `n` số nguyên không âm `a1 a2 ... an` (`0 <= ai <= 100000`) là doanh thu từng ngày.",
    "outputFormat": "In trên một dòng hai số nguyên: `<tong_doanh_thu_lon_nhat> <ngay_bat_dau>` (ngày đánh số từ `1`).",
    "examplesInline": [
      "6 3 | 10 25 15 30 20 10 → 70 2"
    ],
    "constraints": [],
    "note": "Các đoạn 3 ngày: [10,25,15]=50, [25,15,30]=70, [15,30,20]=65, [30,20,10]=60 → lớn nhất là 70 bắt đầu từ ngày 2.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (Các đoạn 3 ngày: [10,25,15]=50, [25,15,30]=70, [15,30,20]=65, [30,20,10]=60 → lớn nhất là 70 bắt đầu từ ngày 2.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "n, k = map(int, input().split())\na = list(map(int, input().split()))\ncur = sum(a[:k])\nbest = cur\nbest_start = 1\nfor i in range(k, n):\n    cur += a[i] - a[i - k]\n    if cur > best:\n        best = cur\n        best_start = i - k + 2\nprint(best, best_start)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "6 3\n10 25 15 30 20 10",
        "expectedOutput": "70 2",
        "explanation": "Các đoạn 3 ngày: [10,25,15]=50, [25,15,30]=70, [15,30,20]=65, [30,20,10]=60 → lớn nhất là 70 bắt đầu từ ngày 2."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "5 2\n5 5 5 5 5",
        "expectedOutput": "10 1"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "4 4\n10 20 30 40",
        "expectedOutput": "100 1"
      }
    ]
  },
  {
    "id": 36,
    "code": "D14B1",
    "topic": "Đề 14 — Du lịch, Lịch trình & Thời gian",
    "difficulty": "Dễ",
    "title": "[Đề 14] Bài 1. Tính ngày trả phòng khách sạn",
    "description": "Hệ thống đặt phòng khách sạn cần tự động tính ngày trả phòng khi biết ngày nhận phòng `d/m/y` và số đêm lưu trú `k`.\n\nQuy tắc lịch dương: các tháng `1, 3, 5, 7, 8, 10, 12` có `31` ngày; các tháng `4, 6, 9, 11` có `30` ngày; tháng `2` có `29` ngày nếu `y` là năm nhuận (chia hết cho `400`, hoặc chia hết cho `4` và không chia hết cho `100`), ngược lại có `28` ngày.\n\nHãy tính ngày trả phòng chính xác (tức cộng thêm `k` ngày vào ngày nhận phòng).",
    "inputFormat": "Một dòng gồm bốn số nguyên `d m y k` (`d/m/y` là ngày hợp lệ, `2000 <= y <= 2100`, `1 <= k <= 365`).",
    "outputFormat": "In ngày trả phòng theo định dạng `DD/MM/YYYY` (ngày và tháng luôn đủ 2 chữ số, có số `0` ở đầu nếu nhỏ hơn `10`).",
    "examplesInline": [
      "27 2 2024 4 → 02/03/2024"
    ],
    "constraints": [],
    "note": "Năm 2024 là năm nhuận nên tháng 2 có 29 ngày: 27→28→29→01/03→02/03.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (Năm 2024 là năm nhuận nên tháng 2 có 29 ngày: 27→28→29→01/03→02/03.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "d, m, y, k = map(int, input().split())\ndef days_in_month(mm, yy):\n    if mm in (1, 3, 5, 7, 8, 10, 12): return 31\n    if mm in (4, 6, 9, 11): return 30\n    return 29 if (yy % 400 == 0 or (yy % 4 == 0 and yy % 100 != 0)) else 28\nfor _ in range(k):\n    d += 1\n    if d > days_in_month(m, y):\n        d = 1\n        m += 1\n        if m > 12:\n            m = 1\n            y += 1\nprint(f'{d:02d}/{m:02d}/{y:04d}')\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "27 2 2024 4",
        "expectedOutput": "02/03/2024",
        "explanation": "Năm 2024 là năm nhuận nên tháng 2 có 29 ngày: 27→28→29→01/03→02/03."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "28 2 2025 1",
        "expectedOutput": "01/03/2025"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "30 12 2025 3",
        "expectedOutput": "02/01/2026"
      }
    ]
  },
  {
    "id": 37,
    "code": "D14B2",
    "topic": "Đề 14 — Du lịch, Lịch trình & Thời gian",
    "difficulty": "Dễ",
    "title": "[Đề 14] Bài 2. Tính thời gian trùng lịch giữa hai cuộc họp",
    "description": "Trợ lý lịch trình cần kiểm tra `n` cặp cuộc họp diễn ra trong cùng một ngày để phát hiện xung đột. Mỗi cuộc họp được biểu diễn bởi thời điểm bắt đầu và kết thúc dạng `HH:MM` (từ `00:00` đến `23:59`, luôn có giờ bắt đầu nhỏ hơn giờ kết thúc).\n\nVới mỗi cặp cuộc họp, hãy tính số phút trùng nhau giữa hai khung giờ. Nếu hai cuộc họp không giao nhau hoặc chỉ chạm nhau đúng tại một thời điểm (ví dụ `09:00-10:00` và `10:00-11:00`), số phút trùng nhau là `0`.",
    "inputFormat": "Dòng đầu chứa số nguyên `n` (`1 <= n <= 50`).\n`n` dòng tiếp theo, mỗi dòng gồm 4 mốc thời gian `s1 e1 s2 e2` dạng `HH:MM` cách nhau một dấu cách.",
    "outputFormat": "In `n` dòng, mỗi dòng là một số nguyên biểu thị số phút trùng nhau của cặp cuộc họp tương ứng.",
    "examplesInline": [
      "3 | 08:30 10:00 09:15 11:00 | 09:00 10:00 10:00 11:30 | 14:00 16:00... → 45 | 0 | 40"
    ],
    "constraints": [],
    "note": "Cặp 1 trùng từ 09:15 đến 10:00 (45 phút); Cặp 2 chạm biên 10:00 nên 0 phút; Cặp 3 trùng 14:30 đến 15:10 (40 phút).",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (Cặp 1 trùng từ 09:15 đến 10:00 (45 phút); Cặp 2 chạm biên 10:00 nên 0 phút; Cặp 3 trùng 14:30 đến 15:10 (40 phút).).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "def to_min(t):\n    h, m = map(int, t.split(':'))\n    return h * 60 + m\nn = int(input())\nout = []\nfor _ in range(n):\n    s1, e1, s2, e2 = input().split()\n    ov = max(0, min(to_min(e1), to_min(e2)) - max(to_min(s1), to_min(s2)))\n    out.append(str(ov))\nprint('\\n'.join(out))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3\n08:30 10:00 09:15 11:00\n09:00 10:00 10:00 11:30\n14:00 16:00 14:30 15:10",
        "expectedOutput": "45\n0\n40",
        "explanation": "Cặp 1 trùng từ 09:15 đến 10:00 (45 phút); Cặp 2 chạm biên 10:00 nên 0 phút; Cặp 3 trùng 14:30 đến 15:10 (40 phút)."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2\n07:00 08:00 09:00 10:00\n13:00 15:00 12:00 16:00",
        "expectedOutput": "0\n120"
      }
    ]
  },
  {
    "id": 38,
    "code": "D14B3",
    "topic": "Đề 14 — Du lịch, Lịch trình & Thời gian",
    "difficulty": "Dễ",
    "title": "[Đề 14] Bài 3. Kiểm tra hành lý ký gửi quá cước (loc_hanh_ly)",
    "description": "Hãng hàng không quy định mỗi kiện hành lý ký gửi có khối lượng không vượt quá `gioi_han` kg sẽ được miễn phí. Với mỗi kiện nặng hơn `gioi_han` kg, hành khách phải đóng phí quá cước `50000` đồng cho **mỗi kg vượt quá**.\n\nHãy hoàn thành hàm `loc_hanh_ly(ds, gioi_han)` nhận danh sách `ds` gồm khối lượng (kg, số nguyên dương) của các kiện hành lý và số nguyên `gioi_han`. Hàm trả về một **tuple** 3 số nguyên `(so_kien_vuot, tong_kg_vuot, tong_tien_phat)`.",
    "inputFormat": "Tham số hàm: `ds` (list số nguyên, độ dài `0..100`) và `gioi_han` (số nguyên `1..50`).",
    "outputFormat": "Hàm trả về tuple `(so_kien_vuot, tong_kg_vuot, tong_tien_phat)`.",
    "examplesInline": [
      "loc_hanh_ly([18, 20, 23, 15, 25], 20) → (2, 8, 400000)"
    ],
    "constraints": [],
    "note": "Có 2 kiện vượt 20 kg là 23 kg (+3) và 25 kg (+5) → tổng 8 kg vượt, tiền phạt 400000 đồng.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (Có 2 kiện vượt 20 kg là 23 kg (+3) và 25 kg (+5) → tổng 8 kg vượt, tiền phạt 400000 đồng.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "def loc_hanh_ly(ds, gioi_han):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài tập viết hàm này chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def loc_hanh_ly(ds, gioi_han):\n    cnt = 0\n    extra = 0\n    for w in ds:\n        if w > gioi_han:\n            cnt += 1\n            extra += w - gioi_han\n    return (cnt, extra, extra * 50000)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "loc_hanh_ly([18, 20, 23, 15, 25], 20)",
        "expectedOutput": "(2, 8, 400000)",
        "explanation": "Có 2 kiện vượt 20 kg là 23 kg (+3) và 25 kg (+5) → tổng 8 kg vượt, tiền phạt 400000 đồng.",
        "testCode": "__judge_out__ = repr(loc_hanh_ly([18, 20, 23, 15, 25], 20))"
      },
      {
        "id": 2,
        "isSample": false,
        "input": "loc_hanh_ly([10, 20, 15], 20)",
        "expectedOutput": "(0, 0, 0)",
        "testCode": "__judge_out__ = repr(loc_hanh_ly([10, 20, 15], 20))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "loc_hanh_ly([], 20)",
        "expectedOutput": "(0, 0, 0)",
        "testCode": "__judge_out__ = repr(loc_hanh_ly([], 20))"
      }
    ],
    "judgeMode": "function",
    "functionName": "loc_hanh_ly"
  },
  {
    "id": 39,
    "code": "D14B4",
    "topic": "Đề 14 — Du lịch, Lịch trình & Thời gian",
    "difficulty": "Trung bình",
    "title": "[Đề 14] Bài 4. Tìm trạm sạc xe điện gần nhất còn chỗ trống",
    "description": "Một tài xế xe điện đang ở vị trí tọa độ `(x0, y0)` trên bản đồ thành phố. Hệ thống cung cấp danh sách `n` trạm sạc, mỗi trạm có tên `ten`, tọa độ `(xi, yi)` và số trụ sạc đang trống `ci`.\n\nHãy tìm trạm sạc **còn ít nhất 1 trụ trống** (`ci >= 1`) có khoảng cách đường chim bay gần tài xế nhất. Để tránh sai số số thực khi so sánh, hãy so sánh bình phương khoảng cách `(xi - x0)^2 + (yi - y0)^2`. Nếu nhiều trạm có cùng khoảng cách nhỏ nhất, ưu tiên trạm có **nhiều trụ trống hơn**; nếu vẫn hòa, chọn trạm có **tên nhỏ hơn theo thứ tự từ điển**. Nếu không có trạm nào còn trụ trống, in `KHONG CO`.",
    "inputFormat": "Dòng 1: ba số nguyên `x0 y0 n` (`-1000 <= x0, y0 <= 1000`, `1 <= n <= 100`).\n`n` dòng tiếp theo, mỗi dòng gồm `<ten> <xi> <yi> <ci>` (`-1000 <= xi, yi <= 1000`, `0 <= ci <= 50`).",
    "outputFormat": "In `<ten_tram> <khoang_cach>` (với khoảng cách in 2 chữ số thập phân theo `f'{d:.2f}'`), hoặc `KHONG CO`.",
    "examplesInline": [
      "0 0 4 | TramA 3 4 0 | TramB 0 5 2 | TramC 3 4 5 | TramD 6 8 3 → TramC 5.00"
    ],
    "constraints": [],
    "note": "TramA hết trụ trống nên loại. TramB và TramC đều có khoảng cách 5.00, nhưng TramC có 5 trụ trống > 2 trụ của TramB.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (TramA hết trụ trống nên loại. TramB và TramC đều có khoảng cách 5.00, nhưng TramC có 5 trụ trống > 2 trụ của TramB.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "import math\nx0, y0, n = map(int, input().split())\ncands = []\nfor _ in range(n):\n    name, x, y, c = input().split()\n    x, y, c = int(x), int(y), int(c)\n    if c >= 1:\n        d2 = (x - x0) ** 2 + (y - y0) ** 2\n        cands.append((d2, -c, name))\nif not cands:\n    print('KHONG CO')\nelse:\n    d2, _, name = min(cands)\n    print(f'{name} {math.sqrt(d2):.2f}')\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "0 0 4\nTramA 3 4 0\nTramB 0 5 2\nTramC 3 4 5\nTramD 6 8 3",
        "expectedOutput": "TramC 5.00",
        "explanation": "TramA hết trụ trống nên loại. TramB và TramC đều có khoảng cách 5.00, nhưng TramC có 5 trụ trống > 2 trụ của TramB."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "1 1 2\nT1 2 2 0\nT2 3 3 0",
        "expectedOutput": "KHONG CO"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "0 0 2\nAlpha 1 0 3\nBeta -1 0 3",
        "expectedOutput": "Alpha 1.00"
      }
    ]
  },
  {
    "id": 40,
    "code": "D14B5",
    "topic": "Đề 14 — Du lịch, Lịch trình & Thời gian",
    "difficulty": "Trung bình",
    "title": "[Đề 14] Bài 5. Giải mã lộ trình nén của robot giao hàng",
    "description": "Một robot giao hàng trong khu đô thị xuất phát tại trạm gốc tọa độ `(0, 0)`. Lộ trình di chuyển được truyền về dưới dạng chuỗi lệnh nén gồm các cặp `<HƯỚNG><SỐ_BƯỚC>`, trong đó:\n- `N` (Bắc): `y` tăng thêm `k`.\n- `S` (Nam): `y` giảm đi `k`.\n- `E` (Đông): `x` tăng thêm `k`.\n- `W` (Tây): `x` giảm đi `k`.\nLưu ý `<SỐ_BƯỚC>` là số nguyên dương có thể gồm **nhiều chữ số** (ví dụ `N12E5S10`).\n\nHãy xác định tọa độ kết thúc `(x, y)` của robot và khoảng cách Manhattan `|x| + |y|` từ điểm kết thúc về lại trạm gốc.",
    "inputFormat": "Một dòng duy nhất chứa chuỗi lộ trình nén hợp lệ (độ dài `2..200`, mỗi hướng theo sau bởi một số nguyên dương `1..1000`).",
    "outputFormat": "In trên một dòng ba số nguyên `<x> <y> <khoang_cach_manhattan>`.",
    "examplesInline": [
      "N12E5S10W8 → -3 2 5"
    ],
    "constraints": [],
    "note": "x = +5 - 8 = -3, y = +12 - 10 = 2. Khoảng cách Manhattan = |-3| + |2| = 5.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (x = +5 - 8 = -3, y = +12 - 10 = 2. Khoảng cách Manhattan = |-3| + |2| = 5.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "s = input().strip()\nx = y = 0\ni = 0\nn = len(s)\nwhile i < n:\n    d = s[i]\n    i += 1\n    num = 0\n    while i < n and s[i].isdigit():\n        num = num * 10 + int(s[i])\n        i += 1\n    if d == 'N': y += num\n    elif d == 'S': y -= num\n    elif d == 'E': x += num\n    elif d == 'W': x -= num\nprint(x, y, abs(x) + abs(y))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "N12E5S10W8",
        "expectedOutput": "-3 2 5",
        "explanation": "x = +5 - 8 = -3, y = +12 - 10 = 2. Khoảng cách Manhattan = |-3| + |2| = 5."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "E10N10W10S10",
        "expectedOutput": "0 0 0"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "N100W25",
        "expectedOutput": "-25 100 125"
      }
    ]
  },
  {
    "id": 41,
    "code": "D15B1",
    "topic": "Đề 15 — Công nghệ, Dữ liệu & Bảo mật",
    "difficulty": "Dễ",
    "title": "[Đề 15] Bài 1. Đánh giá độ mạnh mật khẩu tài khoản",
    "description": "Hệ thống đăng ký tài khoản phân loại mật khẩu thành 3 mức dựa trên 4 nhóm ký tự: chữ cái in hoa (`A–Z`), chữ cái in thường (`a–z`), chữ số (`0–9`), và ký tự đặc biệt thuộc tập `!@#$%^&*`.\n\nQuy tắc xếp loại cho mỗi mật khẩu:\n- Nếu chứa dấu cách (`' '`): lập tức xếp loại `YEU`.\n- Nếu độ dài `>= 8` và có đủ **cả 4 nhóm ký tự** trên: xếp loại `MANH`.\n- Nếu không đạt `MANH`, nhưng độ dài `>= 6` và có ít nhất **2 nhóm ký tự** trên: xếp loại `TRUNG BINH`.\n- Các trường hợp còn lại: xếp loại `YEU`.",
    "inputFormat": "Dòng đầu chứa số nguyên `n` (`1 <= n <= 50`).\n`n` dòng tiếp theo, mỗi dòng là một chuỗi mật khẩu (độ dài `1..50`).",
    "outputFormat": "In `n` dòng, mỗi dòng là `MANH`, `TRUNG BINH` hoặc `YEU`.",
    "examplesInline": [
      "4 | Uet@2026 | python123 | abc12 | Uet @2026 → MANH | TRUNG BINH | YEU | YEU"
    ],
    "constraints": [],
    "note": "Uet@2026 đủ 8 ký tự và 4 nhóm → MANH; python123 dài 9 có 2 nhóm → TRUNG BINH; abc12 chỉ dài 5 → YEU; Uet @2026 chứa dấu cách → YEU.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (Uet@2026 đủ 8 ký tự và 4 nhóm → MANH; python123 dài 9 có 2 nhóm → TRUNG BINH; abc12 chỉ dài 5 → YEU; Uet @2026 chứa dấu cách → YEU.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\nspecials = set('!@#$%^&*')\nout = []\nfor _ in range(n):\n    pw = input()\n    if ' ' in pw:\n        out.append('YEU')\n        continue\n    has_u = any(c.isupper() for c in pw)\n    has_l = any(c.islower() for c in pw)\n    has_d = any(c.isdigit() for c in pw)\n    has_s = any(c in specials for c in pw)\n    groups = has_u + has_l + has_d + has_s\n    if len(pw) >= 8 and groups == 4:\n        out.append('MANH')\n    elif len(pw) >= 6 and groups >= 2:\n        out.append('TRUNG BINH')\n    else:\n        out.append('YEU')\nprint('\\n'.join(out))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "4\nUet@2026\npython123\nabc12\nUet @2026",
        "expectedOutput": "MANH\nTRUNG BINH\nYEU\nYEU",
        "explanation": "Uet@2026 đủ 8 ký tự và 4 nhóm → MANH; python123 dài 9 có 2 nhóm → TRUNG BINH; abc12 chỉ dài 5 → YEU; Uet @2026 chứa dấu cách → YEU."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "3\nAb1!xy\n12345678\nAa1!Aa1!",
        "expectedOutput": "TRUNG BINH\nYEU\nMANH"
      }
    ]
  },
  {
    "id": 42,
    "code": "D15B2",
    "topic": "Đề 15 — Công nghệ, Dữ liệu & Bảo mật",
    "difficulty": "Dễ",
    "title": "[Đề 15] Bài 2. Kiểm tra mã thẻ bảo hành bằng tổng kiểm tra (Checksum)",
    "description": "Mỗi sản phẩm điện tử có một mã thẻ bảo hành gồm đúng `10` chữ số `d1 d2 ... d10`. Một mã được coi là hợp lệ khi thỏa mãn đồng thời cả ba điều kiện sau:\n1. Chuỗi gồm đúng `10` chữ số (`0..9`).\n2. Tổng kiểm tra `S = 3 * (d1 + d3 + d5 + d7 + d9) + (d2 + d4 + d6 + d8 + d10)` chia hết cho `10`.\n3. Không tồn tại `3` chữ số liên tiếp giống hệt nhau trong mã (ví dụ `777` là không hợp lệ).\n\nCho `n` mã thẻ, hãy kiểm tra từng mã.",
    "inputFormat": "Dòng đầu chứa số nguyên `n` (`1 <= n <= 50`).\n`n` dòng tiếp theo, mỗi dòng là một chuỗi mã thẻ cần kiểm tra.",
    "outputFormat": "In `n` dòng, mỗi dòng là `HOP LE` hoặc `KHONG HOP LE`.",
    "examplesInline": [
      "3 | 1234567895 | 1114567891 | 1234567890 → HOP LE | KHONG HOP LE | KHONG HOP LE"
    ],
    "constraints": [],
    "note": "Mã 1: 3*(1+3+5+7+9) + (2+4+6+8+5) = 75 + 25 = 100 chia hết 10 và không có 3 số liền nhau giống nhau → HOP LE. Mã 2 có 111. Mã 3 có tổng 95 không chia hết 10.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (Mã 1: 3*(1+3+5+7+9) + (2+4+6+8+5) = 75 + 25 = 100 chia hết 10 và không có 3 số liền nhau giống nhau → HOP LE. Mã 2 có 111. Mã 3 có tổng 95 không chia hết 10.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\nout = []\nfor _ in range(n):\n    s = input().strip()\n    ok = len(s) == 10 and s.isdigit()\n    if ok:\n        odd_sum = sum(int(s[i]) for i in range(0, 10, 2))\n        even_sum = sum(int(s[i]) for i in range(1, 10, 2))\n        if (3 * odd_sum + even_sum) % 10 != 0:\n            ok = False\n        for i in range(8):\n            if s[i] == s[i+1] == s[i+2]:\n                ok = False\n                break\n    out.append('HOP LE' if ok else 'KHONG HOP LE')\nprint('\\n'.join(out))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3\n1234567895\n1114567891\n1234567890",
        "expectedOutput": "HOP LE\nKHONG HOP LE\nKHONG HOP LE",
        "explanation": "Mã 1: 3*(1+3+5+7+9) + (2+4+6+8+5) = 75 + 25 = 100 chia hết 10 và không có 3 số liền nhau giống nhau → HOP LE. Mã 2 có 111. Mã 3 có tổng 95 không chia hết 10."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2\n0010010013\n123456789",
        "expectedOutput": "HOP LE\nKHONG HOP LE"
      }
    ]
  },
  {
    "id": 43,
    "code": "D15B3",
    "topic": "Đề 15 — Công nghệ, Dữ liệu & Bảo mật",
    "difficulty": "Dễ",
    "title": "[Đề 15] Bài 3. Nén dữ liệu chuỗi trạng thái cảm biến (nen_chuoi)",
    "description": "Để tiết kiệm băng thông khi gửi chuỗi trạng thái cảm biến lên máy chủ, kỹ sư áp dụng thuật toán nén độ dài loạt (Run-Length Encoding): mỗi đoạn ký tự giống nhau đứng liên tiếp được thay bằng `<ky_tu><so_lan_lap>`.\nVí dụ: `'AAABBC'` được nén thành `'A3B2C1'`, `'X'` thành `'X1'`, chuỗi rỗng `''` thành `''`.\n\nHãy hoàn thành hàm `nen_chuoi(s)` nhận một chuỗi `s` chỉ gồm chữ cái in hoa và trả về chuỗi đã nén.",
    "inputFormat": "Tham số hàm: chuỗi `s` (`0 <= len(s) <= 500`, chỉ gồm chữ cái in hoa `A–Z`).",
    "outputFormat": "Hàm trả về chuỗi sau khi nén.",
    "examplesInline": [
      "nen_chuoi('AAABBCAAAA') → 'A3B2C1A4'"
    ],
    "constraints": [],
    "note": "Gồm 3 chữ A, 2 chữ B, 1 chữ C và 4 chữ A liên tiếp ở cuối.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (Gồm 3 chữ A, 2 chữ B, 1 chữ C và 4 chữ A liên tiếp ở cuối.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "def nen_chuoi(s):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài tập viết hàm này chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def nen_chuoi(s):\n    if not s:\n        return ''\n    res = []\n    cur = s[0]\n    cnt = 1\n    for ch in s[1:]:\n        if ch == cur:\n            cnt += 1\n        else:\n            res.append(f'{cur}{cnt}')\n            cur = ch\n            cnt = 1\n    res.append(f'{cur}{cnt}')\n    return ''.join(res)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "nen_chuoi('AAABBCAAAA')",
        "expectedOutput": "'A3B2C1A4'",
        "explanation": "Gồm 3 chữ A, 2 chữ B, 1 chữ C và 4 chữ A liên tiếp ở cuối.",
        "testCode": "__judge_out__ = repr(nen_chuoi('AAABBCAAAA'))"
      },
      {
        "id": 2,
        "isSample": false,
        "input": "nen_chuoi('')",
        "expectedOutput": "''",
        "testCode": "__judge_out__ = repr(nen_chuoi(''))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "nen_chuoi('Z')",
        "expectedOutput": "'Z1'",
        "testCode": "__judge_out__ = repr(nen_chuoi('Z'))"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "nen_chuoi('ABC')",
        "expectedOutput": "'A1B1C1'",
        "testCode": "__judge_out__ = repr(nen_chuoi('ABC'))"
      }
    ],
    "judgeMode": "function",
    "functionName": "nen_chuoi"
  },
  {
    "id": 44,
    "code": "D15B4",
    "topic": "Đề 15 — Công nghệ, Dữ liệu & Bảo mật",
    "difficulty": "Trung bình",
    "title": "[Đề 15] Bài 4. Phát hiện địa chỉ IP đăng nhập thất bại bất thường",
    "description": "Tường lửa máy chủ ghi nhận `n` dòng nhật ký đăng nhập, mỗi dòng gồm `<dia_chi_IP> <trang_thai>` với trạng thái là `OK` (thành công) hoặc `FAIL` (thất bại).\n\nQuản trị viên cần liệt kê tất cả các địa chỉ IP có **tổng số lần `FAIL` lớn hơn hoặc bằng `k`** để đưa vào danh sách chặn tạm thời. Các IP thỏa mãn cần được in theo **thứ tự từ điển tăng dần** kèm số lần thất bại của IP đó. Nếu không có IP nào vi phạm, in `AN TOAN`.",
    "inputFormat": "Dòng đầu gồm hai số nguyên `n k` (`1 <= n <= 500`, `1 <= k <= n`).\n`n` dòng tiếp theo, mỗi dòng gồm `<IP> <OK_hoac_FAIL>`.",
    "outputFormat": "In mỗi IP vi phạm trên một dòng theo định dạng `<IP> <so_lan_fail>`, hoặc in `AN TOAN`.",
    "examplesInline": [
      "6 2 | 10.0.0.2 FAIL | 10.0.0.1 OK | 10.0.0.2 FAIL | 10.0.0.5 FAIL |... → 10.0.0.1 2 | 10.0.0.2 2"
    ],
    "constraints": [],
    "note": "IP 10.0.0.1 và 10.0.0.2 đều có 2 lần FAIL (>= 2), IP 10.0.0.5 chỉ có 1 lần FAIL.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (IP 10.0.0.1 và 10.0.0.2 đều có 2 lần FAIL (>= 2), IP 10.0.0.5 chỉ có 1 lần FAIL.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "n, k = map(int, input().split())\nfails = {}\nfor _ in range(n):\n    ip, st = input().split()\n    if st == 'FAIL':\n        fails[ip] = fails.get(ip, 0) + 1\nbad = sorted((ip, c) for ip, c in fails.items() if c >= k)\nif not bad:\n    print('AN TOAN')\nelse:\n    for ip, c in bad:\n        print(ip, c)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "6 2\n10.0.0.2 FAIL\n10.0.0.1 OK\n10.0.0.2 FAIL\n10.0.0.5 FAIL\n10.0.0.1 FAIL\n10.0.0.1 FAIL",
        "expectedOutput": "10.0.0.1 2\n10.0.0.2 2",
        "explanation": "IP 10.0.0.1 và 10.0.0.2 đều có 2 lần FAIL (>= 2), IP 10.0.0.5 chỉ có 1 lần FAIL."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "3 2\n1.1.1.1 OK\n1.1.1.1 FAIL\n2.2.2.2 OK",
        "expectedOutput": "AN TOAN"
      }
    ]
  },
  {
    "id": 45,
    "code": "D15B5",
    "topic": "Đề 15 — Công nghệ, Dữ liệu & Bảo mật",
    "difficulty": "Trung bình",
    "title": "[Đề 15] Bài 5. Chia khối dữ liệu đồng đều cho hệ thống lưu trữ",
    "description": "Một hệ thống sao lưu cần cắt `n` tệp tin có dung lượng `a1, a2, ..., an` (MB, đều là số nguyên dương) thành các khối dữ liệu (block) có **cùng một kích thước nguyên dương `B` (MB)** sao cho mọi tệp đều chia hết cho `B` (không thừa byte nào) và `B` là **lớn nhất có thể** để giảm chi phí quản lý.\n\nHãy tìm kích thước khối `B` tối ưu và tổng số khối dữ liệu thu được sau khi cắt toàn bộ `n` tệp tin.",
    "inputFormat": "Dòng 1: số nguyên `n` (`1 <= n <= 1000`).\nDòng 2: `n` số nguyên dương `a1 a2 ... an` (`1 <= ai <= 10^9`).",
    "outputFormat": "In trên một dòng hai số nguyên `<B> <tong_so_khoi>`.",
    "examplesInline": [
      "3 | 24 36 60 → 12 10"
    ],
    "constraints": [],
    "note": "UCLN(24, 36, 60) = 12 MB. Tổng số khối = 24/12 + 36/12 + 60/12 = 2 + 3 + 5 = 10 khối.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (UCLN(24, 36, 60) = 12 MB. Tổng số khối = 24/12 + 36/12 + 60/12 = 2 + 3 + 5 = 10 khối.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "import math\nn = int(input())\na = list(map(int, input().split()))\ng = 0\nfor x in a:\n    g = math.gcd(g, x)\ntotal_blocks = sum(x // g for x in a)\nprint(g, total_blocks)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3\n24 36 60",
        "expectedOutput": "12 10",
        "explanation": "UCLN(24, 36, 60) = 12 MB. Tổng số khối = 24/12 + 36/12 + 60/12 = 2 + 3 + 5 = 10 khối."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "4\n7 11 13 17",
        "expectedOutput": "1 48"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1\n50",
        "expectedOutput": "50 1"
      }
    ]
  },
  {
    "id": 46,
    "code": "D16B1",
    "topic": "Đề 16 — Giáo dục, Trò chơi & Đô thị",
    "difficulty": "Dễ",
    "title": "[Đề 16] Bài 1. Tính GPA hệ 4 có trọng số tín chỉ",
    "description": "Sinh viên cần tính điểm trung bình học kỳ (GPA hệ 4) từ bảng điểm `n` học phần. Mỗi học phần gồm số tín chỉ `tc` và điểm hệ 10 `d` (số thực từ `0.0` đến `10.0`). Bảng quy đổi từ điểm hệ 10 sang điểm hệ 4:\n- `d >= 8.5`: `4.0`\n- `8.0 <= d < 8.5`: `3.5`\n- `7.0 <= d < 8.0`: `3.0`\n- `6.5 <= d < 7.0`: `2.5`\n- `5.5 <= d < 6.5`: `2.0`\n- `5.0 <= d < 5.5`: `1.5`\n- `4.0 <= d < 5.0`: `1.0`\n- `d < 4.0`: `0.0` (không đạt)\n\nHãy tính tổng số tín chỉ **đạt** (`d >= 4.0`) và điểm GPA hệ 4 của học kỳ bằng `sum(tc_i * gpa_i) / sum(tc_i)` (tính trên tất cả `n` học phần).",
    "inputFormat": "Dòng đầu chứa số nguyên `n` (`1 <= n <= 20`).\n`n` dòng tiếp theo, mỗi dòng gồm số nguyên `tc` (`1 <= tc <= 10`) và số thực `d` (`0.0 <= d <= 10.0`).",
    "outputFormat": "In trên một dòng `<tong_tin_chi_dat> <GPA>` với `GPA` in đúng 2 chữ số sau dấu chấm (`f'{gpa:.2f}'`).",
    "examplesInline": [
      "3 | 3 8.6 | 4 7.2 | 2 3.5 → 7 2.67"
    ],
    "constraints": [],
    "note": "Môn 1: 3×4.0=12; Môn 2: 4×3.0=12; Môn 3: 2×0.0=0 (rớt). Tín chỉ đạt = 3+4 = 7; GPA = 24 / 9 = 2.67.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (Môn 1: 3×4.0=12; Môn 2: 4×3.0=12; Môn 3: 2×0.0=0 (rớt). Tín chỉ đạt = 3+4 = 7; GPA = 24 / 9 = 2.67.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "def to_gpa4(d):\n    if d >= 8.5: return 4.0\n    if d >= 8.0: return 3.5\n    if d >= 7.0: return 3.0\n    if d >= 6.5: return 2.5\n    if d >= 5.5: return 2.0\n    if d >= 5.0: return 1.5\n    if d >= 4.0: return 1.0\n    return 0.0\nn = int(input())\ntot_tc = 0\npass_tc = 0\ntot_pts = 0.0\nfor _ in range(n):\n    p = input().split()\n    tc = int(p[0])\n    d = float(p[1])\n    g = to_gpa4(d)\n    tot_tc += tc\n    if d >= 4.0:\n        pass_tc += tc\n    tot_pts += tc * g\nprint(f'{pass_tc} {tot_pts / tot_tc:.2f}')\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3\n3 8.6\n4 7.2\n2 3.5",
        "expectedOutput": "7 2.67",
        "explanation": "Môn 1: 3×4.0=12; Môn 2: 4×3.0=12; Môn 3: 2×0.0=0 (rớt). Tín chỉ đạt = 3+4 = 7; GPA = 24 / 9 = 2.67."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2\n3 8.0\n3 6.5",
        "expectedOutput": "6 3.00"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1\n4 3.9",
        "expectedOutput": "0 0.00"
      }
    ]
  },
  {
    "id": 47,
    "code": "D16B2",
    "topic": "Đề 16 — Giáo dục, Trò chơi & Đô thị",
    "difficulty": "Dễ",
    "title": "[Đề 16] Bài 2. Kiểm tra cặp cụm từ đảo chữ (Anagram)",
    "description": "Trong một trò chơi ô chữ, hai cụm từ được gọi là **đảo chữ (Anagram)** của nhau nếu sau khi bỏ qua toàn bộ dấu cách và chuyển tất cả chữ cái về chữ thường, tần suất xuất hiện của mọi chữ cái trong hai cụm từ là hoàn toàn giống nhau.\nVí dụ: `'Dormitory'` và `'Dirty room'` là một cặp đảo chữ.\n\nCho `n` cặp cụm từ, hãy kiểm tra xem mỗi cặp có phải là đảo chữ hay không.",
    "inputFormat": "Dòng đầu chứa số nguyên `n` (`1 <= n <= 30`).\n`n` cặp dòng tiếp theo: dòng 1 là cụm từ thứ nhất, dòng 2 là cụm từ thứ hai (chỉ gồm chữ cái tiếng Anh và dấu cách, độ dài `1..100`).",
    "outputFormat": "In `n` dòng, mỗi dòng là `CO` nếu là đảo chữ hoặc `KHONG` nếu không phải.",
    "examplesInline": [
      "2 | Dormitory | Dirty room | Hello World | World Hell → CO | KHONG"
    ],
    "constraints": [],
    "note": "Cặp 1 đều gồm các chữ cái d,i,m,o,o,r,r,t,y → CO. Cặp 2 thiếu một chữ o → KHONG.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (Cặp 1 đều gồm các chữ cái d,i,m,o,o,r,r,t,y → CO. Cặp 2 thiếu một chữ o → KHONG.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "n = int(input())\nout = []\nfor _ in range(n):\n    a = sorted(input().replace(' ', '').lower())\n    b = sorted(input().replace(' ', '').lower())\n    out.append('CO' if a == b else 'KHONG')\nprint('\\n'.join(out))\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "2\nDormitory\nDirty room\nHello World\nWorld Hell",
        "expectedOutput": "CO\nKHONG",
        "explanation": "Cặp 1 đều gồm các chữ cái d,i,m,o,o,r,r,t,y → CO. Cặp 2 thiếu một chữ o → KHONG."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2\nListen\nSilent\nAbc\nAbc d",
        "expectedOutput": "CO\nKHONG"
      }
    ]
  },
  {
    "id": 48,
    "code": "D16B3",
    "topic": "Đề 16 — Giáo dục, Trò chơi & Đô thị",
    "difficulty": "Dễ",
    "title": "[Đề 16] Bài 3. Đếm số cặp sản phẩm đủ điều kiện voucher (dem_cap_voucher)",
    "description": "Một cửa hàng tặng voucher đặc biệt nếu khách chọn mua **đúng hai sản phẩm khác vị trí** sao cho tổng giá tiền của chúng bằng đúng giá trị mục tiêu `target`.\n\nHãy hoàn thành hàm `dem_cap_voucher(ds, target)` nhận danh sách giá các sản phẩm `ds` (số nguyên dương) và số nguyên `target`. Hàm trả về số lượng cặp chỉ số `(i, j)` với `0 <= i < j < len(ds)` thỏa mãn `ds[i] + ds[j] == target`.",
    "inputFormat": "Tham số hàm: `ds` (list số nguyên dương, độ dài `0..200`) và `target` (số nguyên dương).",
    "outputFormat": "Hàm trả về một số nguyên là số cặp thỏa mãn.",
    "examplesInline": [
      "dem_cap_voucher([30, 20, 50, 30, 50], 80) → 4"
    ],
    "constraints": [],
    "note": "Các cặp (i, j) có tổng 80: (0,2), (0,4), (2,3), (3,4) → có 4 cặp.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (Các cặp (i, j) có tổng 80: (0,2), (0,4), (2,3), (3,4) → có 4 cặp.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "def dem_cap_voucher(ds, target):\n    # Viết code của bạn tại đây\n    pass\n",
    "starterJs": "// Bài tập viết hàm này chỉ hỗ trợ ngôn ngữ Python 3\n",
    "solutionPython": "def dem_cap_voucher(ds, target):\n    seen = {}\n    ans = 0\n    for x in ds:\n        ans += seen.get(target - x, 0)\n        seen[x] = seen.get(x, 0) + 1\n    return ans\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "dem_cap_voucher([30, 20, 50, 30, 50], 80)",
        "expectedOutput": "4",
        "explanation": "Các cặp (i, j) có tổng 80: (0,2), (0,4), (2,3), (3,4) → có 4 cặp.",
        "testCode": "__judge_out__ = repr(dem_cap_voucher([30, 20, 50, 30, 50], 80))"
      },
      {
        "id": 2,
        "isSample": false,
        "input": "dem_cap_voucher([40, 40, 40], 80)",
        "expectedOutput": "3",
        "testCode": "__judge_out__ = repr(dem_cap_voucher([40, 40, 40], 80))"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "dem_cap_voucher([10, 20, 30], 100)",
        "expectedOutput": "0",
        "testCode": "__judge_out__ = repr(dem_cap_voucher([10, 20, 30], 100))"
      }
    ],
    "judgeMode": "function",
    "functionName": "dem_cap_voucher"
  },
  {
    "id": 49,
    "code": "D16B4",
    "topic": "Đề 16 — Giáo dục, Trò chơi & Đô thị",
    "difficulty": "Trung bình",
    "title": "[Đề 16] Bài 4. Bảng xếp hạng giải bóng đá mini sinh viên",
    "description": "Giải bóng đá mini khoa Công nghệ Thông tin kết thúc `m` trận đấu. Mỗi trận được ghi nhận theo định dạng `<Doi1> <Ban1> <Doi2> <Ban2>` (tên đội không chứa dấu cách).\nCách tính điểm: đội thắng được `3` điểm, hòa mỗi đội `1` điểm, thua `0` điểm.\n\nHãy lập bảng xếp hạng tất cả các đội đã tham gia thi đấu theo thứ tự ưu tiên:\n1. Tổng điểm **giảm dần**.\n2. Hiệu số bàn thắng bại (`ban_thang - ban_thua`) **giảm dần**.\n3. Tổng số bàn thắng ghi được **giảm dần**.\n4. Tên đội **tăng dần** theo thứ tự từ điển.",
    "inputFormat": "Dòng đầu chứa số nguyên `m` (`1 <= m <= 100`).\n`m` dòng tiếp theo, mỗi dòng gồm `<Doi1> <Ban1> <Doi2> <Ban2>` (`0 <= Ban1, Ban2 <= 20`, `Doi1 != Doi2`).",
    "outputFormat": "In mỗi đội trên một dòng theo đúng thứ tự xếp hạng: `<TenDoi> <Diem> <HieuSo> <BanThang>`.",
    "examplesInline": [
      "3 | K68A 2 K68B 1 | K68B 3 K68C 0 | K68C 1 K68A 1 → K68A 4 1 3 | K68B 3 2 4 | K68C 1 -3 1"
    ],
    "constraints": [],
    "note": "K68A: 4đ (HS +1, BT 3); K68B: 3đ (HS +2, BT 4); K68C: 1đ (HS -3, BT 1).",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (K68A: 4đ (HS +1, BT 3); K68B: 3đ (HS +2, BT 4); K68C: 1đ (HS -3, BT 1).).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "m = int(input())\nst = {}\ndef ensure(t):\n    if t not in st:\n        st[t] = [0, 0, 0]  # pts, gd, gf\nfor _ in range(m):\n    t1, g1, t2, g2 = input().split()\n    g1, g2 = int(g1), int(g2)\n    ensure(t1); ensure(t2)\n    st[t1][1] += g1 - g2; st[t1][2] += g1\n    st[t2][1] += g2 - g1; st[t2][2] += g2\n    if g1 > g2: st[t1][0] += 3\n    elif g1 < g2: st[t2][0] += 3\n    else: st[t1][0] += 1; st[t2][0] += 1\nboard = sorted(st.items(), key=lambda x: (-x[1][0], -x[1][1], -x[1][2], x[0]))\nfor t, (pts, gd, gf) in board:\n    print(t, pts, gd, gf)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3\nK68A 2 K68B 1\nK68B 3 K68C 0\nK68C 1 K68A 1",
        "expectedOutput": "K68A 4 1 3\nK68B 3 2 4\nK68C 1 -3 1",
        "explanation": "K68A: 4đ (HS +1, BT 3); K68B: 3đ (HS +2, BT 4); K68C: 1đ (HS -3, BT 1)."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2\nAlpha 2 Beta 2\nGamma 1 Delta 1",
        "expectedOutput": "Alpha 1 0 2\nBeta 1 0 2\nDelta 1 0 1\nGamma 1 0 1"
      }
    ]
  },
  {
    "id": 50,
    "code": "D16B5",
    "topic": "Đề 16 — Giáo dục, Trò chơi & Đô thị",
    "difficulty": "Trung bình",
    "title": "[Đề 16] Bài 5. Bản đồ cảnh báo vùng có nguy cơ ngập úng",
    "description": "Bản đồ thoát nước của một khu vực được chia thành lưới `R` hàng × `C` cột. Mỗi ô nhận giá trị `1` (đang bị ngập nặng) hoặc `0` (chưa ngập).\n\nTheo tiêu chuẩn cảnh báo, một ô **chưa ngập** (`0`) được xếp vào diện **nguy cơ cao** nếu trong tối đa `8` ô lân cận xung quanh nó (ngang, dọc và 4 hướng chéo) có **ít nhất `k` ô đang bị ngập (`1`)**.\n\nHãy đếm tổng số ô chưa ngập thuộc diện nguy cơ cao trên toàn bản đồ.",
    "inputFormat": "Dòng đầu gồm ba số nguyên `R C k` (`1 <= R, C <= 50`, `1 <= k <= 8`).\n`R` dòng tiếp theo, mỗi dòng gồm `C` số nguyên (`0` hoặc `1`) cách nhau một dấu cách.",
    "outputFormat": "In một số nguyên duy nhất là số ô chưa ngập có nguy cơ cao.",
    "examplesInline": [
      "3 3 3 | 1 0 1 | 0 0 0 | 1 0 0 → 1"
    ],
    "constraints": [],
    "note": "Chỉ có ô trung tâm (1,1) có 3 ô lân cận bằng 1 (các góc trên-trái, trên-phải, dưới-trái). Các ô 0 khác chỉ tiếp giáp tối đa 2 ô 1.",
    "hints": [
      "Đọc kỹ yêu cầu định dạng Đầu vào / Đầu ra và thử chạy tay với ví dụ mẫu (Chỉ có ô trung tâm (1,1) có 3 ô lân cận bằng 1 (các góc trên-trái, trên-phải, dưới-trái). Các ô 0 khác chỉ tiếp giáp tối đa 2 ô 1.).",
      "Kiểm tra các trường hợp biên (giá trị 0, hòa nhau, vượt giới hạn, chuỗi rỗng nếu có)."
    ],
    "starterPython": "# Viết code Python 3 của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n// Viết code của bạn tại đây\n",
    "solutionPython": "R, C, k = map(int, input().split())\ngrid = [list(map(int, input().split())) for _ in range(R)]\nans = 0\nfor r in range(R):\n    for c in range(C):\n        if grid[r][c] == 0:\n            cnt = 0\n            for dr in (-1, 0, 1):\n                for dc in (-1, 0, 1):\n                    if dr == 0 and dc == 0:\n                        continue\n                    nr, nc = r + dr, c + dc\n                    if 0 <= nr < R and 0 <= nc < C and grid[nr][nc] == 1:\n                        cnt += 1\n            if cnt >= k:\n                ans += 1\nprint(ans)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3 3 3\n1 0 1\n0 0 0\n1 0 0",
        "expectedOutput": "1",
        "explanation": "Chỉ có ô trung tâm (1,1) có 3 ô lân cận bằng 1 (các góc trên-trái, trên-phải, dưới-trái). Các ô 0 khác chỉ tiếp giáp tối đa 2 ô 1."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2 3 1\n1 0 0\n0 0 0",
        "expectedOutput": "3"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2 2 2\n1 1\n1 1",
        "expectedOutput": "0"
      }
    ]
  }
];

window.EXAM7_PROBLEMS = window.EXAM_BANK_PROBLEMS.slice(0, 5);
window.EXAM8_PROBLEMS = window.EXAM_BANK_PROBLEMS.slice(5, 10);
window.EXAM9_PROBLEMS = window.EXAM_BANK_PROBLEMS.slice(10, 15);
window.EXAM10_PROBLEMS = window.EXAM_BANK_PROBLEMS.slice(15, 20);
window.EXAM11_PROBLEMS = window.EXAM_BANK_PROBLEMS.slice(20, 25);
window.EXAM12_PROBLEMS = window.EXAM_BANK_PROBLEMS.slice(25, 30);
window.EXAM13_PROBLEMS = window.EXAM_BANK_PROBLEMS.slice(30, 35);
window.EXAM14_PROBLEMS = window.EXAM_BANK_PROBLEMS.slice(35, 40);
window.EXAM15_PROBLEMS = window.EXAM_BANK_PROBLEMS.slice(40, 45);
window.EXAM16_PROBLEMS = window.EXAM_BANK_PROBLEMS.slice(45, 50);
