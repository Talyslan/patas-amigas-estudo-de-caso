export function MapCanvas() {
  return (
    <div
      aria-hidden="true"
      className="rounded-card border-ink-100 bg-sand-100 relative h-full min-h-64 w-full cursor-default overflow-hidden border"
    >
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 block h-full w-full"
      >
        <rect width="400" height="300" className="fill-sand-100" />
        <rect x="24" y="24" width="72" height="54" rx="6" className="fill-cream" />
        <rect x="112" y="24" width="92" height="54" rx="6" className="fill-ink-100" />
        <rect x="220" y="24" width="64" height="54" rx="6" className="fill-cream" />
        <rect x="300" y="24" width="76" height="54" rx="6" className="fill-ink-100" />
        <rect x="24" y="112" width="72" height="70" rx="6" className="fill-ink-100" />
        <rect x="24" y="198" width="72" height="78" rx="6" className="fill-cream" />
        <rect x="112" y="112" width="92" height="70" rx="6" className="fill-cream" />
        <rect x="112" y="198" width="92" height="78" rx="6" className="fill-ink-100" />
        <rect x="220" y="112" width="64" height="70" rx="6" className="fill-moss-100" />
        <rect x="300" y="112" width="76" height="70" rx="6" className="fill-cream" />
        <rect x="220" y="198" width="64" height="78" rx="6" className="fill-cream" />
        <rect x="300" y="198" width="76" height="78" rx="6" className="fill-ink-100" />
        <path
          d="M0 94 H400 M0 190 H400 M104 0 V300 M212 0 V300 M292 0 V300"
          className="stroke-cream fill-none"
          strokeWidth="16"
        />
        <path
          d="M0 94 H400 M0 190 H400 M104 0 V300 M212 0 V300 M292 0 V300"
          className="stroke-ink-200 fill-none"
          strokeWidth="1"
          strokeDasharray="8 8"
        />
        <path
          d="M152 88 C204 118 196 154 236 190"
          className="stroke-clay-400 fill-none"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="4 8"
        />
        <circle cx="236" cy="190" r="22" className="fill-clay-600/20" />
        <circle cx="236" cy="190" r="11" className="fill-clay-600" />
        <circle cx="236" cy="186" r="4" className="fill-cream" />
        <path d="M236 199 L229 190 L243 190 Z" className="fill-clay-600" />
      </svg>
    </div>
  );
}
