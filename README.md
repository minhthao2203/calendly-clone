# Calendly Clone — React + Vite + SCSS Modules

Landing page học tập lấy cảm hứng từ trải nghiệm đặt lịch của Calendly. Đây là bản clone giao diện, không phải sản phẩm chính thức và không kết nối hệ thống đặt lịch thật.

## 1. Công nghệ
- React + Vite
- SCSS Modules cho từng component
- Design tokens và responsive mixins dùng chung
- Ảnh SVG minh họa tự tạo nằm trong `public/images/`

## 2. Cài đặt và chạy
```bash
npm install
npm run dev
```
Mở địa chỉ local mà Vite hiển thị trong terminal.

Kiểm tra bản build:
```bash
npm run build
```

## 3. Phân chia thành viên

### THÀNH VIÊN 1 — Quản lý giao diện đầu trang và tích hợp
**Branch:** `feature/header-hero`

Phụ trách:
- `src/components/Header/`
- `src/components/Hero/`
- `src/components/LogoCloud/`
- `src/components/Features/`
- `src/App.jsx` (ghép các component)
- `src/styles/` (variables, mixins, global)
- `src/main.jsx`, `index.html`, `package.json`, `README.md`

### THÀNH VIÊN 2 — Các khu vực nội dung cuối trang
**Branch:** `feature/benefits-footer`

Phụ trách:
- `src/components/Benefits/`
- `src/components/Testimonials/`
- `src/components/Pricing/`
- `src/components/FAQ/`
- `src/components/Footer/`

**Lưu ý:** Thành viên 2 chỉ chỉnh sửa các thư mục được giao. Không sửa `App.jsx`, `main.jsx`, `styles/`, `package.json` nếu chưa thống nhất với thành viên 1.

## 4. Quy ước code
- Mỗi component có một file `.jsx` và một file `.module.scss`.
- Tên class dùng BEM, ví dụ `hero__title`, `pricing__card`.
- Component dùng SCSS Modules: `className={styles["hero__title"]}`.
- Đường dẫn ảnh: `/images/ten-file.svg`.
- Ghi chú tác giả/thành viên phụ trách được đặt ở đầu mỗi file.

## 5. Git workflow đề xuất
1. Đưa bộ khung này lên `main`.
2. Mỗi thành viên pull `main`, tạo branch riêng.
3. Mỗi người commit và push đúng phần được giao.
4. Mỗi người tạo Pull Request vào `main`.
5. Thành viên 1 kiểm tra build và tích hợp sau khi các PR được merge.

Ví dụ:
```bash
git checkout main
git pull origin main
git checkout -b feature/header-hero
```
Thành viên 2 thay branch bằng `feature/benefits-footer`.

## 6. Lưu ý
- Tên người làm đang để là **Thành viên 1** và **Thành viên 2**. Hai bạn có thể đổi thành tên thật trong comment nếu giáo viên yêu cầu.
- Giá, đánh giá và nội dung trong trang đều là dữ liệu demo, không đại diện cho Calendly.
