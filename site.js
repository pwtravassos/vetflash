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

  // ampliar página
  var z = d.getElementById('z');
  d.querySelectorAll('.zoom').forEach(function (b) {
    b.onclick = function () { z.querySelector('img').src = b.querySelector('img').src; z.showModal(); };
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
