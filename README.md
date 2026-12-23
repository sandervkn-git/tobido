# Tobi Do website

GitHub Pages publishes the root of `main` at https://sandervkn-git.github.io/tobido/. These public routes are also used from Tobi Do settings. Preserve the paths when updating the site.

| App Store Connect field | English | Nederlands |
| --- | --- | --- |
| Marketing URL | https://sandervkn-git.github.io/tobido/ | https://sandervkn-git.github.io/tobido/nl/ |
| Support URL | https://sandervkn-git.github.io/tobido/support/ | https://sandervkn-git.github.io/tobido/nl/support/ |
| Privacy Policy URL | https://sandervkn-git.github.io/tobido/privacy/ | https://sandervkn-git.github.io/tobido/nl/privacy/ |
| User Privacy Choices URL (optional) | https://sandervkn-git.github.io/tobido/privacy/#choices | https://sandervkn-git.github.io/tobido/nl/privacy/#choices |

Edit `site-copy.mjs`, `catalog.mjs` and `legal-copy.mjs`. Run `node scripts/build.mjs` and `node scripts/check.mjs` from the repository root and commit all six generated pages with the source files. No package installation is required. Preview over HTTP under the project prefix. Check both languages, mobile navigation, keyboard controls, dark mode and links with JavaScript disabled.

The gallery uses localized native screenshots with demo data. For replacements, update the matching WebP files and dimensions in `assets/screenshots/`. The icon variants are the light and dark SetupFox exports from build 222. The illustrations are the Day and Night mountain scenes from the app. No external fonts or tracking scripts are used.

When data handling or the support address changes, review both languages against the [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/#privacy), [version information](https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information/) and [App Privacy fields](https://developer.apple.com/help/app-store-connect/reference/app-information/app-privacy/).
