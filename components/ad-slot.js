export function AdSlot({ copy, placement = "inline", className = "" }) {
  const slotId = `ad-${placement}`;

  return (
    <aside
      id={slotId}
      className={`ad-reserve glass-panel border border-dotted border-line bg-surface-strong px-5 py-4 ${className}`.trim()}
      aria-label={copy.ariaLabel || copy.label}
      data-ad-placement={placement}
    >
      {/* astro-va-ad-slot */}
      <p className="eyebrow text-[11px] text-muted">
        {copy.label}
      </p>
      <p className="mt-2 text-sm leading-7 text-muted">{copy.description}</p>
    </aside>
  );
}
