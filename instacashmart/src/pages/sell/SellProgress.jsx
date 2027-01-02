const steps = ["Details", "Condition", "Functions", "Pickup"];

export function SellProgress({ step }) {
  return (
    <ol className="steps" aria-label="Selling progress">
      {steps.map((name, i) => (
        <li key={name} aria-current={i + 1 === step ? "step" : undefined} className={i < step ? "active" : ""}>
          <span>{i + 1 < step ? "✓" : i + 1}</span>{name}
        </li>
      ))}
    </ol>
  );
}
