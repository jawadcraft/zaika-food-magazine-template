export function Divider({ label }: { label?: string }) {
  return (
    <div className="section-divider" role="presentation">
      <span className="section-divider__rule" />
      {label && <span className="section-divider__label">{label}</span>}
      <span className="section-divider__lozenge" aria-hidden="true">
        ❖
      </span>
      <span className="section-divider__rule" />
    </div>
  );
}
