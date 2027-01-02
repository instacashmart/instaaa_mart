import { useState } from "react";
import { SELL_CATALOG } from "../../data/sellCatalog";
import { defaultBooks } from "../../data/sellModels";
import { VEHICLE_PRICES } from "../../data/vehicles";
import { importPrices, savePrice, usePriceBooks } from "../../data/priceBooks";
import { adminInputClass } from "./shared";

export function PriceSetup({showToast}) {
  const {books, ready, error} = usePriceBooks();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const complete = [...Object.keys(SELL_CATALOG), ...Object.keys(VEHICLE_PRICES)].every(k => books[k]);
  async function setup() {
    setBusy(true);
    try {
      await importPrices(defaultBooks);
      showToast("Prices imported. Existing prices were preserved.");
    } catch (e) {
      setMessage(e.message);
    } finally {
      setBusy(false);
    }
  }
  return <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950">
    <h2 className="font-bold">{complete && ready ? "Live catalog prices" : "Connect catalog prices"}</h2>
    {error ? <p role="alert">Check Firebase permissions and publish the price book rules, then reload.</p>
      : !ready ? <p>Waiting for Firestore…</p>
      : complete ? <><p>Changes apply to new estimates. Existing orders keep their saved amounts.</p>
        <VehiclePrices books={books} showToast={showToast}/></>
      : <><p>Import current device and vehicle prices once. Existing price books will be skipped.</p>
        <button disabled={busy} onClick={setup} className="mt-3 rounded-xl px-4 py-3 bg-brand-700 text-white font-bold">
          {busy ? "Importing…" : "Import current prices"}
        </button><p role="alert">{message}</p></>}
  </div>;
}

function VehiclePrices({books, showToast}) {
  const [type, setType] = useState("bike");
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [draft, setDraft] = useState(null);
  const [busy, setBusy] = useState(false);
  const brands = books[type].brands;
  const selected = brand || Object.keys(brands)[0];
  const names = Object.keys(brands[selected]);
  const name = model || names[0];
  const current = brands[selected][name];
  async function save(e) {
    e.preventDefault();
    setBusy(true);
    try {
      await savePrice({category:type, brand:selected, name, previous:draft.previous, record:{base:Number(draft.base)}});
      setDraft(null);
      showToast("Vehicle price updated");
    } catch (error) {
      showToast(error.message);
    } finally {
      setBusy(false);
    }
  }
  return <details className="mt-3">
    <summary className="cursor-pointer font-bold">Bike and car reference prices</summary>
    <form onSubmit={save}>
      <fieldset disabled={busy} className="mt-3 grid gap-3 sm:grid-cols-2">
        <label>Vehicle<select className={adminInputClass} value={type} onChange={e => {
          setType(e.target.value);setBrand("");setModel("");setDraft(null);
        }}><option value="bike">Bike</option><option value="car">Car</option></select></label>
        <label>Brand<select className={adminInputClass} value={selected} onChange={e => {
          setBrand(e.target.value);setModel("");setDraft(null);
        }}>{Object.keys(brands).map(b => <option key={b}>{b}</option>)}</select></label>
        <label>Model<select className={adminInputClass} value={name} onChange={e => {
          setModel(e.target.value);setDraft(null);
        }}>{names.map(n => <option key={n}>{n}</option>)}</select></label>
        <label>Reference price (₹)<input required type="number" min="1" className={adminInputClass}
          value={draft?.base ?? current.base} onChange={e => setDraft({previous:draft?.previous ?? current,base:e.target.value})}/></label>
        <button disabled={!draft} className="rounded-xl p-3 bg-brand-700 text-white font-bold disabled:opacity-50">Save vehicle price</button>
        {draft && <button type="button" onClick={() => setDraft(null)}>Discard changes</button>}
      </fieldset>
    </form>
  </details>;
}
