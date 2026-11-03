import { useState } from "react";
import { CloseButton, Modal } from "../Modal";
import { useApp } from "../../context/AppContext";

export function LoginModal() {
  const { modal, closeModal, login, logout, user } = useApp();
  const [isLoading, setIsLoading] = useState(false);
  const handleSignIn = async () => {
    setIsLoading(true);
    try {
      await login();
    } finally {
      setIsLoading(false);
    }
  };
  const handleSignOut = async () => {
    setIsLoading(true);
    try {
      await logout();
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <Modal
      open={modal === "login"}
      onClose={closeModal}
      className="max-w-sm p-6"
    >
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <h3 className="text-base font-bold text-slate-900">
          {user ? "Your profile" : "Sign in to InstaCashMart"}
        </h3>
        <CloseButton onClick={closeModal} small />
      </div>
      {user ? (
        <div className="mt-5">
          <div className="flex items-center gap-3">
            {user.photoURL ? (
              <img
                src={user.photoURL}
                alt=""
                className="h-12 w-12 rounded-full"
              />
            ) : (
              <div className="h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                <i className="fa-solid fa-user" />
              </div>
            )}
            <div className="min-w-0">
              <p className="text-sm font-bold text-slate-900 truncate">
                {user.displayName || "Google user"}
              </p>
              {user.email && (
                <p className="text-xs text-slate-500 truncate">{user.email}</p>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            disabled={isLoading}
            className="w-full mt-5 border border-slate-300 hover:bg-slate-50 disabled:opacity-60 text-slate-700 font-bold text-xs py-3 rounded-xl transition"
          >
            {isLoading ? "Please wait..." : "Sign out"}
          </button>
        </div>
      ) : (
        <div className="mt-5">
          <p className="text-xs text-slate-500 mb-4">
            Sign in with your Google account to access your profile.
          </p>
          <button
            type="button"
            onClick={handleSignIn}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-3 border border-slate-300 hover:bg-slate-50 disabled:opacity-60 text-slate-700 font-bold text-xs py-3 rounded-xl transition"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 48 48"
              className="h-4 w-4"
            >
              <path
                fill="#EA4335"
                d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
              />
              <path
                fill="#4285F4"
                d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.76 7.18l7.73 6C44.42 38.04 46.98 31.89 46.98 24.55Z"
              />
              <path
                fill="#FBBC05"
                d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.89.93 7.57 2.56 10.78l7.97-6.19Z"
              />
              <path
                fill="#34A853"
                d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.15 1.45-4.9 2.3-8.18 2.3-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"
              />
            </svg>
            {isLoading ? "Connecting..." : "Continue with Google"}
          </button>
        </div>
      )}
    </Modal>
  );
}
