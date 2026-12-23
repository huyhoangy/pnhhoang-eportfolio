# Vét Tủ (ChefMatch) · Tính năng dự án cho CV

## Tiếng Việt

**Vét Tủ (ChefMatch)** là ứng dụng gợi ý món ăn từ nguyên liệu có sẵn, giúp người dùng lên thực đơn và chia sẻ thực phẩm dư với người ở gần để giảm lãng phí.

- **Gợi ý món từ nguyên liệu** — Xếp hạng công thức theo tỷ lệ nguyên liệu bắt buộc đang có, hiển thị nguyên liệu còn thiếu và lọc theo thiết bị nấu. Thuật toán chuẩn hóa dấu tiếng Việt và xử lý một số tên nguyên liệu đồng nghĩa.
- **Quản lý tủ đồ với AI** — Theo dõi số lượng, nơi bảo quản và hạn sử dụng. Tích hợp Google Gemini để trích xuất nguyên liệu từ ảnh thực phẩm, hóa đơn hoặc danh sách nhập bằng văn bản, sau đó cho phép rà soát trước khi thêm hàng loạt.
- **Lập thực đơn tuần và danh sách đi chợ** — Xếp món theo ngày và bữa, nhận gợi ý thực đơn từ nguyên liệu sẵn có. Tự tổng hợp định lượng từ nhiều công thức, quy đổi đơn vị tương thích và trừ lượng thực phẩm còn dùng được trong tủ.
- **Chia sẻ thực phẩm theo vị trí** — Đăng bài tặng hoặc đổi thực phẩm kèm ảnh, tìm bài trong bán kính bằng truy vấn không gian MongoDB, nhắn tin hẹn lấy, xác nhận đã nhận và đánh giá sau khi trao đổi.
- **Theo dõi việc nấu ăn** — Lưu công thức yêu thích, đánh dấu từng bước khi nấu và ghi lịch sử món đã nấu, số lần nấu cùng đánh giá cá nhân.
- **Tài khoản và thông báo** — Hỗ trợ đăng nhập bằng email hoặc Google, xác minh số điện thoại qua Firebase và thông báo cho tin nhắn mới, hoạt động chia sẻ hoặc nguyên liệu sắp hết hạn.

**Công nghệ** · React Native, Expo, Node.js, Express, REST API, MongoDB, Mongoose, JWT, Google Gemini, Firebase Authentication, Expo Notifications, Cloudinary.

## English

**Vét Tủ (ChefMatch)** is a recipe discovery and meal planning app that helps users cook with ingredients they already have and share surplus food with nearby neighbors to reduce waste.

- **Ingredient-based recipe matching** — Rank recipes by the percentage of required ingredients on hand, show what is missing, and filter by cooking appliance. The matching logic normalizes Vietnamese diacritics and handles selected ingredient synonyms.
- **AI-assisted pantry management** — Track quantities, storage locations, and expiry dates. Integrate Google Gemini to extract ingredients from food photos, receipts, or typed lists, with a review step before adding items in bulk.
- **Weekly meal plans and grocery lists** — Schedule meals by day and meal slot, and suggest menus based on available ingredients. Generate grocery lists by totaling recipe quantities, converting compatible units, and deducting usable pantry stock.
- **Location-based food sharing** — Post food giveaways or exchanges with photos, find nearby listings through MongoDB geospatial queries, arrange pickup through in-app messaging, confirm receipt, and leave a review.
- **Cooking progress and history** — Save favorite recipes, check off cooking steps, and track previously cooked dishes, cooking frequency, and personal ratings.
- **Accounts and notifications** — Support email and Google sign-in, Firebase phone verification, and notifications for new messages, sharing activity, and upcoming ingredient expiry.

**Tech stack** · React Native, Expo, Node.js, Express, REST APIs, MongoDB, Mongoose, JWT, Google Gemini, Firebase Authentication, Expo Notifications, Cloudinary.
