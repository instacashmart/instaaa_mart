import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../../firebase";
import { store } from "../../lib/store";
import { formatShortDateTime } from "../../lib/format";
import "./pickupHistory.css";

const tabs = [
  ["active", "Active", "truck-fast"],
  ["success", "Successful", "circle-check"],
  ["cancelled", "Cancelled", "circle-xmark"],
  ["deleted", "Deleted", "trash-can"],
];
function group(item) {
  if (item.status === "Paid") return "success";
  if (item.status === "Cancelled") return "cancelled";
  return "active";
}

export function PickupHistory({items, showToast, children}) {
  const [tab, select] = useState("active");
  const [search, setSearch] = useState("");
  const [archive, setArchive] = useState(null);
  const [error, setError] = useState("");
  const [pending, setPending] = useState("");
  useEffect(() => {
    const reset = event => {
      if (event.detail?.tab === "sell") {
        const target = items.find(i => "sell/" + i.id === event.detail.tag);
        select(target ? group(target) : "active");
        setSearch("");
      }
    };
    window.addEventListener("admin-request", reset);
    return () => window.removeEventListener("admin-request", reset);
  }, [items]);
  useEffect(() => {
    if (!db) return;
    return onSnapshot(collection(db, "deletedPickups"), snapshot => {
      setError("");
      setArchive(snapshot.docs.map(record => ({...record.data(), key: record.id}))
        .sort((a,b) => (b.deletedAt?.seconds || 0) - (a.deletedAt?.seconds || 0)));
    }, () => {
      setArchive(null);
      setError("Deleted history is unavailable. Check admin access and publish the updated Firestore rules.");
    });
  }, []);
  async function restore(entry) {
    if (pending) return;
    setPending(entry.key);
    try {
      await store.restorePickup(entry);
      select(group(entry.order));
      setSearch("");
      showToast(entry.order.id + " restored");
    } catch (err) {
      showToast(err.message || "Restore failed. Please retry.");
    } finally {
      setPending("");
    }
  }
  const buckets = {active:[],success:[],cancelled:[],deleted:archive || []};
  items.forEach(item => buckets[group(item)].push(item));
  const term = search.trim().toLowerCase();
  const results = buckets[tab].filter(row => {
    const item = tab === "deleted" ? row.order : row;
    return [item.id,item.customerName,item.phone,item.model,item.status,item.location,item.pickupOutcome]
      .some(value => String(value ?? "").toLowerCase().includes(term));
  });
  return <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
    <h2 className="ph-title">Pickup history</h2>
    <div className="ph-tabs" role="group" aria-label="Pickup history">
      {tabs.map(([key,label,icon]) => <button type="button" key={key} aria-pressed={tab === key}
        onClick={() => {select(key);setSearch("");}}>
        <i aria-hidden="true" className={"fa-solid fa-" + icon}/>{label}
        <span>{key === "deleted" && !archive ? "–" : buckets[key].length}</span>
      </button>)}
    </div>
    <label className="desk-search">
      <i aria-hidden="true" className="fa-solid fa-magnifying-glass" />
      <input type="search" value={search} onChange={event => setSearch(event.target.value)}
        placeholder="Search pickups" aria-label="Search pickups in this section" />
      {search && <button type="button" onClick={() => setSearch("")}>Clear</button>}
    </label>
    <div className="mt-4 space-y-3">
      {tab === "deleted" && !archive ? <p className="ph-info">{error || "Loading deleted pickups…"}</p>
        : !results.length ? <p className="ph-info">{term ? "No matching pickups." : "No pickups in this section."}</p>
        : tab !== "deleted" ? children(results)
        : results.map(entry => <article className="ph-deleted" key={entry.key}>
          <div><small>{entry.order.id} · {entry.order.status}</small>
            <h3>{entry.order.model || entry.order.category || "Device"}</h3>
            <p>{entry.order.customerName}</p>
            <small>Deleted {entry.deletedAt ? formatShortDateTime(entry.deletedAt.toDate().toISOString()) : "just now"}</small>
          </div>
          <button type="button" disabled={!!pending} onClick={() => restore(entry)}>
            <i className="fa-solid fa-rotate-left" aria-hidden="true"/> {pending === entry.key ? "Restoring…" : "Undo"}
          </button>
        </article>)}
    </div>
  </section>;
}
