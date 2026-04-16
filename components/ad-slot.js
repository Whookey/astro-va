export function AdSlot({ copy, placement = "inline", className = "" }) {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim();
  const slot = process.env.NEXT_PUBLIC_ADSENSE_SLOT?.trim();
  const adsEnabled =
    process.env.NEXT_PUBLIC_ENABLE_AD_SLOTS === "true" &&
    Boolean(client) &&
    Boolean(slot);

  if (!adsEnabled) {
    return null;
  }

  const slotId = `ad-${placement}`;

  return (
    <aside
      id={slotId}
      className={`ad-reserve glass-panel border border-dotted border-line bg-surface-strong px-5 py-4 ${className}`.trim()}
      aria-label={copy.ariaLabel || copy.label}
      data-ad-placement={placement}
    >
      <p className="sr-only">{copy.label}</p>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
