export function AdSlot({ copy, className = "" }) {
  return (
    <div
      className={`glass-panel card-hover border border-dotted border-line bg-surface-strong px-5 py-4 ${className}`.trim()}
    >
      <p className="eyebrow text-[11px] text-muted">
        {copy.label}
      </p>
      <p className="mt-2 text-sm leading-7 text-muted">{copy.description}</p>
    </div>
  );
}
