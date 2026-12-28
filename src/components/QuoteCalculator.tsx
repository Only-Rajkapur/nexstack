"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Calculator,
  CalendarClock,
  Layers3,
  ArrowRight,
  Zap,
  Globe,
  ShieldCheck,
} from "lucide-react";

type WebsiteType = "3D Agency" | "SaaS" | "EdTech";
type Currency = "USD" | "INR";

const USD_TO_INR = 84;

const websiteTypes: {
  label: WebsiteType;
  basePrice: number;
  weeks: number;
  desc: string;
}[] = [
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
  { name: "Anti-Piracy Player", price: 4200, weeks: 1, tag: "DRM" },
  { name: "Razorpay/UPI", price: 2200, weeks: 1, tag: "PAYMENTS" },
  { name: "WhatsApp Alerts", price: 1800, weeks: 0, tag: "COMMS" },
  { name: "Multilingual", price: 2600, weeks: 1, tag: "I18N" },
];

const scaleTiers = [
  { label: "Growth", users: "Up to 50K MAU", mult: 1 },
  { label: "Scale", users: "Up to 500K MAU", mult: 1.25 },
  { label: "Global Enterprise", users: "10M+ Sessions / Multi-Region", mult: 1.55 },
];

export interface EstimatePayload {
  summary: string;
}

export default function QuoteCalculator({
  onLockEstimate,
}: {
  onLockEstimate?: (payload: EstimatePayload) => void;
}) {
  const [selectedType, setSelectedType] = useState<WebsiteType>("3D Agency");
  const [selectedTech, setSelectedTech] = useState<string[]>([
    "React",
    "Next.js",
    "Three.js",
  ]);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>(["Razorpay/UPI"]);
  const [scaleIdx, setScaleIdx] = useState(1);
  const [accelerated, setAccelerated] = useState(false);
  const [currency, setCurrency] = useState<Currency>("USD");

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

  const formatMoney = (usd: number) => {
    if (currency === "INR") {
      const inr = usd * USD_TO_INR;
      const lakhs = inr / 100000;
      if (lakhs >= 100) {
        return `₹${(lakhs / 100).toFixed(2)} Cr`;
      }
      return `₹${lakhs.toFixed(1)} L`;
    }
    return `$${Math.round(usd).toLocaleString("en-US")}`;
  };

  const estimate = useMemo(() => {
    const typeObj = websiteTypes.find((t) => t.label === selectedType)!;
    const scaleObj = scaleTiers[scaleIdx];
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

    const rawSubtotal = (typeObj.basePrice + techTotal + addOnTotal) * scaleObj.mult;
    const rushFee = accelerated ? rawSubtotal * 0.2 : 0;
    const total = Math.round(rawSubtotal + rushFee);

    let weeks = typeObj.weeks + Math.ceil((techWeeks + addOnWeeks) * 0.7) + scaleIdx;
    if (accelerated) weeks = Math.max(4, Math.round(weeks * 0.72));

    const squad = scaleIdx === 2 || accelerated ? "7–10 Specialists" : "5–7 Specialists";

    return {
      min: total,
      max: Math.round(total * 1.16),
      base: Math.round(typeObj.basePrice * scaleObj.mult),
      tech: Math.round(techTotal * scaleObj.mult),
      addons: Math.round(addOnTotal * scaleObj.mult),
      rush: Math.round(rushFee),
      weeks,
      squad,
      scaleLabel: scaleObj.label,
    };
  }, [selectedType, selectedTech, selectedAddOns, scaleIdx, accelerated]);

  const handleLock = () => {
    const summary = `Platform: ${selectedType} (${estimate.scaleLabel}) | Stack: ${
      selectedTech.join(", ") || "Custom"
    } | Add-ons: ${selectedAddOns.join(", ") || "None"} | Timeline: ${
      estimate.weeks
    } weeks${accelerated ? " (Accelerated Sprint)" : ""} | Est. Budget: ${formatMoney(
      estimate.min
    )} – ${formatMoney(estimate.max)}`;
    onLockEstimate?.({ summary });
  };

  return (
    <section
      id="calculator"
      className="py-32 px-6 relative bg-[#06070B] border-y border-white/[0.05] overflow-hidden"
    >
      <div
        className="pointer-events-none absolute -bottom-32 left-1/4 w-[550px] h-[550px] rounded-full opacity-15 blur-[130px]"
        style={{ background: "radial-gradient(circle, #C9A25B 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.26em] uppercase text-[#C9A25B] mb-4">
              <span className="w-6 h-[1px] bg-[#C9A25B]" />
              04 // Investment Configurator
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold text-white tracking-[-0.03em] leading-[1.04]">
              Scope &amp;{" "}
              <span className="text-gradient-gold">Quote Calculator</span>
            </h2>
          </div>

          {/* Currency Switcher */}
          <div className="flex items-center gap-1 p-1 rounded-full bg-white/[0.03] border border-white/[0.09] w-fit">
            {(["USD", "INR"] as Currency[]).map((cur) => (
              <button
                key={cur}
                onClick={() => setCurrency(cur)}
                className={`relative px-4 py-2 rounded-full font-mono text-xs transition-colors cursor-pointer flex items-center gap-1.5 ${
                  currency === cur ? "text-[#050507] font-semibold" : "text-[#8E95A5] hover:text-white"
                }`}
              >
                {currency === cur && (
                  <motion.span
                    layoutId="currency-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#F0D59C] to-[#C9A25B]"
                  />
                )}
                <Globe className="w-3.5 h-3.5 relative z-10" />
                <span className="relative z-10">
                  {cur === "USD" ? "USD ($)" : "INR (₹)"}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Controls */}
          <div className="lg:col-span-7 space-y-6">
            {/* 1. Platform Archetype */}
            <div className="glass-panel rounded-[22px] p-6 sm:p-8">
              <div className="flex items-center justify-between mb-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F0D59C]">
                  01. Platform Archetype
                </span>
                <span className="font-mono text-[10px] text-[#8E95A5]">
                  REQUIRED
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {websiteTypes.map((type) => {
                  const active = selectedType === type.label;
                  return (
                    <button
                      key={type.label}
                      onClick={() => setSelectedType(type.label)}
                      className={`text-left p-5 rounded-xl border transition-all cursor-pointer relative overflow-hidden ${
                        active
                          ? "bg-[#C9A25B]/14 border-[#C9A25B] shadow-[0_0_24px_rgba(201,162,91,0.18)]"
                          : "bg-[#040508]/80 border-white/[0.06] text-[#8E95A5] hover:border-white/20"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-display font-bold text-base text-white">
                          {type.label}
                        </span>
                        {active && <Check className="w-4 h-4 text-[#F0D59C]" />}
                      </div>
                      <p className="text-xs leading-relaxed text-[#949CAE] mb-3">
                        {type.desc}
                      </p>
                      <span className="font-mono text-[10.5px] text-[#F0D59C]">
                        From {formatMoney(type.basePrice)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Core Tech */}
            <div className="glass-panel rounded-[22px] p-6 sm:p-8">
              <div className="flex items-center justify-between mb-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F0D59C]">
                  02. Preferred Core Tech Stack
                </span>
                <span className="font-mono text-[10px] text-[#8E95A5]">
                  {selectedTech.length} SELECTED
                </span>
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
                          ? "bg-[#38BDF8]/15 border-[#38BDF8]/80 text-white shadow-[0_0_20px_rgba(56,189,248,0.18)]"
                          : "bg-[#040508]/80 border-white/[0.08] text-[#949CAE] hover:text-white hover:border-white/25"
                      }`}
                    >
                      {active && <Check className="w-3.5 h-3.5 text-[#38BDF8]" />}
                      <span>{tech.name}</span>
                      <span className="text-[10px] text-[#8E95A5]">
                        +{formatMoney(tech.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Add-ons */}
            <div className="glass-panel rounded-[22px] p-6 sm:p-8">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F0D59C] mb-5">
                03. Enterprise Modules &amp; Add-ons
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
                          ? "bg-[#C9A25B]/12 border-[#C9A25B]/75 text-white"
                          : "bg-[#040508]/80 border-white/[0.06] text-[#949CAE] hover:border-white/20"
                      }`}
                    >
                      <div className="flex items-center gap-3 text-left">
                        <span
                          className={`w-4 h-4 rounded flex items-center justify-center border ${
                            active
                              ? "bg-[#F0D59C] border-[#F0D59C] text-[#050507]"
                              : "border-white/20"
                          }`}
                        >
                          {active && <Check className="w-3 h-3 stroke-[3]" />}
                        </span>
                        <div>
                          <div className="text-sm font-medium text-white">
                            {addon.name}
                          </div>
                          <div className="font-mono text-[9px] tracking-widest text-[#8E95A5]">
                            {addon.tag}
                          </div>
                        </div>
                      </div>
                      <span className="font-mono text-xs text-[#F0D59C]">
                        +{formatMoney(addon.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Scale Slider & Velocity Toggle */}
            <div className="glass-panel rounded-[22px] p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F0D59C]">
                    04. Traffic Scale
                  </span>
                  <span className="font-mono text-xs text-white">
                    {scaleTiers[scaleIdx].label}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={2}
                  step={1}
                  value={scaleIdx}
                  onChange={(e) => setScaleIdx(Number(e.target.value))}
                  className="luxury-slider w-full"
                  aria-label="Traffic Scale Tier"
                />
                <div className="font-mono text-[10px] text-[#8E95A5] mt-2">
                  {scaleTiers[scaleIdx].users}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setAccelerated(!accelerated)}
                className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                  accelerated
                    ? "bg-[#38BDF8]/12 border-[#38BDF8]/70 text-white"
                    : "bg-[#040508]/80 border-white/[0.08] text-[#949CAE] hover:border-white/25"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Zap
                    className={`w-4 h-4 ${
                      accelerated ? "text-[#38BDF8]" : "text-[#8E95A5]"
                    }`}
                  />
                  <div>
                    <div className="text-xs font-semibold text-white">
                      Accelerated Sprint Mode
                    </div>
                    <div className="font-mono text-[10px] text-[#8E95A5]">
                      28% faster · Dedicated Pod
                    </div>
                  </div>
                </div>
                <span className="font-mono text-[10px] text-[#38BDF8]">
                  {accelerated ? "ON" : "+20%"}
                </span>
              </button>
            </div>
          </div>

          {/* Right Live Output Ledger */}
          <div className="lg:col-span-5">
            <motion.div
              layout
              className="glass-gold rounded-[26px] p-7 sm:p-9 lg:sticky lg:top-28"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#F0D59C]">
                  <Calculator className="w-4 h-4" />
                  Executive Estimate
                </div>
                <span className="font-mono text-[10px] text-emerald-400 bg-emerald-400/10 px-2.5 py-1 rounded-full">
                  LIVE
                </span>
              </div>

              <div className="mb-7">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#8E95A5] mb-1.5">
                  Estimated Investment Guide ({currency})
                </div>
                <div className="font-display text-4xl sm:text-[46px] font-bold tracking-tight text-gradient-gold leading-none">
                  {formatMoney(estimate.min)}
                </div>
                <div className="font-mono text-xs text-[#949CAE] mt-2">
                  Upper range with contingency: {formatMoney(estimate.max)}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3.5 mb-7">
                <div className="p-4 rounded-xl bg-[#040508]/80 border border-white/[0.06]">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#38BDF8] mb-1">
                    <CalendarClock className="w-3.5 h-3.5" />
                    Timeline
                  </div>
                  <div className="font-display text-2xl font-bold text-white">
                    {estimate.weeks} Wks
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-[#040508]/80 border border-white/[0.06]">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#F0D59C] mb-1">
                    <Layers3 className="w-3.5 h-3.5" />
                    Dedicated Pod
                  </div>
                  <div className="font-display text-lg font-bold text-white mt-0.5">
                    {estimate.squad}
                  </div>
                </div>
              </div>

              {/* Itemized Breakdown */}
              <div className="space-y-2.5 py-5 border-y border-white/[0.08] font-mono text-xs mb-6">
                <div className="flex justify-between text-[#C6CCD8]">
                  <span>Base ({selectedType} · {estimate.scaleLabel})</span>
                  <span>{formatMoney(estimate.base)}</span>
                </div>
                <div className="flex justify-between text-[#C6CCD8]">
                  <span>Core Stack ({selectedTech.length} modules)</span>
                  <span>{formatMoney(estimate.tech)}</span>
                </div>
                <div className="flex justify-between text-[#C6CCD8]">
                  <span>Enterprise Add-ons ({selectedAddOns.length})</span>
                  <span>{formatMoney(estimate.addons)}</span>
                </div>
                {accelerated && (
                  <div className="flex justify-between text-[#38BDF8]">
                    <span>Accelerated Sprint Allocation</span>
                    <span>+{formatMoney(estimate.rush)}</span>
                  </div>
                )}
              </div>

              {/* Generated Roadmap */}
              <div className="space-y-2.5 mb-8">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8E95A5]">
                  Generated Execution Roadmap
                </div>
                <div className="text-xs text-white/90 flex justify-between">
                  <span>01 · Architecture &amp; 3D Wireframes</span>
                  <span className="font-mono text-[#F0D59C]">Wk 1–2</span>
                </div>
                <div className="text-xs text-white/90 flex justify-between">
                  <span>02 · Core Engineering Sprint</span>
                  <span className="font-mono text-[#F0D59C]">
                    Wk 3–{Math.max(4, estimate.weeks - 2)}
                  </span>
                </div>
                <div className="text-xs text-white/90 flex justify-between">
                  <span>03 · Security Audit &amp; Global Cutover</span>
                  <span className="font-mono text-[#F0D59C]">
                    Wk {Math.max(5, estimate.weeks - 1)}–{estimate.weeks}
                  </span>
                </div>
              </div>

              <a
                href="#contact"
                onClick={handleLock}
                className="luxury-btn-sheen w-full inline-flex items-center justify-center gap-2.5 py-4 rounded-full bg-gradient-to-r from-[#FFF0CC] via-[#F0D59C] to-[#C9A25B] text-[#050507] font-semibold text-sm hover:shadow-[0_0_32px_rgba(201,162,91,0.45)] transition-all"
              >
                Send Spec &amp; Book Executive Briefing
                <ArrowRight className="w-4 h-4" />
              </a>

              <div className="flex items-center justify-center gap-2 mt-4 font-mono text-[10px] text-[#8E95A5]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C9A25B]" />
                Non-binding guide · Fixed-fee SOW after Phase 01
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
