import React from "react";
import { motion } from "framer-motion";
import { experiences } from "../../constants";
import {
  FiTrendingUp,
  FiTerminal,
  FiAward,
  FiLayers,
  FiSend,
  FiCalendar,
} from "react-icons/fi";

const ExperienceCard = ({ experience }) => {
  return (
    <div className="relative rounded-2xl bg-white/[0.04] border border-white/10 hover:border-emerald-400/40 transition-all duration-200 p-5 sm:p-6">
      <div className="flex items-start gap-4 mb-3.5">
        <div className="w-12 h-12 rounded-xl bg-white overflow-hidden flex-shrink-0 border border-white/20">
          <img
            src={experience.img}
            alt={experience.company}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col flex-1 min-w-0">
          <h3 className="text-base font-bold text-white leading-tight truncate">
            {experience.role}
          </h3>
          <span className="text-sm font-semibold text-emerald-400 mt-0.5">
            {experience.company}
          </span>
          <span className="mt-1.5 text-xs font-semibold px-2.5 py-0.5 rounded-full inline-flex items-center gap-1.5 w-fit bg-emerald-500/15 border border-emerald-400/30 text-emerald-300">
            <FiCalendar size={12} />
            <span>{experience.date}</span>
          </span>
        </div>
      </div>

      <p className="text-sm text-slate-300 leading-relaxed mb-4">
        {experience.desc}
      </p>

      <div className="flex flex-wrap gap-1.5">
        {experience.skills.map((skill, si) => (
          <span
            key={si}
            className="px-2.5 py-0.5 text-xs rounded-full font-semibold bg-white/[0.06] border border-white/10 text-slate-200"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

const EmptyExperience = ({ onOpenSection }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
    className="relative max-w-2xl mx-auto rounded-2xl bg-white/[0.04] border border-white/12 p-6 sm:p-8 text-center"
  >
    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400/20 to-teal-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300 mx-auto mb-4">
      <FiTrendingUp size={24} />
    </div>
    <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-1.5">
      Fresher • Ready to Contribute
    </h3>
    <p className="text-emerald-300 text-xs font-bold uppercase tracking-widest mb-3">
      0 Years Experience • Open to Work
    </p>
    <p className="text-slate-300 text-sm leading-relaxed mb-6 max-w-md mx-auto">
      I am a fresh Computer Science Engineering student specializing in full-stack MERN development. Actively seeking opportunities to build scalable web applications.
    </p>

    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-6">
      {[
        {
          icon: <FiTerminal size={20} className="text-emerald-300" />,
          label: "Full-Stack Dev",
          desc: "MERN Stack Specialist",
        },
        {
          icon: <FiAward size={20} className="text-sky-300" />,
          label: "CS Student",
          desc: "B.Tech CSE 2023–2027",
        },
        {
          icon: <FiLayers size={20} className="text-[#FF8577]" />,
          label: "10+ Projects",
          desc: "Built & Deployed",
        },
      ].map((item) => (
        <div
          key={item.label}
          className="rounded-xl p-4 flex flex-col items-center text-center bg-white/[0.04] border border-white/10"
        >
          <div className="w-9 h-9 rounded-lg bg-white/[0.06] border border-white/10 flex items-center justify-center mb-2">
            {item.icon}
          </div>
          <div className="text-sm font-bold text-white">{item.label}</div>
          <div className="text-xs text-slate-400 mt-0.5">{item.desc}</div>
        </div>
      ))}
    </div>

    <a
      href="#contact"
      onClick={(e) => {
        if (onOpenSection) {
          e.preventDefault();
          onOpenSection("contact");
        }
      }}
      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold text-white
        bg-gradient-to-r from-[#FF6B7A] to-[#E11D48]
        shadow-[0_6px_20px_rgba(244,63,94,0.35)] hover:brightness-110 transition-all duration-200
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
    >
      <FiSend size={14} />
      <span>Get In Touch</span>
    </a>
  </motion.div>
);

const Experience = ({ onOpenSection }) => {
  return (
    <section id="experience" className="relative p-6 sm:p-8 lg:p-10">
      <div className="text-center mb-8">
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] font-bold tracking-[0.2em] uppercase text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 mb-3">
          0 Years Exp • Fresher
        </span>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
          Experience
        </h2>
        <p className="text-slate-400 text-sm max-w-lg mx-auto leading-relaxed">
          Passionate fresher developer eager to apply MERN stack expertise and contribute to high-impact projects.
        </p>
      </div>

      {experiences.length > 0 ? (
        <div className="grid grid-cols-1 gap-4">
          {experiences.map((exp) => (
            <ExperienceCard key={exp.id} experience={exp} />
          ))}
        </div>
      ) : (
        <EmptyExperience onOpenSection={onOpenSection} />
      )}
    </section>
  );
};

export default Experience;
