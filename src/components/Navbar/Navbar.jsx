import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiSend, FiMenu, FiX } from "react-icons/fi";

const navLinks = [
  { label: "About Me", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#work" },
  { label: "Experience", href: "#experience" },
];

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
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
      const topOffset = 85;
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
            ? "bg-black/35 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.8)] py-3.5"
            : "bg-transparent border-b border-transparent shadow-none py-5 sm:py-6"
        }`}
      >
        <div className="w-full max-w-[1860px] mx-auto px-[5%] sm:px-[7%] xl:px-[9.8%] flex items-center justify-between">
          
          {/* ── Left: </> Shiv Prakash Brand Logo (Section 5) ── */}
          <a
            href="#home"
            onClick={(e) => handleScrollTo(e, "#home")}
            className="flex items-center gap-3 sm:gap-4 cursor-pointer select-none group"
          >
            <span className="text-[#FF123D] font-extrabold text-3xl sm:text-[34px] xl:text-[38px] tracking-tighter drop-shadow-[0_0_12px_rgba(255,18,61,0.7)] group-hover:scale-105 transition-transform leading-none">
              &lt;/&gt;
            </span>
            <span className="text-2xl sm:text-[28px] xl:text-[32px] font-extrabold tracking-tight leading-none">
              <span className="text-[#FFFFFF]">Shiv </span>
              <span className="text-[#FF123D]">Prakash</span>
            </span>
          </a>

          {/* ── Right: Navigation Links & Contact Me CTA Button ── */}
          <div className="hidden md:flex items-center gap-8 lg:gap-11 xl:gap-12">
            <nav className="flex items-center gap-7 lg:gap-9 xl:gap-10">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className="text-[15px] sm:text-[16px] xl:text-[17px] font-semibold text-[#FFFFFF] hover:text-[#FF123D] transition-colors duration-200 cursor-pointer tracking-normal"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Contact Me Red Pill Button (Section 5) */}
            <motion.a
              href="#contact"
              onClick={(e) => handleScrollTo(e, "#contact")}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="btn-contact-me"
            >
              <FiSend size={16} className="transform -rotate-12" />
              <span>Contact Me</span>
            </motion.a>
          </div>

          {/* ── Mobile Hamburger Toggle ── */}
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
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2 }}
            className="fixed top-20 left-4 right-4 z-50 p-6 rounded-2xl bg-[#090909]/95 border border-[#383838] backdrop-blur-2xl shadow-2xl flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                className="text-base font-semibold text-zinc-100 hover:text-[#FF123D] py-2 px-3 rounded-lg hover:bg-white/5 transition-all"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, "#contact")}
              className="btn-contact-me justify-center w-full mt-2"
            >
              <FiSend size={16} className="transform -rotate-12" />
              <span>Contact Me</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
