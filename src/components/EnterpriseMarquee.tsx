"use client";

const partners = [
  { name: "AURUM CLEARING", region: "ZURICH" },
  { name: "VANGUARD BIOSYSTEMS", region: "BOSTON" },
  { name: "LUMINA HOROLOGY", region: "GENEVA" },
  { name: "MERIDIAN SOVEREIGN", region: "LONDON" },
  { name: "HELIOS QUANTUM", region: "SAN FRANCISCO" },
  { name: "KESTREL AEROSPACE", region: "MUNICH" },
  { name: "VERIDIAN CAPITAL", region: "SINGAPORE" },
  { name: "OBSIDIAN LABS", region: "BENGALURU" },
];

export default function EnterpriseMarquee() {
  const repeated = [...partners, ...partners];

  return (
    <div className="relative border-y border-white/[0.06] bg-[#050609]/90 py-8 overflow-hidden">
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 sm:w-40 z-10 bg-gradient-to-r from-[#030305] to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 sm:w-40 z-10 bg-gradient-to-l from-[#030305] to-transparent" />

      <div className="max-w-7xl mx-auto px-6 mb-5 flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.28em] uppercase text-[#8E95A5]">
          Trusted by Sovereign Institutions &amp; Global Category Leaders
        </span>
        <span className="hidden sm:inline font-mono text-[10px] tracking-[0.2em] uppercase text-[#C9A25B]">
          $4.8B+ Client Enterprise Value Architected
        </span>
      </div>

      <div className="overflow-hidden">
        <div className="animate-marquee items-center gap-14 pr-14">
          {repeated.map((partner, idx) => (
            <div
              key={`${partner.name}-${idx}`}
              className="flex items-center gap-3 group shrink-0"
            >
              <span className="w-1.5 h-1.5 rotate-45 bg-[#C9A25B]/60 group-hover:bg-[#F0D59C] transition-colors" />
              <span className="font-display text-sm sm:text-base font-semibold tracking-[0.22em] text-white/45 group-hover:text-white/90 transition-colors">
                {partner.name}
              </span>
              <span className="font-mono text-[9px] tracking-[0.2em] text-[#C9A25B]/55">
                {partner.region}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
