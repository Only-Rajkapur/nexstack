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

const capabilities = [
  {
    id: "cloud",
    title: "Cloud Infrastructure & Scalability",
    tag: "INFRASTRUCTURE",
    icon: Cloud,
    description:
      "Multi-region Kubernetes orchestration, edge-cached microservices, and zero-downtime Terraform pipelines engineered for 10M+ concurrent sessions.",
    metrics: ["99.98% Uptime SLA", "Sub-25ms Edge Latency", "Auto-Scaling Mesh"],
    span: "lg:col-span-2",
  },
  {
    id: "ai",
    title: "AI & LLM Systems",
    tag: "INTELLIGENCE",
    icon: BrainCircuit,
    description:
      "Private RAG architectures, fine-tuned domain models, and autonomous agentic workflows with deterministic guardrails and vector telemetry.",
    metrics: ["SOC2 Private Inference", "Hybrid Vector Search", "Streaming Agents"],
    span: "lg:col-span-1",
  },
  {
    id: "fullstack",
    title: "Full-Stack Development",
    tag: "CORE SYSTEMS",
    icon: Layers,
    description:
      "Type-safe React 19 & Next.js App Router platforms backed by high-throughput Node.js, Go, and distributed PostgreSQL clusters.",
    metrics: ["React 19 RSC", "GraphQL & gRPC", "Zero-Trust Auth"],
    span: "lg:col-span-1",
  },
  {
    id: "fintech",
    title: "FinTech & Payment Architecture",
    tag: "TRANSACTIONS",
    icon: Landmark,
    description:
      "PCI-DSS compliant ledger engines, Razorpay/UPI & Stripe Connect orchestration, real-time fraud scoring, and immutable audit trails.",
    metrics: ["PCI-DSS Level 1", "Multi-Currency Ledger", "Instant Settlement"],
    span: "lg:col-span-1",
  },
  {
    id: "uiux",
    title: "UI/UX Engineering",
    tag: "EXPERIENCE",
    icon: Sparkles,
    description:
      "Bespoke WebGL / Three.js 3D interfaces, 60fps Framer Motion choreography, and accessible luxury design systems built for conversion.",
    metrics: ["60fps WebGL", "Design Tokens", "WCAG AA Compliant"],
    span: "lg:col-span-1",
  },
];

function TiltCard({
  item,
}: {
  item: (typeof capabilities)[number];
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glow, setGlow] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      x: (py - 0.5) * -10,
      y: (px - 0.5) * 10,
    });
    setGlow({ x: px * 100, y: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setGlow((prev) => ({ ...prev, active: false }));
  };

  const Icon = item.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: "transform 0.18s ease-out",
      }}
      className={`relative rounded-2xl glass-panel p-7 overflow-hidden group ${item.span}`}
    >
      {/* Dynamic spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: glow.active ? 1 : 0,
          background: `radial-gradient(400px circle at ${glow.x}% ${glow.y}%, rgba(197, 160, 89, 0.14), transparent 60%)`,
        }}
      />

      <div className="relative z-10 flex flex-col h-full justify-between">
        <div>
          <div className="flex items-center justify-between mb-6">
            <div className="w-11 h-11 rounded-xl bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-center text-[#E2C285]">
              <Icon className="w-5 h-5" />
            </div>
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#94A3B8] border border-white/10 px-2.5 py-1 rounded-full">
              {item.tag}
            </span>
          </div>

          <h3 className="font-display text-xl font-bold text-white mb-3 group-hover:text-[#E2C285] transition-colors">
            {item.title}
          </h3>
          <p className="text-sm text-[#94A3B8] leading-relaxed mb-6">
            {item.description}
          </p>
        </div>

        <div className="pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            {item.metrics.map((m) => (
              <span
                key={m}
                className="font-mono text-[11px] text-[#E2C285]/90 bg-[#C5A059]/10 px-2.5 py-1 rounded-md"
              >
                {m}
              </span>
            ))}
          </div>
          <ArrowUpRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#E2C285] transition-colors" />
        </div>
      </div>
    </motion.div>
  );
}

export default function CapabilitiesMatrix() {
  return (
    <section id="capabilities" className="py-28 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#C5A059] block mb-3">
              01 // Capabilities Matrix
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
              Full-Spectrum{" "}
              <span className="text-gradient-gold">Enterprise Engineering</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#94A3B8] max-w-md">
            Every system is architected for institutional resilience, sub-second
            responsiveness, and unmistakable visual authority.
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
