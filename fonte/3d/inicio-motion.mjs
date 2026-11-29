// Movimento da página inicial com a biblioteca Motion (motion.dev, licença MIT).
// Substitui o js/site.js nesta prévia: um só dono da animação.
import { animate } from "motion/mini";
import { scroll, inView } from "motion";

const raiz = document.documentElement;
const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
const SAI = [0.16, 1, 0.3, 1];

// Se algo der errado daqui para baixo, a página precisa aparecer assim mesmo.
try { iniciar(); } catch (e) { raiz.classList.remove("mot"); }

function iniciar() {
  if (parado) { raiz.classList.remove("mot"); return; }

  // ---- título: uma faixa por linha, cada linha sobe de dentro dela
  const h1 = document.querySelector(".abertura h1");
  let linhas = [];
  if (h1) {
    const palavras = h1.textContent.trim().split(/\s+/);
    h1.innerHTML = palavras.map((p) => `<span class="pal">${p}</span>`).join(" ");
    const grupos = [];
    let topo = null;
    for (const s of h1.querySelectorAll(".pal")) {
      const t = Math.round(s.offsetTop);
      if (t !== topo) { grupos.push([]); topo = t; }
      grupos[grupos.length - 1].push(s.textContent);
    }
    h1.innerHTML = grupos.map((g) => `<span class="lin"><span class="lin-i">${g.join(" ")}</span></span>`).join(" ");
    linhas = [...h1.querySelectorAll(".lin-i")];
  }

  const solta = (el, estilo) => { try { Object.assign(el.style, estilo); } catch (e) {} };
  const mostra = (el, de, espera) => {
    animate(el, de, { duration: 0.75, delay: espera, ease: SAI })
      .finished.then(() => solta(el, { opacity: 1, transform: "none", clipPath: "none" })).catch(() => {});
  };

  linhas.forEach((l, i) => {
    animate(l, { transform: ["translateY(105%)", "none"] }, { duration: 0.9, delay: 0.12 + i * 0.09, ease: SAI })
      .finished.then(() => solta(l, { transform: "none" })).catch(() => {});
  });

  const risco = document.querySelector(".abertura .linha");
  if (risco) animate(risco, { width: ["0px", "56px"] }, { duration: 0.8, delay: 0.1, ease: SAI })
    .finished.then(() => solta(risco, { width: "56px" })).catch(() => {});

  const atraso = 0.12 + linhas.length * 0.09;
  const texto = document.querySelector(".abertura .lead");
  const acoes = document.querySelector(".abertura .acoes");
  if (texto) mostra(texto, { opacity: [0, 1], transform: ["translateY(14px)", "none"] }, atraso);
  if (acoes) mostra(acoes, { opacity: [0, 1], transform: ["translateY(14px)", "none"] }, atraso + 0.1);

  // ---- foto: cortina subindo, com um resto de aproximação
  const foto = document.querySelector(".retrato picture");
  const legenda = document.querySelector(".retrato figcaption");
  if (foto) {
    animate(foto, { clipPath: ["inset(100% 0 0 0)", "inset(0% 0 0 0)"], transform: ["translateY(20px) rotate(-1.5deg) scale(1.05)", "translateY(20px) rotate(-1.5deg) scale(1)"] },
      { duration: 1.2, delay: 0.25, ease: SAI })
      .finished.then(() => solta(foto, { clipPath: "none", transform: "translateY(20px) rotate(-1.5deg)" })).catch(() => {});
  }
  if (legenda) mostra(legenda, { opacity: [0, 1], transform: ["translateY(12px)", "none"] }, atraso + 0.25);

  // ---- rolagem: a foto desce um pouco mais devagar que o resto
  const abertura = document.querySelector(".abertura");
  if (foto && abertura && innerWidth > 860) {
    scroll((p) => {
      foto.style.transform = `translateY(${(20 - p * 54).toFixed(1)}px) rotate(-1.5deg)`;
    }, { target: abertura, offset: ["start start", "end start"] });
  }

  // ---- resto da página: entra em cascata quando chega à vista
  const grupos = [
    ["h2", 0],
    [".secao .intro", 0],
    [".faixa li", 0.08],
    [".mosaico .tile", 0.055],
    [".passos li", 0.1],
    [".sobre picture", 0],
    [".sobre .texto p", 0.06],
    [".chamada .wrap>div>*", 0.07],
  ];
  for (const [selec, passo] of grupos) {
    document.querySelectorAll(selec).forEach((el, i) => {
      inView(el, () => {
        const espera = Math.min(i % 8, 7) * passo;
        if (el.tagName === "H2") {
          mostra(el, { opacity: [0, 1], transform: ["translateY(20px)", "none"] }, espera);
          setTimeout(() => el.classList.add("risca"), (espera + 0.2) * 1000);
        } else if (el.matches(".mosaico .tile")) {
          mostra(el, { opacity: [0, 1], transform: ["translateY(26px) scale(.97)", "none"] }, espera);
        } else if (el.matches(".sobre picture")) {
          animate(el, { opacity: [0, 1], clipPath: ["inset(100% 0 0 0)", "inset(0% 0 0 0)"] }, { duration: 1.1, ease: SAI })
            .finished.then(() => solta(el, { opacity: 1, clipPath: "none" })).catch(() => {});
        } else {
          mostra(el, { opacity: [0, 1], transform: ["translateY(18px)", "none"] }, espera);
        }
      }, { amount: 0.25, margin: "0px 0px -8% 0px" });
    });
  }
}
