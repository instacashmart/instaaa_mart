import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { onAuthStateChanged } from "firebase/auth";
import {
  ACCESSORY_CATEGORIES,
  makeProduct,
} from "../data/accessories";
import { CITIES } from "../data/site";
import { auth, googleReturn, signInWithGoogle, signOutUser, startGoogleRedirect } from "../firebase";
import { useFirestoreErrors, useStoreList } from "../lib/store";
import { friendlyError } from "../lib/errors";

const AppContext = createContext(null);

// Kept for the browser session, like the opening animation.
const LOCATION_KEY = "cn-location";

// The chosen service location, or "" until the visitor picks one.
function savedLocation() {
  try {
    const name = sessionStorage.getItem(LOCATION_KEY);
    return CITIES.some((city) => city.name === name) ? name : "";
  } catch {
    return "";
  }
}

export function AppProvider({ children }) {
  const [toast, setToast] = useState({
    message: "",
    visible: false,
  });
  const aRef = useRef(null);
  const showToast = useCallback((message) => {
    clearTimeout(aRef.current);
    setToast({
      message,
      visible: true,
    });
    aRef.current = setTimeout(
      () =>
        setToast((Z) => ({
          ...Z,
          visible: false,
        })),
      3500,
    );
  }, []);
  useFirestoreErrors(showToast);
  const [i, setI] = useState(savedLocation);
  const [user, setUser] = useState(null);
  useEffect(() => {
    if (!auth) {
      return undefined;
    }
    googleReturn()?.then(result => {
      if (result?.user) showToast("Signed in. You can continue now.");
    }).catch(error => showToast(friendlyError(error, "Google sign-in could not finish. Please try again.")));
    return onAuthStateChanged(
      auth,
      (firebaseUser) => {
        setUser(firebaseUser && !firebaseUser.isAnonymous ? firebaseUser : null);
      },
      (error) => {
        console.error("Unable to load the signed-in user profile.", error);
        showToast("Unable to load your profile. Please try again.");
      },
    );
  }, [showToast]);
  const [modal, setModal] = useState(null);
  const [trackId, setTrackId] = useState("");
  const [buyProduct, setBuyProduct] = useState(null);
  const closeModal = useCallback(() => setModal(null), []);
  const setCity = useCallback(
    (V) => {
      setI(V);
      try {
        sessionStorage.setItem(LOCATION_KEY, V);
      } catch {}
      setModal(null);
    },
    [],
  );
  const login = useCallback(
    async () => {
      try {
        await signInWithGoogle();
        setModal(null);
        showToast("Signed in successfully!");
      } catch (error) {
        if (error.code === "auth/popup-blocked" || error.code === "auth/operation-not-supported-in-this-environment") {
          try { return await startGoogleRedirect(); }
          catch (redirectError) { error = redirectError; }
        }
        console.error("Google sign-in failed.", error);
        showToast(friendlyError(error, "Google sign-in didn't work. Please try again."));
      }
    },
    [showToast],
  );
  const logout = useCallback(async () => {
    try {
      await signOutUser();
      setModal(null);
      showToast("Signed out successfully.");
    } catch (error) {
      console.error("Sign-out failed.", error);
      showToast(friendlyError(error, "Unable to sign out. Please try again."));
    }
  }, [showToast]);
  const openBuy = useCallback((V) => {
    setBuyProduct(V);
    setModal("buy");
  }, []);
  const openTrack = useCallback((V = "") => {
    setTrackId(V);
    setModal("track");
  }, []);
  const B = useStoreList("products");
  const catalog = useMemo(
    () => [
      ...B.filter((V) =>
        ACCESSORY_CATEGORIES.some((Z) => Z.key === V.category),
      ).map((V) =>
        makeProduct(
          V.id,
          V.category,
          V.name,
          V.brand,
          V.specs,
          4.5,
          Number(V.price),
          Number(V.mrp) || Number(V.price),
          "nova",
          V.image || undefined,
        ),
      ),
    ],
    [B],
  );
  const [d, setD] = useState({
    category: "all",
    query: "",
  });
  const setMarketCategory = useCallback(
    (V) =>
      setD((Z) => ({
        ...Z,
        category: V,
      })),
    [],
  );
  const setMarketQuery = useCallback(
    (V) =>
      setD((Z) => ({
        ...Z,
        query: V || "",
      })),
    [],
  );
  const J = {
    toast,
    showToast,
    city: i,
    setCity,
    user,
    login,
    logout,
    modal,
    setModal,
    closeModal,
    trackId,
    openTrack,
    buyProduct,
    openBuy,
    catalog,
    market: d,
    setMarket: setD,
    setMarketCategory,
    setMarketQuery,
  };
  return <AppContext.Provider value={J}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);
