"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Check, Calculator, CalendarClock, Layers3, ArrowRight } from "lucide-react";

type WebsiteType = "3D Agency" | "SaaS" | "EdTech";

const websiteTypes: { label: WebsiteType; basePrice: number; weeks: number; desc: string }[] = [
  {
    label: "3D Agency",
    basePrice: 18000,
    weeks: 6,
    desc: "Flagship WebGL brand experience & interactive storytelling",
  },
  {
    label: "SaaS",
    basePrice: 28000,
    weeks: 9,
    desc: "Multi-tenant cloud platform, billing & telemetry",
  },
  {
    label: "EdTech",
    basePrice: 24000,
    weeks: 8,
    desc: "Scalable LMS, live cohorts & interactive 3D labs",
  },
];

const coreTechs = [
  { name: "React", price: 2000, weeks: 0 },
  { name: "Next.js", price: 3000, weeks: 1 },
  { name: "Three.js", price: 5500, weeks: 2 },
  { name: "Node.js", price: 3500, weeks: 1 },
  { name: "Blockchain", price: 7500, weeks: 2 },
];

const addOns = [
  { name: "Anti-Piracy Player", price: 4200, weeks: 1 },
  { name: "Razorpay/UPI", price: 2200, weeks: 1 },
  { name: "WhatsApp Alerts", price: 1800, weeks: 0 },
  { name: "Multilingual", price: 2600, weeks: 1 },
];

export default function QuoteCalculator() {
  const [selectedType, setSelectedType] = useState<WebsiteType>("3D Agency");
  const [selectedTech, setSelectedTech] = useState<string[]>(["React", "Next.js", "Three.js"]);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>(["Razorpay/UPI"]);

  const toggleTech = (name: string) => {
    setSelectedTech((prev) =>
      prev.includes(name) ? prev.filter((t) => t !== name) : [...prev, name]
    );
  };

  const toggleAddOn = (name: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(name) ? prev.filter((a) => a !== name) : [...prev, name]
    );
  };

  const estimate = useMemo(() => {
    const typeObj = websiteTypes.find((t) => t.label === selectedType)!;
    const techTotal = coreTechs
      .filter((t) => selectedTech.includes(t.name))
      .reduce((acc, t) => acc + t.price, 0);
    const addOnTotal = addOns
      .filter((a) => selectedAddOns.includes(a.name))
      .reduce((acc, a) => acc + a.price, 0);

    const techWeeks = coreTechs
      .filter((t) => selectedTech.includes(t.name))
      .reduce((acc, t) => acc + t.weeks, 0);
    const addOnWeeks = addOns
      .filter((a) => selectedAddOns.includes(a.name))
      .reduce((acc, a) => acc + a.weeks, 0);

    const total = typeObj.basePrice + techTotal + addOnTotal;
    const weeks = typeObj.weeks + Math.ceil((techWeeks + addOnWeeks) * 0.7);

    return {
      min: total,
      max: Math.round(total * 1.18),
      weeks,
    };
  }, [selectedType, selectedTech, selectedAddOns]);

  return (
    <section id="calculator" className="py-28 px-6 relative bg-[#08090C]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14 max-w-2xl">
          <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#C5A059] block mb-3">
            04 // Interactive Estimator
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight mb-4">
            Project Scope &amp;{" "}
            <span className="text-gradient-gold">Quote Calculator</span>
          </h2>
          <p className="text-[#94A3B8] text-base">
            Configure your architecture parameters to generate an instant
            investment guide and delivery roadmap.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Controls */}
          <div className="lg:col-span-7 space-y-8">
            {/* Website Type */}
            <div className="glass-panel rounded-2xl p-6 sm:p-8">
              <div className="font-mono text-xs uppercase tracking-wider text-[#E2C285] mb-4">
                1. Select Platform Archetype
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {websiteTypes.map((type) => {
                  const active = selectedType === type.label;
                  return (
                    <button
                      key={type.label}
                      onClick={() => setSelectedType(type.label)}
                      className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                        active
                          ? "bg-[#C5A059]/15 border-[#C5A059] text-white"
                          : "bg-[#050507]/60 border-white/[0.06] text-[#94A3B8] hover:border-white/20"
                      }`}
                    >
                      <div className="font-display font-bold text-base text-white mb-1">
                        {type.label}
                      </div>
                      <div className="text-xs leading-relaxed opacity-80">
                        {type.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Preferred Core Tech */}
            <div className="glass-panel rounded-2xl p-6 sm:p-8">
              <div className="font-mono text-xs uppercase tracking-wider text-[#E2C285] mb-4">
                2. Preferred Core Tech Stack
              </div>
              <div className="flex flex-wrap gap-3">
                {coreTechs.map((tech) => {
                  const active = selectedTech.includes(tech.name);
                  return (
                    <button
                      key={tech.name}
                      onClick={() => toggleTech(tech.name)}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-mono text-xs border transition-all cursor-pointer ${
                        active
                          ? "bg-[#38BDF8]/15 border-[#38BDF8] text-white"
                          : "bg-[#050507]/60 border-white/[0.08] text-[#94A3B8] hover:text-white"
                      }`}
                    >
                      {active && <Check className="w-3.5 h-3.5 text-[#38BDF8]" />}
                      {tech.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Key Add-ons */}
            <div className="glass-panel rounded-2xl p-6 sm:p-8">
              <div className="font-mono text-xs uppercase tracking-wider text-[#E2C285] mb-4">
                3. Enterprise Key Add-ons
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {addOns.map((addon) => {
                  const active = selectedAddOns.includes(addon.name);
                  return (
                    <button
                      key={addon.name}
                      onClick={() => toggleAddOn(addon.name)}
                      className={`flex items-center justify-between p-4 rounded-xl border transition-all cursor-pointer ${
                        active
                          ? "bg-[#C5A059]/12 border-[#C5A059]/70 text-white"
                          : "bg-[#050507]/60 border-white/[0.06] text-[#94A3B8] hover:border-white/20"
                      }`}
                    >
                      <span className="text-sm font-medium">{addon.name}</span>
                      <span className="font-mono text-xs text-[#E2C285]">
                        +${addon.price.toLocaleString()}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live Output */}
          <div className="lg:col-span-5">
            <motion.div
              layout
              className="glass-gold rounded-2xl p-7 sm:p-9 sticky top-28"
            >
              <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest text-[#E2C285] mb-6">
                <Calculator className="w-4 h-4" />
                Live Architecture Estimate
              </div>

              <div className="mb-8">
                <div className="text-xs font-mono text-[#94A3B8] mb-1">
                  Estimated Investment Range
                </div>
                <div className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight">
                  ${estimate.min.toLocaleString()}{" "}
                  <span className="text-xl text-[#94A3B8] font-normal">
                    – ${estimate.max.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="p-4 rounded-xl bg-[#050507]/70 border border-white/[0.06]">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#38BDF8] mb-1">
                    <CalendarClock className="w-3.5 h-3.5" />
                    Timeline
                  </div>
                  <div className="font-display text-2xl font-bold text-white">
                    {estimate.weeks} Weeks
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-[#050507]/70 border border-white/[0.06]">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#E2C285] mb-1">
                    <Layers3 className="w-3.5 h-3.5" />
                    Squad Size
                  </div>
                  <div className="font-display text-2xl font-bold text-white">
                    5–7 Specialists
                  </div>
                </div>
              </div>

              <div className="space-y-3 mb-8 pt-6 border-t border-white/[0.08]">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#94A3B8]">
                  Generated Project Roadmap
                </div>
                <div className="text-xs text-white/90 flex justify-between">
                  <span>Phase 01: Architecture &amp; 3D Wireframes</span>
                  <span className="font-mono text-[#E2C285]">Wk 1–2</span>
                </div>
                <div className="text-xs text-white/90 flex justify-between">
                  <span>Phase 02: Core Build ({selectedTech.join(", ") || "Custom"})</span>
                  <span className="font-mono text-[#E2C285]">
                    Wk 3–{Math.max(4, estimate.weeks - 2)}
                  </span>
                </div>
                <div className="text-xs text-white/90 flex justify-between">
                  <span>Phase 03: QA, Security &amp; Global Cutover</span>
                  <span className="font-mono text-[#E2C285]">
                    Wk {Math.max(5, estimate.weeks - 1)}–{estimate.weeks}
                  </span>
                </div>
              </div>

              <a
                href="#contact"
                className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-full bg-gradient-to-r from-[#E2C285] to-[#C5A059] text-[#050507] font-semibold text-sm hover:shadow-[0_0_25px_rgba(197,160,89,0.4)] transition-all"
              >
                Lock Estimate &amp; Book Briefing
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
