# CSE122 - Thực hành Thiết kế Web (`2551271163`)

## Description

Repository lưu trữ các bài tập thực hành môn **CSE122 (Thiết kế Web)** từ `ex01` đến `ex16`, sử dụng **HTML5**, **CSS3** và **JavaScript** thuần để xây dựng các trang web theo từng chủ đề: bố cục Flexbox/CSS Grid, danh sách, bảng biểu, biểu mẫu, thư viện ảnh, trang chuyên đề thiên nhiên và các ứng dụng tương tác.

### Danh sách bài tập

| Thư mục | Chủ đề | Công nghệ chính |
| :--- | :--- | :--- |
| `ex01` | Bài tập HTML5 cơ bản | HTML5, CSS3 |
| `ex02` | Hành trình Trung Hoa - Du lịch Hoàn Mỹ | HTML5, CSS3 |
| `ex03` | Vịnh Hạ Long – Kỳ quan thiên nhiên thế giới | HTML5, CSS3 |
| `ex04` | Đà Nẵng - Thành phố đáng sống | HTML5, CSS3 |
| `ex05` | Công ty Hoa tươi Nhân Ái | HTML5, CSS Grid, List |
| `ex06` | Các món ngon Hà Nội | HTML5, CSS3, Table |
| `ex07` | Tỏa sáng cùng Double Rich | HTML5, CSS Grid, Float |
| `ex08` | Ai? Cái gì? Ở đâu? ... | HTML5, CSS3 |
| `ex09` | CV Online - Nguyễn Văn An | HTML5, CSS3 |
| `ex10` | Liên hệ với chúng tôi | HTML5, CSS3, Form |
| `ex11` | Thư viện ảnh Việt Nam | HTML5, CSS3, Gallery |
| `ex12` | Lịch tờ theo ngày tháng năm | HTML5, CSS3, JavaScript |
| `ex13` | Đồng hồ điện tử thời gian thực | HTML5, CSS3, JavaScript |
| `ex14` | 6 kỳ quan thiên nhiên Việt Nam | HTML5, CSS Grid, JavaScript |
| `ex15` | Máy tính bỏ túi đơn giản | HTML5, CSS Grid, JavaScript |
| `ex16` | Danh sách việc cần làm | HTML5, CSS3, JavaScript DOM |
---

## Installation

1. **Tải mã nguồn về máy:**

   ```bash
   git clone https://github.com/tranduckhuy07-prog/cse122-2551271163.git
   cd cse122-2551271163
   ```

2. **Chạy trực tiếp trên trình duyệt:**
   - Mở thư mục bài muốn xem (ví dụ `ex13/`) và nhấp đúp vào tệp `index.html`.
3. **Hoặc chạy bằng Live Server (khuyên dùng với VS Code):**
   - Mở thư mục `cse122-2551271163` trong VS Code.
   - Cài đặt extension **Live Server**.
   - Nhấp chuột phải vào tệp `exNN/index.html` và chọn **Open with Live Server**.

---

## Usage

- **Các bài giao diện tĩnh (`ex01` – `ex11`):** Mở `index.html` của từng bài để xem bố cục trang, bảng thông tin, biểu mẫu liên hệ (`ex10`) hoặc thư viện hình ảnh (`ex11`).
- **Bài 12 (`ex12`):** Mở `ex12/index.html` để xem và tương tác với lịch tờ theo ngày, tháng, năm.
- **Bài 13 (`ex13`):** Mở `ex13/index.html` để xem đồng hồ điện tử hiển thị giờ, phút, giây và lời chào cập nhật theo thời gian thực trên thiết bị.
- **Bài 14 (`ex14`):** Mở `ex14/index.html` để xem lưới sáu kỳ quan thiên nhiên Việt Nam. Các thẻ được kết xuất từ dữ liệu trong `ex14/js/script.js`.
- **Bài 15 (`ex15`):** Mở `ex15/index.html` để dùng máy tính với phép cộng, trừ, nhân, chia, phần dư và dấu ngoặc. Có thể thao tác bằng các nút trên trang hoặc bàn phím.
- **Bài 16 (`ex16`):** Mở `ex16/index.html` để thêm công việc bằng nút Thêm hoặc phím Enter, đánh dấu hoàn thành bằng ô vuông/dòng công việc, xóa công việc và theo dõi số việc chưa hoàn thành.

---

## Code example

### 1. Bố cục 2 cột có vạch phân cách dọc bằng CSS Grid (`ex07/css/style.css`)

```css
.phan-than {
  display: grid;
  grid-template-columns: 1fr 1px 1fr;
  gap: 20px;
  padding: 20px 24px 28px;
  align-items: start;
}
```

> Chia phần thân thành 2 cột bằng nhau (`1fr`) ngăn cách bởi một đường kẻ dọc rộng `1px` ở giữa.

### 2. Cập nhật chữ số đồng hồ thời gian thực bằng JavaScript (`ex13/js/script.js`)

```javascript
function hienThiChuSo(loai, giaTri) {
  const hangChuc = Math.floor(giaTri / 10);
  const hangDonVi = giaTri % 10;
  const [anhHangChuc, anhHangDonVi] = cacChuSo[loai];
  const duongDanHangChuc =
    "images/" + String(hangChuc).padStart(2, "0") + ".gif";
  const duongDanHangDonVi =
    "images/" + String(hangDonVi).padStart(2, "0") + ".gif";

  if (anhHangChuc.getAttribute("src") !== duongDanHangChuc) {
    anhHangChuc.src = duongDanHangChuc;
  }
  if (anhHangDonVi.getAttribute("src") !== duongDanHangDonVi) {
    anhHangDonVi.src = duongDanHangDonVi;
  }
}
```

> Tách giá trị giờ/phút/giây thành hàng chục và hàng đơn vị, sau đó chỉ cập nhật thuộc tính `src` của thẻ `<img>` khi chữ số thực sự thay đổi.

### 3. Kết xuất thẻ kỳ quan từ dữ liệu JavaScript (`ex14/js/script.js`)

```javascript
kyQuanVietNam.forEach(function (kyQuan, index) {
  const the = document.createElement("article");
  the.className = "the";

  const anh = document.createElement("img");
  anh.src = "images/" + kyQuan.anh;
  anh.alt = kyQuan.alt;
  anh.width = kyQuan.rong;
  anh.height = kyQuan.cao;

  const phanNoiDung = document.createElement("div");
  phanNoiDung.className = "noi-dung-the";

  const tieuDe = document.createElement("h2");
  tieuDe.textContent = (index + 1) + ". " + kyQuan.ten;

  const moTa = document.createElement("p");
  moTa.textContent = kyQuan.moTa;

  phanNoiDung.append(tieuDe, moTa);
  the.append(anh, phanNoiDung);
  noiDungThe.appendChild(the);
});

danhSachKyQuan.appendChild(noiDungThe);
```

> Mỗi đối tượng trong mảng dữ liệu tạo thành một thẻ bài viết có tiêu đề đánh số và phần mô tả.

### 4. Tính biểu thức bằng bộ phân tích cú pháp an toàn (`ex15/js/script.js`)

```javascript
function docTong() {
  let giaTri = docNhanChia();

  while (true) {
    boQuaKhoangTrang();
    const toanTu = nguon[viTri];

    if (toanTu !== "+" && toanTu !== "-") {
      return giaTri;
    }

    viTri += 1;
    const soHangPhai = docNhanChia();
    giaTri = toanTu === "+" ? giaTri + soHangPhai : giaTri - soHangPhai;
  }
}
```

> Bộ phân tích cú pháp gọi `docNhanChia()` trước khi cộng hoặc trừ để giữ đúng thứ tự ưu tiên, không thực thi chuỗi nhập như mã JavaScript. Dấu ngoặc, số âm và phép chia/phần dư cho 0 cũng được xử lý an toàn.

### 5. Quản lý danh sách công việc bằng mảng trạng thái (`ex16/js/script.js`)

```javascript
var cacViec = [];

function capNhatThongKe() {
  var soViecChuaHoanThanh = cacViec.filter(function (viec) {
    return !viec.hoanThanh;
  }).length;

  thongKe.textContent =
    "Còn " + soViecChuaHoanThanh + " việc chưa hoàn thành";
}
```

> Mỗi công việc được lưu trong mảng với tên và trạng thái `hoanThanh`. DOM được kết xuất lại sau khi thêm, xóa hoặc thay đổi trạng thái để giao diện và bộ đếm luôn đồng bộ.

---

## Screenshots

Repository hiện chưa có ảnh chụp giao diện. Khi bổ sung ảnh, lưu ảnh trong `assets/screenshots/` rồi nhúng bằng đường dẫn tương đối, ví dụ:

```markdown
![Đồng hồ điện tử bài 13](assets/screenshots/ex13.png)
```

Không thêm liên kết ảnh cho đến khi tệp ảnh thực sự được đưa vào repository.

---

## Commit Guidelines

Mỗi commit nên chứa một thay đổi nhỏ, có thể kiểm tra độc lập. Dùng tiền tố theo loại thay đổi và ghi rõ bài tập liên quan:

```text
feat(ex13): add real-time digital clock
fix(ex12): validate calendar date input
feat(ex14): add six-wonders gallery
feat(ex15): add safe pocket calculator
feat(ex16): add to-do list application
docs: improve project README
```

Trước khi push, kiểm tra nội dung commit bằng `git diff --cached` để tránh đưa nhầm tệp của bài khác.

---

## Author / Contact

- **Tác giả:** `tranduckhuy07-prog`
- **Mã sinh viên:** `2551271163`
- **GitHub:** [https://github.com/tranduckhuy07-prog](https://github.com/tranduckhuy07-prog)
- **Email:** `tranduckhuy07-prog@users.noreply.github.com`
