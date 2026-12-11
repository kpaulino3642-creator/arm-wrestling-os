ARM WRESTLING OS — FINAL BUILD

FILES
- index.html: app structure and login/sign-up
- styles.css: responsive dark/red interface
- app.js: account handling, workout logger, charts, ranks, history, backup/restore
- manifest.webmanifest and sw.js: installable PWA/offline app shell

DEPLOY TO GITHUB PAGES
1. Download and extract the ZIP.
2. Open your existing GitHub repository for Arm Wrestling OS.
3. Upload/replace index.html, styles.css, app.js, manifest.webmanifest and sw.js in the repository root.
4. Remove old admin.html and admin.js if they remain; this version has no admin area.
5. Commit the changes and wait for GitHub Pages to deploy.
6. Open the site in Safari on iPhone. Tap Share > Add to Home Screen.

FEATURES
- Local sign-up and login, profile name, logout
- Pick any workout and focus area on any day; no fixed weekly sessions
- Add any exercise and as many sets as needed
- Track reps, weight, rest seconds and whether each set was completed
- Session notes, rest timer, workout history and delete controls
- Progress charts for volume, top weight, reps, working sets and rest time
- Personal-best summary per exercise
- Bronze / Silver / Gold / Platinum ranks per workout name and focus area based on logged session count
- kg/lb unit preference with conversion of previously logged loads
- JSON backup, export and restore
- Responsive phone, tablet and desktop layout; app shell can be installed and cached

IMPORTANT DATA & SECURITY LIMITS
This is a static, local-first app suitable for a personal tracker/demo. Accounts and workout records are stored in localStorage in the current browser on the current device. Logging out or closing the site does not delete the data. Clearing website data, browser storage, uninstalling/resetting the browser, or using another device/browser can make the data unavailable. Export backups regularly. Import a backup on another device to transfer it manually.

Because GitHub Pages is static hosting, this is not real server-side authentication and there is no cloud sync or account recovery. The password hash is a basic local check, not a substitute for secure authentication. Do not reuse an important password or store sensitive information here.

RANKING SYSTEM
Bronze: 1–4 saved sessions in that focus area
Silver: 5–14
Gold: 15–29
Platinum: 30+
Ranks measure training consistency only, separately for each workout name and focus area. They are not a medical assessment, strength standard, or comparison with other athletes.

Charts count only sets marked complete. Volume is calculated as reps × weight, summed across completed sets. Keep the same weight unit consistently when recording progress.
