import React from "react";
import { motion } from "framer-motion";
import shivHaloPortrait from "../../assets/shiv-halo-portrait-faded.png";
import download from "../../assets/Shiv_Prakash_Resume.pdf";
import { FaGithub, FaLinkedin, FaYoutube, FaTwitter } from "react-icons/fa";
import { FiDownload, FiCode, FiBriefcase, FiLayers } from "react-icons/fi";

const socialLinks = [
  {
    icon: FaGithub,
    href: "https://github.com/shivprakash-cse-27",
    label: "GitHub",
  },
  {
    icon: FaLinkedin,
    href: "https://www.linkedin.com/in/shiv-prakash-984914324",
    label: "LinkedIn",
  },
  {
    icon: FaYoutube,
    href: "https://www.youtube.com/@shivprakash-cse",
    label: "YouTube",
  },
  {
    icon: FaTwitter,
    href: "https://x.com/ShivPrakash_Dev",
    label: "X (Twitter)",
  },
];

const About = () => {
  return (
    <>
      {/* =========================================================================
          🔥 1. HERO VIEWPORT (100% 1:1 with 1920 × 1080 Mockup + Red Halo Portrait)
         ========================================================================= */}
      <section
        id="home"
        className="relative w-full h-screen min-h-[640px] max-h-[1080px] bg-[#060606] overflow-hidden select-none flex items-center"
      >
        {/* ── A. Deep Atmospheric Spotlight Glow (Behind Shiv) ── */}
        <div
          className="pointer-events-none absolute top-1/2 right-[10%] xl:right-[15%] -translate-y-1/2 w-[550px] sm:w-[700px] xl:w-[850px] h-[550px] sm:h-[700px] xl:h-[850px] rounded-full -z-10"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(255, 30, 66, 0.38) 0%, rgba(180, 0, 30, 0.18) 36%, rgba(6, 6, 6, 0) 70%)",
            filter: "blur(40px)",
          }}
        />

        {/* ── B. Diagonal Red Laser Slash Line (51%, 0% -> 37%, 100%) ── */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none -z-10"
          preserveAspectRatio="none"
          viewBox="0 0 100 100"
        >
          <defs>
            <filter id="laserLineGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="1" result="blur1" />
              <feGaussianBlur stdDeviation="2.5" result="blur2" />
              <feMerge>
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id="laserGrad" x1="51%" y1="0%" x2="37%" y2="100%">
              <stop offset="0%" stopColor="#FF1E42" stopOpacity="0.85" />
              <stop offset="35%" stopColor="#FF1E42" stopOpacity="1" />
              <stop offset="70%" stopColor="#FF0033" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#9E0016" stopOpacity="0.7" />
            </linearGradient>
          </defs>

          {/* Glowing Red Neon Stroke */}
          <line
            x1="51"
            y1="0"
            x2="37"
            y2="100"
            stroke="url(#laserGrad)"
            strokeWidth="0.4"
            filter="url(#laserLineGlow)"
          />

          {/* Crisp White Inner Core Beam */}
          <line
            x1="51"
            y1="0"
            x2="37"
            y2="100"
            stroke="#FFFFFF"
            strokeWidth="0.12"
            opacity="0.9"
          />
        </svg>

        {/* ── C. Left Content (Exact Typography & Social Boxes) ── */}
        <div className="w-full max-w-[1920px] mx-auto px-6 sm:px-12 xl:px-20 2xl:px-24 z-20 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl text-left"
          >
            {/* Hi, I am */}
            <p className="text-xl sm:text-2xl xl:text-3xl font-bold text-white mb-2 sm:mb-4 tracking-normal">
              Hi, I am
            </p>

            {/* Shiv Prakash */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl xl:text-[84px] 2xl:text-[96px] font-black tracking-tight leading-[1.05] mb-3 sm:mb-4">
              <span className="text-white">Shiv </span>
              <span className="text-[#FF1E42] drop-shadow-[0_0_35px_rgba(255,30,66,0.7)]">
                Prakash
              </span>
            </h1>

            {/* Subtitle Role */}
            <p className="text-base sm:text-lg xl:text-xl text-zinc-300 font-medium mb-8 sm:mb-12 tracking-normal">
              Full-Stack Developer / MERN Developer
            </p>

            {/* 4 Social Icon Tiles: GitHub, LinkedIn, YouTube, X */}
            <div className="flex items-center gap-3.5 sm:gap-4">
              {socialLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={item.label}
                    whileHover={{ scale: 1.08, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white/[0.04] border border-white/20 hover:border-[#FF1E42] hover:bg-[#FF1E42]/15 flex items-center justify-center text-white/90 hover:text-white transition-all duration-200 shadow-md hover:shadow-[0_0_18px_rgba(255,30,66,0.5)] cursor-pointer"
                  >
                    <Icon size={19} />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* ── D. Right Portrait with Neon Halo (media_1794847981220_654c8b23.jpg) ── */}
        <div className="absolute right-0 sm:right-[1%] xl:right-[4%] 2xl:right-[6%] bottom-0 z-10 pointer-events-none select-none flex items-end justify-center">
          <motion.img
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            src={shivHaloPortrait}
            alt="Shiv Prakash - Full-Stack Developer"
            className="h-[82vh] sm:h-[88vh] xl:h-[94vh] max-h-[960px] w-auto object-contain object-bottom filter contrast-105 brightness-105"
          />
        </div>
      </section>

      {/* =========================================================================
          📖 2. ABOUT ME SECTION (Smooth Scroll Target for Navbar #about)
         ========================================================================= */}
      <section
        id="about"
        className="relative w-full max-w-7xl mx-auto px-6 sm:px-12 py-24 z-20"
      >
        {/* Subtle Section Divider Glow */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#FF1E42]/30 to-transparent mb-16" />

        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Left Text Column */}
          <div className="w-full lg:w-3/5 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#16080e] border border-[#FF1E42]/40 text-[#FF1E42] text-xs font-bold uppercase tracking-wider mb-4 shadow-[0_0_15px_rgba(255,30,66,0.2)]">
              <span>About Me</span>
            </div>

            <h2 className="text-3xl sm:text-4xl xl:text-5xl font-black text-white leading-tight mb-6">
              Crafting High-Performance <br />
              <span className="text-[#FF1E42]">Web Applications & Solutions</span>
            </h2>

            <p className="text-zinc-300 text-base sm:text-lg leading-relaxed mb-6 font-normal">
              I'm a passionate full-stack developer skilled in both frontend and backend development. I specialize in the MERN stack and modern technologies to build seamless, user-friendly, and high-performance web applications that scale effortlessly.
            </p>

            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-8">
              Whether building intuitive user interfaces in React, crafting scalable microservices with Node.js and Express, or architecting robust database schemas with MongoDB and SQL, I focus on clean code, responsiveness, and delightful user experiences.
            </p>

            {/* Download Resume Button */}
            <motion.a
              href={download}
              download="Shiv_Prakash_Resume.pdf"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#FF1E42] hover:bg-[#FF0033] text-white font-bold text-sm tracking-wide shadow-[0_0_25px_rgba(255,30,66,0.7)] hover:shadow-[0_0_35px_rgba(255,30,66,0.95)] transition-all cursor-pointer"
            >
              <FiDownload size={17} />
              <span>Download Resume</span>
            </motion.a>
          </div>

          {/* Right Highlights Cards */}
          <div className="w-full lg:w-2/5 flex flex-col gap-4">
            
            {/* Card 1: 10+ Projects */}
            <div className="p-6 rounded-2xl bg-gradient-to-b from-[#180a11]/90 to-[#0e060a]/95 border border-white/10 backdrop-blur-xl shadow-xl flex items-center gap-5 hover:border-[#FF1E42]/50 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-[#8B0015]/40 border border-[#FF1E42]/50 flex items-center justify-center text-[#FF1E42] shadow-[0_0_15px_rgba(255,30,66,0.35)] shrink-0">
                <FiCode size={26} />
              </div>
              <div>
                <div className="text-3xl font-black text-white leading-none">10+</div>
                <div className="text-sm text-zinc-400 font-medium mt-1">
                  Projects Completed
                </div>
              </div>
            </div>

            {/* Card 2: 2+ Years Experience */}
            <div className="p-6 rounded-2xl bg-gradient-to-b from-[#180a11]/90 to-[#0e060a]/95 border border-white/10 backdrop-blur-xl shadow-xl flex items-center gap-5 hover:border-[#FF1E42]/50 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-[#8B0015]/40 border border-[#FF1E42]/50 flex items-center justify-center text-[#FF1E42] shadow-[0_0_15px_rgba(255,30,66,0.35)] shrink-0">
                <FiBriefcase size={26} />
              </div>
              <div>
                <div className="text-3xl font-black text-white leading-none">2+</div>
                <div className="text-sm text-zinc-400 font-medium mt-1">
                  Years Experience
                </div>
              </div>
            </div>

            {/* Card 3: 15+ Tech Stacks */}
            <div className="p-6 rounded-2xl bg-gradient-to-b from-[#180a11]/90 to-[#0e060a]/95 border border-white/10 backdrop-blur-xl shadow-xl flex items-center gap-5 hover:border-[#FF1E42]/50 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-[#8B0015]/40 border border-[#FF1E42]/50 flex items-center justify-center text-[#FF1E42] shadow-[0_0_15px_rgba(255,30,66,0.35)] shrink-0">
                <FiLayers size={26} />
              </div>
              <div>
                <div className="text-3xl font-black text-white leading-none">15+</div>
                <div className="text-sm text-zinc-400 font-medium mt-1">
                  Technologies Mastered
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>
    </>
  );
};

export default About;
