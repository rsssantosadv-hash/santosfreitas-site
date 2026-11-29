// Marca Santos Freitas em três dimensões: os traços viram barras douradas e os dois
// quadros do logotipo viram placas de vidro em profundidades diferentes.
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.186.0/build/three.module.min.js";

const caixa = document.querySelector(".cena");
if (caixa) iniciar(caixa);

function iniciar(caixa) {
  const canvas = caixa.querySelector("canvas");
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); }
  catch (e) { return; } // sem WebGL: fica a marca plana
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const cena = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  const marca = new THREE.Group();
  cena.add(marca);

  cena.add(new THREE.HemisphereLight(0xdfe8fb, 0x1a2644, 1.5));
  const sol = new THREE.DirectionalLight(0xfff1d6, 2.6); sol.position.set(3, 4, 6); cena.add(sol);
  const contra = new THREE.DirectionalLight(0x9dbbe8, 1.6); contra.position.set(-5, -1, 2); cena.add(contra);
  const foco = new THREE.PointLight(0xffd9a0, 14, 12); foco.position.set(0, 0, 2.6); cena.add(foco);

  // coordenadas medidas sobre o logotipo (pixels)
  const P = (x, y) => new THREE.Vector2((x - 210) / 100, (178 - y) / 100);
  const tracos = [
    [97, 8, 390, 8, 0.30], [389, 9, 129, 196, 0.55], [101, 42, 101, 349, 0.15], [129, 45, 129, 318, 0.42],
    [129, 45, 203, 45, 0.42], [203, 45, 391, 226, 0.42], [202, 145, 389, 325, 0.68],
  ];
  const ouro = new THREE.MeshStandardMaterial({ color: 0xe3b877, metalness: 0.55, roughness: 0.28, emissive: 0x2a1c08 });
  const barras = tracos.map(([x1, y1, x2, y2, z], i) => {
    const a = P(x1, y1), b = P(x2, y2), d = b.clone().sub(a);
    const geo = new THREE.BoxGeometry(d.length() + 0.075, 0.075, 0.17);
    geo.translate(d.length() / 2, 0, 0); // cresce a partir de uma ponta, como um traço sendo desenhado
    const m = new THREE.Mesh(geo, ouro);
    m.position.set(a.x, a.y, z);
    m.rotation.z = Math.atan2(d.y, d.x);
    m.userData = { z, atraso: 0.35 + i * 0.12 };
    marca.add(m);
    return m;
  });

  const placas = [
    { de: [4, 12], ate: [296, 318], z: -0.75, cor: 0xccdbf0, atraso: 0 },
    { de: [130, 52], ate: [415, 349], z: -0.2, cor: 0xffe3b8, atraso: 0.15 },
  ].map(({ de, ate, z, cor, atraso }) => {
    const a = P(...de), b = P(...ate), w = b.x - a.x, h = a.y - b.y;
    const geo = new THREE.BoxGeometry(w, h, 0.05);
    const vidro = new THREE.MeshStandardMaterial({ color: cor, transparent: true, opacity: 0.2, roughness: 0.15, metalness: 0.1, depthWrite: false });
    const m = new THREE.Mesh(geo, vidro);
    const borda = new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: cor, transparent: true, opacity: 0.55 }));
    m.add(borda);
    m.position.set((a.x + b.x) / 2, (a.y + b.y) / 2, z);
    m.userData = { z, atraso, vidro, borda };
    marca.add(m);
    return m;
  });

  // ajuste ao espaço disponível
  function medir() {
    const { width, height } = caixa.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    const meia = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    camera.position.z = Math.max(2.75 / meia, 2.9 / (meia * camera.aspect));
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(() => { medir(); desenhar(performance.now()); }).observe(caixa);

  const alvo = { x: 0, y: 0 }, atual = { x: 0, y: 0 };
  addEventListener("pointermove", (e) => {
    alvo.x = (e.clientX / innerWidth) * 2 - 1;
    alvo.y = (e.clientY / innerHeight) * 2 - 1;
  }, { passive: true });

  const sai = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * Math.max(t, 0)));
  const inicio = performance.now();
  function desenhar(agora) {
    const t = reduz ? 99 : (agora - inicio) / 1000;
    const rola = reduz ? 0 : Math.min(scrollY / (caixa.offsetHeight || 1), 1);
    atual.x += (alvo.x - atual.x) * 0.06;
    atual.y += (alvo.y - atual.y) * 0.06;
    marca.rotation.y = reduz ? -0.38 : -0.32 + Math.sin(t * 0.38) * 0.3 + atual.x * 0.45 + rola * 1.1;
    marca.rotation.x = reduz ? 0.08 : 0.06 + Math.sin(t * 0.27) * 0.05 + atual.y * 0.2 - rola * 0.25;
    foco.position.set(atual.x * 3, -atual.y * 2.4, 2.4);
    for (const b of barras) {
      const k = sai((t - b.userData.atraso) / 1.1);
      b.scale.x = Math.max(k, 0.001);
      b.visible = t > b.userData.atraso;
      b.position.z = b.userData.z * (1 + rola * 2.2) + (1 - k) * 1.4;
    }
    for (const p of placas) {
      const k = sai((t - p.userData.atraso) / 1.4);
      p.position.z = p.userData.z * (1 + rola * 1.8) - (1 - k) * 3;
      p.userData.vidro.opacity = 0.2 * k;
      p.userData.borda.material.opacity = 0.55 * k;
    }
    renderer.render(cena, camera);
  }

  let visivel = true, quadro = 0;
  function laco(agora) { desenhar(agora); quadro = visivel && !document.hidden ? requestAnimationFrame(laco) : 0; }
  function retomar() { if (!reduz && visivel && !quadro) quadro = requestAnimationFrame(laco); }
  new IntersectionObserver(([e]) => { visivel = e.isIntersecting; retomar(); }).observe(caixa);
  document.addEventListener("visibilitychange", retomar);
  canvas.addEventListener("webglcontextlost", () => caixa.classList.remove("pronta"));

  medir();
  desenhar(inicio);
  caixa.classList.add("pronta");
  retomar();
}
