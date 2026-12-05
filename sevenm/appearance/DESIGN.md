# Chế độ hiển thị SevenM

Website dùng chung nội dung và bố cục cho 2 chế độ Sáng và Tối. Bộ chọn trên thanh điều hướng có 3 lựa chọn: Tự động, Sáng, Tối.

## Hành vi

- Lần đầu dùng cài đặt màu của thiết bị. Khi chọn Sáng hoặc Tối, trình duyệt lưu lựa chọn với khóa `sevenm-appearance`.
- Chọn Tự động để bỏ lựa chọn đã lưu và tiếp tục theo thiết bị.
- Lựa chọn dùng chung giữa các trang SevenM và đồng bộ giữa các tab cùng tên miền. Nếu trình duyệt chặn lưu trữ, bộ chọn vẫn đổi màu trong trang đang mở.
- Bộ chọn là phần tử select gốc của trình duyệt, có nhãn Giao diện và vùng bấm cao ít nhất 44 px.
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
