# Quadbook website

The official website of **Quadbook** (方格本), a free study notebook for iPhone, iPad and Mac:
<https://quadbook.app/> (the old address <https://horace-maxwell.github.io/quadbook-site/> redirects there)

- `/` the product page
- `/privacy/` the privacy policy, linked from the app and from the App Store
- `/support/` help and contact, linked from the app and from the App Store

Those two addresses are written into the app and into App Store Connect. Never move them.

## Content

Text lives in `messages/en/*.json`. The privacy and support pages (`content/en/*.md`), the
screenshots and the icon are written by `scripts/site.py` in the app's repository, from the same
text the app shows in Settings › About. Do not edit them here by hand.

Ratings are never filled in by hand. Each build looks the app up on the App Store
(`src/lib/app/store.ts`); the Deploy workflow also runs every 3 hours. While the app is not
live the page says "Coming soon"; once it is, the App Store button, version and real ratings
appear by themselves. The button is plain text: Apple's rules allow only its official badge.

## Build

Requires Node.js 24+ and pnpm 12.

```bash
pnpm install
pnpm build    # static site in out/
pnpm typecheck
pnpm exec biome ci .
```

Every push to `main` is checked, built and published to GitHub Pages by `.github/workflows/deploy.yml`.

## Copyright and licences

The website's code is based on [app-landing](https://github.com/bohd4nx/app-landing) by Bohdan,
used under the MIT License; its licence is kept in [LICENSE](LICENSE).

The name Quadbook and 方格本, the app icon, the screenshots and all text on the site are
© 2026 Horace Dong. All rights reserved. They are not covered by the MIT License.

Apple, iPhone, iPad, Mac, Apple Pencil and App Store are trademarks of Apple Inc.
