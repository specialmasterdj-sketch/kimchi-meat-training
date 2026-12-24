// 상품 사진을 누르면 크게 보기 (2026-12-23) — en/ko/es 공용. 사진·X·바깥·Esc 로 닫힘.
(function () {
  var T = { ko: ['사진 크게 보기', '닫기', '불러오는 중…', '사진을 열지 못했습니다'], es: ['Ver foto grande', 'Cerrar', 'Cargando…', 'No se pudo abrir la foto'], en: ['View larger photo', 'Close', 'Loading…', 'Could not open the photo'] };
  var t = T[(location.pathname.match(/(ko|es)\.html$/) || [])[1]] || T.en;
  var css = document.createElement('style');
  css.textContent = '.pz-img{cursor:zoom-in}.pz-img:focus-visible{outline:3px solid #1565c0}' +
    '#pz{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.88);display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:56px 12px 16px;box-sizing:border-box;cursor:zoom-out}' +
    '#pz.on{display:flex}#pz img{max-width:100%;max-height:calc(100% - 60px);min-height:0;object-fit:contain;border-radius:8px}' +
    '#pz p{margin:0;color:#fff;font-size:18px;font-weight:700;text-align:center}' +
    '#pz button{position:absolute;top:8px;right:8px;width:44px;height:44px;border:0;border-radius:50%;background:#fff;color:#111;font-size:22px;cursor:pointer}@media print{#pz{display:none!important}}';
  document.head.appendChild(css);
  var box = document.createElement('div'); box.id = 'pz';
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
  var x = document.createElement('button'); x.type = 'button'; x.textContent = '✕'; x.setAttribute('aria-label', t[1]);
  var big = document.createElement('img'), cap = document.createElement('p');
  box.append(x, big, cap); document.body.appendChild(box);
  var from = null, name = '';
  function nameOf(img) {
    var tr = img.closest('tr');
    if (tr) {
      var plu = tr.querySelector('.plu-cell'), no = plu ? plu.textContent.trim() : '';
      return (tr.cells[2] ? tr.cells[2].textContent.trim() : '') + (/\d/.test(no) ? '  ·  PLU ' + no : '');
    }
    if (img.closest('.cut-photo')) return img.alt;
    var en = img.parentElement.querySelector('.spec-names .en');
    return en ? en.textContent.trim() : '';
  }
  function open(img) {
    from = img; name = nameOf(img); cap.textContent = t[2]; big.alt = name;
    big.src = img.currentSrc || img.src;
    if (big.complete && big.naturalWidth) cap.textContent = name;
    box.classList.add('on'); document.body.style.overflow = 'hidden'; x.focus();
  }
  function close() { box.classList.remove('on'); document.body.style.overflow = ''; if (from) from.focus({ preventScroll: true }); }
  big.onload = function () { cap.textContent = name; };
  big.onerror = function () { cap.textContent = t[3]; };
  box.addEventListener('click', close);
  document.addEventListener('keydown', function (e) {
    if (!box.classList.contains('on')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') { e.preventDefault(); x.focus(); }
  });
  document.querySelectorAll('img').forEach(function (img) {
    if (img === big || !(img.closest('td') || img.closest('.cut-photo') || img.parentElement.querySelector('.spec-names'))) return;
    img.classList.add('pz-img'); img.tabIndex = 0; img.setAttribute('role', 'button'); img.setAttribute('aria-label', t[0] + ': ' + nameOf(img));
    img.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); open(img); });
    img.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); open(img); } });
  });
})();
