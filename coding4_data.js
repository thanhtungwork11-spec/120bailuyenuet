// Bộ 30 bài tập Luyện Viết Code — Bài 4: Lập Trình Hướng Đối Tượng (OOP & Kế thừa - Đa hình)
window.CODING4_PROBLEMS = [
  {
    "id": 1,
    "code": "OOP01",
    "topic": "Lớp & Đối tượng cơ bản",
    "difficulty": "Dễ",
    "title": "[OOP]. Bài 1. Lớp phân số",
    "description": "Viết chương trình khai báo lớp Phân số gồm hai thuộc tính private là tử số và mẫu số. Sau đó thực hiện nhập vào một phân số và in ra phân số đó ở dạng tối giản.",
    "inputFormat": "Một dòng duy nhất chứa hai số nguyên dương lần lượt là tử số và mẫu số.",
    "outputFormat": "Ghi ra phân số tối giản dưới dạng `tử/mẫu`.",
    "examplesInline": [
      "Đầu vào: 334 37 → Đầu ra: 334/37",
      "Đầu vào: 312 945 → Đầu ra: 104/315"
    ],
    "constraints": [
      "Các giá trị đều nguyên dương và không quá 18 chữ số."
    ],
    "note": "Trong Python có thể khai báo thuộc tính private bằng tiền tố `__` (ví dụ `self.__tu`, `self.__mau`) và dùng `math.gcd()` để rút gọn nhanh với số lớn tới 18 chữ số.",
    "hints": [
      "Tạo lớp `PhanSo` với hàm khởi tạo `__init__(self, tu, mau)` lưu hai thuộc tính private `self.__tu`, `self.__mau`.",
      "Viết phương thức `toi_gian(self)` tìm ước chung lớn nhất `g = math.gcd(self.__tu, self.__mau)` rồi chia cả tử và mẫu cho `g` bằng `//`.",
      "Cài đặt phương thức `__str__(self)` trả về `f'{self.__tu}/{self.__mau}'`."
    ],
    "starterPython": "import sys\n\n# Viết code hướng đối tượng (class) của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "import math\n\n\nclass PhanSo:\n    def __init__(self, tu: int, mau: int):\n        self.__tu = tu\n        self.__mau = mau\n\n    def toi_gian(self):\n        g = math.gcd(self.__tu, self.__mau)\n        self.__tu //= g\n        self.__mau //= g\n\n    def __str__(self) -> str:\n        return f\"{self.__tu}/{self.__mau}\"\n\n\nif __name__ == \"__main__\":\n    tu, mau = map(int, input().split())\n    ps = PhanSo(tu, mau)\n    ps.toi_gian()\n    print(ps)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "334 37",
        "expectedOutput": "334/37",
        "explanation": "gcd(334, 37) = 1 nên phân số giữ nguyên là 334/37."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "312 945",
        "expectedOutput": "104/315",
        "explanation": "gcd(312, 945) = 3 nên chia cả tử và mẫu cho 3 được 104/315."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "100 25",
        "expectedOutput": "4/1"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "100000000000000000 250000000000000000",
        "expectedOutput": "2/5"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "999999999999999999 333333333333333333",
        "expectedOutput": "3/1"
      },
      {
        "id": 6,
        "isSample": false,
        "input": "17 17",
        "expectedOutput": "1/1"
      },
      {
        "id": 7,
        "isSample": false,
        "input": "123456789012345678 987654321098765432",
        "expectedOutput": "61728394506172839/493827160549382716"
      }
    ]
  },
  {
    "id": 2,
    "code": "OOP02",
    "topic": "Lớp & Đối tượng cơ bản",
    "difficulty": "Dễ",
    "title": "[OOP]. Bài 2. Lớp sinh viên",
    "description": "Viết chương trình khai báo lớp Thí Sinh gồm các thông tin: Họ tên, Ngày sinh, Điểm môn 1, Điểm môn 2, Điểm môn 3 và Tổng điểm. Đọc thông tin 1 thí sinh từ bàn phím và in ra màn hình 3 thông tin: Họ tên, Ngày sinh, Tổng điểm.",
    "inputFormat": "Gồm 5 dòng lần lượt, mỗi dòng ghi 1 thông tin: Họ tên, Ngày sinh, Điểm môn 1, Điểm môn 2, Điểm môn 3.",
    "outputFormat": "Ghi ra Họ tên, Ngày sinh và Tổng điểm. Mỗi thông tin cách nhau một khoảng trống. Tổng điểm được ghi ra với 1 chữ số sau dấu phẩy.",
    "examplesInline": [
      "Hoang Dinh Nam | 28/09/2000 | 6.1, 6.9, 6.4 → Hoang Dinh Nam 28/09/2000 19.4"
    ],
    "constraints": [
      "Các giá trị điểm là số thực (float).",
      "Họ tên không quá 50 chữ cái.",
      "Ngày sinh viết đúng chuẩn dd/mm/yyyy."
    ],
    "note": "Sử dụng định dạng `f'{tong:.1f}'` để in tổng điểm với đúng 1 chữ số sau dấu phẩy.",
    "hints": [
      "Khai báo lớp `ThiSinh` nhận 5 tham số `ho_ten`, `ngay_sinh`, `d1`, `d2`, `d3`.",
      "Tính `self.tong = d1 + d2 + d3` ngay trong `__init__` hoặc trong một phương thức riêng.",
      "Định nghĩa `__str__` trả về `f'{self.ho_ten} {self.ngay_sinh} {self.tong:.1f}'`."
    ],
    "starterPython": "import sys\n\n# Viết code hướng đối tượng (class) của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "class ThiSinh:\n    def __init__(self, ho_ten: str, ngay_sinh: str, d1: float, d2: float, d3: float):\n        self.ho_ten = ho_ten\n        self.ngay_sinh = ngay_sinh\n        self.d1 = d1\n        self.d2 = d2\n        self.d3 = d3\n        self.tong = d1 + d2 + d3\n\n    def __str__(self) -> str:\n        return f\"{self.ho_ten} {self.ngay_sinh} {self.tong:.1f}\"\n\n\nif __name__ == \"__main__\":\n    ho_ten = input().strip()\n    ngay_sinh = input().strip()\n    d1 = float(input().strip())\n    d2 = float(input().strip())\n    d3 = float(input().strip())\n    ts = ThiSinh(ho_ten, ngay_sinh, d1, d2, d3)\n    print(ts)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "Hoang Dinh Nam\n28/09/2000\n6.1\n6.9\n6.4",
        "expectedOutput": "Hoang Dinh Nam 28/09/2000 19.4",
        "explanation": "Tổng điểm = 6.1 + 6.9 + 6.4 = 19.4."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "Nguyen Van An\n01/01/2004\n10\n9.5\n8.5",
        "expectedOutput": "Nguyen Van An 01/01/2004 28.0"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "Tran Thi Binh\n15/08/2003\n0.0\n0.0\n0.0",
        "expectedOutput": "Tran Thi Binh 15/08/2003 0.0"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "Le Hoang Minh\n30/12/2002\n7.25\n8.25\n9.0",
        "expectedOutput": "Le Hoang Minh 30/12/2002 24.5"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "Pham Gia Huy\n09/05/2005\n4.5\n5.5\n6.0",
        "expectedOutput": "Pham Gia Huy 09/05/2005 16.0"
      }
    ]
  },
  {
    "id": 3,
    "code": "OOP03",
    "topic": "Lớp & Đối tượng cơ bản",
    "difficulty": "Dễ",
    "title": "[OOP]. Bài 3. Lớp Sinh Viên",
    "description": "Viết chương trình khai báo lớp Sinh Viên gồm các thông tin: Mã SV, Họ tên, Lớp, Ngày sinh và Điểm GPA (dạng số thực float). Hàm khởi tạo không có tham số, gán các giá trị thuộc tính ở trạng thái mặc định (xâu ký tự rỗng, giá trị số bằng 0). Đọc thông tin 1 sinh viên từ bàn phím (không có mã sinh viên) và in ra màn hình. Trong đó Mã SV được gán là SV001. Ngày sinh được chuẩn hóa về dạng dd/mm/yyyy.",
    "inputFormat": "Gồm 4 dòng:\n1. Họ tên không quá 30 chữ cái.\n2. Lớp là một chuỗi không có dấu cách.\n3. Ngày sinh có đủ 3 phần ngày tháng năm nhưng có thể chưa đúng chuẩn dd/mm/yyyy.\n4. Điểm GPA đảm bảo trong thang điểm 4 với nhiều nhất 2 số sau dấu phẩy.",
    "outputFormat": "Ghi thông tin sinh viên trên 1 dòng, mỗi thông tin cách nhau 1 khoảng trống, GPA lấy 1 chữ số sau dấu phẩy.",
    "examplesInline": [
      "Nguyen Van Nam | CNTT1 | 16/8/2001 | 2.8 → SV001 Nguyen Van Nam CNTT1 16/08/2001 2.8"
    ],
    "constraints": [
      "Họ tên không quá 30 chữ cái; 0 ≤ GPA ≤ 4."
    ],
    "note": "Chú ý bài này yêu cầu in GPA với đúng **1 chữ số** sau dấu phẩy (`:.1f`) và chuẩn hóa ngày sinh về dạng `dd/mm/yyyy` (thêm số 0 ở đầu nếu ngày hoặc tháng chỉ có 1 chữ số).",
    "hints": [
      "Hàm khởi tạo `__init__(self)` gán mặc định `ma = ''`, `ho_ten = ''`, `lop = ''`, `ngay_sinh = ''`, `gpa = 0.0`.",
      "Tách ngày sinh bằng `split('/')`, sau đó chuẩn hóa thành `f'{int(d):02d}/{int(m):02d}/{int(y):04d}'`.",
      "In ra đúng thứ tự: `SV001`, họ tên, lớp, ngày sinh chuẩn hóa và `f'{self.gpa:.1f}'`."
    ],
    "starterPython": "import sys\n\n# Viết code hướng đối tượng (class) của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "class SinhVien:\n    def __init__(self):\n        self.ma = \"\"\n        self.ho_ten = \"\"\n        self.lop = \"\"\n        self.ngay_sinh = \"\"\n        self.gpa = 0.0\n\n    def nhap(self):\n        self.ma = \"SV001\"\n        self.ho_ten = input().strip()\n        self.lop = input().strip()\n        d, m, y = input().strip().split(\"/\")\n        self.ngay_sinh = f\"{int(d):02d}/{int(m):02d}/{int(y):04d}\"\n        self.gpa = float(input().strip())\n\n    def __str__(self) -> str:\n        return f\"{self.ma} {self.ho_ten} {self.lop} {self.ngay_sinh} {self.gpa:.1f}\"\n\n\nif __name__ == \"__main__\":\n    sv = SinhVien()\n    sv.nhap()\n    print(sv)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "Nguyen Van Nam\nCNTT1\n16/8/2001\n2.8",
        "expectedOutput": "SV001 Nguyen Van Nam CNTT1 16/08/2001 2.8",
        "explanation": "Gán mã SV001, chuẩn hóa 16/8/2001 thành 16/08/2001 và in GPA 1 chữ số thập phân."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "Tran Minh Quan\nK68CA\n5/3/2005\n3.64",
        "expectedOutput": "SV001 Tran Minh Quan K68CA 05/03/2005 3.6"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "Le Thi Lan\nDTVT2\n09/11/2004\n4",
        "expectedOutput": "SV001 Le Thi Lan DTVT2 09/11/2004 4.0"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "Pham Duc Anh\nHTTT1\n1/1/2000\n2.0",
        "expectedOutput": "SV001 Pham Duc Anh HTTT1 01/01/2000 2.0"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "Bui Thu Ha\nKHMT3\n28/2/2003\n3.96",
        "expectedOutput": "SV001 Bui Thu Ha KHMT3 28/02/2003 4.0"
      }
    ]
  },
  {
    "id": 4,
    "code": "OOP04",
    "topic": "Lớp & Đối tượng cơ bản",
    "difficulty": "Dễ",
    "title": "[OOP]. Bài 4. Lớp nhân viên",
    "description": "Một nhân viên làm việc trong công ty được lưu lại các thông tin sau:\n1. Mã nhân viên: được gán giá trị là 00001\n2. Họ tên: Xâu ký tự không quá 50 chữ cái.\n3. Giới tính: Nam hoặc Nu.\n4. Ngày sinh: đúng theo chuẩn dd/mm/yyyy.\n5. Địa chỉ: Xâu ký tự không quá 100 chữ cái.\n6. Mã số thuế: Dãy số có đúng 10 chữ số.\n7. Ngày ký hợp đồng: đúng theo chuẩn dd/mm/yyyy.\nViết chương trình nhập một nhân viên (không nhập mã) và in ra màn hình thông tin của nhân viên đó.",
    "inputFormat": "Gồm 6 dòng lần lượt ghi các thông tin theo thứ tự đã ghi trong đề bài (không có mã nhân viên): Họ tên, Giới tính, Ngày sinh, Địa chỉ, Mã số thuế, Ngày ký hợp đồng.",
    "outputFormat": "Ghi ra đầy đủ thông tin nhân viên trên một dòng, các thông tin cách nhau đúng một khoảng trống.",
    "examplesInline": [
      "Nguyen Thi Nhung | Nu | 28/09/1999 | Ha Nam | 8850288467 | 13/07/2021 → 00001 Nguyen Thi Nhung Nu 28/09/1999 Ha Nam 8850288467 13/07/2021"
    ],
    "constraints": [
      "Họ tên ≤ 50 ký tự; Địa chỉ ≤ 100 ký tự; Mã số thuế gồm đúng 10 chữ số."
    ],
    "note": "Lưu mã số thuế dưới dạng chuỗi (`str`) để tránh mất số 0 ở đầu nếu có.",
    "hints": [
      "Xây dựng lớp `NhanVien` chứa 7 thuộc tính (mã mặc định `'00001'`).",
      "Đọc lần lượt 6 dòng bằng `input().strip()`.",
      "Cài đặt `__str__` nối 7 thuộc tính bằng dấu cách."
    ],
    "starterPython": "import sys\n\n# Viết code hướng đối tượng (class) của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "class NhanVien:\n    def __init__(self, ho_ten: str, gioi_tinh: str, ngay_sinh: str, dia_chi: str, mst: str, ngay_ky: str):\n        self.ma = \"00001\"\n        self.ho_ten = ho_ten\n        self.gioi_tinh = gioi_tinh\n        self.ngay_sinh = ngay_sinh\n        self.dia_chi = dia_chi\n        self.mst = mst\n        self.ngay_ky = ngay_ky\n\n    def __str__(self) -> str:\n        return f\"{self.ma} {self.ho_ten} {self.gioi_tinh} {self.ngay_sinh} {self.dia_chi} {self.mst} {self.ngay_ky}\"\n\n\nif __name__ == \"__main__\":\n    nv = NhanVien(\n        input().strip(),\n        input().strip(),\n        input().strip(),\n        input().strip(),\n        input().strip(),\n        input().strip(),\n    )\n    print(nv)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "Nguyen Thi Nhung\nNu\n28/09/1999\nHa Nam\n8850288467\n13/07/2021",
        "expectedOutput": "00001 Nguyen Thi Nhung Nu 28/09/1999 Ha Nam 8850288467 13/07/2021",
        "explanation": "Gán mã 00001 ở đầu và nối 6 trường còn lại cách nhau bởi 1 khoảng trống."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "Tran Van Hung\nNam\n01/02/1995\nCau Giay - Ha Noi\n0123456789\n05/06/2020",
        "expectedOutput": "00001 Tran Van Hung Nam 01/02/1995 Cau Giay - Ha Noi 0123456789 05/06/2020"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "Le Minh Anh\nNu\n14/08/2001\nHai Phong\n9876543210\n19/11/2023",
        "expectedOutput": "00001 Le Minh Anh Nu 14/08/2001 Hai Phong 9876543210 19/11/2023"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "Do Quoc Bao\nNam\n31/12/1990\nDa Nang\n0001122334\n01/01/2018",
        "expectedOutput": "00001 Do Quoc Bao Nam 31/12/1990 Da Nang 0001122334 01/01/2018"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "Vu Hoang Linh\nNu\n20/03/1998\nNam Dinh\n5566778899\n22/09/2022",
        "expectedOutput": "00001 Vu Hoang Linh Nu 20/03/1998 Nam Dinh 5566778899 22/09/2022"
      }
    ]
  },
  {
    "id": 5,
    "code": "OOP05",
    "topic": "Lớp & Đối tượng cơ bản",
    "difficulty": "Dễ",
    "title": "[OOP]. Bài 5. Lớp Nhân Viên 2",
    "description": "Một nhân viên làm việc trong công ty được lưu lại các thông tin gồm: Mã nhân viên (gán là 00001), Họ tên, Giới tính (Nam hoặc Nu), Ngày sinh (có thể chưa chuẩn dd/mm/yyyy), Địa chỉ, Mã số thuế (10 chữ số) và Ngày ký hợp đồng (có thể chưa chuẩn dd/mm/yyyy). Viết chương trình nhập một nhân viên (không nhập mã), chuẩn hóa tên nhân viên về dạng viết hoa chữ cái đầu của từng từ, chuẩn hóa ngày sinh và ngày ký hợp đồng về dạng dd/mm/yyyy rồi in ra màn hình.",
    "inputFormat": "Gồm 6 dòng lần lượt ghi: Họ tên, Giới tính, Ngày sinh, Địa chỉ, Mã số thuế, Ngày ký hợp đồng.",
    "outputFormat": "Ghi ra đầy đủ thông tin nhân viên trên một dòng, các thông tin cách nhau đúng một khoảng trống.",
    "examplesInline": [
      "Hoang Dinh NAM | Nam | 9/9/1998 | Bac Ninh | 8743766435 | 10/2/2021 → 00001 Hoang Dinh Nam Nam 09/09/1998 Bac Ninh 8743766435 10/02/2021"
    ],
    "constraints": [
      "Họ tên ≤ 50 chữ cái; Địa chỉ ≤ 100 chữ cái; Mã số thuế gồm 10 chữ số."
    ],
    "note": "Cần chuẩn hóa cả **Ngày sinh** lẫn **Ngày ký hợp đồng** về `dd/mm/yyyy`, và dùng `' '.join(w.capitalize() for w in ten.split())` để chuẩn hóa họ tên.",
    "hints": [
      "Viết hai hàm/phương thức phụ `chuan_hoa_ten(s)` và `chuan_hoa_ngay(s)`.",
      "Trong `chuan_hoa_ten`: tách từ bằng `s.split()`, gọi `word.capitalize()` cho mỗi từ rồi nối lại bằng `' '`.",
      "Trong `chuan_hoa_ngay`: tách theo `'/'` thành `d, m, y` rồi định dạng `f'{int(d):02d}/{int(m):02d}/{int(y):04d}'`."
    ],
    "starterPython": "import sys\n\n# Viết code hướng đối tượng (class) của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "class NhanVien:\n    def __init__(self, ho_ten: str, gioi_tinh: str, ngay_sinh: str, dia_chi: str, mst: str, ngay_ky: str):\n        self.ma = \"00001\"\n        self.ho_ten = self.chuan_hoa_ten(ho_ten)\n        self.gioi_tinh = gioi_tinh\n        self.ngay_sinh = self.chuan_hoa_ngay(ngay_sinh)\n        self.dia_chi = dia_chi\n        self.mst = mst\n        self.ngay_ky = self.chuan_hoa_ngay(ngay_ky)\n\n    @staticmethod\n    def chuan_hoa_ten(s: str) -> str:\n        return \" \".join(w.capitalize() for w in s.split())\n\n    @staticmethod\n    def chuan_hoa_ngay(s: str) -> str:\n        d, m, y = s.split(\"/\")\n        return f\"{int(d):02d}/{int(m):02d}/{int(y):04d}\"\n\n    def __str__(self) -> str:\n        return f\"{self.ma} {self.ho_ten} {self.gioi_tinh} {self.ngay_sinh} {self.dia_chi} {self.mst} {self.ngay_ky}\"\n\n\nif __name__ == \"__main__\":\n    nv = NhanVien(\n        input().strip(),\n        input().strip(),\n        input().strip(),\n        input().strip(),\n        input().strip(),\n        input().strip(),\n    )\n    print(nv)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "Hoang Dinh NAM\nNam\n9/9/1998\nBac Ninh\n8743766435\n10/2/2021",
        "expectedOutput": "00001 Hoang Dinh Nam Nam 09/09/1998 Bac Ninh 8743766435 10/02/2021",
        "explanation": "Chuẩn hóa Hoang Dinh NAM → Hoang Dinh Nam, 9/9/1998 → 09/09/1998, 10/2/2021 → 10/02/2021."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "  ngUYen   vAn   hUnG \nNam\n1/12/1995\nHa Noi\n0123456789\n5/6/2022",
        "expectedOutput": "00001 Nguyen Van Hung Nam 01/12/1995 Ha Noi 0123456789 05/06/2022"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "tRAN tHI   lAN\nNu\n20/3/2000\nThai Binh\n1122334455\n9/10/2023",
        "expectedOutput": "00001 Tran Thi Lan Nu 20/03/2000 Thai Binh 1122334455 09/10/2023"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "PHAM DUC MANH\nNam\n05/07/1992\nHai Duong\n9988776655\n1/1/2019",
        "expectedOutput": "00001 Pham Duc Manh Nam 05/07/1992 Hai Duong 9988776655 01/01/2019"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "le   ngoc   anh\nNu\n15/8/1997\nNghe An\n0012345678\n30/4/2021",
        "expectedOutput": "00001 Le Ngoc Anh Nu 15/08/1997 Nghe An 0012345678 30/04/2021"
      }
    ]
  },
  {
    "id": 6,
    "code": "OOP06",
    "topic": "Lớp & Đối tượng cơ bản",
    "difficulty": "Dễ",
    "title": "[OOP]. Bài 9. Thu nhập của giáo viên",
    "description": "Trường phổ thông XYZ tính lương giáo viên theo quy tắc sau: Mỗi giáo viên có mã ngạch gồm 4 ký tự trong đó 2 ký tự đầu là chức vụ (HT: Hiệu trưởng, HP: Hiệu phó, GV: Giáo viên thường), 2 ký tự số cuối cùng cho biết hệ số bậc lương (không quá 20). Phụ cấp quy định: HT = 2.000.000, HP = 900.000, GV = 500.000. Thu nhập được tính bằng lương cơ bản nhân với hệ số bậc lương cộng thêm phụ cấp. Hãy tính lương cho 1 giáo viên theo quy tắc trên.",
    "inputFormat": "Có 3 dòng lần lượt là: mã ngạch, họ tên và lương cơ bản.",
    "outputFormat": "Chỉ có một dòng ghi lần lượt các thông tin: mã ngạch, họ tên, bậc lương (số nguyên không có số 0 đứng đầu), thu nhập.",
    "examplesInline": [
      "HP05 | Nguyen Van Ha | 1748000 → HP05 Nguyen Van Ha 5 9640000"
    ],
    "constraints": [
      "Lương cơ bản là số nguyên dương không quá 10^7; bậc lương từ 1 đến 20."
    ],
    "note": "Bậc lương được lấy bằng `int(ma_ngach[2:])` (ví dụ `'05'` → `5`).",
    "hints": [
      "Tách chức vụ `cv = ma[:2]` và bậc lương `bac = int(ma[2:])`.",
      "Dùng dictionary ánh xạ phụ cấp: `{'HT': 2000000, 'HP': 900000, 'GV': 500000}`.",
      "Tính `thu_nhap = luong_cb * bac + phu_cap` và in `f'{ma} {ho_ten} {bac} {thu_nhap}'`."
    ],
    "starterPython": "import sys\n\n# Viết code hướng đối tượng (class) của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "class GiaoVien:\n    PHU_CAP = {\"HT\": 2000000, \"HP\": 900000, \"GV\": 500000}\n\n    def __init__(self, ma_ngach: str, ho_ten: str, luong_cb: int):\n        self.ma_ngach = ma_ngach\n        self.ho_ten = ho_ten\n        self.luong_cb = luong_cb\n\n    def bac_luong(self) -> int:\n        return int(self.ma_ngach[2:])\n\n    def thu_nhap(self) -> int:\n        cv = self.ma_ngach[:2]\n        return self.luong_cb * self.bac_luong() + self.PHU_CAP[cv]\n\n    def __str__(self) -> str:\n        return f\"{self.ma_ngach} {self.ho_ten} {self.bac_luong()} {self.thu_nhap()}\"\n\n\nif __name__ == \"__main__\":\n    gv = GiaoVien(input().strip(), input().strip(), int(input().strip()))\n    print(gv)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "HP05\nNguyen Van Ha\n1748000",
        "expectedOutput": "HP05 Nguyen Van Ha 5 9640000",
        "explanation": "HP có phụ cấp 900000, bậc 5: 1748000 × 5 + 900000 = 9640000."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "HT04\nNguyen Thi Mai\n2000000",
        "expectedOutput": "HT04 Nguyen Thi Mai 4 10000000"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "GV12\nTran Van Binh\n1500000",
        "expectedOutput": "GV12 Tran Van Binh 12 18500000"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "GV01\nLe Minh Khoi\n10000000",
        "expectedOutput": "GV01 Le Minh Khoi 1 10500000"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "HT20\nPham Quang Huy\n5000000",
        "expectedOutput": "HT20 Pham Quang Huy 20 102000000"
      }
    ]
  },
  {
    "id": 7,
    "code": "OOP07",
    "topic": "Lớp & Đối tượng cơ bản",
    "difficulty": "Dễ",
    "title": "[OOP]. Bài 11. Tính lương nhân viên",
    "description": "Thông tin về nhân viên bao gồm: Mã nhân viên (gán là NV01), Họ và tên, Lương cơ bản mỗi ngày công, Số ngày công và Chức vụ. Tiền lương tháng = lương cơ bản × số ngày công. Thưởng: nếu số ngày công ≥ 25 thưởng 20% tiền lương; từ 22 đến dưới 25 thưởng 10% tiền lương; dưới 22 không có thưởng. Phụ cấp chức vụ: GD = 250000, PGD = 200000, TP = 180000, NV = 150000. Hãy nhập thông tin 1 nhân viên và tính toán thu nhập theo quy tắc trên.",
    "inputFormat": "Gồm 4 dòng lần lượt ghi: Họ tên, lương cơ bản mỗi ngày công, số ngày công (số nguyên không âm ≤ 31) và chức vụ.",
    "outputFormat": "Ghi ra một dòng gồm: mã nhân viên, tên nhân viên, lương tháng, thưởng, phụ cấp và tổng thu nhập. Mỗi thông tin cách nhau một khoảng trống.",
    "examplesInline": [
      "Nguyen Van Teo | 26000 | 21 | PGD → NV01 Nguyen Van Teo 546000 0 200000 746000"
    ],
    "constraints": [
      "Lương cơ bản là số nguyên dương không quá 10^7; 0 ≤ số ngày công ≤ 31."
    ],
    "note": "Tính tiền thưởng bằng phép chia nguyên `(luong_thang * 20) // 100` hoặc `(luong_thang * 10) // 100` để đảm bảo đầu ra luôn là số nguyên chính xác.",
    "hints": [
      "Tính `luong_thang = self.luong_ngay * self.so_ngay`.",
      "Tính thưởng theo nhánh `if self.so_ngay >= 25`, `elif self.so_ngay >= 22`, `else 0`.",
      "Tra bảng phụ cấp theo chức vụ (`GD`, `PGD`, `TP`, `NV`) rồi cộng `thu_nhap = luong_thang + thuong + phu_cap`."
    ],
    "starterPython": "import sys\n\n# Viết code hướng đối tượng (class) của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "class NhanVien:\n    PHU_CAP = {\"GD\": 250000, \"PGD\": 200000, \"TP\": 180000, \"NV\": 150000}\n\n    def __init__(self, ho_ten: str, luong_ngay: int, so_ngay: int, chuc_vu: str):\n        self.ma = \"NV01\"\n        self.ho_ten = ho_ten\n        self.luong_ngay = luong_ngay\n        self.so_ngay = so_ngay\n        self.chuc_vu = chuc_vu\n\n    def luong_thang(self) -> int:\n        return self.luong_ngay * self.so_ngay\n\n    def thuong(self) -> int:\n        lt = self.luong_thang()\n        if self.so_ngay >= 25:\n            return lt * 20 // 100\n        if self.so_ngay >= 22:\n            return lt * 10 // 100\n        return 0\n\n    def phu_cap(self) -> int:\n        return self.PHU_CAP[self.chuc_vu]\n\n    def __str__(self) -> str:\n        lt = self.luong_thang()\n        th = self.thuong()\n        pc = self.phu_cap()\n        return f\"{self.ma} {self.ho_ten} {lt} {th} {pc} {lt + th + pc}\"\n\n\nif __name__ == \"__main__\":\n    nv = NhanVien(\n        input().strip(),\n        int(input().strip()),\n        int(input().strip()),\n        input().strip(),\n    )\n    print(nv)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "Nguyen Van Teo\n26000\n21\nPGD",
        "expectedOutput": "NV01 Nguyen Van Teo 546000 0 200000 746000",
        "explanation": "21 ngày công < 22 nên thưởng = 0; lương tháng = 546000; phụ cấp PGD = 200000; tổng = 746000."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "Tran Van A\n50000\n25\nGD",
        "expectedOutput": "NV01 Tran Van A 1250000 250000 250000 1750000"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "Le Thi B\n40000\n22\nTP",
        "expectedOutput": "NV01 Le Thi B 880000 88000 180000 1148000"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "Pham Minh C\n35000\n24\nNV",
        "expectedOutput": "NV01 Pham Minh C 840000 84000 150000 1074000"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "Hoang Duc D\n100000\n30\nGD",
        "expectedOutput": "NV01 Hoang Duc D 3000000 600000 250000 3850000"
      }
    ]
  },
  {
    "id": 8,
    "code": "OOP08",
    "topic": "Lớp & Đối tượng cơ bản",
    "difficulty": "Dễ",
    "title": "[OOP]. Bài 12. Tuyển sinh",
    "description": "Trường Đại học XYZ tuyển sinh theo hình thức xét điểm thi ba môn Toán – Lý – Hóa. Khu vực tuyển sinh được quy định bởi 3 ký tự đầu trong mã thí sinh với điểm ưu tiên: KV1 = 0.5, KV2 = 1.0, KV3 = 2.5. Giả sử điểm chuẩn là 24. Hãy xác định tình trạng trúng tuyển của thí sinh.",
    "inputFormat": "Gồm thông tin của một thí sinh trên 5 dòng lần lượt là: Mã thí sinh, Họ tên, Điểm Toán, Điểm Lý, Điểm Hóa.",
    "outputFormat": "Ghi ra các thông tin: Mã thí sinh, Họ tên, Khu vực (chữ số 1, 2 hoặc 3), Tổng điểm (đã cộng điểm ưu tiên; nếu phần thập phân bằng 0 thì chỉ in phần nguyên, ngược lại in 1 chữ số thập phân) và Trạng thái (`TRUNG TUYEN` nếu tổng điểm ≥ 24, ngược lại `TRUOT`).",
    "examplesInline": [
      "KV2B | Hoang Ngoc Long | 3.4, 9, 0 → KV2B Hoang Ngoc Long 2 13.4 TRUOT"
    ],
    "constraints": [
      "Các giá trị điểm đều nằm trong phạm vi [0, 10] và có tối đa 1 chữ số phần thập phân."
    ],
    "note": "Tránh lỗi sai số dấu phẩy động khi kiểm tra số nguyên: dùng `round(tong, 1)` rồi kiểm tra `abs(tong - round(tong)) < 1e-9` để quyết định in số nguyên hay `:.1f`.",
    "hints": [
      "Khu vực của thí sinh là `self.ma[2]` và tiền tố tra ưu tiên là `self.ma[:3]` (`KV1`, `KV2`, `KV3`).",
      "Tổng điểm `tong = self.toan + self.ly + self.hoa + uu_tien`.",
      "Định dạng điểm: nếu `tong.is_integer()` (sau `round(tong, 1)`) thì in `int(round(tong))`, ngược lại in `f'{tong:.1f}'`."
    ],
    "starterPython": "import sys\n\n# Viết code hướng đối tượng (class) của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "class ThiSinh:\n    UU_TIEN = {\"KV1\": 0.5, \"KV2\": 1.0, \"KV3\": 2.5}\n\n    def __init__(self, ma: str, ho_ten: str, toan: float, ly: float, hoa: float):\n        self.ma = ma\n        self.ho_ten = ho_ten\n        self.toan = toan\n        self.ly = ly\n        self.hoa = hoa\n\n    def tong_diem(self) -> float:\n        return round(self.toan + self.ly + self.hoa + self.UU_TIEN[self.ma[:3]], 1)\n\n    def __str__(self) -> str:\n        kv = self.ma[2]\n        tong = self.tong_diem()\n        diem_str = str(int(round(tong))) if abs(tong - round(tong)) < 1e-9 else f\"{tong:.1f}\"\n        trang_thai = \"TRUNG TUYEN\" if tong >= 24.0 - 1e-9 else \"TRUOT\"\n        return f\"{self.ma} {self.ho_ten} {kv} {diem_str} {trang_thai}\"\n\n\nif __name__ == \"__main__\":\n    ts = ThiSinh(\n        input().strip(),\n        input().strip(),\n        float(input().strip()),\n        float(input().strip()),\n        float(input().strip()),\n    )\n    print(ts)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "KV2B\nHoang Ngoc Long\n3.4\n9\n0",
        "expectedOutput": "KV2B Hoang Ngoc Long 2 13.4 TRUOT",
        "explanation": "Khu vực 2 được cộng 1.0 → tổng = 3.4 + 9 + 0 + 1.0 = 13.4 < 24 → TRUOT."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "KV3A\nNguyen Minh Anh\n8.0\n7.5\n6.0",
        "expectedOutput": "KV3A Nguyen Minh Anh 3 24 TRUNG TUYEN"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "KV1C\nTran Quoc Bao\n7.5\n8.0\n8.0",
        "expectedOutput": "KV1C Tran Quoc Bao 1 24 TRUNG TUYEN"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "KV2A\nLe Thu Trang\n8\n8\n7",
        "expectedOutput": "KV2A Le Thu Trang 2 24 TRUNG TUYEN"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "KV3B\nPham Van Nam\n6.5\n7.0\n8.0",
        "expectedOutput": "KV3B Pham Van Nam 3 24 TRUNG TUYEN"
      }
    ]
  },
  {
    "id": 9,
    "code": "OOP09",
    "topic": "Danh sách & Sắp xếp đối tượng",
    "difficulty": "Trung bình",
    "title": "[OOP]. Bài 21. Danh sách mặt hàng",
    "description": "Bài toán quản lý danh sách mặt hàng trong đó mỗi mặt hàng gồm: Mã mặt hàng (tự động tăng từ MH0001), Tên mặt hàng, Đơn vị tính, Giá mua và Giá bán. Viết chương trình nhập danh sách mặt hàng, sắp xếp theo lợi nhuận (giá bán trừ đi giá mua) giảm dần. Nếu lợi nhuận bằng nhau thì in ra theo thứ tự mã mặt hàng tăng dần.",
    "inputFormat": "Dòng đầu ghi số M là số mặt hàng (không quá 5000). Tiếp theo là thông tin của M mặt hàng, mỗi mặt hàng ghi trên 4 dòng lần lượt: Tên mặt hàng, Đơn vị tính, Giá mua, Giá bán (không có mã).",
    "outputFormat": "Ghi ra danh sách mặt hàng đã sắp xếp gồm đầy đủ: Mã mặt hàng, Tên, Đơn vị tính, Giá mua, Giá bán và Lợi nhuận (mỗi thông tin cách nhau một khoảng trống).",
    "examplesInline": [
      "6 mặt hàng → sắp xếp theo lợi nhuận giảm dần (191000, 163000, 150000, 120000, 119000, 104000)"
    ],
    "constraints": [
      "1 ≤ M ≤ 5000; Tên ≤ 100 ký tự; Đơn vị ≤ 10 ký tự; Giá mua, Giá bán ≤ 7 chữ số."
    ],
    "note": "Mã mặt hàng có 4 chữ số đứng sau tiền tố `MH`: dùng `f'MH{i:04d}'`.",
    "hints": [
      "Tạo lớp `MatHang` lưu mã `f'MH{idx:04d}'`, tên, đơn vị, giá mua, giá bán và tính `self.loi_nhuan = gia_ban - gia_mua`.",
      "Sắp xếp danh sách bằng `ds.sort(key=lambda mh: (-mh.loi_nhuan, mh.ma))`.",
      "Duyệt danh sách đã sắp xếp và in từng đối tượng."
    ],
    "starterPython": "import sys\n\n# Viết code hướng đối tượng (class) của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "class MatHang:\n    def __init__(self, idx: int, ten: str, don_vi: str, gia_mua: int, gia_ban: int):\n        self.ma = f\"MH{idx:04d}\"\n        self.ten = ten\n        self.don_vi = don_vi\n        self.gia_mua = gia_mua\n        self.gia_ban = gia_ban\n        self.loi_nhuan = gia_ban - gia_mua\n\n    def __str__(self) -> str:\n        return f\"{self.ma} {self.ten} {self.don_vi} {self.gia_mua} {self.gia_ban} {self.loi_nhuan}\"\n\n\nif __name__ == \"__main__\":\n    m = int(input().strip())\n    ds = []\n    for i in range(1, m + 1):\n        ten = input().strip()\n        don_vi = input().strip()\n        gia_mua = int(input().strip())\n        gia_ban = int(input().strip())\n        ds.append(MatHang(i, ten, don_vi, gia_mua, gia_ban))\n    ds.sort(key=lambda x: (-x.loi_nhuan, x.ma))\n    for item in ds:\n        print(item)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "6\nCa phe\nThung\n388000\n492000\nDep\nThung\n376000\n495000\nGiay Nguoi Lon\nCai\n389000\n580000\nGiay Nguoi Lon\nThung\n383000\n503000\nDep\nThung\n484000\n647000\nVay Nu\nCai\n366000\n516000",
        "expectedOutput": "MH0003 Giay Nguoi Lon Cai 389000 580000 191000\nMH0005 Dep Thung 484000 647000 163000\nMH0006 Vay Nu Cai 366000 516000 150000\nMH0004 Giay Nguoi Lon Thung 383000 503000 120000\nMH0002 Dep Thung 376000 495000 119000\nMH0001 Ca phe Thung 388000 492000 104000",
        "explanation": "Sắp xếp giảm dần theo lợi nhuận: 191000 > 163000 > 150000 > 120000 > 119000 > 104000."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "3\nAo phong\nCai\n100000\n150000\nQuan jean\nCai\n200000\n250000\nMu luoi trai\nCai\n50000\n100000",
        "expectedOutput": "MH0001 Ao phong Cai 100000 150000 50000\nMH0002 Quan jean Cai 200000 250000 50000\nMH0003 Mu luoi trai Cai 50000 100000 50000"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2\nBut bi\nHop\n50000\n50000\nVo o ly\nQuyen\n10000\n15000",
        "expectedOutput": "MH0002 Vo o ly Quyen 10000 15000 5000\nMH0001 But bi Hop 50000 50000 0"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "4\nSua tuoi\nThung\n300000\n360000\nBanh mi\nCai\n5000\n12000\nNuoc ngot\nKet\n180000\n240000\nKeo dua\nGoi\n20000\n35000",
        "expectedOutput": "MH0001 Sua tuoi Thung 300000 360000 60000\nMH0003 Nuoc ngot Ket 180000 240000 60000\nMH0004 Keo dua Goi 20000 35000 15000\nMH0002 Banh mi Cai 5000 12000 7000"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1\nLaptop\nChiec\n9000000\n9999999",
        "expectedOutput": "MH0001 Laptop Chiec 9000000 9999999 999999"
      }
    ]
  },
  {
    "id": 10,
    "code": "OOP10",
    "topic": "Danh sách & Sắp xếp đối tượng",
    "difficulty": "Dễ",
    "title": "[OOP]. Bài 22. Sinh viên 1",
    "description": "Viết chương trình khai báo lớp Sinh Viên gồm các thông tin: Mã SV, Họ tên, Ngày sinh, Lớp và Điểm GPA (số thực). Đọc thông tin N sinh viên từ bàn phím (không có mã sinh viên) và in ra màn hình mỗi dòng 1 sinh viên theo đúng thứ tự ban đầu. Mã SV tự động tăng bắt đầu từ SV001, ngày sinh chuẩn hóa về dạng dd/mm/yyyy.",
    "inputFormat": "Dòng đầu tiên ghi số sinh viên N (0 < N < 50). Mỗi sinh viên ghi trên 4 dòng lần lượt là: Họ tên, Lớp, Ngày sinh và Điểm GPA.",
    "outputFormat": "Ghi ra danh sách lần lượt các sinh viên gồm: Mã sinh viên, Họ tên, Lớp, Ngày sinh (đã chuẩn hóa dd/mm/yyyy) và Điểm GPA (đúng 2 chữ số sau dấu phẩy). Mỗi thông tin cách nhau 1 khoảng trống.",
    "examplesInline": [
      "Nguyen Van B | CNTT1 | 19/3/1999 | 0.10 → SV002 Nguyen Van B CNTT1 19/03/1999 0.10"
    ],
    "constraints": [
      "0 < N < 50; Họ tên ≤ 30 chữ cái; 0 ≤ GPA ≤ 4."
    ],
    "note": "Khác với Bài 3 (1 chữ số thập phân), Bài 22 yêu cầu in GPA với đúng **2 chữ số** sau dấu phẩy (`:.2f`).",
    "hints": [
      "Tạo lớp `SinhVien` có hàm chuẩn hóa ngày sinh `dd/mm/yyyy` và sinh mã `f'SV{idx:03d}'`.",
      "Đọc `N` rồi lặp `i` từ `1` đến `N` để tạo từng đối tượng `SinhVien`.",
      "In từng sinh viên theo đúng thứ tự ban đầu với `f'{self.gpa:.2f}'`."
    ],
    "starterPython": "import sys\n\n# Viết code hướng đối tượng (class) của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "class SinhVien:\n    def __init__(self, idx: int, ho_ten: str, lop: str, ngay_sinh: str, gpa: float):\n        self.ma = f\"SV{idx:03d}\"\n        self.ho_ten = ho_ten\n        self.lop = lop\n        d, m, y = ngay_sinh.split(\"/\")\n        self.ngay_sinh = f\"{int(d):02d}/{int(m):02d}/{int(y):04d}\"\n        self.gpa = gpa\n\n    def __str__(self) -> str:\n        return f\"{self.ma} {self.ho_ten} {self.lop} {self.ngay_sinh} {self.gpa:.2f}\"\n\n\nif __name__ == \"__main__\":\n    n = int(input().strip())\n    ds = []\n    for i in range(1, n + 1):\n        ds.append(\n            SinhVien(\n                i,\n                input().strip(),\n                input().strip(),\n                input().strip(),\n                float(input().strip()),\n            )\n        )\n    for sv in ds:\n        print(sv)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5\nNguyen Van A\nCNTT2\n19/11/2000\n3.60\nNguyen Van B\nCNTT1\n19/3/1999\n0.10\nNguyen Van C\nDTVT2\n21/11/2001\n1.30\nNguyen Van D\nDTVT2\n20/1/2000\n2.70\nNguyen Van E\nDTVT2\n17/5/2003\n0.30",
        "expectedOutput": "SV001 Nguyen Van A CNTT2 19/11/2000 3.60\nSV002 Nguyen Van B CNTT1 19/03/1999 0.10\nSV003 Nguyen Van C DTVT2 21/11/2001 1.30\nSV004 Nguyen Van D DTVT2 20/01/2000 2.70\nSV005 Nguyen Van E DTVT2 17/05/2003 0.30",
        "explanation": "Sinh mã SV001..SV005, chuẩn hóa ngày sinh và in GPA với 2 chữ số thập phân."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2\nTran Minh Duc\nK68CA\n5/6/2005\n3.5\nLe Thu Ha\nK68CB\n1/1/2005\n4",
        "expectedOutput": "SV001 Tran Minh Duc K68CA 05/06/2005 3.50\nSV002 Le Thu Ha K68CB 01/01/2005 4.00"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1\nPham Gia Bao\nHTTT1\n9/9/2004\n2.05",
        "expectedOutput": "SV001 Pham Gia Bao HTTT1 09/09/2004 2.05"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "3\nDo Anh Tuan\nCNTT1\n12/2/2003\n3.1\nVu Ngoc Mai\nCNTT2\n8/10/2003\n0\nBui Duc Long\nCNTT3\n30/4/2002\n2.99",
        "expectedOutput": "SV001 Do Anh Tuan CNTT1 12/02/2003 3.10\nSV002 Vu Ngoc Mai CNTT2 08/10/2003 0.00\nSV003 Bui Duc Long CNTT3 30/04/2002 2.99"
      }
    ]
  },
  {
    "id": 11,
    "code": "OOP11",
    "topic": "Danh sách & Sắp xếp đối tượng",
    "difficulty": "Dễ",
    "title": "[OOP]. Bài 23. Sinh viên 2",
    "description": "Viết chương trình khai báo lớp Sinh Viên gồm: Mã SV (tự động tăng từ SV001), Họ tên, Ngày sinh, Lớp và Điểm GPA. Đọc thông tin N sinh viên từ bàn phím, chuẩn hóa Họ tên (viết hoa chữ cái đầu của từng từ, bỏ khoảng trắng thừa), chuẩn hóa Ngày sinh về dạng dd/mm/yyyy và in ra theo đúng thứ tự ban đầu.",
    "inputFormat": "Dòng đầu tiên ghi số sinh viên N (0 < N < 50). Mỗi sinh viên ghi trên 4 dòng lần lượt là: Họ tên, Lớp, Ngày sinh và Điểm GPA.",
    "outputFormat": "Ghi ra danh sách sinh viên đã chuẩn hóa Họ tên, Ngày sinh và GPA (đúng 2 chữ số sau dấu phẩy), mỗi sinh viên trên 1 dòng.",
    "examplesInline": [
      "ngUYen  vAn  mAnh | CNTT3 | 18/11/2000 | 3.30 → SV001 Nguyen Van Manh CNTT3 18/11/2000 3.30"
    ],
    "constraints": [
      "0 < N < 50; Họ tên ≤ 30 chữ cái; 0 ≤ GPA ≤ 4."
    ],
    "note": "Kết hợp chuẩn hóa họ tên bằng `' '.join(w.capitalize() for w in ten.split())` và chuẩn hóa ngày sinh `dd/mm/yyyy`.",
    "hints": [
      "Thêm phương thức chuẩn hóa tên vào lớp `SinhVien` từ Bài 22.",
      "Hàm `ten.split()` tự động tách bỏ mọi dấu cách thừa ở đầu, cuối và giữa các từ.",
      "In danh sách theo đúng thứ tự nhập với GPA định dạng `:.2f`."
    ],
    "starterPython": "import sys\n\n# Viết code hướng đối tượng (class) của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "class SinhVien:\n    def __init__(self, idx: int, ho_ten: str, lop: str, ngay_sinh: str, gpa: float):\n        self.ma = f\"SV{idx:03d}\"\n        self.ho_ten = \" \".join(w.capitalize() for w in ho_ten.split())\n        self.lop = lop\n        d, m, y = ngay_sinh.split(\"/\")\n        self.ngay_sinh = f\"{int(d):02d}/{int(m):02d}/{int(y):04d}\"\n        self.gpa = gpa\n\n    def __str__(self) -> str:\n        return f\"{self.ma} {self.ho_ten} {self.lop} {self.ngay_sinh} {self.gpa:.2f}\"\n\n\nif __name__ == \"__main__\":\n    n = int(input().strip())\n    ds = [\n        SinhVien(\n            i,\n            input().strip(),\n            input().strip(),\n            input().strip(),\n            float(input().strip()),\n        )\n        for i in range(1, n + 1)\n    ]\n    for sv in ds:\n        print(sv)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5\nHoang Van Long\nCNTT2\n26/7/2000\n0.20\nTran Xuan Loc\nCNTT1\n3/1/1999\n2.40\nNguyen Van Manh\nCNTT3\n18/11/2000\n3.30\nHo Sy Kien\nCNTT3\n4/6/2000\n1.50\nLe Van Manh\nCNTT1\n13/3/2002\n3.10",
        "expectedOutput": "SV001 Hoang Van Long CNTT2 26/07/2000 0.20\nSV002 Tran Xuan Loc CNTT1 03/01/1999 2.40\nSV003 Nguyen Van Manh CNTT3 18/11/2000 3.30\nSV004 Ho Sy Kien CNTT3 04/06/2000 1.50\nSV005 Le Van Manh CNTT1 13/03/2002 3.10",
        "explanation": "Gán mã SV001..SV005, chuẩn hóa họ tên và ngày sinh."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "3\n  ngUYen   vAn   aN \nCNTT1\n2/3/2004\n3.2\ntRAN tHI   bInH\nCNTT2\n15/4/2003\n2.75\nLE   HOANG   NAM\nDTVT1\n9/12/2004\n4.0",
        "expectedOutput": "SV001 Nguyen Van An CNTT1 02/03/2004 3.20\nSV002 Tran Thi Binh CNTT2 15/04/2003 2.75\nSV003 Le Hoang Nam DTVT1 09/12/2004 4.00"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2\nphAM dUC hUy\nK68CA\n1/1/2005\n3.85\nbui   ngoc   lan\nK68CB\n29/2/2004\n1.9",
        "expectedOutput": "SV001 Pham Duc Huy K68CA 01/01/2005 3.85\nSV002 Bui Ngoc Lan K68CB 29/02/2004 1.90"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1\nHOANG THI MAI\nHTTT1\n7/8/2001\n3",
        "expectedOutput": "SV001 Hoang Thi Mai HTTT1 07/08/2001 3.00"
      }
    ]
  },
  {
    "id": 12,
    "code": "OOP12",
    "topic": "Danh sách & Sắp xếp đối tượng",
    "difficulty": "Trung bình",
    "title": "[OOP]. Bài 24. Sắp xếp sinh viên theo GPA và Mã sinh viên",
    "description": "Viết chương trình khai báo lớp Sinh Viên gồm: Mã SV (tự động tăng từ SV001), Họ tên, Ngày sinh, Lớp và Điểm GPA. Đọc thông tin N sinh viên từ bàn phím, chuẩn hóa Họ tên và Ngày sinh, sau đó sắp xếp theo điểm GPA giảm dần. Nếu 2 sinh viên có cùng GPA thì sinh viên có mã nhỏ hơn sẽ xếp trước.",
    "inputFormat": "Dòng đầu tiên ghi số sinh viên N (0 < N < 50). Mỗi sinh viên ghi trên 4 dòng lần lượt là: Họ tên, Lớp, Ngày sinh và Điểm GPA.",
    "outputFormat": "Ghi ra danh sách sinh viên đã sắp xếp gồm đầy đủ: Mã SV, Họ tên (chuẩn hóa), Lớp, Ngày sinh (chuẩn hóa), GPA (2 chữ số sau dấu phẩy).",
    "examplesInline": [
      "ngUYen Van NaM (2.17), Nguyen QuanG hAi (3.0) → SV002 trước SV001"
    ],
    "constraints": [
      "0 < N < 50; Họ tên ≤ 30 chữ cái; 0 ≤ GPA ≤ 4."
    ],
    "note": "Phải gán mã `SV001..` theo thứ tự nhập **trước khi** sắp xếp danh sách.",
    "hints": [
      "Khởi tạo các đối tượng `SinhVien` kèm mã `SV001..SV{i:03d}`, chuẩn hóa họ tên và ngày sinh.",
      "Sắp xếp với khóa `key=lambda sv: (-sv.gpa, sv.ma)`.",
      "In từng sinh viên trên 1 dòng với `f'{sv.gpa:.2f}'`."
    ],
    "starterPython": "import sys\n\n# Viết code hướng đối tượng (class) của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "class SinhVien:\n    def __init__(self, idx: int, ho_ten: str, lop: str, ngay_sinh: str, gpa: float):\n        self.ma = f\"SV{idx:03d}\"\n        self.ho_ten = \" \".join(w.capitalize() for w in ho_ten.split())\n        self.lop = lop\n        d, m, y = ngay_sinh.split(\"/\")\n        self.ngay_sinh = f\"{int(d):02d}/{int(m):02d}/{int(y):04d}\"\n        self.gpa = gpa\n\n    def __str__(self) -> str:\n        return f\"{self.ma} {self.ho_ten} {self.lop} {self.ngay_sinh} {self.gpa:.2f}\"\n\n\nif __name__ == \"__main__\":\n    n = int(input().strip())\n    ds = [\n        SinhVien(\n            i,\n            input().strip(),\n            input().strip(),\n            input().strip(),\n            float(input().strip()),\n        )\n        for i in range(1, n + 1)\n    ]\n    ds.sort(key=lambda sv: (-sv.gpa, sv.ma))\n    for sv in ds:\n        print(sv)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "2\nngUYen Van NaM\nCNTT1\n2/12/1994\n2.17\nNguyen QuanG hAi\nCNTT2\n1/9/1994\n3.0",
        "expectedOutput": "SV002 Nguyen Quang Hai CNTT2 01/09/1994 3.00\nSV001 Nguyen Van Nam CNTT1 02/12/1994 2.17",
        "explanation": "SV002 có GPA 3.00 > 2.17 nên xếp trước SV001."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "4\ntran van a\nCNTT1\n1/1/2004\n3.50\nle thi b\nCNTT2\n2/2/2004\n3.50\npham van c\nCNTT3\n3/3/2004\n3.90\nhoang thi d\nCNTT1\n4/4/2004\n2.80",
        "expectedOutput": "SV003 Pham Van C CNTT3 03/03/2004 3.90\nSV001 Tran Van A CNTT1 01/01/2004 3.50\nSV002 Le Thi B CNTT2 02/02/2004 3.50\nSV004 Hoang Thi D CNTT1 04/04/2004 2.80"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "3\nNGUYEN ANH\nK68\n10/5/2005\n2.5\nDO MINH\nK68\n6/11/2005\n2.5\nVU LAN\nK68\n7/7/2005\n2.5",
        "expectedOutput": "SV001 Nguyen Anh K68 10/05/2005 2.50\nSV002 Do Minh K68 06/11/2005 2.50\nSV003 Vu Lan K68 07/07/2005 2.50"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1\n  bui  duc  anh \nHTTT1\n8/9/2003\n4",
        "expectedOutput": "SV001 Bui Duc Anh HTTT1 08/09/2003 4.00"
      }
    ]
  },
  {
    "id": 13,
    "code": "OOP13",
    "topic": "Danh sách & Sắp xếp đối tượng",
    "difficulty": "Dễ",
    "title": "[OOP]. Bài 25. Nhân viên 1",
    "description": "Một nhân viên làm việc trong công ty được lưu lại các thông tin: Mã nhân viên (tự động tăng từ 00001), Họ tên, Giới tính (Nam hoặc Nu), Ngày sinh, Địa chỉ, Mã số thuế (10 chữ số) và Ngày ký hợp đồng. Viết chương trình nhập danh sách N nhân viên (không nhập mã), chuẩn hóa ngày sinh và ngày ký hợp đồng về dạng dd/mm/yyyy và in ra danh sách theo đúng thứ tự nhập.",
    "inputFormat": "Dòng đầu ghi số N là số nhân viên (không quá 40). Mỗi nhân viên ghi trên 6 dòng lần lượt: Họ tên, Giới tính, Ngày sinh, Địa chỉ, Mã số thuế, Ngày ký hợp đồng.",
    "outputFormat": "Ghi ra danh sách đầy đủ nhân viên, mỗi nhân viên trên một dòng, các thông tin cách nhau đúng một khoảng trống. Ngày sinh và ngày ký hợp đồng được chuẩn hóa về dd/mm/yyyy.",
    "examplesInline": [
      "3 nhân viên → gán mã 00001, 00002, 00003 và chuẩn hóa ngày dd/mm/yyyy"
    ],
    "constraints": [
      "1 ≤ N ≤ 40; Họ tên ≤ 40 chữ cái; Địa chỉ ≤ 100 chữ cái; Mã số thuế gồm 10 chữ số."
    ],
    "note": "Mã nhân viên gồm 5 chữ số có số 0 đứng đầu: `f'{i:05d}'`.",
    "hints": [
      "Tạo lớp `NhanVien` với `self.ma = f'{idx:05d}'`.",
      "Chuẩn hóa cả `ngay_sinh` và `ngay_ky` thành `dd/mm/yyyy`.",
      "Lưu N nhân viên vào list và in lần lượt theo thứ tự ban đầu."
    ],
    "starterPython": "import sys\n\n# Viết code hướng đối tượng (class) của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "class NhanVien:\n    def __init__(self, idx: int, ho_ten: str, gioi_tinh: str, ngay_sinh: str, dia_chi: str, mst: str, ngay_ky: str):\n        self.ma = f\"{idx:05d}\"\n        self.ho_ten = ho_ten\n        self.gioi_tinh = gioi_tinh\n        self.ngay_sinh = self.chuan_hoa_ngay(ngay_sinh)\n        self.dia_chi = dia_chi\n        self.mst = mst\n        self.ngay_ky = self.chuan_hoa_ngay(ngay_ky)\n\n    @staticmethod\n    def chuan_hoa_ngay(s: str) -> str:\n        d, m, y = s.split(\"/\")\n        return f\"{int(d):02d}/{int(m):02d}/{int(y):04d}\"\n\n    def __str__(self) -> str:\n        return f\"{self.ma} {self.ho_ten} {self.gioi_tinh} {self.ngay_sinh} {self.dia_chi} {self.mst} {self.ngay_ky}\"\n\n\nif __name__ == \"__main__\":\n    n = int(input().strip())\n    ds = [\n        NhanVien(\n            i,\n            input().strip(),\n            input().strip(),\n            input().strip(),\n            input().strip(),\n            input().strip(),\n            input().strip(),\n        )\n        for i in range(1, n + 1)\n    ]\n    for nv in ds:\n        print(nv)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3\nNguyen Van A\nNam\n22/10/1982\nMo Lao-Ha Dong-Ha Noi\n8333012345\n31/12/2013\nLy Thi B\nNu\n15/10/1988\nMo Lao-Ha Dong-Ha Noi\n8333012346\n22/08/2011\nHoang Thi C\nNu\n04/02/1981\nMo Lao-Ha Dong-Ha Noi\n8333012347\n22/08/2011",
        "expectedOutput": "00001 Nguyen Van A Nam 22/10/1982 Mo Lao-Ha Dong-Ha Noi 8333012345 31/12/2013\n00002 Ly Thi B Nu 15/10/1988 Mo Lao-Ha Dong-Ha Noi 8333012346 22/08/2011\n00003 Hoang Thi C Nu 04/02/1981 Mo Lao-Ha Dong-Ha Noi 8333012347 22/08/2011",
        "explanation": "Gán mã tự động 00001, 00002, 00003 và in đúng thứ tự nhập."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2\nTran Minh Quan\nNam\n5/3/1990\nCau Giay - Ha Noi\n0123456789\n1/6/2018\nLe Thu Huong\nNu\n9/11/1994\nHai Phong\n9876543210\n20/2/2020",
        "expectedOutput": "00001 Tran Minh Quan Nam 05/03/1990 Cau Giay - Ha Noi 0123456789 01/06/2018\n00002 Le Thu Huong Nu 09/11/1994 Hai Phong 9876543210 20/02/2020"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1\nPham Van Nam\nNam\n1/1/1985\nNam Dinh\n1112223334\n9/9/2015",
        "expectedOutput": "00001 Pham Van Nam Nam 01/01/1985 Nam Dinh 1112223334 09/09/2015"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "3\nDo A\nNam\n2/3/1991\nDa Nang\n0000000001\n4/5/2016\nDo B\nNu\n10/4/1992\nHue\n0000000002\n6/7/2017\nDo C\nNam\n8/9/1993\nCan Tho\n0000000003\n1/12/2018",
        "expectedOutput": "00001 Do A Nam 02/03/1991 Da Nang 0000000001 04/05/2016\n00002 Do B Nu 10/04/1992 Hue 0000000002 06/07/2017\n00003 Do C Nam 08/09/1993 Can Tho 0000000003 01/12/2018"
      }
    ]
  },
  {
    "id": 14,
    "code": "OOP14",
    "topic": "Danh sách & Sắp xếp đối tượng",
    "difficulty": "Trung bình",
    "title": "[OOP]. Bài 26. Nhân viên 2",
    "description": "Một nhân viên làm việc trong công ty được lưu lại các thông tin: Mã nhân viên (tự động tăng từ 00001), Họ tên, Giới tính, Ngày sinh, Địa chỉ, Mã số thuế (10 chữ số) và Ngày ký hợp đồng. Viết chương trình nhập danh sách N nhân viên, chuẩn hóa ngày sinh và ngày ký hợp đồng, sau đó sắp xếp theo thứ tự ngày sinh từ già nhất đến trẻ nhất. Nếu 2 nhân viên có cùng ngày sinh thì in nhân viên có mã nhỏ hơn trước.",
    "inputFormat": "Dòng đầu ghi số N là số nhân viên (không quá 40). Mỗi nhân viên ghi trên 6 dòng lần lượt: Họ tên, Giới tính, Ngày sinh, Địa chỉ, Mã số thuế, Ngày ký hợp đồng.",
    "outputFormat": "Ghi ra danh sách đầy đủ nhân viên đã sắp xếp, mỗi nhân viên trên một dòng, các thông tin cách nhau đúng một khoảng trống.",
    "examplesInline": [
      "02/04/1995 (00003) → 17/10/1995 (00001) → 18/09/1997 (00002)"
    ],
    "constraints": [
      "1 ≤ N ≤ 40; Họ tên ≤ 40 chữ cái; Địa chỉ ≤ 100 chữ cái."
    ],
    "note": "Người **già hơn** có ngày sinh **nhỏ hơn**, do đó khóa sắp xếp là bộ `(năm, tháng, ngày, mã)` tăng dần!",
    "hints": [
      "Lưu bộ số nguyên `(nam, thang, ngay)` khi phân tích `ngay_sinh`.",
      "Sắp xếp danh sách bằng `ds.sort(key=lambda nv: (nv.nam, nv.thang, nv.ngay, nv.ma))`.",
      "Nhớ chuẩn hóa cả ngày sinh và ngày ký hợp đồng về `dd/mm/yyyy` trước khi in."
    ],
    "starterPython": "import sys\n\n# Viết code hướng đối tượng (class) của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "class NhanVien:\n    def __init__(self, idx: int, ho_ten: str, gioi_tinh: str, ngay_sinh: str, dia_chi: str, mst: str, ngay_ky: str):\n        self.ma = f\"{idx:05d}\"\n        self.ho_ten = ho_ten\n        self.gioi_tinh = gioi_tinh\n        d, m, y = map(int, ngay_sinh.split(\"/\"))\n        self.dob_key = (y, m, d)\n        self.ngay_sinh = f\"{d:02d}/{m:02d}/{y:04d}\"\n        self.dia_chi = dia_chi\n        self.mst = mst\n        dk, mk, yk = map(int, ngay_ky.split(\"/\"))\n        self.ngay_ky = f\"{dk:02d}/{mk:02d}/{yk:04d}\"\n\n    def __str__(self) -> str:\n        return f\"{self.ma} {self.ho_ten} {self.gioi_tinh} {self.ngay_sinh} {self.dia_chi} {self.mst} {self.ngay_ky}\"\n\n\nif __name__ == \"__main__\":\n    n = int(input().strip())\n    ds = [\n        NhanVien(\n            i,\n            input().strip(),\n            input().strip(),\n            input().strip(),\n            input().strip(),\n            input().strip(),\n            input().strip(),\n        )\n        for i in range(1, n + 1)\n    ]\n    ds.sort(key=lambda nv: (nv.dob_key, nv.ma))\n    for nv in ds:\n        print(nv)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "3\nNguyen Van A\nNam\n17/10/1995\nBac Ninh\n9778128747\n6/11/2022\nNguyen Thi B\nNu\n18/09/1997\nHai Duong\n7823490168\n5/4/2022\nNguyen Thi C\nNu\n02/04/1995\nNinh Binh\n7400512775\n27/1/2020",
        "expectedOutput": "00003 Nguyen Thi C Nu 02/04/1995 Ninh Binh 7400512775 27/01/2020\n00001 Nguyen Van A Nam 17/10/1995 Bac Ninh 9778128747 06/11/2022\n00002 Nguyen Thi B Nu 18/09/1997 Hai Duong 7823490168 05/04/2022",
        "explanation": "00003 sinh 02/04/1995 già nhất, tiếp đến 00001 (17/10/1995) rồi 00002 (18/09/1997)."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "3\nTran A\nNam\n10/5/1990\nHa Noi\n1111111111\n1/1/2015\nLe B\nNu\n10/5/1990\nHa Nam\n2222222222\n2/2/2016\nPham C\nNam\n1/1/1989\nThai Binh\n3333333333\n3/3/2014",
        "expectedOutput": "00003 Pham C Nam 01/01/1989 Thai Binh 3333333333 03/03/2014\n00001 Tran A Nam 10/05/1990 Ha Noi 1111111111 01/01/2015\n00002 Le B Nu 10/05/1990 Ha Nam 2222222222 02/02/2016"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2\nHoang X\nNam\n31/12/1999\nHue\n0101010101\n9/8/2021\nVu Y\nNu\n1/1/2000\nDa Nang\n0202020202\n7/6/2022",
        "expectedOutput": "00001 Hoang X Nam 31/12/1999 Hue 0101010101 09/08/2021\n00002 Vu Y Nu 01/01/2000 Da Nang 0202020202 07/06/2022"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1\nBui Z\nNam\n5/6/1993\nHai Phong\n9999999999\n8/9/2019",
        "expectedOutput": "00001 Bui Z Nam 05/06/1993 Hai Phong 9999999999 08/09/2019"
      }
    ]
  },
  {
    "id": 15,
    "code": "OOP15",
    "topic": "Danh sách & Sắp xếp đối tượng",
    "difficulty": "Trung bình",
    "title": "[OOP]. Bài 27. Tính giờ quán net",
    "description": "Quán Game mùa này vắng khách nên chủ quán quyết định tính tiền chi tiết đến từng phút. Dựa trên dữ liệu giờ vào và giờ ra, hãy tính thời gian chơi game của các game thủ và sắp xếp theo thời gian chơi giảm dần. Nếu 2 game thủ có cùng thời gian chơi thì xếp theo username tăng dần theo thứ tự từ điển.",
    "inputFormat": "Dòng đầu ghi số lượng game thủ N trong ngày (không quá 20). Thông tin mỗi game thủ ghi trên 5 dòng lần lượt là: username (không khoảng trống, ≤ 20 ký tự), password (không khoảng trống, ≤ 30 ký tự), Tên người chơi (≤ 100 ký tự, có thể có khoảng trống), Giờ vào (`hh:mm`), Giờ ra (`hh:mm`).",
    "outputFormat": "Ghi ra danh sách game thủ đã sắp xếp, mỗi dòng gồm: `username password ten H gio M phut`.",
    "examplesInline": [
      "05:38 → 14:19 ⇒ 8 gio 41 phut"
    ],
    "constraints": [
      "1 ≤ N ≤ 20; 0 ≤ hh ≤ 23; 0 ≤ mm ≤ 59; Giờ vào nhỏ hơn giờ ra."
    ],
    "note": "Đổi cả giờ vào và giờ ra ra tổng số phút tính từ 00:00 (`h * 60 + m`) rồi lấy hiệu để tránh sai sót khi mượn giờ.",
    "hints": [
      "Tính `tong_phut = (h_ra * 60 + m_ra) - (h_vao * 60 + m_vao)`.",
      "Suy ra số giờ `gio = tong_phut // 60` và số phút `phut = tong_phut % 60`.",
      "Sắp xếp theo `key=lambda g: (-g.tong_phut, g.username)`."
    ],
    "starterPython": "import sys\n\n# Viết code hướng đối tượng (class) của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "class GameThu:\n    def __init__(self, username: str, password: str, ten: str, gio_vao: str, gio_ra: str):\n        self.username = username\n        self.password = password\n        self.ten = ten\n        hv, mv = map(int, gio_vao.split(\":\"))\n        hr, mr = map(int, gio_ra.split(\":\"))\n        self.tong_phut = (hr * 60 + mr) - (hv * 60 + mv)\n\n    def __str__(self) -> str:\n        gio, phut = divmod(self.tong_phut, 60)\n        return f\"{self.username} {self.password} {self.ten} {gio} gio {phut} phut\"\n\n\nif __name__ == \"__main__\":\n    n = int(input().strip())\n    ds = [\n        GameThu(\n            input().strip(),\n            input().strip(),\n            input().strip(),\n            input().strip(),\n            input().strip(),\n        )\n        for _ in range(n)\n    ]\n    ds.sort(key=lambda g: (-g.tong_phut, g.username))\n    for g in ds:\n        print(g)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5\nanhtuanvip\n123\nNguyen Van Tuan\n05:18\n07:06\nchickenzero\n124\nNguyen Van Phuc\n05:38\n14:19\nanhhung123\nmatkhau\nNguyen Manh Hung\n06:58\n14:18\nloveyou\nacb\nLuong Van Manh\n02:01\n06:47\ntaikhoan123\nmatkhaumanh\nNguyen Thi Uyen\n00:09\n06:19",
        "expectedOutput": "chickenzero 124 Nguyen Van Phuc 8 gio 41 phut\nanhhung123 matkhau Nguyen Manh Hung 7 gio 20 phut\ntaikhoan123 matkhaumanh Nguyen Thi Uyen 6 gio 10 phut\nloveyou acb Luong Van Manh 4 gio 46 phut\nanhtuanvip 123 Nguyen Van Tuan 1 gio 48 phut",
        "explanation": "Thời gian chơi giảm dần: 8g41p > 7g20p > 6g10p > 4g46p > 1g48p."
      },
      {
        "id": 2,
        "isSample": true,
        "input": "5\nbHaqxvu1\n1GYZMmhekYzBq\nPaGc VdA UaVWtt IsPt DhgKH\n09:50\n18:30\npGZKupUVGMeI\naADAgxFMmMvUn\nkPmi OQt hnMIp NzYHS\n02:24\n12:18\nLnIHfIZsUEz\nFLlpZRmPWpROGF\ntpsFu gbBtEt wlvk GGF INg\n04:31\n07:10\nFfqqlBTOB\nvKFBIHmBhR\nVgFVPZ sju YqOZeV qnjxcO\n00:31\n03:05\naUuZXfMAx\ncWcgqrKmq\nmuTd HZDto EOXaNE LtuTy SGNA\n11:52\n13:42",
        "expectedOutput": "pGZKupUVGMeI aADAgxFMmMvUn kPmi OQt hnMIp NzYHS 9 gio 54 phut\nbHaqxvu1 1GYZMmhekYzBq PaGc VdA UaVWtt IsPt DhgKH 8 gio 40 phut\nLnIHfIZsUEz FLlpZRmPWpROGF tpsFu gbBtEt wlvk GGF INg 2 gio 39 phut\nFfqqlBTOB vKFBIHmBhR VgFVPZ sju YqOZeV qnjxcO 2 gio 34 phut\naUuZXfMAx cWcgqrKmq muTd HZDto EOXaNE LtuTy SGNA 1 gio 50 phut",
        "explanation": "Kiểm tra thêm trường hợp username/password ngẫu nhiên có phân biệt hoa thường."
      },
      {
        "id": 3,
        "isSample": false,
        "input": "3\nuser_b\npw1\nTran B\n08:00\n10:30\nuser_a\npw2\nNguyen A\n09:00\n11:30\nuser_c\npw3\nLe C\n10:00\n10:05",
        "expectedOutput": "user_a pw2 Nguyen A 2 gio 30 phut\nuser_b pw1 Tran B 2 gio 30 phut\nuser_c pw3 Le C 0 gio 5 phut"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "2\npro99\nxyz\nPham Pro\n00:00\n23:59\nnewbie\nabc\nDo New\n12:59\n13:00",
        "expectedOutput": "pro99 xyz Pham Pro 23 gio 59 phut\nnewbie abc Do New 0 gio 1 phut"
      },
      {
        "id": 5,
        "isSample": false,
        "input": "1\nsolo\n123456\nHoang Solo\n07:15\n07:45",
        "expectedOutput": "solo 123456 Hoang Solo 0 gio 30 phut"
      }
    ]
  },
  {
    "id": 16,
    "code": "OOP16",
    "topic": "Danh sách & Sắp xếp đối tượng",
    "difficulty": "Trung bình",
    "title": "[OOP]. Bài 28. Bảng điểm",
    "description": "Trường THCS XYZ lập bảng điểm tổng kết cho học sinh gồm 10 môn học (tất cả đều có hệ số 1). Xếp loại theo điểm trung bình: ≥ 9 là `XUAT SAC`, từ 8 đến 8.9 là `GIOI`, từ 7 đến 7.9 là `KHA`, từ 5 đến 6.9 là `TB`, dưới 5 là `YEU`. Hãy lập bảng tổng kết và sắp xếp theo điểm trung bình giảm dần; nếu điểm trung bình bằng nhau thì học sinh có mã nhỏ hơn xếp trên.",
    "inputFormat": "Dòng đầu ghi số học sinh N (không quá 50). Thông tin mỗi học sinh gồm 2 dòng: dòng đầu là họ tên (≤ 50 ký tự), dòng thứ 2 gồm 10 số thực trong đoạn [0..10] cách nhau bởi khoảng trống.",
    "outputFormat": "Danh sách đã sắp xếp gồm: Mã học sinh (tự động tăng từ HS01), Họ tên, Điểm trung bình (1 chữ số phần thập phân) và Xếp loại.",
    "examplesInline": [
      "5 học sinh → HS01 (6.9 TB), HS04 (6.5 TB), HS03 (5.3 TB), HS02 (5.2 TB), HS05 (4.4 YEU)"
    ],
    "constraints": [
      "1 ≤ N ≤ 50; điểm mỗi môn thuộc [0, 10]; cuối dòng điểm có thể có dấu cách thừa."
    ],
    "note": "Trong Python, dùng `input().split()` tự động bỏ dấu cách thừa cuối dòng. Lưu ý điểm trung bình của 10 môn đều hệ số 1 (`sum(scores) / 10`).",
    "hints": [
      "Gán mã tự động `f'HS{i:02d}'`, đọc 10 điểm bằng `list(map(float, input().split()))`.",
      "Tính `dtb = sum(diem) / 10`. Xếp loại theo các mốc 9.0, 8.0, 7.0, 5.0.",
      "Sắp xếp theo `key=lambda hs: (-hs.dtb, hs.ma)` rồi in `f'{hs.ma} {hs.ho_ten} {hs.dtb:.1f} {hs.xep_loai()}'`."
    ],
    "starterPython": "import sys\n\n# Viết code hướng đối tượng (class) của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "class HocSinh:\n    def __init__(self, idx: int, ho_ten: str, diem: list):\n        self.ma = f\"HS{idx:02d}\"\n        self.ho_ten = ho_ten\n        self.dtb = sum(diem) / len(diem)\n\n    def xep_loai(self) -> str:\n        if self.dtb >= 9.0 - 1e-9:\n            return \"XUAT SAC\"\n        if self.dtb >= 8.0 - 1e-9:\n            return \"GIOI\"\n        if self.dtb >= 7.0 - 1e-9:\n            return \"KHA\"\n        if self.dtb >= 5.0 - 1e-9:\n            return \"TB\"\n        return \"YEU\"\n\n    def __str__(self) -> str:\n        return f\"{self.ma} {self.ho_ten} {self.dtb:.1f} {self.xep_loai()}\"\n\n\nif __name__ == \"__main__\":\n    n = int(input().strip())\n    ds = []\n    for i in range(1, n + 1):\n        ho_ten = input().strip()\n        diem = list(map(float, input().split()))\n        ds.append(HocSinh(i, ho_ten, diem))\n    ds.sort(key=lambda hs: (-hs.dtb, hs.ma))\n    for hs in ds:\n        print(hs)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5\nTran Duc Luong\n7.8 5.9 9.0 7.2 6.5 4.6 8.3 9.6 4.0 6.0 \nDo Xuan Loc\n8.4 0.9 4.4 4.6 2.4 9.5 2.1 3.6 9.5 6.3 \nVu Duc Hieu\n6.5 8.8 7.7 9.4 2.9 0.5 1.5 3.7 4.8 6.9 \nPhan Van Nam\n8.2 6.4 8.3 2.3 8.3 2.9 8.7 7.1 9.4 3.4 \nVu Duc Minh\n7.8 5.3 8.3 1.6 2.6 9.8 0.6 0.1 5.2 2.6 ",
        "expectedOutput": "HS01 Tran Duc Luong 6.9 TB\nHS04 Phan Van Nam 6.5 TB\nHS03 Vu Duc Hieu 5.3 TB\nHS02 Do Xuan Loc 5.2 TB\nHS05 Vu Duc Minh 4.4 YEU",
        "explanation": "Tính trung bình cộng 10 môn, làm tròn 1 chữ số thập phân và xếp loại."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "4\nNguyen Xuat Sac\n9.2 9.4 9.0 9.6 9.1 9.3 9.5 9.8 9.0 9.1 \nTran Gioi\n8.2 8.4 8.1 8.6 8.3 8.0 8.5 8.2 8.4 8.3 \nLe Kha\n7.2 7.4 7.1 7.6 7.3 7.0 7.5 7.2 7.4 7.3 \nPham Yeu\n4.0 4.2 3.8 4.4 4.1 3.9 4.3 4.0 4.2 4.1 ",
        "expectedOutput": "HS01 Nguyen Xuat Sac 9.3 XUAT SAC\nHS02 Tran Gioi 8.3 GIOI\nHS03 Le Kha 7.3 KHA\nHS04 Pham Yeu 4.1 YEU"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "3\nHoc Sinh A\n8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\nHoc Sinh B\n8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\nHoc Sinh C\n9.0 9.0 9.0 9.0 9.0 9.0 9.0 9.0 9.0 9.0",
        "expectedOutput": "HS03 Hoc Sinh C 9.0 XUAT SAC\nHS01 Hoc Sinh A 8.0 GIOI\nHS02 Hoc Sinh B 8.0 GIOI"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1\nToan Muoi\n10 10 10 10 10 10 10 10 10 10",
        "expectedOutput": "HS01 Toan Muoi 10.0 XUAT SAC"
      }
    ]
  },
  {
    "id": 17,
    "code": "OOP17",
    "topic": "Danh sách & Sắp xếp đối tượng",
    "difficulty": "Dễ",
    "title": "[OOP]. Bài 29. Sắp xếp sinh viên theo lớp",
    "description": "Thông tin về mỗi sinh viên gồm: Mã sinh viên (không trùng nhau), Họ và tên, Lớp và Email. Hãy nhập danh sách sinh viên và sắp xếp theo Lớp tăng dần theo thứ tự từ điển; nếu 2 sinh viên cùng lớp thì sắp xếp theo Mã sinh viên tăng dần theo thứ tự từ điển.",
    "inputFormat": "Dòng đầu ghi số sinh viên N (không quá 5000). Mỗi sinh viên ghi trên 4 dòng lần lượt là: mã, họ tên, lớp, email.",
    "outputFormat": "Ghi ra danh sách sinh viên đã sắp xếp, mỗi sinh viên trên một dòng, các thông tin cách nhau một khoảng trống.",
    "examplesInline": [
      "4 sinh viên (CNTT1, CNTT2, HTTT2, CNTT1) → SV001, SV004 (CNTT1) → SV002 (CNTT2) → SV003 (HTTT2)"
    ],
    "constraints": [
      "1 ≤ N ≤ 5000; Mã, Lớp, Email không có khoảng trống; Họ tên ≤ 100 ký tự."
    ],
    "note": "Trong Python có thể truyền tuple `(sv.lop, sv.ma)` làm khóa cho `list.sort()`.",
    "hints": [
      "Tạo lớp `SinhVien(ma, ho_ten, lop, email)`.",
      "Sắp xếp danh sách với `ds.sort(key=lambda sv: (sv.lop, sv.ma))`.",
      "In mỗi sinh viên bằng `__str__` dạng `f'{self.ma} {self.ho_ten} {self.lop} {self.email}'`."
    ],
    "starterPython": "import sys\n\n# Viết code hướng đối tượng (class) của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "class SinhVien:\n    def __init__(self, ma: str, ho_ten: str, lop: str, email: str):\n        self.ma = ma\n        self.ho_ten = ho_ten\n        self.lop = lop\n        self.email = email\n\n    def __str__(self) -> str:\n        return f\"{self.ma} {self.ho_ten} {self.lop} {self.email}\"\n\n\nif __name__ == \"__main__\":\n    n = int(input().strip())\n    ds = [\n        SinhVien(input().strip(), input().strip(), input().strip(), input().strip())\n        for _ in range(n)\n    ]\n    ds.sort(key=lambda sv: (sv.lop, sv.ma))\n    for sv in ds:\n        print(sv)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "4\nSV001\nNguyen Trong Duc Anh\nCNTT1\nsv1@gmail.com\nSV002\nTo Ngoc Hieu\nCNTT2\nsv2@gmail.com\nSV003\nNguyen Ngoc Son\nHTTT2\nsv3@gmail.com\nSV004\nNguyen Trong Tung\nCNTT1\nsv4@gmail.com",
        "expectedOutput": "SV001 Nguyen Trong Duc Anh CNTT1 sv1@gmail.com\nSV004 Nguyen Trong Tung CNTT1 sv4@gmail.com\nSV002 To Ngoc Hieu CNTT2 sv2@gmail.com\nSV003 Nguyen Ngoc Son HTTT2 sv3@gmail.com",
        "explanation": "Xếp tăng dần theo lớp (CNTT1 < CNTT2 < HTTT2), cùng lớp CNTT1 thì SV001 < SV004."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "3\nB21DCCN003\nTran C\nD21CQCN01\nc@uet.vn\nB21DCCN001\nNguyen A\nD21CQCN01\na@uet.vn\nB21DCCN002\nLe B\nD21CQAT01\nb@uet.vn",
        "expectedOutput": "B21DCCN002 Le B D21CQAT01 b@uet.vn\nB21DCCN001 Nguyen A D21CQCN01 a@uet.vn\nB21DCCN003 Tran C D21CQCN01 c@uet.vn"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2\nSV010\nPham Minh\nK68CA\nm@gmail.com\nSV002\nDo Anh\nK68CA\na@gmail.com",
        "expectedOutput": "SV002 Do Anh K68CA a@gmail.com\nSV010 Pham Minh K68CA m@gmail.com"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1\nSV999\nVu Linh\nKHMT1\nlinh@vnu.vn",
        "expectedOutput": "SV999 Vu Linh KHMT1 linh@vnu.vn"
      }
    ]
  },
  {
    "id": 18,
    "code": "OOP18",
    "topic": "Danh sách & Sắp xếp đối tượng",
    "difficulty": "Trung bình",
    "title": "[OOP]. Bài 30. Sắp xếp sinh viên theo mã",
    "description": "Thông tin về mỗi sinh viên gồm: Mã sinh viên (không trùng nhau), Họ và tên, Lớp và Email. Hãy nhập danh sách sinh viên (không cho biết trước số lượng sinh viên N) và sắp xếp theo Mã sinh viên tăng dần theo thứ tự từ điển.",
    "inputFormat": "Mỗi sinh viên ghi trên 4 dòng lần lượt là: mã, họ tên, lớp, email. Không cho biết trước số lượng sinh viên, đọc đến hết luồng dữ liệu (EOF); dữ liệu đảm bảo có chẵn lần 4 dòng.",
    "outputFormat": "Ghi ra danh sách sinh viên đã sắp xếp theo mã tăng dần, mỗi sinh viên trên một dòng, các thông tin cách nhau một khoảng trống.",
    "examplesInline": [
      "SV004, SV001, SV002, SV003 (EOF) → SV001, SV002, SV003, SV004"
    ],
    "constraints": [
      "Có không quá 5000 sinh viên trong danh sách."
    ],
    "note": "Vì không có dòng số lượng `N`, hãy đọc toàn bộ dữ liệu tới EOF bằng `sys.stdin.read().splitlines()` và loại bỏ các dòng trống thừa.",
    "hints": [
      "Dùng `lines = [line.strip() for line in sys.stdin if line.strip()]` để đọc hết dữ liệu đến EOF.",
      "Lặp `for i in range(0, len(lines), 4)` để tạo từng đối tượng `SinhVien(lines[i], lines[i+1], lines[i+2], lines[i+3])`.",
      "Sắp xếp theo `key=lambda sv: sv.ma` rồi in ra."
    ],
    "starterPython": "import sys\n\n# Viết code hướng đối tượng (class) của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "import sys\n\n\nclass SinhVien:\n    def __init__(self, ma: str, ho_ten: str, lop: str, email: str):\n        self.ma = ma\n        self.ho_ten = ho_ten\n        self.lop = lop\n        self.email = email\n\n    def __str__(self) -> str:\n        return f\"{self.ma} {self.ho_ten} {self.lop} {self.email}\"\n\n\nif __name__ == \"__main__\":\n    lines = [line.strip() for line in sys.stdin if line.strip()]\n    ds = [\n        SinhVien(lines[i], lines[i + 1], lines[i + 2], lines[i + 3])\n        for i in range(0, len(lines), 4)\n    ]\n    ds.sort(key=lambda sv: sv.ma)\n    for sv in ds:\n        print(sv)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "SV004\nNguyen Trong Tung\nCNTT1\nsv4@gmail.com\nSV001\nNguyen Trong Duc Anh\nCNTT1\nsv1@gmail.com\nSV002\nTo Ngoc Hieu\nCNTT2\nsv2@gmail.com\nSV003\nNguyen Ngoc Son\nHTTT2\nsv3@gmail.com",
        "expectedOutput": "SV001 Nguyen Trong Duc Anh CNTT1 sv1@gmail.com\nSV002 To Ngoc Hieu CNTT2 sv2@gmail.com\nSV003 Nguyen Ngoc Son HTTT2 sv3@gmail.com\nSV004 Nguyen Trong Tung CNTT1 sv4@gmail.com",
        "explanation": "Đọc đến EOF được 4 sinh viên rồi sắp xếp tăng dần theo mã SV001..SV004."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "B20DCCN005\nLe E\nCNTT2\ne@mail.com\nB20DCCN001\nTran A\nCNTT1\na@mail.com\nB20DCCN003\nPham C\nHTTT1\nc@mail.com",
        "expectedOutput": "B20DCCN001 Tran A CNTT1 a@mail.com\nB20DCCN003 Pham C HTTT1 c@mail.com\nB20DCCN005 Le E CNTT2 e@mail.com"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "SV10\nHoang Muoi\nK68\nm@uet.vn\nSV02\nNguyen Hai\nK68\nh@uet.vn",
        "expectedOutput": "SV02 Nguyen Hai K68 h@uet.vn\nSV10 Hoang Muoi K68 m@uet.vn"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "A001\nOnly One\nK69\none@vnu.vn",
        "expectedOutput": "A001 Only One K69 one@vnu.vn"
      }
    ]
  },
  {
    "id": 19,
    "code": "OOP19",
    "topic": "Danh sách & Sắp xếp đối tượng",
    "difficulty": "Trung bình",
    "title": "[OOP]. Bài 31. Liệt kê sinh viên theo lớp",
    "description": "Thông tin về mỗi sinh viên gồm: Mã sinh viên, Họ và tên (chưa được chuẩn hóa, cần chuẩn hóa trước khi in), Lớp và Email. Hãy nhập danh sách sinh viên và trả lời Q truy vấn liệt kê sinh viên theo lớp.",
    "inputFormat": "Dòng đầu ghi số sinh viên N (không quá 1000). Mỗi sinh viên ghi trên 4 dòng lần lượt là: mã, họ tên, lớp, email. Sau đó là số nguyên Q là số truy vấn, tiếp theo là Q dòng mỗi dòng ghi một tên lớp.",
    "outputFormat": "Với mỗi truy vấn `lop`, in dòng tiêu đề `DANH SACH SINH VIEN LOP {lop} :` rồi liệt kê các sinh viên thuộc lớp đó theo đúng thứ tự ban đầu (họ tên đã chuẩn hóa).",
    "examplesInline": [
      "Truy vấn CNTT1 → in tiêu đề `DANH SACH SINH VIEN LOP CNTT1 :` và 2 sinh viên thuộc lớp CNTT1"
    ],
    "constraints": [
      "1 ≤ N ≤ 1000; 1 ≤ Q ≤ 20."
    ],
    "note": "Chú ý khoảng trắng trước dấu hai chấm trong dòng tiêu đề: `DANH SACH SINH VIEN LOP {lop} :` và phải chuẩn hóa họ tên (viết hoa chữ cái đầu từng từ, bỏ dấu cách thừa).",
    "hints": [
      "Chuẩn hóa họ tên ngay trong `__init__` của lớp `SinhVien` bằng `' '.join(w.capitalize() for w in ho_ten.split())`.",
      "Với mỗi lớp truy vấn `q`, in `f'DANH SACH SINH VIEN LOP {q} :'`.",
      "Duyệt danh sách sinh viên theo thứ tự ban đầu và in những sinh viên có `sv.lop == q`."
    ],
    "starterPython": "import sys\n\n# Viết code hướng đối tượng (class) của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "class SinhVien:\n    def __init__(self, ma: str, ho_ten: str, lop: str, email: str):\n        self.ma = ma\n        self.ho_ten = \" \".join(w.capitalize() for w in ho_ten.split())\n        self.lop = lop\n        self.email = email\n\n    def __str__(self) -> str:\n        return f\"{self.ma} {self.ho_ten} {self.lop} {self.email}\"\n\n\nif __name__ == \"__main__\":\n    n = int(input().strip())\n    ds = [\n        SinhVien(input().strip(), input().strip(), input().strip(), input().strip())\n        for _ in range(n)\n    ]\n    q = int(input().strip())\n    for _ in range(q):\n        lop_q = input().strip()\n        print(f\"DANH SACH SINH VIEN LOP {lop_q} :\")\n        for sv in ds:\n            if sv.lop == lop_q:\n                print(sv)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "4\n20132238\nhoang dinh NAm\nCNTT1\nnamhd@gmail.com\n20142231\nPhAM nGoc    tHuan\nHTTT2\nthuanpn@gmail.com\n20148971\nNguyen duc XUAN\nCNTT1\nxuannd@gmail.com\n20132038\nPhAM vAn Hung\nCNTT2\nhungpv@gmail.com\n1\nCNTT1",
        "expectedOutput": "DANH SACH SINH VIEN LOP CNTT1 :\n20132238 Hoang Dinh Nam CNTT1 namhd@gmail.com\n20148971 Nguyen Duc Xuan CNTT1 xuannd@gmail.com",
        "explanation": "Lọc các sinh viên có lớp CNTT1, giữ nguyên thứ tự ban đầu và chuẩn hóa họ tên."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "3\n20220001\ntran  minh  anh\nK67CA\na@vnu.vn\n20220002\nLE   VAN   BINH\nK67CB\nb@vnu.vn\n20220003\npham thu   ha\nK67CA\nh@vnu.vn\n3\nK67CA\nK67CC\nK67CB",
        "expectedOutput": "DANH SACH SINH VIEN LOP K67CA :\n20220001 Tran Minh Anh K67CA a@vnu.vn\n20220003 Pham Thu Ha K67CA h@vnu.vn\nDANH SACH SINH VIEN LOP K67CC :\nDANH SACH SINH VIEN LOP K67CB :\n20220002 Le Van Binh K67CB b@vnu.vn"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2\n20231111\nngUYen  An\nCNTT1\nan@mail.com\n20232222\nDO  BAO\nCNTT1\nbao@mail.com\n1\nCNTT1",
        "expectedOutput": "DANH SACH SINH VIEN LOP CNTT1 :\n20231111 Nguyen An CNTT1 an@mail.com\n20232222 Do Bao CNTT1 bao@mail.com"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1\n20240001\nvu  duc  manh\nDTVT1\nm@mail.com\n1\nHTTT1",
        "expectedOutput": "DANH SACH SINH VIEN LOP HTTT1 :"
      }
    ]
  },
  {
    "id": 20,
    "code": "OOP20",
    "topic": "Danh sách & Sắp xếp đối tượng",
    "difficulty": "Trung bình",
    "title": "[OOP]. Bài 32. Liệt kê sinh viên theo khóa",
    "description": "Thông tin về mỗi sinh viên gồm: Mã sinh viên, Họ và tên (cần chuẩn hóa trước khi in), Lớp và Email. Hãy nhập danh sách sinh viên và trả lời Q truy vấn liệt kê sinh viên theo khóa học, biết khóa học thể hiện qua 4 chữ số đầu tiên trong mã sinh viên.",
    "inputFormat": "Dòng đầu ghi số sinh viên N (không quá 1000). Mỗi sinh viên ghi trên 4 dòng lần lượt là: mã, họ tên, lớp, email. Sau đó là số Q là số truy vấn, tiếp theo là Q dòng mỗi dòng ghi năm bắt đầu khóa học theo định dạng `yyyy`.",
    "outputFormat": "Với mỗi truy vấn `yyyy`, in dòng tiêu đề `DANH SACH SINH VIEN KHOA {yyyy} :` rồi liệt kê các sinh viên thuộc khóa đó theo đúng thứ tự ban đầu.",
    "examplesInline": [
      "Truy vấn 2013, 2014 → lọc theo 4 ký tự đầu của mã sinh viên (`sv.ma[:4]`)"
    ],
    "constraints": [
      "1 ≤ N ≤ 1000; 1 ≤ Q ≤ 100."
    ],
    "note": "Kiểm tra khóa bằng `sv.ma[:4] == khoa_q` (hoặc `sv.ma.startswith(khoa_q)`), giữ nguyên thứ tự nhập và chuẩn hóa họ tên.",
    "hints": [
      "Xây dựng lớp `SinhVien` có thuộc tính `khoa = ma[:4]` và chuẩn hóa `ho_ten`.",
      "Với mỗi năm truy vấn `k`, in `f'DANH SACH SINH VIEN KHOA {k} :'`.",
      "Duyệt qua danh sách sinh viên và in những sinh viên có `sv.ma[:4] == k`."
    ],
    "starterPython": "import sys\n\n# Viết code hướng đối tượng (class) của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "class SinhVien:\n    def __init__(self, ma: str, ho_ten: str, lop: str, email: str):\n        self.ma = ma\n        self.ho_ten = \" \".join(w.capitalize() for w in ho_ten.split())\n        self.lop = lop\n        self.email = email\n\n    def khoa(self) -> str:\n        return self.ma[:4]\n\n    def __str__(self) -> str:\n        return f\"{self.ma} {self.ho_ten} {self.lop} {self.email}\"\n\n\nif __name__ == \"__main__\":\n    n = int(input().strip())\n    ds = [\n        SinhVien(input().strip(), input().strip(), input().strip(), input().strip())\n        for _ in range(n)\n    ]\n    q = int(input().strip())\n    for _ in range(q):\n        khoa_q = input().strip()\n        print(f\"DANH SACH SINH VIEN KHOA {khoa_q} :\")\n        for sv in ds:\n            if sv.khoa() == khoa_q:\n                print(sv)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "4\n20132238\nhoang dinh NAm\nCNTT1\nnamhd@gmail.com\n20142231\nPhAM nGoc    tHuan\nHTTT2\nthuanpn@gmail.com\n20148971\nNguyen duc XUAN\nCNTT1\nxuannd@gmail.com\n20132038\nPhAM vAn Hung\nCNTT2\nhungpv@gmail.com\n2\n2013\n2014",
        "expectedOutput": "DANH SACH SINH VIEN KHOA 2013 :\n20132238 Hoang Dinh Nam CNTT1 namhd@gmail.com\n20132038 Pham Van Hung CNTT2 hungpv@gmail.com\nDANH SACH SINH VIEN KHOA 2014 :\n20142231 Pham Ngoc Thuan HTTT2 thuanpn@gmail.com\n20148971 Nguyen Duc Xuan CNTT1 xuannd@gmail.com",
        "explanation": "Khóa 2013 gồm 20132238, 20132038; khóa 2014 gồm 20142231, 20148971."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "3\n20210010\nle   thi   mai\nCNTT1\nmai@vnu.vn\n20220020\nTRAN VAN NAM\nCNTT2\nnam@vnu.vn\n20210005\npham duc huy\nHTTT1\nhuy@vnu.vn\n3\n2021\n2023\n2022",
        "expectedOutput": "DANH SACH SINH VIEN KHOA 2021 :\n20210010 Le Thi Mai CNTT1 mai@vnu.vn\n20210005 Pham Duc Huy HTTT1 huy@vnu.vn\nDANH SACH SINH VIEN KHOA 2023 :\nDANH SACH SINH VIEN KHOA 2022 :\n20220020 Tran Van Nam CNTT2 nam@vnu.vn"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2\n20250001\nhoang  minh\nK70\nm@uet.vn\n20250002\ndo  linh\nK70\nl@uet.vn\n1\n2025",
        "expectedOutput": "DANH SACH SINH VIEN KHOA 2025 :\n20250001 Hoang Minh K70 m@uet.vn\n20250002 Do Linh K70 l@uet.vn"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1\n20201234\nbui  anh\nK65\na@uet.vn\n1\n2021",
        "expectedOutput": "DANH SACH SINH VIEN KHOA 2021 :"
      }
    ]
  },
  {
    "id": 21,
    "code": "OOP21",
    "topic": "Kế thừa lớp Person",
    "difficulty": "Trung bình",
    "title": "[Kế thừa - Đa hình]. Bài 1. Kế thừa lớp Person",
    "description": "Xây dựng lớp Person với các thuộc tính: Tên (≤ 100 ký tự), ngày sinh, địa chỉ và phương thức chuẩn hóa / hiển thị thông tin. Lớp Student kế thừa từ lớp Person và có thêm thuộc tính: mã sinh viên (tự động tăng từ 0001), lớp và GPA. Nhập danh sách N sinh viên từ bàn phím (lưu ý dòng thứ 2 chứa ngày sinh và địa chỉ viết dính liền nhau), chuẩn hóa tên và ngày sinh rồi in ra màn hình.",
    "inputFormat": "Dòng 1 là N: số lượng sinh viên. Các dòng tiếp theo mô tả N sinh viên, mỗi sinh viên gồm 4 dòng:\n- Tên\n- Ngày sinh và địa chỉ viết dính liền (ví dụ `27/8/2004Nam Dinh`)\n- Lớp\n- GPA",
    "outputFormat": "In ra danh sách sinh viên sau khi chuẩn hóa, mã sinh viên tăng tự động từ `0001`, các thông tin cách nhau một dấu cách, điểm GPA in với 2 chữ số sau dấu phẩy.",
    "examplesInline": [
      "Nguyen AnH MaNH | 27/8/2004Nam Dinh | CNTT2 | 2.70 → 0001 Nguyen Anh Manh 27/08/2004 Nam Dinh CNTT2 2.70"
    ],
    "constraints": [
      "1 ≤ N ≤ 1000"
    ],
    "note": "Để tách ngày sinh và địa chỉ bị dính liền (như `27/8/2004Nam Dinh`), duyệt tìm vị trí đầu tiên không phải chữ số và không phải dấu `'/'`: phần trước là ngày sinh, phần từ vị trí đó trở đi là địa chỉ.",
    "hints": [
      "Xây dựng lớp cha `Person(ten='', ngay_sinh='', dia_chi='')` có phương thức `chuan_hoa()` và `__str__()`.",
      "Lớp `Student(Person)` gọi `super().__init__(ten, ngay_sinh, dia_chi)` và bổ sung `ma = f'{idx:04d}'`, `lop`, `gpa`.",
      "Tách dòng 2 bằng vòng lặp tìm chỉ số `k` đầu tiên thỏa `not (line[k].isdigit() or line[k] == '/')`."
    ],
    "starterPython": "import sys\n\n# Viết code hướng đối tượng (class) của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "class Person:\n    def __init__(self, ten: str = \"\", ngay_sinh: str = \"\", dia_chi: str = \"\"):\n        self.ten = ten\n        self.ngay_sinh = ngay_sinh\n        self.dia_chi = dia_chi\n\n    def chuan_hoa(self):\n        self.ten = \" \".join(w.capitalize() for w in self.ten.split())\n        d, m, y = self.ngay_sinh.split(\"/\")\n        self.ngay_sinh = f\"{int(d):02d}/{int(m):02d}/{int(y):04d}\"\n\n    def __str__(self) -> str:\n        return f\"{self.ten} {self.ngay_sinh} {self.dia_chi}\"\n\n\nclass Student(Person):\n    def __init__(self, idx: int, ten: str, ngay_sinh: str, dia_chi: str, lop: str, gpa: float):\n        super().__init__(ten, ngay_sinh, dia_chi)\n        self.ma = f\"{idx:04d}\"\n        self.lop = lop\n        self.gpa = gpa\n        self.chuan_hoa()\n\n    def __str__(self) -> str:\n        return f\"{self.ma} {super().__str__()} {self.lop} {self.gpa:.2f}\"\n\n\ndef tach_ngay_dia_chi(s: str):\n    k = 0\n    while k < len(s) and (s[k].isdigit() or s[k] == \"/\"):\n        k += 1\n    return s[:k], s[k:].strip()\n\n\nif __name__ == \"__main__\":\n    n = int(input().strip())\n    ds = []\n    for i in range(1, n + 1):\n        ten = input().strip()\n        ngay_sinh, dia_chi = tach_ngay_dia_chi(input().strip())\n        lop = input().strip()\n        gpa = float(input().strip())\n        ds.append(Student(i, ten, ngay_sinh, dia_chi, lop, gpa))\n    for st in ds:\n        print(st)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "7\nNguyen AnH MaNH\n27/8/2004Nam Dinh\nCNTT2\n2.70\npham Phuong TuaN\n21/9/2004Nam Dinh\nCNTT1\n2.70\nVu Ngoc NAM\n7/9/2004Nam Dinh\nCNTT2\n3.05\nVu AnH LoNG\n17/12/2004Ha Noi\nCNTT1\n2.80\nNguyen Phuong NAM\n23/6/2004Ha Nam\nHTTT3\n2.80\nLuong AnH NAM\n16/1/2004Thai Binh\nDTVT1\n2.80\nNguyen Phuong HaI\n14/1/2004Nam Dinh\nDTVT1\n3.05",
        "expectedOutput": "0001 Nguyen Anh Manh 27/08/2004 Nam Dinh CNTT2 2.70\n0002 Pham Phuong Tuan 21/09/2004 Nam Dinh CNTT1 2.70\n0003 Vu Ngoc Nam 07/09/2004 Nam Dinh CNTT2 3.05\n0004 Vu Anh Long 17/12/2004 Ha Noi CNTT1 2.80\n0005 Nguyen Phuong Nam 23/06/2004 Ha Nam HTTT3 2.80\n0006 Luong Anh Nam 16/01/2004 Thai Binh DTVT1 2.80\n0007 Nguyen Phuong Hai 14/01/2004 Nam Dinh DTVT1 3.05",
        "explanation": "Tách ngày sinh và địa chỉ từ dòng 2, chuẩn hóa họ tên và ngày sinh dd/mm/yyyy."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "2\ntRAN vAn   hUnG\n1/2/2005Hai Phong\nK68CA\n3.6\nle   thu   HA\n19/10/2004Ha Noi\nK68CB\n3.9",
        "expectedOutput": "0001 Tran Van Hung 01/02/2005 Hai Phong K68CA 3.60\n0002 Le Thu Ha 19/10/2004 Ha Noi K68CB 3.90"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "1\nDO QUOC BAO\n9/11/2003Da Nang\nHTTT1\n4",
        "expectedOutput": "0001 Do Quoc Bao 09/11/2003 Da Nang HTTT1 4.00"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "3\npham A\n3/4/2004Hue\nCNTT1\n2.5\nvu B\n12/5/2004Can Tho\nCNTT2\n3.15\nbui C\n8/12/2004Bac Ninh\nCNTT3\n2.0",
        "expectedOutput": "0001 Pham A 03/04/2004 Hue CNTT1 2.50\n0002 Vu B 12/05/2004 Can Tho CNTT2 3.15\n0003 Bui C 08/12/2004 Bac Ninh CNTT3 2.00"
      }
    ]
  },
  {
    "id": 22,
    "code": "OOP22",
    "topic": "Kế thừa lớp Person",
    "difficulty": "Trung bình",
    "title": "[Kế thừa - Đa hình]. Bài 2. Kế thừa lớp Person và sắp xếp theo tên",
    "description": "Xây dựng lớp Person (tên, ngày sinh, địa chỉ) và lớp Student kế thừa từ Person (thêm mã sinh viên tăng tự động từ 0001, lớp và GPA). Nhập danh sách N sinh viên, chuẩn hóa tên và ngày sinh, sau đó sắp xếp theo thứ tự từ điển của tên tăng dần xét lần lượt theo: Tên → Họ → Tên đệm. Nếu 2 bạn cùng họ tên thì giữ nguyên thứ tự xuất hiện ban đầu.",
    "inputFormat": "Dòng 1 là N: số lượng sinh viên. Các dòng tiếp theo mô tả N sinh viên, mỗi sinh viên gồm 5 dòng: Tên, Ngày sinh, Địa chỉ, Lớp, GPA.",
    "outputFormat": "In ra danh sách sinh viên đã sắp xếp và chuẩn hóa, mã sinh viên tăng tự động từ `0001`, các thông tin cách nhau một dấu cách, GPA in 2 chữ số sau dấu phẩy.",
    "examplesInline": [
      "Tran Phuong Hai, Luong Ngoc Long, Tran Van Long, Nguyen Anh Manh, Pham Duc Tuan, Tran Phuong Tuan"
    ],
    "constraints": [
      "1 ≤ N ≤ 1000"
    ],
    "note": "Trong Python, `list.sort()` sử dụng thuật toán Timsort có tính **ổn định (stable)**, nên khi 2 sinh viên trùng hoàn toàn khóa sắp xếp thì thứ tự xuất hiện ban đầu tự động được giữ nguyên!",
    "hints": [
      "Tạo phương thức `sort_name_key(self)` trong lớp `Person`: tách `parts = self.ten.split()`, trả về `(parts[-1], parts[:-1])` (Tên chính trước, rồi lần lượt Họ và các từ đệm).",
      "Gán mã `0001..` theo thứ tự nhập trước khi sắp xếp.",
      "Gọi `ds.sort(key=lambda st: st.sort_name_key())`."
    ],
    "starterPython": "import sys\n\n# Viết code hướng đối tượng (class) của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "class Person:\n    def __init__(self, ten: str = \"\", ngay_sinh: str = \"\", dia_chi: str = \"\"):\n        self.ten = ten\n        self.ngay_sinh = ngay_sinh\n        self.dia_chi = dia_chi\n\n    def chuan_hoa(self):\n        self.ten = \" \".join(w.capitalize() for w in self.ten.split())\n        d, m, y = self.ngay_sinh.split(\"/\")\n        self.ngay_sinh = f\"{int(d):02d}/{int(m):02d}/{int(y):04d}\"\n\n    def name_key(self):\n        parts = self.ten.split()\n        return (parts[-1], parts[:-1])\n\n    def __str__(self) -> str:\n        return f\"{self.ten} {self.ngay_sinh} {self.dia_chi}\"\n\n\nclass Student(Person):\n    def __init__(self, idx: int, ten: str, ngay_sinh: str, dia_chi: str, lop: str, gpa: float):\n        super().__init__(ten, ngay_sinh, dia_chi)\n        self.ma = f\"{idx:04d}\"\n        self.lop = lop\n        self.gpa = gpa\n        self.chuan_hoa()\n\n    def __str__(self) -> str:\n        return f\"{self.ma} {super().__str__()} {self.lop} {self.gpa:.2f}\"\n\n\nif __name__ == \"__main__\":\n    n = int(input().strip())\n    ds = [\n        Student(\n            i,\n            input().strip(),\n            input().strip(),\n            input().strip(),\n            input().strip(),\n            float(input().strip()),\n        )\n        for i in range(1, n + 1)\n    ]\n    ds.sort(key=lambda st: st.name_key())\n    for st in ds:\n        print(st)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "6\ntrAN Phuong HaI\n17/4/2004\nHa Noi\nDTVT1\n2.50\ntrAN Phuong TuaN\n28/1/2004\nHa Nam\nDTVT1\n2.50\nNguyen AnH MaNH\n11/3/2004\nHa Noi\nCNTT1\n2.70\npham duC TuaN\n21/5/2004\nHa Noi\nDTVT1\n2.50\ntrAN VAn LoNG\n24/6/2004\nHa Noi\nCNTT1\n2.80\nLuong Ngoc LoNG\n12/11/2004\nNam Dinh\nCNTT2\n3.05",
        "expectedOutput": "0001 Tran Phuong Hai 17/04/2004 Ha Noi DTVT1 2.50\n0006 Luong Ngoc Long 12/11/2004 Nam Dinh CNTT2 3.05\n0005 Tran Van Long 24/06/2004 Ha Noi CNTT1 2.80\n0003 Nguyen Anh Manh 11/03/2004 Ha Noi CNTT1 2.70\n0004 Pham Duc Tuan 21/05/2004 Ha Noi DTVT1 2.50\n0002 Tran Phuong Tuan 28/01/2004 Ha Nam DTVT1 2.50",
        "explanation": "Sắp xếp theo Tên (Hai < Long < Manh < Tuan), cùng Tên thì xét Họ và Đệm."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "4\nnguyen van an\n1/1/2004\nHa Noi\nCNTT1\n3.1\nNGUYEN VAN AN\n2/2/2004\nHa Nam\nCNTT2\n3.5\nle van an\n3/3/2004\nHue\nCNTT3\n2.9\nnguyen anh an\n4/4/2004\nDa Nang\nCNTT1\n3.8",
        "expectedOutput": "0003 Le Van An 03/03/2004 Hue CNTT3 2.90\n0004 Nguyen Anh An 04/04/2004 Da Nang CNTT1 3.80\n0001 Nguyen Van An 01/01/2004 Ha Noi CNTT1 3.10\n0002 Nguyen Van An 02/02/2004 Ha Nam CNTT2 3.50"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "3\nTran Bao\n5/6/2004\nNam Dinh\nK68\n3.0\nAn Bao\n7/8/2004\nHai Phong\nK68\n2.8\nLe Anh\n9/10/2004\nThai Binh\nK68\n3.4",
        "expectedOutput": "0003 Le Anh 09/10/2004 Thai Binh K68 3.40\n0002 An Bao 07/08/2004 Hai Phong K68 2.80\n0001 Tran Bao 05/06/2004 Nam Dinh K68 3.00"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "1\nhoang   minh   duc\n9/9/2004\nHa Noi\nK68CA\n4",
        "expectedOutput": "0001 Hoang Minh Duc 09/09/2004 Ha Noi K68CA 4.00"
      }
    ]
  },
  {
    "id": 23,
    "code": "OOP23",
    "topic": "Kế thừa lớp Person",
    "difficulty": "Trung bình",
    "title": "[Kế thừa - Đa hình]. Bài 3. Sinh Viên và Giáo Viên",
    "description": "Trường đại học XYZ cần quản lý hai đối tượng là Sinh viên (mã bắt đầu bằng `SV`, tên, ngày sinh, địa chỉ, lớp, GPA) và Giáo viên (mã bắt đầu bằng `GV`, tên, ngày sinh, địa chỉ, khoa, lương). Đọc danh sách N đối tượng, chuẩn hóa tên và ngày sinh, sau đó in ra danh sách giáo viên trước rồi đến danh sách sinh viên (giữ nguyên thứ tự nhập của mỗi nhóm).",
    "inputFormat": "Dòng đầu tiên là N: tổng số giáo viên và sinh viên. N đối tượng tiếp theo, mỗi đối tượng gồm 6 dòng:\n- Nếu mã bắt đầu bằng `GV`: mã, tên, ngày sinh, địa chỉ, khoa, lương.\n- Nếu mã bắt đầu bằng `SV`: mã, tên, ngày sinh, địa chỉ, lớp, điểm GPA.",
    "outputFormat": "Đầu tiên in dòng `DANH SACH GIAO VIEN :` và từng giáo viên trên 1 dòng. Tiếp theo in dòng `DANH SACH SINH VIEN :` và từng sinh viên trên 1 dòng (GPA in 2 chữ số sau dấu phẩy).",
    "examplesInline": [
      "9 đối tượng (3 GV, 6 SV) → in tiêu đề `DANH SACH GIAO VIEN :` + 3 GV, sau đó `DANH SACH SINH VIEN :` + 6 SV"
    ],
    "constraints": [
      "1 ≤ N ≤ 1000"
    ],
    "note": "Thiết kế lớp cha `Person(ma, ten, ngay_sinh, dia_chi)` và hai lớp con `Teacher(Person)` và `Student(Person)` cùng ghi đè phương thức `__str__()`.",
    "hints": [
      "Kiểm tra `ma.startswith('GV')` để tạo đối tượng `Teacher` và ngược lại tạo `Student`.",
      "Chuẩn hóa tên và ngày sinh trong lớp cha `Person` để cả hai lớp con đều kế thừa tự động.",
      "Tách thành hai danh sách `ds_gv` và `ds_sv`, in tiêu đề và danh sách giáo viên trước rồi đến sinh viên."
    ],
    "starterPython": "import sys\n\n# Viết code hướng đối tượng (class) của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "class Person:\n    def __init__(self, ma: str, ten: str, ngay_sinh: str, dia_chi: str):\n        self.ma = ma\n        self.ten = \" \".join(w.capitalize() for w in ten.split())\n        d, m, y = ngay_sinh.split(\"/\")\n        self.ngay_sinh = f\"{int(d):02d}/{int(m):02d}/{int(y):04d}\"\n        self.dia_chi = dia_chi\n\n    def __str__(self) -> str:\n        return f\"{self.ma} {self.ten} {self.ngay_sinh} {self.dia_chi}\"\n\n\nclass Teacher(Person):\n    def __init__(self, ma: str, ten: str, ngay_sinh: str, dia_chi: str, khoa: str, luong: int):\n        super().__init__(ma, ten, ngay_sinh, dia_chi)\n        self.khoa = khoa\n        self.luong = luong\n\n    def __str__(self) -> str:\n        return f\"{super().__str__()} {self.khoa} {self.luong}\"\n\n\nclass Student(Person):\n    def __init__(self, ma: str, ten: str, ngay_sinh: str, dia_chi: str, lop: str, gpa: float):\n        super().__init__(ma, ten, ngay_sinh, dia_chi)\n        self.lop = lop\n        self.gpa = gpa\n\n    def __str__(self) -> str:\n        return f\"{super().__str__()} {self.lop} {self.gpa:.2f}\"\n\n\nif __name__ == \"__main__\":\n    n = int(input().strip())\n    gvs, svs = [], []\n    for _ in range(n):\n        ma = input().strip()\n        ten = input().strip()\n        ns = input().strip()\n        dc = input().strip()\n        f5 = input().strip()\n        f6 = input().strip()\n        if ma.startswith(\"GV\"):\n            gvs.append(Teacher(ma, ten, ns, dc, f5, int(f6)))\n        else:\n            svs.append(Student(ma, ten, ns, dc, f5, float(f6)))\n    print(\"DANH SACH GIAO VIEN :\")\n    for gv in gvs:\n        print(gv)\n    print(\"DANH SACH SINH VIEN :\")\n    for sv in svs:\n        print(sv)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "9\nGV1\nNguyen duC TuaN\n4/6/1977\nThai Binh\nCNTT\n12000000\nSV2\nLuong VAn HaI\n1/6/2004\nThai Binh\nCNTT2\n2.50\nSV3\nNguyen AnH MaNH\n14/2/2004\nThai Binh\nCNTT2\n2.50\nGV4\nNguyen AnH HaI\n20/3/1974\nHa Nam\nKT\n20000000\nSV5\npham AnH MaNH\n8/5/2004\nHa Nam\nCNTT1\n2.70\nSV6\npham Phuong MaNH\n18/7/2004\nHa Noi\nCNTT2\n2.50\nGV7\ntrAN Phuong LoNG\n6/2/1979\nHa Noi\nATTT\n20000000\nSV8\nNguyen VAn HaI\n25/8/2004\nNam Dinh\nCNTT2\n2.70\nSV9\nLuong Ngoc HaI\n16/11/2004\nHa Noi\nCNTT1\n3.20",
        "expectedOutput": "DANH SACH GIAO VIEN :\nGV1 Nguyen Duc Tuan 04/06/1977 Thai Binh CNTT 12000000\nGV4 Nguyen Anh Hai 20/03/1974 Ha Nam KT 20000000\nGV7 Tran Phuong Long 06/02/1979 Ha Noi ATTT 20000000\nDANH SACH SINH VIEN :\nSV2 Luong Van Hai 01/06/2004 Thai Binh CNTT2 2.50\nSV3 Nguyen Anh Manh 14/02/2004 Thai Binh CNTT2 2.50\nSV5 Pham Anh Manh 08/05/2004 Ha Nam CNTT1 2.70\nSV6 Pham Phuong Manh 18/07/2004 Ha Noi CNTT2 2.50\nSV8 Nguyen Van Hai 25/08/2004 Nam Dinh CNTT2 2.70\nSV9 Luong Ngoc Hai 16/11/2004 Ha Noi CNTT1 3.20",
        "explanation": "Phân nhóm GV và SV theo tiền tố mã, chuẩn hóa tên + ngày sinh và in hai danh sách riêng."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "3\nSV10\ntran minh anh\n5/9/2005\nHa Noi\nK68CA\n3.8\nGV20\nle quang huy\n1/2/1980\nDa Nang\nKHMT\n15000000\nSV11\npham duc nam\n12/12/2004\nHue\nK68CB\n3",
        "expectedOutput": "DANH SACH GIAO VIEN :\nGV20 Le Quang Huy 01/02/1980 Da Nang KHMT 15000000\nDANH SACH SINH VIEN :\nSV10 Tran Minh Anh 05/09/2005 Ha Noi K68CA 3.80\nSV11 Pham Duc Nam 12/12/2004 Hue K68CB 3.00"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2\nSV1\nnguyen an\n1/1/2004\nHa Noi\nCNTT1\n2.95\nSV2\ntran binh\n2/2/2004\nHa Nam\nCNTT2\n3.4",
        "expectedOutput": "DANH SACH GIAO VIEN :\nDANH SACH SINH VIEN :\nSV1 Nguyen An 01/01/2004 Ha Noi CNTT1 2.95\nSV2 Tran Binh 02/02/2004 Ha Nam CNTT2 3.40"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "2\nGV1\nhoang mai\n3/3/1985\nHai Phong\nCNTT\n18000000\nGV2\ndo hung\n4/4/1982\nNam Dinh\nDTVT\n22000000",
        "expectedOutput": "DANH SACH GIAO VIEN :\nGV1 Hoang Mai 03/03/1985 Hai Phong CNTT 18000000\nGV2 Do Hung 04/04/1982 Nam Dinh DTVT 22000000\nDANH SACH SINH VIEN :"
      }
    ]
  },
  {
    "id": 24,
    "code": "OOP24",
    "topic": "Kế thừa lớp Person",
    "difficulty": "Trung bình",
    "title": "[Kế thừa - Đa hình]. Bài 4. Truy vấn sinh viên, giáo viên",
    "description": "Trường đại học XYZ quản lý sinh viên (mã `SV*`, tên, ngày sinh, địa chỉ, lớp, GPA) và giáo viên (mã `GV*`, tên, ngày sinh, địa chỉ, khoa, lương, lớp phụ trách chủ nhiệm). Đọc danh sách N đối tượng, chuẩn hóa tên và ngày sinh, sau đó liệt kê các giáo viên và sinh viên có địa chỉ trùng với địa chỉ cần tìm kiếm.",
    "inputFormat": "Dòng đầu tiên là N. Tiếp theo là thông tin của N đối tượng:\n- Sinh viên (`SV*`): gồm **6 dòng** (mã, tên, ngày sinh, địa chỉ, lớp, GPA).\n- Giáo viên (`GV*`): gồm **7 dòng** (mã, tên, ngày sinh, địa chỉ, khoa, lương, lớp chủ nhiệm).\nDòng cuối cùng của input là địa chỉ cần tìm kiếm.",
    "outputFormat": "Đầu tiên in `DANH SACH GIAO VIEN CO DIA CHI TAI {dia_chi} :` cùng các giáo viên thỏa mãn (lưu ý **không in** lớp chủ nhiệm của giáo viên). Tiếp theo in `DANH SACH SINH VIEN CO DIA CHI TAI {dia_chi} :` cùng các sinh viên thỏa mãn (GPA 2 chữ số thập phân).",
    "examplesInline": [
      "Truy vấn `Ha Noi` → không có GV nào ở Ha Noi, có 1 SV là SV6 Luong Duc Long"
    ],
    "constraints": [
      "1 ≤ N ≤ 1000"
    ],
    "note": "Cẩn thận đọc đủ **7 dòng** cho mỗi đối tượng Giáo viên (bao gồm dòng lớp phụ trách) nhưng khi in thông tin Giáo viên thì **không in** lớp phụ trách này.",
    "hints": [
      "Sau khi đọc `ma = input().strip()`, kiểm tra `ma.startswith('GV')`: nếu đúng thì đọc thêm 6 dòng nữa (tổng 7 dòng); nếu `SV` thì đọc thêm 5 dòng nữa (tổng 6 dòng).",
      "Dòng cuối cùng sau vòng lặp N đối tượng là `dia_chi_q`.",
      "In đúng 2 dòng tiêu đề `DANH SACH GIAO VIEN CO DIA CHI TAI {dia_chi_q} :` và `DANH SACH SINH VIEN CO DIA CHI TAI {dia_chi_q} :` ngay cả khi danh sách lọc rỗng."
    ],
    "starterPython": "import sys\n\n# Viết code hướng đối tượng (class) của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "class Person:\n    def __init__(self, ma: str, ten: str, ngay_sinh: str, dia_chi: str):\n        self.ma = ma\n        self.ten = \" \".join(w.capitalize() for w in ten.split())\n        d, m, y = ngay_sinh.split(\"/\")\n        self.ngay_sinh = f\"{int(d):02d}/{int(m):02d}/{int(y):04d}\"\n        self.dia_chi = dia_chi\n\n    def __str__(self) -> str:\n        return f\"{self.ma} {self.ten} {self.ngay_sinh} {self.dia_chi}\"\n\n\nclass Teacher(Person):\n    def __init__(self, ma: str, ten: str, ngay_sinh: str, dia_chi: str, khoa: str, luong: int, lop_cn: str):\n        super().__init__(ma, ten, ngay_sinh, dia_chi)\n        self.khoa = khoa\n        self.luong = luong\n        self.lop_cn = lop_cn\n\n    def __str__(self) -> str:\n        return f\"{super().__str__()} {self.khoa} {self.luong}\"\n\n\nclass Student(Person):\n    def __init__(self, ma: str, ten: str, ngay_sinh: str, dia_chi: str, lop: str, gpa: float):\n        super().__init__(ma, ten, ngay_sinh, dia_chi)\n        self.lop = lop\n        self.gpa = gpa\n\n    def __str__(self) -> str:\n        return f\"{super().__str__()} {self.lop} {self.gpa:.2f}\"\n\n\nif __name__ == \"__main__\":\n    n = int(input().strip())\n    gvs, svs = [], []\n    for _ in range(n):\n        ma = input().strip()\n        ten = input().strip()\n        ns = input().strip()\n        dc = input().strip()\n        if ma.startswith(\"GV\"):\n            khoa = input().strip()\n            luong = int(input().strip())\n            lop_cn = input().strip()\n            gvs.append(Teacher(ma, ten, ns, dc, khoa, luong, lop_cn))\n        else:\n            lop = input().strip()\n            gpa = float(input().strip())\n            svs.append(Student(ma, ten, ns, dc, lop, gpa))\n    addr = input().strip()\n    print(f\"DANH SACH GIAO VIEN CO DIA CHI TAI {addr} :\")\n    for gv in gvs:\n        if gv.dia_chi == addr:\n            print(gv)\n    print(f\"DANH SACH SINH VIEN CO DIA CHI TAI {addr} :\")\n    for sv in svs:\n        if sv.dia_chi == addr:\n            print(sv)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "7\nGV1\ntrAN duC TuaN\n7/4/1974\nThai Binh\nATTT\n20000000\nCNTT1\nSV2\ntrAN AnH MaNH\n27/10/2004\nHa Nam\nDTVT1\n2.50\nSV3\npham Phuong NAM\n8/8/2004\nThai Binh\nDTVT2\n2.50\nGV4\ntrAN AnH MaNH\n24/5/1972\nHa Nam\nATTT\n12000000\nDTVT2\nSV5\ntrAN Phuong LoNG\n8/12/2004\nHa Nam\nATTT3\n2.50\nSV6\nLuong duC LoNG\n23/1/2004\nHa Noi\nDTVT2\n3.20\nGV7\nLuong AnH TuaN\n18/10/1972\nHa Nam\nCo khi\n20000000\nDTVT1\nHa Noi",
        "expectedOutput": "DANH SACH GIAO VIEN CO DIA CHI TAI Ha Noi :\nDANH SACH SINH VIEN CO DIA CHI TAI Ha Noi :\nSV6 Luong Duc Long 23/01/2004 Ha Noi DTVT2 3.20",
        "explanation": "Đọc 7 dòng cho mỗi GV, 6 dòng cho mỗi SV rồi lọc theo địa chỉ Ha Noi."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "4\nGV1\nnguyen minh\n1/5/1980\nHa Noi\nCNTT\n25000000\nCNTT1\nSV2\ntran lan\n6/7/2004\nHa Noi\nCNTT1\n3.7\nGV3\nle hung\n8/9/1978\nHa Noi\nHTTT\n18000000\nHTTT1\nSV4\npham nam\n2/3/2004\nHai Phong\nCNTT2\n3.1\nHa Noi",
        "expectedOutput": "DANH SACH GIAO VIEN CO DIA CHI TAI Ha Noi :\nGV1 Nguyen Minh 01/05/1980 Ha Noi CNTT 25000000\nGV3 Le Hung 08/09/1978 Ha Noi HTTT 18000000\nDANH SACH SINH VIEN CO DIA CHI TAI Ha Noi :\nSV2 Tran Lan 06/07/2004 Ha Noi CNTT1 3.70"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2\nGV1\ndo anh\n4/5/1985\nDa Nang\nKHMT\n19000000\nK68\nSV2\nvu duc\n9/10/2005\nHue\nK68\n3.25\nHa Nam",
        "expectedOutput": "DANH SACH GIAO VIEN CO DIA CHI TAI Ha Nam :\nDANH SACH SINH VIEN CO DIA CHI TAI Ha Nam :"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "3\nGV1\nbui tuan\n10/11/1979\nNam Dinh\nDTVT\n21000000\nDTVT1\nSV2\nhoang ha\n3/4/2004\nNam Dinh\nDTVT1\n2.85\nSV3\nngo linh\n5/6/2004\nNam Dinh\nDTVT2\n3.6\nNam Dinh",
        "expectedOutput": "DANH SACH GIAO VIEN CO DIA CHI TAI Nam Dinh :\nGV1 Bui Tuan 10/11/1979 Nam Dinh DTVT 21000000\nDANH SACH SINH VIEN CO DIA CHI TAI Nam Dinh :\nSV2 Hoang Ha 03/04/2004 Nam Dinh DTVT1 2.85\nSV3 Ngo Linh 05/06/2004 Nam Dinh DTVT2 3.60"
      }
    ]
  },
  {
    "id": 25,
    "code": "OOP25",
    "topic": "Kế thừa lớp Person",
    "difficulty": "Trung bình",
    "title": "[Kế thừa - Đa hình]. Bài 5. Sắp xếp theo lương, Gpa",
    "description": "Trường đại học XYZ quản lý sinh viên (mã `SV*`, tên, ngày sinh, địa chỉ, lớp, GPA) và giáo viên (mã `GV*`, tên, ngày sinh, địa chỉ, khoa, lương). Đọc danh sách N đối tượng, chuẩn hóa tên và ngày sinh, sau đó in ra danh sách giáo viên sắp xếp theo lương giảm dần (cùng lương xếp theo mã tăng dần từ điển), tiếp theo in danh sách sinh viên sắp xếp theo GPA giảm dần (cùng GPA xếp theo mã tăng dần từ điển).",
    "inputFormat": "Dòng đầu tiên là N. Tiếp theo là N đối tượng, mỗi đối tượng gồm 6 dòng (GV: mã, tên, ngày sinh, địa chỉ, khoa, lương; SV: mã, tên, ngày sinh, địa chỉ, lớp, GPA).",
    "outputFormat": "In `DANH SACH GIAO VIEN :` kèm danh sách giáo viên đã sắp xếp, sau đó in `DANH SACH SINH VIEN :` kèm danh sách sinh viên đã sắp xếp (GPA 2 chữ số thập phân).",
    "examplesInline": [
      "GV4 (25000000) → GV1 (18000000); SV3 (3.05) → SV2 (2.70) → SV5 (2.50)"
    ],
    "constraints": [
      "1 ≤ N ≤ 1000"
    ],
    "note": "Sắp xếp GV theo `(-gv.luong, gv.ma)` và SV theo `(-sv.gpa, sv.ma)`.",
    "hints": [
      "Tái sử dụng phân cấp lớp `Person` → `Teacher` và `Student` từ Bài 3.",
      "Sắp xếp `gvs.sort(key=lambda gv: (-gv.luong, gv.ma))`.",
      "Sắp xếp `svs.sort(key=lambda sv: (-sv.gpa, sv.ma))` rồi in hai nhóm kèm dòng tiêu đề."
    ],
    "starterPython": "import sys\n\n# Viết code hướng đối tượng (class) của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "class Person:\n    def __init__(self, ma: str, ten: str, ngay_sinh: str, dia_chi: str):\n        self.ma = ma\n        self.ten = \" \".join(w.capitalize() for w in ten.split())\n        d, m, y = ngay_sinh.split(\"/\")\n        self.ngay_sinh = f\"{int(d):02d}/{int(m):02d}/{int(y):04d}\"\n        self.dia_chi = dia_chi\n\n    def __str__(self) -> str:\n        return f\"{self.ma} {self.ten} {self.ngay_sinh} {self.dia_chi}\"\n\n\nclass Teacher(Person):\n    def __init__(self, ma: str, ten: str, ngay_sinh: str, dia_chi: str, khoa: str, luong: int):\n        super().__init__(ma, ten, ngay_sinh, dia_chi)\n        self.khoa = khoa\n        self.luong = luong\n\n    def __str__(self) -> str:\n        return f\"{super().__str__()} {self.khoa} {self.luong}\"\n\n\nclass Student(Person):\n    def __init__(self, ma: str, ten: str, ngay_sinh: str, dia_chi: str, lop: str, gpa: float):\n        super().__init__(ma, ten, ngay_sinh, dia_chi)\n        self.lop = lop\n        self.gpa = gpa\n\n    def __str__(self) -> str:\n        return f\"{super().__str__()} {self.lop} {self.gpa:.2f}\"\n\n\nif __name__ == \"__main__\":\n    n = int(input().strip())\n    gvs, svs = [], []\n    for _ in range(n):\n        ma = input().strip()\n        ten = input().strip()\n        ns = input().strip()\n        dc = input().strip()\n        f5 = input().strip()\n        f6 = input().strip()\n        if ma.startswith(\"GV\"):\n            gvs.append(Teacher(ma, ten, ns, dc, f5, int(f6)))\n        else:\n            svs.append(Student(ma, ten, ns, dc, f5, float(f6)))\n    gvs.sort(key=lambda gv: (-gv.luong, gv.ma))\n    svs.sort(key=lambda sv: (-sv.gpa, sv.ma))\n    print(\"DANH SACH GIAO VIEN :\")\n    for gv in gvs:\n        print(gv)\n    print(\"DANH SACH SINH VIEN :\")\n    for sv in svs:\n        print(sv)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5\nGV1\npham duC LoNG\n4/3/1976\nHa Nam\nCNTT\n18000000\nSV2\nVu AnH LoNG\n3/11/2004\nHai Duong\nDTVT1\n2.70\nSV3\ntrAN AnH NAM\n27/11/2004\nNam Dinh\nATTT3\n3.05\nGV4\nNguyen VAn MaNH\n12/4/1978\nHa Noi\nCo khi\n25000000\nSV5\nLuong Phuong HaI\n3/4/2004\nNam Dinh\nDTVT2\n2.50",
        "expectedOutput": "DANH SACH GIAO VIEN :\nGV4 Nguyen Van Manh 12/04/1978 Ha Noi Co khi 25000000\nGV1 Pham Duc Long 04/03/1976 Ha Nam CNTT 18000000\nDANH SACH SINH VIEN :\nSV3 Tran Anh Nam 27/11/2004 Nam Dinh ATTT3 3.05\nSV2 Vu Anh Long 03/11/2004 Hai Duong DTVT1 2.70\nSV5 Luong Phuong Hai 03/04/2004 Nam Dinh DTVT2 2.50",
        "explanation": "GV sắp xếp lương giảm dần (25M > 18M); SV sắp xếp GPA giảm dần (3.05 > 2.70 > 2.50)."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "4\nGV2\ntran b\n1/1/1980\nHa Noi\nCNTT\n20000000\nGV1\nnguyen a\n2/2/1981\nHa Noi\nCNTT\n20000000\nSV4\npham d\n3/3/2004\nHa Nam\nCNTT1\n3.5\nSV2\nle c\n4/4/2004\nHa Nam\nCNTT2\n3.5",
        "expectedOutput": "DANH SACH GIAO VIEN :\nGV1 Nguyen A 02/02/1981 Ha Noi CNTT 20000000\nGV2 Tran B 01/01/1980 Ha Noi CNTT 20000000\nDANH SACH SINH VIEN :\nSV2 Le C 04/04/2004 Ha Nam CNTT2 3.50\nSV4 Pham D 03/03/2004 Ha Nam CNTT1 3.50"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "3\nSV10\nhoang x\n5/6/2005\nHue\nK68\n3.2\nSV2\ndo y\n7/8/2005\nHue\nK68\n3.2\nGV1\nvu z\n9/10/1975\nDa Nang\nKT\n30000000",
        "expectedOutput": "DANH SACH GIAO VIEN :\nGV1 Vu Z 09/10/1975 Da Nang KT 30000000\nDANH SACH SINH VIEN :\nSV10 Hoang X 05/06/2005 Hue K68 3.20\nSV2 Do Y 07/08/2005 Hue K68 3.20"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "2\nGV5\nngo m\n1/2/1988\nThai Binh\nATTT\n15000000\nGV12\nbui n\n3/4/1982\nThai Binh\nATTT\n15000000",
        "expectedOutput": "DANH SACH GIAO VIEN :\nGV12 Bui N 03/04/1982 Thai Binh ATTT 15000000\nGV5 Ngo M 01/02/1988 Thai Binh ATTT 15000000\nDANH SACH SINH VIEN :"
      }
    ]
  },
  {
    "id": 26,
    "code": "OOP26",
    "topic": "Kế thừa lớp Person",
    "difficulty": "Trung bình",
    "title": "[Kế thừa - Đa hình]. Bài 6. Giáo viên chủ nhiệm",
    "description": "Trường đại học XYZ quản lý sinh viên (mã `SV*`, tên, ngày sinh, địa chỉ, lớp, GPA) và giáo viên (mã `GV*`, tên, ngày sinh, địa chỉ, khoa, lương, lớp phụ trách). Đọc danh sách N đối tượng, chuẩn hóa tên và ngày sinh, sau đó hiển thị các giáo viên phụ trách và các sinh viên thuộc về lớp cần truy vấn.",
    "inputFormat": "Dòng đầu tiên là N. Tiếp theo là N đối tượng:\n- Sinh viên (`SV*`): gồm **6 dòng** (mã, tên, ngày sinh, địa chỉ, lớp, GPA).\n- Giáo viên (`GV*`): gồm **7 dòng** (mã, tên, ngày sinh, địa chỉ, khoa, lương, lớp phụ trách).\nDòng cuối cùng là tên lớp cần truy vấn.",
    "outputFormat": "Đầu tiên in `DANH SACH GIAO VIEN PHU TRACH LOP {lop} :` và danh sách giáo viên phụ trách lớp đó (bao gồm đầy đủ cả **lớp phụ trách** ở cuối). Tiếp theo in `DANH SACH SINH VIEN LOP {lop} :` và danh sách sinh viên thuộc lớp đó (GPA 2 chữ số thập phân).",
    "examplesInline": [
      "Truy vấn `CNTT1` → GV1 (phụ trách CNTT1) và SV5, SV8 (lớp CNTT1)"
    ],
    "constraints": [
      "1 ≤ N ≤ 1000"
    ],
    "note": "Khác với Bài 4, ở Bài 6 khi in thông tin Giáo viên **có in** thêm tên lớp phụ trách ở cuối dòng.",
    "hints": [
      "Đọc 7 dòng cho mỗi `GV` và 6 dòng cho mỗi `SV`; dòng cuối là `lop_q`.",
      "Trong `Teacher.__str__()`, trả về `f'{super().__str__()} {self.khoa} {self.luong} {self.lop_cn}'`.",
      "Lọc `gv.lop_cn == lop_q` và `sv.lop == lop_q` theo đúng thứ tự xuất hiện ban đầu."
    ],
    "starterPython": "import sys\n\n# Viết code hướng đối tượng (class) của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "class Person:\n    def __init__(self, ma: str, ten: str, ngay_sinh: str, dia_chi: str):\n        self.ma = ma\n        self.ten = \" \".join(w.capitalize() for w in ten.split())\n        d, m, y = ngay_sinh.split(\"/\")\n        self.ngay_sinh = f\"{int(d):02d}/{int(m):02d}/{int(y):04d}\"\n        self.dia_chi = dia_chi\n\n    def __str__(self) -> str:\n        return f\"{self.ma} {self.ten} {self.ngay_sinh} {self.dia_chi}\"\n\n\nclass Teacher(Person):\n    def __init__(self, ma: str, ten: str, ngay_sinh: str, dia_chi: str, khoa: str, luong: int, lop_cn: str):\n        super().__init__(ma, ten, ngay_sinh, dia_chi)\n        self.khoa = khoa\n        self.luong = luong\n        self.lop_cn = lop_cn\n\n    def __str__(self) -> str:\n        return f\"{super().__str__()} {self.khoa} {self.luong} {self.lop_cn}\"\n\n\nclass Student(Person):\n    def __init__(self, ma: str, ten: str, ngay_sinh: str, dia_chi: str, lop: str, gpa: float):\n        super().__init__(ma, ten, ngay_sinh, dia_chi)\n        self.lop = lop\n        self.gpa = gpa\n\n    def __str__(self) -> str:\n        return f\"{super().__str__()} {self.lop} {self.gpa:.2f}\"\n\n\nif __name__ == \"__main__\":\n    n = int(input().strip())\n    gvs, svs = [], []\n    for _ in range(n):\n        ma = input().strip()\n        ten = input().strip()\n        ns = input().strip()\n        dc = input().strip()\n        if ma.startswith(\"GV\"):\n            khoa = input().strip()\n            luong = int(input().strip())\n            lop_cn = input().strip()\n            gvs.append(Teacher(ma, ten, ns, dc, khoa, luong, lop_cn))\n        else:\n            lop = input().strip()\n            gpa = float(input().strip())\n            svs.append(Student(ma, ten, ns, dc, lop, gpa))\n    lop_q = input().strip()\n    print(f\"DANH SACH GIAO VIEN PHU TRACH LOP {lop_q} :\")\n    for gv in gvs:\n        if gv.lop_cn == lop_q:\n            print(gv)\n    print(f\"DANH SACH SINH VIEN LOP {lop_q} :\")\n    for sv in svs:\n        if sv.lop == lop_q:\n            print(sv)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "8\nGV1\nNguyen VAn TuaN\n6/2/1975\nNam Dinh\nDTVT\n25000000\nCNTT1\nSV2\nVu AnH MaNH\n13/10/2004\nHa Noi\nHTTT3\n2.70\nSV3\ntrAN Phuong TuaN\n5/9/2004\nHai Duong\nATTT2\n2.80\nGV4\ntrAN duC HaI\n14/12/1973\nHa Nam\nCo khi\n25000000\nCNTT2\nSV5\nNguyen Ngoc TuaN\n13/11/2004\nHai Duong\nCNTT1\n3.05\nSV6\nLuong duC LoNG\n6/1/2004\nHai Duong\nCNTT2\n2.70\nGV7\nNguyen Phuong TuaN\n4/12/1974\nNam Dinh\nCo khi\n12000000\nDTVT1\nSV8\nLuong duC NAM\n3/2/2004\nHa Noi\nCNTT1\n2.50\nCNTT1",
        "expectedOutput": "DANH SACH GIAO VIEN PHU TRACH LOP CNTT1 :\nGV1 Nguyen Van Tuan 06/02/1975 Nam Dinh DTVT 25000000 CNTT1\nDANH SACH SINH VIEN LOP CNTT1 :\nSV5 Nguyen Ngoc Tuan 13/11/2004 Hai Duong CNTT1 3.05\nSV8 Luong Duc Nam 03/02/2004 Ha Noi CNTT1 2.50",
        "explanation": "Lọc các GV phụ trách CNTT1 (in kèm tên lớp) và các SV thuộc lớp CNTT1."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "4\nGV1\ntran van a\n1/2/1978\nHa Noi\nCNTT\n20000000\nK68CA\nGV2\nle thi b\n3/4/1982\nHa Nam\nCNTT\n22000000\nK68CA\nSV3\npham duc c\n5/6/2005\nHa Noi\nK68CA\n3.9\nSV4\nhoang van d\n7/8/2005\nHue\nK68CB\n3.2\nK68CA",
        "expectedOutput": "DANH SACH GIAO VIEN PHU TRACH LOP K68CA :\nGV1 Tran Van A 01/02/1978 Ha Noi CNTT 20000000 K68CA\nGV2 Le Thi B 03/04/1982 Ha Nam CNTT 22000000 K68CA\nDANH SACH SINH VIEN LOP K68CA :\nSV3 Pham Duc C 05/06/2005 Ha Noi K68CA 3.90"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2\nGV1\ndo anh\n9/10/1980\nDa Nang\nHTTT\n18000000\nHTTT1\nSV2\nvu binh\n11/12/2004\nDa Nang\nHTTT2\n2.9\nCNTT9",
        "expectedOutput": "DANH SACH GIAO VIEN PHU TRACH LOP CNTT9 :\nDANH SACH SINH VIEN LOP CNTT9 :"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "3\nSV1\nbui an\n2/3/2004\nHai Phong\nDTVT1\n3.4\nGV2\nngo hung\n4/5/1979\nHai Phong\nDTVT\n19000000\nDTVT2\nSV3\nnguyen mai\n6/7/2004\nHai Phong\nDTVT1\n3.75\nDTVT1",
        "expectedOutput": "DANH SACH GIAO VIEN PHU TRACH LOP DTVT1 :\nDANH SACH SINH VIEN LOP DTVT1 :\nSV1 Bui An 02/03/2004 Hai Phong DTVT1 3.40\nSV3 Nguyen Mai 06/07/2004 Hai Phong DTVT1 3.75"
      }
    ]
  },
  {
    "id": 27,
    "code": "OOP27",
    "topic": "Kế thừa & Đa hình Vehicle",
    "difficulty": "Dễ",
    "title": "[Kế thừa - Đa hình]. Bài 7. Vehicle",
    "description": "Một cửa hàng bán ô tô, xe máy cần quản lý hai loại phương tiện: Xe máy (mã bắt đầu bằng `XM`, tên xe, hãng, màu sắc, tốc độ tối đa, giá bán) và Xe ô tô (mã bắt đầu bằng `OTO`, tên xe, hãng, màu sắc, mã lực, giá bán). Nhập danh sách N phương tiện và liệt kê các xe thuộc hãng cần tìm kiếm (danh sách ô tô liệt kê trước danh sách xe máy, mỗi nhóm giữ nguyên thứ tự xuất hiện).",
    "inputFormat": "Dòng đầu tiên chứa N: số lượng phương tiện. N phương tiện tiếp theo mỗi xe gồm 6 dòng: mã xe, tên xe, hãng, màu sắc, tốc độ tối đa (với XM) hoặc mã lực (với OTO), giá bán. Dòng cuối cùng là tên hãng xe cần tìm kiếm.",
    "outputFormat": "In dòng tiêu đề `DANH SACH XE HANG {hang} :`, sau đó in lần lượt các ô tô rồi đến các xe máy có hãng trùng với hãng tìm kiếm (mỗi thông tin cách nhau một dấu cách).",
    "examplesInline": [
      "6 phương tiện, tìm hãng `NISSAN` → `DANH SACH XE HANG NISSAN :` rồi `OTO1 TU2 NISSAN Do 186 1200`"
    ],
    "constraints": [
      "1 ≤ N ≤ 1000"
    ],
    "note": "Khai báo lớp cha `Vehicle(ma, ten, hang, mau, gia)` và hai lớp con `Oto(Vehicle)` (thêm `ma_luc`) và `XeMay(Vehicle)` (thêm `toc_do`).",
    "hints": [
      "Dùng `ma.startswith('OTO')` để phân loại vào danh sách `otos` và ngược lại vào `xms`.",
      "Đọc tên hãng cần tìm ở dòng cuối cùng sau khi đọc hết N xe.",
      "In `f'DANH SACH XE HANG {hang_q} :'`, duyệt `otos` in xe có `x.hang == hang_q`, sau đó duyệt `xms` in xe có `x.hang == hang_q`."
    ],
    "starterPython": "import sys\n\n# Viết code hướng đối tượng (class) của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "class Vehicle:\n    def __init__(self, ma: str, ten: str, hang: str, mau: str, gia: int):\n        self.ma = ma\n        self.ten = ten\n        self.hang = hang\n        self.mau = mau\n        self.gia = gia\n\n\nclass Oto(Vehicle):\n    def __init__(self, ma: str, ten: str, hang: str, mau: str, ma_luc: int, gia: int):\n        super().__init__(ma, ten, hang, mau, gia)\n        self.ma_luc = ma_luc\n\n    def __str__(self) -> str:\n        return f\"{self.ma} {self.ten} {self.hang} {self.mau} {self.ma_luc} {self.gia}\"\n\n\nclass XeMay(Vehicle):\n    def __init__(self, ma: str, ten: str, hang: str, mau: str, toc_do: int, gia: int):\n        super().__init__(ma, ten, hang, mau, gia)\n        self.toc_do = toc_do\n\n    def __str__(self) -> str:\n        return f\"{self.ma} {self.ten} {self.hang} {self.mau} {self.toc_do} {self.gia}\"\n\n\nif __name__ == \"__main__\":\n    n = int(input().strip())\n    otos, xms = [], []\n    for _ in range(n):\n        ma = input().strip()\n        ten = input().strip()\n        hang = input().strip()\n        mau = input().strip()\n        spec = int(input().strip())\n        gia = int(input().strip())\n        if ma.startswith(\"OTO\"):\n            otos.append(Oto(ma, ten, hang, mau, spec, gia))\n        else:\n            xms.append(XeMay(ma, ten, hang, mau, spec, gia))\n    hang_q = input().strip()\n    print(f\"DANH SACH XE HANG {hang_q} :\")\n    for xe in otos:\n        if xe.hang == hang_q:\n            print(xe)\n    for xe in xms:\n        if xe.hang == hang_q:\n            print(xe)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "6\nOTO1\nTU2\nNISSAN\nDo\n186\n1200\nXM2\nSYM125\nSYM\nDo\n200\n100\nXM3\nSYM125\nSYM\nVang\n200\n30\nOTO4\nF89\nFORD\nDo\n204\n850\nXM5\nHON112\nHONDA\nTrang\n220\n25\nXM6\nZ1000\nKAWASAKI\nXanh\n320\n40\nNISSAN",
        "expectedOutput": "DANH SACH XE HANG NISSAN :\nOTO1 TU2 NISSAN Do 186 1200",
        "explanation": "Lọc tất cả phương tiện có hãng NISSAN, liệt kê OTO trước rồi đến XM."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "4\nXM1\nSH150\nHONDA\nTrang\n140\n90\nOTO2\nCIVIC\nHONDA\nDen\n178\n780\nXM3\nVISION\nHONDA\nDo\n110\n35\nOTO4\nCRV\nHONDA\nBac\n190\n1100\nHONDA",
        "expectedOutput": "DANH SACH XE HANG HONDA :\nOTO2 CIVIC HONDA Den 178 780\nOTO4 CRV HONDA Bac 190 1100\nXM1 SH150 HONDA Trang 140 90\nXM3 VISION HONDA Do 110 35"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "3\nOTO1\nVF8\nVINFAST\nXanh\n350\n1200\nXM2\nKLARA\nVINFAST\nTrang\n80\n35\nOTO3\nCAMRY\nTOYOTA\nDen\n200\n1300\nMAZDA",
        "expectedOutput": "DANH SACH XE HANG MAZDA :"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "2\nXM1\nEX150\nYAMAHA\nXanh\n135\n48\nXM2\nNVX\nYAMAHA\nDen\n130\n55\nYAMAHA",
        "expectedOutput": "DANH SACH XE HANG YAMAHA :\nXM1 EX150 YAMAHA Xanh 135 48\nXM2 NVX YAMAHA Den 130 55"
      }
    ]
  },
  {
    "id": 28,
    "code": "OOP28",
    "topic": "Kế thừa & Đa hình Vehicle",
    "difficulty": "Trung bình",
    "title": "[Kế thừa - Đa hình]. Bài 8. Giá bán giảm dần",
    "description": "Một cửa hàng bán ô tô (`OTO*`) và xe máy (`XM*`) cần quản lý danh sách phương tiện. Hãy nhập N phương tiện, sau đó liệt kê danh sách ô tô trước rồi đến danh sách xe máy, trong đó mỗi danh sách được sắp xếp theo giá bán giảm dần; nếu 2 xe có cùng giá bán thì xếp theo mã xe tăng dần theo thứ tự từ điển.",
    "inputFormat": "Dòng đầu tiên chứa N: số lượng phương tiện. N phương tiện tiếp theo mỗi xe gồm 6 dòng: mã xe, tên xe, hãng, màu sắc, tốc độ tối đa / mã lực, giá bán.",
    "outputFormat": "In `DANH SACH OTO :` kèm các ô tô đã sắp xếp, sau đó in `DANH SACH XE MAY :` kèm các xe máy đã sắp xếp.",
    "examplesInline": [
      "OTO: OTO1 (1200) → OTO4 (600); XM: XM3 (40) → XM2 (30) → XM6 (30) → XM5 (25)"
    ],
    "constraints": [
      "1 ≤ N ≤ 1000"
    ],
    "note": "Khi giá bán bằng nhau (ví dụ `XM2` và `XM6` đều có giá `30`), so sánh mã xe theo thứ tự từ điển tăng dần (`'XM2' < 'XM6'`).",
    "hints": [
      "Kế thừa hai lớp `Oto` và `XeMay` từ lớp cha `Vehicle`.",
      "Sắp xếp cả hai danh sách với khóa chung `key=lambda x: (-x.gia, x.ma)`.",
      "In `DANH SACH OTO :` + danh sách ô tô, sau đó `DANH SACH XE MAY :` + danh sách xe máy."
    ],
    "starterPython": "import sys\n\n# Viết code hướng đối tượng (class) của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "class Vehicle:\n    def __init__(self, ma: str, ten: str, hang: str, mau: str, gia: int):\n        self.ma = ma\n        self.ten = ten\n        self.hang = hang\n        self.mau = mau\n        self.gia = gia\n\n\nclass Oto(Vehicle):\n    def __init__(self, ma: str, ten: str, hang: str, mau: str, ma_luc: int, gia: int):\n        super().__init__(ma, ten, hang, mau, gia)\n        self.ma_luc = ma_luc\n\n    def __str__(self) -> str:\n        return f\"{self.ma} {self.ten} {self.hang} {self.mau} {self.ma_luc} {self.gia}\"\n\n\nclass XeMay(Vehicle):\n    def __init__(self, ma: str, ten: str, hang: str, mau: str, toc_do: int, gia: int):\n        super().__init__(ma, ten, hang, mau, gia)\n        self.toc_do = toc_do\n\n    def __str__(self) -> str:\n        return f\"{self.ma} {self.ten} {self.hang} {self.mau} {self.toc_do} {self.gia}\"\n\n\nif __name__ == \"__main__\":\n    n = int(input().strip())\n    otos, xms = [], []\n    for _ in range(n):\n        ma = input().strip()\n        ten = input().strip()\n        hang = input().strip()\n        mau = input().strip()\n        spec = int(input().strip())\n        gia = int(input().strip())\n        if ma.startswith(\"OTO\"):\n            otos.append(Oto(ma, ten, hang, mau, spec, gia))\n        else:\n            xms.append(XeMay(ma, ten, hang, mau, spec, gia))\n    otos.sort(key=lambda x: (-x.gia, x.ma))\n    xms.sort(key=lambda x: (-x.gia, x.ma))\n    print(\"DANH SACH OTO :\")\n    for xe in otos:\n        print(xe)\n    print(\"DANH SACH XE MAY :\")\n    for xe in xms:\n        print(xe)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "6\nOTO1\nTU2\nNISSAN\nDen\n196\n1200\nXM2\nSYM125\nSYM\nDen\n200\n30\nXM3\nSYM125\nSYM\nDen\n200\n40\nOTO4\nTOY555\nTOYOTA\nVang\n186\n600\nXM5\nZ1000\nKAWASAKI\nXanh\n180\n25\nXM6\nSUZ221\nSUZUKI\nTrang\n220\n30",
        "expectedOutput": "DANH SACH OTO :\nOTO1 TU2 NISSAN Den 196 1200\nOTO4 TOY555 TOYOTA Vang 186 600\nDANH SACH XE MAY :\nXM3 SYM125 SYM Den 200 40\nXM2 SYM125 SYM Den 200 30\nXM6 SUZ221 SUZUKI Trang 220 30\nXM5 Z1000 KAWASAKI Xanh 180 25",
        "explanation": "XM2 và XM6 cùng giá 30 nên XM2 đứng trước XM6 theo thứ tự từ điển của mã."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "4\nOTO2\nCX5\nMAZDA\nDo\n188\n900\nOTO1\nCRV\nHONDA\nTrang\n190\n900\nXM2\nAB125\nHONDA\nDen\n115\n42\nXM1\nNVX\nYAMAHA\nXanh\n125\n55",
        "expectedOutput": "DANH SACH OTO :\nOTO1 CRV HONDA Trang 190 900\nOTO2 CX5 MAZDA Do 188 900\nDANH SACH XE MAY :\nXM1 NVX YAMAHA Xanh 125 55\nXM2 AB125 HONDA Den 115 42"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "2\nOTO10\nVF9\nVINFAST\nDen\n402\n1500\nOTO2\nVF8\nVINFAST\nTrang\n350\n1500",
        "expectedOutput": "DANH SACH OTO :\nOTO10 VF9 VINFAST Den 402 1500\nOTO2 VF8 VINFAST Trang 350 1500\nDANH SACH XE MAY :"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "2\nXM9\nWAVE\nHONDA\nDo\n95\n20\nXM3\nSIRIUS\nYAMAHA\nDen\n100\n22",
        "expectedOutput": "DANH SACH OTO :\nDANH SACH XE MAY :\nXM3 SIRIUS YAMAHA Den 100 22\nXM9 WAVE HONDA Do 95 20"
      }
    ]
  },
  {
    "id": 29,
    "code": "OOP29",
    "topic": "Kế thừa & Đa hình Vehicle",
    "difficulty": "Dễ",
    "title": "[Kế thừa - Đa hình]. Bài 9. Mua xe",
    "description": "Một cửa hàng bán ô tô (`OTO*`) và xe máy (`XM*`) cần lọc các phương tiện có giá bán nằm trong khoảng `[min_gia, max_gia]`. Hãy nhập danh sách N phương tiện và khoảng giá cần tìm, sau đó liệt kê các ô tô thỏa mãn trước rồi đến các xe máy thỏa mãn (giữ nguyên thứ tự xuất hiện ban đầu).",
    "inputFormat": "Dòng đầu tiên chứa N: số lượng phương tiện. N phương tiện tiếp theo mỗi xe gồm 6 dòng: mã, tên, hãng, màu sắc, tốc độ tối đa / mã lực, giá bán. Dòng cuối cùng chứa 2 số nguyên là giá tối thiểu và giá tối đa cần tìm kiếm.",
    "outputFormat": "In `DANH SACH OTO :` kèm các ô tô có giá trong đoạn `[min_gia, max_gia]`, tiếp theo in `DANH SACH XE MAY :` kèm các xe máy có giá trong đoạn đó.",
    "examplesInline": [
      "Khoảng giá `564 1064` → OTO1 (600), OTO4 (600); không có xe máy nào"
    ],
    "constraints": [
      "1 ≤ N ≤ 1000"
    ],
    "note": "Khoảng giá là đoạn đóng `[lo, hi]` (bao gồm cả 2 đầu mút `lo <= xe.gia <= hi`), và vẫn in đủ hai dòng tiêu đề ngay cả khi một nhóm không có xe nào.",
    "hints": [
      "Đọc N phương tiện phân tách thành `otos` và `xms`.",
      "Đọc dòng cuối cùng bằng `lo, hi = map(int, input().split())`.",
      "Lọc `lo <= xe.gia <= hi` cho cả hai danh sách và giữ nguyên thứ tự ban đầu."
    ],
    "starterPython": "import sys\n\n# Viết code hướng đối tượng (class) của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "class Vehicle:\n    def __init__(self, ma: str, ten: str, hang: str, mau: str, gia: int):\n        self.ma = ma\n        self.ten = ten\n        self.hang = hang\n        self.mau = mau\n        self.gia = gia\n\n\nclass Oto(Vehicle):\n    def __init__(self, ma: str, ten: str, hang: str, mau: str, ma_luc: int, gia: int):\n        super().__init__(ma, ten, hang, mau, gia)\n        self.ma_luc = ma_luc\n\n    def __str__(self) -> str:\n        return f\"{self.ma} {self.ten} {self.hang} {self.mau} {self.ma_luc} {self.gia}\"\n\n\nclass XeMay(Vehicle):\n    def __init__(self, ma: str, ten: str, hang: str, mau: str, toc_do: int, gia: int):\n        super().__init__(ma, ten, hang, mau, gia)\n        self.toc_do = toc_do\n\n    def __str__(self) -> str:\n        return f\"{self.ma} {self.ten} {self.hang} {self.mau} {self.toc_do} {self.gia}\"\n\n\nif __name__ == \"__main__\":\n    n = int(input().strip())\n    otos, xms = [], []\n    for _ in range(n):\n        ma = input().strip()\n        ten = input().strip()\n        hang = input().strip()\n        mau = input().strip()\n        spec = int(input().strip())\n        gia = int(input().strip())\n        if ma.startswith(\"OTO\"):\n            otos.append(Oto(ma, ten, hang, mau, spec, gia))\n        else:\n            xms.append(XeMay(ma, ten, hang, mau, spec, gia))\n    lo, hi = map(int, input().split())\n    print(\"DANH SACH OTO :\")\n    for xe in otos:\n        if lo <= xe.gia <= hi:\n            print(xe)\n    print(\"DANH SACH XE MAY :\")\n    for xe in xms:\n        if lo <= xe.gia <= hi:\n            print(xe)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5\nOTO1\nTOY555\nTOYOTA\nVang\n220\n600\nXM2\nEx\nYAMAHA\nTrang\n200\n30\nXM3\nHON112\nHONDA\nXanh\n180\n30\nOTO4\nTOY555\nTOYOTA\nDo\n186\n600\nXM5\nEx\nYAMAHA\nXanh\n220\n40\n564 1064",
        "expectedOutput": "DANH SACH OTO :\nOTO1 TOY555 TOYOTA Vang 220 600\nOTO4 TOY555 TOYOTA Do 186 600\nDANH SACH XE MAY :",
        "explanation": "OTO1 và OTO4 có giá 600 ∈ [564, 1064]; không có xe máy nào trong khoảng giá này."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "4\nOTO1\nVF5\nVINFAST\nTrang\n134\n450\nXM2\nSH150\nHONDA\nDen\n140\n100\nXM3\nWAVE\nHONDA\nDo\n95\n20\nOTO4\nVIOS\nTOYOTA\nBac\n107\n500\n100 500",
        "expectedOutput": "DANH SACH OTO :\nOTO1 VF5 VINFAST Trang 134 450\nOTO4 VIOS TOYOTA Bac 107 500\nDANH SACH XE MAY :\nXM2 SH150 HONDA Den 140 100"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "3\nOTO1\nCAMRY\nTOYOTA\nDen\n200\n1200\nXM2\nEX155\nYAMAHA\nXanh\n135\n48\nXM3\nAB125\nHONDA\nDo\n115\n42\n2000 3000",
        "expectedOutput": "DANH SACH OTO :\nDANH SACH XE MAY :"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "2\nXM1\nVISION\nHONDA\nTrang\n110\n35\nXM2\nLEAD\nHONDA\nXanh\n115\n40\n35 40",
        "expectedOutput": "DANH SACH OTO :\nDANH SACH XE MAY :\nXM1 VISION HONDA Trang 110 35\nXM2 LEAD HONDA Xanh 115 40"
      }
    ]
  },
  {
    "id": 30,
    "code": "OOP30",
    "topic": "Kế thừa & Đa hình Vehicle",
    "difficulty": "Dễ",
    "title": "[Kế thừa - Đa hình]. Bài 10. Tìm kiếm xe",
    "description": "Một cửa hàng bán ô tô (`OTO*`) và xe máy (`XM*`) cần tìm kiếm các phương tiện theo đúng tên xe. Nhập danh sách N phương tiện và tên xe cần tìm, sau đó liệt kê các ô tô có tên trùng khớp trước rồi đến các xe máy có tên trùng khớp theo đúng thứ tự xuất hiện ban đầu.",
    "inputFormat": "Dòng đầu tiên chứa N: số lượng phương tiện. N phương tiện tiếp theo mỗi xe gồm 6 dòng: mã, tên xe, hãng, màu sắc, tốc độ tối đa / mã lực, giá bán. Dòng cuối cùng là tên xe cần tìm kiếm.",
    "outputFormat": "In `DANH SACH OTO :` kèm các ô tô có tên trùng với tên tìm kiếm, sau đó in `DANH SACH XE MAY :` kèm các xe máy có tên trùng với tên tìm kiếm.",
    "examplesInline": [
      "Tìm tên `TOY555` → `OTO4 TOY555 TOYOTA Vang 150 2400`, nhóm xe máy trống"
    ],
    "constraints": [
      "1 ≤ N ≤ 1000"
    ],
    "note": "So sánh khớp chính xác `xe.ten == ten_q`, giữ nguyên thứ tự xuất hiện ban đầu của mỗi nhóm phương tiện.",
    "hints": [
      "Lưu các ô tô vào `otos` và xe máy vào `xms` theo phân cấp lớp `Vehicle`.",
      "Đọc `ten_q = input().strip()` ở dòng cuối cùng.",
      "In đủ hai tiêu đề `DANH SACH OTO :` và `DANH SACH XE MAY :` kèm các xe có `xe.ten == ten_q`."
    ],
    "starterPython": "import sys\n\n# Viết code hướng đối tượng (class) của bạn tại đây\n",
    "starterJs": "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8');\n\n// Viết code của bạn tại đây\n",
    "solutionPython": "class Vehicle:\n    def __init__(self, ma: str, ten: str, hang: str, mau: str, gia: int):\n        self.ma = ma\n        self.ten = ten\n        self.hang = hang\n        self.mau = mau\n        self.gia = gia\n\n\nclass Oto(Vehicle):\n    def __init__(self, ma: str, ten: str, hang: str, mau: str, ma_luc: int, gia: int):\n        super().__init__(ma, ten, hang, mau, gia)\n        self.ma_luc = ma_luc\n\n    def __str__(self) -> str:\n        return f\"{self.ma} {self.ten} {self.hang} {self.mau} {self.ma_luc} {self.gia}\"\n\n\nclass XeMay(Vehicle):\n    def __init__(self, ma: str, ten: str, hang: str, mau: str, toc_do: int, gia: int):\n        super().__init__(ma, ten, hang, mau, gia)\n        self.toc_do = toc_do\n\n    def __str__(self) -> str:\n        return f\"{self.ma} {self.ten} {self.hang} {self.mau} {self.toc_do} {self.gia}\"\n\n\nif __name__ == \"__main__\":\n    n = int(input().strip())\n    otos, xms = [], []\n    for _ in range(n):\n        ma = input().strip()\n        ten = input().strip()\n        hang = input().strip()\n        mau = input().strip()\n        spec = int(input().strip())\n        gia = int(input().strip())\n        if ma.startswith(\"OTO\"):\n            otos.append(Oto(ma, ten, hang, mau, spec, gia))\n        else:\n            xms.append(XeMay(ma, ten, hang, mau, spec, gia))\n    ten_q = input().strip()\n    print(\"DANH SACH OTO :\")\n    for xe in otos:\n        if xe.ten == ten_q:\n            print(xe)\n    print(\"DANH SACH XE MAY :\")\n    for xe in xms:\n        if xe.ten == ten_q:\n            print(xe)\n",
    "testCases": [
      {
        "id": 1,
        "isSample": true,
        "input": "5\nOTO1\nHONDA75\nHONDA\nVang\n186\n850\nXM2\nHON112\nHONDA\nXanh\n200\n40\nXM3\nHON112\nHONDA\nVang\n180\n100\nOTO4\nTOY555\nTOYOTA\nVang\n150\n2400\nXM5\nEx\nYAMAHA\nTrang\n240\n28\nTOY555",
        "expectedOutput": "DANH SACH OTO :\nOTO4 TOY555 TOYOTA Vang 150 2400\nDANH SACH XE MAY :",
        "explanation": "Chỉ có OTO4 có tên trùng khớp với TOY555."
      },
      {
        "id": 2,
        "isSample": false,
        "input": "4\nOTO1\nPRO\nHONDA\nDo\n190\n900\nXM2\nPRO\nHONDA\nDen\n140\n50\nOTO3\nCIVIC\nHONDA\nTrang\n180\n750\nXM4\nPRO\nYAMAHA\nXanh\n150\n60\nPRO",
        "expectedOutput": "DANH SACH OTO :\nOTO1 PRO HONDA Do 190 900\nDANH SACH XE MAY :\nXM2 PRO HONDA Den 140 50\nXM4 PRO YAMAHA Xanh 150 60"
      },
      {
        "id": 3,
        "isSample": false,
        "input": "3\nXM1\nHON112\nHONDA\nDo\n180\n35\nXM2\nHON112\nHONDA\nXanh\n200\n40\nOTO3\nTOY555\nTOYOTA\nDen\n160\n1200\nHON112",
        "expectedOutput": "DANH SACH OTO :\nDANH SACH XE MAY :\nXM1 HON112 HONDA Do 180 35\nXM2 HON112 HONDA Xanh 200 40"
      },
      {
        "id": 4,
        "isSample": false,
        "input": "2\nOTO1\nVF8\nVINFAST\nTrang\n350\n1200\nXM2\nKLARA\nVINFAST\nDo\n80\n35\nNOTFOUND",
        "expectedOutput": "DANH SACH OTO :\nDANH SACH XE MAY :"
      }
    ]
  }
];
