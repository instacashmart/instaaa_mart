import { Link } from "react-router-dom";

// Round outlined left arrow used as the "Back to Home" button. Draws in the text colour.
export function BackArrowIcon({ className = "w-9 h-9" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="9.25" />
      <path d="M15.75 12H8.25M11.25 9l-3 3 3 3" />
    </svg>
  );
}

export function BackToHome() {
  return (
    <div className="max-w-7xl mx-3 sm:mx-4 xl:mx-auto mt-4">
      <Link
        to="/"
        aria-label="Back to Home"
        title="Back to Home"
        className="inline-flex rounded-full text-slate-900 hover:text-brand-600 hover:-translate-x-0.5 transition"
      >
        <BackArrowIcon />
      </Link>
    </div>
  );
}
