// Botão "Copiar a lista": copia os itens de uma lista como texto simples.
document.addEventListener("click", function (e) {
  var b = e.target.closest("[data-copiar]");
  if (!b) return;
  var lista = document.getElementById(b.dataset.copiar);
  if (!lista) return;
  var texto = (b.dataset.titulo ? b.dataset.titulo + "\n\n" : "") +
    Array.prototype.map.call(lista.querySelectorAll("li"), function (li) { return "- " + li.textContent.trim(); }).join("\n");
  var aviso = b.parentNode.querySelector(".copiado");
  navigator.clipboard.writeText(texto).then(function () {
    if (aviso) aviso.textContent = "Lista copiada.";
  }, function () {
    if (aviso) aviso.textContent = "Não foi possível copiar. Selecione a lista e copie manualmente.";
  });
});
