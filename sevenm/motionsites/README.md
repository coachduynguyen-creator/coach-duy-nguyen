# SevenM theo MotionSites

Coach Duy duyệt đưa hướng thiết kế này lên `/sevenm/` ngày 04/12/2026, kèm toàn bộ nội dung của trang đang live. Trang chủ chính của Coach Duy nằm ngoài phạm vi này.

Tham chiếu: [Agent Wave của MotionSites](https://motionsites.ai/?prompt=agent-wave). Giữ cảnh luồng sáng, bề mặt kính và nhịp bố cục mở. Màu xanh than, đỏ SevenM; phông Space Grotesk 500/700 và IBM Plex Mono cho nhãn ngắn. Giữ logo hiện hành.

## Nguồn và cách dựng lại

1. Chữ và cấu trúc các phần trang chủ lấy từ `sevenm/components/home-content.json`. Đây là bản nội dung đang công bố trước khi đổi thiết kế. Không lấy HTML đã sinh làm đầu vào.
2. Menu, chân trang, logo doanh nghiệp và phần vấn đề lấy từ các tệp tương ứng trong `sevenm/components/`.
3. Chạy `python3 sevenm/motionsites/build-preview.py` rồi `python3 sevenm/sync-ui.py` ở gốc kho. Lệnh đầu sinh bản riêng; lệnh sau sinh trang chủ chính và đồng bộ lớp giao diện của 28 trang con. Chạy lại không làm thay đổi kết quả.
4. `design.css` và `motion.js` giữ giao diện cùng tương tác trang chủ. `shell.css` dùng cho menu/chân trang toàn khu. `pages.css` nạp sau CSS cũ trên trang con; giữ sơ đồ, bài viết, tài liệu, biểu mẫu và cách tiếp nhận đang có.
5. Dữ liệu mô hình dùng `sevenm/sevenm-standards.js`, đủ 51 chuẩn theo nguồn trang phương pháp. Kiểm bằng `python3 sevenm/sync-standards.py --check`.

Luồng sáng dùng Canvas 2D, giới hạn độ phân giải và số lần vẽ; không tính khi ra ngoài màn hình hoặc tab ẩn. Có hình tĩnh theo cài đặt giảm chuyển động. Không thêm nút xem lại/tạm dừng.

Ảnh có chữ phải nằm ở vùng ảnh riêng, không làm nền dưới chữ giao diện. Không tạo lại ảnh Coach hoặc logo doanh nghiệp bằng AI. Biểu mẫu liên hệ chỉ chuẩn bị nội dung để chép sang Zalo, không tự gửi hoặc lưu dữ liệu.

Tên khu và chương trình giữ đúng bản live trong lần đổi thiết kế này. Việc đổi tên theo D129 và thay offer phải làm theo quyết định riêng; không coi lần xuất bản này là chốt lại các nội dung đang chờ.

## Kiểm tra trước khi xuất bản

Đối chiếu không mất chữ có nghĩa so với trang chủ live, không thay chữ trong 28 trang con. Đã kiểm 29 trang ở 320/375/768/1050/1280px: không tràn ngang, không có ảnh đã tải bị lỗi; liên kết nội bộ và ID hợp lệ. Đã xem trực tiếp các bố cục chính trên trình duyệt, thử menu dịch vụ, menu mobile, 7 trụ cột và biểu mẫu xem trước. Chưa thử iPhone vật lý, Safari hoặc toàn bộ WCAG.
