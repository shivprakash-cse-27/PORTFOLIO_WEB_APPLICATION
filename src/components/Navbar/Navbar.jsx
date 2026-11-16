import React, { useState, useEffect } from "react";
import { FiMenu, FiX, FiSend } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "About Me", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#work" },
  { label: "Experience", href: "#experience" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (href === "#home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      const topOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#060606]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.8)] py-4"
            : "bg-transparent py-6 sm:py-7"
        }`}
      >
        <div className="w-full max-w-[1920px] mx-auto px-6 sm:px-12 xl:px-20 2xl:px-24 flex items-center justify-between">
          
          {/* ── Left: </> Shiv Prakash Brand Logo ── */}
          <a
            href="#home"
            onClick={(e) => handleScrollTo(e, "#home")}
            className="flex items-center gap-3 cursor-pointer select-none group"
          >
            <span className="text-[#FF1E42] text-2xl sm:text-3xl font-black tracking-tighter drop-shadow-[0_0_14px_rgba(255,30,66,0.85)] group-hover:scale-105 transition-transform">
              &lt;/&gt;
            </span>
            <span className="text-xl sm:text-2xl font-black tracking-tight">
              <span className="text-white">Shiv </span>
              <span className="text-[#FF1E42] drop-shadow-[0_0_16px_rgba(255,30,66,0.7)]">
                Prakash
              </span>
            </span>
          </a>

          {/* ── Right: Desktop Nav Links & Contact Me CTA ── */}
          <div className="hidden md:flex items-center gap-8 xl:gap-12">
            <nav className="flex items-center gap-7 xl:gap-9">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className="text-sm xl:text-base font-medium text-white/90 hover:text-[#FF1E42] transition-colors duration-200 cursor-pointer"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Contact Me Red Pill CTA */}
            <motion.a
              href="#contact"
              onClick={(e) => handleScrollTo(e, "#contact")}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#FF1E42] hover:bg-[#FF0033] text-white font-bold text-sm tracking-wide shadow-[0_0_22px_rgba(255,30,66,0.7)] hover:shadow-[0_0_32px_rgba(255,30,66,0.95)] transition-all cursor-pointer"
            >
              <FiSend size={15} className="transform -rotate-12" />
              <span>Contact Me</span>
            </motion.a>
          </div>

          {/* ── Mobile Hamburger Button ── */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white cursor-pointer"
            >
              {mobileMenuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
          </div>

        </div>
      </header>

      {/* ── Mobile Drawer ── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/80 backdrop-blur-md md:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.25 }}
              className="fixed top-20 left-4 right-4 z-40 p-6 rounded-3xl bg-[#0e070b]/95 border border-white/15 backdrop-blur-2xl shadow-2xl flex flex-col gap-4 md:hidden"
            >
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className="text-base font-semibold text-zinc-200 hover:text-white py-2 px-3 rounded-xl hover:bg-white/5 transition-all"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={(e) => handleScrollTo(e, "#contact")}
                className="mt-2 w-full py-3 rounded-full bg-[#FF1E42] text-white text-center font-bold text-sm flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,30,66,0.7)]"
              >
                <FiSend size={16} />
                <span>Contact Me</span>
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
