export function AdSlot({ copy, className = "" }) {
  return (
    <div
      className={`glass-panel card-hover rounded-[1.75rem] border border-dotted border-line bg-surface-strong px-5 py-4 ${className}`.trim()}
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-muted">
        {copy.label}
      </p>
      <p className="mt-2 text-sm leading-7 text-muted">{copy.description}</p>
    </div>
  );
}
