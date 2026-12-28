"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  TrendingUp,
  X,
  CheckCircle2,
  Quote,
  ArrowRight,
} from "lucide-react";

type Category = "All" | "FinTech" | "AI & Cloud" | "3D Commerce";

interface CaseStudy {
  id: string;
  client: string;
  year: string;
  region: string;
  category: Exclude<Category, "All">;
  title: string;
  outcome: string;
  challenge: string;
  architecture: string;
  highlights: string[];
  quote: string;
  author: string;
  metricValue: number;
  metricSuffix: string;
  metricDecimals?: number;
  metricLabel: string;
  secondaryMetric: string;
  stack: string[];
  accent: string;
}

const caseStudies: CaseStudy[] = [
  {
    id: "aurum-pay",
    client: "Aurum Global Clearing",
    year: "2026",
    region: "Zurich · Mumbai",
    category: "FinTech",
    title: "High-Frequency Cross-Border Settlement Engine",
    outcome:
      "Re-architected legacy payment rails into an event-driven multi-region ledger with real-time fraud scoring and instant reconciliation.",
    challenge:
      "Legacy monolithic clearing jobs caused 4-hour settlement delays and frequent reconciliation drift across 18 currencies during peak market hours.",
    architecture:
      "Deployed a double-entry PostgreSQL ledger fronted by Kafka event streams, idempotent Node.js workers, and Razorpay/UPI + SWIFT ISO 20022 adapters.",
    highlights: [
      "Peak throughput scaled from 1,200 to 14,800 transactions/sec",
      "Real-time ML anomaly detection reduced chargebacks by 68%",
      "Achieved PCI-DSS Level 1 audit clearance on first review",
    ],
    quote:
      "NexStack rebuilt the financial spine of our business in 10 weeks with zero downtime during cutover.",
    author: "Henrik Lindqvist, Chief Technology Officer",
    metricValue: 10,
    metricSuffix: "M+",
    metricLabel: "Daily Transactions",
    secondaryMetric: "99.98% Uptime",
    stack: ["Next.js", "Node.js", "Kafka", "PostgreSQL"],
    accent: "#F0D59C",
  },
  {
    id: "vanguard-ai",
    client: "Vanguard BioSystems",
    year: "2026",
    region: "Boston · London",
    category: "AI & Cloud",
    title: "Sovereign Clinical RAG & 3D Molecular Portal",
    outcome:
      "Deployed private air-gapped LLM inference paired with interactive WebGL molecular inspection for 14,000+ clinical researchers.",
    challenge:
      "Strict regulatory mandates prohibited sending proprietary trial data to external APIs, while researchers needed instant synthesis across 2.4M documents.",
    architecture:
      "Built an AWS EKS VPC-isolated GPU inference cluster with hybrid dense/BM25 retrieval, streaming citations, and an R3F 3D molecular viewport.",
    highlights: [
      "99.4% citation grounding score verified by clinical board",
      "Cut literature review synthesis time by 4.2x per trial",
      "Full HIPAA & SOC2 Type II audit trail per token generated",
    ],
    quote:
      "The combination of sovereign AI rigor and fluid 3D visual engineering is unlike any agency we evaluated.",
    author: "Dr. Meera Krishnan, VP of Computational Biology",
    metricValue: 99.98,
    metricSuffix: "%",
    metricDecimals: 2,
    metricLabel: "Uptime SLA",
    secondaryMetric: "4.2x Faster Synthesis",
    stack: ["React 19", "Three.js", "Python", "AWS EKS"],
    accent: "#38BDF8",
  },
  {
    id: "lumina-horology",
    client: "Lumina Luxury Horology",
    year: "2025",
    region: "Geneva · Tokyo",
    category: "3D Commerce",
    title: "Real-Time Raytraced Watch Configurator",
    outcome:
      "Engineered a custom PBR Three.js flagship configurator with bespoke engraving and instant VIP checkout, lifting AOV by 41%.",
    challenge:
      "Static photography failed to convey brushed rose-gold finishes and sapphire refraction to high-net-worth collectors purchasing remotely.",
    architecture:
      "Created ultra-compressed Draco GLTF assets, custom GLSL anisotropic dial shaders, dynamic studio lighting, and edge-cached Next.js checkout.",
    highlights: [
      "34% faster initial load time via progressive asset streaming",
      "Average session duration jumped from 1m 40s to 6m 12s",
      "+41% uplift in bespoke timepiece order value globally",
    ],
    quote:
      "Our flagship online salon now commands the same awe as walking into our Rue du Rhône boutique.",
    author: "Laurent Delacroix, Global Brand Director",
    metricValue: 34,
    metricSuffix: "%",
    metricLabel: "Load Time Reduction",
    secondaryMetric: "+41% Order Value",
    stack: ["Next.js", "R3F", "GLSL", "Stripe"],
    accent: "#C9A25B",
  },
];

function CaseArtwork({ id }: { id: string }) {
  if (id === "aurum-pay") {
    return (
      <div className="relative h-44 w-full rounded-xl overflow-hidden bg-gradient-to-br from-[#0F0C07] via-[#07080D] to-[#050609] border border-[#C9A25B]/20 mb-6 flex items-center justify-center">
        <div className="absolute inset-0 bg-luxury-grid opacity-45" />
        <div
          className="absolute w-44 h-44 rounded-full blur-[65px] opacity-30"
          style={{ background: "#C9A25B" }}
        />
        <svg viewBox="0 0 320 140" className="w-full h-full relative z-10">
          {[32, 54, 76, 98].map((y, idx) => (
            <line
              key={y}
              x1="24"
              y1={y}
              x2="296"
              y2={y}
              stroke="#C9A25B"
              strokeOpacity={0.12 + idx * 0.05}
              strokeWidth="1"
            />
          ))}
          <path
            d="M 24 102 C 70 95, 95 45, 145 58 C 195 72, 220 26, 296 34"
            fill="none"
            stroke="#F0D59C"
            strokeWidth="2.2"
          />
          <path
            d="M 24 102 C 70 95, 95 45, 145 58 C 195 72, 220 26, 296 34 L 296 130 L 24 130 Z"
            fill="url(#aurumFill)"
          />
          <defs>
            <linearGradient id="aurumFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F0D59C" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#F0D59C" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[
            { cx: 145, cy: 58 },
            { cx: 296, cy: 34 },
          ].map((pt, i) => (
            <g key={i}>
              <circle cx={pt.cx} cy={pt.cy} r="7" fill="#F0D59C" fillOpacity="0.22" />
              <circle cx={pt.cx} cy={pt.cy} r="3" fill="#FFF5DC" />
            </g>
          ))}
        </svg>
        <span className="absolute top-3 left-3.5 font-mono text-[9px] tracking-[0.2em] uppercase text-[#F0D59C]/90 bg-black/50 px-2.5 py-1 rounded-full border border-[#C9A25B]/25">
          LEDGER TELEMETRY
        </span>
      </div>
    );
  }

  if (id === "vanguard-ai") {
    return (
      <div className="relative h-44 w-full rounded-xl overflow-hidden bg-gradient-to-br from-[#061018] via-[#07090F] to-[#050609] border border-[#38BDF8]/20 mb-6 flex items-center justify-center">
        <div className="absolute inset-0 bg-luxury-grid opacity-45" />
        <div
          className="absolute w-44 h-44 rounded-full blur-[65px] opacity-28"
          style={{ background: "#38BDF8" }}
        />
        <svg viewBox="0 0 280 140" className="w-full h-full relative z-10">
          {[
            [70, 70, 140, 34],
            [140, 34, 210, 70],
            [210, 70, 140, 106],
            [140, 106, 70, 70],
            [70, 70, 210, 70],
            [140, 34, 140, 106],
          ].map(([x1, y1, x2, y2], idx) => (
            <line
              key={idx}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#38BDF8"
              strokeOpacity="0.48"
              strokeWidth="1.2"
            />
          ))}
          {[
            { x: 70, y: 70, r: 6 },
            { x: 140, y: 34, r: 8 },
            { x: 210, y: 70, r: 6 },
            { x: 140, y: 106, r: 7 },
            { x: 140, y: 70, r: 10 },
          ].map((node, i) => (
            <g key={i}>
              <circle cx={node.x} cy={node.y} r={node.r + 7} fill="#38BDF8" fillOpacity="0.14" />
              <circle
                cx={node.x}
                cy={node.y}
                r={node.r}
                fill={i === 4 ? "#F0D59C" : "#38BDF8"}
              />
            </g>
          ))}
        </svg>
        <span className="absolute top-3 left-3.5 font-mono text-[9px] tracking-[0.2em] uppercase text-[#38BDF8] bg-black/50 px-2.5 py-1 rounded-full border border-[#38BDF8]/25">
          NEURAL LATTICE
        </span>
      </div>
    );
  }

  return (
    <div className="relative h-44 w-full rounded-xl overflow-hidden bg-gradient-to-br from-[#120F0A] via-[#07080D] to-[#050609] border border-[#C9A25B]/20 mb-6 flex items-center justify-center">
      <div className="absolute inset-0 bg-luxury-grid opacity-45" />
      <div
        className="absolute w-40 h-40 rounded-full blur-[60px] opacity-28"
        style={{ background: "#F0D59C" }}
      />
      <div className="relative w-28 h-28 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border border-[#F0D59C]/50" />
        <div className="absolute inset-2 rounded-full border border-dashed border-[#C9A25B]/60" />
        <div className="absolute inset-6 rounded-full border border-white/20" />
        <div className="w-[2px] h-10 bg-gradient-to-t from-[#F0D59C] to-transparent origin-bottom -translate-y-4 rotate-45 rounded-full" />
        <div className="w-[2px] h-7 bg-gradient-to-t from-[#38BDF8] to-transparent origin-bottom -translate-y-2.5 -rotate-45 rounded-full" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#F0D59C] shadow-[0_0_14px_rgba(240,213,156,0.9)]" />
      </div>
      <span className="absolute top-3 left-3.5 font-mono text-[9px] tracking-[0.2em] uppercase text-[#F0D59C]/90 bg-black/50 px-2.5 py-1 rounded-full border border-[#C9A25B]/25">
        CALIBRE 3D PBR
      </span>
    </div>
  );
}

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
    const duration = 1250;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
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
  const [selected, setSelected] = useState<CaseStudy | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const filtered =
    active === "All"
      ? caseStudies
      : caseStudies.filter((c) => c.category === active);

  return (
    <section id="cases" className="py-32 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-8">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.26em] uppercase text-[#C9A25B] mb-4">
              <span className="w-6 h-[1px] bg-[#C9A25B]" />
              03 // Proven Impact
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold text-white tracking-[-0.03em] leading-[1.04]">
              Selected <span className="text-gradient-gold">Flagship Work</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] w-fit">
            {categories.map((cat) => {
              const isActive = active === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className={`relative px-4 py-2 rounded-full font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                    isActive ? "text-[#050507] font-semibold" : "text-[#8E95A5] hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="case-filter-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#F0D59C] to-[#C9A25B]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {filtered.map((study, idx) => (
            <motion.article
              key={study.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -7 }}
              onClick={() => setSelected(study)}
              data-interactive="true"
              className="glass-panel rounded-[22px] p-6 sm:p-7 flex flex-col justify-between group hover:border-[#C9A25B]/45 transition-all cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#F0D59C]">
                    {study.client}
                  </span>
                  <span className="font-mono text-[10px] text-[#8E95A5]">
                    {study.year} · {study.category}
                  </span>
                </div>

                <CaseArtwork id={study.id} />

                <h3 className="font-display text-xl sm:text-[22px] font-bold text-white mb-2.5 group-hover:text-[#F0D59C] transition-colors tracking-tight leading-snug">
                  {study.title}
                </h3>
                <p className="text-sm text-[#949CAE] leading-relaxed mb-7">
                  {study.outcome}
                </p>
              </div>

              <div>
                <div className="p-4 rounded-xl bg-[#040508]/85 border border-white/[0.06] mb-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="font-display text-3xl sm:text-[34px] font-bold text-gradient-gold">
                      <AnimatedCounter
                        value={study.metricValue}
                        suffix={study.metricSuffix}
                        decimals={study.metricDecimals}
                      />
                    </div>
                    <div className="flex items-center gap-1 font-mono text-[10.5px] text-[#38BDF8]">
                      <TrendingUp className="w-3.5 h-3.5" />
                      {study.secondaryMetric}
                    </div>
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8E95A5] mt-1">
                    {study.metricLabel}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
                  <div className="flex flex-wrap gap-1.5">
                    {study.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[10px] text-[#949CAE] bg-white/[0.035] border border-white/[0.05] px-2 py-0.5 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#F0D59C] group-hover:translate-x-0.5 transition-transform shrink-0 ml-2">
                    Brief
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Interactive Case Study Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selected.title}
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-gold rounded-[26px] max-w-2xl w-full max-h-[90vh] overflow-y-auto p-7 sm:p-9 relative"
            >
              <button
                onClick={() => setSelected(null)}
                aria-label="Close Case Study"
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center text-[#C6CCD8] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#F0D59C] mb-2">
                {selected.client} · {selected.region} · {selected.year}
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight mb-5 pr-8">
                {selected.title}
              </h3>

              <CaseArtwork id={selected.id} />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="bg-[#040508]/80 rounded-xl p-4 border border-white/[0.06]">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#8E95A5] mb-1.5">
                    The Challenge
                  </div>
                  <p className="text-xs sm:text-sm text-[#C6CCD8] leading-relaxed">
                    {selected.challenge}
                  </p>
                </div>
                <div className="bg-[#040508]/80 rounded-xl p-4 border border-white/[0.06]">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#38BDF8] mb-1.5">
                    NexStack Architecture
                  </div>
                  <p className="text-xs sm:text-sm text-[#C6CCD8] leading-relaxed">
                    {selected.architecture}
                  </p>
                </div>
              </div>

              <div className="mb-6">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#F0D59C] mb-3">
                  Verified Outcomes
                </div>
                <ul className="space-y-2">
                  {selected.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-white/90">
                      <CheckCircle2 className="w-4 h-4 text-[#C9A25B] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white/[0.03] border-l-2 border-[#C9A25B] rounded-r-xl p-4 mb-7">
                <Quote className="w-4 h-4 text-[#C9A25B] mb-2" />
                <p className="text-sm italic text-white/90 leading-relaxed mb-2">
                  &ldquo;{selected.quote}&rdquo;
                </p>
                <div className="font-mono text-[10.5px] text-[#8E95A5]">
                  — {selected.author}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/[0.08]">
                <div className="font-display text-2xl font-bold text-gradient-gold">
                  {selected.metricValue}
                  {selected.metricSuffix}{" "}
                  <span className="font-mono text-xs text-[#8E95A5] font-normal">
                    {selected.metricLabel}
                  </span>
                </div>
                <a
                  href="#contact"
                  onClick={() => setSelected(null)}
                  className="luxury-btn-sheen inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#F0D59C] to-[#C9A25B] text-[#050507] font-semibold text-xs uppercase tracking-wider"
                >
                  Architect Something Similar
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
