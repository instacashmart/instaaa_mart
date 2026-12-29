import { Analytics } from "@vercel/analytics/react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { setOptionalAnalytics } from "../firebase";
import "./cookie.css";

const key = "icm.analytics.v1";
let memory;
function saved() {
  try { return localStorage.getItem(key) || memory; } catch { return memory; }
}

function publicPage(event) {
  // The script can remain loaded after consent is withdrawn.
  if (saved() !== "allow") return null;
  const url = new URL(event.url, window.location.origin);
  if (/^\/admin(?:\/|$)/i.test(url.pathname)) return null;
  return { ...event, url: url.origin + url.pathname };
}

export function CookieChoice({ hidden }) {
  const { pathname } = useLocation();
  const [choice, setChoice] = useState(saved);
  const [editing, setEditing] = useState(false);
  useEffect(() => {
    const open = () => setEditing(true);
    const sync = event => {
      if (event.key === key || event.key === null) {
        memory = event.newValue;
        setChoice(saved());
      }
    };
    window.addEventListener("cookie-settings", open);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("cookie-settings", open);
      window.removeEventListener("storage", sync);
    };
  }, []);
  useEffect(() => setOptionalAnalytics(choice === "allow"), [choice]);
  function choose(value) {
    memory = value;
    try { localStorage.setItem(key, value); } catch {}
    setChoice(value);
    setEditing(false);
  }
  const analytics = choice === "allow" && import.meta.env.PROD &&
    !/^\/admin(?:\/|$)/i.test(pathname) &&
    <Analytics route={pathname} path={pathname} beforeSend={publicPage} />;
  if (hidden || (!editing && (choice || /^\/(privacy|terms)/.test(pathname)))) return analytics;
  return <>{analytics}<aside className="cookie-card" aria-labelledby="cookie-title">
    <div>
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r="32" fill="#ddf7ea"/>
        <path d="M33 9A23 23 0 1 0 55 33Q45 34 44 24Q33 23 33 9" fill="#bd6728"/>
        <path d="M33 7A22 22 0 1 0 55 30Q45 31 44 21Q33 20 33 7" fill="#ffc370"/>
        <g fill="#633619"><circle cx="23" cy="21" r="4"/><circle cx="20" cy="36" r="3"/><circle cx="36" cy="41" r="4"/><circle cx="34" cy="29" r="3"/></g>
        <path d="M48 6q0 7 7 7-7 0-7 7 0-7-7-7 7 0 7-7" fill="#00805c"/>
      </svg>
      <h2 id="cookie-title">Your cookie choices</h2>
    </div>
    <p>Essential storage keeps you signed in and remembers your city. May we also use analytics cookies to see how people use the site? <Link to="/privacy" onClick={() => setEditing(false)}>Privacy policy</Link></p>
    <div>
      <button onClick={() => choose("essential")}>Essential only</button>
      <button onClick={() => choose("allow")}>Allow analytics</button>
    </div>
  </aside></>;
}
