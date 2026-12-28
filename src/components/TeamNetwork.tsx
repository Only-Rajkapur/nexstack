"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Users, Palette, Box, Terminal, Globe, Clock } from "lucide-react";

interface Hub {
  id: string;
  city: string;
  country: string;
  x: number;
  y: number;
  tz: string;
  role: string;
  headcount: number;
}

const hubs: Hub[] = [
  { id: "sf", city: "San Francisco", country: "USA", x: 16, y: 38, tz: "America/Los_Angeles", role: "Executive HQ & AI Research", headcount: 18 },
  { id: "ny", city: "New York", country: "USA", x: 27, y: 35, tz: "America/New_York", role: "FinTech Strategy & Brand", headcount: 16 },
  { id: "ldn", city: "London", country: "UK", x: 47, y: 27, tz: "Europe/London", role: "3D Direction & EU Clearing", headcount: 24 },
  { id: "zrh", city: "Zurich", country: "Switzerland", x: 51.5, y: 32, tz: "Europe/Zurich", role: "Luxury Design Systems", headcount: 12 },
  { id: "blr", city: "Bengaluru", country: "India", x: 70, y: 54, tz: "Asia/Kolkata", role: "Core Engineering & Cloud SRE", headcount: 48 },
  { id: "sgp", city: "Singapore", country: "Singapore", x: 77, y: 63, tz: "Asia/Singapore", role: "APAC Enterprise Delivery", headcount: 14 },
  { id: "tyo", city: "Tokyo", country: "Japan", x: 86, y: 39, tz: "Asia/Tokyo", role: "GLSL Shaders & Motion", headcount: 10 },
];

const routes: [string, string][] = [
  ["sf", "ny"],
  ["ny", "ldn"],
  ["ldn", "zrh"],
  ["zrh", "blr"],
  ["ldn", "blr"],
  ["blr", "sgp"],
  ["sgp", "tyo"],
  ["sf", "tyo"],
];

const divisions = [
  {
    role: "Executive Leadership",
    count: "12 Partners",
    hubs: "San Francisco · London",
    icon: Users,
    desc: "Former principal architects and FinTech CTOs governing every flagship engagement directly.",
  },
  {
    role: "Design & Brand Systems",
    count: "28 Designers",
    hubs: "New York · Zurich",
    icon: Palette,
    desc: "Editorial typographers, motion directors, and enterprise luxury UX researchers.",
  },
  {
    role: "3D Artists & WebGL",
    count: "34 Specialists",
    hubs: "London · Tokyo",
    icon: Box,
    desc: "GLSL shader engineers, Houdini technical artists, and R3F 60fps performance leads.",
  },
  {
    role: "Distributed Engineers",
    count: "68 Engineers",
    hubs: "Bengaluru · Singapore",
    icon: Terminal,
    desc: "Full-stack, sovereign AI/LLM, and Kubernetes SRE pods running 24/7 follow-the-sun sprints.",
  },
];

export default function TeamNetwork() {
  const [activeHub, setActiveHub] = useState<Hub>(hubs[4]); // Bengaluru highlighted
  const [clocks, setClocks] = useState<Record<string, string>>({});

  useEffect(() => {
    const update = () => {
      const next: Record<string, string> = {};
      for (const h of hubs) {
        try {
          next[h.id] = new Intl.DateTimeFormat("en-US", {
            timeZone: h.tz,
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          }).format(new Date());
        } catch {
          next[h.id] = "--:--";
        }
      }
      setClocks(next);
    };
    update();
    const id = setInterval(update, 15000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="team" className="py-32 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.26em] uppercase text-[#C9A25B] mb-4">
              <span className="w-6 h-[1px] bg-[#C9A25B]" />
              05 // Global Network
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold text-white tracking-[-0.03em] leading-[1.04]">
              Follow-the-Sun{" "}
              <span className="text-gradient-gold">Engineering Hubs</span>
            </h2>
          </div>
          <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full glass-panel font-mono text-[11px] text-[#38BDF8] w-fit">
            <Globe className="w-4 h-4" />
            142 Specialists · 7 Global Hubs · 24/7 Continuity
          </div>
        </div>

        {/* Interactive Global Constellation Map */}
        <div className="glass-panel rounded-[26px] p-5 sm:p-8 mb-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-luxury-grid opacity-35 pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row gap-8 items-center">
            <div className="relative w-full lg:w-[68%] aspect-[2/1] min-h-[240px]">
              <svg
                viewBox="0 0 100 50"
                className="w-full h-full overflow-visible"
                preserveAspectRatio="xMidYMid meet"
              >
                {/* Dotted abstract meridian matrix */}
                {Array.from({ length: 17 }, (_, gx) =>
                  Array.from({ length: 9 }, (_, gy) => (
                    <circle
                      key={`${gx}-${gy}`}
                      cx={gx * 6 + 2}
                      cy={gy * 5.8 + 2}
                      r="0.22"
                      fill="#FFFFFF"
                      fillOpacity="0.11"
                    />
                  ))
                )}

                {/* Luminous Great-Circle Routes */}
                {routes.map(([aId, bId]) => {
                  const a = hubs.find((h) => h.id === aId)!;
                  const b = hubs.find((h) => h.id === bId)!;
                  const ay = a.y * 0.68;
                  const by = b.y * 0.68;
                  const midX = (a.x + b.x) / 2;
                  const midY = Math.min(ay, by) - 6;
                  const isHighlighted = activeHub.id === aId || activeHub.id === bId;
                  return (
                    <path
                      key={`${aId}-${bId}`}
                      d={`M ${a.x} ${ay} Q ${midX} ${midY} ${b.x} ${by}`}
                      fill="none"
                      stroke={isHighlighted ? "#F0D59C" : "#C9A25B"}
                      strokeOpacity={isHighlighted ? 0.72 : 0.22}
                      strokeWidth={isHighlighted ? 0.38 : 0.2}
                      strokeDasharray={isHighlighted ? "1.2 0.8" : undefined}
                    />
                  );
                })}

                {/* Interactive Hub Beacons */}
                {hubs.map((hub) => {
                  const isActive = activeHub.id === hub.id;
                  const hy = hub.y * 0.68;
                  return (
                    <g
                      key={hub.id}
                      onClick={() => setActiveHub(hub)}
                      className="cursor-pointer"
                    >
                      {isActive && (
                        <circle
                          cx={hub.x}
                          cy={hy}
                          r="2.8"
                          fill="#F0D59C"
                          fillOpacity="0.16"
                        />
                      )}
                      <circle
                        cx={hub.x}
                        cy={hy}
                        r={isActive ? 1.5 : 0.95}
                        fill={isActive ? "#FFF5DC" : "#38BDF8"}
                      />
                      <circle
                        cx={hub.x}
                        cy={hy}
                        r="3.6"
                        fill="transparent"
                      />
                      <text
                        x={hub.x}
                        y={hy + 3.2}
                        textAnchor="middle"
                        fill={isActive ? "#F0D59C" : "#949CAE"}
                        fontSize={isActive ? "2.2" : "1.75"}
                        fontFamily="monospace"
                        fontWeight={isActive ? "600" : "400"}
                      >
                        {hub.city.toUpperCase()}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Active Hub Telemetry Card */}
            <div className="w-full lg:w-[32%] bg-[#040508]/88 border border-[#C9A25B]/25 rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C9A25B]">
                  Active Node Telemetry
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  ONLINE
                </span>
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold text-white">
                  {activeHub.city}
                </h3>
                <div className="font-mono text-xs text-[#8E95A5]">
                  {activeHub.country} · {activeHub.headcount} Specialists
                </div>
              </div>
              <p className="text-sm text-[#C6CCD8] leading-relaxed">
                {activeHub.role}
              </p>
              <div className="pt-4 border-t border-white/[0.07] flex items-center justify-between font-mono text-xs">
                <span className="flex items-center gap-1.5 text-[#8E95A5]">
                  <Clock className="w-3.5 h-3.5 text-[#38BDF8]" />
                  Local Time
                </span>
                <span className="text-[#F0D59C] font-semibold">
                  {clocks[activeHub.id] || "--:--"}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {hubs.map((h) => (
                  <button
                    key={h.id}
                    onClick={() => setActiveHub(h)}
                    className={`font-mono text-[9.5px] px-2 py-1 rounded border transition-colors cursor-pointer ${
                      activeHub.id === h.id
                        ? "bg-[#C9A25B]/20 border-[#C9A25B] text-[#F0D59C]"
                        : "border-white/[0.08] text-[#8E95A5] hover:text-white"
                    }`}
                  >
                    {h.city.slice(0, 3).toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Disciplines Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {divisions.map((div, idx) => {
            const Icon = div.icon;
            return (
              <motion.div
                key={div.role}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-panel rounded-2xl p-6 flex flex-col justify-between hover:border-[#C9A25B]/40 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-xl bg-[#C9A25B]/10 border border-[#C9A25B]/30 flex items-center justify-center text-[#F0D59C]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs text-[#F0D59C] font-semibold">
                      {div.count}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white mb-2">
                    {div.role}
                  </h3>
                  <p className="text-xs text-[#949CAE] leading-relaxed mb-6">
                    {div.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.06] font-mono text-[10.5px] text-[#38BDF8]">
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
