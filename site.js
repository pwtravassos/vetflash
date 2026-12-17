(function () {
  var d = document, q = new URLSearchParams(location.search);

  // leva a origem da visita (utm) até a Kiwify e avisa o Pixel, se houver
  d.querySelectorAll('a[data-buy]').forEach(function (a) {
    var u = new URL(a.href);
    q.forEach(function (v, k) { if (/^(utm_|src$|sck$)/.test(k)) u.searchParams.set(k, v); });
    if (!u.searchParams.has('utm_source')) u.searchParams.set('utm_source', 'site');
    a.href = u;
    a.addEventListener('click', function () {
      if (window.fbq) fbq('track', 'InitiateCheckout', { content_name: a.dataset.buy, value: 19.9, currency: 'BRL' });
    });
  });
  // mantém a origem ao passar de uma página para outra
  if (q.toString()) d.querySelectorAll('a[href]:not([data-buy])').forEach(function (a) {
    if (a.origin === location.origin && a.pathname !== location.pathname) a.search = location.search;
  });

  // "Veja por dentro": anda sozinho e recomeça sem emenda; para com o dedo, o mouse ou o teclado
  var calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
  d.querySelectorAll('.trilho').forEach(function (t) {
    [].slice.call(t.children).forEach(function (b) {
      var k = b.cloneNode(true); k.tabIndex = -1; k.setAttribute('aria-hidden', 'true'); t.appendChild(k);
    });
    t.querySelectorAll('img').forEach(function (i) { i.loading = 'eager'; i.draggable = false; });
    var pos = 0, antes = 0, volta = 0, preso = false, perto = false, x0 = null, s0 = 0;
    var meio = function () { return t.scrollWidth / 2; };
    var pausa = function (ms) { volta = Math.max(volta, performance.now() + ms); };
    new IntersectionObserver(function (e) { perto = e[0].isIntersecting; }).observe(t);
    t.addEventListener('touchstart', function () { preso = true; }, { passive: true });
    ['touchend', 'touchcancel'].forEach(function (n) { t.addEventListener(n, function () { preso = false; pausa(2500); }, { passive: true }); });
    t.addEventListener('wheel', function () { pausa(2500); }, { passive: true });
    t.addEventListener('keydown', function () { pausa(4000); });
    t.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') preso = true; });
    t.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse' && x0 === null) { preso = false; pausa(600); } });
    t.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse') { x0 = e.clientX; s0 = t.scrollLeft; t.puxou = false; } });
    addEventListener('pointermove', function (e) {
      if (x0 === null) return;
      if (Math.abs(e.clientX - x0) > 6) t.puxou = true;
      if (t.puxou) t.scrollLeft = s0 + x0 - e.clientX;
    });
    addEventListener('pointerup', function () { if (x0 !== null) { x0 = null; preso = t.matches(':hover'); pausa(1500); } });
    t.addEventListener('scroll', function () {
      if (t.scrollLeft >= meio()) { t.scrollLeft -= meio(); s0 -= meio(); }
      if (Math.abs(t.scrollLeft - pos) > 3) { pos = t.scrollLeft; if (!preso) pausa(1200); }
    }, { passive: true });
    if (!calmo) requestAnimationFrame(function anda(agora) {
      var dt = Math.min(agora - antes, 50); antes = agora;
      if (perto && !preso && agora > volta && !d.querySelector('dialog[open]')) {
        pos += dt * 0.045; if (pos >= meio()) pos -= meio();
        t.scrollLeft = pos;
      }
      requestAnimationFrame(anda);
    });
  });

  // ampliar página
  var z = d.getElementById('z');
  d.querySelectorAll('.zoom').forEach(function (b) {
    b.onclick = function () { if (b.parentNode.puxou) return; z.querySelector('img').src = b.querySelector('img').src; z.showModal(); z.scrollTo(0, 0); };
  });
  z.onclick = function () { z.close(); };

  // botão fixo: aparece depois do primeiro botão e some no cartão de preço
  var f = d.querySelector('.fixo'), c = d.querySelector('.hero .cta'), p = d.getElementById('comprar');
  if (f) {
    var s = function () {
      var r = p.getBoundingClientRect();
      f.classList.toggle('on', c.getBoundingClientRect().bottom < 0 && (r.top > innerHeight * 0.7 || r.bottom < 0));
    };
    addEventListener('scroll', s, { passive: true }); s();
  }
})();
