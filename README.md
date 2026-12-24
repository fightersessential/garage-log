# Garage log

A fuel, service and expense tracker for your car. It runs as a standalone app on iPhone (no App Store, no Mac), works offline, and keeps your data on your phone. English and German.

## Put it online with GitHub Pages (free)

1. On github.com, create a new repository, e.g. `garage-log`, and set it to **Public**. Free GitHub Pages needs a public repo. Only the app's code is public: your entries stay on your phone.
2. **Add file → Upload files**, then drag in everything from this folder (`index.html`, `manifest.webmanifest`, `sw.js`, `README.md` and the `icons` folder). Commit.
3. **Settings → Pages**: Source = *Deploy from a branch*, Branch = `main`, folder `/ (root)`. Save.
4. After about a minute, the app is live at `https://<your-username>.github.io/garage-log/`.

## Install on your iPhone

1. Open that address in **Safari**.
2. Tap **Share → Add to Home Screen → Add**.
3. Open it from the Home Screen icon. It runs full-screen, like a normal app, and works offline.

## Your data

- Everything is stored on the phone, inside the installed app.
- **Export a backup now and then** (Garage → Backup → *Export backup file*) and save it to iCloud Drive. If you delete the Home Screen app, its data goes too.
- To move to a new phone: export on the old one, then *Import backup file* on the new one.

## Updating the app

Change `index.html`, then in `sw.js` raise `VERSION` (e.g. `garage-log-v2`) and upload both. The app picks up the new version the next time it opens with internet.

---

## Kurz auf Deutsch

1. Auf github.com ein neues **öffentliches** Repository anlegen (z. B. `garage-log`) und alle Dateien dieses Ordners hochladen.
2. **Settings → Pages** → Branch `main`, Ordner `/ (root)` → Save.
3. `https://<dein-name>.github.io/garage-log/` in **Safari** öffnen → **Teilen → Zum Home-Bildschirm**.
4. Die Daten bleiben auf deinem iPhone. Unter Garage → Sicherung regelmäßig eine Sicherung exportieren (z. B. nach iCloud Drive).
