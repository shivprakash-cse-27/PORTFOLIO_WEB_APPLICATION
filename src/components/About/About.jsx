import React from "react";
import { motion } from "framer-motion";
import download from "../../assets/Shiv_Prakash_Resume.pdf";
import { FiDownload, FiCode, FiBriefcase, FiLayers } from "react-icons/fi";

const About = () => {
  const highlights = [
    {
      icon: FiCode,
      value: "10+",
      label: "Projects Completed",
    },
    {
      icon: FiBriefcase,
      value: "0",
      label: "Years Exp (Fresher)",
    },
    {
      icon: FiLayers,
      value: "15+",
      label: "Technologies Mastered",
    },
  ];

  return (
    <section
      id="about"
      className="relative w-full p-6 sm:p-8 lg:p-10"
    >
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        {/* Left Text Column */}
        <div className="w-full lg:w-3/5 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-[#FF8577]/35 text-[#FF8577] text-[11px] font-bold uppercase tracking-wider mb-4">
            <span>About Me</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight mb-5">
            Crafting High-Performance{" "}
            <span className="bg-gradient-to-r from-[#FF8577] to-[#C084FC] bg-clip-text text-transparent">
              Web Applications &amp; Solutions
            </span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-4">
            I&apos;m a passionate full-stack developer skilled in both frontend and backend development. I specialize in the MERN stack and modern technologies to build seamless, user-friendly, and high-performance web applications that scale effortlessly.
          </p>

          <p className="text-slate-400 text-sm leading-relaxed mb-7">
            Whether building intuitive user interfaces in React, crafting scalable microservices with Node.js and Express, or architecting robust database schemas with MongoDB and SQL, I focus on clean code, responsiveness, and delightful user experiences.
          </p>

          {/* Download Resume Button */}
          <motion.a
            href={download}
            download="Shiv_Prakash_Resume.pdf"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-semibold text-white
              bg-gradient-to-r from-[#FF6B7A] to-[#E11D48]
              shadow-[0_6px_22px_rgba(244,63,94,0.38)] hover:brightness-110 transition-all duration-200
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          >
            <FiDownload size={16} />
            <span>Download Resume</span>
          </motion.a>
        </div>

        {/* Right Highlights Cards */}
        <div className="w-full lg:w-2/5 flex flex-col gap-3.5">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#FF8577]/45
                  backdrop-blur-md flex items-center gap-4 transition-all duration-200"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FF8577]/20 to-[#8B5CF6]/20 border border-white/15 flex items-center justify-center text-[#FF8577] shrink-0">
                  <Icon size={22} />
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-white leading-none">
                    {item.value}
                  </div>
                  <div className="text-xs sm:text-sm text-slate-400 font-medium mt-1">
                    {item.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
