import React, { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { projects } from "../../constants";
import Example from "./Example";
import { FiGithub, FiExternalLink, FiX } from "react-icons/fi";

/* ── Project Card ── */
const ProjectCard = ({ project, index, onOpen }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.55, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      onClick={() => onOpen(project)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative rounded-3xl overflow-hidden cursor-pointer
        bg-gradient-to-b from-[rgba(28,16,22,0.9)] to-[rgba(12,8,12,0.95)]
        transition-all duration-400"
      style={{
        border: hovered ? "1px solid rgba(255,0,51,0.5)" : "1px solid rgba(255,255,255,0.12)",
        borderTopColor: hovered ? "rgba(255,255,255,0.4)" : "rgba(255,255,255,0.28)",
        boxShadow: hovered
          ? "inset 0 1px 1.5px rgba(255,255,255,0.3), 0 0 40px rgba(255,0,51,0.25), 0 25px 60px rgba(0,0,0,0.9)"
          : "inset 0 1px 1px rgba(255,255,255,0.18), 0 20px 50px rgba(0,0,0,0.85)",
      }}
    >
      {/* Top glow bar */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#FF0033] to-transparent transition-opacity duration-300"
        style={{ opacity: hovered ? 1 : 0.3 }}
      />

      {/* Image */}
      <div className="relative overflow-hidden h-[200px]">
        <motion.img
          src={project.image}
          alt={project.title}
          animate={{ scale: hovered ? 1.07 : 1 }}
          transition={{ duration: 0.5 }}
          className="w-full h-full object-cover"
        />
        {/* Gradient overlay */}
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            background: "linear-gradient(to top, rgba(5,5,5,0.85) 0%, rgba(5,5,5,0.3) 60%, transparent 100%)",
            opacity: hovered ? 1 : 0.6,
          }}
        />
        {/* View details pill */}
        <motion.div
          initial={false}
          animate={hovered ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.25 }}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-xs font-bold text-white whitespace-nowrap
            bg-[#FF0033]/90 border border-white/30 shadow-[0_0_20px_rgba(255,0,51,0.6)] backdrop-blur-md"
        >
          View Details →
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-lg font-black text-white mb-2 group-hover:text-[#FF0033] transition-colors duration-300">
          {project.title}
        </h3>
        <p
          className="text-sm text-[#B8B8B8] leading-relaxed mb-4"
          style={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}
        >
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 4).map((tag, i) => (
            <span
              key={i}
              className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full
                bg-[#FF0033]/10 border border-[#FF0033]/25 text-[#FF0033]"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 4 && (
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full border border-white/15 text-[#8a8a8a]">
              +{project.tags.length - 4}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

/* ── Main Work Section ── */
const Work = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-60px" });

  useEffect(() => {
    document.body.style.overflow = selectedProject ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [selectedProject]);

  return (
    <section
      id="work"
      className="relative py-28 px-4 sm:px-8 xl:px-[120px] overflow-hidden"
      style={{ background: "linear-gradient(180deg, #050505 0%, #060108 50%, #050505 100%)" }}
    >
      {/* Background glows */}
      <div className="pointer-events-none absolute top-10 -left-16 w-80 h-80 rounded-full bg-[#FF0033]/5 blur-[150px]" />
      <div className="pointer-events-none absolute bottom-10 -right-16 w-72 h-72 rounded-full bg-[#8B0015]/10 blur-[120px]" />

      <div className="max-w-[1700px] mx-auto">
        {/* Section Title */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: -30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-[0.25em] uppercase text-[#FF0033] bg-[#FF0033]/10 border border-[#FF0033]/30 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF0033] shadow-[0_0_8px_#FF0033] animate-pulse" />
            My Work
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-4">
            Featured <span className="text-[#FF0033] drop-shadow-[0_0_20px_rgba(255,0,51,0.5)]">Projects</span>
          </h2>
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#FF0033]" />
            <div className="w-2 h-2 rounded-full bg-[#FF0033] shadow-[0_0_10px_#FF0033]" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#FF0033]" />
          </div>
          <p className="text-[#B8B8B8] text-base max-w-lg mx-auto leading-relaxed">
            A curated collection of projects reflecting my passion for building thoughtful, high-quality digital experiences.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} onOpen={setSelectedProject} />
          ))}
        </div>

        {/* Gallery Section */}
        <div className="mt-24">
          <Example />
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(12px)" }}
          >
            <motion.div
              key="modal-content"
              initial={{ opacity: 0, y: 32, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 32, scale: 0.95 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[720px] max-h-[90vh] overflow-y-auto rounded-3xl"
              style={{
                background: "linear-gradient(180deg, rgba(28,16,22,0.97) 0%, rgba(10,6,10,0.98) 100%)",
                border: "1px solid rgba(255,255,255,0.14)",
                borderTopColor: "rgba(255,255,255,0.3)",
                boxShadow: "inset 0 1px 1px rgba(255,255,255,0.2), 0 40px 120px rgba(0,0,0,0.9), 0 0 50px rgba(255,0,51,0.2)",
                scrollbarWidth: "none",
              }}
            >
              {/* Modal image */}
              <div className="relative">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full object-cover rounded-t-3xl"
                  style={{ height: "260px" }}
                />
                {/* Red top bar */}
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#FF0033] to-transparent rounded-t-3xl" />
                <div className="absolute inset-0 rounded-t-3xl" style={{ background: "linear-gradient(to top, rgba(10,6,10,0.8) 0%, transparent 50%)" }} />

                {/* Close button */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center text-white
                    bg-black/60 border border-white/20 backdrop-blur-md hover:border-[#FF0033]/60 hover:shadow-[0_0_15px_rgba(255,0,51,0.4)]
                    transition-all duration-200 cursor-pointer"
                >
                  <FiX size={18} />
                </motion.button>
              </div>

              {/* Modal body */}
              <div className="p-7 sm:p-9">
                <h3 className="text-2xl sm:text-3xl font-black text-white mb-3">{selectedProject.title}</h3>
                <p className="text-sm text-[#B8B8B8] leading-relaxed mb-6">{selectedProject.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-7">
                  {selectedProject.tags.map((tag, i) => (
                    <span key={i} className="text-xs font-semibold px-3 py-1 rounded-full bg-[#FF0033]/10 border border-[#FF0033]/25 text-[#FF0033]">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Divider */}
                <div className="h-px bg-white/10 mb-6" />

                {/* Buttons */}
                <div className="flex gap-4">
                  <motion.a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2 }}
                    className="flex-1 py-3.5 rounded-2xl text-sm font-bold text-white text-center flex items-center justify-center gap-2
                      bg-gradient-to-b from-[rgba(34,20,26,0.9)] to-[rgba(14,8,12,0.95)]
                      border border-white/14 border-t-white/28 hover:border-[#FF0033]/40
                      shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)] hover:shadow-[0_0_20px_rgba(255,0,51,0.2)]
                      transition-all duration-300"
                  >
                    <FiGithub size={16} /> View Code
                  </motion.a>
                  <motion.a
                    href={selectedProject.webapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2 }}
                    className="flex-1 py-3.5 rounded-2xl text-sm font-black text-white text-center flex items-center justify-center gap-2
                      bg-gradient-to-b from-[#FF2E4F] via-[#C8001C] to-[#9E0016]
                      border border-white/35 border-t-white/65
                      shadow-[inset_0_1px_2px_rgba(255,255,255,0.65),0_0_25px_rgba(255,0,51,0.7)]
                      hover:shadow-[inset_0_1px_2px_rgba(255,255,255,0.7),0_0_35px_rgba(255,0,51,0.9)]
                      transition-all duration-300"
                  >
                    <FiExternalLink size={16} /> View Live
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Work;
