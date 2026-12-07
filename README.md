# Luyện Tập Tư Duy Tính Toán & Python UET

Hệ thống luyện tập và thi thử học phần Tư duy tính toán (COM1050 - UET) & Python Senior Hardcore, hỗ trợ **Đăng ký / Đăng nhập đồng bộ Cloud**, **Chế độ Khách (Guest)** và **Bảng Quản Trị Người Dùng & Blacklist (Admin)**.

## Các Tab chính
1. **📋 120 Bài Python**: 100 câu Python Hardcore Senior Level + 20 câu Code & Lỗi Hệ Thống.
2. **📘 100 Câu CT UET**: Bộ 100 câu Tư duy tính toán & Python UET chuẩn khung đề thi cuối kỳ, giao diện danh sách có ô tích xanh hoàn thành, nộp sai không tính lượt nộp và khóa đáp án cho tới khi làm xong.
3. **📕 Đề GK UET - Tiếng Việt**: Bản dịch Tiếng Việt hoàn chỉnh đề *Midterm Exam — Tư duy tính toán* (20 câu • 3 phần • 100 điểm), chấm tự động kết hợp đối chiếu Rubric tự luận và lưu lịch sử.
4. **📙 Đề Thi Thử Tổng Hợp**: Bộ đề thi thử tổng hợp học phần Tư duy tính toán (20 câu • 3 phần • 100 điểm) tích hợp chấm tự động trắc nghiệm + Rubric tự luận kèm lời giải mẫu chi tiết.
5. **🎓 Đề CK UET - File 1**: Đề kiểm tra cuối kỳ 20 câu chuẩn cấu trúc đề thi UET (20 điểm, giới hạn đếm ngược 24 phút hoặc tự do).
6. **🎲 Thi ngẫu nhiên 20 câu**: Bốc ngẫu nhiên 20 câu hỏi từ ngân hàng 220 bài, chấm điểm thang 10 và lưu lịch sử kiểm tra.
7. **🛡️ Quản lý User (Dành riêng cho Admin)**: Theo dõi danh sách toàn bộ tài khoản, xem tiến độ chi tiết từng học viên, tạo tài khoản, đặt lại mật khẩu và khóa/gỡ **Blacklist** tức thời.

## Kết nối Cloud Database miễn phí trên Vercel (Upstash Redis)
Để lưu tài khoản và tiến độ người dùng vĩnh viễn trên Vercel:
1. Mở dự án trên **Vercel Dashboard** → vào tab **Storage** (hoặc **Marketplace**) → bấm **Create Database**.
2. Chọn **Upstash** → **Serverless Redis** (gói **Free** miễn phí) → kết nối (**Connect Project**) với project `120bailuyenuet` (Vercel tự động thêm biến `UPSTASH_REDIS_REST_URL` và `UPSTASH_REDIS_REST_TOKEN`).
3. Vào tab **Deployments** → bấm **Redeploy** lần deploy mới nhất để Serverless API `api/cloud.js` nhận biến môi trường.

## Chạy cục bộ trên máy
- Chạy `start.bat` hoặc `python server.py` để khởi động cả giao diện web và API `/api/cloud` tại `http://127.0.0.1:8085`.
