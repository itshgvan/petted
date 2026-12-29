# Petted — website Astro

## Chạy local (Node 22.18+)
    npm install
    npm run dev       # http://localhost:4321
    npm run build     # xuất ra dist/
    npm run preview

## Deploy GitHub Pages
1. Tạo repo, rồi: `git init && git add . && git commit -m "init" && git branch -M main && git remote add origin <URL> && git push -u origin main`
2. Repo → Settings → Pages → Source: **GitHub Actions**. Vào tab Actions, chạy lại workflow nếu lần đầu bị lỗi.
3. Cập nhật: sửa file, `git add . && git commit -m "update" && git push`.

## Sửa nội dung
- `src/data/products.ts`: tên gói, giá, mô tả, quyền lợi, cân nặng, hạt giống (`**chữ**` = in đậm).
- `src/data/content.ts`: Home, About Us.
- `src/data/site.ts`: menu, liên hệ, mạng xã hội, `formEndpoint`.
- Nhãn giao diện (nút, nhãn form, tiêu đề mục) nằm trong `src/components` và `src/pages`.
- `npm run content` tạo lại bảng đối chiếu.

## Thay asset từ Figma
Ghi đè file cùng tên trong `public/assets/`:
- `logo/logo.png` (nền trong suốt; footer tự đổi sang trắng)
- `photos/*.jpg` (ảnh vuông, tối thiểu 900×900)
- `backgrounds/grass.jpg` (dải cỏ ngang, lặp được)

Kẹp giấy, ghim, giấy xé, vân giấy, lỗ sổ được vẽ bằng CSS trong `src/styles/global.css`.
`scripts/crop.py` chỉ là công cụ đã dùng để cắt ảnh tạm; đừng chạy lại sau khi thay ảnh thật.

## Đang là placeholder
- Tất cả ảnh và logo được cắt từ ảnh chụp thiết kế (độ phân giải thấp, có thể dính viền).
- Icon header/mạng xã hội/hành trình, chú chó ở thẻ hành trình, nền đồng cỏ, giấy xé.
- Liên kết mạng xã hội, Terms and Conditions, Cookie Policy: `#`.
- Tìm kiếm, tài khoản, giỏ hàng chưa hoạt động. Bỏ Giỏ Hàng / Đặt Ngay dẫn tới trang Contact.
- Form chưa gửi đi cho tới khi điền `formEndpoint`.
- Chọn cân nặng/hạt giống không đổi giá (thiết kế chỉ có một giá mỗi gói).

## Cần xác nhận nội dung (code đang giữ nguyên theo ảnh)
1. Gói giữa: "Gói Trung cấp" (trang Package), "Gói Trung bình" (Home), "Gói Trung Bình"/"Gói Trung Cấp" (trang chi tiết).
2. Nhãn Gói Cao cấp khác nhau: Home "Tổ chức tang lễ + Chậu + Kỷ vật", Package "Tổ chức tang lễ + Gói Trung", chi tiết "Chậu + Kỷ vật".
3. Hạt giống trong nút chọn khác danh sách gợi ý ở Gói Cơ bản.
4. Form dùng chữ mẫu "Input text", "Hint/Placeholder".
5. Số "+9652759735": kiểm tra lại mã quốc gia.
6. Câu cuối phần Mission thiếu dấu chấm; "more personalize" có thể là "more personalized".
