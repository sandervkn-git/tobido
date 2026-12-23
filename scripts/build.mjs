import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { siteCopy } from '../site-copy.mjs';
import { features } from '../catalog.mjs';
import { legalCopy, email } from '../legal-copy.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const origin = 'https://sandervkn-git.github.io/tobido/';
const dim = JSON.parse(readFileSync(join(root, 'assets/screenshots/dimensions.json')));
const escape = s => String(s).replace(/[&<>"']/g, c => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
}[c]));
function asset(name) {
  const id = createHash('sha256').update(readFileSync(join(root, name))).digest('hex').slice(0,10);
  return `${name}?v=${id}`;
}
const light = asset('assets/app-icon.png'), dark = asset('assets/app-icon-dark.png');
const path = (lang, page) => (lang === 'nl' ? 'nl/' : '') + (page === 'home' ? '' : page + '/');
const paths = {
  moon: 'M20.5 14.4A9 9 0 019.6 3.5a9 9 0 1010.9 10.9Z',
  sun: 'M17 12a5 5 0 11-10 0 5 5 0 0110 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4.2 4.2l1.5 1.5m12.6 12.6 1.5 1.5M4.2 19.8l1.5-1.5M18.3 5.7l1.5-1.5',
  globe: 'M22 12a10 10 0 11-20 0 10 10 0 0120 0ZM2 12h20M12 2c-5.7 5-5.7 15 0 20 5.7-5 5.7-15 0-20Z',
  down: 'M12 3v17m-7-7 7 7 7-7',
  right: 'M4 12h16m-7-7 7 7-7 7',
  prev: 'm15 5-7 7 7 7', next: 'm9 5 7 7-7 7',
  close: 'M5 5l14 14M19 5 5 19', menu: 'M3 8h18M3 16h18',
  mac: 'M5 3h14q3 0 3 3v9q0 3-3 3H5q-3 0-3-3V6q0-3 3-3ZM12 18v3m-4 0h8M2 14h20',
  pad: 'M5 4h14q3 0 3 3v10q0 3-3 3H5q-3 0-3-3V7q0-3 3-3Zm5 13h4',
  phone: 'M9 2h6q3 0 3 3v14q0 3-3 3H9q-3 0-3-3V5q0-3 3-3Zm2 3h2m-3 14h4',
  expand:'M14 4h6v6M20 4l-7 7m-3 9H4v-6m0 6 7-7',
  mail:'M5 4h14q3 0 3 3v10q0 3-3 3H5q-3 0-3-3V7q0-3 3-3ZM3 6l9 7 9-7',
  lock:'M6 10h12q2 0 2 2v8q0 2-2 2H6q-2 0-2-2v-8q0-2 2-2Zm1 0V7a5 5 0 0110 0v3m-5 5v2',
  check:'M21 12a9 9 0 11-9-9q2 0 4 1M8 11l4 4 9-10',
};
function svg(id) {
  return `<svg class="symbol ${id}" aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[id]}"/></svg>`;
}
const devices = {
  mac: ['Mac', 'mac', 'mac-today', 'mac-dark'],
  pad: ['iPad', 'board', 'pad-detail', 'board-dark'],
  phone: ['iPhone', 'today', 'scheduled', 'list', 'detail', 'tonight'],
};

function home(c, lang, prefix) {
  const photo = (name, device, index) => {
    const {width,height} = dim[lang][name];
    const url = prefix + asset(`assets/screenshots/${lang}/${name}.webp`);
    return `<a class="capture ${device}-screen" data-image="${name}" href="${url}" aria-label="${c.zoom} · ${c.photos[name]}">
      <img width="${width}" height="${height}" src="${url}" alt="${c.photos[name]}" loading="${index === 0 && device === 'mac' ? 'eager' : 'lazy'}" decoding="auto">
      <span>${svg('expand')}</span></a>`;
  };
  return `<section class="hero" aria-labelledby="headline">
    <div class="shell">
      <div class="intro">
        <h1 id="headline">${c.headline[0]} <em>${c.headline[1]}</em></h1>
        <p>${c.lead}</p>
        <a class="cta" href="#screenshots">${c.explore} ${svg('down')}</a>
        <div class="platform">${c.platform}</div>
      </div>
    </div>
  </section>
  <section class="showcase shell" id="screenshots" aria-label="${c.gallery}">
    <h2 class="sr">${c.gallery}</h2>
    <div class="segment devices" role="group" aria-label="${c.device}" hidden>
      ${Object.entries(devices).map(([id,[label]])=>`<button data-device="${id}" aria-controls="panel-${id}">${svg(id)}${label}</button>`).join('')}
    </div>
    ${Object.entries(devices).map(([id,[label,...names]])=>`<div class="panel" id="panel-${id}" data-panel="${id}">
      <h3 class="fallback">${label}</h3>
      <div class="stage">
        <button class="round" data-prev hidden aria-label="${c.previous}">${svg('prev')}</button>
        <div class="shots">${names.map((name,i)=>photo(name,id,i)).join('')}</div>
        <button class="round" data-next hidden aria-label="${c.next}">${svg('next')}</button>
      </div>
      <div class="controls" hidden>
        <div class="dots">${names.map((name,i)=>`<button data-dot="${i}" aria-label="${c.photos[name]}"></button>`).join('')}</div>
        <span class="sr" role="status"></span>
      </div>
      <p class="caption">${c.captions[id]}</p>
    </div>`).join('')}
    <dialog aria-label="${c.zoom}"><button class="round" autofocus aria-label="${c.close}">${svg('close')}</button><img alt=""></dialog>
  </section>
  <section id="features" class="shell catalog">
    <h2>${c.headlineFeatures}</h2>
    <div class="filter" role="group" aria-label="${c.filter}" hidden>
      ${Object.entries({all:c.all,...c.groups}).map(([key,title])=>`<button data-filter="${key}" aria-pressed="${key==='all'}">${title}</button>`).join('')}
    </div>
    <div class="features">
      ${features.map(({id,group,[lang]:[title,body]})=>`<article data-group="${group}" id="feature-${id}">
        ${svg('check')}<div><h3>${escape(title)}</h3><p>${escape(body)}</p>${id==='shortcuts'?`<a href="support/#shortcuts">${c.more} ${svg('right')}</a>`:''}</div>
      </article>`).join('\n')}
    </div>
  </section>
  <aside class="shell privacy-callout">
    ${svg('lock')}<div><h2>${c.privacyTitle}</h2><p>${c.privacyLead}</p></div>
    <a href="privacy/#choices">${c.choices} ${svg('right')}</a>
  </aside>`;
}

function legal(c,lang,page) {
  const data = legalCopy[lang][page], support = page==='support';
  return `<article class="legal shell">
    <header>
      <h1>${data.title}</h1>
      <p>${escape(data.intro)}</p>
      ${support ? `<a class="cta" href="mailto:${email}">${svg('mail')} ${email}</a>
        <p class="hint">${data.hint} <a href="../privacy/#contact">${c.policy}</a></p>`
        : `<a href="#choices">${c.choices} ${svg('down')}</a>`}
    </header>
    <div class="reading">
      <nav aria-label="${c.toc}">
        <h2>${support ? c.faq : c.toc}</h2>
        ${data.sections.map(([id,title])=>`<a href="#${id}">${escape(title)}</a>`).join('')}
      </nav>
      <div class="topics">
        ${data.sections.map(([id,title,paragraphs,links=[]])=>`<section id="${id}">
          <h2>${escape(title)}</h2>
          ${paragraphs.map(p=>`<p>${escape(p)}</p>`).join('')}
          ${links.map(([label,href])=>`<a href="${escape(href)}">${escape(label)}</a>`).join('')}
        </section>`).join('\n')}
        <a href="#main">${c.back} ↑</a>
      </div>
    </div>
  </article>`;
}

for (const lang of ['en','nl']) for (const page of ['home','support','privacy']) {
  const c=siteCopy[lang], other=lang==='nl'?'en':'nl', here=path(lang,page);
  const prefix='../'.repeat(here.split('/').filter(Boolean).length);
  const href=(p,l=lang)=>prefix+path(l,p)||'./';
  const isHome=page==='home', data=legalCopy[lang][page];
  const title=isHome?c.title: data.title+' · Tobi Do';
  const description=isHome?c.description:data.intro;
  const brand=`<a class="brand" href="${href('home')}"><picture>
    <source media="(prefers-color-scheme: dark)" srcset="${prefix}${dark}">
    <img src="${prefix}${light}" width="46" height="46" alt=""></picture>Tobi Do</a>`;
  const links=['support','privacy'].map(id=>`<a href="${href(id)}"${id===page?' aria-current="page"':''}>${c[id]}</a>`).join('');
  const file=join(root,here,'index.html');
  mkdirSync(dirname(file),{recursive:true});
  writeFileSync(file,`<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <title>${escape(title)}</title>
  <meta name="description" content="${escape(description)}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:url" content="${origin}${here}">
  <meta property="og:image" content="${origin}${light}">
  <link rel="canonical" href="${origin}${here}">
  <link rel="alternate" hreflang="en" href="${origin}${path('en',page)}">
  <link rel="alternate" hreflang="nl" href="${origin}${path('nl',page)}">
  <link rel="alternate" hreflang="x-default" href="${origin}${path('en',page)}">
  <link rel="icon" type="image/png" href="${prefix}${light}">
  <link rel="icon" type="image/png" media="(prefers-color-scheme:dark)" href="${prefix}${dark}">
  <link rel="apple-touch-icon" href="${prefix}${light}">
  <script>try {if (['light','dark'].includes(sessionStorage.tobiTheme)) document.documentElement.dataset.theme=sessionStorage.tobiTheme} catch {}</script>
  <link rel="stylesheet" href="${prefix}${asset('site.css')}">
  <script type="module" src="${prefix}${asset('showcase.mjs')}"></script>
</head>
<body class="${page}">
  <a class="skip" href="#main">${c.skip}</a>
  <header class="mast">
    <div class="shell bar">
      ${brand}
      <nav id="links" aria-label="${c.nav}">
        <a href="${href('home')}#screenshots">${c.screens}</a>
        <a href="${href('home')}#features">${c.features}</a>${links}
      </nav>
      <div class="options">
        <a class="language" href="${href(page,other)}" hreflang="${other}" lang="${other}" aria-label="${c.languageCode} · ${c.language}">${svg('globe')}${c.languageCode}</a>
        <button data-theme-toggle class="round" hidden aria-label="${c.theme}">${svg('moon')}${svg('sun')}</button>
        <button data-menu class="round" hidden aria-label="${c.menu}" aria-expanded="false" aria-controls="links">${svg('menu')}${svg('close')}</button>
      </div>
    </div>
  </header>
  <main id="main" tabindex="-1">${isHome?home(c,lang,prefix):legal(c,lang,page)}</main>
  <footer class="shell footer">${brand}<div>${links}</div><small>© ${new Date().getFullYear()} Sander Voskuilen</small></footer>
</body>
</html>
`.replace(/[ \t]+$/gm, ''));
}
