// Plain messages for people using the site. Technical details stay in the console.
const MESSAGES = {
  "auth/popup-closed-by-user": "Sign-in was cancelled.",
  "auth/cancelled-popup-request": "Sign-in was cancelled.",
  "auth/user-cancelled": "Sign-in was cancelled.",
  "auth/popup-blocked":
    "Your browser blocked the Google window. Allow pop-ups for this site and try again.",
  "auth/network-request-failed": "Please check your internet connection and try again.",
  "auth/too-many-requests": "Too many attempts. Please wait a few minutes and try again.",
  "auth/user-disabled": "This account has been turned off.",
  "auth/user-token-expired": "Please sign in again.",
  "permission-denied": "We couldn't do that with this account. Please sign in again and retry.",
  unauthenticated: "Please sign in and try again.",
  unavailable: "Please check your internet connection and try again.",
};
const FALLBACK = "Something went wrong. Please try again.";

export function friendlyError(error, fallback = FALLBACK) {
  const code = error?.code;
  if (code) {
    return Object.hasOwn(MESSAGES, code) ? MESSAGES[code] : fallback;
  }
  // Errors without a code are our own sentences, unless a library wrote them.
  const message = error?.message;
  return message && !/fire(base|store)|undefined|null|is not|\bJSON\b/i.test(message)
    ? message
    : fallback;
}
