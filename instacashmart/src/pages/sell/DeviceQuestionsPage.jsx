import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { SimpleHeader, headerButtonClass } from "../../components/Logo";

// Step 2 of the sell flow: quick Yes/No checks, carried to the pickup page in the URL.
const Q = {
  calls: {
    label: "Calls working",
    question: "Are you able to make and receive calls?",
    hint: "Check your device for cellular network connectivity issues.",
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
    question: "Do you have a GST valid bill with the same IMEI / serial number?",
    hint: "Make sure your bill has the device IMEI or serial number mentioned on it.",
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

const withKey = (key) => ({ key, ...Q[key] });
export const deviceQuestions = (category) =>
  (BY_CATEGORY[category] || ["powerOn", "warranty", "gstBill"]).map(withKey);
// Every check, for showing answers on orders of any device type.
export const ALL_DEVICE_QUESTIONS = Object.keys(Q).map(withKey);

export const SELL_STEPS = 4;

export function DeviceQuestionsPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const questions = deviceQuestions(params.get("cat"));
  const [answers, setAnswers] = useState(() =>
    Object.fromEntries(
      questions.map(({ key }) => [key, params.get(key) || ""]),
    ),
  );
  useEffect(() => {
    document.title = "Tell us more about your device | InstaCashMart";
  }, []);
  const done = questions.every(({ key }) => answers[key]);
  const next = () => {
    const q = new URLSearchParams(params);
    for (const { key } of questions) {
      q.set(key, answers[key]);
    }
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
              if (window.history.length > 1) {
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
      <main className="max-w-3xl mx-3 sm:mx-4 md:mx-auto mt-4 mb-10">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <span className="text-[11px] font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full">
            Step 2 of {SELL_STEPS}
          </span>
          <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 mt-2">
            Tell us more about your device
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {params.get("model") ? `${params.get("model")} • ` : ""}These answers
            help us prepare an accurate inspection quote.
          </p>
          <div className="mt-5 divide-y divide-slate-100">
            {questions.map(({ key, question, hint }) => (
              <fieldset key={key} className="py-4 first:pt-0">
                <legend className="text-sm font-bold text-slate-900">
                  {question}
                </legend>
                <p className="text-xs text-slate-500 mt-0.5">{hint}</p>
                <div className="flex gap-2 mt-2.5">
                  {["Yes", "No"].map((opt) => {
                    const on = answers[key] === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setAnswers((a) => ({ ...a, [key]: opt }))}
                        className={`min-w-[72px] px-5 py-2.5 rounded-xl border text-sm transition ${on ? "border-brand-600 bg-brand-50/40 font-bold text-slate-900" : "border-slate-200 text-slate-700 hover:border-slate-400"}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            ))}
          </div>
          <div className="flex items-center gap-3 mt-4 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-5 py-3 rounded-xl border border-slate-200 text-sm font-bold text-slate-700 hover:border-slate-400 transition"
            >
              Back
            </button>
            <button
              type="button"
              disabled={!done}
              onClick={next}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-8 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-sm font-bold transition"
            >
              Continue <i className="fa-solid fa-arrow-right text-xs" />
            </button>
          </div>
          {!done && (
            <p className="text-[11px] text-slate-400 mt-2">
              Answer all {questions.length} questions to continue.
            </p>
          )}
        </section>
      </main>
    </>
  );
}
