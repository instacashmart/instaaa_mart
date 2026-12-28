import { useState } from "react";
import { GoogleIcon } from "../GoogleIcon";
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
            <GoogleIcon />
            {isLoading ? "Connecting..." : "Continue with Google"}
          </button>
        </div>
      )}
    </Modal>
  );
}
