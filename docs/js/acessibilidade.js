// Ferramentas de acessibilidade: painel próprio, sem envio de dados. As escolhas ficam no navegador do visitante.
// O VLibras (tradutor oficial do governo federal) só é carregado se a pessoa pedir.
(function () {
  var r = document.documentElement, bt = document.querySelector(".ac-abre"), painel = document.getElementById("ac-painel");
  if (!bt || !painel) return;
  if (window.top !== window && window.frameElement) { bt.hidden = true; } // dentro do livro da inicial o botão não se repete
  var CHAVE = "sf-acesso", est = {}, aviso = painel.querySelector(".ac-aviso"), T = [100, 112.5, 125, 150, 175];
  try { est = JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch (e) { est = {}; }
  function guarda() { try { localStorage.setItem(CHAVE, JSON.stringify(est)); } catch (e) {} }
  function diz(t) { aviso.textContent = t; }

  function mostra() {
    painel.querySelectorAll("[data-ac]").forEach(function (b) {
      var k = b.getAttribute("data-ac");
      if (k === "contraste" || k === "parado" || k === "links" || k === "leitura") {
        b.setAttribute("aria-pressed", !!est[k]); r.classList.toggle("ac-" + k, !!est[k]);
      }
    });
    var t = T[est.texto || 0]; r.style.fontSize = t === 100 ? "" : t + "%"; r.classList.toggle("ac-grande", t >= 125);
    painel.querySelector(".ac-tam").textContent = Math.round(t) + "%";
    painel.querySelector('[data-ac="menos"]').disabled = !est.texto;
    painel.querySelector('[data-ac="mais"]').disabled = (est.texto || 0) === T.length - 1;
    dispatchEvent(new Event("resize"));
  }
  function abre(sim) {
    painel.hidden = !sim; bt.setAttribute("aria-expanded", sim);
    if (sim) painel.querySelector("button").focus(); else bt.focus();
  }
  bt.addEventListener("click", function () { abre(painel.hidden); });
  addEventListener("keydown", function (e) { if (e.key === "Escape" && !painel.hidden) abre(false); });
  document.addEventListener("click", function (e) { if (!painel.hidden && !painel.contains(e.target) && !bt.contains(e.target)) { painel.hidden = true; bt.setAttribute("aria-expanded", false); } });

  // leitura em voz alta, com a voz do próprio aparelho
  var fila = [], lendo = false, vs = window.speechSynthesis, bl = painel.querySelector('[data-ac="ouvir"]'), atual = null;
  if (!vs) bl.hidden = true;
  function para() { lendo = false; fila = []; if (vs) vs.cancel(); if (atual) atual.classList.remove("ac-lendo"); atual = null; bl.setAttribute("aria-pressed", false); bl.lastElementChild.textContent = "Ouvir a página"; }
  function proximo() {
    if (atual) atual.classList.remove("ac-lendo");
    atual = null;
    if (!lendo) return;
    var el = fila.shift();
    if (!el) { para(); return; }
    var u = new SpeechSynthesisUtterance(el.innerText.trim()); u.lang = "pt-BR";
    var v = vs.getVoices().filter(function (x) { return /^pt[-_]BR/i.test(x.lang); })[0]; if (v) u.voice = v;
    u.onend = proximo; u.onerror = proximo;
    atual = el; el.classList.add("ac-lendo"); el.scrollIntoView({ block: "center", behavior: est.parado ? "auto" : "smooth" });
    vs.speak(u);
  }
  function ouvir() {
    if (lendo) { para(); diz("Leitura interrompida."); return; }
    fila = [].filter.call(document.querySelectorAll("main h1,main h2,main h3,main p,main li,main summary,main td,main th"), function (e) {
      return e.getClientRects().length && e.innerText.trim() && !e.closest("svg,.passeio,[aria-hidden=true]") && !e.querySelector("p,h2,h3,li");
    });
    if (!fila.length) return;
    lendo = true; bl.setAttribute("aria-pressed", true); bl.lastElementChild.textContent = "Parar a leitura"; proximo();
  }
  addEventListener("pagehide", function () { if (vs) vs.cancel(); });

  function libras() {
    if (document.querySelector("[vw]")) { diz("O VLibras já está aberto no canto da tela."); return; }
    diz("Carregando o VLibras.");
    var d = document.createElement("div");
    d.innerHTML = '<div vw class="enabled"><div vw-access-button class="active"></div><div vw-plugin-wrapper><div class="vw-plugin-top-wrapper"></div></div></div>';
    document.body.appendChild(d.firstChild);
    var s = document.createElement("script"); s.src = "https://vlibras.gov.br/app/vlibras-plugin.js";
    s.onload = function () {
      new window.VLibras.Widget("https://vlibras.gov.br/app");
      // o componente espera o carregamento da página, que já terminou
      if (document.readyState === "complete" && typeof window.onload === "function") window.onload();
      diz("VLibras disponível: use o botão azul com as mãos.");
    };
    s.onerror = function () { var v = document.querySelector("[vw]"); if (v) v.remove(); diz("Não foi possível carregar o VLibras agora."); };
    document.body.appendChild(s);
  }

  painel.addEventListener("click", function (e) {
    var b = e.target.closest("[data-ac]"); if (!b) return;
    var k = b.getAttribute("data-ac");
    if (k === "fecha") { abre(false); return; }
    if (k === "ouvir") { ouvir(); return; }
    if (k === "libras") { libras(); return; }
    if (k === "limpa") { var pm = est.parado; est = {}; para(); guarda(); if (pm) { location.reload(); return; } mostra(); diz("Ajustes desfeitos."); return; }
    if (k === "mais" || k === "menos") { est.texto = Math.max(0, Math.min(T.length - 1, (est.texto || 0) + (k === "mais" ? 1 : -1))); guarda(); mostra(); diz("Texto em " + Math.round(T[est.texto]) + "%."); return; }
    est[k] = !est[k]; guarda();
    if (k === "parado") { location.reload(); return; } // as cenas são montadas no carregamento
    mostra(); diz(b.lastElementChild.textContent + (est[k] ? ": ligado." : ": desligado."));
  });
  mostra();
})();
