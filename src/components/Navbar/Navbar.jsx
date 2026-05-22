import React, { useState, useEffect, useRef } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../context/ThemeContext";
import ThemeSelector from "./ThemeSelector";

const menuItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Projects" },
  { id: "education", label: "Education" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0, opacity: 0 });
  const navRef = useRef(null);
  const itemRefs = useRef({});
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Update sliding indicator position
  useEffect(() => {
    if (activeSection && itemRefs.current[activeSection]) {
      const el = itemRefs.current[activeSection];
      const navEl = navRef.current;
      if (el && navEl) {
        const elRect = el.getBoundingClientRect();
        const navRect = navEl.getBoundingClientRect();
        setIndicatorStyle({
          left: elRect.left - navRect.left,
          width: elRect.width,
          opacity: 1,
        });
      }
    } else {
      setIndicatorStyle((s) => ({ ...s, opacity: 0 }));
    }
  }, [activeSection]);

  const handleMenuItemClick = (sectionId) => {
    setActiveSection(sectionId);
    setIsOpen(false);
    const section = document.getElementById(sectionId);
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 50, mass: 1 }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          padding: "0 clamp(20px, 5vw, 80px)",
          backgroundColor: isScrolled ? "var(--color-glass-bg)" : "transparent",
          backdropFilter: isScrolled ? "blur(20px)" : "none",
          WebkitBackdropFilter: isScrolled ? "blur(20px)" : "none",
          borderBottom: isScrolled
            ? "1px solid var(--color-border-soft)"
            : "1px solid transparent",
          transition: "background-color 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease",
          boxShadow: isScrolled ? "0 4px 40px rgba(0,0,0,0.08)" : "none",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: "68px",
            maxWidth: "1200px",
            margin: "0 auto",
            width: "100%",
          }}
        >
          {/* ── Logo ── */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            style={{
              fontSize: "17px",
              fontWeight: 700,
              letterSpacing: "-0.01em",
              cursor: "pointer",
              userSelect: "none",
              display: "flex",
              alignItems: "center",
              gap: "1px",
            }}
          >
            <span style={{ color: "var(--color-primary)", fontWeight: 400, fontSize: "19px" }}>&lt;</span>
            <span style={{ color: "var(--color-text-primary)" }}>Shiv</span>
            <span style={{ color: "var(--color-primary)", opacity: 0.6 }}>/</span>
            <span style={{ color: "var(--color-text-primary)" }}>Prakash</span>
            <span style={{ color: "var(--color-primary)", fontWeight: 400, fontSize: "19px" }}>&gt;</span>
          </motion.div>

          {/* ── Desktop Nav ── */}
          <div
            ref={navRef}
            style={{
              display: "none",
              alignItems: "center",
              gap: "4px",
              position: "relative",
            }}
            className="desktop-nav"
          >
            {/* Sliding pill indicator */}
            <div
              style={{
                position: "absolute",
                bottom: "-4px",
                height: "2px",
                borderRadius: "99px",
                background: "var(--color-primary)",
                transition: "left 0.35s cubic-bezier(0.34,1.4,0.64,1), width 0.35s cubic-bezier(0.34,1.4,0.64,1), opacity 0.2s ease",
                ...indicatorStyle,
              }}
            />

            {menuItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  ref={(el) => (itemRefs.current[item.id] = el)}
                  onClick={() => handleMenuItemClick(item.id)}
                  style={{
                    padding: "8px 16px",
                    borderRadius: "10px",
                    border: "none",
                    background: isActive ? "var(--color-primary-light)" : "transparent",
                    color: isActive ? "var(--color-primary)" : "var(--color-text-secondary)",
                    fontSize: "14px",
                    fontWeight: isActive ? 600 : 500,
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    letterSpacing: "0.01em",
                    whiteSpace: "nowrap",
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = "var(--color-primary-light)";
                      e.currentTarget.style.color = "var(--color-primary)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.color = "var(--color-text-secondary)";
                    }
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* ── Right Side ── */}
          <div
            style={{
              display: "none",
              alignItems: "center",
              gap: "6px",
            }}
            className="desktop-right"
          >
            {/* Divider */}
            <div
              style={{
                width: "1px",
                height: "22px",
                background: "var(--color-border)",
                margin: "0 8px",
                opacity: 0.5,
              }}
            />
            {[
              { href: "https://github.com/shivprakash-cse-27", Icon: FaGithub, label: "GitHub" },
              { href: "https://www.linkedin.com/in/shiv-prakash-984914324", Icon: FaLinkedin, label: "LinkedIn" },
            ].map(({ href, Icon, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -1 }}
                whileTap={{ scale: 0.93 }}
                title={label}
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "10px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--color-text-secondary)",
                  border: "1px solid var(--color-border)",
                  background: "var(--color-surface-alt)",
                  transition: "color 0.2s, border-color 0.2s, background 0.2s",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "var(--color-primary)";
                  e.currentTarget.style.borderColor = "var(--color-primary)";
                  e.currentTarget.style.background = "var(--color-primary-light)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "var(--color-text-secondary)";
                  e.currentTarget.style.borderColor = "var(--color-border)";
                  e.currentTarget.style.background = "var(--color-surface-alt)";
                }}
              >
                <Icon size={17} />
              </motion.a>
            ))}

            <div style={{ marginLeft: "4px" }}>
              <ThemeSelector />
            </div>
          </div>

          {/* ── Mobile Hamburger ── */}
          <div
            style={{ display: "flex", alignItems: "center", gap: "10px" }}
            className="mobile-controls"
          >
            <ThemeSelector />
            <motion.button
              onClick={() => setIsOpen((o) => !o)}
              whileTap={{ scale: 0.9 }}
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "12px",
                border: "1px solid var(--color-border)",
                background: "var(--color-surface-alt)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                color: "var(--color-primary)",
              }}
            >
              <AnimatePresence mode="wait" initial={false}>
                {isOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <FiX size={20} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="open"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <FiMenu size={20} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* ── Mobile Drawer ── */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              style={{
                position: "fixed",
                inset: 0,
                zIndex: 40,
                background: "rgba(0,0,0,0.4)",
                backdropFilter: "blur(4px)",
              }}
            />

            {/* Drawer panel */}
            <motion.div
              key="drawer"
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              style={{
                position: "fixed",
                top: "80px",
                left: "50%",
                transform: "translateX(-50%)",
                width: "min(calc(100vw - 32px), 360px)",
                zIndex: 49,
                borderRadius: "20px",
                background: "var(--color-glass-bg)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
                border: "1px solid var(--color-border)",
                boxShadow: "0 24px 60px rgba(0,0,0,0.2)",
                padding: "8px 8px 16px",
                overflow: "hidden",
              }}
            >
              {/* Nav items */}
              <div style={{ padding: "8px 0" }}>
                {menuItems.map((item, i) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.button
                      key={item.id}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05, duration: 0.2 }}
                      onClick={() => handleMenuItemClick(item.id)}
                      style={{
                        width: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "12px 16px",
                        borderRadius: "12px",
                        border: "none",
                        background: isActive ? "var(--color-primary-light)" : "transparent",
                        color: isActive ? "var(--color-primary)" : "var(--color-text-secondary)",
                        fontSize: "15px",
                        fontWeight: isActive ? 600 : 500,
                        cursor: "pointer",
                        transition: "all 0.2s",
                        textAlign: "left",
                        letterSpacing: "0.01em",
                      }}
                      onMouseEnter={(e) => {
                        if (!isActive) {
                          e.currentTarget.style.background = "var(--color-primary-light)";
                          e.currentTarget.style.color = "var(--color-primary)";
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!isActive) {
                          e.currentTarget.style.background = "transparent";
                          e.currentTarget.style.color = "var(--color-text-secondary)";
                        }
                      }}
                    >
                      {item.label}
                      {isActive && (
                        <span
                          style={{
                            width: "6px",
                            height: "6px",
                            borderRadius: "50%",
                            background: "var(--color-primary)",
                            display: "inline-block",
                          }}
                        />
                      )}
                    </motion.button>
                  );
                })}
              </div>

              {/* Divider */}
              <div
                style={{
                  height: "1px",
                  background: "var(--color-border)",
                  margin: "8px 16px",
                  opacity: 0.5,
                }}
              />

              {/* Social + theme row */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "8px 12px 4px",
                }}
              >
                <div style={{ display: "flex", gap: "8px" }}>
                  {[
                    { href: "https://github.com/shivprakash-cse-27", Icon: FaGithub, label: "GitHub" },
                    { href: "https://www.linkedin.com/in/shiv-prakash-984914324", Icon: FaLinkedin, label: "LinkedIn" },
                  ].map(({ href, Icon, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={label}
                      style={{
                        width: "38px",
                        height: "38px",
                        borderRadius: "10px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "var(--color-text-secondary)",
                        border: "1px solid var(--color-border)",
                        background: "var(--color-surface-alt)",
                        transition: "all 0.2s",
                        textDecoration: "none",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = "var(--color-primary)";
                        e.currentTarget.style.borderColor = "var(--color-primary)";
                        e.currentTarget.style.background = "var(--color-primary-light)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = "var(--color-text-secondary)";
                        e.currentTarget.style.borderColor = "var(--color-border)";
                        e.currentTarget.style.background = "var(--color-surface-alt)";
                      }}
                    >
                      <Icon size={17} />
                    </a>
                  ))}
                </div>
                <ThemeSelector />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── Responsive CSS ── */}
      <style>{`
        @media (min-width: 768px) {
          .desktop-nav { display: flex !important; }
          .desktop-right { display: flex !important; }
          .mobile-controls { display: none !important; }
        }
        @media (max-width: 767px) {
          .desktop-nav { display: none !important; }
          .desktop-right { display: none !important; }
          .mobile-controls { display: flex !important; }
        }
      `}</style>
    </>
  );
};

export default Navbar;
