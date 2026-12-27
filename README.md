# Ôn tập Vật lí đại cương 2 (HUST)

Trang web tĩnh tổng hợp từ tài liệu "Bộ Kĩ năng A+ VLĐC2" của CLB Hỗ trợ Học tập Bách khoa (bản in lần 2, 01/2026): tóm tắt lý thuyết, trắc nghiệm có chấm điểm, tự luận và bài tập có lời giải cho 8 chương.

## Đưa lên GitHub Pages
1. Tạo repository mới trên GitHub (ví dụ `vldc2-on-tap`).
2. Upload toàn bộ nội dung thư mục này (kể cả thư mục `data/` và `vendor/`) lên nhánh `main`.
3. Vào **Settings → Pages → Build and deployment → Source: Deploy from a branch**, chọn nhánh `main`, thư mục `/ (root)`, bấm Save.
4. Sau 1–2 phút trang có tại `https://<tên-github>.github.io/vldc2-on-tap/`.

## Chạy thử trên máy
Mở `index.html` bằng trình duyệt, hoặc chạy `python3 -m http.server` trong thư mục này rồi vào `http://localhost:8000`.

## Cấu trúc
- `index.html`, `style.css`, `app.js`: giao diện và logic.
- `data/ch*.js`: nội dung từng chương (sửa trực tiếp để thêm/bớt câu hỏi).
- `vendor/katex/`: thư viện KaTeX (MIT) để hiển thị công thức, không cần mạng ngoài.

Tiến độ làm bài được lưu trong trình duyệt (localStorage), không gửi đi đâu.
