// Gera as 6 páginas de upsell (2 por espécie) no site.
const fs = require('fs');
const out = process.argv[2];
const base = 'https://pwtravassos.github.io/vetflash/upsell/';

const pages = [
  { file: 'bovinos-1', code: 'P12MjIh', next: 'bovinos-2', img: 'bonus-bovinos-carencia',
    title: 'Tabela de Carência de Leite e Carne', species: 'Bovinos', btn: 'Sim, quero a tabela de carência por R$ 9,90',
    lead: 'A carência de leite e de carne dos fármacos das suas fichas, reunida numa tabela só para consultar antes de tratar o animal.',
    items: ['Carência de leite e de carne lado a lado', 'Consulta rápida no campo, sem procurar bula por bula', 'PDF para celular ou impressão'] },
  { file: 'bovinos-2', code: 'a70FpJD', next: null, img: 'bonus-bovinos-checklist',
    title: 'Checklist de Emergências a Campo', species: 'Bovinos', btn: 'Sim, quero o checklist por R$ 9,90',
    lead: 'Longe do hospital, o passo a passo em vez do improviso: o que fazer primeiro, o que aplicar e o prazo que fica.',
    items: ['Parto, hemoparasitas e intoxicação', 'A maleta de campo, item por item', 'PDF para celular ou impressão'] },
  { file: 'equinos-1', code: '3MxIglN', next: 'equinos-2', img: 'bonus-equinos-carencia',
    title: 'Carência para Abate e Antidoping', species: 'Equinos', btn: 'Sim, quero a tabela por R$ 9,90',
    lead: 'A carência para abate e os cuidados com antidoping dos fármacos das suas fichas, numa tabela só.',
    items: ['Carência para abate de cada fármaco', 'Alertas de antidoping para cavalos de esporte', 'PDF para celular ou impressão'] },
  { file: 'equinos-2', code: 'scJI3mM', next: null, img: 'bonus-equinos-checklist',
    title: 'Checklist de Emergências a Campo', species: 'Equinos', btn: 'Sim, quero o checklist por R$ 9,90',
    lead: 'O que fazer primeiro, o que aplicar e o que anotar nas emergências de equinos a campo.',
    items: ['Potro, respiratório e trauma', 'A maleta de campo, item por item', 'PDF para celular ou impressão'] },
  { file: 'caes-gatos-1', code: 'gEz1uIo', next: 'caes-gatos-2', img: 'bonus-caes-gatos-doses',
    title: 'Doses de Emergência e Infusões Contínuas', species: 'Cães e Gatos', btn: 'Sim, quero as doses por R$ 9,90',
    lead: 'Doses de emergência por peso e as infusões contínuas mais usadas, com bolus de ataque, taxa e o cuidado de cada uma.',
    items: ['Doses de emergência por peso', 'Infusões contínuas: bolus, taxa e cuidados', 'O que o gato não tolera'] },
  { file: 'caes-gatos-2', code: 'SPQUnL7', next: null, img: 'bonus-caes-gatos-checklist',
    title: 'Checklist de Emergências', species: 'Cães e Gatos', btn: 'Sim, quero o checklist por R$ 9,90',
    lead: 'O que fazer primeiro, o que aplicar e o que anotar nas emergências de cães e gatos.',
    items: ['Intoxicações e alergia', 'O carrinho de emergência, item por item', 'PDF para celular ou impressão'] },
];

const page = p => {
  const url = p.next ? base + p.next + '.html' : '';
  const step = p.next ? 'Oferta 1 de 2' : 'Última oferta';
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Resumo Vet · Bônus ${p.species}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Kalam:wght@700&family=Nunito+Sans:opsz,wght@6..12,400;6..12,700;6..12,800&display=swap" rel="stylesheet">
<style>
:root{--teal:#0f4c4f;--teal-deep:#0a3638;--cream:#f6efe2;--paper:#fffaf0;--gold:#e3a72f;--red:#c2412d;--ink:#1f2a2a;--muted:#5b6665}
*{box-sizing:border-box}
body{margin:0;background:var(--cream);color:var(--ink);font-family:'Nunito Sans',system-ui,sans-serif;font-size:17px;line-height:1.6}
.bar{background:var(--teal-deep);color:var(--paper);text-align:center;padding:14px 16px;font-weight:700}
.bar b{color:var(--gold)}
main{max-width:760px;margin:0 auto;padding:28px 16px 48px}
.step{display:inline-block;font-size:13px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:var(--red)}
h1{font-family:'Kalam',cursive;color:var(--teal);font-size:clamp(30px,6vw,42px);line-height:1.15;margin:6px 0 14px}
.card{background:var(--paper);border-radius:16px;padding:22px;display:grid;grid-template-columns:220px 1fr;gap:22px;align-items:center;box-shadow:0 2px 0 #e2d6bd}
.card img{width:100%;height:auto;border-radius:12px;display:block}
ul{margin:10px 0 0;padding-left:20px}
li{margin:4px 0}
.price{font-family:'Kalam',cursive;font-size:34px;color:var(--teal);margin:18px 0 4px}
.note{color:var(--muted);font-size:15px;margin:0 0 18px}
.offer{text-align:center;margin-top:22px}
#kiwify-upsell-${p.code} button{font:800 18px 'Nunito Sans',system-ui,sans-serif;border:0;border-radius:999px;padding:16px 28px;cursor:pointer;box-shadow:0 4px 0 #a9761a;max-width:100%}
#kiwify-upsell-cancel-trigger-${p.code}{margin-top:14px;color:var(--muted);text-decoration:underline;cursor:pointer;font-size:15px}
@media (max-width:620px){.card{grid-template-columns:1fr}.card img{max-width:260px;margin:0 auto}}
</style>
</head>
<body>
<div class="bar">✅ Compra confirmada! O acesso ao seu ebook chega no seu e-mail. <b>Antes de sair, veja esta oferta.</b></div>
<main>
  <span class="step">${step}</span>
  <h1>Bônus ${p.species}: ${p.title}</h1>
  <div class="card">
    <img src="img/${p.img}.jpg" alt="Capa do bônus ${p.title}" width="640" height="640">
    <div>
      <p style="margin:0">${p.lead}</p>
      <ul>${p.items.map(i => `<li>${i}</li>`).join('')}</ul>
    </div>
  </div>
  <div class="offer">
    <p class="price">R$ 9,90</p>
    <p class="note">Sem preencher seus dados de novo. O acesso ao bônus também chega no seu e-mail.</p>
    <div id="kiwify-upsell-${p.code}" data-upsell-url="${url}" data-downsell-url="${url}" style="--kiwify-upsell-accept-bg:#e3a72f;--kiwify-upsell-accept-color:#0a3638">
      <button id="kiwify-upsell-trigger-${p.code}">${p.btn}</button>
      <div id="kiwify-upsell-cancel-trigger-${p.code}">Não, obrigado</div>
    </div>
  </div>
</main>
<script src="https://snippets.kiwify.com/upsell-v2/upsell.min.js"></script>
</body>
</html>
`;
};

for (const p of pages) fs.writeFileSync(`${out}/${p.file}.html`, page(p));
console.log(pages.map(p => p.file).join(' '));
