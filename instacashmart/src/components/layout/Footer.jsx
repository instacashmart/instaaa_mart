import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Logo } from "../Logo";
import { CityArt, LocationButton } from "../LocationGate";
import asteroicLogo from "../../assets/logos/asteroic.png";
import { sellCategoryPath } from "../../data/sellBrands";
import { NavIcon } from "./NavIcon";
import "./footer.css";

const sections = [
  ["Sell a device", [
    ["Phones", sellCategoryPath("phone")],
    ["Laptops", sellCategoryPath("laptop")],
    ["Tablets", sellCategoryPath("tablet")],
    ["Smartwatches", sellCategoryPath("smartwatch")],
    ["Earbuds", sellCategoryPath("earbuds")],
    ["Gaming consoles", sellCategoryPath("console")],
    ["Cameras", sellCategoryPath("camera")],
  ]],
  ["Explore", [
    ["Browse brands", "/brands"],
    ["Sell a bike or car", "/bikes-cars/sell"],
    ["Shop bikes and cars", "/bikes-cars"],
    ["How it works", "/how-it-works"],
    ["Why InstaCashMart", "/#why-us"],
    ["Seller reviews", "/reviews"],
  ]],
  ["Help and account", [
    ["Track a pickup", "/track"],
    ["My profile", "/profile"],
    ["Frequently asked questions", "/faqs"],
    ["Share feedback", "/feedback"],
  ]],
];

function FooterLinks({ title, links, art, compact }) {
  const list = <ul>{links.map(([label, path]) => (
    <li key={path}><Link to={path}>{label}</Link></li>
  ))}</ul>;
  const heading = <><NavIcon name={art} />{title}</>;
  return compact ? (
    <details className="foot-links">
      <summary>{heading}<i aria-hidden="true" className="fa-solid fa-plus" /></summary>
      {list}
    </details>
  ) : <div className="foot-links"><h3>{heading}</h3>{list}</div>;
}

export function Footer() {
  const { pathname } = useLocation();
  const accountPage = ["/track", "/profile"].includes(pathname);
  const [compact, setCompact] = useState(() => matchMedia("(max-width: 700px)").matches);
  useEffect(() => {
    const media = matchMedia("(max-width: 700px)");
    const sync = () => setCompact(media.matches);
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  return (
    <footer className="site-footer">
      <div className="foot-wrap">
        {pathname !== "/track" && <Link className="foot-banner" to="/track">
          <div>
            <h2>Track your pickup</h2>
            <p>Use your order ID</p>
            <span className="foot-action">Check status <i className="fa-solid fa-arrow-right" aria-hidden="true" /></span>
          </div>
          <div className="foot-journey" aria-hidden="true">
            <svg viewBox="0 0 320 130" fill="none">
              <path d="M302 82C260 148 202 27 149 56S220 140 42 108" stroke="#389777" strokeWidth="3" strokeDasharray="6 9" strokeLinecap="round" />
            </svg>
            <CityArt name="pin" /><CityArt name="scooter" />
          </div>
        </Link>}
        <div className="foot-main">
          <div className="foot-brand">
            <Link to="/"><Logo className="h-11" /></Link>
            <p>Free doorstep pickup for your used devices. Get paid after inspection.</p>
            <LocationButton icon={<NavIcon name="track" />} />
          </div>
          <nav aria-label="Footer">
            {sections.map(([title, links], index) => <FooterLinks compact={compact} art={["sell","brands","help"][index]} key={title} title={title} links={links} />)}
          </nav>
        </div>
        <div className="foot-meta">
          {!accountPage && <button className="foot-top" type="button" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}>
            Back to top <i aria-hidden="true" className="fa-solid fa-arrow-up" />
          </button>}
          <small>© {new Date().getFullYear()} InstaCashMart</small>
          <div className="foot-policy">
          <button type="button" onClick={() => window.dispatchEvent(new Event("cookie-settings"))}>Cookie settings</button>
          <Link to="/privacy">Privacy policy</Link>
          <Link to="/terms">Terms</Link>
          </div>
          <a href="https://asteroic.com" target="_blank" rel="noopener noreferrer">
            Powered by <img src={asteroicLogo} alt="" /> <strong>Asteroic</strong>
          </a>

        </div>
      </div>
    </footer>
  );
}
