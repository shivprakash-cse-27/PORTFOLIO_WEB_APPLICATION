import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FaTwitter, FaLinkedin, FaYoutube, FaGithub } from "react-icons/fa";

const Footer = () => {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  const navItems = [
    { name: "Home",       id: "home" },
    { name: "About",      id: "about" },
    { name: "Skills",     id: "skills" },
    { name: "Projects",   id: "work" },
    { name: "Experience", id: "experience" },
    { name: "Education",  id: "education" },
    { name: "Contact",    id: "contact" },
  ];

  const socialLinks = [
    { icon: <FaGithub />,   link: "https://github.com/shivprakash-cse-27",                 label: "GitHub"   },
    { icon: <FaLinkedin />, link: "https://www.linkedin.com/in/shiv-prakash-984914324",    label: "LinkedIn" },
    { icon: <FaYoutube />,  link: "https://www.youtube.com/@shivprakash-cse",              label: "YouTube"  },
    { icon: <FaTwitter />,  link: "https://x.com/ShivPrakash_Dev",                         label: "X"        },
  ];

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.07 } },
  };
  const itemVariants = {
    hidden:  { opacity: 0, y: 14 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
  };

  return (
    <motion.footer
      ref={ref}
      className="relative py-12 px-[6vw] md:px-[8vw] overflow-hidden"
      style={{
        background: "linear-gradient(180deg, rgba(18,8,14,0.98) 0%, #050505 100%)",
        borderTop: "1px solid rgba(255,0,51,0.25)",
      }}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Top red glow line */}
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{ background: "linear-gradient(to right, transparent, #FF0033, transparent)" }}
      />

      {/* Background ambient glow */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] rounded-full blur-3xl opacity-[0.06]"
        style={{ background: "radial-gradient(circle, #FF0033, transparent 70%)" }}
      />

      {/* Dot pattern left */}
      <div
        className="pointer-events-none absolute left-0 top-0 w-28 h-full opacity-[0.05]"
        style={{
          backgroundImage: "radial-gradient(circle, #FF0033 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      />
      {/* Dot pattern right */}
      <div
        className="pointer-events-none absolute right-0 top-0 w-28 h-full opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle, #FF0033 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      />

      <div className="max-w-6xl mx-auto text-center relative z-10">

        {/* Logo / Name */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.5, ease: "backOut" }}
          className="mb-5"
        >
          <h2 className="text-3xl font-black tracking-tight">
            <span style={{ color: "#FFFFFF" }}>Shiv </span>
            <span style={{ color: "#FF0033" }}>Prakash</span>
          </h2>
          <p className="text-xs mt-1.5 tracking-[0.25em] uppercase font-semibold" style={{ color: "#666" }}>
            Full-Stack Developer
          </p>
        </motion.div>

        {/* Red divider */}
        <div
          className="mx-auto mb-6"
          style={{
            width: "60px",
            height: "2px",
            borderRadius: "99px",
            background: "linear-gradient(to right, transparent, #FF0033, transparent)",
            boxShadow: "0 0 10px rgba(255,0,51,0.4)",
          }}
        />

        {/* Navigation Links */}
        <motion.nav
          className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-7"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {navItems.map((item) => (
            <motion.button
              key={item.id}
              variants={itemVariants}
              onClick={() => handleScroll(item.id)}
              whileHover={{ scale: 1.08, y: -1 }}
              whileTap={{ scale: 0.95 }}
              className="text-sm font-medium transition-colors duration-200"
              style={{ color: "#888", background: "none", border: "none", cursor: "pointer" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#FF0033")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#888")}
            >
              {item.name}
            </motion.button>
          ))}
        </motion.nav>

        {/* Social Icons */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-7"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {socialLinks.map((item) => (
            <motion.a
              key={item.label}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              title={item.label}
              variants={itemVariants}
              whileHover={{ scale: 1.15, y: -3 }}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 rounded-xl flex items-center justify-center text-lg transition-all duration-200"
              style={{
                color: "#888",
                border: "1px solid rgba(255,255,255,0.1)",
                background: "rgba(255,255,255,0.03)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#FF0033";
                e.currentTarget.style.borderColor = "rgba(255,0,51,0.4)";
                e.currentTarget.style.background = "rgba(255,0,51,0.1)";
                e.currentTarget.style.boxShadow = "0 4px 20px rgba(255,0,51,0.25)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "#888";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              {item.icon}
            </motion.a>
          ))}
        </motion.div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="border-t pt-6"
          style={{ borderColor: "rgba(255,255,255,0.06)" }}
        >
          <p className="text-xs tracking-wide" style={{ color: "#555" }}>
            © 2025{" "}
            <span style={{ color: "#FF0033", fontWeight: 600 }}>Shiv Prakash</span>
            {" "}· All rights reserved. Built with ❤️ using React &amp; Tailwind CSS
          </p>
        </motion.div>

      </div>
    </motion.footer>
  );
};

export default Footer;
