const steps = ["Order", "Checkout", "Done"];

export default function Steps({ current }) {
  return (
    <ol className="steps" aria-label="Order progress">
      {steps.map((s, i) => (
        <li
          key={s}
          className={i < current ? "is-done" : i === current ? "is-current" : undefined}
          aria-current={i === current ? "step" : undefined}
        >
          <span className="step-dot">{i < current ? "✓" : i + 1}</span>
          {s}
        </li>
      ))}
    </ol>
  );
}
