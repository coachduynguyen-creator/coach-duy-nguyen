# SevenM · Bản thử theo hướng biên tập

Bản thử độc lập để so sánh tại `/sevenm/huong-moi/`. Không thay giao diện tại `/sevenm/` hoặc `/sevenm/motion-lab/`.

## Hướng thiết kế

Tham khảo cấu trúc Orvante Agency trong MotionSites: mở đầu sáng với ảnh chân dung, chữ lớn, phần định hướng tối có chữ đổi màu theo cuộn, tiếp nối bằng các phần có thứ bậc rõ. Ảnh, nội dung, mô hình và tài sản thuộc SevenM; không dùng số liệu hoặc hình ảnh minh họa của thương hiệu tham khảo.

Nguồn tham khảo: https://motionsites.ai/?prompt=orvante-agency

## Màu và chữ

- Nền giấy: `#efeee7`.
- Mực: `#15201a`.
- Điểm nhấn: `#d0f56b`.
- Nền mô hình: `#e0e5d9`.
- Tiêu đề: Archivo, biến thiên trọng lượng và độ rộng.
- Nội dung: Inter Tight. Nội dung chính mobile 17–18px; tên tiêu chuẩn 17px/500; tiêu đề phần 34–49px. Các nhãn chỉ dẫn nhỏ dùng 9–12px, không dùng làm nội dung chính.
- Phông tự lưu tại `assets/fonts/`, gồm tập ký tự tiếng Việt, Latin và Latin mở rộng. Giấy phép OFL kèm theo.

## Nội dung và tương tác

- Trang chủ đầy đủ, tích hợp bộ khám phá 7 trụ cột và 51 tiêu chuẩn.
- `assets/standards.json` là bản chụp dữ liệu từ `../sevenm-standards.js`; tên và số lượng không đổi.
- Chọn trụ cột bằng chuột, chạm hoặc phím mũi tên, Home, End. Mobile chuyển đến phần nội dung vừa chọn, có nút trở lại bộ chọn.
- Các đường dẫn xem dịch vụ, đánh giá, thư viện và Coach Duy mở nội dung hiện hành. Các trang con đó chưa được dựng lại theo hướng thử này.
- Sales OS là minh họa công cụ hỗ trợ triển khai. Số liệu gắn nhãn giả định, không phải kết quả khách hàng.
- Liên hệ mở Zalo đội ngũ SevenM; không có biểu mẫu giả vờ gửi dữ liệu.

## Chuyển động

- Chữ mở đầu được hé lộ, ảnh xuất hiện nhẹ; số 7 chuyển động chậm phía sau chân dung.
- Thông điệp đổi màu chữ theo cuộn. Màu chữ ban đầu vẫn đạt tương phản để đọc.
- Các phần nội dung xuất hiện khi đi vào khung nhìn; biểu đồ mở theo chiều cao.
- Chọn tiêu chuẩn chuyển nội dung nhẹ. Không có nút xem lại hoặc tạm dừng không rõ công dụng.
- Tôn trọng `prefers-reduced-motion`; chữ và nội dung vẫn đọc được nếu không chuyển động.

## Ranh giới bản thử

Giữ nguyên tệp logo và hình gốc. Logo được hiển thị đơn sắc bằng CSS riêng trong bản thử. Không thay đổi tài sản nhận diện chuẩn, giá, gói dịch vụ hay lời hứa kết quả của doanh nghiệp.
