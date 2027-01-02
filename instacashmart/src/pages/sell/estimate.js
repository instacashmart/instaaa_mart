// Estimated price after the sell-flow checks: the base quote from step 1 minus
// a deduction for every failed check, screen/body issue and functional problem.

// Share of the base quote taken off for each screen & body issue.
const SCREEN_BODY_DEDUCTIONS = {
  "Broken/scratch on device screen": 0.18,
  "Dead spot/visible line and discoloration on screen": 0.2,
  "Scratch/dent on device body": 0.06,
  "Device panel missing/broken": 0.1,
};

// Share taken off when a step-2 check is answered "No".
const QUESTION_DEDUCTIONS = {
  calls: 0.15,
  powerOn: 0.4,
  touch: 0.25,
  originalScreen: 0.1,
  display: 0.2,
  keyboard: 0.12,
  battery: 0.08,
  sound: 0.25,
  caseCharging: 0.15,
  controller: 0.12,
  discDrive: 0.12,
  lens: 0.2,
  shutter: 0.2,
  warranty: 0.03,
  gstBill: 0.03,
};

// Major faults cost more than the default per-problem deduction.
const PROBLEM_DEDUCTIONS = {
  "Battery Faulty": 0.08,
  "Charging Port Not Working": 0.07,
  "Back Camera Not Working": 0.1,
  "Front Camera Not Working": 0.06,
  "Face ID / Face Sensor Not Working": 0.1,
  "Fingerprint / Face ID Not Working": 0.08,
  "Finger Touch Not Working": 0.05,
  "Hinge Broken / Loose": 0.1,
  "Keyboard Keys Not Working": 0.08,
  "Trackpad Not Working": 0.07,
  "LCD Screen Not Working": 0.15,
  "Autofocus Not Working": 0.12,
  "Shutter Not Working": 0.15,
  "Lens Scratched / Fungus": 0.15,
  "Disc Drive Not Working": 0.1,
  "HDMI Port Not Working": 0.1,
  "Power Supply Faulty": 0.1,
  "Left Earbud No Sound": 0.25,
  "Right Earbud No Sound": 0.25,
  "Case Not Charging": 0.15,
};
const DEFAULT_PROBLEM_DEDUCTION = 0.04;

// Only apply the initial cap to the reference value. A saved quote may already be capped.
export function offerLimit(listed) {
  return Number.isFinite(+listed) && listed > 0 ? Math.floor(listed * 60 / 100) : 0;
}

export function initialOffer(listed, multiplier, accessories, resale = false) {
  const limit = resale ? listed : offerLimit(listed);
  // Included accessories can recover up to 5% of the offer, never erase condition loss.
  const credit = Math.max(0, Math.min(1, accessories / 1500));
  return Math.min(limit, Math.floor(limit * multiplier * (95 + 5 * credit) / 100));
}

// Apply the same used-device adjustment to both pricing modes before faults.
export const checkedOffer = quote => Math.floor(quote * 5 / 6);

const MIN_SHARE = 0.10;
const splitList = (s) => (s || "").split(", ").filter(Boolean);

/**
 * @param {number} quote   base quote from step 1 (0 when unknown, e.g. "Other" brand)
 * @param {{key:string,label:string}[]} questions  step-2 checks asked for this device
 * @param {(key:string)=>string|null} get  reads a value from the flow's URL params
 */
export function estimatePrice(quote, questions, get, resale = false) {
  const listed = Number(get("basePrice")) || quote;
  const limit = resale ? listed : offerLimit(listed);
  const base = Math.min(limit, quote > 0 && Number.isFinite(quote) ? quote : limit);
  const checked = checkedOffer(base);
  const items = [];
  for (const q of questions) {
    if (get(q.key) === "No" && QUESTION_DEDUCTIONS[q.key]) {
      items.push({ label: `${q.label}: No`, share: QUESTION_DEDUCTIONS[q.key] });
    }
  }
  const pct = parseInt(get("battery"), 10);
  if (pct && pct < 80) {
    items.push({
      label: `Battery health ${pct}%`,
      share: pct < 70 ? 0.08 : 0.04,
    });
  }
  for (const issue of splitList(get("screenBody"))) {
    items.push({ label: issue, share: SCREEN_BODY_DEDUCTIONS[issue] ?? 0.08 });
  }
  for (const p of splitList(get("problems"))) {
    items.push({ label: p, share: PROBLEM_DEDUCTIONS[p] ?? DEFAULT_PROBLEM_DEDUCTION });
  }
  const floor = Math.floor(checked * MIN_SHARE);
  let final = checked;
  const deductions = base > checked ? [{label:"Used-device adjustment", amount:base - checked}] : [];
  for (const item of items) {
    const amount = Math.min(final - floor, Math.ceil(checked * item.share));
    if (amount > 0) deductions.push({...item, amount});
    final -= amount;
  }
  return {base, deductions, totalDeduction:base - final, final};
}
