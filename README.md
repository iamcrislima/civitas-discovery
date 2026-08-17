# Civitas · One-page

Documento vivo do projeto **Civitas** do 1Doc: o que o projeto é, a oportunidade,
a visão, as teses, os três pilares, os 26 marcos, a régua de projeto de referência,
os princípios de produto, as personas, a origem dos dados, os riscos e o que
precisamos descobrir.

O roteiro de entrevistas com clientes **não** vive aqui — é trabalhado por fora.

**Time:** Inácio · Amanda Aragão · Karina Soares · Cris Lima

## Status

Discovery em andamento. Nada aqui é decisão fechada — o documento reflete a
direção em construção e as perguntas em aberto.

## Como editar

Todo o texto vive em **`content.json`**. O `index.html` só desenha.

**Na própria página:** abra com `?edit=1` no fim da URL, clique em qualquer
texto e escreva. Ao terminar, clique em **Baixar content.json** e substitua o
arquivo no repositório (pelo GitHub, no navegador: abrir o arquivo → lápis →
colar → commit). A Vercel republica em segundos.

**No JSON direto:** abrir `content.json` no GitHub e editar. Estrutura legível —
`projeto.muda[]`, `oportunidade.cards[]`, `visao.cards[]`, `teses.itens[]`,
`pilares.itens[]`, `marcos.grupos[].itens[]`, `referencia.itens[]`,
`principios.itens[]`, `riscos.cards[]`, `descobrir.itens[]`, `ajustes.cards[]`.

Severidade dos cards de ajuste aceita: `erro`, `sai`, `falta`.

Status de marco aceita: `dev` (em desenvolvimento), `todo` (a fazer), `fut`
(fase futura). O rótulo de cada status sai de `marcos.legenda[]` — mudar lá muda
em todos os marcos. Os marcos são numerados à mão no campo `id` (`M1`, `M2`…);
ao inserir um marco no meio, renumerar os seguintes.

## Rodar local

A página busca o JSON por fetch, então precisa de servidor:

```bash
python serve.py
```

Use o `serve.py` e não o `python -m http.server`: ele manda `Cache-Control:
no-store`. Sem isso o navegador guarda o `index.html` e você vê o texto novo — o
`content.json` é buscado com `?v=` de timestamp, sempre fresco — dentro do HTML
antigo: nav velha, CSS velho. O sintoma é exatamente esse, e o contorno seria
`Ctrl+F5` a cada mudança.

Aberta direto do disco (`file://`) a página também funciona, usando a cópia
embutida do JSON — veja abaixo.

## Cópia embutida do conteúdo

O `index.html` carrega uma cópia do `content.json` em
`<script id="fallback-content">`, usada quando o `fetch` é bloqueado (arquivo
aberto do disco). **Depois de editar o `content.json`, regenerar a cópia:**

```bash
node sync-fallback.mjs
```

Sem isso, o servidor mostra o conteúdo novo e a pré-visualização local mostra o
antigo.

## Publicar na Vercel

Importar o repositório. Framework Preset **Other**, Build Command e Output
Directory vazios. Cada push na branch principal republica.

## Documento interno

Contém estratégia de produto e posicionamento competitivo. `robots.txt` e o
header `X-Robots-Tag` bloqueiam indexação, mas a URL é pública para quem tem o
link. Para restringir de fato, ligar **Vercel Authentication**.

## Sobre os números

Nenhum número desta página vem de base de cliente. Os indicadores do topo são
contagens do próprio trabalho de discovery (pilares, marcos mapeados, personas,
perguntas em aberto). Nenhum marco está entregue, e não há número de município,
de usuário ou de receita no documento.
