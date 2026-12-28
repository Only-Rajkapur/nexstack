"use client";

import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  Calendar,
  FileDown,
  Globe2,
  CheckCircle2,
  AlertCircle,
  Lock,
  X,
  Download,
} from "lucide-react";

const timezones = [
  "Asia/Kolkata (IST)",
  "America/New_York (EST)",
  "America/Los_Angeles (PST)",
  "Europe/London (GMT)",
  "Asia/Singapore (SGT)",
];

const slots = ["10:00 AM", "01:30 PM", "04:00 PM", "06:30 PM"];

export default function ContactGateway({
  prefilledBrief,
}: {
  prefilledBrief?: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [brief, setBrief] = useState("");
  const [timezone, setTimezone] = useState(timezones[0]);
  const [selectedSlot, setSelectedSlot] = useState(slots[1]);
  const [errors, setErrors] = useState<{ [k: string]: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const [deckOpen, setDeckOpen] = useState(false);
  const [deckDownloaded, setDeckDownloaded] = useState(false);

  useEffect(() => {
    if (prefilledBrief) {
      setBrief(prefilledBrief);
    }
  }, [prefilledBrief]);

  const validate = () => {
    const next: { [k: string]: string } = {};
    if (!name.trim()) next.name = "Executive name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next.email = "Valid corporate email is required.";
    if (!company.trim()) next.company = "Organization name is required.";
    if (brief.trim().length < 15)
      next.brief = "Please include at least 15 characters on your objectives.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const handleDownloadBrief = () => {
    const content = `NEXSTACK ENTERPRISE SYSTEMS — 2027 EXECUTIVE CREDENTIALS\n======================================================\n\nPositioning:\nEngineering the Scale of Tomorrow.\n\nCore Capabilities:\n- Cloud Infrastructure & Multi-Region Kubernetes (99.98% SLA)\n- Sovereign AI & Private RAG LLM Systems\n- React 19 / Next.js Full-Stack Platforms\n- FinTech & PCI-DSS Level 1 Payment Architecture (Razorpay/UPI, Stripe, SWIFT)\n- Bespoke WebGL / Three.js 3D Experience Engineering\n\nGlobal Presence:\n142 Specialists across San Francisco, New York, London, Zurich, Bengaluru, Singapore, Tokyo.\n\nSelected Outcomes:\n- Aurum Global Clearing: 10M+ Daily Transactions, 99.98% Uptime\n- Vanguard BioSystems: 4.2x Faster Research Synthesis, 99.4% RAG Grounding\n- Lumina Horology: 34% Load Time Reduction, +41% Average Order Value\n\nInitiate Private Briefing: https://github.com/Only-Rajkapur/nexstack\n`;
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "NexStack-Executive-Pitch-Deck-2027.txt";
    a.click();
    URL.revokeObjectURL(url);
    setDeckDownloaded(true);
  };

  return (
    <section
      id="contact"
      className="py-32 px-6 relative bg-[#06070B] border-t border-white/[0.05] overflow-hidden"
    >
      <div
        className="pointer-events-none absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full opacity-15 blur-[130px]"
        style={{ background: "radial-gradient(circle, #C9A25B 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.26em] uppercase text-[#C9A25B] mb-4">
                <span className="w-6 h-[1px] bg-[#C9A25B]" />
                06 // Direct Action Gateway
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-[-0.03em] leading-[1.04] mb-5">
                Initiate Your{" "}
                <span className="text-gradient-gold">Private Briefing</span>
              </h2>
              <p className="text-[#949CAE] text-base leading-relaxed mb-8">
                Speak directly with our principal architecture partners. Every
                conversation is shielded under mutual NDA from the first call.
              </p>

              {/* One-click Request Pitch Deck */}
              <div className="glass-gold rounded-[22px] p-6 mb-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-display font-bold text-lg text-white">
                    2027 Executive Pitch Deck
                  </div>
                  <span className="font-mono text-[9.5px] uppercase tracking-widest text-[#F0D59C] bg-[#C9A25B]/15 px-2 py-0.5 rounded">
                    CONFIDENTIAL
                  </span>
                </div>
                <p className="text-xs text-[#C6CCD8] leading-relaxed mb-5">
                  Verified 2026 case metrics, SOC2 security architecture, pod
                  composition, and fixed-fee engagement models.
                </p>
                <button
                  type="button"
                  onClick={() => setDeckOpen(true)}
                  className="luxury-btn-sheen inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-[#F0D59C] to-[#C9A25B] text-[#050507] font-semibold text-xs uppercase tracking-wider cursor-pointer"
                >
                  <FileDown className="w-4 h-4" />
                  Request Pitch Deck
                </button>
              </div>
            </div>

            {/* Calendar & Timezone */}
            <div className="glass-panel rounded-[22px] p-6 space-y-4">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#38BDF8]">
                <Calendar className="w-4 h-4" />
                Direct Calendar Sync
              </div>
              <div>
                <label className="flex items-center gap-1.5 text-xs text-[#8E95A5] mb-2">
                  <Globe2 className="w-3.5 h-3.5 text-[#C9A25B]" />
                  Global Timezone
                </label>
                <select
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className="w-full bg-[#040508] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#C9A25B]"
                >
                  {timezones.map((tz) => (
                    <option key={tz} value={tz}>
                      {tz}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <div className="text-xs text-[#8E95A5] mb-2">
                  Available Executive Slots (Next Business Day)
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {slots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={`py-2.5 rounded-xl font-mono text-xs border transition-all cursor-pointer ${
                        selectedSlot === slot
                          ? "bg-[#C9A25B]/20 border-[#C9A25B] text-[#F0D59C]"
                          : "bg-[#040508]/80 border-white/[0.08] text-[#949CAE] hover:text-white"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7">
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-panel rounded-[26px] p-7 sm:p-10 space-y-6"
            >
              {submitted ? (
                <div className="py-16 text-center space-y-5">
                  <div className="w-16 h-16 rounded-full bg-[#C9A25B]/15 border border-[#C9A25B]/50 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8 text-[#F0D59C]" />
                  </div>
                  <h3 className="font-display text-3xl font-bold text-white">
                    Executive Briefing Confirmed
                  </h3>
                  <p className="text-sm text-[#C6CCD8] max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="text-white font-medium">{name}</span>.
                    Your briefing slot for{" "}
                    <span className="text-[#F0D59C] font-mono">{selectedSlot}</span>{" "}
                    ({timezone}) has been queued with our partner office at{" "}
                    <span className="text-white">{email}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="font-mono text-xs text-[#38BDF8] hover:underline cursor-pointer"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between pb-4 border-b border-white/[0.07]">
                    <span className="font-display text-xl font-bold text-white">
                      Confidential Project Brief
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#8E95A5]">
                      <Lock className="w-3 h-3 text-[#C9A25B]" />
                      256-BIT ENCRYPTED
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-mono text-[10.5px] uppercase tracking-wider text-[#949CAE] mb-2">
                        Executive Name *
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Aarav Mehta"
                        className="w-full bg-[#040508] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-[#C9A25B] transition-colors"
                      />
                      {errors.name && (
                        <p className="flex items-center gap-1 text-xs text-rose-400 mt-1.5">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block font-mono text-[10.5px] uppercase tracking-wider text-[#949CAE] mb-2">
                        Corporate Email *
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="aarav@enterprise.io"
                        className="w-full bg-[#040508] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-[#C9A25B] transition-colors"
                      />
                      {errors.email && (
                        <p className="flex items-center gap-1 text-xs text-rose-400 mt-1.5">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[10.5px] uppercase tracking-wider text-[#949CAE] mb-2">
                      Organization / Venture *
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Aurum Global Clearing"
                      className="w-full bg-[#040508] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-[#C9A25B] transition-colors"
                    />
                    {errors.company && (
                      <p className="flex items-center gap-1 text-xs text-rose-400 mt-1.5">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.company}
                      </p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="block font-mono text-[10.5px] uppercase tracking-wider text-[#949CAE]">
                        Technical Objectives &amp; Scope *
                      </label>
                      {prefilledBrief && (
                        <span className="font-mono text-[9.5px] text-[#F0D59C]">
                          ● SYNCED FROM CALCULATOR
                        </span>
                      )}
                    </div>
                    <textarea
                      rows={5}
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      placeholder="Describe your target architecture, WebGL / AI requirements, and desired launch window..."
                      className="w-full bg-[#040508] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-[#C9A25B] transition-colors"
                    />
                    {errors.brief && (
                      <p className="flex items-center gap-1 text-xs text-rose-400 mt-1.5">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.brief}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="luxury-btn-sheen w-full inline-flex items-center justify-center gap-2.5 py-4 rounded-full bg-gradient-to-r from-[#FFF0CC] via-[#F0D59C] to-[#C9A25B] text-[#050507] font-semibold text-sm hover:shadow-[0_0_32px_rgba(201,162,91,0.45)] transition-all cursor-pointer"
                  >
                    Confirm Briefing &amp; Lock Slot ({selectedSlot})
                    <Send className="w-4 h-4" />
                  </button>
                </>
              )}
            </motion.form>
          </div>
        </div>
      </div>

      {/* Pitch Deck Preview Modal */}
      <AnimatePresence>
        {deckOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDeckOpen(false)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="2027 Executive Pitch Deck"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-gold rounded-[24px] max-w-lg w-full p-7 sm:p-8 relative"
            >
              <button
                onClick={() => setDeckOpen(false)}
                aria-label="Close Pitch Deck"
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center text-[#C6CCD8] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#F0D59C] mb-2">
                NexStack Credentials Dossier
              </div>
              <h3 className="font-display text-2xl font-bold text-white mb-4">
                2027 Executive Pitch Deck
              </h3>
              <div className="bg-[#040508]/85 rounded-xl p-4 border border-white/[0.08] space-y-2.5 text-xs text-[#C6CCD8] mb-6 font-mono">
                <div className="flex justify-between">
                  <span className="text-[#8E95A5]">01 · Architecture Vision</span>
                  <span className="text-[#F0D59C]">p. 01–04</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8E95A5]">02 · Case Metrics ($4.8B+)</span>
                  <span className="text-[#F0D59C]">p. 05–12</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8E95A5]">03 · SOC2 &amp; SLA Posture</span>
                  <span className="text-[#F0D59C]">p. 13–16</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8E95A5]">04 · Fixed-Fee Pod Models</span>
                  <span className="text-[#F0D59C]">p. 17–22</span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleDownloadBrief}
                className="luxury-btn-sheen w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-gradient-to-r from-[#F0D59C] to-[#C9A25B] text-[#050507] font-semibold text-xs uppercase tracking-wider cursor-pointer"
              >
                <Download className="w-4 h-4" />
                {deckDownloaded ? "Executive Summary Downloaded ✓" : "Download Executive Summary"}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
