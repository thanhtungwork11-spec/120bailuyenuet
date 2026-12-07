// Bộ 120 bài tập luyện tập Python (Hardcore Senior Level + Code & Lỗi Hệ Thống)
window.EXERCISES = [
  {
    "id": 1,
    "section": "Hardcore — Control Flow & Logic",
    "part": 1,
    "title": "Trace Code: Vòng lặp lồng nhau và điều kiện chẵn lẻ",
    "prompt": "Output của đoạn code sau là gì? (Hãy trace từng vòng lặp thật kỹ)",
    "code": "x = 0\nfor i in range(1, 5):\n    for j in range(i, 0, -1):\n        if (i + j) % 2 == 0:\n            x += j\n        else:\n            x -= 1\nprint(x)",
    "options": [
      "5",
      "4",
      "3",
      "9"
    ],
    "correctIndex": 3,
    "explanation": "Trace từng bước với x khởi tạo bằng 0 ở ngoài vòng lặp:\n• i = 1: j = 1 → (1+1)%2 == 0 → x = 0 + 1 = 1\n• i = 2: j = 2 (+2 → 3), j = 1 (-1 → 2)\n• i = 3: j = 3 (+3 → 5), j = 2 (-1 → 4), j = 1 (+1 → 5)\n• i = 4: j = 4 (+4 → 9), j = 3 (-1 → 8), j = 2 (+2 → 10), j = 1 (-1 → 9).\nKết quả Python in ra là 9. (Lưu ý: Đề gốc Studeersnel in nhầm các lựa chọn thành 2, 4, 3, 5 do nhầm phạm vi hoặc vị trí khởi tạo x)."
  },
  {
    "id": 2,
    "section": "Hardcore — Control Flow & Logic",
    "part": 1,
    "title": "Short-circuit Evaluation & Side Effects",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "a = [0]\ndef f(x):\n    a[0] += 1\n    return x\n\nif f(0) and f(1):\n    pass\nprint(a[0])",
    "options": [
      "0",
      "2",
      "1",
      "Error"
    ],
    "correctIndex": 2,
    "explanation": "Toán tử `and` trong Python đánh giá ngắn mạch (short-circuit): `f(0)` được gọi trước, tăng `a[0]` lên `1` và trả về `0` (tương đương `False`). Vì vế trái đã `False`, Python ngắt mạch và KHÔNG gọi `f(1)`. Do đó `a[0]` dừng ở `1`."
  },
  {
    "id": 3,
    "section": "Hardcore — Control Flow & Logic",
    "part": 1,
    "title": "Cấu trúc for-else và break trong vòng lặp lồng nhau",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "c = 0\nfor i in range(3):\n    for j in range(3):\n        if i == j:\n            break\n        c += 1\n    else:\n        c += 10\nprint(c)",
    "options": [
      "30",
      "3",
      "6",
      "33"
    ],
    "correctIndex": 1,
    "explanation": "Khối `else` gắn với vòng `for j` chỉ chạy khi vòng `for j` kết thúc bình thường (không gặp `break`). Với mọi `i` thuộc `{0, 1, 2}`, luôn tồn tại `j == i` làm vòng trong `break`, nên `c += 10` không bao giờ chạy.\nSố lần `c += 1` chạy: i=0 (0 lần), i=1 (j=0 → 1 lần), i=2 (j=0,1 → 2 lần). Tổng `c = 3`."
  },
  {
    "id": 4,
    "section": "Hardcore — Control Flow & Logic",
    "part": 1,
    "title": "So sánh chuỗi liên tiếp (Chained Comparison)",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "x = 5\nprint(1 < x < 10 > 5 == 5)",
    "options": [
      "True",
      "Error",
      "False",
      "1"
    ],
    "correctIndex": 0,
    "explanation": "Python hỗ trợ chained comparisons: `1 < x < 10 > 5 == 5` tương đương với `(1 < x) and (x < 10) and (10 > 5) and (5 == 5)`. Với `x = 5`, cả 4 mệnh đề đều `True`, nên kết quả in ra `True`."
  },
  {
    "id": 5,
    "section": "Hardcore — Control Flow & Logic",
    "part": 1,
    "title": "Vòng lặp while-else kết hợp continue",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "i = 0\nwhile i < 3:\n    i += 1\n    if i == 2:\n        continue\nelse:\n    i += 10\nprint(i)",
    "options": [
      "12",
      "3",
      "Loop vô hạn",
      "13"
    ],
    "correctIndex": 3,
    "explanation": "`i += 1` nằm trước `if i == 2: continue`, nên vòng lặp không bị lặp vô hạn và tăng `i` đến `3` rồi thoát điều kiện `i < 3` một cách tự nhiên (không có `break`). Vì không gặp `break`, nhánh `else` được thực thi: `i = 3 + 10 = 13`."
  },
  {
    "id": 6,
    "section": "Hardcore — Control Flow & Logic",
    "part": 1,
    "title": "Thứ tự ưu tiên toán tử (Operator Precedence)",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "print(3 * 2 ** 3 // 4 - 1 + 2)",
    "options": [
      "5",
      "6",
      "7",
      "8"
    ],
    "correctIndex": 2,
    "explanation": "Thứ tự ưu tiên: lũy thừa `**` trước, sau đó nhân/chia nguyên `*`, `//` từ trái sang phải, cuối cùng cộng/trừ `-`, `+` từ trái sang phải:\n`2 ** 3 = 8` → `3 * 8 = 24` → `24 // 4 = 6` → `6 - 1 + 2 = 7`."
  },
  {
    "id": 7,
    "section": "Hardcore — Control Flow & Logic",
    "part": 1,
    "title": "Nested List Comprehension có điều kiện lọc",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "print(sum([i * j for i in range(3) for j in range(3) if i == j]))",
    "options": [
      "14",
      "5",
      "3",
      "6"
    ],
    "correctIndex": 1,
    "explanation": "Các cặp `(i, j)` thỏa `i == j` trong `range(3)` là `(0, 0)`, `(1, 1)`, `(2, 2)`. Danh sách thu được là `[0*0, 1*1, 2*2] = [0, 1, 4]`, tổng `sum` bằng `5`."
  },
  {
    "id": 8,
    "section": "Hardcore — Control Flow & Logic",
    "part": 1,
    "title": "Phép toán số học trên kiểu Boolean",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "print(True + True * False - True)",
    "options": [
      "-1",
      "True",
      "1",
      "0"
    ],
    "correctIndex": 3,
    "explanation": "Trong Python, `bool` là lớp con của `int` với `True == 1` và `False == 0`. Thực hiện phép nhân trước: `True * False = 1 * 0 = 0`, sau đó `1 + 0 - 1 = 0`."
  },
  {
    "id": 9,
    "section": "Hardcore — Control Flow & Logic",
    "part": 1,
    "title": "Extended Iterable Unpacking với dấu sao (*)",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "a, *b, c = range(5)\nprint(b)",
    "options": [
      "[2, 3, 4]",
      "(1, 2, 3)",
      "[1, 2, 3]",
      "[1, 2, 3, 4]"
    ],
    "correctIndex": 2,
    "explanation": "`range(5)` gồm `0, 1, 2, 3, 4`. Biến `a` nhận phần tử đầu (`0`), `c` nhận phần tử cuối (`4`), còn `*b` gom tất cả phần tử ở giữa thành một **list** `[1, 2, 3]`."
  },
  {
    "id": 10,
    "section": "Hardcore — Control Flow & Logic",
    "part": 1,
    "title": "Luồng thực thi return trong khối try-finally",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "def f():\n    try:\n        return 1\n    finally:\n        return 2\n\nprint(f())",
    "options": [
      "1",
      "None",
      "2",
      "Error"
    ],
    "correctIndex": 2,
    "explanation": "Khối `finally` luôn được chạy trước khi hàm thực sự trả về. Nếu trong `finally` có lệnh `return`, giá trị trả về của `finally` sẽ ghi đè (override) giá trị `return` trước đó trong `try`."
  },
  {
    "id": 11,
    "section": "Hardcore — Functions, Scope & Closures",
    "part": 1,
    "title": "Late Binding Closure trong danh sách hàm lambda",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "funcs = [lambda: i for i in range(3)]\nprint([f() for f in funcs])",
    "options": [
      "Error",
      "[0, 0, 0]",
      "[2, 2, 2]",
      "[0, 1, 2]"
    ],
    "correctIndex": 2,
    "explanation": "Closure trong Python sử dụng cơ chế **late binding**: biến `i` bên trong `lambda` chỉ được tra cứu giá trị khi hàm `f()` thực sự được gọi. Lúc vòng lặp kết thúc, `i` mang giá trị `2`, nên cả 3 lambda đều trả về `2`."
  },
  {
    "id": 12,
    "section": "Hardcore — Functions, Scope & Closures",
    "part": 1,
    "title": "Tham số mặc định kiểu khả biến (Mutable Default Argument)",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "def f(x, l=[]):\n    for i in range(x):\n        l.append(i * i)\n    return l\n\nf(2)\nprint(f(2))",
    "options": [
      "Error",
      "[0, 1, 4, 9]",
      "[0, 1]",
      "[0, 1, 0, 1]"
    ],
    "correctIndex": 3,
    "explanation": "Giá trị mặc định `l=[]` chỉ được khởi tạo **một lần duy nhất** tại thời điểm định nghĩa hàm `def f`. Lần gọi `f(2)` đầu tiên biến `l` thành `[0, 1]`; lần gọi `f(2)` thứ hai dùng lại chính list đó và nối thêm `0, 1` thành `[0, 1, 0, 1]`."
  },
  {
    "id": 13,
    "section": "Hardcore — Functions, Scope & Closures",
    "part": 1,
    "title": "Biến toàn cục vs Biến cục bộ (UnboundLocalError)",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "x = 5\ndef f():\n    print(x)\n    x = 10\n\ntry:\n    f()\nexcept Exception as e:\n    print('Error')",
    "options": [
      "10",
      "Error",
      "None",
      "5"
    ],
    "correctIndex": 1,
    "explanation": "Khi biên dịch thân hàm `f`, Python thấy phép gán `x = 10` nên đánh dấu `x` là biến cục bộ (local) cho toàn bộ hàm `f`. Khi gọi `print(x)` trước lúc gán, Python ném `UnboundLocalError`, được khối `except` bắt và in ra `'Error'`."
  },
  {
    "id": 14,
    "section": "Hardcore — Functions, Scope & Closures",
    "part": 1,
    "title": "Từ khóa nonlocal trong hàm lồng nhau",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "def outer():\n    x = 'local'\n    def inner():\n        nonlocal x\n        x = 'nonlocal'\n    inner()\n    return x\n\nprint(outer())",
    "options": [
      "global",
      "Error",
      "nonlocal",
      "local"
    ],
    "correctIndex": 2,
    "explanation": "`nonlocal x` cho phép hàm `inner()` tham chiếu và thay đổi trực tiếp biến `x` ở phạm vi hàm bao ngoài gần nhất (`outer()`), thay vì tạo biến cục bộ mới. Vì vậy `outer()` trả về `'nonlocal'`."
  },
  {
    "id": 15,
    "section": "Hardcore — Functions, Scope & Closures",
    "part": 1,
    "title": "Đóng gói đối số với *args và **kwargs",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "def f(a, *args, **kwargs):\n    print(len(args) + len(kwargs))\n\nf(1, 2, 3, x=4, y=5)",
    "options": [
      "5",
      "4",
      "2",
      "3"
    ],
    "correctIndex": 1,
    "explanation": "Đối số đầu tiên `1` gắn vào `a`. Các đối số vị trí còn lại `(2, 3)` gom vào tuple `args` (`len(args) == 2`). Các đối số từ khóa `{'x': 4, 'y': 5}` gom vào dict `kwargs` (`len(kwargs) == 2`). Tổng là `2 + 2 = 4`."
  },
  {
    "id": 16,
    "section": "Hardcore — Functions, Scope & Closures",
    "part": 1,
    "title": "Tham số bắt buộc truyền theo tên (Keyword-Only Arguments)",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "def f(a, *, b):\n    return a + b\n\ntry:\n    print(f(1, 2))\nexcept:\n    print('Error')",
    "options": [
      "1",
      "None",
      "Error",
      "3"
    ],
    "correctIndex": 2,
    "explanation": "Dấu `*` đứng riêng lẻ trong danh sách tham số bắt buộc mọi tham số đứng sau nó (`b`) phải được truyền dưới dạng keyword argument (`f(1, b=2)`). Gọi `f(1, 2)` gây `TypeError`, rơi vào `except` và in `'Error'`."
  },
  {
    "id": 17,
    "section": "Hardcore — Functions, Scope & Closures",
    "part": 1,
    "title": "Thứ tự thực thi của Decorator",
    "prompt": "Output của đoạn code sau là gì? (Các dòng in ra cách nhau bởi xuống dòng)",
    "code": "def d(f):\n    print('Dec')\n    return f\n\n@d\ndef func():\n    pass\n\nprint('Call')\nfunc()",
    "options": [
      "Chỉ Call",
      "Chỉ Dec",
      "Call rồi Dec",
      "Dec rồi Call"
    ],
    "correctIndex": 3,
    "explanation": "Decorator `@d` được thực thi **ngay tại thời điểm định nghĩa hàm** (`func = d(func)`), nên `'Dec'` được in ra trước. Sau đó chương trình mới chạy đến dòng `print('Call')` và gọi `func()`."
  },
  {
    "id": 18,
    "section": "Hardcore — Functions, Scope & Closures",
    "part": 1,
    "title": "Trace lời gọi đệ quy xen dấu trừ",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "def f(n):\n    if n == 0:\n        return 0\n    return n - f(n - 1)\n\nprint(f(3))",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "correctIndex": 2,
    "explanation": "Lần lượt khai triển đệ quy:\n• `f(0) = 0`\n• `f(1) = 1 - f(0) = 1`\n• `f(2) = 2 - f(1) = 2 - 1 = 1`\n• `f(3) = 3 - f(2) = 3 - 1 = 2`."
  },
  {
    "id": 19,
    "section": "Hardcore — Functions, Scope & Closures",
    "part": 1,
    "title": "Generator có chứa lệnh return giá trị",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "def g():\n    yield 1\n    yield 2\n    return 3\n\nx = list(g())\nprint(x)",
    "options": [
      "[1, 2, 3]",
      "[1, 2, None]",
      "[1, 2]",
      "Error"
    ],
    "correctIndex": 2,
    "explanation": "Trong hàm generator, `return 3` kết thúc quá trình lặp bằng cách ném ngoại lệ `StopIteration(3)`. Hàm `list()` thu thập các giá trị được `yield` (`1` và `2`) và tự động dừng khi bắt `StopIteration`, bỏ qua payload `3`."
  },
  {
    "id": 20,
    "section": "Hardcore — Functions, Scope & Closures",
    "part": 1,
    "title": "Phạm vi biến toàn cục bên trong Lambda",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "x = 10\na = lambda y: x + y\nx = 20\nb = lambda y: x + y\nprint(a(10), b(10))",
    "options": [
      "30 30",
      "Error",
      "20 30",
      "20 20"
    ],
    "correctIndex": 0,
    "explanation": "Biến `x` trong cả `a` và `b` không được sao chép tại lúc khai báo `lambda`, mà được đọc trực tiếp từ scope bên ngoài tại thời điểm gọi `a(10)` và `b(10)`. Khi đó `x = 20`, nên cả hai đều tính `20 + 10 = 30`."
  },
  {
    "id": 21,
    "section": "Hardcore — Memory, Data Structures & Mutability",
    "part": 1,
    "title": "Python Small Integer Interning (-5 đến 256)",
    "prompt": "Trong môi trường Python chuẩn (từng dòng lệnh độc lập), kết quả của `a is b` và `c is d` là gì?",
    "code": "a = 256; b = 256\nc = 257; d = 257\nprint(a is b, c is d)",
    "options": [
      "False True",
      "True True",
      "False False",
      "True False"
    ],
    "correctIndex": 3,
    "explanation": "CPython cache sẵn (intern) các đối tượng số nguyên nhỏ trong đoạn `[-5, 256]`. Do đó `256` luôn trỏ về cùng một địa chỉ vùng nhớ (`a is b` là `True`), còn các số ngoài khoảng như `257` khi khởi tạo độc lập không được đảm bảo dùng chung vùng nhớ (`False`)."
  },
  {
    "id": 22,
    "section": "Hardcore — Memory, Data Structures & Mutability",
    "part": 1,
    "title": "Thay đổi List ngay trong khi đang duyệt bằng vòng lặp for",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "a = [1, 2, 3]\nfor x in a:\n    if x < 3:\n        a.append(x)\n    if len(a) > 5:\n        break\nprint(len(a))",
    "options": [
      "5",
      "Error",
      "3",
      "6"
    ],
    "correctIndex": 3,
    "explanation": "Iterator của list duyệt theo chỉ số tăng dần và nhìn thấy các phần tử mới được `append`:\n• idx 0 (`x=1`): append 1 → `[1,2,3,1]` (len 4)\n• idx 1 (`x=2`): append 2 → `[1,2,3,1,2]` (len 5)\n• idx 2 (`x=3`): không append (len 5)\n• idx 3 (`x=1`): append 1 → `[1,2,3,1,2,1]` (len 6 > 5 → `break`). Kết quả `6`."
  },
  {
    "id": 23,
    "section": "Hardcore — Memory, Data Structures & Mutability",
    "part": 1,
    "title": "Cơ chế băm khóa Dictionary (1.0, 1 và True)",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "d = {}\nd[1.0] = 'Float'\nd[1] = 'Int'\nd[True] = 'Bool'\nprint(len(d), d[1.0])",
    "options": [
      "2 Int",
      "1 Bool",
      "3 Float",
      "3 Bool"
    ],
    "correctIndex": 1,
    "explanation": "Trong Python, `1.0 == 1 == True` và `hash(1.0) == hash(1) == hash(True)`. Dictionary coi cả ba là **cùng một khóa**: khóa ban đầu `1.0` được giữ nguyên nhưng giá trị bị ghi đè lần lượt từ `'Float'` → `'Int'` → `'Bool'`. Nên `len(d)` là `1` và `d[1.0]` là `'Bool'`."
  },
  {
    "id": 24,
    "section": "Hardcore — Memory, Data Structures & Mutability",
    "part": 1,
    "title": "Loại bỏ trùng lặp trong Set với 1, True và 1.0",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "print({1, True, 1.0})",
    "options": [
      "{1, 1.0}",
      "Error",
      "{1}",
      "{1, True, 1.0}"
    ],
    "correctIndex": 2,
    "explanation": "Tương tự `dict`, `set` kiểm tra trùng bằng cả `hash` và `==`. Vì `1 == True == 1.0` và có cùng mã băm, chỉ phần tử xuất hiện đầu tiên (`1`) được giữ lại trong tập hợp `{1}`."
  },
  {
    "id": 25,
    "section": "Hardcore — Memory, Data Structures & Mutability",
    "part": 1,
    "title": "Nhân bản danh sách lồng nhau bằng toán tử *",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "a = [[1]] * 2\na[0][0] = 2\nprint(a)",
    "options": [
      "[[2], [1]]",
      "Error",
      "[[1], [1]]",
      "[[2], [2]]"
    ],
    "correctIndex": 3,
    "explanation": "Phép nhân `[[1]] * 2` tạo ra danh sách gồm 2 phần tử cùng tham chiếu đến **một list con duy nhất** `[1]` trong bộ nhớ. Sửa `a[0][0] = 2` làm thay đổi chính list con chung đó nên `a` thành `[[2], [2]]`."
  },
  {
    "id": 26,
    "section": "Hardcore — Memory, Data Structures & Mutability",
    "part": 1,
    "title": "Shallow Copy (copy.copy) trên cấu trúc lồng nhau",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "import copy\na = [1, [2]]\nb = copy.copy(a)\na[1].append(3)\nprint(b)",
    "options": [
      "[1, [2]]",
      "Error",
      "[1, [2, 3]]",
      "[1, [2], 3]"
    ],
    "correctIndex": 2,
    "explanation": "`copy.copy(a)` chỉ tạo bản sao nông (shallow copy) cho list ngoài cùng, còn các đối tượng lồng bên trong (`a[1]`) vẫn chia sẻ cùng tham chiếu với `b[1]`. Do đó `a[1].append(3)` làm `b` trở thành `[1, [2, 3]]`. Muốn tách hẳn cần dùng `copy.deepcopy(a)`."
  },
  {
    "id": 27,
    "section": "Hardcore — Memory, Data Structures & Mutability",
    "part": 1,
    "title": "Phương thức dict.pop() kèm giá trị mặc định",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "d = {'a': 1}\nprint(d.pop('b', 2))",
    "options": [
      "None",
      "Error",
      "2",
      "1"
    ],
    "correctIndex": 2,
    "explanation": "`d.pop(key, default)` xóa và trả về giá trị ứng với `key` nếu có; nếu `key` không tồn tại thì trả về `default` (`2`) thay vì ném `KeyError`."
  },
  {
    "id": 28,
    "section": "Hardcore — Memory, Data Structures & Mutability",
    "part": 1,
    "title": "Tập hợp chứa các frozenset",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "s = {frozenset([1, 2]), frozenset([2, 1])}\nprint(len(s))",
    "options": [
      "1",
      "2",
      "Error",
      "0"
    ],
    "correctIndex": 0,
    "explanation": "`frozenset` là bất biến (hashable) nên có thể làm phần tử của `set`, và vì tập hợp không phân biệt thứ tự phần tử nên `frozenset([1, 2]) == frozenset([2, 1])`. Tập `s` chỉ có `1` phần tử duy nhất."
  },
  {
    "id": 29,
    "section": "Hardcore — Memory, Data Structures & Mutability",
    "part": 1,
    "title": "Định dạng chuỗi f-string với độ rộng và đệm số 0",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "x = 123.456\nprint(f'{x:06.1f}')",
    "options": [
      "0123.5",
      "123.4",
      "00123.5",
      "123.50"
    ],
    "correctIndex": 0,
    "explanation": "Đặc tả `:06.1f` làm tròn 1 chữ số thập phân (`123.5`, gồm 5 ký tự kể cả dấu chấm `.`), và đệm thêm chữ số `0` ở đầu cho đủ tổng độ rộng `6` ký tự → `'0123.5'`."
  },
  {
    "id": 30,
    "section": "Hardcore — Memory, Data Structures & Mutability",
    "part": 1,
    "title": "Phép gán vào Extended Slice (a[::2] = ...)",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "a = [0, 1, 2, 3, 4]\na[::2] = [10, 20, 30]\nprint(a)",
    "options": [
      "[10, 20, 30]",
      "[10, 20, 30, 3, 4]",
      "[10, 1, 20, 3, 30]",
      "Error"
    ],
    "correctIndex": 2,
    "explanation": "`a[::2]` chọn các vị trí chỉ số `0, 2, 4` (gồm 3 vị trí). Khi gán một iterable có đúng 3 phần tử `[10, 20, 30]`, Python thay thế lần lượt tại index 0, 2, 4 → `[10, 1, 20, 3, 30]`."
  },
  {
    "id": 31,
    "section": "Hardcore — Memory, Data Structures & Mutability",
    "part": 1,
    "title": "Xung đột tên biến trong Dictionary Comprehension 2 vòng lặp",
    "prompt": "Output của đoạn code sau là gì? (Chú ý cùng tên biến `x` ở cả 2 vòng `for`)",
    "code": "print({x: x * 2 for x in range(3) for x in range(2)})",
    "options": [
      "SyntaxError",
      "{0: 0, 1: 2}",
      "{0: 0, 1: 2, 2: 4}",
      "{0: 0, 2: 4}"
    ],
    "correctIndex": 1,
    "explanation": "Vòng lặp trong `for x in range(2)` ghi đè biến `x` của vòng lặp ngoài trong mỗi lượt chạy, nên biểu thức `x: x * 2` chỉ nhận `x = 0` và `x = 1` (lặp lại 3 lần). Kết quả cuối cùng là `{0: 0, 1: 2}`."
  },
  {
    "id": 32,
    "section": "Hardcore — Memory, Data Structures & Mutability",
    "part": 1,
    "title": "Thay đổi đối tượng khả biến nằm bên trong Tuple",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "t = ([],)\nt[0].extend([1])\nprint(t)",
    "options": [
      "None",
      "Error",
      "([1],)",
      "([],)"
    ],
    "correctIndex": 2,
    "explanation": "Tuple là bất biến về mặt tham chiếu (không thể gán lại `t[0] = ...`), nhưng phần tử `t[0]` bản thân nó là một `list` khả biến. Gọi phương thức `.extend([1])` thay đổi nội dung bên trong list đó mà không đổi địa chỉ tham chiếu, nên hợp lệ và in ra `([1],)`."
  },
  {
    "id": 33,
    "section": "Hardcore — Memory, Data Structures & Mutability",
    "part": 1,
    "title": "Cắt danh sách với start, stop, step (l[2:8:2])",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "l = list(range(10))\nprint(l[2:8:2])",
    "options": [
      "[2, 5, 8]",
      "[2, 3, 4]",
      "[2, 4, 6]",
      "[2, 4, 6, 8]"
    ],
    "correctIndex": 2,
    "explanation": "`l[2:8:2]` lấy phần tử từ chỉ số `start = 2` đến sát trước `stop = 8` (không bao gồm 8) với bước nhảy `step = 2` → các chỉ số `2, 4, 6`, cho kết quả `[2, 4, 6]`."
  },
  {
    "id": 34,
    "section": "Hardcore — Memory, Data Structures & Mutability",
    "part": 1,
    "title": "Sắp xếp danh sách với hàm khóa tuple (sorted key)",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "l = ['a', 'CCC', 'bb']\nprint(sorted(l, key=lambda x: (len(x), x)))",
    "options": [
      "['a', 'bb', 'CCC']",
      "['a', 'CCC', 'bb']",
      "['CCC', 'bb', 'a']",
      "Error"
    ],
    "correctIndex": 0,
    "explanation": "Hàm `key` trả về tuple `(độ_dài, chuỗi)`: `a` → `(1, 'a')`, `bb` → `(2, 'bb')`, `CCC` → `(3, 'CCC')`. Python so sánh phần tử đầu của tuple trước (theo độ dài tăng dần) rồi mới đến nội dung chuỗi → `['a', 'bb', 'CCC']`."
  },
  {
    "id": 35,
    "section": "Hardcore — Built-ins & Iterators",
    "part": 1,
    "title": "Hàm max() trên danh sách rỗng có tham số default",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "print(max([], default=0))",
    "options": [
      "Error",
      "[]",
      "None",
      "0"
    ],
    "correctIndex": 3,
    "explanation": "Gọi `max([])` bình thường sẽ ném `ValueError: max() iterable argument is empty`. Tuy nhiên khi truyền `default=0`, Python trả về giá trị mặc định `0` nếu iterable rỗng."
  },
  {
    "id": 36,
    "section": "Hardcore — Built-ins & Iterators",
    "part": 1,
    "title": "Hàm any() và all() trên danh sách rỗng",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "print(any([]), all([]))",
    "options": [
      "True False",
      "False True",
      "False False",
      "True True"
    ],
    "correctIndex": 1,
    "explanation": "• `any([])` tìm xem có ít nhất 1 phần tử đúng không → không có nên `False`.\n• `all([])` kiểm tra có phần tử nào sai không (chân lý rỗng - vacuous truth) → không có phần tử nào sai nên trả về `True`."
  },
  {
    "id": 37,
    "section": "Hardcore — Built-ins & Iterators",
    "part": 1,
    "title": "So sánh độ dài chuỗi ASCII (str) và chuỗi byte (bytes)",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "print(len('abc') == len(b'abc'))",
    "options": [
      "False",
      "None",
      "Error",
      "True"
    ],
    "correctIndex": 3,
    "explanation": "Với các ký tự ASCII thuần túy `'abc'`, mỗi ký tự chiếm đúng 1 byte. Do đó `len('abc') == 3` và `len(b'abc') == 3`, phép so sánh `3 == 3` trả về `True`."
  },
  {
    "id": 38,
    "section": "Hardcore — Built-ins & Iterators",
    "part": 1,
    "title": "Tính lười (Lazy Evaluation) của đối tượng map()",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "m = map(lambda x: x, [1])\nprint(m == [1])",
    "options": [
      "False",
      "Error",
      "None",
      "True"
    ],
    "correctIndex": 0,
    "explanation": "Trong Python 3, `map()` trả về một **iterator object** (đánh giá lười) chứ không phải `list`. Một đối tượng `map` không bằng đối tượng `list` `[1]`, nên `m == [1]` trả về `False`."
  },
  {
    "id": 39,
    "section": "Hardcore — Built-ins & Iterators",
    "part": 1,
    "title": "Đối tượng range() kích thước lớn trong Python 3",
    "prompt": "Output của đoạn code sau trên Python 3 (64-bit) là gì?",
    "code": "r = range(10**10)\nprint(len(r))",
    "options": [
      "MemoryError",
      "10000000000",
      "10",
      "Error"
    ],
    "correctIndex": 1,
    "explanation": "`range` trong Python 3 là đối tượng sequence lười (chỉ lưu `start`, `stop`, `step`, không cấp phát mảng 10 tỷ phần tử trong RAM) và tính `len(r)` theo công thức toán học trong `O(1)`. Trên hệ 64-bit (`10**10 < 2**63 - 1`), kết quả in ngay `10000000000`."
  },
  {
    "id": 40,
    "section": "Hardcore — OOP & Data Model",
    "part": 1,
    "title": "Kiểu của một Class (type(A))",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "class A:\n    pass\n\nprint(type(A))",
    "options": [
      "<class 'type'>",
      "<class 'object'>",
      "Error",
      "<class 'A'>"
    ],
    "correctIndex": 0,
    "explanation": "Trong Python, bản thân mỗi class cũng là một object được tạo bởi metaclass mặc định là `type`. Vì vậy `type(A)` in ra `<class 'type'>` (còn `type(A())` mới là `<class '__main__.A'>`)."
  },
  {
    "id": 41,
    "section": "Hardcore — OOP & Data Model",
    "part": 1,
    "title": "Đa kế thừa kim cương và thứ tự MRO (Diamond Problem)",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "class A:\n    def f(self):\n        return 1\n\nclass B(A):\n    pass\n\nclass C(A):\n    def f(self):\n        return 2\n\nclass D(B, C):\n    pass\n\nprint(D().f())",
    "options": [
      "Both",
      "2",
      "1",
      "Error"
    ],
    "correctIndex": 1,
    "explanation": "Theo thuật toán C3 Linearization, thứ tự tìm kiếm phương thức (MRO) của `D` là `D → B → C → A → object`. `B` không định nghĩa lại `f`, nên Python tìm sang `C` trước khi lên `A`, và gọi `C.f()` trả về `2`."
  },
  {
    "id": 42,
    "section": "Hardcore — OOP & Data Model",
    "part": 1,
    "title": "Gọi hàm khởi tạo lớp cha bằng super().__init__()",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "class A:\n    def __init__(self, x):\n        self.x = x\n\nclass B(A):\n    def __init__(self, x):\n        super().__init__(x + 1)\n\nprint(B(1).x)",
    "options": [
      "3",
      "2",
      "1",
      "0"
    ],
    "correctIndex": 1,
    "explanation": "Khi khởi tạo `B(1)`, `B.__init__` nhận `x = 1` rồi gọi `super().__init__(1 + 1)` tức `A.__init__(self, 2)`. Do đó thuộc tính `self.x` được gán bằng `2`."
  },
  {
    "id": 43,
    "section": "Hardcore — OOP & Data Model",
    "part": 1,
    "title": "Che khuất biến lớp bằng biến thực thể (Attribute Shadowing)",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "class A:\n    x = 1\n\na = A()\nb = A()\na.x = 2\nA.x = 3\nprint(a.x, b.x)",
    "options": [
      "2 3",
      "2 1",
      "3 3",
      "2 2"
    ],
    "correctIndex": 0,
    "explanation": "`a.x = 2` tạo một thuộc tính riêng trên dictionary của instance `a` (`a.__dict__['x'] = 2`), che khuất biến lớp `A.x`. Trong khi đó `b` không có thuộc tính `x` riêng nên tra cứu ngược lên lớp `A.x` (đã cập nhật thành `3`). Kết quả: `2 3`."
  },
  {
    "id": 44,
    "section": "Hardcore — OOP & Data Model",
    "part": 1,
    "title": "Cơ chế Name Mangling với thuộc tính hai gạch dưới (__x)",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "class A:\n    __x = 1\n\nclass B(A):\n    pass\n\ntry:\n    print(B._A__x)\nexcept:\n    print('Err')",
    "options": [
      "Err",
      "None",
      "0",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "Thuộc tính bắt đầu bằng hai dấu gạch dưới `__x` trong class `A` không thực sự ẩn tuyệt đối, mà bị Python đổi tên (name mangling) thành `_A__x`. Lớp con `B` kế thừa thuộc tính này nên `B._A__x` truy cập hợp lệ và in ra `1`."
  },
  {
    "id": 45,
    "section": "Hardcore — OOP & Data Model",
    "part": 1,
    "title": "Xác định tính đúng/sai của Object qua __len__",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "class A:\n    def __len__(self):\n        return 0\n\nprint(bool(A()))",
    "options": [
      "None",
      "False",
      "True",
      "Error"
    ],
    "correctIndex": 1,
    "explanation": "Khi gọi `bool(obj)`, Python ưu tiên tìm `obj.__bool__()`. Nếu không có `__bool__`, Python fallback sang gọi `obj.__len__()` và coi độ dài `0` là `False` (khác `0` là `True`)."
  },
  {
    "id": 46,
    "section": "Hardcore — OOP & Data Model",
    "part": 1,
    "title": "Sự khác biệt giữa isinstance() và phép so sánh type()",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "class A:\n    pass\n\nclass B(A):\n    pass\n\nprint(isinstance(B(), A), type(B()) == A)",
    "options": [
      "True True",
      "True False",
      "False False",
      "False True"
    ],
    "correctIndex": 1,
    "explanation": "`isinstance(B(), A)` có xét quan hệ kế thừa (vì `B` kế thừa `A` nên trả về `True`), còn `type(B()) == A` kiểm tra chính xác kiểu trực tiếp (`B == A` là `False`)."
  },
  {
    "id": 47,
    "section": "Hardcore — OOP & Data Model",
    "part": 1,
    "title": "Phương thức tĩnh @staticmethod",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "class A:\n    @staticmethod\n    def f(x):\n        return x * 2\n\nprint(A.f(5))",
    "options": [
      "Error (Missing self)",
      "None",
      "10",
      "5"
    ],
    "correctIndex": 2,
    "explanation": "`@staticmethod` định nghĩa hàm nằm trong không gian tên của class nhưng không tự động truyền `self` hay `cls`. Gọi `A.f(5)` truyền thẳng `x = 5` và trả về `10`."
  },
  {
    "id": 48,
    "section": "Hardcore — OOP & Data Model",
    "part": 1,
    "title": "Phương thức lớp @classmethod làm Factory trên lớp kế thừa",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "class A:\n    val = 1\n    @classmethod\n    def create(cls):\n        return cls().val\n\nclass B(A):\n    val = 2\n\nprint(B.create())",
    "options": [
      "None",
      "Error",
      "1",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "Với `@classmethod`, tham số đầu tiên `cls` nhận chính class dùng để gọi phương thức. Khi gọi `B.create()`, `cls` là `B`, nên `cls().val` tạo thực thể của `B` và lấy `B.val` bằng `2`."
  },
  {
    "id": 49,
    "section": "Hardcore — OOP & Data Model",
    "part": 1,
    "title": "Thuộc tính chỉ đọc với @property không có setter",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "class A:\n    @property\n    def x(self):\n        return 1\n\na = A()\ntry:\n    a.x = 2\nexcept:\n    print('Err')",
    "options": [
      "None",
      "a.x trở thành 2",
      "Err",
      "Không có gì xảy ra"
    ],
    "correctIndex": 2,
    "explanation": "`@property` tạo một data descriptor chỉ có getter mà chưa định nghĩa `@x.setter`. Cố tình gán `a.x = 2` sẽ ném `AttributeError`, nhảy vào khối `except` và in `'Err'`."
  },
  {
    "id": 50,
    "section": "Hardcore — OOP & Data Model",
    "part": 1,
    "title": "Giới hạn thuộc tính động bằng __slots__",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "class A:\n    __slots__ = ['x']\n\na = A()\ntry:\n    a.y = 1\nexcept:\n    print('Err')",
    "options": [
      "Warn",
      "None",
      "Err",
      "y được gán bằng 1"
    ],
    "correctIndex": 2,
    "explanation": "Khai báo `__slots__ = ['x']` loại bỏ `__dict__` mặc định của thực thể để tiết kiệm RAM và chỉ cho phép thuộc tính nằm trong danh sách `['x']`. Gán `a.y = 1` gây `AttributeError` → in `'Err'`."
  },
  {
    "id": 51,
    "section": "Hardcore — OOP & Data Model",
    "part": 1,
    "title": "Cơ chế khởi tạo đối tượng: __new__ so với __init__",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "class A:\n    def __new__(cls):\n        return 1\n    def __init__(self):\n        print('Init')\n\nprint(A())",
    "options": [
      "Error",
      "Init rồi 1",
      "1",
      "Init rồi None"
    ],
    "correctIndex": 2,
    "explanation": "`__new__` chịu trách nhiệm tạo và trả về thực thể mới. Nếu `__new__` trả về một giá trị **không phải** instance của `cls` (ở đây trả về số nguyên `1`), Python sẽ **bỏ qua không gọi** `__init__` và trả thẳng kết quả `1`."
  },
  {
    "id": 52,
    "section": "Hardcore — OOP & Data Model",
    "part": 1,
    "title": "Metaclass của kiểu tích hợp sẵn: type(int)",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "print(type(int))",
    "options": [
      "class",
      "int",
      "object",
      "<class 'type'>"
    ],
    "correctIndex": 3,
    "explanation": "`int` là một class tích hợp sẵn (built-in type). Giống mọi class khác trong Python, kiểu của bản thân class `int` là metaclass `<class 'type'>`."
  },
  {
    "id": 53,
    "section": "Hardcore — OOP & Data Model",
    "part": 1,
    "title": "Tính băm được (Hashability) của Tuple chứa List",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "t = (1, [2])\ntry:\n    {t: 1}\nexcept:\n    print('Err')",
    "options": [
      "Không lỗi",
      "{(1, [2]): 1}",
      "None",
      "Err"
    ],
    "correctIndex": 3,
    "explanation": "Một tuple chỉ hashable (dùng làm khóa dict / phần tử set được) khi **tất cả** các phần tử bên trong nó đều hashable. Vì `[2]` là `list` khả biến (unhashable), `{t: 1}` ném `TypeError: unhashable type: 'list'` → in `'Err'`."
  },
  {
    "id": 54,
    "section": "Hardcore — OOP & Data Model",
    "part": 1,
    "title": "Nạp chồng toán tử so sánh bằng (__eq__)",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "class A:\n    def __eq__(self, o):\n        return True\n\nprint(A() == 1)",
    "options": [
      "False",
      "Error",
      "None",
      "True"
    ],
    "correctIndex": 3,
    "explanation": "Phép so sánh `A() == 1` gọi `A.__eq__(A(), 1)`. Vì phương thức này luôn trả về `True` với mọi đối số `o`, kết quả in ra `True`."
  },
  {
    "id": 55,
    "section": "Hardcore — OOP & Data Model",
    "part": 1,
    "title": "Biến thực thể thành hàm gọi được nhờ __call__",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "class A:\n    def __call__(self):\n        return 1\n\nprint(A()())",
    "options": [
      "1",
      "None",
      "A object",
      "Error"
    ],
    "correctIndex": 0,
    "explanation": "`A()` khởi tạo một instance của lớp `A`. Nhờ định nghĩa phương thức đặc biệt `__call__`, bản thân instance đó có thể được gọi như một hàm `A()()`, trả về `1`."
  },
  {
    "id": 56,
    "section": "Hardcore — OOP & Data Model",
    "part": 1,
    "title": "Danh sách thứ tự MRO đầy đủ với D.mro()",
    "prompt": "Thứ tự các lớp trong kết quả của `D.mro()` là gì?",
    "code": "class A: pass\nclass B(A): pass\nclass C(A): pass\nclass D(B, C): pass\n\nprint(D.mro())",
    "options": [
      "[D, B, A, C]",
      "[D, B, C, A, object]",
      "[D, B, C]",
      "[D, A, B, C]"
    ],
    "correctIndex": 1,
    "explanation": "Thuật toán C3 Linearization bảo toàn thứ tự khai báo lớp cha `(B, C)` và đảm bảo lớp cơ sở chung `A` chỉ được xét sau khi tất cả các lớp con của nó (`B` và `C`) đã được xét, kết thúc bằng lớp gốc `object`: `[D, B, C, A, object]`."
  },
  {
    "id": 57,
    "section": "Hardcore — OOP & Data Model",
    "part": 1,
    "title": "Phương thức hủy __del__ và bộ đếm tham chiếu",
    "prompt": "Trong CPython, output của đoạn code sau là gì?",
    "code": "class A:\n    def __del__(self):\n        print('Bye')\n\na = A()\ndel a",
    "options": [
      "Bye",
      "Error",
      "None",
      "Không in gì"
    ],
    "correctIndex": 0,
    "explanation": "Trong CPython (sử dụng reference counting), `a` là tham chiếu duy nhất đến đối tượng `A()`. Khi chạy `del a`, số tham chiếu về `0` ngay lập tức, đối tượng bị thu hồi và phương thức `__del__` được gọi in ra `'Bye'`."
  },
  {
    "id": 58,
    "section": "Hardcore — OOP & Data Model",
    "part": 1,
    "title": "Khởi tạo lớp trừu tượng (Abstract Base Class)",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "from abc import ABC, abstractmethod\n\nclass A(ABC):\n    @abstractmethod\n    def f(self):\n        pass\n\ntry:\n    A()\nexcept:\n    print('Err')",
    "options": [
      "Tạo được đối tượng A",
      "Crash",
      "Err",
      "None"
    ],
    "correctIndex": 2,
    "explanation": "Lớp kế thừa `ABC` có chứa ít nhất một `@abstractmethod` chưa được cài đặt không thể khởi tạo trực tiếp. Gọi `A()` ném `TypeError: Can't instantiate abstract class A...` → vào `except` in `'Err'`."
  },
  {
    "id": 59,
    "section": "Hardcore — OOP & Data Model",
    "part": 1,
    "title": "Gán lại biến lớp trên lớp con (B.x = 2)",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "class A:\n    x = 1\n\nclass B(A):\n    pass\n\nB.x = 2\nprint(A.x, B.x)",
    "options": [
      "2 1",
      "2 2",
      "1 1",
      "1 2"
    ],
    "correctIndex": 3,
    "explanation": "`B.x = 2` tạo thuộc tính `x` mới trong namespace của riêng lớp `B` chứ không sửa đổi `A.x` của lớp cha. Do đó `A.x` vẫn là `1`, còn `B.x` là `2`."
  },
  {
    "id": 60,
    "section": "Hardcore — OOP & Data Model",
    "part": 1,
    "title": "Ghi đè __init__ khi không gọi super()",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "class A:\n    def __init__(self):\n        print('A')\n\nclass B(A):\n    def __init__(self):\n        print('B')\n\nB()",
    "options": [
      "Error",
      "B rồi A",
      "A rồi B",
      "B"
    ],
    "correctIndex": 3,
    "explanation": "Khác với C++ hay Java, Python **không tự động** gọi `__init__` của lớp cha nếu lớp con định nghĩa lại `__init__` mà không gọi `super().__init__()`. Do đó chỉ có `'B'` được in ra."
  },
  {
    "id": 61,
    "section": "Hardcore — Algorithms & Complexity",
    "part": 1,
    "title": "Độ phức tạp thời gian của vòng lặp nhân đôi bước nhảy",
    "prompt": "Độ phức tạp thời gian (Big-O) của đoạn code sau theo `n` là gì?",
    "code": "for i in range(n):\n    j = 1\n    while j < n:\n        j *= 2",
    "options": [
      "O(n^2)",
      "O(n log n)",
      "O(n)",
      "O(log n)"
    ],
    "correctIndex": 1,
    "explanation": "Vòng lặp ngoài chạy `n` lần. Vòng lặp `while` bên trong nhân đôi `j` mỗi bước (`1, 2, 4, 8, ..., < n`) nên chạy `log2(n)` lần cho mỗi giá trị `i`. Tổng độ phức tạp là `O(n log n)`."
  },
  {
    "id": 62,
    "section": "Hardcore — Algorithms & Complexity",
    "part": 1,
    "title": "Độ phức tạp của hàm đệ quy phân nhánh đôi",
    "prompt": "Độ phức tạp thời gian của hàm đệ quy sau là gì?",
    "code": "def f(n):\n    if n <= 1:\n        return 1\n    return f(n - 1) + f(n - 1)",
    "options": [
      "O(n)",
      "O(log n)",
      "O(2^n)",
      "O(n^2)"
    ],
    "correctIndex": 2,
    "explanation": "Mỗi lời gọi `f(n)` sinh ra **2 lời gọi độc lập** `f(n - 1)`, tạo thành cây nhị phân đầy đủ chiều cao `n` với hệ thức truy hồi `T(n) = 2T(n-1) + O(1)` → độ phức tạp hàm mũ `O(2^n)`."
  },
  {
    "id": 63,
    "section": "Hardcore — Algorithms & Complexity",
    "part": 1,
    "title": "Cấu trúc dữ liệu tìm kiếm nhanh nhất (Average Case)",
    "prompt": "Trong Python, cấu trúc dữ liệu nào cho tốc độ tra cứu phần tử nhanh nhất trong trường hợp trung bình (Average case)?",
    "code": null,
    "options": [
      "Dictionary (Hash Map)",
      "Ordered List",
      "Tuple",
      "List"
    ],
    "correctIndex": 0,
    "explanation": "`dict` (và `set`) được cài đặt bằng bảng băm (Hash Table), cho độ phức tạp tìm kiếm trung bình `O(1)`, nhanh hơn duyệt tuần tự `O(n)` trên List/Tuple hay tìm kiếm nhị phân `O(log n)` trên danh sách đã sắp xếp."
  },
  {
    "id": 64,
    "section": "Hardcore — Algorithms & Complexity",
    "part": 1,
    "title": "Tính ổn định của thuật toán sắp xếp (Stable Sort)",
    "prompt": "Thuật toán sắp xếp kinh điển nào dưới đây là thuật toán sắp xếp ổn định (Stable Sort)?",
    "code": null,
    "options": [
      "Selection Sort",
      "Heap Sort",
      "Quick Sort",
      "Merge Sort"
    ],
    "correctIndex": 3,
    "explanation": "**Merge Sort** giữ nguyên thứ tự tương đối ban đầu của các phần tử có giá trị bằng nhau khi trộn hai nửa mảng, nên là **Stable Sort**. Quick Sort, Heap Sort và Selection Sort chuẩn đều không ổn định (Unstable)."
  },
  {
    "id": 65,
    "section": "Hardcore — Algorithms & Complexity",
    "part": 1,
    "title": "Nguyên nhân gây tràn ngăn xếp (Stack Overflow / RecursionError)",
    "prompt": "Lỗi tràn ngăn xếp khi viết hàm đệ quy thường xảy ra nhất do thiếu thành phần nào?",
    "code": null,
    "options": [
      "RAM vật lý",
      "Tốc độ CPU",
      "Base case (Điều kiện dừng)",
      "Dung lượng ổ cứng"
    ],
    "correctIndex": 2,
    "explanation": "Nếu hàm đệ quy thiếu **Base case (điều kiện dừng)** hoặc bước đệ quy không tiến về điều kiện dừng, các khung hàm (stack frames) sẽ chất chồng vô hạn trên Call Stack gây `RecursionError` (Stack Overflow)."
  },
  {
    "id": 66,
    "section": "Hardcore — Algorithms & Complexity",
    "part": 1,
    "title": "Ưu điểm chính của Đệ quy so với Vòng lặp",
    "prompt": "Đệ quy có ưu điểm nổi bật nào so với vòng lặp thông thường?",
    "code": null,
    "options": [
      "Không bao giờ gặp lỗi",
      "Chạy nhanh hơn vòng lặp",
      "Code gọn gàng, tự nhiên hơn với bài toán chia để trị / cấu trúc cây",
      "Tốn ít bộ nhớ RAM hơn"
    ],
    "correctIndex": 2,
    "explanation": "Đệ quy thường tốn thêm bộ nhớ Call Stack và chi phí gọi hàm so với vòng lặp, nhưng giúp diễn đạt các bài toán có bản chất tự đồng dạng như duyệt Cây, Đồ thị (DFS), Chia để trị, Quay lui ngắn gọn và dễ hiểu hơn rất nhiều."
  },
  {
    "id": 67,
    "section": "Hardcore — Algorithms & Complexity",
    "part": 1,
    "title": "Bài toán Tháp Hà Nội 3 tầng",
    "prompt": "Dời toàn bộ 3 đĩa trong bài toán Tháp Hà Nội sang cọc đích đúng quy tắc cần tối thiểu bao nhiêu bước?",
    "code": null,
    "options": [
      "9",
      "8",
      "5",
      "7"
    ],
    "correctIndex": 3,
    "explanation": "Số bước tối thiểu cho bài toán Tháp Hà Nội `n` đĩa là `2^n - 1`. Với `n = 3`, số bước tối thiểu là `2^3 - 1 = 7` bước."
  },
  {
    "id": 68,
    "section": "Hardcore — Algorithms & Complexity",
    "part": 1,
    "title": "Vết so sánh của Tìm kiếm nhị phân (Binary Search)",
    "prompt": "Tìm kiếm nhị phân số `8` trên mảng đã sắp xếp `[1, 3, 5, 7, 9]` (với `mid = (left + right) // 2`). Các phần tử được đem ra so sánh lần lượt là?",
    "code": "arr = [1, 3, 5, 7, 9]  # tìm target = 8",
    "options": [
      "9, 7, 5",
      "5, 7, 9",
      "1, 3, 5",
      "5, 9"
    ],
    "correctIndex": 1,
    "explanation": "• Lần 1: `left=0, right=4` → `mid = (0+4)//2 = 2` → so sánh `arr[2] = 5` (`8 > 5` → `left = 3`).\n• Lần 2: `left=3, right=4` → `mid = (3+4)//2 = 3` → so sánh `arr[3] = 7` (`8 > 7` → `left = 4`).\n• Lần 3: `left=4, right=4` → `mid = (4+4)//2 = 4` → so sánh `arr[4] = 9` (`8 < 9` → `right = 3`, dừng). Thứ tự là `5, 7, 9`."
  },
  {
    "id": 69,
    "section": "Hardcore — Algorithms & Complexity",
    "part": 1,
    "title": "Thuật toán đứng sau list.sort() và sorted() của Python",
    "prompt": "Phương thức `list.sort()` và hàm `sorted()` trong CPython sử dụng thuật toán sắp xếp nào?",
    "code": null,
    "options": [
      "BubbleSort",
      "QuickSort",
      "Timsort (Merge Sort + Insertion Sort)",
      "MergeSort thuần"
    ],
    "correctIndex": 2,
    "explanation": "Python dùng **Timsort** (do Tim Peters thiết kế; từ Python 3.11 tối ưu thêm thành Powersort dựa trên nền Timsort) — kết hợp ưu điểm của Merge Sort và Insertion Sort trên các đoạn con đã có thứ tự (runs), đạt `O(n)` ở best case và `O(n log n)` ở worst case."
  },
  {
    "id": 70,
    "section": "Hardcore — Algorithms & Complexity",
    "part": 1,
    "title": "So sánh độ phức tạp toán tử `in` trên List và Set",
    "prompt": "Độ phức tạp thời gian trung bình của `x in my_list` so với `x in my_set` là gì?",
    "code": null,
    "options": [
      "List O(1), Set O(n)",
      "List O(log n), Set O(1)",
      "List O(n), Set O(1)",
      "Ngang nhau"
    ],
    "correctIndex": 2,
    "explanation": "Kiểm tra `x in my_list` phải quét tuần tự từng phần tử tốn `O(n)`, trong khi `x in my_set` băm khóa `hash(x)` và tra trực tiếp trong bảng băm chỉ mất trung bình `O(1)`."
  },
  {
    "id": 71,
    "section": "Hardcore — Algorithms & Complexity",
    "part": 1,
    "title": "Khi nào nên dùng Generator thay vì List?",
    "prompt": "Trong trường hợp nào nên ưu tiên sử dụng Generator thay vì List?",
    "code": null,
    "options": [
      "Khi xử lý luồng dữ liệu lớn để tiết kiệm RAM",
      "Khi dữ liệu rất nhỏ và cần duyệt lại nhiều lần",
      "Khi cần truy cập ngẫu nhiên theo chỉ số index",
      "Khi cần sắp xếp toàn bộ phần tử"
    ],
    "correctIndex": 0,
    "explanation": "Generator sinh từng phần tử một theo yêu cầu (lazy evaluation) với bộ nhớ `O(1)`, rất lý tưởng khi đọc file lớn hoặc xử lý pipeline nhiều triệu bản ghi mà không cần nạp toàn bộ vào RAM như List."
  },
  {
    "id": 72,
    "section": "Hardcore — Algorithms & Complexity",
    "part": 1,
    "title": "Độ phức tạp tìm phần tử nhỏ nhất trên Set: min(set)",
    "prompt": "Độ phức tạp thời gian của lời gọi `min(s)` với `s` là một Python `set` có `n` phần tử là bao nhiêu?",
    "code": null,
    "options": [
      "O(n)",
      "O(log n)",
      "O(n^2)",
      "O(1)"
    ],
    "correctIndex": 0,
    "explanation": "`set` trong Python là bảng băm **không có thứ tự** (không phải cây tìm kiếm cân bằng hay min-heap), nên `min(s)` bắt buộc phải duyệt qua toàn bộ `n` phần tử để tìm giá trị nhỏ nhất → `O(n)`."
  },
  {
    "id": 73,
    "section": "Hardcore — Algorithms & Complexity",
    "part": 1,
    "title": "Nhược điểm dùng List làm Queue khi gọi pop(0)",
    "prompt": "Cài đặt hàng đợi (Queue) bằng Python `list` gặp nhược điểm hiệu năng gì khi lấy phần tử đầu bằng `pop(0)`?",
    "code": null,
    "options": [
      "Không xóa được phần tử đầu",
      "Tốn O(n) do phải dịch chuyển toàn bộ phần tử phía sau sang trái",
      "Tốn O(1) bộ nhớ phụ",
      "Không có nhược điểm"
    ],
    "correctIndex": 1,
    "explanation": "Python `list` được cài đặt bằng mảng động liên tiếp (dynamic array). Xóa phần tử ở chỉ số `0` (`pop(0)`) buộc toàn bộ `n - 1` phần tử còn lại phải dời sang trái 1 ô nhớ, mất thời gian `O(n)`."
  },
  {
    "id": 74,
    "section": "Hardcore — Algorithms & Complexity",
    "part": 1,
    "title": "Cấu trúc chuẩn cài đặt Queue O(1) ở cả hai đầu",
    "prompt": "Để cài đặt Hàng đợi (Queue / Deque) thêm và lấy phần tử hiệu quả `O(1)` ở cả hai đầu trong Python, ta dùng lớp nào?",
    "code": null,
    "options": [
      "tuple",
      "set",
      "collections.deque",
      "list"
    ],
    "correctIndex": 2,
    "explanation": "`collections.deque` (double-ended queue) được cài đặt bằng danh sách liên kết kép các khối mảng, hỗ trợ `append()`, `appendleft()`, `pop()` và `popleft()` đều đạt độ phức tạp `O(1)`."
  },
  {
    "id": 75,
    "section": "Hardcore — Algorithms & Complexity",
    "part": 1,
    "title": "Ứng dụng của thuật toán Dijkstra",
    "prompt": "Thuật toán Dijkstra được sử dụng để giải quyết bài toán nào?",
    "code": null,
    "options": [
      "Sắp xếp mảng",
      "Tìm kiếm chuỗi con",
      "Mã hóa dữ liệu",
      "Tìm đường đi ngắn nhất trên đồ thị trọng số không âm"
    ],
    "correctIndex": 3,
    "explanation": "Thuật toán **Dijkstra** dùng để tìm đường đi ngắn nhất từ một đỉnh nguồn tới các đỉnh còn lại trên đồ thị có trọng số cạnh không âm."
  },
  {
    "id": 76,
    "section": "Hardcore — Algorithms & Complexity",
    "part": 1,
    "title": "Trường hợp xấu nhất của Cây tìm kiếm nhị phân (BST)",
    "prompt": "Cây tìm kiếm nhị phân (BST) không tự cân bằng trong trường hợp xấu nhất (suy biến lệch hẳn sang 1 bên) có độ phức tạp tìm kiếm là?",
    "code": null,
    "options": [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n log n)"
    ],
    "correctIndex": 2,
    "explanation": "Khi chèn dữ liệu đã sắp xếp tăng/giảm dần vào BST thường, cây suy biến thành danh sách liên kết đơn có chiều cao `n`, làm thao tác tìm kiếm giảm xuống `O(n)`."
  },
  {
    "id": 77,
    "section": "Hardcore — Algorithms & Complexity",
    "part": 1,
    "title": "Cơ chế xử lý đụng độ băm (Hash Collision) trong Python dict",
    "prompt": "CPython xử lý va chạm mã băm (hash collision) bên trong `dict` bằng kỹ thuật nào?",
    "code": null,
    "options": [
      "Địa chỉ mở và dò tìm (Open Addressing / Probing)",
      "Danh sách liên kết (Separate Chaining / Linked List)",
      "Bỏ qua phần tử bị trùng",
      "Báo lỗi Crash"
    ],
    "correctIndex": 0,
    "explanation": "Bảng băm của CPython `dict` không dùng linked list cho từng bucket mà dùng **Open Addressing** với hàm dò ngẫu nhiên giả (perturb probing) ngay trên mảng bảng chỉ mục nén (compact hash table)."
  },
  {
    "id": 78,
    "section": "Hardcore — Algorithms & Complexity",
    "part": 1,
    "title": "Độ phức tạp tính số Fibonacci bằng Quy hoạch động",
    "prompt": "Tính số Fibonacci thứ `n` bằng Quy hoạch động (Dynamic Programming / Memoization) có độ phức tạp thời gian là?",
    "code": null,
    "options": [
      "O(1)",
      "O(2^n)",
      "O(n^2)",
      "O(n)"
    ],
    "correctIndex": 3,
    "explanation": "Nhờ lưu lại kết quả các bài toán con từ `0` đến `n` (mỗi trạng thái chỉ tính đúng 1 lần mất `O(1)` phép cộng), độ phức tạp giảm từ `O(2^n)` của đệ quy ngây thơ xuống `O(n)`."
  },
  {
    "id": 79,
    "section": "Hardcore — Algorithms & Complexity",
    "part": 1,
    "title": "Phân loại thuật toán K-Means trong Học máy",
    "prompt": "Thuật toán K-Means thuộc nhóm phương pháp học máy (Machine Learning) nào?",
    "code": null,
    "options": [
      "Học tăng cường (Reinforcement Learning)",
      "Học không giám sát — Phân cụm (Unsupervised Clustering)",
      "Học sâu (Deep Learning)",
      "Học có giám sát (Supervised Learning)"
    ],
    "correctIndex": 1,
    "explanation": "K-Means tự động gom nhóm dữ liệu chưa gán nhãn thành `K` cụm dựa trên khoảng cách tới tâm cụm, thuộc nhóm **Học không giám sát (Unsupervised Learning)**."
  },
  {
    "id": 80,
    "section": "Hardcore — Algorithms & Complexity",
    "part": 1,
    "title": "Độ phức tạp của 3 vòng lặp for lồng nhau",
    "prompt": "Ba vòng lặp `for` lồng nhau độc lập cùng duyệt `range(n)` có độ phức tạp thời gian là?",
    "code": "for i in range(n):\n    for j in range(n):\n        for k in range(n):\n            pass",
    "options": [
      "O(n^3)",
      "O(n^2)",
      "O(n)",
      "O(log n)"
    ],
    "correctIndex": 0,
    "explanation": "Mỗi vòng lặp chạy `n` lần lồng nhau độc lập tạo ra `n * n * n = n^3` bước thực thi → độ phức tạp `O(n^3)`."
  },
  {
    "id": 81,
    "section": "Hardcore — Python Internals & Edge Cases",
    "part": 1,
    "title": "So sánh định danh (is) với số nguyên 256 và 300 trong Shell",
    "prompt": "Khi gõ từng lệnh trong Python interactive shell chuẩn (CPython), output là gì?",
    "code": "a = 256; b = 256\nc = 300; d = 300\nprint(a is b, c is d)",
    "options": [
      "True True",
      "True False",
      "False True",
      "False False"
    ],
    "correctIndex": 1,
    "explanation": "Trong interactive shell chuẩn, các số nguyên trong đoạn `[-5, 256]` dùng chung singleton object được cache sẵn nên `a is b` là `True`; `300` nằm ngoài khoảng cache nên hai phép gán riêng rẽ tạo hai object khác nhau (`c is d` là `False`)."
  },
  {
    "id": 82,
    "section": "Hardcore — Python Internals & Edge Cases",
    "part": 1,
    "title": "Thời điểm tính giá trị tham số mặc định (x=time.time())",
    "prompt": "Khi gọi hàm `f()` nhiều lần cách nhau vài giây (không truyền đối số), điều gì xảy ra với giá trị in ra?",
    "code": "import time\ndef f(x=time.time()):\n    print(x)",
    "options": [
      "Báo lỗi RuntimeError",
      "In ra None",
      "Thời gian thay đổi tăng dần mỗi lần gọi",
      "Thời gian giữ nguyên như nhau ở mọi lần gọi"
    ],
    "correctIndex": 3,
    "explanation": "Biểu thức tham số mặc định `time.time()` chỉ được gọi **đúng 1 lần** khi Python thực thi dòng `def f(...)`. Mọi lời gọi `f()` về sau đều dùng lại con số timestamp cố định đã lưu đó."
  },
  {
    "id": 83,
    "section": "Hardcore — Python Internals & Edge Cases",
    "part": 1,
    "title": "Quy tắc LEGB: Phạm vi Class không bao đóng phương thức",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "x = 1\nclass A:\n    x = 2\n    y = x\n    def f(self):\n        return x\n\nprint(A.y, A().f())",
    "options": [
      "2 1",
      "1 2",
      "2 2",
      "1 1"
    ],
    "correctIndex": 0,
    "explanation": "• Khi chạy thân `class A`, `y = x` dùng biến `x = 2` ngay trong namespace của class → `A.y == 2`.\n• Tuy nhiên trong quy tắc **LEGB** (Local → Enclosing function → Global → Built-in), thân `class` **không phải** enclosing scope của các phương thức bên trong! Do đó `return x` trong `f(self)` bỏ qua `A.x` và tìm thẳng ra biến toàn cục `x = 1` (muốn lấy `2` phải viết `self.x` hoặc `A.x`)."
  },
  {
    "id": 84,
    "section": "Hardcore — Python Internals & Edge Cases",
    "part": 1,
    "title": "Vòng đời biến ngoại lệ `e` sau khối except",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "try:\n    1 / 0\nexcept Exception as e:\n    pass\n\nprint('e' in locals())",
    "options": [
      "Error",
      "False",
      "True",
      "None"
    ],
    "correctIndex": 1,
    "explanation": "Trong Python 3, biến `e` trong `except Exception as e:` sẽ tự động bị xóa (`del e`) ngay khi thoát khỏi khối `except` để tránh giữ tham chiếu vòng tới stack frame của traceback. Vì vậy `'e' in locals()` trả về `False`."
  },
  {
    "id": 85,
    "section": "Hardcore — Python Internals & Edge Cases",
    "part": 1,
    "title": "Rò rỉ biến chạy vòng lặp for ra phạm vi bên ngoài",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "for i in range(3):\n    pass\n\nprint(i)",
    "options": [
      "2",
      "None",
      "3",
      "Error"
    ],
    "correctIndex": 0,
    "explanation": "Vòng lặp `for` trong Python **không** tạo scope riêng mà dùng chính scope hiện tại. Sau khi duyệt `0, 1, 2`, biến `i` vẫn tồn tại với giá trị cuối cùng là `2`."
  },
  {
    "id": 86,
    "section": "Hardcore — Python Internals & Edge Cases",
    "part": 1,
    "title": "Phạm vi biến riêng của List Comprehension trong Python 3",
    "prompt": "Output của đoạn code sau trong Python 3 là gì?",
    "code": "x = 1\n[x for x in range(3)]\nprint(x)",
    "options": [
      "3",
      "0",
      "1",
      "2"
    ],
    "correctIndex": 2,
    "explanation": "Từ Python 3 trở đi, List/Dict/Set Comprehension và Generator Expression có **local scope riêng** (ngoại trừ toán tử walrus `:=`). Do đó biến `x` trong `[x for x in range(3)]` không làm ảnh hưởng tới biến `x = 1` bên ngoài."
  },
  {
    "id": 87,
    "section": "Hardcore — Python Internals & Edge Cases",
    "part": 1,
    "title": "Giá trị chân lý của NaN: bool(float('nan'))",
    "prompt": "Kết quả của biểu thức `bool(float('nan'))` là gì?",
    "code": "print(bool(float('nan')))",
    "options": [
      "None",
      "False",
      "Error",
      "True"
    ],
    "correctIndex": 3,
    "explanation": "Đối với kiểu `float`, chỉ có `0.0` và `-0.0` có giá trị boolean là `False`. Mọi giá trị `float` khác (kể cả `float('inf')`, `float('-inf')` và `float('nan')`) đều có `bool(...)` bằng `True`."
  },
  {
    "id": 88,
    "section": "Hardcore — Python Internals & Edge Cases",
    "part": 1,
    "title": "Phép toán với vô cực dương float('inf')",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "print(float('inf') + 1 == float('inf'))",
    "options": [
      "Error",
      "None",
      "False",
      "True"
    ],
    "correctIndex": 3,
    "explanation": "Theo chuẩn số thực dấu phẩy động IEEE 754, cộng một số hữu hạn bất kỳ vào dương vô cực (`inf + 1`) vẫn bằng dương vô cực `inf`, và `inf == inf` là `True`."
  },
  {
    "id": 89,
    "section": "Hardcore — Python Internals & Edge Cases",
    "part": 1,
    "title": "Thêm khóa mới vào Dictionary trong lúc đang duyệt",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "d = {1: 1, 2: 2}\ntry:\n    for k in d:\n        d[k + 2] = k\nexcept RuntimeError:\n    print('Err')",
    "options": [
      "Crash trình thông dịch",
      "Vòng lặp vô hạn",
      "Err",
      "Chạy bình thường không lỗi"
    ],
    "correctIndex": 2,
    "explanation": "Python không cho phép thay đổi kích thước (thêm/xóa khóa) của `dict` hoặc `set` trong khi đang duyệt trực tiếp qua nó, và sẽ lập tức ném `RuntimeError: dictionary changed size during iteration` → bắt bởi `except` và in `'Err'`."
  },
  {
    "id": 90,
    "section": "Hardcore — Python Internals & Edge Cases",
    "part": 1,
    "title": "So sánh mã băm hash() của hai Tuple có cùng giá trị",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "x = (1, 2)\ny = (1, 2)\nprint(hash(x) == hash(y))",
    "options": [
      "False",
      "True",
      "Ngẫu nhiên True/False",
      "Error"
    ],
    "correctIndex": 1,
    "explanation": "Luật bất biến của bảng băm trong Python: nếu hai đối tượng bằng nhau (`x == y`), chúng **bắt buộc** phải có cùng giá trị hash (`hash(x) == hash(y)` là `True`) trong cùng một tiến trình chạy."
  },
  {
    "id": 91,
    "section": "Hardcore — Python Internals & Edge Cases",
    "part": 1,
    "title": "Tối ưu Constant Folding & String Interning",
    "prompt": "Output của đoạn code sau trong một script Python chuẩn là gì?",
    "code": "a = 'a' * 20\nb = 'a' * 20\nprint(a is b)",
    "options": [
      "False",
      "Error",
      "True",
      "Random"
    ],
    "correctIndex": 2,
    "explanation": "Trình biên dịch bytecode của CPython thực hiện **constant folding** cho chuỗi hằng ngắn (`'a' * 20` được tính ngay lúc compile và dùng chung hằng chuỗi trong `co_consts` / interning), nên `a` và `b` trỏ tới cùng một object (`True`)."
  },
  {
    "id": 92,
    "section": "Hardcore — Python Internals & Edge Cases",
    "part": 1,
    "title": "Toán tử gán biểu thức Walrus Operator (:=)",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "if (N := len([1, 2])) > 1:\n    print(N)",
    "options": [
      "True",
      "2",
      "1",
      "Error"
    ],
    "correctIndex": 1,
    "explanation": "Toán tử Walrus `:=` (ra mắt từ Python 3.8) vừa gán `len([1, 2])` (bằng `2`) cho biến `N`, vừa trả về chính giá trị `2` để so sánh `2 > 1` (`True`). Lưu ý có dấu ngoặc đơn bao quanh `(N := len([1, 2]))` nên `N` nhận `2` chứ không phải `True`."
  },
  {
    "id": 93,
    "section": "Hardcore — Python Internals & Edge Cases",
    "part": 1,
    "title": "Cú pháp tự ghi nhận biểu thức f-string debug (f'{x=}')",
    "prompt": "Output của đoạn code sau là gì?",
    "code": "x = 10\nprint(f'{x=}')",
    "options": [
      "Error",
      "x=10",
      "x=",
      "10"
    ],
    "correctIndex": 1,
    "explanation": "Cú pháp debug f-string `f'{x=}'` (từ Python 3.8) tự động in cả tên biểu thức, dấu `=` và giá trị của biểu thức → `'x=10'`."
  },
  {
    "id": 94,
    "section": "Hardcore — Python Internals & Edge Cases",
    "part": 1,
    "title": "Giá trị của biến đặc biệt __name__ khi chạy trực tiếp",
    "prompt": "Biến `__name__` mang giá trị nào khi file Python được chạy trực tiếp (không phải được `import` từ module khác)?",
    "code": null,
    "options": [
      "Tên file script",
      "'__main__'",
      "None",
      "'__script__'"
    ],
    "correctIndex": 1,
    "explanation": "Khi chạy trực tiếp một script (`python app.py`), Python gán `__name__ = '__main__'`. Nếu file đó được nạp qua lệnh `import`, `__name__` mới mang tên của module."
  },
  {
    "id": 95,
    "section": "Hardcore — Python Internals & Edge Cases",
    "part": 1,
    "title": "Ghép cặp danh sách lệch độ dài với itertools.zip_longest",
    "prompt": "Giá trị trả về của biểu thức sau là gì?",
    "code": "from itertools import zip_longest\nprint(list(zip_longest([1], [2, 3], fillvalue=0)))",
    "options": [
      "[(1, 2), (0, 3)]",
      "Error",
      "[(1, 2), (None, 3)]",
      "[(1, 2)]"
    ],
    "correctIndex": 0,
    "explanation": "Khác với `zip()` dừng ở iterable ngắn nhất, `zip_longest()` ghép đến hết iterable dài nhất và điền `fillvalue=0` cho các vị trí thiếu → `[(1, 2), (0, 3)]`."
  },
  {
    "id": 96,
    "section": "Hardcore — Python Internals & Edge Cases",
    "part": 1,
    "title": "Vai trò của phương thức đặc biệt __getitem__",
    "prompt": "Định nghĩa phương thức `__getitem__` giúp thực thể của class có khả năng gì?",
    "code": null,
    "options": [
      "Truy cập theo chỉ số / khóa bằng dấu ngoặc vuông obj[k] (Indexable / Subscriptable)",
      "Không thể thay đổi (Immutable)",
      "Tự động thành chuỗi (String)",
      "Gọi được như hàm (Callable)"
    ],
    "correctIndex": 0,
    "explanation": "`__getitem__(self, key)` cho phép dùng cú pháp subscript `obj[key]` (index hoặc slice), biến đối tượng thành **Indexable / Subscriptable**."
  },
  {
    "id": 97,
    "section": "Hardcore — Python Internals & Edge Cases",
    "part": 1,
    "title": "Cặp phương thức __iter__ và __next__",
    "prompt": "Việc cài đặt đầy đủ hai phương thức `__iter__` và `__next__` trong một class tạo thành giao thức nào?",
    "code": null,
    "options": [
      "Generator Function",
      "Context Manager Protocol",
      "Iterator Protocol",
      "List Comprehension"
    ],
    "correctIndex": 2,
    "explanation": "Hai phương thức `__iter__()` (trả về chính iterator) và `__next__()` (trả về phần tử kế tiếp hoặc ném `StopIteration`) hợp thành **Iterator Protocol** chuẩn của Python."
  },
  {
    "id": 98,
    "section": "Hardcore — Python Internals & Edge Cases",
    "part": 1,
    "title": "Ảnh hưởng của GIL (Global Interpreter Lock)",
    "prompt": "Trong CPython truyền thống, GIL (Global Interpreter Lock) gây ra ảnh hưởng gì?",
    "code": null,
    "options": [
      "Tự động tăng tốc các tác vụ tính toán CPU đa nhân",
      "Thay thế hoàn toàn trình thu gom rác",
      "Không cho phép tạo nhiều tiến trình (process)",
      "Ngăn nhiều luồng (thread) trong cùng tiến trình thực thi Python bytecode song song cùng lúc"
    ],
    "correctIndex": 3,
    "explanation": "GIL là một khóa mutex toàn cục trong CPython đảm bảo tại một thời điểm chỉ có **1 thread** được giữ quyền thực thi Python bytecode trong một process, khiến multithreading không tăng tốc được tác vụ thuần CPU-bound (cần dùng `multiprocessing` hoặc bản free-threaded)."
  },
  {
    "id": 99,
    "section": "Hardcore — Python Internals & Edge Cases",
    "part": 1,
    "title": "Easter Egg kinh điển: import this",
    "prompt": "Câu lệnh `import this` trong Python sẽ in ra nội dung gì?",
    "code": "import this",
    "options": [
      "Hướng dẫn sử dụng hàm help()",
      "The Zen of Python (19 triết lý thiết kế Python của Tim Peters)",
      "SyntaxError",
      "Phiên bản Python hiện tại"
    ],
    "correctIndex": 1,
    "explanation": "`import this` giải mã và in ra bài thơ **The Zen of Python** của Tim Peters (\"Beautiful is better than ugly. Explicit is better than implicit...\")."
  },
  {
    "id": 100,
    "section": "Hardcore — Python Internals & Edge Cases",
    "part": 1,
    "title": "Giới hạn đệ quy mặc định sys.getrecursionlimit()",
    "prompt": "Output của đoạn code sau trong môi trường Python mặc định là gì?",
    "code": "import sys\nprint(sys.getrecursionlimit() > 100)",
    "options": [
      "None",
      "Error",
      "False",
      "True"
    ],
    "correctIndex": 3,
    "explanation": "Giới hạn độ sâu đệ quy mặc định của CPython (`sys.getrecursionlimit()`) thường là `1000`, lớn hơn `100`, nên biểu thức in ra `True`."
  },
  {
    "id": 101,
    "section": "Cơ bản & Lỗi Hệ Thống",
    "part": 2,
    "title": "Phép cộng hai biến số nguyên",
    "prompt": "Đoạn mã sau in ra kết quả gì?",
    "code": "x = 5\ny = 3\nprint(x + y)",
    "options": [
      "2",
      "Error",
      "8",
      "53"
    ],
    "correctIndex": 2,
    "explanation": "Cả `x` và `y` đều thuộc kiểu số nguyên `int`, nên toán tử `+` thực hiện phép cộng số học: `5 + 3 = 8`."
  },
  {
    "id": 102,
    "section": "Cơ bản & Lỗi Hệ Thống",
    "part": 2,
    "title": "Câu lệnh rẽ nhánh if-else đơn giản",
    "prompt": "Kết quả in ra của chương trình kiểm tra `if x > 5` dưới đây với `x = 10` là gì?",
    "code": "x = 10\nif x > 5:\n    print('A')\nelse:\n    print('B')",
    "options": [
      "A",
      "Error",
      "B",
      "A B"
    ],
    "correctIndex": 0,
    "explanation": "Vì `x = 10 > 5` là đúng (`True`), chương trình thực thi nhánh `if` và in ra `'A'`."
  },
  {
    "id": 103,
    "section": "Cơ bản & Lỗi Hệ Thống",
    "part": 2,
    "title": "Lỗi sử dụng biến chưa khai báo (NameError)",
    "prompt": "Chạy lệnh `print(age)` khi biến `age` chưa từng được khai báo sẽ gây ra lỗi gì?",
    "code": "print(age)",
    "options": [
      "SyntaxError",
      "IndexError",
      "NameError",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "Truy cập tên biến không tồn tại trong bất kỳ phạm vi (scope) nào sẽ ném ngoại lệ `NameError: name 'age' is not defined`."
  },
  {
    "id": 104,
    "section": "Cơ bản & Lỗi Hệ Thống",
    "part": 2,
    "title": "Duyệt vòng lặp với range(3)",
    "prompt": "Các giá trị được in ra lần lượt của đoạn mã sau là gì?",
    "code": "for i in range(3):\n    print(i)",
    "options": [
      "1 2 3",
      "0 1 2",
      "Error",
      "0 1 2 3"
    ],
    "correctIndex": 1,
    "explanation": "`range(3)` sinh các số nguyên bắt đầu từ `0` đến sát trước `3`, gồm `0`, `1`, `2`."
  },
  {
    "id": 105,
    "section": "Cơ bản & Lỗi Hệ Thống",
    "part": 2,
    "title": "Lỗi thiếu dấu hai chấm ':' sau câu lệnh if",
    "prompt": "Viết câu lệnh `if` mà quên dấu hai chấm `:` ở cuối dòng điều kiện sẽ gây lỗi gì?",
    "code": "if x > 0\n    print(x)",
    "options": [
      "NameError",
      "SyntaxError",
      "TypeError",
      "ValueError"
    ],
    "correctIndex": 1,
    "explanation": "Trong Python, dấu `:` bắt buộc phải có để mở đầu khối lệnh sau `if`, `for`, `while`, `def`, `class`... Thiếu dấu `:` vi phạm ngữ pháp nên báo `SyntaxError` ngay lúc phân tích cú pháp."
  },
  {
    "id": 106,
    "section": "Cơ bản & Lỗi Hệ Thống",
    "part": 2,
    "title": "Nhân chuỗi ký tự với một số nguyên",
    "prompt": "Kết quả in ra của đoạn mã sau là gì?",
    "code": "x = '5'\ny = 2\nprint(x * y)",
    "options": [
      "Error",
      "52",
      "55",
      "10"
    ],
    "correctIndex": 2,
    "explanation": "`x` là chuỗi `'5'` (`str`), khi nhân với số nguyên `2` thì Python lặp lại chuỗi đó 2 lần liên tiếp tạo thành `'55'`."
  },
  {
    "id": 107,
    "section": "Cơ bản & Lỗi Hệ Thống",
    "part": 2,
    "title": "Đếm số phần tử danh sách bằng hàm len()",
    "prompt": "Kết quả của biểu thức `len([1, 2, 3])` là bao nhiêu?",
    "code": "print(len([1, 2, 3]))",
    "options": [
      "4",
      "Error",
      "2",
      "3"
    ],
    "correctIndex": 3,
    "explanation": "Danh sách `[1, 2, 3]` có 3 phần tử nên hàm `len()` trả về `3`."
  },
  {
    "id": 108,
    "section": "Cơ bản & Lỗi Hệ Thống",
    "part": 2,
    "title": "Lỗi truy cập vượt quá phạm vi chỉ số (IndexError)",
    "prompt": "Đoạn mã sau gây ra loại lỗi nào?",
    "code": "a = [1, 2, 3]\nprint(a[5])",
    "options": [
      "KeyError",
      "NameError",
      "SyntaxError",
      "IndexError"
    ],
    "correctIndex": 3,
    "explanation": "Danh sách `a` chỉ có 3 phần tử (chỉ số hợp lệ từ `0` đến `2`). Truy cập `a[5]` vượt ngoài phạm vi danh sách nên ném `IndexError: list index out of range`."
  },
  {
    "id": 109,
    "section": "Cơ bản & Lỗi Hệ Thống",
    "part": 2,
    "title": "Kiểu dữ liệu của hằng giá trị True",
    "prompt": "Kiểu dữ liệu trực tiếp (`type`) của giá trị `True` trong Python là gì?",
    "code": "type(True)",
    "options": [
      "float",
      "str",
      "int",
      "bool"
    ],
    "correctIndex": 3,
    "explanation": "`True` và `False` có kiểu dữ liệu trực tiếp là `bool` (`<class 'bool'>`)."
  },
  {
    "id": 110,
    "section": "Cơ bản & Lỗi Hệ Thống",
    "part": 2,
    "title": "Các giá trị sinh ra bởi range(1, 5)",
    "prompt": "Duyệt và in các phần tử của `range(1, 5)` sẽ thu được dãy số nào?",
    "code": "for i in range(1, 5):\n    print(i, end=' ')",
    "options": [
      "1 2 3 4",
      "1 2 3 4 5",
      "0 1 2 3 4",
      "Error"
    ],
    "correctIndex": 0,
    "explanation": "`range(start, stop)` bắt đầu từ `start = 1` và dừng trước `stop = 5` (không lấy 5), cho ra `1 2 3 4`."
  },
  {
    "id": 111,
    "section": "Cơ bản & Lỗi Hệ Thống",
    "part": 2,
    "title": "Gọi hàm cộng hai tham số add(2, 3)",
    "prompt": "Với hàm cộng hai số `add(a, b)`, lời gọi `add(2, 3)` trả về giá trị gì?",
    "code": "def add(a, b):\n    return a + b\n\nprint(add(2, 3))",
    "options": [
      "23",
      "5",
      "add",
      "Error"
    ],
    "correctIndex": 1,
    "explanation": "Truyền `a = 2, b = 3` vào hàm `add(a, b)` trả về tổng hai số nguyên `2 + 3 = 5`."
  },
  {
    "id": 112,
    "section": "Cơ bản & Lỗi Hệ Thống",
    "part": 2,
    "title": "Lỗi ép kiểu chuỗi không hợp lệ sang số nguyên (ValueError)",
    "prompt": "Lời gọi `int('hello')` gây ra ngoại lệ nào?",
    "code": "int('hello')",
    "options": [
      "SyntaxError",
      "ValueError",
      "NameError",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Đối số truyền vào `int()` đúng kiểu dữ liệu được chấp nhận (`str`), nhưng nội dung `'hello'` không biểu diễn một con số hợp lệ nên Python báo `ValueError: invalid literal for int() with base 10: 'hello'`."
  },
  {
    "id": 113,
    "section": "Cơ bản & Lỗi Hệ Thống",
    "part": 2,
    "title": "Truy cập ký tự đầu tiên của chuỗi (Indexing)",
    "prompt": "Với `name = 'Python'`, biểu thức `name[0]` có giá trị là gì?",
    "code": "name = 'Python'\nprint(name[0])",
    "options": [
      "P",
      "y",
      "n",
      "Error"
    ],
    "correctIndex": 0,
    "explanation": "Chỉ số chuỗi trong Python đánh số từ `0`. Ký tự đầu tiên tại vị trí `0` của `'Python'` là `'P'`."
  },
  {
    "id": 114,
    "section": "Cơ bản & Lỗi Hệ Thống",
    "part": 2,
    "title": "Nối hai danh sách bằng toán tử cộng (+)",
    "prompt": "Giá trị của biểu thức `a + b` dưới đây là gì?",
    "code": "a = [1, 2]\nb = [3, 4]\nprint(a + b)",
    "options": [
      "10",
      "[1, 2, 3, 4]",
      "[4, 6]",
      "Error"
    ],
    "correctIndex": 1,
    "explanation": "Toán tử `+` giữa hai `list` thực hiện phép nối (concatenation) tạo thành danh sách mới `[1, 2, 3, 4]` (không phải cộng từng phần tử như mảng NumPy)."
  },
  {
    "id": 115,
    "section": "Cơ bản & Lỗi Hệ Thống",
    "part": 2,
    "title": "Kiểm tra số chẵn bằng toán tử chia lấy dư (%)",
    "prompt": "Đoạn mã kiểm tra tính chẵn lẻ sau in ra gì khi `x = 4`?",
    "code": "x = 4\nif x % 2 == 0:\n    print('Even')\nelse:\n    print('Odd')",
    "options": [
      "Even",
      "0",
      "Odd",
      "Error"
    ],
    "correctIndex": 0,
    "explanation": "`4 % 2` có số dư bằng `0`, điều kiện `x % 2 == 0` đúng nên chương trình in ra `'Even'`."
  },
  {
    "id": 116,
    "section": "Cơ bản & Lỗi Hệ Thống",
    "part": 2,
    "title": "Lỗi thiếu dấu hai chấm ':' trong vòng lặp for",
    "prompt": "Viết vòng lặp `for` mà thiếu dấu `:` ở cuối dòng tiêu đề gây ra lỗi gì?",
    "code": "for i in range(5)\n    print(i)",
    "options": [
      "SyntaxError",
      "ValueError",
      "IndexError",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "Thiếu dấu `:` kết thúc dòng tiêu đề `for ...` là lỗi cú pháp nên trình thông dịch báo `SyntaxError`."
  },
  {
    "id": 117,
    "section": "Cơ bản & Lỗi Hệ Thống",
    "part": 2,
    "title": "Truy xuất giá trị từ Dictionary theo khóa",
    "prompt": "Kết quả của `d['Math']` trong đoạn mã sau là gì?",
    "code": "d = {'Math': 9}\nprint(d['Math'])",
    "options": [
      "9",
      "Math",
      "Error",
      "True"
    ],
    "correctIndex": 0,
    "explanation": "Truy cập `d['Math']` trả về giá trị (value) gắn với khóa `'Math'`, tức là `9`."
  },
  {
    "id": 118,
    "section": "Cơ bản & Lỗi Hệ Thống",
    "part": 2,
    "title": "Lỗi truy cập khóa không tồn tại trong Dictionary (KeyError)",
    "prompt": "Đoạn mã sau gây ra loại lỗi gì?",
    "code": "d = {'a': 1}\nprint(d['b'])",
    "options": [
      "TypeError",
      "NameError",
      "KeyError",
      "IndexError"
    ],
    "correctIndex": 2,
    "explanation": "Khóa `'b'` không tồn tại trong dictionary `d`. Truy cập trực tiếp bằng `d['b']` sẽ ném ngoại lệ `KeyError: 'b'` (nếu muốn an toàn không lỗi có thể dùng `d.get('b')`)."
  },
  {
    "id": 119,
    "section": "Cơ bản & Lỗi Hệ Thống",
    "part": 2,
    "title": "Vòng lặp while tăng biến đếm mỗi vòng",
    "prompt": "Với `x = 0`, vòng lặp `while x < 3` in `x` rồi tăng `x` thêm 1 mỗi vòng sẽ in ra các số nào?",
    "code": "x = 0\nwhile x < 3:\n    print(x)\n    x += 1",
    "options": [
      "0 1 2 3",
      "Vô hạn",
      "1 2 3",
      "0 1 2"
    ],
    "correctIndex": 3,
    "explanation": "`x` lần lượt nhận `0`, `1`, `2` (đều `< 3`) và được in ra; khi `x` tăng lên `3` thì điều kiện `x < 3` sai và vòng lặp kết thúc."
  },
  {
    "id": 120,
    "section": "Cơ bản & Lỗi Hệ Thống",
    "part": 2,
    "title": "Lỗi cộng trực tiếp số nguyên và chuỗi ký tự (TypeError)",
    "prompt": "Câu lệnh `print(5 + '3')` gây ra lỗi gì trong Python?",
    "code": "print(5 + '3')",
    "options": [
      "NameError",
      "TypeError",
      "IndexError",
      "SyntaxError"
    ],
    "correctIndex": 1,
    "explanation": "Python có hệ thống kiểu mạnh (strongly typed), không tự động ép kiểu ngầm giữa `int` (`5`) và `str` (`'3'`) trong phép `+`, nên báo `TypeError: unsupported operand type(s) for +: 'int' and 'str'`."
  }
];
