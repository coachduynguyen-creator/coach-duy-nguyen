# SevenM - Bản thử mô hình và lộ trình chuyển động

Bản riêng theo yêu cầu Coach Duy ngày 04/12/2026. Không thay trang `/sevenm/` hoặc 28 trang con đang live.

## Xem và dựng lại

- Đường dẫn: `/sevenm/motion-lab/#mo-hinh`, phần lộ trình ở `#hanh-trinh`.
- Tại gốc kho, chạy `python3 sevenm/motion-lab/build-preview.py`.
- Trang lấy bố cục chung từ `sevenm/motionsites/index.html`, nội dung mô hình và lộ trình từ `sevenm/components/home-content.json`; không ghi ngược vào các tệp đó.
- `lab.js` lấy đủ dữ liệu từ `sevenm/sevenm-standards.js`. Giữ 7 múi bằng nhau và 3 nhóm 2/3/2 của framework đã duyệt.

## Thay đổi

Mô hình có mặt gấp nhẹ, viền bắt sáng và luồng sáng từ tâm tới trụ đang chọn. Chọn 1 trụ hoặc cả nhóm sẽ đổi nội dung và các nhánh sáng tương ứng. Chữ đứng yên, số liệu và tiêu chuẩn giữ nguồn hiện hành. Bảng thông tin gọn theo nội dung; hỗ trợ bàn phím và trạng thái cho trình đọc màn hình.

Lộ trình giữ nguyên 3 chặng đã công bố. Trên máy tính, khung ảnh bám theo vùng đang đọc rồi đổi cảnh theo chặng. Trên mobile, mỗi chặng có hình riêng, hiện nhẹ khi vào màn hình và đổi nhãn đang xem. Không chặn thao tác cuộn. Ảnh thật và chú thích ở 2 vùng riêng, không phủ lên khuôn mặt hoặc chữ trong ảnh.

Dùng chuyển tiếp CSS với đường cong `--ease` đang có; phản hồi 180 tới 220ms, chuyển cảnh 650ms. JS theo dõi cuộn chỉ trong vùng lộ trình, ánh sáng nghỉ khi mô hình ngoài màn hình. Có cách hiển thị theo cài đặt giảm chuyển động; chưa thử trên iPhone vật lý/Safari/VoiceOver hoặc kiểm toàn bộ WCAG.

Tham khảo nền tảng: [Agent Wave](https://motionsites.ai/?prompt=agent-wave) và kỹ thuật cảnh kể theo cuộn của MotionSites. Màu, phông, logo và nội dung theo SevenM.

## Nhịp sáng tối bổ sung ngày 04/12/2026

`atmosphere.css` tạo các vùng xanh thép, xanh than và ánh đỏ khác nhau ở phần thân. `atmosphere.js` thêm dải sáng mảnh phía sau mô hình và cung sáng quay quanh 7 trụ cột; chữ đứng yên. Luồng sáng chỉ vẽ khi vùng mô hình gần màn hình, nghỉ khi tab ẩn và theo cài đặt giảm chuyển động. Hero giữ nguyên mã, hình và hiệu ứng.

Đã xem mobile 375px từ mô hình tới chân trang; đo chiều rộng 320, 375, 768, 1024, 1280px không tràn. Không thay nội dung, ảnh, font hoặc trang chính.
