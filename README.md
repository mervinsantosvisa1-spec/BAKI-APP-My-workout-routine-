# Baki App — Finished Edition (v11)

An installable, phone-friendly workout tracker matching the dark, black-and-red three-screen design you chose. **This is working app code, not a screenshot.** It runs with no accounts, login, API keys, external images or subscriptions.

## Features

- **Home:** Seven cards, Monday through Sunday, with muscle thumbnail, count and a red per-day completion bar.
- **Workout:** Tap any day. Monday/Wednesday/Friday/Sunday have 14 anterior exercises; Tuesday/Thursday/Saturday have 10 posterior exercises. Every exercise is 3 sets × 10 reps by default, following your specified routines.
- **Details:** Exercise photo-style picture, highlighted target-muscle anatomy artwork, main/secondary muscles and movement notes.
- **Safety from accidental taps:** Marking **or unmarking** an exercise always requires a confirmation.
- **History:** Saved by calendar date on the same device; progress bars reset for each new date/week, but history remains.
- **Progress:** Week, month and year overviews; completion breakdown by muscle group.
- **Settings:** Edit, add or remove exercises; export and import a JSON workout backup.
- **Offline-ready:** Every exercise image, anatomy diagram, Baki-inspired icon, and app file ships in this ZIP and is pre-cached by the service worker. Images do not depend on external internet image hosting.

**Images:** The exercise scenes are AI-generated photo-style illustrations adapted from the sample design, not authenticated photographs of exercise technique. Muscle diagrams are illustrative, not medical scans. Some pictures depict approximate rather than exact equipment. Check your gym's equipment labels or a trainer for correct form.

**Machine naming:** A normal Smith machine does not perform a conventional chest fly, seated leg extension or lying leg curl. The exercise descriptions flag this and suggest the corresponding dedicated machines. No exercise or equipment name was silently substituted.

**Training frequency:** Your chosen schedule is seven days a week; consider recovery and adjust intensity as needed.

## Publish or update your existing GitHub Pages website

1. On your computer, **extract the ZIP**. Do not upload the ZIP itself.
2. Open your existing public GitHub repository **`Baki-app`**, branch `main`.
3. Choose **Add file → Upload files**. Drag the **contents** of the extracted folder, including the full `assets/` folder, not the parent folder. The resulting repository root must contain `index.html`, `app.css`, `app-data.js`, `app.js`, `sw.js`, `manifest.webmanifest`, the three PNG icons and `assets/`.
4. **Commit changes** to `main`. Files with the same name will be updated; do not remove your GitHub Pages configuration.
5. In **Settings → Pages**, check `Deploy from a branch` → `main` → `/(root)`.
6. Open `https://mervinsantosvisa1-spec.github.io/Baki-app/` in iPhone Safari. Use **Share → Add to Home Screen** to install.
7. If an older version stays visible, open the website in Safari and refresh, then fully close and reopen the installed app. An already open iPhone home-screen app can keep the old version until reloaded.

**Your checkmarks/history live in the device's browser storage, not in GitHub.** They are intended to survive publishing updates at the same exact URL. Before updating, use **Settings → Export backup** in your old app, and don't erase Safari's site data.

## Contents

- `index.html` — Home / day / exercise / progress / history / settings views
- `app.css` — responsive black-and-red design
- `app-data.js` — all 24 default anterior/posterior exercises
- `app.js` — confirmation, dated history, progress, editing, backups
- `assets/*.jpg` — offline workout pictures, anatomy and headers
- `sw.js` — offline caching and updated-site handling
- `manifest.webmanifest`, `icon-*.png` — iPhone/Android home-screen assets
