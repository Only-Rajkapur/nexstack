"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Capabilities", href: "#capabilities", id: "capabilities" },
  { label: "Process", href: "#process", id: "process" },
  { label: "Case Studies", href: "#cases", id: "cases" },
  { label: "Estimator", href: "#calculator", id: "calculator" },
  { label: "Global", href: "#team", id: "team" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      const scrollPos = window.scrollY + 260;
      let current = "";
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPos) {
          current = link.id;
        }
      }
      setActiveId(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 transition-all duration-500"
      style={{ paddingTop: scrolled ? "14px" : "22px" }}
    >
      <div
        className={`max-w-7xl mx-auto flex items-center justify-between transition-all duration-500 rounded-full ${
          scrolled
            ? "px-5 py-2.5 bg-[#07080C]/82 backdrop-blur-2xl border border-white/[0.09] shadow-[0_18px_50px_-18px_rgba(0,0,0,0.95)]"
            : "px-2 py-2 bg-transparent border border-transparent"
        }`}
      >
        {/* Brand Monogram */}
        <a href="#" className="flex items-center gap-3 group shrink-0">
          <div className="relative w-9 h-9 rounded-lg bg-gradient-to-br from-[#F0D59C] via-[#C9A25B] to-[#6E5120] p-[1px] shadow-[0_0_24px_rgba(201,162,91,0.28)]">
            <div className="w-full h-full rounded-[7px] bg-[#06070A] flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 text-[#F0D59C]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
              >
                <path d="M5 18V6l14 12V6" strokeLinecap="square" />
              </svg>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-[17px] tracking-[0.04em] text-white leading-none">
              NEX<span className="text-[#F0D59C]">STACK</span>
            </span>
            <span className="font-mono text-[9px] tracking-[0.26em] text-[#8E95A5] uppercase mt-1">
              Sovereign 3D Engineering
            </span>
          </div>
        </a>

        {/* Center Navigation Dock */}
        <nav className="hidden lg:flex items-center gap-1 px-2 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.06]">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors ${
                  isActive ? "text-white" : "text-[#8E95A5] hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#C9A25B]/16 border border-[#C9A25B]/35"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Action CTA */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          <div className="hidden xl:flex items-center gap-2 text-[11px] font-mono text-[#8E95A5]">
            <span className="relative flex h-2 w-2">
              <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            Q1 2027 · 2 SLOTS OPEN
          </div>
          <a
            href="#contact"
            className="luxury-btn-sheen inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-mono uppercase tracking-[0.14em] font-semibold bg-gradient-to-r from-[#F0D59C] to-[#C9A25B] text-[#050507] hover:shadow-[0_0_28px_rgba(201,162,91,0.45)] transition-all"
          >
            Private Briefing
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-white p-2 rounded-full border border-white/10 bg-white/[0.04]"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden mt-3 mx-auto max-w-md rounded-2xl bg-[#090A0E]/95 backdrop-blur-2xl border border-white/10 p-5 space-y-2 shadow-2xl"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm text-[#C6CCD8] hover:text-white hover:bg-white/[0.04] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-white/[0.07]">
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full text-xs font-mono uppercase tracking-wider bg-gradient-to-r from-[#F0D59C] to-[#C9A25B] text-[#050507] font-semibold"
              >
                Initiate Private Briefing
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
