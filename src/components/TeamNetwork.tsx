"use client";

import { motion } from "framer-motion";
import { Users, Palette, Box, Terminal, Globe } from "lucide-react";

const divisions = [
  {
    role: "Executive Leadership",
    count: "12 Partners",
    hubs: "San Francisco · London",
    icon: Users,
    desc: "Former FAANG principal architects and FinTech CTOs governing every engagement.",
  },
  {
    role: "Design & Brand Systems",
    count: "28 Designers",
    hubs: "New York · Zurich",
    icon: Palette,
    desc: "Editorial typographers, motion directors, and enterprise UX researchers.",
  },
  {
    role: "3D Artists & WebGL",
    count: "34 Specialists",
    hubs: "London · Tokyo",
    icon: Box,
    desc: "GLSL shader engineers, Houdini technical artists, and R3F performance leads.",
  },
  {
    role: "Distributed Engineers",
    count: "68 Engineers",
    hubs: "Bengaluru · Berlin · Toronto",
    icon: Terminal,
    desc: "Full-stack, AI/LLM, and Kubernetes SRE pods operating across 24/7 follow-the-sun shifts.",
  },
];

export default function TeamNetwork() {
  return (
    <section id="team" className="py-28 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#C5A059] block mb-3">
              05 // Global Presence
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
              Distributed{" "}
              <span className="text-gradient-gold">Engineering Network</span>
            </h2>
          </div>
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-panel font-mono text-xs text-[#38BDF8]">
            <Globe className="w-4 h-4" />
            142 Specialists · 6 Global Hubs · 24/7 Delivery
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {divisions.map((div, idx) => {
            const Icon = div.icon;
            return (
              <motion.div
                key={div.role}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-panel rounded-2xl p-6 flex flex-col justify-between hover:border-[#C5A059]/40 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-xl bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-center text-[#E2C285]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs text-[#E2C285] font-semibold">
                      {div.count}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white mb-2">
                    {div.role}
                  </h3>
                  <p className="text-xs text-[#94A3B8] leading-relaxed mb-6">
                    {div.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.06] font-mono text-[11px] text-[#38BDF8]">
                  {div.hubs}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
