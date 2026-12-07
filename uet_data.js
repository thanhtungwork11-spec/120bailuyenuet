// Đề Kiểm Tra CK Tư Duy Tính Toán UET (20 câu) & Bộ 100 Câu CT & Python UET
window.CK_EXAM_QUESTIONS = [
  {
    "id": 1,
    "section": "Toán tử & Số thực",
    "title": "Thứ tự ưu tiên toán tử và sai số số thực dấu phẩy động",
    "prompt": "Dựa trên thứ tự ưu tiên toán tử trong Python, biểu thức sau gán cho biến result sẽ cho ra giá trị gì?",
    "code": "result = 1.1 + 2.2 == 3.3 or 10 // 3 == 3 and not False",
    "options": [
      "None",
      "Lỗi (Error)",
      "True",
      "False"
    ],
    "correctIndex": 2,
    "explanation": "• Do biểu diễn nhị phân IEEE 754, `1.1 + 2.2` bằng `3.3000000000000003` nên `1.1 + 2.2 == 3.3` là `False`.\n• Tuy nhiên ở vế phải: `10 // 3 == 3` là `True`, `not False` là `True`.\n• Thứ tự ưu tiên: `not` → `and` → `or`: `False or (True and True)` → `False or True` → `True`."
  },
  {
    "id": 2,
    "section": "Toán tử & Số thực",
    "title": "Tính kết hợp phải sang trái của toán tử lũy thừa (**)",
    "prompt": "Kết quả của biểu thức `2 ** 3 ** 2` là gì?",
    "code": "print(2 ** 3 ** 2)",
    "options": [
      "256",
      "36",
      "12",
      "64",
      "512"
    ],
    "correctIndex": 4,
    "explanation": "Toán tử lũy thừa `**` trong Python kết hợp từ **phải sang trái**: `2 ** (3 ** 2) = 2 ** 9 = 512` (không phải `(2 ** 3) ** 2 = 64`)."
  },
  {
    "id": 3,
    "section": "Rẽ nhánh & Hàm",
    "title": "Tính tiền thanh toán với điều kiện giảm giá và mức sàn",
    "prompt": "Cho đoạn mã Python dưới đây. Kết quả sau khi chạy đoạn code trên là gì?",
    "code": "def net(price, coupon, first_order, birthday):\n    disc = 0\n    if coupon == 'HBD' and birthday:\n        disc = 0.30\n    elif coupon in ('WELCOME', 'HBD') and first_order:\n        disc = 0.20\n    elif price >= 1_000 and (coupon or first_order):\n        disc = 0.10\n    else:\n        disc = 0.00\n    pay = price * (1 - disc)\n    if pay < 500:\n        pay = 500\n    return round(pay, 2)\n\np1 = net(1200, 'WELCOME', True, False)\np2 = net(800,  'HBD',     True, True)\np3 = net(480,  'HBD',     True, True)\n\nprint(f\"p1={p1:.2f}, p2={p2:.2f}, p3={p3:.2f}\")",
    "options": [
      "p1=960, p2=560, p3=500",
      "p1=1080, p2=640, p3=336",
      "p1=960.00, p2=560.00, p3=500.00",
      "p1=960.00, p2=560.00, p3=336.00"
    ],
    "correctIndex": 2,
    "explanation": "• `p1`: rơi vào nhánh `elif` thứ nhất (`WELCOME` và `first_order=True`) → `disc = 0.20` → `pay = 1200 * 0.8 = 960`.\n• `p2`: rơi vào nhánh `if` đầu (`HBD` và `birthday=True`) → `disc = 0.30` → `pay = 800 * 0.7 = 560`.\n• `p3`: `disc = 0.30` → `pay = 480 * 0.7 = 336`, nhưng vì `pay < 500` nên được gán lại thành `500`.\n• Định dạng `:.2f` luôn hiển thị 2 chữ số thập phân → `p1=960.00, p2=560.00, p3=500.00`."
  },
  {
    "id": 4,
    "section": "Logic & Rẽ nhánh",
    "title": "Thứ tự ưu tiên not, and, or trong câu lệnh if",
    "prompt": "Cho đoạn mã sau, chương trình in ra gì?",
    "code": "a = True\nb = False\nc = False\n\nif not a or b and c:\n    print(\"YES\")\nelse:\n    print(\"NO\")",
    "options": [
      "Báo lỗi cú pháp",
      "YES",
      "YES NO",
      "NO",
      "Không in gì"
    ],
    "correctIndex": 3,
    "explanation": "Thứ tự ưu tiên toán tử logic là `not` → `and` → `or`:\n• `not a` = `not True` = `False`\n• `b and c` = `False and False` = `False`\n• `False or False` = `False` → chạy nhánh `else` và in ra `NO`."
  },
  {
    "id": 5,
    "section": "Vòng lặp",
    "title": "Từ khóa continue trong vòng lặp for",
    "prompt": "Đoạn code sau in ra gì? (Các giá trị in trên từng dòng)",
    "code": "for i in range(3):\n    if i == 1:\n        continue\n    print(i)",
    "options": [
      "1",
      "Không in gì",
      "0 1 2",
      "0 2"
    ],
    "correctIndex": 3,
    "explanation": "`range(3)` duyệt `i = 0, 1, 2`. Khi `i == 1`, lệnh `continue` bỏ qua phần còn lại của vòng lặp hiện tại nên không in `1`. Kết quả in ra `0` và `2`."
  },
  {
    "id": 6,
    "section": "Vòng lặp & Chuỗi",
    "title": "Duyệt qua range(len(x)) trên chuỗi ký tự",
    "prompt": "Kết quả sau khi thực hiện đoạn mã lệnh sau là gì?",
    "code": "x = 'abcd'\nfor i in range(len(x)):\n    print(i)",
    "options": [
      "a\nb\nc\nd",
      "0\n1\n2\n3",
      "1\n2\n3\n4",
      "Error"
    ],
    "correctIndex": 1,
    "explanation": "`len('abcd')` bằng `4`, nên `range(len(x))` là `range(4)` sinh ra các số chỉ mục `0, 1, 2, 3`. Lệnh `print(i)` in ra chỉ số `i` (chứ không phải `x[i]`), nên kết quả là `0, 1, 2, 3` trên 4 dòng."
  },
  {
    "id": 7,
    "section": "Đệ quy & Kiểm thử (assert)",
    "title": "Tìm dòng ném AssertionError trong hàm tính lũy thừa",
    "prompt": "Phân tích đoạn mã dưới đây. Khi thực thi, chương trình sẽ dừng lại (tung ra AssertionError) ở dòng nào?",
    "code": "def power(base, exp):\n    if exp == 0: return 1\n    if exp < 0: return 1 / power(base, -exp)\n    return base * power(base, exp - 1)\n\n# Test cases\nassert power(2, 3) == 8      # Dòng 1\nassert power(5, 0) == 1      # Dòng 2\nassert power(2, -1) == 0.5   # Dòng 3\nassert power(-2, 2) == -4    # Dòng 4\nassert power(10, 2) == 100   # Dòng 5",
    "options": [
      "Dòng 5",
      "Dòng 1",
      "Dòng 4",
      "Dòng 3",
      "Không có dòng nào, tất cả các test đều vượt qua."
    ],
    "correctIndex": 2,
    "explanation": "Ở **Dòng 4**, `power(-2, 2)` tính `(-2) * (-2) * 1 = +4` (bình phương của `-2` là dương `4`). Do đó phép kiểm tra `assert power(-2, 2) == -4` bị sai (`4 == -4` là `False`) và chương trình ném `AssertionError` dừng ngay tại **Dòng 4**."
  },
  {
    "id": 8,
    "section": "Hàm & Tham số",
    "title": "Kết hợp tham số mặc định, vị trí và từ khóa",
    "prompt": "Cho đoạn mã Python sau. Kết quả sau khi chạy đoạn code trên là gì?",
    "code": "def m(a, b=1, c=2):\n    return a + 10*b + 100*c\n\nprint(m(3), m(3, c=0), m(3, 0, 1))",
    "options": [
      "213 3 13",
      "213 13 13",
      "213 13 103",
      "213 3 103",
      "123 13 103"
    ],
    "correctIndex": 2,
    "explanation": "• `m(3)` dùng mặc định `b=1, c=2` → `3 + 10 + 200 = 213`.\n• `m(3, c=0)` giữ mặc định `b=1`, truyền `c=0` → `3 + 10 + 0 = 13`.\n• `m(3, 0, 1)` truyền `a=3, b=0, c=1` → `3 + 0 + 100 = 103`.\nKết quả: `213 13 103`."
  },
  {
    "id": 9,
    "section": "Cấu trúc dữ liệu Set",
    "title": "Phân biệt set(), .add() và .update()",
    "prompt": "Đoạn mã Python sau sẽ cho ra kết quả gì? (Thứ tự hiển thị set có thể hoán vị nhưng chứa đúng các phần tử nào?)",
    "code": "z = set('abc')\nz.add('san')\nz.update(set(['p', 'q']))\nprint(z)",
    "options": [
      "{'c', 'a', 'san', 'q', 'p', 'b'}",
      "{'a', 'b', 'c', ['p', 'q'], 'san'}",
      "{'a', 'c', 'c', 'p', 'q', 's', 'a', 'n'}",
      "{'abc', 'p', 'q', 'san'}"
    ],
    "correctIndex": 0,
    "explanation": "• `set('abc')` tách từng ký tự của iterable chuỗi thành `{'a', 'b', 'c'}`.\n• `z.add('san')` thêm nguyên chuỗi `'san'` như **1 phần tử duy nhất**.\n• `z.update(set(['p', 'q']))` hợp thêm các phần tử `'p'` và `'q'`.\nTập hợp cuối gồm 6 phần tử: `'a', 'b', 'c', 'san', 'p', 'q'`."
  },
  {
    "id": 10,
    "section": "Cấu trúc dữ liệu Dictionary",
    "title": "Ghi đè khóa cũ và thêm khóa mới trong Dictionary",
    "prompt": "Kết quả của đoạn mã sau là gì?",
    "code": "data = {\"apple\": 5, \"orange\": 10}\ndata[\"apple\"] = 8\ndata[\"banana\"] = 12\nprint(len(data))",
    "options": [
      "3",
      "2",
      "4",
      "25",
      "Chương trình báo lỗi"
    ],
    "correctIndex": 0,
    "explanation": "Ban đầu `data` có 2 khóa (`\"apple\"`, `\"orange\"`). Gán `data[\"apple\"] = 8` chỉ cập nhật giá trị khóa cũ, còn `data[\"banana\"] = 12` thêm 1 khóa mới. Tổng số cặp khóa-giá trị `len(data)` là `3`."
  },
  {
    "id": 11,
    "section": "Thuật toán Sắp xếp",
    "title": "Bất biến vòng lặp của Sắp xếp chèn (Insertion Sort)",
    "prompt": "Trong thuật toán sắp xếp chèn (Insertion Sort), ở kết thúc vòng lặp thứ i (bắt đầu từ 1), chúng ta có thể khẳng định điều gì về mảng con từ chỉ số 0 đến i?",
    "code": null,
    "options": [
      "Mảng con này đã được sắp xếp đúng thứ tự tương đối của các phần tử đã xét.",
      "Mảng con này không thay đổi gì so với mảng ban đầu.",
      "Mảng con này chứa các phần tử nhỏ nhất của toàn bộ mảng ban đầu.",
      "Phần tử ở chỉ số i là phần tử lớn nhất trong mảng con này."
    ],
    "correctIndex": 0,
    "explanation": "Ở bước `i`, Insertion Sort chèn phần tử thứ `i` vào đúng vị trí trong đoạn đã sắp xếp `0..i-1`. Do đó đoạn `0..i` luôn có thứ tự tăng dần tương đối giữa các phần tử đã xét (nhưng chưa chắc là các phần tử nhỏ nhất toàn mảng — tính chất đó là của Selection Sort)."
  },
  {
    "id": 12,
    "section": "Thuật toán Tìm kiếm",
    "title": "Đặc điểm của Tìm kiếm tuyến tính (Linear Search)",
    "prompt": "Đâu là phát biểu đúng về Linear Search (tìm kiếm tuyến tính)?",
    "code": null,
    "options": [
      "Luôn có độ phức tạp O(log n)",
      "Luôn nhanh hơn tìm kiếm nhị phân (binary search)",
      "Chỉ dùng cho danh sách đã sắp xếp",
      "Duyệt từng phần tử cho tới khi gặp mục tiêu hoặc hết danh sách"
    ],
    "correctIndex": 3,
    "explanation": "Linear Search kiểm tra tuần tự từng phần tử từ đầu danh sách cho đến khi tìm thấy phần tử cần tìm hoặc duyệt hết danh sách (độ phức tạp trung bình/xấu nhất `O(n)`, áp dụng được cho cả danh sách chưa sắp xếp)."
  },
  {
    "id": 13,
    "section": "Lập trình hướng đối tượng (OOP)",
    "title": "Biến Class (Class Variable) vs Biến Instance",
    "prompt": "Kết quả in ra của đoạn mã sau là gì?",
    "code": "class Dog:\n    kind = 'canine'  # Class variable\n    def __init__(self, name):\n        self.name = name\n\nd1 = Dog('Fido')\nd2 = Dog('Buddy')\nd1.kind = 'wolf'\nprint(d1.kind, d2.kind)",
    "options": [
      "canine canine",
      "wolf wolf",
      "wolf canine",
      "canine wolf"
    ],
    "correctIndex": 2,
    "explanation": "Phép gán `d1.kind = 'wolf'` tạo một biến instance `kind` riêng trên đối tượng `d1`, không làm thay đổi biến class `Dog.kind`. Đối tượng `d2` không có biến instance `kind` riêng nên vẫn đọc `Dog.kind` là `'canine'`. Kết quả: `wolf canine`."
  },
  {
    "id": 14,
    "section": "Lập trình hướng đối tượng (OOP)",
    "title": "Tham chiếu đối tượng (Aliasing) và phương thức __str__",
    "prompt": "Kết quả của lệnh `print(p1)` trong đoạn mã dưới đây là gì?",
    "code": "class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def __str__(self):\n        return f\"Point at ({self.x}, {self.y})\"\n\np1 = Point(3, 4)\np2 = p1\np2.x = 10\nprint(p1)",
    "options": [
      "<__main__.Point object at 0x...> (Địa chỉ bộ nhớ)",
      "Point at (3, 4)",
      "Point at (10, 4)",
      "Chương trình báo lỗi vì không được gán p2 = p1.",
      "10"
    ],
    "correctIndex": 2,
    "explanation": "`p2 = p1` không tạo bản sao mới mà làm `p2` và `p1` cùng trỏ tới **một đối tượng Point duy nhất** trong bộ nhớ. Sửa `p2.x = 10` cũng chính là sửa `p1.x = 10`. Khi gọi `print(p1)`, phương thức `__str__` trả về `Point at (10, 4)`."
  },
  {
    "id": 15,
    "section": "Đệ quy",
    "title": "Hoàn thành công thức đệ quy tính tổng các chữ số",
    "prompt": "Dòng lệnh nào dưới đây hoàn thành đúng phần đệ quy (recursive case) cho hàm tính tổng các chữ số của số nguyên không âm `n`?",
    "code": "def sum_digits(n):\n    if n < 10:\n        return n\n    else:\n        # ???",
    "options": [
      "return sum_digits(n - 10)",
      "return sum_digits(n // 10) + (n % 10)",
      "return sum_digits(n / 10) + (n % 10)",
      "return n + sum_digits(n - 1)"
    ],
    "correctIndex": 1,
    "explanation": "Chữ số hàng đơn vị của `n` là `n % 10`, phần còn lại sau khi bỏ chữ số cuối là phép chia lấy nguyên `n // 10` (nếu dùng `n / 10` sẽ ra số thực `float` làm đệ quy sai). Do đó đáp án đúng là `return sum_digits(n // 10) + (n % 10)`."
  },
  {
    "id": 16,
    "section": "Đệ quy",
    "title": "Thứ tự hiển thị khi lệnh print đặt sau lời gọi đệ quy",
    "prompt": "Xét đoạn code sau. Kết quả hiển thị khi gọi `print_numbers(3)` là gì?",
    "code": "def print_numbers(n):\n    if n > 0:\n        print_numbers(n - 1)\n        print(n, end=' ')\n\nprint_numbers(3)",
    "options": [
      "1 2 3",
      "3 2 1",
      "0 1 2 3",
      "RecursionError"
    ],
    "correctIndex": 0,
    "explanation": "`print_numbers(3)` gọi `print_numbers(2)` → gọi `print_numbers(1)` → gọi `print_numbers(0)` (dừng vì `0 > 0` là `False`). Khi quay lui khỏi ngăn xếp đệ quy, lệnh `print(n, end=' ')` mới thực thi lần lượt cho `n = 1`, `n = 2`, `n = 3` → in ra `1 2 3`."
  },
  {
    "id": 17,
    "section": "Ngoại lệ (Exception)",
    "title": "Bản chất của Exception trong Python",
    "prompt": "Phát biểu nào đúng nhất về Exception trong Python?",
    "code": null,
    "options": [
      "Exception không làm chương trình dừng",
      "Exception xảy ra khi chương trình đang thực thi và làm gián đoạn luồng bình thường",
      "Exception chỉ xảy ra khi dùng try-except",
      "Exception là lỗi cú pháp và được phát hiện trước khi chạy"
    ],
    "correctIndex": 1,
    "explanation": "**Exception** là lỗi phát sinh trong quá trình thực thi (runtime), làm gián đoạn luồng chạy bình thường của chương trình; nếu không được bắt bằng `try-except`, chương trình sẽ dừng lại và in traceback."
  },
  {
    "id": 18,
    "section": "Phân loại Lỗi",
    "title": "Nhận diện lỗi trong hàm find_ratio khi b = 0",
    "prompt": "Với yêu cầu hàm `find_ratio` phải trả về `a / b` nếu `b ≠ 0` và trả về `None` nếu `b = 0`. Đoạn mã trên gặp loại lỗi nào? Vì sao?",
    "code": "def find_ratio(a, b):\n    if b != 0:\n        ratio = a / b\n    return ratio\n\nprint(find_ratio(10, 0))",
    "options": [
      "Runtime Error - vì biến chưa được khởi tạo",
      "Không có lỗi - Python tự hiểu ratio = None",
      "Syntax Error và Semantic Error",
      "Semantic Error - vì không xử lý đúng yêu cầu",
      "Syntax Error - vì thiếu else"
    ],
    "correctIndex": 0,
    "explanation": "Đoạn mã hoàn toàn hợp lệ về cú pháp (không có Syntax Error), nhưng khi chạy với `b = 0`, nhánh `if b != 0:` bị bỏ qua nên biến cục bộ `ratio` chưa được gán giá trị. Tới dòng `return ratio`, Python ném `UnboundLocalError` ngay lúc chạy → **Runtime Error - vì biến chưa được khởi tạo**."
  },
  {
    "id": 19,
    "section": "Xử lý File (File I/O)",
    "title": "Đọc danh sách dòng bằng readlines() và xóa ký tự trắng với strip()",
    "prompt": "Giả sử file `data.txt` có đúng 3 dòng `A`, `B`, `C` (mỗi dòng kết thúc bằng `\\n`). Kết quả in ra khi chạy đoạn mã sau là gì?",
    "code": "# Nội dung data.txt:\n# A\n# B\n# C\n\nwith open(\"data.txt\", \"r\") as f:\n    lines = f.readlines()\n\nprint(len(lines))\nprint(lines[1].strip())",
    "options": [
      "4\nB",
      "3\nB",
      "3\nA",
      "2\nB"
    ],
    "correctIndex": 1,
    "explanation": "`f.readlines()` trả về danh sách gồm 3 chuỗi `['A\\n', 'B\\n', 'C\\n']`. Do đó `len(lines)` in ra `3`, còn `lines[1].strip()` lấy phần tử chỉ số `1` (`'B\\n'`) và cắt bỏ `\\n` in ra `B`."
  },
  {
    "id": 20,
    "section": "Xử lý File & Lỗi Ngữ Nghĩa",
    "title": "Nhầm lẫn giữa f.read() và f.readlines() khi đếm dòng",
    "prompt": "Giả sử file `data.txt` có 3 dòng: `Python`, `AI`, `ML` (mỗi dòng kết thúc bằng `\\n`, tổng 13 ký tự). Hàm `count_lines` cần đếm số dòng trong file. Kết quả in ra là gì và có đúng yêu cầu không?",
    "code": "def count_lines(path):\n    f = open(path, \"r\")\n    lines = f.read()\n    return len(lines)\n\nprint(count_lines(\"data.txt\"))",
    "options": [
      "3 - đúng yêu cầu vì file có 3 dòng",
      "Syntax Error - vì thiếu close()",
      "13 - không đúng yêu cầu vì đang đếm số ký tự, không phải số dòng",
      "Runtime Error - vì read() không trả về danh sách dòng",
      "10 - không đúng yêu cầu vì tính cả ký tự xuống dòng"
    ],
    "correctIndex": 2,
    "explanation": "`f.read()` đọc toàn bộ nội dung file thành **một chuỗi ký tự duy nhất** (`\"Python\\nAI\\nML\\n\"` gồm `6 + 1 + 2 + 1 + 2 + 1 = 13` ký tự). Do đó `len(lines)` đếm số ký tự (`13`) chứ không phải số dòng (`3`) — đây là lỗi ngữ nghĩa (Semantic Error). Muốn đếm dòng phải dùng `f.readlines()`."
  }
];

window.CT_EXERCISES = [
  {
    "id": 1,
    "section": "Tư duy tính toán (CT)",
    "title": "Lựa chọn cấu trúc dữ liệu quản lý mã sinh viên và GPA",
    "prompt": "Một hệ thống quản lý sinh viên cần lưu mã sinh viên và điểm GPA tương ứng để tra cứu nhanh theo mã. Cấu trúc dữ liệu phù hợp nhất là?",
    "code": null,
    "options": [
      "Float",
      "List",
      "Tuple",
      "Dictionary"
    ],
    "correctIndex": 3,
    "explanation": "`Dictionary` lưu trữ theo cặp `key: value` (`mã_SV: GPA`), đảm bảo mỗi mã sinh viên là duy nhất và cho phép tra cứu/cập nhật điểm trung bình trong `O(1)`."
  },
  {
    "id": 2,
    "section": "Tư duy tính toán (CT)",
    "title": "Chọn cấu trúc điều khiển xử lý danh sách đơn hàng",
    "prompt": "Một ứng dụng cần xử lý lần lượt toàn bộ đơn hàng trong ngày. Cấu trúc điều khiển phù hợp nhất là?",
    "code": null,
    "options": [
      "return",
      "if",
      "input",
      "for loop"
    ],
    "correctIndex": 3,
    "explanation": "Vòng lặp `for` (`for loop`) là cấu trúc lặp xác định chuyên dùng để duyệt tuần tự qua từng phần tử trong một tập hợp (danh sách đơn hàng)."
  },
  {
    "id": 3,
    "section": "Tư duy tính toán (CT)",
    "title": "Khái niệm Phân rã bài toán (Decomposition)",
    "prompt": "Trong Computational Thinking, việc chia bài toán lớn phức tạp thành nhiều bài toán nhỏ dễ giải quyết hơn được gọi là gì?",
    "code": null,
    "options": [
      "Decomposition",
      "Abstraction",
      "Iteration",
      "Testing"
    ],
    "correctIndex": 0,
    "explanation": "**Decomposition (Phân rã)** là một trong 4 trụ cột của Tư duy tính toán, giúp tách một vấn đề lớn thành các phần nhỏ độc lập để dễ thiết kế, cài đặt và kiểm thử."
  },
  {
    "id": 4,
    "section": "Tư duy tính toán (CT)",
    "title": "Cấu trúc kiểm tra điều kiện đăng nhập mật khẩu",
    "prompt": "Một chương trình chỉ cho phép đăng nhập khi mật khẩu nhập vào khớp với dữ liệu lưu trữ. Khái niệm nào được sử dụng?",
    "code": null,
    "options": [
      "Loop",
      "Tuple",
      "Conditional Statement",
      "Casting"
    ],
    "correctIndex": 2,
    "explanation": "**Conditional Statement** (câu lệnh điều kiện `if / else`) dùng để kiểm tra tính đúng/sai của biểu thức khớp mật khẩu nhằm quyết định nhánh thực thi tiếp theo."
  },
  {
    "id": 5,
    "section": "Tư duy tính toán (CT)",
    "title": "Trừu tượng hóa (Abstraction) qua việc đóng gói hàm",
    "prompt": "Một lập trình viên nhận thấy nhiều đoạn mã giống nhau và tạo hàm để tái sử dụng mà chỉ cần quan tâm đầu vào - đầu ra. Đây là ví dụ rõ nhất của?",
    "code": null,
    "options": [
      "Input",
      "Dictionary",
      "Abstraction",
      "Output"
    ],
    "correctIndex": 2,
    "explanation": "**Abstraction (Trừu tượng hóa)** ẩn đi chi tiết cài đặt bên trong hàm và chỉ phơi bày giao diện sử dụng (tên hàm, tham số, giá trị trả về), giúp giảm độ phức tạp nhận thức."
  },
  {
    "id": 6,
    "section": "Tư duy tính toán (CT)",
    "title": "Nhận diện mẫu (Pattern Recognition) trong dữ liệu",
    "prompt": "Khi phân tích lịch sử mua hàng, kỹ sư nhận thấy doanh số áo khoác luôn tăng mạnh vào tháng 11–12 hằng năm để xây dựng quy tắc dự báo. Bước tư duy này là?",
    "code": null,
    "options": [
      "Decomposition",
      "Pattern Recognition",
      "Debugging",
      "Compilation"
    ],
    "correctIndex": 1,
    "explanation": "**Pattern Recognition (Nhận diện mẫu)** là việc phát hiện các quy luật, xu hướng hoặc điểm tương đồng lặp lại giữa các bài toán hoặc trong dữ liệu."
  },
  {
    "id": 7,
    "section": "Tư duy tính toán (CT)",
    "title": "Thiết kế thuật toán (Algorithm Design)",
    "prompt": "Một tập hợp hữu hạn các bước chỉ dẫn rõ ràng, có thứ tự xác định để chuyển đổi đầu vào thành đầu ra mong muốn được gọi là gì?",
    "code": null,
    "options": [
      "Exception (Ngoại lệ)",
      "Algorithm (Thuật toán)",
      "Variable (Biến)",
      "Syntax (Cú pháp)"
    ],
    "correctIndex": 1,
    "explanation": "**Algorithm (Thuật toán)** là dãy hữu hạn các bước rõ ràng, không mơ hồ và dừng sau hữu hạn bước để giải quyết một bài toán."
  },
  {
    "id": 8,
    "section": "Tư duy tính toán (CT)",
    "title": "Trừu tượng hóa khi thiết kế bản đồ tàu điện",
    "prompt": "Bản đồ tuyến tàu điện ngầm lược bỏ chi tiết cây cối, tòa nhà nhỏ và chỉ giữ lại tên trạm cùng các đường kết nối. Đây là ứng dụng của trụ cột nào?",
    "code": null,
    "options": [
      "Recursion",
      "Iteration",
      "Abstraction",
      "Type Casting"
    ],
    "correctIndex": 2,
    "explanation": "Lọc bỏ thông tin không liên quan và chỉ giữ lại các đặc trưng cốt lõi phục vụ mục tiêu tìm đường chính là **Abstraction (Trừu tượng hóa)**."
  },
  {
    "id": 9,
    "section": "Tư duy tính toán (CT)",
    "title": "Chọn cấu trúc lưu tọa độ địa lý cố định (vĩ độ, kinh độ)",
    "prompt": "Cần lưu cặp tọa độ `(vĩ_độ, kinh_độ)` của một trạm quan trắc cố định sao cho không bị vô tình sửa đổi trong quá trình chạy. Nên chọn kiểu nào?",
    "code": null,
    "options": [
      "Int",
      "List",
      "Set",
      "Tuple"
    ],
    "correctIndex": 3,
    "explanation": "`Tuple` có thứ tự cố định (vĩ độ trước, kinh độ sau), cho phép hai giá trị trùng nhau (khác với `Set`) và **bất biến (immutable)** nên chống sửa đổi ngoài ý muốn."
  },
  {
    "id": 10,
    "section": "Tư duy tính toán (CT)",
    "title": "Chọn cấu trúc lọc danh sách email không trùng lặp",
    "prompt": "Cần thu thập danh sách địa chỉ email khách hàng đăng ký nhận tin và tự động loại bỏ mọi email bị nhập trùng. Cấu trúc nào tối ưu nhất?",
    "code": null,
    "options": [
      "Float",
      "Set",
      "Tuple",
      "String"
    ],
    "correctIndex": 1,
    "explanation": "`Set` chỉ lưu các phần tử phân biệt (unique) và kiểm tra tồn tại trong `O(1)`, rất phù hợp để khử trùng lặp danh sách email."
  },
  {
    "id": 11,
    "section": "Tư duy tính toán (CT)",
    "title": "Khi nào ưu tiên vòng lặp while thay vì for?",
    "prompt": "Bài toán yêu cầu người dùng nhập lại mã PIN cho tới khi nhập đúng (chưa biết trước số lần nhập sai). Cấu trúc điều khiển phù hợp nhất là?",
    "code": null,
    "options": [
      "import",
      "while loop",
      "for i in range(10)",
      "class"
    ],
    "correctIndex": 1,
    "explanation": "`while loop` phù hợp nhất cho các vòng lặp **chưa biết trước số lần lặp**, chỉ dừng khi một điều kiện logic thay đổi."
  },
  {
    "id": 12,
    "section": "Tư duy tính toán (CT)",
    "title": "Tính dừng (Finiteness) của thuật toán",
    "prompt": "Một quy trình tính toán chạy mãi không bao giờ kết thúc trên đầu vào hợp lệ đã vi phạm tính chất cơ bản nào của thuật toán?",
    "code": null,
    "options": [
      "Tính đóng gói OOP",
      "Tính tổng quát",
      "Tính định dạng chuỗi",
      "Tính dừng (Finiteness)"
    ],
    "correctIndex": 3,
    "explanation": "Mọi thuật toán đúng đắn bắt buộc phải có **tính dừng (Finiteness)**: kết thúc sau một số hữu hạn bước thực thi."
  },
  {
    "id": 13,
    "section": "Tư duy tính toán (CT)",
    "title": "Ý nghĩa hình thoi trong lưu đồ thuật toán (Flowchart)",
    "prompt": "Trong sơ đồ khối (Flowchart) biểu diễn thuật toán, ký hiệu hình thoi (Diamond) dùng để biểu thị thao tác nào?",
    "code": null,
    "options": [
      "Kiểm tra điều kiện rẽ nhánh (Đúng / Sai)",
      "Bắt đầu / Kết thúc chương trình",
      "Khai báo thư viện",
      "Gán giá trị biến"
    ],
    "correctIndex": 0,
    "explanation": "Trong Flowchart chuẩn: hình bầu dục là Bắt đầu/Kết thúc, hình bình hành là Nhập/Xuất, hình chữ nhật là Xử lý/Gán, còn **hình thoi** là Kiểm tra điều kiện rẽ nhánh."
  },
  {
    "id": 14,
    "section": "Tư duy tính toán (CT)",
    "title": "Phân biệt Mã giả (Pseudocode) và Mã nguồn",
    "prompt": "Mục đích chính của việc viết Mã giả (Pseudocode) trước khi lập trình bằng Python là gì?",
    "code": null,
    "options": [
      "Trình bày rõ logic thuật toán bằng ngôn ngữ gần tự nhiên mà không bị phụ thuộc cú pháp chặt chẽ",
      "Để thay thế hoàn toàn việc kiểm thử chương trình",
      "Để trình thông dịch Python chạy nhanh gấp đôi",
      "Để mã hóa dữ liệu bảo mật"
    ],
    "correctIndex": 0,
    "explanation": "Pseudocode giúp tập trung thiết kế và kiểm tra luồng suy luận của thuật toán trước khi bận tâm tới chi tiết cú pháp cụ thể của ngôn ngữ lập trình."
  },
  {
    "id": 15,
    "section": "Tư duy tính toán (CT)",
    "title": "Áp dụng Decomposition cho ứng dụng đặt đồ ăn",
    "prompt": "Chia hệ thống đặt đồ ăn thành 4 mô-đun độc lập: Đăng nhập, Chọn món, Thanh toán và Theo dõi giao hàng là bước nào trong Tư duy tính toán?",
    "code": null,
    "options": [
      "Type Conversion",
      "Decomposition",
      "Exception Handling",
      "Memoization"
    ],
    "correctIndex": 1,
    "explanation": "Tách hệ thống lớn thành các mô-đun chức năng nhỏ rõ ràng để phát triển từng phần chính là **Decomposition (Phân rã vấn đề)**."
  },
  {
    "id": 16,
    "section": "Toán tử & Kiểu dữ liệu",
    "title": "Sai số biểu diễn nhị phân của phép cộng số thực 0.1 + 0.2",
    "prompt": "Kết quả của đoạn mã sau trong Python là gì?",
    "code": "print(0.1 + 0.2 == 0.3)",
    "options": [
      "True",
      "False",
      "0.3",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Trong chuẩn IEEE 754, `0.1` và `0.2` là các phân số thập phân vô hạn tuần hoàn ở hệ nhị phân nên `0.1 + 0.2` ra `0.30000000000000004 != 0.3` → `False` (nên dùng `math.isclose(0.1 + 0.2, 0.3)`)."
  },
  {
    "id": 17,
    "section": "Toán tử & Kiểu dữ liệu",
    "title": "Phép chia nguyên (//) và chia lấy dư (%) với số âm",
    "prompt": "Kết quả in ra của lệnh `print(-7 // 3, -7 % 3)` trong Python là gì?",
    "code": "print(-7 // 3, -7 % 3)",
    "options": [
      "-2 -1",
      "-3 2",
      "-2 2",
      "-3 -1"
    ],
    "correctIndex": 1,
    "explanation": "Phép `//` làm tròn xuống về âm vô cực (floor division): `-7 / 3 = -2.333...` làm tròn xuống thành `-3`. Và luôn thỏa `(-3) * 3 + 2 = -7`, nên `-7 % 3` cùng dấu với số chia `3` và bằng `2`."
  },
  {
    "id": 18,
    "section": "Toán tử & Kiểu dữ liệu",
    "title": "Thứ tự ưu tiên toán tử số học và so sánh",
    "prompt": "Giá trị của biến `ans` sau khi chạy dòng lệnh dưới đây là gì?",
    "code": "ans = 4 + 6 // 4 * 2 == 6 and not (3 ** 2 < 9)\nprint(ans)",
    "options": [
      "False",
      "SyntaxError",
      "6",
      "True"
    ],
    "correctIndex": 3,
    "explanation": "• Vế trái: `6 // 4 = 1` → `1 * 2 = 2` → `4 + 2 = 6` → `6 == 6` là `True`.\n• Vế phải: `3 ** 2 = 9`, `9 < 9` là `False`, `not False` là `True`.\n• `True and True` → `True`."
  },
  {
    "id": 19,
    "section": "Toán tử & Kiểu dữ liệu",
    "title": "Dấu gạch dưới phân tách hàng nghìn trong số nguyên (1_000)",
    "prompt": "Kết quả khi thực thi đoạn mã sau là gì?",
    "code": "a = 1_500\nb = 500\nprint(a + b, type(a).__name__)",
    "options": [
      "1_500500 str",
      "2000 int",
      "SyntaxError",
      "2000 str"
    ],
    "correctIndex": 1,
    "explanation": "Từ Python 3.6, dấu `_` được phép đặt giữa các chữ số như `1_500` để dễ đọc mà hoàn toàn không ảnh hưởng giá trị; `a` vẫn là số nguyên `int` có giá trị `1500`."
  },
  {
    "id": 20,
    "section": "Toán tử & Kiểu dữ liệu",
    "title": "Giá trị trả về thực sự của toán tử ngắn mạch or / and",
    "prompt": "Đoạn mã sau in ra giá trị gì?",
    "code": "name = \"\" or \"Khách\"\nscore = 0 and 100\nprint(name, score)",
    "options": [
      " 0",
      "Khách 0",
      "Khách 100",
      "True False"
    ],
    "correctIndex": 1,
    "explanation": "• `x or y` trả về `x` nếu `x` là truthy, ngược lại trả về `y` (`\"\"` là falsy nên trả về `\"Khách\"`).\n• `x and y` trả về `x` ngay khi `x` là falsy (`0` là falsy nên trả về `0`)."
  },
  {
    "id": 21,
    "section": "Toán tử & Kiểu dữ liệu",
    "title": "Kiểu dữ liệu trả về của hàm input()",
    "prompt": "Nếu người dùng gõ số `25` rồi nhấn Enter vào hàm `x = input()`, thì `type(x)` là kiểu dữ liệu nào?",
    "code": "x = input()  # Người dùng nhập: 25",
    "options": [
      "<class 'str'>",
      "<class 'float'>",
      "<class 'bool'>",
      "<class 'int'>"
    ],
    "correctIndex": 0,
    "explanation": "Hàm `input()` trong Python 3 **luôn luôn** trả về chuỗi ký tự `str` (`'25'`), muốn tính toán số học phải ép kiểu bằng `int(x)` hoặc `float(x)`."
  },
  {
    "id": 22,
    "section": "Toán tử & Kiểu dữ liệu",
    "title": "Sự khác nhau giữa phép chia / và // với số chia hết",
    "prompt": "Kết quả in ra của lệnh `print(8 / 2, 8 // 2)` là gì?",
    "code": "print(8 / 2, 8 // 2)",
    "options": [
      "4 4",
      "4.0 4",
      "4.0 4.0",
      "4 4.0"
    ],
    "correctIndex": 1,
    "explanation": "Toán tử `/` trong Python 3 luôn thực hiện chia thực và trả về `float` (`4.0`) kể cả khi chia hết; còn `//` với hai toán hạng `int` trả về `int` (`4`)."
  },
  {
    "id": 23,
    "section": "Toán tử & Kiểu dữ liệu",
    "title": "Ép kiểu bool() đối với chuỗi chứa khoảng trắng",
    "prompt": "Kết quả của lệnh `print(bool(\"\"), bool(\" \"), bool(\"False\"))` là gì?",
    "code": "print(bool(\"\"), bool(\" \"), bool(\"False\"))",
    "options": [
      "False True False",
      "False True True",
      "False False True",
      "False False False"
    ],
    "correctIndex": 1,
    "explanation": "Với kiểu chuỗi `str`, **chỉ duy nhất chuỗi rỗng** `\"\"` (độ dài 0) mới là `False`. Mọi chuỗi có ít nhất 1 ký tự — kể cả khoảng trắng `\" \"` hay chữ `\"False\"` — đều là `True`."
  },
  {
    "id": 24,
    "section": "Toán tử & Kiểu dữ liệu",
    "title": "Làm tròn số chẵn gần nhất (Round half to even)",
    "prompt": "Trong Python 3, kết quả của `print(round(2.5), round(3.5))` là gì?",
    "code": "print(round(2.5), round(3.5))",
    "options": [
      "2 3",
      "3 4",
      "2 4",
      "3 3"
    ],
    "correctIndex": 2,
    "explanation": "Python 3 áp dụng quy tắc **Banker's Rounding** (làm tròn về số nguyên **chẵn** gần nhất khi phần thập phân đúng bằng `.5`): `2.5` về `2`, còn `3.5` về `4`."
  },
  {
    "id": 25,
    "section": "Toán tử & Kiểu dữ liệu",
    "title": "Định dạng làm tròn chữ số thập phân trong f-string",
    "prompt": "Kết quả hiển thị của đoạn mã sau là gì?",
    "code": "val = 12.3\nprint(f\"{val:.2f}\")",
    "options": [
      "12.30",
      "12.3",
      "12.300",
      "12"
    ],
    "correctIndex": 0,
    "explanation": "Đặc tả `:.2f` luôn hiển thị cố định **2 chữ số sau dấu chấm thập phân**, tự động điền thêm số `0` vào cuối nếu thiếu → `12.30`."
  },
  {
    "id": 26,
    "section": "Toán tử & Kiểu dữ liệu",
    "title": "Ép kiểu int() từ số thực âm",
    "prompt": "Kết quả của `print(int(-3.9), -39 // 10)` là gì?",
    "code": "print(int(-3.9), -39 // 10)",
    "options": [
      "-3 -3",
      "-4 -4",
      "-3 -4",
      "-4 -3"
    ],
    "correctIndex": 2,
    "explanation": "`int(-3.9)` cắt bỏ phần thập phân về phía số `0` (truncate toward zero) nên ra `-3`; trong khi `-39 // 10` làm tròn xuống về âm vô cực (floor) nên ra `-4`."
  },
  {
    "id": 27,
    "section": "Toán tử & Kiểu dữ liệu",
    "title": "Lũy thừa với số mũ âm và thứ tự dấu trừ đơn ngôi",
    "prompt": "Kết quả của lệnh `print(-2 ** 2, (-2) ** 2)` là gì?",
    "code": "print(-2 ** 2, (-2) ** 2)",
    "options": [
      "4 4",
      "-4 4",
      "4 -4",
      "-4 -4"
    ],
    "correctIndex": 1,
    "explanation": "Toán tử lũy thừa `**` có độ ưu tiên **cao hơn** dấu âm đơn ngôi `-`: `-2 ** 2` được tính là `-(2 ** 2) = -4`, còn `(-2) ** 2` là `(-2) * (-2) = 4`."
  },
  {
    "id": 28,
    "section": "Rẽ nhánh & Vòng lặp",
    "title": "Thứ tự kiểm tra các nhánh if - elif - else",
    "prompt": "Đoạn mã phân loại điểm dưới đây in ra kết quả gì?",
    "code": "score = 8.5\nif score >= 5.0:\n    grade = 'C'\nelif score >= 7.0:\n    grade = 'B'\nelif score >= 8.5:\n    grade = 'A'\nelse:\n    grade = 'F'\nprint(grade)",
    "options": [
      "A",
      "F",
      "C",
      "B"
    ],
    "correctIndex": 2,
    "explanation": "Cấu trúc `if-elif-else` dừng lại ngay tại nhánh **đầu tiên** có điều kiện đúng. Vì `8.5 >= 5.0` đúng ngay ở dòng `if` đầu tiên nên `grade = 'C'` và các nhánh `elif` bên dưới bị bỏ qua hoàn toàn!"
  },
  {
    "id": 29,
    "section": "Rẽ nhánh & Vòng lặp",
    "title": "Tính cước phí bậc thang (Progressive Pricing)",
    "prompt": "Hàm tính tiền điện bậc thang sau trả về bao nhiêu khi gọi `bill(12)`?",
    "code": "def bill(kwh):\n    if kwh <= 10:\n        return kwh * 2\n    else:\n        return 10 * 2 + (kwh - 10) * 3\n\nprint(bill(12))",
    "options": [
      "24",
      "30",
      "26",
      "36"
    ],
    "correctIndex": 2,
    "explanation": "Với `kwh = 12 > 10`: 10 số đầu giá 2 (`10 * 2 = 20`), 2 số vượt mức giá 3 (`2 * 3 = 6`). Tổng tiền là `20 + 6 = 26`."
  },
  {
    "id": 30,
    "section": "Rẽ nhánh & Vòng lặp",
    "title": "Số lần thực thi thân vòng lặp với range(start, stop, step)",
    "prompt": "Đoạn mã dưới đây in ra bao nhiêu số?",
    "code": "for k in range(10, 2, -3):\n    print(k, end=' ')",
    "options": [
      "4 số (10 7 4 1)",
      "3 số (10 7 4)",
      "2 số (10 7)",
      "0 số (không in gì)"
    ],
    "correctIndex": 1,
    "explanation": "`range(10, 2, -3)` bắt đầu từ `10`, giảm mỗi bước `3` miễn là còn `> 2`: sinh ra `10`, `7`, `4` (tổng 3 số; bước tiếp theo là `1 <= 2` nên dừng)."
  },
  {
    "id": 31,
    "section": "Rẽ nhánh & Vòng lặp",
    "title": "Sự khác biệt giữa break và continue trong vòng lặp",
    "prompt": "Kết quả in ra của đoạn mã sau là gì?",
    "code": "total = 0\nfor x in [2, 5, -1, 4, 10]:\n    if x < 0:\n        break\n    total += x\nprint(total)",
    "options": [
      "7",
      "11",
      "21",
      "20"
    ],
    "correctIndex": 0,
    "explanation": "Duyệt `x = 2` (`total = 2`), `x = 5` (`total = 7`). Tới `x = -1 < 0`, lệnh `break` **thoát hẳn** vòng lặp ngay lập tức nên `4` và `10` không được cộng. Kết quả là `7`."
  },
  {
    "id": 32,
    "section": "Rẽ nhánh & Vòng lặp",
    "title": "Vòng lặp while chia nguyên cho 10",
    "prompt": "Đoạn mã sau in ra giá trị gì?",
    "code": "n = 4059\ncnt = 0\nwhile n > 0:\n    cnt += 1\n    n //= 10\nprint(cnt)",
    "options": [
      "4",
      "18",
      "0",
      "3"
    ],
    "correctIndex": 0,
    "explanation": "Mỗi bước `n //= 10` loại bỏ chữ số cuối cùng (`4059 → 405 → 40 → 4 → 0`), biến `cnt` đếm số chữ số của số nguyên dương `n`, kết quả bằng `4`."
  },
  {
    "id": 33,
    "section": "Rẽ nhánh & Vòng lặp",
    "title": "Vòng lặp range() có bước nhảy trái chiều điều kiện dừng",
    "prompt": "Đoạn mã sau in ra gì?",
    "code": "s = 0\nfor i in range(5, 1):\n    s += i\nprint(s)",
    "options": [
      "ValueError",
      "15",
      "14",
      "0"
    ],
    "correctIndex": 3,
    "explanation": "`range(5, 1)` mặc định có `step = +1`. Vì `start = 5 >= stop = 1` nên `range(5, 1)` rỗng (không chạy lượt nào, cũng không báo lỗi), `s` giữ nguyên bằng `0`."
  },
  {
    "id": 34,
    "section": "Rẽ nhánh & Vòng lặp",
    "title": "Biểu thức điều kiện rút gọn (Ternary Conditional Expression)",
    "prompt": "Giá trị của `label` trong đoạn mã sau là gì?",
    "code": "temp = 37.8\nlabel = \"Sốt\" if temp >= 37.5 else \"Bình thường\"\nprint(label)",
    "options": [
      "True",
      "Sốt",
      "Bình thường",
      "SyntaxError"
    ],
    "correctIndex": 1,
    "explanation": "Cú pháp toán tử ba ngôi `A if điều_kiện else B` trả về `A` nếu điều kiện đúng. Vì `37.8 >= 37.5` là `True`, `label` nhận `\"Sốt\"`."
  },
  {
    "id": 35,
    "section": "Rẽ nhánh & Vòng lặp",
    "title": "Đếm số cặp thỏa mãn điều kiện trong hai vòng lặp lồng nhau",
    "prompt": "Kết quả in ra của đoạn mã dưới đây là bao nhiêu?",
    "code": "count = 0\nfor i in range(1, 4):\n    for j in range(i + 1, 5):\n        count += 1\nprint(count)",
    "options": [
      "4",
      "12",
      "9",
      "6"
    ],
    "correctIndex": 3,
    "explanation": "Đoạn mã liệt kê các cặp `(i, j)` sao cho `1 <= i < j <= 4`:\n• `i=1`: `j=2, 3, 4` (3 cặp)\n• `i=2`: `j=3, 4` (2 cặp)\n• `i=3`: `j=4` (1 cặp)\nTổng cộng `3 + 2 + 1 = 6`."
  },
  {
    "id": 36,
    "section": "Rẽ nhánh & Vòng lặp",
    "title": "Duyệt chỉ số và giá trị đồng thời bằng hàm enumerate()",
    "prompt": "Kết quả của đoạn mã sau là gì?",
    "code": "items = ['x', 'y', 'z']\nres = []\nfor idx, val in enumerate(items, start=1):\n    res.append(f\"{idx}{val}\")\nprint(\"-\".join(res))",
    "options": [
      "0x-1y-2z",
      "1x-2y-3z",
      "1-2-3",
      "x1-y2-z3"
    ],
    "correctIndex": 1,
    "explanation": "`enumerate(items, start=1)` đánh số thứ tự bắt đầu từ `1`, sinh ra `(1, 'x')`, `(2, 'y')`, `(3, 'z')`. Ghép bằng `\"-\".join(...)` thu được `'1x-2y-3z'`."
  },
  {
    "id": 37,
    "section": "Rẽ nhánh & Vòng lặp",
    "title": "Lỗi quên cập nhật biến điều kiện trong vòng lặp while",
    "prompt": "Điều gì xảy ra khi thực thi đoạn mã sau?",
    "code": "k = 1\nwhile k < 5:\n    if k % 2 == 0:\n        k += 1",
    "options": [
      "Vòng lặp vô hạn (Infinite Loop) vì k giữ mãi bằng 1",
      "Báo lỗi SyntaxError",
      "Kết thúc sau 4 vòng với k = 5",
      "Kết thúc ngay sau 1 vòng với k = 5"
    ],
    "correctIndex": 0,
    "explanation": "Ban đầu `k = 1` là số lẻ nên `k % 2 == 0` sai, `k += 1` không bao giờ được chạy. Biến `k` kẹt mãi ở giá trị `1 < 5` gây **vòng lặp vô hạn**."
  },
  {
    "id": 38,
    "section": "Rẽ nhánh & Vòng lặp",
    "title": "Tìm giá trị lớn nhất bằng biến tích lũy",
    "prompt": "Với danh sách toàn số âm `nums = [-12, -5, -20, -8]`, cách khởi tạo biến `best` nào dưới đây cho kết quả tìm số lớn nhất **ĐÚNG**?",
    "code": "nums = [-12, -5, -20, -8]\n# Khởi tạo best ở đây\nfor x in nums:\n    if x > best:\n        best = x",
    "options": [
      "best = 0",
      "best = len(nums)",
      "best = nums[0]",
      "best = 100"
    ],
    "correctIndex": 2,
    "explanation": "Nếu khởi tạo `best = 0` trên mảng toàn số âm, không phần tử nào lớn hơn `0` nên kết quả ra sai (`0` thay vì `-5`). Khởi tạo chuẩn là lấy phần tử đầu tiên `best = nums[0]` (hoặc `float('-inf')`)."
  },
  {
    "id": 39,
    "section": "Rẽ nhánh & Vòng lặp",
    "title": "Kiểm tra năm nhuận trong câu lệnh điều kiện",
    "prompt": "Biểu thức điều kiện chuẩn để kiểm tra năm `y` là năm nhuận Dương lịch trong Python là gì?",
    "code": null,
    "options": [
      "(y % 400 == 0) or (y % 4 == 0 and y % 100 != 0)",
      "(y % 4 == 0) or (y % 100 == 0)",
      "(y % 4 == 0) and (y % 400 == 0)",
      "y % 4 == 0"
    ],
    "correctIndex": 0,
    "explanation": "Năm nhuận là năm chia hết cho `400`, hoặc chia hết cho `4` nhưng **không** chia hết cho `100` (ví dụ `2000` nhuận, `1900` không nhuận, `2024` nhuận)."
  },
  {
    "id": 40,
    "section": "Rẽ nhánh & Vòng lặp",
    "title": "Tham số end và sep của hàm print()",
    "prompt": "Kết quả hiển thị của đoạn mã sau là gì?",
    "code": "print(\"UET\", \"VNU\", sep=\"-\", end=\"!\")\nprint(\"2026\")",
    "options": [
      "UET VNU!\\n2026",
      "UET!VNU-2026",
      "UET-VNU!2026",
      "UET-VNU-2026!"
    ],
    "correctIndex": 2,
    "explanation": "`sep=\"-\"` nối các đối số trong lần `print` đầu bằng dấu `-` (`UET-VNU`), còn `end=\"!\"` thay ký tự xuống dòng cuối bằng dấu `!` nên chữ `2026` ở lệnh tiếp theo in nối liền ngay sau đó → `UET-VNU!2026`."
  },
  {
    "id": 41,
    "section": "Hàm & Phạm vi biến",
    "title": "Hàm không có lệnh return trả về giá trị gì?",
    "prompt": "Kết quả in ra của đoạn mã sau là gì?",
    "code": "def greet(name):\n    msg = f\"Xin chào {name}\"\n\nres = greet(\"An\")\nprint(res)",
    "options": [
      "None",
      "Chuỗi rỗng \"\"",
      "NameError",
      "Xin chào An"
    ],
    "correctIndex": 0,
    "explanation": "Mọi hàm trong Python nếu kết thúc mà không gặp lệnh `return <giá_trị>` sẽ mặc định trả về đối tượng `None`."
  },
  {
    "id": 42,
    "section": "Hàm & Phạm vi biến",
    "title": "Quy tắc đặt đối số vị trí và đối số từ khóa khi gọi hàm",
    "prompt": "Cho hàm `def calc(a, b, c): return a + b - c`. Lời gọi hàm nào sau đây gây lỗi **SyntaxError**?",
    "code": "def calc(a, b, c):\n    return a + b - c",
    "options": [
      "calc(a=1, 2, 3)",
      "calc(c=3, a=1, b=2)",
      "calc(1, 2, c=3)",
      "calc(1, c=3, b=2)"
    ],
    "correctIndex": 0,
    "explanation": "Trong Python, đối số vị trí (positional argument) **không được phép** đứng sau đối số từ khóa (keyword argument). `calc(a=1, 2, 3)` vi phạm quy tắc này và báo `SyntaxError: positional argument follows keyword argument`."
  },
  {
    "id": 43,
    "section": "Hàm & Phạm vi biến",
    "title": "Trả về nhiều giá trị cùng lúc từ hàm",
    "prompt": "Kiểu dữ liệu của biến `ans` trong đoạn mã sau là gì?",
    "code": "def min_max(nums):\n    return min(nums), max(nums)\n\nans = min_max([4, 1, 9, 2])\nprint(type(ans).__name__, ans)",
    "options": [
      "int 1",
      "set {1, 9}",
      "list [1, 9]",
      "tuple (1, 9)"
    ],
    "correctIndex": 3,
    "explanation": "Khi viết `return x, y` phân tách bởi dấu phẩy, Python tự động đóng gói các giá trị trả về thành một **tuple** `(1, 9)`."
  },
  {
    "id": 44,
    "section": "Hàm & Phạm vi biến",
    "title": "Phạm vi biến cục bộ (Local) không làm đổi biến toàn cục kiểu bất biến",
    "prompt": "Kết quả in ra của đoạn mã sau là gì?",
    "code": "x = 50\ndef update(x):\n    x = x + 10\n    return x\n\nupdate(x)\nprint(x)",
    "options": [
      "10",
      "UnboundLocalError",
      "60",
      "50"
    ],
    "correctIndex": 3,
    "explanation": "Tham số `x` bên trong hàm `update` là biến cục bộ riêng. Phép gán `x = x + 10` chỉ trỏ biến cục bộ sang số `60`, còn biến toàn cục `x` ở ngoài (và giá trị trả về của `update(x)` không được gán lại) vẫn giữ nguyên `50`."
  },
  {
    "id": 45,
    "section": "Hàm & Phạm vi biến",
    "title": "Truyền đối tượng khả biến (List) vào hàm và gọi .append()",
    "prompt": "Kết quả của đoạn mã sau là gì?",
    "code": "def add_item(arr):\n    arr.append(99)\n\nnums = [1, 2]\nadd_item(nums)\nprint(nums)",
    "options": [
      "[1, 2, 99]",
      "[1, 2]",
      "[99]",
      "None"
    ],
    "correctIndex": 0,
    "explanation": "`arr` và `nums` cùng tham chiếu tới một đối tượng `list` trong bộ nhớ. Thao tác `arr.append(99)` thay đổi trực tiếp nội dung bên trong list đó (in-place mutation), nên `nums` trở thành `[1, 2, 99]`."
  },
  {
    "id": 46,
    "section": "Hàm & Phạm vi biến",
    "title": "Gán lại tham số List bên trong hàm (Rebinding vs Mutation)",
    "prompt": "So sánh với `.append()`, đoạn mã gán lại `arr = ...` dưới đây in ra gì?",
    "code": "def reset_list(arr):\n    arr = [0, 0]\n\nnums = [1, 2]\nreset_list(nums)\nprint(nums)",
    "options": [
      "[1, 2]",
      "[0, 0]",
      "Error",
      "[1, 2, 0, 0]"
    ],
    "correctIndex": 0,
    "explanation": "`arr = [0, 0]` chỉ làm biến cục bộ `arr` trỏ sang một list mới `[0, 0]`, hoàn toàn **không sửa đổi** list cũ mà `nums` đang trỏ tới. Vì vậy `nums` vẫn là `[1, 2]`."
  },
  {
    "id": 47,
    "section": "Hàm & Phạm vi biến",
    "title": "Sử dụng từ khóa global để cập nhật biến toàn cục",
    "prompt": "Kết quả hiển thị của đoạn mã sau là gì?",
    "code": "counter = 1\ndef step():\n    global counter\n    counter *= 3\n\nstep()\nstep()\nprint(counter)",
    "options": [
      "UnboundLocalError",
      "9",
      "3",
      "1"
    ],
    "correctIndex": 1,
    "explanation": "Khai báo `global counter` cho phép hàm `step()` sửa trực tiếp biến `counter` ở phạm vi module. Gọi 2 lần: `1 * 3 = 3`, sau đó `3 * 3 = 9`."
  },
  {
    "id": 48,
    "section": "Hàm & Phạm vi biến",
    "title": "Hàm bậc cao nhận hàm khác làm đối số (Higher-Order Function)",
    "prompt": "Đoạn mã sau in ra giá trị bao nhiêu?",
    "code": "def apply_twice(fn, val):\n    return fn(fn(val))\n\nprint(apply_twice(lambda x: x * 2 + 1, 3))",
    "options": [
      "9",
      "15",
      "7",
      "14"
    ],
    "correctIndex": 1,
    "explanation": "Lần gọi trong: `fn(3) = 3 * 2 + 1 = 7`. Lần gọi ngoài: `fn(7) = 7 * 2 + 1 = 15`."
  },
  {
    "id": 49,
    "section": "Hàm & Phạm vi biến",
    "title": "Lệnh return kết thúc hàm ngay lập tức",
    "prompt": "Kết quả của lời gọi `check([1, 4, 7, 8])` là gì?",
    "code": "def check(nums):\n    for x in nums:\n        if x % 2 == 0:\n            return True\n        else:\n            return False\n\nprint(check([1, 4, 7, 8]))",
    "options": [
      "True (vì danh sách có chứa số chẵn 4 và 8)",
      "SyntaxError",
      "False (do return nằm ngay trong vòng đầu tiên với x = 1)",
      "None"
    ],
    "correctIndex": 2,
    "explanation": "Lỗi logic rất phổ biến: đặt `else: return False` ngay bên trong vòng `for` khiến hàm kiểm tra phần tử đầu tiên `x = 1` (lẻ) và **thoát khỏi hàm ngay lập tức** với `False`, chưa kịp xét đến `4`!"
  },
  {
    "id": 50,
    "section": "Hàm & Phạm vi biến",
    "title": "Thứ tự khai báo tham số có giá trị mặc định",
    "prompt": "Định nghĩa hàm nào sau đây hợp lệ về mặt cú pháp trong Python?",
    "code": null,
    "options": [
      "def f(a=1, b, c=3):",
      "def f(a, b=2, c=3):",
      "def f(a=1, b=2, c):",
      "def f(a=1, b):"
    ],
    "correctIndex": 1,
    "explanation": "Tham số không có giá trị mặc định (required parameter) bắt buộc phải đứng **trước** các tham số có giá trị mặc định. Chỉ có `def f(a, b=2, c=3):` tuân thủ đúng quy tắc này."
  },
  {
    "id": 51,
    "section": "Hàm & Phạm vi biến",
    "title": "Chuỗi tài liệu hàm Docstring (__doc__)",
    "prompt": "Cách viết chuỗi mô tả tài liệu chuẩn (docstring) cho hàm trong Python là đặt nó ở đâu?",
    "code": null,
    "options": [
      "Đặt bên ngoài file riêng bắt buộc đuôi .doc",
      "Chuỗi đặt ở dòng lệnh đầu tiên ngay bên dưới tiêu đề def của hàm",
      "Truyền làm tham số cuối cùng của hàm",
      "Dấu # đặt sau câu lệnh return cuối hàm"
    ],
    "correctIndex": 1,
    "explanation": "Docstring là một string literal (thường dùng `\"\"\"...\"\"\"`) đặt ngay dòng đầu tiên trong thân hàm/lớp/module, được lưu tự động vào thuộc tính `func.__doc__` và hiển thị qua `help(func)`."
  },
  {
    "id": 52,
    "section": "Hàm & Phạm vi biến",
    "title": "Giải nén danh sách làm đối số khi gọi hàm (*args unpacking)",
    "prompt": "Kết quả của đoạn mã sau là gì?",
    "code": "def area(w, h):\n    return w * h\n\nsize = [6, 4]\nprint(area(*size))",
    "options": [
      "24",
      "[6, 4, 6, 4]",
      "10",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "Toán tử `*size` khi gọi hàm giải nén các phần tử của danh sách `[6, 4]` thành hai đối số vị trí `area(6, 4)` → `6 * 4 = 24`."
  },
  {
    "id": 53,
    "section": "Cấu trúc dữ liệu",
    "title": "Tính bất biến (Immutability) của kiểu chuỗi (str)",
    "prompt": "Điều gì xảy ra khi chạy đoạn mã sau?",
    "code": "s = \"python\"\ns[0] = \"P\"\nprint(s)",
    "options": [
      "In ra Python",
      "TypeError vì chuỗi trong Python là bất biến (immutable)",
      "IndexError",
      "In ra python"
    ],
    "correctIndex": 1,
    "explanation": "Chuỗi (`str`) không cho phép gán lại từng ký tự theo chỉ số (`TypeError: 'str' object does not support item assignment`). Muốn đổi phải tạo chuỗi mới như `\"P\" + s[1:]`."
  },
  {
    "id": 54,
    "section": "Cấu trúc dữ liệu",
    "title": "Tách chuỗi với .split() và ghép chuỗi với .join()",
    "prompt": "Kết quả của đoạn mã dưới đây là gì?",
    "code": "text = \"  uet   vnu  ha noi \"\nwords = text.split()\nprint(\"/\".join(words))",
    "options": [
      "uet vnu ha noi",
      "//uet///vnu//ha/noi/",
      "Error",
      "uet/vnu/ha/noi"
    ],
    "correctIndex": 3,
    "explanation": "Gọi `text.split()` **không truyền đối số** sẽ tự động cắt bỏ khoảng trắng hai đầu và gộp mọi dãy khoảng trắng liên tiếp làm một điểm tách → `['uet', 'vnu', 'ha', 'noi']`, sau đó nối lại bằng `'/'`."
  },
  {
    "id": 55,
    "section": "Cấu trúc dữ liệu",
    "title": "Đảo ngược danh sách bằng Slicing [::-1]",
    "prompt": "Kết quả của biểu thức `nums[1:4][::-1]` với `nums = [10, 20, 30, 40, 50]` là gì?",
    "code": "nums = [10, 20, 30, 40, 50]\nprint(nums[1:4][::-1])",
    "options": [
      "[40, 30, 20]",
      "[40, 30, 20, 10]",
      "[50, 40, 30]",
      "[20, 30, 40]"
    ],
    "correctIndex": 0,
    "explanation": "`nums[1:4]` lấy các phần tử chỉ số `1, 2, 3` là `[20, 30, 40]`, tiếp tục áp dụng `[::-1]` đảo ngược thứ tự thành `[40, 30, 20]`."
  },
  {
    "id": 56,
    "section": "Cấu trúc dữ liệu",
    "title": "Sự khác nhau giữa list.append() và list.extend()",
    "prompt": "Kết quả của `len(a)` và `len(b)` sau khi chạy đoạn mã dưới đây là gì?",
    "code": "a = [1, 2]\na.append([3, 4])\n\nb = [1, 2]\nb.extend([3, 4])\n\nprint(len(a), len(b))",
    "options": [
      "4 4",
      "3 3",
      "3 4",
      "4 3"
    ],
    "correctIndex": 2,
    "explanation": "• `a.append([3, 4])` coi cả danh sách `[3, 4]` là **1 phần tử con** → `a = [1, 2, [3, 4]]` (`len(a) == 3`).\n• `b.extend([3, 4])` nối từng phần tử rời vào cuối → `b = [1, 2, 3, 4]` (`len(b) == 4`)."
  },
  {
    "id": 57,
    "section": "Cấu trúc dữ liệu",
    "title": "Giá trị trả về của phương thức list.sort() so với hàm sorted()",
    "prompt": "Đoạn mã sau in ra giá trị gì?",
    "code": "arr = [3, 1, 2]\nres = arr.sort()\nprint(res, arr)",
    "options": [
      "[1, 2, 3] [1, 2, 3]",
      "None [1, 2, 3]",
      "Error",
      "[1, 2, 3] [3, 1, 2]"
    ],
    "correctIndex": 1,
    "explanation": "Phương thức `arr.sort()` sắp xếp trực tiếp tại chỗ (in-place) làm `arr` thành `[1, 2, 3]` và trả về `None` để nhắc lập trình viên rằng không có list mới nào được tạo ra!"
  },
  {
    "id": 58,
    "section": "Cấu trúc dữ liệu",
    "title": "Cú pháp tạo Tuple có đúng 1 phần tử",
    "prompt": "Trong các khai báo sau, khai báo nào tạo ra biến `t` có kiểu dữ liệu là `tuple`?",
    "code": null,
    "options": [
      "t = (5)",
      "t = [5]",
      "t = (5,)",
      "t = {5}"
    ],
    "correctIndex": 2,
    "explanation": "`t = (5)` chỉ là số nguyên `5` đặt trong ngoặc toán học (`type` là `int`). Để tạo tuple 1 phần tử bắt buộc phải có **dấu phẩy** ở sau: `t = (5,)`."
  },
  {
    "id": 59,
    "section": "Cấu trúc dữ liệu",
    "title": "Phép toán tập hợp: Giao (&), Hợp (|) và Hiệu (-)",
    "prompt": "Cho hai tập hợp `A = {1, 2, 3, 4}` và `B = {3, 4, 5}`. Kết quả của `A - B` và `A & B` lần lượt là gì?",
    "code": "A = {1, 2, 3, 4}\nB = {3, 4, 5}\nprint(A - B, A & B)",
    "options": [
      "{1, 2, 5} {3, 4}",
      "{1, 2} {3, 4}",
      "{1, 2} {1, 2, 3, 4, 5}",
      "{5} {1, 2}"
    ],
    "correctIndex": 1,
    "explanation": "`A - B` là hiệu tập hợp (thuộc `A` nhưng không thuộc `B` → `{1, 2}`), còn `A & B` là phần giao chung của cả hai tập hợp (`{3, 4}`)."
  },
  {
    "id": 60,
    "section": "Cấu trúc dữ liệu",
    "title": "Tạo tập hợp rỗng: {} so với set()",
    "prompt": "Khi khai báo `x = {}` và `y = set()`, kiểu của `x` và `y` lần lượt là gì?",
    "code": "x = {}\ny = set()\nprint(type(x).__name__, type(y).__name__)",
    "options": [
      "set set",
      "list set",
      "dict dict",
      "dict set"
    ],
    "correctIndex": 3,
    "explanation": "Cặp ngoặc nhọn rỗng `{}` trong Python mặc định tạo ra một **dictionary rỗng (`dict`)**. Muốn tạo tập hợp rỗng bắt buộc phải dùng `set()`."
  },
  {
    "id": 61,
    "section": "Cấu trúc dữ liệu",
    "title": "Truy xuất an toàn với dict.get(key, default)",
    "prompt": "Đếm tần suất ký tự bằng `dict.get()` như đoạn mã sau sẽ in ra gì?",
    "code": "freq = {}\nfor ch in \"banana\":\n    freq[ch] = freq.get(ch, 0) + 1\nprint(freq['a'], freq.get('z', 0))",
    "options": [
      "2 0",
      "3 None",
      "3 0",
      "3 KeyError"
    ],
    "correctIndex": 2,
    "explanation": "Chữ `'a'` xuất hiện 3 lần trong `'banana'` nên `freq['a'] == 3`. Chữ `'z'` không tồn tại nhưng `freq.get('z', 0)` trả về giá trị mặc định `0` thay vì báo lỗi."
  },
  {
    "id": 62,
    "section": "Cấu trúc dữ liệu",
    "title": "Duyệt Dictionary mặc định duyệt qua thành phần nào?",
    "prompt": "Vòng lặp `for x in d:` với `d = {'a': 10, 'b': 20}` sẽ gán `x` lần lượt bằng gì?",
    "code": "d = {'a': 10, 'b': 20}\nfor x in d:\n    print(x, end=' ')",
    "options": [
      "a b",
      "('a', 10) ('b', 20)",
      "TypeError",
      "10 20"
    ],
    "correctIndex": 0,
    "explanation": "Duyệt trực tiếp `for x in d:` mặc định duyệt qua các **khóa (keys)** của dictionary (tương đương `d.keys()`). Muốn lấy giá trị dùng `d.values()`, lấy cả cặp dùng `d.items()`."
  },
  {
    "id": 63,
    "section": "Cấu trúc dữ liệu",
    "title": "Chỉ số âm (Negative Indexing) trên danh sách và chuỗi",
    "prompt": "Với `word = 'Computational'`, biểu thức `word[-3:]` trả về chuỗi nào?",
    "code": "word = 'Computational'\nprint(word[-3:])",
    "options": [
      "put",
      "na",
      "ial",
      "nal"
    ],
    "correctIndex": 3,
    "explanation": "Chỉ số `-3` là ký tự thứ 3 tính từ cuối lên (`'n'`), nên lát cắt `word[-3:]` lấy trọn 3 ký tự cuối cùng của chuỗi `'Computational'` là `'nal'`."
  },
  {
    "id": 64,
    "section": "Cấu trúc dữ liệu",
    "title": "List Comprehension kết hợp biến đổi và điều kiện lọc",
    "prompt": "Kết quả của đoạn mã sau là gì?",
    "code": "nums = [1, 2, 3, 4, 5]\nsquares = [x ** 2 for x in nums if x % 2 == 1]\nprint(squares)",
    "options": [
      "[1, 4, 9, 16, 25]",
      "[1, 9, 25]",
      "[1, 3, 5]",
      "[4, 16]"
    ],
    "correctIndex": 1,
    "explanation": "Điều kiện `if x % 2 == 1` lọc lấy các số lẻ `1, 3, 5`, sau đó tính bình phương `x ** 2` thu được `[1, 9, 25]`."
  },
  {
    "id": 65,
    "section": "Cấu trúc dữ liệu",
    "title": "Sao chép độc lập danh sách một chiều bằng lát cắt [:]",
    "prompt": "Kết quả in ra của đoạn mã sau là gì?",
    "code": "a = [10, 20, 30]\nb = a[:]\nb[0] = 99\nprint(a[0], b[0])",
    "options": [
      "99 99",
      "10 10",
      "Error",
      "10 99"
    ],
    "correctIndex": 3,
    "explanation": "`b = a[:]` (tương đương `a.copy()`) tạo ra một danh sách mới cấp 1 tách biệt với `a`. Gán `b[0] = 99` không làm thay đổi phần tử số nguyên `a[0]` (`10`)."
  },
  {
    "id": 66,
    "section": "Cấu trúc dữ liệu",
    "title": "Phương thức chuỗi .strip(), .lstrip(), .rstrip()",
    "prompt": "Kết quả của lệnh `print(\"---hello---\".strip(\"-\"))` là gì?",
    "code": "print(\"---hello---\".strip(\"-\"))",
    "options": [
      "hello---",
      "---hello",
      "hello",
      "-hello-"
    ],
    "correctIndex": 2,
    "explanation": "`.strip(\"-\")` xóa bỏ mọi ký tự `'-'` liên tiếp nằm ở cả hai đầu trái và phải của chuỗi, trả về `'hello'`."
  },
  {
    "id": 67,
    "section": "Đệ quy",
    "title": "Hai thành phần bắt buộc của một hàm đệ quy đúng",
    "prompt": "Một hàm đệ quy hợp lệ luôn cần có hai phần cốt lõi nào để tính đúng và dừng lại được?",
    "code": null,
    "options": [
      "Vòng lặp while và câu lệnh break",
      "Ít nhất hai tham số mặc định",
      "Biến toàn cục global và khối try-except",
      "Phần cơ sở (Base case) và Phần đệ quy (Recursive case) tiến dần về Base case"
    ],
    "correctIndex": 3,
    "explanation": "**Base case** xác định trường hợp đơn giản nhất trả về kết quả trực tiếp không gọi lại chính nó, còn **Recursive case** thu nhỏ kích thước bài toán tiến dần về Base case."
  },
  {
    "id": 68,
    "section": "Đệ quy",
    "title": "In các số theo thứ tự giảm dần khi print đặt trước lời gọi đệ quy",
    "prompt": "Khác với đặt `print` sau lời gọi đệ quy, đoạn mã dưới đây hiển thị gì khi gọi `countdown(3)`?",
    "code": "def countdown(n):\n    if n > 0:\n        print(n, end=' ')\n        countdown(n - 1)\n\ncountdown(3)",
    "options": [
      "3 2 1",
      "1 2 3",
      "RecursionError",
      "3 2 1 0"
    ],
    "correctIndex": 0,
    "explanation": "Vì `print(n, end=' ')` được thực hiện **trước** lời gọi `countdown(n - 1)`, các số được in ngay trên chiều đi vào đệ quy: `3`, rồi `2`, rồi `1`."
  },
  {
    "id": 69,
    "section": "Đệ quy",
    "title": "Hàm đệ quy tìm Ước chung lớn nhất (Thuật toán Euclid)",
    "prompt": "Kết quả của lời gọi `gcd(48, 18)` theo thuật toán Euclid dưới đây là bao nhiêu?",
    "code": "def gcd(a, b):\n    if b == 0:\n        return a\n    return gcd(b, a % b)\n\nprint(gcd(48, 18))",
    "options": [
      "3",
      "2",
      "12",
      "6"
    ],
    "correctIndex": 3,
    "explanation": "Trace từng bước: `gcd(48, 18)` → `gcd(18, 48 % 18 = 12)` → `gcd(12, 18 % 12 = 6)` → `gcd(6, 12 % 6 = 0)` → dừng ở `b == 0` và trả về `6`."
  },
  {
    "id": 70,
    "section": "Đệ quy",
    "title": "Hoàn thành hàm đệ quy đảo ngược chuỗi",
    "prompt": "Biểu thức nào điền vào chỗ `# ???` để hàm `rev(s)` đảo ngược đúng chuỗi ký tự `s`?",
    "code": "def rev(s):\n    if len(s) <= 1:\n        return s\n    return # ???",
    "options": [
      "s[0] + rev(s[1:])",
      "s[1:] + rev(s[0])",
      "rev(s) + s[-1]",
      "rev(s[1:]) + s[0]"
    ],
    "correctIndex": 3,
    "explanation": "Đảo ngược phần đuôi `s[1:]` bằng đệ quy rồi ghép ký tự đầu tiên `s[0]` xuống cuối cùng: ví dụ `rev('abc') = rev('bc') + 'a' = ('c' + 'b') + 'a' = 'cba'`."
  },
  {
    "id": 71,
    "section": "Đệ quy",
    "title": "Đếm tổng số lần hàm đệ quy Fibonacci được gọi",
    "prompt": "Với hàm Fibonacci đệ quy bên dưới, khi gọi `fib(4)` thì thân hàm `fib` được thực thi tổng cộng bao nhiêu lần?",
    "code": "def fib(n):\n    if n <= 1:\n        return n\n    return fib(n - 1) + fib(n - 2)",
    "options": [
      "7 lần",
      "5 lần",
      "4 lần",
      "9 lần"
    ],
    "correctIndex": 3,
    "explanation": "Cây lời gọi của `fib(4)` gồm:\n• 1 lần `fib(4)` gọi `fib(3)` và `fib(2)`\n• `fib(3)` tốn 5 lần gọi (`fib(3), fib(2), fib(1), fib(0), fib(1)`)\n• `fib(2)` tốn 3 lần gọi (`fib(2), fib(1), fib(0)`)\nTổng: `1 + 5 + 3 = 9` lần."
  },
  {
    "id": 72,
    "section": "Đệ quy",
    "title": "Tính tổng các phần tử trong danh sách bằng đệ quy",
    "prompt": "Kết quả trả về của `sum_even([1, 2, 3, 4, 6])` là bao nhiêu?",
    "code": "def sum_even(arr):\n    if not arr:\n        return 0\n    head = arr[0] if arr[0] % 2 == 0 else 0\n    return head + sum_even(arr[1:])\n\nprint(sum_even([1, 2, 3, 4, 6]))",
    "options": [
      "16",
      "12",
      "3",
      "6"
    ],
    "correctIndex": 1,
    "explanation": "Hàm chỉ cộng `arr[0]` nếu là số chẵn rồi gọi đệ quy trên phần còn lại `arr[1:]`: `0 + 2 + 0 + 4 + 6 = 12`."
  },
  {
    "id": 73,
    "section": "Đệ quy",
    "title": "Phát hiện lỗi đệ quy vô hạn khi truyền số âm vào giai thừa",
    "prompt": "Điều gì xảy ra nếu gọi `fact(-1)` với định nghĩa hàm sau?",
    "code": "def fact(n):\n    if n == 0:\n        return 1\n    return n * fact(n - 1)",
    "options": [
      "SyntaxError",
      "RecursionError vì n giảm xuống -2, -3... không bao giờ chạm điều kiện dừng n == 0",
      "Trả về -1",
      "Trả về 0"
    ],
    "correctIndex": 1,
    "explanation": "Với `n = -1`, điều kiện `n == 0` sai nên hàm gọi tiếp `fact(-2)`, `fact(-3)`... đi xa khỏi Base case cho tới khi chạm giới hạn ngăn xếp và ném `RecursionError`."
  },
  {
    "id": 74,
    "section": "Đệ quy",
    "title": "Kiểm tra chuỗi đối xứng (Palindrome) bằng đệ quy",
    "prompt": "Điều kiện đệ quy nào đúng để kiểm tra chuỗi `s` đối xứng?",
    "code": "def is_pal(s):\n    if len(s) <= 1:\n        return True\n    if s[0] != s[-1]:\n        return False\n    return # ???",
    "options": [
      "is_pal(s[1:])",
      "is_pal(s[1:-1])",
      "is_pal(s[:-1])",
      "is_pal(s[0:-2])"
    ],
    "correctIndex": 1,
    "explanation": "Sau khi xác nhận ký tự đầu `s[0]` bằng ký tự cuối `s[-1]`, ta bóc bỏ hai ký tự ngoài cùng và kiểm tra tiếp chuỗi con ở giữa `s[1:-1]`."
  },
  {
    "id": 75,
    "section": "Đệ quy",
    "title": "Chuyển đổi số nguyên dương sang biểu diễn nhị phân bằng đệ quy",
    "prompt": "Kết quả in ra của `to_bin(6)` là gì?",
    "code": "def to_bin(n):\n    if n < 2:\n        return str(n)\n    return to_bin(n // 2) + str(n % 2)\n\nprint(to_bin(6))",
    "options": [
      "6",
      "101",
      "110",
      "011"
    ],
    "correctIndex": 2,
    "explanation": "`to_bin(6)` = `to_bin(3) + '0'` = `(to_bin(1) + '1') + '0'` = `'1' + '1' + '0'` = `'110'` (biểu diễn nhị phân của 6)."
  },
  {
    "id": 76,
    "section": "Đệ quy",
    "title": "Tính lũy thừa nhanh Chia để trị O(log n)",
    "prompt": "Hàm lũy thừa nhanh giảm một nửa số mũ mỗi bước có độ phức tạp thời gian theo số mũ `n` là bao nhiêu?",
    "code": "def fast_pow(a, n):\n    if n == 0: return 1\n    half = fast_pow(a, n // 2)\n    return half * half if n % 2 == 0 else half * half * a",
    "options": [
      "O(n)",
      "O(2^n)",
      "O(log n)",
      "O(n^2)"
    ],
    "correctIndex": 2,
    "explanation": "Do biến `half` được tính 1 lần duy nhất mỗi bước và `n` giảm đi một nửa (`n // 2`), số lần gọi đệ quy chỉ là `log2(n)` → độ phức tạp `O(log n)`."
  },
  {
    "id": 77,
    "section": "Tìm kiếm & Sắp xếp",
    "title": "Điều kiện tiên quyết để áp dụng Tìm kiếm nhị phân (Binary Search)",
    "prompt": "Để thuật toán Tìm kiếm nhị phân (Binary Search) luôn hoạt động chính xác trên một mảng, mảng đó bắt buộc phải thỏa mãn điều kiện gì?",
    "code": null,
    "options": [
      "Mảng chỉ được chứa các số nguyên dương",
      "Số lượng phần tử của mảng phải là lũy thừa của 2",
      "Các phần tử không được trùng nhau",
      "Các phần tử trong mảng đã được sắp xếp theo thứ tự"
    ],
    "correctIndex": 3,
    "explanation": "Binary Search dựa vào việc so sánh với phần tử giữa `arr[mid]` để loại bỏ một nửa không gian tìm kiếm, điều này chỉ đúng khi danh sách **đã được sắp xếp**."
  },
  {
    "id": 78,
    "section": "Tìm kiếm & Sắp xếp",
    "title": "Số phép so sánh tối đa của Binary Search trên 1024 phần tử",
    "prompt": "Tìm kiếm nhị phân trên danh sách đã sắp xếp gồm `1024` (`2^10`) phần tử cần tối đa khoảng bao nhiêu lần kiểm tra phần tử giữa?",
    "code": null,
    "options": [
      "100 lần",
      "512 lần",
      "1024 lần",
      "11 lần (cỡ log2(n) + 1)"
    ],
    "correctIndex": 3,
    "explanation": "Mỗi bước chia đôi kích thước vùng tìm kiếm: `1024 → 512 → 256 → ... → 1`, mất tối đa `floor(log2(1024)) + 1 = 10 + 1 = 11` lần so sánh."
  },
  {
    "id": 79,
    "section": "Tìm kiếm & Sắp xếp",
    "title": "Bất biến vòng lặp của Sắp xếp chọn (Selection Sort)",
    "prompt": "Trong thuật toán Sắp xếp chọn tăng dần (Selection Sort), sau khi hoàn tất lượt lặp thứ `k` (từ `0` đến `k`), khẳng định nào đúng về đoạn đầu `arr[0..k]`?",
    "code": null,
    "options": [
      "Chứa k + 1 phần tử nhỏ nhất của toàn bộ mảng và đã nằm ở đúng vị trí cuối cùng của chúng",
      "Chứa các phần tử lớn nhất của toàn bộ mảng",
      "Chỉ mới sắp xếp tạm thời, các phần tử vẫn có thể bị đẩy lùi về sau ở các bước tới",
      "Chưa có thứ tự tăng dần"
    ],
    "correctIndex": 0,
    "explanation": "Ở mỗi bước, Selection Sort quét toàn bộ phần chưa sắp xếp để tìm phần tử nhỏ nhất rồi đổi chỗ về vị trí `k`. Vì vậy đoạn `0..k` chứa đúng các phần tử nhỏ nhất toàn mảng và không bao giờ phải di chuyển nữa."
  },
  {
    "id": 80,
    "section": "Tìm kiếm & Sắp xếp",
    "title": "Trạng thái mảng sau 1 lượt quét của Sắp xếp nổi bọt (Bubble Sort)",
    "prompt": "Cho mảng `[5, 1, 4, 2]`. Sau lượt quét ngoài đầu tiên của thuật toán Bubble Sort tăng dần (so sánh các cặp kề nhau từ trái sang phải), mảng trở thành gì?",
    "code": "arr = [5, 1, 4, 2]  # Sau pass đầu tiên của Bubble Sort?",
    "options": [
      "[2, 1, 4, 5]",
      "[1, 2, 4, 5]",
      "[1, 5, 4, 2]",
      "[1, 4, 2, 5]"
    ],
    "correctIndex": 3,
    "explanation": "Lần lượt so sánh cặp kề nhau:\n• `(5, 1)` đổi chỗ → `[1, 5, 4, 2]`\n• `(5, 4)` đổi chỗ → `[1, 4, 5, 2]`\n• `(5, 2)` đổi chỗ → `[1, 4, 2, 5]` (phần tử lớn nhất `5` nổi về đúng cuối mảng)."
  },
  {
    "id": 81,
    "section": "Tìm kiếm & Sắp xếp",
    "title": "Trường hợp tốt nhất O(n) của Insertion Sort",
    "prompt": "Khi mảng đầu vào **đã được sắp xếp tăng dần sẵn**, thuật toán Insertion Sort có độ phức tạp thời gian là bao nhiêu?",
    "code": null,
    "options": [
      "O(log n)",
      "O(n^2)",
      "O(2^n)",
      "O(n)"
    ],
    "correctIndex": 3,
    "explanation": "Khi mảng đã có thứ tự tăng dần, ở mỗi bước `i`, phần tử `arr[i]` lớn hơn hoặc bằng `arr[i-1]` ngay lần so sánh đầu tiên nên vòng lặp `while` dịch chuyển bên trong không chạy lần nào → tổng cộng chỉ tốn `n - 1` phép so sánh, đạt `O(n)`."
  },
  {
    "id": 82,
    "section": "Tìm kiếm & Sắp xếp",
    "title": "Độ phức tạp của Selection Sort trên mảng đã sắp xếp",
    "prompt": "Khác với Insertion Sort, nếu đưa một mảng đã sắp xếp sẵn vào thuật toán Selection Sort chuẩn thì độ phức tạp thời gian là gì?",
    "code": null,
    "options": [
      "O(1)",
      "Giảm xuống O(log n)",
      "Giảm xuống O(n)",
      "Vẫn là O(n^2) vì vẫn phải quét hết phần còn lại để tìm min mỗi lượt"
    ],
    "correctIndex": 3,
    "explanation": "Selection Sort luôn quét qua tất cả các phần tử chưa sắp xếp để xác nhận giá trị nhỏ nhất bất kể dữ liệu ban đầu thế nào, nên cả Best case, Average case và Worst case đều là `O(n^2)`."
  },
  {
    "id": 83,
    "section": "Tìm kiếm & Sắp xếp",
    "title": "Tư tưởng Chia để trị trong Sắp xếp trộn (Merge Sort)",
    "prompt": "Thuật toán Merge Sort hoạt động dựa trên chiến lược thiết kế thuật toán nào và có độ phức tạp trường hợp xấu nhất là bao nhiêu?",
    "code": null,
    "options": [
      "Tìm kiếm tuyến tính — O(n)",
      "Chia để trị (Divide and Conquer) — O(n log n)",
      "Vét cạn (Brute Force) — O(2^n)",
      "Tham lam (Greedy) — O(n^2)"
    ],
    "correctIndex": 1,
    "explanation": "Merge Sort chia đôi mảng liên tiếp (`log n` tầng), sắp xếp đệ quy hai nửa rồi trộn hai mảng đã sắp xếp lại trong `O(n)` ở mỗi tầng → luôn đảm bảo `O(n log n)` ở mọi trường hợp."
  },
  {
    "id": 84,
    "section": "Tìm kiếm & Sắp xếp",
    "title": "Vết chỉ số mid trong Tìm kiếm nhị phân giảm dần phạm vi",
    "prompt": "Thực hiện Binary Search tìm giá trị `target = 4` trên mảng `arr = [2, 4, 6, 8, 10, 12, 14]` (với `mid = (left + right) // 2`). Các chỉ số `mid` được xét lần lượt là?",
    "code": "arr = [2, 4, 6, 8, 10, 12, 14]  # tìm target = 4",
    "options": [
      "mid = 4 rồi mid = 1",
      "mid = 3 rồi mid = 2 rồi mid = 1",
      "mid = 0 rồi mid = 1",
      "mid = 3 rồi mid = 1 (tìm thấy)"
    ],
    "correctIndex": 3,
    "explanation": "• Bước 1: `left=0, right=6` → `mid = (0+6)//2 = 3`, `arr[3] = 8 > 4` → cập nhật `right = mid - 1 = 2`.\n• Bước 2: `left=0, right=2` → `mid = (0+2)//2 = 1`, `arr[1] = 4 == target` → tìm thấy ngay!"
  },
  {
    "id": 85,
    "section": "Tìm kiếm & Sắp xếp",
    "title": "Sắp xếp danh sách từ điển theo trường điểm giảm dần",
    "prompt": "Để sắp xếp danh sách sinh viên `students = [('An', 8.0), ('Bình', 9.2), ('Chi', 7.5)]` theo điểm giảm dần, câu lệnh nào đúng?",
    "code": null,
    "options": [
      "sorted(students, reverse=True)",
      "students.sort(key=1)",
      "sorted(students, key=lambda s: s[1], reverse=True)",
      "sorted(students, key=lambda s: s[0])"
    ],
    "correctIndex": 2,
    "explanation": "Truyền `key=lambda s: s[1]` để lấy cột điểm GPA ở vị trí `1` làm khóa so sánh, kết hợp `reverse=True` để sắp xếp theo chiều giảm dần."
  },
  {
    "id": 86,
    "section": "Tìm kiếm & Sắp xếp",
    "title": "So sánh tốc độ tăng trưởng độ phức tạp khi n lớn",
    "prompt": "Sắp xếp các độ phức tạp thời gian sau theo thứ tự từ **nhanh nhất (tốt nhất)** đến **chậm nhất** khi `n` tiến ra rất lớn:",
    "code": null,
    "options": [
      "O(1) < O(log n) < O(n log n) < O(n) < O(n^2) < O(2^n)",
      "O(1) < O(log n) < O(n) < O(n log n) < O(n^2) < O(2^n)",
      "O(1) < O(n) < O(log n) < O(n log n) < O(2^n) < O(n^2)",
      "O(log n) < O(1) < O(n) < O(n^2) < O(n log n) < O(2^n)"
    ],
    "correctIndex": 1,
    "explanation": "Thứ tự tăng trưởng tiệm cận chuẩn: Hằng số `O(1)` < Logarit `O(log n)` < Tuyến tính `O(n)` < Tuyến tính logarit `O(n log n)` < Đa thức bậc hai `O(n^2)` < Hàm mũ `O(2^n)`."
  },
  {
    "id": 87,
    "section": "Lập trình hướng đối tượng (OOP)",
    "title": "Vai trò của tham số đầu tiên `self` trong phương thức",
    "prompt": "Trong định nghĩa phương thức của một class Python, tham số đầu tiên `self` đại diện cho điều gì?",
    "code": "class Student:\n    def __init__(self, name):\n        self.name = name",
    "options": [
      "Module chứa class đó",
      "Một từ khóa bắt buộc không được đổi tên của trình thông dịch",
      "Lớp cha (parent class) của lớp hiện tại",
      "Chính đối tượng (instance) hiện tại đang gọi phương thức đó"
    ],
    "correctIndex": 3,
    "explanation": "Khi gọi `sv.get_info()`, Python tự động truyền chính thực thể `sv` vào tham số đầu tiên `self` để phương thức truy cập các thuộc tính và phương thức của đối tượng đó."
  },
  {
    "id": 88,
    "section": "Lập trình hướng đối tượng (OOP)",
    "title": "Thay đổi biến Class dùng chung phản ánh lên các Instance",
    "prompt": "Kết quả in ra của đoạn mã dưới đây là gì?",
    "code": "class Account:\n    rate = 0.05\n    def __init__(self, balance):\n        self.balance = balance\n\na1 = Account(100)\na2 = Account(200)\nAccount.rate = 0.07\nprint(a1.rate, a2.rate)",
    "options": [
      "0.05 0.05",
      "AttributeError",
      "0.07 0.05",
      "0.07 0.07"
    ],
    "correctIndex": 3,
    "explanation": "Vì cả `a1` và `a2` đều chưa bị gán `a1.rate = ...` riêng, nên khi cập nhật biến lớp `Account.rate = 0.07`, cả hai thực thể cùng tra cứu lên `Account.rate` và nhận giá trị mới `0.07`."
  },
  {
    "id": 89,
    "section": "Lập trình hướng đối tượng (OOP)",
    "title": "Tác dụng khi quên định nghĩa phương thức __str__",
    "prompt": "Nếu một class `Book` **không** định nghĩa `__str__` lẫn `__repr__`, lệnh `print(Book())` sẽ hiển thị nội dung dạng nào?",
    "code": "class Book:\n    pass\n\nprint(Book())",
    "options": [
      "Tự động in toàn bộ các biến bên trong Book dưới dạng JSON",
      "Báo lỗi TypeError vì không in được object",
      "In ra chuỗi rỗng",
      "<__main__.Book object at 0x...> (tên lớp và địa chỉ vùng nhớ)"
    ],
    "correctIndex": 3,
    "explanation": "Mặc định lớp `object` gốc cung cấp `__repr__` trả về chuỗi `<__main__.TênLớp object at 0x...>`."
  },
  {
    "id": 90,
    "section": "Lập trình hướng đối tượng (OOP)",
    "title": "So sánh == mặc định giữa hai đối tượng của class tự định nghĩa",
    "prompt": "Kết quả in ra của đoạn mã sau khi chưa nạp chồng `__eq__` là gì?",
    "code": "class Box:\n    def __init__(self, v):\n        self.v = v\n\nb1 = Box(10)\nb2 = Box(10)\nprint(b1 == b2, b1.v == b2.v)",
    "options": [
      "False True",
      "True False",
      "True True",
      "False False"
    ],
    "correctIndex": 0,
    "explanation": "Khi chưa định nghĩa `__eq__`, phép `b1 == b2` mặc định so sánh định danh đối tượng (`b1 is b2`), mà `b1` và `b2` là 2 vùng nhớ độc lập nên `False`; còn `b1.v == b2.v` so sánh `10 == 10` là `True`."
  },
  {
    "id": 91,
    "section": "Lập trình hướng đối tượng (OOP)",
    "title": "Nạp chồng toán tử cộng (+) giữa hai đối tượng bằng __add__",
    "prompt": "Kết quả in ra của đoạn mã nạp chồng toán tử dưới đây là gì?",
    "code": "class Vector2D:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n    def __add__(self, other):\n        return Vector2D(self.x + other.x, self.y + other.y)\n\nv = Vector2D(2, 5) + Vector2D(3, -1)\nprint(v.x, v.y)",
    "options": [
      "(2, 5, 3, -1)",
      "2 5",
      "5 4",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "Toán tử `+` gọi `Vector2D.__add__`, tạo và trả về một `Vector2D` mới có `x = 2 + 3 = 5` và `y = 5 + (-1) = 4`."
  },
  {
    "id": 92,
    "section": "Lập trình hướng đối tượng (OOP)",
    "title": "Kế thừa và ghi đè phương thức (Method Overriding)",
    "prompt": "Kết quả in ra của đoạn mã kế thừa sau là gì?",
    "code": "class Shape:\n    def area(self):\n        return 0\n\nclass Square(Shape):\n    def __init__(self, side):\n        self.side = side\n    def area(self):\n        return self.side ** 2\n\ns = Square(4)\nprint(s.area(), isinstance(s, Shape))",
    "options": [
      "16 True",
      "16 False",
      "0 True",
      "4 True"
    ],
    "correctIndex": 0,
    "explanation": "`Square` kế thừa `Shape` (nên `isinstance(s, Shape)` là `True`) và ghi đè phương thức `area()` trả về `4 ** 2 = 16`."
  },
  {
    "id": 93,
    "section": "Lập trình hướng đối tượng (OOP)",
    "title": "Cẩn trọng khi khai báo biến Class là kiểu List khả biến",
    "prompt": "Kết quả của `print(u2.cart)` trong đoạn mã dưới đây là gì?",
    "code": "class User:\n    cart = []\n\nu1 = User()\nu2 = User()\nu1.cart.append('Book')\nprint(u2.cart)",
    "options": [
      "['Book']",
      "None",
      "AttributeError",
      "[]"
    ],
    "correctIndex": 0,
    "explanation": "`cart = []` khai báo trực tiếp trong thân `class` là **biến dùng chung cho mọi instance**. Gọi `u1.cart.append('Book')` thêm phần tử vào chính list chung đó nên `u2.cart` cũng thấy `['Book']`! (Muốn mỗi user có giỏ hàng riêng phải gán `self.cart = []` trong `__init__`)."
  },
  {
    "id": 94,
    "section": "Kiểm thử, Lỗi & File I/O",
    "title": "Phân biệt lỗi Ngữ nghĩa (Semantic Error) với Syntax và Runtime Error",
    "prompt": "Yêu cầu viết hàm tính trung bình cộng 2 số `(a + b) / 2`, nhưng lập trình viên viết nhầm thành `return a + b / 2`. Chương trình chạy không văng ngoại lệ nhưng cho đáp số sai. Đây là loại lỗi gì?",
    "code": "def average(a, b):\n    return a + b / 2  # Thiếu ngoặc đơn quanh (a + b)",
    "options": [
      "Runtime Error (Lỗi thời gian chạy)",
      "IndentationError (Lỗi thụt lề)",
      "Syntax Error (Lỗi cú pháp)",
      "Semantic Error (Lỗi ngữ nghĩa / lỗi logic)"
    ],
    "correctIndex": 3,
    "explanation": "Chương trình đúng cú pháp và thực thi trơn tru không crash, nhưng do thứ tự toán tử `/` chạy trước `+` nên kết quả sai với đặc tả bài toán → **Semantic Error**."
  },
  {
    "id": 95,
    "section": "Kiểm thử, Lỗi & File I/O",
    "title": "Tìm dòng ném AssertionError khi kiểm thử biên (Boundary Testing)",
    "prompt": "Khi chạy đoạn mã kiểm thử hàm `is_adult(age)` (đủ 18 tuổi trở lên là `True`), chương trình sẽ ném `AssertionError` ở dòng nào?",
    "code": "def is_adult(age):\n    return age > 18\n\nassert is_adult(25) == True    # Dòng 1\nassert is_adult(15) == False   # Dòng 2\nassert is_adult(18) == True    # Dòng 3\nassert is_adult(0) == False    # Dòng 4",
    "options": [
      "Dòng 1",
      "Không dòng nào lỗi",
      "Dòng 3",
      "Dòng 2"
    ],
    "correctIndex": 2,
    "explanation": "Hàm viết sai điều kiện biên thành `age > 18` thay vì `age >= 18`. Tại giá trị biên `age = 18` ở **Dòng 3**, `is_adult(18)` trả về `False != True` nên ném `AssertionError`."
  },
  {
    "id": 96,
    "section": "Kiểm thử, Lỗi & File I/O",
    "title": "Luồng chạy của try - except - else - finally",
    "prompt": "Kết quả in ra của đoạn mã xử lý ngoại lệ sau là gì?",
    "code": "out = []\ntry:\n    x = int(\"12\")\nexcept ValueError:\n    out.append(\"E\")\nelse:\n    out.append(\"OK\")\nfinally:\n    out.append(\"FIN\")\nprint(\"-\".join(out))",
    "options": [
      "OK",
      "OK-FIN",
      "E-FIN",
      "E-OK-FIN"
    ],
    "correctIndex": 1,
    "explanation": "`int(\"12\")` thành công không có ngoại lệ nên bỏ qua `except`, chạy nhánh `else` (`\"OK\"`), và luôn luôn chạy nhánh `finally` (`\"FIN\"`) → `'OK-FIN'`."
  },
  {
    "id": 97,
    "section": "Kiểm thử, Lỗi & File I/O",
    "title": "Lợi ích của Context Manager `with open(...) as f:`",
    "prompt": "Ưu điểm quan trọng nhất khi mở file bằng cú pháp `with open(\"log.txt\", \"r\") as f:` so với `f = open(...)` thông thường là gì?",
    "code": null,
    "options": [
      "Giúp f.read() tự động biến thành danh sách các số nguyên",
      "Bỏ qua mọi lỗi FileNotFoundError",
      "Tự động tạo thư mục mới nếu ổ đĩa không tồn tại",
      "Tự động đóng file an toàn ngay khi ra khỏi khối with, kể cả khi xảy ra ngoại lệ giữa chừng"
    ],
    "correctIndex": 3,
    "explanation": "Context manager `with` đảm bảo phương thức `f.close()` luôn được gọi tự động trong `__exit__` để giải phóng tài nguyên hệ điều hành ngay cả khi có lỗi xảy ra bên trong khối."
  },
  {
    "id": 98,
    "section": "Kiểm thử, Lỗi & File I/O",
    "title": "Sự khác biệt giữa chế độ mở file 'w' và 'a'",
    "prompt": "Giả sử file `notes.txt` đang có sẵn dòng chữ `'Hello\\n'`. Mở file bằng `open('notes.txt', 'w')` và ghi `'World'` sẽ dẫn tới kết quả gì trong file?",
    "code": "with open('notes.txt', 'w') as f:\n    f.write('World')",
    "options": [
      "File có nội dung 'Hello\\nWorld'",
      "Nội dung cũ bị xóa sạch và file chỉ còn đúng 'World'",
      "Báo lỗi FileExistsError vì file đã tồn tại",
      "File có nội dung 'WorldHello\\n'"
    ],
    "correctIndex": 1,
    "explanation": "Chế độ `'w'` (write) sẽ **cắt rỗng (truncate) toàn bộ nội dung cũ** của file nếu file đã tồn tại trước khi ghi mới. Muốn ghi nối tiếp vào cuối file phải dùng chế độ `'a'` (append)."
  },
  {
    "id": 99,
    "section": "Kiểm thử, Lỗi & File I/O",
    "title": "Phân biệt f.readline() và f.readlines()",
    "prompt": "Giả sử file `scores.txt` có 3 dòng: `'10\\n'`, `'20\\n'`, `'30\\n'`. Đoạn mã dưới đây in ra kết quả gì?",
    "code": "with open('scores.txt', 'r') as f:\n    first = f.readline()\n    rest = f.readlines()\nprint(first.strip(), len(rest))",
    "options": [
      "['10\\n'] 2",
      "10 2",
      "10 3",
      "1 3"
    ],
    "correctIndex": 1,
    "explanation": "`f.readline()` đọc **1 dòng đầu tiên** (`'10\\n'`) và di chuyển con trỏ file sang đầu dòng thứ 2. Lệnh `f.readlines()` tiếp theo chỉ đọc các dòng **còn lại** (`['20\\n', '30\\n']`), nên `len(rest)` bằng `2`."
  },
  {
    "id": 100,
    "section": "Kiểm thử, Lỗi & File I/O",
    "title": "Bắt ngoại lệ chia cho 0 và ép kiểu sai trong danh sách đầu vào",
    "prompt": "Kết quả in ra của đoạn mã xử lý nhiều ngoại lệ dưới đây là gì?",
    "code": "items = [\"10\", \"0\", \"abc\", \"5\"]\nres = 0\nfor s in items:\n    try:\n        res += 20 // int(s)\n    except ZeroDivisionError:\n        res += 1\n    except ValueError:\n        res += 2\nprint(res)",
    "options": [
      "9",
      "ZeroDivisionError",
      "7",
      "6"
    ],
    "correctIndex": 0,
    "explanation": "Trace từng phần tử:\n• `\"10\"`: `20 // 10 = 2` → `res = 2`\n• `\"0\"`: `20 // 0` ném `ZeroDivisionError` → `res = 2 + 1 = 3`\n• `\"abc\"`: `int(\"abc\")` ném `ValueError` → `res = 3 + 2 = 5`\n• `\"5\"`: `20 // 5 = 4` → `res = 5 + 4 = 9`."
  }
];
