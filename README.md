# Quadbook website

The official website of **Quadbook** (方格本), a free study notebook for iPhone, iPad and Mac:
<https://horace-maxwell.github.io/quadbook-site/>

- `/` the product page
- `/privacy/` the privacy policy, linked from the app and from the App Store
- `/support/` help and contact, linked from the app and from the App Store

Those two addresses are written into the app and into App Store Connect. Never move them.

## Content

Text lives in `messages/en/*.json`. The privacy and support pages (`content/en/*.md`), the
screenshots and the icon are written by `scripts/site.py` in the app's repository, from the same
text the app shows in Settings › About. Do not edit them here by hand.

Ratings and reviews are never filled in by hand. Once the app is live on the App Store, set
`storeLinks.apple` to `SITE.appStoreUrl` and `STORE.fetchRealData` to `true` in
`src/lib/config/site.ts`.

## Build

Requires Node.js 24+ and pnpm 12.

```bash
pnpm install
NEXT_PUBLIC_BASE_PATH=/quadbook-site pnpm build    # static site in out/
pnpm typecheck
pnpm exec biome ci .
```

Every push to `main` is checked, built and published to GitHub Pages by `.github/workflows/deploy.yml`.

## Copyright and licences

The website's code is based on [app-landing](https://github.com/bohd4nx/app-landing) by Bohdan,
used under the MIT License; its licence is kept in [LICENSE](LICENSE).

The name Quadbook and 方格本, the app icon, the screenshots and all text on the site are
© 2026 Hongxu Dong. All rights reserved. They are not covered by the MIT License.

Apple, iPhone, iPad, Mac, Apple Pencil and App Store are trademarks of Apple Inc.
