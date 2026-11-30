const ITEMS = [
  'Bamboo Products',
  'Digital Products',
  'TerraForge Spatial Tech',
  'Process · Participate · Promote',
  'IIEST Shibpur Incubated',
  'Bamboo Fiber R&D',
];

export function TickerSection() {
  return (
    <div className="overflow-hidden border-y border-lime/15 bg-forest py-4 text-ivory" aria-label="Brand highlights">
      <div className="animate-marquee flex w-max">
        {[0, 1].map((dup) => (
          <div
            key={dup}
            className="flex items-center gap-10 pr-10 text-[11px] font-medium uppercase tracking-[0.2em]"
            aria-hidden={dup === 1}
          >
            {ITEMS.map((item) => (
              <span key={`${dup}-${item}`} className="inline-flex items-center gap-4 whitespace-nowrap">
                <span className="h-1.5 w-1.5 rounded-full bg-lime" aria-hidden="true" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

