// Kết nối Firebase (Authentication + Firestore). Được nạp dạng module sau script.js,
// script.js sẽ nhận sự kiện 'fb-ready' để biết khi nào dùng được window.FB.
const V = '10.14.1';
const cfg = window.FIREBASE_CONFIG || {};
const configured = !!(cfg.apiKey && cfg.projectId && !/^YOUR_/.test(cfg.apiKey) && !/^YOUR_/.test(cfg.projectId));
const FB = { configured, ok: false, ready: false };
window.FB = FB;

const VN = 7 * 3600e3, DAY = 864e5;
// Tuần bắt đầu thứ Hai 00:00 giờ Việt Nam. back=0 tuần này, back=1 tuần trước.
function weekInfo(back) {
  const d = new Date(Date.now() + VN);
  const dow = (d.getUTCDay() + 6) % 7;
  const mon = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) - dow * DAY - (back | 0) * 7 * DAY;
  return { key: new Date(mon).toISOString().slice(0, 10), endsAt: mon - VN + 7 * DAY };
}

async function init() {
  if (!configured) { FB.ready = true; window.dispatchEvent(new Event('fb-ready')); return; }
  try {
    const base = 'https://www.gstatic.com/firebasejs/' + V + '/';
    const [{ initializeApp }, A, S] = await Promise.all([
      import(base + 'firebase-app.js'),
      import(base + 'firebase-auth.js'),
      import(base + 'firebase-firestore.js')
    ]);
    const app = initializeApp(cfg);
    const auth = A.getAuth(app), db = S.getFirestore(app);
    const need = () => { if (!auth.currentUser) throw Object.assign(new Error('not logged in'), { code: 'auth/not-logged-in' }); return auth.currentUser; };

    FB.onUser = cb => A.onAuthStateChanged(auth, cb);
    FB.signIn = (e, p) => A.signInWithEmailAndPassword(auth, e, p);
    FB.signUp = (e, p) => A.createUserWithEmailAndPassword(auth, e, p);
    FB.google = () => A.signInWithPopup(auth, new A.GoogleAuthProvider());
    FB.reset = e => A.sendPasswordResetEmail(auth, e);
    FB.out = () => A.signOut(auth);

    // Hồ sơ: users/{uid} = { name, data, updatedAt }
    FB.getProfile = async () => {
      const u = need();
      const s = await S.getDoc(S.doc(db, 'users', u.uid));
      return s.exists() ? (s.data().data || null) : null;
    };
    FB.setProfile = async pr => {
      const u = need();
      await S.setDoc(S.doc(db, 'users', u.uid), {
        name: String(pr.name || 'Player').slice(0, 12),
        data: JSON.parse(JSON.stringify(pr)),
        updatedAt: S.serverTimestamp()
      });
    };

    // Tournament: tournaments/{tuần}/scores/{uid} = { name, score, runs, updatedAt } (chỉ giữ điểm cao nhất của tuần)
    FB.submit = async (score, name) => {
      const u = need();
      score = Math.floor(score);
      if (!(score > 0) || score > 3000000) throw new Error('bad score');
      const ref = S.doc(db, 'tournaments', weekInfo(0).key, 'scores', u.uid);
      const nm = String(name || 'Player').slice(0, 12);
      await S.runTransaction(db, async tx => {
        const s = await tx.get(ref);
        const old = s.exists() ? s.data() : null;
        tx.set(ref, {
          name: nm,
          score: old ? Math.max(old.score | 0, score) : score,
          runs: (old ? old.runs | 0 : 0) + 1,
          updatedAt: S.serverTimestamp()
        });
      });
    };
    FB.board = async (back, n) => {
      const w = weekInfo(back), col = S.collection(db, 'tournaments', w.key, 'scores');
      const uid = auth.currentUser ? auth.currentUser.uid : null;
      const [snap, cnt] = await Promise.all([
        S.getDocs(S.query(col, S.orderBy('score', 'desc'), S.limit(Math.max(1, Math.min(n || 50, 100))))),
        S.getCountFromServer(col)
      ]);
      const top = []; let me = null, r = 0;
      snap.forEach(d => {
        const x = d.data(); r++;
        const row = { rank: r, me: d.id === uid, name: String(x.name || 'Player'), score: x.score | 0 };
        top.push(row);
        if (row.me) me = { rank: r, name: row.name, score: row.score };
      });
      if (uid && !me) {
        const m = await S.getDoc(S.doc(col, uid));
        if (m.exists()) {
          const x = m.data(), sc = x.score | 0;
          const above = await S.getCountFromServer(S.query(col, S.where('score', '>', sc)));
          me = { rank: above.data().count + 1, name: String(x.name || 'Player'), score: sc };
        }
      }
      return { week: w.key, endsAt: w.endsAt, total: cnt.data().count, top, me };
    };
    FB.ok = true;
  } catch (e) {
    console.warn('Firebase init failed', e);
  }
  FB.ready = true;
  window.dispatchEvent(new Event('fb-ready'));
}
init();
