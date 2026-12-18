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
