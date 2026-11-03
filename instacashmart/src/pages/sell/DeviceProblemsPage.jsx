import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { SimpleHeader, headerButtonClass } from "../../components/Logo";
import { SELL_STEPS } from "./DeviceQuestionsPage";

// Step 3 of the sell flow: tick every functional or physical problem, carried to the pickup page.
const PROBLEMS = {
  phone: [
    "Front Camera Not Working",
    "Back Camera Not Working",
    "Volume Button Not Working",
    "Power Button Not Working",
    "Silent Switch Not Working",
    "Finger Touch Not Working",
    "Face ID / Face Sensor Not Working",
    "Proximity Sensor Not Working",
    "Wi-Fi Not Working",
    "Bluetooth Not Working",
    "Battery Faulty",
    "Charging Port Not Working",
    "Speaker Not Working",
    "Audio Receiver (Earpiece) Not Working",
    "Microphone Not Working",
    "Vibrator Not Working",
    "Camera Glass Broken",
  ],
  tablet: [
    "Front Camera Not Working",
    "Back Camera Not Working",
    "Volume Button Not Working",
    "Power Button Not Working",
    "Fingerprint / Face ID Not Working",
    "SIM / Cellular Not Working",
    "Wi-Fi Not Working",
    "Bluetooth Not Working",
    "Battery Faulty",
    "Charging Port Not Working",
    "Speaker Not Working",
    "Microphone Not Working",
    "Camera Glass Broken",
  ],
  laptop: [
    "Keyboard Keys Not Working",
    "Trackpad Not Working",
    "Webcam Not Working",
    "Speaker Not Working",
    "Microphone Not Working",
    "Wi-Fi Not Working",
    "Bluetooth Not Working",
    "Battery Faulty",
    "Charging Port / Adapter Not Working",
    "USB Ports Not Working",
    "Hinge Broken / Loose",
    "Fingerprint Reader Not Working",
    "Overheating / Fan Noise",
  ],
  smartwatch: [
    "Touch Not Working",
    "Heart Rate Sensor Not Working",
    "GPS Not Working",
    "Bluetooth Not Working",
    "Battery Faulty",
    "Charging Not Working",
    "Buttons / Crown Not Working",
    "Speaker Not Working",
    "Microphone Not Working",
    "Vibration Not Working",
    "Strap Broken",
  ],
  earbuds: [
    "Left Earbud No Sound",
    "Right Earbud No Sound",
    "Microphone Not Working",
    "Noise Cancellation Not Working",
    "Bluetooth Pairing Problem",
    "Touch Controls Not Working",
    "Case Not Charging",
    "Case Lid / Hinge Broken",
    "Battery Drains Fast",
  ],
  console: [
    "Controller Drift",
    "Controller Buttons Not Working",
    "Disc Drive Not Working",
    "HDMI Port Not Working",
    "USB Ports Not Working",
    "Wi-Fi Not Working",
    "Bluetooth Not Working",
    "Storage / Update Error",
    "Overheating / Fan Noise",
    "Power Supply Faulty",
  ],
  camera: [
    "Autofocus Not Working",
    "Shutter Not Working",
    "Lens Scratched / Fungus",
    "LCD Screen Not Working",
    "Viewfinder Not Working",
    "Buttons / Dials Not Working",
    "Flash Not Working",
    "Memory Card Slot Not Working",
    "Wi-Fi / Bluetooth Not Working",
    "Sensor Dust / Spots",
    "Battery Faulty",
    "Battery Door Broken",
  ],
};

export const deviceProblems = (category) =>
  PROBLEMS[category] || PROBLEMS.phone;

export function DeviceProblemsPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const problems = deviceProblems(params.get("cat"));
  const [picked, setPicked] = useState(() =>
    (params.get("problems") || "").split(", ").filter((p) => problems.includes(p)),
  );
  useEffect(() => {
    document.title = "Functional or Physical Problems | InstaCashMart";
  }, []);
  const next = () => {
    const q = new URLSearchParams(params);
    q.set("problems", picked.join(", "));
    navigate(`/pickup?${q}`);
  };
  return (
    <>
      <SimpleHeader
        action={
          <Link
            to={`/device-check?${params}`}
            onClick={(ev) => {
              if (window.history.length > 1) {
                ev.preventDefault();
                navigate(-1);
              }
            }}
            className={headerButtonClass}
          >
            <i className="fa-solid fa-arrow-left text-xs" />
            <span>Back</span>
          </Link>
        }
      />
      <main className="max-w-3xl mx-3 sm:mx-4 md:mx-auto mt-4 mb-10">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <span className="text-[11px] font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full">
            Step 3 of {SELL_STEPS}
          </span>
          <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 mt-2">
            Functional or Physical Problems
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {params.get("model") ? `${params.get("model")} • ` : ""}Please
            select all applicable issues to receive an accurate quote.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mt-5">
            {problems.map((p) => {
              const on = picked.includes(p);
              return (
                <label
                  key={p}
                  className={`cursor-pointer flex flex-col gap-3 min-h-[84px] p-3 rounded-xl border text-xs font-semibold leading-snug transition ${on ? "border-brand-600 bg-brand-50/40 text-slate-900" : "border-slate-200 bg-white text-slate-700 hover:border-brand-500"}`}
                >
                  <input
                    type="checkbox"
                    checked={on}
                    onChange={() =>
                      setPicked((list) =>
                        on ? list.filter((x) => x !== p) : [...list, p],
                      )
                    }
                    className="rounded border-slate-300 accent-brand-600"
                  />
                  <span>{p}</span>
                </label>
              );
            })}
          </div>
          <p className="text-[11px] text-slate-400 mt-3">
            No problems? Leave everything unticked and continue.
          </p>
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
              onClick={next}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-8 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold transition"
            >
              Continue <i className="fa-solid fa-arrow-right text-xs" />
            </button>
          </div>
        </section>
      </main>
    </>
  );
}
