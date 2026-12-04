# Quy chuẩn thiết kế SevenM

Coach Duy chốt ngày 27/11/2026: hình khối và thông tin phải tách rõ khỏi nền như framework tròn. Áp dụng cùng nguyên tắc cho website, slide và tài liệu. Giữ xanh than, đỏ thương hiệu, logo M gấp và nội dung 51 chuẩn hiện hành.

## Một nguồn cho mỗi phần

- `design-system.css`: thang chữ và bề mặt dùng chung, nạp cuối trên đủ 12 trang.
- `framework-wheel.js/css`: 7 trụ thuộc 3 nhóm 2/3/2, chọn nhóm hoặc chọn trụ riêng. Coach chốt lại ngày 27/11/2026: các múi có góc bằng nhau và khe ngăn đều; phân nhóm bằng màu, không tăng khoảng cách ở ranh giới nhóm.
- `phuong-phap/index.html`: nguồn 51 chuẩn. Chạy `sync-standards.py` để sinh dữ liệu và `--check` để bắt lệch.
- `sales-os-map.js`: cách dựng sơ đồ nguồn đã được duyệt, không thay bằng các thẻ lớn đơn điệu.

## Chữ theo vai trò

Thang chữ và các giá trị màu trong bản mã hiện tại là phần triển khai do Codex đề xuất theo nguyên tắc đã chốt. Coach Duy chưa duyệt riêng từng con số.

Space Grotesk cho chữ chính, đủ tiếng Việt; IBM Plex Mono chỉ cho mã và nhãn ngắn. Tiêu đề 700, nội dung 500. Không dùng thêm phông cho cùng vai trò.

| Vai trò | Máy tính | Điện thoại |
| --- | --- | --- |
| Tiêu đề trang | 42 tới 64 px theo màn hình | 36 px, 32 px ở màn hình 320 |
| Tiêu đề khu vực | 32 tới 44 px theo màn hình | 32 px |
| Tiêu đề nội dung mở rộng/lời mời | 32 px | 28 px |
| Tiêu đề khối | 26 px | 24 px |
| Đoạn giới thiệu | 20 px | 18 px |
| Nội dung | 18 px | 18 px |
| Ghi chú/chân trang | 14 px | 14 px |
| Nút chính | 16 px, đậm 700 | 16 px, đậm 700 |

Ngoại lệ có mục đích: chữ trong mô phỏng giao diện 14 tới 16 px; tên trụ trên vòng tròn tối thiểu 14 px; nhãn mã ngắn 12 px; chữ vector trong sơ đồ có chế độ phóng to; số lớn biểu thị số ngày hoặc chỉ số không dùng cỡ tiêu đề thông thường. Không ép mọi chữ về cùng cỡ và làm mất phân cấp.

## Tách nền bằng 3 mức

Nền trang xanh than tối, khối nội dung dùng `--surface-main`, khối cần nhấn hoặc hình vẽ dùng `--surface-high`. Có đường biên và bóng mềm; chữ phụ vẫn đọc rõ. Đỏ dành cho hành động hoặc trạng thái được chọn. Không tăng độ sáng toàn bộ nền trang để chữa một khối bị chìm.

Slide theo cùng nguyên tắc phân cấp và tương phản; cỡ chữ phải điều chỉnh theo khổ trình chiếu, không sao chép nguyên số px của website. Khối nội dung và biểu đồ phải sáng hơn nền, chữ rõ khi nhìn ở xa. Không tự tạo số liệu để trang trí biểu đồ.

## Cách kiểm trước khi giao

Thử đủ 12 trang ở desktop và mobile, chiều rộng 320 không tràn toàn trang; kiểm 7 trụ/3 nhóm, bàn phím, liên kết mở đúng chuẩn, menu và chân trang. Đo các cặp màu chữ chính. Không thay đổi cách nhận đăng ký thật khi chỉ sửa giao diện. Chưa thử iPhone vật lý, Safari hoặc toàn bộ WCAG thì ghi rõ.

## Dàn hình vẽ trong khổ thực tế

Trang phương pháp đặt giới thiệu phía trên và framework toàn chiều ngang phía dưới. Không lồng bố cục vòng tròn cùng 3 thẻ vào một nửa chiều ngang của hero. Khi khối chứa hẹp, chuyển xếp chồng theo chiều rộng của chính khối chứa. Kiểm chữ trong hình có chồng nhau hoặc chạm tâm không; kiểm tràn ngang toàn trang không đủ để bắt lỗi này.

## Số liệu và tình huống vận hành

Coach chốt ngày 27/11/2026: sau Sales OS và thanh logo có section đối chiếu vấn đề phòng kinh doanh, gồm biểu đồ lớn 40/60 và 4 tình huống mở rộng. Học cách nhấn số và thanh tỷ lệ từ slide AI, giữ màu SevenM. Dùng Salesforce State of Sales 2026 trang 8, ghi rõ trung bình, năm báo cáo, thời gian khảo sát và phạm vi quốc tế. Không coi 60% công việc khác là lãng phí; không tự tạo tỷ lệ cho 4 tình huống.

`pain-section.css/js` chỉ nạp trên trang chủ. Số có sẵn khi tắt JS, chuyển động biểu đồ chạy 1 lần khi xuất hiện; ánh nền chậm theo hệ chuyển động đang có. Các tình huống dùng details/summary, mở bằng bàn phím không chạy hiệu ứng. Mobile xếp biểu đồ trước, tình huống sau; giữ khoảng trắng giữa các từ khi ẩn ngắt dòng.

Coach chốt bổ sung ngày 27/11/2026: phần Cách SevenM đồng hành giữ bố cục tiến trình, bỏ nền box của 4 bước. Tách nội dung khỏi nền không đồng nghĩa mọi nội dung đều phải có khung.

## Thứ tự nội dung trang chủ

Coach duyệt ngày 27/11/2026: sau section vấn đề là mô hình 7M, rồi sơ đồ công nghệ với tiêu đề Đưa 7M vào vận hành với công nghệ và AI, sau đó tới dịch vụ. Lời mời trao đổi cuối trang gom câu hỏi và nút thành một cụm, nút ngay dưới câu hỏi.

## Trình bày trang Công nghệ và AI

Coach phản hồi ngày 27/11/2026: 7 hàng chữ và 4 thẻ chữ dài thiếu cảm giác công nghệ, lệch hero. Triển khai mới trong technology-story.css/js: chọn trụ 7M ở một bên, vùng tập trung có luồng minh họa 7M → AI hỗ trợ → người phụ trách, đọc đúng nội dung trụ đã chọn và mở tiêu chuẩn tương ứng. 4 bước triển khai nối bằng đường sáng, chữ đặt trực tiếp trên nền; tablet xếp 2 cột, mobile thành tiến trình dọc. Phần nguyên tắc bên dưới dùng chữ và đường phân cách, không lặp thẻ nền. Không thêm số liệu, không thay nội dung chuyên môn, không dùng 7 thẻ lớn lặp lại. Có chế độ giảm chuyển động; không có JS vẫn đọc được cả 7 trụ.

## Điều chỉnh phần thân theo phản hồi 28/11/2026

Coach chỉ rõ 2 lỗi: toàn trang một màu xanh và chữ chìm vào nền; hero tốt vì pha xanh đỏ, có hiệu ứng và chiều sâu. Không tăng sáng bằng cách phủ thêm xanh lên cả nền và hộp. Phần thân cần các vùng ánh đỏ có vị trí, bề mặt kính tối trung tính ở phía trước, chữ trắng đủ tách khỏi nền. Giá trị CSS là phần triển khai đang chỉnh theo phản hồi, chưa coi mọi con số màu đã được Coach duyệt riêng.

`refinement.css/js` nạp cuối trên 12 trang hiện hành. Không nạp lên trang thử. Giữ hero chính và thang chữ Space Grotesk/IBM Plex Mono. Mỗi loại nội dung dùng cách trình bày phù hợp: bộ chọn 7 trụ với một chương đang đọc, quy trình mở có luồng kết nối, hành trình tự chấm có mô phỏng, thư viện bìa tài liệu, nội dung triển khai dùng biểu tượng và nền mở. Không lặp hộp lớn chứa chữ cho mọi phần.

51 chuẩn trong HTML phương pháp vẫn là nguồn chuẩn, JS chỉ thay cách đọc; liên kết trên vòng tròn và bộ chọn chương phải đồng bộ. Mô phỏng tự chấm không tạo điểm số hoặc kết quả doanh nghiệp. Không đổi cách nhận đăng ký. Biểu tượng Phosphor trong assets/ui có giấy phép kèm theo.

Chỉ số có nguồn phải hiện đúng giá trị từ đầu. Với 40% thời gian bán hàng, chỉ thanh tỷ lệ chuyển động; không đếm số từ 0 để ảnh chụp giữa chừng hiện 34% hoặc một số khác với nguồn.

## Ảnh lồng trong nội dung dịch vụ

Coach Duy chốt ngày 28/11/2026: dùng ảnh thật lồng phía sau như khối đào tạo để trang sống động hơn. Áp dụng có chọn lọc ở các phần nói về tư vấn, triển khai và huấn luyện; chọn ảnh khác nhau đúng ngữ cảnh. Lớp phủ và vị trí ảnh phải được chỉnh riêng trên điện thoại để chữ trắng rõ, người trong ảnh vẫn nhận ra được. Phần tiêu chuẩn, biểu đồ và số liệu tiếp tục dùng hình vẽ phù hợp nội dung.

`photo-surfaces.css` giữ lớp ảnh của 3 khối dịch vụ trên trang chủ và trang tổng quan dịch vụ, nạp sau `refinement.css`. Ảnh trang trí bằng CSS, nội dung chính vẫn nằm trong HTML.

## Sơ đồ chi tiết và thư viện chọn lọc, 28/11/2026

Coach Duy yêu cầu phần chi tiết 51 chuẩn dùng sơ đồ giống demo trang chủ. Trang Phương pháp tái dùng `SevenMDiagrams` trong `sevenm-demo.js`, giữ danh sách HTML làm nguồn. `method-diagrams.js/css` thêm nút chọn từng chuẩn, đường nối chuyển động và vùng đọc tên chuẩn; AI hỗ trợ và tài liệu ở dưới sơ đồ. M6 giữ nhãn số liệu giả định. Không tự thêm điểm số đánh giá doanh nghiệp.

Thư viện `/sevenm/blog/`, `/sevenm/podcast/`, `/sevenm/tai-lieu/` lấy nội dung công khai từ cùng website. `library-manifest.json` ghi nguồn và các mục được chọn; `build-library.cjs` dựng HTML tĩnh bằng jsdom 27. Chỉ lấy nội dung phục vụ bán hàng, xây dựng phòng kinh doanh và quản lý. Bản bài viết dùng canonical tới bài gốc; giữ đủ nội dung, chuẩn hóa số và một số cụm theo bảng `library-copy-edits.json`, không sửa trang nguồn. Bìa PDF là trang đầu tài liệu thật. 9 e-book giữ luồng nhận đăng ký trên trang nguồn, PDF giới thiệu 7M mở trực tiếp như trước.

Khi dựng lại thư viện, mỗi CSS/JS chỉ được nạp 1 lần; chặn 4 ảnh khẩu hiệu sales cũ theo AGENTS của website. Đo khoảng nối chân trang: main dùng flow-root để margin khối cuối nằm trong nền trang, không lộ dải đen của body.

## Rà trang con theo loại nội dung, 28/11/2026

Theo yêu cầu của Coach Duy, rà 28 trang con gồm 13 trang chính và 15 bài đọc. Dùng `visual-sections.js/css` để dựng hình từ chính tiêu đề, đoạn giải thích và liên kết trong HTML; không thêm số liệu minh họa kết quả. Trang chủ không nạp lớp này.

- Thiết kế: sơ đồ nhu cầu và bản vẽ kết nối 7 phần.
- Triển khai: hệ thống 4 thành phần và cầu nối trách nhiệm 2 bên.
- Huấn luyện: ảnh thực hành theo vai trò, luồng tình huống/cách làm/phản hồi.
- Tổng quan dịch vụ: các điểm nối trong cách làm cùng doanh nghiệp.
- Cố vấn: ảnh trao đổi và 3 phần thông tin chuẩn bị.
- Liên hệ: cây chọn nhu cầu, giữ nguyên liên kết tiếp nhận đang có.
- Coach Duy: bộ ảnh bối cảnh làm việc, phần kinh nghiệm vẫn dùng đúng câu đã công bố.
- Thư viện: minh họa luồng biểu mẫu/công cụ; bài dài có sơ đồ mục lục liên kết đúng các đề mục, điện thoại dùng thanh cuộn riêng.
- Giữ các phần đã có hình phù hợp: 7M/51 chuẩn, Sales OS, mô phỏng tự chấm, ảnh bài viết, podcast và bìa PDF thật.

Đã kiểm trực tiếp 28 trang ở 1280px và 375px tới chân trang; 17 lựa chọn ở 1280/820/375/320px, không tràn ngang hoặc chồng nút với vùng trung tâm. Đã chỉnh khoảng cách, vị trí ảnh và bố cục đọc trên điện thoại qua ảnh trình duyệt thật. Kiểm bàn phím, liên kết tiêu chuẩn và mục lục đạt. Chưa thử thiết bị thật hoặc toàn bộ trình đọc màn hình.


## Sửa mép ánh sáng và phần chuyển tiếp, 29/11/2026

Coach chỉ ra các vùng nền chữ nhật lộ mép trên trang Thiết kế. Nguyên nhân là các ellipse có kích thước cố định vượt vùng section ngắn; animation và kiểm không tràn ngang không phát hiện được chất lượng mép nền. Thêm mặt nạ tan về trong suốt ở cả 4 mép của ánh sáng dùng chung, giữ xanh than và ánh đỏ, không che chữ hoặc đổi hero. Khi kiểm ảnh cần nhìn cả vùng giao giữa 2 section, gồm phần ngắn và màn hình rộng.

Phần Sau thiết kế dùng 2 cột mở: tiêu đề nhỏ hơn bên trái, giải thích/nút bên phải; điện thoại xếp dọc. Đây là điều chỉnh triển khai theo ảnh lỗi, không phải thay đổi nội dung chương trình. Đường nối phân công 2 bên ở trang Triển khai chỉ hiện khi còn đủ không gian; trên điện thoại bỏ đường nối để không xuyên qua chữ.

## Khả năng đọc của bản thử Benadep, 02/12/2026

Coach phản hồi nhiều chữ nhỏ và cần xem lại trên mobile. Chỉ áp dụng tại `sevenm/benadep/`; không thay thang chữ hoặc giao diện live của các trang khác. `readability.css` nạp cuối, dùng các vai trò từ quy chuẩn phía trên: nội dung 18px, mô tả trong thẻ 16px, ghi chú/liên kết 14px, nút 16px đậm 700. Mã ngắn và nhãn phụ ngắn dùng 12px; tên trụ trên vòng tròn từ 14px. Logo SVG giữ tỷ lệ nhận diện; câu dưới logo là chữ cần đọc và phải theo cỡ ghi chú, không được bỏ qua khi rà chữ nhỏ. Đây là mức triển khai Codex điều chỉnh theo yêu cầu, chưa phải Coach duyệt riêng từng số.

Space Grotesk tiếp tục cho nội dung 500 và tiêu đề/nút 700. IBM Plex Mono dành cho mã/nhãn ngắn. Không giảm chữ của mobile xuống 7 tới 10px để nhồi bố cục; chuyển thẻ thư viện thành 1 cột và cho khung ảnh/sơ đồ tự tăng chiều cao. Bỏ blur trên nội dung khi cuộn; giữ ánh sáng/chuyển động nền. Các số 7/51/3 hiện đúng ngay từ đầu.

Chữ phụ #C5D3E1 trên mặt sáng #243A50 có tương phản 7,67:1; chữ trắng #FFFFFF trên nút #DC2026 có tương phản 4,91:1. Chữ trên ảnh dùng lớp nền tối gần đặc riêng, không dựa vào màu ảnh. Đo theo công thức sRGB của WCAG; đây chỉ là các cặp đã kiểm, không phải chứng nhận toàn bộ WCAG. Mức 18/16/14/12px là quy ước thiết kế của dự án, không phải cỡ chữ tối thiểu do WCAG quy định.

Coach chỉ lỗi câu dưới logo còn nhỏ ngày 02/12/2026: sửa thành 14px/700 ở cả desktop/mobile, cho xuống dòng tự nhiên, tăng chiều cao header mobile để không ép chữ nhỏ. Khi rà cỡ chữ, tính cả câu dưới logo và chữ trong nhận diện nếu đó là thông điệp cần đọc; chỉ hình chữ logo gốc giữ nguyên.

Ảnh có người trong bản thử: chú thích phải đặt dưới ảnh, không phủ lên khuôn mặt. Khối chẩn đoán bỏ thanh tỷ lệ minh họa không có nguồn; giữ ảnh và câu chú thích. Khi tăng cỡ chữ phải rà lại vị trí chú thích trên ảnh, không chỉ đo tràn ngang.


## Dải logo và số liệu theo vấn đề, 02/12/2026

Coach bác các ô trắng ngày 02/12/2026. Dải doanh nghiệp dùng đúng ảnh đơn sắc nền trong suốt của trang chủ coachduynguyen.vn, tại `assets/partners/mono/`. `partner-strip.css` dùng chung trang chủ SevenM và bản Benadep: không nền/viền/bo góc riêng từng logo, giữ tỷ lệ tự nhiên; chiều cao 36px máy tính, 28px điện thoại, opacity 1 để rõ trên xanh than. Không ép chiều rộng bằng nhau, không vẽ lại nhãn hiệu.

Khối vấn đề chỉ mở 1 tình huống. Hướng dẫn chọn nằm trên cả 2 cột; khung số liệu và mục đầu bắt đầu cùng hàng. Trên điện thoại, số liệu nằm ngay dưới tình huống đang chọn. Bàn phím dùng thao tác của summary; thay đổi số liệu được thông báo bằng vùng trạng thái. Giảm chuyển động theo cài đặt hệ điều hành.

4 số liệu tham khảo từ Salesforce State of Sales 2026, lần lượt trang 8, 11, 25 và 15. 40% là thời gian bán hàng; 47% là ý kiến về tiếp cận khách mới; 75% là ý kiến về huấn luyện; 46% chỉ thuộc nhóm người làm bán hàng có AI Agent. Đây là thông tin liên quan để đối chiếu, không chứng minh nguyên nhân của từng vấn đề và không phải kết quả SevenM. Chỉ mục đầu ghi phần còn lại 60%; không tự gán ý nghĩa cho phần còn lại của 3 khảo sát kia.


## Thống nhất liên hệ và ảnh đại diện, 02/12/2026

Coach chốt bên tiếp nhận là đội ngũ SevenM, hỗ trợ Coach Duy Nguyễn. Nhãn Zalo và chân trang dùng tên SevenM; không gọi bên tiếp nhận là đội ngũ Next Gen Founder. Chức danh Sáng lập Cộng đồng Next Gen Founder của Coach Duy vẫn giữ đúng. Số Zalo và email đang có không đổi.

Không dùng ảnh cũ `/img/mc/mc-banlamviec.webp` trong SevenM. Trang Cố vấn dùng chân dung `/img/cd-chan-dung.webp`, giữ trọn khuôn mặt và tỷ lệ người. Những vùng công việc trước đây dùng ảnh cũ chuyển sang ảnh ghi chép `/img/bl-viet-tay.webp`. Câu định vị ở chân trang dùng cân dòng để tránh từ chuẩn đứng riêng. Các bản dựng thư viện lấy footer từ trang chủ hiện hành.


## Đồng bộ website theo trang chủ mới, 02/12/2026

Coach yêu cầu đồng bộ toàn bộ trang con theo bản trang chủ SevenM/Benadep đã duyệt, gồm bố cục, phông, ảnh, chuyển động và mobile. Trang chủ chính `/sevenm/` dùng bản mới, giữ phần số liệu theo vấn đề và đủ 30 logo doanh nghiệp. Bản Benadep vẫn làm nguồn dựng trang chủ; trang con giữ nội dung, 51 chuẩn, bài viết, tài liệu và liên kết tiếp nhận đang có.

Nguồn menu và chân trang duy nhất: `components/header.html` và `components/footer.html`. Chạy `python3 sevenm/sync-ui.py` sau khi sửa nguồn để đồng bộ 30 trang. Không sửa từng bản menu/footer rồi để nơi khác giữ chữ cũ. `ui-shell.css/js` giữ menu, điều hướng hiện tại, modal mobile và chân trang; `ui-pages.css` giữ bố cục và bề mặt trang con. Các CSS cũ chỉ giữ cấu trúc/hoạt động của sơ đồ và thư viện, giá trị trình bày theo lớp mới nạp cuối.

Cùng font Space Grotesk 500/700 và IBM Plex Mono cho mã/nhãn ngắn. Nội dung 18px, lời dẫn 20px máy tính/18px mobile, tiêu đề trang tối đa 64px/34 tới 42px mobile, ghi chú 14px, nhãn ngắn 12px, nút 16px. Trang bài đọc dùng 20px/18px cho đoạn dài. Khi ẩn br trên mobile phải giữ khoảng trắng giữa 2 từ.

Trang dịch vụ dùng các hàng rộng có ảnh, cùng nhịp với 3 chặng trang chủ. Trang chuyên môn giữ sơ đồ tương tác với màu kính trung tính. Thư viện và bài đọc dùng bố cục riêng, không ép vào cùng 3 thẻ. Ảnh chân dung và chú thích không phủ lên mặt; không dùng ảnh cũ mc-banlamviec. Không thêm ảnh AI để mô tả hoạt động thật của Coach.

Chuyển động: ánh đỏ nền có chuyển động chậm, phản chiếu theo con trỏ trên máy tính, nội dung hiện nhẹ khi vào màn hình. Không blur chữ hoặc nghiêng khối nội dung trang con. Tôn trọng prefers-reduced-motion; menu mobile dùng dialog, cuộn được, đóng bằng Escape và trả focus về nút mở. Trang chủ giữ hiệu ứng không gian, có bản CSS khi WebGL không dùng được.

### Lề nội dung trang chủ khi ghép thành phần

Khối dùng `.content` trên trang chủ phải có cùng giới hạn 1152px và lề tối thiểu 40px desktop, 32px tablet, 20px mobile, 16px tại khổ 320px. Kiểm tọa độ mép trái/phải của khung nội dung; scrollWidth bằng viewport chưa chứng minh nội dung có đủ khoảng thở. Dải logo và nền trang vẫn có thể chạy toàn chiều ngang.

### Cách đồng hành của SevenM

Phần Cách làm trình bày 3 chặng từ cấu trúc dịch vụ D106, D108 và D116: chẩn đoán/chọn ưu tiên; cùng thiết kế 7 trụ cột và áp dụng thật 2 tới 3 việc; triển khai và tiếp tục đồng hành theo nhu cầu. Đây là cách giới thiệu dịch vụ, không phải một framework mới hay quy định mọi doanh nghiệp phải mua hết các gói. Chiến lược/kế hoạch nằm trong thiết kế; hướng dẫn, huấn luyện và đo lường gắn với việc áp dụng. Công nghệ và AI được chọn theo cách vận hành, không thay cả chặng thiết kế hệ thống bằng sơ đồ công cụ. Không tự gắn thời hạn/giá mới khi bản chương trình đang chờ thống nhất. Giữ demo Sales OS ở phần công cụ đã có.


## Bản MotionSites được chọn, 04/12/2026

Mục này thay chỉ dẫn nguồn Benadep của ngày 02/12 khi dựng lại trang chủ. Coach duyệt đưa thiết kế MotionSites lên khu SevenM, bổ sung đủ nội dung của bản live. Trang chủ chính Coach Duy, công cụ đánh giá và đường nhận thông tin nằm ngoài phạm vi đổi thiết kế.

Nguồn chữ trang chủ là `components/home-content.json`; nguồn giao diện là `motionsites/build-preview.py`. Chạy lần lượt `build-preview.py` và `sync-ui.py`. Menu/chân trang vẫn lấy từ `components/header.html` và `footer.html`. Không lấy `sevenm/index.html` đã sinh làm nguồn để tránh lặp cấu trúc. Bản Benadep và bản thử Sites riêng được giữ lại.

`motionsites/design.css` cùng `motion.js` giữ cảnh luồng sáng và giao diện trang chủ. `motionsites/shell.css` giữ menu kính và chân trang cho đủ 29 trang; trang con nạp thêm `motionsites/pages.css` sau lớp giao diện cũ. Trang chủ không nạp bộ điều khiển menu cũ để tránh mở dialog 2 lần.

Giữ Space Grotesk 500/700, màu xanh than tối và đỏ. Không phủ chữ giao diện lên ảnh bìa đã có chữ. Ảnh huấn luyện và bìa tài liệu nằm trong vùng riêng; chú thích ảnh làm việc nằm dưới ảnh. Các đoạn văn và nội dung dịch vụ giữ nguyên bản live trong lần chuyển giao diện này. Không tự đổi tên khu hoặc chương trình đang chờ chốt.

Đã kiểm 29 trang ở 5 chiều rộng 320/375/768/1050/1280px, đủ 51 chuẩn, liên kết nội bộ, ảnh, menu mobile và dịch vụ, 7 trụ tương tác, biểu mẫu xem trước. Chưa thử iPhone vật lý/Safari hoặc toàn bộ WCAG. Khi bảo trì cần xem bằng mắt vùng ảnh/chữ và khoảng lề, không chỉ kiểm tràn ngang.

## Trang con cùng phong cách MotionSites, 04/12/2026

Theo phản hồi trang con chưa tương xứng trang chủ, thêm lớp `motionsites/inner-craft.css/js` qua `sync-ui.py`. Giữ nguyên chữ và nội dung nguồn. Trang Thiết kế, Triển khai, Huấn luyện, Cố vấn và Liên hệ dùng bộ chọn theo nội dung, không nối những nhu cầu độc lập quanh logo. Ảnh và chữ ở 2 vùng riêng. Nhãn dài đặt trên tiêu đề, mã số ngắn mới đặt bên cạnh. Trên mobile không cuộn tự động sau khi chọn; bàn phím dùng mũi tên lên/xuống, Home/End.

Nền theo nhịp xanh thép/xanh than/đỏ trầm của trang chủ. Lời mời cuối trang đọc được ngay, không chờ chuyển động xuất hiện. Bản thiết kế 7 phần dùng bố cục tài liệu có liên kết; mục lục bài viết dùng danh sách, không đường nối trang trí. Không đưa hiệu ứng hero trang chủ vào vùng chữ dài. Các thông số cụ thể do Codex triển khai, chưa phải bản Coach duyệt từng giá trị.

## Cách đọc 51 chuẩn, 04/12/2026

Coach phản hồi sơ đồ nhiều khung và chấm sáng cùng màu, khó đọc trên mobile. `method-diagrams.js/css` giữ nguồn 51 chuẩn trong HTML nhưng dùng danh sách mã/tên làm cách đọc chính; sơ đồ có nút xem riêng. Danh sách không giả làm các nút khi không có thông tin mở thêm. Tên chuẩn 22px ở desktop, 20px trên mobile, đậm 700; mã có cột riêng, phân cách bằng nét mảnh. Mỗi trụ có mã đỏ, tiêu đề rõ và số chuẩn. Mobile chọn trụ qua thanh ngang cuộn riêng, không tràn cả trang. Sơ đồ giữ nội dung cũ, giảm nền nhóm, bỏ chấm xanh và đường chạy liên tục; vùng được chọn dùng đỏ rõ hơn. Không thêm cách phân nhóm chuyên môn mới. Thông số triển khai do Codex đề xuất theo phản hồi, chưa được duyệt riêng từng giá trị.
