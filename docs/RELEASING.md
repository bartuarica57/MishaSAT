# Releasing

Every release follows the same few steps, and most of them are scripted.

1. While you work, add what changed under **Unreleased** in `CHANGELOG.md` (Added, Changed, Fixed).
2. When you are ready to ship, run `npm run release -- 0.9.2` (use the real version). It moves the Unreleased notes under the new version, bumps `package.json`, the in-app version, the service worker cache, and refreshes the "Latest release" block in both READMEs. Add `--dry` first to preview.
3. Check the result, then run the commands the script prints:
   ```bash
   npm test
   git add -A
   git commit -m "Release v0.9.2"
   git tag v0.9.2
   git push && git push origin v0.9.2
   ```
4. The tag starts the **Android APK** workflow. It builds the APK, creates the GitHub release with notes taken from `CHANGELOG.md`, and attaches `Misha-SAT.apk`. The web app updates on every push to `main`.
5. Optional: translate the "What's new" bullets the script added to `WHATSNEW` in `js/about.js` (`data/i18n.js` holds the Turkish, English and Russian rows).

The version number is always your decision: the script only takes the number you give it.
