import Navbar from "@/components/Navbar";
import Hero3D from "@/components/Hero3D";
import EnterpriseMarquee from "@/components/EnterpriseMarquee";
import CapabilitiesMatrix from "@/components/CapabilitiesMatrix";
import DeliveryTimeline from "@/components/DeliveryTimeline";
import CaseStudies from "@/components/CaseStudies";
import InteractiveLowerFlow from "@/components/HomeClient";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#030305] text-[#F4F5F7]">
      <div className="film-grain" aria-hidden="true" />
      <Navbar />
      <Hero3D />
      <EnterpriseMarquee />
      <CapabilitiesMatrix />
      <DeliveryTimeline />
      <CaseStudies />
      <InteractiveLowerFlow />

      {/* Monumental Luxury Footer */}
      <footer className="relative overflow-hidden border-t border-white/[0.06] bg-[#030305] pt-20 pb-10 px-6">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16 border-b border-white/[0.07]">
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#F0D59C] to-[#C9A25B] p-[1px]">
                  <div className="w-full h-full rounded-[7px] bg-[#050507] flex items-center justify-center font-display font-bold text-sm text-[#F0D59C]">
                    NX
                  </div>
                </div>
                <span className="font-display text-xl font-bold tracking-[0.06em] text-white">
                  NEX<span className="text-[#F0D59C]">STACK</span>
                </span>
              </div>
              <p className="text-sm text-[#8E95A5] max-w-sm leading-relaxed">
                Engineering the scale of tomorrow — flagship 3D WebGL systems,
                sovereign AI pipelines, and high-throughput FinTech architecture.
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C9A25B]">
                Architecture
              </div>
              <ul className="space-y-2 text-sm text-[#949CAE]">
                <li><a href="#capabilities" className="hover:text-white transition-colors">Capabilities Matrix</a></li>
                <li><a href="#process" className="hover:text-white transition-colors">Delivery Protocol</a></li>
                <li><a href="#cases" className="hover:text-white transition-colors">Flagship Case Studies</a></li>
                <li><a href="#calculator" className="hover:text-white transition-colors">Quote Calculator</a></li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C9A25B]">
                Global Offices
              </div>
              <div className="grid grid-cols-2 gap-2 font-mono text-xs text-[#949CAE]">
                <span>San Francisco · HQ</span>
                <span>London · EU</span>
                <span>New York · FinTech</span>
                <span>Zurich · Design</span>
                <span>Bengaluru · Core</span>
                <span>Singapore · APAC</span>
              </div>
            </div>
          </div>

          {/* Giant Subtle Watermark */}
          <div className="py-6 select-none overflow-hidden text-center">
            <span className="font-display font-bold tracking-[0.18em] text-[clamp(3.2rem,14vw,11.5rem)] leading-none text-white/[0.03] block">
              NEXSTACK
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#8E95A5] font-mono pt-4 border-t border-white/[0.05]">
            <div>© 2026 NexStack Enterprise Systems. All rights reserved.</div>
            <div className="flex flex-wrap items-center gap-6">
              <span>SOC2 Type II</span>
              <span>ISO 27001</span>
              <span>99.98% SLA</span>
              <span className="text-[#F0D59C]">SF · LDN · BLR · SGP</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
