import { useEffect, useState } from "react";
import logo from "../assets/logo.png";

export function IntroSplash() {
  const [phase, setPhase] = useState(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return "done";
    try {
      if (sessionStorage.getItem("cn-intro-seen")) return "done";
    } catch { /* Storage is optional. */ }
    return "show";
  });
  useEffect(() => {
    if (phase === "done") return;
    try { sessionStorage.setItem("cn-intro-seen", "1"); } catch {}
    const exit = () => setPhase("fade");
    const timer = setTimeout(phase === "show" ? exit : () => setPhase("done"),
      phase === "show" ? 2010 : 360);
    const escape = e => { if (e.key === "Escape") exit(); };
    window.addEventListener("keydown", escape);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", escape);
    };
  }, [phase]);
  if (phase === "done") return null;
  return (
    <button type="button" autoFocus aria-label="Skip InstaCashMart introduction" className={"welcome " + phase} onClick={() => setPhase("fade")}>
      <span className="launch" aria-hidden="true">
        <svg viewBox="0 0 300 240" fill="none">
          <defs>
            <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#c7ff9f"/><stop offset=".52" stopColor="#19cf84"/><stop offset="1" stopColor="#00755b"/>
            </linearGradient>
            <linearGradient id="gold" x2=".65" y2="1">
              <stop stopColor="#fff5bb"/><stop offset=".6" stopColor="#ffcf54"/><stop offset="1" stopColor="#ee9423"/>
            </linearGradient>
          </defs>
          <g className="launch-phone">
            <rect x="105" y="38" width="90" height="162" rx="22" fill="#053f33"/>
            <rect x="109" y="40" width="85" height="156" rx="20" fill="url(#glass)" stroke="#fff" strokeWidth="2"/>
            <rect x="138" y="47" width="27" height="7" rx="4" fill="#053f33"/>
            <path d="M133 117l13 13 26-29" stroke="white" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <path className="launch-trail" pathLength="1" d="M191 80C331 30 272 120 152 157S-27 177 90 105" stroke="#00b272" strokeWidth="4" strokeLinecap="round"/>
          <g className="launch-coin">
            <circle cx="150" cy="120" r="49" fill="#cf761a"/>
            <circle cx="150" cy="117" r="48" fill="url(#gold)" stroke="#fff6c2" strokeWidth="3"/>
            <circle cx="150" cy="117" r="39" stroke="#dd9224" strokeWidth="2"/>
            <path d="M134 96h32m-32 14h32m-22-14c21 0 20 26-9 26l22 20" stroke="#92500e" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <path className="launch-flare" d="M207 48q0 20 19 20-19 0-19 20 0-20-19-20 19 0 19-20M91 143q0 12 13 12-13 0-13 13 0-13-13-13 13 0 13-12" fill="#009664"/>
        </svg>
        <img src={logo} alt="" fetchPriority="high" />
      </span>
      <span className="skip">Skip →</span>
    </button>
  );
}
