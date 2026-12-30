// Pickup time slots; `end` is the slot's closing hour (24h) used to hide
// slots that have already passed when the pickup date is today.
export const TIME_SLOTS = [
  { label: "9 AM – 12 PM", end: 12 },
  { label: "12 PM – 3 PM", end: 15 },
  { label: "3 PM – 6 PM", end: 18 },
  { label: "6 PM – 9 PM", end: 21 },
];
