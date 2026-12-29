import { PickupPriceNotice } from "./PickupPriceNotice";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { formatDate, formatPrice } from "../../lib/format";

const CONFETTI_COLORS = [
  "#10b981",
  "#34d399",
  "#059669",
  "#f59e0b",
  "#ffffff",
  "#6ee7b7",
];

// Deterministic 3D confetti burst: direction, spin and colour per piece.
const CONFETTI = Array.from({ length: 28 }, (_, i) => {
  const angle = (i / 28) * Math.PI * 2;
  const dist = 90 + ((i * 37) % 70);
  return {
    x: Math.round(Math.cos(angle) * dist),
    y: Math.round(Math.sin(angle) * dist * 0.7 - 40),
    z: ((i * 53) % 160) - 80,
    rx: 360 + ((i * 97) % 540),
    ry: 360 + ((i * 61) % 540),
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    w: i % 3 === 0 ? 6 : 8,
    h: i % 3 === 0 ? 6 : 12,
    round: i % 4 === 0,
    delay: (i % 5) * 0.03,
  };
});

// Pickup confirmation shown after a sell booking, with a 3D reveal.
export function BookingSuccess({ booking, estimate }) {
  const cardRef = useRef(null);
  // Desktop: tilt the ticket toward the pointer.
  const onMove = (ev) => {
    if (ev.pointerType !== "mouse" || !cardRef.current) {
      return;
    }
    const r = cardRef.current.getBoundingClientRect();
    const px = (ev.clientX - r.left) / r.width - 0.5;
    const py = (ev.clientY - r.top) / r.height - 0.5;
    cardRef.current.style.setProperty("--tx", `${(-py * 6).toFixed(2)}deg`);
    cardRef.current.style.setProperty("--ty", `${(px * 8).toFixed(2)}deg`);
  };
  const onLeave = () => {
    cardRef.current?.style.setProperty("--tx", "0deg");
    cardRef.current?.style.setProperty("--ty", "0deg");
  };
  const rows = [
    [
      "Order ID",
      <span key="id" className="bs-shimmer font-mono font-bold text-brand-700">
        {booking.id}
      </span>,
    ],
    [
      "Pickup date",
      formatDate(booking.date, {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    ],
    ["Time slot", booking.timeSlot],
    ["Location", booking.location],
    ["Pickup address", booking.address],
    ["Estimated price", estimate ? formatPrice(estimate) : ""],
  ].filter(([, v]) => v);
  return (
    <div className="bs-scene" onPointerMove={onMove} onPointerLeave={onLeave}>
      <section
        ref={cardRef}
        className="bs-card relative rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
      >
        <div className="text-center">
          <div className="bs-badge-wrap relative mx-auto w-20 h-20">
            <span className="bs-glow" aria-hidden="true" />
            <div className="bs-confetti" aria-hidden="true">
              {CONFETTI.map((c, i) => (
                <span
                  key={i}
                  style={{
                    "--x": `${c.x}px`,
                    "--y": `${c.y}px`,
                    "--z": `${c.z}px`,
                    "--rx": `${c.rx}deg`,
                    "--ry": `${c.ry}deg`,
                    "--cd": `${0.9 + c.delay}s`,
                    width: c.w,
                    height: c.h,
                    background: c.color,
                    borderRadius: c.round ? "50%" : "2px",
                  }}
                />
              ))}
            </div>
            <div className="bs-coin">
              <span className="bs-coin-face bs-coin-front">
                <i className="fa-solid fa-check" />
              </span>
              <span className="bs-coin-face bs-coin-back">
                <i className="fa-solid fa-truck-fast" />
              </span>
            </div>
          </div>
          <h2
            className="bs-flip text-xl sm:text-2xl font-extrabold text-slate-900 mt-6"
            style={{ "--d": "0.9s" }}
          >
            Your pickup is booked!
          </h2>
          <p
            className="bs-flip text-xs text-slate-500 mt-1.5"
            style={{ "--d": "1s" }}
          >
            Our pickup executive will call you before arriving.
          </p>
        </div>
        <div className="bs-board mt-6 rounded-2xl border border-slate-200 divide-y divide-slate-100 text-xs">
          {rows.map(([k, v], i) => (
            <div
              key={k}
              className="bs-row flex items-center justify-between gap-4 px-4 py-2.5 bg-white"
              style={{ "--d": `${1.15 + i * 0.12}s` }}
            >
              <span className="shrink-0 text-slate-500">{k}</span>
              <span className="min-w-0 break-words font-semibold text-slate-900 text-right">
                {v}
              </span>
            </div>
          ))}
        </div>
        <div className="bs-flip mt-3" style={{ "--d": `${1.15 + rows.length * 0.12}s` }}>
          <PickupPriceNotice />
        </div>
        <p
          className="bs-flip text-[11px] text-slate-400 mt-3 text-center"
          style={{ "--d": `${1.2 + rows.length * 0.12}s` }}
        >
          Save your order ID to track the pickup anytime from Track Pickup.
        </p>
        <div
          className="bs-flip mt-5 grid grid-cols-2 gap-3"
          style={{ "--d": `${1.3 + rows.length * 0.12}s` }}
        >
          <Link
            to={`/track?id=${encodeURIComponent(booking.id)}`}
            className="bs-key py-3 bg-brand-600 text-white text-sm font-bold rounded-xl hover:bg-brand-700 inline-flex items-center justify-center gap-2"
          >
            <i className="fa-solid fa-location-crosshairs text-xs" />
            Track Order
          </Link>
          <Link
            to="/"
            className="py-3 border border-slate-200 text-slate-700 text-sm font-bold rounded-xl hover:border-slate-400 hover:-translate-y-0.5 transition text-center"
          >
            Back to Home
          </Link>
        </div>
      </section>
    </div>
  );
}
