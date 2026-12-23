# Huy Hoàng — ePortfolio

Hồ sơ năng lực số của Phạm Nguyễn Huy Hoàng, sinh viên Công nghệ thông tin tại Trường Đại học Sư phạm Kỹ thuật – Đại học Đà Nẵng. Website được xây dựng theo cấu trúc Bảng A của cuộc thi e-Portfolio 2026.

- Tên miền dự kiến: https://pnhhoang.id.vn
- Ngôn ngữ: tiếng Việt và tiếng Anh.
- Video thuyết minh: bổ sung đường dẫn video chính thức trước khi nộp vòng 2.

![Trang tổng quan ePortfolio](docs/dashboard.png)

![Hai dự án tiêu biểu](docs/projects.png)

## Công nghệ và kiến trúc

- HTML5 ngữ nghĩa, CSS Grid/Flexbox, JavaScript thuần.
- Node.js 20+ dùng để tạo các trang HTML tĩnh từ dữ liệu nội dung.
- Vercel phục vụ thư mục `dist` qua HTTPS sau khi kết nối tên miền.
- Website ePortfolio dùng dữ liệu trong mã nguồn, không yêu cầu API, database, tài khoản quản trị, khóa API hoặc biến môi trường.

```mermaid
flowchart LR
  A[src/content.mjs] --> B[Trình tạo HTML Node.js]
  C[CV, tài liệu và ảnh] --> B
  B --> D[dist: HTML, CSS, JS, tài liệu]
  D --> E[Vercel CDN]
  E --> F[pnhhoang.id.vn]
```

Trang chính có dashboard dẫn đến sáu mục M1–M6. Mỗi dự án có một trang riêng với bài toán, vai trò cá nhân, kết quả, tính năng, công nghệ, kiến trúc và tài liệu. M3 tham chiếu sáu miền năng lực số qua các tính năng thực tế trong hai dự án. Cả hai ngôn ngữ đều được tạo tĩnh, và nội dung hiển thị ngay cả khi JavaScript trình duyệt bị tắt.

## Chạy trên máy

Yêu cầu Node.js từ phiên bản 20. Website không có gói npm bên ngoài.

```bash
npm run dev
```

Mở http://127.0.0.1:3000/ để xem trang chính hoặc http://127.0.0.1:3000/en/ để xem bản tiếng Anh. Lệnh tự tạo bản build trước khi mở máy chủ cục bộ. Sau khi sửa nội dung, chạy lại lệnh để cập nhật bản build.

Tạo bản triển khai:

```bash
npm run build
```

Thư mục `dist/` chứa sáu trang HTML, các tài nguyên công khai, CV và tài liệu mô tả dự án. `dist/` được tạo lại mỗi lần build và đã được đưa vào `.gitignore`.

## Triển khai Vercel

1. Tạo repository GitHub cho mã nguồn ePortfolio. Giữ các tệp CV và hai tài liệu Markdown vì trình build sử dụng chúng để tạo nút tải tài liệu.
2. Tạo Project tại Vercel và import repository. `vercel.json` đã khai báo Framework Preset là Other, Build Command `npm run build` và Output Directory `dist`. Đặt Node.js phiên bản 22 nếu cần chọn phiên bản runtime trong Project Settings.
3. Deploy và kiểm tra đường dẫn Vercel tạm thời. Trong phần Settings → Domains của Project, thêm `pnhhoang.id.vn` vào production.
4. Tại nhà đăng ký tên miền, cấu hình bản ghi DNS theo đúng giá trị được Vercel hiển thị cho tên miền này. Kiểm tra trạng thái tên miền, HTTPS và khả năng truy cập công khai sau khi DNS được xác minh.

Tài liệu tham khảo triển khai chính thức của Vercel gồm [Configure a Build](https://vercel.com/docs/builds/configure-a-build) và [Add a custom domain](https://vercel.com/docs/domains/working-with-domains/add-a-domain).

## Cập nhật hồ sơ

| Nội dung | Vị trí |
| --- | --- |
| Thông tin cá nhân, kỹ năng, học vấn, kinh nghiệm và dự án | `src/content.mjs` |
| Giao diện và cấu trúc trang | `src/render.mjs`, `src/styles.css` |
| Tương tác điều hướng, thanh tiến độ và sao chép email | `src/app.js` |
| CV tải xuống | `CV_PhamNguyenHuyHoang_2113.pdf` |
| Mô tả chức năng hai dự án | `CV_FEATURES.md`, `MO-TA-DU-AN-CV.md` |
| Ảnh chân dung | Đặt ảnh thật vào `assets/portrait.jpg`, `portrait.webp` hoặc `portrait.png`; trình build tự hiển thị |
| Minh chứng dự án | Thêm liên kết `{ label, url }` vào mảng `evidence` của từng dự án |

## Hồ sơ dự thi Bảng A

Bản hiện tại sử dụng thông tin CV, hai tài liệu mô tả, vai trò tự phát triển toàn bộ dự án và kỹ năng điện nước do người dự thi cung cấp. Trang thành tích thể hiện GPA 3.6/4.0, có liên kết tới CV. Ảnh chân dung thật, minh chứng chứng chỉ hoặc giải thưởng, đường dẫn repo/demo của từng ứng dụng và các hoạt động thực tế khác cần được bổ sung theo dữ liệu của người dự thi.

Trước khi nộp vòng 2, hoàn thiện video 3–5 phút và đưa link vào README, kiểm tra tên miền HTTPS và các minh chứng, bổ sung bản mô tả sản phẩm cùng cam kết bản quyền và khai báo AI theo mẫu của Ban Tổ chức. Sau khi phiên bản dự thi đã hoàn chỉnh, gắn tag `v1.0-submit` vào commit cuối cùng và gửi URL repository cùng Commit SHA theo yêu cầu thể lệ.

## Khai báo nguồn và AI

- Thông tin hồ sơ và mô tả hai dự án lấy từ CV, các tài liệu do Huy Hoàng cung cấp và thông tin bổ sung trong quá trình xây dựng website.
- Codex/ChatGPT hỗ trợ xây dựng giao diện, tạo mã nguồn, tổ chức dữ liệu song ngữ, biên soạn nội dung dựa trên tài liệu gốc và kiểm tra bản build.
- Hình nhận diện HH và hai ảnh bìa dự án được tạo bằng OpenAI ImageGen, dùng làm hình minh họa và có nhãn nhận diện trên website. Ảnh chân dung và ảnh chụp sản phẩm thực tế cần lấy từ người dự thi và chính ứng dụng.
- Giao diện sử dụng font hệ thống, biểu tượng và mã nguồn CSS/JavaScript trong repository.
