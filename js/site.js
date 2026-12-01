// Endereço único da página inicial: /index.html vira / antes de qualquer medição.
if (/^https?:$/.test(location.protocol) && /\/index\.html$/.test(location.pathname)) history.replaceState(null, "", location.pathname.slice(0, -10) + location.search + location.hash);

(function () {
  // menus: fecham ao clicar fora, ao escolher um item ou com Esc
  var menus = document.querySelectorAll("details.sub, details.menu-cel");
  document.addEventListener("click", function (e) {
    menus.forEach(function (m) {
      if (m.open && (!m.contains(e.target) || e.target.closest("details a"))) m.open = false;
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    menus.forEach(function (m) { if (m.open) { m.open = false; m.querySelector("summary").focus(); } });
  });

  // logo: inteira no alto da página, reduzida quando se rola
  // a logo abre grande, sobre a linha, e logo depois volta ao tamanho normal, acima dela (não cresce de novo na mesma página)
  function placa() { if (scrollY > 24) document.documentElement.classList.add("rolou"); }
  if (!document.documentElement.classList.contains("vivo")) document.documentElement.classList.add("rolou");
  else if (window.top === window || !window.frameElement || !window.frameElement.closest(".estampa")) setTimeout(function () { document.documentElement.classList.add("rolou"); }, 1900);
  addEventListener("scroll", placa, { passive: true });
  placa();

  // índice lateral: marca a parte que está sendo lida
  var itens = [].slice.call(document.querySelectorAll(".indice nav a"));
  if (!itens.length) return;
  var partes = itens.map(function (a) { return document.getElementById(a.hash.slice(1)); });
  function marca() {
    var atual = 0;
    partes.forEach(function (p, i) { if (p && p.getBoundingClientRect().top < innerHeight * 0.4) atual = i; });
    itens.forEach(function (a, i) { if (i === atual) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
  }
  var fila = false;
  addEventListener("scroll", function () {
    if (fila) return; fila = true;
    requestAnimationFrame(function () { marca(); fila = false; });
  }, { passive: true });
  marca();
})();

// Voltar: retorna ao ponto de onde a visita veio (a estante, por exemplo); sem página anterior do site, vai ao início.
(function () {
  var vs = [].slice.call(document.querySelectorAll("[data-voltar]")), fixo = document.querySelector(".voltar-fixo");
  if (!vs.length) return;
  function volta(e) {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
    var n = window.navigation;
    if (n && n.entries && n.currentEntry) {
      var es = n.entries();
      for (var i = n.currentEntry.index - 1; i >= 0; i--) {
        if (es[i].url && new URL(es[i].url).pathname !== location.pathname) { e.preventDefault(); n.traverseTo(es[i].key); return; }
      }
      return;
    }
    if (!location.hash && document.referrer.indexOf(location.origin + "/") === 0 && history.length > 1) { e.preventDefault(); history.back(); }
  }
  vs.forEach(function (a) { a.addEventListener("click", volta); });
  if (fixo) {
    var mostra = function () { fixo.classList.toggle("mostra", scrollY > 420); };
    addEventListener("scroll", mostra, { passive: true }); mostra();
  }
})();

// Abertura animada: começa quando o retrato aparece na tela.
(function () {
  var m = document.querySelector(".abertura .marco"), r = document.documentElement;
  if (!m) return;
  function vai() { r.classList.add("marco-vista"); }
  if (!window.IntersectionObserver) { vai(); return; }
  var o = new IntersectionObserver(function (es) { if (es.some(function (x) { return x.isIntersecting; })) { o.disconnect(); vai(); } }, { threshold: 0.3 });
  o.observe(m);
})();

// Guarda onde a visita está na página: a inicial usa isso para fechar o livro de volta.
if (window.top === window) (function () {
  var t;
  function guarda() { clearTimeout(t); try { sessionStorage.sfPagina = JSON.stringify({ p: location.pathname, y: scrollY, t: Date.now() }); } catch (e) {} }
  addEventListener("scroll", function () { clearTimeout(t); t = setTimeout(guarda, 120); }, { passive: true });
  document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("a")) guarda(); }, true);
  addEventListener("pagehide", guarda);
})();

// Fio dourado do cabeçalho: contorna a placa da logo e acompanha quando ela cresce ou encolhe (medidas para o CSS).
(function () {
  var m = document.querySelector(".marca"), w = m && m.parentNode, r = document.documentElement;
  if (!m) return;
  function mede() {
    var f = w.querySelector(".fio"); if (!f) return;
    w.parentNode.style.setProperty("--mw", m.offsetWidth + "px"); f.style.setProperty("--mh", m.offsetHeight + "px"); f.style.setProperty("--cab", w.offsetHeight + "px"); f.style.setProperty("--fx", w.getBoundingClientRect().left + f.offsetLeft + "px");
  }
  mede(); addEventListener("resize", mede); addEventListener("load", mede);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(mede);
})();

// No celular, a mensagem ao lado do WhatsApp se recolhe na leitura; o botão fica.
(function () {
  var z = document.querySelector(".zap-flutuante");
  if (!z) return;
  function ve() { z.classList.toggle("desceu", scrollY > 420); }
  addEventListener("scroll", ve, { passive: true }); ve();
})();
