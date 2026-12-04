// Trạm nhận đăng ký từ coachduynguyen.vn (công cụ, e-book) và ghi vào phần Liên hệ của Pancake CRM
// bằng khóa API chính thức của cửa hàng. Khóa cất ở Cloudflare dạng bí mật PANCAKE_KEY, không nằm trong kho mã.
// Thử ngày 12/10/2026: POST các ô ở ngoài cùng tới /crm/Contact/records?api_key=... thì Pancake ghi đúng.
const PANCAKE = "https://pos.pages.fm/api/v1/shops/430111447/crm/Contact/records";
const NGUON = ["https://coachduynguyen.vn", "https://www.coachduynguyen.vn"];
const O_CHO_PHEP = ["Name", "Phone", "Note", "chuc_danh", "uu_tien", "utm_source", "utm_medium", "utm_campaign", "utm_content", "url_page",
  // năm câu phân loại (cong_cu_ai.py PHAN_LOAI) và cột KH quan tâm ghi theo chủ đề
  "nganh_nghe", "cap_do", "tuoi_nghe", "day_co_phai_van_de_anh_chi_muon_uu_tien_giai_quyet_khong", "noi_dau_kh"];

function tra(origin, status, body) {
  return new Response(JSON.stringify(body), { status, headers: {
    "Access-Control-Allow-Origin": NGUON.includes(origin) ? origin : NGUON[0],
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json",
  } });
}

// ---- Phiếu tự đánh giá 7M (/api/danh-gia-7m), thêm 20/11/2026 ----
// Bí mật cần cất: RESEND_KEY (PANCAKE_KEY đã có). Biến thường: MAIL_FROM, MAIL_REPLY.
const TRANG = "https://coachduynguyen.vn";
const gioVN = () => new Date(Date.now() + 7 * 3600 * 1000);   // ngày theo giờ Việt Nam
const cat = (v, n) => (typeof v === "string" ? v.trim().slice(0, n) : "");
const thoat = t => t.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const b64url = t => { let b = ""; for (const x of new TextEncoder().encode(t)) b += String.fromCharCode(x); return btoa(b).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
function b64(buf) { let b = ""; const u = new Uint8Array(buf); for (let i = 0; i < u.length; i += 8192) b += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(b); }

// 28 câu và đáp án bộ v2, chép từ danh-gia-phong-kinh-doanh/ho-so-goi/index.html (const TRU). Đổi câu ở đó thì chép lại đây.
const PHIEU = [{"ten": "Thị trường", "cau": ["Công ty xác định nhóm khách hàng nên tập trung bán ở mức nào?", "Nhân viên kinh doanh giải thích lý do khách nên chọn công ty như thế nào?", "Sản phẩm, giá bán và mức giảm giá đã được thống nhất tới đâu?", "Công ty biết nguồn nào đang mang lại khách phù hợp bằng cách nào?"], "dap": [["Chưa rõ, khách nào hỏi cũng tư vấn", "Đã xác định, nhưng nhân viên còn hiểu khác nhau", "Có tiêu chí rõ để nhân viên nhận ra và ưu tiên khách phù hợp"], ["Chủ yếu nói chung chung như uy tín, chất lượng, giá tốt", "Có lý do cụ thể, nhưng mỗi người giải thích một cách", "Có những lý do rõ ràng, hợp với nhu cầu khách và có dẫn chứng"], ["Chưa rõ, nhân viên thường phải hỏi lại hoặc tự giảm giá theo từng khách", "Đã có quy định, nhưng còn thiếu hoặc nhân viên vẫn hay xin giảm thêm", "Có bảng giá, gói bán và mức giảm tối đa chung, vượt mức thì phải được duyệt"], ["Chưa phân biệt được khách đến từ nguồn nào", "Biết khách đến từ nguồn nào, nhưng chưa rõ nguồn nào mang lại khách phù hợp", "Theo dõi từng nguồn và biết nguồn nào mang lại khách phù hợp, có mua hàng"]]}, {"ten": "Quy trình", "cau": ["Quy trình bán hàng chung của công ty đang ở mức nào?", "Khi kiểm tra các khách đang được tư vấn, việc làm theo quy trình ở mức nào?", "Với khách đã tư vấn hoặc báo giá nhưng chưa mua, công ty theo dõi thế nào?", "Sau khi khách mua, công ty chăm sóc khách theo cách nào?"], "dap": [["Chưa có, mỗi nhân viên làm theo cách riêng", "Có các bước chung, nhưng chưa rõ việc cần làm ở từng bước", "Ghi rõ từng bước cần làm gì và khi nào chuyển sang bước tiếp theo"], ["Chủ yếu tùy từng người, khó kiểm tra đã làm những gì", "Có làm theo, nhưng thường bỏ sót bước hoặc thông tin cần ghi", "Kiểm tra hồ sơ khách thì phần lớn đã làm đủ các bước cần thiết"], ["Tùy nhân viên nhớ và chủ động liên hệ", "Có ghi lại, nhưng việc cần làm tiếp và lịch liên hệ chưa rõ", "Ghi rõ người phụ trách, việc cần làm tiếp và ngày liên hệ"], ["Chủ yếu chờ khách có nhu cầu hoặc phản ánh rồi mới xử lý", "Có chăm sóc, nhưng nội dung và thời điểm tùy từng nhân viên", "Có người phụ trách, nội dung và lịch chăm sóc, kiểm tra được việc thực hiện"]]}, {"ten": "Nhân sự", "cau": ["Công ty dựa vào đâu để tuyển nhân viên kinh doanh?", "Nhân viên kinh doanh mới được hướng dẫn thế nào?", "Việc đào tạo kỹ năng bán hàng được tổ chức thế nào?", "Công ty xác định điểm cần cải thiện của từng nhân viên bằng cách nào?"], "dap": [["Chủ yếu theo cảm nhận khi phỏng vấn", "Có yêu cầu, nhưng chưa có tiêu chí đánh giá thống nhất", "Có tiêu chí cụ thể và dùng để đánh giá ứng viên khi tuyển"], ["Chủ yếu tự học, hoặc ai rảnh thì chỉ", "Có người hướng dẫn, nhưng chưa có kế hoạch và mốc kiểm tra rõ", "Có người phụ trách, kế hoạch hướng dẫn và mốc kiểm tra trước khi người mới tự nhận khách"], ["Chưa có nội dung đào tạo chung", "Có đào tạo, nhưng chưa rõ từng vị trí cần học những gì", "Có nội dung theo từng vị trí, và sau khi học có kiểm tra nhân viên làm được chưa"], ["Chủ yếu nhìn doanh số hoặc nhận xét theo cảm nhận", "Có xem cách nhân viên tư vấn khách, nhưng chưa đánh giá theo tiêu chí chung", "Có tiêu chí, xem tình huống tư vấn thật và chọn ra điểm cần rèn cho từng người"]]}, {"ten": "Ngân sách", "cau": ["Nhân viên kinh doanh có tự tính được thu nhập từ kết quả làm việc của mình không?", "Chính sách lương, hoa hồng và thưởng được thông báo thế nào?", "Điều kiện được nhận hoa hồng, thưởng và ngày chi trả đã rõ chưa?", "Công ty theo dõi chi phí của phòng kinh doanh ở mức nào?"], "dap": [["Không, phải chờ công ty thông báo", "Tính được một phần, nhưng còn khoản chưa rõ", "Tự tính được thu nhập từ doanh số của mình và chính sách của công ty"], ["Chưa có chính sách rõ", "Có chính sách, nhưng đôi khi thay đổi giữa kỳ, ảnh hưởng tới kết quả đã làm", "Thông báo trước khi áp dụng, thay đổi thì có ngày bắt đầu áp dụng rõ ràng"], ["Chưa rõ, thường phải hỏi hoặc xử lý từng trường hợp", "Có quy định, nhưng còn trường hợp chưa rõ cách tính hoặc ngày trả", "Quy định rõ đơn nào được tính, điều kiện nhận và ngày chi trả"], ["Chưa tổng hợp riêng chi phí của phòng kinh doanh", "Có tổng hợp một số khoản, nhưng chưa đủ hoặc chưa đều", "Theo dõi các khoản chính hằng tháng, và biết mất bao nhiêu tiền để có 1 khách mua"]]}, {"ten": "Công cụ", "cau": ["Thông tin khách hàng đang được lưu ở đâu?", "Khi đổi người chăm sóc, người nhận có xem được lịch sử tư vấn không?", "Nhân viên lấy tài liệu gửi khách như báo giá, giới thiệu sản phẩm ở đâu?", "Khi cần xem tình hình khách hàng, quản lý lấy thông tin bằng cách nào?"], "dap": [["Chủ yếu trong điện thoại, Zalo hoặc sổ riêng của từng nhân viên", "Có nơi lưu chung, nhưng thông tin còn thiếu hoặc mỗi chỗ một ít", "Thông tin cần thiết được cập nhật vào nơi lưu chung của công ty"], ["Phải hỏi lại nhân viên cũ hoặc hỏi khách từ đầu", "Xem được một phần, nhưng còn thiếu thông tin quan trọng", "Xem được nhu cầu, nội dung đã trao đổi, báo giá và việc cần làm tiếp"], ["Tự soạn, hoặc tìm trong tin nhắn và tệp riêng", "Có tài liệu chung, nhưng khó tìm hoặc không rõ bản nào mới nhất", "Có nơi lưu chung, dễ tìm và biết bản nào đang dùng"], ["Phải hỏi từng nhân viên", "Có bảng tổng hợp, nhưng thông tin thường cập nhật chậm", "Mở bảng tính hoặc phần mềm chung là thấy thông tin đã cập nhật đúng hạn"]]}, {"ten": "Đo lường", "cau": ["Chỉ tiêu doanh số được đặt dựa trên cơ sở nào?", "Trong tháng, công ty dự báo khả năng đạt chỉ tiêu thế nào?", "Công ty theo dõi khách qua từng bước bán hàng ở mức nào?", "Ngoài doanh số, công ty theo dõi con số nào để phát hiện vấn đề sớm?"], "dap": [["Chủ yếu theo mức người chủ mong muốn", "Có dựa trên kết quả trước đây, nhưng chưa xét đủ nguồn khách và nhân sự", "Dựa trên kết quả trước đây, nguồn khách và khả năng bán của từng người"], ["Chủ yếu chờ tới cuối tháng mới biết", "Có ước tính, nhưng phần lớn theo cảm nhận", "Cập nhật đều, dựa trên số khách đang có khả năng mua và ngày khách dự kiến mua"], ["Chủ yếu biết số khách và số đơn cuối cùng", "Có số liệu một số bước, nhưng chưa theo dõi đều", "Theo dõi đều và biết bước nào đang mất nhiều khách"], ["Chưa có con số cụ thể", "Có theo dõi vài con số, nhưng chưa dùng đều để điều chỉnh công việc", "Có con số phù hợp cho từng vị trí và xem định kỳ để biết việc cần sửa"]]}, {"ten": "Điều hành", "cau": ["Việc xem kết quả và hỗ trợ nhân viên được quản lý làm thế nào?", "Sau buổi họp kinh doanh, công việc được theo dõi thế nào?", "Quyền quyết định của quản lý và nhân viên đã rõ tới đâu?", "Khi áp dụng quy trình hoặc công cụ mới, công ty duy trì bằng cách nào?"], "dap": [["Chủ yếu khi có vấn đề hoặc thiếu doanh số", "Có làm, nhưng chưa có lịch cố định", "Có lịch cố định để xem kết quả, giúp nhân viên xử lý chỗ khó và kiểm tra tiến độ"], ["Chưa chốt rõ ai cần làm gì", "Có giao việc, nhưng thiếu hạn hoặc ít kiểm tra lại", "Có người chịu trách nhiệm, có hạn và kiểm tra kết quả ở buổi họp sau"], ["Phần lớn việc đều phải hỏi người chủ", "Có phân quyền, nhưng nhiều trường hợp vẫn phải hỏi lại vì chưa rõ", "Rõ việc nào được tự quyết và việc nào phải xin duyệt"], ["Thông báo lúc đầu rồi để mọi người tự làm", "Có nhắc nhở, nhưng chưa kiểm tra đều", "Có người phụ trách, hướng dẫn và kiểm tra tới khi cả nhóm quen cách làm mới"]]}];
// Sales cần thấy khách chọn gì ở từng câu, không chỉ điểm từng trụ cột (team sales góp ý 04/12/2026).
// muc 2: câu hỏi và đáp án; 1: chỉ đáp án; 0: chỉ chữ A, B, C. Pancake giới hạn độ dài ghi chú nên thử từ dài xuống ngắn.
function dapAnKhach(a, muc) {
  return PHIEU.map((p, i) => {
    const s = [...a.slice(i * 4, i * 4 + 4)], dau = p.ten.toUpperCase() + " " + s.reduce((t, x) => t + +x, 0) + "/8";
    if (muc === 0) return dau + ": " + s.map((x, j) => (i + 1) + "." + (j + 1) + " " + "ABC"[+x]).join(", ");
    return dau + "\n" + p.cau.map((q, j) => (i + 1) + "." + (j + 1) + " " + (muc === 2 ? q + "\n   " : "") + "Khách chọn " + "ABC"[+s[j]] + ": " + p.dap[j][+s[j]]).join("\n");
  }).join(muc === 0 ? "\n" : "\n\n");
}

async function danhGia7M(req, env, origin) {
  let d;
  try { d = JSON.parse((await req.text()).slice(0, 8000)); } catch (e) { return tra(origin, 400, { success: false }); }
  if (d.bay) return tra(origin, 200, { success: true });   // bẫy máy: trả ok mà không làm gì
  const ten = cat(d.ten, 100), sdt = cat(d.sdt, 20), email = cat(d.email, 120), a = cat(d.a, 28);
  if (ten.length < 2 || !/^(0\d{9}|\+?84\d{9})$/.test(sdt) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^[012]{28}$/.test(a))
    return tra(origin, 400, { success: false });
  const congTy = cat(d.congTy, 120), nganh = cat(d.nganh, 120), soNguoiBan = cat(d.soNguoiBan, 60), doanhThu = cat(d.doanhThu, 40), nguoiCham = cat(d.nguoiCham, 80), kenh = cat(d.kenh, 80);
  const g = gioVN(), p2 = n => String(n).padStart(2, "0");
  const ngay = p2(g.getUTCDate()) + "/" + p2(g.getUTCMonth() + 1) + "/" + g.getUTCFullYear();
  // Mã hồ sơ khách thấy ở chân báo cáo, nên không dùng chữ 7M (tên nội bộ, Coach Duy chốt 03/12/2026). Mã cũ 7M-... vẫn giữ.
  const ma = "PKD-" + p2(g.getUTCDate()) + p2(g.getUTCMonth() + 1) + String(g.getUTCFullYear()).slice(2) + "-" +
    Array.from(crypto.getRandomValues(new Uint8Array(4)), x => "abcdefghjkmnpqrstuvwxyz23456789"[x % 31]).join("");
  const tong = [...a].reduce((s, x) => s + +x, 0);
  // v = 2: bộ 28 câu team sales đề xuất (03/12/2026). Thiếu v là phiếu bản 1, báo cáo tự chuyển sang trang bản 1.
  const v = d.v === 2 ? 2 : undefined;
  const k = b64url(JSON.stringify({ hoTen: ten, congTy, nganh, soNguoiBan, doanhThu, nguoiCham, kenh, ngay, ma, a, v }));
  const linkBaoCao = TRANG + "/danh-gia-phong-kinh-doanh/ket-qua/#k=" + k;
  const linkHoSo = TRANG + "/danh-gia-phong-kinh-doanh/ho-so-goi/#k=" + k;

  const pancake = async (muc = 1) => {   // mức 2 luôn quá dài với Pancake (422), mức 1 khoảng 3.300 ký tự thì nhận
    const q = {
      Name: ten, Phone: sdt, url_page: cat(d.url_page, 500), nguon_khach_hang: ["Web Lead Magnet"],
      Note: ["Phiếu tự đánh giá phòng kinh doanh · Mã " + ma, "Email: " + email, "Công ty: " + (congTy || "không ghi"), "Ngành: " + nganh,
        "Số nhân viên kinh doanh: " + soNguoiBan, "Doanh thu tháng: " + (doanhThu || "không ghi"), "Kênh bán chính: " + (kenh || "không ghi"), "Người đánh giá: " + nguoiCham, "Tổng " + tong + "/56", "Hồ sơ gọi (có 28 câu khách đã trả lời): " + linkHoSo, "Báo cáo khách đã nhận: " + linkBaoCao].join("\n") +
        (muc >= 0 && v === 2 ? "\n\nKHÁCH CHỌN Ở TỪNG CÂU (A là 0 điểm, B là 1, C là 2)\n\n" + dapAnKhach(a, muc) : ""),
    };
    for (const u of ["utm_source", "utm_medium", "utm_campaign", "utm_content"]) if (cat(d[u], 200)) q[u] = cat(d[u], 200);
    const r = await fetch(PANCAKE + "?api_key=" + env.PANCAKE_KEY, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(q) });
    const j = await r.json().catch(() => ({}));
    if (!j.success) {
      // ponytail: Pancake báo lỗi 422 với ghi chú dài (thử 04/12/2026), chưa rõ giới hạn nên hạ dần, tới -1 là ghi chú gốc.
      if (muc >= 0) { console.warn("pancake chê ghi chú mức", muc, r.status); return pancake(muc - 1); }
      throw new Error("pancake " + r.status);
    }
    console.log("pancake nhận ghi chú mức", muc, q.Note.length, "ký tự");
  };
  const thu = async () => {
    const pdf = await fetch(TRANG + "/tai-lieu/gioi-thieu-mo-hinh-7m.pdf");
    const html = `<div style="font-family:Arial,sans-serif;font-size:16px;line-height:1.6;color:#222;max-width:560px">
<p>Chào anh/chị ${thoat(ten)},</p>
<p>Kết quả đánh giá phòng kinh doanh của anh chị đã sẵn sàng. Tổng điểm là ${tong}/56. Anh chị mở báo cáo chi tiết ở đường dẫn dưới đây, trong báo cáo có nút tải bản PDF:</p>
<p><a href="${linkBaoCao}" style="display:inline-block;background:#111;color:#fff;padding:12px 20px;text-decoration:none;border-radius:6px">Mở báo cáo của anh chị</a></p>
<p>Thư này có đính kèm tài liệu giới thiệu 7 trụ cột của phòng kinh doanh tiêu chuẩn để anh chị đọc cùng lúc.</p>
<p>Đội ngũ sẽ gọi cho anh chị để cùng xem kết quả. Anh chị cần hỏi gì trước thì trả lời thư này.</p>
<p>Coach Duy Nguyễn</p></div>`;
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST", headers: { "Authorization": "Bearer " + env.RESEND_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ from: env.MAIL_FROM, to: [email], reply_to: env.MAIL_REPLY, subject: "Kết quả đánh giá phòng kinh doanh của anh chị", html,
        attachments: pdf.ok ? [{ filename: "Giới thiệu 7 trụ cột phòng kinh doanh tiêu chuẩn.pdf", content: b64(await pdf.arrayBuffer()) }] : [] }),
    });
    if (!r.ok) throw new Error("resend " + r.status);
  };
  const kq = await Promise.allSettled([pancake(), thu()]);
  kq.forEach((x, i) => { if (x.status === "rejected") console.error(["pancake", "thu"][i], String(x.reason)); });
  // Cả hai lỗi thì khách chưa để lại được gì: báo lỗi để trang cho bấm lại. Một việc chạy được là đủ: Pancake có thì sales thấy, thư đi thì khách có báo cáo.
  if (kq.every(x => x.status === "rejected")) return tra(origin, 502, { success: false });
  return tra(origin, 200, { success: true, ma, k });
}

export default {
  async fetch(req, env) {
    const origin = req.headers.get("Origin") || "";
    if (req.method === "OPTIONS") return tra(origin, 204, null);
    if (req.method !== "POST" || !NGUON.includes(origin)) return tra(origin, 403, { success: false });
    if (new URL(req.url).pathname === "/api/danh-gia-7m") return danhGia7M(req, env, origin);
    let vao;
    try { vao = JSON.parse((await req.text()).slice(0, 8000)); } catch (e) { return tra(origin, 400, { success: false }); }
    const d = (vao && vao.data) || vao || {};
    const data = {};
    for (const k of O_CHO_PHEP) if (typeof d[k] === "string" && d[k].length <= 2000) data[k] = d[k];
    if (!data.Name || !/^(0\d{9}|\+?84\d{9})$/.test(data.Phone || "")) return tra(origin, 400, { success: false });
    if (data.noi_dau_kh) data.noi_dau_kh = [data.noi_dau_kh];   // cột chọn nhiều của Pancake nhận danh sách
    // Khách từ công cụ và e-book: cột Nguồn khách hàng nhận danh sách, gửi chữ trơn thì Pancake báo lỗi 500 (thử ngày 26/10/2026). Master Club và Người dẫn đường không ghi.
    if (data.utm_medium === "cong-cu-ai" || data.utm_medium === "ebook") data.nguon_khach_hang = ["Web Lead Magnet"];
    // Phiếu 84, D3. Chưa triển khai: chờ Coach Duy tạo lựa chọn "Cổng thành viên" trong Pancake và duyệt lần gửi đầu
    if (data.utm_medium === "cong-thanh-vien") data.nguon_khach_hang = ["Cổng thành viên"];
    const url = PANCAKE + "?api_key=" + env.PANCAKE_KEY, dau = { "Content-Type": "application/json" };
    // Người đã đăng ký (trình duyệt giữ mã khách) thì cập nhật đúng khách cũ, không tạo khách trùng.
    // Mã không còn (Sales đã xoá) thì tạo mới như lần đầu.
    if (typeof vao.id === "string" && /^[0-9a-f-]{36}$/.test(vao.id)) {
      const r = await fetch(url, { method: "PUT", headers: dau, body: JSON.stringify({ record: { id: vao.id, ...data } }) });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.record && j.record.id === vao.id) return tra(origin, 200, { success: true, id: vao.id });
    }
    const r = await fetch(url, { method: "POST", headers: dau, body: JSON.stringify(data) });
    const j = await r.json().catch(() => ({}));
    const id = (j.record && j.record.id) || (j.data && j.data.record && j.data.record.id);
    return tra(origin, j.success ? 200 : 502, { success: j.success === true, id: id || null });
  },
};
