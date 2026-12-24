// Sync between devices with Firebase (Auth + Firestore).
// Data lives at users/{uid}/items/{id}. Each item carries `u` (last change time);
// when both sides changed an item, the newer change wins. Deletions are kept
// as small "deleted" markers so they reach the other devices too.
import config from './config.js';

const FIREBASE = 'https://www.gstatic.com/firebasejs/10.14.1/';
const GL = window.GL;
const set = p => { Object.assign(GL.sync, p); GL.refresh(); };
const plain = o => JSON.parse(JSON.stringify(o));

if (!config || !config.apiKey) set({ state: 'off' });
else start().catch(e => set({ state: 'error', code: e?.code || 'load' }));

async function start() {
  set({ state: 'loading' });
  let A, Au, F;
  try {
    [A, Au, F] = await Promise.all([
      import(FIREBASE + 'firebase-app.js'),
      import(FIREBASE + 'firebase-auth.js'),
      import(FIREBASE + 'firebase-firestore.js'),
    ]);
  } catch (e) { set({ state: 'error', code: 'load' }); return; }

  const app = A.initializeApp(config);
  const auth = Au.initializeAuth(app, { persistence: [Au.indexedDBLocalPersistence, Au.browserLocalPersistence] });
  let db;
  try { db = F.initializeFirestore(app, { localCache: F.persistentLocalCache() }); }
  catch (e) { db = F.getFirestore(app); }

  let col = null, unsub = null;
  const fail = e => set({ code: e?.code || 'unknown' });

  GL.onChange = o => { if (col) F.setDoc(F.doc(col, o.id), plain(o)).catch(e => set({ state: 'error', code: e.code })); };
  GL.api = {
    signIn: (e, p) => { set({ code: '' }); return Au.signInWithEmailAndPassword(auth, String(e).trim(), p).catch(fail); },
    signUp: (e, p) => { set({ code: '' }); return Au.createUserWithEmailAndPassword(auth, String(e).trim(), p).catch(fail); },
    reset: e => Au.sendPasswordResetEmail(auth, String(e).trim()).then(() => set({ code: 'reset-sent' }), fail),
    signOut: () => Au.signOut(auth),
  };

  Au.onAuthStateChanged(auth, user => {
    if (unsub) unsub();
    unsub = null; col = null;
    if (!user) { set({ state: 'out', email: '', code: '' }); return; }
    set({ state: 'syncing', email: user.email || '', code: '' });
    col = F.collection(db, 'users', user.uid, 'items');
    let pushed = false;
    unsub = F.onSnapshot(col, { includeMetadataChanges: true }, snap => {
      const remote = snap.docs.map(d => d.data());
      GL.merge(remote);
      // Once we have the server's copy, upload whatever this device has that is newer or missing.
      if (!pushed && !snap.metadata.fromCache) {
        pushed = true;
        const byId = new Map(remote.map(r => [r.id, r]));
        const out = GL.all().filter(l => { const r = byId.get(l.id); return !r || (l.u || 0) > (r.u || 0); });
        for (let i = 0; i < out.length; i += 400) {
          const b = F.writeBatch(db);
          out.slice(i, i + 400).forEach(o => b.set(F.doc(col, o.id), plain(o)));
          b.commit().catch(e => set({ state: 'error', code: e.code }));
        }
      }
      set({ state: snap.metadata.fromCache ? 'offline' : snap.metadata.hasPendingWrites ? 'syncing' : 'ok' });
    }, e => set({ state: 'error', code: e.code }));
  });
}
