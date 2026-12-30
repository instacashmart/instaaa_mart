import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { doc, runTransaction, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../../firebase";
import { useApp } from "../../context/AppContext";
import { CITIES } from "../../data/site";
import { TIME_SLOTS } from "../../lib/timeSlots";
import "./customerActions.css";

function allowed(item, type, uid) {
  return !!uid && item.ownerUid === uid &&
    (item.status === "New" || (type === "sell" && item.status === "Scheduled"));
}

function indiaTime() {
  return new Date(Date.now() + 330 * 60000).toISOString();
}

function OrderDialog({ item, type, cancel, close }) {
  const [before] = useState(item);
  const [date, setDate] = useState(item.date || "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const dialog = useRef(null);
  const { showToast } = useApp();
  const pickup = type === "sell";
  const now = indiaTime();
  const today = now.slice(0,10);
  const lastDay = new Date(Date.parse(now) + 6 * 86400000).toISOString().slice(0,10);
  const slots = TIME_SLOTS.filter(slot => date !== today || Number(now.slice(11,13)) < slot.end - 1);
  useEffect(() => {
    const node = dialog.current;
    const prior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    node.showModal();
    return () => { node.close(); document.body.style.overflow = prior; };
  }, []);

  async function submit(event) {
    event.preventDefault();
    if (saving) return;
    const form = new FormData(event.currentTarget);
    const value = name => String(form.get(name) || "").trim();
    setError("");
    setSaving(true);
    try {
      const changes = {
        customerAction: cancel ? "cancelled" : "edited",
        customerChangedAt: serverTimestamp(),
        customerRevision: (before.customerRevision || 0) + 1,
      };
      if (cancel) {
        Object.assign(changes, {status:"Cancelled", note:"Cancelled by customer."});
      } else {
        const fields = pickup ? ["phone","address","location","date","timeSlot"] : ["phone","address","pincode"];
        for (const field of fields) {
          if (value(field) !== before[field]) changes[field] = value(field);
        }
        if (!fields.some(field => field in changes)) throw new Error("Change at least one detail to save.");
        if (value("address").length < 5) throw new Error("Enter a complete address.");
        if (pickup && ("date" in changes || "timeSlot" in changes)) {
          const current = indiaTime();
          const slot = TIME_SLOTS.find(s => s.label === value("timeSlot"));
          if (!slot || date < current.slice(0,10) || date > lastDay ||
              (date === current.slice(0,10) && Number(current.slice(11,13)) >= slot.end - 1))
            throw new Error("Choose an available pickup date and time.");
        }
        if (pickup && before.status === "Scheduled" && ["date","timeSlot","location"].some(field => field in changes)) {
          Object.assign(changes, {status:"New", technician:null, history:{New:before.createdAt},
            note:"Pickup changed. Awaiting technician assignment."});
        }
      }
      const ref = doc(db, type, before._firestoreId || before.id);
      await runTransaction(db, async tx => {
        const latest = (await tx.get(ref)).data();
        if (!latest || !allowed(latest,type,auth.currentUser?.uid) || latest.status !== before.status ||
            latest.customerRevision !== before.customerRevision || latest.pickupRevision !== before.pickupRevision)
          throw new Error("Your order changed. Reopen it to see the latest details.");
        tx.update(ref, changes);
      });
      close();
      showToast(cancel ? "Order cancelled" : "Request updated");
    } catch (err) {
      setError(err.code ? "We couldn’t save this change. Check your connection and sign-in, then try again." : err.message);
      setSaving(false);
    }
  }

  return createPortal(<dialog ref={dialog} aria-label={cancel ? "Cancel order" : "Edit request"} className="customer-order-dialog"
    onCancel={event => {event.preventDefault(); if (!saving) close();}}>
    <form onSubmit={submit}>
      <h2>{cancel ? "Cancel this order?" : "Edit request"}</h2>
      <p>{before.model || before.product} · {before.id}</p>
      {cancel ? <p>This will cancel your {pickup ? "pickup" : "delivery"} and notify the team. You can’t undo this yourself.</p> :
        <fieldset disabled={saving}>
          <label>Mobile number<input type="tel" inputMode="numeric" name="phone" required pattern="[6-9][0-9]{9}" maxLength={10} defaultValue={before.phone?.toString().replace(/^\+91\s*/, "")} /></label>
          {pickup && <label>Pickup city<select name="location" required defaultValue={before.location}>
            {[...new Set([before.location,...CITIES.map(city=>city.name)])].filter(Boolean).map(city => <option key={city}>{city}</option>)}
          </select></label>}
          <label>{pickup ? "Pickup address" : "Delivery address"}<textarea rows={3} required minLength={5} maxLength={500} name="address" defaultValue={before.address} /></label>
          {pickup ? <>
            <label>Pickup date<input type="date" required name="date" value={date} min={date === before.date && date < today ? date : today} max={lastDay} onChange={e=>setDate(e.target.value)} /></label>
            <label>Time slot (IST)<select name="timeSlot" key={date} required defaultValue={date === before.date ? before.timeSlot : ""}>
              <option value="">Choose a time</option>
              {date === before.date && !slots.some(s=>s.label===before.timeSlot) && <option>{before.timeSlot}</option>}
              {slots.map(s=><option key={s.label}>{s.label}</option>)}
            </select></label>
            {before.status === "Scheduled" && <p>Changing the city, date or time sends the request back to the team for a new technician assignment.</p>}
          </> : <label>PIN code<input name="pincode" inputMode="numeric" required pattern="[1-9][0-9]{5}" maxLength={6} defaultValue={before.pincode} /></label>}
        </fieldset>}
      {error && <p role="alert">{error}</p>}
      <button type="submit" disabled={saving} className={cancel ? "customer-cancel" : ""}>{saving ? "Saving…" : cancel ? "Yes, cancel order" : "Save changes"}</button>
      <button type="button" disabled={saving} onClick={close}>{cancel ? "Keep order" : "Discard changes"}</button>
    </form>
  </dialog>, document.body);
}

export function CustomerActions({ item, type }) {
  const { user } = useApp();
  const [mode,setMode] = useState(null);
  if (!allowed(item, type, user?.uid)) return null;
  return <div className="customer-actions">
    <button type="button" onClick={()=>setMode("edit")}><i aria-hidden="true" className="fa-solid fa-pen-to-square"/> Edit my request</button>
    <button type="button" onClick={()=>setMode("cancel")}><i aria-hidden="true" className="fa-solid fa-circle-xmark"/> Cancel my order</button>
    {mode && <OrderDialog item={item} type={type} cancel={mode==="cancel"} close={()=>setMode(null)}/>}
  </div>;
}
