import { NavIcon } from "../layout/NavIcon";
import { useEffect, useState } from "react";
import { TrackResult } from "./TrackResult";
import { useStoreList } from "../../lib/store";
import { useApp } from "../../context/AppContext";

export function TrackOrderForm({ initialId = "", large = false, emptyText }) {
  // Track and its order cards need active Firestore subscriptions even on a direct link.
  useStoreList("sell");
  useStoreList("buy");
  const { showToast } = useApp();
  const [a, setA] = useState(initialId);
  const [i, setI] = useState(initialId);
  useEffect(() => {
    setA(initialId);
    setI(initialId);
  }, [initialId]);
  const P = (x) => {
    x.preventDefault();
    const c = a.trim();
    if (!c) {
      showToast("Please enter an order ID to track");
      return;
    }
    setI(c);
  };
  return (
    <>
      <form onSubmit={P} className="mt-4 flex gap-2">
        {large && <label htmlFor="trackingInput">Order ID<small>Find it in your pickup confirmation.</small></label>}
        <input
          id="trackingInput"
          type="text"
          value={a}
          onChange={(x) => setA(x.target.value)}
          placeholder="e.g. CN-884920" aria-label="Order ID"
          className={`flex-1 min-w-0 bg-slate-50 border border-slate-200 rounded-xl font-mono uppercase focus:outline-none focus:ring-2 focus:ring-brand-500 ${large ? "px-3.5 py-2.5 text-sm" : "px-3.5 py-2 text-xs"}`}
        />
        <button
          type="submit"
          className={`bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl transition ${large ? "px-5 py-2.5 text-sm" : "px-4 py-2 text-xs"}`}
        >
          {large ? <><NavIcon name="track" />Track pickup</> : "Search"}
        </button>
      </form>
      {(i || emptyText) && <div aria-live="polite" className="mt-6 text-xs">
        {i ? (
          <TrackResult query={i} />
        ) : (
          <p className="text-center text-slate-400 py-6">{emptyText}</p>
        )}
      </div>}
    </>
  );
}
