import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { siteCopy } from '../site-copy.mjs';
import { legalCopy } from '../legal-copy.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const origin = 'https://sandervkn-git.github.io/tobido/';
const captureBuild = 186;
const demoRevision = 'first-run-186';
const iconPath = 'assets/app-icon.png?v=186';
const paths = ['home', 'privacy', 'support'];
const escape = (value) => String(value).replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[c]));

function pathFor(lang, page) {
  return `${lang === 'nl' ? 'nl/' : ''}${page === 'home' ? '' : `${page}/`}`;
}

function assetName(source, lang) {
  const localized = `${source}-nl.webp`;
  const file = lang === 'nl' && existsSync(join(root, 'assets', localized)) ? localized : `${source}.webp`;
  return `${file}?v=${captureBuild}`;
}

function screenshot(source, lang, prefix, alt, width, height, attributes = 'loading="lazy" decoding="async"') {
  return `<img src="${prefix}assets/${assetName(source, lang)}" alt="${escape(alt)}" width="${width}" height="${height}" ${attributes}>`;
}

function linkedScreenshot(source, lang, prefix, alt, width, height) {
  return `<a class="shot-link" href="${prefix}assets/${assetName(source, lang)}">${screenshot(source, lang, prefix, alt, width, height)}</a>`;
}

function home(copy, lang, prefix) {
  return `
    <section class="hero shell" aria-labelledby="hero-title">
      <div class="hero-copy">
        <p class="platform"><span></span>${escape(copy.platform)}</p>
        <h1 id="hero-title">${escape(copy.headline[0])}<br><em>${escape(copy.headline[1])}</em></h1>
        <p class="hero-lead">${escape(copy.lead)}</p>
        <div class="hero-actions"><a class="button button-primary" href="#demo">${escape(copy.cta)}</a><a class="button button-outline" href="#screenshots">${escape(copy.screenshots)}</a></div>
      </div>
      <figure class="hero-preview">
        <div class="hero-image">${screenshot('mac-workspace', lang, prefix, copy.workspace, 1280, 800, 'fetchpriority="high" decoding="async"')}</div>
        <figcaption class="hero-keys" aria-label="${escape(copy.keyLegend)}">
          <span><kbd>⌃</kbd><kbd>⌥</kbd><kbd class="key-space">${lang === 'nl' ? 'Spatie' : 'Space'}</kbd><b>${escape(copy.keyAdd)}</b></span>
          <span><kbd>⌃</kbd><kbd>⌥</kbd><kbd>V</kbd><b>${escape(copy.keyView)}</b></span>
        </figcaption>
      </figure>
    </section>
    <section class="demo-section" id="demo" tabindex="-1" aria-labelledby="demo-title">
      <div class="shell">
        <div class="section-intro">
          <h2 id="demo-title">${escape(copy.demoHeading)}</h2>
          <p>${escape(copy.demoLead)}</p>
        </div>
        <div class="demo-shell" id="tobi-demo"></div>
        <noscript><p>${lang === 'nl' ? 'Schakel JavaScript in om de demo te gebruiken.' : 'Turn on JavaScript to use the demo.'}</p></noscript>
      </div>
    </section>
    <section class="shell feature-section" id="features" aria-labelledby="feature-title">
      <h2 id="feature-title">${escape(copy.featureHeading)}</h2>
      <div class="feature-list">
        ${copy.featureGroups.map(([label, heading, body]) => `<article class="feature-row">
          <span class="feature-category"><i class="feature-mark"></i>${escape(label)}</span>
          <h3>${escape(heading)}</h3><p>${escape(body)}</p>
        </article>`).join('')}
      </div>
    </section>
    <section class="screens-section" id="screenshots" aria-labelledby="screens-title">
      <div class="shell">
        <div class="section-intro">
          <h2 id="screens-title">${escape(copy.shotHeading)}</h2>
          <p>${escape(copy.shotLead)}</p>
        </div>
        <div class="screens-grid">
        ${copy.shots.map(([platform, caption, alt, asset, width, height], index) => `<figure class="shot shot-${index}">
          <div class="shot-image">
            ${index === 2 ? linkedScreenshot('iphone-tasks', lang, prefix, copy.phoneList, 1206, 2622) : ''}
            ${linkedScreenshot(asset, lang, prefix, alt, width, height)}
          </div><figcaption><b>${escape(platform)}</b><span>${escape(caption)}</span></figcaption>
        </figure>`).join('')}
        </div>
      </div>
    </section>
    <section class="shell cloud-section" aria-labelledby="cloud-title">
      <div class="cloud-art" aria-hidden="true"><div class="cloud-ring"></div><img src="${prefix}${iconPath}" width="100" height="100" alt="" loading="lazy"></div>
      <div><h2 id="cloud-title">${escape(copy.cloudHeading)}</h2><p>${escape(copy.cloudLead)}</p>
      <a class="text-link" href="privacy/">${escape(copy.policyLink)}</a></div>
    </section>`;
}

function legal(lang, page) {
  const copy = legalCopy[lang][page];
  return `
    <article class="shell legal-page">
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
  const content = page === 'home' ? home(copy, lang, prefix) : legal(lang, page);
  const title = page === 'home' ? copy.title : `${legalCopy[lang][page].title} · Tobi Do`;
  const href = (target, language = lang) => `${prefix}${pathFor(language, target)}` || './';
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(title)}</title>
  <meta name="description" content="${escape(page === 'home' ? copy.description : copy.pageDescription)}">
  <meta name="theme-color" content="#f5f3ed">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(page === 'home' ? copy.description : copy.pageDescription)}">
  <meta property="og:url" content="${origin}${here}">
  <meta property="og:image" content="${origin}${page === 'home' ? `assets/${assetName('mac-workspace', lang)}` : iconPath}">
  <link rel="canonical" href="${origin}${here}">
  <link rel="alternate" hreflang="en" href="${origin}${pathFor('en', page)}">
  <link rel="alternate" hreflang="nl" href="${origin}${pathFor('nl', page)}">
  <link rel="alternate" hreflang="x-default" href="${origin}${pathFor('en', page)}">
  <link rel="icon" type="image/png" href="${prefix}${iconPath}">
  <link rel="apple-touch-icon" href="${prefix}${iconPath}">
  <link rel="stylesheet" href="${prefix}site.css?v=186">
  ${page === 'home' ? `<link rel="stylesheet" href="${prefix}demo.css?v=${demoRevision}">
  <link rel="stylesheet" href="${prefix}demo-onboarding.css?v=${demoRevision}">
  <script type="module" src="${prefix}demo.mjs?v=${demoRevision}"></script>` : ''}
</head>
<body${page === 'home' ? '' : ' class="inner-page"'}>
  <a class="skip" href="#main">${escape(copy.skip)}</a>
  <header class="site-header">
    <div class="shell site-nav">
      <a class="brand" href="${href('home')}"><img src="${prefix}${iconPath}" width="31" height="31" alt="">Tobi Do</a>
      <nav class="site-links" aria-label="${lang === 'nl' ? 'Hoofdnavigatie' : 'Main navigation'}">
        <a href="${href('home')}#features">${escape(copy.features)}</a>
        <a href="${href('home')}#screenshots">${escape(copy.devices)}</a>
        <a href="${href('home')}#demo">${escape(copy.demo)}</a>
      </nav>
      <a class="language" href="${href(page, otherLang)}" hreflang="${otherLang}" lang="${otherLang}" aria-label="${escape(copy.languageLabel)}">${escape(copy.languageName)}</a>
    </div>
  </header>
  <main id="main">${content}</main>
  <footer class="site-footer">
    <div class="shell footer-row">
      <a class="brand" href="${href('home')}"><img src="${prefix}${iconPath}" width="27" height="27" alt="">Tobi Do</a>
      <div><a href="${href('privacy')}">${escape(copy.privacy)}</a><a href="${href('support')}">${escape(copy.support)}</a></div>
      <small>© ${new Intl.DateTimeFormat('en', { year: 'numeric', timeZone: 'Europe/Amsterdam' }).format(new Date())} Sander Voskuilen</small>
    </div>
  </footer>
</body>
</html>
`;
}

for (const lang of ['en', 'nl']) {
  for (const page of paths) {
    const file = join(root, pathFor(lang, page), 'index.html');
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, html(lang, page).replace(/[ \t]+$/gm, ''));
  }
}
