import Navbar from "@/components/Navbar";
import Hero3D from "@/components/Hero3D";
import CapabilitiesMatrix from "@/components/CapabilitiesMatrix";
import DeliveryTimeline from "@/components/DeliveryTimeline";
import CaseStudies from "@/components/CaseStudies";
import QuoteCalculator from "@/components/QuoteCalculator";
import TeamNetwork from "@/components/TeamNetwork";
import ContactGateway from "@/components/ContactGateway";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050507] text-[#F8FAFC]">
      <Navbar />
      <Hero3D />
      <CapabilitiesMatrix />
      <DeliveryTimeline />
      <CaseStudies />
      <QuoteCalculator />
      <TeamNetwork />
      <ContactGateway />

      <footer className="border-t border-white/[0.06] py-10 px-6 bg-[#050507]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94A3B8] font-mono">
          <div>© 2026 NexStack Enterprise Systems. All rights reserved.</div>
          <div className="flex items-center gap-6">
            <span>SOC2 Type II Certified</span>
            <span>99.98% SLA</span>
            <span className="text-[#E2C285]">SF · LDN · BLR</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
