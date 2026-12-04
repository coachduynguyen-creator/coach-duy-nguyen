# SevenM · 3 demo thiết kế

Đây là 3 bản thử trang chủ độc lập để so sánh. Các trang dịch vụ, thư viện và tự chấm được liên kết tới nội dung hiện hành.

## Hướng thể hiện

- Liquid Glass: xanh than, đỏ trầm, ảnh thật và kính trong. Ảnh người cố vấn luôn rõ mặt và rõ tên.
- Facet Glass: đen khói, bạc và tím. Mặt kính có độ dày, phản sáng và chuyển động theo con trỏ.
- AXON: đen, tím nhạt, chữ lớn và hệ hạt 7M tương tác. Vùng hiệu ứng tách khỏi vùng đọc.

Tham khảo từ thư viện MotionSites: Liquid Glass Agency, Facet Glass Hero và AXON. Bản dựng SevenM có mã riêng. Liquid chỉ tham khảo hình xem trước công khai; không dùng nội dung trả phí bị khóa.

## Chữ và bố cục

Archivo dùng cho tiêu đề, Inter Tight dùng cho nội dung; đầy đủ dấu tiếng Việt, tự lưu trữ phông. Mobile dùng chữ nội dung 17 tới 18 px, danh sách tiêu chuẩn 17 px/500. Lề co theo màn hình. Nhãn nhỏ chỉ dùng cho thông tin phụ.

Mỗi bản có cùng 7 trụ cột, 51 tiêu chuẩn và 3 chặng đồng hành theo nguồn SevenM. Không tự đổi tên chuẩn hoặc thêm lời hứa kết quả. Số liệu Sales OS có nhãn giả định. Các logo doanh nghiệp phản ánh kinh nghiệm của Coach Duy, không phải cam kết hay lời chứng thực riêng cho SevenM.

## Chuyển động và tương tác

Bộ chọn trụ cột hỗ trợ chuột, chạm, phím mũi tên, Home và End. Trên mobile có nút quay lại bộ chọn. Trạng thái đang chọn dùng cả nền, mã và tên; không dựa vào chấm sáng hay dấu tích nhỏ.

Facet và AXON dùng Three.js 0.169.0 tự lưu trữ. Hiệu ứng dừng vẽ khi ngoài vùng nhìn thấy để giảm tải, không có nút tạm dừng hoặc xem lại. Chế độ giảm chuyển động của hệ điều hành được tôn trọng. Vẫn có nội dung dự phòng khi WebGL không khởi tạo được.

## Giới hạn bản thử

Đã kiểm tra bằng Chrome ở desktop và các khổ mobile/tablet mô phỏng. Chưa thử iPhone/Safari vật lý, VoiceOver hoặc toàn bộ WCAG. Các ảnh xem trước là ảnh chụp bản chạy thật, không phải ảnh AI.
