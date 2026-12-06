# HerCycle — Personal Period Tracker

Website PWA theo dõi chu kỳ kinh nguyệt bằng HTML, CSS và JavaScript thuần.

## Chạy thử

Mở thư mục bằng một static server (service worker không chạy ổn định với `file://`):

```bash
python -m http.server 5500
```

Sau đó mở `http://localhost:5500`. Dữ liệu mẫu không được nhúng sẵn; vào **Thêm kỳ** để nhập dữ liệu thực tế. Dữ liệu được lưu local trên thiết bị bằng `localStorage`. Dùng Sao lưu/Khôi phục để chuyển thiết bị.

## Triển khai miễn phí

Có thể đưa các file tĩnh lên GitHub Pages hoặc Cloudflare Pages. Không commit dữ liệu sao lưu JSON, token Telegram hay thông tin sức khỏe cá nhân.

## Telegram tự động

1. Mở Telegram, tìm `@BotFather`, dùng `/newbot`, lưu token ở nơi riêng tư.
2. Nhắn một tin cho bot, lấy `chat_id` từ `getUpdates`.
3. Deploy `backend/worker.js` lên Cloudflare Workers.
4. Thêm secret `TELEGRAM_BOT_TOKEN` trong Worker settings và bật Cron Trigger (ví dụ mỗi ngày).
5. Tạo D1 database, chạy nội dung `backend/schema.sql`, rồi bind database vào Worker với tên biến `DB`.
6. Bật Cron Trigger chạy mỗi ngày (ví dụ `0 * * * *` nếu muốn kiểm tra mỗi giờ), thêm secret `TELEGRAM_BOT_TOKEN`, rồi deploy `backend/worker.js`.
7. Trong Cài đặt → Telegram, nhập URL Worker và Chat ID, rồi gửi thử. Khi lưu, website tự đăng ký ngày kỳ tiếp theo cho Worker.

Website tĩnh không thể tự gửi thông báo khi đóng trên iPhone. Telegram qua Worker Cron mới chạy được khi người dùng không mở website. Web Push trên iPhone cần PWA đã thêm vào Home Screen, HTTPS, quyền thông báo và một backend lưu subscription; đây là giới hạn của nền tảng, không nên giả định là tự động sẵn có.

## Đăng ký tài khoản Supabase

Trong Supabase vào **Authentication → URL Configuration**, đặt Site URL là `https://minhman2003.github.io/QLCK/` và thêm URL này vào Redirect URLs. Nếu bật Confirm email, người dùng phải mở email xác nhận (kiểm tra cả Spam) trước khi đăng nhập. Website có nút gửi lại email xác nhận.

## Lưu ý sức khỏe

Ngày rụng trứng/cửa sổ dễ thụ thai chỉ là ước tính dựa trên dữ liệu chu kỳ, không phải biện pháp tránh thai hay chẩn đoán y tế. Nếu đau dữ dội, kéo dài hoặc bất thường, hãy trao đổi với nhân viên y tế.
