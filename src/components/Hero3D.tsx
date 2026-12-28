"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, ArrowDown, ShieldCheck, Sparkles, Play } from "lucide-react";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-[#030305]" />,
});

const heroStats = [
  { value: "$4.8B+", label: "Client Valuation Architected" },
  { value: "99.98%", label: "Production Uptime SLA" },
  { value: "10M+", label: "Daily Transactions Processed" },
  { value: "142", label: "Principal Engineers & 3D Artists" },
];

export default function Hero3D() {
  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-24 pb-8 overflow-hidden">
      <HeroCanvas />

      {/* Subtle architectural ambient gradients */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 18% 48%, rgba(3,3,5,0.88) 0%, rgba(3,3,5,0.52) 52%, rgba(3,3,5,0.28) 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 z-10"
        style={{
          background: "linear-gradient(to top, #030305 10%, transparent 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute -top-40 -left-40 w-[620px] h-[620px] rounded-full z-10 opacity-25 blur-[130px]"
        style={{ background: "radial-gradient(circle, #C9A25B 0%, transparent 70%)" }}
      />

      {/* Main Hero Copy */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full my-auto py-4">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full glass-gold mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#F0D59C]" />
            <span className="font-mono text-[10.5px] tracking-[0.24em] uppercase text-[#F0D59C]">
              Global 3D Architecture &amp; Sovereign AI Studio
            </span>
            <span className="hidden sm:inline-block h-3 w-[1px] bg-[#C9A25B]/35" />
            <span className="hidden sm:inline font-mono text-[10px] tracking-[0.16em] text-[#38BDF8]">
              EST. 2019
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-bold tracking-[-0.035em] leading-[0.98] text-white mb-7"
            style={{ fontSize: "clamp(3rem, 6.8vw, 6.2rem)" }}
          >
            Engineering the{" "}
            <span className="block text-gradient-gold pb-1">
              Scale of Tomorrow
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-lg lg:text-xl text-[#A0A7B7] leading-[1.62] max-w-xl mb-8 font-light"
          >
            NexStack crafts museum-grade WebGL flagships, private LLM platforms,
            and institutional FinTech rails engineered for category leaders who
            refuse ordinary software.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-4 mb-8"
          >
            <a
              href="#calculator"
              className="luxury-btn-sheen inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#FFF0CC] via-[#F0D59C] to-[#C9A25B] text-[#050507] font-semibold text-sm tracking-wide hover:shadow-[0_0_40px_rgba(201,162,91,0.45)] transition-all"
            >
              Configure Investment Estimate
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#cases"
              className="group inline-flex items-center gap-3 px-7 py-4 rounded-full glass-panel text-white font-medium text-sm hover:border-[#C9A25B]/50 transition-all"
            >
              <span className="w-6 h-6 rounded-full bg-white/[0.08] flex items-center justify-center group-hover:bg-[#C9A25B]/25 transition-colors">
                <Play className="w-3 h-3 text-[#F0D59C] ml-0.5" />
              </span>
              View Flagship Work
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.42 }}
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-mono tracking-[0.14em] uppercase text-[#8E95A5]"
          >
            <span className="inline-flex items-center gap-2 text-[#C6CCD8]">
              <ShieldCheck className="w-4 h-4 text-[#C9A25B]" />
              SOC2 Type II
            </span>
            <span className="text-white/15">•</span>
            <span>ISO 27001 Certified</span>
            <span className="text-white/15">•</span>
            <span>PCI-DSS Level 1 Ready</span>
            <span className="text-white/15 hidden sm:inline">•</span>
            <span className="hidden sm:inline text-[#38BDF8]">
              Move cursor to interact with 3D Core
            </span>
          </motion.div>
        </div>
      </div>

      {/* Bottom Executive Metrics Bar */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full mt-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.48 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pt-6 border-t border-white/[0.08]"
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-10">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-gradient-platinum">
                  {stat.value}
                </div>
                <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#8E95A5] mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <a
            href="#capabilities"
            className="hidden lg:inline-flex items-center gap-2.5 font-mono text-[10px] tracking-[0.24em] uppercase text-[#8E95A5] hover:text-[#F0D59C] transition-colors shrink-0"
          >
            Scroll to Explore
            <span className="w-7 h-7 rounded-full border border-white/15 flex items-center justify-center">
              <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
