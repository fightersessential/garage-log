# Garage log

A fuel, service and expense tracker for your car. It runs as a standalone app on iPhone (no App Store, no Mac), works offline, and keeps your data on your phone. English and German.

## Put it online with GitHub Pages (free)

1. On github.com, create a new repository, e.g. `garage-log`, and set it to **Public**. Free GitHub Pages needs a public repo. Only the app's code is public, never your entries.
2. **Add file → Upload files**, then drag in everything from this folder (`index.html`, `sync.js`, `config.js`, `manifest.webmanifest`, `sw.js`, `README.md` and the `icons` folder). Commit.
3. **Settings → Pages**: Source = *Deploy from a branch*, Branch = `main`, folder `/ (root)`. Save.
4. After about a minute, the app is live at `https://<your-username>.github.io/garage-log/`.

## Install on your iPhone

1. Open that address in **Safari**.
2. Tap **Share → Add to Home Screen → Add**.
3. Open it from the Home Screen icon. It runs full-screen, like a normal app, and works offline.

## Sync between devices (optional, free)

Without this, the app keeps everything on one phone. With it, you sign in with email and password on each device, and entries sync automatically. The app still works offline: changes made offline upload when you're back online, and if the same entry was edited on two devices, the newer edit wins.

**1. Create a Firebase project** at [console.firebase.google.com](https://console.firebase.google.com): *Create a project*, name it e.g. `garage-log`, and turn Google Analytics off. The free Spark plan is enough.

**2. Turn on email sign-in:** *Build → Authentication → Get started → Sign-in method → Email/Password → Enable → Save*.

**3. Create the database:** *Build → Firestore Database → Create database*. Pick a location (e.g. `europe-west3` Frankfurt), then *Start in production mode*. If it asks for an edition, choose Standard.

**4. Lock it to you:** in Firestore, open the *Rules* tab, replace everything with this, and click *Publish*:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid}/items/{id} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```

**5. Connect the app:** go to *Project settings (gear icon) → General → Your apps*, click the web icon `</>`, register an app (no Hosting needed), and copy the `firebaseConfig` values. In `config.js` on GitHub (pencil icon to edit), replace `export default null;` with:

```js
export default {
  apiKey: "…",
  authDomain: "…",
  projectId: "…",
  storageBucket: "…",
  messagingSenderId: "…",
  appId: "…"
};
```

Commit. These values aren't secret, so it's fine for them to be in a public repo. The rules from step 4 are what keep your data private.

**6. Allow your site:** *Authentication → Settings → Authorized domains → Add domain*, then add `<your-username>.github.io`.

**7. Sign in:** open the app, go to **Garage → Sync between devices**, tap *Create account* once, then *Sign in* with the same email and password on your other devices. What's already on a phone uploads automatically the first time it signs in.

## Station suggestions from your location (optional)

When you add a refuel, the app asks for your location once, then:

- **Recognises stations you've used.** Each refuel is saved with its location, so next time you're within about 300 m of the same place, the station is filled in for you, under whatever name you gave it.
- **Suggests nearby stations.** Without a key, names come from OpenStreetMap (free, no account). The nearest station within 200 m is filled in automatically, and the others appear as buttons.
- **Live prices (Germany, optional):** get a free API key at [creativecommons.tankerkoenig.de](https://creativecommons.tankerkoenig.de/) and paste it under **Garage → Tankstellen in der Nähe**. Nearby stations then come from Tankerkönig with current E5/E10/diesel prices, and the price per litre is filled in for the fuel grade you pick.

You can turn this off under Garage. If iPhone doesn't ask for permission or says it's off: *Settings → Privacy & Security → Location Services → Safari Websites → While Using*.

## Your data

- Everything is stored on the phone, inside the installed app, and in your own Firebase database if you set up sync.
- **Export a backup now and then** (Garage → Backup → *Export backup file*) and save it to iCloud Drive. If you delete the Home Screen app, its data goes too.
- To move to a new phone: export on the old one, then *Import backup file* on the new one.

## Updating the app

Change the files and upload them. In `sw.js`, raise `VERSION` (e.g. `garage-log-v3`) so that installed apps clear their old offline copy. The app picks up the new version the next time it opens with internet.

---

## Kurz auf Deutsch

1. Auf github.com ein neues **öffentliches** Repository anlegen (z. B. `garage-log`) und alle Dateien dieses Ordners hochladen.
2. **Settings → Pages** → Branch `main`, Ordner `/ (root)` → Save.
3. `https://<dein-name>.github.io/garage-log/` in **Safari** öffnen → **Teilen → Zum Home-Bildschirm**.
4. **Sync zwischen Geräten:** Firebase-Projekt anlegen (Schritte 1–7 oben: E-Mail-Anmeldung aktivieren, Firestore in `europe-west3` anlegen, Regeln einfügen, Web-App registrieren, Werte in `config.js` eintragen, `<dein-name>.github.io` als autorisierte Domain hinzufügen). Danach in der App unter **Garage → Geräte synchronisieren** einmal *Konto erstellen* und auf allen Geräten *Anmelden*.
5. **Tankstellen per Standort:** Die App schlägt Tankstellen in der Nähe vor und erkennt Tankstellen wieder, an denen du schon getankt hast. Mit einem kostenlosen Tankerkönig-API-Key (Garage → Tankstellen in der Nähe) werden auch die aktuellen Preise eingetragen.
6. Ohne Sync bleiben die Daten auf deinem iPhone. Unter Garage → Sicherung regelmäßig eine Sicherung exportieren (z. B. nach iCloud Drive).
