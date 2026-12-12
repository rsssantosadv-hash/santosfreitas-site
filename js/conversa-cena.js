// Cena "Isso tem nome" (violência doméstica): o passo no meio da tela decide o que o celular mostra.
// Sem JavaScript ou com "reduzir movimento", o celular fica oculto ou estático e os passos escritos bastam.
(function () {
  var sec = document.querySelector(".conversa-cena");
  if (!sec) return;
  var passos = [].slice.call(sec.querySelectorAll(".cv-passo"));
  var msgs = [].slice.call(sec.querySelectorAll(".cv-fio .cv-msg"));
  var aviso = sec.querySelector(".cv-aviso");
  var parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
  sec.classList.add("viva");
  if (parado) { sec.classList.add("quieta"); msgs.forEach(function (m) { m.classList.add("cv-vista", "cv-marcada"); }); return; }

  var atual = -1;
  function acende(i) {
    if (i === atual) return;
    atual = i;
    passos.forEach(function (li, k) { li.classList.toggle("on", k === i); });
    msgs.forEach(function (m) {
      var p = +m.dataset.passo;
      m.classList.toggle("cv-vista", p <= i);
      m.classList.toggle("cv-marcada", p <= i && m.classList.contains("cv-dele"));
      m.classList.toggle("cv-agora", p === i);
    });
    aviso.classList.toggle("on", i === passos.length - 1);
  }

  // vale o passo que cruza a linha de leitura: o meio da tela no computador; no celular, logo abaixo do aparelho
  var ap = sec.querySelector(".cv-aparelho");
  function linha() {
    if (!matchMedia("(max-width: 860px)").matches) return innerHeight / 2;
    return parseFloat(getComputedStyle(ap).top) + ap.offsetHeight + 60;
  }
  var pedido = false;
  function confere() {
    pedido = false;
    var y = linha();
    for (var k = 0; k < passos.length; k++) {
      var r = passos[k].getBoundingClientRect();
      if (r.top <= y && r.bottom > y) { acende(k); return; }
    }
  }
  addEventListener("scroll", function () { if (!pedido) { pedido = true; requestAnimationFrame(confere); } }, { passive: true });
  addEventListener("resize", confere);
  acende(0);
  confere();
})();
