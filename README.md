# Bài Tập Thực Hành Lập Trình Web (CSE122)

Repository lưu trữ hệ thống bài tập thực hành học phần **Lập trình Web (CSE122)** — Trường Đại học Thủy lợi (TLU), bao gồm các bài tập từ cơ bản đến nâng cao trải dài qua 4 chương: **HTML5 Ngữ nghĩa**, **JavaScript DOM & Tương tác**, **CSS3 Hiện đại** và **Bootstrap 6 Responsive UI**.

---

## 1. Giới thiệu dự án

Mỗi bài thực hành được tổ chức độc lập trong một thư mục `exNN` (`ex01` – `ex30`), tách biệt rõ ràng giữa cấu trúc nội dung (`index.html`), định dạng giao diện (`css/style.css`), xử lý tương tác (`js/script.js`) và tài nguyên hình ảnh (`images/`).

Các tiêu chuẩn chất lượng giao diện được áp dụng thống nhất:
- **HTML5 ngữ nghĩa & Khả năng tiếp cận (Accessibility):** sử dụng `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<figure>`/`<figcaption>`, `<dialog>`, `<details>` kèm thuộc tính `aria-label` và vòng tiêu điểm `:focus-visible` rõ nét khi điều hướng bằng bàn phím.
- **Biến màu CSS (`:root` Custom Properties):** quản lý tập trung bảng màu, kích thước và trạng thái giao diện dễ bảo trì, hỗ trợ chuyển đổi Sáng/Tối mượt mà.
- **Tối ưu hiệu năng & Chống nhảy bố cục (CLS):** khai báo đầy đủ kích thước gốc `width` / `height`, `decoding="async"` và `loading="lazy"` cho các ảnh nằm ngoài khung nhìn đầu tiên.

---

## 2. Cấu trúc thư mục

```text
cse122-<ma-sinh-vien>/
├── .gitignore
├── README.md
├── ex01/ ... ex11/          # Chương 1: HTML5 Cơ bản & Thẻ ngữ nghĩa
├── ex12/ ... ex17/          # Chương 2: Lập trình tương tác với JavaScript DOM
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── images/              # (Chỉ có ở các bài sử dụng tài nguyên ảnh)
├── ex18/ ... ex24/          # Chương 3: CSS3 Hiện đại — Bố cục & Hiệu ứng nâng cao
└── ex25/ ... ex30/          # Chương 4: Thiết kế Responsive với Bootstrap 6
```

---

## 3. Danh mục các bài thực hành tiêu biểu (`ex11` – `ex30`)

| Mã bài | Tên bài thực hành | Công nghệ & Kỹ thuật trọng tâm |
| :--- | :--- | :--- |
| `ex11` | Thư viện ảnh danh thắng Việt Nam | `<figure>` / `<figcaption>`, CSS Grid 3 cột, `object-fit: cover`, lazy loading |
| `ex12` | Ứng dụng In lịch tờ theo Ngày – Tháng – Năm | `Date`, `Intl.DateTimeFormat('vi-VN')`, lời chào theo giờ thực, `preventDefault()` |
| `ex13` | Đồng hồ số điện tử thời gian thực | Tách chữ số hàng chục/đơn vị, ảnh LED 7 thanh GIF, `setInterval(..., 1000)` |
| `ex14` | Chuyên đề 6 Kỳ quan thiên nhiên Việt Nam | Kết xuất thẻ động từ mảng đối tượng JavaScript, CSS Grid 3 cột |
| `ex15` | Máy tính bỏ túi đơn giản (Calculator) | Bàn phím Grid `repeat(4, 1fr)`, `grid-column: span 2`, bộ tính biểu thức an toàn |
| `ex16` | Quản lý danh sách việc cần làm (To-do List) | Quản lý mảng trạng thái JS, thêm/xóa/đánh dấu hoàn thành, bộ đếm tự động |
| `ex17` | Kiểm tra dữ liệu biểu mẫu (Form Validation) | Client-side Validation, Regex Email, đối chiếu mật khẩu, phản hồi thời gian thực |
| `ex18` | Bài viết Bông điên điển & Ẩm thực 2 cột | Lưới `2fr 1fr`, `p:first-of-type::first-letter`, chia danh sách `columns: 2` |
| `ex19` | Địa danh Mũi Né – Huyền bí và quyến rũ | Lưới `300px 1fr`, `text-shadow` nổi khối kép, khung viền `2px dashed` |
| `ex20` | Phòng thí nghiệm hiệu ứng ảnh CSS3 & SVG | 13 hiệu ứng `filter` / `transform`, bộ lọc `<svg><filter id="song">`, chữ ánh kim |
| `ex21` | Bố cục cổng thông tin 4 vùng | Bản đồ vùng `grid-template-areas` (`banner`, `menu`, `main`, `qc`) + `@media` |
| `ex22` | Chuyển đổi giao diện Sáng / Tối | CSS Variables `:root` & `body.toi`, công tắc gạt (Toggle Switch) bằng JS |
| `ex23` | Thư viện ảnh nghệ thuật Hover Zoom | `overflow: hidden`, `.o-anh:hover img { transform: scale(1.12); }`, lớp phủ gradient |
| `ex24` | Bảng giá dịch vụ 3 gói (Pricing Table) | Lưới 3 cột đồng chiều cao, nổi bật gói `.plan.hot` (`translateY(-10px)`), Flexbox dọc |
| `ex25` | Trang du lịch CSE.TLU Travel | Bootstrap 6 Navbar + `<dialog class="drawer">`, Hero Banner, Grid `md:col-4` |
| `ex26` | Form đăng ký CLB Lập trình Web | Bootstrap 6 `.form-field`, `.radio`, `.check`, `data-bs-validate`, thông báo `.alert` |
| `ex27` | Trang sản phẩm du lịch tương tác | Bootstrap 6 Card, `<dialog class="dialog">` động (`show.bs.dialog`), `<details>` Accordion |
| `ex28` | Trình chiếu ảnh Carousel & Tabs | Bootstrap 6 Carousel `scroll-snap` + lớp phủ chú thích, `nav-pills` & `tab-content` |
| `ex29` | Bảng dữ liệu sinh viên & Phân trang | Bootstrap 6 `.table-responsive`, `thead[data-bs-theme="dark"]`, `.badge`, `.pagination` |
| `ex30` | Bảng điều khiển quản trị Admin Dashboard | Bootstrap 6 toàn màn hình: Sidebar `230px`, 4 thẻ KPI `.progress`, `.list-group-flush` |

---

## 4. Công nghệ sử dụng

- **HTML5:** Cấu trúc tài liệu chuẩn W3C, thẻ ngữ nghĩa, biểu mẫu và thuộc tính hỗ trợ tiếp cận (`ARIA`).
- **CSS3:** Flexbox, CSS Grid Layout, Multi-column Layout, Custom Properties (`:root`), Media Queries, Transitions, Transforms & SVG Filters.
- **JavaScript (ES6+):** DOM Manipulation, Event Handling, Timers (`setInterval`), Internationalization API (`Intl`), Form Validation.
- **Bootstrap 6 (`6.0.0-alpha.2`):** Nạp qua jsDelivr CDN với ES Module (`<script type="module">`) cho các bài từ `ex25` đến `ex30`.

---

## 5. Hướng dẫn chạy bài tập

### Cách 1 — Chạy qua Live Server (Khuyên dùng cho mọi bài, đặc biệt `ex25` – `ex30`)
1. Mở thư mục gốc của repository trong **Visual Studio Code**.
2. Cài đặt tiện ích mở rộng **Live Server** (Ritwick Dey).
3. Nhấp chuột phải vào tệp `exNN/index.html` bất kỳ (ví dụ `ex25/index.html`) và chọn **Open with Live Server**.

### Cách 2 — Chạy bằng HTTP Server qua Terminal
```bash
# Sử dụng Python 3 có sẵn
python -m http.server 5500
```
Sau đó mở trình duyệt truy cập `http://localhost:5500/ex12/` (thay `ex12` bằng bài muốn xem, từ `ex01` đến `ex30`).

*(Với các bài tĩnh từ `ex01` đến `ex24`, bạn cũng có thể mở trực tiếp tệp `index.html` bằng Chrome, Edge hoặc Firefox).*

---

## 6. Tác giả

- **Sinh viên thực hiện:** Taddayy *(bổ sung Họ và tên đầy đủ của bạn)*
- **Mã sinh viên:** 2551271130
- **Lớp:** *(Điền Lớp của bạn)*
- **Học phần:** CSE122 – Lập trình Web, Khoa Công nghệ Thông tin, Trường Đại học Thủy lợi (TLU).
