/* eslint-disable react/prop-types */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiArrowLeft,
  FiArrowRight,
  FiCompass,
  FiExternalLink,
  FiFolder,
  FiGithub,
  FiSearch,
  FiX,
} from "react-icons/fi";
import { creations, projects } from "../../constants";
import soundManager, { SOUND_EVENTS } from "../../audio/SoundManager";
import { getProjectSlug } from "../Desktop/desktopConfig";
import Button from "../ui/Button";
import SectionHeader from "../ui/SectionHeader";
import { MOTION, TONE_STYLES } from "../ui/tokens";
import Example from "./Example";

const CATEGORY_FILTERS = [
  {
    id: "all",
    label: "All",
    matches: () => true,
  },
  {
    id: "nextjs",
    label: "Next.js",
    matches: (project) =>
      project.tags.some((tag) => tag.trim().toLowerCase() === "next.js"),
  },
  {
    id: "react",
    label: "React",
    matches: (project) =>
      project.tags.some((tag) => tag.trim().toLowerCase().includes("react")),
  },
  {
    id: "nodejs",
    label: "Node.js",
    matches: (project) =>
      project.tags.some((tag) => tag.trim().toLowerCase() === "node.js"),
  },
  {
    id: "mongodb",
    label: "MongoDB",
    matches: (project) =>
      project.tags.some((tag) => tag.trim().toLowerCase() === "mongodb"),
  },
  {
    id: "ai-ml",
    label: "AI & ML",
    matches: (project) => {
      const haystack = `${project.title} ${project.description} ${project.tags.join(
        " "
      )}`.toLowerCase();
      return /\b(ai|ai-powered|machine learning|natural language processing)\b/i.test(
        haystack
      );
    },
  },
];

const ProjectCard = ({ project, index, onOpen }) => {
  const cleanTags = useMemo(
    () => project.tags.map((tag) => tag.trim()).filter(Boolean),
    [project.tags]
  );

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        ...MOTION.reveal,
        delay: Math.min(index * 0.035, 0.2),
      }}
      whileHover={{
        y: -3,
        transition: { duration: 0.15, ease: MOTION.ease },
      }}
      whileTap={{
        scale: 0.985,
        transition: { duration: 0.15, ease: MOTION.ease },
      }}
      onClick={() => {
        soundManager.play(SOUND_EVENTS.BUTTON_CLICK);
        onOpen(project);
      }}
      aria-label={`View details for ${project.title}`}
      className="group relative text-left rounded-2xl overflow-hidden cursor-pointer flex flex-col h-full
        mac-card-surface mac-card-interactive border
        transition-all duration-150 hover:brightness-105 hover:border-indigo-400/45
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:-translate-y-0.5"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-150"
      />
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/25 shrink-0">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] group-focus-visible:scale-[1.04]"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.48) 0%, rgba(0,0,0,0.12) 48%, transparent 100%)",
          }}
        />
      </div>

      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        <h3 className="text-base sm:text-lg font-bold text-[var(--mac-text-primary)] mb-1.5 tracking-tight group-hover:text-[var(--mac-accent-coral)] group-focus-visible:text-[var(--mac-accent-coral)] transition-colors">
          {project.title}
        </h3>

        <p className="text-xs sm:text-sm text-[var(--mac-text-secondary)] leading-relaxed mb-3.5 line-clamp-2">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {cleanTags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full border"
              style={TONE_STYLES.indigo}
            >
              {tag}
            </span>
          ))}
          {cleanTags.length > 4 && (
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[var(--mac-surface-subtle)] border border-[var(--mac-card-border)] text-[var(--mac-text-muted)]">
              +{cleanTags.length - 4}
            </span>
          )}
        </div>

        <div className="mt-auto pt-3 border-t border-[var(--mac-card-border)] flex items-center justify-between text-xs">
          <span className="text-[var(--mac-text-muted)] font-medium">
            {cleanTags.length} technologies
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-[var(--mac-accent-indigo)] group-hover:text-[var(--mac-accent-coral)] group-focus-visible:text-[var(--mac-accent-coral)] transition-colors">
            Details
            <FiArrowRight
              size={13}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </div>
    </motion.button>
  );
};

const ProjectDetailView = ({ project, onBack }) => {
  const cleanTags = useMemo(
    () => project.tags.map((tag) => tag.trim()).filter(Boolean),
    [project.tags]
  );

  return (
    <motion.div
      key={`detail-${project.id}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={MOTION.reveal}
      className="w-full"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <Button variant="secondary" size="sm" onClick={onBack}>
          <FiArrowLeft size={14} />
          <span>Back to Projects</span>
        </Button>

        <div className="hidden sm:flex items-center gap-2 text-xs text-[var(--mac-text-muted)] font-medium">
          <span>Finder</span>
          <span className="opacity-50">/</span>
          <span>Projects</span>
          <span className="opacity-50">/</span>
          <span className="text-[var(--mac-text-primary)] truncate max-w-[220px]">
            {project.title}
          </span>
        </div>
      </div>

      <div className="rounded-2xl overflow-hidden bg-[var(--mac-card-bg)] border border-[var(--mac-card-border)] shadow-[var(--mac-shadow-window)]">
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-black/25">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(0,0,0,0.52) 0%, rgba(0,0,0,0.12) 45%, transparent 100%)",
            }}
          />
        </div>

        <div className="p-5 sm:p-7 lg:p-8">
          <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
            <span
              className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-[0.14em] uppercase border"
              style={TONE_STYLES.indigo}
            >
              Project #{String(project.id + 1).padStart(2, "0")}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--mac-text-primary)] tracking-tight mb-3">
            {project.title}
          </h2>

          <p className="text-sm sm:text-[15px] text-[var(--mac-text-secondary)] leading-relaxed mb-6">
            {project.description}
          </p>

          <div className="mb-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--mac-text-muted)] mb-2.5">
              Technology Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {cleanTags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-semibold px-3 py-1 rounded-full border"
                  style={TONE_STYLES.indigo}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="h-px bg-[var(--mac-card-border)] mb-5" />

          <div className="flex flex-col sm:flex-row gap-3">
            {project.github && (
              <Button
                variant="secondary"
                size="md"
                href={project.github}
                target="_blank"
                className="flex-1"
              >
                <FiGithub size={16} />
                <span>View Code</span>
              </Button>
            )}
            {project.webapp && (
              <Button
                variant="coral"
                size="md"
                href={project.webapp}
                target="_blank"
                className="flex-1"
              >
                <FiExternalLink size={16} />
                <span>View Live</span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Work = ({ selectedProjectSlug, onSelectProjectSlug }) => {
  const [activeTab, setActiveTab] = useState("projects");
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [localSlug, setLocalSlug] = useState(null);
  const rootRef = useRef(null);

  const isControlled = selectedProjectSlug !== undefined;
  const activeSlug = isControlled ? selectedProjectSlug : localSlug;

  const handleSelectSlug = useCallback(
    (slug) => {
      if (!isControlled) {
        setLocalSlug(slug);
      }
      onSelectProjectSlug?.(slug);
    },
    [isControlled, onSelectProjectSlug]
  );

  const selectedProject = useMemo(() => {
    if (activeSlug == null || activeSlug === "") return null;
    const normalized = String(activeSlug).trim().toLowerCase();
    return (
      projects.find(
        (p) => getProjectSlug(p) === normalized || String(p.id) === normalized
      ) || null
    );
  }, [activeSlug]);

  // Escape closes project detail view before window-level Escape closes Finder
  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        handleSelectSlug(null);
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [selectedProject, handleSelectSlug]);

  // Scroll window content back to top when opening a project detail view
  useEffect(() => {
    if (selectedProject) {
      rootRef.current?.parentElement?.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [selectedProject]);

  const categoryCounts = useMemo(() => {
    const counts = {};
    CATEGORY_FILTERS.forEach((cat) => {
      counts[cat.id] = projects.filter(cat.matches).length;
    });
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    const category =
      CATEGORY_FILTERS.find((c) => c.id === activeCategory) ||
      CATEGORY_FILTERS[0];
    const query = searchQuery.trim().toLowerCase();

    return projects.filter((project) => {
      if (!category.matches(project)) return false;
      if (!query) return true;
      const searchable = `${project.title} ${project.description} ${project.tags.join(
        " "
      )}`.toLowerCase();
      return searchable.includes(query);
    });
  }, [activeCategory, searchQuery]);

  const hasActiveFilters = activeCategory !== "all" || searchQuery.trim() !== "";

  const resetFilters = () => {
    setActiveCategory("all");
    setSearchQuery("");
  };

  const handleSwitchTab = (tab) => {
    if (tab !== activeTab || selectedProject) {
      soundManager.play(SOUND_EVENTS.TAB_SWITCH);
    }
    setActiveTab(tab);
    if (selectedProject) {
      handleSelectSlug(null);
    }
  };

  return (
    <section
      id="work"
      ref={rootRef}
      className="relative p-5 sm:p-7 lg:p-9 min-h-full"
    >
      {/* Top macOS Finder Toolbar */}
      <div className="mb-6 rounded-2xl bg-[var(--mac-sidebar-bg)] border border-[var(--mac-card-border)] p-3 sm:p-3.5 shadow-[var(--mac-shadow-card)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Segmented View Switch */}
          <div
            role="tablist"
            aria-label="Finder gallery views"
            className="inline-flex items-center p-1 rounded-xl bg-[var(--mac-surface-subtle)] border border-[var(--mac-card-border)] self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "projects" && !selectedProject}
              onClick={() => handleSwitchTab("projects")}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 active:scale-[0.985] cursor-pointer
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400
                ${
                  activeTab === "projects" || selectedProject
                    ? "bg-gradient-to-r from-[#6366F1] to-[#7C3AED] text-white shadow-[0_4px_14px_rgba(99,102,241,0.35)]"
                    : "text-[var(--mac-text-secondary)] hover:text-[var(--mac-text-primary)] hover:bg-[var(--mac-surface-hover)]"
                }`}
            >
              <FiFolder size={13} />
              <span>Projects ({projects.length})</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "journey" && !selectedProject}
              onClick={() => handleSwitchTab("journey")}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 active:scale-[0.985] cursor-pointer
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400
                ${
                  activeTab === "journey" && !selectedProject
                    ? "bg-gradient-to-r from-[#FF7E6B] to-[#E11D48] text-white shadow-[0_4px_14px_rgba(244,63,94,0.32)]"
                    : "text-[var(--mac-text-secondary)] hover:text-[var(--mac-text-primary)] hover:bg-[var(--mac-surface-hover)]"
                }`}
            >
              <FiCompass size={13} />
              <span>Tech Journey ({creations.length})</span>
            </button>
          </div>

          {/* Finder Search Field (Projects Gallery view) */}
          {!selectedProject && activeTab === "projects" && (
            <div className="relative w-full sm:w-64">
              <FiSearch
                size={14}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--mac-text-muted)]"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects or tech..."
                aria-label="Search projects"
                className="w-full pl-8 pr-8 py-1.5 rounded-xl text-xs text-[var(--mac-text-primary)] placeholder:text-[var(--mac-text-muted)]
                  bg-[var(--mac-input-bg)] border border-[var(--mac-input-border)]
                  focus:outline-none focus:border-indigo-400/60 focus:ring-2 focus:ring-indigo-400/25 transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    soundManager.play(SOUND_EVENTS.BUTTON_CLICK);
                    setSearchQuery("");
                  }}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-md text-[var(--mac-text-muted)] hover:text-[var(--mac-text-primary)] transition-all duration-150 active:scale-95 cursor-pointer"
                >
                  <FiX size={13} />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Category Filter Chips (Projects Gallery view) */}
        {!selectedProject && activeTab === "projects" && (
          <div className="mt-3 pt-3 border-t border-[var(--mac-card-border)] flex flex-wrap items-center gap-1.5">
            {CATEGORY_FILTERS.map((cat) => {
              const isActive = activeCategory === cat.id;
              const count = categoryCounts[cat.id] ?? 0;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    soundManager.play(SOUND_EVENTS.BUTTON_CLICK);
                    setActiveCategory(cat.id);
                  }}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition-all duration-150 active:scale-[0.985] cursor-pointer
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400
                    ${
                      isActive
                        ? "bg-indigo-600 border-indigo-500 text-white shadow-[0_2px_10px_rgba(99,102,241,0.28)]"
                        : "bg-[var(--mac-surface-subtle)] border-[var(--mac-card-border)] text-[var(--mac-text-secondary)] hover:text-[var(--mac-text-primary)] hover:bg-[var(--mac-surface-hover)]"
                    }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-[var(--mac-surface-hover)] text-[var(--mac-text-muted)]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}

            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  soundManager.play(SOUND_EVENTS.BUTTON_CLICK);
                  resetFilters();
                }}
                style={TONE_STYLES.coral}
                className="ml-auto inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border hover:opacity-85 transition-all duration-150 active:scale-[0.985] cursor-pointer"
              >
                <FiX size={12} />
                <span>Reset</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Main Finder Content */}
      <AnimatePresence mode="wait">
        {selectedProject ? (
          <ProjectDetailView
            key={`detail-${selectedProject.id}`}
            project={selectedProject}
            onBack={() => handleSelectSlug(null)}
          />
        ) : activeTab === "journey" ? (
          <motion.div
            key="tech-journey-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={MOTION.reveal}
          >
            <Example />
          </motion.div>
        ) : (
          <motion.div
            key="projects-gallery-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={MOTION.reveal}
          >
            <SectionHeader
              eyebrow="Finder Gallery"
              title="Featured"
              accent="Projects"
              subtitle="A curated collection of full-stack applications and AI platforms built with modern web technologies."
              tone="indigo"
            />

            {filteredProjects.length > 0 ? (
              <div className="grid gap-4 sm:gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={index}
                    onOpen={(item) => handleSelectSlug(getProjectSlug(item))}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl bg-[var(--mac-card-bg)] border border-[var(--mac-card-border)] shadow-[var(--mac-shadow-card)] p-8 sm:p-12 text-center max-w-md mx-auto my-6">
                <div
                  className="w-12 h-12 rounded-2xl mx-auto mb-4 flex items-center justify-center border"
                  style={TONE_STYLES.indigo}
                >
                  <FiFolder size={22} />
                </div>
                <h3 className="text-lg font-bold text-[var(--mac-text-primary)] mb-1.5">
                  No matching projects
                </h3>
                <p className="text-xs sm:text-sm text-[var(--mac-text-secondary)] leading-relaxed mb-5">
                  No projects match the current filter criteria. Reset the
                  filters to view all {projects.length} projects.
                </p>
                <Button variant="primary" size="sm" onClick={resetFilters}>
                  Reset Filters
                </Button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Work;
