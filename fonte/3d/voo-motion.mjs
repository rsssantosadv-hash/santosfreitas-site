// Cena "A espera, hora a hora" com a biblioteca Motion (motion.dev, licença MIT).
// Empacotado por fonte/empacotar.mjs em js/voo-cena.js; só o que é usado entra no arquivo.
// Sem JavaScript ou com "reduzir movimento", a seção não aparece e o passo a passo escrito continua valendo.
import { animate } from "motion/mini"; // versão leve, usa a animação nativa do navegador
import { scroll, inView } from "motion";

const sec = document.querySelector(".voo-cena");
const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;

if (sec && !parado) {
  const svg = sec.querySelector("svg");
  const rota = svg.querySelector("#rota");
  const aviao = svg.querySelector("#aviao");
  const portas = svg.querySelector("#portas");
  const cenas = [...sec.querySelectorAll(".fotos .q")];
  const paradas = [...sec.querySelectorAll(".parada")];
  // rótulos das paradas: data-horas="a|b|c" na seção (a página de violência doméstica usa o seu)
  const horas = sec.dataset.horas ? sec.dataset.horas.split("|") : ["0h", "1h", "2h", "4h", "depois"];
  const n = cenas.length;

  if (rota && aviao && n > 1 && paradas.length === n) {
    sec.classList.add("viva");

    const comp = rota.getTotalLength();
    const lugar = (i) => 0.05 + (i / (n - 1)) * 0.9;
    const marcas = cenas.map((_, i) => {
      const pt = rota.getPointAtLength(comp * lugar(i));
      const bola = document.createElementNS(svg.namespaceURI, "circle");
      bola.setAttribute("class", "porta");
      bola.setAttribute("cx", pt.x); bola.setAttribute("cy", pt.y); bola.setAttribute("r", 4.5);
      const hora = document.createElementNS(svg.namespaceURI, "text");
      hora.setAttribute("class", "hora");
      hora.setAttribute("x", pt.x); hora.setAttribute("y", pt.y + 20);
      hora.textContent = horas[i];
      portas.append(bola, hora);
      return [bola, hora];
    });

    const sai = [0.16, 1, 0.3, 1];
    const guarda = (el, estilo) => { try { Object.assign(el.style, estilo); } catch (e) { /* animação trocada no meio */ } };

    function entra(el) {
      animate(el, { opacity: [0, 1], transform: ["scale(1.06)", "none"] }, { duration: 0.9, ease: sai })
        .finished.then(() => guarda(el, { opacity: 1, transform: "none" })).catch(() => {});
    }
    function some(el) {
      animate(el, { opacity: 0 }, { duration: 0.6 })
        .finished.then(() => guarda(el, { opacity: 0, transform: "scale(1.06)" })).catch(() => {});
    }

    let atual = -1;
    function acende(i) {
      if (i === atual) return;
      if (cenas[atual]) some(cenas[atual]);
      entra(cenas[i]);
      atual = i;
      paradas.forEach((li, k) => li.classList.toggle("on", k === i));
      marcas.forEach(([bola, hora], k) => {
        bola.classList.toggle("on", k <= i);
        hora.classList.toggle("on", k <= i);
      });
    }

    // a parada que estiver no meio da tela manda na cena.
    // A função devolvida é obrigatória: sem ela o inView observa uma vez só e nada reacende na volta.
    paradas.forEach((li, i) => inView(li, () => { acende(i); return () => {}; }, { margin: "-45% 0px -45% 0px" }));

    // o avião anda com a rolagem da seção e pousa em cada porta
    scroll((p) => {
      const d = comp * (0.05 + p * 0.9);
      const a = rota.getPointAtLength(Math.max(d - 1, 0));
      const b = rota.getPointAtLength(Math.min(d + 1, comp));
      const ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
      aviao.setAttribute("transform", `translate(${b.x.toFixed(1)},${b.y.toFixed(1)}) rotate(${ang.toFixed(1)})`);
    }, { target: sec, offset: ["start start", "end end"] });

    acende(0);
  }
}
