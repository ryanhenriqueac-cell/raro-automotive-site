// O navegador pede os dados de pré-carregamento como "pasta/__next.A.B.txt",
// mas o export do Next grava "pasta/__next.A/B.txt". Servidores simples (GitHub Pages)
// não reescrevem endereços, então criamos a cópia com o nome que o navegador pede.
import { copyFile, readdir, stat } from "node:fs/promises";
import { join, relative, sep } from "node:path";

const raiz = join(import.meta.dirname, "..", "out");
let copias = 0;

async function percorrer(pasta) {
  for (const nome of await readdir(pasta)) {
    const caminho = join(pasta, nome);
    if (!(await stat(caminho)).isDirectory()) continue;
    if (nome.startsWith("__next.")) await achatar(pasta, caminho);
    else await percorrer(caminho);
  }
}

async function achatar(base, pasta) {
  for (const nome of await readdir(pasta)) {
    const caminho = join(pasta, nome);
    if ((await stat(caminho)).isDirectory()) await achatar(base, caminho);
    else {
      const plano = relative(base, caminho).split(sep).join(".");
      await copyFile(caminho, join(base, plano));
      copias++;
    }
  }
}

await percorrer(raiz);
console.log(`Pré-carregamento: ${copias} arquivos copiados.`);
