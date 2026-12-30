import { formatDateTime } from "../../lib/format";

export function CustomerChange({item}) {
  const cancelled = item.customerAction === "cancelled";
  if (!item.customerAction || (cancelled && item.status !== "Cancelled")) return null;
  const stamp = item.customerChangedAt;
  const date = stamp?.toDate?.() || (stamp?.seconds && new Date(stamp.seconds * 1000));
  return <p className={"mt-3 rounded-xl px-3 py-2 text-xs font-bold " +
    (cancelled ? "bg-red-50 text-red-700" : "bg-blue-50 text-blue-800")}>
    <i aria-hidden="true" className={"fa-solid mr-1 " + (cancelled ? "fa-circle-xmark" : "fa-pen-to-square")} />
    {cancelled ? "Cancelled by customer" : "Edited by customer"}{date ? " · " + formatDateTime(date) : ""}
  </p>;
}
