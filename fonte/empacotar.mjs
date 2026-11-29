// Empacota os scripts que usam biblioteca (Motion) em arquivos prontos para o site.
// Uso: node empacotar.mjs   (depois node build.mjs, que copia ../js para ../docs/js)
import { execFileSync } from "node:child_process";
import { statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url));
const RAIZ = join(AQUI, "..");
// o esbuild é chamado direto no executável: o atalho do npx não foi criado nesta máquina
const ESBUILD = join(RAIZ, "node_modules", "@esbuild", "win32-x64", "esbuild.exe");

const pacotes = [["3d/voo-motion.mjs", "voo-cena.js"], ["3d/inicio-motion.mjs", "inicio.js"]];

for (const [entrada, saida] of pacotes) {
  const destino = join(RAIZ, "js", saida);
  execFileSync(ESBUILD, [
    join(AQUI, entrada), "--bundle", "--minify", "--format=iife",
    "--target=es2020", "--legal-comments=none", `--outfile=${destino}`,
  ], { stdio: "inherit", cwd: RAIZ });
  console.log(saida, (statSync(destino).size / 1024).toFixed(1) + " KB");
}
