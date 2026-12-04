# SevenM, bản thử MotionSites

Bản so sánh thiết kế riêng theo yêu cầu Coach Duy ngày 04/12/2026. Chưa thay trang chủ hoặc các trang con đã duyệt.

Tham chiếu: [Agent Wave của MotionSites](https://motionsites.ai/?prompt=agent-wave). Giữ bố cục mở đầu tập trung, chuyển động dạng sóng và bề mặt kính. Điều chỉnh thành xanh than, đỏ SevenM; dùng logo hiện hành và phông Space Grotesk. Giữ chữ đậm, cỡ chữ dễ đọc theo yêu cầu của Coach Duy, không dùng mặc định chữ mảnh của mẫu.

## Mở bản thử

Đang phục vụ tại `http://127.0.0.1:8798/sevenm/motionsites/` trên máy dựng. Địa chỉ này chỉ mở được trên máy đang chạy máy chủ, chưa phải liên kết công khai.

## Nguồn và cách dựng lại

- Chạy `python3 sevenm/motionsites/build-preview.py` tại gốc checkout.
- Nguồn chữ chính: `sevenm/index.html`. Dải logo, phần vấn đề và chân trang lấy từ `sevenm/components/`.
- Dữ liệu tương tác dùng `sevenm/sevenm-standards.js`, cùng nguồn 51 chuẩn hiện hành.
- Chỉ có `design.css` và `motion.js` tạo diện mạo mới; không sửa các thành phần được dùng lại.
- Luồng sáng được dựng bằng Canvas 2D, có hình tĩnh khi chọn giảm chuyển động. Giới hạn độ phân giải và tốc độ vẽ, ngừng tính khi vùng này ra ngoài màn hình hoặc tab không hiển thị.
- Hình ảnh, logo doanh nghiệp và chân dung dùng tài sản hiện hành. Không tạo lại logo hoặc ảnh Coach Duy bằng AI.
- Tên SevenM trong bản thử phục vụ so sánh giao diện. Quyết định đổi tên khu đang chờ, không coi bản thử là chốt lại tên thương hiệu.
- Không đưa giá, lịch hoặc nội dung chương trình chưa chốt vào bản thử.

## Kiểm tra

Đã xem trực tiếp desktop và mobile đến chân trang; kiểm kích thước 320, 375, 768 và 1280 px, menu điện thoại, chọn 7 trụ cột, phần đổi số liệu và đường dẫn trong trang. Chưa thử iPhone vật lý, Safari hoặc toàn bộ WCAG.
