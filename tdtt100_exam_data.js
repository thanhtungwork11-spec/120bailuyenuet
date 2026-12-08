// ============================================================================
// BỘ 100 CÂU TRẮC NGHIỆM TƯ DUY TÍNH TOÁN & PYTHON NÂNG CAO (100_câu_TDTT.pdf)
// 100 câu hỏi trắc nghiệm — Đáp án đã kiểm chứng thực thi Python 3 + giải thích
// ============================================================================
window.TDTT100_EXAM_QUESTIONS = [
  {
    "id": 1,
    "section": "Python Cốt Lõi & Hành Vi Ngôn Ngữ",
    "title": "List Slicing & Mutation",
    "prompt": "Output của đoạn code sau? (List Slicing & Mutation)",
    "code": "a = [1, 2, 3, 4, 5]\na[1:4] = [8, 9]\nprint(len(a))",
    "options": [
      "5",
      "4",
      "3",
      "Error"
    ],
    "correctIndex": 1,
    "explanation": "Phép gán cắt lát `a[1:4] = [8, 9]` thay thế 3 phần tử `(2, 3, 4)` bằng 2 phần tử mới `[8, 9]`. Danh sách kết quả là `[1, 8, 9, 5]` có độ dài bằng `4`."
  },
  {
    "id": 2,
    "section": "Python Cốt Lõi & Hành Vi Ngôn Ngữ",
    "title": "Short-circuit Evaluation với toán tử and",
    "prompt": "Output? (Short-circuit Evaluation)",
    "code": "x = 0\ny = 5\nprint(x and y / x)",
    "options": [
      "0",
      "5",
      "ZeroDivisionError",
      "None"
    ],
    "correctIndex": 0,
    "explanation": "Toán tử `and` đánh giá đoản mạch (short-circuit): vì `x = 0` có giá trị falsy nên biểu thức trả về ngay `0` mà không thực thi phép chia `y / x`, tránh lỗi `ZeroDivisionError`."
  },
  {
    "id": 3,
    "section": "Python Cốt Lõi & Hành Vi Ngôn Ngữ",
    "title": "Local vs Global Scope (UnboundLocalError)",
    "prompt": "Output? (Local vs Global Scope)",
    "code": "count = 10\ndef increment():\n    count += 1\nincrement()\nprint(count)",
    "options": [
      "10",
      "11",
      "UnboundLocalError",
      "None"
    ],
    "correctIndex": 2,
    "explanation": "Phép gán `count += 1` trong thân hàm khiến Python xem `count` là biến cục bộ (local), nhưng biến này chưa được khởi tạo trước khi đọc nên phát sinh `UnboundLocalError` (muốn sửa biến toàn cục cần `global count`)."
  },
  {
    "id": 4,
    "section": "Python Cốt Lõi & Hành Vi Ngôn Ngữ",
    "title": "Tính bất biến của chuỗi (String Immutability)",
    "prompt": "Output? (String Mutability)",
    "code": "s = \"Python\"\ns[0] = \"p\"\nprint(s)",
    "options": [
      "python",
      "Python",
      "TypeError",
      "p"
    ],
    "correctIndex": 2,
    "explanation": "Chuỗi (`str`) trong Python là kiểu dữ liệu bất biến (immutable). Việc gán trực tiếp ký tự qua chỉ số `s[0] = \"p\"` sẽ gây ra lỗi `TypeError`."
  },
  {
    "id": 5,
    "section": "Python Cốt Lõi & Hành Vi Ngôn Ngữ",
    "title": "Dictionary Comprehension",
    "prompt": "Output? (Dictionary Comprehension)",
    "code": "d = {x: x**2 for x in range(3)}\nprint(d[2])",
    "options": [
      "2",
      "4",
      "8",
      "KeyError"
    ],
    "correctIndex": 1,
    "explanation": "`range(3)` sinh ra `0, 1, 2`, tạo ra dictionary `{0: 0, 1: 1, 2: 4}`. Do đó `d[2]` trả về `4`."
  },
  {
    "id": 6,
    "section": "Python Cốt Lõi & Hành Vi Ngôn Ngữ",
    "title": "While-Else & Break Logic",
    "prompt": "Output? (While-Else & Break Logic)",
    "code": "n = 3\nwhile n > 0:\n    n -= 1\n    if n == 1:\n        break\nelse:\n    print(\"Done\")\nprint(n)",
    "options": [
      "Done 1",
      "1",
      "0",
      "Done 0"
    ],
    "correctIndex": 1,
    "explanation": "Vòng lặp `while` giảm `n` từ `3 -> 2 -> 1`, gặp `if n == 1: break` nên thoát sớm. Khối `else` của vòng lặp chỉ chạy khi vòng lặp kết thúc tự nhiên (không gặp `break`), vì vậy `\"Done\"` không được in và kết quả chỉ in ra `1`."
  },
  {
    "id": 7,
    "section": "Python Cốt Lõi & Hành Vi Ngôn Ngữ",
    "title": "Default Mutable Arguments",
    "prompt": "Output? (Default Mutable Arguments)",
    "code": "def add_item(item, lst=[]):\n    lst.append(item)\n    return lst\nprint(add_item(1))\nprint(add_item(2))",
    "options": [
      "[1] và [2]",
      "[1] và [1, 2]",
      "[1, 2] và [1, 2]",
      "Error"
    ],
    "correctIndex": 1,
    "explanation": "Tham số mặc định `lst=[]` chỉ được khởi tạo một lần duy nhất lúc định nghĩa hàm và dùng chung giữa các lần gọi. Lần 1 in `[1]`, lần 2 tiếp tục thêm `2` vào cùng list đó nên in `[1, 2]`."
  },
  {
    "id": 8,
    "section": "Python Cốt Lõi & Hành Vi Ngôn Ngữ",
    "title": "Set Operations (Hiệu đối xứng ^)",
    "prompt": "Output? (Set Operations)",
    "code": "set1 = {1, 2, 3}\nset2 = {3, 4, 5}\nprint(set1 ^ set2)",
    "options": [
      "{1, 2, 4, 5}",
      "{3}",
      "{1, 2, 3, 4, 5}",
      "Error"
    ],
    "correctIndex": 0,
    "explanation": "Toán tử `^` trên tập hợp (`set`) là phép hiệu đối xứng (symmetric difference): lấy các phần tử thuộc đúng một trong hai tập hợp (loại bỏ phần tử chung `3`), tạo ra `{1, 2, 4, 5}`."
  },
  {
    "id": 9,
    "section": "Python Cốt Lõi & Hành Vi Ngôn Ngữ",
    "title": "Lambda & Map",
    "prompt": "Output? (Lambda & Map)",
    "code": "nums = [1, 2, 3]\nres = list(map(lambda x: x * 2, nums))\nprint(res)",
    "options": [
      "[2, 4, 6]",
      "[1, 2, 3, 1, 2, 3]",
      "(2, 4, 6)",
      "Error"
    ],
    "correctIndex": 0,
    "explanation": "Hàm `map` áp dụng `lambda x: x * 2` lên từng phần tử của `nums`, rồi `list(...)` gom kết quả thành danh sách `[2, 4, 6]`."
  },
  {
    "id": 10,
    "section": "Python Cốt Lõi & Hành Vi Ngôn Ngữ",
    "title": "Boolean Evaluation với chuỗi",
    "prompt": "Output? (Boolean Evaluation)",
    "code": "print(bool(\"False\") == bool(\"\"))",
    "options": [
      "True",
      "False",
      "TypeError",
      "None"
    ],
    "correctIndex": 1,
    "explanation": "`bool(\"False\")` trả về `True` vì mọi chuỗi khác rỗng đều truthy, còn `bool(\"\")` trả về `False`. Phép so sánh `True == False` cho kết quả `False`."
  },
  {
    "id": 11,
    "section": "Python Cốt Lõi & Hành Vi Ngôn Ngữ",
    "title": "Late Binding trong Closure",
    "prompt": "Output? (Late Binding trong Closure)",
    "code": "funcs = []\nfor i in range(3):\n    funcs.append(lambda: i)\nprint(funcs[0]())",
    "options": [
      "0",
      "1",
      "2",
      "Lỗi (Error)"
    ],
    "correctIndex": 2,
    "explanation": "Closure trong Python liên kết trễ (late binding): các hàm `lambda` giữ tham chiếu tới biến `i` chứ không sao chép giá trị tại thời điểm tạo. Sau khi vòng lặp kết thúc, `i` có giá trị cuối là `2` nên `funcs[0]()` trả về `2`."
  },
  {
    "id": 12,
    "section": "Python Cốt Lõi & Hành Vi Ngôn Ngữ",
    "title": "Default Mutable Arguments (kết hợp tham số tường minh)",
    "prompt": "Output? (Default Mutable Arguments)",
    "code": "def append_to(num, target=[]):\n    target.append(num)\n    return target\nprint(append_to(1))\nprint(append_to(2, []))\nprint(append_to(3))",
    "options": [
      "[1] [2] [3]",
      "[1] [2] [1, 3]",
      "[1] [1, 2] [1, 2, 3]",
      "Lỗi (Error)"
    ],
    "correctIndex": 1,
    "explanation": "Lần 1 thêm `1` vào list mặc định -> `[1]`. Lần 2 truyền list mới `[]` nên không ảnh hưởng list mặc định -> `[2]`. Lần 3 tiếp tục dùng lại list mặc định đang chứa `[1]` -> `[1, 3]`."
  },
  {
    "id": 13,
    "section": "Python Cốt Lõi & Hành Vi Ngôn Ngữ",
    "title": "Từ khóa global trong hàm",
    "prompt": "Output? (Global vs Local Scope)",
    "code": "x = 5\ndef modify():\n    global x\n    x = 10\n    x += 5\nmodify()\nprint(x)",
    "options": [
      "5",
      "10",
      "15",
      "Lỗi (Error)"
    ],
    "correctIndex": 2,
    "explanation": "Từ khóa `global x` cho phép hàm sửa trực tiếp biến toàn cục `x`. Bên trong hàm, `x` được gán thành `10` rồi cộng thêm `5`, nên `print(x)` in ra `15`."
  },
  {
    "id": 14,
    "section": "Python Cốt Lõi & Hành Vi Ngôn Ngữ",
    "title": "Args Unpacking với toán tử *",
    "prompt": "Output? (Args Unpacking)",
    "code": "def my_func(a, b, c):\n    return a + b + c\nlst = [1, 2, 3]\nprint(my_func(*lst))",
    "options": [
      "[1, 2, 3]",
      "6",
      "(1, 2, 3)",
      "Lỗi (TypeError)"
    ],
    "correctIndex": 1,
    "explanation": "Toán tử `*lst` giải nén (unpack) danh sách `[1, 2, 3]` thành 3 đối số vị trí `a=1, b=2, c=3` truyền vào `my_func`, trả về tổng `1 + 2 + 3 = 6`."
  },
  {
    "id": 15,
    "section": "Python Cốt Lõi & Hành Vi Ngôn Ngữ",
    "title": "Generator & lệnh yield",
    "prompt": "Output? (Generator Yield)",
    "code": "def count_up(x):\n    for i in range(x):\n        yield i\ngen = count_up(2)\nprint(next(gen), next(gen))",
    "options": [
      "0 1",
      "1 2",
      "0 0",
      "Lỗi (StopIteration)"
    ],
    "correctIndex": 0,
    "explanation": "Hàm chứa `yield` trả về một generator. Hai lần gọi `next(gen)` liên tiếp lần lượt sinh ra `0` và `1`, nên in ra `0 1`."
  },
  {
    "id": 16,
    "section": "Python Cốt Lõi & Hành Vi Ngôn Ngữ",
    "title": "Tuple chứa Mutable Object",
    "prompt": "Output? (Tuple chứa Mutable Object)",
    "code": "t = (1, [2, 3])\nt[1].append(4)\nprint(t)",
    "options": [
      "(1, [2, 3])",
      "(1, [2, 3, 4])",
      "Lỗi TypeError (Tuple is immutable)",
      "Lỗi AttributeError"
    ],
    "correctIndex": 1,
    "explanation": "Tuple bất biến ở các tham chiếu phần tử mà nó nắm giữ, nhưng bản thân đối tượng `list` tại `t[1]` là khả biến (mutable). Gọi `t[1].append(4)` chỉnh sửa trực tiếp list bên trong, tạo ra `(1, [2, 3, 4])`."
  },
  {
    "id": 17,
    "section": "Python Cốt Lõi & Hành Vi Ngôn Ngữ",
    "title": "Định dạng chuỗi f-string với biểu thức",
    "prompt": "Output? (Định dạng chuỗi f-string)",
    "code": "name = \"Alice\"\nage = 20\nprint(f\"{name} is {age+1}\")",
    "options": [
      "Alice is age+1",
      "{name} is {age+1}",
      "Alice is 21",
      "Lỗi (SyntaxError)"
    ],
    "correctIndex": 2,
    "explanation": "Trong f-string, biểu thức trong ngoặc nhọn `{...}` được tính toán trực tiếp: `{name}` thành `Alice` và `{age+1}` thành `21`, nên output là `Alice is 21`."
  },
  {
    "id": 18,
    "section": "Python Cốt Lõi & Hành Vi Ngôn Ngữ",
    "title": "Toán tử identity (is) so với equality (==)",
    "prompt": "Output? (Toán tử identity is so với equality ==)",
    "code": "a = [1, 2, 3]\nb = a\nc = a[:]\nprint(a is b, a is c, a == c)",
    "options": [
      "True False True",
      "True True True",
      "False False True",
      "True False False"
    ],
    "correctIndex": 0,
    "explanation": "`b = a` trỏ cùng đối tượng nên `a is b` là `True`; `c = a[:]` tạo bản sao mới nên `a is c` là `False`, nhưng có cùng phần tử nên `a == c` là `True`."
  },
  {
    "id": 19,
    "section": "Python Cốt Lõi & Hành Vi Ngôn Ngữ",
    "title": "Try-Except-Finally với return",
    "prompt": "Output? (Try-Except-Finally Flow)",
    "code": "def test():\n    try:\n        return 1\n    except:\n        return 2\n    finally:\n        return 3\nprint(test())",
    "options": [
      "1",
      "2",
      "3",
      "None"
    ],
    "correctIndex": 2,
    "explanation": "Khối `finally` luôn luôn được thực thi trước khi hàm thoát. Khi `finally` có lệnh `return 3`, nó ghi đè giá trị `return 1` của khối `try` và trả về `3`."
  },
  {
    "id": 20,
    "section": "Python Cốt Lõi & Hành Vi Ngôn Ngữ",
    "title": "Tham số mặc định trong hàm lambda",
    "prompt": "Output? (Sự khác biệt giữa tham số mặc định)",
    "code": "f = lambda a, b=2: a + b\nprint(f(3))",
    "options": [
      "Lỗi (Thiếu argument b)",
      "6",
      "5",
      "3"
    ],
    "correctIndex": 2,
    "explanation": "Hàm `lambda` hỗ trợ tham số mặc định giống `def`. Gọi `f(3)` sẽ truyền `a = 3` và dùng giá trị mặc định `b = 2`, trả về `3 + 2 = 5`."
  },
  {
    "id": 21,
    "section": "Cấu Trúc Dữ Liệu & Cơ Chế Nội Tại",
    "title": "Bộ nhớ đệm số nguyên nhỏ (Small Int Cache)",
    "prompt": "Output? (Lý thuyết bộ nhớ đệm số nguyên nhỏ - Int Cache)",
    "code": "a = 10\nb = 10\nc = 500\nd = 500\nprint(a is b, c is d)",
    "options": [
      "True False",
      "True True",
      "False False",
      "False True"
    ],
    "correctIndex": 0,
    "explanation": "Theo cơ chế Small Int Cache của CPython, các số nguyên trong khoảng `[-5, 256]` luôn được lưu đệm sẵn nên `a is b` chắc chắn `True`; các số ngoài khoảng như `500` không nằm trong small-int cache (khi chạy từng dòng riêng lẻ `c is d` là `False`; lưu ý trong cùng một code block biên dịch chung CPython có thể gộp hằng số)."
  },
  {
    "id": 22,
    "section": "Cấu Trúc Dữ Liệu & Cơ Chế Nội Tại",
    "title": "Thay đổi List trong lúc đang lặp",
    "prompt": "Output? (Thay đổi List trong lúc đang lặp - List Mutation Loop)",
    "code": "nums = [1, 2]\nfor n in nums:\n    nums.append(n * 10)\n    if len(nums) == 4:\n        break\nprint(nums)",
    "options": [
      "[1, 2, 10, 20]",
      "[1, 2, 10]",
      "Vòng lặp vô hạn (Infinite loop)",
      "Lỗi (RuntimeError)"
    ],
    "correctIndex": 0,
    "explanation": "Lần lặp 1 (`n=1`) nối `10` -> `[1, 2, 10]` (độ dài 3). Lần lặp 2 (`n=2`) nối `20` -> `[1, 2, 10, 20]` (độ dài 4), thỏa điều kiện `break` và thoát vòng lặp."
  },
  {
    "id": 23,
    "section": "Cấu Trúc Dữ Liệu & Cơ Chế Nội Tại",
    "title": "Cơ chế băm key của Dictionary (0, 0.0, False)",
    "prompt": "Output? (Cơ chế băm key của Dictionary - Dict Key Hashing)",
    "code": "d = {}\nd[0] = \"Zero\"\nd[0.0] = \"Float Zero\"\nd[False] = \"Bool False\"\nprint(len(d), d[0])",
    "options": [
      "3 Zero",
      "1 Bool False",
      "1 Float Zero",
      "3 Bool False"
    ],
    "correctIndex": 1,
    "explanation": "Trong Python, `0 == 0.0 == False` và cả ba có cùng mã băm (`hash(0) == hash(0.0) == hash(False) == 0`). Do đó chúng ánh xạ vào cùng một key duy nhất, bị ghi đè giá trị cuối cùng là `\"Bool False\"` và `len(d) == 1`."
  },
  {
    "id": 24,
    "section": "Cấu Trúc Dữ Liệu & Cơ Chế Nội Tại",
    "title": "Set với các giá trị tương đương (0, False, 0.0)",
    "prompt": "Output? (Logic của Set với các giá trị tương đương)",
    "code": "my_set = {0, False, 0.0}\nprint(len(my_set))",
    "options": [
      "1",
      "2",
      "3",
      "Lỗi (TypeError)"
    ],
    "correctIndex": 0,
    "explanation": "Tương tự key của `dict`, `set` coi các phần tử bằng nhau và cùng mã băm (`0`, `False`, `0.0`) là trùng lặp, nên tập hợp chỉ giữ lại 1 phần tử duy nhất -> `len(my_set) == 1`."
  },
  {
    "id": 25,
    "section": "Cấu Trúc Dữ Liệu & Cơ Chế Nội Tại",
    "title": "Nhân bản List chứa List con bằng toán tử *",
    "prompt": "Output? (Nhân bản List chứa List con - Copying)",
    "code": "matrix = [[0]] * 3\nmatrix[1][0] = 5\nprint(matrix)",
    "options": [
      "[[0], [5], [0]]",
      "[[5], [5], [5]]",
      "[[0, 5, 0]]",
      "Lỗi (IndexError)"
    ],
    "correctIndex": 1,
    "explanation": "`[[0]] * 3` tạo bản sao nông gồm 3 tham chiếu cùng trỏ tới một list con duy nhất `[0]`. Khi sửa `matrix[1][0] = 5`, cả 3 vị trí đều thay đổi thành `[[5], [5], [5]]`."
  },
  {
    "id": 26,
    "section": "Cấu Trúc Dữ Liệu & Cơ Chế Nội Tại",
    "title": "Deepcopy vs Shallow copy",
    "prompt": "Output? (Deepcopy vs Shallow copy)",
    "code": "import copy\nlst1 = [10, [20, 30]]\nlst2 = copy.deepcopy(lst1)\nlst1[1][0] = 99\nprint(lst2[1][0])",
    "options": [
      "20",
      "99",
      "10",
      "Lỗi (AttributeError)"
    ],
    "correctIndex": 0,
    "explanation": "`copy.deepcopy(lst1)` sao chép đệ quy tạo bản sao độc lập hoàn toàn cho cả các list lồng bên trong. Do đó thay đổi `lst1[1][0] = 99` không ảnh hưởng tới `lst2[1][0]`, kết quả vẫn là `20`."
  },
  {
    "id": 27,
    "section": "Cấu Trúc Dữ Liệu & Cơ Chế Nội Tại",
    "title": "Lấy giá trị an toàn với dict.pop()",
    "prompt": "Output? (Lấy giá trị an toàn với Dict Pop)",
    "code": "info = {\"name\": \"Bot\"}\nresult = info.pop(\"age\", 18)\nprint(result)",
    "options": [
      "Lỗi KeyError",
      "None",
      "18",
      "\"Bot\""
    ],
    "correctIndex": 2,
    "explanation": "`dict.pop(key, default)` trả về giá trị mặc định (`18`) khi `key` (`\"age\"`) không tồn tại trong dictionary mà không phát sinh `KeyError`."
  },
  {
    "id": 28,
    "section": "Cấu Trúc Dữ Liệu & Cơ Chế Nội Tại",
    "title": "Tính chất băm của Frozenset",
    "prompt": "Output? (Tính chất băm của Frozenset)",
    "code": "s1 = frozenset([1, 2, 3])\ns2 = frozenset([3, 2, 1])\nmy_dict = {s1: \"A\", s2: \"B\"}\nprint(len(my_dict))",
    "options": [
      "1",
      "2",
      "Lỗi (TypeError)",
      "0"
    ],
    "correctIndex": 0,
    "explanation": "`frozenset` là bất biến (hashable) nên dùng được làm key của `dict`, và không phụ thuộc thứ tự phần tử nên `s1 == s2` và `hash(s1) == hash(s2)`. Vì vậy `s2` ghi đè `s1`, kết quả `len(my_dict)` là `1`."
  },
  {
    "id": 29,
    "section": "Cấu Trúc Dữ Liệu & Cơ Chế Nội Tại",
    "title": "Định dạng chuỗi căn lề số 0 (:03d)",
    "prompt": "Output? (Định dạng chuỗi căn lề số - String Formatting)",
    "code": "n = 5\nprint(f\"{n:03d}\")",
    "options": [
      "005",
      "5.00",
      "500",
      "05"
    ],
    "correctIndex": 0,
    "explanation": "Định dạng `:03d` in số nguyên (`d`) với độ rộng tối thiểu `3` ký tự và tự động đệm số `0` ở đầu -> `005`."
  },
  {
    "id": 30,
    "section": "Cấu Trúc Dữ Liệu & Cơ Chế Nội Tại",
    "title": "Cắt list với bước nhảy âm (word[::-2])",
    "prompt": "Output? (Cắt list với bước nhảy âm - List Slicing Step)",
    "code": "word = [\"P\", \"Y\", \"T\", \"H\", \"O\", \"N\"]\nprint(word[::-2])",
    "options": [
      "['N', 'H', 'Y']",
      "['N', 'O', 'T']",
      "['P', 'T', 'O']",
      "['P', 'Y', 'T']"
    ],
    "correctIndex": 0,
    "explanation": "`word[::-2]` duyệt ngược từ phần tử cuối cùng (chỉ số 5: `'N'`) với bước nhảy `-2` -> chỉ số 3 (`'H'`) -> chỉ số 1 (`'Y'`), kết quả là `['N', 'H', 'Y']`."
  },
  {
    "id": 31,
    "section": "Cấu Trúc Dữ Liệu & Cơ Chế Nội Tại",
    "title": "Dictionary Comprehension với 2 vòng lặp cùng biến",
    "prompt": "Output? (Dictionary Comprehension với 2 vòng lặp)",
    "code": "d = {i: i**2 for i in range(2) for i in range(3)}\nprint(d)",
    "options": [
      "{0: 0, 1: 1, 2: 4}",
      "Lỗi (SyntaxError)",
      "{0: 0, 1: 1}",
      "{0: 0, 1: 1, 2: 4, 3: 9}"
    ],
    "correctIndex": 0,
    "explanation": "Hai vòng lặp lồng nhau đều dùng biến `i`; ở mỗi lượt vòng ngoài, vòng trong gán lại `i` lần lượt bằng `0, 1, 2`, cập nhật dictionary thành `{0: 0, 1: 1, 2: 4}`."
  },
  {
    "id": 32,
    "section": "Cấu Trúc Dữ Liệu & Cơ Chế Nội Tại",
    "title": "Chỉnh sửa List nằm bên trong Tuple",
    "prompt": "Output? (Chỉnh sửa List nằm bên trong Tuple)",
    "code": "t = ([1, 2], \"A\")\nt[0].append(3)\nprint(t)",
    "options": [
      "([1, 2, 3], 'A')",
      "Lỗi TypeError (Tuple không thể thay đổi)",
      "([1, 2], 'A')",
      "(['A', 3])"
    ],
    "correctIndex": 0,
    "explanation": "Tuple không cho phép gán lại phần tử (`t[0] = ...`), nhưng đối tượng `list` tại `t[0]` vẫn khả biến nên `t[0].append(3)` hợp lệ và cho kết quả `([1, 2, 3], 'A')`."
  },
  {
    "id": 33,
    "section": "Cấu Trúc Dữ Liệu & Cơ Chế Nội Tại",
    "title": "Cắt mảng với start, stop, step (arr[1:5:2])",
    "prompt": "Output? (Cắt chuỗi/mảng với tham số đầy đủ - Complex Slicing)",
    "code": "arr = [0, 10, 20, 30, 40, 50]\nprint(arr[1:5:2])",
    "options": [
      "[10, 30]",
      "[10, 20, 30]",
      "[0, 20, 40]",
      "Lỗi (IndexError)"
    ],
    "correctIndex": 0,
    "explanation": "`arr[1:5:2]` lấy các phần tử từ chỉ số `1` đến trước chỉ số `5` (tức `1..4`) với bước nhảy `2`: chỉ số `1` (`10`) và chỉ số `3` (`30`) -> `[10, 30]`."
  },
  {
    "id": 34,
    "section": "Cấu Trúc Dữ Liệu & Cơ Chế Nội Tại",
    "title": "Sắp xếp ổn định với tham số key",
    "prompt": "Output? (Sắp xếp nâng cao với tham số key)",
    "code": "words = ['apple', 'bat', 'car', 'banana']\nprint(sorted(words, key=lambda x: len(x)))",
    "options": [
      "['bat', 'car', 'apple', 'banana']",
      "['apple', 'banana', 'bat', 'car']",
      "['banana', 'apple', 'bat', 'car']",
      "Lỗi (TypeError)"
    ],
    "correctIndex": 0,
    "explanation": "`sorted(..., key=lambda x: len(x))` sắp xếp tăng dần theo độ dài chuỗi (`3, 3, 5, 6`). Nhờ thuật toán Timsort ổn định (stable sort), `'bat'` vẫn đứng trước `'car'` -> `['bat', 'car', 'apple', 'banana']`."
  },
  {
    "id": 35,
    "section": "Cấu Trúc Dữ Liệu & Cơ Chế Nội Tại",
    "title": "Hàm all() và any() với mảng rỗng (Vacuous truth)",
    "prompt": "Output? (Hàm Any/All với mảng rỗng - Vacuum truth)",
    "code": "print(all([]), any([]))",
    "options": [
      "True False",
      "False True",
      "False False",
      "True True"
    ],
    "correctIndex": 0,
    "explanation": "`all([])` trả về `True` (chân lý rỗng — không có phần tử nào sai), còn `any([])` trả về `False` (không có phần tử nào đúng)."
  },
  {
    "id": 36,
    "section": "Cấu Trúc Dữ Liệu & Cơ Chế Nội Tại",
    "title": "Tính lười biếng của hàm map (Lazy Evaluation)",
    "prompt": "Output? (Tính lười biếng của hàm Map - Map lazy eval)",
    "code": "nums = [1, 2, 3]\nm = map(lambda x: x*2, nums)\ntry:\n    print(m[0])\nexcept TypeError:\n    print(\"Lỗi TypeError\")",
    "options": [
      "Lỗi TypeError",
      "2",
      "1",
      "None"
    ],
    "correctIndex": 0,
    "explanation": "Trong Python 3, `map(...)` trả về một iterator (lazy evaluation), không hỗ trợ truy cập chỉ số `m[0]`. Thao tác này phát sinh `TypeError` và được khối `except` bắt lại để in `Lỗi TypeError`."
  },
  {
    "id": 37,
    "section": "Cấu Trúc Dữ Liệu & Cơ Chế Nội Tại",
    "title": "So sánh String thông thường và Bytes",
    "prompt": "Output? (So sánh String thông thường và Bytes)",
    "code": "s1 = \"abc\"\ns2 = b\"abc\"\nprint(len(s1) == len(s2), type(s1) == type(s2))",
    "options": [
      "True False",
      "True True",
      "False False",
      "False True"
    ],
    "correctIndex": 0,
    "explanation": "Cả `s1` (`str`) và `s2` (`bytes`) đều có độ dài bằng `3` nên `len(s1) == len(s2)` là `True`, nhưng khác kiểu dữ liệu nên `type(s1) == type(s2)` là `False`."
  },
  {
    "id": 38,
    "section": "Cấu Trúc Dữ Liệu & Cơ Chế Nội Tại",
    "title": "Phạm vi biến trong List Comprehension (Python 3)",
    "prompt": "Output? (Phạm vi biến trong List Comprehension - Scope leak)",
    "code": "val = 99\narr = [val for val in range(3)]\nprint(val)",
    "options": [
      "99",
      "2",
      "3",
      "Lỗi (NameError)"
    ],
    "correctIndex": 0,
    "explanation": "Trong Python 3, list comprehension có phạm vi biến (scope) riêng biệt nên biến lặp `val` bên trong không ghi đè biến `val = 99` ở bên ngoài."
  },
  {
    "id": 39,
    "section": "Cấu Trúc Dữ Liệu & Cơ Chế Nội Tại",
    "title": "Xử lý dãy cực lớn với hàm range()",
    "prompt": "Output? (Xử lý mảng cực lớn với hàm Range)",
    "code": "r = range(10**10)\nprint(len(r))",
    "options": [
      "10000000000",
      "MemoryError (Tràn bộ nhớ)",
      "10",
      "0"
    ],
    "correctIndex": 0,
    "explanation": "Đối tượng `range` trong Python 3 chỉ lưu 3 tham số `start, stop, step` (lazy sequence) thay vì cấp phát toàn bộ danh sách trong RAM, nên `len(r)` tính ngay trong `O(1)` và in `10000000000`."
  },
  {
    "id": 40,
    "section": "OOP & Magic Methods",
    "title": "Kiểu dữ liệu của một Class (Metaclass type)",
    "prompt": "Output? (Kiểu dữ liệu của một Class)",
    "code": "class Student:\n    pass\nprint(type(Student))",
    "options": [
      "<class 'type'>",
      "<class 'object'>",
      "<class '__main__.Student'>",
      "Lỗi (TypeError)"
    ],
    "correctIndex": 0,
    "explanation": "Trong Python, mọi class bản thân nó là một đối tượng (instance) của metaclass mặc định `type`, nên `type(Student)` trả về `<class 'type'>`."
  },
  {
    "id": 41,
    "section": "OOP & Magic Methods",
    "title": "Thứ tự phân giải phương thức (MRO)",
    "prompt": "Output? (Thứ tự phân giải phương thức - MRO)",
    "code": "class A:\n    def ping(self): return \"A\"\nclass B(A):\n    def ping(self): return \"B\"\nclass C(A):\n    def ping(self): return \"C\"\nclass D(B, C): pass\n\nprint(D().ping())",
    "options": [
      "A",
      "B",
      "C",
      "Lỗi (Error)"
    ],
    "correctIndex": 1,
    "explanation": "Theo thứ tự phân giải phương thức MRO (C3 Linearization) từ trái sang phải của `class D(B, C)`, trình tự tìm kiếm là `D -> B -> C -> A -> object`, nên tìm thấy `B.ping()` trước và in ra `B`."
  },
  {
    "id": 42,
    "section": "OOP & Magic Methods",
    "title": "Kế thừa và hàm super()",
    "prompt": "Output? (Kế thừa và hàm super)",
    "code": "class Parent:\n    def show(self): return \"P\"\nclass Child(Parent):\n    def show(self): return super().show() + \"C\"\n\nprint(Child().show())",
    "options": [
      "P",
      "C",
      "PC",
      "Lỗi (AttributeError)"
    ],
    "correctIndex": 2,
    "explanation": "`super().show()` gọi phương thức `show` của lớp cha `Parent` trả về `\"P\"`, sau đó nối thêm `\"C\"` thành `\"PC\"`."
  },
  {
    "id": 43,
    "section": "OOP & Magic Methods",
    "title": "Biến của Class so với biến của Instance",
    "prompt": "Output? (Biến của Class so với biến của Instance)",
    "code": "class Dog:\n    legs = 4\n\nd1 = Dog()\nd2 = Dog()\nd1.legs = 3\nprint(d1.legs, d2.legs, Dog.legs)",
    "options": [
      "3 3 4",
      "3 4 4",
      "4 4 4",
      "3 3 3"
    ],
    "correctIndex": 1,
    "explanation": "`d1.legs = 3` chỉ tạo thuộc tính instance riêng trên `d1`, che khuất thuộc tính class `Dog.legs`. Cả `d2.legs` và `Dog.legs` vẫn giữ giá trị `4`, nên in ra `3 4 4`."
  },
  {
    "id": 44,
    "section": "OOP & Magic Methods",
    "title": "Cơ chế Name Mangling với thuộc tính __private",
    "prompt": "Output? (Cơ chế che giấu tên biến private - Name Mangling)",
    "code": "class Secret:\n    __key = 123\n\ns = Secret()\ntry:\n    print(s.__key)\nexcept AttributeError:\n    print(\"Err\")",
    "options": [
      "123",
      "Err",
      "None",
      "_Secret__key"
    ],
    "correctIndex": 1,
    "explanation": "Thuộc tính bắt đầu bằng hai dấu gạch dưới `__key` bị đổi tên (name mangling) thành `_Secret__key`. Truy cập trực tiếp `s.__key` từ ngoài class gây `AttributeError` và in ra `Err`."
  },
  {
    "id": 45,
    "section": "OOP & Magic Methods",
    "title": "Magic Method __len__ quy định giá trị Boolean",
    "prompt": "Output? (Magic Method quy định giá trị Boolean)",
    "code": "class EmptyBox:\n    def __len__(self):\n        return 0\n\nbox = EmptyBox()\nprint(bool(box))",
    "options": [
      "True",
      "False",
      "Lỗi (TypeError)",
      "0"
    ],
    "correctIndex": 1,
    "explanation": "Khi một class không định nghĩa `__bool__`, Python sẽ gọi `__len__`: nếu trả về `0` thì `bool(box)` là `False`, ngược lại là `True`."
  },
  {
    "id": 46,
    "section": "OOP & Magic Methods",
    "title": "So sánh isinstance() và type() trong kế thừa",
    "prompt": "Output? (So sánh isinstance và type)",
    "code": "class Animal: pass\nclass Cat(Animal): pass\n\nc = Cat()\nprint(isinstance(c, Animal), type(c) == Animal)",
    "options": [
      "True True",
      "False False",
      "False True",
      "True False"
    ],
    "correctIndex": 3,
    "explanation": "`isinstance(c, Animal)` xét cả quan hệ kế thừa nên trả về `True`; còn `type(c) == Animal` so sánh chính xác kiểu trực tiếp (`Cat == Animal`) nên trả về `False`."
  },
  {
    "id": 47,
    "section": "OOP & Magic Methods",
    "title": "Phương thức tĩnh (@staticmethod)",
    "prompt": "Output? (Phương thức tĩnh - Static Method)",
    "code": "class MathUtils:\n    @staticmethod\n    def add(a, b):\n        return a + b\n\nm = MathUtils()\nprint(m.add(1, 2), MathUtils.add(3, 4))",
    "options": [
      "3 7",
      "Lỗi (Thiếu self)",
      "3 None",
      "None 7"
    ],
    "correctIndex": 0,
    "explanation": "`@staticmethod` không tự truyền `self` hay `cls` và có thể gọi qua cả instance (`m.add(1, 2) -> 3`) lẫn qua tên class (`MathUtils.add(3, 4) -> 7`)."
  },
  {
    "id": 48,
    "section": "OOP & Magic Methods",
    "title": "Phương thức lớp (@classmethod)",
    "prompt": "Output? (Phương thức lớp - Class Method)",
    "code": "class Counter:\n    count = 0\n    @classmethod\n    def inc(cls):\n        cls.count += 1\n        return cls.count\n\nprint(Counter.inc(), Counter().inc())",
    "options": [
      "1 1",
      "1 2",
      "0 1",
      "Lỗi (TypeError)"
    ],
    "correctIndex": 1,
    "explanation": "`@classmethod` nhận tham số `cls` là chính lớp `Counter` dù được gọi từ class hay từ instance. Hai lần gọi đều tăng chung `Counter.count` lần lượt thành `1` và `2`."
  },
  {
    "id": 49,
    "section": "OOP & Magic Methods",
    "title": "Hành vi của @property chỉ đọc",
    "prompt": "Output? (Hành vi của Property Decorator)",
    "code": "class User:\n    @property\n    def name(self):\n        return \"Admin\"\n\nu = User()\ntry:\n    u.name = \"Guest\"\n    print(u.name)\nexcept AttributeError:\n    print(\"Err\")",
    "options": [
      "Admin",
      "Guest",
      "Err",
      "None"
    ],
    "correctIndex": 2,
    "explanation": "Decorator `@property` khi không định nghĩa `@name.setter` sẽ tạo thuộc tính chỉ đọc (read-only). Cố gán `u.name = \"Guest\"` sẽ phát sinh `AttributeError` và in `Err`."
  },
  {
    "id": 50,
    "section": "OOP & Magic Methods",
    "title": "Tối ưu bộ nhớ & giới hạn thuộc tính với __slots__",
    "prompt": "Output? (Tối ưu bộ nhớ với __slots__)",
    "code": "class Point:\n    __slots__ = ['x', 'y']\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\np = Point(1, 2)\ntry:\n    p.z = 3\n    print(p.z)\nexcept AttributeError:\n    print(\"Err\")",
    "options": [
      "3",
      "Err",
      "None",
      "Lỗi (NameError)"
    ],
    "correctIndex": 1,
    "explanation": "`__slots__ = ['x', 'y']` loại bỏ `__dict__` của instance và chỉ cho phép các thuộc tính `x`, `y`. Gán thêm `p.z = 3` gây `AttributeError` nên in ra `Err`."
  },
  {
    "id": 51,
    "section": "OOP & Magic Methods",
    "title": "Sự khác biệt giữa __new__ và __init__",
    "prompt": "Output? (Sự khác biệt giữa __new__ và __init__)",
    "code": "class A:\n    def __new__(cls):\n        print(\"New\")\n        return 5\n    def __init__(self):\n        print(\"Init\")\n\nprint(A())",
    "options": [
      "New Init 5",
      "New 5",
      "Init 5",
      "Lỗi (TypeError)"
    ],
    "correctIndex": 1,
    "explanation": "`__init__` chỉ được Python gọi tự động nếu `__new__` trả về một instance của lớp `A`. Vì `__new__` trả về số nguyên `5` (không phải instance của `A`), `__init__` không chạy và chương trình chỉ in `New` rồi `5`."
  },
  {
    "id": 52,
    "section": "OOP & Magic Methods",
    "title": "Kiểu dữ liệu của các class dựng sẵn (Metaclass)",
    "prompt": "Output? (Kiểu dữ liệu của các class có sẵn - Metaclass)",
    "code": "print(type(str), type(list))",
    "options": [
      "<class 'str'> <class 'list'>",
      "<class 'object'> <class 'object'>",
      "<class 'type'> <class 'type'>",
      "Lỗi (TypeError)"
    ],
    "correctIndex": 2,
    "explanation": "Cả `str` và `list` đều là các class (kiểu dựng sẵn), và trong Python mọi class đều có kiểu là metaclass `type`: `<class 'type'> <class 'type'>`."
  },
  {
    "id": 53,
    "section": "OOP & Magic Methods",
    "title": "Tính băm (Hashable) của Tuple chứa Set",
    "prompt": "Output? (Tính băm - Hashable của đối tượng)",
    "code": "k = (1, {2, 3})\ntry:\n    d = {k: \"value\"}\n    print(\"OK\")\nexcept TypeError:\n    print(\"Err\")",
    "options": [
      "OK",
      "Err",
      "None",
      "Lỗi (SyntaxError)"
    ],
    "correctIndex": 1,
    "explanation": "Một `tuple` chỉ hashable khi tất cả phần tử bên trong nó đều hashable. Vì `k` chứa `set` `{2, 3}` (unhashable), dùng `k` làm key của `dict` gây `TypeError` và in `Err`."
  },
  {
    "id": 54,
    "section": "OOP & Magic Methods",
    "title": "Ghi đè toán tử so sánh bằng __eq__",
    "prompt": "Output? (Ghi đè toán tử so sánh bằng __eq__)",
    "code": "class AlwaysEqual:\n    def __eq__(self, other):\n        return True\n\nobj = AlwaysEqual()\nprint(obj == \"Anything\", obj == 404)",
    "options": [
      "False False",
      "True True",
      "Lỗi (TypeError)",
      "True False"
    ],
    "correctIndex": 1,
    "explanation": "Khi định nghĩa `__eq__` luôn trả về `True`, mọi phép so sánh `obj == ...` với bất kỳ đối tượng nào đều trả về `True`, nên in ra `True True`."
  },
  {
    "id": 55,
    "section": "OOP & Magic Methods",
    "title": "Biến đối tượng thành Callable với __call__",
    "prompt": "Output? (Làm cho đối tượng có thể gọi được như hàm với __call__)",
    "code": "class Multiplier:\n    def __init__(self, factor):\n        self.factor = factor\n\n    def __call__(self, x):\n        return x * self.factor\n\ndouble = Multiplier(2)\nprint(double(5))",
    "options": [
      "2",
      "5",
      "10",
      "Lỗi (TypeError)"
    ],
    "correctIndex": 2,
    "explanation": "Magic method `__call__` cho phép gọi đối tượng như một hàm: `double(5)` thực thi `double.__call__(5)` trả về `5 * 2 = 10`."
  },
  {
    "id": 56,
    "section": "OOP & Magic Methods",
    "title": "C3 Linearization qua D.__mro__",
    "prompt": "Output? (Thứ tự phân giải kế thừa đa hình - C3 Linearization)",
    "code": "class A: pass\nclass B(A): pass\nclass C(A): pass\nclass D(B, C): pass\n\nprint([cls.__name__ for cls in D.__mro__[:4]])",
    "options": [
      "['D', 'B', 'C', 'A']",
      "['D', 'B', 'A', 'C']",
      "['D', 'C', 'B', 'A']",
      "Lỗi (MRO Error)"
    ],
    "correctIndex": 0,
    "explanation": "Thuật toán C3 Linearization đảm bảo lớp con đứng trước lớp cha chung `A` và giữ thứ tự trái-sang-phải `(B, C)`, nên `D.__mro__[:4]` là `['D', 'B', 'C', 'A']`."
  },
  {
    "id": 57,
    "section": "OOP & Magic Methods",
    "title": "Phương thức hủy __del__ và Reference Counting",
    "prompt": "Output? (Phương thức hủy __del__ và Garbage Collection)",
    "code": "class Test:\n    def __del__(self):\n        print(\"Deleted\")\n\nt = Test()\nt = None\nprint(\"End\")",
    "options": [
      "End Deleted",
      "Deleted End",
      "Deleted",
      "End"
    ],
    "correctIndex": 1,
    "explanation": "Trong CPython (dùng đếm tham chiếu), khi gán `t = None`, số tham chiếu tới đối tượng `Test()` giảm về `0` ngay lập tức, kích hoạt `__del__` in `Deleted` trước khi chạy `print(\"End\")`."
  },
  {
    "id": 58,
    "section": "OOP & Magic Methods",
    "title": "Khởi tạo Abstract Base Class (ABC)",
    "prompt": "Output? (Khởi tạo Abstract Base Class)",
    "code": "from abc import ABC, abstractmethod\n\nclass Shape(ABC):\n    @abstractmethod\n    def area(self): pass\n\ntry:\n    s = Shape()\n    print(\"OK\")\nexcept TypeError:\n    print(\"Err\")",
    "options": [
      "OK",
      "Err",
      "None",
      "Lỗi (ImportError)"
    ],
    "correctIndex": 1,
    "explanation": "Lớp trừu tượng kế thừa `ABC` có ít nhất một `@abstractmethod` chưa được cài đặt không thể khởi tạo trực tiếp — lệnh `Shape()` phát sinh `TypeError` và in `Err`."
  },
  {
    "id": 59,
    "section": "OOP & Magic Methods",
    "title": "Độc lập biến class khi kế thừa",
    "prompt": "Output? (Độc lập biến class khi kế thừa)",
    "code": "class Base:\n    val = 1\nclass Sub(Base):\n    pass\n\nSub.val = 2\nprint(Base.val, Sub.val)",
    "options": [
      "1 1",
      "2 2",
      "1 2",
      "2 1"
    ],
    "correctIndex": 2,
    "explanation": "Phép gán `Sub.val = 2` tạo thuộc tính `val` riêng trong namespace của lớp con `Sub`, không làm thay đổi `Base.val` (vẫn là `1`). Kết quả in `1 2`."
  },
  {
    "id": 60,
    "section": "OOP & Magic Methods",
    "title": "Kế thừa nhưng quên gọi super().__init__()",
    "prompt": "Output? (Kế thừa nhưng quên gọi super().__init__)",
    "code": "class Parent:\n    def __init__(self):\n        self.x = 10\n\nclass Child(Parent):\n    def __init__(self):\n        self.y = 20\n\nc = Child()\ntry:\n    print(c.x)\nexcept AttributeError:\n    print(\"Err\")",
    "options": [
      "10",
      "20",
      "Err",
      "None"
    ],
    "correctIndex": 2,
    "explanation": "`Child.__init__` ghi đè hoàn toàn `Parent.__init__` mà không gọi `super().__init__()`, nên thuộc tính `self.x` chưa từng được tạo trên `c` -> phát sinh `AttributeError` và in `Err`."
  },
  {
    "id": 61,
    "section": "Độ Phức Tạp, CTDL & Thuật Toán",
    "title": "Độ phức tạp vòng lặp nhân đôi bên trong vòng lặp tuyến tính",
    "prompt": "Độ phức tạp thời gian (Time Complexity) của đoạn code sau?",
    "code": "n = len(arr)\nfor i in range(n):\n    j = 1\n    while j < n:\n        j *= 2",
    "options": [
      "O(n^2)",
      "O(n log n)",
      "O(n)",
      "O(log n)"
    ],
    "correctIndex": 1,
    "explanation": "Vòng `for` bên ngoài lặp `n` lần; với mỗi lượt, vòng `while` nhân đôi `j` từ `1` tới `n` mất `O(log n)` bước. Tổng độ phức tạp là `O(n log n)`."
  },
  {
    "id": 62,
    "section": "Độ Phức Tạp, CTDL & Thuật Toán",
    "title": "Độ phức tạp của hàm Fibonacci đệ quy thuần",
    "prompt": "Độ phức tạp của hàm đệ quy sau đây?",
    "code": "def fib(n):\n    if n <= 1:\n        return n\n    return fib(n-1) + fib(n-2)",
    "options": [
      "O(n)",
      "O(2^n)",
      "O(n^2)",
      "O(log n)"
    ],
    "correctIndex": 1,
    "explanation": "Mỗi lời gọi đệ quy không dùng bộ nhớ đệm (memoization) phân nhánh thành 2 lời gọi con tính lặp lại nhiều bài toán con, tạo cây đệ quy có kích thước hàm mũ `O(2^n)`."
  },
  {
    "id": 63,
    "section": "Độ Phức Tạp, CTDL & Thuật Toán",
    "title": "CTDL kiểm tra tồn tại phần tử nhanh nhất trung bình",
    "prompt": "Cấu trúc dữ liệu nào giúp kiểm tra sự tồn tại của một phần tử nhanh nhất trong trường hợp trung bình?",
    "code": "",
    "options": [
      "List",
      "Dictionary (Hash Map)",
      "Tuple",
      "Linked List"
    ],
    "correctIndex": 1,
    "explanation": "Dictionary (bảng băm — Hash Map) dùng hàm băm ánh xạ trực tiếp khóa đến vị trí lưu trữ, cho độ phức tạp tìm kiếm trung bình `O(1)` (trong khi List, Tuple, Linked List đều mất `O(n)`)."
  },
  {
    "id": 64,
    "section": "Độ Phức Tạp, CTDL & Thuật Toán",
    "title": "Thuật toán sắp xếp ổn định (Stable Sort)",
    "prompt": "Thuật toán sắp xếp nào sau đây được coi là \"Stable Sort\" (Sắp xếp ổn định)?",
    "code": "",
    "options": [
      "Quick Sort",
      "Merge Sort",
      "Heap Sort",
      "Selection Sort"
    ],
    "correctIndex": 1,
    "explanation": "Merge Sort bảo toàn thứ tự tương đối ban đầu của các phần tử có khóa bằng nhau nên là thuật toán sắp xếp ổn định (Stable Sort). Quick Sort, Heap Sort và Selection Sort chuẩn đều không ổn định."
  },
  {
    "id": 65,
    "section": "Độ Phức Tạp, CTDL & Thuật Toán",
    "title": "Nguyên nhân lỗi Stack Overflow trong đệ quy",
    "prompt": "Lỗi \"Stack Overflow\" trong các bài toán đệ quy thường xảy ra do nguyên nhân nào?",
    "code": "",
    "options": [
      "Thiếu bộ nhớ RAM vật lý",
      "Thiếu điều kiện dừng (Base case) hoặc đệ quy quá sâu",
      "Tốc độ CPU quá chậm",
      "Do sử dụng quá nhiều biến cục bộ"
    ],
    "correctIndex": 1,
    "explanation": "Mỗi lời gọi hàm đệ quy đẩy một stack frame vào ngăn xếp gọi hàm (call stack). Nếu thiếu điều kiện dừng (base case) hoặc độ sâu đệ quy vượt giới hạn ngăn xếp, chương trình bị tràn ngăn xếp (Stack Overflow / `RecursionError`)."
  },
  {
    "id": 66,
    "section": "Độ Phức Tạp, CTDL & Thuật Toán",
    "title": "Ưu điểm chính của đệ quy so với vòng lặp",
    "prompt": "Ưu điểm chính của việc sử dụng đệ quy so với vòng lặp là gì?",
    "code": "",
    "options": [
      "Luôn chạy nhanh hơn và tốn ít bộ nhớ hơn",
      "Mã nguồn gọn gàng, dễ hiểu hơn với các cấu trúc dạng cây/phân tách",
      "Không bao giờ gây ra lỗi treo chương trình",
      "Có thể xử lý được các tập dữ liệu lớn hơn vòng lặp"
    ],
    "correctIndex": 1,
    "explanation": "Đệ quy thường tốn thêm chi phí lời gọi hàm và bộ nhớ stack so với vòng lặp, nhưng giúp biểu diễn các bài toán chia để trị, cây (tree), đồ thị hoặc quay lui rất ngắn gọn và trực quan."
  },
  {
    "id": 67,
    "section": "Độ Phức Tạp, CTDL & Thuật Toán",
    "title": "Số bước tối thiểu bài toán Tháp Hà Nội",
    "prompt": "Trong bài toán Tháp Hà Nội với n tầng, số bước di chuyển tối thiểu để hoàn thành là?",
    "code": "",
    "options": [
      "2n - 1",
      "2^n - 1",
      "n^2",
      "n!"
    ],
    "correctIndex": 1,
    "explanation": "Công thức truy hồi của bài toán Tháp Hà Nội là `T(n) = 2*T(n-1) + 1` với `T(1) = 1`, giải ra được số bước di chuyển tối thiểu là `2^n - 1`."
  },
  {
    "id": 68,
    "section": "Độ Phức Tạp, CTDL & Thuật Toán",
    "title": "Điều kiện áp dụng Tìm kiếm nhị phân (Binary Search)",
    "prompt": "Tìm kiếm nhị phân (Binary Search) yêu cầu danh sách đầu vào phải thỏa mãn điều kiện gì?",
    "code": "",
    "options": [
      "Danh sách không được chứa số âm",
      "Danh sách phải được sắp xếp trước",
      "Danh sách phải có số lượng phần tử là số chẵn",
      "Danh sách phải là kiểu Tuple"
    ],
    "correctIndex": 1,
    "explanation": "Tìm kiếm nhị phân loại bỏ một nửa không gian tìm kiếm sau mỗi phép so sánh với phần tử giữa, nên danh sách bắt buộc phải được sắp xếp trước (tăng dần hoặc giảm dần)."
  },
  {
    "id": 69,
    "section": "Độ Phức Tạp, CTDL & Thuật Toán",
    "title": "Thuật toán sắp xếp mặc định của Python (list.sort())",
    "prompt": "Thuật toán sắp xếp mặc định của Python (`list.sort()`) là gì?",
    "code": "",
    "options": [
      "Quick Sort",
      "Timsort (Kết hợp Merge Sort và Insertion Sort)",
      "Bubble Sort",
      "Shell Sort"
    ],
    "correctIndex": 1,
    "explanation": "Python (`list.sort()` và `sorted()`) sử dụng thuật toán Timsort — một thuật toán sắp xếp ổn định kết hợp Merge Sort và Insertion Sort, có độ phức tạp tốt nhất `O(n)` và xấu nhất `O(n log n)`."
  },
  {
    "id": 70,
    "section": "Độ Phức Tạp, CTDL & Thuật Toán",
    "title": "So sánh độ phức tạp x in container giữa List và Set",
    "prompt": "So sánh độ phức tạp của thao tác kiểm tra `x in container` giữa List và Set?",
    "code": "",
    "options": [
      "Ngang nhau, đều là O(n)",
      "List là O(n), Set là O(1)",
      "List là O(1), Set là O(n)",
      "Cả hai đều là O(log n)"
    ],
    "correctIndex": 1,
    "explanation": "`x in list` phải duyệt tuần tự từng phần tử nên tốn `O(n)`, còn `x in set` tra cứu qua bảng băm nên đạt độ phức tạp trung bình `O(1)`."
  },
  {
    "id": 71,
    "section": "Độ Phức Tạp, CTDL & Thuật Toán",
    "title": "Khi nào ưu tiên Generator (yield) thay vì List",
    "prompt": "Khi nào nên ưu tiên sử dụng Generator (dùng `yield`) thay vì List?",
    "code": "",
    "options": [
      "Khi cần truy cập ngẫu nhiên các phần tử qua chỉ số (index)",
      "Khi xử lý tập dữ liệu cực lớn để tiết kiệm bộ nhớ RAM",
      "Khi cần thực hiện các thao tác sắp xếp (sorting) trên dữ liệu",
      "Khi dữ liệu có kích thước nhỏ và cần tái sử dụng nhiều lần"
    ],
    "correctIndex": 1,
    "explanation": "Generator sinh từng phần tử theo nhu cầu (lazy evaluation) mà không nạp toàn bộ dãy vào bộ nhớ, cực kỳ hiệu quả về RAM khi duyệt luồng hoặc tập dữ liệu lớn."
  },
  {
    "id": 72,
    "section": "Độ Phức Tạp, CTDL & Thuật Toán",
    "title": "Độ phức tạp của min(my_set) và max(my_set)",
    "prompt": "Độ phức tạp thời gian của thao tác `min(my_set)` hoặc `max(my_set)` trong Python là?",
    "code": "",
    "options": [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n log n)"
    ],
    "correctIndex": 2,
    "explanation": "`set` trong Python là bảng băm không có thứ tự (unordered), nên để tìm giá trị nhỏ nhất hoặc lớn nhất bắt buộc phải quét qua toàn bộ `n` phần tử với độ phức tạp `O(n)`."
  },
  {
    "id": 73,
    "section": "Độ Phức Tạp, CTDL & Thuật Toán",
    "title": "Nhược điểm khi dùng list.pop(0) làm Queue",
    "prompt": "Nhược điểm chính khi sử dụng `list.pop(0)` để giả lập hàng đợi (Queue) trong Python là gì?",
    "code": "",
    "options": [
      "Không thể xóa được phần tử ở đầu danh sách",
      "Tốn thời gian O(n) do phải dịch chuyển toàn bộ các phần tử còn lại",
      "Gây ra lỗi bộ nhớ nếu list có quá nhiều phần tử",
      "Làm thay đổi kiểu dữ liệu của các phần tử trong list"
    ],
    "correctIndex": 1,
    "explanation": "`list` lưu mảng động liên tiếp trong bộ nhớ, nên khi xóa phần tử ở đầu (`pop(0)`), Python phải dịch trái toàn bộ `n - 1` phần tử còn lại, tốn thời gian `O(n)`."
  },
  {
    "id": 74,
    "section": "Độ Phức Tạp, CTDL & Thuật Toán",
    "title": "Cài đặt hàng đợi O(1) hai đầu với collections.deque",
    "prompt": "Để cài đặt hàng đợi (Queue) hiệu quả với độ phức tạp O(1) cho cả hai đầu, ta nên dùng class nào?",
    "code": "",
    "options": [
      "list",
      "collections.deque",
      "set",
      "tuple"
    ],
    "correctIndex": 1,
    "explanation": "`collections.deque` (double-ended queue) được cài đặt dưới dạng danh sách liên kết các khối (blocks), hỗ trợ `append`, `appendleft`, `pop`, `popleft` đều trong `O(1)`."
  },
  {
    "id": 75,
    "section": "Độ Phức Tạp, CTDL & Thuật Toán",
    "title": "Ứng dụng của thuật toán Dijkstra",
    "prompt": "Thuật toán Dijkstra được sử dụng rộng rãi nhất cho mục đích nào sau đây?",
    "code": "",
    "options": [
      "Sắp xếp một danh sách các chuỗi ký tự",
      "Tìm đường đi ngắn nhất giữa các đỉnh trong một đồ thị",
      "Tìm kiếm một từ khóa trong đoạn văn bản lớn",
      "Mã hóa dữ liệu để bảo mật thông tin"
    ],
    "correctIndex": 1,
    "explanation": "Thuật toán Dijkstra dùng để tìm đường đi ngắn nhất từ một đỉnh nguồn tới các đỉnh còn lại trên đồ thị có trọng số không âm."
  },
  {
    "id": 76,
    "section": "Độ Phức Tạp, CTDL & Thuật Toán",
    "title": "Độ phức tạp xấu nhất của Cây nhị phân tìm kiếm (BST)",
    "prompt": "Trong trường hợp xấu nhất (đồ thị bị lệch hẳn về một phía), độ phức tạp tìm kiếm của Cây nhị phân tìm kiếm (BST) là?",
    "code": "",
    "options": [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n log n)"
    ],
    "correctIndex": 2,
    "explanation": "Khi các khóa được chèn theo thứ tự tăng/giảm dần mà không cân bằng lại, BST suy biến thành danh sách liên kết có chiều cao `n`, khiến độ phức tạp tìm kiếm xấu nhất là `O(n)`."
  },
  {
    "id": 77,
    "section": "Độ Phức Tạp, CTDL & Thuật Toán",
    "title": "Cơ chế xử lý đụng độ băm (Hash collision) trong dict Python",
    "prompt": "Python xử lý hiện tượng va chạm mã băm (Hash collision) trong `dict` theo cơ chế nào?",
    "code": "",
    "options": [
      "Chèn vào danh sách liên kết (Chaining)",
      "Thăm dò mở (Open addressing / Probing)",
      "Bỏ qua giá trị mới và giữ lại giá trị cũ",
      "Ngay lập tức dừng chương trình và báo lỗi"
    ],
    "correctIndex": 1,
    "explanation": "CPython cài đặt `dict` bằng bảng băm sử dụng cơ chế thăm dò mở (Open Addressing với chuỗi probing có nhiễu loạn `perturb`) thay vì Separate Chaining."
  },
  {
    "id": 78,
    "section": "Độ Phức Tạp, CTDL & Thuật Toán",
    "title": "Độ phức tạp tính Fibonacci bằng Quy hoạch động",
    "prompt": "Sử dụng Quy hoạch động (Dynamic Programming) để tính số Fibonacci thứ n có độ phức tạp là?",
    "code": "",
    "options": [
      "O(1)",
      "O(n)",
      "O(n^2)",
      "O(2^n)"
    ],
    "correctIndex": 1,
    "explanation": "Quy hoạch động lưu trữ kết quả các bài toán con đã tính (`F(0)..F(n)`), mỗi giá trị chỉ cần tính đúng 1 lần nên độ phức tạp thời gian giảm xuống còn `O(n)`."
  },
  {
    "id": 79,
    "section": "Độ Phức Tạp, CTDL & Thuật Toán",
    "title": "Phân loại thuật toán K-Means trong Machine Learning",
    "prompt": "Thuật toán K-Means thường được xếp vào loại học máy (Machine Learning) nào?",
    "code": "",
    "options": [
      "Học có giám sát (Supervised Learning)",
      "Học không giám sát (Unsupervised Learning - Phân cụm)",
      "Học tăng cường (Reinforcement Learning)",
      "Học sâu (Deep Learning)"
    ],
    "correctIndex": 1,
    "explanation": "K-Means tự gom nhóm dữ liệu không có nhãn thành `K` cụm dựa trên khoảng cách đến tâm cụm, nên thuộc nhóm Học không giám sát (Unsupervised Learning)."
  },
  {
    "id": 80,
    "section": "Độ Phức Tạp, CTDL & Thuật Toán",
    "title": "Độ phức tạp của 3 vòng lặp for lồng nhau",
    "prompt": "Độ phức tạp của một thuật toán có 3 vòng lặp `for` lồng nhau, mỗi vòng lặp đều chạy từ 1 đến n là?",
    "code": "",
    "options": [
      "O(n)",
      "O(n^2)",
      "O(n^3)",
      "O(3n)"
    ],
    "correctIndex": 2,
    "explanation": "Ba vòng lặp lồng nhau độc lập, mỗi vòng chạy `n` lần sẽ thực hiện `n × n × n = n^3` phép toán cơ bản, tức độ phức tạp thời gian `O(n^3)`."
  },
  {
    "id": 81,
    "section": "Python Nâng Cao & Thực Chiến",
    "title": "Phạm vi biến của Exception trong Python 3",
    "prompt": "Output? (Phạm vi biến của Exception)",
    "code": "try:\n    1 / 0\nexcept ZeroDivisionError as e:\n    print(\"Caught\")\n\ntry:\n    print(e)\nexcept NameError:\n    print(\"Not defined\")",
    "options": [
      "Caught Caught",
      "Caught Not defined",
      "Caught None",
      "Lỗi (SyntaxError)"
    ],
    "correctIndex": 1,
    "explanation": "Trong Python 3, biến ngoại lệ `e` tự động bị xóa khỏi scope ngay khi kết thúc khối `except` (tránh tham chiếu vòng với traceback). Khối `try` thứ hai gặp `NameError` nên in `Not defined` -> tổng cộng in `Caught` rồi `Not defined`."
  },
  {
    "id": 82,
    "section": "Python Nâng Cao & Thực Chiến",
    "title": "Thời điểm đánh giá biểu thức tham số mặc định",
    "prompt": "Output? (Giá trị mặc định của tham số được tính toán khi nào?)",
    "code": "import time\ndef test(arg=time.time()):\n    return arg\n\nval1 = test()\ntime.sleep(0.1)\nval2 = test()\nprint(val1 == val2)",
    "options": [
      "True",
      "False",
      "Lỗi (TypeError)",
      "None"
    ],
    "correctIndex": 0,
    "explanation": "Biểu thức tham số mặc định `arg=time.time()` chỉ được đánh giá MỘT LẦN DUY NHẤT tại thời điểm chạy lệnh `def`, không tính lại mỗi lần gọi hàm. Do đó `val1` và `val2` bằng nhau -> `True`."
  },
  {
    "id": 83,
    "section": "Python Nâng Cao & Thực Chiến",
    "title": "Phạm vi biến trong thân Class (Class Scopes)",
    "prompt": "Output? (Phạm vi biến trong Class - Class Scopes)",
    "code": "x = 1\nclass MyClass:\n    x = 2\n    y = x\n    def get_x(self):\n        return x\n\nobj = MyClass()\nprint(obj.y, obj.get_x())",
    "options": [
      "2 2",
      "2 1",
      "1 1",
      "1 2"
    ],
    "correctIndex": 1,
    "explanation": "Trong thân class, `y = x` lấy `x = 2` của class namespace. Tuy nhiên, phương thức `get_x` không kế thừa phạm vi class vào quy tắc LEGB — truy cập `x` không có `self.` sẽ tìm ra biến toàn cục `x = 1`. Kết quả là `2 1`."
  },
  {
    "id": 84,
    "section": "Python Nâng Cao & Thực Chiến",
    "title": "Biến lặp của vòng for tồn tại sau vòng lặp (Loop leak)",
    "prompt": "Output? (Vòng lặp For và biến rò rỉ - Loop leak)",
    "code": "for k in range(5):\n    pass\nprint(k)",
    "options": [
      "4",
      "5",
      "Lỗi (NameError)",
      "None"
    ],
    "correctIndex": 0,
    "explanation": "Vòng lặp `for` trong Python không tạo block scope mới. Sau khi lặp qua `0, 1, 2, 3, 4`, biến `k` vẫn tồn tại và giữ giá trị cuối cùng là `4`."
  },
  {
    "id": 85,
    "section": "Python Nâng Cao & Thực Chiến",
    "title": "Giá trị chân trị và phép so sánh của NaN",
    "prompt": "Output? (Giá trị chân trị của số thực đặc biệt NaN)",
    "code": "import math\nnan_val = float('nan')\nprint(bool(nan_val), nan_val == nan_val)",
    "options": [
      "True True",
      "False False",
      "True False",
      "False True"
    ],
    "correctIndex": 2,
    "explanation": "Trong Python, `NaN` khác `0` nên `bool(nan_val)` là `True`. Tuy nhiên theo chuẩn IEEE 754, `NaN` không bao giờ bằng chính nó nên `nan_val == nan_val` trả về `False` -> `True False`."
  },
  {
    "id": 86,
    "section": "Python Nâng Cao & Thực Chiến",
    "title": "Phép tính và so sánh với vô cực (float('inf'))",
    "prompt": "Output? (Toán tử cộng với vô cực)",
    "code": "inf = float('inf')\nprint(inf + 100 == inf, inf > 10**20)",
    "options": [
      "True True",
      "False True",
      "True False",
      "False False"
    ],
    "correctIndex": 0,
    "explanation": "Vô cực dương cộng thêm bất kỳ số hữu hạn nào vẫn là vô cực (`inf + 100 == inf` là `True`), và vô cực luôn lớn hơn mọi số hữu hạn (`inf > 10**20` là `True`)."
  },
  {
    "id": 87,
    "section": "Python Nâng Cao & Thực Chiến",
    "title": "Thay đổi kích thước Dictionary khi đang duyệt",
    "prompt": "Output? (Thay đổi kích thước Dictionary khi đang lặp)",
    "code": "d = {1: \"a\", 2: \"b\"}\ntry:\n    for key in d:\n        d[key+10] = \"c\"\nexcept RuntimeError:\n    print(\"Err\")",
    "options": [
      "Err",
      "{1: 'a', 2: 'b', 11: 'c', 12: 'c'}",
      "Vòng lặp vô hạn",
      "None"
    ],
    "correctIndex": 0,
    "explanation": "Thêm hoặc xóa key làm thay đổi kích thước của `dict` ngay trong lúc đang duyệt bằng vòng `for` sẽ ném ra `RuntimeError: dictionary changed size during iteration` -> in `Err`."
  },
  {
    "id": 88,
    "section": "Python Nâng Cao & Thực Chiến",
    "title": "So sánh mã băm của hai Tuple bằng nhau",
    "prompt": "Output? (So sánh mã băm của Tuple bằng nhau)",
    "code": "t1 = (1, 2, (3, 4))\nt2 = (1, 2, (3, 4))\nprint(hash(t1) == hash(t2))",
    "options": [
      "True",
      "False",
      "Ngẫu nhiên tùy mỗi lần chạy",
      "Lỗi (TypeError)"
    ],
    "correctIndex": 0,
    "explanation": "Cả hai tuple chỉ chứa các đối tượng bất biến (số nguyên và tuple con) và bằng nhau về giá trị (`t1 == t2`). Theo bất biến hash của Python, trong cùng tiến trình mọi đối tượng bằng nhau bắt buộc có cùng giá trị `hash` -> `True`."
  },
  {
    "id": 89,
    "section": "Python Nâng Cao & Thực Chiến",
    "title": "Cơ chế String Interning với chuỗi định danh",
    "prompt": "Output? (Cơ chế String Interning với chuỗi dài)",
    "code": "s1 = \"python_is_cool_2026\"\ns2 = \"python_is_cool_2026\"\nprint(s1 is s2)",
    "options": [
      "True",
      "False",
      "Ngẫu nhiên",
      "Lỗi (AttributeError)"
    ],
    "correctIndex": 0,
    "explanation": "Các chuỗi hằng chỉ gồm ký tự định danh (`A-Z, a-z, 0-9, _`) và khai báo trong cùng khối mã được trình biên dịch CPython interning trỏ về cùng một đối tượng chuỗi -> `s1 is s2` là `True`."
  },
  {
    "id": 90,
    "section": "Python Nâng Cao & Thực Chiến",
    "title": "Toán tử Walrus (:=) trong Python 3.8+",
    "prompt": "Output? (Toán tử gán Walrus Operator - Python 3.8+)",
    "code": "if (n := len([1, 2, 3])) > 2:\n    print(n * 2)",
    "options": [
      "6",
      "3",
      "True",
      "Lỗi (SyntaxError)"
    ],
    "correctIndex": 0,
    "explanation": "Toán tử Walrus `:=` vừa gán `n = len([1, 2, 3]) = 3` vừa trả về giá trị `3` để so sánh `3 > 2` (đúng), sau đó in `n * 2 = 6`."
  },
  {
    "id": 91,
    "section": "Python Nâng Cao & Thực Chiến",
    "title": "f-string debug {x=} trong Python 3.8+",
    "prompt": "Output? (f-string debug hỗ trợ in tên biến - Python 3.8+)",
    "code": "x = 10\nprint(f\"{x=}\")",
    "options": [
      "10",
      "x=10",
      "x=",
      "Lỗi (SyntaxError)"
    ],
    "correctIndex": 1,
    "explanation": "Từ Python 3.8, hậu tố `=` trong f-string (`f\"{x=}\"`) tự động in cả tên biểu thức kèm dấu `=` và giá trị của nó -> `x=10`."
  },
  {
    "id": 92,
    "section": "Python Nâng Cao & Thực Chiến",
    "title": "Giá trị biến __name__ khi chạy script trực tiếp",
    "prompt": "Giá trị của biến `__name__` sẽ là gì khi file script được chạy trực tiếp?",
    "code": "",
    "options": [
      "filename",
      "'__main__'",
      "None",
      "'script'"
    ],
    "correctIndex": 1,
    "explanation": "Khi một file Python được thực thi trực tiếp (không phải qua `import`), trình thông dịch gán biến đặc biệt `__name__` bằng chuỗi `'__main__'`."
  },
  {
    "id": 93,
    "section": "Python Nâng Cao & Thực Chiến",
    "title": "Hàm zip_longest từ module itertools",
    "prompt": "Output? (Hàm zip_longest từ itertools)",
    "code": "from itertools import zip_longest\nresult = list(zip_longest([1], [2, 3], fillvalue=0))\nprint(result)",
    "options": [
      "[(1, 2)]",
      "[(1, 2), (0, 3)]",
      "[(1, 2), (None, 3)]",
      "Lỗi (TypeError)"
    ],
    "correctIndex": 1,
    "explanation": "`itertools.zip_longest` ghép cặp theo danh sách dài nhất và điền các vị trí thiếu bằng `fillvalue=0`, tạo ra `[(1, 2), (0, 3)]`."
  },
  {
    "id": 94,
    "section": "Python Nâng Cao & Thực Chiến",
    "title": "Magic method __getitem__ và tính Subscriptable",
    "prompt": "Việc định nghĩa phương thức `__getitem__` giúp class trở thành đối tượng loại nào?",
    "code": "",
    "options": [
      "Callable (Có thể gọi như hàm)",
      "Subscriptable (Có thể truy cập qua chỉ số [index])",
      "Iterable (Có thể lặp)",
      "String (Chuỗi ký tự)"
    ],
    "correctIndex": 1,
    "explanation": "Định nghĩa `__getitem__(self, key)` biến đối tượng thành **Subscriptable**, cho phép truy cập phần tử bằng cú pháp ngoặc vuông `obj[index]` hoặc `obj[key]`."
  },
  {
    "id": 95,
    "section": "Python Nâng Cao & Thực Chiến",
    "title": "Giao thức lặp (Iterator Protocol)",
    "prompt": "Bộ đôi phương thức nào sau đây tạo thành \"Giao thức lặp\" (Iterator Protocol)?",
    "code": "",
    "options": [
      "__init__ và __del__",
      "__iter__ và __next__",
      "__enter__ và __exit__",
      "__get__ và __set__"
    ],
    "correctIndex": 1,
    "explanation": "Một đối tượng tuân thủ Iterator Protocol trong Python cần cài đặt bộ đôi `__iter__()` (trả về chính iterator) và `__next__()` (trả về phần tử tiếp theo hoặc ném `StopIteration`)."
  },
  {
    "id": 96,
    "section": "Python Nâng Cao & Thực Chiến",
    "title": "Ảnh hưởng chính của GIL trong CPython",
    "prompt": "Ảnh hưởng chính của GIL (Global Interpreter Lock) trong CPython là gì?",
    "code": "",
    "options": [
      "Không cho phép chạy nhiều tiến trình (process) cùng lúc",
      "Ngăn cản nhiều luồng (thread) chạy bytecode Python song song trên đa nhân",
      "Tự động tăng tốc độ xử lý các phép toán số học",
      "Quản lý việc cấp phát và giải phóng RAM"
    ],
    "correctIndex": 1,
    "explanation": "GIL là một khóa toàn cục trong CPython chỉ cho phép một luồng (thread) thực thi bytecode Python tại một thời điểm, hạn chế song song hóa CPU-bound đa luồng trên nhiều nhân (muốn chạy song song thực sự cần `multiprocessing`)."
  },
  {
    "id": 97,
    "section": "Python Nâng Cao & Thực Chiến",
    "title": "Câu lệnh import this (The Zen of Python)",
    "prompt": "Câu lệnh `import this` trong Python sẽ thực hiện hành động gì?",
    "code": "",
    "options": [
      "Hiển thị triết lý thiết kế \"The Zen of Python\"",
      "Hiển thị phiên bản hiện tại của Python",
      "Mở tài liệu hướng dẫn (Help) của Python",
      "Lỗi (SyntaxError)"
    ],
    "correctIndex": 0,
    "explanation": "`import this` là một Easter Egg nổi tiếng của Python, in ra 19 câu châm ngôn triết lý thiết kế \"The Zen of Python\" (PEP 20) của Tim Peters."
  },
  {
    "id": 98,
    "section": "Python Nâng Cao & Thực Chiến",
    "title": "Kiểm tra giới hạn đệ quy với sys.getrecursionlimit()",
    "prompt": "Hàm nào dùng để kiểm tra giới hạn số lần gọi đệ quy tối đa trong hệ thống? Output của đoạn code sau?",
    "code": "import sys\nprint(sys.getrecursionlimit() > 100)",
    "options": [
      "True (Mặc định là 1000)",
      "False",
      "Lỗi (AttributeError)",
      "None"
    ],
    "correctIndex": 0,
    "explanation": "`sys.getrecursionlimit()` trả về giới hạn độ sâu ngăn xếp đệ quy mặc định của Python (thường là `1000`), lớn hơn `100` nên biểu thức in ra `True`."
  },
  {
    "id": 99,
    "section": "Python Nâng Cao & Thực Chiến",
    "title": "Toán tử bitwise XOR (^) với số nguyên",
    "prompt": "Output? (Toán tử bitwise XOR với số nguyên)",
    "code": "print(5 ^ 3)",
    "options": [
      "8",
      "2",
      "6",
      "15"
    ],
    "correctIndex": 2,
    "explanation": "Ở hệ nhị phân, `5 = 101₂` và `3 = 011₂`. Phép XOR bit `^` cho `1` tại các vị trí bit khác nhau: `101 ^ 011 = 110₂ = 6`."
  },
  {
    "id": 100,
    "section": "Python Nâng Cao & Thực Chiến",
    "title": "Magic methods của Context Manager (câu lệnh with)",
    "prompt": "Phương thức magic nào được gọi khi sử dụng câu lệnh `with` (Context Manager)?",
    "code": "",
    "options": [
      "__init__",
      "__call__",
      "__enter__ và __exit__",
      "__open__ và __close__"
    ],
    "correctIndex": 2,
    "explanation": "Context Manager của câu lệnh `with` sử dụng `__enter__` để thiết lập/trả về tài nguyên khi vào khối lệnh và `__exit__` để dọn dẹp tài nguyên an toàn khi thoát khối (kể cả khi có ngoại lệ)."
  }
];
