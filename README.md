# Tobi Do website

[Live site](https://sandervkn-git.github.io/tobido/) · [Nederlandse versie](https://sandervkn-git.github.io/tobido/nl/)

GitHub Pages publishes the root of `main`. Both homepages share the feature catalog in `site-copy.mjs`. Its screenshot IDs refer to localized WebP files in `assets/screenshots/en/` and `assets/screenshots/nl/`. Keep their width and height in `assets/screenshots/dimensions.json` in sync when replacing an image. Use captures of the native app with sample tasks and participants.

Run `node scripts/build.mjs` after editing copy or images and commit all six regenerated HTML pages with the source changes. The privacy and support copy lives in `legal-copy.mjs`. Preview the checkout with a static HTTP server. The pages use relative links so the same files work under the GitHub Pages project path.
