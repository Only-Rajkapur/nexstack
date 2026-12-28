"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Cpu, Globe2 } from "lucide-react";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-[#050507]" />,
});

export default function Hero3D() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      <HeroCanvas />

      {/* Subtle radial gradient overlay for text legibility */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "radial-gradient(circle at 25% 50%, rgba(5,5,7,0.88) 0%, rgba(5,5,7,0.45) 55%, rgba(5,5,7,0.85) 100%)",
        }}
      />

      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-gold mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-[#38BDF8] animate-pulse" />
            <span className="font-mono text-xs tracking-[0.18em] uppercase text-[#E2C285]">
              Enterprise 3D &amp; AI Systems Architecture
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] text-white mb-6"
          >
            Engineering the{" "}
            <span className="text-gradient-gold">Scale of Tomorrow</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg sm:text-xl text-[#94A3B8] leading-relaxed max-w-2xl mb-10"
          >
            NexStack architects mission-critical WebGL experiences, sovereign AI
            pipelines, and high-throughput FinTech infrastructure for category
            leaders demanding zero-compromise precision.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 mb-16"
          >
            <a
              href="#calculator"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-gradient-to-r from-[#E2C285] to-[#C5A059] text-[#050507] font-semibold text-sm tracking-wide hover:shadow-[0_0_30px_rgba(197,160,89,0.4)] transition-all"
            >
              Configure Project Estimate
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#cases"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full glass-panel text-white font-medium text-sm hover:border-[#C5A059]/40 transition-all"
            >
              Explore Case Studies
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-white/[0.08]"
          >
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-[#C5A059] shrink-0" />
              <div>
                <div className="font-mono text-xs text-white font-semibold">
                  SOC2 Type II &amp; ISO 27001
                </div>
                <div className="text-xs text-[#94A3B8]">
                  Zero-Trust Enterprise Security
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Cpu className="w-5 h-5 text-[#38BDF8] shrink-0" />
              <div>
                <div className="font-mono text-xs text-white font-semibold">
                  99.98% SLA Guaranteed
                </div>
                <div className="text-xs text-[#94A3B8]">
                  Multi-Region Edge Failover
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Globe2 className="w-5 h-5 text-[#E2C285] shrink-0" />
              <div>
                <div className="font-mono text-xs text-white font-semibold">
                  140+ Engineers &amp; 3D Artists
                </div>
                <div className="text-xs text-[#94A3B8]">
                  San Francisco · London · Bengaluru
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
