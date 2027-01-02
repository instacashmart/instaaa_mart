// Step 3 of the sell flow: a Yes/No question per functional or physical problem, carried to the pickup page.
const checkSections = {
  phone: [
    { title: "Cameras and lens glass", labels: [
      "Front Camera Not Working",
      "Back Camera Not Working",
      "Camera Glass Broken",
    ] },
    { title: "Buttons and silent switch", labels: [
      "Volume Button Not Working",
      "Power Button Not Working",
      "Silent Switch Not Working",
    ] },
    { title: "Unlocking and sensors", labels: [
      "Finger Touch Not Working",
      "Face ID / Face Sensor Not Working",
      "Proximity Sensor Not Working",
    ] },
    { title: "Wi-Fi and Bluetooth", labels: [
      "Wi-Fi Not Working",
      "Bluetooth Not Working",
    ] },
    { title: "Battery and charging", labels: [
      "Battery Faulty",
      "Charging Port Not Working",
    ] },
    { title: "Speakers and microphone", labels: [
      "Speaker Not Working",
      "Audio Receiver (Earpiece) Not Working",
      "Microphone Not Working",
    ] },
    { title: "Vibration", labels: [
      "Vibrator Not Working",
    ] },
  ],
  tablet: [
    { title: "Cameras and lens glass", labels: [
      "Front Camera Not Working",
      "Back Camera Not Working",
      "Camera Glass Broken",
    ] },
    { title: "Buttons and unlocking", labels: [
      "Volume Button Not Working",
      "Power Button Not Working",
      "Fingerprint / Face ID Not Working",
    ] },
    { title: "Cellular, Wi-Fi and Bluetooth", labels: [
      "SIM / Cellular Not Working",
      "Wi-Fi Not Working",
      "Bluetooth Not Working",
    ] },
    { title: "Battery and charging", labels: [
      "Battery Faulty",
      "Charging Port Not Working",
    ] },
    { title: "Speaker and microphone", labels: [
      "Speaker Not Working",
      "Microphone Not Working",
    ] },
  ],
  laptop: [
    { title: "Keyboard, trackpad and fingerprint reader", labels: [
      "Keyboard Keys Not Working",
      "Trackpad Not Working",
      "Fingerprint Reader Not Working",
    ] },
    { title: "Webcam and audio", labels: [
      "Webcam Not Working",
      "Speaker Not Working",
      "Microphone Not Working",
    ] },
    { title: "Wi-Fi, Bluetooth and USB", labels: [
      "Wi-Fi Not Working",
      "Bluetooth Not Working",
      "USB Ports Not Working",
    ] },
    { title: "Battery and charging", labels: [
      "Battery Faulty",
      "Charging Port / Adapter Not Working",
    ] },
    { title: "Hinge and cooling", labels: [
      "Hinge Broken / Loose",
      "Overheating / Fan Noise",
    ] },
  ],
  smartwatch: [
    { title: "Touchscreen and controls", labels: [
      "Touch Not Working",
      "Buttons / Crown Not Working",
    ] },
    { title: "Heart rate and GPS", labels: [
      "Heart Rate Sensor Not Working",
      "GPS Not Working",
    ] },
    { title: "Battery and charging", labels: [
      "Battery Faulty",
      "Charging Not Working",
    ] },
    { title: "Bluetooth and audio", labels: [
      "Bluetooth Not Working",
      "Speaker Not Working",
      "Microphone Not Working",
    ] },
    { title: "Vibration and strap", labels: [
      "Vibration Not Working",
      "Strap Broken",
    ] },
  ],
  earbuds: [
    { title: "Sound and microphone", labels: [
      "Left Earbud No Sound",
      "Right Earbud No Sound",
      "Microphone Not Working",
    ] },
    { title: "Noise cancellation and controls", labels: [
      "Noise Cancellation Not Working",
      "Touch Controls Not Working",
    ] },
    { title: "Bluetooth pairing", labels: [
      "Bluetooth Pairing Problem",
    ] },
    { title: "Case and battery", labels: [
      "Case Not Charging",
      "Case Lid / Hinge Broken",
      "Battery Drains Fast",
    ] },
  ],
  console: [
    { title: "Controller and buttons", labels: [
      "Controller Drift",
      "Controller Buttons Not Working",
    ] },
    { title: "Disc drive and ports", labels: [
      "Disc Drive Not Working",
      "HDMI Port Not Working",
      "USB Ports Not Working",
    ] },
    { title: "Wi-Fi and Bluetooth", labels: [
      "Wi-Fi Not Working",
      "Bluetooth Not Working",
    ] },
    { title: "Storage, cooling and power", labels: [
      "Storage / Update Error",
      "Overheating / Fan Noise",
      "Power Supply Faulty",
    ] },
  ],
  camera: [
    { title: "Focus, shutter and lens", labels: [
      "Autofocus Not Working",
      "Shutter Not Working",
      "Lens Scratched / Fungus",
    ] },
    { title: "Display, viewfinder and controls", labels: [
      "LCD Screen Not Working",
      "Viewfinder Not Working",
      "Buttons / Dials Not Working",
    ] },
    { title: "Flash and sensor", labels: [
      "Flash Not Working",
      "Sensor Dust / Spots",
    ] },
    { title: "Memory card and wireless connections", labels: [
      "Memory Card Slot Not Working",
      "Wi-Fi / Bluetooth Not Working",
    ] },
    { title: "Battery and compartment", labels: [
      "Battery Faulty",
      "Battery Door Broken",
    ] },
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
  "Finger Touch Not Working": ["Does fingerprint unlock work?", "No"],
  "Face ID / Face Sensor Not Working": ["Does face unlock work?", "No"],
  "Audio Receiver (Earpiece) Not Working": ["Can you hear calls through the earpiece?", "No"],
  "Vibrator Not Working": ["Does the phone vibrate for alerts?", "No"],
  "Battery Faulty": ["Is the battery faulty or not holding charge?", "Yes"],
  "Camera Glass Broken": ["Is the camera glass broken or cracked?", "Yes"],
  "Hinge Broken / Loose": ["Is the hinge broken or loose?", "Yes"],
  "Overheating / Fan Noise": [
    "Does it overheat or make loud fan noise?",
    "Yes",
  ],
  "Strap Broken": ["Is the strap broken?", "Yes"],
  "Left Earbud No Sound": ["Does the left earbud play sound?", "No"],
  "Right Earbud No Sound": ["Does the right earbud play sound?", "No"],
  "Bluetooth Pairing Problem": [
    "Does it have Bluetooth pairing problems?",
    "Yes",
  ],
  "Case Not Charging": ["Does the charging case charge properly?", "No"],
  "Case Lid / Hinge Broken": ["Is the case lid or hinge broken?", "Yes"],
  "Battery Drains Fast": ["Does the battery drain unusually fast?", "Yes"],
  "Controller Drift": ["Does the controller have joystick drift?", "Yes"],
  "Storage / Update Error": ["Does it show storage or update errors?", "Yes"],
  "Power Supply Faulty": ["Is the power supply faulty?", "Yes"],
  "Lens Scratched / Fungus": [
    "Is the lens scratched or affected by fungus?",
    "Yes",
  ],
  "Sensor Dust / Spots": ["Does the sensor have dust or spots?", "Yes"],
  "Battery Door Broken": ["Is the battery door broken?", "Yes"],
  "Charging Not Working": ["Does the device charge properly?", "No"],
  "Touch Not Working": ["Is the touch screen working properly?", "No"],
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
  const screenQs = SCREEN_BODY_ISSUES.filter(label => !earbuds || !label.includes("screen")).map((label) => ({
    label,
    question: conditionText[label],
    hint: category === "console" && label.includes("screen") ? "Choose No if your console has no built-in screen." : undefined,
    bad: "Yes",
  }));
  const groups = sections.map(({ title, labels }, index) => ({ title, cell: 9 + index, questions: labels.map(toQuestion) }));
  const problemQs = groups.flatMap(group => group.questions);
  const physical = [
    ...(!earbuds ? [{cell:7, title:surface[0], questions:screenQs.slice(0,2)}] : []),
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
