import "./navigation.css";

const drawings = {
  home: <>
    <path className="wash" d="M3 10.5q0-1.2 1-2L10.5 3q1.5-1.2 3 0L20 8.5q1 .8 1 2v8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18.5Z"/>
    <path d="M9.5 21v-5a2.5 2.5 0 0 1 5 0v5"/>
  </>,
  sell: <>
    <circle className="wash" cx="12" cy="8" r="6.7"/>
    <path strokeWidth="1.55" d="M9.8 4.8h4.6M9.8 7.2h4.6M11 4.8c3.1 0 3.1 4.4-.9 4.4l3.1 2.6"/>
    <path d="M2 17h4l3 1.6h4.5l5.7-2.9c2.3-1.1 3.7 1.6 1.6 3L15 22H8l-3-1.6H2"/>
  </>,
  track: <>
    <path className="pin-shadow" d="M6 16.5c-5 1.1-5 3.4.4 4.5a29 29 0 0 0 11.2 0c5.4-1.1 5.4-3.4.4-4.5"/>
    <g className="pin-head">
      <path className="wash" d="M18.5 8.5C18.5 13 12 18 12 18S5.5 13 5.5 8.5a6.5 6.5 0 0 1 13 0Z"/>
      <circle cx="12" cy="8.5" r="2.15"/>
    </g>
  </>,
  profile: <>
    <circle className="wash" cx="12" cy="7.4" r="4.5"/>
    <path className="wash" d="M3.5 19.3C4.3 15.7 7.6 14 12 14s7.7 1.7 8.5 5.3Q21 21 19 21H5q-2 0-1.5-1.7Z"/>
  </>,
  car: <>
    <path className="wash" d="M3 17v-4q0-1.6 1.5-3L7 5.5q.5-1 2-1h6q1.5 0 2 1l2.5 4.5q1.5 1.4 1.5 3v4q0 1-1 1H4q-1 0-1-1Z"/>
    <path d="M4.5 10h15M6.5 14h2m7 0h2M5 18v2m14-2v2"/>
  </>,
  key: <>
    <path className="wash" d="M13 14.5a6.3 6.3 0 1 0-3.5-3.6L2.7 17.7V21H7v-3h3v-1Z"/>
    <circle cx="16.5" cy="7.5" r="1.4"/>
  </>,
  brands: <>
    <rect className="wash" x="3" y="3" width="7" height="7" rx="2"/>
    <circle cx="17.5" cy="6.5" r="3.5"/>
    <rect x="3" y="14" width="7" height="7" rx="2"/>
    <rect className="wash" x="14" y="14" width="7" height="7" rx="2"/>
  </>,
  guide: <>
    <rect className="wash" x="4" y="4" width="16" height="17" rx="3"/>
    <rect x="9" y="2" width="6" height="4" rx="1.5" fill="white"/>
    <path d="m8 13 2.6 2.6L16 10"/>
  </>,
  help: <>
    <circle className="wash" cx="12" cy="12" r="9.5"/>
    <path d="M9 9a3.1 3.1 0 1 1 4.8 2.6Q12 12.5 12 14m0 3h.01"/>
  </>,
  reviews: <path className="wash" d="M11 3q1-1.8 2 0l2.4 5 5.4.8q1.9.3.5 1.7l-3.9 3.9.9 5.3q.3 2-1.4 1.1L12 18.2l-4.9 2.6q-1.7.9-1.4-1.1l.9-5.3-3.9-3.9q-1.4-1.4.5-1.7L8.6 8Z"/>,
  feedback: <>
    <path className="wash" d="M7 3.5h10A4.5 4.5 0 0 1 21.5 8v6a4.5 4.5 0 0 1-4.5 4.5h-6L5 22v-4a4.5 4.5 0 0 1-2.5-4V8A4.5 4.5 0 0 1 7 3.5Z"/>
    <path d="M7.5 9h9m-9 4H13"/>
  </>,
  close: <path d="M5 5l14 14M19 5 5 19"/>,
  search: <><circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/></>,
  next: <path d="m9 5 7 7-7 7"/>,
  arrow: <path d="M4 12h16m-7-7 7 7-7 7"/>
};

export function NavIcon({ name }) {
  return <svg className="nav-art" data-icon={name} width="24" height="24" viewBox="0 0 24 24"
    aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.85"
    strokeLinecap="round" strokeLinejoin="round">{drawings[name]}</svg>;
}
