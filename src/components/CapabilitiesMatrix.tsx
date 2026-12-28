"use client";

import { useState, MouseEvent } from "react";
import { motion } from "framer-motion";
import {
  Cloud,
  BrainCircuit,
  Layers,
  Landmark,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

function CloudSchematic() {
  return (
    <div className="relative h-28 w-full rounded-xl bg-[#040508]/90 border border-white/[0.05] overflow-hidden mb-6 flex items-center justify-center">
      <div className="absolute inset-0 bg-luxury-grid opacity-50" />
      <svg viewBox="0 0 360 110" className="w-full h-full relative z-10">
        <defs>
          <linearGradient id="cloudLine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C9A25B" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#F0D59C" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.8" />
          </linearGradient>
        </defs>
        <path
          d="M 40 55 Q 110 15 180 55 T 320 55"
          fill="none"
          stroke="url(#cloudLine)"
          strokeWidth="1.5"
        />
        <path
          d="M 40 55 Q 110 95 180 55 T 320 55"
          fill="none"
          stroke="#38BDF8"
          strokeOpacity="0.28"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        {[
          { x: 40, y: 55, label: "US-EAST" },
          { x: 110, y: 35, label: "EU-WEST" },
          { x: 180, y: 55, label: "CORE MESH" },
          { x: 250, y: 75, label: "AP-SOUTH" },
          { x: 320, y: 55, label: "AP-EAST" },
        ].map((n) => (
          <g key={n.label}>
            <circle cx={n.x} cy={n.y} r="9" fill="#C9A25B" fillOpacity="0.12" />
            <circle cx={n.x} cy={n.y} r="3.5" fill="#F0D59C" />
            <text
              x={n.x}
              y={n.y + 20}
              textAnchor="middle"
              fill="#8E95A5"
              fontSize="7"
              fontFamily="monospace"
              letterSpacing="1"
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>
      <span className="absolute top-2.5 right-3 font-mono text-[9px] text-emerald-400 tracking-widest">
        ● 18ms AVG
      </span>
    </div>
  );
}

function AISchematic() {
  return (
    <div className="relative h-28 w-full rounded-xl bg-[#040508]/90 border border-white/[0.05] overflow-hidden mb-6 p-3 flex flex-col justify-between font-mono text-[9px]">
      <div className="flex items-center justify-between text-[#8E95A5]">
        <span>INFERENCE // PRIVATE RAG</span>
        <span className="text-[#38BDF8]">99.4% GROUND</span>
      </div>
      <div className="flex items-end gap-1.5 h-14 px-1">
        {[38, 62, 48, 88, 72, 95, 58, 84, 70, 92, 64, 78, 52, 90, 68].map((h, i) => (
          <motion.div
            key={i}
            initial={{ height: `${h * 0.5}%` }}
            animate={{ height: [`${h * 0.45}%`, `${h}%`, `${h * 0.6}%`] }}
            transition={{
              duration: 2.4 + (i % 4) * 0.35,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
            className="flex-1 rounded-t-sm"
            style={{
              background:
                i % 3 === 0
                  ? "linear-gradient(to top, rgba(56,189,248,0.18), rgba(56,189,248,0.88))"
                  : "linear-gradient(to top, rgba(201,162,91,0.18), rgba(240,213,156,0.9))",
            }}
          />
        ))}
      </div>
      <div className="text-[8px] text-[#C9A25B]/80 tracking-wider">
        VECTOR DIM 3072 · ZERO RETENTION
      </div>
    </div>
  );
}

function FullStackSchematic() {
  return (
    <div className="relative h-28 w-full rounded-xl bg-[#040508]/90 border border-white/[0.05] overflow-hidden mb-6 flex items-center justify-center">
      <div className="flex flex-col gap-2 w-4/5">
        {[
          { label: "REACT 19 RSC · EDGE UI", width: "w-full", color: "border-[#F0D59C]/50 bg-[#C9A25B]/10 text-[#F0D59C]" },
          { label: "GRAPHQL / GRPC GATEWAY", width: "w-[88%] mx-auto", color: "border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[#38BDF8]" },
          { label: "DISTRIBUTED POSTGRESQL", width: "w-[74%] mx-auto", color: "border-white/20 bg-white/[0.05] text-[#C6CCD8]" },
        ].map((layer) => (
          <div
            key={layer.label}
            className={`${layer.width} ${layer.color} border rounded-md py-1 px-2.5 text-center font-mono text-[8.5px] tracking-[0.14em]`}
          >
            {layer.label}
          </div>
        ))}
      </div>
    </div>
  );
}

function FintechSchematic() {
  return (
    <div className="relative h-28 w-full rounded-xl bg-[#040508]/90 border border-white/[0.05] overflow-hidden mb-6 p-3.5 flex flex-col justify-between">
      <div className="flex items-center justify-between font-mono text-[9px]">
        <span className="text-[#8E95A5]">SETTLEMENT LEDGER</span>
        <span className="text-[#F0D59C]">TX/S: 14,820</span>
      </div>
      <div className="space-y-1.5 font-mono text-[8.5px]">
        {[
          { id: "TXN-884A", route: "USD → INR", val: "$142,500", status: "SETTLED" },
          { id: "TXN-884B", route: "EUR → GBP", val: "€88,200", status: "VERIFIED" },
          { id: "TXN-884C", route: "UPI INST", val: "₹9,40,000", status: "CLEARED" },
        ].map((row) => (
          <div
            key={row.id}
            className="flex items-center justify-between px-2 py-1 rounded bg-white/[0.03] border border-white/[0.04]"
          >
            <span className="text-[#8E95A5]">{row.id}</span>
            <span className="text-white/80">{row.route}</span>
            <span className="text-[#F0D59C]">{row.val}</span>
            <span className="text-emerald-400 text-[7.5px]">{row.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function UiUxSchematic() {
  return (
    <div className="relative h-28 w-full rounded-xl bg-[#040508]/90 border border-white/[0.05] overflow-hidden mb-6 flex items-center justify-center">
      <div className="absolute inset-0 bg-luxury-grid opacity-70" />
      <div className="relative w-20 h-20 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 rounded-full border border-[#C9A25B]/45 border-dashed"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 11, repeat: Infinity, ease: "linear" }}
          className="absolute inset-2.5 rounded-full border border-[#38BDF8]/50"
        />
        <div className="w-7 h-7 rotate-45 bg-gradient-to-br from-[#F0D59C] to-[#C9A25B] opacity-80 shadow-[0_0_24px_rgba(201,162,91,0.6)]" />
      </div>
      <span className="absolute bottom-2 left-3 font-mono text-[8.5px] text-[#8E95A5]">
        60 FPS · GLSL PBR
      </span>
      <span className="absolute top-2 right-3 font-mono text-[8.5px] text-[#F0D59C]">
        WCAG AA
      </span>
    </div>
  );
}

const capabilities = [
  {
    id: "cloud",
    num: "01",
    title: "Cloud Infrastructure & Scalability",
    tag: "INFRASTRUCTURE",
    icon: Cloud,
    schematic: CloudSchematic,
    description:
      "Multi-region Kubernetes orchestration, edge-cached microservices, and zero-downtime Terraform pipelines engineered for 10M+ concurrent sessions.",
    metrics: ["99.98% Uptime SLA", "Sub-25ms Edge", "Auto-Scaling Mesh"],
    span: "lg:col-span-2",
  },
  {
    id: "ai",
    num: "02",
    title: "AI & LLM Systems",
    tag: "INTELLIGENCE",
    icon: BrainCircuit,
    schematic: AISchematic,
    description:
      "Private RAG architectures, fine-tuned domain models, and autonomous agentic workflows with deterministic guardrails and vector telemetry.",
    metrics: ["SOC2 Inference", "Hybrid RAG", "Streaming Agents"],
    span: "lg:col-span-1",
  },
  {
    id: "fullstack",
    num: "03",
    title: "Full-Stack Development",
    tag: "CORE SYSTEMS",
    icon: Layers,
    schematic: FullStackSchematic,
    description:
      "Type-safe React 19 & Next.js App Router platforms backed by high-throughput Node.js, Go, and distributed PostgreSQL clusters.",
    metrics: ["React 19 RSC", "gRPC & GraphQL", "Zero-Trust Auth"],
    span: "lg:col-span-1",
  },
  {
    id: "fintech",
    num: "04",
    title: "FinTech & Payment Architecture",
    tag: "TRANSACTIONS",
    icon: Landmark,
    schematic: FintechSchematic,
    description:
      "PCI-DSS compliant ledger engines, Razorpay/UPI & Stripe Connect orchestration, real-time fraud scoring, and immutable audit trails.",
    metrics: ["PCI-DSS L1", "Razorpay & UPI", "Instant Ledger"],
    span: "lg:col-span-1",
  },
  {
    id: "uiux",
    num: "05",
    title: "UI/UX Engineering",
    tag: "EXPERIENCE",
    icon: Sparkles,
    schematic: UiUxSchematic,
    description:
      "Bespoke WebGL / Three.js 3D interfaces, 60fps Framer Motion choreography, and accessible luxury design systems engineered for conversion.",
    metrics: ["60fps WebGL", "Design Tokens", "Luxury Motion"],
    span: "lg:col-span-1",
  },
];

function TiltCard({ item }: { item: (typeof capabilities)[number] }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glow, setGlow] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      x: (py - 0.5) * -7,
      y: (px - 0.5) * 7,
    });
    setGlow({ x: px * 100, y: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setGlow((prev) => ({ ...prev, active: false }));
  };

  const Icon = item.icon;
  const Schematic = item.schematic;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: "transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`relative rounded-[22px] p-[1px] group ${item.span}`}
    >
      {/* Dynamic specular gradient border */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[22px] transition-opacity duration-300"
        style={{
          opacity: glow.active ? 1 : 0.35,
          background: glow.active
            ? `radial-gradient(360px circle at ${glow.x}% ${glow.y}%, rgba(240, 213, 156, 0.65), rgba(56, 189, 248, 0.25) 38%, rgba(255,255,255,0.06) 70%)`
            : "linear-gradient(145deg, rgba(255,255,255,0.12), rgba(255,255,255,0.03))",
        }}
      />

      <div className="relative h-full rounded-[21px] bg-[#090B10]/95 backdrop-blur-2xl p-7 overflow-hidden flex flex-col justify-between">
        {/* Inner spotlight */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: glow.active ? 1 : 0,
            background: `radial-gradient(420px circle at ${glow.x}% ${glow.y}%, rgba(201, 162, 91, 0.11), transparent 60%)`,
          }}
        />

        {/* Monumental subtle index watermark */}
        <span className="pointer-events-none absolute -top-3 right-5 font-display text-7xl font-bold text-white/[0.025] select-none">
          {item.num}
        </span>

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-5">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#C9A25B]/20 to-[#C9A25B]/5 border border-[#C9A25B]/35 flex items-center justify-center text-[#F0D59C] shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]">
              <Icon className="w-5 h-5" />
            </div>
            <span className="font-mono text-[10px] tracking-[0.22em] text-[#8E95A5] border border-white/[0.08] bg-white/[0.02] px-3 py-1 rounded-full">
              {item.tag}
            </span>
          </div>

          <Schematic />

          <h3 className="font-display text-xl sm:text-[22px] font-bold text-white mb-2.5 group-hover:text-[#F0D59C] transition-colors tracking-tight">
            {item.title}
          </h3>
          <p className="text-sm text-[#949CAE] leading-relaxed mb-6">
            {item.description}
          </p>
        </div>

        <div className="relative z-10 pt-4 border-t border-white/[0.06] flex items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5 min-w-0">
            {item.metrics.map((m) => (
              <span
                key={m}
                className="font-mono text-[10px] text-[#F0D59C]/90 bg-[#C9A25B]/10 border border-[#C9A25B]/20 px-2 py-1 rounded-md whitespace-nowrap"
              >
                {m}
              </span>
            ))}
          </div>
          <span className="w-8 h-8 shrink-0 rounded-full border border-white/10 flex items-center justify-center text-[#8E95A5] group-hover:border-[#C9A25B]/50 group-hover:text-[#F0D59C] transition-all">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function CapabilitiesMatrix() {
  return (
    <section id="capabilities" className="py-32 px-6 relative overflow-hidden">
      <div
        className="pointer-events-none absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full opacity-15 blur-[130px]"
        style={{ background: "radial-gradient(circle, #38BDF8 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.26em] uppercase text-[#C9A25B] mb-4">
              <span className="w-6 h-[1px] bg-[#C9A25B]" />
              01 // Capabilities Matrix
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold text-white tracking-[-0.03em] leading-[1.05]">
              Full-Spectrum{" "}
              <span className="text-gradient-gold">Enterprise Engineering</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#949CAE] max-w-md leading-relaxed">
            Every system is architected for institutional resilience, sub-second
            precision, and unmistakable luxury craft. Hover any discipline to
            inspect its 3D tilt plane.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((item) => (
            <TiltCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
