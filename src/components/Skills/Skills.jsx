import { useState } from "react";
import { motion } from "framer-motion";
import { SkillsInfo } from "../../constants";
import {
  FiLayout,
  FiServer,
  FiCode,
  FiCpu,
  FiBookOpen,
  FiTool,
  FiFileText,
  FiTerminal,
  FiZap,
  FiLayers,
  FiBox,
  FiCompass,
  FiCheckCircle,
  FiSmartphone,
  FiGlobe,
  FiLock,
  FiDatabase,
  FiGitBranch,
  FiGrid,
  FiSliders,
} from "react-icons/fi";
import { HiOutlineSparkles } from "react-icons/hi2";

const SKILL_ICON_MAP = {
  sparkles: HiOutlineSparkles,
  terminal: FiTerminal,
  cpu: FiCpu,
  zap: FiZap,
  code: FiCode,
  layers: FiLayers,
  box: FiBox,
  compass: FiCompass,
  tool: FiTool,
  check: FiCheckCircle,
  smartphone: FiSmartphone,
  globe: FiGlobe,
  lock: FiLock,
  database: FiDatabase,
  gitbranch: FiGitBranch,
  grid: FiGrid,
  filetext: FiFileText,
  sliders: FiSliders,
};

const SkillBadge = ({ skill }) => {
  const VectorIcon = skill.icon ? SKILL_ICON_MAP[skill.icon] || FiCode : null;

  return (
    <motion.div
      whileHover={{ y: -2, scale: 1.02 }}
      transition={{ duration: 0.18 }}
      className="group flex items-center gap-2 px-3.5 py-2 rounded-full cursor-default max-w-full
        bg-white/[0.05] border border-white/10 hover:border-[#A78BFA]/55 hover:bg-white/[0.09]
        transition-all duration-200"
    >
      {skill.logo ? (
        <img
          src={skill.logo}
          alt={skill.name}
          className="w-4 h-4 sm:w-5 sm:h-5 object-contain flex-shrink-0"
        />
      ) : VectorIcon ? (
        <VectorIcon className="w-4 h-4 text-[#C084FC] flex-shrink-0" />
      ) : null}
      <span className="text-xs font-semibold text-white/90 group-hover:text-white leading-snug">
        {skill.name}
      </span>
    </motion.div>
  );
};

const CategoryCard = ({ category, cardIndex, fullWidth }) => {
  const [hovered, setHovered] = useState(false);

  const categoryIcons = {
    "Programming Languages": <FiCode size={18} />,
    "AI Tools": <HiOutlineSparkles size={18} />,
    "CS Fundamentals": <FiBookOpen size={18} />,
    "Frontend Technologies": <FiLayout size={18} />,
    "Backend & Databases": <FiServer size={18} />,
    "Development Tools": <FiTool size={18} />,
    "Productivity Tools": <FiFileText size={18} />,
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.22,
        delay: cardIndex * 0.035,
        ease: [0.22, 1, 0.36, 1],
      }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className={`relative rounded-2xl overflow-hidden bg-white/[0.035] border border-white/10 p-5 sm:p-6 transition-all duration-200 ${
        fullWidth ? "md:col-span-2" : ""
      }`}
      style={{
        borderColor: hovered
          ? "rgba(167,139,250,0.45)"
          : "rgba(255,255,255,0.1)",
      }}
    >
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#8B5CF6]/25 to-[#FF8577]/20 border border-white/15
            flex items-center justify-center text-[#C084FC]"
        >
          {categoryIcons[category.title] || <FiCpu size={18} />}
        </div>
        <div>
          <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
            {category.title}
          </h3>
          <p className="text-xs text-slate-400 font-medium">
            {category.skills.length} skills
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <SkillBadge key={skill.name} skill={skill} />
        ))}
      </div>
    </motion.div>
  );
};

const Skills = () => (
  <section id="skills" className="relative p-6 sm:p-8 lg:p-10">
    <div className="text-center mb-8">
      <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] font-bold tracking-[0.2em] uppercase text-[#C084FC] bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 mb-3">
        Tech Stack
      </span>
      <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
        Technical{" "}
        <span className="bg-gradient-to-r from-[#C084FC] to-[#FF8577] bg-clip-text text-transparent">
          Skills
        </span>
      </h2>
      <p className="text-slate-400 text-sm max-w-lg mx-auto leading-relaxed">
        A comprehensive overview of my programming languages, AI workflows, CS fundamentals, full-stack technologies, and development tools.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
      {SkillsInfo.map((category, idx) => (
        <CategoryCard
          key={category.title}
          category={category}
          cardIndex={idx}
          fullWidth={
            SkillsInfo.length % 2 === 1 && idx === SkillsInfo.length - 1
          }
        />
      ))}
    </div>
  </section>
);

export default Skills;
