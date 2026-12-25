import React from "react";
import { motion } from "framer-motion";
import { education } from "../../constants";
import { FiCalendar } from "react-icons/fi";

const Education = () => {
  return (
    <section id="education" className="relative p-6 sm:p-8 lg:p-10">
      <div className="text-center mb-8">
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] font-bold tracking-[0.2em] uppercase text-indigo-300 bg-indigo-500/15 border border-indigo-400/30 mb-3">
          Academic Background
        </span>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
          My{" "}
          <span className="bg-gradient-to-r from-[#A78BFA] to-[#FF8577] bg-clip-text text-transparent">
            Education
          </span>
        </h2>
        <p className="text-slate-400 text-sm max-w-lg mx-auto leading-relaxed">
          My academic journey has shaped my technical foundation and passion for building impactful software.
        </p>
      </div>

      <div className="relative max-w-3xl mx-auto space-y-4">
        {education.map((edu, index) => (
          <motion.div
            key={edu.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl bg-white/[0.04] border border-white/10 hover:border-indigo-400/45 transition-all duration-200 p-5 sm:p-6 flex items-start gap-4 sm:gap-5"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden flex-shrink-0 border-2 border-indigo-400/70 bg-white/95">
              <img
                src={edu.img}
                alt={edu.school}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col flex-1 min-w-0">
              <span className="text-[11px] font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full inline-flex items-center gap-1.5 w-fit mb-2 bg-indigo-500/15 border border-indigo-400/30 text-indigo-300">
                <FiCalendar size={11} />
                <span>{edu.date}</span>
              </span>
              <h3 className="text-base sm:text-lg font-bold leading-snug text-white mb-1">
                {edu.degree}
              </h3>
              <h4 className="text-sm font-semibold text-[#FF8577]">
                {edu.school}
              </h4>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Education;
