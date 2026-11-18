import React from "react";
import { motion } from "framer-motion";
import download from "../../assets/Shiv_Prakash_Resume.pdf";
import { FiDownload, FiCode, FiBriefcase, FiLayers } from "react-icons/fi";

const About = () => {
  return (
    <section
      id="about"
      className="relative w-full max-w-7xl mx-auto px-6 sm:px-12 py-24 z-20"
    >
      {/* Subtle Section Divider Glow */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#FF123D]/30 to-transparent mb-16" />

      <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
        {/* Left Text Column */}
        <div className="w-full lg:w-3/5 text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#16080e] border border-[#FF123D]/40 text-[#FF123D] text-xs font-bold uppercase tracking-wider mb-4 shadow-[0_0_15px_rgba(255,18,61,0.2)]">
            <span>About Me</span>
          </div>

          <h2 className="text-3xl sm:text-4xl xl:text-5xl font-black text-white leading-tight mb-6">
            Crafting High-Performance <br />
            <span className="text-[#FF123D]">Web Applications & Solutions</span>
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
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.96 }}
            className="btn-contact-me inline-flex"
          >
            <FiDownload size={17} />
            <span>Download Resume</span>
          </motion.a>
        </div>

        {/* Right Highlights Cards */}
        <div className="w-full lg:w-2/5 flex flex-col gap-4">
          {/* Card 1: 10+ Projects */}
          <div className="p-6 rounded-2xl bg-gradient-to-b from-[#180a11]/90 to-[#0e060a]/95 border border-white/10 backdrop-blur-xl shadow-xl flex items-center gap-5 hover:border-[#FF123D]/50 transition-all">
            <div className="w-14 h-14 rounded-2xl bg-[#8B0015]/40 border border-[#FF123D]/50 flex items-center justify-center text-[#FF123D] shadow-[0_0_15px_rgba(255,18,61,0.35)] shrink-0">
              <FiCode size={26} />
            </div>
            <div>
              <div className="text-3xl font-black text-white leading-none">10+</div>
              <div className="text-sm text-zinc-400 font-medium mt-1">
                Projects Completed
              </div>
            </div>
          </div>

          {/* Card 2: 0 Years Experience (Fresher) */}
          <div className="p-6 rounded-2xl bg-gradient-to-b from-[#180a11]/90 to-[#0e060a]/95 border border-white/10 backdrop-blur-xl shadow-xl flex items-center gap-5 hover:border-[#FF123D]/50 transition-all">
            <div className="w-14 h-14 rounded-2xl bg-[#8B0015]/40 border border-[#FF123D]/50 flex items-center justify-center text-[#FF123D] shadow-[0_0_15px_rgba(255,18,61,0.35)] shrink-0">
              <FiBriefcase size={26} />
            </div>
            <div>
              <div className="text-3xl font-black text-white leading-none">0</div>
              <div className="text-sm text-zinc-400 font-medium mt-1">
                Years Exp (Fresher)
              </div>
            </div>
          </div>

          {/* Card 3: 15+ Tech Stacks */}
          <div className="p-6 rounded-2xl bg-gradient-to-b from-[#180a11]/90 to-[#0e060a]/95 border border-white/10 backdrop-blur-xl shadow-xl flex items-center gap-5 hover:border-[#FF123D]/50 transition-all">
            <div className="w-14 h-14 rounded-2xl bg-[#8B0015]/40 border border-[#FF123D]/50 flex items-center justify-center text-[#FF123D] shadow-[0_0_15px_rgba(255,18,61,0.35)] shrink-0">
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
  );
};

export default About;
