import { onAuthStateChanged } from "firebase/auth";
import { collection, limit, onSnapshot, orderBy, query } from "firebase/firestore";
import { getFunctions, httpsCallable } from "firebase/functions";
import { app, auth, db, hasAdminAccess } from "./firebase";

// Customer submissions that notify the admin, and the dashboard tab each one opens.
const REQUESTS = {
  sell: ["New pickup request", "sell", (d) => [d.customerName, d.model]],
  buy: ["New order", "buy", (d) => [d.customerName || d.name, d.product]],
  vehicleLeads: ["New buyer enquiry", "vehicleLeads", (d) => [d.name, d.vehicle]],
  vehicles: ["New vehicle listing", "vehicles", (d) => [d.sellerName, [d.brand, d.model].filter(Boolean).join(" ")]],
  feedback: ["New feedback", "feedback", (d) => [d.name, d.topic]],
  reviews: ["New review", "reviews", (d) => [d.name, d.productName]],
};
const PAGE_SIZE = 20;
const RETRY_MS = 60_000;

/**
 * Compares the latest records with what was seen before.
 * The initial snapshot uses the listener start time to ignore older records.
 * `floor` stops an old record from counting as new when it moves up into the
 * latest 20 because a newer one was deleted.
 */
export function findNew(seen, records) {
  const fresh = seen
    ? records.filter((r) => !seen.ids.includes(r.id) && r.createdAt > seen.floor)
    : [];
  return {
    fresh,
    seen: {
      ids: records.map((r) => r.id),
      floor: records.length < PAGE_SIZE ? "" : records[records.length - 1].createdAt,
    },
  };
}

async function adminState(user) {
  if (!user) return false;
  const token = await user.getIdTokenResult();
  return hasAdminAccess(user, token.claims);
}

// Tells the app when an admin is signed in, so it only watches while one is.
export function reportSignIn() {
  if (!auth || !window.AdminAlerts) return;
  const bridge = window.AdminAlerts;
  let timer;
  let generation = 0;
  onAuthStateChanged(auth, async user => {
    const session = ++generation;
    clearTimeout(timer);
    try {
      const admin = await adminState(user);
      if (session !== generation) return;
      bridge.signedIn(admin, admin ? user.uid : "");
      if (!admin || !bridge.pushToken) return;
      let lastToken;
      async function register() {
        if (session !== generation) return;
        const token = bridge.pushToken();
        if (token && token !== lastToken) {
          try {
            const save = httpsCallable(getFunctions(app, "asia-south1"), "registerAdminAlerts");
            await save({token});
            if (session !== generation) return;
            bridge.registered(token, user.uid);
            lastToken = token;
          } catch {
            // Keep the local listener until cloud registration is confirmed.
          }
        }
        if (session === generation) timer = setTimeout(register, token ? 60000 : 10000);
      }
      timer = setTimeout(register, 1500);
    } catch {
      // Keep the previous login state while offline.
    }
  });
}

export function watchRequests() {
  const started = new Date().toISOString();
  const bridge = window.AdminAlerts;
  if (!auth || !bridge) return;
  let stops = [];
  let retrying = false;
  const retry = (error) => {
    console.error("Request watcher stopped:", error);
    if (retrying) return;
    retrying = true;
    setTimeout(() => location.reload(), RETRY_MS);
  };
  onAuthStateChanged(auth, async (user) => {
    stops.forEach((stop) => stop());
    stops = [];
    try {
      if (!(await adminState(user)) || auth.currentUser !== user) return;
    } catch (error) {
      retry(error);
      return;
    }
    stops = Object.entries(REQUESTS).map(([key, [title, tab, describe]]) => {
      const storageKey = `adminAlerts.${user.uid}.${key}`;
      return onSnapshot(
        query(collection(db, key), orderBy("createdAt", "desc"), limit(PAGE_SIZE)),
        { includeMetadataChanges: true },
        (snapshot) => {
          if (snapshot.metadata.fromCache || auth.currentUser !== user) return;
          const records = snapshot.docs.map((doc) => {
            const data = doc.data();
            return { data, id: String(data.id || doc.id), createdAt: String(data.createdAt) };
          });
          const seen = JSON.parse(localStorage.getItem(storageKey));
          const result = findNew(seen || {ids:[], floor:started}, records);
          for (const { id, data } of result.fresh) {
            if (data.restoredAt) continue;
            const text = describe(data).filter(Boolean).join(" · ") || id;
            bridge.notify(tab, `${key}/${id}`, title, text, `${key}/${id}:new`);
          }
          localStorage.setItem(storageKey, JSON.stringify(result.seen));
        },
        retry,
      );
    });

    // Customer edits are independent of createdAt. Even an older booking can be cancelled today.
    for (const key of ["sell", "buy"]) {
      const storageKey = `adminChanges.${user.uid}.${key}`;
      stops.push(onSnapshot(
        query(collection(db, key), orderBy("customerChangedAt", "desc"), limit(PAGE_SIZE)),
        {includeMetadataChanges:true},
        snapshot => {
          if (snapshot.metadata.fromCache || snapshot.metadata.hasPendingWrites || auth.currentUser !== user) return;
          const seen = JSON.parse(localStorage.getItem(storageKey) || "{}");
          const revisions = new Map(seen.revisions || []);
          let last = seen.last || Date.parse(started);
          for (const doc of snapshot.docs) {
            const data = doc.data();
            const id = String(data.id || doc.id);
            const at = data.customerChangedAt?.toMillis?.();
            if (!at || !data.customerRevision) continue;
            if (data.restoredAt?.toMillis?.() >= at) {
              revisions.set(id, data.customerRevision);
              continue;
            }
            const previous = revisions.get(id);
            if (previous ? data.customerRevision > previous : at >= (seen.last || Date.parse(started))) {
              const cancelled = data.customerAction === "cancelled";
              const label = key === "sell" ? "pickup" : "order";
              const title = "Customer " + (cancelled ? "cancelled " : "edited ") + label;
              const text = [data.customerName || data.name, data.model || data.product, id].filter(Boolean).join(" · ");
              bridge.notify(key, key + "/" + id, title, text, key + "/" + id + ":" + data.customerRevision);
            }
            last = Math.max(last, at);
            revisions.set(id, data.customerRevision);
          }
          const ids = snapshot.docs.map(d => String(d.data().id || d.id));
          localStorage.setItem(storageKey, JSON.stringify({last, revisions:ids.map(id=>[id,revisions.get(id)])}));
        }, retry,
      ));
    }
  });
}
