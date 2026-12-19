# Changelog

All notable changes are documented here, newest first. The format follows [Keep a Changelog](https://keepachangelog.com/). Release notes on GitHub are generated from these sections.

## Unreleased

### Added
- **Solve the mock test on your phone:** start a mock test on the computer, scan the QR code (or type the 6-character code) and answer on the phone. The computer scores it and keeps your progress; the live status shows on the computer and the full result (score, modules, weak topics, missed questions) opens on the phone, which can also save it to its own progress. Direct device-to-device connection (PeerJS/WebRTC); reconnects automatically if the connection drops, the timer keeps running on the phone
- **Automatic updates in the Android app:** new web content (questions, screens, fixes) is downloaded in the background from GitHub Pages and applied with one tap, no new APK needed. A new APK is only needed when native plugins change, and the app tells you. Can be switched off in Settings
- English translation is now complete: all 2,847 lesson and explanation strings
- **Built-in calculator and grapher (Desmos style, works offline):** a "Calculator" button on every Math question and in the Tactics tab. Type `1234*5678`, `y=x^2-4`, `3x+y=13`, `(x-3)^2+(y+2)^2=25` or a point `(2,5)`; it shows results, draws graphs, and lists roots, vertices and intersections. Pan, zoom, copy rows, link to the real Desmos
- **Desmos tips everywhere:** every Math skill lesson has a "With Desmos" tip with ready-made rows, and wrong answers (or questions with big numbers) show the matching tip in the feedback
- New Desmos lesson "Calculating with big numbers"; "Calculator Pro" badge for using the calculator 10 times
- **Challenge a friend:** any generated question can be shared as a link; whoever opens it gets that exact question, even without an account
- **Teacher plan link:** share your target university, score, exam date, focus and daily goal as one link (no name or progress inside); the app asks before applying it to an existing profile
- **Progress report:** send streak, lessons, XP, estimated score and weak topics as text
- **Calendar export (.ics):** a daily study event at your preferred time, until the exam date
- **Share as image:** streak and daily question results as a picture for stories
- **Shortcuts:** the installed web app offers "Daily question" and "Tactics" on long press
- **Check for updates** button in the Android app (it only contacts GitHub when you tap it)
- Eight new easy Reading & Writing questions (sentence boundaries, text structure, rhetorical synthesis, cross-text)
- Optional browser smoke test (Playwright) that runs on pull requests and on demand
- Release tooling: `npm run release -- X.Y.Z` prepares versions and notes, GitHub release notes come from this file

### Changed
- Translation packs load per language (`data/i18n_content.<lang>.js`) instead of one large file
- English translation grew from 587 to 1,254 strings (answer explanations, tactics, Misha and Pamuk lines)
- Distribution is the web app and the APK on GitHub Releases; Google Play is not planned

## 0.9.1

### Added
- Android app (Capacitor) with local notifications; one-click APK download from the web app, rebuilt on every push to `main`
- Deeper personalisation: current score, score journey card, preferred study time, a motivation line the characters use
- Daily question (the same for everyone, shareable result), weekly summary card, streak milestone sharing
- About card in Settings: share, star, report a bug, help translate; wrong-question reports as pre-filled GitHub issues
- Feedback question after the third lesson, "What's new" card after updates, privacy and license links
- PWA icons and screenshots, QR code on desktop, home-screen hint on iPhone, link preview image
- Optional anonymous visit counter (off by default), reduced-motion and focus styles
- Repo automation: label sync, welcome comment, starter issues, pull request CI, issue and PR templates

### Changed
- Removed all online translation: the app is fully offline
- English translation workflow without any API (`tools/translate.js`)

## 0.5 to 0.8
- Personalisation (target score, exam date, universities), purple theme, new Misha
- Pamuk the cat, Desmos lessons and tactics, context-aware jokes
- Turkish, English and Russian menus
