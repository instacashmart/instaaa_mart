import { NavIcon } from "./NavIcon";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { LogoLink } from "../Logo";
import { LocationButton } from "../LocationGate";
import { SearchSuggestions, useSellSearch } from "./SearchSuggestions";
import { useApp } from "../../context/AppContext";

export function DeviceSearch() {
  const { market, setMarketQuery } = useApp();
  const { go } = useSellSearch();

  const [x, setX] = useState(false);
  const lRef = useRef(null);
  useEffect(() => {
    const w = (F) => {
      if (lRef.current && !lRef.current.contains(F.target)) {
        setX(false);
      }
    };
    document.addEventListener("click", w);
    return () => document.removeEventListener("click", w);
  }, []);
  const j = (w) => {
    w.preventDefault();
    setX(false);
    document.activeElement?.blur();
    go(market.query);
  };
  return (
    <form ref={lRef} className="device-search" role="search" onSubmit={j}
      onKeyDown={event => { if (event.key === "Escape") { event.preventDefault(); setX(false); event.target.blur(); } }}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setX(false); }}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="10" cy="10" r="7" /><path d="m15 15 6 6" />
      </svg>
      <input type="search" autoComplete="off" value={market.query}
        onChange={event => { setMarketQuery(event.target.value); setX(true); }}
        onFocus={() => setX(true)} onClick={() => setX(true)}
        placeholder="Search by model or brand" aria-label="Search devices and vehicles" />
      <button type="submit" aria-label="Search">
        <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 12h16m-7-7 7 7-7 7" />
        </svg>
      </button>
      {x && (
        <div className="search-results">
          <SearchSuggestions query={market.query} onDone={() => setX(false)} />
        </div>
      )}
    </form>
  );
}

export function Header({ onToggleDrawer, drawerOpen }) {
  const { user } = useApp();
  const { pathname } = useLocation();
  const home = pathname === "/";
  const highlight = event => {
    const nav = event.currentTarget;
    const item = event.target.closest("a");
    if (!item) return;
    nav.style.setProperty("--left", item.offsetLeft + "px");
    nav.style.setProperty("--width", item.offsetWidth + "px");
  };
  return (
    <header className="app-bar">
      <div className="app-row">
        <LogoLink />
        <nav aria-label="Website" onPointerOver={highlight} onFocus={highlight}>
          <NavLink to="/devices">Sell</NavLink>
          <NavLink to="/bikes-cars">Bikes &amp; cars</NavLink>
          <NavLink to="/how-it-works">How it works</NavLink>
          <NavLink to="/track" className="track-link"><NavIcon name="track" />Track pickup</NavLink>
        </nav>
        <LocationButton />
        <Link to="/profile" className="account-link">
          <NavIcon name="profile" />
          {user ? "Profile" : "Sign in"}
        </Link>
        <button type="button" className="drawer-toggle" onClick={onToggleDrawer} aria-label="Menu" aria-expanded={drawerOpen}>
          <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d={drawerOpen ? "M5 5l14 14M19 5 5 19" : "M3 6h18M3 12h18M3 18h18"} />
          </svg>
        </button>
      </div>
      {!home && !["/track", "/devices", "/how-it-works"].includes(pathname) && <div className="compact-search"><DeviceSearch /></div>}
    </header>
  );
}
