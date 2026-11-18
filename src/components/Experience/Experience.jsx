import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { experiences } from "../../constants";
import { FiTrendingUp, FiTerminal, FiAward, FiLayers, FiSend, FiCalendar } from "react-icons/fi";

/* ── Section Header ── */
const SectionHeader = ({ tag, title, subtitle }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: -30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="text-center mb-16"
    >
      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-[0.25em] uppercase text-[#FF0033] bg-[#FF0033]/10 border border-[#FF0033]/30 mb-5">
        <span className="w-1.5 h-1.5 rounded-full bg-[#FF0033] shadow-[0_0_8px_#FF0033] animate-pulse" />
        {tag}
      </span>
      <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-4">{title}</h2>
      <div className="flex items-center justify-center gap-3 mb-5">
        <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#FF0033]" />
        <div className="w-2 h-2 rounded-full bg-[#FF0033] shadow-[0_0_10px_#FF0033]" />
        <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#FF0033]" />
      </div>
      {subtitle && <p className="text-[#B8B8B8] text-base max-w-lg mx-auto leading-relaxed">{subtitle}</p>}
    </motion.div>
  );
};

/* ── Experience Card ── */
const ExperienceCard = ({ experience, index }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const isEven = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`flex flex-col sm:flex-row items-center mb-14 ${isEven ? "sm:justify-end" : "sm:justify-start"}`}
    >
      {/* Timeline dot */}
      <div
        className="absolute left-0 sm:left-1/2 transform -translate-x-1/2 w-5 h-5 rounded-full z-10 shadow-[0_0_20px_rgba(255,0,51,0.9)]"
        style={{ backgroundColor: "#FF0033", border: "3px solid #050505" }}
      >
        <span className="absolute inset-0 rounded-full bg-[#FF0033] animate-ping opacity-40" />
      </div>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? 60 : -60 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ y: -6 }}
        className="relative w-full sm:max-w-md rounded-3xl overflow-hidden
          bg-gradient-to-b from-[rgba(28,16,22,0.9)] to-[rgba(12,8,12,0.95)]
          border border-white/12 border-t-white/28
          shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.28),0_20px_50px_rgba(0,0,0,0.85)]
          hover:border-[#FF0033]/40 hover:shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.3),0_0_35px_rgba(255,0,51,0.2),0_20px_50px_rgba(0,0,0,0.9)]
          transition-all duration-500 p-7 group"
        style={{
          marginLeft: isEven ? "0" : "11rem",
          marginRight: isEven ? "11rem" : "0",
        }}
      >
        {/* Top red accent bar */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#FF0033] to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Corner glow */}
        <div className="pointer-events-none absolute -top-8 -right-8 w-24 h-24 rounded-full bg-[#FF0033]/10 blur-2xl" />

        {/* Logo + Role */}
        <div className="flex items-start gap-4 mb-4">
          <div className="w-14 h-14 rounded-2xl bg-white overflow-hidden flex-shrink-0 shadow-[0_0_20px_rgba(255,0,51,0.3)] border border-[#FF0033]/30">
            <img src={experience.img} alt={experience.company} className="w-full h-full object-cover" />
          </div>
          <div className="flex flex-col flex-1 min-w-0">
            <h3 className="text-base font-black text-white leading-tight truncate">{experience.role}</h3>
            <span className="text-sm font-bold text-[#FF0033] mt-0.5">{experience.company}</span>
            <span className="mt-1.5 text-xs font-semibold tracking-wide px-2.5 py-0.5 rounded-full inline-flex items-center gap-1.5 w-fit
              bg-[#FF0033]/12 border border-[#FF0033]/30 text-[#FF0033]">
              <FiCalendar size={12} />
              <span>{experience.date}</span>
            </span>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-[#B8B8B8] leading-relaxed mb-4">{experience.desc}</p>

        {/* Tech stack */}
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#8a8a8a] mb-2">Tech Stack</p>
          <div className="flex flex-wrap gap-1.5">
            {experience.skills.map((skill, si) => (
              <span
                key={si}
                className="px-2.5 py-0.5 text-xs rounded-full font-semibold
                  bg-[#FF0033]/10 border border-[#FF0033]/25 text-[#FF0033]
                  hover:bg-[#FF0033]/20 hover:border-[#FF0033]/50 transition-all cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

/* ── Empty State (Fresher / 0 Years Experience) ── */
const EmptyExperience = () => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="relative max-w-2xl mx-auto rounded-3xl overflow-hidden
      bg-gradient-to-b from-[rgba(28,16,22,0.9)] to-[rgba(12,8,12,0.95)]
      border border-white/12 border-t-white/28
      shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.28),0_20px_50px_rgba(0,0,0,0.85)]
      p-10 text-center"
  >
    {/* Top red accent */}
    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#FF0033] to-transparent opacity-60" />

    <div className="w-16 h-16 rounded-2xl bg-[#FF0033]/12 border border-[#FF0033]/30 flex items-center justify-center text-[#FF0033] shadow-[0_0_24px_rgba(255,0,51,0.3)] mx-auto mb-5">
      <FiTrendingUp size={28} />
    </div>
    <h3 className="text-2xl font-black text-white mb-1.5">Fresher • Ready to Contribute</h3>
    <p className="text-[#FF0033] text-xs font-bold uppercase tracking-widest mb-3">0 Years Experience • Open to Work</p>
    <p className="text-[#B8B8B8] text-sm leading-relaxed mb-6 max-w-md mx-auto">
      I am a fresh Computer Science Engineering student specializing in full-stack MERN development. Actively seeking opportunities to build scalable web applications.
    </p>

    {/* Highlights */}
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
      {[
        { icon: <FiTerminal size={22} className="text-[#FF0033]" />, label: "Full-Stack Dev", desc: "MERN Stack Specialist" },
        { icon: <FiAward size={22} className="text-[#FF0033]" />, label: "CS Student", desc: "B.Tech CSE 2023–2027" },
        { icon: <FiLayers size={22} className="text-[#FF0033]" />, label: "10+ Projects", desc: "Built & Deployed" },
      ].map((item) => (
        <div
          key={item.label}
          className="rounded-2xl p-4 flex flex-col items-center text-center
            bg-gradient-to-b from-[rgba(255,0,51,0.08)] to-[rgba(139,0,21,0.05)]
            border border-[#FF0033]/20 hover:border-[#FF0033]/40 transition-all duration-300"
        >
          <div className="w-10 h-10 rounded-xl bg-[#FF0033]/15 border border-[#FF0033]/30 flex items-center justify-center mb-2.5">
            {item.icon}
          </div>
          <div className="text-sm font-bold text-white">{item.label}</div>
          <div className="text-xs text-[#B8B8B8] mt-0.5">{item.desc}</div>
        </div>
      ))}
    </div>

    <a
      href="#contact"
      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold text-white
        bg-gradient-to-r from-[#FF2E4F] to-[#9E0016]
        border border-white/30 border-t-white/60
        shadow-[inset_0_1px_1px_rgba(255,255,255,0.5),0_0_25px_rgba(255,0,51,0.6)]
        hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.6),0_0_35px_rgba(255,0,51,0.9)]
        transition-all duration-300 hover:-translate-y-0.5"
    >
      <FiSend size={15} />
      <span>Get In Touch</span>
    </a>
  </motion.div>
);

/* ── Main Section ── */
const Experience = () => {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-50px" });

  return (
    <section
      id="experience"
      className="relative py-28 px-4 sm:px-8 xl:px-[120px] overflow-hidden"
      style={{ background: "linear-gradient(180deg, #050505 0%, #060208 50%, #050505 100%)" }}
    >
      {/* Background glows */}
      <div className="pointer-events-none absolute top-10 right-0 w-72 h-72 rounded-full bg-[#FF0033]/5 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-10 left-0 w-64 h-64 rounded-full bg-[#8B0015]/10 blur-[100px]" />

      {/* Matrix dots */}
      <div
        className="pointer-events-none absolute top-20 right-10 w-48 h-48 opacity-20"
        style={{
          backgroundImage: "radial-gradient(rgba(255,30,66,0.5) 1.2px, transparent 1.2px)",
          backgroundSize: "14px 14px",
          maskImage: "radial-gradient(circle at 90% 10%, black 50%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(circle at 90% 10%, black 50%, transparent 100%)",
        }}
      />

      <div className="max-w-[1700px] mx-auto">
        <SectionHeader
          tag="0 Years Exp • Fresher"
          title="Experience"
          subtitle="Passionate fresher developer eager to apply MERN stack expertise and contribute to high-impact projects."
        />

        {experiences.length > 0 ? (
          <div className="relative">
            {/* Timeline line */}
            <motion.div
              ref={titleRef}
              className="absolute sm:left-1/2 left-2 transform -translate-x-1/2 sm:-translate-x-0 w-[2px] h-full"
              style={{ background: "linear-gradient(to bottom, #FF0033, rgba(255,0,51,0.3), transparent)" }}
              initial={{ scaleY: 0, originY: 0 }}
              animate={titleInView ? { scaleY: 1 } : {}}
              transition={{ duration: 1.4, ease: "easeInOut", delay: 0.3 }}
            />
            {experiences.map((exp, i) => (
              <ExperienceCard key={exp.id} experience={exp} index={i} />
            ))}
          </div>
        ) : (
          <EmptyExperience />
        )}
      </div>
    </section>
  );
};

export default Experience;
