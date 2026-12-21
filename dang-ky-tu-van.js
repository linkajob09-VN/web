/* ════════════════════════════════════════════════════════════
   LinkaJob — Widget "Đăng ký tư vấn" (1 FILE DUY NHẤT: CSS + HTML + JS)
   Cách dùng: cuối <body> của mỗi trang, TRƯỚC thẻ đóng </body>:
        <div id="lj-widget-root"></div>
        <script src="dang-ky-tu-van.js"></script>
        <script>initConsultWidget();</script>
   Không cần <link rel="stylesheet"> hay file .css/.html riêng nữa.
   Nút "Đăng ký tư vấn" ở nav gọi sẵn openConsultWidget().
   ════════════════════════════════════════════════════════════ */
/* ===== CSS của widget (tự chèn vào <head>, chỉ chèn 1 lần) ===== */
var CW_CSS = `/* ════════════════════════════════════════════════════════════
   LinkaJob — Widget "Đăng ký tư vấn" dùng chung cho mọi trang
   Cách dùng: <link rel="stylesheet" href="widget.css"> trong <head>
   ════════════════════════════════════════════════════════════ */
/* Giá trị dự phòng trong var(--x, ...) giúp widget hiển thị đúng kể cả trên
   trang KHÔNG định nghĩa bộ biến màu (vd đội-ngũ-advisor.html) — trước đây
   thiếu biến khiến nền panel thành trong suốt. Trang nào có định nghĩa biến
   riêng thì biến đó vẫn được ưu tiên như cũ. */

.cw-overlay{ position:fixed; inset:0; background:transparent; z-index:998; display:none;}
.cw-overlay.show{ display:block;}
.cw-box{ position:fixed; bottom:20px; right:20px; width:360px; max-width:calc(100vw - 32px); max-height:calc(100vh - 40px); background:var(--paper, #FFFFFF); border:.5px solid var(--line, rgba(28,28,28,.12)); border-radius:18px; box-shadow:0 20px 60px rgba(28,28,28,.18); z-index:999; display:flex; flex-direction:column; overflow:hidden;}
.cw-head{ display:flex; align-items:flex-start; justify-content:space-between; padding:18px 20px 14px; border-bottom:.5px solid var(--line, rgba(28,28,28,.12)); flex-shrink:0;}
.cw-title{ font-family:'Montserrat',sans-serif; font-size:15px; font-weight:700; color:var(--text, #1C1C1C);}
.cw-sub{ font-size:12px; color:var(--muted, rgba(28,28,28,.55)); margin-top:3px;}
.cw-close{ background:rgba(28,28,28,.05); border:none; width:28px; height:28px; border-radius:8px; color:var(--muted, rgba(28,28,28,.55)); cursor:pointer; display:flex; align-items:center; justify-content:center; flex-shrink:0;}
.cw-close:hover{ background:rgba(28,28,28,.1); color:var(--text, #1C1C1C);}
.cw-close i{ font-size:15px;}
.cw-step{ padding:18px 20px 20px; overflow-y:auto;}
.cw-field{ margin-bottom:14px;}
.cw-field label{ display:block; font-size:12px; color:var(--muted, rgba(28,28,28,.55)); font-family:'Montserrat',sans-serif; font-weight:500; margin-bottom:6px;}
.cw-field label span{ color:var(--orange, #fc5229);}
.cw-field input, .cw-field select, .cw-field textarea{ width:100%; background:#fff; border:.5px solid var(--line, rgba(28,28,28,.12)); border-radius:9px; padding:10px 12px; color:var(--text, #1C1C1C); font-size:13px; font-family:'Montserrat',sans-serif; outline:none; box-sizing:border-box;}
.cw-field input[type=file]{ padding:8px 12px; font-size:12px; cursor:pointer;}
.cw-field-hint{ font-size:10.5px; color:var(--muted-2, rgba(28,28,28,.35)); margin-top:5px;}
.cw-field input::placeholder, .cw-field textarea::placeholder{ color:var(--muted-2, rgba(28,28,28,.35));}
.cw-field input:focus, .cw-field select:focus, .cw-field textarea:focus{ border-color:var(--orange, #fc5229);}
.cw-field textarea{ resize:none; line-height:1.5;}
.cw-field select{ appearance:none;}
.cw-note{ display:flex; gap:8px; align-items:flex-start; font-size:11.5px; color:var(--muted, rgba(28,28,28,.55)); line-height:1.6; background:var(--orange-tint-2, rgba(252,82,41,.06)); border:.5px solid rgba(252,82,41,.15); border-radius:10px; padding:10px 12px; margin-bottom:16px;}
.cw-note i{ color:var(--orange, #fc5229); font-size:14px; flex-shrink:0; margin-top:1px;}
.cw-next{ width:100%; background:var(--orange, #fc5229); color:#fff; font-family:'Montserrat',sans-serif; font-weight:700; font-size:13.5px; padding:12px; border-radius:100px; border:none; cursor:pointer;}
.cw-next:disabled{ opacity:.35; cursor:not-allowed;}

/* Màn hình cảm ơn */
.cw-done{ text-align:center; padding:8px 4px 2px; font-family:'Montserrat',sans-serif;}
.cw-done-ico{ width:52px; height:52px; margin:0 auto 12px; border-radius:50%; background:var(--orange-tint-2, rgba(252,82,41,.1)); display:flex; align-items:center; justify-content:center;}
.cw-done-ico i{ font-size:28px; color:var(--orange, #fc5229);}
.cw-done-t{ font-size:16px; font-weight:700; color:var(--text, #1C1C1C); line-height:1.4; margin:0 0 6px;}
.cw-done-s{ font-size:13px; color:var(--muted, rgba(28,28,28,.55)); line-height:1.6; margin:0;}
.cw-zalo{ margin-top:18px; padding:18px 16px 16px; background:#fff; border:.5px solid var(--line, rgba(28,28,28,.12)); border-radius:14px; text-align:center; font-family:'Montserrat',sans-serif;}
.cw-zalo-t{ font-size:13.5px; font-weight:700; color:var(--text, #1C1C1C); margin:0 0 4px;}
.cw-zalo p{ font-size:12px; line-height:1.55; color:var(--muted, rgba(28,28,28,.55)); margin:0 0 14px;}
.cw-zalo-btn{ display:block; background:#0068ff; color:#fff; font-weight:700; font-size:13.5px; padding:12px 16px; border-radius:100px; text-decoration:none;}
.cw-zalo-btn:hover{ background:#0057d9;}
.cw-zalo-or{ display:flex; align-items:center; gap:10px; margin:14px 0 12px; font-size:11px; color:var(--muted-2, rgba(28,28,28,.4));}
.cw-zalo-or:before, .cw-zalo-or:after{ content:''; flex:1; height:.5px; background:var(--line, rgba(28,28,28,.15));}
.cw-zalo-qr{ display:block; width:140px; height:140px; margin:0 auto; image-rendering:pixelated;}
.cw-zalo-qr-note{ display:block; font-size:11px; color:var(--muted-2, rgba(28,28,28,.45)); margin-top:8px;}
@media(max-width:700px){ .cw-zalo-or, .cw-zalo-qr, .cw-zalo-qr-note{ display:none;} }

@media(max-width:480px){ .cw-box{ left:16px; right:16px; bottom:16px; width:auto;} }`;
(function () {
  if (document.getElementById('cw-style')) return;
  var st = document.createElement('style');
  st.id = 'cw-style';
  st.textContent = CW_CSS;
  document.head.appendChild(st);
})();
/* ===== LinkaJob tracking: lưu UTM / ref khi khách vào bất kỳ trang nào ===== */
(function () {
  var KEY = 'lkj_track', DAYS = 30;
  var KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'ref'];
  try {
    var p = new URLSearchParams(location.search);
    if (KEYS.some(function (k) { return p.get(k); })) {
      var data = { ts: Date.now(), landing_page: location.pathname };
      KEYS.forEach(function (k) { data[k] = (p.get(k) || '').toLowerCase().trim(); });
      localStorage.setItem(KEY, JSON.stringify(data));
    }
  } catch (e) {}
  window.lkjGetTrack = function () {
    try {
      var d = JSON.parse(localStorage.getItem(KEY));
      if (d && Date.now() - d.ts < DAYS * 864e5) return d;
    } catch (e) {}
    return {};
  };
})();

var CW_WEBAPP_URL = 'https://script.google.com/macros/s/AKfycbx7Bd9VvoyzfiiezQV9huoY2BKHH_Br1RAFIz00mjdyKeis-Zv-38a0gf_b-fMlul2C/exec';
var cwLeadCaptured = false;
var cwWidgetLoaded = false;
var CW_TEMPLATE = `<div class="cw-overlay" id="cwOverlay" onclick="if(event.target===this)closeConsultWidget()">
  <div class="cw-box" id="cwBox">
    <div class="cw-head">
      <div>
        <div class="cw-title">Đăng ký tư vấn</div>
        <div class="cw-sub" id="cwSub">Điền thông tin để được tư vấn miễn phí</div>
      </div>
      <button class="cw-close" onclick="closeConsultWidget()"><i class="ti ti-x" aria-hidden="true"></i></button>
    </div>

    <div class="cw-step" id="cwStep1">
      <div class="cw-field">
        <label>Họ và tên <span>*</span></label>
        <input type="text" id="cwName" placeholder="Nguyễn Văn A" oninput="cwCheckStep1()">
      </div>
      <div class="cw-field">
        <label>Số điện thoại (Zalo/WhatsApp) <span>*</span></label>
        <input type="tel" id="cwPhone" placeholder="(+84) 9xx xxx xxx" oninput="cwCheckStep1()">
      </div>
      <div class="cw-field">
        <label>Email <span>*</span></label>
        <input type="email" id="cwEmail" placeholder="email@example.com" oninput="cwCheckStep1()">
      </div>
      <div class="cw-field">
        <label>Quan tâm dịch vụ</label>
        <select id="cwService">
          <option value="Cố vấn 1-1" selected>Cố vấn 1-1</option>
          <option value="Khoá học">Khoá học</option>
          <option value="Chưa rõ — cần tư vấn thêm">Chưa rõ — cần tư vấn thêm</option>
        </select>
      </div>
      <div class="cw-field">
        <label>Bạn hiện là</label>
        <select id="cwCustomerType">
          <option value="">-- Chọn --</option>
          <option value="Sinh viên">Sinh viên</option>
          <option value="Mới tốt nghiệp">Mới tốt nghiệp</option>
          <option value="Đã đi làm">Đã đi làm</option>
        </select>
      </div>
      <div class="cw-field">
        <label>Phòng ban / vị trí quan tâm</label>
        <select id="cwInterestedDept">
          <option value="">-- Chọn --</option>
          <option value="Marketing">Marketing</option>
          <option value="Sales/Kinh doanh">Sales/Kinh doanh</option>
          <option value="Tài chính/Kế toán">Tài chính/Kế toán</option>
          <option value="Chuỗi cung ứng/Logistics">Chuỗi cung ứng/Logistics</option>
          <option value="Nhân sự">Nhân sự</option>
          <option value="Data/Công nghệ">Data/Công nghệ</option>
          <option value="Vận hành">Vận hành</option>
          <option value="Tư vấn/Consulting">Tư vấn/Consulting</option>
          <option value="Khác">Khác</option>
        </select>
      </div>
      <div class="cw-field">
        <label>Khu vực sinh sống / làm việc</label>
        <select id="cwRegion">
          <option value="">-- Chọn --</option>
          <option value="Miền Bắc">Miền Bắc</option>
          <option value="Miền Trung">Miền Trung</option>
          <option value="Miền Nam">Miền Nam</option>
        </select>
      </div>
      <div class="cw-field">
        <label>Biết đến LinkaJob qua đâu</label>
        <select id="cwSource">
          <option value="">-- Chọn --</option>
          <option value="Facebook">Facebook</option>
          <option value="Instagram">Instagram</option>
          <option value="Threads">Threads</option>
          <option value="TikTok">TikTok</option>
          <option value="Được giới thiệu">Được giới thiệu</option>
          <option value="Khác">Khác</option>
        </select>
      </div>
      <div class="cw-field">
        <label>Mã giới thiệu (nếu có)</label>
        <input type="text" id="cwRefCode" placeholder="VD: LKJ-NS1">
      </div>
      <div class="cw-field">
        <label>Câu hỏi muốn tư vấn<span>*</span></label>
        <textarea id="cwQuestion" rows="3" placeholder="VD: Mình muốn hỏi thêm về cố vấn 1-1 sẽ diễn ra như nào..." oninput="cwCheckStep1()"></textarea>
      </div>
      <div class="cw-field">
        <label>Link CV gần nhất của bạn<span>*</span></label>
        <input type="url" id="cwCv" placeholder="https://drive.google.com/..." oninput="cwCheckStep1()">
        <div class="cw-field-hint" id="cwCvHint">Dán link Google Drive / Dropbox / LinkedIn... — nhớ bật quyền "Ai có link đều xem được"</div>
      </div>
      <div class="cw-note"><i class="ti ti-video" aria-hidden="true"></i> LinkaJob sẽ liên hệ với bạn qua Zalo, bạn để ý tin nhắn người lạ nhé.</div>
      <button class="cw-next" id="cwBtn1" onclick="cwSubmitLead()" disabled>Gửi đăng ký </button>
    </div>

    <div class="cw-step" id="cwStep2" style="display:none">
      <div class="cw-done">
        <div class="cw-done-ico"><i class="ti ti-check" aria-hidden="true"></i></div>
        <div id="cwSuccessDetail"></div>
      </div>
      <div id="cwZaloSlot"></div>
    </div>
  </div>
</div>
`;
var CW_ZALO_URL = 'https://zalo.me/3330349442816450524';
var CW_ZALO_QR = 'data:image/png;base64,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';
var CW_ZALO_HTML = '<div class="cw-zalo">' +
  '<div class="cw-zalo-t">Nhận tư vấn nhanh hơn qua Zalo</div>' +
  '<p>Quan tâm Zalo OA LinkaJob để team liên hệ và gửi thông tin lịch hẹn cho bạn.</p>' +
  '<a class="cw-zalo-btn" href="' + CW_ZALO_URL + '" target="_blank" rel="noopener">Quan tâm Zalo OA</a>' +
  '<div class="cw-zalo-or">hoặc quét mã QR</div>' +
  '<img class="cw-zalo-qr" src="' + CW_ZALO_QR + '" alt="QR Zalo OA LinkaJob" width="140" height="140">' +
  '<span class="cw-zalo-qr-note">Mở Zalo trên điện thoại và quét mã</span></div>';
var cwPendingOpen = false; // nếu người dùng bấm "Đăng ký tư vấn" trước khi fetch widget.html xong

function initConsultWidget(){
  ljInjectFooter_(); // footer dùng chung (xem cuối file)
  var root = document.getElementById('lj-widget-root');
  if (!root) { console.warn('[widget.js] Không tìm thấy #lj-widget-root trên trang này.'); return; }

  // Nhúng sẵn HTML widget => không phụ thuộc fetch (fetch bị chặn khi mở file bằng file://)
  root.innerHTML = CW_TEMPLATE;
  cwWidgetLoaded = true;
  if (cwPendingOpen) { cwPendingOpen = false; openConsultWidget(); }
}

function openConsultWidget(){
  if (!cwWidgetLoaded) { cwPendingOpen = true; initConsultWidget(); if (!cwWidgetLoaded) return; }
  document.getElementById('cwOverlay').classList.add('show');
  cwLeadCaptured = false;
  ['cwName','cwPhone','cwEmail','cwQuestion','cwRefCode'].forEach(function(id){
    var el = document.getElementById(id); if(el) el.value = '';
  });
  var cvEl = document.getElementById('cwCv'); if (cvEl) cvEl.value = '';
  var cvHint = document.getElementById('cwCvHint'); if (cvHint) { cvHint.textContent = CW_CV_HINT; cvHint.style.color = ''; }
  ['cwService','cwCustomerType','cwInterestedDept','cwRegion','cwSource'].forEach(function(id){
    var el = document.getElementById(id); if(el) el.selectedIndex = 0;
  });
  var b = document.getElementById('cwBtn1'); if(b) { b.disabled = true; b.textContent = 'Gửi đăng ký '; b.dataset.sending = ''; }
  cwGoStep(1);
}
function closeConsultWidget(){
  var el = document.getElementById('cwOverlay');
  if (el) el.classList.remove('show');
}
function cwGoStep(n){
  // Widget này chỉ có đúng 2 bước thật: cwStep1 (form) và cwStep2 (cảm ơn) —
  // không có bước chọn lịch (khách để lại thông tin, LinkaJob chủ động liên
  // hệ qua Zalo như ghi chú trong form).
  [1,2].forEach(function(i){
    var el = document.getElementById('cwStep'+i);
    if (el) el.style.display = (i===n?'block':'none');
  });
  var subs = {1:'Điền thông tin để được tư vấn miễn phí', 2:'Cảm ơn bạn đã đăng ký'};
  var sub = document.getElementById('cwSub');
  if (sub) sub.textContent = subs[n] || '';
}
var CW_CV_HINT = 'Dán link Google Drive / Dropbox / LinkedIn... — nhớ bật quyền "Ai có link đều xem được"';

function cwCvLinkOk(v){
  return /^https?:\/\/[^\s]+\.[^\s]+$/i.test(v);
}

function cwCheckStep1(){
  var name  = document.getElementById('cwName').value.trim();
  var phone = document.getElementById('cwPhone').value.trim();
  var email = document.getElementById('cwEmail').value.trim();
  var question = document.getElementById('cwQuestion').value.trim();
  var validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  var cvEl = document.getElementById('cwCv');
  var cvLink = cvEl ? cvEl.value.trim() : '';
  var cvHint = document.getElementById('cwCvHint');
  var cvOk = cwCvLinkOk(cvLink);
  if (cvHint) {
    if (cvLink && !cvOk) { cvHint.textContent = 'Link chưa đúng — cần bắt đầu bằng http:// hoặc https://'; cvHint.style.color = '#e0453c'; }
    else { cvHint.textContent = CW_CV_HINT; cvHint.style.color = ''; }
  }
  var btn = document.getElementById('cwBtn1');
  if (btn) btn.disabled = !(name && phone && validEmail && question && cvOk);
}

function cwEsc(s){ return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }

function cwSubmitLead(){
  var btn = document.getElementById('cwBtn1');
  if (btn.dataset.sending) return;

  var name     = document.getElementById('cwName').value.trim();
  var phone    = document.getElementById('cwPhone').value.trim();
  var email    = document.getElementById('cwEmail').value.trim();
  var service  = document.getElementById('cwService').value;
  var question = document.getElementById('cwQuestion').value.trim();
  var customerType   = document.getElementById('cwCustomerType').value;
  var interestedDept = document.getElementById('cwInterestedDept').value;
  var region          = document.getElementById('cwRegion').value;
  var source          = document.getElementById('cwSource').value;
  var cvLink = document.getElementById('cwCv').value.trim();

  if (!name || !phone || !question) { alert('Vui lòng điền đầy đủ thông tin bắt buộc.'); return; }
  if (!cvLink) { alert('Vui lòng dán link CV gần nhất của bạn.'); return; }
  if (!cwCvLinkOk(cvLink)) { alert('Link CV chưa đúng — cần bắt đầu bằng http:// hoặc https://'); return; }

   var t = window.lkjGetTrack ? window.lkjGetTrack() : {};
  var refCodeEl = document.getElementById('cwRefCode');
  var refManual = refCodeEl ? refCodeEl.value.trim().toUpperCase() : '';

  btn.dataset.sending = '1';
  btn.disabled = true;
  btn.textContent = 'Đang gửi...';

  fetch(CW_WEBAPP_URL, {
    method : 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body   : JSON.stringify({
      action: 'captureLead',
      name: name, phone: phone, email: email, service: service, question: question,
      customer_type: customerType, interested_dept: interestedDept, region: region, source_channel: source,
      cv_link: cvLink,
       ref_manual: refManual,
      ref_auto: t.ref || '',
      utm_source: t.utm_source || '',
      utm_medium: t.utm_medium || '',
      utm_campaign: t.utm_campaign || '',
      utm_content: t.utm_content || '',
      landing_page: t.landing_page || '',
      submit_page: location.pathname
    })
  })
  .then(function(r){ return r.json(); })
  .then(function(data){
    if (!data.success) throw new Error(data.error || 'Lỗi không xác định');
    cwLeadCaptured = true;
    document.getElementById('cwSuccessDetail').innerHTML =
      '<p class="cw-done-t">Cảm ơn ' + cwEsc(name) + ' đã đăng ký!</p>' +
      '<p class="cw-done-s">Đội ngũ LinkaJob sẽ liên hệ với bạn trong thời gian sớm nhất.</p>';
    document.getElementById('cwZaloSlot').innerHTML = CW_ZALO_HTML;
    cwGoStep(2);
  })
  .catch(function(err){
    alert('Gửi đăng ký thất bại: ' + err.message + '. Vui lòng thử lại.');
    btn.dataset.sending = '';
    btn.disabled = false;
    btn.textContent = 'Gửi đăng ký';
  });
}

/* ════════════════════════════════════════════════════════════
   FOOTER DÙNG CHUNG — tự chèn vào cuối MỌI trang có nạp file này
   (thay cho thẻ <footer> riêng của từng trang).
   Sửa nội dung ở 2 danh sách bên dưới: LJ_FOOTER_PROGRAMS, LJ_FOOTER_LINKS.
   ════════════════════════════════════════════════════════════ */
var LJ_FB_URL = 'https://www.facebook.com/linkajob.careerconsulting';
var LJ_IG_URL = 'https://www.instagram.com/linkajob';
// Chương trình đang quảng bá — thêm/xoá/đổi thứ tự tuỳ ý. new:true để hiện nhãn "Mới".
var LJ_FOOTER_PROGRAMS = [
  { label: 'Mock Assessment Center', href: 'kham-pha-assessment-center.html', isNew: true },
  { label: 'Aptitude Test', href: 'aptitude.html' },
  { label: 'Interview Like a Pro', href: 'khoa-hoc-interview-like-a-pro.html' },
  { label: 'Land Your Dream Job', href: 'khoa-hoc-land-your-dream-job.html' },
  { label: 'Cố vấn 1-1', href: 'doi-ngu-advisor.html' }
];
var LJ_FOOTER_LINKS = [
  { label: 'Đội ngũ Advisor', href: 'doi-ngu-advisor.html' },
  { label: 'Câu chuyện thành công', href: 'success-stories.html' },
  { label: 'Feedback từ học viên', href: 'feedback.html' }
];
// ĐIỀN THÔNG TIN DOANH NGHIỆP — để trống ('') thì dòng đó sẽ tự ẩn.
var LJ_COMPANY = {
  name:    'LINKAJOB COMPANY LIMITED',   // Tên pháp nhân, ví dụ: CÔNG TY TNHH ...
  mst:     '0318982735',   // Mã số doanh nghiệp (MSDN), ví dụ: 0123456789
  address: '1 Bis Nguyễn Thành Ý, Phường Tân Định, TP. Hồ Chí Minh, Việt Nam',   // Địa chỉ trụ sở
  hotline: '0918 121 482',   // Hotline, ví dụ: 0901 234 567
  email:   ''    // Email liên hệ (không bắt buộc)
};
function ljCompanyHtml_() {
  var c = LJ_COMPANY, esc = function (t) { return String(t).replace(/[&<>"]/g, function (x) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[x]; }); };
  var rows = [];
  if (c.name) rows.push('<div class="ljf-co-name">' + esc(c.name) + '</div>');
  if (c.mst) rows.push('<div><span>MSDN:</span> ' + esc(c.mst) + '</div>');
  if (c.address) rows.push('<div><span>Địa chỉ:</span> ' + esc(c.address) + '</div>');
  if (c.hotline) rows.push('<div><span>Hotline:</span> <a href="tel:' + esc(c.hotline.replace(/[^\d+]/g, '')) + '">' + esc(c.hotline) + '</a></div>');
  if (c.email) rows.push('<div><span>Email:</span> <a href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a></div>');
  return rows.join('');
}
var LJ_FOOTER_LOGO = 'data:image/png;base64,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';
var LJ_FOOTER_CSS = `#lj-footer{background:#0D0D0D;color:rgba(240,240,240,.62);font-family:'Montserrat',sans-serif;font-size:13px;line-height:1.7;margin:0;padding:72px 0 0;text-align:left}
#lj-footer *{box-sizing:border-box}
#lj-footer a{color:inherit;text-decoration:none}
#lj-footer .ljf-wrap{max-width:1120px;margin:0 auto;padding:0 32px}
#lj-footer .ljf-band{background:#fc5229;border-radius:22px;padding:48px 40px;text-align:center;margin:0 0 64px}
#lj-footer .ljf-band h2{margin:0 0 10px;font-size:32px;font-weight:700;letter-spacing:-1.2px;line-height:1.15;color:#fff}
#lj-footer .ljf-band p{margin:0 auto 26px;max-width:640px;font-size:14.5px;color:rgba(255,255,255,.88)}
#lj-footer .ljf-band-btns{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
#lj-footer .ljf-band .ljf-b1{padding:14px 32px;border-radius:100px;background:#0D0D0D;color:#fff!important;font:700 15px 'Montserrat',sans-serif;border:none;cursor:pointer}
#lj-footer .ljf-band .ljf-b1:hover{background:#000}
#lj-footer .ljf-band .ljf-b2{padding:13px 28px;border-radius:100px;border:1.5px solid rgba(255,255,255,.85);color:#fff!important;font-weight:700;font-size:15px}
#lj-footer .ljf-band .ljf-b2:hover{background:rgba(255,255,255,.14)}
@media(max-width:560px){#lj-footer .ljf-band{padding:36px 22px;margin-bottom:44px;border-radius:18px}#lj-footer .ljf-band h2{font-size:25px}}
#lj-footer .ljf-grid{display:grid;grid-template-columns:1.4fr 1fr 1fr 1.15fr;gap:40px;padding-bottom:40px}
#lj-footer .ljf-logo img{height:30px;width:auto;display:block}
#lj-footer .ljf-about{margin:14px 0 18px;max-width:300px;color:rgba(240,240,240,.55)}
#lj-footer .ljf-co{margin:14px 0 18px;max-width:320px;font-size:12.5px;line-height:1.75;color:rgba(240,240,240,.6)}
#lj-footer .ljf-co div{margin:0 0 4px}
#lj-footer .ljf-co span{color:rgba(240,240,240,.4)}
#lj-footer .ljf-co a:hover{color:#fff}
#lj-footer .ljf-co-name{font-weight:700;color:#F0F0F0}
#lj-footer h4{margin:0 0 14px;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#F0F0F0}
#lj-footer ul{list-style:none;margin:0;padding:0}
#lj-footer li{margin:0 0 9px}
#lj-footer li a:hover{color:#fff}
#lj-footer .ljf-new{display:inline-block;margin-left:6px;padding:1px 8px;border-radius:100px;background:#fc5229;color:#fff;font-size:10px;font-weight:700;vertical-align:1px}
#lj-footer .ljf-social{display:flex;gap:10px}
#lj-footer .ljf-social a{width:38px;height:38px;border-radius:50%;background:rgba(240,240,240,.08);display:flex;align-items:center;justify-content:center;color:#F0F0F0;transition:background .15s}
#lj-footer .ljf-social a:hover{background:#fc5229}
#lj-footer .ljf-social svg{width:18px;height:18px;fill:currentColor}
#lj-footer .ljf-cta{display:inline-block;margin-top:4px;padding:11px 22px;border-radius:100px;background:#fc5229;color:#fff!important;font-weight:700;font-size:13px;border:none;cursor:pointer;font-family:inherit}
#lj-footer .ljf-cta:hover{background:#e8451f}
#lj-footer .ljf-zalo{background:#1A1A1A;border:.5px solid rgba(240,240,240,.1);border-radius:16px;padding:18px;text-align:center}
#lj-footer .ljf-zalo b{display:block;color:#F0F0F0;font-size:13.5px;margin-bottom:4px}
#lj-footer .ljf-zalo p{margin:0 0 12px;font-size:12px;color:rgba(240,240,240,.55)}
#lj-footer .ljf-zbtn{display:block;padding:10px 14px;border-radius:100px;background:#0068ff;color:#fff!important;font-weight:700;font-size:13px}
#lj-footer .ljf-zbtn:hover{background:#0057d9}
#lj-footer .ljf-qr{display:block;width:120px;height:120px;margin:12px auto 0;background:#fff;padding:6px;border-radius:10px;image-rendering:pixelated}
#lj-footer .ljf-bar span{color:rgba(240,240,240,.4)}
#lj-footer .ljf-bar a{color:rgba(240,240,240,.6)}
#lj-footer .ljf-bar a:hover{color:#fff}
#lj-footer .ljf-bar{border-top:.5px solid rgba(240,240,240,.1);padding:18px 0;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font-size:12px;color:rgba(240,240,240,.4)}
@media(max-width:900px){#lj-footer .ljf-grid{grid-template-columns:1fr 1fr;gap:32px}}
@media(max-width:560px){#lj-footer{padding-top:48px}#lj-footer .ljf-wrap{padding:0 20px}#lj-footer .ljf-grid{grid-template-columns:1fr}#lj-footer .ljf-qr{display:none}}`;

function ljInjectFooter_() {
  if (document.getElementById('lj-footer') || !document.body) return;
  // Bỏ footer cũ của từng trang để không bị hiện 2 footer
  // Bỏ khối "Bắt đầu hành trình..." cũ (đã gộp vào footer mới) + footer cũ của từng trang
  var isGenericCta_ = function (el) { return el && el.textContent && el.textContent.indexOf('Bắt đầu hành trình') > -1 && el.textContent.length < 500; };
  Array.prototype.slice.call(document.querySelectorAll('.cta-wrap')).forEach(function (x) { if (isGenericCta_(x)) x.parentNode.removeChild(x); });
  Array.prototype.slice.call(document.querySelectorAll('body footer')).forEach(function (f) {
    if (f.id === 'lj-footer') return;
    var prev = f.previousElementSibling;
    if (isGenericCta_(prev)) prev.parentNode.removeChild(prev);
    f.parentNode.removeChild(f);
  });
  if (!document.getElementById('lj-footer-style')) {
    var st = document.createElement('style'); st.id = 'lj-footer-style'; st.textContent = LJ_FOOTER_CSS; document.head.appendChild(st);
  }
  var li = function (arr) {
    return arr.map(function (x) { return '<li><a href="' + x.href + '">' + x.label + (x.isNew ? '<span class="ljf-new">Mới</span>' : '') + '</a></li>'; }).join('');
  };
  var fbIco = '<svg viewBox="0 0 24 24"><path d="M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.9.4-1.7 1.8-1.7h1.6V3.9c-.3 0-1.3-.2-2.5-.2-2.6 0-4.2 1.5-4.2 4.3v2.5H7.4v3.3h2.8V22h3.3z"/></svg>';
  var igIco = '<svg viewBox="0 0 24 24"><path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.3-3.2a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z"/></svg>';
  var f = document.createElement('footer');
  f.id = 'lj-footer';
  f.innerHTML =
    '<div class="ljf-wrap">' +
    '<div class="ljf-band"><h2>Bắt đầu hành trình<br>vào MNC của bạn.</h2>' +
      '<p>Hãy để lại thông tin, đội ngũ LinkaJob sẽ liên hệ qua Zalo để hỗ trợ bạn trong 24h tới.</p>' +
      '<div class="ljf-band-btns"><button type="button" class="ljf-b1" onclick="openConsultWidget()">Đăng ký tư vấn</button></div></div>' +
    '<div class="ljf-grid">' +
      '<div><a class="ljf-logo" href="index.html"><img src="' + LJ_FOOTER_LOGO + '" alt="LinkaJob"></a>' +
        '<div class="ljf-co">' + ljCompanyHtml_() + '</div>' +
        '<div class="ljf-social"><a href="' + LJ_FB_URL + '" target="_blank" rel="noopener" aria-label="Facebook LinkaJob">' + fbIco + '</a>' +
        '<a href="' + LJ_IG_URL + '" target="_blank" rel="noopener" aria-label="Instagram LinkaJob">' + igIco + '</a></div></div>' +
      '<div><h4>Chương trình</h4><ul>' + li(LJ_FOOTER_PROGRAMS) + '</ul></div>' +
      '<div><h4>Khám phá</h4><ul>' + li(LJ_FOOTER_LINKS) + '</ul>' + '</div>' +
      '<div class="ljf-zalo"><b>Chat với LinkaJob qua Zalo</b><p>Quan tâm Zalo OA để nhận tư vấn và ưu đãi sớm nhất.</p>' +
        '<a class="ljf-zbtn" href="' + CW_ZALO_URL + '" target="_blank" rel="noopener">Quan tâm Zalo OA</a>' +
        '<img class="ljf-qr" src="' + CW_ZALO_QR + '" alt="QR Zalo OA LinkaJob" width="120" height="120"></div>' +
    '</div><div class="ljf-bar"><span>© ' + new Date().getFullYear() + ' LinkaJob · Kết nối Cố vấn, Xây dựng Sự nghiệp</span>' +
    '<span><a href="' + LJ_FB_URL + '" target="_blank" rel="noopener">Facebook</a> · <a href="' + LJ_IG_URL + '" target="_blank" rel="noopener">Instagram</a></span></div></div>';
  document.body.appendChild(f);
}
