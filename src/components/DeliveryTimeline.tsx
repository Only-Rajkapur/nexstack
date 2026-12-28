"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Shield, Activity, Compass, Code2, Rocket } from "lucide-react";

const phases = [
  {
    phase: "Phase 01",
    title: "Strategy & Architecture",
    duration: "Weeks 1 – 2",
    icon: Compass,
    description:
      "Deep-dive systems discovery, threat modeling, and 3D spatial wireframing. We establish the technical blueprint before a single line of production code is written.",
    deliverables: [
      "System Architecture & Data Flow Diagrams",
      "Interactive 3D/WebGL Storyboard & Prototype",
      "Cloud Cost & Latency Budget Specification",
      "API Contract & Schema Registry",
    ],
    security: "Threat Modeling · Zero-Trust IAM Blueprint",
    sla: "100% Architecture Sign-Off Guarantee",
  },
  {
    phase: "Phase 02",
    title: "Sprint & 3D Execution",
    duration: "Weeks 3 – 8",
    icon: Code2,
    description:
      "Parallelized engineering pods execute core backend services, React 19 / Next.js interfaces, and custom Three.js shaders in bi-weekly verifiable sprints.",
    deliverables: [
      "Production WebGL / R3F Scene & Shader Pipeline",
      "Automated CI/CD & Staging Environments",
      "AI/LLM & Payment Gateway Integrations",
      "60fps Performance & Lighthouse Optimization",
    ],
    security: "SAST/DAST Scanning · Encrypted Secrets Vault",
    sla: "Bi-Weekly Staging Demos · < 15min Build Times",
  },
  {
    phase: "Phase 03",
    title: "Scaled Deployment",
    duration: "Weeks 9 – 10",
    icon: Rocket,
    description:
      "Global edge rollout with multi-region failover, load testing at 10x projected traffic, and 24/7 observability handoff to your executive team.",
    deliverables: [
      "Multi-Region Edge & CDN Cutover",
      "10x Stress & Chaos Engineering Report",
      "Datadog / OpenTelemetry Live Dashboards",
      "Executive Runbooks & Team Onboarding",
    ],
    security: "SOC2 Type II Readiness · Penetration Test Audit",
    sla: "99.98% Uptime SLA · 15-Min Critical Response",
  },
];

export default function DeliveryTimeline() {
  return (
    <section id="process" className="py-28 px-6 relative bg-[#08090C]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 max-w-2xl">
          <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#C5A059] block mb-3">
            02 // Delivery Architecture
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight mb-4">
            Three-Stage{" "}
            <span className="text-gradient-gold">Execution Protocol</span>
          </h2>
          <p className="text-[#94A3B8] text-base">
            A deterministic, milestone-driven methodology engineered to eliminate
            enterprise delivery risk.
          </p>
        </div>

        <div className="relative space-y-8">
          {/* Vertical connector line */}
          <div className="hidden lg:block absolute left-8 top-10 bottom-10 w-[1px] bg-gradient-to-b from-[#C5A059]/60 via-[#38BDF8]/40 to-transparent" />

          {phases.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.phase}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className="relative lg:pl-24"
              >
                {/* Timeline node */}
                <div className="hidden lg:flex absolute left-3 top-8 w-10 h-10 rounded-full bg-[#0D0E12] border border-[#C5A059]/60 items-center justify-center text-[#E2C285] shadow-[0_0_20px_rgba(197,160,89,0.25)]">
                  <Icon className="w-4 h-4" />
                </div>

                <div className="glass-panel rounded-2xl p-7 sm:p-9 hover:border-[#C5A059]/35 transition-colors">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-[#C5A059]/15 text-[#E2C285] border border-[#C5A059]/30">
                        {item.phase}
                      </span>
                      <h3 className="font-display text-2xl font-bold text-white">
                        {item.title}
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-[#38BDF8] bg-[#38BDF8]/10 px-3 py-1 rounded-full border border-[#38BDF8]/20">
                      {item.duration}
                    </span>
                  </div>

                  <p className="text-[#94A3B8] text-sm sm:text-base leading-relaxed mb-7 max-w-3xl">
                    {item.description}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-white/[0.06]">
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-wider text-[#94A3B8] mb-3">
                        Deliverables Checklist
                      </div>
                      <ul className="space-y-2.5">
                        {item.deliverables.map((del) => (
                          <li
                            key={del}
                            className="flex items-start gap-2.5 text-sm text-white/90"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                            <span>{del}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col justify-between gap-4 bg-[#050507]/60 rounded-xl p-5 border border-white/[0.05]">
                      <div>
                        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#38BDF8] mb-1.5">
                          <Shield className="w-3.5 h-3.5" />
                          Security Protocol
                        </div>
                        <div className="text-sm text-white/90">{item.security}</div>
                      </div>
                      <div className="pt-3 border-t border-white/[0.06]">
                        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#E2C285] mb-1.5">
                          <Activity className="w-3.5 h-3.5" />
                          SLA Guarantee
                        </div>
                        <div className="text-sm text-white/90">{item.sla}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
