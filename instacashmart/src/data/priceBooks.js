import { useSyncExternalStore } from "react";
import { collection, deleteField, doc, FieldPath, getDocsFromServer, onSnapshot, runTransaction } from "firebase/firestore";
import { db } from "../firebase";

const listeners = new Set();
let state = {books: {}, ready: false};
let stop;

function publish(next) {
  state = next;
  for (const notify of listeners) notify();
}
function subscribe(notify) {
  listeners.add(notify);
  if (!stop && db) {
    stop = onSnapshot(collection(db, "priceBooks"), {includeMetadataChanges:true}, snapshot => {
      // Never expose a pending price as a confirmed quote.
      if (snapshot.metadata.hasPendingWrites) return;
      const books = Object.fromEntries(snapshot.docs.map(d => [d.id, d.data()]));
      publish({books, ready: !snapshot.metadata.fromCache});
    }, error => publish({...state, ready:false, error}));
  }
  return () => {
    listeners.delete(notify);
    if (!listeners.size) {
      stop?.();
      stop = null;
    }
  };
}
export function usePriceBooks() {
  return useSyncExternalStore(subscribe, () => state);
}

export async function importPrices(build, database = db) {
  const models = await getDocsFromServer(collection(database, "sellModels"));
  const books = build(models.docs.filter(d => d.data().isPublished).map(d => ({...d.data(), id:d.id})));
  return runTransaction(database, async tx => {
    const refs = Object.keys(books).map(k => doc(database, "priceBooks", k));
    const snapshots = await Promise.all(refs.map(ref => tx.get(ref)));
    for (const snapshot of snapshots) {
      if (!snapshot.exists()) tx.set(snapshot.ref, books[snapshot.id]);
    }
  });
}

export async function savePrice({category,brand,name,record,previous,metadata,id}, database = db) {
  if (record && [record.base, ...Object.values(record.prices || {})]
    .some(v => !Number.isSafeInteger(v) || v < 1)) throw Error("Enter positive whole rupees.");
  const ref = doc(database, "priceBooks", category);
  const field = new FieldPath("brands",brand,name);
  await runTransaction(database, async tx => {
    const snapshot = await tx.get(ref);
    if (!snapshot.exists()) throw Error("Import the catalog first.");
    const existing = snapshot.get(field);
    if (!!existing !== !!previous || existing?.revision !== previous?.revision)
      throw Error("Another admin changed this model. Reopen it to see the latest price.");
    tx.update(ref, field, record ? {...record,revision:(existing?.revision || 0)+1} : deleteField());
    if (id) {
      const model = doc(database, "sellModels", id);
      if (metadata) tx.set(model, {...metadata,id,isPublished:true}, {merge:true});
      else tx.delete(model);
    }
  });
}
