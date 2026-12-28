import { Link, useLocation } from "react-router-dom";
import { Logo } from "../Logo";
import { LocationButton } from "../LocationGate";
import asteroicLogo from "../../assets/logos/asteroic.png";
import { sellCategoryPath } from "../../data/sellBrands";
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
    ["Admin panel", "/admin"],
  ]],
];

function FooterLinks({ title, links }) {
  return (
    <div className="foot-links">
      <h3>{title}</h3>
      <ul>
        {links.map(([label, path]) => (
          <li key={path}><Link to={path}>{label}</Link></li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const { pathname } = useLocation();
  return (
    <footer className="site-footer">
      <div className="foot-wrap">
        {pathname !== "/track" && <div className="foot-banner">
          <svg viewBox="0 0 80 72" aria-hidden="true" width="80" height="72">
            <path d="M6 29 35 15l29 14-29 15Z" fill="#a9ecc4"/>
            <path d="m6 29 29 15v26L6 55Z" fill="#51cf91"/>
            <path d="M35 44 64 29v26L35 70Z" fill="#198b63"/>
            <path d="m17 24 8-4 29 14v13l-8 4V38Z" fill="#ffefb4"/>
            <path d="M58 42C52 35 41 25 41 17a17 17 0 1 1 34 0c0 8-11 18-17 25Z" fill="#004d39" stroke="#e2faed" strokeWidth="3"/>
            <circle cx="58" cy="17" r="6" fill="#e2faed"/>
          </svg>
          <div>
            <h2>Already booked a pickup?</h2>
            <p>Check the status with your order ID.</p>
          </div>
          <Link to="/track">Track my pickup <span aria-hidden="true">→</span></Link>
        </div>}
        <div className="foot-main">
          <div className="foot-brand">
            <Link to="/"><Logo className="h-11" /></Link>
            <p>Free doorstep pickup for your used devices. Get paid after inspection.</p>
            <LocationButton />
          </div>
          <nav aria-label="Footer">
            {sections.map(([title, links]) => <FooterLinks key={title} title={title} links={links} />)}
          </nav>
        </div>
        <div className="foot-meta">
          <small>© {new Date().getFullYear()} InstaCashMart Technologies Pvt. Ltd.</small>
          <button type="button" onClick={() => window.dispatchEvent(new Event("cookie-settings"))}>Cookie settings</button>
          <Link to="/privacy">Privacy policy</Link>
          <Link to="/terms">Terms</Link>
          <a href="https://asteroic.com" target="_blank" rel="noopener noreferrer">
            Powered by <img src={asteroicLogo} alt="" /> <strong>Asteroic</strong>
          </a>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}>
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
