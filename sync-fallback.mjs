// Regenera a cópia embutida do content.json dentro do index.html.
// A cópia existe só para quando a página é aberta direto do disco (file://),
// onde o fetch do JSON é bloqueado pelo navegador.
//
// Rodar sempre que o content.json mudar:  node sync-fallback.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const BLOCO = /(<script id="fallback-content" type="application\/json">)([\s\S]*?)(<\/script>)/;

const data = JSON.parse(readFileSync('content.json', 'utf8'));
// \/ é escape válido em JSON e impede que um "</em>" feche o <script> antes da hora
const json = JSON.stringify(data).replace(/<\//g, '<\\/');

const html = readFileSync('index.html', 'utf8');
if (!BLOCO.test(html)) {
  console.error('Não encontrei o bloco <script id="fallback-content"> no index.html.');
  process.exit(1);
}

writeFileSync('index.html', html.replace(BLOCO, (_m, abre, _antigo, fecha) => abre + json + fecha));
console.log(`Cópia embutida atualizada: ${json.length} caracteres.`);
