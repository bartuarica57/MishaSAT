# Changelog

All notable changes are documented here, newest first. The format follows [Keep a Changelog](https://keepachangelog.com/). Release notes on GitHub are generated from these sections.

## Unreleased

## 0.9.5 (2026-12-31)

### Changed
- Misha and Pamuk redrawn as Christmas pixel art with 12 expressions
- Flat pixel-style interface

### Fixed
- Typed-answer questions no longer scroll sideways on phones, and the winter greeting follows the selected language
- New app icon with the pixel art Misha
- The screen no longer flashes after tapping a button or checkbox

## 0.9.4 (2026-12-31)

### Added
- Winter theme (New Year and Orthodox Christmas), on from 1 December to 14 January, can be switched off in settings
- Universities: Johns Hopkins, Northwestern, Vanderbilt, Rice, USC, Notre Dame
- More questions: new Text Structure, Tone, Cross-Text, Vocabulary and Concision questions, and a larger question bank
- Keyboard: A–D keys pick an answer; up/down arrows move between choices in lessons

### Changed
- **Math is shown like real math.** Fractions are stacked (numerator over denominator), exponents are real superscripts, square roots get a bar, and `×` `÷` `−` `≤` `≥` `π` replace `*`, `/`, `-`, `<=`, `>=`, `pi`. Applies to questions, answer choices, explanations, worked examples and the mock test review. Plain text like “and/or” or “km/h” is left alone. Desmos lessons now show both what to type and how it looks on screen

## 0.9.3 (2026-12-20)

### Added
- **New mascots:** Misha and Pamuk redrawn with gradients, outlines and a consistent style guide. 16 expressions for Misha and 11 for Pamuk (new: smug, cheer, sweat, surprised, sleepy, worried), eye blink animation, and rank accessories for Misha (gold badge, scarf stripes, medal, sparkles). Preview page: `docs/maskotlar.html` (`node tools/gallery.js`)
- **Mascot lines rewritten:** the jokes are gone. Misha now teases (about behavior and results, never about the person) and Pamuk makes gentle references to student life, SAT culture and apps. Written in Turkish, English and Russian, with a university-specific line for each of the nine featured universities
- **Transfer progress by QR:** Settings > “Transfer to another device”. Scan the QR (or type the code), send, confirm on the other device. The old progress is kept and can be restored
- **Exam tools on the phone:** previous/next, flag for review, eliminate an answer choice, and a review screen with a question grid before submitting a module
- **Reading settings:** text size (normal, large, extra large) and an “easier reading” mode with wider spacing and a more legible font
- **After a mock test:** a collapsible review of every missed question with your answer, the correct answer and the explanation, plus a score curve over your last mock tests (with your target line)
- **Exam day checklist** in the Goal tab, and keyboard shortcuts during a mock test on the computer (1-4 to answer, arrows to move, F to flag)
- Home screen: a big “Continue” button for the current lesson; wider layout on desktop
- Russian translation started: 260 lesson and tip strings (9%)
- **Mock tests are solved on a computer, like the real digital SAT.** Full exam tools: previous/next, flag a question, eliminate answer choices, a review screen with a question grid, per-module timer. On phones the mock test is not available; the app explains why and lets you send the link to your computer. Your phone can be a companion: scan the QR on the computer to see live progress (module, question, time left) and receive the result when it ends, with an option to save it to the phone's own progress. Direct device-to-device connection (PeerJS/WebRTC), reconnects automatically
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
