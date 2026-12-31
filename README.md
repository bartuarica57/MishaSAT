# Misha SAT

[![Web](https://github.com/bartuarica57/MishaSAT/actions/workflows/pages.yml/badge.svg)](https://github.com/bartuarica57/MishaSAT/actions/workflows/pages.yml) [![License: MIT](https://img.shields.io/badge/license-MIT-7c3aed.svg)](LICENSE) [![Stars](https://img.shields.io/github/stars/bartuarica57/MishaSAT?color=7c3aed)](https://github.com/bartuarica57/MishaSAT/stargazers)

<img src="docs/img/banner.png" alt="Misha SAT screenshots" width="100%">

A free app for studying for the digital SAT. It runs in a browser and as an Android app, works offline, and has no accounts, ads or tracking.

You tell it which university and score you are aiming for, and it builds a study path around that. Two characters keep you company while you work: Misha, a strict Russian bear who coaches you, and Pamuk, a Van cat from Turkey who handles the Desmos lessons and test-taking tricks. They also tease you about your streak when you skip a day.

<!-- latest:start -->
**Latest release: [v0.9.4](https://github.com/bartuarica57/MishaSAT/releases/tag/v0.9.4)** (2026-12-31)

- Winter theme (New Year and Orthodox Christmas), on from 1 December to 14 January, can be switched off in settings
- Universities: Johns Hopkins, Northwestern, Vanderbilt, Rice, USC, Notre Dame
- More questions: new Text Structure, Tone, Cross-Text, Vocabulary and Concision questions, and a larger question bank
- Keyboard: A–D keys pick an answer; up/down arrows move between choices in lessons
- Math is shown like real math. Fractions are stacked (numerator over denominator), exponents are real superscripts, square roots get a bar, and `×` `÷` `−` `≤` `≥` `π` replace `*`, `/`, `-`, `<=`, `>=`, `pi`. Applies to questions, answer choices, explanations, worked examples and the mock test review. Plain text like “and/or” or “km/h” is left alone. Desmos lessons now show both what to type and how it looks on screen

Full list: [CHANGELOG.md](CHANGELOG.md)
<!-- latest:end -->

**Try it:** https://bartuarica57.github.io/MishaSAT/
**Android:** [download the APK](https://github.com/bartuarica57/MishaSAT/releases/download/apk-latest/Misha-SAT.apk) (rebuilt on every push; Android may ask to allow installs from unknown sources).

<table>
<tr>
<td><img src="docs/img/home.png" alt="Study path" width="200"></td>
<td><img src="docs/img/lesson.png" alt="A lesson" width="200"></td>
<td><img src="docs/img/tactics.png" alt="Desmos lessons" width="200"></td>
<td><img src="docs/img/target.png" alt="Goal screen" width="200"></td>
</tr>
</table>

## What it does

There are 39 skills in four stages, Math and Reading & Writing mixed according to your target. Each skill has a short lesson, then practice. You can only move on after answering enough questions correctly, and topics you keep missing get a repair unit added to your path. A diagnostic test at the start skips what you already know. Later there are timed mock tests that follow the real two-module format and are solved on a computer, as on the real exam (your phone can follow along as a companion), a mistake book, a word book (tap any English word), and private lessons where Misha solves an example step by step.

The Tactics tab has nine Desmos lessons and a list of test-taking tactics. Everything is stored on your device.

## Status

Turkish and English are complete. Russian has the menus, the mascot lines and about a tenth of the lessons so far, so some explanations still show up in Turkish. Translation is the biggest open job, see [CONTRIBUTING.md](CONTRIBUTING.md).

The questions are original, not real SAT questions, and a few are probably wrong. Score estimates are rough guides, not predictions. If you find a bad question, please open an issue. This project is not affiliated with College Board. SAT is their trademark, and Desmos belongs to Desmos Studio.

## For teachers

A plan link, a progress report you can send, challenge links and a calendar export: see [docs/for-teachers.md](docs/for-teachers.md).

## Run it locally

```bash
npm ci
npm test            # plays every lesson, checks the question bank and the translations
npx serve .         # any static server works; opening index.html directly will not register the service worker
```

## How it is built

No framework and no build step for the web version: plain JavaScript files loaded in order by `index.html`, state kept in one object in `localStorage`. Questions come from hand-written banks plus small template generators in `data/`. The Android app is the same files wrapped with Capacitor. There is a longer (Turkish) walkthrough in [docs/DEVELOPER.tr.md](docs/DEVELOPER.tr.md) and publishing notes in [docs/YAYIN.md](docs/YAYIN.md).

## Roadmap

Finish the Russian translation, an offline Russian word list, spaced repetition for the mistake book, an iOS build. The list of starter tasks is in [docs/good-first-issues.md](docs/good-first-issues.md).

## Help wanted

Translating Russian, finding wrong questions, adding university profiles, writing more Desmos lessons, and an iOS build (needs a Mac). Small pull requests are easiest to review.

## Thanks

<a href="https://github.com/bartuarica57/MishaSAT/graphs/contributors"><img src="https://contrib.rocks/image?repo=bartuarica57/MishaSAT" alt="Contributors"></a>

[![Star history](https://api.star-history.com/svg?repos=bartuarica57/MishaSAT&type=Date)](https://star-history.com/#bartuarica57/MishaSAT&Date)

## License

MIT. See [LICENSE](LICENSE) and [docs/PRIVACY.md](docs/PRIVACY.md).

Türkçe: [README.tr.md](README.tr.md)
