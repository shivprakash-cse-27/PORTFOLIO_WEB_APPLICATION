import React from "react";
import { motion } from "framer-motion";
import Portrait from "./Portrait";
import SocialLinks from "./SocialLinks";

const Hero = () => {
  return (
    <div className="relative w-full h-full flex-1 flex flex-col justify-center overflow-hidden">
      {/* =========================================================================
          🎨 DIAGONAL TWO-PANEL SPLIT: LEFT CHARCOAL GREY vs RIGHT DEEP BLACK
          50.6% at Top  ──────>  37% at Bottom
         ========================================================================= */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
      >
        <defs>
          {/* Left Panel: Distinct Sleek Charcoal Grey Gradient */}
          <linearGradient id="charcoalGreyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2c2d36" />
            <stop offset="35%" stopColor="#22232a" />
            <stop offset="70%" stopColor="#1a1b20" />
            <stop offset="100%" stopColor="#121316" />
          </linearGradient>

          {/* Charcoal ambient soft glow */}
          <radialGradient id="charcoalSoftGlow" cx="22%" cy="46%" r="50%">
            <stop offset="0%" stopColor="#373944" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#1a1b20" stopOpacity="0" />
          </radialGradient>

          {/* Right Panel: Pitch Black Gradient with Deep Crimson Undertone */}
          <linearGradient id="deepBlackGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0a0204" />
            <stop offset="40%" stopColor="#040102" />
            <stop offset="100%" stopColor="#000000" />
          </linearGradient>

          {/* Right Panel: Crimson Radial Glow Behind Portrait */}
          <radialGradient id="portraitCrimsonGlow" cx="72%" cy="52%" r="48%">
            <stop offset="0%" stopColor="#800018" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#3d000c" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#040102" stopOpacity="0" />
          </radialGradient>

          {/* Glowing Red Laser Filter */}
          <filter id="laserLineGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="0.75" result="blur1" />
            <feGaussianBlur stdDeviation="2.2" result="blur2" />
            <feMerge>
              <feMergeNode in="blur2" />
              <feMergeNode in="blur1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Laser Stroke Gradient */}
          <linearGradient id="laserStroke" x1="50.6%" y1="0%" x2="37%" y2="100%">
            <stop offset="0%" stopColor="#FF123D" />
            <stop offset="40%" stopColor="#FF1E42" />
            <stop offset="80%" stopColor="#FF073A" />
            <stop offset="100%" stopColor="#B00020" />
          </linearGradient>
        </defs>

        {/* ── 1. LEFT PANEL: VISIBLE DARK CHARCOAL GREY POLYGON ── */}
        <polygon
          points="0,0 50.6,0 37,100 0,100"
          fill="url(#charcoalGreyGrad)"
        />
        <polygon
          points="0,0 50.6,0 37,100 0,100"
          fill="url(#charcoalSoftGlow)"
        />

        {/* ── 2. RIGHT PANEL: DEEP PITCH BLACK POLYGON ── */}
        <polygon
          points="50.6,0 100,0 100,100 37,100"
          fill="url(#deepBlackGrad)"
        />
        <polygon
          points="50.6,0 100,0 100,100 37,100"
          fill="url(#portraitCrimsonGlow)"
        />

        {/* ── 3. SHADOW ALONG THE DIAGONAL SEAM ── */}
        <line
          x1="50.6"
          y1="0"
          x2="37"
          y2="100"
          stroke="#000000"
          strokeWidth="1.2"
          opacity="0.65"
        />

        {/* ── 4. GLOWING NEON RED DIAGONAL LASER LINE ── */}
        <line
          x1="50.6"
          y1="0"
          x2="37"
          y2="100"
          stroke="url(#laserStroke)"
          strokeWidth="0.32"
          filter="url(#laserLineGlow)"
        />

        {/* ── 5. CRISP WHITE INNER BEAM ── */}
        <line
          x1="50.6"
          y1="0"
          x2="37"
          y2="100"
          stroke="#FFFFFF"
          strokeWidth="0.09"
          opacity="0.85"
        />
      </svg>

      {/* ── Left Panel Content: Introduction & Social Links ── */}
      <div className="w-full z-20 px-[6%] xl:px-[8%] 2xl:px-[9.8%] flex flex-col justify-center my-auto pt-24 sm:pt-28 xl:pt-32 pb-6 sm:pb-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl text-left"
        >
          {/* Hi, I am */}
          <h2 className="text-[#FFFFFF] text-2xl sm:text-3xl xl:text-[40px] 2xl:text-[44px] font-bold leading-tight mb-2 sm:mb-3 xl:mb-4 tracking-normal drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            Hi, I am
          </h2>

          {/* Shiv Prakash */}
          <h1 className="text-5xl sm:text-7xl xl:text-[88px] 2xl:text-[94px] font-extrabold tracking-tight leading-[1.06] mb-3 sm:mb-4 xl:whitespace-nowrap drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
            <span className="text-[#FFFFFF]">Shiv </span>
            <span className="text-[#FF123D] drop-shadow-[0_0_28px_rgba(255,18,61,0.65)]">
              Prakash
            </span>
          </h1>

          {/* Full-Stack Developer / MERN Developer */}
          <p className="text-[#C2C2C6] text-base sm:text-xl xl:text-[25px] 2xl:text-[27px] font-semibold tracking-normal mb-8 sm:mb-11 xl:mb-14 drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">
            Full-Stack Developer / MERN Developer
          </p>

          {/* Four Square Social Icons (Section 7) */}
          <SocialLinks />
        </motion.div>
      </div>

      {/* ── Right Panel: Cinematic Portrait with Red Halo (Section 9) ── */}
      <Portrait />
    </div>
  );
};

export default Hero;
