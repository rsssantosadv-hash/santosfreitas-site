// Botão "Sair rápido" da página de violência doméstica: troca a página por uma busca comum
// sem deixar esta no botão Voltar. Também sai com a tecla Esc pressionada duas vezes.
(function () {
  var destino = "https://www.google.com/search?q=previs%C3%A3o+do+tempo";
  function sai() { try { document.body.style.visibility = "hidden"; } catch (e) {} location.replace(destino); }
  var b = document.createElement("button");
  b.type = "button"; b.className = "sair-rapido";
  b.setAttribute("aria-label", "Sair rápido desta página");
  b.innerHTML = "<span>Sair rápido</span><small>ou Esc duas vezes</small>";
  b.addEventListener("click", sai);
  document.body.appendChild(b);
  var ultimo = 0;
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var agora = Date.now();
    if (agora - ultimo < 800) sai();
    ultimo = agora;
  });
})();
