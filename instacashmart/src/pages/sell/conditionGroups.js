// Keep artwork cells fixed when a topic is removed. Basics already cover
// keyboard, touch, battery (watch and earbuds), sound, controller, lens and shutter.
const checkSections = {
  phone: [
    { cell: 9, title: "Cameras and lens glass", labels: ["Front Camera Not Working", "Back Camera Not Working", "Camera Glass Broken"] },
    { cell: 10, title: "Buttons", labels: ["Volume Button Not Working", "Power Button Not Working"] },
    { cell: 11, title: "Unlocking", labels: ["Fingerprint / Face ID Not Working"] },
    { cell: 12, title: "Wireless connections", labels: ["Wi-Fi / Bluetooth Not Working"] },
    { cell: 13, title: "Battery and charging", labels: ["Battery Faulty", "Charging Port Not Working"] },
    { cell: 14, title: "Speaker and microphone", labels: ["Speaker Not Working", "Microphone Not Working"] },
  ],
  tablet: [
    { cell: 9, title: "Cameras and lens glass", labels: ["Front Camera Not Working", "Back Camera Not Working", "Camera Glass Broken"] },
    { cell: 10, title: "Buttons and unlocking", labels: ["Volume Button Not Working", "Power Button Not Working", "Fingerprint / Face ID Not Working"] },
    { cell: 11, title: "Wireless connections", labels: ["Wi-Fi / Bluetooth Not Working"] },
    { cell: 12, title: "Battery and charging", labels: ["Battery Faulty", "Charging Port Not Working"] },
    { cell: 13, title: "Speaker and microphone", labels: ["Speaker Not Working", "Microphone Not Working"] },
  ],
  laptop: [
    { cell: 10, title: "Webcam and audio", labels: ["Webcam Not Working", "Speaker Not Working", "Microphone Not Working"] },
    { cell: 11, title: "Wireless and USB", labels: ["Wi-Fi / Bluetooth Not Working", "USB Ports Not Working"] },
    { cell: 12, title: "Battery and charging", labels: ["Battery Faulty", "Charging Port / Adapter Not Working"] },
    { cell: 13, title: "Hinge and cooling", labels: ["Hinge Broken / Loose", "Overheating / Fan Noise"] },
  ],
  smartwatch: [
    { cell: 9, title: "Controls", labels: ["Buttons / Crown Not Working"] },
    { cell: 10, title: "Health and location", labels: ["Heart Rate Sensor Not Working", "GPS Not Working"] },
    { cell: 12, title: "Bluetooth and audio", labels: ["Bluetooth Not Working", "Speaker Not Working", "Microphone Not Working"] },
    { cell: 13, title: "Strap", labels: ["Strap Broken"] },
  ],
  earbuds: [
    { cell: 9, title: "Microphone", labels: ["Microphone Not Working"] },
    { cell: 10, title: "Controls", labels: ["Touch Controls Not Working"] },
    { cell: 11, title: "Bluetooth pairing", labels: ["Bluetooth Pairing Problem"] },
    { cell: 12, title: "Charging case", labels: ["Case Lid / Hinge Broken"] },
  ],
  console: [
    { cell: 10, title: "Ports", labels: ["HDMI Port Not Working", "USB Ports Not Working"] },
    { cell: 11, title: "Wireless connections", labels: ["Wi-Fi / Bluetooth Not Working"] },
    { cell: 12, title: "Storage, cooling and power", labels: ["Storage / Update Error", "Overheating / Fan Noise", "Power Supply Faulty"] },
  ],
  camera: [
    { cell: 10, title: "Display and controls", labels: ["LCD Screen Not Working", "Viewfinder Not Working", "Buttons / Dials Not Working"] },
    { cell: 11, title: "Flash and sensor", labels: ["Flash Not Working", "Sensor Dust / Spots"] },
    { cell: 12, title: "Memory card", labels: ["Memory Card Slot Not Working"] },
    { cell: 13, title: "Battery", labels: ["Battery Faulty"] },
  ],
};

export const deviceProblems = category =>
  (checkSections[category] || checkSections.phone).flatMap(section => section.labels);

// Quick condition check shown above the problem list; carried as `screenBody`.
export const SCREEN_BODY_ISSUES = [
  "Broken/scratch on device screen",
  "Dead spot/visible line and discoloration on screen",
  "Scratch/dent on device body",
  "Device panel missing/broken",
];

const SCREEN_BODY_QUESTIONS = {
  "Broken/scratch on device screen":
    "Is the device screen broken or scratched?",
  "Dead spot/visible line and discoloration on screen":
    "Does the screen have dead spots, visible lines or discoloration?",
  "Scratch/dent on device body":
    "Does the device body have scratches or dents?",
  "Device panel missing/broken": "Is any device panel missing or broken?",
};

// Proper wording for issues that don't read well as "Is the ... working?".
// The second value is the answer that means the problem exists.
const PROBLEM_QUESTIONS = {
  "Wi-Fi / Bluetooth Not Working": ["Do Wi-Fi and Bluetooth both work?", "No"],
  "Fingerprint / Face ID Not Working": ["Does fingerprint or face unlock work, if fitted?", "No"],
  "Battery Faulty": ["Is the battery faulty or not holding charge?", "Yes"],
  "Camera Glass Broken": ["Is the camera glass broken or cracked?", "Yes"],
  "Hinge Broken / Loose": ["Is the hinge broken or loose?", "Yes"],
  "Overheating / Fan Noise": [
    "Does it overheat or make loud fan noise?",
    "Yes",
  ],
  "Strap Broken": ["Is the strap broken?", "Yes"],
  "Bluetooth Pairing Problem": [
    "Does it have Bluetooth pairing problems?",
    "Yes",
  ],
  "Case Lid / Hinge Broken": ["Is the case lid or hinge broken?", "Yes"],
  "Storage / Update Error": ["Does it show storage or update errors?", "Yes"],
  "Power Supply Faulty": ["Is the power supply faulty?", "Yes"],
  "Sensor Dust / Spots": ["Does the sensor have dust or spots?", "Yes"],
};

// Acronyms that must stay upper-case after lower-casing a part name.
const KEEP_CASE = ["Wi-Fi", "Face ID", "USB", "LCD", "HDMI", "SIM", "GPS"];

const toQuestion = (label) => {
  if (PROBLEM_QUESTIONS[label]) {
    const [question, bad] = PROBLEM_QUESTIONS[label];
    return { label, question, bad };
  }
  const m = label.match(/^(.*) Not Working$/);
  if (m) {
    let part = m[1].toLowerCase();
    for (const word of KEEP_CASE) {
      part = part.replaceAll(word.toLowerCase(), word);
    }
    const plural = /[a-z]s$/.test(m[1]) || /buttons/i.test(m[1]);
    return {
      label,
      question: `${plural ? "Are" : "Is"} the ${part} working properly?`,
      bad: "No",
    };
  }
  return {
    label,
    question: `Does your device have this issue: ${label}?`,
    bad: "Yes",
  };
};

export function conditionGroups(category, basicCount) {
  const sections = checkSections[category] || checkSections.phone;
  const surface = {
    phone: ["Phone screen", "Frame and back glass"],
    laptop: ["Laptop display", "Lid and chassis"],
    tablet: ["Tablet screen", "Frame and back panel"],
    smartwatch: ["Watch face", "Watch case"],
    earbuds: ["", "Earbuds and case"],
    camera: ["Camera display", "Camera body"],
    console: ["Built-in display, if fitted", "Console casing"],
  }[category] || ["Screen damage", "Body and panels"];
  const earbuds = category === "earbuds";
  const body = {
    phone: "frame or back glass", laptop: "lid or chassis", tablet: "frame or back panel",
    camera: "camera body", console: "console casing", smartwatch: "watch case", earbuds: "earbuds or charging case",
  }[category] || "device body";
  const conditionText = {
    ...SCREEN_BODY_QUESTIONS,
    "Scratch/dent on device body": "Are there scratches or dents on the " + body + "?",
    "Device panel missing/broken": earbuds
      ? "Is any part of the earbuds or case missing or broken?"
      : "Is any part of the " + body + " missing or broken?",
  };
  // Laptop basics already ask about lines, dead pixels and spots.
  const screenQs = SCREEN_BODY_ISSUES.filter((label, index) =>
    !(earbuds && index < 2) && !(category === "laptop" && index === 1)
  ).map((label) => ({
    label,
    question: conditionText[label],
    hint: category === "console" && label.includes("screen") ? "Choose No if your console has no built-in screen." : undefined,
    bad: "Yes",
  }));
  const groups = sections.map(({ title, labels, cell }) => ({ title, cell, questions: labels.map(toQuestion) }));
  const problemQs = groups.flatMap(group => group.questions);
  const physical = [
    ...(!earbuds ? [{cell:7, title:surface[0], questions:screenQs.slice(0,-2)}] : []),
    {cell:8, title:surface[1], questions:screenQs.slice(-2)},
  ];
  // Balance the two screens without splitting a topic or changing its answer keys.
  const target = (basicCount + screenQs.length + problemQs.length) / 2;
  let size = basicCount + screenQs.length;
  let cut = 0;
  while (cut < groups.length - 1) {
    const added = groups[cut].questions.length;
    if (Math.abs(size - target) <= Math.abs(size + added - target)) break;
    size += added;
    cut++;
  }
  return {screenQs, problemQs, first:[...physical,...groups.slice(0,cut)], second:groups.slice(cut)};
}
