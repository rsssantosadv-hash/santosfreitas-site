// Endereço único da página inicial: /index.html vira / antes de qualquer medição.
if (/^https?:$/.test(location.protocol) && /\/index\.html$/.test(location.pathname)) history.replaceState(null, "", location.pathname.slice(0, -10) + location.search + location.hash);

// Animações ao rolar. Sem JavaScript, ou com "reduzir movimento", tudo aparece normalmente.
(function () {
  var reduz = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduz || !("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("anima");

  // título da abertura: palavra por palavra
  var h1 = document.querySelector(".abertura h1");
  if (h1) {
    var palavras = h1.textContent.trim().split(/\s+/);
    h1.innerHTML = palavras.map(function (p, i) {
      return '<span class="pal"><span style="animation-delay:' + (0.08 * i + 0.1).toFixed(2) + 's">' + p + "</span></span>";
    }).join(" ");
  }

  // atrasos em cascata para grupos
  [".mosaico .tile", ".passos li", ".faixa li", ".corpo h3, .corpo details, .corpo li"].forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i % 10, 9) * 70 + "ms";
    });
  });

  var alvos = document.querySelectorAll(
    "h2, .secao .intro, .tile, .passos li, .faixa li, .sobre picture, .sobre .texto p, " +
    ".chamada picture, .chamada p, .chamada .btn, .corpo p, .corpo h3, .corpo li, .corpo details, .cab-pagina h1, .cab-pagina p"
  );
  alvos.forEach(function (el) { el.classList.add("revela"); });

  var obs = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("visivel"); obs.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
  alvos.forEach(function (el) { obs.observe(el); });

  // leve deslocamento da foto da abertura ao rolar
  var foto = document.querySelector(".retrato picture");
  if (foto) {
    var pendente = false;
    window.addEventListener("scroll", function () {
      if (pendente) return; pendente = true;
      requestAnimationFrame(function () {
        var y = Math.min(window.scrollY, 600);
        foto.style.transform = "translateY(" + (20 - y * 0.06).toFixed(1) + "px) rotate(-1.5deg)";
        pendente = false;
      });
    }, { passive: true });
  }
})();
