import React, { useState, useEffect } from "react";
import { projects } from "../../constants";
import Example from "./Example";

const Work = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [selectedProject]);

  const handleOpenModal = (project) => setSelectedProject(project);
  const handleCloseModal = () => setSelectedProject(null);

  return (
    <section
      id="work"
      className="py-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans relative overflow-hidden"
    >
      {/* Decorative background blobs */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          left: "-5%",
          width: "340px",
          height: "340px",
          borderRadius: "50%",
          background: "var(--color-primary)",
          opacity: 0.04,
          filter: "blur(80px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "15%",
          right: "-5%",
          width: "280px",
          height: "280px",
          borderRadius: "50%",
          background: "var(--color-primary)",
          opacity: 0.06,
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />

      {/* Section Title */}
      <div
        className="text-center mb-20"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 0.7s ease, transform 0.7s ease",
        }}
      >
        <p
          className="text-sm font-semibold tracking-[0.25em] uppercase mb-3"
          style={{ color: "var(--color-primary)" }}
        >
          My Work
        </p>
        <h2
          className="text-5xl font-bold tracking-tight"
          style={{ color: "var(--color-text-primary)" }}
        >
          Featured Projects
        </h2>
        <div
          className="mx-auto mt-5"
          style={{
            width: "48px",
            height: "3px",
            borderRadius: "99px",
            background: "linear-gradient(to right, var(--gradient-hero-from), var(--gradient-hero-to))",
          }}
        />
        <p
          className="mt-5 text-base max-w-xl mx-auto leading-relaxed"
          style={{ color: "var(--color-text-muted)" }}
        >
          A curated collection of projects that reflect my passion for building
          thoughtful, high-quality digital experiences.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <div
            key={project.id}
            onClick={() => handleOpenModal(project)}
            onMouseEnter={() => setHoveredId(project.id)}
            onMouseLeave={() => setHoveredId(null)}
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(32px)",
              transition: `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s, box-shadow 0.3s ease`,
              cursor: "pointer",
              borderRadius: "20px",
              overflow: "hidden",
              background: "var(--color-surface)",
              border: hoveredId === project.id
                ? "1px solid var(--color-primary)"
                : "1px solid var(--color-border)",
              boxShadow: hoveredId === project.id
                ? "0 20px 60px rgba(0,0,0,0.15), 0 0 0 1px var(--color-primary)"
                : "0 4px 24px rgba(0,0,0,0.07)",
            }}
          >
            {/* Image with overlay */}
            <div style={{ position: "relative", overflow: "hidden" }}>
              <img
                src={project.image}
                alt={project.title}
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "cover",
                  display: "block",
                  transform: hoveredId === project.id ? "scale(1.04)" : "scale(1)",
                  transition: "transform 0.5s ease",
                }}
              />
              {/* Gradient overlay */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 60%)",
                  opacity: hoveredId === project.id ? 1 : 0,
                  transition: "opacity 0.3s ease",
                }}
              />
              {/* View details hint */}
              <div
                style={{
                  position: "absolute",
                  bottom: "12px",
                  left: "50%",
                  transform: hoveredId === project.id
                    ? "translateX(-50%) translateY(0)"
                    : "translateX(-50%) translateY(12px)",
                  opacity: hoveredId === project.id ? 1 : 0,
                  transition: "all 0.3s ease",
                  background: "rgba(255,255,255,0.15)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255,255,255,0.3)",
                  borderRadius: "99px",
                  padding: "6px 16px",
                  color: "#fff",
                  fontSize: "12px",
                  fontWeight: 600,
                  letterSpacing: "0.05em",
                  whiteSpace: "nowrap",
                }}
              >
                View Details →
              </div>
            </div>

            {/* Content */}
            <div style={{ padding: "20px 24px 24px" }}>
              <h3
                className="text-xl font-bold mb-2"
                style={{ color: "var(--color-text-primary)" }}
              >
                {project.title}
              </h3>
              <p
                className="text-sm leading-relaxed mb-4"
                style={{
                  color: "var(--color-text-secondary)",
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                }}
              >
                {project.description}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {project.tags.slice(0, 4).map((tag, index) => (
                  <span
                    key={index}
                    style={{
                      fontSize: "11px",
                      fontWeight: 600,
                      letterSpacing: "0.04em",
                      padding: "4px 10px",
                      borderRadius: "99px",
                      backgroundColor: "var(--color-primary-light)",
                      color: "var(--color-primary)",
                      border: "1px solid var(--color-border)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
                {project.tags.length > 4 && (
                  <span
                    style={{
                      fontSize: "11px",
                      fontWeight: 600,
                      padding: "4px 10px",
                      borderRadius: "99px",
                      color: "var(--color-text-muted)",
                      border: "1px solid var(--color-border)",
                    }}
                  >
                    +{project.tags.length - 4}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Latest Creations Gallery */}
      <div className="mt-24">
        <Example />
      </div>

      {/* Modal */}
      {selectedProject && (
        <div
          onClick={handleCloseModal}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 50,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "16px",
            background: "rgba(0,0,0,0.75)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            animation: "fadeIn 0.2s ease",
          }}
        >
          <style>{`
            @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
            @keyframes slideUp { from { opacity: 0; transform: translateY(24px) scale(0.97) } to { opacity: 1; transform: translateY(0) scale(1) } }
          `}</style>

          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "720px",
              maxHeight: "90vh",
              overflowY: "auto",
              borderRadius: "24px",
              background: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              boxShadow: "0 40px 120px rgba(0,0,0,0.4)",
              animation: "slideUp 0.3s ease",
              scrollbarWidth: "none",
            }}
          >
            {/* Modal Image Header */}
            <div style={{ position: "relative" }}>
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                style={{
                  width: "100%",
                  height: "260px",
                  objectFit: "cover",
                  display: "block",
                  borderRadius: "24px 24px 0 0",
                }}
              />
              {/* Gradient on image */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 50%)",
                  borderRadius: "24px 24px 0 0",
                }}
              />
              {/* Close button */}
              <button
                onClick={handleCloseModal}
                style={{
                  position: "absolute",
                  top: "16px",
                  right: "16px",
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  background: "rgba(0,0,0,0.4)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  color: "#fff",
                  fontSize: "20px",
                  lineHeight: 1,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(0,0,0,0.65)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(0,0,0,0.4)")}
              >
                ×
              </button>
            </div>

            {/* Modal Body */}
            <div style={{ padding: "28px 32px 32px" }}>
              <h3
                style={{
                  fontSize: "clamp(22px, 4vw, 28px)",
                  fontWeight: 700,
                  marginBottom: "12px",
                  color: "var(--color-text-primary)",
                }}
              >
                {selectedProject.title}
              </h3>

              <p
                style={{
                  fontSize: "15px",
                  lineHeight: 1.7,
                  color: "var(--color-text-secondary)",
                  marginBottom: "20px",
                }}
              >
                {selectedProject.description}
              </p>

              {/* Tags */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "28px" }}>
                {selectedProject.tags.map((tag, index) => (
                  <span
                    key={index}
                    style={{
                      fontSize: "12px",
                      fontWeight: 600,
                      letterSpacing: "0.04em",
                      padding: "5px 12px",
                      borderRadius: "99px",
                      backgroundColor: "var(--color-primary-light)",
                      color: "var(--color-primary)",
                      border: "1px solid var(--color-border)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Divider */}
              <div
                style={{
                  height: "1px",
                  background: "var(--color-border)",
                  marginBottom: "24px",
                }}
              />

              {/* Action buttons */}
              <div style={{ display: "flex", gap: "12px" }}>
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    flex: 1,
                    padding: "13px 20px",
                    borderRadius: "12px",
                    textAlign: "center",
                    fontSize: "14px",
                    fontWeight: 600,
                    textDecoration: "none",
                    background: "var(--color-surface-alt)",
                    color: "var(--color-text-primary)",
                    border: "1px solid var(--color-border)",
                    transition: "all 0.2s ease",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "var(--color-primary)";
                    e.currentTarget.style.color = "var(--color-primary)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "var(--color-border)";
                    e.currentTarget.style.color = "var(--color-text-primary)";
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                  </svg>
                  View Code
                </a>
                <a
                  href={selectedProject.webapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    flex: 1,
                    padding: "13px 20px",
                    borderRadius: "12px",
                    textAlign: "center",
                    fontSize: "14px",
                    fontWeight: 600,
                    textDecoration: "none",
                    background: `linear-gradient(135deg, var(--gradient-hero-from), var(--gradient-hero-to))`,
                    color: "#ffffff",
                    border: "none",
                    transition: "all 0.2s ease",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-1px)";
                    e.currentTarget.style.boxShadow = "0 8px 28px rgba(0,0,0,0.3)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.2)";
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                  View Live
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Work;
