# Contributing

Thanks for looking. Small, focused pull requests are the easiest to review. Run `npm test` before you push; it plays every lesson, checks the question bank and validates the translation files.

## Setup

```bash
npm ci
npx serve .
```

Node 24 or newer is needed for the Android tooling (Capacitor 9). The web app itself needs nothing but a static server.

## Translating

Turkish is the source language. The menus live in `data/i18n.js` as `[turkish, english, russian]` rows. Everything else (explanations, lessons, badges, jokes) is translated in chunks:

```bash
node tools/translate.js                 # progress per language
node tools/translate.js todo en 150     # next 150 untranslated strings -> tools/i18n-cache/en.todo.json
# fill in the empty values; keep placeholders like {n}, {uni}, {0}, {=c-b} exactly as they are
node tools/translate.js build           # validates placeholders and writes data/i18n_content.js
```

Jokes should stay funny rather than literal. Misha is a strict, dry Russian bear, Pamuk is warm and teases him about tea. If you speak Russian, a read-through of the existing Russian menus is also welcome.

## Other ways to help

- **Wrong question:** open an issue with the question text and what you think the right answer is.
- **New university profile:** add an entry in `data/unis.js` (target score, Math/Reading mix, a few lines of text).
- **New question template:** see the comment at the top of `data/tpl.js`, add it to the right `tpl_*.js` file and run `node tools/audit.js`.
- **New Desmos lesson or tactic:** one object in `data/tactics.js`.

## Style

No frameworks and no build step for the web app, please. Keep files plain JavaScript, keep the UI text in Turkish in the code (the translation layer handles the rest), and avoid new network calls: the app works fully offline and I would like to keep it that way.
