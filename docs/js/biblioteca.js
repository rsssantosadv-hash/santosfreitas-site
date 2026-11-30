// Passeio pela biblioteca (página inicial): a rolagem caminha pelo corredor e chega à estante.
// Ao clicar num livro, a câmera se aproxima, a capa se abre e a visita entra na página impressa,
// que é a própria página do assunto. Só com a classe .vivo; em tela estreita a estante fica em pé (css/acabamento.css).
(function () {
  var raiz = document.documentElement, sec = document.querySelector(".passeio");
  if (!sec || !raiz.classList.contains("vivo") || !sec.animate) return;
  var larga = matchMedia("(min-width:1000px)");
  var lente = sec.querySelector(".lente"), c1 = sec.querySelector(".c1"), c2 = sec.querySelector(".c2");
  var titulo = sec.querySelector(".pas-titulo"), legenda = sec.querySelector(".legenda");
  var tomos = [].slice.call(sec.querySelectorAll(".tomo"));

  function lim(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function faixa(p, a, b) { return lim((p - a) / (b - a)); }
  function suave(x) { return x * x * (3 - 2 * x); }
  function poe(el, op, esc, ox, oy, blur) {
    el.style.opacity = op; el.style.visibility = op <= 0.001 ? "hidden" : "visible";
    el.style.transformOrigin = ox + "% " + oy + "%"; el.style.transform = "scale(" + esc.toFixed(4) + ")";
    el.style.filter = blur > 0.1 ? "blur(" + blur.toFixed(1) + "px)" : "none";
  }
  var alvo = 0, atual = -1, rodando = false, entrando = false;
  // tela estreita: o corredor e a estante ficam presos (sticky) durante a caminhada; depois a página rola pela estante
  function caminho() { return titulo.offsetHeight * 0.75; }
  function arruma() { lente.style.height = larga.matches ? "" : c2.offsetHeight + Math.round(caminho()) + 84 + "px"; }
  function solta() { [c1, c2, titulo].forEach(function (e) { e.removeAttribute("style"); }); atual = -1; arruma(); }
  if (larga.addEventListener) larga.addEventListener("change", function () { solta(); toca(); });
  function pintaEstreita(p) {
    var a = faixa(p, 0, 0.82), t = suave(faixa(p, 0.6, 0.86));
    poe(c1, p > 0.9 ? 0 : 1, 1.02 * Math.pow(2.4, a * a * 0.4 + a * 0.6), 50 - 30 * suave(a), 54, 0);
    c2.style.opacity = t; c2.style.visibility = t <= 0.001 ? "hidden" : "visible";
    c2.style.pointerEvents = t > 0.12 ? "auto" : "none"; // livro que se vê é livro que se toca
    titulo.style.opacity = 1 - faixa(p, 0.1, 0.35); titulo.style.visibility = p > 0.35 ? "hidden" : "visible";
  }
  function mede() {
    if (!larga.matches) { alvo = lim(-sec.getBoundingClientRect().top / caminho()); return; }
    var r = sec.getBoundingClientRect(); alvo = lim(-r.top / (r.height - innerHeight));
  }
  function pinta(p) {
    if (!larga.matches) { pintaEstreita(p); return; }
    var a = faixa(p, 0, 0.62), t = suave(faixa(p, 0.5, 0.62)), c = faixa(p, 0.5, 0.82);
    // a estante inteira cabe abaixo do cabeçalho
    var fim = Math.min(1.3, (innerHeight - 96 - 66) / (0.975 * c2.offsetHeight), innerWidth / (0.9 * c2.offsetWidth));
    poe(c1, p > 0.63 ? 0 : 1, 1.02 * Math.pow(3, a * a * 0.4 + a * 0.6), 49.8 - 22 * suave(a), 54, t * 7);
    poe(c2, t, fim * (1.3 - 0.3 * suave(c)), 50, 49.8, (1 - t) * 8);
    c2.style.pointerEvents = p > 0.7 ? "auto" : "none";
    titulo.style.opacity = 1 - faixa(p, 0.04, 0.18); titulo.style.visibility = p > 0.18 ? "hidden" : "visible";
    sec.classList.toggle("na-estante", p > 0.76);
  }
  function quadro() {
    if (entrando) { rodando = false; return; }
    // no celular o quadro segue o dedo, sem atraso; no computador, a câmera desliza
    var d = alvo - atual; atual = !larga.matches || Math.abs(d) < 0.0004 ? alvo : atual + d * 0.14;
    pinta(atual);
    if (atual !== alvo) requestAnimationFrame(quadro); else rodando = false;
  }
  function toca() { if (entrando) return; mede(); if (atual < 0) atual = alvo; if (!rodando) { rodando = true; requestAnimationFrame(quadro); } }
  addEventListener("scroll", toca, { passive: true });
  addEventListener("resize", function () { if (!entrando) arruma(); toca(); });
  arruma(); addEventListener("load", function () { arruma(); toca(); });
  toca();

  // atalho: pula a caminhada
  sec.querySelector(".pas-pular").addEventListener("click", function () {
    scrollTo({ top: sec.offsetTop + (larga.matches ? sec.offsetHeight - innerHeight : caminho()), behavior: "smooth" });
  });

  // tela estreita: a lista com as explicações continua disponível
  var lista = document.getElementById("areas"), bl = sec.querySelector(".ver-lista");
  bl.addEventListener("click", function () {
    var ab = lista.classList.toggle("aberta");
    bl.setAttribute("aria-expanded", ab); bl.textContent = ab ? "Fechar a lista" : "Ver as áreas em lista";
    if (ab) { sec.after(lista); lista.scrollIntoView({ behavior: "smooth" }); }
  });
  var padrao = legenda.textContent;
  tomos.forEach(function (a, i) {
    function diz() { legenda.textContent = a.getAttribute("data-texto"); }
    a.addEventListener("pointerenter", diz);
    a.addEventListener("pointerleave", function () { legenda.textContent = padrao; });
    a.addEventListener("focus", diz);
    a.addEventListener("blur", function () { legenda.textContent = padrao; });
    a.addEventListener("keydown", function (e) {
      var o = e.key === "ArrowRight" ? tomos[i + 1] : e.key === "ArrowLeft" ? tomos[i - 1] : null;
      if (o) { e.preventDefault(); o.focus({ preventScroll: true }); }
    });
    a.addEventListener("click", function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button) return;
      e.preventDefault(); e.stopPropagation(); (larga.matches ? entra : entraCel)(a);
    });
    // adianta a página assim que o dedo encosta
    a.addEventListener("touchstart", function () { if (!larga.matches) adianta(a.href); }, { passive: true });
  });

  var adiantadas = {};
  function adianta(u) { if (adiantadas[u]) return; adiantadas[u] = 1; var l = document.createElement("link"); l.rel = "prefetch"; l.href = u; document.head.appendChild(l); }

  // ----- celular: só o livro tocado se move (a estante fica parada), e a página cresce de dentro dele -----
  var palco = null;
  function levanta(a) {
    var W = innerWidth, H = innerHeight, r = a.getBoundingClientRect(), capa = a.querySelector(".folha-capa"), b = a.querySelector("b");
    var lw = Math.min(W * 0.66, 300), lh = lw * r.height / r.width, esc = r.width / lw, x = (W - lw) / 2 + lw * 0.06, y = (H - lh) / 2;
    entrando = true;
    palco = document.createElement("div"); palco.className = "abre"; palco.setAttribute("aria-hidden", "true");
    palco.innerHTML = '<div class="ab-veu"></div><div class="ab-livro"><div class="ab-pag"></div></div><div class="ab-dest"><b></b></div>';
    var liv = palco.children[1], dest = palco.children[2], c = capa.cloneNode(true), bb = c.querySelector("b");
    dest.firstChild.textContent = b.textContent;
    liv.style.cssText = "width:" + lw + "px;height:" + lh + "px;left:" + x + "px;top:" + y + "px";
    bb.style.fontSize = parseFloat(getComputedStyle(b).fontSize) / esc + "px";
    c.className = "ab-capa " + (/[abc]/.exec(a.className) || ["a"])[0];
    var fundo = getComputedStyle(a.querySelector(".capa")), cc = c.querySelector(".capa");
    cc.style.backgroundSize = fundo.backgroundSize; cc.style.backgroundPosition = fundo.backgroundPosition;
    bb.style.color = getComputedStyle(b).color; bb.style.textShadow = getComputedStyle(b).textShadow;
    liv.appendChild(c);
    document.body.appendChild(palco);
    return { veu: palco.firstChild, liv: liv, capa: c, dest: dest,
      perto: "translate(0,0) scale(1)", longe: "translate(" + (r.left - x) + "px," + (r.top - y) + "px) scale(" + esc + ")",
      fora: "inset(" + (y + 6) + "px " + (W - x - lw + 6) + "px " + (H - y - lh + 6) + "px " + (x + 6) + "px)" };
  }
  function baixa() { if (palco) { palco.remove(); palco = null; } animas.forEach(function (x) { x.cancel(); }); animas = []; entrando = false; }
  var SOLTO = "cubic-bezier(.22,.8,.2,1)", FIRME = "cubic-bezier(.5,0,.15,1)";
  function entraCel(a) {
    if (entrando) return;
    var rel = scrollY - sec.offsetTop, url = a.href, foi = false;
    adianta(url);
    var l = levanta(a);
    function vai() {
      if (foi) return;
      foi = true;
      try { sessionStorage.sfEstante = JSON.stringify({ p: a.pathname, rel: rel }); } catch (e) {}
      location.href = url;
    }
    anima(l.veu, [{ opacity: 0 }, { opacity: 1 }], { duration: 320 });
    anima(l.liv, [{ transform: l.longe }, { transform: l.perto }], { duration: 380, easing: SOLTO });
    anima(l.capa, [{ transform: "rotateY(0deg)" }, { transform: "rotateY(-150deg)" }], { duration: 420, delay: 230, easing: FIRME });
    anima(l.dest, [{ clipPath: l.fora, opacity: 0 }, { clipPath: l.fora, opacity: 1, offset: 0.25 }, { clipPath: "inset(0px 0px 0px 0px)", opacity: 1 }], { duration: 400, delay: 480, easing: FIRME }).onfinish = vai;
    setTimeout(vai, 1400); // garantia
  }
  function saiCel(a, rel) {
    baixa();
    var fim = false;
    scrollTo({ top: sec.offsetTop + rel, behavior: "instant" });
    mede(); atual = alvo; pinta(atual);
    var l = levanta(a);
    function acaba() { if (fim) return; fim = true; baixa(); history.scrollRestoration = "auto"; atual = -1; toca(); a.focus({ preventScroll: true }); }
    anima(l.dest, [{ clipPath: "inset(0px 0px 0px 0px)", opacity: 1 }, { clipPath: l.fora, opacity: 1, offset: 0.75 }, { clipPath: l.fora, opacity: 0 }], { duration: 420, delay: 120, easing: FIRME });
    anima(l.capa, [{ transform: "rotateY(-150deg)" }, { transform: "rotateY(0deg)" }], { duration: 400, delay: 440, easing: FIRME });
    anima(l.veu, [{ opacity: 1 }, { opacity: 0 }], { duration: 420, delay: 760 });
    anima(l.liv, [{ transform: l.perto }, { transform: l.longe }], { duration: 420, delay: 760, easing: FIRME }).onfinish = acaba;
    setTimeout(acaba, 1700); // garantia
    palco.onclick = acaba;
  }

  // deixa o livro pronto (página de dentro, capa e posições da câmera); serve para entrar e para voltar
  var livro = null, animas = [];
  function anima(el, qs, op) { var x = el.animate(qs, Object.assign({ fill: "both" }, op)); animas.push(x); return x; }
  function monta(a) {
    var W = innerWidth, H = innerHeight;
    entrando = true; sec.classList.add("entrando"); document.documentElement.style.overflow = larga.matches ? "" : "hidden"; a.classList.add("aberto");
    var capa = a.querySelector(".folha-capa"), estampa = a.querySelector(".estampa");
    estampa.style.aspectRatio = W + "/" + H;
    var f = document.createElement("iframe");
    f.tabIndex = -1; f.setAttribute("scrolling", "no"); f.setAttribute("aria-hidden", "true");
    f.style.cssText = "width:" + W + "px;height:" + H + "px;transform:scale(" + parseFloat(getComputedStyle(estampa).width) / W + ")";
    f.src = a.href; estampa.appendChild(f);
    // quadro que leva o retângulo r ao centro (cx, cy) com aumento k
    var L = lente.getBoundingClientRect();
    function quadroDe(r, k, cx, cy) { return "translate(" + (cx - L.left - (r.left + r.width / 2 - L.left) * k) + "px," + (cy - L.top - (r.top + r.height / 2 - L.top) * k) + "px) scale(" + k + ")"; }
    var rc = a.getBoundingClientRect(), re = estampa.getBoundingClientRect();
    var k1 = larga.matches ? H * 0.8 / rc.height : Math.min(H * 0.8 / rc.height, W * 0.74 / rc.width), k2 = W / re.width;
    lente.style.transformOrigin = "0 0";
    livro = { a: a, capa: capa, f: f, W: W, H: H,
      q1: quadroDe(rc, k1, W / 2 + rc.width * k1 * (larga.matches ? 0.42 : 0.1), H / 2), q2: quadroDe(re, k2, W / 2, H / 2) };
    return livro;
  }
  function desmonta() {
    if (palco) baixa();
    if (!livro) return;
    animas.forEach(function (x) { x.cancel(); }); animas = [];
    livro.f.remove(); livro.a.classList.remove("aberto"); livro.a.querySelector(".estampa").style.aspectRatio = "";
    sec.classList.remove("entrando"); sec.onclick = null; document.documentElement.style.overflow = ""; lente.style.transformOrigin = "";
    livro = null; entrando = false;
  }

  function entra(a) {
    var url = a.href, ida = false, pronta = false, aberto = false, andou = false;
    if (entrando) { location.href = url; return; }
    var rel = scrollY - sec.offsetTop, l = monta(a);
    function vai() {
      if (ida) return;
      ida = true;
      try { sessionStorage.sfEstante = JSON.stringify({ p: a.pathname, rel: rel }); } catch (e) {}
      location.href = url;
    }
    l.f.onload = function () { l.f.style.opacity = 1; pronta = true; mergulha(); };
    // 1. a câmera chega ao livro   2. a capa se abre   3. entra na página
    anima(lente, [{ transform: "none" }, { transform: l.q1 }], { duration: 1000, easing: "cubic-bezier(.6,0,.2,1)" });
    anima(l.capa, [{ transform: "rotateY(0deg)" }, { transform: "rotateY(-156deg)" }], { duration: 950, delay: 700, easing: "cubic-bezier(.6,0,.3,1)" })
      .onfinish = function () { aberto = true; setTimeout(mergulha, 220); };
    function mergulha() {
      if (andou || !aberto || !pronta) return;
      andou = true;
      anima(lente, [{ transform: l.q1 }, { transform: l.q2 }], { duration: 1300, easing: "cubic-bezier(.62,0,.16,1)" }).onfinish = vai;
    }
    setTimeout(function () { pronta = true; mergulha(); }, 3000); // rede lenta: segue com a estampa impressa
    setTimeout(vai, 5600); // garantia
    sec.onclick = vai;
  }

  // o caminho inverso: a página recua para dentro do livro, a capa se fecha e a câmera volta à estante
  function sai(a, y, rel) {
    var l, foi = false, acabou = false;
    desmonta();
    scrollTo({ top: sec.offsetTop + rel, behavior: "instant" });
    mede(); atual = alvo; pinta(atual);
    l = monta(a);
    l.f.style.transition = "none";
    var parado = [anima(lente, [{ transform: l.q2 }, { transform: l.q2 }], { duration: 1 }), anima(l.capa, [{ transform: "rotateY(-156deg)" }, { transform: "rotateY(-156deg)" }], { duration: 1 })];
    function fim() {
      if (acabou) return;
      acabou = true; desmonta(); history.scrollRestoration = "auto";
      scrollTo({ top: sec.offsetTop + rel, behavior: "instant" });
      atual = -1; toca(); a.focus({ preventScroll: true });
    }
    function recua() {
      if (foi || acabou) return;
      foi = true;
      anima(lente, [{ transform: l.q2 }, { transform: l.q1 }], { duration: 1150, easing: "cubic-bezier(.62,0,.2,1)" });
      anima(l.capa, [{ transform: "rotateY(-156deg)" }, { transform: "rotateY(0deg)" }], { duration: 900, delay: 1000, easing: "cubic-bezier(.6,0,.3,1)" })
        .onfinish = function () {
          anima(lente, [{ transform: l.q1 }, { transform: "none" }], { duration: 950, easing: "cubic-bezier(.6,0,.2,1)" }).onfinish = fim;
        };
      setTimeout(fim, 4200); // garantia
    }
    l.f.onload = function () {
      try { l.f.contentDocument.documentElement.classList.add("rolou"); l.f.contentWindow.scrollTo({ top: y, behavior: "instant" }); } catch (e) {}
      l.f.style.opacity = 1; requestAnimationFrame(function () { requestAnimationFrame(recua); });
    };
    setTimeout(recua, 1500); // rede lenta
    sec.onclick = fim;
  }

  // decide, ao abrir a inicial, se a visita está voltando de um livro
  function volta(guardada) {
    var pg, es, n = performance.getEntriesByType("navigation")[0];
    try { pg = JSON.parse(sessionStorage.sfPagina || "null"); es = JSON.parse(sessionStorage.sfEstante || "null"); sessionStorage.removeItem("sfPagina"); } catch (e) {}
    if (!sec.offsetHeight) return;
    var direto = location.hash === "#areas", hist = guardada || (n && n.type === "back_forward");
    var a = pg && Date.now() - pg.t < 8000 && tomos.filter(function (x) { return x.pathname === pg.p; })[0];
    var fundo = larga.matches ? sec.offsetHeight - innerHeight : caminho();
    var b = hist && es && tomos.filter(function (x) { return x.pathname === es.p; })[0];
    try { sessionStorage.removeItem("sfEstante"); } catch (e) {}
    if (b) { history.scrollRestoration = "manual"; if (larga.matches) sai(b, pg && pg.p === es.p ? pg.y : 0, es.rel); else saiCel(b, es.rel); }
    else if (a && direto && !hist) {
      history.scrollRestoration = "manual";
      // leva à prateleira do livro
      var rel = fundo;
      if (!larga.matches) rel += Math.max(0, a.offsetTop + a.offsetHeight + a.offsetParent.offsetTop - innerHeight * 0.6);
      if (larga.matches) sai(a, pg.y, rel); else saiCel(a, rel);
    }
    else if (guardada) { desmonta(); atual = -1; toca(); }
    else if (direto && !hist) addEventListener("load", function () { scrollTo(0, sec.offsetTop + fundo); });
  }
  arruma(); volta(false);
  addEventListener("pageshow", function (e) { if (e.persisted) volta(true); });
})();
