// Đề Thi Thử Tổng Hợp Học Phần Tư Duy Tính Toán UET (100 điểm)
window.MOCK_SYNTH_EXAM = {
  "title": "Đề Thi Thử Tổng Hợp Học Phần Tư Duy Tính Toán",
  "institution": "Trường Đại học Công nghệ, Đại học Quốc gia Hà Nội (UET - VNU)",
  "totalMarks": 100,
  "defaultDurationSec": 3600,
  "instructions": [
    "Đặt đồng hồ bấm giờ và luyện tập trong điều kiện thi thật (không mở tài liệu, không dùng AI hỗ trợ).",
    "Đề thi gồm 3 phần với tổng cộng 20 câu hỏi trên thang điểm 100: Phần 1 Trắc nghiệm (30đ), Phần 2 Tự luận ngắn (30đ), Phần 3 Tự luận chi tiết (40đ).",
    "Sau khi nộp bài, hệ thống tự động chấm điểm trắc nghiệm, đối chiếu ý chính (Rubric) cho phần tự luận và hiển thị đáp án mẫu kèm lời giải chi tiết."
  ],
  "sections": [
    {
      "id": 1,
      "title": "Phần 1 / 3 — Trắc nghiệm (Multiple Choice)",
      "subtitle": "Trả lời tất cả 10 câu hỏi. Mỗi câu 3 điểm (Tổng: 30 điểm).",
      "totalMarks": 30
    },
    {
      "id": 2,
      "title": "Phần 2 / 3 — Tự luận ngắn (Short Answer)",
      "subtitle": "Trả lời tất cả 6 câu hỏi. Mỗi câu 5 điểm (Tổng: 30 điểm).",
      "totalMarks": 30
    },
    {
      "id": 3,
      "title": "Phần 3 / 3 — Tự luận chi tiết (Long Answer)",
      "subtitle": "Trả lời tất cả 4 câu hỏi. Mỗi câu 10 điểm (Tổng: 40 điểm).",
      "totalMarks": 40
    }
  ],
  "questions": [
    {
      "id": 1,
      "sectionId": 1,
      "type": "mcq",
      "marks": 3,
      "title": "Cấu trúc dữ liệu ánh xạ mã sinh viên tới GPA",
      "prompt": "Trong tình huống quản lý sinh viên, cần lưu mã sinh viên cùng với GPA tương ứng để tra cứu GPA theo mã. Cấu trúc dữ liệu nào phù hợp nhất với ví dụ trong tài liệu ôn tập?",
      "code": null,
      "options": [
        "List chỉ chứa các GPA, không lưu mã",
        "Float lưu đồng thời mã và GPA",
        "Tuple chỉ chứa các mã sinh viên",
        "Dictionary ánh xạ mã sinh viên tới GPA"
      ],
      "correctIndex": 3,
      "explanation": "`Dictionary` lưu trữ dữ liệu theo cặp `khóa: giá_trị` (`mã_sinh_viên: GPA`), đảm bảo mỗi mã sinh viên là duy nhất và cho phép tra cứu điểm GPA trực tiếp theo mã trong thời gian trung bình `O(1)`."
    },
    {
      "id": 2,
      "sectionId": 1,
      "type": "mcq",
      "marks": 3,
      "title": "Định dạng chuỗi số thực f'{x:06.1f}'",
      "prompt": "Theo ví dụ định dạng chuỗi trong bộ câu hỏi Python, giá trị `x` bằng `123.456` được định dạng bằng biểu thức `f'{x:06.1f}'`. Kết quả nào được in ra?",
      "code": "x = 123.456\nprint(f'{x:06.1f}')",
      "options": [
        "00123.5",
        "123.4",
        "0123.5",
        "123.50"
      ],
      "correctIndex": 2,
      "explanation": "Đặc tả `:06.1f` làm tròn đến 1 chữ số thập phân (`123.456` → `'123.5'`, dài 5 ký tự tính cả dấu chấm `.`), sau đó đệm thêm số `0` vào bên trái để đủ tổng độ rộng `6` ký tự → `'0123.5'`."
    },
    {
      "id": 3,
      "sectionId": 1,
      "type": "mcq",
      "marks": 3,
      "title": "Luồng thực thi khi nhiều điều kiện elif cùng đúng",
      "prompt": "Trong một chuỗi `if/elif`, có nhiều điều kiện `elif` cùng đúng tại thời điểm kiểm tra (giả sử `if` đầu sai). Theo ví dụ về luồng chương trình trong đề thi tham khảo, điều gì xảy ra?",
      "code": null,
      "options": [
        "Chỉ nhánh elif đúng đầu tiên được chạy; các nhánh sau bị bỏ qua.",
        "Tất cả nhánh elif đúng đều được chạy lần lượt.",
        "Chương trình luôn phát sinh ngoại lệ.",
        "Không nhánh elif nào được chạy."
      ],
      "correctIndex": 0,
      "explanation": "Cấu trúc `if/elif/else` đánh giá tuần tự từ trên xuống dưới và chỉ thực thi duy nhất khối lệnh của nhánh đầu tiên thỏa mãn điều kiện đúng, sau đó lập tức thoát khỏi toàn bộ cấu trúc."
    },
    {
      "id": 4,
      "sectionId": 1,
      "type": "mcq",
      "marks": 3,
      "title": "Vòng lặp while kết hợp continue và nhánh else",
      "prompt": "Trong ví dụ vòng `while` của bộ câu hỏi ôn tập, `i` bắt đầu bằng `0`; mỗi lượt tăng `i` lên `1`, và khi `i` bằng `2` thì thực hiện `continue`. Sau khi vòng lặp kết thúc bình thường, nhánh `else` tăng `i` thêm `10`. Giá trị cuối cùng được in ra là bao nhiêu?",
      "code": "i = 0\nwhile i < 3:\n    i += 1\n    if i == 2:\n        continue\nelse:\n    i += 10\nprint(i)",
      "options": [
        "12",
        "3",
        "Vòng lặp chạy vô hạn.",
        "13"
      ],
      "correctIndex": 3,
      "explanation": "`i += 1` thực hiện trước lệnh `continue` nên `i` vẫn tăng lên `3` rồi dừng điều kiện `i < 3` một cách bình thường (không gặp `break`). Khi vòng `while` kết thúc không qua `break`, nhánh `else` được chạy cộng thêm `10` → `3 + 10 = 13`."
    },
    {
      "id": 5,
      "sectionId": 1,
      "type": "mcq",
      "marks": 3,
      "title": "Tham số mặc định là danh sách khả biến (Mutable Default Argument)",
      "prompt": "Xét hàm có danh sách mặc định được tạo một lần: `f(2)` được gọi trước, rồi gọi `print(f(2))`; trong mỗi lần gọi, hàm thêm các bình phương `0` và `1` vào danh sách mặc định. Giá trị nào được in ra?",
      "code": "def f(x, l=[]):\n    for i in range(x):\n        l.append(i * i)\n    return l\n\nf(2)\nprint(f(2))",
      "options": [
        "[0, 1, 0, 1]",
        "Phát sinh lỗi.",
        "[0, 1]",
        "[0, 1, 4, 9]"
      ],
      "correctIndex": 0,
      "explanation": "Danh sách mặc định `l=[]` chỉ được khởi tạo **một lần duy nhất** khi định nghĩa hàm. Lần gọi `f(2)` đầu tiên làm `l` thành `[0, 1]`; lần gọi thứ hai tiếp tục nối `0, 1` vào chính danh sách đó thành `[0, 1, 0, 1]`."
    },
    {
      "id": 6,
      "sectionId": 1,
      "type": "mcq",
      "marks": 3,
      "title": "Liên kết tham chiếu đối tượng khi nhân danh sách lồng nhau [[1]] * 2",
      "prompt": "Danh sách được tạo bằng `a = [[1]] * 2`. Sau đó thực hiện `a[0][0] = 2`. Kết quả nào khớp với ví dụ về liên kết đối tượng trong bộ câu hỏi ôn tập?",
      "code": "a = [[1]] * 2\na[0][0] = 2\nprint(a)",
      "options": [
        "[[2], [1]]",
        "[[1], [1]]",
        "Phát sinh lỗi vì danh sách lồng nhau bất biến.",
        "[[2], [2]]"
      ],
      "correctIndex": 3,
      "explanation": "`[[1]] * 2` tạo ra danh sách ngoài gồm 2 phần tử cùng trỏ tới **một list con `[1]` duy nhất** (aliasing). Do đó thay đổi `a[0][0] = 2` phản ánh ở cả hai vị trí, cho kết quả `[[2], [2]]`."
    },
    {
      "id": 7,
      "sectionId": 1,
      "type": "mcq",
      "marks": 3,
      "title": "Độ phức tạp vòng lặp ngoài chạy n lượt kết hợp vòng trong nhân đôi",
      "prompt": "Một đoạn chương trình có vòng `for` chạy `n` lượt; trong mỗi lượt, biến `j` bắt đầu từ `1` và được nhân đôi cho đến khi đạt ít nhất `n`. Cấu trúc này có độ phức tạp thời gian nào?",
      "code": "for i in range(n):\n    j = 1\n    while j < n:\n        j *= 2",
      "options": [
        "O(n²)",
        "O(n log n)",
        "O(log n)",
        "O(n)"
      ],
      "correctIndex": 1,
      "explanation": "Vòng `for` ngoài lặp `n` lần; với mỗi lần, vòng `while` nhân đôi `j` (`1, 2, 4, 8, ...`) nên chỉ mất `O(log n)` bước để chạm hoặc vượt `n`. Nhân lại ta được `O(n log n)`."
    },
    {
      "id": 8,
      "sectionId": 1,
      "type": "mcq",
      "marks": 3,
      "title": "Đa kế thừa kim cương và thứ tự MRO",
      "prompt": "Trong ví dụ kế thừa kim cương của tài liệu ôn tập, `D` kế thừa từ `B` và `C` (`class D(B, C)`); `B` không định nghĩa lại `f`, còn `C` định nghĩa `f` trả về `2` (trong khi `A` trả về `1`). Giá trị của `D().f()` là bao nhiêu?",
      "code": "class A:\n    def f(self): return 1\nclass B(A):\n    pass\nclass C(A):\n    def f(self): return 2\nclass D(B, C):\n    pass\n\nprint(D().f())",
      "options": [
        "Cả 1 và 2 được trả về.",
        "Phát sinh lỗi do kế thừa kim cương.",
        "2",
        "1"
      ],
      "correctIndex": 2,
      "explanation": "Theo thuật toán C3 Linearization, thứ tự phân giải phương thức (MRO) của `D` là `D → B → C → A → object`. Do `B` không định nghĩa `f`, Python xét tiếp sang `C` trước khi lên `A` nên gọi `C.f()` và trả về `2`."
    },
    {
      "id": 9,
      "sectionId": 1,
      "type": "mcq",
      "marks": 3,
      "title": "Giới hạn thuộc tính đối tượng bằng __slots__",
      "prompt": "Một lớp khai báo `__slots__ = ['x']`. Theo ví dụ trong bộ câu hỏi ôn tập, điều gì xảy ra khi tạo đối tượng `a` rồi gán `a.y = 1`?",
      "code": "class A:\n    __slots__ = ['x']\n\na = A()\na.y = 1",
      "options": [
        "Phát sinh lỗi vì y không nằm trong slots.",
        "Thuộc tính y được thêm bình thường vào đối tượng.",
        "Giá trị 1 được gán cho thuộc tính x.",
        "Chương trình chỉ đưa ra cảnh báo nhưng vẫn gán y."
      ],
      "correctIndex": 0,
      "explanation": "`__slots__ = ['x']` tắt cơ chế tạo từ điển động `__dict__` mặc định của instance và chỉ cho phép thuộc tính có tên `'x'`. Mọi phép gán thuộc tính ngoài danh sách như `a.y = 1` sẽ lập tức ném `AttributeError`."
    },
    {
      "id": 10,
      "sectionId": 1,
      "type": "mcq",
      "marks": 3,
      "title": "Thêm khóa mới làm đổi kích thước Dictionary khi đang duyệt",
      "prompt": "Một vòng `for` đang duyệt các khóa của `dictionary`. Trong thân vòng lặp, chương trình thêm khóa mới làm thay đổi kích thước `dictionary`. Kết quả nào xảy ra?",
      "code": "d = {1: 1, 2: 2}\nfor k in d:\n    d[k + 2] = k",
      "options": [
        "Vòng lặp tự động duyệt cả khóa vừa thêm mà không có vấn đề.",
        "Phát sinh RuntimeError do kích thước dictionary thay đổi khi đang duyệt.",
        "Chương trình bị kẹt trong vòng lặp vô hạn.",
        "Python bỏ qua phép thêm khóa và tiếp tục bình thường."
      ],
      "correctIndex": 1,
      "explanation": "Để bảo toàn tính toàn vẹn của iterator trên bảng băm, Python nghiêm cấm thay đổi số lượng phần tử của `dict` khi đang duyệt trực tiếp qua nó và lập tức ném `RuntimeError: dictionary changed size during iteration`."
    },
    {
      "id": 11,
      "sectionId": 2,
      "type": "essay",
      "marks": 5,
      "title": "Quy trình xử lý tệp CSV và kiểm chứng có trách nhiệm mã do AI sinh ra",
      "prompt": "Một nhóm sinh viên nhận tệp CSV gồm các dòng dữ liệu mã sinh viên và điểm. Nhóm muốn đọc dữ liệu, tính kết quả tổng hợp và ghi báo cáo ra tệp văn bản. Một công cụ AI đề xuất đoạn mã Python để thực hiện việc này, nhưng nhóm chưa kiểm tra mã và chưa biết chắc mã xử lý đúng trường hợp dữ liệu thiếu hay không.\n\nYêu cầu: Đề xuất một quy trình ngắn, có thể kiểm tra được, để biến dữ liệu trong tình huống thành báo cáo tệp và sử dụng đề xuất của AI một cách có trách nhiệm.",
      "code": null,
      "rubric": [
        {
          "label": "Phân rã thành các bước/hàm rõ ràng: Đọc file an toàn (`with open`, `.strip()`, `.split(',')`) → Tính toán tổng hợp → Ghi báo cáo ra file.",
          "points": 2,
          "keywords": [
            "đọc",
            "open",
            "split",
            "strip",
            "tính",
            "ghi",
            "hàm",
            "báo cáo"
          ]
        },
        {
          "label": "Xử lý dữ liệu thiếu / không hợp lệ: kiểm tra dòng trống, thiếu cột điểm hoặc lỗi ép kiểu `float` bằng điều kiện lọc / `try-except ValueError`.",
          "points": 1.5,
          "keywords": [
            "thiếu",
            "rỗng",
            "try",
            "except",
            "valueerror",
            "kiểm tra",
            "hợp lệ",
            "lỗi"
          ]
        },
        {
          "label": "Sử dụng AI có trách nhiệm: tự đọc hiểu từng dòng code AI gợi ý và kiểm thử bằng bộ dữ liệu mẫu nhỏ có đủ ca biên (`assert`) trước khi dùng trên dữ liệu thật.",
          "points": 1.5,
          "keywords": [
            "kiểm thử",
            "test",
            "assert",
            "mẫu",
            "biên",
            "đọc hiểu",
            "xác minh",
            "ai"
          ]
        }
      ],
      "modelAnswer": "**Quy trình 4 bước kiểm chứng được và sử dụng AI có trách nhiệm:**\n1. **Đọc hiểu & Phân rã code AI đề xuất thành 3 hàm độc lập**:\n   • `doc_du_lieu(path)`: mở file với `with open(..., 'r')`, cắt bỏ khoảng trắng `.strip()`, tách cột `.split(',')`.\n   • `tinh_tong_hop(records)`: tính số lượng hợp lệ, điểm trung bình, cao nhất/thấp nhất.\n   • `ghi_bao_cao(path, stats)`: xuất kết quả rõ ràng kèm số dòng bị bỏ qua do lỗi.\n2. **Bổ sung chốt chặn dữ liệu thiếu/lỗi**: Bỏ qua dòng rỗng, kiểm tra đủ 2 cột và bọc `float(diem_str)` trong `try-except ValueError` để ghi nhận riêng các dòng bị khuyết điểm thay vì làm sập chương trình.\n3. **Tạo tệp CSV mẫu nhỏ để kiểm thử tự động (`assert`)**: Tạo file test 4–5 dòng (gồm dòng bình thường, dòng thiếu điểm `'SV02,'`, dòng điểm chữ `'SV03,N/A'`, file chỉ có tiêu đề) và đối chiếu kết quả hàm với giá trị tính tay.\n4. **Chạy thực tế & Rà soát đầu ra**: Chỉ sau khi vượt qua toàn bộ test biên mới chạy trên tệp dữ liệu thật và kiểm tra chéo tổng số dòng."
    },
    {
      "id": 12,
      "sectionId": 2,
      "type": "essay",
      "marks": 5,
      "title": "Chọn tập đầu vào nhỏ nhất bao phủ đủ 3 nhánh phân loại",
      "prompt": "Một chương trình phân loại kết quả sử dụng điều kiện 3 nhánh sau. Hãy chọn một **tập đầu vào nhỏ nhất có thể** để kiểm tra đủ ba kết quả phân loại của hàm, đồng thời nêu rõ các giá trị đầu vào và nhãn kết quả tương ứng:",
      "code": "def phan_loai(diem):\n    if diem >= 8.0:\n        return \"Giỏi\"\n    elif diem >= 5.0:\n        return \"Đạt\"\n    else:\n        return \"Chưa đạt\"",
      "rubric": [
        {
          "label": "Xác định kích thước tập đầu vào tối thiểu là 3 giá trị (tương ứng đúng 3 nhánh kết quả).",
          "points": 2,
          "keywords": [
            "3",
            "ba"
          ]
        },
        {
          "label": "Nêu đúng 3 giá trị đầu vào đại diện cho 3 miền (`>= 8.0`, `5.0..7.9`, `< 5.0`) kèm đúng 3 nhãn `\"Giỏi\"`, `\"Đạt\"`, `\"Chưa đạt\"`.",
          "points": 3,
          "keywords": [
            "giỏi",
            "đạt",
            "chưa đạt",
            "8",
            "5"
          ]
        }
      ],
      "modelAnswer": "• **Kích thước tập đầu vào nhỏ nhất**: Cần tối thiểu **3 giá trị đầu vào**, vì mỗi lần gọi hàm chỉ thực thi được tối đa 1 trong 3 nhánh loại trừ nhau của `if - elif - else`.\n• **Bộ 3 giá trị đầu vào và nhãn kết quả tương ứng**:\n  1. `diem = 8.5` (hoặc biên `8.0`) → thỏa `diem >= 8.0` → trả về nhãn **`\"Giỏi\"`**.\n  2. `diem = 6.5` (hoặc biên `5.0`) → không thỏa `>= 8.0`, thỏa `diem >= 5.0` → trả về nhãn **`\"Đạt\"`**.\n  3. `diem = 3.5` (nhỏ hơn `5.0`) → rơi vào nhánh `else` → trả về nhãn **`\"Chưa đạt\"`**."
    },
    {
      "id": 13,
      "sectionId": 2,
      "type": "essay",
      "marks": 5,
      "title": "Lựa chọn giữa các câu lệnh if độc lập và chuỗi if/elif/else",
      "prompt": "Một chương trình cần kiểm tra độc lập ba điều kiện, nhưng ở phiên bản khác chỉ cho phép chọn một trong các kết quả theo thứ tự ưu tiên. Hãy nêu cách chọn giữa các `if` độc lập và chuỗi `if/elif/else`, cùng ảnh hưởng của lựa chọn đó đến luồng thực thi.",
      "code": null,
      "rubric": [
        {
          "label": "Phiên bản kiểm tra độc lập 3 điều kiện: dùng 3 câu lệnh `if` đứng rời nhau → luồng thực thi luôn đánh giá đủ cả 3 điều kiện và có thể kích hoạt đồng thời nhiều khối lệnh.",
          "points": 2.5,
          "keywords": [
            "if độc lập",
            "độc lập",
            "cả ba",
            "cả 3",
            "tất cả",
            "nhiều khối",
            "đồng thời"
          ]
        },
        {
          "label": "Phiên bản chọn 1 kết quả theo thứ tự ưu tiên: dùng `if / elif / else` sắp xếp từ ưu tiên cao xuống thấp → chạy nhánh đúng đầu tiên rồi nhảy qua các nhánh còn lại.",
          "points": 2.5,
          "keywords": [
            "elif",
            "ưu tiên",
            "một",
            "1",
            "đầu tiên",
            "bỏ qua",
            "loại trừ"
          ]
        }
      ],
      "modelAnswer": "1. **Khi cần kiểm tra độc lập 3 điều kiện** (ví dụ kiểm tra 3 lỗi định dạng mật khẩu: thiếu chữ hoa, thiếu số, quá ngắn — có thể mắc nhiều lỗi cùng lúc):\n   • *Lựa chọn*: Dùng **3 câu lệnh `if` độc lập** nối tiếp nhau.\n   • *Ảnh hưởng đến luồng thực thi*: Trình thông dịch luôn kiểm tra lần lượt cả 3 biểu thức điều kiện bất kể điều kiện trước đúng hay sai; từ 0 đến cả 3 khối lệnh đều có thể được thực thi.\n\n2. **Khi chỉ chọn duy nhất 1 kết quả theo thứ tự ưu tiên** (ví dụ áp dụng 1 mã giảm giá cao nhất trong ngày):\n   • *Lựa chọn*: Dùng **chuỗi `if / elif / elif / else`**, đặt điều kiện ưu tiên cao nhất ở `if` đầu tiên và giảm dần ở các `elif` sau.\n   • *Ảnh hưởng đến luồng thực thi*: Ngay khi gặp nhánh đúng đầu tiên, Python chạy khối đó và lập tức bỏ qua toàn bộ các nhánh phía dưới, đảm bảo tính loại trừ và không bị nhánh ưu tiên thấp ghi đè."
    },
    {
      "id": 14,
      "sectionId": 2,
      "type": "essay",
      "marks": 5,
      "title": "Tổ chức logic nhiều nhánh điều kiện thành Hàm trả về kết quả",
      "prompt": "Một đoạn chương trình có nhiều nhánh điều kiện và cần được dùng lại ở nhiều nơi. Nêu cách tổ chức logic đó thành hàm trả về kết quả và giải thích vì sao cách này hỗ trợ kiểm thử, gỡ lỗi tốt hơn việc viết toàn bộ điều kiện tại mỗi nơi sử dụng.",
      "code": null,
      "rubric": [
        {
          "label": "Cách tổ chức: gom logic điều kiện vào một hàm nhận các dữ liệu phụ thuộc qua tham số và dùng `return` trả thẳng kết quả tại mỗi nhánh.",
          "points": 2,
          "keywords": [
            "def",
            "tham số",
            "return",
            "đóng gói",
            "hàm"
          ]
        },
        {
          "label": "Tránh trùng lặp & đồng bộ khi sửa lỗi: chỉ cần sửa tại 1 nơi duy nhất thay vì dò sửa nhiều bản copy rải rác.",
          "points": 1.5,
          "keywords": [
            "tái sử dụng",
            "một nơi",
            "1 nơi",
            "lặp",
            "bảo trì",
            "đồng bộ"
          ]
        },
        {
          "label": "Hỗ trợ kiểm thử & gỡ lỗi: biến cục bộ được cô lập và kiểm thử tự động dễ dàng cho từng nhánh bằng `assert ham(x) == y`.",
          "points": 1.5,
          "keywords": [
            "kiểm thử",
            "test",
            "assert",
            "gỡ lỗi",
            "debug",
            "cô lập",
            "cục bộ"
          ]
        }
      ],
      "modelAnswer": "• **Cách tổ chức**: Tách toàn bộ khối `if/elif/else` vào một hàm chuyên biệt `def xet_dieu_kien(tham_so_1, tham_so_2):`, không dùng biến toàn cục, và trả về kết quả trực tiếp bằng `return` ở từng nhánh (kết hợp early return để làm phẳng điều kiện lồng nhau).\n• **Lợi ích đối với kiểm thử và gỡ lỗi**:\n  1. *Cô lập lỗi tại một điểm duy nhất (Single Source of Truth)*: Không bị tình trạng sửa bug ở chỗ thứ nhất nhưng quên sửa ở bản copy thứ hai, thứ ba.\n  2. *Phạm vi biến an toàn*: Các biến trung gian chỉ tồn tại cục bộ trong hàm, không va chạm tên biến với đoạn mã bên ngoài.\n  3. *Kiểm thử đơn vị tự động*: Có thể viết ngay loạt lệnh `assert xet_dieu_kien(...) == ...` phủ hết các nhánh để xác minh hàm chạy đúng độc lập trước khi ghép vào chương trình lớn."
    },
    {
      "id": 15,
      "sectionId": 2,
      "type": "essay",
      "marks": 5,
      "title": "Sử dụng Traceback để định vị lỗi và dùng assert kiểm tra giả định",
      "prompt": "Khi một lời gọi hàm gây lỗi, người học nhìn thấy `traceback` và một phép `assert` bị thất bại. Hãy mô tả cách dùng `traceback` để định vị nguyên nhân và cách dùng `assert` để kiểm tra một giả định cụ thể về hàm.",
      "code": null,
      "rubric": [
        {
          "label": "Cách đọc Traceback: xem dòng cuối cùng để biết loại lỗi/thông điệp, sau đó lần ngược lên các khung ngăn xếp (tên file, số dòng, tên hàm) để tìm đúng dòng phát sinh lỗi.",
          "points": 2.5,
          "keywords": [
            "traceback",
            "dòng cuối",
            "số dòng",
            "loại lỗi",
            "ngược",
            "hàm",
            "call stack",
            "dòng lệnh"
          ]
        },
        {
          "label": "Cách dùng `assert`: viết `assert <điều_kiện_kỳ_vọng>` (kiểm tra đầu ra hàm với đầu vào biết trước hoặc bất biến trung gian) để chương trình báo `AssertionError` ngay khi giả định bị vi phạm.",
          "points": 2.5,
          "keywords": [
            "assert",
            "assertionerror",
            "giả định",
            "kỳ vọng",
            "đầu ra",
            "điều kiện",
            "dừng"
          ]
        }
      ],
      "modelAnswer": "• **Cách dùng Traceback để định vị nguyên nhân**:\n  1. Đọc **dòng cuối cùng** của traceback trước để biết chính xác loại ngoại lệ (như `AssertionError`, `TypeError`, `UnboundLocalError`) và thông báo chi tiết.\n  2. Đọc ngược từ dưới lên qua chuỗi lời gọi hàm (call stack): khung trên cho biết hàm được gọi từ đâu với đối số nào, còn khung sát cuối chỉ ra **tên file và số dòng chính xác** trong thân hàm nơi phép toán hoặc lệnh `assert` bị thất bại.\n• **Cách dùng `assert` để kiểm tra giả định về hàm**:\n  Viết câu lệnh `assert ham(input_mau) == ket_qua_dung, \"Thông báo lỗi\"` (hoặc đặt `assert tham_so >= 0` kiểm tra tiền điều kiện). Nếu hàm trả về sai khác với giả định, Python lập tức ném `AssertionError` dừng ngay tại dòng kiểm tra thay vì để kết quả sai lan truyền âm thầm sang các bước tính toán sau."
    },
    {
      "id": 16,
      "sectionId": 2,
      "type": "essay",
      "marks": 5,
      "title": "Giải thích list(g()) khi Generator vừa có yield vừa có return và lợi ích RAM",
      "prompt": "Trong ví dụ về generator của bộ câu hỏi ôn tập, hàm `g()` lần lượt `yield 1` và `2` rồi `return 3`. Giải thích kết quả của `list(g())` và ý nghĩa của việc dùng generator khi xử lý dữ liệu lớn.",
      "code": "def g():\n    yield 1\n    yield 2\n    return 3\n\nprint(list(g()))",
      "rubric": [
        {
          "label": "Giải thích đúng kết quả `list(g())` là `[1, 2]`: `yield` tạm dừng và cung cấp từng phần tử cho `list()`, còn `return 3` gắn giá trị vào ngoại lệ dừng `StopIteration(3)` nên không được thêm vào danh sách.",
          "points": 2.5,
          "keywords": [
            "[1, 2]",
            "1, 2",
            "yield",
            "stopiteration",
            "bỏ qua",
            "dừng"
          ]
        },
        {
          "label": "Ý nghĩa khi xử lý dữ liệu lớn: cơ chế đánh giá lười (lazy evaluation) sinh từng phần tử theo nhu cầu giúp tiết kiệm bộ nhớ RAM (`O(1)` thay vì lưu cả danh sách khổng lồ `O(n)`).",
          "points": 2.5,
          "keywords": [
            "ram",
            "bộ nhớ",
            "tiết kiệm",
            "lazy",
            "lười",
            "từng phần tử",
            "o(1)"
          ]
        }
      ],
      "modelAnswer": "• **Kết quả của `list(g())` là `[1, 2]`**:\n  Hàm chứa từ khóa `yield` trở thành hàm generator. Khi `list(g())` lặp qua generator, hai lệnh `yield 1` và `yield 2` lần lượt trả ra các phần tử `1` và `2`. Tới dòng `return 3`, Python kết thúc generator bằng cách ném ngoại lệ `StopIteration(3)` — vòng lặp bên trong `list()` bắt `StopIteration` để dừng thu thập và bỏ qua giá trị đính kèm `3`.\n• **Ý nghĩa khi xử lý dữ liệu lớn**:\n  Generator hoạt động theo cơ chế **đánh giá lười (lazy evaluation)** — chỉ tính toán và giữ trong bộ nhớ **1 phần tử tại một thời điểm** (`O(1)` RAM). Nhờ vậy ta có thể duyệt tệp log hàng chục GB hoặc luồng dữ liệu vô hạn mà không bị tràn bộ nhớ (`MemoryError`) như khi tạo `list` đầy đủ."
    },
    {
      "id": 17,
      "sectionId": 3,
      "type": "essay",
      "marks": 10,
      "title": "Kế hoạch triển khai, kiểm thử và đánh giá hiệu năng thuật toán sắp xếp trên dữ liệu nhỏ",
      "prompt": "Một bài thực hành yêu cầu sắp xếp danh sách số nguyên tăng dần. Tài liệu học phần nêu các thuật toán sắp xếp lựa chọn (Selection Sort), sắp xếp chèn (Insertion Sort) và sắp xếp nổi bọt (Bubble Sort); đồng thời yêu cầu so sánh hiệu năng tương đối bằng tập dữ liệu nhỏ. Trong bộ câu hỏi ôn tập, một ví dụ phân tích vòng lặp có vòng ngoài chạy `n` lần và vòng `while` tăng biến theo cách nhân đôi cho kết quả độ phức tạp `O(n log n)`.\n\nYêu cầu: Đánh giá cách tiếp cận phù hợp để hoàn thành bài thực hành sắp xếp: trình bày một kế hoạch triển khai và kiểm thử cho một trong các thuật toán sắp xếp được nêu, rồi giải thích cách so sánh hiệu năng tương đối của các thuật toán trên dữ liệu nhỏ mà không đưa ra kết luận vượt quá những gì kiểm thử hỗ trợ.",
      "code": null,
      "rubric": [
        {
          "label": "Trình bày rõ kế hoạch cài đặt 1 thuật toán (VD: Insertion Sort hoặc Selection Sort), nêu đúng bất biến vòng lặp và độ phức tạp `O(n²)` (hoặc `O(n)` best-case với Insertion Sort).",
          "points": 3.5,
          "keywords": [
            "insertion",
            "selection",
            "bubble",
            "chèn",
            "chọn",
            "nổi bọt",
            "o(n^2)",
            "o(n²)",
            "vòng lặp"
          ]
        },
        {
          "label": "Thiết kế bộ ca kiểm thử đầy đủ bằng `assert`: mảng rỗng `[]`, 1 phần tử, mảng đã tăng dần, mảng giảm dần, mảng có phần tử trùng lặp và số âm.",
          "points": 3,
          "keywords": [
            "rỗng",
            "trùng",
            "ngược",
            "giảm dần",
            "âm",
            "assert",
            "test"
          ]
        },
        {
          "label": "Phương pháp đo hiệu năng trên dữ liệu nhỏ & giới hạn kết luận khoa học: đếm số phép so sánh/hoán đổi trên cùng tập đầu vào, không quy chụp thời gian chạy `n` nhỏ cho độ phức tạp tiệm cận khi `n` lớn.",
          "points": 3.5,
          "keywords": [
            "so sánh",
            "hoán đổi",
            "đếm",
            "nhỏ",
            "hằng số",
            "nhiễu",
            "tiệm cận",
            "kết luận",
            "big-o"
          ]
        }
      ],
      "modelAnswer": "1. **Kế hoạch triển khai (Chọn thuật toán Sắp xếp chèn — Insertion Sort)**:\n   • *Ý tưởng & Bất biến vòng lặp*: Duyệt chỉ số `i` từ `1` đến `n - 1`, lấy `key = arr[i]` chèn lùi vào đúng vị trí trong đoạn con đã có thứ tự `arr[0..i-1]`. Sau mỗi lượt `i`, đoạn `0..i` luôn được sắp xếp tăng dần.\n   • *Lưu ý*: Sao chép mảng đầu vào (`arr = data[:]`) nếu không muốn làm thay đổi dữ liệu gốc khi đem cùng tập dữ liệu đi so sánh với thuật toán khác. Độ phức tạp lý thuyết là `O(n²)` trung bình/xấu nhất và `O(n)` ở trường hợp tốt nhất (mảng đã sắp xếp).\n\n2. **Kế hoạch kiểm thử tính đúng đắn (`assert`)**:\n   Kiểm tra đối chiếu với `sorted()` chuẩn của Python trên 6 kịch bản biên:\n   • Danh sách rỗng `[]` và danh sách 1 phần tử `[7]`.\n   • Danh sách đã sắp xếp sẵn `[1, 2, 3, 4]` và sắp xếp ngược `[4, 3, 2, 1]`.\n   • Danh sách có giá trị trùng nhau và số âm `[3, -1, 3, 0, -5]`.\n\n3. **Cách so sánh hiệu năng trên dữ liệu nhỏ & Giới hạn kết luận hợp lý**:\n   • *Cách đo đáng tin cậy trên `n` nhỏ*: Với mảng nhỏ (ví dụ `n = 20..50`), thời gian đồng hồ (`time.perf_counter()`) rất nhỏ và dễ bị nhiễu bởi hệ điều hành. Do đó nên gắn thêm biến đếm **số phép so sánh (`comparisons`)** và **số phép ghi/hoán đổi (`swaps`)** trên cả 3 dạng dữ liệu (ngẫu nhiên, đã sắp xếp, ngược chiều).\n   • *Giới hạn kết luận*: Thực nghiệm trên dữ liệu nhỏ chỉ cho phép kết luận hành vi tương đối ở quy mô nhỏ (ví dụ Insertion Sort tốn ít phép so sánh hơn hẳn Selection Sort khi dữ liệu gần có thứ tự), **không được dùng kết quả đo trên `n` nhỏ để khẳng định tốc độ tiệm cận cho dữ liệu lớn** (nơi các thuật toán `O(n log n)` như Merge Sort/Timsort mới vượt trội rõ rệt so với `O(n²)` do hệ số hằng trên `n` nhỏ có thể che khuất bậc tăng trưởng)."
    },
    {
      "id": 18,
      "sectionId": 3,
      "type": "essay",
      "marks": 10,
      "title": "Phân tích thứ tự phân giải phương thức (MRO) trong đa kế thừa kim cương",
      "prompt": "Xét cấu trúc kế thừa kim cương dưới đây, trong đó lớp `D` kế thừa lần lượt từ `B` và `C`; `B` và `C` cùng kế thừa từ `A`.\n\nYêu cầu: Phân tích thứ tự phân giải phương thức (MRO) của lớp `D` trong tình huống và dự đoán kết quả khi gọi `D().thong_bao()`. Giải thích vai trò của thứ tự kế thừa đã khai báo và nêu vì sao không thể kết luận chỉ bằng cách xét riêng lớp cha `A`.",
      "code": "class A:\n    def thong_bao(self):\n        return \"A\"\n\nclass B(A):\n    pass\n\nclass C(A):\n    def thong_bao(self):\n        return \"C\"\n\nclass D(B, C):\n    pass",
      "rubric": [
        {
          "label": "Xác định đúng danh sách MRO của `D` là `[D, B, C, A, object]` (theo C3 Linearization) và kết quả gọi `D().thong_bao()` là `\"C\"`.",
          "points": 4,
          "keywords": [
            "d, b, c, a",
            "b -> c -> a",
            "\"c\"",
            "'c'",
            "trả về \"c\"",
            "trả về 'c'",
            "mro",
            "c3"
          ]
        },
        {
          "label": "Giải thích vai trò thứ tự khai báo `(B, C)`: Python bảo toàn thứ tự ưu tiên từ trái sang phải của các lớp cha trực tiếp (`B` được kiểm tra trước `C`).",
          "points": 3,
          "keywords": [
            "trái sang phải",
            "thứ tự",
            "b trước c",
            "(c, b)",
            "khai báo",
            "ưu tiên"
          ]
        },
        {
          "label": "Giải thích vì sao không đi thẳng từ `B` lên `A`: trong mô hình kim cương, lớp cơ sở chung `A` phải được trì hoãn xét sau cùng khi mọi lớp con chuyên biệt hơn của nó (`B` và `C`) đã được xét hết.",
          "points": 3,
          "keywords": [
            "kim cương",
            "chung",
            "sau khi",
            "chuyên biệt",
            "ghi đè",
            "override",
            "lớp con"
          ]
        }
      ],
      "modelAnswer": "1. **Phân tích MRO của lớp `D` và dự đoán kết quả**:\n   • Python xây dựng thứ tự phân giải phương thức (Method Resolution Order — MRO) bằng thuật toán **C3 Linearization**: `D.mro()` là **`[D, B, C, A, object]`**.\n   • Khi gọi `D().thong_bao()`: Python tìm trong `D` (không có) → sang `B` (không ghi đè) → sang `C` (tìm thấy `C.thong_bao`) → dừng tìm kiếm và trả về kết quả **`\"C\"`**.\n\n2. **Vai trò của thứ tự kế thừa đã khai báo `class D(B, C)`**:\n   • Thuật toán C3 tuân thủ nghiêm ngặt thứ tự liệt kê từ trái sang phải trong khai báo lớp con: `B` luôn đứng trước `C` trong chuỗi MRO.\n   • Nếu cả `B` và `C` đều định nghĩa `thong_bao()`, `D(B, C)` sẽ chọn của `B`, còn nếu viết `class D(C, B)` thì MRO đổi thành `[D, C, B, A, object]` và chọn của `C`.\n\n3. **Vì sao không thể kết luận chỉ bằng cách xét riêng nhánh `B → A`**:\n   • Nếu duyệt theo chiều sâu ngây thơ (`D → B → A` trước khi xét `C`), phương thức gốc tổng quát `A.thong_bao()` sẽ vô tình che khuất mất bản ghi đè chuyên biệt `C.thong_bao()` ở nhánh kế thừa song song.\n   • Nguyên lý cốt lõi của C3 Linearization là **lớp con luôn phải được xét trước lớp cha của nó**: vì `C` là lớp con kế thừa từ `A`, nên `A` bắt buộc phải đứng sau **cả `B` lẫn `C`**. Do đó không thể nhìn riêng quan hệ cha `A` mà bỏ qua các lớp trung gian cùng cấp trong cấu trúc kim cương."
    },
    {
      "id": 19,
      "sectionId": 3,
      "type": "essay",
      "marks": 10,
      "title": "Phân tích rủi ro Aliasing, Shallow Copy và khả năng Hash làm khóa Dictionary",
      "prompt": "Một chương trình cần sao chép dữ liệu lồng nhau rồi dùng một phần dữ liệu làm khóa `dictionary`. Phân tích rủi ro về aliasing, sao chép nông (`shallow copy`) và khả năng băm (`hashability`) dựa trên ba ví dụ sau trong bộ câu hỏi ôn tập: nhân một danh sách con bằng `[[1]] * 2`; dùng `copy.copy` với danh sách `[1, [2]]`; và tạo `tuple` chứa một `list`.",
      "code": "import copy\na = [[1]] * 2\nb = copy.copy([1, [2]])\nt = (1, [2])",
      "rubric": [
        {
          "label": "Phân tích đúng rủi ro Aliasing ở `[[1]] * 2`: cả hai phần tử cùng tham chiếu tới 1 list con duy nhất, sửa 1 phần tử làm đổi cả phần tử kia (`[[2], [2]]`).",
          "points": 3,
          "keywords": [
            "[[1]] * 2",
            "[[2], [2]]",
            "cùng tham chiếu",
            "aliasing",
            "list con",
            "chung"
          ]
        },
        {
          "label": "Phân tích đúng hạn chế của Shallow Copy `copy.copy([1, [2]])`: chỉ nhân bản lớp vỏ ngoài, đối tượng khả biến `[2]` bên trong vẫn dùng chung tham chiếu → giải pháp là `copy.deepcopy()`.",
          "points": 3.5,
          "keywords": [
            "copy.copy",
            "shallow",
            "nông",
            "deepcopy",
            "lồng nhau",
            "[2]"
          ]
        },
        {
          "label": "Phân tích đúng tính Hashable với `t = (1, [2])`: khóa dictionary bắt buộc bất biến hoàn toàn; tuple chứa list khả biến sẽ gây `TypeError: unhashable type: 'list'` → giải pháp đổi sang `tuple` lồng nhau `(1, (2,))`.",
          "points": 3.5,
          "keywords": [
            "hash",
            "unhashable",
            "typeerror",
            "khóa",
            "tuple",
            "bất biến",
            "immutable"
          ]
        }
      ],
      "modelAnswer": "1. **Rủi ro Aliasing khi nhân bản bằng toán tử `*` (`a = [[1]] * 2`)**:\n   • Toán tử `*` trên danh sách chỉ sao chép **tham chiếu** đến phần tử chứ không tạo đối tượng con mới. Do đó `a[0]` và `a[1]` thực chất là hai bí danh (alias) cùng trỏ về một danh sách `[1]` duy nhất trong bộ nhớ (`a[0] is a[1]` là `True`).\n   • Khi sửa `a[0][0] = 2`, `a` biến thành `[[2], [2]]` gây lỗi sai lệch dữ liệu ngầm. Cách tạo đúng là dùng list comprehension: `[[1] for _ in range(2)]`.\n\n2. **Rủi ro Sao chép nông (`Shallow Copy`) với `copy.copy([1, [2]])`**:\n   • `copy.copy(x)` tạo một danh sách mới ở tầng ngoài cùng, nhưng các phần tử bên trong chỉ được chép tham chiếu sang. Với cấu trúc lồng nhau `[1, [2]]`, danh sách con ở chỉ số `1` (`[2]`) vẫn được dùng chung giữa bản gốc và bản sao.\n   • Mọi thao tác thay đổi tại chỗ trên nhánh con (như `.append(3)`) ở bản sao sẽ làm thay đổi luôn dữ liệu gốc. Để tạo bản sao độc lập ở mọi cấp độ lồng nhau, bắt buộc phải dùng **`copy.deepcopy()`**.\n\n3. **Rủi ro Khả năng băm (`Hashability`) khi làm khóa Dictionary với `t = (1, [2])`**:\n   • Một đối tượng chỉ có thể làm khóa của `dict` (hoặc phần tử của `set`) khi nó **hashable**, tức giá trị băm `hash()` của nó không bao giờ thay đổi trong suốt vòng đời.\n   • Mặc dù `tuple` không cho phép gán lại phần tử cấp 1, nhưng một tuple **chỉ hashable nếu tất cả mọi phần tử bên trong nó cũng hashable**. Vì `t` chứa `[2]` là kiểu `list` khả biến, thực hiện `{t: 'data'}` sẽ văng lỗi **`TypeError: unhashable type: 'list'`**.\n   • *Cách khắc phục*: Chuyển toàn bộ các cấu trúc con khả biến sang dạng bất biến tương ứng trước khi làm khóa, ví dụ `(1, tuple([2]))` → `(1, (2,))` hoặc dùng `frozenset`."
    },
    {
      "id": 20,
      "sectionId": 3,
      "type": "essay",
      "marks": 10,
      "title": "Kế hoạch kiểm thử bao phủ nhánh và gỡ lỗi bằng print cho hàm xếp loại thời tiết",
      "prompt": "Một hàm xếp loại thời tiết nhận hai giá trị boolean là `mua` và `lanh`. Tài liệu ôn tập đặt trọng tâm vào truy vết các nhánh `if` lồng nhau, dùng câu lệnh `print` để theo dõi nhánh được thực thi và giá trị biến, cũng như chọn tập kiểm thử để mọi nhánh được chạy ít nhất một lần.\n\nYêu cầu: Thiết kế một kế hoạch kiểm thử và gỡ lỗi cho hàm xếp loại thời tiết có điều kiện lồng nhau. Kế hoạch cần chỉ ra các trường hợp đầu vào để chạy từng nhánh ít nhất một lần, cách đặt thông tin `print` để truy vết luồng thực thi và cách dùng kết quả kiểm thử để khoanh vùng lỗi.",
      "code": null,
      "rubric": [
        {
          "label": "Liệt kê đầy đủ 4 ca kiểm thử tương ứng 4 tổ hợp Boolean `(mua, lanh)`: `(True, True)`, `(True, False)`, `(False, True)`, `(False, False)` kèm kết quả kỳ vọng để đạt 100% bao phủ nhánh.",
          "points": 3.5,
          "keywords": [
            "true",
            "false",
            "4",
            "bốn",
            "mua",
            "lanh",
            "nhánh"
          ]
        },
        {
          "label": "Trình bày rõ cách đặt lệnh `print`: Watch print kiểm tra giá trị `mua, lanh` và kết quả trả về; Trace print đặt đầu mỗi nhánh `if/else` ngoài và trong để ghi nhận đường đi.",
          "points": 3.5,
          "keywords": [
            "print",
            "trace",
            "watch",
            "ngoài",
            "trong",
            "giá trị",
            "luồng"
          ]
        },
        {
          "label": "Giải thích cách kết hợp kết quả test (`assert`) với log truy vết để khoanh vùng đúng nguyên nhân lỗi (đảo điều kiện, thụt lề sai `else`, hay sai nhãn kết quả).",
          "points": 3,
          "keywords": [
            "khoanh vùng",
            "lỗi",
            "assert",
            "thụt lề",
            "sai",
            "đối chiếu",
            "nguyên nhân"
          ]
        }
      ],
      "modelAnswer": "1. **Thiết kế bộ 4 trường hợp kiểm thử đạt độ bao phủ nhánh toàn phần (Full Branch Coverage)**:\n   Với 2 biến đầu vào kiểu Boolean `mua` và `lanh` đặt trong cấu trúc `if` lồng nhau 2 tầng, có tất cả `2 × 2 = 4` đường nhánh độc lập:\n   • **TC1**: `(mua=True,  lanh=True)`  → Nhánh `if mua` + `if lanh` (VD kỳ vọng: `\"Mưa lạnh - Mặc áo khoác chống nước\"`).\n   • **TC2**: `(mua=True,  lanh=False)` → Nhánh `if mua` + `else` trong (VD kỳ vọng: `\"Mưa mát - Mang ô\"`).\n   • **TC3**: `(mua=False, lanh=True)`  → Nhánh `else` ngoài + `if lanh` trong (VD kỳ vọng: `\"Khô lạnh - Mặc áo ấm\"`).\n   • **TC4**: `(mua=False, lanh=False)` → Nhánh `else` ngoài + `else` trong (VD kỳ vọng: `\"Đẹp trời - Mặc áo mỏng\"`).\n\n2. **Cách bố trí lệnh `print` truy vết luồng và theo dõi biến**:\n```python\ndef xep_loai_thoi_tiet(mua, lanh):\n    print(f\"[WATCH-IN] mua={mua!r}, lanh={lanh!r}\")\n    if mua:\n        print(\"  [TRACE] Vào nhánh ngoài: mua=True\")\n        if lanh:\n            print(\"    [TRACE] Vào nhánh trong: lanh=True\")\n            kq = \"Mưa lạnh\"\n        else:\n            print(\"    [TRACE] Vào nhánh trong: lanh=False\")\n            kq = \"Mưa mát\"\n    else:\n        print(\"  [TRACE] Vào nhánh ngoài: mua=False\")\n        if lanh:\n            print(\"    [TRACE] Vào nhánh trong: lanh=True\")\n            kq = \"Khô lạnh\"\n        else:\n            print(\"    [TRACE] Vào nhánh trong: lanh=False\")\n            kq = \"Đẹp trời\"\n    print(f\"[WATCH-OUT] kq={kq!r}\")\n    return kq\n```\n\n3. **Phương pháp dùng kết quả kiểm thử để khoanh vùng lỗi**:\n   • Chạy lần lượt 4 lệnh `assert` ứng với TC1..TC4.\n   • Nếu **cả TC1 và TC2 cùng sai sang nhãn của không mưa**: kiểm tra `[WATCH-IN]` và điều kiện tầng 1 (`if mua:` có bị viết nhầm thành `if not mua:` hoặc truyền nhầm thứ tự tham số `(lanh, mua)` không).\n   • Nếu **TC3 không trả về gì (`None`) hoặc nhảy sai nhánh**: nhìn dòng `[TRACE]` xem `else` có bị thụt lề lệch cấp (dangling `else`) khiến biến `kq` chưa được gán ở nhánh đó hay không.\n   • Nếu **`[TRACE]` vào đúng nhánh nhưng `assert` vẫn báo sai**: lỗi nằm thu gọn ngay tại hằng chuỗi kết quả gán ở dòng đó. Sửa xong chạy lại đủ 4 TC để đảm bảo không phát sinh lỗi hồi quy rồi xóa các lệnh `print` tạm."
    }
  ]
};
