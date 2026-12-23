# Quadbook website

The official website of **Quadbook** (方格本), a free study notebook for iPhone and iPad, with a Mac app on the way:
<https://quadbook.app/> (the old address <https://horace-maxwell.github.io/quadbook-site/> redirects there)

- `/` the product page
- `/privacy/` the privacy policy, linked from the app and from the App Store
- `/support/` help and contact, linked from the app and from the App Store

Those two addresses are written into the app and into App Store Connect. Never move them.

## Content

Text lives in `messages/en/*.json`: `home.json` is the product page, `faq.json` its questions. The
privacy and support pages (`content/en/*.md`), the pictures in `public/assets/{phone,wide,detail}` and
the icon are written by `scripts/site.py` in the app's repository. Do not edit them here by hand.

**What is on sale decides what the page says.** A text that depends on the Mac app has two versions,
`{ "mac": …, "soon": … }`. On the day the Mac app goes on sale, set `MAC_ON_SALE` in
`src/lib/config/site.ts` to `true`: the texts and the data for search engines follow. Pictures in
`public/assets/home` show the version people can download, never a newer one.

Ratings are never filled in by hand. Each build looks the app up on the App Store
(`src/lib/app/store.ts`); the Deploy workflow also runs every 3 hours. The App Store button is plain
text: Apple's rules allow only its official badge.

## Design

"Night desk": blue-black by night, white by day, one highlighter yellow. Colours are in
`src/app/globals.css`, the page's look in `src/app/night-desk.css`, its parts in
`src/components/home`. The fonts are served from here (`src/fonts`), not from anyone else.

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
used under the MIT License; its licence is kept in [LICENSE](LICENSE). The fonts Newsreader and
Hanken Grotesk are under the SIL Open Font License, kept beside them in `src/fonts`.

The name Quadbook and 方格本, the app icon, the screenshots and all text on the site are
© 2026 Horace Dong. All rights reserved. They are not covered by the MIT License.

Apple, iPhone, iPad, Mac, Apple Pencil and App Store are trademarks of Apple Inc.
