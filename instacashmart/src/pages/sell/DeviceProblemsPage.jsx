import { useAdminModels } from "../../data/sellModels";
import { PickupPriceNotice } from "./PickupPriceNotice";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { SimpleHeader, headerButtonClass } from "../../components/Logo";
import { CloseButton, Modal } from "../../components/Modal";
import { formatPrice } from "../../lib/format";
import { deviceQuestions } from "./DeviceQuestionsPage";
import { evaluateDevice } from "./evaluateDevice";
import { YesNoList } from "./YesNoList";

import { conditionGroups } from "./conditionGroups";
export { deviceProblems, SCREEN_BODY_ISSUES } from "./conditionGroups";

export function DeviceProblemsPage() {
  useAdminModels();
  const [params] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const category = params.get("cat") || "phone";
  const {screenQs, problemQs, first, second} = conditionGroups(category, deviceQuestions(category).length);
  const earlier = first.flatMap(g => g.questions);
  const packed = params.get("physicalAnswers") || "";
  const hasFirst = packed.length === earlier.length && /^[yn]+$/.test(packed);
  const [answers, setAnswers] = useState(() => {
    if (location.state?.checks) return location.state.checks;
    // Coming back from a later step: rebuild the answers from the saved lists.
    const back = params.has("problems") && params.has("screenBody");
    const saved = [
      ...(params.get("screenBody") || "").split(", "),
      ...(params.get("problems") || "").split(", "),
    ];
    return Object.fromEntries(
      [...screenQs, ...problemQs].map((q) => [
        q.label,
        !back
          ? ""
          : saved.includes(q.label)
            ? q.bad
            : q.bad === "Yes"
              ? "No"
              : "Yes",
      ]),
    );
  });
  const combined = {...answers};
  if (hasFirst) earlier.forEach((q,i) => { combined[q.label] = packed[i] === "y" ? "Yes" : "No"; });
  const screenIssues = screenQs
    .filter((q) => combined[q.label] === q.bad)
    .map((q) => q.label);
  const picked = problemQs
    .filter((q) => combined[q.label] === q.bad)
    .map((q) => q.label);
  useEffect(() => {
    document.title = "Device condition | InstaCashMart";
  }, []);
  const [showEstimate, setEstimate] = useState(null);
  const answered = () => {
    const q = new URLSearchParams(params);
    q.set("screenBody", screenIssues.join(", "));
    q.set("problems", picked.join(", "));
    return q;
  };
  // Keep the customer summary short. The admin sees the breakdown after booking.
  const next = () => setEstimate(true);
  const estimate = showEstimate ? evaluateDevice(answered(), deviceQuestions(params.get("cat"))) : null;
  const basePrice = estimate?.listed || 0;
  const proceed = () => {
    const q = answered();
    for (const key of ["deductions", "deduction", "estimate"]) q.delete(key);
    if (q.has("condition") && q.has("basePrice")) q.delete("price");
    navigate(`/pickup?${q}`);
  };
  return (
    <>
      <SimpleHeader
        action={
          <Link
            to={`/device-check?${params}`}
            onClick={(ev) => {
              if (window.history.state?.idx > 0) {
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
      <YesNoList category={category}
        groups={hasFirst ? second : [...first, ...second]}
        step={3}
        model={params.get("model")}
        answers={answers}
        setAnswers={setAnswers}
        next={next}
        back={() => window.history.state?.idx > 0 ? navigate(-1) : navigate("/device-check?" + params)}
      />
      <Modal open={!!estimate} onClose={() => setEstimate(null)}>
        {estimate && (
          <div className="max-h-[calc(100dvh-2.5rem)] overflow-y-auto p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full">
                  Estimated price
                </span>
                <h2 className="text-base font-extrabold text-slate-900 mt-2">
                  {params.get("model") || "Your device"}
                </h2>
              </div>
              <CloseButton onClick={() => setEstimate(null)} />
            </div>
            {!!estimate.base && (
              <>
                <div className="mt-4 px-1 text-sm">
                  <div className="flex items-center justify-between gap-3 font-semibold text-slate-700">
                    <span>
                      Base price
                      {(params.get("ram") || params.get("storage")) && (
                        <span className="font-medium text-slate-500">
                          {" "}
                          ({[params.get("ram"), params.get("storage")]
                            .filter(Boolean)
                            .join(" / ")})
                        </span>
                      )}
                    </span>
                    <span>{formatPrice(basePrice)}</span>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between rounded-2xl bg-brand-50 border border-brand-100 px-4 py-3">
                  <span className="text-sm font-bold text-slate-700">
                    Estimated offer
                  </span>
                  <span className="shrink-0 text-xl font-extrabold text-brand-700">
                    {formatPrice(estimate.final)}
                  </span>
                </div>
              </>
            )}
            <div className="mt-3">
              <PickupPriceNotice />
            </div>
            <div className="flex items-center gap-3 mt-5">
              <button
                type="button"
                onClick={() => setEstimate(null)}
                className="px-5 py-3 rounded-xl border border-slate-200 text-sm font-bold text-slate-700 hover:border-slate-400 transition"
              >
                Edit answers
              </button>
              <button
                type="button"
                onClick={proceed}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold transition"
              >
                Continue <i className="fa-solid fa-arrow-right text-xs" />
              </button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
