ARM WRESTLING OS — INSTALLABLE APP PACKAGE

This is a Progressive Web App (PWA) for Android and iPhone. It uses the same GitHub Pages website and does not require an App Store or Play Store listing.

DEPLOY / UPDATE ON GITHUB PAGES
1. Extract this ZIP.
2. Upload every item inside the extracted folder to the ROOT of your existing GitHub repository (not the ZIP itself).
3. Keep the icons folder and all six root files together. Replace the older versions.
4. Commit the changes and wait for GitHub Pages to publish the update.
5. Open your existing GitHub Pages URL over HTTPS.

ANDROID INSTALLATION
1. Open the website in Chrome.
2. Tap the three-dot menu.
3. Choose “Install app” or “Add to Home screen” (wording varies by Android version/browser).
4. Confirm Install / Add.

IPHONE INSTALLATION
1. Open the website in Safari (not an in-app browser).
2. Tap the Share button.
3. Scroll and tap “Add to Home Screen”.
4. If shown, turn on “Open as Web App”, then tap Add.

UPDATES
After publishing a new version, reopen the app while connected to the internet. The service worker caches the app shell for subsequent visits. If an old version remains visible, fully close and reopen the app, or remove the Home Screen shortcut and add it again after the site updates.

IMPORTANT DATA NOTE
Accounts and workout records are stored locally in the browser on that device. Logging out does not delete them, but clearing site/browser data can. They do not automatically sync between Android and iPhone. Use Settings → Backup & restore to export/import your data when moving devices. The local sign-in is not secure server-side authentication; do not reuse an important password.

The app needs an HTTPS website (GitHub Pages provides HTTPS) for service-worker installation. Offline support covers the app shell; some browser capabilities may still require an internet connection.
