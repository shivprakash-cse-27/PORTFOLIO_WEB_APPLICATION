import React from "react";
import { motion } from "framer-motion";
import { FiFolder, FiUser, FiSend } from "react-icons/fi";
import shivPortrait from "../../assets/shiv-portrait.png";
import SocialLinks from "./SocialLinks";

const Hero = ({ onOpenSection }) => {
  return (
    <div
      id="home"
      className="relative w-full min-h-full flex flex-col justify-between p-6 sm:p-8 lg:p-10 overflow-hidden"
    >
      {/* Subtle midnight-violet-coral atmospheric glow inside Welcome window */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(99,102,241,0.45) 0%, transparent 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-0 w-96 h-96 rounded-full opacity-30 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(255,107,122,0.4) 0%, rgba(139,92,246,0.22) 50%, transparent 75%)",
        }}
      />

      {/* Main Two-Column Welcome Content */}
      <div className="relative z-10 flex-1 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        {/* Left: Introduction, Role, Quick Actions & Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-7 flex flex-col items-start text-left"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase text-emerald-300 bg-emerald-500/10 border border-emerald-400/25 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Available for opportunities
          </span>

          <p className="text-xl sm:text-2xl lg:text-[28px] font-bold text-white/90 leading-snug mb-1">
            Hi, I am
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight leading-[1.06] mb-3">
            <span className="text-white">Shiv </span>
            <span className="bg-gradient-to-r from-[#FF8577] via-[#FF6B7A] to-[#C084FC] bg-clip-text text-transparent">
              Prakash
            </span>
          </h1>

          <p className="text-base sm:text-lg lg:text-xl font-medium text-slate-300 mb-6">
            Full-Stack Developer / MERN Developer
          </p>

          {/* Quick-Launch Window Actions */}
          <div className="flex flex-wrap items-center gap-2.5 mb-7">
            <button
              type="button"
              onClick={() => onOpenSection?.("work")}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white
                bg-gradient-to-r from-[#FF6B7A] to-[#E11D48]
                shadow-[0_6px_20px_rgba(244,63,94,0.35)] hover:brightness-110 transition-all duration-200 cursor-pointer
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              <FiFolder size={15} />
              <span>View Projects</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenSection?.("about")}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white/90
                bg-white/[0.07] hover:bg-white/[0.12] border border-white/15 transition-all duration-200 cursor-pointer
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8577]"
            >
              <FiUser size={15} />
              <span>About &amp; Resume</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenSection?.("contact")}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white/90
                bg-white/[0.07] hover:bg-white/[0.12] border border-white/15 transition-all duration-200 cursor-pointer
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8577]"
            >
              <FiSend size={14} />
              <span>Contact Me</span>
            </button>
          </div>

          <SocialLinks />
        </motion.div>

        {/* Right: Framed Studio Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-5 flex items-center justify-center"
        >
          <div
            className="relative w-56 h-64 sm:w-64 sm:h-72 lg:w-72 lg:h-80 rounded-3xl overflow-hidden
              bg-gradient-to-b from-[#171d3a]/80 via-[#0d1124]/90 to-[#080b18]
              border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.65)] flex items-end justify-center"
          >
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 45%, rgba(255,107,122,0.24) 0%, rgba(139,92,246,0.18) 48%, transparent 78%)",
              }}
            />
            <img
              src={shivPortrait}
              alt="Shiv Prakash - Full-Stack Developer"
              className="relative z-10 w-full h-[94%] object-contain object-bottom drop-shadow-[0_12px_28px_rgba(0,0,0,0.55)]"
            />
          </div>
        </motion.div>
      </div>

      {/* Subtle Welcome Footer */}
      <div className="relative z-10 mt-6 pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
        <span>© 2025 Shiv Prakash · Built with React &amp; Tailwind CSS</span>
        <span className="text-slate-500">Use the Dock below to open sections</span>
      </div>
    </div>
  );
};

export default Hero;
