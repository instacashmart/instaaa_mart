import { CustomerChange } from "./CustomerChange";
import { useState } from "react";
import {
  formatDate,
  formatDateTime,
  formatShortDateTime,
  orderTitle,
} from "../../lib/format";
import { ORDER_STEPS, store } from "../../lib/store";

function StatusBadge({ type, item }) {
  if (item.status === "Cancelled") {
    return (
      <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-red-50 text-red-700 border border-red-200">
        Cancelled
      </span>
    );
  }
  const t = ORDER_STEPS[type];
  const r = t.find((n) => n.status === item.status) || t[0];
  const a = r === t[t.length - 1];
  return (
    <span
      className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${a ? "bg-brand-600 text-white border-brand-600" : "bg-brand-50 text-brand-700 border-brand-200"}`}
    >
      {r.label}
    </span>
  );
}

export function AdminOrderCard({ type, item, rows, showToast }) {
  const [busy, setBusy] = useState(false);
  // Shows the success message only once Firestore has confirmed the change.
  const run = async (action, successMessage) => {
    setBusy(true);
    try {
      await action();
      showToast(successMessage);
    } catch (error) {
      console.error(`Could not update ${item.id}:`, error);
      showToast(`${item.id} was not changed: ${error.message}`);
    } finally {
      setBusy(false);
    }
  };
  const onSetStatus = (i) => {
    const f = ORDER_STEPS[type].find((P) => P.status === i);
    run(
      () => store.setStatusAndWait(type, item.id, i),
      `${item.id}: ${f ? f.label : i}`,
    );
  };
  const onSaveNote = (note) =>
    run(
      () =>
        store.updateAndWait(type, item.id, {
          note,
          noteAt: new Date().toISOString(),
        }),
      `Update saved for ${item.id}`,
    );
  const confirmDelete = () => {
    const warning = type === "sell"
      ? `Permanently delete pickup ${item.id} (${item.model || "Device"})?\n\nThis removes the pickup from the dashboard and the customer’s Profile and Track pages. You cannot undo this.`
      : `Delete ${item.id}? This cannot be undone.`;
    if (!busy && window.confirm(warning)) {
      run(
        () => type === "sell" ? store.deletePickupAndWait(item) : store.removeAndWait(type, item.id),
        `${item.id} deleted`,
      );
    }
  };
  return (
    <article data-alert={import.meta.env.MODE === "admin-app" ? type + "/" + item.id : undefined} className="rounded-2xl border border-slate-200 p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-mono font-bold text-brand-700">
            {item.id}
          </p>
          <h3 className="text-sm font-bold text-slate-900 break-words">
            {orderTitle(type, item)}
          </h3>
          <p className="text-[11px] text-slate-400">
            {formatDateTime(item.createdAt)}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <StatusBadge type={type} item={item} />
          {type !== "sell" && <button
            type="button"
            onClick={confirmDelete}
            disabled={busy}
            aria-label="Delete"
            className="w-8 h-8 rounded-lg border border-slate-200 text-slate-400 hover:text-red-600 hover:border-red-300 transition disabled:opacity-50"
          >
            <i className="fa-solid fa-trash-can text-xs" />
          </button>}
        </div>
      </div>
      <CustomerChange item={item} />
      <div className="pickup-overview">
        <span><i className="fa-solid fa-user" />{item.customerName || "Customer"}</span>
        {item.date && <span><i className="fa-solid fa-calendar-day" />{formatDate(item.date)} {item.timeSlot}</span>}
        {item.location && <span><i className="fa-solid fa-location-dot" />{item.location}</span>}
      </div>
      <OrderTracker
        type={type}
        item={item}
        onSetStatus={onSetStatus}
        onSaveNote={onSaveNote}
        busy={busy}
      />
      <div className="order-sheet">
        {[
          ["Contact", "user", [0,1,6]],
          ["Pickup", "location-dot", [2,3,4,5]],
          ["Pricing", "indian-rupee-sign", [8,9,10,11,12]],
          ["Device condition", "clipboard-check", [7,...rows.map((_,i)=>i).slice(13)]]
        ].map(([title,icon,indices]) => {
          const fields = indices.map(i => rows[i]).filter(row => row && row[1]);
          return fields.length > 0 && <details key={title} open={title === "Contact" || title === "Pickup"}>
            <summary><i className={"fa-solid fa-" + icon} />{title}</summary>
            <dl>{fields.map(([label,value]) => <div key={label}>
              <dt>{label}</dt>
              <dd>{label === "Mobile" || label === "Email"
                ? <a href={(label === "Mobile" ? "tel:" : "mailto:") + value}>{value}</a> : value}</dd>
            </div>)}</dl>
          </details>;
        })}
      </div>
      {type === "sell" && (
        <div className="mt-4 flex justify-end border-t border-slate-100 pt-3">
          <button type="button" onClick={confirmDelete} disabled={busy}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-red-50 px-4 text-sm font-bold text-red-700 hover:bg-red-100 disabled:opacity-50">
            <i aria-hidden="true" className="fa-solid fa-trash-can" /> Delete pickup
          </button>
        </div>
      )}
    </article>
  );
}

function OrderTracker({ type, item, onSetStatus, onSaveNote, busy }) {
  const a = ORDER_STEPS[type];
  const disabled = item.status === "Cancelled";
  const i = Math.max(
    0,
    a.findIndex((j) => j.status === item.status),
  );
  const f = {
    New: item.createdAt,
    ...(item.history || {}),
  };
  const [P, setP] = useState(item.note || "");
  const c = () => {
    const j = a.filter((w) => f[w.status] || w.status === "New");
    onSetStatus(j[j.length - 1].status);
  };
  return (
    <div className="mt-3 pt-3 border-t border-slate-100">
      <div className="flex items-center justify-between gap-3 mb-3">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
          Order tracker
        </span>
        {disabled ? (
          <button
            type="button"
            onClick={c}
            disabled={busy}
            className="disabled:opacity-50 text-[11px] font-bold text-brand-700 hover:text-brand-800"
          >
            Reopen order
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onSetStatus("Cancelled")}
            disabled={busy}
            className="disabled:opacity-50 text-[11px] font-bold text-red-600 hover:text-red-700"
          >
            Cancel order
          </button>
        )}
      </div>
      <ol className="grid grid-cols-4 gap-1">
        {a.map((j, w) => {
          const F = !disabled && w <= i;
          return (
            <li key={j.status} className="relative">
              {w > 0 && (
                <span
                  className={`absolute top-4 right-1/2 w-full h-0.5 ${F ? "bg-brand-500" : "bg-slate-200"}`}
                />
              )}
              <button
                type="button"
                disabled={disabled || busy}
                onClick={() => onSetStatus(j.status)}
                title={`Mark as ${j.label}`}
                className={`relative w-full flex flex-col items-center gap-1 text-center group ${disabled ? "cursor-not-allowed opacity-50" : ""}`}
              >
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs transition ${F ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-400 group-hover:bg-slate-200"} ${!disabled && w === i ? "ring-4 ring-brand-100" : ""}`}
                >
                  <i className={`fa-solid ${j.icon}`} />
                </span>
                <span
                  className={`text-[11px] font-bold leading-tight ${F ? "text-slate-900" : "text-slate-400"}`}
                >
                  {j.label}
                </span>
                <span className="text-[10px] text-slate-400 min-h-[14px]">
                  {F && f[j.status] ? formatShortDateTime(f[j.status]) : ""}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      {disabled && (
        <p className="mt-2 text-[11px] font-semibold text-red-700 bg-red-50 rounded-lg px-3 py-2">
          Cancelled {formatShortDateTime(f.Cancelled)}
        </p>
      )}
      <div className="mt-3 flex flex-col sm:flex-row gap-2">
        <input
          value={P}
          onChange={(j) => setP(j.target.value)}
          aria-label="Update for customer"
          placeholder={
            type === "sell"
              ? "Update for customer, e.g. Technician Rohan (98765 43210) arriving 4–5 PM"
              : "Update for customer, e.g. Shipped via Delhivery, AWB 1234567890"
          }
          className="flex-1 px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-brand-500"
        />
        <button
          type="button"
          onClick={() => onSaveNote(P.trim())}
          disabled={busy}
          className="disabled:opacity-50 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
        >
          Save update
        </button>
      </div>
    </div>
  );
}
