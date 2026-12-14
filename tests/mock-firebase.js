// بديل محلي لـ Firebase عشان الاختبارات تشتغل من غير شبكة. بيانات تجريبية بس، مفيش أي بيانات مريض حقيقية.
(function () {
  const store = {};
  const docListeners = [];
  const authListeners = [];
  let currentUser = null;
  const clone = x => (x === undefined ? undefined : JSON.parse(JSON.stringify(x)));

  function makeDoc(coll, id) {
    const key = coll + '/' + id;
    return {
      get() { return Promise.resolve({ exists: key in store, id: id, data: () => clone(store[key]) }); },
      set(data, opts) {
        if (opts && opts.merge) store[key] = Object.assign({}, store[key] || {}, clone(data));
        else store[key] = clone(data);
        docListeners.filter(l => l.key === key).forEach(l => l.cb({ exists: true, id: id, data: () => clone(store[key]) }));
        return Promise.resolve();
      },
      onSnapshot(cb) {
        const entry = { key: key, cb: cb };
        docListeners.push(entry);
        setTimeout(() => cb({ exists: key in store, id: id, data: () => clone(store[key]) }), 0);
        return function () { const i = docListeners.indexOf(entry); if (i > -1) docListeners.splice(i, 1); };
      }
    };
  }

  const db = {
    enablePersistence() { return Promise.resolve(); },
    collection(name) { return { doc(id) { return makeDoc(name, id); } }; }
  };

  const auth = {
    get currentUser() { return currentUser; },
    onAuthStateChanged(cb) {
      authListeners.push(cb);
      setTimeout(() => cb(currentUser), 0);
    },
    signInWithEmailAndPassword(email, pass) {
      if (!email || !pass) return Promise.reject(new Error('auth/invalid-email'));
      if (pass === 'wrong') return Promise.reject(new Error('auth/invalid-credential'));
      currentUser = { uid: window.__HARNESS_UID || 'demo-uid', email: email };
      authListeners.forEach(cb => cb(currentUser));
      return Promise.resolve({ user: currentUser });
    },
    createUserWithEmailAndPassword(email) {
      currentUser = { uid: window.__HARNESS_UID || 'demo-uid', email: email };
      authListeners.forEach(cb => cb(currentUser));
      return Promise.resolve({ user: currentUser });
    },
    signOut() {
      currentUser = null;
      authListeners.forEach(cb => cb(null));
      return Promise.resolve();
    }
  };

  window.firebase = {
    initializeApp() { return {}; },
    firestore() { return db; },
    auth() { return auth; }
  };
  window.__mock = {
    store: store,
    autoSignIn(uid) { currentUser = { uid: uid || window.__HARNESS_UID || 'demo-uid', email: 'demo@example.invalid' }; },
    reset() { Object.keys(store).forEach(k => delete store[k]); }
  };
})();
