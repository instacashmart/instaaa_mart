import { useState } from "react";

const groups = [
  ["Operations", [
    ["sell", "Pickups", "truck-fast", "#00785d"],
    ["models", "Models & prices", "mobile-screen-button", "#3066bb"],
  ]],
  ["Customers", [
    ["feedback", "Feedback", "comments", "#7351b6"],
    ["reviews", "Reviews", "star", "#ac6100"],
  ]],
  ["Vehicles", [
    ["bikes", "Bikes", "motorcycle", "#1661ad"],
    ["cars", "Cars", "car-side", "#008377"],
    ["vehicles", "Seller listings", "rectangle-list", "#b65433"],
    ["vehicleLeads", "Buyer enquiries", "phone-volume", "#8651ac"],
  ]],
];

export const ADMIN_TABS = groups.flatMap(([, items]) =>
  items.map(([key, label, icon, color]) => ({key, label, icon, color})));

export function AdminWorkspace({records, active, onSelect, email, busy, onSignOut, children}) {
  const [open, setOpen] = useState(false);
  const current = ADMIN_TABS.find(item => item.key === active);
  return (
    <div className="admin-workspace">
      <aside>
        <button className="desk-toggle" aria-expanded={open} aria-controls="desk-menu" onClick={() => setOpen(!open)}>
          <i className="fa-solid fa-table-cells-large" /> Dashboard
          <i className={"fa-solid fa-chevron-" + (open ? "up" : "down")} />
        </button>
        <nav id="desk-menu" aria-label="Admin sections" data-open={open}>
          {groups.map(([group, items]) => (
            <section key={group}>
              <h2>{group}</h2>
              {items.map(([key,label,icon,color]) => (
                <button key={key} aria-pressed={active === key}
                  onClick={() => { onSelect(key); setOpen(false); window.scrollTo(0,0); }}>
                  <i aria-hidden="true" style={{backgroundColor:color}} className={"fa-solid fa-" + icon} />
                  {label}<span>{records[key]?.length || 0}</span>
                </button>
              ))}
            </section>
          ))}
        </nav>
      </aside>
      <div className="desk-body">
        <header>
          <h1><i className={"fa-solid fa-" + current.icon} style={{color:current.color}} />{current.label}</h1>
          <div><span>{email}</span><button disabled={busy} onClick={onSignOut}>
            <i className="fa-solid fa-arrow-right-from-bracket"/> Sign out
          </button></div>
        </header>
        {children}
      </div>
    </div>
  );
}

