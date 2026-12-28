import { Link, useLocation } from "react-router-dom";
import { NavIcon } from "./NavIcon";

const tabs = [
  ["/", "Home", "home"],
  ["/devices", "Sell", "sell"],
  ["/track", "Track", "track"],
  ["/profile", "Profile", "profile"],
];

export function BottomNav() {
  const { pathname } = useLocation();
  const index = /^\/(sell-|brand|bikes|cars|accessories)/.test(pathname) ? 1 :
    tabs.findIndex(([url]) => pathname === url);
  return (
    <nav aria-label="Main" className="tab-glass kinetic" style={{ "--tab": index }}>
      {index >= 0 && <div aria-hidden="true" className="tab-light" />}
      {tabs.map(([to, name, icon], i) => (
        <Link to={to} key={to} aria-current={i === index ? "page" : undefined}>
          <NavIcon name={icon} />
          <span>{name}</span>
        </Link>
      ))}
    </nav>
  );
}
