export function PickupPriceNotice() {
  return (
    <p role="note" className="flex items-start gap-2.5 rounded-2xl border border-red-100 bg-red-50 px-3 py-3 text-sm font-medium leading-5 text-slate-800">
      <i aria-hidden="true" className="fa-solid fa-circle-info mt-0.5 shrink-0 text-base text-red-600" />
      <span><strong className="font-extrabold">Final price</strong> is confirmed after a quick check at pickup.</span>
    </p>
  );
}
