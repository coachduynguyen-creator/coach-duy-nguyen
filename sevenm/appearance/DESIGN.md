# Chế độ hiển thị SevenM

Website dùng chung nội dung và bố cục cho 2 chế độ Sáng và Tối. Nút biểu tượng trên thanh điều hướng chuyển lần lượt Tự động → Tối → Sáng. Biểu tượng màn hình, mặt trăng và mặt trời thể hiện chế độ hiện tại.

## Hành vi

- Lần đầu dùng cài đặt màu của thiết bị. Khi chọn Sáng hoặc Tối, trình duyệt lưu lựa chọn với khóa `sevenm-appearance`.
- Chọn Tự động để bỏ lựa chọn đã lưu và tiếp tục theo thiết bị.
- Lựa chọn dùng chung giữa các trang SevenM và đồng bộ giữa các tab cùng tên miền. Nếu trình duyệt chặn lưu trữ, bộ chọn vẫn đổi màu trong trang đang mở.
- Nút biểu tượng có vùng bấm 44 × 44 px. Nhãn cho trình đọc màn hình và chú thích khi rê chuột nói rõ chế độ hiện tại và chế độ của lần bấm tiếp theo. Enter và phím cách đều chuyển chế độ. Chuyển biểu tượng trong 200 ms, tắt chuyển động khi thiết bị yêu cầu giảm chuyển động.
- Đổi chế độ giữ nguyên mục đang chọn trong mô hình và Sales OS.

## Các tệp

- `init.js`: xác định chế độ trước khi vẽ trang; theo dõi thay đổi cài đặt thiết bị.
- `controls.js`: điều khiển bộ chọn, đổi logo và cập nhật màu thanh trình duyệt.
- `light.css`: màu sáng dùng chung.
- `home-light.css`: điều chỉnh phần trình bày sáng của trang chủ.
- `home-layout.css`: bố cục thẻ trang chủ, dùng cho cả 2 chế độ.
- `theme.css`: biến màu chung, bộ chọn, màu chữ và thẻ của các trang con.
- `home.js`: chuyển động trang chủ, ánh sáng và nét chuyển động phù hợp với từng nền.
- `logo-light.svg`: logo chữ xanh than trên nền sáng; logo nền tối dùng tệp hiện có.

Tất cả trang chính trong `/sevenm/`, gồm trang chủ, 13 trang giới thiệu và 15 bài viết, đều nạp bộ hiển thị này. Các bản thử riêng không thay đổi.

## Màu và thứ bậc

Nền tối chính là `#080f1b`, thẻ `#14283d`, chữ chính `#f5f8fc`. Nền sáng chính là `#f3f6f8`, thẻ trắng, chữ chính `#14283f`. Đỏ `#bf2639` dành cho nút chính, phần đang chọn và mốc cần chú ý. Vùng giải thích AI dùng xanh ngả ngọc nhẹ để phân biệt với kết quả bàn giao.

Thẻ nội dung có nền và viền rõ; mô hình, phần giải thích và kết quả có vùng riêng. Các đoạn văn dài không đặt thêm nhiều lớp kính. Logo đổi theo nền, ảnh người thật giữ màu gốc. Nội dung và các đường dẫn giữ nguyên khi đổi chế độ.

## Danh sách tiêu chuẩn M6 trong Sales OS

7 mục ngắn dùng chung 1 vùng danh sách, mã và tên nằm cạnh nhau. Bỏ dấu chấm, khung và khoảng cách giữa từng thẻ; thay bằng đường phân cách mảnh. Giữ chữ tên 16 px và mã 13 px. Danh sách có 1 cột khi hẹp, 2 cột khi vùng nội dung đạt 520 px, dựa trên chiều rộng vùng chứa. Hiện đủ 7 mục và giữ thứ tự đọc, không thu gọn nội dung sau nút mở.
