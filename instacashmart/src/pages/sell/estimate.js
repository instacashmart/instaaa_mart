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

// The estimate never drops below this share of the base quote.
// The listed variant price is the ceiling before any inspection deductions.
export function cappedQuote(category, listed, quote) {
  if (!category || category === "phone" || !(listed > 0)) return quote;
  return Math.min(listed, quote);
}

const MIN_SHARE = 0.1;

const roundTo50 = (n) => Math.round(n / 50) * 50;
const splitList = (s) => (s || "").split(", ").filter(Boolean);

/**
 * @param {number} quote   base quote from step 1 (0 when unknown, e.g. "Other" brand)
 * @param {{key:string,label:string}[]} questions  step-2 checks asked for this device
 * @param {(key:string)=>string|null} get  reads a value from the flow's URL params
 */
export function estimatePrice(quote, questions, get) {
  const base = cappedQuote(get("cat"), Number(get("basePrice")), quote);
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
  const deductions = items.map((d) => ({ ...d, amount: roundTo50(base * d.share) }));
  const total = deductions.reduce((sum, d) => sum + d.amount, 0);
  const floor = roundTo50(base * MIN_SHARE);
  const final = base ? Math.max(base - total, floor) : 0;
  return { base, deductions, totalDeduction: base - final, final };
}
