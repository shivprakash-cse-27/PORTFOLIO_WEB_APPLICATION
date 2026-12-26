import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import soundManager, { SOUND_EVENTS } from "../../audio/SoundManager";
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
  const toneStyle = TONE_STYLES[tone] || TONE_STYLES.indigo;
  const frameCls =
    size === "lg" ? "w-10 h-10 rounded-xl" : "w-8 h-8 rounded-lg";
  const imgCls = size === "lg" ? "w-6 h-6" : "w-5 h-5";
  const iconSize = size === "lg" ? 18 : 15;

  if (skill.logo) {
    return (
      <div
        className={`${frameCls} shrink-0 flex items-center justify-center bg-[var(--mac-surface-subtle)] border border-[var(--mac-card-border)]`}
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
      className={`${frameCls} shrink-0 flex items-center justify-center border`}
      style={toneStyle}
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
    if (title !== activeCategory) {
      soundManager.play(SOUND_EVENTS.TAB_SWITCH);
    }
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
    soundManager.play(SOUND_EVENTS.BUTTON_CLICK);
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
            className="md:hidden flex items-center gap-2 overflow-x-auto px-3.5 py-3 border-b border-[var(--mac-card-border)] bg-[var(--mac-sidebar-bg)]"
            role="tablist"
            aria-label="Skill categories"
          >
            <button
              type="button"
              onClick={() => handleSelectCategory("all")}
              aria-pressed={activeCategory === "all"}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:brightness-110 active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                activeCategory === "all"
                  ? "bg-indigo-600 border-indigo-500 text-white shadow-sm"
                  : "bg-[var(--mac-surface-subtle)] border-[var(--mac-card-border)] text-[var(--mac-text-secondary)] hover:bg-[var(--mac-surface-hover)] hover:text-[var(--mac-text-primary)]"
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
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:brightness-110 active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                    isActive
                      ? "bg-indigo-600 border-indigo-500 text-white shadow-sm"
                      : "bg-[var(--mac-surface-subtle)] border-[var(--mac-card-border)] text-[var(--mac-text-secondary)] hover:bg-[var(--mac-surface-hover)] hover:text-[var(--mac-text-primary)]"
                  }`}
                >
                  <CatIcon size={13} aria-hidden="true" />
                  <span>{category.title}</span>
                  <span
                    className={`text-[10px] ${
                      isActive ? "text-indigo-100" : "text-[var(--mac-text-muted)]"
                    }`}
                  >
                    ({category.skills.length})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Desktop macOS System Settings sidebar */}
          <aside
            className="hidden md:flex md:flex-col md:w-60 lg:w-64 shrink-0 border-r border-[var(--mac-card-border)] bg-[var(--mac-sidebar-bg)] p-3 gap-1"
            aria-label="Skill categories"
          >
            <p className="px-2.5 pt-1 pb-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--mac-text-muted)]">
              Categories
            </p>

            <button
              type="button"
              onClick={() => handleSelectCategory("all")}
              aria-pressed={activeCategory === "all"}
              className={`w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-xl text-left border transition-all duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:brightness-110 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                activeCategory === "all"
                  ? "bg-[var(--mac-accent-indigo-bg)] border-[var(--mac-accent-indigo-border)] text-[var(--mac-text-primary)] shadow-sm"
                  : "border-transparent text-[var(--mac-text-secondary)] hover:bg-[var(--mac-surface-hover)] hover:text-[var(--mac-text-primary)]"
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
              <span className="text-[11px] font-semibold px-1.5 py-0.5 rounded-md bg-[var(--mac-surface-subtle)] text-[var(--mac-text-secondary)]">
                {totalSkills}
              </span>
            </button>

            <div className="my-1.5 border-t border-[var(--mac-card-border)]" />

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
                    className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-left border transition-all duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:brightness-110 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                      isActive
                        ? "bg-[var(--mac-accent-indigo-bg)] border-[var(--mac-accent-indigo-border)] text-[var(--mac-text-primary)] shadow-sm"
                        : "border-transparent text-[var(--mac-text-secondary)] hover:bg-[var(--mac-surface-hover)] hover:text-[var(--mac-text-primary)]"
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
                    <span className="text-[11px] font-semibold px-1.5 py-0.5 rounded-md bg-[var(--mac-surface-subtle)] text-[var(--mac-text-muted)] shrink-0">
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
                  <div className="flex items-center justify-between gap-3 pb-2 border-b border-[var(--mac-card-border)]">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <IconTile
                        size="sm"
                        tone={meta.tone}
                        icon={<CatIcon size={15} aria-hidden="true" />}
                      />
                      <h3 className="text-sm font-bold text-[var(--mac-text-primary)] tracking-tight truncate">
                        {category.title}
                      </h3>
                    </div>
                    <span className="text-[11px] font-medium text-[var(--mac-text-muted)] shrink-0">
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
                          className={`group relative flex items-center gap-2.5 p-2.5 rounded-xl text-left border transition-all duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]
                            hover:-translate-y-0.5 hover:brightness-110 active:scale-[0.965] active:translate-y-0 focus-visible:-translate-y-0.5
                            motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100
                            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400
                            ${
                              isSelected
                                ? "bg-[var(--mac-accent-indigo-bg)] border-[var(--mac-accent-indigo-border)] ring-1 ring-indigo-400/30 shadow-[var(--mac-shadow-card)]"
                                : "bg-[var(--mac-surface-subtle)] border-[var(--mac-card-border)] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] hover:bg-[var(--mac-surface-hover)] hover:border-[var(--mac-accent-indigo-border)] hover:shadow-[0_6px_16px_rgba(0,0,0,0.14),inset_0_1px_0_rgba(255,255,255,0.24)] focus-visible:border-[var(--mac-accent-indigo-border)]"
                            }`}
                        >
                          {renderSkillGraphic(skill, meta.tone)}
                          <span className="text-xs font-semibold text-[var(--mac-text-primary)] leading-snug line-clamp-2 min-w-0 flex-1">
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
                  className="sticky bottom-2 z-10 rounded-xl bg-[var(--mac-inspector-bg)] mac-glass-chrome border border-[var(--mac-accent-indigo-border)] shadow-[var(--mac-shadow-window)] p-3.5 sm:p-4"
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
                          <h4 className="text-sm font-bold text-[var(--mac-text-primary)] truncate">
                            {selected.skill.name}
                          </h4>
                          <span
                            className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border"
                            style={
                              TONE_STYLES[selectedMeta?.tone || "indigo"] ||
                              TONE_STYLES.indigo
                            }
                          >
                            {selected.categoryTitle}
                          </span>
                        </div>
                        <p className="text-xs text-[var(--mac-text-muted)] mt-0.5">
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
                      onClick={() => {
                        soundManager.play(SOUND_EVENTS.BUTTON_CLICK);
                        setSelected(null);
                      }}
                      aria-label="Close skill details"
                      className="p-1.5 rounded-lg text-[var(--mac-text-muted)] hover:text-[var(--mac-text-primary)] hover:bg-[var(--mac-surface-hover)] hover:brightness-110 hover:-translate-y-[1px] active:scale-[0.95] active:translate-y-0 border border-transparent hover:border-[var(--mac-card-border)] transition-all duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                    >
                      <FiX size={15} aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-3 pt-3 border-t border-[var(--mac-card-border)]">
                    {matchingProjects.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {matchingProjects.map((project) => (
                          <a
                            key={project.id}
                            href={`#work/${getProjectSlug(project)}`}
                            onClick={() =>
                              soundManager.play(SOUND_EVENTS.BUTTON_CLICK)
                            }
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[var(--mac-surface-subtle)] border border-[var(--mac-card-border)] text-[var(--mac-text-primary)] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] hover:border-[var(--mac-accent-indigo-border)] hover:bg-[var(--mac-accent-indigo-bg)] hover:brightness-110 hover:-translate-y-[1px] hover:shadow-[0_4px_12px_rgba(0,0,0,0.14),inset_0_1px_0_rgba(255,255,255,0.28)] active:scale-[0.965] active:translate-y-0 transition-all duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                          >
                            <span>{project.title}</span>
                            <FiArrowUpRight
                              size={12}
                              className="text-[var(--mac-accent-indigo)]"
                              aria-hidden="true"
                            />
                          </a>
                        ))}
                      </div>
                    ) : (
                      <p className="flex items-start gap-2 text-xs text-[var(--mac-text-secondary)] leading-relaxed">
                        <FiInfo
                          size={14}
                          className="text-[var(--mac-accent-indigo)] shrink-0 mt-0.5"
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
