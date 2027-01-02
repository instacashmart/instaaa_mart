import { useEffect, useState } from "react";

const android = import.meta.env.MODE === "admin-app";
const groups = [
  ["Operations", [
    ["sell", "Pickups", "truck-fast", "#00785d"],
    ...(android ? [["buy", "Orders", "bag-shopping", "#00785d"]] : []),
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
  const [cloud, setCloud] = useState(false);
  const [live, setLive] = useState(() => android && !!window.AdminAlerts?.liveAlerts?.());
  useEffect(() => {
    if (!android) return;
    function showRequest({ detail }) {
      if (!ADMIN_TABS.some(tab => tab.key === detail?.tab)) return;
      setOpen(false);
      onSelect(detail.tab);
    }
    window.addEventListener("admin-request", showRequest);
    return () => window.removeEventListener("admin-request", showRequest);
  }, [onSelect]);
  useEffect(() => {
    if (!android || !open) return;
    const syncLive = () => {
      setLive(!!window.AdminAlerts?.liveAlerts?.());
      setCloud(!!window.AdminAlerts?.pushReady?.());
    };
    const timer = window.setInterval(syncLive, 2000);
    window.addEventListener("focus", syncLive);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", syncLive);
    };
  }, [open, live]);
  const current = ADMIN_TABS.find(item => item.key === active);
  return (
    <div className="admin-workspace">
      {android && (
        <nav className="apk-top" aria-label="Dashboard navigation">
          <button aria-pressed={active === "sell" && !open} onClick={() => {
            setOpen(false);
            onSelect("sell");
            window.scrollTo({top:0, behavior:"instant"});
          }}>
            <i className="fa-solid fa-table-cells-large" aria-hidden="true" /> Dashboard
          </button>
          <button aria-expanded={open} aria-controls="desk-menu" onClick={() => setOpen(!open)}>
            <i className={open ? "fa-solid fa-xmark" : "fa-solid fa-bars"} aria-hidden="true" />
            {open ? "Close" : "Menu"}
          </button>
        </nav>
      )}
      {android && open && <button className="apk-shade" aria-label="Close menu" onClick={() => setOpen(false)} />}
      <aside hidden={android && !open}>
        {!android && <button className="desk-toggle" aria-expanded={open} aria-controls="desk-menu" onClick={() => setOpen(!open)}>
          <i className="fa-solid fa-table-cells-large" /> Dashboard
          <i className={"fa-solid fa-chevron-" + (open ? "up" : "down")} />
        </button>}
        <nav id="desk-menu" aria-label="Admin sections" data-open={open}>
          {android && <section className="apk-alert-settings">
            <button type="button" role="switch" aria-label="Live alerts" aria-describedby="live-help" aria-checked={live} onClick={() => {
              window.AdminAlerts?.setLiveAlerts?.(!live);
              setLive(!live);
            }}>
              <i className="fa-solid fa-bell" style={{backgroundColor:"#00785d"}} />
              Live alerts <span aria-hidden="true" className="apk-switch" />
            </button>
            <p id="live-help">{live ? cloud ? "On · Cloud push connected." : "On · Customer requests can pop up outside the app." : "Off · Background checks are periodic. Turn on for live alerts."}</p>
            {live && !cloud && <>
              <button onClick={() => window.AdminAlerts?.statusSettings?.()}>Hide background notice</button>
              <p>Turn off only Background status in Android settings. Leave Customer requests on.</p>
            </>}
            <button onClick={() => window.AdminAlerts?.testOutside?.()}>Test outside the app</button>
            <p>The app will minimize. A test alert should appear in about 4 seconds.</p>
            <button onClick={() => window.AdminAlerts?.alertSettings?.()}>Notification settings ↗</button>
          </section>}
          {groups.map(([group, items]) => (
            <section key={group}>
              <h2>{group}</h2>
              {items.map(([key,label,icon,color]) => (
                <button key={key} aria-pressed={active === key}
                  onClick={() => { onSelect(key); setOpen(false); window.scrollTo({top:0, behavior:android ? "instant" : "auto"}); }}>
                  <i aria-hidden="true" style={{backgroundColor:color}} className={"fa-solid fa-" + icon} />
                  {label}{key !== "buy" && <span>{records[key]?.length || 0}</span>}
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

