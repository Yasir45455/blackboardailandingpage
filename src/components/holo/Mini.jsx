export const AccuracyRing = ({ value = 96, label = "Accuracy", size = 96 }) => {
  const r = 40;
  const c = 2 * Math.PI * r;
  return (
    <div className="ring" style={{ width: size }} data-testid="accuracy-ring">
      <svg viewBox="0 0 100 100">
        <circle className="ring-bg" cx="50" cy="50" r={r} />
        <circle
          className="ring-fg"
          cx="50"
          cy="50"
          r={r}
          strokeDasharray={c}
          strokeDashoffset={c * (1 - value / 100)}
        />
      </svg>
      <div className="ring-val">
        <strong>{value}%</strong>
        <span>{label}</span>
      </div>
    </div>
  );
};

export const Heatmap = ({ cells = 42 }) => (
  <div className="heatmap" data-testid="mastery-heatmap">
    {Array.from({ length: cells }).map((_, i) => (
      <i key={i} className={`hm l${(i * 53 + 17) % 5}`} />
    ))}
  </div>
);

export const Bars = ({ items }) => (
  <div className="bars" data-testid="mastery-bars">
    {items.map((b) => (
      <div className="bar-row" key={b.label}>
        <span className="bar-label">{b.label}</span>
        <div className="bar-track">
          <div className="bar-fill" style={{ width: `${b.value}%` }} />
        </div>
        <span className="bar-num">{b.value}%</span>
      </div>
    ))}
  </div>
);

export const Tag = ({ children, tone = "teal" }) => (
  <span className={`tag tag-${tone}`}>{children}</span>
);
