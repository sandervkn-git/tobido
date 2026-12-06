# Tobi Do website

[Live site](https://sandervkn-git.github.io/tobido/) · [Nederlandse versie](https://sandervkn-git.github.io/tobido/nl/)

GitHub Pages publishes the root of `main`. The English and Dutch HTML pages are generated from `site-copy.mjs` and `legal-copy.mjs`. The demo runs in the browser with example data held in page memory.

After editing page copy or replacing screenshots, run `node scripts/build.mjs` and commit the regenerated pages with the source changes. Preview the checkout with a static HTTP server. The site uses relative asset links so the same files work under the GitHub Pages project path.
