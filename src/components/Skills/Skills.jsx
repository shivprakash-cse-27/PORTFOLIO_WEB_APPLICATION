import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SkillsInfo, projects } from "../../constants";
import { getProjectSlug } from "../Desktop/desktopConfig";
import Card from "../ui/Card";
import IconTile from "../ui/IconTile";
import SectionHeader from "../ui/SectionHeader";
import { MOTION, TONE_STYLES } from "../ui/tokens";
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
  FiX,
  FiArrowUpRight,
  FiInfo,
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

const CATEGORY_META = {
  "Programming Languages": { icon: FiCode, tone: "indigo" },
  "AI Tools": { icon: HiOutlineSparkles, tone: "violet" },
  "CS Fundamentals": { icon: FiBookOpen, tone: "sky" },
  "Frontend Technologies": { icon: FiLayout, tone: "coral" },
  "Backend & Databases": { icon: FiServer, tone: "emerald" },
  "Development Tools": { icon: FiTool, tone: "indigo" },
  "Productivity Tools": { icon: FiFileText, tone: "violet" },
};

const SKILL_MATCH_CONFIG = {
  C: { tags: ["c"] },
  "C++": { tags: ["c++"] },
  "JavaScript (ES6+)": { tags: ["javascript"], descTerms: ["javascript"] },
  TypeScript: { tags: ["typescript"], descTerms: ["typescript"] },
  Python: { tags: ["python"], descTerms: ["python"] },
  "React.js": {
    tags: ["react.js", "react js", "reactjs"],
    descTerms: ["react.js", "reactjs", "react js"],
  },
  "Next.js": { tags: ["next.js", "nextjs"], descTerms: ["next.js"] },
  "Redux / Redux Toolkit": {
    tags: ["redux", "redux toolkit"],
    descTerms: ["redux"],
  },
  HTML5: { tags: ["html5", "html"] },
  CSS3: { tags: ["css3", "css"] },
  "Tailwind CSS": {
    tags: ["tailwind css", "tailwindcss"],
    descTerms: ["tailwind css"],
  },
  "Responsive Design": {
    tags: ["responsive design", "responsive"],
    descTerms: ["responsive"],
  },
  "Node.js": { tags: ["node.js", "nodejs"], descTerms: ["node.js"] },
  "Express.js": {
    tags: ["express.js", "express", "expressjs"],
    descTerms: ["express.js"],
  },
  "REST APIs": { tags: ["rest api", "rest apis", "api"] },
  "JWT Authentication": {
    tags: ["jwt", "jwt authentication"],
    descTerms: ["jwt"],
  },
  SQL: { tags: ["sql"] },
  NoSQL: { tags: ["nosql"] },
  MongoDB: { tags: ["mongodb"], descTerms: ["mongodb"] },
  PostgreSQL: {
    tags: ["postgresql", "postgres"],
    descTerms: ["postgresql"],
  },
  MySQL: { tags: ["mysql"], descTerms: ["mysql"] },
};

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function getMatchingProjects(skillName) {
  const cfg = SKILL_MATCH_CONFIG[skillName] || {
    tags: [skillName.toLowerCase()],
  };
  const tagSet = new Set(cfg.tags);
  const descMatchers = (cfg.descTerms || []).map(
    (term) => new RegExp(`(^|[^a-z0-9])${escapeRegExp(term)}([^a-z0-9]|$)`, "i")
  );

  return projects.filter((project) => {
    const normalizedTags = (project.tags || []).map((t) =>
      t.trim().toLowerCase()
    );
    if (normalizedTags.some((t) => tagSet.has(t))) {
      return true;
    }
    if (descMatchers.length > 0 && project.description) {
      return descMatchers.some((rx) => rx.test(project.description));
    }
    return false;
  });
}

function getFallbackNote(categoryTitle, skillName) {
  if (categoryTitle === "AI Tools") {
    return `${skillName} is part of my daily AI-assisted engineering workflow for prototyping, refactoring, and debugging.`;
  }
  if (categoryTitle === "CS Fundamentals") {
    return `${skillName} is a core computer science foundation applied across problem solving and full-stack architecture.`;
  }
  if (
    categoryTitle === "Development Tools" ||
    categoryTitle === "Productivity Tools"
  ) {
    return `${skillName} is a core workflow tool used alongside coding, API testing, design, and documentation.`;
  }
  return `${skillName} is part of my ${categoryTitle.toLowerCase()} toolkit and is not directly tagged on the current showcase web projects.`;
}

function renderSkillGraphic(skill, tone = "indigo", size = "md") {
  const VectorIcon = skill.icon ? SKILL_ICON_MAP[skill.icon] || FiCode : null;
  const toneCls = TONE_STYLES[tone]?.tile || TONE_STYLES.indigo.tile;
  const frameCls =
    size === "lg" ? "w-10 h-10 rounded-xl" : "w-8 h-8 rounded-lg";
  const imgCls = size === "lg" ? "w-6 h-6" : "w-5 h-5";
  const iconSize = size === "lg" ? 18 : 15;

  if (skill.logo) {
    return (
      <div
        className={`${frameCls} shrink-0 flex items-center justify-center bg-white/[0.06] border border-white/10`}
      >
        <img
          src={skill.logo}
          alt=""
          aria-hidden="true"
          className={`${imgCls} object-contain`}
        />
      </div>
    );
  }

  return (
    <div
      className={`${frameCls} shrink-0 flex items-center justify-center border ${toneCls}`}
    >
      {VectorIcon && <VectorIcon size={iconSize} aria-hidden="true" />}
    </div>
  );
}

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selected, setSelected] = useState(null);

  const totalSkills = useMemo(
    () => SkillsInfo.reduce((sum, cat) => sum + cat.skills.length, 0),
    []
  );

  const visibleCategories = useMemo(() => {
    if (activeCategory === "all") return SkillsInfo;
    return SkillsInfo.filter((cat) => cat.title === activeCategory);
  }, [activeCategory]);

  const matchingProjects = useMemo(() => {
    if (!selected) return [];
    return getMatchingProjects(selected.skill.name);
  }, [selected]);

  const handleSelectCategory = (title) => {
    setActiveCategory(title);
    if (
      title !== "all" &&
      selected &&
      selected.categoryTitle !== title
    ) {
      setSelected(null);
    }
  };

  const handleSelectSkill = (skill, categoryTitle) => {
    setSelected((prev) =>
      prev?.skill.name === skill.name && prev?.categoryTitle === categoryTitle
        ? null
        : { skill, categoryTitle }
    );
  };

  const selectedMeta = selected
    ? CATEGORY_META[selected.categoryTitle] || { icon: FiCpu, tone: "indigo" }
    : null;

  let tileOrder = 0;

  return (
    <section id="skills" className="relative p-5 sm:p-7">
      <SectionHeader
        align="left"
        eyebrow="System Settings"
        title="Technical"
        accent="Skills"
        subtitle={`Inspect ${totalSkills} skills across ${SkillsInfo.length} categories. Select any tile to view matching portfolio projects.`}
        tone="indigo"
      />

      <Card className="overflow-hidden">
        <div className="flex flex-col md:flex-row">
          {/* Mobile horizontal category pills */}
          <div
            className="md:hidden flex items-center gap-2 overflow-x-auto px-3.5 py-3 border-b border-white/10 bg-white/[0.02]"
            role="tablist"
            aria-label="Skill categories"
          >
            <button
              type="button"
              onClick={() => handleSelectCategory("all")}
              aria-pressed={activeCategory === "all"}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 ${
                activeCategory === "all"
                  ? "bg-indigo-500/20 border-indigo-400/50 text-white"
                  : "bg-white/[0.04] border-white/10 text-slate-300 hover:border-white/25 hover:text-white"
              }`}
            >
              <FiGrid size={13} aria-hidden="true" />
              <span>All ({totalSkills})</span>
            </button>

            {SkillsInfo.map((category) => {
              const meta = CATEGORY_META[category.title] || {
                icon: FiCpu,
                tone: "indigo",
              };
              const CatIcon = meta.icon;
              const isActive = activeCategory === category.title;

              return (
                <button
                  key={category.title}
                  type="button"
                  onClick={() => handleSelectCategory(category.title)}
                  aria-pressed={isActive}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 ${
                    isActive
                      ? "bg-indigo-500/20 border-indigo-400/50 text-white"
                      : "bg-white/[0.04] border-white/10 text-slate-300 hover:border-white/25 hover:text-white"
                  }`}
                >
                  <CatIcon size={13} aria-hidden="true" />
                  <span>{category.title}</span>
                  <span className="text-[10px] text-slate-400">
                    ({category.skills.length})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Desktop macOS System Settings sidebar */}
          <aside
            className="hidden md:flex md:flex-col md:w-60 lg:w-64 shrink-0 border-r border-white/10 bg-[#0b1022]/65 p-3 gap-1"
            aria-label="Skill categories"
          >
            <p className="px-2.5 pt-1 pb-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
              Categories
            </p>

            <button
              type="button"
              onClick={() => handleSelectCategory("all")}
              aria-pressed={activeCategory === "all"}
              className={`w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-xl text-left border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 ${
                activeCategory === "all"
                  ? "bg-indigo-500/20 border-indigo-400/45 text-white shadow-sm"
                  : "border-transparent text-slate-300 hover:bg-white/[0.05] hover:text-white"
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <IconTile
                  size="sm"
                  tone="indigo"
                  icon={<FiGrid size={14} aria-hidden="true" />}
                />
                <span className="text-xs font-semibold truncate">
                  All Categories
                </span>
              </span>
              <span className="text-[11px] font-semibold px-1.5 py-0.5 rounded-md bg-white/[0.07] text-slate-300">
                {totalSkills}
              </span>
            </button>

            <div className="my-1.5 border-t border-white/10" />

            <div className="flex flex-col gap-1">
              {SkillsInfo.map((category) => {
                const meta = CATEGORY_META[category.title] || {
                  icon: FiCpu,
                  tone: "indigo",
                };
                const CatIcon = meta.icon;
                const isActive = activeCategory === category.title;

                return (
                  <button
                    key={category.title}
                    type="button"
                    onClick={() => handleSelectCategory(category.title)}
                    aria-pressed={isActive}
                    className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-left border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 ${
                      isActive
                        ? "bg-indigo-500/20 border-indigo-400/45 text-white shadow-sm"
                        : "border-transparent text-slate-300 hover:bg-white/[0.05] hover:text-white"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <IconTile
                        size="sm"
                        tone={meta.tone}
                        icon={<CatIcon size={14} aria-hidden="true" />}
                      />
                      <span className="text-xs font-semibold truncate">
                        {category.title}
                      </span>
                    </span>
                    <span className="text-[11px] font-semibold px-1.5 py-0.5 rounded-md bg-white/[0.06] text-slate-400 shrink-0">
                      {category.skills.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right pane: Grouped skill icon tiles + sticky inspector bar */}
          <div className="flex-1 min-w-0 p-4 sm:p-5 flex flex-col gap-6">
            {visibleCategories.map((category) => {
              const meta = CATEGORY_META[category.title] || {
                icon: FiCpu,
                tone: "indigo",
              };
              const CatIcon = meta.icon;

              return (
                <div key={category.title} className="space-y-3">
                  <div className="flex items-center justify-between gap-3 pb-2 border-b border-white/[0.08]">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <IconTile
                        size="sm"
                        tone={meta.tone}
                        icon={<CatIcon size={15} aria-hidden="true" />}
                      />
                      <h3 className="text-sm font-bold text-white tracking-tight truncate">
                        {category.title}
                      </h3>
                    </div>
                    <span className="text-[11px] font-medium text-slate-400 shrink-0">
                      {category.skills.length}{" "}
                      {category.skills.length === 1 ? "skill" : "skills"}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
                    {category.skills.map((skill) => {
                      const delay = Math.min(tileOrder * 0.015, 0.3);
                      tileOrder += 1;
                      const isSelected =
                        selected?.skill.name === skill.name &&
                        selected?.categoryTitle === category.title;

                      return (
                        <motion.button
                          key={`${category.title}-${skill.name}`}
                          type="button"
                          onClick={() =>
                            handleSelectSkill(skill, category.title)
                          }
                          aria-pressed={isSelected}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            ...MOTION.reveal,
                            delay,
                          }}
                          className={`group relative flex items-center gap-2.5 p-2.5 rounded-xl text-left border transition-all duration-200
                            hover:-translate-y-0.5 focus-visible:-translate-y-0.5
                            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300
                            ${
                              isSelected
                                ? "bg-indigo-500/18 border-indigo-400/65 ring-1 ring-indigo-400/30 shadow-[0_8px_20px_rgba(79,70,229,0.18)]"
                                : "bg-white/[0.035] border-white/10 hover:bg-white/[0.07] hover:border-indigo-400/45 focus-visible:border-indigo-400/60"
                            }`}
                        >
                          {renderSkillGraphic(skill, meta.tone)}
                          <span className="text-xs font-semibold text-slate-100 group-hover:text-white leading-snug line-clamp-2 min-w-0 flex-1">
                            {skill.name}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {/* macOS Inspector Drawer */}
            <AnimatePresence mode="wait">
              {selected && (
                <motion.div
                  key={`${selected.categoryTitle}-${selected.skill.name}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={MOTION.control}
                  aria-live="polite"
                  className="sticky bottom-2 z-10 rounded-xl bg-[#0c1228]/95 backdrop-blur-md border border-indigo-400/40 shadow-[0_14px_34px_rgba(3,6,18,0.75)] p-3.5 sm:p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      {renderSkillGraphic(
                        selected.skill,
                        selectedMeta?.tone || "indigo",
                        "lg"
                      )}
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="text-sm font-bold text-white truncate">
                            {selected.skill.name}
                          </h4>
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                              TONE_STYLES[selectedMeta?.tone || "indigo"].badge
                            }`}
                          >
                            {selected.categoryTitle}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {matchingProjects.length > 0
                            ? `Referenced in ${matchingProjects.length} portfolio ${
                                matchingProjects.length === 1
                                  ? "project"
                                  : "projects"
                              }`
                            : "Core tool / fundamental"}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelected(null)}
                      aria-label="Close skill details"
                      className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 border border-transparent hover:border-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
                    >
                      <FiX size={15} aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-3 pt-3 border-t border-white/10">
                    {matchingProjects.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {matchingProjects.map((project) => (
                          <a
                            key={project.id}
                            href={`#work/${getProjectSlug(project)}`}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white/[0.06] border border-white/12 text-slate-100 hover:text-white hover:border-indigo-400/55 hover:bg-indigo-500/15 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
                          >
                            <span>{project.title}</span>
                            <FiArrowUpRight
                              size={12}
                              className="text-indigo-300"
                              aria-hidden="true"
                            />
                          </a>
                        ))}
                      </div>
                    ) : (
                      <p className="flex items-start gap-2 text-xs text-slate-300/90 leading-relaxed">
                        <FiInfo
                          size={14}
                          className="text-indigo-300 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>
                          {getFallbackNote(
                            selected.categoryTitle,
                            selected.skill.name
                          )}
                        </span>
                      </p>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Card>
    </section>
  );
};

export default Skills;
