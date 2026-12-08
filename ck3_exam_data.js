// Đề Ôn Thi Cuối Kỳ (Đề số 3 - Mã đề 003) — Môn: Tư Duy Tính Toán (50 câu - 60 phút)
window.CK3_EXAM_QUESTIONS = [
  {
    "id": 1,
    "section": "Tư duy tính toán & AI",
    "title": "Khác biệt cơ bản giữa Tư duy tính toán và Lập trình",
    "prompt": "Tư duy tính toán (Computational Thinking) khác với lập trình (Programming) ở điểm nào cơ bản nhất?",
    "code": "",
    "options": [
      "Tư duy tính toán là quá trình tư duy để giải quyết vấn đề, còn lập trình là việc viết mã lệnh để máy tính thực thi giải pháp đó.",
      "Tư duy tính toán chỉ dành cho nhà toán học.",
      "Lập trình không cần tư duy.",
      "Hai khái niệm này là một, không có sự khác biệt."
    ],
    "correctIndex": 0,
    "explanation": "Tư duy tính toán là phương pháp phân tích, trừu tượng hóa và thiết kế lời giải cho vấn đề; còn lập trình là bước hiện thực hóa lời giải đó bằng ngôn ngữ lập trình để máy tính chạy được."
  },
  {
    "id": 2,
    "section": "Tư duy tính toán & AI",
    "title": "Khái niệm Thiết kế thuật toán trong trò chơi Angry Birds",
    "prompt": "Trong ví dụ về trò chơi Angry Birds (code.org), việc sắp xếp các khối lệnh \"Move Forward\", \"Turn Left\" theo đúng trình tự để chim bắt được lợn thể hiện khái niệm nào?",
    "code": "",
    "options": [
      "Trừu tượng hóa dữ liệu.",
      "Thiết kế thuật toán (Algorithm Design).",
      "Phần cứng máy tính.",
      "Mạng máy tính."
    ],
    "correctIndex": 1,
    "explanation": "Thuật toán (Algorithm) là một dãy hữu hạn các bước rõ ràng, có thứ tự để giải quyết bài toán. Việc sắp xếp chuỗi bước đi đúng trình tự chính là Thiết kế thuật toán."
  },
  {
    "id": 3,
    "section": "Tư duy tính toán & AI",
    "title": "Nguyên lý hoạt động của AI tạo sinh (Generative AI)",
    "prompt": "Công nghệ AI tạo sinh (Generative AI) như ChatGPT hoạt động dựa trên nguyên lý chính nào khi viết code?",
    "code": "",
    "options": [
      "Sao chép nguyên văn từ sách giáo khoa.",
      "Dự đoán token (từ/ký tự) tiếp theo dựa trên xác suất từ lượng dữ liệu huấn luyện khổng lồ.",
      "Hiểu sâu sắc ý nghĩa triết học của vấn đề.",
      "Chạy thử code trên máy tính thật trước khi trả lời."
    ],
    "correctIndex": 1,
    "explanation": "Các mô hình ngôn ngữ lớn (LLM) sinh văn bản và mã nguồn bằng cách dự đoán xác suất của token kế tiếp dựa trên ngữ cảnh đã có và tri thức học được từ dữ liệu huấn luyện."
  },
  {
    "id": 4,
    "section": "Tư duy tính toán & AI",
    "title": "Khái niệm Prompt Engineering",
    "prompt": "Khi sử dụng AI để hỗ trợ lập trình, \"Prompt Engineering\" là gì?",
    "code": "",
    "options": [
      "Kỹ thuật thiết kế phần cứng cho AI.",
      "Kỹ thuật sửa lỗi phần mềm.",
      "Nghệ thuật đặt câu hỏi/câu lệnh đầu vào (input) sao cho AI hiểu và trả về kết quả chính xác nhất.",
      "Việc cài đặt Python."
    ],
    "correctIndex": 2,
    "explanation": "Prompt Engineering là kỹ thuật thiết kế, tinh chỉnh câu lệnh đầu vào (ngữ cảnh, yêu cầu, định dạng, ví dụ) để hướng dẫn mô hình AI tạo ra kết quả đúng ý và chính xác nhất."
  },
  {
    "id": 5,
    "section": "Cú pháp & Kiểu dữ liệu Python",
    "title": "Ép kiểu chuỗi sang số thực (float)",
    "prompt": "Lệnh nào sau đây dùng để ép kiểu (convert) chuỗi \"3.14\" thành số thực?",
    "code": "",
    "options": [
      "int(\"3.14\")",
      "str(3.14)",
      "float(\"3.14\")",
      "real(\"3.14\")"
    ],
    "correctIndex": 2,
    "explanation": "Hàm dựng sẵn `float(\"3.14\")` chuyển chuỗi `\"3.14\"` thành số thực `3.14`. `int(\"3.14\")` gây `ValueError`, còn Python không có hàm `real()`."
  },
  {
    "id": 6,
    "section": "Cú pháp & Kiểu dữ liệu Python",
    "title": "Ý nghĩa toán tử ** trong Python",
    "prompt": "Toán tử ** trong Python thực hiện phép tính gì?",
    "code": "",
    "options": [
      "Nhân đôi.",
      "Chia lấy dư.",
      "Lũy thừa (Mũ).",
      "Căn bậc hai."
    ],
    "correctIndex": 2,
    "explanation": "Trong Python, toán tử `**` dùng để tính lũy thừa (ví dụ `2 ** 3 == 8`)."
  },
  {
    "id": 7,
    "section": "Cú pháp & Kiểu dữ liệu Python",
    "title": "Tham số sep trong hàm print()",
    "prompt": "Kết quả của lệnh print(1, 2, 3, sep='-') là:",
    "code": "print(1, 2, 3, sep='-')",
    "options": [
      "123",
      "1-2-3",
      "1 2 3",
      "1,2,3"
    ],
    "correctIndex": 1,
    "explanation": "Tham số `sep` quy định chuỗi phân cách giữa các đối số khi in (mặc định là dấu cách `' '`). Với `sep='-'`, kết quả là `1-2-3`."
  },
  {
    "id": 8,
    "section": "Cú pháp & Kiểu dữ liệu Python",
    "title": "Giá trị Truthy / Falsy trong điều kiện if",
    "prompt": "Điều kiện if x: sẽ được coi là True khi x có giá trị nào sau đây?",
    "code": "",
    "options": [
      "0",
      "\"\" (chuỗi rỗng)",
      "[] (list rỗng)",
      "[1] (list có phần tử)"
    ],
    "correctIndex": 3,
    "explanation": "Trong Python, `0`, `\"\"`, `[]`, `{}`, `None`, `False` đều là Falsy (`bool(x) == False`). Danh sách khác rỗng `[1]` là Truthy (`bool([1]) == True`)."
  },
  {
    "id": 9,
    "section": "Lưu đồ & Vòng lặp",
    "title": "Ý nghĩa hình chữ nhật trong sơ đồ khối (Flowchart)",
    "prompt": "Sơ đồ khối (Flowchart) dùng hình chữ nhật để biểu diễn điều gì?",
    "code": "",
    "options": [
      "Điểm bắt đầu / kết thúc.",
      "Khối xử lý/tính toán (Process).",
      "Khối điều kiện (Decision).",
      "Khối nhập/xuất (Input/Output)."
    ],
    "correctIndex": 1,
    "explanation": "Quy ước lưu đồ chuẩn: Hình oval = Bắt đầu/Kết thúc; Hình chữ nhật = Xử lý/Tính toán (Process); Hình thoi = Điều kiện (Decision); Hình bình hành = Nhập/Xuất (I/O)."
  },
  {
    "id": 10,
    "section": "Lưu đồ & Vòng lặp",
    "title": "Hàm range() với bước nhảy âm",
    "prompt": "Vòng lặp for i in range(10, 0, -2): sẽ sinh ra các giá trị nào?",
    "code": "for i in range(10, 0, -2):\n    print(i)",
    "options": [
      "10, 9, 8, 7, ..., 1",
      "10, 8, 6, 4, 2",
      "10, 8, 6, 4",
      "0, 2, 4, 6, 8, 10"
    ],
    "correctIndex": 1,
    "explanation": "`range(10, 0, -2)` bắt đầu từ `10`, mỗi bước giảm `2` và dừng **trước** `0`, nên sinh ra đúng `10, 8, 6, 4, 2` (lưu ý: bảng đáp án cuối PDF gốc ghi nhầm C, chạy thực tế trên Python `list(range(10, 0, -2))` cho `[10, 8, 6, 4, 2]` — đáp án chính xác là B)."
  },
  {
    "id": 11,
    "section": "Lưu đồ & Vòng lặp",
    "title": "Khởi tạo biến tích lũy tính tổng",
    "prompt": "Để tính tổng các phần tử trong danh sách L, ta thường sử dụng biến tích lũy (accumulator) được khởi tạo bằng bao nhiêu?",
    "code": "",
    "options": [
      "total = 1",
      "total = 0",
      "total = []",
      "total = None"
    ],
    "correctIndex": 1,
    "explanation": "Phần tử đơn vị của phép cộng là `0` (`0 + x = x`), nên biến tích lũy tổng luôn khởi tạo `total = 0` (còn tính tích mới khởi tạo bằng `1`)."
  },
  {
    "id": 12,
    "section": "Lưu đồ & Vòng lặp",
    "title": "Khi nào dùng vòng lặp lồng nhau (Nested Loop)",
    "prompt": "Khi nào nên sử dụng vòng lặp lồng nhau (Nested Loop)?",
    "code": "",
    "options": [
      "Khi cần tính tổng 2 số.",
      "Khi cần duyệt qua một danh sách 2 chiều (bảng, ma trận) hoặc in hình bàn cờ.",
      "Khi muốn thoát chương trình.",
      "Khi cần nhập dữ liệu từ bàn phím."
    ],
    "correctIndex": 1,
    "explanation": "Vòng lặp lồng nhau (vòng ngoài duyệt hàng, vòng trong duyệt cột) được dùng phổ biến để xử lý dữ liệu dạng lưới 2 chiều (ma trận, bảng, cặp phần tử)."
  },
  {
    "id": 13,
    "section": "Hàm & Cấu trúc dữ liệu",
    "title": "Sự khác biệt giữa print() và return trong hàm",
    "prompt": "Sự khác biệt giữa print() và return trong hàm là gì?",
    "code": "",
    "options": [
      "print trả về giá trị cho hàm gọi nó, return in ra màn hình.",
      "print in ra màn hình nhưng không trả về giá trị để dùng tiếp, return trả về giá trị cho nơi gọi hàm.",
      "Cả hai đều kết thúc hàm ngay lập tức.",
      "Không có sự khác biệt."
    ],
    "correctIndex": 1,
    "explanation": "`print()` chỉ hiển thị nội dung ra màn hình (hàm không có `return` sẽ ngầm trả về `None`), còn `return` kết thúc hàm và gửi giá trị trả về cho nơi gọi để tính toán tiếp."
  },
  {
    "id": 14,
    "section": "Hàm & Cấu trúc dữ liệu",
    "title": "Tham số có giá trị mặc định trong Python",
    "prompt": "Hàm def my_func(a, b=5): có nghĩa là gì?",
    "code": "def my_func(a, b=5):\n    return a + b",
    "options": [
      "Tham số b là bắt buộc.",
      "Tham số b có giá trị mặc định là 5 nếu người dùng không truyền vào.",
      "Hàm luôn trả về 5.",
      "Tham số a phải bằng 5."
    ],
    "correctIndex": 1,
    "explanation": "`b=5` là tham số mặc định (default argument): nếu gọi `my_func(3)` thì `b` nhận `5`; nếu gọi `my_func(3, 10)` thì `b` nhận `10`."
  },
  {
    "id": 15,
    "section": "Hàm & Cấu trúc dữ liệu",
    "title": "Cắt lát danh sách (List Slicing)",
    "prompt": "Cho danh sách lst = [0, 1, 2, 3, 4, 5]. Lệnh lst[1:4] (Slicing) trả về kết quả gì?",
    "code": "lst = [0, 1, 2, 3, 4, 5]\nprint(lst[1:4])",
    "options": [
      "[1, 2]",
      "[1, 2, 3]",
      "[0, 1, 2, 3]",
      "[1, 2, 3, 4]"
    ],
    "correctIndex": 1,
    "explanation": "Slicing `lst[start:stop]` lấy từ chỉ số `start` đến `stop - 1`. Do đó `lst[1:4]` lấy các phần tử ở chỉ số `1, 2, 3` là `[1, 2, 3]`."
  },
  {
    "id": 16,
    "section": "Hàm & Cấu trúc dữ liệu",
    "title": "Cấu trúc dữ liệu không chứa phần tử trùng lặp",
    "prompt": "Cấu trúc dữ liệu nào KHÔNG cho phép chứa các phần tử trùng lặp (duplicate)?",
    "code": "",
    "options": [
      "List",
      "Tuple",
      "Set",
      "String"
    ],
    "correctIndex": 2,
    "explanation": "`set` (tập hợp) tự động loại bỏ các phần tử trùng nhau — mỗi phần tử trong `set` là duy nhất."
  },
  {
    "id": 17,
    "section": "Hàm & Cấu trúc dữ liệu",
    "title": "Phương thức d.keys() của Dictionary",
    "prompt": "Phương thức d.keys() của Dictionary trả về cái gì?",
    "code": "",
    "options": [
      "Danh sách các giá trị (values).",
      "Danh sách các khóa (keys).",
      "Danh sách các cặp (key, value).",
      "Số lượng phần tử."
    ],
    "correctIndex": 1,
    "explanation": "`d.keys()` trả về đối tượng view chứa tất cả các khóa (keys) của dictionary `d` (`d.values()` trả về giá trị, `d.items()` trả về các cặp `(key, value)`)."
  },
  {
    "id": 18,
    "section": "Thuật toán Tìm kiếm & Sắp xếp",
    "title": "Độ phức tạp thời gian của Tìm kiếm tuần tự",
    "prompt": "Độ phức tạp thời gian (Time Complexity) trong trường hợp xấu nhất của thuật toán Tìm kiếm tuần tự (Linear Search) trên danh sách n phần tử là:",
    "code": "",
    "options": [
      "1 lần so sánh (O(1)).",
      "n lần so sánh (O(n)).",
      "n^2 lần so sánh.",
      "log2(n) lần so sánh."
    ],
    "correctIndex": 1,
    "explanation": "Trong trường hợp xấu nhất (phần tử nằm cuối danh sách hoặc không tồn tại), Linear Search phải kiểm tra toàn bộ `n` phần tử → độ phức tạp `O(n)`."
  },
  {
    "id": 19,
    "section": "Thuật toán Tìm kiếm & Sắp xếp",
    "title": "Thuật toán sắp xếp theo nguyên lý Chia để trị",
    "prompt": "Thuật toán sắp xếp nào hoạt động theo nguyên lý \"Chia để trị\" (Divide and Conquer)?",
    "code": "",
    "options": [
      "Bubble Sort",
      "Insertion Sort",
      "Merge Sort",
      "Linear Sort"
    ],
    "correctIndex": 2,
    "explanation": "Merge Sort chia đôi danh sách đệ quy thành các nửa nhỏ hơn, sắp xếp từng nửa rồi trộn (merge) lại theo thứ tự tăng dần với độ phức tạp `O(n log n)`."
  },
  {
    "id": 20,
    "section": "Thuật toán Tìm kiếm & Sắp xếp",
    "title": "Cách hoạt động của thuật toán Insertion Sort",
    "prompt": "Trong thuật toán Insertion Sort (Sắp xếp chèn), chúng ta làm gì?",
    "code": "",
    "options": [
      "Luôn tìm phần tử nhỏ nhất và đưa về đầu.",
      "Chia đôi danh sách liên tục.",
      "Lấy từng phần tử và chèn nó vào đúng vị trí trong phần danh sách con đã được sắp xếp trước đó.",
      "Hoán đổi ngẫu nhiên các phần tử."
    ],
    "correctIndex": 2,
    "explanation": "Insertion Sort (tương tự cách xếp bài trên tay) lần lượt lấy từng phần tử ở phần chưa sắp xếp và chèn vào đúng vị trí trong đoạn đầu đã có thứ tự."
  },
  {
    "id": 21,
    "section": "OOP & Đệ quy",
    "title": "Ý nghĩa của biến self trong phương thức lớp",
    "prompt": "Biến self trong định nghĩa phương thức của Class đại diện cho điều gì?",
    "code": "",
    "options": [
      "Class đó.",
      "Đối tượng hiện tại (current instance) đang gọi phương thức.",
      "Biến toàn cục.",
      "Thư viện Python."
    ],
    "correctIndex": 1,
    "explanation": "`self` là tham chiếu tới chính thực thể (instance) hiện tại đang gọi phương thức, dùng để truy cập các thuộc tính và phương thức của đối tượng đó."
  },
  {
    "id": 22,
    "section": "OOP & Đệ quy",
    "title": "Tính chất Kế thừa (Inheritance) trong OOP",
    "prompt": "Tính chất \"Kế thừa\" (Inheritance) cho phép điều gì?",
    "code": "",
    "options": [
      "Một Class con (Subclass) có thể sử dụng lại các thuộc tính và phương thức của Class cha (Superclass).",
      "Class con xóa bỏ hoàn toàn Class cha.",
      "Class cha tự động sao chép mã từ Class con.",
      "Không cho phép tạo đối tượng mới."
    ],
    "correctIndex": 0,
    "explanation": "Kế thừa cho phép lớp con thừa hưởng thuộc tính/phương thức từ lớp cha, giúp tái sử dụng mã nguồn và dễ dàng mở rộng hoặc ghi đè hành vi."
  },
  {
    "id": 23,
    "section": "OOP & Đệ quy",
    "title": "Kiểm tra đối tượng thuộc một lớp bằng isinstance()",
    "prompt": "Để kiểm tra xem đối tượng obj có phải thuộc lớp MyClass hay không, ta dùng hàm:",
    "code": "",
    "options": [
      "obj.type() == MyClass",
      "isinstance(obj, MyClass)",
      "check(obj, MyClass)",
      "MyClass.has(obj)"
    ],
    "correctIndex": 1,
    "explanation": "`isinstance(obj, MyClass)` trả về `True` nếu `obj` là thể hiện của `MyClass` hoặc lớp con kế thừa từ `MyClass`."
  },
  {
    "id": 24,
    "section": "OOP & Đệ quy",
    "title": "Nguyên nhân gây lỗi RecursionError",
    "prompt": "Lỗi RecursionError: maximum recursion depth exceeded xảy ra khi nào?",
    "code": "",
    "options": [
      "Hàm đệ quy quá ngắn.",
      "Hàm đệ quy không có trường hợp cơ sở (base case) hoặc không bao giờ chạm tới base case (lặp vô hạn).",
      "Máy tính bị hết pin.",
      "Sai tên hàm."
    ],
    "correctIndex": 1,
    "explanation": "Python giới hạn độ sâu ngăn xếp đệ quy (mặc định ~1000). Khi thiếu base case hoặc điều kiện dừng không đạt được, hàm tự gọi vô hạn và sinh `RecursionError`."
  },
  {
    "id": 25,
    "section": "OOP & Đệ quy",
    "title": "Diễn tiến lời gọi hàm đệ quy tính giai thừa",
    "prompt": "Cho hàm đệ quy tính giai thừa. Nếu gọi factorial(3), các bước gọi hàm sẽ diễn ra như thế nào?",
    "code": "",
    "options": [
      "Tính ngay ra 6.",
      "Gọi factorial(3) -> gọi factorial(2) -> gọi factorial(1) -> gọi factorial(0) (base case) rồi quay lui tính kết quả.",
      "Gọi factorial(3) -> gọi factorial(4).",
      "Chỉ gọi 1 lần duy nhất."
    ],
    "correctIndex": 1,
    "explanation": "Đệ quy đi xuống từ `factorial(3)` → `factorial(2)` → `factorial(1)` → `factorial(0) = 1`, sau đó quay lui nhân ngược lên `1 * 1 * 2 * 3 = 6`."
  },
  {
    "id": 26,
    "section": "Lưu đồ & Vòng lặp",
    "title": "Khi nào ưu tiên vòng lặp while hơn for",
    "prompt": "Vòng lặp while thường được ưu tiên sử dụng hơn for khi nào?",
    "code": "",
    "options": [
      "Khi biết trước chính xác số lần lặp.",
      "Khi muốn lặp qua một danh sách.",
      "Khi số lần lặp chưa biết trước, phụ thuộc vào một điều kiện (ví dụ: lặp đến khi người dùng nhập đúng).",
      "Không bao giờ nên dùng while."
    ],
    "correctIndex": 2,
    "explanation": "`for` thích hợp khi duyệt qua một iterable hoặc biết trước số bước lặp; `while` thích hợp khi lặp theo điều kiện mà chưa rõ bao nhiêu vòng mới dừng."
  },
  {
    "id": 27,
    "section": "Lưu đồ & Vòng lặp",
    "title": "Khi nào xảy ra vòng lặp vô hạn (Infinite Loop)",
    "prompt": "Vòng lặp vô hạn (Infinite Loop) xảy ra khi:",
    "code": "",
    "options": [
      "Điều kiện trong while luôn luôn False.",
      "Điều kiện trong while luôn luôn True và không có lệnh break.",
      "Sử dụng range(10).",
      "Máy tính chạy quá nhanh."
    ],
    "correctIndex": 1,
    "explanation": "Nếu biểu thức điều kiện của `while` không bao giờ trở thành `False` và bên trong không thoát ra bằng `break` (hoặc `return`), vòng lặp sẽ chạy mãi mãi."
  },
  {
    "id": 28,
    "section": "Xử lý ngoại lệ & Tập tin",
    "title": "Hoạt động của nhánh else trong try...except...else",
    "prompt": "Cấu trúc try...except...else hoạt động như thế nào?",
    "code": "",
    "options": [
      "Khối else chạy khi có lỗi xảy ra.",
      "Khối else chạy khi KHÔNG có ngoại lệ nào xảy ra trong khối try.",
      "Khối else luôn luôn chạy bất kể có lỗi hay không.",
      "Khối else không tồn tại trong Python."
    ],
    "correctIndex": 1,
    "explanation": "Trong Python: `except` chạy khi có lỗi; `else` chỉ chạy khi khối `try` hoàn thành suôn sẻ KHÔNG phát sinh ngoại lệ; còn `finally` mới luôn chạy bất kể có lỗi hay không."
  },
  {
    "id": 29,
    "section": "Xử lý ngoại lệ & Tập tin",
    "title": "Khi nào gặp ngoại lệ IndexError",
    "prompt": "Ngoại lệ IndexError thường gặp trong tình huống nào?",
    "code": "",
    "options": [
      "Chia một số cho 0.",
      "Truy cập vào một chỉ số (index) vượt quá kích thước của danh sách.",
      "Sai tên biến.",
      "Mở file không tồn tại."
    ],
    "correctIndex": 1,
    "explanation": "`IndexError` xảy ra khi truy cập phần tử ngoài phạm vi chỉ số hợp lệ của sequence (list, tuple, str). Chia cho 0 là `ZeroDivisionError`, sai tên biến là `NameError`, mở file không tồn tại là `FileNotFoundError`."
  },
  {
    "id": 30,
    "section": "Xử lý ngoại lệ & Tập tin",
    "title": "Mục đích của lệnh raise Exception(...)",
    "prompt": "Mục đích của việc sử dụng raise Exception(\"Message\") là gì?",
    "code": "",
    "options": [
      "Để tắt chương trình ngay lập tức.",
      "Để in thông báo ra màn hình.",
      "Để chủ động ném ra một lỗi khi phát hiện dữ liệu không hợp lệ (validation), báo hiệu cho phần gọi hàm biết.",
      "Để tăng tốc độ xử lý."
    ],
    "correctIndex": 2,
    "explanation": "Từ khóa `raise` cho phép lập trình viên chủ động phát sinh ngoại lệ khi gặp dữ liệu hoặc trạng thái sai hợp lệ để nơi gọi hàm bắt (`try/except`) và xử lý."
  },
  {
    "id": 31,
    "section": "Xử lý ngoại lệ & Tập tin",
    "title": "Chức năng của phương thức f.read()",
    "prompt": "Lệnh f.read() thực hiện điều gì?",
    "code": "",
    "options": [
      "Đọc từng dòng một.",
      "Đọc toàn bộ nội dung file và trả về dưới dạng một chuỗi văn bản (string) duy nhất.",
      "Đọc file và trả về danh sách các dòng.",
      "Chỉ mở file chứ không đọc."
    ],
    "correctIndex": 1,
    "explanation": "`f.read()` đọc hết phần còn lại của tập tin thành 1 chuỗi `str` duy nhất. `f.readline()` đọc 1 dòng, còn `f.readlines()` trả về `list` các dòng."
  },
  {
    "id": 32,
    "section": "Xử lý ngoại lệ & Tập tin",
    "title": "Cấu trúc tương đồng với định dạng JSON trong Python",
    "prompt": "Định dạng file JSON có cấu trúc tương đồng nhất với cấu trúc dữ liệu nào trong Python?",
    "code": "",
    "options": [
      "List",
      "Dictionary (các cặp key-value lồng nhau)",
      "Tuple",
      "Set"
    ],
    "correctIndex": 1,
    "explanation": "Một đối tượng JSON (`{\"name\": \"An\", \"age\": 20}`) ánh xạ trực tiếp sang kiểu `dict` (các cặp key-value lồng nhau) trong Python qua module `json`."
  },
  {
    "id": 33,
    "section": "Xử lý ngoại lệ & Tập tin",
    "title": "Module làm việc với đường dẫn tập tin và thư mục",
    "prompt": "Module nào cần được import để làm việc với các đường dẫn tập tin và thư mục hệ thống?",
    "code": "",
    "options": [
      "sys",
      "math",
      "os hoặc os.path",
      "random"
    ],
    "correctIndex": 2,
    "explanation": "Module `os` và `os.path` (cùng với `pathlib`) cung cấp các hàm xử lý đường dẫn, kiểm tra tồn tại, tạo/liệt kê thư mục trên hệ điều hành."
  },
  {
    "id": 34,
    "section": "Cú pháp & Kiểu dữ liệu Python",
    "title": "Công dụng của từ khóa pass trong Python",
    "prompt": "Từ khóa pass trong Python dùng để làm gì?",
    "code": "",
    "options": [
      "Dừng chương trình.",
      "Bỏ qua lần lặp hiện tại.",
      "Không làm gì cả (dùng làm placeholder giữ chỗ cho code chưa viết).",
      "Thoát khỏi hàm."
    ],
    "correctIndex": 2,
    "explanation": "`pass` là câu lệnh rỗng dùng để giữ chỗ về mặt cú pháp trong thân hàm, lớp, vòng lặp hoặc nhánh `if` chưa cài đặt nội dung (bỏ qua vòng lặp hiện tại là `continue`)."
  },
  {
    "id": 35,
    "section": "Cú pháp & Kiểu dữ liệu Python",
    "title": "Kiểu dữ liệu trả về bởi type(range(5))",
    "prompt": "Kết quả của type(range(5)) là gì?",
    "code": "print(type(range(5)))",
    "options": [
      "list",
      "tuple",
      "range (một kiểu dữ liệu iterable riêng biệt)",
      "int"
    ],
    "correctIndex": 2,
    "explanation": "Trong Python 3, `range(5)` không tạo sẵn một `list` trong bộ nhớ mà trả về đối tượng thuộc lớp `<class 'range'>` — một kiểu iterable sinh giá trị theo nhu cầu."
  },
  {
    "id": 36,
    "section": "Hàm & Cấu trúc dữ liệu",
    "title": "Tác dụng của phương thức strip() trên chuỗi",
    "prompt": "Phương thức strip() của chuỗi ký tự có tác dụng gì?",
    "code": "",
    "options": [
      "Xóa toàn bộ khoảng trắng trong chuỗi.",
      "Loại bỏ khoảng trắng (hoặc ký tự chỉ định) ở hai đầu (đầu và cuối) của chuỗi.",
      "Cắt chuỗi thành danh sách.",
      "Viết hoa chữ cái đầu."
    ],
    "correctIndex": 1,
    "explanation": "`s.strip()` chỉ xóa khoảng trắng (hoặc tập ký tự truyền vào) ở hai đầu chuỗi, không xóa khoảng trắng ở giữa các từ."
  },
  {
    "id": 37,
    "section": "Cú pháp & Kiểu dữ liệu Python",
    "title": "Phép cộng giữa các giá trị Boolean (True + True)",
    "prompt": "Trong Python, True + True có giá trị bằng bao nhiêu?",
    "code": "print(True + True)",
    "options": [
      "Error",
      "\"TrueTrue\"",
      "2 (vì True được coi là 1)",
      "True"
    ],
    "correctIndex": 2,
    "explanation": "Trong Python, kiểu `bool` là lớp con của `int` với `True == 1` và `False == 0`, do đó `True + True == 2`."
  },
  {
    "id": 38,
    "section": "Cú pháp & Kiểu dữ liệu Python",
    "title": "Cú pháp import thư viện random",
    "prompt": "Để thêm thư viện random vào chương trình, câu lệnh đúng là:",
    "code": "",
    "options": [
      "include random",
      "import random",
      "using random",
      "require random"
    ],
    "correctIndex": 1,
    "explanation": "Python dùng từ khóa `import` (ví dụ `import random` hoặc `from random import randint`) để nạp module."
  },
  {
    "id": 39,
    "section": "Cú pháp & Kiểu dữ liệu Python",
    "title": "Độ dài chuỗi với hàm len()",
    "prompt": "Hàm len(\"UET\") trả về giá trị bao nhiêu?",
    "code": "print(len(\"UET\"))",
    "options": [
      "1",
      "3",
      "4",
      "Error"
    ],
    "correctIndex": 1,
    "explanation": "Chuỗi `\"UET\"` gồm 3 ký tự (`'U'`, `'E'`, `'T'`), nên `len(\"UET\")` trả về `3`."
  },
  {
    "id": 40,
    "section": "Hàm & Cấu trúc dữ liệu",
    "title": "Truy cập phần tử cuối bằng chỉ số âm a[-1]",
    "prompt": "Trong danh sách a = [10, 20, 30], giá trị của a[-1] là:",
    "code": "a = [10, 20, 30]\nprint(a[-1])",
    "options": [
      "10",
      "20",
      "30",
      "Error"
    ],
    "correctIndex": 2,
    "explanation": "Chỉ số âm đếm ngược từ cuối danh sách: `a[-1]` là phần tử cuối cùng (`30`), `a[-2]` là `20`, `a[-3]` là `10`."
  },
  {
    "id": 41,
    "section": "Hàm & Cấu trúc dữ liệu",
    "title": "Thứ tự phần tử của Dictionary trong Python 3.7+",
    "prompt": "Dictionary trong Python có được sắp xếp thứ tự (ordered) không?",
    "code": "",
    "options": [
      "Không bao giờ.",
      "Có, kể từ Python 3.7+, dictionary giữ thứ tự chèn (insertion order).",
      "Luôn sắp xếp theo key a-z.",
      "Luôn sắp xếp theo value."
    ],
    "correctIndex": 1,
    "explanation": "Từ Python 3.7 trở đi, đặc tả ngôn ngữ chính thức đảm bảo `dict` bảo toàn thứ tự các khóa được thêm vào lần đầu tiên (insertion order)."
  },
  {
    "id": 42,
    "section": "Xử lý ngoại lệ & Tập tin",
    "title": "Chức năng của lệnh os.listdir()",
    "prompt": "Lệnh os.listdir() dùng để làm gì?",
    "code": "",
    "options": [
      "Đọc nội dung file.",
      "Liệt kê danh sách các file và thư mục con trong một thư mục.",
      "Xóa thư mục.",
      "Tạo file mới."
    ],
    "correctIndex": 1,
    "explanation": "`os.listdir(path)` trả về danh sách tên tất cả các tập tin và thư mục con nằm trực tiếp bên trong thư mục `path`."
  },
  {
    "id": 43,
    "section": "Xử lý ngoại lệ & Tập tin",
    "title": "Khi nào xuất hiện AssertionError",
    "prompt": "AssertionError xuất hiện khi nào?",
    "code": "",
    "options": [
      "Khi lệnh assert <điều kiện> trả về False.",
      "Khi nhập sai dữ liệu.",
      "Khi chia cho 0.",
      "Khi không tìm thấy file."
    ],
    "correctIndex": 0,
    "explanation": "Câu lệnh `assert condition` kiểm tra điều kiện; nếu `condition` đánh giá là `False`, Python tự động phát sinh ngoại lệ `AssertionError`."
  },
  {
    "id": 44,
    "section": "Hàm & Cấu trúc dữ liệu",
    "title": "Khác biệt giữa list.append() và list.extend()",
    "prompt": "Sự khác biệt giữa list.append() và list.extend()?",
    "code": "",
    "options": [
      "append thêm 1 phần tử nguyên vẹn, extend thêm từng phần tử của một danh sách khác vào.",
      "extend thêm vào đầu, append thêm vào cuối.",
      "Giống hệt nhau.",
      "append xóa phần tử, extend thêm phần tử."
    ],
    "correctIndex": 0,
    "explanation": "Ví dụ với `a = [1, 2]`: `a.append([3, 4])` cho `[1, 2, [3, 4]]` (thêm 1 phần tử), còn `a.extend([3, 4])` cho `[1, 2, 3, 4]` (nối từng phần tử)."
  },
  {
    "id": 45,
    "section": "Thuật toán Tìm kiếm & Sắp xếp",
    "title": "Khác biệt giữa hàm sorted(L) và phương thức L.sort()",
    "prompt": "Hàm sorted(L) khác phương thức L.sort() ở điểm nào?",
    "code": "",
    "options": [
      "sorted(L) trả về danh sách mới đã sắp xếp, giữ nguyên L. L.sort() sắp xếp trực tiếp trên L (in-place).",
      "L.sort() trả về danh sách mới.",
      "Không có sự khác biệt.",
      "sorted chỉ dùng cho số."
    ],
    "correctIndex": 0,
    "explanation": "`sorted(L)` tạo và trả về một `list` mới mà không làm thay đổi `L`; còn `L.sort()` sắp xếp trực tiếp trên `L` và trả về `None`."
  },
  {
    "id": 46,
    "section": "Hàm & Cấu trúc dữ liệu",
    "title": "Kiểm tra tồn tại của key trong Dictionary",
    "prompt": "Để kiểm tra một key có tồn tại trong dictionary d hay không, ta dùng:",
    "code": "",
    "options": [
      "d.haskey(k)",
      "k in d",
      "d.contains(k)",
      "exists(k, d)"
    ],
    "correctIndex": 1,
    "explanation": "Toán tử `k in d` kiểm tra sự tồn tại của khóa `k` trong dictionary `d` với độ phức tạp trung bình `O(1)`."
  },
  {
    "id": 47,
    "section": "Cú pháp & Kiểu dữ liệu Python",
    "title": "Phép chia lấy phần nguyên (Floor Division //)",
    "prompt": "Giá trị của biểu thức 4 // 3 là:",
    "code": "print(4 // 3)",
    "options": [
      "1.33",
      "1",
      "2",
      "0"
    ],
    "correctIndex": 1,
    "explanation": "Toán tử `//` là phép chia lấy phần nguyên (làm tròn xuống): `4 // 3 == 1` (còn `4 / 3 == 1.3333...`)."
  },
  {
    "id": 48,
    "section": "Cú pháp & Kiểu dữ liệu Python",
    "title": "Biểu thức logic not (True or False)",
    "prompt": "Giá trị của biểu thức not (True or False) là:",
    "code": "print(not (True or False))",
    "options": [
      "True",
      "False",
      "Error",
      "None"
    ],
    "correctIndex": 1,
    "explanation": "Tính trong ngoặc trước: `True or False` cho `True`, sau đó phủ định `not True` cho kết quả `False`."
  },
  {
    "id": 49,
    "section": "Hàm & Cấu trúc dữ liệu",
    "title": "Cặp dấu viết Docstring (tài liệu hàm)",
    "prompt": "Docstring (tài liệu hàm) được đặt trong cặp dấu nào?",
    "code": "",
    "options": [
      "// ... //",
      "#",
      "\"\"\" ... \"\"\" (ba dấu nháy kép)",
      "/* ... */"
    ],
    "correctIndex": 2,
    "explanation": "Theo chuẩn PEP 257, docstring được đặt ngay dòng đầu tiên của module, class hoặc hàm trong cặp ba dấu nháy kép `\"\"\" ... \"\"\"`."
  },
  {
    "id": 50,
    "section": "Hàm & Cấu trúc dữ liệu",
    "title": "Thay đổi biến toàn cục bên trong hàm với từ khóa global",
    "prompt": "Biến toàn cục (Global variable) có thể bị thay đổi giá trị bên trong hàm nếu ta dùng từ khóa:",
    "code": "",
    "options": [
      "static",
      "var",
      "global",
      "extern"
    ],
    "correctIndex": 2,
    "explanation": "Khai báo `global x` bên trong thân hàm cho phép gán lại giá trị cho biến toàn cục `x` thay vì tạo một biến cục bộ mới cùng tên."
  }
];
