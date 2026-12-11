# VietMap — bản demo web

Trang đầu là bản đồ; rê chuột vào tỉnh để xem thông tin bên trái, nút **i** để xem giới thiệu.

Chạy: mở `index.html` bằng trình duyệt (font tải từ Google Fonts), hoặc `python3 -m http.server` rồi vào http://localhost:8000.
Bản một file (tùy chọn): `python3 tools/build.py` → `dist/vietmap.html`.

| Tệp | Nội dung |
|---|---|
| `css/styles.css` | Design token và giao diện responsive |
| `js/core.js` | Dữ liệu, tìm kiếm, xác định tỉnh theo tọa độ, ảnh minh họa |
| `js/map.js` | Style bản đồ MapLibre |
| `js/pages.js` | Các màn hình, đóng góp, kiểm duyệt, router |
| `js/data/content.js` | Địa điểm, vùng, bộ sưu tập **mẫu** |
| `js/data/provinces.geo.js` | 34 tỉnh/thành, đã giản lược (nguồn: github.com/thanglequoc/vietnamese-provinces-database v5.2.0, MIT) |
| `js/data/neighbors.geo.js` | Nước láng giềng (Natural Earth qua world-atlas) |
| `vendor/` | MapLibre GL JS 5.24.1 (giấy phép trong `vendor/maplibre-LICENSE.txt`) |

## Giới hạn của demo
Không có máy chủ, đăng nhập hay cơ sở dữ liệu; mọi thứ người dùng tạo lưu trong trình duyệt. Chưa mở được link rút gọn Google Maps, chưa tải ảnh lên, chưa có lớp ranh giới lịch sử, địa hình, quản lý người dùng/danh mục. Công nghệ là HTML/CSS/JS thuần để xem nhanh; bản sản phẩm theo đặc tả (Next.js, TypeScript, PostGIS).

## Đưa lên GitHub Pages
1. Tạo repository **Public** trên GitHub (ví dụ `vietmap`).
2. Tải toàn bộ nội dung thư mục này lên nhánh `main`, sao cho `index.html` nằm ở gốc.
3. Vào **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, thư mục `/ (root)` → **Save**.
4. Đợi vài phút, trang chạy tại `https://<tên-tài-khoản>.github.io/<tên-repo>/`.

Mỗi lần đẩy thay đổi lên `main`, trang tự cập nhật.
