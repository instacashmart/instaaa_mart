import { formatPrice } from "../../lib/format";

export const steps = [
  ["Scheduled", "motorcycle", "Technician assigned", "Assign"],
  ["Picked up", "magnifying-glass", "Device checked", "Check"],
  ["Purchased", "handshake", "Purchase result", "Record"],
  ["Paid", "circle-check", "Order completed", "Complete order"],
];

export const outcomes = {
  completed: {title:"Order completed", message:"Your pickup was successful. Payment has been sent. Thank you for selling with InstaCashMart!"},
  cancelled: {title:"Order cancelled", message:"Your pickup request was cancelled. You can book another pickup whenever you’re ready."},
  unsuccessful: {title:"Not purchased", message:"We couldn’t complete the purchase. No purchase was made. Please contact us if you’d like another pickup."},
};

export function outcomeFor(item) {
  if (item.status === "Paid") return "completed";
  if (item.status === "Cancelled") return item.pickupOutcome === "unsuccessful" ? "unsuccessful" : "cancelled";
  return null;
}

export function phoneNumber(value) {
  const digits = String(value || "").replace(/\D/g, "").replace(/^0(?=\d{10}$)/, "");
  if (/^[6-9]\d{9}$/.test(digits)) return "91" + digits;
  return /^91[6-9]\d{9}$/.test(digits) ? digits : "";
}

export function progress(item) {
  if (item.status === "Paid") return 4;
  if (item.status === "New") return 0;
  if (item.status === "Picked up" && item.purchaseAmount && item.history?.Purchased) return 3;
  if (item.status === "Picked up" || item.history?.["Picked up"]) return 2;
  if (item.status === "Scheduled" || item.history?.Scheduled) return 1;
  return 0;
}

export function arrivalParts(technician) {
  const when = new Date(technician.arrivalAt);
  if (!Number.isFinite(+when)) return {date: "", time: technician.arrival || "Not set"};
  const timeZone = "Asia/Kolkata";
  return {
    date: when.toLocaleDateString("en-IN", {timeZone,day:"numeric",month:"short",year:"numeric"}),
    time: when.toLocaleTimeString("en-IN", {timeZone,hour:"numeric",minute:"2-digit",hour12:true}) + " IST",
  };
}

export function todayInIndia() {
  return new Date(Date.now() + 330 * 60000).toISOString().slice(0, 10);
}

export function stageText(item) {
  const result = outcomeFor(item);
  if (result === "completed" && item.purchaseAmount)
    return "Pickup successful! We purchased your device for " + formatPrice(item.purchaseAmount) + ". Payment has been sent. Thank you for selling with InstaCashMart!";
  if (result) return outcomes[result].message;
  const tech = item.technician;
  switch (progress(item)) {
    case 3: return "Purchase confirmed for " + formatPrice(item.purchaseAmount) + ". Payment confirmation is pending.";
    case 2: return "Device check complete." + (item.checkedCondition ? " Condition: " + item.checkedCondition + "." : "") + (item.checkNotes ? " " + item.checkNotes : "");
    case 1: {
      if (!tech) return "Your technician has been assigned.";
      const {date,time} = arrivalParts(tech);
      return ["Technician assigned: " + tech.name, "Contact: +" + tech.phone,
        date && "Arrival date: " + date, "Arrival time: " + time].filter(Boolean).join("\n");
    }
    default: return "Your pickup request is open. We’ll update you when a technician is assigned.";
  }
}

export function whatsappLink(item) {
  const phone = phoneNumber(item.phone);
  if (!phone) return null;
  const title = outcomes[outcomeFor(item)]?.title || steps[progress(item)-1]?.[2] || "Pickup update";
  const text = [
    "Hello " + (item.customerName || "there") + ",", "",
    "*InstaCashMart · " + title + "*",
    "Order ID: " + item.id,
    "Device: " + [item.model || item.category || "Device", item.storage].filter(Boolean).join(" · "),
    "", stageText(item), "",
    "Track your request: https://www.instacashmart.in/track?id=" + encodeURIComponent(item.id),
    "", "InstaCashMart team",
  ].join("\n");
  return "https://wa.me/" + phone + "?text=" + encodeURIComponent(text);
}

export function pickupPatch(item, action, now, input = {}) {
  const history = { New: item.createdAt || now, ...item.history };
  const level = progress(item);
  const result = outcomeFor(item);
  const patch = {history, pickupRevision:(item.pickupRevision || 0) + 1, noteAt:now};
  const undo = action.startsWith("undo:");
  if (undo) {
    const key = action.slice(5);
    const index = steps.findIndex(([stage]) => stage === key);
    const reset = key === "all";
    if (key === "Cancelled" && item.status !== "Cancelled" ||
        !reset && key !== "Cancelled" && (index < 0 || index >= level)) {
      throw new Error("This step has already changed.");
    }
    let keep = reset ? 0 : key === "Cancelled" ? level : index;
    // Older completed pickups may not have a recorded amount or an assignment.
    while (keep && !history[steps[keep-1][0]]) keep--;
    delete history.Cancelled;
    steps.slice(keep).forEach(([stage]) => delete history[stage]);
    if (keep < 3) patch.purchaseAmount = null;
    if (keep < 2) {patch.checkedCondition = null; patch.checkNotes = null;}
    if (keep < 1) patch.technician = null;
    patch.status = keep >= 2 ? "Picked up" : keep === 1 ? "Scheduled" : "New";
    patch.pickupOutcome = null;
  } else if (result) {
    throw new Error("This order is closed. Undo the outcome before editing.");
  } else if (action === "cancelled" || action === "unsuccessful") {
    if (level >= 3) throw new Error("Undo the purchase first.");
    patch.status = "Cancelled";
    patch.pickupOutcome = action;
    history.Cancelled = now;
  } else {
    if (action !== steps[level]?.[0]) throw new Error("Check the current pickup stage.");
    if (action === "Scheduled") {
      const phone = phoneNumber(input.phone);
      const name = input.name?.trim();
      const local = input.arrivalDate + "T" + input.arrivalTime;
      const when = new Date(local + ":00+05:30");
      if (!name || !phone) throw new Error("Enter a name and valid Indian mobile number.");
      if (!Number.isFinite(+when) || new Date(+when + 330 * 60000).toISOString().slice(0,16) !== local || +when <= Date.parse(now)) throw new Error("Choose a future arrival time in India.");
      patch.technician = { name, phone, arrivalAt:when.toISOString(), arrival:when.toLocaleString("en-IN", {
        timeZone:"Asia/Kolkata", day:"numeric", month:"short", year:"numeric", hour:"numeric", minute:"2-digit", hour12:true,
      }) + " IST" };
    } else if (action === "Picked up") {
      if (!["Good","Bad"].includes(input.condition)) throw new Error("Select the device condition.");
      patch.checkedCondition = input.condition;
      patch.checkNotes = (input.notes || "").trim();
    } else if (action === "Purchased") {
      if (input.result !== "yes" || !/^\d{1,9}(\.\d{1,2})?$/.test(input.amount) || Number(input.amount) <= 0)
        throw new Error("Enter the purchase amount in rupees.");
      patch.purchaseAmount = Number(input.amount);
    } else {
      if (!item.purchaseAmount || !input.paid) throw new Error("Confirm payment before completing.");
      patch.pickupOutcome = "completed";
    }
    // Older customer apps know Picked up and Paid, with the purchase shown in the live note.
    patch.status = action === "Purchased" ? "Picked up" : action;
    history[action] = now;
  }
  patch.note = (undo ? "Correction: " : "") + stageText({...item, ...patch});
  if (!item.pickupRevision && item.note) patch.previousUpdate = item.note;
  return patch;
}
