# Cẩm Nang Số Di Sản Văn Hóa Ninh Bình (Dự án STEM THPT)

Website cẩm nang du lịch song ngữ **Việt – Anh (VI / EN)** kết hợp **Trang quản trị CMS tĩnh (GitHub REST API)** và **Trình tạo mã QR Tĩnh chuẩn Vector (.SVG) theo ISO/IEC 18004** phục vụ in UV / khắc Laser móc khóa lưu niệm.

## 1. Cấu trúc thư mục dự án
- `index.html`: Trang chủ công khai hỗ trợ song ngữ VI/EN, tìm kiếm **tiếng Việt không dấu**, lọc theo 4 nhóm chủ đề và hiển thị ảnh bìa từ `assets/site-config.js`.
- `admin.html`: Trang quản trị nội dung & tạo mã QR tĩnh:
  - Mật khẩu chỉ ẩn giao diện quản trị và được so bằng **hàm băm SHA-256**. Quyền ghi dữ liệu thật sự được bảo vệ bằng **GitHub Fine-grained Personal Access Token** (mặc định lưu trên `sessionStorage`, mất khi đóng trình duyệt). Không ghi mật khẩu hay Token vào kho này.
  - Trang công khai không có liên kết tới trang quản trị. Nhóm mở bằng cách thêm `/admin.html` vào sau địa chỉ website.
  - Hỗ trợ biên tập song ngữ VI/EN, tải lên cả ảnh chính và ảnh phụ (`-2`), xóa bài viết đồng bộ trên GitHub.
  - Trình tạo mã QR tĩnh chuẩn Vector `.SVG` (mặc định **Level M – 15%**, hỗ trợ đủ 4 mức L/M/Q/H) kèm **bộ tính toán thông số kỹ thuật tự động** (Version, ma trận điểm ảnh và kích thước `mm/ô` trên móc khóa `25mm × 25mm`).
- `bai-viet/`: Chứa **13 trang bài viết chi tiết song ngữ**.
- `assets/`:
  - `data.js`: Cơ sở dữ liệu song ngữ của 13 địa danh (`ARTICLES_DATA`).
  - `script.js`: Xử lý song ngữ VI/EN, tìm kiếm không dấu (`removeAccents`), chống XSS (`escapeHtml`), nhúng Google Maps và tự động đồng bộ nút chuyển bài Trước / Sau.
  - `site-config.js`: Cấu hình ảnh bìa và ảnh nền (đã chuẩn hóa đường dẫn `/` tương thích GitHub Pages).
  - `style.css`: Phông chữ và kiểu hiển thị bài viết.
  - `tailwind.css`: Bản Tailwind đã dựng sẵn, thay cho cdn.tailwindcss.com. Chỉ cần dựng lại khi thêm lớp CSS mới vào mã (xem mục 3).
- `images/`: Thư mục chứa ảnh của các địa danh (xem tệp `images/HUONG-DAN-TEN-ANH.txt`).

## 2. Hướng dẫn triển khai nhanh lên GitHub Pages
1. Giải nén toàn bộ thư mục và chép ảnh thực tế vào thư mục `images/` theo đúng tên tệp (đúng từng chữ hoa, chữ thường).
2. Đẩy toàn bộ tệp lên kho lưu trữ (Repository) GitHub và bật **Settings → Pages → Deploy from branch (`main`)**.
3. Mở `admin.html`, đăng nhập, vào **Tab 4: Cấu Hình GitHub API** dán **Fine-grained Personal Access Token** (chỉ cấp quyền `Contents: Read and write` cho repo dự án) để xuất bản bài viết mới và tải mã QR `.SVG`.

## 3. Đổi mật khẩu và dựng lại CSS
**Đổi mật khẩu quản trị:** mở trình duyệt, nhấn F12, vào Console, chạy đoạn sau với mật khẩu mới, rồi dán kết quả vào `DEFAULT_ADMIN_HASH` trong `admin.html`.

```js
crypto.subtle.digest('SHA-256', new TextEncoder().encode('MẬT_KHẨU_MỚI'))
  .then(b => console.log([...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('')));
```

**Dựng lại CSS** (cần Node.js): tạo `in.css` gồm ba dòng `@tailwind base;`, `@tailwind components;`, `@tailwind utilities;`, rồi chạy:

```bash
npx tailwindcss@3.4.17 -i in.css -o assets/tailwind.css --minify --content "./*.html,./bai-viet/*.html,./assets/*.js"
```
