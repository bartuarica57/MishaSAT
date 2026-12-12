# Starter tasks

Copy any of these into a GitHub issue with the `good first issue` label.

1. **Proofread the Russian menus.** Read `data/i18n.js` (third column of each row) and fix anything unnatural. No code needed.
2. **Translate university profiles.** `data/unis.js` has short Turkish descriptions per university. Run `node tools/translate.js todo en 60` and fill them in English.
3. **Add a university.** Rice, Vanderbilt, Johns Hopkins, Northwestern, Emory are missing. One object in `data/unis.js` with a target score and a Math/Reading mix.
4. **More keyboard shortcuts.** 1-4 and Enter already work in questions; add A-D and arrow keys. Touches `js/flow.js` only.
5. **Accessibility pass.** Add missing `aria-label`s, check colour contrast of the purple buttons, make sure everything works with Tab.
6. **Spot wrong questions.** Play one skill you know well and open an issue for anything wrong (use the in-app report button).
7. **New Desmos lesson.** One object in `data/tactics.js`, for example "tables and lists" or "restricting a domain".
8. **Test the Android build on your phone** and report what breaks (device, Android version, what happened).
