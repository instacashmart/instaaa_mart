const steps = [
  ["Get an estimate", "Choose your model and tell us about its condition."],
  ["Book a free pickup", "Pick a day and time that work for you."],
  ["Review the offer", "Our pickup partner checks your device and confirms the price."],
  ["Get paid", "Accept the offer and receive payment before handing over your device."]
];

export function SellingSteps({ heading: Title = "h2" }) {
  return (
    <section className="selling-steps" aria-labelledby="selling-guide">
      <Title id="selling-guide">How selling works</Title>
      <ol>
        {steps.map(([title, text], i) => (
          <li key={title}>
            <span aria-hidden="true" style={{backgroundPosition: (i % 2 ? "100%" : "0%") + (i < 2 ? " 0%" : " 100%")}} />
            <div><strong><b>{i + 1}</b>{title}</strong><p>{text}</p></div>
          </li>
        ))}
      </ol>
    </section>
  );
}
