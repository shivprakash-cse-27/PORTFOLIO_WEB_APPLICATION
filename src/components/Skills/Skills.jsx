import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { SkillsInfo } from "../../constants";
import { FiLayout, FiServer, FiCode, FiCpu } from "react-icons/fi";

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
      className="text-center mb-14"
    >
      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-[0.25em] uppercase text-[#FF0033] bg-[#FF0033]/10 border border-[#FF0033]/30 mb-5">
        <span className="w-1.5 h-1.5 rounded-full bg-[#FF0033] shadow-[0_0_8px_#FF0033] animate-pulse" />
        {tag}
      </span>
      <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-4">
        {title}
      </h2>
      <div className="flex items-center justify-center gap-3 mb-5">
        <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#FF0033]" />
        <div className="w-2 h-2 rounded-full bg-[#FF0033] shadow-[0_0_10px_#FF0033]" />
        <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#FF0033]" />
      </div>
      {subtitle && (
        <p className="text-[#B8B8B8] text-base max-w-lg mx-auto leading-relaxed">{subtitle}</p>
      )}
    </motion.div>
  );
};

/* ── Skill Badge ── */
const SkillBadge = ({ skill, index }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8, y: 15 }}
    whileInView={{ opacity: 1, scale: 1, y: 0 }}
    viewport={{ once: true, margin: "-30px" }}
    transition={{ duration: 0.4, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
    whileHover={{ scale: 1.08, y: -4 }}
    className="group relative flex items-center gap-2.5 px-4 py-2.5 rounded-full cursor-default overflow-hidden
      bg-gradient-to-b from-[rgba(34,18,24,0.9)] to-[rgba(14,8,12,0.95)]
      border border-white/10 border-t-white/25
      shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),0_6px_20px_rgba(0,0,0,0.6)]
      hover:border-[#FF0033]/60 hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_0_20px_rgba(255,0,51,0.3),0_6px_20px_rgba(0,0,0,0.6)]
      transition-all duration-300"
  >
    <img src={skill.logo} alt={skill.name} className="w-5 h-5 object-contain flex-shrink-0" />
    <span className="text-xs font-semibold text-white/90 group-hover:text-white transition-colors whitespace-nowrap">{skill.name}</span>
  </motion.div>
);

/* ── Category Card ── */
const CategoryCard = ({ category, cardIndex }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [hovered, setHovered] = useState(false);

  const categoryIcons = {
    Frontend: <FiLayout size={19} />,
    Backend: <FiServer size={19} />,
    Languages: <FiCode size={19} />,
    Tools: <FiCpu size={19} />,
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: cardIndex * 0.12, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative w-full sm:w-[48%] rounded-3xl overflow-hidden
        bg-gradient-to-b from-[rgba(28,16,22,0.88)] to-[rgba(12,8,12,0.95)]
        border border-white/12
        transition-all duration-500 p-7"
      style={{
        boxShadow: hovered
          ? "inset 0 1.5px 1.5px rgba(255,255,255,0.3), 0 0 40px rgba(255,0,51,0.2), 0 20px 50px rgba(0,0,0,0.9)"
          : "inset 0 1px 1px rgba(255,255,255,0.18), 0 20px 50px rgba(0,0,0,0.85)",
        borderColor: hovered ? "rgba(255,0,51,0.4)" : "rgba(255,255,255,0.12)",
        borderTopColor: hovered ? "rgba(255,255,255,0.4)" : "rgba(255,255,255,0.28)",
      }}
    >
      {/* Top red accent bar */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#FF0033] to-transparent transition-opacity duration-300"
        style={{ opacity: hovered ? 1 : 0.4 }}
      />

      {/* Corner radial glow */}
      <div className="pointer-events-none absolute -top-10 -right-10 w-32 h-32 rounded-full bg-[#FF0033]/8 blur-2xl" />

      {/* Card header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-[#FF0033]/15 border border-[#FF0033]/35
          flex items-center justify-center text-sm font-black text-[#FF0033]
          shadow-[0_0_15px_rgba(255,0,51,0.3)]">
          {categoryIcons[category.title] || <FiCode size={19} />}
        </div>
        <div>
          <h3 className="text-lg font-black text-white tracking-tight">{category.title}</h3>
          <p className="text-xs text-[#8a8a8a] font-medium">{category.skills.length} technologies</p>
        </div>
      </div>

      {/* Skills grid */}
      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill, i) => (
          <SkillBadge key={skill.name} skill={skill} index={i} />
        ))}
      </div>
    </motion.div>
  );
};

/* ── Main Section ── */
const Skills = () => (
  <section
    id="skills"
    className="relative py-28 px-4 sm:px-8 xl:px-[120px] overflow-hidden"
    style={{ background: "linear-gradient(180deg, #050505 0%, #080306 50%, #050505 100%)" }}
  >
    {/* Background red glow */}
    <div className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full bg-[#FF0033]/5 blur-[150px]" />
    <div className="pointer-events-none absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-[#8B0015]/12 blur-[120px]" />

    {/* Matrix dots */}
    <div
      className="pointer-events-none absolute top-10 left-8 w-56 h-56 opacity-25"
      style={{
        backgroundImage: "radial-gradient(rgba(255,30,66,0.5) 1.2px, transparent 1.2px)",
        backgroundSize: "14px 14px",
        maskImage: "radial-gradient(circle at 10% 10%, black 50%, transparent 100%)",
        WebkitMaskImage: "radial-gradient(circle at 10% 10%, black 50%, transparent 100%)",
      }}
    />
    <div
      className="pointer-events-none absolute bottom-10 right-10 w-48 h-48 opacity-20"
      style={{
        backgroundImage: "radial-gradient(rgba(255,30,66,0.5) 1.2px, transparent 1.2px)",
        backgroundSize: "14px 14px",
        maskImage: "radial-gradient(circle at 90% 90%, black 50%, transparent 100%)",
        WebkitMaskImage: "radial-gradient(circle at 90% 90%, black 50%, transparent 100%)",
      }}
    />

    <div className="max-w-[1700px] mx-auto">
      <SectionHeader
        tag="Technical Arsenal"
        title="My Skills"
        subtitle="A collection of technologies, languages, and tools I've mastered through hands-on projects and real-world experience."
      />

      <div className="flex flex-wrap gap-5 justify-between">
        {SkillsInfo.map((category, i) => (
          <CategoryCard key={category.title} category={category} cardIndex={i} />
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
