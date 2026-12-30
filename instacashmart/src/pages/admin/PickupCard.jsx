import { CustomerChange } from "./CustomerChange";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { runTransaction } from "firebase/firestore";
import { db } from "../../firebase";
import { resolveRemoteDocument, store } from "../../lib/store";
import { formatPrice, formatDate, formatDateTime, formatShortDateTime } from "../../lib/format";
import { arrivalParts, todayInIndia, steps, progress, outcomes, outcomeFor, phoneNumber, pickupPatch, whatsappLink } from "./pickupActions";

function Sheet({ title, close, busy, children }) {
  const dialog = useRef(null);
  useEffect(() => {
    const element = dialog.current;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    element.showModal();
    return () => { element.close(); document.body.style.overflow = previous; };
  }, []);
  return createPortal(
    <dialog ref={dialog} className="pu-sheet" aria-label={title}
      onCancel={event => {event.preventDefault(); if (!busy) close();}}>
      <div className="pu-bar">
        <h2>{title}</h2>
        <button aria-label="Close" disabled={busy} onClick={close}><i className="fa-solid fa-xmark" /></button>
      </div>
      {children}
    </dialog>, document.body
  );
}

function Arrival({ technician }) {
  const { date, time } = arrivalParts(technician);
  return <div className="pu-eta">
    {date && <span><i aria-hidden="true" className="fa-regular fa-calendar" />{date}</span>}
    <span><i aria-hidden="true" className="fa-regular fa-clock" />{time}</span>
  </div>;
}

function OrderDetails({ item, rows, busy, save, remove }) {
  const [note, setNote] = useState(item.note || "");
  const phone = phoneNumber(item.phone);
  const groups = [
    ["Customer", "user", [0,6,1]],
    ["Pickup", "location-dot", [2,3,4,5]],
    ["Price breakdown", "indian-rupee-sign", [8,9,10,11,12]],
    ["Device & checks", "clipboard-check", [7, ...rows.map((_,i) => i).slice(13)]],
  ];
  return <div className="pu-body">
    <strong>{[item.model, item.storage, item.ram && item.ram + " RAM"].filter(Boolean).join(" · ")}</strong>
    <p>{item.id} · {formatDateTime(item.createdAt)}</p>
    {groups.map(([title, icon, indexes]) => {
      const fields = indexes.map(index => rows[index]).filter(row => row?.[1]);
      if (!fields.length) return null;
      return <section key={title}>
        <h3><i className={"fa-solid fa-" + icon} /> {title}</h3>
        <dl>{fields.map(([label,value]) => <div key={label}>
          <dt>{label}</dt>
          <dd>{label === "Mobile" && phone ? <a href={"tel:+" + phone}>+91 {phone.slice(2)}</a>
            : label === "Email" ? <a href={"mailto:" + value}>{value}</a>
            : label === "Address" ? <a href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent([item.address,item.location].filter(Boolean).join(", "))}>{value} ↗</a>
            : value}</dd>
        </div>)}</dl>
      </section>;
    })}
    {item.technician && <section><h3>Technician</h3><p>{item.technician.name} · <a href={"tel:+"+item.technician.phone}>+{item.technician.phone}</a></p><strong>Expected arrival</strong><Arrival technician={item.technician} /></section>}
    {item.checkedCondition && <section><h3>Inspection</h3><p>{item.checkedCondition}{item.checkNotes && " · " + item.checkNotes}</p>
      {item.purchaseAmount > 0 && <p>Purchase amount · {formatPrice(item.purchaseAmount)}</p>}</section>}
    {item.previousUpdate && <p>Previous update · {item.previousUpdate}</p>}
    {outcomeFor(item) ? <p>{item.note}</p> : <>
      <label>Customer update<textarea value={note} disabled={busy} onChange={e => setNote(e.target.value)} rows={3} /></label>
      <button className="pu-primary" disabled={busy || note.trim() === (item.note || "")} onClick={() => save(note.trim())}>Save update</button>
    </>}
    <button className="pu-delete" disabled={busy} onClick={remove}>Delete record</button>
  </div>;
}

const labels = {
  Scheduled:"Assign technician", "Picked up":"Device check", Purchased:"Purchase result",
  Paid:"Complete order", cancelled:"Cancel order", unsuccessful:"Mark unsuccessful",
  delete:"Delete permanently", details:"Order details",
};

function PickupForm({ panel, item, busy, submit, close }) {
  const [choice, setChoice] = useState("");
  const undo = panel.startsWith("undo:");
  const key = panel.slice(5);
  const step = steps.find(([id]) => key === id);
  const destructive = ["cancelled","delete","unsuccessful"].includes(panel) || undo;
  return <form className="pu-body pu-form" onSubmit={event => {
    event.preventDefault();
    const input = Object.fromEntries(new FormData(event.currentTarget));
    submit(panel === "Purchased" && input.result === "no" ? "unsuccessful" : panel, input);
  }}>
    <strong>{item.customerName} · {item.model}</strong><p>{item.id}</p>
    <fieldset disabled={busy}>
      {panel === "Scheduled" && <>
        <label>Technician name<input name="name" required maxLength={70} autoComplete="off" /></label>
        <label>Technician mobile<input name="phone" type="tel" required maxLength={18} placeholder="+91" /></label>
        <div className="pu-arrival-fields">
          <label><i className="fa-regular fa-calendar" aria-hidden="true" /> Arrival date
            <input name="arrivalDate" type="date" required min={todayInIndia()}
              defaultValue={item.date >= todayInIndia() ? item.date : todayInIndia()} />
          </label>
          <label><i className="fa-regular fa-clock" aria-hidden="true" /> Arrival time (IST)
            <input name="arrivalTime" type="time" required />
          </label>
        </div>
        <p>Once saved, use WhatsApp to send the technician’s details to the customer.</p>
      </>}
      {panel === "Picked up" && <>
        <legend>Device condition</legend>
        <div className="pu-options">{["Good","Bad"].map(value => <label key={value}>
          <input type="radio" name="condition" required value={value}/>{value}</label>)}</div>
        <label>Check notes for the customer (optional)<textarea name="notes" rows={3} maxLength={300} /></label>
      </>}
      {panel === "Purchased" && <>
        <legend>Was the device purchased?</legend>
        <div className="pu-options">{["yes","no"].map(value => <label key={value}>
          <input type="radio" name="result" required value={value} onChange={() => setChoice(value)} />
          {value === "yes" ? "Purchased" : "Not purchased"}</label>)}</div>
        {choice === "yes" && <label>Agreed purchase amount (₹)<input name="amount" type="number" min="0.01" max="999999999.99" step="0.01" inputMode="decimal" required /></label>}
        {choice === "no" && <p>This closes the pickup as unsuccessful. No payment will be recorded.</p>}
      </>}
      {panel === "Paid" && <label className="pu-paid">
        <input required type="checkbox" name="paid" /> I confirm {formatPrice(item.purchaseAmount)} has been paid to the customer.
      </label>}
      {panel === "cancelled" && <p>Cancel this pickup and update customer tracking?</p>}
      {panel === "unsuccessful" && <p>Close this pickup without a purchase?</p>}
      {panel === "delete" && <p>Delete this pickup from the dashboard and the customer’s Profile and Track pages? This cannot be undone.</p>}
      {undo && <>
        <p className="pu-prompt">{key === "all" ? "Reset all pickup steps to Request received? The original booking and device answers will be kept."
          : key === "Cancelled" ? "Reopen this request at its previous stage?"
          : "Undo “" + step[2] + "” and clear all later steps?"}</p>
        <p>Customer tracking will update. This cannot reverse payments or recall WhatsApp messages.</p>
      </>}
      <button className={destructive || choice === "no" ? "pu-danger" : "pu-primary"} type="submit">
        {busy ? "Saving…" : undo ? "Confirm undo" : choice === "no" ? "Confirm not purchased" : panel === "Scheduled" ? "Save assignment" : panel === "Picked up" ? "Save check" : panel === "Purchased" ? "Save purchase" : labels[panel]}
      </button>
      <button className="pu-failed" type="button" onClick={close}>Go back</button>
    </fieldset>
  </form>;
}

export function PickupCard({ item, rows, showToast }) {
  const [panel, setPanel] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const lock = useRef(false);
  const original = useRef(null);
  const result = outcomeFor(item);
  const level = progress(item);
  const history = { New:item.createdAt, ...item.history };
  const link = whatsappLink(item);
  const undo = panel?.startsWith("undo:");
  const summaries = [item.technician?.name, item.checkedCondition, item.purchaseAmount && formatPrice(item.purchaseAmount)];
  function open(value) { original.current = item; setError(""); setPanel(value); }

  async function run(action, message) {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    setError("");
    try {
      await action();
      open(null);
      showToast(item.id + " · " + message);
    } catch (e) {
      setError(e.message || "Couldn’t save. Check your connection and try again.");
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  function change(action, input) {
    if (action === "delete") return run(() => store.deletePickupAndWait(original.current), "Order deleted");
    const before = original.current;
    run(async () => {
      const ref = await resolveRemoteDocument("sell", String(item.id));
      await runTransaction(db, async tx => {
        const snapshot = await tx.get(ref);
        const latest = snapshot.data();
        if (!latest || latest.status !== before.status || latest.customerRevision !== before.customerRevision || latest.pickupRevision !== before.pickupRevision ||
            latest.noteAt !== before.noteAt || outcomeFor(latest) !== outcomeFor(before))
          throw new Error("This request changed. Close and check the latest status first.");
        tx.update(ref, pickupPatch(latest, action, new Date().toISOString(), input));
      });
    }, undo ? "Pickup steps updated" : "Update saved");
  }
  return <article className="pu-card" data-alert={"sell/" + item.id}>
    <div className="pu-heading">
      <div><small>{item.id}</small><h3>{item.model || item.category || "Device"}</h3></div>
      <button className="pu-view" onClick={() => open("details")}><i className="fa-solid fa-eye" /> View</button>
    </div>
    <CustomerChange item={item} />
    <div className="pu-summary">
      <div><i className="fa-solid fa-user" />{item.customerName || "Customer"}</div>
      <div><i className="fa-solid fa-calendar-day" />{[item.date && formatDate(item.date), item.timeSlot].filter(Boolean).join(" · ") || "Time not set"}</div>
      {item.location && <div><i className="fa-solid fa-location-dot" />{item.location}</div>}
    </div>
    <ol className="pu-progress" aria-label="Pickup progress">
      <li data-done="true"><i className="fa-solid fa-clipboard-check" /><div>Request received<small>{formatShortDateTime(history.New)}</small></div></li>
      {steps.map(([key, icon, title, label], index) => {
        const done = index < level;
        if (result && !done || key === "Paid" && !done) return null;
        return <li key={key} data-done={done}>
          <i className={"fa-solid fa-" + icon} />
          <div>{done ? key === "Purchased" ? "Purchased" : title : ["Assign technician","Check device","Purchase result"][index]}
            {done && <small>{[summaries[index],index === 0 && item.technician ? "" : formatShortDateTime(history[key])].filter(Boolean).join(" · ")}</small>}
            {done && index === 0 && item.technician && <Arrival technician={item.technician} />}
          </div>
          {done ? <button className="pu-undo" aria-label={"Undo " + title} onClick={() => open("undo:" + key)}>Undo</button>
            : index === level && <button onClick={() => open(key)}>{label}</button>}
        </li>;
      })}
      {item.status === "Cancelled" && <li><i className="fa-solid fa-circle-xmark" /><div>{outcomes[result].title}
        <small>{formatShortDateTime(history.Cancelled)}</small></div><button className="pu-undo" onClick={() => open("undo:Cancelled")}>Undo</button></li>}
    </ol>
    {!result && <div className="pu-pair">
      <button className="pu-primary" disabled={level !== 3 || busy} onClick={() => open("Paid")}>Complete order</button>
      <button className="pu-danger" disabled={level >= 3 || busy} onClick={() => open("cancelled")}>Cancel order</button>
    </div>}
    {(result || level > 0 || item.pickupRevision > 0) && <>
      {link && !busy ? <a className="pu-whatsapp" href={link}><i className="fa-brands fa-whatsapp" /> {level === 1 && !result ? "WhatsApp technician details" : "Send update on WhatsApp"}</a>
        : <p>{busy ? "Saving…" : "A valid mobile number is needed for WhatsApp."}</p>}
    </>}
    <div className="pu-secondary">
      {!result && level < 3 && <button onClick={() => open("unsuccessful")}>Unsuccessful pickup</button>}
      {(level > 0 || result) && <button aria-label="Undo all" onClick={() => open("undo:all")}><i aria-hidden="true" className="fa-solid fa-rotate-left" /> Undo all</button>}
    </div>
    <button className="pu-delete pu-delete-pickup" type="button" disabled={busy} onClick={() => open("delete")}>
      <i className="fa-solid fa-trash-can" aria-hidden="true" /> Delete pickup
    </button>
    {panel && <Sheet title={undo ? panel === "undo:all" ? "Undo all steps" : "Undo step" : labels[panel]} busy={busy} close={() => open(null)}>
      {panel === "details" ? <OrderDetails item={item} rows={rows} busy={busy}
        save={note => run(() => store.updateAndWait("sell", item.id, {note, noteAt:new Date().toISOString()}), "Update saved")}
        remove={() => open("delete")} /> :
        <PickupForm panel={panel} item={original.current} busy={busy} submit={change} close={() => open(null)} />}
      {error && <p className="pu-error" role="alert">{error}</p>}
    </Sheet>}
  </article>;
}
