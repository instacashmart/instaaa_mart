import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { SellProgress } from "./SellProgress";

import { ProductArt } from "../../components/ProductArt";

const keyFor = question => question.key ?? question.label;

export function YesNoList({ category, groups, step, model, answers, setAnswers, next, back }) {
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    if (JSON.stringify(location.state?.checks) !== JSON.stringify(answers)) {
      navigate(location.pathname + location.search, {
        replace: true,
        state: { checks: answers },
      });
    }
  }, [answers, location, navigate]);
  useEffect(() => { window.scrollTo(0, 0); }, [step]);
  const form = useRef(null);
  const visible = groups;
  const items = visible.flatMap(group => group.questions);
  const answered = q => ["Yes", "No"].includes(answers[keyFor(q)]);
  const completed = items.filter(answered).length;
  const advance = () => {
    const missing = items.findIndex(q => !answered(q));
    if (missing >= 0) {
      const control = form.current.querySelectorAll("fieldset")[missing];
      control.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      control.querySelector("input").focus({ preventScroll: true });
      return;
    }
    next();
  };

  return (
    <main className="flow checks">
      <SellProgress step={step} />
      <div className="check-label">
        <span>{model || "Your device"}</span>
        <span>Check {step - 1} of 2</span>
      </div>
      <h1 className={step === 3 ? "sr-only" : undefined} tabIndex={-1} aria-live="polite">
        {step === 2 ? "Device basics and condition" : visible.map(group => group.title).join(" · ")}
      </h1>
      <div className="check-page" ref={form}>
        {visible.map(({ title, questions, cell }) => (
          <section className="check-group" key={title} aria-label={title}>
            <h2><ProductArt category={category} cell={cell}/>{title}</h2>
            <div className="choice-list">
              {questions.map(q => {
                const id = keyFor(q);
                const issue = q.bad ?? "No";
                const note = { warranty: "No warranty", gstBill: "No matching invoice", originalScreen: "Screen replaced" }[id] || "Issue reported";
                return (
                  <fieldset key={id} className={answered(q) ? "answered" : ""}>
                    <legend className="sr-only">{q.question}</legend>
                    <div className="choice-row">
                      <div>
                        <strong aria-hidden="true">{q.question}</strong>
                        {q.hint && <p>{q.hint}</p>}
                        {answers[id] === issue && <small className="issue-note" role="status"><i className="fa-solid fa-circle-exclamation" aria-hidden="true"/> {note}</small>}
                      </div>
                      <div className="binary">
                        {["Yes", "No"].map(option => (
                          <label key={option} data-result={option === issue ? "issue" : "good"}>
                            <input type="radio" name={id} value={option} checked={answers[id] === option}
                              onChange={() => setAnswers(previous => ({ ...previous, [id]: option }))} />
                            <span><svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16"><path d={option === issue ? "M3 3l10 10M3 13L13 3" : "M2 8l4 4 8-8"} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/></svg>{option}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </fieldset>
                );
              })}
            </div>
          </section>
        ))}
      </div>
      <div className="flow-actions check-actions">
        <div className="check-meter" role="status">
          <progress value={completed} max={items.length} aria-label="Questions answered on this page" />
          {completed} of {items.length} answered
        </div>
        <button type="button" className="previous" onClick={back}>Back</button>
        <button type="button" className="primary" onClick={advance}>
          {completed < items.length ? "Next unanswered" : step === 3 ? "View estimate" : "Continue"} →
        </button>
      </div>
    </main>
  );
}
