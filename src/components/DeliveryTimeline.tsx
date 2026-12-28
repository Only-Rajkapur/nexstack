"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  CheckCircle2,
  Shield,
  Activity,
  Compass,
  Code2,
  Rocket,
  Lock,
} from "lucide-react";

const phases = [
  {
    phase: "Phase 01",
    index: "01",
    title: "Strategy & Architecture",
    duration: "Weeks 01 – 02",
    icon: Compass,
    gate: "Architecture Sign-Off Gate",
    description:
      "Deep-dive systems discovery, threat modeling, and interactive 3D spatial prototyping. We lock the complete engineering blueprint before sprint execution begins.",
    deliverables: [
      "Distributed System Architecture & Data Flow Diagrams",
      "Interactive WebGL / 3D Storyboard & Camera Prototype",
      "Cloud FinOps, Latency Budget & Failover Specification",
      "Versioned OpenAPI / gRPC Contract & Schema Registry",
    ],
    security: "STRIDE Threat Modeling · Zero-Trust IAM Blueprint",
    sla: "100% Architecture Sign-Off Guarantee",
  },
  {
    phase: "Phase 02",
    index: "02",
    title: "Sprint & 3D Execution",
    duration: "Weeks 03 – 08",
    icon: Code2,
    gate: "Production Readiness Gate",
    description:
      "Parallelized senior pods ship core backend services, React 19 / Next.js interfaces, and bespoke Three.js shaders in bi-weekly verifiable staging sprints.",
    deliverables: [
      "Custom WebGL / R3F Scene, PBR Materials & GLSL Shaders",
      "Automated CI/CD Pipelines & Ephemeral PR Previews",
      "Private AI/LLM RAG & FinTech Payment Integrations",
      "60fps Frame-Budget Audit & Core Web Vitals Tuning",
    ],
    security: "Continuous SAST/DAST · KMS Encrypted Secrets Vault",
    sla: "Bi-Weekly Executive Demos · < 15-Min Build Pipelines",
  },
  {
    phase: "Phase 03",
    index: "03",
    title: "Scaled Deployment",
    duration: "Weeks 09 – 10",
    icon: Rocket,
    gate: "Global Cutover Gate",
    description:
      "Multi-region edge rollout validated by 10x chaos and load testing, paired with 24/7 observability dashboards and executive runbook handoff.",
    deliverables: [
      "Multi-Region Active-Active Edge & CDN Cutover",
      "10x Peak Load & Chaos Engineering Certification",
      "Datadog / OpenTelemetry Real-Time SLA Dashboards",
      "Executive Runbooks & Internal Team Enablement",
    ],
    security: "SOC2 Type II Readiness · Independent Pen-Test Report",
    sla: "99.98% Uptime SLA · 15-Min Critical Response",
  },
];

export default function DeliveryTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 65%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section
      id="process"
      className="py-32 px-6 relative bg-[#06070B] border-y border-white/[0.05]"
    >
      <div className="absolute inset-0 bg-luxury-grid opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          {/* Sticky Scrollytelling Header */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32 space-y-6">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.26em] uppercase text-[#C9A25B]">
                <span className="w-6 h-[1px] bg-[#C9A25B]" />
                02 // Delivery Architecture
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-[-0.03em] leading-[1.04]">
                Three-Stage{" "}
                <span className="text-gradient-gold">Execution Protocol</span>
              </h2>
              <p className="text-[#949CAE] text-sm sm:text-base leading-relaxed">
                A deterministic, board-reportable methodology engineered to
                eliminate enterprise delivery risk while preserving radical
                design ambition.
              </p>

              <div className="glass-gold rounded-2xl p-5 space-y-3 mt-8">
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-[#F0D59C]">
                  <Lock className="w-3.5 h-3.5" />
                  Enterprise Assurance
                </div>
                <p className="text-xs text-[#C6CCD8] leading-relaxed">
                  Every milestone unlocks only after cryptographic CI checks,
                  automated security scans, and principal partner review.
                </p>
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/[0.08]">
                  <div>
                    <div className="font-display text-xl font-bold text-white">
                      10 Wks
                    </div>
                    <div className="font-mono text-[9.5px] text-[#8E95A5] uppercase">
                      Avg. Flagship Launch
                    </div>
                  </div>
                  <div>
                    <div className="font-display text-xl font-bold text-[#F0D59C]">
                      100%
                    </div>
                    <div className="font-mono text-[9.5px] text-[#8E95A5] uppercase">
                      IP Ownership Transfer
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Scrollytelling Timeline Cards */}
          <div ref={containerRef} className="lg:col-span-8 relative space-y-8">
            {/* Scroll-linked animated progress rail */}
            <div className="hidden sm:block absolute left-6 top-8 bottom-8 w-[2px] bg-white/[0.07] rounded-full overflow-hidden">
              <motion.div
                style={{ scaleY, transformOrigin: "top" }}
                className="w-full h-full bg-gradient-to-b from-[#F0D59C] via-[#C9A25B] to-[#38BDF8]"
              />
            </div>

            {phases.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.phase}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative sm:pl-18"
                >
                  {/* Node Beacon */}
                  <div className="hidden sm:flex absolute left-[5px] top-9 w-11 h-11 rounded-full bg-[#090B10] border border-[#C9A25B]/65 items-center justify-center text-[#F0D59C] shadow-[0_0_26px_rgba(201,162,91,0.3)] z-10">
                    <Icon className="w-4 h-4" />
                  </div>

                  <div className="glass-panel rounded-[22px] p-7 sm:p-9 hover:border-[#C9A25B]/35 transition-all relative overflow-hidden group">
                    <span className="pointer-events-none absolute -bottom-6 right-5 font-display text-[110px] font-bold text-white/[0.02] leading-none select-none">
                      {item.index}
                    </span>

                    <div className="relative z-10">
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] px-3 py-1 rounded-full bg-[#C9A25B]/15 text-[#F0D59C] border border-[#C9A25B]/35">
                            {item.phase}
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8E95A5]">
                            // {item.gate}
                          </span>
                        </div>
                        <span className="font-mono text-[11px] text-[#38BDF8] bg-[#38BDF8]/10 px-3 py-1 rounded-full border border-[#38BDF8]/25">
                          {item.duration}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3 tracking-tight group-hover:text-[#F0D59C] transition-colors">
                        {item.title}
                      </h3>

                      <p className="text-[#949CAE] text-sm sm:text-[15px] leading-relaxed mb-7 max-w-2xl">
                        {item.description}
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-6 border-t border-white/[0.07]">
                        <div className="md:col-span-7">
                          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8E95A5] mb-3.5">
                            Deliverables Checklist
                          </div>
                          <ul className="space-y-2.5">
                            {item.deliverables.map((del) => (
                              <li
                                key={del}
                                className="flex items-start gap-2.5 text-sm text-[#E2E6EE]"
                              >
                                <CheckCircle2 className="w-4 h-4 text-[#C9A25B] shrink-0 mt-0.5" />
                                <span>{del}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="md:col-span-5 flex flex-col justify-between gap-4 bg-[#040508]/85 rounded-xl p-5 border border-white/[0.06]">
                          <div>
                            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#38BDF8] mb-1.5">
                              <Shield className="w-3.5 h-3.5" />
                              Security Protocol
                            </div>
                            <div className="text-xs sm:text-sm text-white/90 leading-relaxed">
                              {item.security}
                            </div>
                          </div>
                          <div className="pt-3.5 border-t border-white/[0.07]">
                            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F0D59C] mb-1.5">
                              <Activity className="w-3.5 h-3.5" />
                              SLA Guarantee
                            </div>
                            <div className="text-xs sm:text-sm text-white/90 leading-relaxed">
                              {item.sla}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
