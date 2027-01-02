import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { SimpleHeader, headerButtonClass } from "../../components/Logo";
import { conditionGroups } from "./conditionGroups";
import { YesNoList } from "./YesNoList";

// Step 2 of the sell flow: quick Yes/No checks, carried to the pickup page in the URL.
const Q = {
  calls: {
    label: "Calls working",
    question: "Are you able to make and receive calls?",
    hint: "Try a call with your SIM card.",
  },
  powerOn: {
    label: "Powers on & works",
    question: "Does your device switch on and work properly?",
    hint: "Check that it boots up and runs without restarting or freezing.",
  },
  touch: {
    label: "Touch screen working",
    question: "Is your device's touch screen working properly?",
    hint: "Check the touch screen functionality of your device.",
  },
  originalScreen: {
    label: "Original screen",
    question: "Is your device's screen original?",
    hint: "Choose Yes if it was never changed or changed by an authorised service centre.",
  },
  display: {
    label: "Display without lines/spots",
    question: "Is the display free of lines, dead pixels and spots?",
    hint: "Open a plain white screen and look for marks or discoloration.",
  },
  keyboard: {
    label: "Keyboard & trackpad working",
    question: "Are the keyboard and trackpad working properly?",
    hint: "Check every key and the trackpad click and scrolling.",
  },
  battery: {
    label: "Battery holds charge",
    question: "Does the battery charge and hold its charge normally?",
    hint: "Check it charges with the charger and lasts a normal day of use.",
  },
  sound: {
    label: "Sound from both sides",
    question: "Do both earbuds play sound clearly?",
    hint: "Play music and check the left and right earbuds separately.",
  },
  caseCharging: {
    label: "Case charges earbuds",
    question: "Does the charging case charge the earbuds?",
    hint: "Put the earbuds in the case and check they start charging.",
  },
  controller: {
    label: "Controller working",
    question: "Is the controller working properly?",
    hint: "Check all buttons, triggers and joysticks for drift or faults.",
  },
  discDrive: {
    label: "Games load properly",
    question: "Do games and the disc drive (if any) load properly?",
    hint: "Start a game and check it loads without errors.",
  },
  lens: {
    label: "Lens clean, no fungus",
    question: "Is the lens free of scratches, fungus and haze?",
    hint: "Look through the lens against light to check for marks.",
  },
  shutter: {
    label: "Shutter & autofocus working",
    question: "Are the shutter and autofocus working properly?",
    hint: "Take a few photos and check focus and shutter release.",
  },
  warranty: {
    label: "Under warranty",
    question: "Is your device under manufacturer warranty?",
    hint: "A valid bill can help you get a better price.",
  },
  gstBill: {
    label: "GST bill with same IMEI/serial",
    question:
      "Do you have a GST invoice matching this device?",
    hint: "Check the IMEI or serial number on the invoice.",
  },
};

// The checks asked for each device type (phones match the original Selltronics-style list).
const BY_CATEGORY = {
  phone: ["calls", "touch", "originalScreen", "warranty", "gstBill"],
  tablet: ["powerOn", "touch", "originalScreen", "warranty", "gstBill"],
  laptop: ["powerOn", "display", "keyboard", "warranty", "gstBill"],
  smartwatch: ["powerOn", "touch", "battery", "warranty", "gstBill"],
  earbuds: ["sound", "caseCharging", "battery", "warranty", "gstBill"],
  console: ["powerOn", "controller", "discDrive", "warranty", "gstBill"],
  camera: ["powerOn", "lens", "shutter", "warranty", "gstBill"],
};

const basics = {
  phone: "Calls and touchscreen",
  tablet: "Power and touchscreen",
  laptop: "Power, display and keyboard",
  smartwatch: "Power, touch and battery",
  earbuds: "Sound and charging",
  console: "Power, controller and games",
  camera: "Power, lens and focus",
};

const withKey = (key) => ({ key, ...Q[key] });
export const deviceQuestions = (category) =>
  (BY_CATEGORY[category] || ["powerOn", "warranty", "gstBill"]).map(withKey);
// Every check, for showing answers on orders of any device type.
export const ALL_DEVICE_QUESTIONS = Object.keys(Q).map(withKey);


export function DeviceQuestionsPage() {
  const [params] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const questions = deviceQuestions(params.get("cat"));
  const {first} = conditionGroups(params.get("cat") || "phone", questions.length);
  const earlier = first.flatMap(g => g.questions);
  const packed = params.get("physicalAnswers") || "";
  const [answers, setAnswers] = useState(() =>
    location.state?.checks || Object.fromEntries(
      [...questions.map(({ key }) => [key, params.get(key) || ""]),
       ...earlier.map(({label},i) => [label, ({y:"Yes", n:"No"})[packed[i]] || ""])],
    ),
  );
  useEffect(() => {
    document.title = "Tell us more about your device | InstaCashMart";
  }, []);
  const next = () => {
    const q = new URLSearchParams(params);
    for (const { key } of questions) {
      q.set(key, answers[key]);
    }
    q.set("physicalAnswers", earlier.map(({label}) => answers[label] === "Yes" ? "y" : "n").join(""));
    navigate(`/device-problems?${q}`);
  };
  // Fallback when there is no history to go back to (link opened directly).
  const back = `/sell?cat=${encodeURIComponent(params.get("cat") || "phone")}`;
  return (
    <>
      <SimpleHeader
        action={
          <Link
            to={back}
            onClick={(ev) => {
              if (window.history.state?.idx > 0) {
                ev.preventDefault();
                navigate(-1);
              }
            }}
            className={headerButtonClass}
          >
            <i className="fa-solid fa-arrow-left text-xs" />
            <span>Edit Details</span>
          </Link>
        }
      />
      <YesNoList category={params.get("cat") || "phone"}
        groups={[
          { cell: 6, title: basics[params.get("cat")] || "Power", questions: questions.slice(0, -2) },
          { cell: 5, title: "Warranty and purchase bill", questions: questions.slice(-2) },
          ...first,
        ]}
        step={2}
        model={params.get("model")}
        answers={answers}
        setAnswers={setAnswers}
        next={next}
        back={() => window.history.state?.idx > 0 ? navigate(-1) : navigate(back)}
      />
    </>
  );
}
