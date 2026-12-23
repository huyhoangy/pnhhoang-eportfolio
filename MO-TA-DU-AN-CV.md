# MyFormCoach — Mô tả dự án cho CV

## Bản tiếng Việt

**MyFormCoach | Ứng dụng desktop hỗ trợ tự tập qua webcam**

Ứng dụng Windows giúp người tập đối chiếu động tác với video mẫu, xem lại các điểm chênh lệch và theo dõi tiến bộ qua từng buổi. Các bài hỗ trợ gồm squat, cuốn tạ đơn, chống đẩy, tập vai, kéo tạ đơn và plank.

- Xây dựng luồng nhận diện tư thế theo thời gian thực bằng OpenCV và MediaPipe Pose Landmarker để đếm số lần tập, đo thời gian giữ plank và kiểm tra các khớp nhìn thấy qua webcam.
- Phân tích video mẫu có sẵn hoặc MP4 do người dùng nhập, hỗ trợ chọn đoạn cần phân tích và so sánh góc khớp ở các pha chính của động tác.
- Cung cấp góp ý bằng giọng nói tiếng Việt, đánh dấu khớp khi phát lại tại mốc lệch mẫu và so sánh số đo trước và sau khi người dùng thử lại.
- Tích hợp FastAPI và PostgreSQL chạy qua Docker Compose để quản lý tài khoản, thư viện mẫu, lịch tập tuần và lịch sử buổi tập. Video mẫu và bản ghi webcam được xử lý, lưu trên máy người dùng.
- Viết công cụ đánh giá hàng loạt trên video đã gán nhãn để đo sai số đếm lần, sai số thời gian giữ và precision, recall, F1 của các mốc góp ý.

**Công nghệ** · Python, PySide6, OpenCV, MediaPipe Pose Landmarker, FastAPI, PostgreSQL, Docker Compose

## English version

**MyFormCoach | Webcam-Based Workout Coaching Desktop App**

A Windows app that helps users compare their movements with reference videos, review deviations, and track progress across workouts. Supported exercises include squats, dumbbell curls, push-ups, shoulder exercises, dumbbell rows, and planks.

- Built a real-time pose tracking pipeline with OpenCV and MediaPipe Pose Landmarker to count repetitions, measure plank hold duration, and check joint visibility in the webcam feed.
- Analyzed built-in references and user-imported MP4 files, with support for selecting video segments and comparing joint angles at key phases of each exercise.
- Implemented Vietnamese voice feedback, joint overlays on timestamped replays, and before-and-after measurements for users who retry an exercise.
- Integrated FastAPI and PostgreSQL via Docker Compose to manage accounts, reference libraries, weekly workout plans, and session history. Reference videos and webcam recordings are processed and stored on the user's device.
- Built a batch evaluation tool for labeled videos that measures repetition-count and hold-duration errors, as well as precision, recall, and F1 for feedback events.

**Tech stack** · Python, PySide6, OpenCV, MediaPipe Pose Landmarker, FastAPI, PostgreSQL, Docker Compose
