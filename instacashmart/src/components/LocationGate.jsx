import { useState, useRef, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { CITIES } from "../data/site";
import pickup from "../assets/pickup.webp";
import { Logo } from "./Logo";

const toRadians = (degrees) => (degrees * Math.PI) / 180;

// Straight-line distance in km between two { lat, lng } points.
function distanceKm(a, b) {
  const h =
    Math.sin(toRadians(b.lat - a.lat) / 2) ** 2 +
    Math.cos(toRadians(a.lat)) *
      Math.cos(toRadians(b.lat)) *
      Math.sin(toRadians(b.lng - a.lng) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

// The closest service location that covers this point, if any.
function findServiceCity(point) {
  return CITIES.map((city) => ({ city, km: distanceKm(point, city) }))
    .filter(({ city, km }) => km <= city.radiusKm)
    .sort((a, b) => a.km - b.km)[0]?.city;
}

export function LocationButton() {
  const { city, setModal } = useApp();
  return (
    <button type="button" className="change-city" onClick={() => setModal("city")}
      aria-label={"Change pickup city, currently " + city}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
      </svg>
      {city} <span aria-hidden="true">⌄</span>
    </button>
  );
}

export function LocationGate() {
  const { city: current, setCity, closeModal } = useApp();
  const [query, setQuery] = useState("");
  const active = useRef(true);
  const title = useRef(null);
  useEffect(() => {
    active.current = true;
    title.current?.focus({ preventScroll: true });
    const escape = e => { if (current && e.key === "Escape") closeModal(); };
    document.addEventListener("keydown", escape);
    return () => {
      active.current = false;
      document.removeEventListener("keydown", escape);
    };
  }, [current, closeModal]);
  const results = CITIES.filter(c => (c.name === "Pondicherry" ? "Pondicherry Puducherry" : c.name)
    .toLowerCase().includes(query.trim().toLowerCase()));
  const [checking, setChecking] = useState(false);
  const [message, setMessage] = useState("");

  const detect = () => {
    if (!navigator.geolocation) {
      setMessage(
        "Location is unavailable. Select a city below.",
      );
      return;
    }
    setChecking(true);
    setMessage("");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        if (!active.current) return;
        setChecking(false);
        const city = findServiceCity({
          lat: coords.latitude,
          lng: coords.longitude,
        });
        if (city) {
          setCity(city.name);
        } else {
          setMessage("Sorry, our service is not available in your area yet.");
        }
      },
      (error) => {
        if (!active.current) return;
        setChecking(false);
        setMessage(
          error.code === error.PERMISSION_DENIED
            ? "Location is off. You can still choose your city below."
            : "We couldn’t locate you. Choose a city below or try again.",
        );
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
    );
  };

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="locationGateTitle" className="place">
      <div className="place-wrap">
        <div className="place-art">
          <Logo className="place-logo" />
          <img className="city-scene" src={pickup} alt="" />
        </div>
        <div className="place-form">
          {current && <button type="button" onClick={closeModal} className="place-close" aria-label="Cancel city change">×</button>}
          <h1 ref={title} tabIndex={-1} id="locationGateTitle">Where should we pick up?</h1>
          <p>Choose your city for free doorstep pickup.</p>
          <button type="button" className="primary locate" onClick={detect} disabled={checking}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3"/>
            </svg>
            {checking ? "Finding your city…" : "Use my current location"}
          </button>
          <p role="status">{message}</p>
          <form onSubmit={e => {
            e.preventDefault();
            if (results.length === 1) setCity(results[0].name);
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" aria-hidden="true">
              <circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>
            </svg>
            <input type="search" aria-label="Search pickup cities" placeholder="Search cities"
              value={query} onChange={e => setQuery(e.target.value)} />
          </form>
          <ul className="places">
            {results.map(c => (
              <li key={c.name}>
                <button type="button" aria-pressed={current === c.name} onClick={() => setCity(c.name)}>
                  {c.name}<span aria-hidden="true">{current === c.name ? "✓" : "›"}</span>
                </button>
              </li>
            ))}
          </ul>
          {!results.length && <p role="status">We don’t serve that city yet. <button onClick={() => setQuery("")}>See all cities</button></p>}
        </div>
      </div>
    </div>
  );
}
