# Tân Hán Ngữ HSK 1 (新HSK教程 1 · Chuẩn HSK 3.0) — Nền Tảng Ôn Luyện Từ Vựng & Ngữ Pháp Chuyên Sâu

Website học tập và ôn luyện toàn diện được xây dựng bám sát 100% **Giáo trình New HSK 1 (新HSK教程 1 — Khung chuẩn HSK 3.0)** với 5 chặng, 15 bài học chuyên sâu.

## Kiến trúc đa giáo trình & Tính năng nổi bật

- **Landing Page chuẩn Production (`/`)**: Giới thiệu phương pháp học sâu 5 bước, trải nghiệm nhanh thẻ từ Mễ tự cách và kệ sách giáo trình từ Sơ cấp đến Chuyên đề.
- **Dashboard Người học tinh gọn (`/dashboard`)**: Tập trung vào *Bài học tiếp theo hôm nay*, *Thẻ SRS đến hạn* và **Tủ sách Giáo trình** — đóng gói trọn bộ **Giáo trình New HSK 1** thành một đầu sách độc lập, sẵn sàng mở rộng thêm New HSK 2, New HSK 3 và các bộ giáo trình PDF khác.
- **Mục lục cuốn sách theo chặng (`/courses/new-hsk-1`)**: Giao diện mục lục 5 chặng có thể đóng/mở gọn gàng, không gây rối mắt cho người học.
- **Trắc nghiệm Từ vựng 3 chiều & Luyện gõ Chữ Hán / Pinyin**: Tích hợp trực tiếp trong Bước 2 của từng bài học, Kho Từ vựng (`/vocabulary`) và Trung tâm Ôn luyện (`/practice`) — hỗ trợ gõ chữ Hán (IME), gõ Pinyin (kèm thanh chọn dấu nguyên âm `ā á ǎ à...` hoặc số `ni3 hao3`) và nghe gõ chính tả.
- **Phòng học chuyên sâu 5 bước cho từng bài (`/lesson/:lessonId`)**:
  1. **Mục tiêu & Khởi động**: Bài vè luyện thanh điệu (`跟读绕口令`), khởi động từ mới (`热身`) & hoạt động giao tiếp (`课堂活动`).
  2. **Từ vựng Mễ tự cách (`米字格`)**: Hơn 310+ từ mới & danh từ riêng với phát âm `zh-CN` 2 tốc độ (`1.0x` / `0.65x`), mã màu 4 thanh điệu Pinyin, âm Hán-Việt, mẹo nhớ chiết tự, cụm từ ghép, **thứ tự nét viết động (`hanzi-writer`)** & **bảng tập viết chữ Hán trực tiếp**.
  3. **Bài khoá Tình huống (45 hội thoại)**: Nghe trọn hội thoại tự động chuyển câu, bật/tắt Pinyin, bật/tắt dịch nghĩa, **chế độ Đóng vai (Roleplay Shadowing)** che lời nhân vật & ghi chú *Tiểu Ngữ giúp sức*.
  4. **Lớp học của Tiểu Ngữ (~42 chủ điểm ngữ pháp)**: Công thức Khẳng định / Phủ định / Nghi vấn, giải thích sâu, lưu ý lỗi người Việt hay mắc, đánh dấu 2 mức *Đã hiểu (`理解`)* / *Đã biết dùng (`会用`)* và bài luyện nhanh tại chỗ.
  5. **Bài tập Tổng hợp & Tổng kết chặng**: Điền từ, sắp xếp câu tiếng Trung, hoàn thành hội thoại, *Món quà của Tiểu Ngữ* & bảng tự đánh giá cuối mỗi cụm 3 bài.
- **Kho Từ điển HSK 1 Toàn tập (`/vocabulary`)**: Tìm kiếm không dấu (`nihao`, `xuesheng`, Hán-Việt, nghĩa Việt), lọc theo bài, từ loại, sổ từ khó ⭐ và từ mở rộng `★`.
- **Cẩm nang Ngữ pháp & Đối chiếu (`/grammar`)**: Tra cứu theo chuyên đề và bảng phân biệt 6 cặp ngữ pháp dễ nhầm nhất (`二/两`, `不/没`, `会/能/可以`, `了1/了2`, trật tự Thời gian – Nơi chốn, `一点儿/有点儿`).
- **Trung tâm Ôn luyện SRS SM-2 & Thi thử (`/practice`)**: Flashcard lặp lại ngắt quãng SM-2 (hỗ trợ phím tắt `Space`, `1–4`, `R`), luyện nghe phản xạ âm – chữ, ghép câu ngữ pháp và thi thử bấm giờ 15 phút.
- **Ngữ âm, Biến điệu & Bút thuận (`/foundation`)**: 4 thanh điệu + thanh nhẹ, 3 quy tắc biến điệu (`你好`, `不`, `一`), 7 quy tắc bút thuận, mẫu câu lớp học và hồ sơ 11 nhân vật xuyên suốt giáo trình.

- **Đồng bộ Đám mây đa thiết bị (Supabase Auth & PostgreSQL 17)**: Đăng ký / Đăng nhập tài khoản học viên, tự động hợp nhất dữ liệu học offline trên trình duyệt với cơ sở dữ liệu đám mây Supabase được bảo vệ bằng Row Level Security (RLS).
- **Chấm điểm Phát âm Tiếng Trung bằng Micro (`zh-CN` Speech Recognition)**: Tích hợp trực tiếp trong *Cùng đọc bài vè*, *Đóng vai Bài khoá* và *Thẻ từ vựng Mễ tự cách*, tô màu xanh/đỏ từng chữ Hán theo độ chính xác và lưu lịch sử luyện nói lên đám mây.

## Khởi chạy dự án

1. Sao chép `.env.example` thành `.env` (hoặc cấu hình biến môi trường `VITE_SUPABASE_URL` và `VITE_SUPABASE_PUBLISHABLE_KEY`).
2. Cài đặt và chạy bản Web / PWA:

```powershell
npm install
npm run dev
```

Sau đó mở trình duyệt tại địa chỉ `http://localhost:5173`.

## Đóng gói ứng dụng di động Native (Android & iOS qua Capacitor)

Dự án đã tích hợp sẵn **Capacitor Native Runtime** (`android/` & `ios/`) cùng các cầu nối gốc cho **Phát âm `zh-CN` (`@capacitor-community/text-to-speech`)**, **Nhận diện giọng nói Micro `zh-CN` (`@capacitor-community/speech-recognition`)**, **Rung xúc giác (`@capacitor/haptics`)**, **Nút Back vật lý Android** và **Offline PWA Service Worker**:

```powershell
# Biên dịch bản mới nhất và đồng bộ sang cả Android & iOS
npm run mobile:sync

# Mở dự án trong Android Studio để chạy máy ảo / xuất file .apk hoặc .aab
npm run mobile:android

# (Trên macOS) Mở dự án trong Xcode để chạy iPhone / xuất file .ipa lên App Store
npm run mobile:ios
```
