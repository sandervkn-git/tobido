import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { features, siteCopy } from '../site-copy.mjs';
import { legalCopy } from '../legal-copy.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const origin = 'https://sandervkn-git.github.io/tobido/';
const languages = ['en', 'nl'];
const pages = ['home', 'privacy', 'support'];
const photoRoot = 'assets/screenshots';
const photoDimensions = JSON.parse(readFileSync(join(root, photoRoot, 'dimensions.json'), 'utf8'));
const escape = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[character]));
const versioned = (file) => {
  const hash = createHash('sha256').update(readFileSync(join(root, file))).digest('hex').slice(0, 10);
  return `${file}?v=${hash}`;
};
const icon = versioned('assets/app-icon.png');
const stylesheet = versioned('site.css');
const carouselScript = versioned('showcase.mjs');

function pathFor(lang, page) {
  return `${lang === 'nl' ? 'nl/' : ''}${page === 'home' ? '' : `${page}/`}`;
}

function photo(id, lang) {
  const dimensions = photoDimensions[lang]?.[id];
  const file = `${photoRoot}/${lang}/${id}.webp`;
  if (!dimensions || !existsSync(join(root, file))) {
    throw new Error(`Missing ${lang} screenshot for ${id} (${file})`);
  }
  const { width, height } = dimensions;
  return { file, width, height };
}

function photoLink(shot, lang, prefix, eager = false, caption = false) {
  const { file, width, height } = photo(shot.id, lang);
  const title = shot[lang];
  const captionText = shot.caption?.[lang] ?? shot.platform;
  const linkLabel = siteCopy[lang].zoom(title);
  const loading = eager ? 'fetchpriority="high"' : 'loading="lazy"';
  return `<a class="photo-link${caption ? ' photo-link-captioned' : ''}" href="${prefix}${file}" aria-label="${escape(caption ? `${captionText} · ${linkLabel}` : linkLabel)}">
    <img src="${prefix}${file}" width="${width}" height="${height}" alt="${escape(title)}" ${loading} decoding="async">
    ${caption ? `<span>${escape(captionText)}</span>` : ''}
  </a>`;
}

function hero(copy, lang, prefix) {
  const keys = copy.keys;
  const modifiers = `<kbd><span aria-hidden="true">⌃</span><span class="sr-only">${escape(keys.control)}</span></kbd><kbd><span aria-hidden="true">⌥</span><span class="sr-only">${escape(keys.option)}</span></kbd>`;
  return `<section class="shell hero" aria-labelledby="hero-title">
    <div class="hero-copy">
      <p class="platform">${escape(copy.platform)}</p>
      <h1 id="hero-title">${escape(copy.headline[0])}<em>${escape(copy.headline[1])}</em></h1>
      <p class="hero-lead">${escape(copy.lead)}</p>
      <a class="button" href="#screenshots">${escape(copy.showcaseLink)} <span aria-hidden="true">↓</span></a>
    </div>
    <div class="hero-visual">
      <div class="hero-photo">
        ${photoLink({ id: 'platform-mac', [lang]: copy.workspaceAlt }, lang, prefix, true)}
      </div>
      <ul class="shortcut-strip" aria-label="${escape(copy.keyLabel)}">
        <li><span class="keys">${modifiers}<kbd>${escape(keys.space)}</kbd></span><span>${escape(keys.add)}</span></li>
        <li><span class="keys">${modifiers}<kbd>V</kbd></span><span>${escape(keys.view)}</span></li>
      </ul>
    </div>
  </section>`;
}

function carousel(copy, lang, prefix) {
  return `<section class="shell showcase" id="screenshots" aria-labelledby="showcase-title">
    <h2 id="showcase-title">${escape(copy.carouselTitle)}</h2>
    <div class="carousel" data-carousel role="region" aria-label="${escape(copy.carouselLabel)}">
      <div id="showcase-panels" class="carousel-panels">
        ${features.map((feature, index) => {
          const [title, description] = feature[lang];
          const shot = feature.shots[0];
          return `<article class="slide" id="slide-${feature.id}" data-slide${index === 0 ? '' : ' hidden'} aria-labelledby="slide-title-${feature.id}">
            <div class="slide-copy">
              <p class="slide-platform">${escape(shot.platform)}</p>
              <h3 id="slide-title-${feature.id}">${escape(title)}</h3>
              <p>${escape(description)}</p>
            </div>
            <div class="slide-image slide-image-${feature.group}">
              ${photoLink(shot, lang, prefix)}
            </div>
          </article>`;
        }).join('')}
      </div>
      <div class="carousel-controls" data-carousel-controls hidden>
        <button class="carousel-arrow arrow-previous" type="button" data-previous aria-controls="showcase-panels" aria-label="${escape(copy.previous)}"><span aria-hidden="true"></span></button>
        <div class="carousel-dots" role="group" aria-label="${escape(copy.dotsLabel)}">
          ${features.map((feature, index) => `<button type="button" class="carousel-dot" data-dot aria-controls="slide-${feature.id}" aria-label="${escape(copy.slideName(index + 1, features.length, feature[lang][0]))}"${index === 0 ? ' aria-current="true"' : ' tabindex="-1"'}><span aria-hidden="true"></span></button>`).join('')}
        </div>
        <button class="carousel-arrow arrow-next" type="button" data-next aria-controls="showcase-panels" aria-label="${escape(copy.next)}"><span aria-hidden="true"></span></button>
        <p class="sr-only" data-slide-status role="status" aria-atomic="true"></p>
      </div>
    </div>
  </section>`;
}

function featureGrid(copy, lang, prefix) {
  return `<section class="shell feature-section" id="features" aria-labelledby="feature-title">
    <h2 id="feature-title">${escape(copy.gridTitle)}</h2>
    <div class="features">
      ${features.map((feature) => {
        const [title, description] = feature[lang];
        const [cover, ...additional] = feature.shots;
        return `<article class="feature-card group-${feature.group}" id="feature-${feature.id}" aria-labelledby="feature-title-${feature.id}">
          <div class="card-photo">
            ${photoLink(cover, lang, prefix)}
            <span class="photo-platform">${escape(cover.platform)}</span>
          </div>
          <div class="card-copy">
            <p class="card-category">${escape(copy.groups[feature.group])}</p>
            <h3 id="feature-title-${feature.id}">${escape(title)}</h3>
            <p>${escape(description)}</p>
            ${additional.length ? `<ul class="card-extras">${additional.map((shot) => `<li>${photoLink(shot, lang, prefix, false, true)}</li>`).join('')}</ul>` : ''}
          </div>
        </article>`;
      }).join('')}
    </div>
  </section>`;
}

function legalContent(copy) {
  return `<article class="shell legal-page">
    <h1>${escape(copy.title)}</h1>
    <p class="legal-intro">${escape(copy.intro)}</p>
    ${copy.sections.map((section) => `<section class="legal-section">
      <h2>${escape(section.title)}</h2>
      ${section.paragraphs.map((paragraph) => `<p>${escape(paragraph)}</p>`).join('')}
      ${section.links?.length ? `<ul class="legal-links">${section.links.map(({ label, href }) =>
        `<li><a href="${escape(href)}">${escape(label)}</a></li>`).join('')}</ul>` : ''}
    </section>`).join('')}
  </article>`;
}

function html(lang, page) {
  const copy = siteCopy[lang];
  const here = pathFor(lang, page);
  const prefix = '../'.repeat(here.split('/').filter(Boolean).length);
  const otherLang = lang === 'en' ? 'nl' : 'en';
  const isHome = page === 'home';
  const legal = legalCopy[lang][page];
  const content = isHome ? hero(copy, lang, prefix) + carousel(copy, lang, prefix) + featureGrid(copy, lang, prefix) : legalContent(legal);
  const title = isHome ? copy.title : `${legal.title} · Tobi Do`;
  const description = isHome ? copy.description : legal.intro;
  const shareImage = isHome ? photo('platform-mac', lang).file : icon;
  const href = (target, language = lang) => `${prefix}${pathFor(language, target)}` || './';
  const year = new Intl.DateTimeFormat('en', { year: 'numeric', timeZone: 'Europe/Amsterdam' }).format(new Date());
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(title)}</title>
  <meta name="description" content="${escape(description)}">
  <meta name="theme-color" content="#fcf7ed">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:url" content="${origin}${here}">
  <meta property="og:image" content="${origin}${shareImage}">
  <link rel="canonical" href="${origin}${here}">
  <link rel="alternate" hreflang="en" href="${origin}${pathFor('en', page)}">
  <link rel="alternate" hreflang="nl" href="${origin}${pathFor('nl', page)}">
  <link rel="alternate" hreflang="x-default" href="${origin}${pathFor('en', page)}">
  <link rel="icon" type="image/png" href="${prefix}${icon}">
  <link rel="apple-touch-icon" href="${prefix}${icon}">
  <link rel="stylesheet" href="${prefix}${stylesheet}">
  ${isHome ? `<script type="module" src="${prefix}${carouselScript}"></script>` : ''}
</head>
<body>
  <a class="skip" href="#main">${escape(copy.skip)}</a>
  <header class="site-header">
    <div class="shell site-nav">
      <a class="brand" href="${href('home')}"><img src="${prefix}${icon}" width="38" height="38" alt="">Tobi Do</a>
      <nav class="site-links" aria-label="${escape(copy.navigation)}">
        <a href="${href('home')}#screenshots">${escape(copy.screens)}</a>
        <a href="${href('home')}#features">${escape(copy.features)}</a>
      </nav>
      <a class="language" href="${href(page, otherLang)}" hreflang="${otherLang}" lang="${otherLang}" aria-label="${escape(copy.languageLabel)}">${escape(copy.languageName)}</a>
    </div>
  </header>
  <main id="main" tabindex="-1">${content}</main>
  <footer class="site-footer">
    <div class="shell footer-row">
      <a class="brand" href="${href('home')}"><img src="${prefix}${icon}" width="31" height="31" alt="">Tobi Do</a>
      <div><a href="${href('privacy')}"${page === 'privacy' ? ' aria-current="page"' : ''}>${escape(copy.privacy)}</a><a href="${href('support')}"${page === 'support' ? ' aria-current="page"' : ''}>${escape(copy.support)}</a></div>
      <small>© ${year} Sander Voskuilen</small>
    </div>
  </footer>
</body>
</html>
`;
}

for (const lang of languages) {
  for (const page of pages) {
    const file = join(root, pathFor(lang, page), 'index.html');
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, html(lang, page).replace(/[ \t]+$/gm, ''));
  }
}
