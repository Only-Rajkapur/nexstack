"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Send,
  Calendar,
  FileDown,
  Globe2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const timezones = [
  "America/New_York (EST)",
  "America/Los_Angeles (PST)",
  "Europe/London (GMT)",
  "Asia/Kolkata (IST)",
  "Asia/Singapore (SGT)",
];

const slots = ["10:00 AM", "01:30 PM", "04:00 PM", "06:30 PM"];

export default function ContactGateway() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [brief, setBrief] = useState("");
  const [timezone, setTimezone] = useState(timezones[0]);
  const [selectedSlot, setSelectedSlot] = useState(slots[1]);
  const [errors, setErrors] = useState<{ [k: string]: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const [deckRequested, setDeckRequested] = useState(false);

  const validate = () => {
    const next: { [k: string]: string } = {};
    if (!name.trim()) next.name = "Executive name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next.email = "Valid corporate email is required.";
    if (!company.trim()) next.company = "Organization name is required.";
    if (brief.trim().length < 15)
      next.brief = "Please provide at least 15 characters on your objectives.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-28 px-6 relative bg-[#08090C]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#C5A059] block mb-3">
                06 // Direct Action Gateway
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight mb-5">
                Initiate Your{" "}
                <span className="text-gradient-gold">Enterprise Briefing</span>
              </h2>
              <p className="text-[#94A3B8] text-base leading-relaxed mb-8">
                Connect directly with our principal architecture partners. Every
                inquiry is protected under mutual NDA from first contact.
              </p>

              {/* One-click Request Pitch Deck */}
              <div className="glass-gold rounded-2xl p-6 mb-8">
                <div className="font-display font-bold text-lg text-white mb-1">
                  Executive Credentials &amp; Architecture Deck
                </div>
                <p className="text-xs text-[#94A3B8] mb-4">
                  Includes 2026 case metrics, SOC2 security posture, and
                  engagement models.
                </p>
                <button
                  type="button"
                  onClick={() => setDeckRequested(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C5A059] text-[#050507] font-semibold text-xs hover:bg-[#E2C285] transition-colors cursor-pointer"
                >
                  <FileDown className="w-4 h-4" />
                  {deckRequested
                    ? "Pitch Deck Dispatched ✓"
                    : "Request Pitch Deck"}
                </button>
              </div>
            </div>

            {/* Calendar & Timezone */}
            <div className="glass-panel rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
                <Calendar className="w-4 h-4" />
                Direct Calendar Integration
              </div>
              <div>
                <label className="flex items-center gap-1.5 text-xs text-[#94A3B8] mb-2">
                  <Globe2 className="w-3.5 h-3.5 text-[#C5A059]" />
                  Global Timezone
                </label>
                <select
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className="w-full bg-[#050507] border border-white/10 rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#C5A059]"
                >
                  {timezones.map((tz) => (
                    <option key={tz} value={tz}>
                      {tz}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <div className="text-xs text-[#94A3B8] mb-2">
                  Available Executive Slots (Tomorrow)
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {slots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={`py-2 rounded-lg font-mono text-xs border transition-all cursor-pointer ${
                        selectedSlot === slot
                          ? "bg-[#C5A059]/20 border-[#C5A059] text-[#E2C285]"
                          : "bg-[#050507]/60 border-white/10 text-[#94A3B8] hover:text-white"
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
              className="glass-panel rounded-2xl p-7 sm:p-10 space-y-6"
            >
              {submitted ? (
                <div className="py-16 text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-[#C5A059] mx-auto" />
                  <h3 className="font-display text-2xl font-bold text-white">
                    Briefing Confirmed
                  </h3>
                  <p className="text-sm text-[#94A3B8] max-w-md mx-auto">
                    Thank you, {name}. A calendar invite for{" "}
                    <span className="text-white font-mono">{selectedSlot}</span>{" "}
                    ({timezone}) has been queued for{" "}
                    <span className="text-[#E2C285]">{email}</span>.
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
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-mono text-xs text-[#94A3B8] mb-2">
                        Executive Name *
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Elena Vance"
                        className="w-full bg-[#050507] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C5A059]"
                      />
                      {errors.name && (
                        <p className="flex items-center gap-1 text-xs text-rose-400 mt-1.5">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block font-mono text-xs text-[#94A3B8] mb-2">
                        Corporate Email *
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="elena@enterprise.io"
                        className="w-full bg-[#050507] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C5A059]"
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
                    <label className="block font-mono text-xs text-[#94A3B8] mb-2">
                      Organization / Venture *
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Aurum Global Clearing"
                      className="w-full bg-[#050507] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C5A059]"
                    />
                    {errors.company && (
                      <p className="flex items-center gap-1 text-xs text-rose-400 mt-1.5">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.company}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block font-mono text-xs text-[#94A3B8] mb-2">
                      Technical Objectives &amp; Scale Requirements *
                    </label>
                    <textarea
                      rows={4}
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      placeholder="Describe your target architecture, 3D/AI requirements, and launch window..."
                      className="w-full bg-[#050507] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C5A059]"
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
                    className="w-full inline-flex items-center justify-center gap-2.5 py-4 rounded-full bg-gradient-to-r from-[#E2C285] to-[#C5A059] text-[#050507] font-semibold text-sm hover:shadow-[0_0_25px_rgba(197,160,89,0.4)] transition-all cursor-pointer"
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
    </section>
  );
}
