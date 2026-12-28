"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, TrendingUp } from "lucide-react";

type Category = "All" | "FinTech" | "AI & Cloud" | "3D Commerce";

interface CaseStudy {
  id: string;
  client: string;
  category: Exclude<Category, "All">;
  title: string;
  outcome: string;
  metricValue: number;
  metricSuffix: string;
  metricDecimals?: number;
  metricLabel: string;
  secondaryMetric: string;
  stack: string[];
}

const caseStudies: CaseStudy[] = [
  {
    id: "aurum-pay",
    client: "Aurum Global Clearing",
    category: "FinTech",
    title: "High-Frequency Cross-Border Settlement Engine",
    outcome:
      "Re-architected legacy payment rails into an event-driven multi-region ledger with real-time fraud scoring.",
    metricValue: 10,
    metricSuffix: "M+",
    metricLabel: "Daily Transactions",
    secondaryMetric: "99.98% Uptime",
    stack: ["Next.js", "Node.js", "Kafka", "PostgreSQL"],
  },
  {
    id: "vanguard-ai",
    client: "Vanguard BioSystems",
    category: "AI & Cloud",
    title: "Sovereign Clinical RAG & 3D Molecular Portal",
    outcome:
      "Deployed private LLM inference with interactive WebGL protein visualization for 14,000+ researchers.",
    metricValue: 99.98,
    metricSuffix: "%",
    metricDecimals: 2,
    metricLabel: "Uptime SLA",
    secondaryMetric: "4.2x Faster Synthesis",
    stack: ["React 19", "Three.js", "Python", "AWS EKS"],
  },
  {
    id: "lumina-ed",
    client: "Lumina Luxury Horology",
    category: "3D Commerce",
    title: "Real-Time Raytraced Watch Configurator",
    outcome:
      "Engineered a custom PBR Three.js configurator with instant checkout, driving a 41% lift in average order value.",
    metricValue: 34,
    metricSuffix: "%",
    metricLabel: "Load Time Reduction",
    secondaryMetric: "+41% Conversion Lift",
    stack: ["Next.js", "R3F", "GLSL", "Stripe"],
  },
];

function AnimatedCounter({
  value,
  suffix,
  decimals = 0,
}: {
  value: number;
  suffix: string;
  decimals?: number;
}) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1200;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      start = value * eased;
      setDisplay(start);
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

const categories: Category[] = ["All", "FinTech", "AI & Cloud", "3D Commerce"];

export default function CaseStudies() {
  const [active, setActive] = useState<Category>("All");

  const filtered =
    active === "All"
      ? caseStudies
      : caseStudies.filter((c) => c.category === active);

  return (
    <section id="cases" className="py-28 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#C5A059] block mb-3">
              03 // Proven Impact
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
              Selected{" "}
              <span className="text-gradient-gold">Case Studies</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-2 rounded-full font-mono text-xs transition-all cursor-pointer ${
                  active === cat
                    ? "bg-[#C5A059] text-[#050507] font-semibold"
                    : "glass-panel text-[#94A3B8] hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {filtered.map((study, idx) => (
            <motion.div
              key={study.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              className="glass-panel rounded-2xl p-7 flex flex-col justify-between group hover:border-[#C5A059]/40 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#C5A059]">
                    {study.client}
                  </span>
                  <span className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-white/[0.05] text-[#94A3B8]">
                    {study.category}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-white mb-3 group-hover:text-[#E2C285] transition-colors">
                  {study.title}
                </h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed mb-8">
                  {study.outcome}
                </p>
              </div>

              <div>
                <div className="p-4 rounded-xl bg-[#050507]/70 border border-white/[0.06] mb-5">
                  <div className="flex items-baseline justify-between">
                    <div className="font-display text-3xl font-bold text-[#E2C285]">
                      <AnimatedCounter
                        value={study.metricValue}
                        suffix={study.metricSuffix}
                        decimals={study.metricDecimals}
                      />
                    </div>
                    <div className="flex items-center gap-1 font-mono text-[11px] text-[#38BDF8]">
                      <TrendingUp className="w-3.5 h-3.5" />
                      {study.secondaryMetric}
                    </div>
                  </div>
                  <div className="font-mono text-[11px] text-[#94A3B8] mt-1">
                    {study.metricLabel}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
                  <div className="flex flex-wrap gap-1.5">
                    {study.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[10px] text-[#94A3B8] bg-white/[0.04] px-2 py-0.5 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1 font-mono text-xs text-[#E2C285] hover:underline shrink-0 ml-2"
                  >
                    Read Brief
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
