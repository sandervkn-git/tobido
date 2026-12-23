import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { email } from '../legal-copy.mjs';
import { features } from '../catalog.mjs';

const root = new URL('../', import.meta.url);
const live = new URL('https://sandervkn-git.github.io/tobido/');
const file = url => readFileSync(url, 'utf8');
for (const lang of ['en', 'nl']) {
  for (const route of ['', 'privacy/', 'support/']) {
    const path = (lang === 'nl' ? 'nl/' : '') + route;
    const directory = new URL(path, root);
    const html = file(new URL('index.html', directory));
    assert.ok(html.includes('<html lang="' + lang + '">'));
    assert.ok(html.includes('rel="canonical" href="' + new URL(path,live).href + '"'));
    assert.equal(html.match(/<h1\b/g)?.length, 1);
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
    assert.equal(ids.length, new Set(ids).size);
    for (const [,ref] of html.matchAll(/(?:href|src|srcset)="([^"]+)"/g)) {
      if (/^(https:|mailto:)/.test(ref)) continue;
      const to = new URL(ref,directory);
      assert.ok(to.pathname.startsWith(root.pathname), ref);
      const target = to.pathname.endsWith('/') ? new URL('index.html',to) : to;
      const data = readFileSync(target);
      assert.ok(data.length, fileURLToPath(target));
      if (to.hash) assert.ok(data.toString().includes('id="' + to.hash.slice(1) + '"'), ref);
    }
    if (route) assert.ok(html.includes('mailto:' + email));
    else for (const item of features) assert.ok(ids.includes('feature-' + item.id));
    if (route === 'privacy/') assert.ok(ids.includes('choices'));
    console.log('Verified', new URL(path,live).href);
  }
}
