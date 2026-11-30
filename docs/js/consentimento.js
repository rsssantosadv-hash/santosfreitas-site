// Google Analytics 4 só depois do "Aceitar" (LGPD). Escolha guardada no navegador do visitante.
(function () {
  var ID = document.documentElement.getAttribute("data-ga");
  if (!ID || window.top !== window) return; // dentro do livro da página inicial não conta visita
  // chave nova em 30/11/2026: o texto passou a incluir a medição dos anúncios, então quem tinha aceitado decide de novo; a recusa anterior continua valendo
  var CHAVE = "sf-cookies-2";
  try { if (!localStorage.getItem(CHAVE) && localStorage.getItem("sf-cookies") === "nao") localStorage.setItem(CHAVE, "nao"); } catch (e) {}
  function escolha() { try { return localStorage.getItem(CHAVE); } catch (e) { return null; } }
  function guarda(v) { try { localStorage.setItem(CHAVE, v); } catch (e) {} }
  function carregaGA() {
    var s = document.createElement("script");
    s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    // mede o resultado dos anúncios, sem personalizar nem remarketing
    gtag("consent", "default", { analytics_storage: "granted", ad_storage: "granted", ad_user_data: "granted", ad_personalization: "denied" });
    gtag("js", new Date());
    gtag("config", ID, { anonymize_ip: true, allow_ad_personalization_signals: false });
    // conversão: clique no WhatsApp ou no e-mail, com a página de origem
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("a[href]"); if (!a) return;
      var h = a.getAttribute("href");
      if (h.indexOf("wa.me") > -1) gtag("event", "contato_whatsapp", { pagina: location.pathname });
      else if (h.indexOf("mailto:") === 0) gtag("event", "contato_email", { pagina: location.pathname });
    });
  }
  function aviso() {
    var d = document.createElement("div");
    d.className = "cookies"; d.setAttribute("role", "region"); d.setAttribute("aria-label", "Cookies");
    d.innerHTML = '<p>Usamos cookies de estatística (Google Analytics) para saber quantas pessoas visitam o site, de onde vêm e se um anúncio nosso gerou contato. Não fazemos anúncio personalizado. <a href="privacidade.html">Saiba mais</a>.</p>' +
      '<div><button type="button" data-v="nao" class="btn btn-claro">Recusar</button><button type="button" data-v="sim" class="btn">Aceitar</button></div>';
    d.addEventListener("click", function (e) {
      var v = e.target.getAttribute("data-v"); if (!v) return;
      guarda(v); d.remove(); if (v === "sim") carregaGA();
    });
    document.body.appendChild(d);
  }
  var atual = escolha();
  if (atual === "sim") carregaGA();
  else if (atual !== "nao") aviso();
})();
