import { getAnalytics, setAnalyticsCollectionEnabled } from "firebase/analytics";
import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signOut,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  // The live site signs in through its own address (proxied in vercel.json), so Google
  // shows instacashmart.in. Its /__/auth/handler must stay in the Google OAuth client.
  authDomain:
    import.meta.env.MODE === "production"
      ? "www.instacashmart.in"
      : import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

const requiredConfig = [
  "apiKey",
  "authDomain",
  "projectId",
  "appId",
];

const missingConfig = requiredConfig.filter((key) => !firebaseConfig[key]);

export const app =
  missingConfig.length === 0 ? initializeApp(firebaseConfig) : null;
export const auth = app ? getAuth(app) : null;
export const db = app ? getFirestore(app) : null;
export const ADMIN_UIDS = new Set([
  "vg1JJTvZB3NDhCDyRwUmXTn6EJm2",
]);
export const ADMIN_EMAILS = new Set(["instacashmart@gmail.com"]);
export const hasAdminAccess = (user, claims = {}) =>
  claims.admin === true ||
  ADMIN_UIDS.has(user?.uid) ||
  (claims.email_verified === true && ADMIN_EMAILS.has(user?.email?.trim().toLowerCase()));
export const authReady = auth
  ? new Promise((resolve, reject) => {
      let unsubscribe;
      let settled = false;
      const finish = (callback, value) => {
        if (settled) {
          return;
        }
        settled = true;
        unsubscribe?.();
        callback(value);
      };
      unsubscribe = onAuthStateChanged(
        auth,
        (user) => finish(resolve, user),
        (error) => finish(reject, error),
      );
      if (settled) {
        unsubscribe();
      }
    })
  : Promise.resolve(null);

export async function getFirebaseUser() {
  if (!auth) {
    return null;
  }
  await authReady;
  const user = auth.currentUser;
  return user && !user.isAnonymous ? user : null;
}

// Short sign-in names for existing admin accounts. A name only stands for the
// email; passwords are kept in Firebase Authentication, never in this code.
const ADMIN_USERNAMES = { instacash: "instacashmart@gmail.com" };
export const adminEmail = (login) => {
  const name = login.trim().toLowerCase();
  return Object.hasOwn(ADMIN_USERNAMES, name) ? ADMIN_USERNAMES[name] : login.trim();
};

export function signInAdmin(login, password) {
  if (!auth) {
    throw new Error("Sign-in is not available right now. Please try again later.");
  }
  return signInWithEmailAndPassword(auth, adminEmail(login), password);
}

// Emails the admin account a link for choosing its password.
export function sendAdminPasswordLink() {
  if (!auth) {
    throw new Error("Sign-in is not available right now. Please try again later.");
  }
  return sendPasswordResetEmail(auth, ADMIN_USERNAMES.instacash, {
    url: "https://www.instacashmart.in/admin",
  });
}

// Set only by the InstaCashMart Admin Android app (admin-apk/web/main.jsx), where
// Google's popup is blocked. Web callers can redirect if the popup is blocked.
let nativeGoogleSignIn = null;
export function setNativeGoogleSignIn(fn) {
  nativeGoogleSignIn = fn;
}

const redirectKey = "icm-google-redirect";
export async function startGoogleRedirect() {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({prompt: "select_account"});
  sessionStorage.setItem(redirectKey, "1");
  try {
    await signInWithRedirect(auth, provider);
  } catch (error) {
    sessionStorage.removeItem(redirectKey);
    throw error;
  }
}

let redirectResult;
export function googleReturn() {
  if (redirectResult) return redirectResult;
  try {
    if (!auth || !sessionStorage.getItem(redirectKey)) return null;
    sessionStorage.removeItem(redirectKey);
    redirectResult = getRedirectResult(auth);
    return redirectResult;
  } catch { return null; }
}

export function signInWithGoogle() {
  if (!auth) {
    throw new Error("Sign-in is not available right now. Please try again later.");
  }
  if (nativeGoogleSignIn) {
    return nativeGoogleSignIn();
  }
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  return signInWithPopup(auth, provider);
}

export async function signInCustomerWithGoogle() {
  if (!auth) {
    throw new Error("Sign-in is not available right now. Please try again later.");
  }
  const user = auth.currentUser;
  return user && !user.isAnonymous ? user : (await signInWithGoogle()).user;
}

export function signOutUser() {
  if (!auth) {
    throw new Error("Sign-in is not available right now. Please try again later.");
  }
  return signOut(auth);
}

export function signOutAdmin() {
  if (!auth) {
    throw new Error("Sign-in is not available right now. Please try again later.");
  }
  return signOut(auth);
}

if (!app) {
  console.error(
    `Firebase is disabled because configuration is missing: ${missingConfig.join(", ")}. ` +
      "Set the corresponding VITE_FIREBASE_* variables in the deployment environment.",
  );
}

let analytics;
export function setOptionalAnalytics(enabled) {
  if (!app || !firebaseConfig.measurementId) return;
  if (enabled && !analytics) analytics = getAnalytics(app);
  if (analytics) setAnalyticsCollectionEnabled(analytics, enabled);
}
