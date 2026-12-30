import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { SellProgress } from "./SellProgress";

import { ProductArt } from "../../components/ProductArt";

const keyFor = question => question.key ?? question.label;

export function YesNoList({ category, groups, step, model, answers, setAnswers, next, back }) {
  const location = useLocation();
  const navigate = useNavigate();
  // Split at topic boundaries, keeping the question counts similar on each page.
  const pages = [];
  let remaining = groups;
  // One basics page followed by two balanced condition pages for every category.
  const count = step === 2 ? 1 : 2;
  for (let i = count; i > 0; i--) {
    const target = remaining.reduce((sum, group) => sum + group.questions.length, 0) / i;
    let size = 1;
    let used = remaining[0].questions.length;
    while (size < remaining.length - i + 1) {
      const added = remaining[size].questions.length;
      if (i > 1 && Math.abs(used - target) <= Math.abs(used + added - target)) break;
      used += added;
      size++;
    }
    pages.push(remaining.slice(0, size));
    remaining = remaining.slice(size);
  }
  const [page, setPage] = useState(() => Math.min(location.state?.checkPage ?? 0, count - 1));
  useEffect(() => {
    if (location.state?.checkPage !== page ||
        JSON.stringify(location.state?.checks) !== JSON.stringify(answers)) {
      navigate(location.pathname + location.search, {
        replace: true,
        state: { checks: answers, checkPage: page },
      });
    }
  }, [answers, page, location, navigate]);
  const heading = useRef(null);
  const form = useRef(null);
  const visible = pages[page];
  const items = visible.flatMap(group => group.questions);
  const answered = q => ["Yes", "No"].includes(answers[keyFor(q)]);
  const completed = items.filter(answered).length;
  const last = page === count - 1;
  const move = index => {
    setPage(index);
    heading.current.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  const advance = () => {
    const missing = items.findIndex(q => !answered(q));
    if (missing >= 0) {
      const control = form.current.querySelectorAll("fieldset")[missing];
      control.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      control.querySelector("input").focus({ preventScroll: true });
      return;
    }
    if (last) next();
    else move(page + 1);
  };

  return (
    <main className="flow checks">
      <SellProgress step={step} />
      <div className="check-label">
        <span>{model || "Your device"}</span>
        <span>Check {step === 2 ? 1 : page + 2} of 3</span>
      </div>
      <h1 className={step === 3 ? "sr-only" : undefined} tabIndex={-1} ref={heading} aria-live="polite">
        {step === 2 ? "Device basics" : visible.map(group => group.title).join(" · ")}
      </h1>
      <div className="check-page" key={page} ref={form}>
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
        <button type="button" className="previous" onClick={() => page ? move(page - 1) : back()}>Back</button>
        <button type="button" className="primary" onClick={advance}>
          {completed < items.length ? "Next unanswered" : last && step === 3 ? "View estimate" : "Continue"} →
        </button>
      </div>
    </main>
  );
}
