import { useEffect, useState } from "react";
import { CloseButton, Modal } from "../Modal";
import { ProductThumb } from "../ProductThumb";
import { ProductReviewList } from "../reviews/ProductReviewList";
import { ReviewForm } from "../reviews/ReviewForm";
import { ReviewsModal } from "../reviews/ReviewsModal";
import { useApp } from "../../context/AppContext";
import { categoryLabel, sellerOf } from "../../data/accessories";
import { signInCustomerWithGoogle } from "../../firebase";
import { formatPrice } from "../../lib/format";
import { store } from "../../lib/store";
import { friendlyError } from "../../lib/errors";

const PAYMENT_OPTIONS = [
  {
    value: "cod",
    icon: "fa-money-bill-1-wave",
    title: "Cash on Delivery",
    hint: "Pay in cash or UPI when your order arrives",
  },
];

const TRUST_BADGES = [
  { icon: "fa-truck-fast", label: "Free delivery" },
  { icon: "fa-shield-halved", label: "6-month warranty" },
  { icon: "fa-rotate-left", label: "15-day replacement" },
];

const EMPTY_CHECKOUT = {
  name: "",
  phone: "",
  address: "",
  pincode: "",
  payment: "cod",
};

const inputClass =
  "w-full pr-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition";

function Section({ step, icon, title, children }) {
  return (
    <fieldset className="space-y-3">
      <legend className="flex items-center gap-2.5 mb-3">
        <span className="w-6 h-6 rounded-full bg-brand-600 text-white text-[11px] font-bold flex items-center justify-center">
          {step}
        </span>
        <span className="text-sm font-bold text-slate-900">{title}</span>
        <i className={`fa-solid ${icon} text-xs text-slate-400`} />
      </legend>
      {children}
    </fieldset>
  );
}

function Field({ id, label, icon, prefix, className = "", ...props }) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="block text-xs font-semibold text-slate-600 mb-1.5"
      >
        {label} <span className="text-red-500">*</span>
      </label>
      <div className="relative flex">
        <i
          className={`fa-solid ${icon} absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 pointer-events-none`}
        />
        {prefix && (
          <span className="absolute left-9 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-500 pointer-events-none">
            {prefix}
          </span>
        )}
        <input
          id={id}
          required
          className={`${inputClass} ${prefix ? "pl-[4.25rem]" : "pl-10"}`}
          {...props}
        />
      </div>
    </div>
  );
}

export function BuyModal() {
  const { modal, closeModal, buyProduct, showToast, openTrack } = useApp();
  const [form, setForm] = useState(EMPTY_CHECKOUT);
  const [orderId, setOrderId] = useState("");
  const [allReviews, setAllReviews] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [saving, setSaving] = useState(false);
  const open = modal === "buy" && !!buyProduct;
  useEffect(() => {
    if (open) {
      setOrderId("");
      setAllReviews(false);
    }
  }, [open, buyProduct]);
  if (!open) {
    return null;
  }
  const set =
    (key, clean = (v) => v) =>
    (ev) =>
      setForm((f) => ({ ...f, [key]: clean(ev.target.value) }));
  const digits = (max) => (v) => v.replace(/\D/g, "").slice(0, max);
  const seller = sellerOf(buyProduct).name;
  const submit = async (ev) => {
    ev.preventDefault();
    const id = store.newId("CNB");
    setSaving(true);
    setSaveError("");
    try {
      await signInCustomerWithGoogle();
      await store.addAndWait("buy", {
        id,
        createdAt: new Date().toISOString(),
        product: buyProduct.name,
        category: categoryLabel(buyProduct.category),
        price: buyProduct.price,
        seller,
        name: form.name.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        pincode: form.pincode.trim(),
        payment: form.payment,
        status: "New",
      });
    } catch (error) {
      setSaveError(friendlyError(error));
      setSaving(false);
      return;
    }
    setSaving(false);
    setOrderId(id);
    showToast("Order placed! Delivery in 2-4 business days.");
  };
  return (
    <>
      <Modal
        open
        onClose={closeModal}
        className="max-w-xl max-h-[95vh] overflow-y-auto"
      >
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm flex items-center justify-between px-6 sm:px-8 py-4 border-b border-slate-100 rounded-t-3xl">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
              <i
                className={`fa-solid ${orderId ? "fa-circle-check" : "fa-lock"} text-sm`}
              />
            </span>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
                {orderId ? "Order Confirmed" : "Secure Checkout"}
              </h3>
              <p className="text-[11px] text-slate-500">
                {orderId
                  ? "Thank you for shopping with InstaCashMart"
                  : "Complete your details to place the order"}
              </p>
            </div>
          </div>
          <CloseButton onClick={closeModal} />
        </div>
        <div className="px-6 sm:px-8 py-6">
          {orderId ? (
            <div>
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-50 ring-8 ring-emerald-50/50 text-emerald-600 flex items-center justify-center text-2xl mx-auto">
                  <i className="fa-solid fa-check" />
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 mt-5">
                  Order Placed Successfully!
                </h3>
                <p className="text-xs text-slate-500 mt-1.5">
                  We'll call you on +91 {form.phone} to confirm delivery.
                </p>
              </div>
              <div className="mt-6 rounded-2xl border border-slate-200 divide-y divide-slate-100 text-xs">
                {[
                  [
                    "Order ID",
                    <span
                      key="id"
                      className="font-mono font-bold text-brand-700"
                    >
                      {orderId}
                    </span>,
                  ],
                  ["Product", buyProduct.name],
                  ["Amount", formatPrice(buyProduct.price)],
                  ["Payment", "Cash on Delivery"],
                  ["Expected delivery", "2-4 business days"],
                ].map(([k, v]) => (
                  <div
                    key={k}
                    className="flex items-center justify-between gap-4 px-4 py-2.5"
                  >
                    <span className="text-slate-500">{k}</span>
                    <span className="font-semibold text-slate-900 text-right">
                      {v}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => openTrack(orderId)}
                  className="py-3 bg-brand-600 text-white text-sm font-bold rounded-xl hover:bg-brand-700 transition inline-flex items-center justify-center gap-2"
                >
                  <i className="fa-solid fa-location-crosshairs text-xs" />
                  Track Order
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  className="py-3 border border-slate-200 text-slate-700 text-sm font-bold rounded-xl hover:border-slate-400 transition"
                >
                  Continue Shopping
                </button>
              </div>
              <div className="mt-6 pt-6 border-t border-slate-100">
                <ReviewForm
                  product={buyProduct}
                  orderId={orderId}
                  defaultName={form.name.trim()}
                />
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-6">
              <div className="rounded-2xl border border-slate-200 overflow-hidden">
                <div className="p-4 flex items-center gap-4">
                  <span className="shrink-0">
                    <ProductThumb
                      product={buyProduct}
                      boxClass="w-20 h-20 rounded-xl border border-slate-100 bg-slate-50"
                      iconClass="text-2xl"
                    />
                  </span>
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {categoryLabel(buyProduct.category)}
                    </span>
                    <p className="text-sm font-bold text-slate-900 leading-snug line-clamp-2">
                      {buyProduct.name}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5 truncate">
                      {[
                        buyProduct.specs,
                        buyProduct.grade && `${buyProduct.grade} condition`,
                      ]
                        .filter(Boolean)
                        .join(" • ")}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Sold by{" "}
                      <span className="font-semibold text-slate-700">
                        {seller}
                      </span>
                    </p>
                  </div>
                </div>
                <div className="bg-slate-50 border-t border-slate-100 px-4 py-3 space-y-1.5 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Item price</span>
                    <span>{formatPrice(buyProduct.price)}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Delivery</span>
                    <span className="font-semibold text-emerald-600">FREE</span>
                  </div>
                  <div className="flex justify-between pt-1.5 border-t border-slate-200 text-sm font-bold text-slate-900">
                    <span>Total</span>
                    <span className="text-brand-700">
                      {formatPrice(buyProduct.price)}
                    </span>
                  </div>
                </div>
              </div>
              <details className="group rounded-2xl border border-slate-200 px-4 py-3">
                <summary className="flex items-center justify-between cursor-pointer list-none text-xs font-bold text-slate-900">
                  <span className="flex items-center gap-2">
                    <i className="fa-solid fa-star text-amber-400" />
                    Customer reviews
                  </span>
                  <i className="fa-solid fa-chevron-down text-[10px] text-slate-400 transition group-open:rotate-180" />
                </summary>
                <div className="mt-3">
                  <ProductReviewList
                    product={buyProduct}
                    onSeeAll={() => setAllReviews(true)}
                  />
                </div>
              </details>
              <Section step={1} icon="fa-user" title="Contact details">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Field
                    id="buyName"
                    label="Full name"
                    icon="fa-user"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={set("name")}
                    placeholder="e.g. Rahul Verma"
                  />
                  <Field
                    id="buyPhone"
                    label="Mobile number"
                    icon="fa-phone"
                    prefix="+91"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    value={form.phone}
                    onChange={set("phone", digits(10))}
                    placeholder="10-digit number"
                    pattern="[0-9]{10}"
                    title="Enter a 10-digit mobile number"
                  />
                </div>
              </Section>
              <Section step={2} icon="fa-location-dot" title="Delivery address">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <Field
                    id="buyAddress"
                    className="sm:col-span-2"
                    label="Address"
                    icon="fa-house"
                    type="text"
                    autoComplete="street-address"
                    value={form.address}
                    onChange={set("address")}
                    placeholder="House/Flat No, Street, Area"
                  />
                  <Field
                    id="buyPincode"
                    label="Pincode"
                    icon="fa-map-pin"
                    type="text"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    value={form.pincode}
                    onChange={set("pincode", digits(6))}
                    placeholder="6 digits"
                    pattern="[0-9]{6}"
                    title="Enter a 6-digit pincode"
                  />
                </div>
              </Section>
              <Section step={3} icon="fa-wallet" title="Payment method">
                <div className="space-y-2">
                  {PAYMENT_OPTIONS.map((opt) => {
                    const on = form.payment === opt.value;
                    return (
                      <label
                        key={opt.value}
                        className={`cursor-pointer flex items-center gap-3 p-3.5 rounded-xl border transition ${on ? "border-brand-600 bg-brand-50/50 ring-1 ring-brand-600" : "border-slate-200 hover:border-slate-300"}`}
                      >
                        <input
                          type="radio"
                          name="buyPaymentMethod"
                          value={opt.value}
                          checked={on}
                          onChange={() =>
                            setForm((f) => ({ ...f, payment: opt.value }))
                          }
                          className="accent-brand-600"
                        />
                        <span className="w-9 h-9 rounded-lg bg-white border border-slate-200 text-brand-600 flex items-center justify-center">
                          <i className={`fa-solid ${opt.icon} text-sm`} />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-bold text-slate-900">
                            {opt.title}
                          </span>
                          <span className="block text-[11px] text-slate-500">
                            {opt.hint}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </Section>
              {saveError && (
                <p
                  role="alert"
                  className="flex items-center gap-2 text-xs font-semibold text-red-700 bg-red-50 border border-red-100 rounded-xl px-3 py-2.5"
                >
                  <i className="fa-solid fa-circle-exclamation" />
                  {saveError}
                </p>
              )}
              <div className="pt-2 space-y-3">
                <button
                  type="submit"
                  disabled={saving}
                  className="w-full bg-brand-600 hover:bg-brand-700 disabled:opacity-70 disabled:cursor-wait text-white font-bold text-sm py-3.5 rounded-xl shadow-lg shadow-brand-500/20 transition flex items-center justify-center gap-2"
                >
                  {saving ? (
                    <>
                      <i className="fa-solid fa-spinner fa-spin" />
                      Placing order…
                    </>
                  ) : (
                    <>
                      Place Order • {formatPrice(buyProduct.price)}
                      <i className="fa-solid fa-arrow-right text-xs" />
                    </>
                  )}
                </button>
                <div className="grid grid-cols-3 gap-2">
                  {TRUST_BADGES.map((b) => (
                    <div
                      key={b.label}
                      className="flex flex-col items-center gap-1 rounded-xl bg-slate-50 py-2.5 text-center"
                    >
                      <i
                        className={`fa-solid ${b.icon} text-sm text-brand-600`}
                      />
                      <span className="text-[10px] font-semibold text-slate-600 leading-tight">
                        {b.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </form>
          )}
        </div>
      </Modal>
      {allReviews && (
        <ReviewsModal
          product={buyProduct}
          onClose={() => setAllReviews(false)}
        />
      )}
    </>
  );
}
