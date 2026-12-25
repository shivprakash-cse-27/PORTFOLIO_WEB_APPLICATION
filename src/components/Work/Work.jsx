import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "../../constants";
import Example from "./Example";
import { FiGithub, FiExternalLink, FiX } from "react-icons/fi";

const ProjectCard = ({ project, index, onOpen }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, delay: Math.min(index * 0.04, 0.24), ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      onClick={() => onOpen(project)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative text-left rounded-2xl overflow-hidden cursor-pointer
        bg-white/[0.04] border border-white/10 hover:border-[#60A5FA]/50
        transition-all duration-200 flex flex-col
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8577]"
    >
      <div className="relative overflow-hidden h-[170px] w-full shrink-0">
        <img
          src={project.image}
          alt={project.title}
          className={`w-full h-full object-cover transition-transform duration-300 ${
            hovered ? "scale-105" : "scale-100"
          }`}
        />
        <div
          className="absolute inset-0 transition-opacity duration-200"
          style={{
            background:
              "linear-gradient(to top, rgba(9,13,28,0.88) 0%, rgba(9,13,28,0.2) 60%, transparent 100%)",
            opacity: hovered ? 0.95 : 0.7,
          }}
        />
        <div
          className={`absolute bottom-3 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full text-[11px] font-semibold text-white whitespace-nowrap
            bg-[#0f172a]/85 border border-white/20 backdrop-blur-md transition-all duration-200
            ${hovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}
        >
          View Details →
        </div>
      </div>

      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        <h3 className="text-base sm:text-lg font-bold text-white mb-1.5 group-hover:text-[#FF8577] transition-colors">
          {project.title}
        </h3>
        <p
          className="text-xs sm:text-sm text-slate-300/90 leading-relaxed mb-3.5 flex-1"
          style={{
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 4).map((tag, i) => (
            <span
              key={i}
              className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-sky-200"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 4 && (
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full border border-white/10 text-slate-400">
              +{project.tags.length - 4}
            </span>
          )}
        </div>
      </div>
    </motion.button>
  );
};

const Work = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [selectedProject]);

  const modal = createPortal(
    <AnimatePresence>
      {selectedProject && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
        >
          <motion.div
            key="project-modal-content"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[700px] max-h-[88vh] overflow-y-auto rounded-2xl custom-window-scroll
              bg-[#0b1022]/95 border border-white/18 shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
          >
            <div className="relative">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-56 sm:h-64 object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(11,16,34,0.92) 0%, transparent 55%)",
                }}
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full flex items-center justify-center text-white
                  bg-black/55 border border-white/20 backdrop-blur-md hover:bg-black/75 transition-all cursor-pointer
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8577]"
              >
                <FiX size={18} />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
                {selectedProject.title}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-5">
                {selectedProject.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {selectedProject.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="text-xs font-semibold px-3 py-1 rounded-full bg-white/[0.06] border border-white/12 text-sky-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="h-px bg-white/10 mb-5" />

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 rounded-xl text-sm font-semibold text-white text-center flex items-center justify-center gap-2
                    bg-white/[0.07] hover:bg-white/[0.12] border border-white/15 transition-all duration-200
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8577]"
                >
                  <FiGithub size={16} /> View Code
                </a>
                <a
                  href={selectedProject.webapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 rounded-xl text-sm font-semibold text-white text-center flex items-center justify-center gap-2
                    bg-gradient-to-r from-[#FF6B7A] to-[#E11D48] hover:brightness-110
                    shadow-[0_6px_20px_rgba(244,63,94,0.35)] transition-all duration-200
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                >
                  <FiExternalLink size={16} /> View Live
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );

  return (
    <section id="work" className="relative p-6 sm:p-8 lg:p-10">
      <div className="text-center mb-8">
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] font-bold tracking-[0.2em] uppercase text-sky-300 bg-sky-500/15 border border-sky-400/30 mb-3">
          My Work
        </span>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
          Featured{" "}
          <span className="bg-gradient-to-r from-[#60A5FA] via-[#A78BFA] to-[#FF8577] bg-clip-text text-transparent">
            Projects
          </span>
        </h2>
        <p className="text-slate-400 text-sm max-w-lg mx-auto leading-relaxed">
          A curated collection of projects reflecting my passion for building thoughtful, high-quality digital experiences.
        </p>
      </div>

      <div className="grid gap-4 sm:gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={i}
            onOpen={setSelectedProject}
          />
        ))}
      </div>

      <div className="mt-14 pt-10 border-t border-white/10">
        <Example />
      </div>

      {modal}
    </section>
  );
};

export default Work;
