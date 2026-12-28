import { useEffect, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import { Logo } from "../Logo";
import asteroicLogo from "../../assets/logos/asteroic.png";
import { SearchSuggestions } from "./SearchSuggestions";
import { useApp } from "../../context/AppContext";
import { NavIcon } from "./NavIcon";

const sections = [
  [
    ["/", "Home", "home"],
    ["/devices", "Sell your item", "sell"],
    ["/track", "Track pickup", "track"],
    ["/brands", "All brands", "brands"],
  ],
  [
    ["/bikes-cars", "Buy bikes & cars", "car"],
    ["/bikes-cars/sell", "Sell a bike or car", "key"],
  ],
  [
    ["/how-it-works", "How it works", "guide"],
    ["/faqs", "FAQs", "help"],
    ["/reviews", "Customer reviews", "reviews"],
    ["/feedback", "Give feedback", "feedback"],
  ]
];

export function MobileDrawer({ open, onClose }) {
  const { market, setMarketQuery } = useApp();
  const closeButton = useRef(null);

  useEffect(() => {
    if (!open) return;
    const trigger = document.querySelector(".drawer-toggle");
    closeButton.current.focus({ preventScroll: true });
    return () => trigger?.focus({ preventScroll: true });
  }, [open]);

  function keepFocus(event) {
    if (event.key !== "Tab") return;
    const items = event.currentTarget.querySelectorAll("button:not(:disabled), input, a[href]");
    const first = items[0], last = items[items.length - 1];
    if (event.shiftKey && event.target === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && event.target === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <>
      {open && <div onClick={onClose} className="xl:hidden fixed inset-0 z-[60] bg-slate-900/45 backdrop-blur-sm" />}
      <aside role="dialog" aria-modal={open || undefined} aria-label="Menu"
        aria-hidden={!open} inert={open ? undefined : ""} onKeyDown={keepFocus}
        className={"menu-panel xl:hidden fixed top-0 right-0 z-[70] bg-white flex flex-col transition-transform duration-300 " + (open ? "" : "translate-x-full")}>
        <header>
          <Logo className="h-8" />
          <button ref={closeButton} type="button" onClick={onClose} aria-label="Close menu">
            <NavIcon name="close"/>
          </button>
        </header>
        <div className="menu-scroll">
          <label className="menu-find">
            <NavIcon name="search"/>
            <input type="search" value={market.query} onChange={event => setMarketQuery(event.target.value)}
              placeholder="Search devices or vehicles" aria-label="Search devices or vehicles" />
          </label>
          {market.query.trim() && (
            <div className="bg-white rounded-xl border border-slate-200 p-1 space-y-1">
              <SearchSuggestions query={market.query} onDone={onClose} />
            </div>
          )}
          <nav aria-label="Site menu">
            {sections.map(group => (
              <div className="menu-group" key={group[0][0]}>
                {group.map(([to, label, icon]) => (
                  <NavLink key={to} to={to} end onClick={onClose}>
                    <span className="menu-glyph" data-kind={icon}><NavIcon name={icon}/></span>
                    {label}
                    <NavIcon name="next"/>
                  </NavLink>
                ))}
              </div>
            ))}
          </nav>
        </div>
        <div className="menu-foot">
          <Link to="/devices" onClick={onClose}>Sell your item <NavIcon name="arrow"/></Link>
          <a href="https://asteroic.com" target="_blank" rel="noopener noreferrer">
            Powered by <img src={asteroicLogo} alt="" /> <strong>Asteroic</strong>
          </a>
        </div>
      </aside>
    </>
  );
}
