// Đề Thi Giữa Kỳ Tư Duy Tính Toán UET (Bản dịch Tiếng Việt đầy đủ - 100 điểm)
window.GK_MIDTERM_EXAM = {
  "title": "Đề Thi Giữa Kỳ — Tư Duy Tính Toán (Midterm Exam)",
  "institution": "Trường Đại học Công nghệ, Đại học Quốc gia Hà Nội (UET - VNU)",
  "totalMarks": 100,
  "defaultDurationSec": 3600,
  "instructions": [
    "Đặt đồng hồ bấm giờ và làm bài nghiêm túc như trong phòng thi thật (không mở tài liệu, không dùng AI hỗ trợ).",
    "Đề thi gồm 3 phần với tổng cộng 20 câu hỏi trên thang điểm 100: Phần 1 Trắc nghiệm (30đ), Phần 2 Tự luận ngắn (30đ), Phần 3 Tự luận chi tiết (40đ).",
    "Sau khi nộp bài, hệ thống tự động chấm điểm trắc nghiệm, đối chiếu ý chính (Rubric) cho phần tự luận và mở khóa toàn bộ đáp án mẫu kèm lời giải chi tiết."
  ],
  "sections": [
    {
      "id": 1,
      "title": "Phần 1 / 3 — Trắc nghiệm (Multiple Choice)",
      "subtitle": "Trả lời tất cả 10 câu hỏi. Mỗi câu đúng được 3 điểm (Tổng: 30 điểm).",
      "totalMarks": 30
    },
    {
      "id": 2,
      "title": "Phần 2 / 3 — Tự luận ngắn (Short Answer)",
      "subtitle": "Trả lời ngắn gọn, súc tích 6 câu hỏi. Mỗi câu tối đa 5 điểm (Tổng: 30 điểm).",
      "totalMarks": 30
    },
    {
      "id": 3,
      "title": "Phần 3 / 3 — Tự luận chi tiết (Long Answer)",
      "subtitle": "Phân tích và trình bày đầy đủ 4 câu hỏi. Mỗi câu tối đa 10 điểm (Tổng: 40 điểm).",
      "totalMarks": 40
    }
  ],
  "questions": [
    {
      "id": 1,
      "sectionId": 1,
      "type": "mcq",
      "marks": 3,
      "title": "Cấu trúc chương trình (Program Structure) vs Luồng thực thi (Program Flow)",
      "prompt": "Phát biểu nào dưới đây mô tả ĐÚNG sự khác biệt giữa cấu trúc chương trình (program structure) và luồng thực thi chương trình (program flow)?",
      "originalEn": "Which of the following correctly describes the difference between program structure and program flow?",
      "code": null,
      "options": [
        "Cấu trúc chương trình là cách mã nguồn được tổ chức, sắp xếp trong tệp; còn luồng thực thi là thứ tự các dòng lệnh thực sự được chạy trong một lần thực thi.",
        "Cấu trúc chương trình và luồng thực thi có cùng ý nghĩa và có thể dùng thay thế lẫn nhau.",
        "Cấu trúc chương trình chỉ đề cập đến các biến; còn luồng thực thi chỉ đề cập đến các hàm.",
        "Cấu trúc chương trình là thứ tự mã nguồn thực thi; còn luồng thực thi là cách mã nguồn được thụt lề."
      ],
      "correctIndex": 0,
      "explanation": "• **Cấu trúc chương trình (Program Structure)** là bố cục tĩnh của mã nguồn trên tệp (thứ tự khai báo hàm, khối lệnh, mức thụt lề).\n• **Luồng thực thi (Program Flow)** là hành vi động lúc chạy chương trình: dòng nào chạy trước, dòng nào bị bỏ qua hoặc nhảy tới do câu lệnh `if-else`, vòng lặp hay lời gọi hàm."
    },
    {
      "id": 2,
      "sectionId": 1,
      "type": "mcq",
      "marks": 3,
      "title": "Kiểm tra số chẵn lẻ với câu lệnh if-else",
      "prompt": "Cho đoạn mã dưới đây, kết quả nào sẽ được in ra màn hình nếu `x = 7`?",
      "originalEn": "Given the code snippet if x % 2 == 0: print('even') else: print('odd'), what output will be produced if x is 7?",
      "code": "if x % 2 == 0:\n    print('even')\nelse:\n    print('odd')",
      "options": [
        "None",
        "odd",
        "even",
        "Lỗi (Error)"
      ],
      "correctIndex": 1,
      "explanation": "Với `x = 7`, phép chia lấy dư `7 % 2` bằng `1 != 0`, nên điều kiện `x % 2 == 0` nhận giá trị `False`. Chương trình chuyển sang thực thi nhánh `else` và in ra `'odd'`."
    },
    {
      "id": 3,
      "sectionId": 1,
      "type": "mcq",
      "marks": 3,
      "title": "Thực thi câu lệnh if lồng nhau (raining và freezing)",
      "prompt": "Kết quả in ra của cấu trúc `if` lồng nhau dưới đây là gì khi `raining = True` (trời mưa) và `freezing = False` (không đóng băng)?",
      "originalEn": "What is the result of the following nested if statements when raining is True and freezing is False?",
      "code": "if raining:\n    if freezing:\n        print(\"Mặc áo khoác chống nước.\")\n    else:\n        print(\"Mang theo ô (dù).\")\nelse:\n    if freezing:\n        print(\"Mặc áo khoác ấm.\")\n    else:\n        print(\"Chỉ cần mặc áo len là đủ.\")",
      "options": [
        "Mặc áo khoác chống nước. (Wear a waterproof coat.)",
        "Không có kết quả in ra (No output)",
        "Mang theo ô (dù). (Bring an umbrella.)",
        "Chỉ cần mặc áo len là đủ. (A sweater will suffice.)"
      ],
      "correctIndex": 2,
      "explanation": "Vì `raining` là `True`, luồng thực thi đi vào khối `if raining:` bên ngoài. Tiếp theo kiểm tra điều kiện lồng bên trong `if freezing:`: do `freezing` là `False`, chương trình vào nhánh `else` bên trong và in ra `\"Mang theo ô (dù).\"` (`Bring an umbrella.`)."
    },
    {
      "id": 4,
      "sectionId": 1,
      "type": "mcq",
      "marks": 3,
      "title": "Mục đích của lệnh print trong gỡ lỗi câu lệnh if",
      "prompt": "Mục đích chính của việc sử dụng các câu lệnh `print` khi gỡ lỗi (debugging) đoạn mã chứa câu lệnh `if` là gì?",
      "originalEn": "What is a key purpose of using print statements in debugging if statement code?",
      "code": null,
      "options": [
        "Để sửa đổi trực tiếp giá trị của các biến.",
        "Để lần vết luồng thực thi chương trình (trace program flow) và theo dõi giá trị các biến (watch variable values).",
        "Để tăng tốc độ chạy của chương trình.",
        "Để ngăn chặn lỗi cú pháp (syntax errors) trước khi chạy."
      ],
      "correctIndex": 1,
      "explanation": "Khi gỡ lỗi câu lệnh rẽ nhánh `if`, ta dùng `print` với hai vai trò cốt lõi: **trace** (xem nhánh nào thực sự được chạy) và **watch** (xem các biến mang giá trị gì trước/sau khi kiểm tra điều kiện)."
    },
    {
      "id": 5,
      "sectionId": 1,
      "type": "mcq",
      "marks": 3,
      "title": "Bộ dữ liệu kiểm thử đạt độ bao phủ toàn phần (Full Code Coverage)",
      "prompt": "Bộ dữ liệu đầu vào kiểm thử (`score`) nào dưới đây đạt được **độ bao phủ mã nguồn toàn phần (full code coverage)** cho đoạn mã `if-elif-else` sau?",
      "originalEn": "Which set of test inputs achieves full code coverage for the if-elif-else code:",
      "code": "if score >= 90:\n    grade = 'A'\nelif score >= 80:\n    grade = 'B'\nelif score >= 60:\n    grade = 'C'\nelse:\n    grade = 'F'",
      "options": [
        "[60, 80]",
        "[100, 90, 70]",
        "[95, 85, 65, 45]",
        "[50, 40]"
      ],
      "correctIndex": 2,
      "explanation": "Đoạn mã có **4 nhánh độc lập** cần được thực thi ít nhất 1 lần:\n• `score = 95` (`>= 90` → nhánh `'A'`)\n• `score = 85` (`80..89` → nhánh `'B'`)\n• `score = 65` (`60..79` → nhánh `'C'`)\n• `score = 45` (`< 60` → nhánh `else` `'F'`)\nChỉ có bộ `[95, 85, 65, 45]` kích hoạt đủ cả 4 nhánh."
    },
    {
      "id": 6,
      "sectionId": 1,
      "type": "mcq",
      "marks": 3,
      "title": "Giá trị trả về của hàm quyết định trang phục whattowear(False, True)",
      "prompt": "Xét hàm `whattowear(raining, freezing)` dưới đây. Lời gọi `whattowear(False, True)` sẽ trả về kết quả nào?",
      "originalEn": "Consider the following function: What will whattowear(False, True) return?",
      "code": "def whattowear(raining, freezing):\n    if raining:\n        if freezing:\n            return \"Waterproof coat\"\n        else:\n            return \"Umbrella\"\n    else:\n        if freezing:\n            return \"Warm coat\"\n        else:\n            return \"Sweater\"",
      "options": [
        "Warm coat (Áo khoác ấm)",
        "Waterproof coat (Áo khoác chống nước)",
        "Umbrella (Ô / Dù)",
        "Sweater (Áo len)"
      ],
      "correctIndex": 0,
      "explanation": "Truyền `raining = False` và `freezing = True`: điều kiện ngoài `if raining:` sai nên nhảy sang nhánh `else:` ngoài; tại đây `if freezing:` đúng nên hàm trả về `\"Warm coat\"` (`Áo khoác ấm`)."
    },
    {
      "id": 7,
      "sectionId": 1,
      "type": "mcq",
      "marks": 3,
      "title": "Đặc điểm của câu lệnh print dạng 'in vết' (Trace Print)",
      "prompt": "Phát biểu nào dưới đây mô tả đúng nhất về các câu lệnh `print` dạng **\"in vết\" (trace print)** dùng trong gỡ lỗi?",
      "originalEn": "Which of these best describes \"trace\" print statements used in debugging?",
      "code": null,
      "options": [
        "In thông tin về luồng thực thi chương trình bằng cách cho biết khối mã nào đang được chạy.",
        "Làm thay đổi giá trị các biến trong lúc chương trình đang chạy.",
        "Tự động sửa các lỗi cú pháp trong chương trình.",
        "Chỉ in giá trị của biến ngay sau câu lệnh gán (đây là kỹ thuật watch)."
      ],
      "correctIndex": 0,
      "explanation": "**Trace print** dùng để đánh dấu đường đi của luồng điều khiển (ví dụ `print('Đã vào nhánh elif 1')`), giúp lập trình viên biết khối lệnh nào có chạy hoặc bị bỏ qua. (Còn in giá trị biến sau khi gán là **Watch print**)."
    },
    {
      "id": 8,
      "sectionId": 1,
      "type": "mcq",
      "marks": 3,
      "title": "Lý do cần kiểm thử mọi tổ hợp Boolean trong câu lệnh if lồng nhau",
      "prompt": "Khi kiểm thử các câu lệnh `if` lồng nhau (nested `if`), tại sao cần tạo ca kiểm thử (test cases) cho tất cả các tổ hợp giá trị Boolean của các điều kiện?",
      "originalEn": "In testing nested if statements, why is it necessary to create test cases for all boolean combinations of conditions?",
      "code": null,
      "options": [
        "Để chỉ kiểm tra các nhánh nhận giá trị True.",
        "Để tránh phải dùng câu lệnh print.",
        "Để làm giảm tổng số lượng ca kiểm thử cần viết.",
        "Để đảm bảo mọi nhánh rẽ và mọi khối lệnh lồng bên trong đều được thực thi ít nhất một lần."
      ],
      "correctIndex": 3,
      "explanation": "Với các câu lệnh `if` lồng nhau (ví dụ 2 điều kiện tạo ra 4 đường đi `(T,T), (T,F), (F,T), (F,F)`), chỉ khi thử đủ các tổ hợp Boolean thì mọi khối lệnh nằm sâu bên trong mới được chạy kiểm tra ít nhất 1 lần."
    },
    {
      "id": 9,
      "sectionId": 1,
      "type": "mcq",
      "marks": 3,
      "title": "Hành vi khi nhiều nhánh elif cùng nhận giá trị True",
      "prompt": "Điều gì xảy ra nếu có nhiều nhánh `elif` trong một chuỗi `if-elif-else` cùng có điều kiện đúng (`True`) trong quá trình thực thi (giả sử `if` đầu tiên sai)?",
      "originalEn": "What happens if multiple elif branches in an if-elif-else chain have conditions that are True during execution?",
      "code": null,
      "options": [
        "Tất cả các nhánh elif có điều kiện đúng đều chạy lần lượt theo thứ tự.",
        "Chương trình ném ra lỗi thực thi.",
        "Không có nhánh elif nào được chạy.",
        "Chỉ duy nhất nhánh elif đúng đầu tiên được thực thi; tất cả các nhánh còn lại bị bỏ qua."
      ],
      "correctIndex": 3,
      "explanation": "Chuỗi `if-elif-else` mang tính loại trừ lẫn nhau: Python kiểm tra tuần tự từ trên xuống và ngay khi bắt gặp nhánh đầu tiên thỏa `True`, nó thực thi khối đó rồi thoát khỏi toàn bộ chuỗi `if-elif-else`."
    },
    {
      "id": 10,
      "sectionId": 1,
      "type": "mcq",
      "marks": 3,
      "title": "Sự tồn tại của biến được khởi tạo bên trong khối lệnh if",
      "prompt": "Phát biểu nào dưới đây là ĐÚNG về các biến được tạo ra (gán lần đầu) bên trong một khối lệnh `if` trong Python?",
      "originalEn": "Which of the following is true about variables created inside an if statement block?",
      "code": null,
      "options": [
        "Gây lỗi cú pháp (SyntaxError) nếu khởi tạo biến mới bên trong khối if.",
        "Biến đó luôn được tạo ra bất kể điều kiện của if đúng hay sai.",
        "Biến đó chỉ tồn tại bên trong khối if và bị hủy ngay lập tức khi ra khỏi khối if.",
        "Biến đó chỉ tồn tại nếu câu lệnh gán bên trong nhánh if thực sự được chạy."
      ],
      "correctIndex": 3,
      "explanation": "Trong Python, khối `if` **không** tạo phạm vi (scope) riêng nên biến tạo trong `if` vẫn dùng được ở phía sau — **TUY NHIÊN** biến chỉ thực sự được tạo nếu nhánh `if` đó được chạy. Nếu điều kiện sai làm nhánh `if` bị bỏ qua, truy cập biến đó phía sau sẽ gây `NameError` / `UnboundLocalError`."
    },
    {
      "id": 11,
      "sectionId": 2,
      "type": "essay",
      "marks": 5,
      "title": "Cú pháp, mục đích và cơ chế đánh giá của if-elif-else",
      "prompt": "Giải thích cú pháp và mục đích của câu lệnh `if-elif-else` trong Python. Python đánh giá các điều kiện này như thế nào?",
      "originalEn": "Explain the syntax and purpose of an if-elif-else statement in Python. How does Python evaluate these conditions?",
      "code": null,
      "rubric": [
        {
          "label": "Nêu đúng cú pháp: bắt đầu bằng `if <đk>:`, theo sau bởi các `elif <đk>:` (tùy chọn), kết thúc bằng `else:` (tùy chọn) và thụt lề khối lệnh.",
          "points": 2,
          "keywords": [
            "if",
            "elif",
            "else",
            "thụt lề",
            "indent",
            "hai chấm",
            ":"
          ]
        },
        {
          "label": "Nêu đúng mục đích: rẽ nhánh ra quyết định loại trừ lẫn nhau (chọn 1 hướng xử lý trong nhiều trường hợp).",
          "points": 1,
          "keywords": [
            "rẽ nhánh",
            "quyết định",
            "loại trừ",
            "trường hợp",
            "nhiều điều kiện",
            "lựa chọn",
            "branch",
            "decision"
          ]
        },
        {
          "label": "Giải thích đúng cơ chế đánh giá: kiểm tra tuần tự từ trên xuống, chạy nhánh `True` đầu tiên rồi bỏ qua toàn bộ các nhánh phía sau (nếu tất cả `False` mới chạy `else`).",
          "points": 2,
          "keywords": [
            "trên xuống",
            "tuần tự",
            "đầu tiên",
            "bỏ qua",
            "skip",
            "first",
            "false"
          ]
        }
      ],
      "modelAnswer": "• Cú pháp: Bắt đầu bằng `if <điều_kiện_1>:`, tiếp theo là không hoặc nhiều nhánh `elif <điều_kiện_k>:`, và cuối cùng có thể có `else:`. Cuối mỗi dòng tiêu đề có dấu `:` và thân mỗi nhánh phải được thụt lề (indentation) đồng nhất.\n• Mục đích: Dùng để xử lý bài toán ra quyết định nhiều trường hợp loại trừ lẫn nhau (chỉ chọn đúng 1 nhánh để thực thi).\n• Cơ chế đánh giá: Python kiểm tra các biểu thức điều kiện tuần tự từ trên xuống dưới. Ngay khi gặp điều kiện đầu tiên có giá trị `True`, Python thực thi khối lệnh của nhánh đó và lập tức thoát khỏi cấu trúc (bỏ qua mọi `elif`/`else` bên dưới). Nếu tất cả điều kiện `if` và `elif` đều `False`, khối `else` (nếu có) sẽ được chạy."
    },
    {
      "id": 12,
      "sectionId": 2,
      "type": "essay",
      "marks": 5,
      "title": "Phân biệt kỹ thuật gỡ lỗi 'Trace' và 'Watch' bằng lệnh print",
      "prompt": "Mô tả cách sử dụng câu lệnh `print` để phân biệt hai kỹ thuật gỡ lỗi **\"in vết\" (trace)** và **\"theo dõi biến\" (watch)**.",
      "originalEn": "Describe how print statements can be used to differentiate \"trace\" and \"watch\" debugging techniques.",
      "code": null,
      "rubric": [
        {
          "label": "Giải thích đúng Trace print: đặt `print` thông báo vị trí/nhánh (VD: `print('Vào nhánh A')`) để theo dõi luồng thực thi đi qua khối lệnh nào.",
          "points": 2.5,
          "keywords": [
            "trace",
            "in vết",
            "luồng",
            "nhánh",
            "khối",
            "vị trí",
            "flow",
            "block",
            "branch"
          ]
        },
        {
          "label": "Giải thích đúng Watch print: đặt `print` hiển thị tên và giá trị biến (VD: `print(f'{x=}')`) trước/sau tính toán để kiểm tra sự thay đổi dữ liệu.",
          "points": 2.5,
          "keywords": [
            "watch",
            "theo dõi",
            "giá trị",
            "biến",
            "trạng thái",
            "variable",
            "value"
          ]
        }
      ],
      "modelAnswer": "• Kỹ thuật **Trace (In vết luồng chạy)**: Đặt các lệnh `print` in ra thông điệp cố định đánh dấu vị trí tại đầu hàm hoặc đầu mỗi nhánh `if / elif / else` (ví dụ: `print(\"[TRACE] Đi vào nhánh elif 1\")`) nhằm xác định chính xác luồng điều khiển đã chạy qua những khối lệnh nào.\n• Kỹ thuật **Watch (Theo dõi giá trị biến)**: Đặt các lệnh `print` in tên biến kèm giá trị hiện tại của nó tại các thời điểm quan trọng như trước khi xét `if` hoặc ngay sau phép gán (ví dụ: `print(f\"[WATCH] x={x}, total={total}\")`) để kiểm tra dữ liệu có bị tính sai hay không."
    },
    {
      "id": 13,
      "sectionId": 2,
      "type": "essay",
      "marks": 5,
      "title": "Số lượng và loại Test Cases đạt Full Branch Coverage cho Nested If",
      "prompt": "Cho đoạn logic `if` lồng nhau dưới đây, hãy mô tả **số lượng** và **loại ca kiểm thử (test cases)** bạn cần tạo để đạt độ bao phủ nhánh toàn phần (full branch coverage):",
      "originalEn": "Given the following nested if logic, describe the number and type of test cases you would create to achieve full branch coverage:",
      "code": "if temp > 30:\n    if humid:\n        action = \"Bật điều hòa làm khô\"\n    else:\n        action = \"Bật quạt làm mát\"\nelse:\n    if humid:\n        action = \"Bật máy hút ẩm\"\n    else:\n        action = \"Mở cửa sổ\"",
      "rubric": [
        {
          "label": "Xác định chính xác số lượng cần tối thiểu 4 ca kiểm thử (4 test cases) cho 4 nhánh lá.",
          "points": 2,
          "keywords": [
            "4",
            "bốn"
          ]
        },
        {
          "label": "Mô tả đủ 4 tổ hợp giá trị Boolean `(True/False, True/False)` của điều kiện ngoài và điều kiện trong kèm ví dụ hợp lệ.",
          "points": 3,
          "keywords": [
            "true",
            "false",
            "tổ hợp",
            "nhánh",
            "humid",
            "temp",
            "điều kiện"
          ]
        }
      ],
      "modelAnswer": "• **Số lượng**: Cần tối thiểu **4 ca kiểm thử (4 test cases)** vì có 2 điều kiện độc lập lồng nhau tạo ra `2 × 2 = 4` nhánh thực thi riêng biệt.\n• **Loại ca kiểm thử** (phủ đủ 4 tổ hợp Boolean của `temp > 30` và `humid`):\n  1. `(True, True)` — Ví dụ: `temp = 35, humid = True` → kiểm tra nhánh `if` ngoài + `if` trong.\n  2. `(True, False)` — Ví dụ: `temp = 35, humid = False` → kiểm tra nhánh `if` ngoài + `else` trong.\n  3. `(False, True)` — Ví dụ: `temp = 22, humid = True` → kiểm tra nhánh `else` ngoài + `if` trong.\n  4. `(False, False)` — Ví dụ: `temp = 22, humid = False` → kiểm tra nhánh `else` ngoài + `else` trong.\n(Có thể bổ sung thêm kiểm thử biên tại `temp = 30`)."
    },
    {
      "id": 14,
      "sectionId": 2,
      "type": "essay",
      "marks": 5,
      "title": "So sánh nhiều câu lệnh if độc lập với chuỗi if-elif-else",
      "prompt": "Giải thích sự khác biệt về quá trình thực thi giữa việc dùng **nhiều câu lệnh `if` độc lập đứng rời nhau** so với dùng **`if-elif-else`** cho bài toán quyết định loại trừ lẫn nhau.",
      "originalEn": "Explain the difference in execution between using multiple standalone if statements vs. if-elif-else statements for exclusive decision-making.",
      "code": null,
      "rubric": [
        {
          "label": "Nêu rõ với nhiều lệnh `if` độc lập: mọi điều kiện `if` đều bị kiểm tra tuần tự từng cái một, có thể chạy nhiều khối cùng lúc hoặc khối sau ghi đè kết quả khối trước.",
          "points": 2.5,
          "keywords": [
            "độc lập",
            "tất cả",
            "mọi",
            "ghi đè",
            "nhiều khối",
            "cùng chạy",
            "riêng",
            "standalone"
          ]
        },
        {
          "label": "Nêu rõ với `if-elif-else`: chỉ thực thi tối đa 1 nhánh đầu tiên thỏa mãn rồi bỏ qua các nhánh còn lại, đảm bảo tính loại trừ và tiết kiệm phép kiểm tra.",
          "points": 2.5,
          "keywords": [
            "elif",
            "loại trừ",
            "một nhánh",
            "1 nhánh",
            "đầu tiên",
            "bỏ qua",
            "dừng",
            "hiệu năng"
          ]
        }
      ],
      "modelAnswer": "• **Nhiều câu lệnh `if` độc lập**: Mỗi câu lệnh `if` là một cấu trúc riêng rẽ nên Python bắt buộc phải kiểm tra **tất cả** các điều kiện `if` từ đầu đến cuối dù điều kiện phía trên đã đúng. Hậu quả là nhiều nhánh có thể cùng thực thi, tốn thêm phép tính và dễ gây lỗi logic (ví dụ nhánh `if` sau ghi đè mất kết quả đúng của nhánh `if` trước, hoặc nhánh `else` cuối chỉ gắn với `if` sát ngay trên nó).\n• **Chuỗi `if-elif-else`**: Các nhánh liên kết thành một khối loại trừ lẫn nhau. Ngay khi nhánh đúng đầu tiên được thực thi, toàn bộ các nhánh `elif` và `else` còn lại đều được bỏ qua, đảm bảo chỉ có duy nhất 1 quyết định được chọn."
    },
    {
      "id": 15,
      "sectionId": 2,
      "type": "essay",
      "marks": 5,
      "title": "Vai trò của Hàm (Functions) đối với cấu trúc logic rẽ nhánh",
      "prompt": "Mô tả cách các **hàm (functions)** giúp cải thiện cấu trúc chương trình khi xử lý các logic ra quyết định như câu lệnh `if`.",
      "originalEn": "Describe how functions improve program structure when dealing with decision logic such as if statements.",
      "code": null,
      "rubric": [
        {
          "label": "Tính mô-đun & Trừu tượng hóa (Modularity / Abstraction): đóng gói khối `if` phức tạp vào hàm có tên rõ nghĩa, giúp luồng chính sạch và dễ đọc.",
          "points": 2,
          "keywords": [
            "đóng gói",
            "trừu tượng",
            "mô-đun",
            "gọn",
            "dễ đọc",
            "tên hàm",
            "abstraction",
            "modular"
          ]
        },
        {
          "label": "Tái sử dụng mã nguồn (Reusability): gọi lại hàm ở nhiều nơi mà không phải sao chép lặp lại cấu trúc `if-elif-else`.",
          "points": 1.5,
          "keywords": [
            "tái sử dụng",
            "lặp code",
            "nhiều nơi",
            "gọi lại",
            "reuse",
            "dry"
          ]
        },
        {
          "label": "Dễ kiểm thử, gỡ lỗi và làm phẳng `if` lồng nhau nhờ `return` sớm (Early Return / Unit Testing).",
          "points": 1.5,
          "keywords": [
            "kiểm thử",
            "test",
            "gỡ lỗi",
            "debug",
            "return",
            "cô lập",
            "độc lập"
          ]
        }
      ],
      "modelAnswer": "1. **Trừu tượng hóa & Dễ đọc (Abstraction & Readability)**: Gom các cụm điều kiện `if-elif-else` dài vào một hàm riêng có tên mô tả rõ mục đích (như `calculate_tax()`, `whattowear()`), giúp chương trình chính ngắn gọn và rõ cấu trúc.\n2. **Tái sử dụng (Reusability)**: Tránh phải copy-paste cùng một logic rẽ nhánh ở nhiều vị trí; khi quy tắc thay đổi chỉ cần sửa tại 1 hàm duy nhất.\n3. **Đơn giản hóa luồng & Dễ kiểm thử (Early Return & Testability)**: Trong hàm có thể dùng `return` thoát sớm để giảm độ sâu của `if` lồng nhau, đồng thời dễ dàng viết các lệnh `assert` kiểm thử độc lập từng hàm."
    },
    {
      "id": 16,
      "sectionId": 2,
      "type": "essay",
      "marks": 5,
      "title": "Ý nghĩa của Full Code Coverage đối với câu lệnh điều kiện",
      "prompt": "Một bộ ca kiểm thử đạt được **\"độ bao phủ mã nguồn toàn phần\" (full code coverage)** có ý nghĩa cụ thể là gì trong ngữ cảnh các câu lệnh điều kiện?",
      "originalEn": "What does it mean for a set of test cases to achieve \"full code coverage\" specifically in the context of conditional statements?",
      "code": null,
      "rubric": [
        {
          "label": "Định nghĩa chính xác: mọi dòng mã và mọi nhánh điều kiện (`if`, từng `elif`, `else` và cả trường hợp điều kiện sai khi không có `else`) đều được chạy ít nhất 1 lần.",
          "points": 3,
          "keywords": [
            "mọi dòng",
            "mọi nhánh",
            "tất cả",
            "ít nhất một lần",
            "ít nhất 1 lần",
            "if",
            "elif",
            "else",
            "thực thi"
          ]
        },
        {
          "label": "Nêu mục đích thực tiễn: phát hiện lỗi ẩn (RuntimeError, NameError, lỗi công thức) nằm trong các nhánh ít xảy ra mà nếu không chạy tới Python sẽ không báo lỗi.",
          "points": 2,
          "keywords": [
            "lỗi",
            "bug",
            "phát hiện",
            "ẩn",
            "runtime",
            "kiểm tra",
            "bỏ sót"
          ]
        }
      ],
      "modelAnswer": "Trong ngữ cảnh câu lệnh điều kiện, đạt **Full Code Coverage** có nghĩa là bộ test cases được thiết kế đủ đa dạng sao cho khi chạy toàn bộ bộ test, **mọi dòng lệnh** và **mọi nhánh rẽ** (`if`, tất cả các nhánh `elif`, nhánh `else`, cũng như trường hợp bỏ qua khối `if` khi không có `else`) đều được thực thi **ít nhất một lần**.\nÝ nghĩa: Vì Python là ngôn ngữ thông dịch chỉ phát hiện nhiều lỗi (như `NameError`, `ZeroDivisionError`, `TypeError` hoặc sai công thức) khi dòng lệnh đó thực sự chạy, bao phủ toàn bộ các nhánh giúp đảm bảo không có lỗi ẩn nằm trong các trường hợp biên hiếm gặp."
    },
    {
      "id": 17,
      "sectionId": 3,
      "type": "essay",
      "marks": 10,
      "title": "Đánh giá tầm quan trọng của việc phân biệt Cấu trúc chương trình và Luồng thực thi khi gỡ lỗi Nested If",
      "prompt": "Phân tích và đánh giá sâu sắc tầm quan trọng của việc hiểu rõ sự khác biệt giữa **cấu trúc chương trình (program structure)** và **luồng thực thi (program flow)** khi gỡ lỗi các đoạn mã phức tạp có chứa nhiều câu lệnh `if` lồng nhau.",
      "originalEn": "Critically evaluate the importance of understanding the difference between program structure and program flow when debugging complex code with nested if statements.",
      "code": null,
      "rubric": [
        {
          "label": "Làm rõ sự đối lập giữa cấu trúc tĩnh (vị trí dòng mã, mức thụt lề 2 chiều trong file) và luồng thực thi động (con đường nhảy có chọn lọc phụ thuộc giá trị biến lúc chạy).",
          "points": 3,
          "keywords": [
            "tĩnh",
            "động",
            "thụt lề",
            "thứ tự",
            "tổ chức",
            "chạy",
            "nhảy",
            "structure",
            "flow"
          ]
        },
        {
          "label": "Phân tích các lỗi điển hình khi nhầm lẫn trong `nested if`: thụt lề sai làm `else` gắn nhầm `if`, lầm tưởng code chạy tuần tự hết mọi dòng, hoặc biến chỉ được gán ở 1 nhánh gây `UnboundLocalError`/`NameError`.",
          "points": 4,
          "keywords": [
            "lồng nhau",
            "nested",
            "else",
            "biến",
            "khởi tạo",
            "nameerror",
            "unboundlocalerror",
            "bỏ qua",
            "sai nhánh"
          ]
        },
        {
          "label": "Đề xuất cách vận dụng vào gỡ lỗi: không chỉ đọc mắt theo cấu trúc văn bản mà phải lần vết luồng thực thi thực tế (trace/watch print, bảng trace biến theo từng kịch bản đầu vào).",
          "points": 3,
          "keywords": [
            "trace",
            "watch",
            "print",
            "gỡ lỗi",
            "debug",
            "đầu vào",
            "test",
            "kiểm chứng"
          ]
        }
      ],
      "modelAnswer": "1. **Bản chất khác biệt giữa Tĩnh và Động**:\n   • *Cấu trúc chương trình* là cách bố trí văn bản tĩnh từ dòng 1 đến dòng cuối cùng và phân cấp khối bằng thụt lề (indentation).\n   • *Luồng thực thi* là lộ trình động mà Python thực sự đi qua trong một lần chạy cụ thể; trong `nested if`, phần lớn dòng mã bị nhảy qua và chỉ một đường nhánh duy nhất được kích hoạt.\n\n2. **Tại sao nhầm lẫn hai khái niệm này gây khó khăn lớn khi debug `nested if`**:\n   • *Lỗi gắn nhầm nhánh do thụt lề*: Trong Python, thụt lề quyết định cấu trúc và trực tiếp điều khiển luồng chạy. Thụt lề lệch 1 cấp làm `else` hoặc câu lệnh hậu xử lý gắn nhầm vào `if` trong thay vì `if` ngoài.\n   • *Lỗi biến chưa khởi tạo*: Nhìn mặt chữ thấy dòng `result = ...` nằm phía trên dòng `return result`, lập trình viên dễ tưởng `result` đã tồn tại; nhưng nếu luồng thực thi đi theo nhánh `else` không có phép gán đó, chương trình sẽ văng `UnboundLocalError`.\n   • *Nhánh mã chết (Unreachable branch)*: Điều kiện ngoài bao hàm hoặc mâu thuẫn với điều kiện trong khiến khối lệnh nhìn hợp lệ về cấu trúc nhưng không bao giờ chạy được trong thực tế.\n\n3. **Ứng dụng khi gỡ lỗi**:\n   • Lập trình viên giỏi không đọc lướt từ trên xuống mà phải đối chiếu cấu trúc thụt lề với luồng chạy động bằng cách đặt **trace print** ở từng nhánh lồng nhau, **watch print** cho các biến điều kiện, và kiểm thử đủ các tổ hợp đầu vào."
    },
    {
      "id": 18,
      "sectionId": 3,
      "type": "essay",
      "marks": 10,
      "title": "Thiết kế chiến lược kiểm thử Full Coverage kèm bộ dữ liệu đầu vào mẫu",
      "prompt": "Thiết kế chiến lược kiểm thử kèm theo **các ví dụ dữ liệu đầu vào cụ thể** để đạt độ bao phủ toàn phần (full coverage) cho đoạn mã dưới đây. Giải thích rõ lý do bạn chọn từng ca kiểm thử:",
      "originalEn": "Design a testing strategy with input examples to achieve full coverage for the following code. Justify your choices:",
      "code": "def shipping_fee(weight, express):\n    if weight <= 0:\n        return -1\n    elif weight <= 2:\n        if express:\n            return 30\n        else:\n            return 15\n    else:\n        if express:\n            return 50\n        else:\n            return 25",
      "rubric": [
        {
          "label": "Phân tích cây điều kiện và chỉ ra đầy đủ 5 đường đi (5 nhánh thực thi độc lập) cần bao phủ.",
          "points": 3.5,
          "keywords": [
            "5",
            "năm",
            "nhánh",
            "đường",
            "branch",
            "path"
          ]
        },
        {
          "label": "Đưa ra đủ tối thiểu 5 bộ input `(weight, express)` cụ thể kèm giá trị trả về kỳ vọng chính xác (`-1, 30, 15, 50, 25`).",
          "points": 3.5,
          "keywords": [
            "-1",
            "30",
            "15",
            "50",
            "25",
            "true",
            "false"
          ]
        },
        {
          "label": "Kết hợp phân tích giá trị biên (Boundary Testing tại `weight = 0` và `weight = 2`) và giải thích lý do chọn từng test case.",
          "points": 3,
          "keywords": [
            "biên",
            "boundary",
            "0",
            "2",
            "giải thích",
            "assert",
            "<="
          ]
        }
      ],
      "modelAnswer": "1. **Phân tích cấu trúc nhánh**:\n   Hàm `shipping_fee(weight, express)` có 3 nhánh ở tầng ngoài (`weight <= 0`, `0 < weight <= 2`, `weight > 2`), trong đó nhánh 2 và nhánh 3 mỗi nhánh lại chia thành 2 nhánh con theo biến Boolean `express`. Tổng cộng có **5 nhánh thực thi độc lập**.\n\n2. **Thiết kế bộ Test Cases đạt Full Coverage kết hợp Kiểm thử biên (Boundary Values)**:\n   • **TC1 — Đầu vào không hợp lệ / Biên 0**: `shipping_fee(0, False) == -1` (và `shipping_fee(-3, True) == -1`)\n     → *Lý do*: Kích hoạt nhánh `if weight <= 0:` và kiểm tra đúng dấu `=` tại biên `0`.\n   • **TC2 — Gói nhẹ + Giao nhanh (Biên 2 kg)**: `shipping_fee(2, True) == 30`\n     → *Lý do*: Kích hoạt `elif weight <= 2:` kèm nhánh con `if express:`, đồng thời xác nhận biên `weight = 2` vẫn tính mức nhẹ.\n   • **TC3 — Gói nhẹ + Giao thường**: `shipping_fee(1.5, False) == 15`\n     → *Lý do*: Kích hoạt `elif weight <= 2:` kèm nhánh con `else:`.\n   • **TC4 — Gói nặng + Giao nhanh (Sát trên biên 2)**: `shipping_fee(2.1, True) == 50`\n     → *Lý do*: Kích hoạt `else:` ngoài (`weight > 2`) kèm nhánh con `if express:`.\n   • **TC5 — Gói nặng + Giao thường**: `shipping_fee(5, False) == 25`\n     → *Lý do*: Kích hoạt `else:` ngoài kèm nhánh con `else:` cuối cùng.\n\n3. **Cài đặt tự động hóa**: Dùng 5 lệnh `assert shipping_fee(...) == ...` để xác minh tự động 100% dòng lệnh và các ngưỡng biên."
    },
    {
      "id": 19,
      "sectionId": 3,
      "type": "essay",
      "marks": 10,
      "title": "Đánh giá việc dùng Hàm có giá trị trả về (Return Values) để đơn giản hóa logic và gỡ lỗi",
      "prompt": "Đánh giá cách tận dụng **các hàm trả về giá trị (functions that return values)** để đơn giản hóa logic ra quyết định phức tạp và nâng cao hiệu quả gỡ lỗi so với việc viết các câu lệnh điều kiện trực tiếp nối dài (inline conditional statements).",
      "originalEn": "Evaluate how functions that return values can be utilized to simplify complex decision logic and improve debugging compared to inline conditional statements.",
      "code": null,
      "rubric": [
        {
          "label": "Phân tích kỹ thuật Early Return / Guard Clauses: dùng `return` thoát ngay khi có kết quả giúp làm phẳng `nested if`, bỏ bớt `else` dư thừa và tránh lỗi biến tạm chưa gán.",
          "points": 3.5,
          "keywords": [
            "return",
            "thoát sớm",
            "early return",
            "guard",
            "phẳng",
            "lồng nhau",
            "biến tạm"
          ]
        },
        {
          "label": "Phân tích tính Phân rã & Trừu tượng hóa (Decomposition): tách điều kiện phức tạp thành các hàm con trả về `bool` hoặc giá trị trung gian dễ đọc hơn đoạn code inline khổng lồ.",
          "points": 3,
          "keywords": [
            "tách",
            "chia nhỏ",
            "hàm con",
            "decomposition",
            "dễ đọc",
            "inline",
            "phức tạp"
          ]
        },
        {
          "label": "Đánh giá lợi ích vượt trội khi Kiểm thử & Gỡ lỗi: cô lập phạm vi biến cục bộ (không làm bẩn biến toàn cục) và kiểm thử đơn vị trực tiếp bằng `assert f(x) == y`.",
          "points": 3.5,
          "keywords": [
            "assert",
            "unit test",
            "kiểm thử",
            "gỡ lỗi",
            "debug",
            "cô lập",
            "cục bộ",
            "local"
          ]
        }
      ],
      "modelAnswer": "1. **Làm phẳng logic lồng nhau nhờ `return` sớm (Early Return / Guard Clauses)**:\n   • Với *inline conditionals*, lập trình viên phải dùng biến tạm `result` xuyên suốt nhiều tầng `if-elif-else` lồng sâu, rất dễ quên khởi tạo ở một nhánh hoặc bị nhánh sau vô tình ghi đè.\n   • Khi đưa vào hàm, lệnh `return` lập tức trả kết quả và kết thúc hàm ngay tại nhánh thỏa mãn, giúp xử lý gọn các trường hợp đặc biệt ở đầu hàm (guard clauses) và giảm mạnh độ sâu thụt lề.\n\n2. **Phân rã bài toán thành các hàm con tự mô tả (Decomposition)**:\n   • Thay vì viết biểu thức boolean khổng lồ nối hàng loạt `and/or/not` trực tiếp trong luồng chính, ta tách thành các hàm trả về `bool` (ví dụ `is_vip_customer(user)`, `has_valid_coupon(code)`), giúp mã nguồn đọc tự nhiên như ngôn ngữ đời thường.\n\n3. **Tăng tốc Gỡ lỗi và Kiểm thử tự động (Isolation & Unit Testing)**:\n   • *Cô lập phạm vi*: Các biến tính toán trung gian được giữ cục bộ trong hàm, không rò rỉ hay xung đột với phần còn lại của chương trình.\n   • *Kiểm thử tức thì*: Với code inline, muốn test phải chạy lại cả chương trình và nhập `input()` thủ công; còn với hàm trả về giá trị, ta có thể gọi trực tiếp `assert calc_price(100, True) == 80` cho hàng chục trường hợp biên chỉ trong một phần nghìn giây, khoanh vùng chính xác hàm nào đang tính sai."
    },
    {
      "id": 20,
      "sectionId": 3,
      "type": "essay",
      "marks": 10,
      "title": "Đề xuất phương pháp kết hợp Trace Print và Watch Print khi gỡ lỗi hàm có Nested If",
      "prompt": "Đề xuất một phương pháp bài bản để sử dụng hiệu quả các câu lệnh `print` dạng **\"in vết\" (trace)** và **\"theo dõi biến\" (watch)** khi gỡ lỗi một hàm chứa các câu lệnh `if` lồng nhau. Trình bày rõ **cách chọn vị trí đặt lệnh `print`** và **thông tin cụ thể cần hiển thị** (kèm ví dụ minh họa).",
      "originalEn": "Propose a method to use \"trace\" and \"watch\" print statements effectively when debugging a function with nested if statements. Include how you would position these prints and what information they should convey.",
      "code": null,
      "rubric": [
        {
          "label": "Chiến lược đặt vị trí Watch print: đặt ngay đầu hàm (in tham số đầu vào), trước/sau nơi biến bị biến đổi và ngay trước `return` (in giá trị đầu ra).",
          "points": 3.5,
          "keywords": [
            "đầu hàm",
            "tham số",
            "trước return",
            "đầu ra",
            "watch",
            "giá trị",
            "biến"
          ]
        },
        {
          "label": "Chiến lược đặt vị trí Trace print: đặt ở dòng đầu tiên của từng nhánh `if`, `elif`, `else` cả tầng ngoài lẫn tầng trong (có đánh nhãn/thụt lề phân biệt tầng).",
          "points": 3.5,
          "keywords": [
            "nhánh",
            "tầng",
            "trong",
            "ngoài",
            "trace",
            "if",
            "else",
            "nhãn"
          ]
        },
        {
          "label": "Quy chuẩn nội dung hiển thị rõ ràng (nhãn `[TRACE]`/`[WATCH]`, tên biến kèm kiểu/giá trị như `f'{x=}'`) + ví dụ minh họa và bước xóa/tắt `print` sau khi sửa xong lỗi.",
          "points": 3,
          "keywords": [
            "ví dụ",
            "def ",
            "print(",
            "xóa",
            "dọn",
            "nhãn",
            "f\"",
            "f'"
          ]
        }
      ],
      "modelAnswer": "**Phương pháp 4 bước kết hợp Trace & Watch Print hiệu quả:**\n\n1. **Bước 1 — Watch tại cửa vào của hàm (Entry Watch)**:\n   • *Vị trí*: Dòng đầu tiên bên trong hàm.\n   • *Thông tin*: Tên hàm và toàn bộ tên + giá trị + kiểu dữ liệu của các tham số truyền vào (ví dụ: `print(f\"[WATCH-IN] calc(x={x!r}, flag={flag!r})\")`) để chắc chắn dữ liệu đầu vào không bị truyền sai kiểu (như `'5'` thay vì `5`).\n\n2. **Bước 2 — Trace phân cấp tại từng nhánh điều kiện (Hierarchical Branch Trace)**:\n   • *Vị trí*: Dòng đầu tiên bên trong mỗi khối `if / elif / else` ở tầng ngoài và các khối `if / else` tầng trong.\n   • *Thông tin*: Mã định danh nhánh và thụt lề tương ứng cấp độ lồng (ví dụ: `print(\"  [TRACE] Tầng 1: x > 0 đúng\")`, `print(\"    [TRACE] Tầng 2: vào nhánh else (flag False)\")`) để nhìn thấy ngay lộ trình rẽ nhánh trên màn hình console.\n\n3. **Bước 3 — Watch tại các phép cập nhật biến và trước `return` (State & Exit Watch)**:\n   • *Vị trí*: Ngay sau khi cập nhật biến quan trọng và ngay trước lệnh `return`.\n   • *Thông tin*: Giá trị biến sau khi đổi và kết quả chuẩn bị trả về (`print(f\"[WATCH-OUT] trả về result={result}\")`).\n\n4. **Bước 4 — Ví dụ minh họa & Dọn dẹp sau gỡ lỗi**:\n```python\ndef check_discount(price, is_member):\n    print(f\"[WATCH-IN] {price=}, {is_member=}\")\n    if price >= 100:\n        print(\"  [TRACE] Nhánh price >= 100\")\n        if is_member:\n            print(\"    [TRACE] Nhánh is_member=True\")\n            disc = 0.2\n        else:\n            print(\"    [TRACE] Nhánh is_member=False\")\n            disc = 0.1\n    else:\n        print(\"  [TRACE] Nhánh price < 100\")\n        disc = 0.0\n    print(f\"[WATCH-OUT] {disc=}\")\n    return price * (1 - disc)\n```\nSau khi tìm ra nhánh/biến gây sai và kiểm chứng lại bằng `assert`, **xóa hoặc comment toàn bộ các lệnh `print` gỡ lỗi** để giữ mã nguồn sạch sẽ."
    }
  ]
};
