import React from "react";
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaYoutube } from "react-icons/fa";

const Footer = () => {
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navItems = [
    { name: "About",      id: "about" },
    { name: "Skills",     id: "skills" },
    { name: "Experience", id: "experience" },
    { name: "Projects",   id: "projects" },
    { name: "Education",  id: "education" },
  ];

  const socialLinks = [
    { icon: <FaFacebook />,  link: "/" },
    { icon: <FaTwitter />,   link: "/" },
    { icon: <FaLinkedin />,  link: "https://www.linkedin.com/in/shiv-prakash-984914324" },
    { icon: <FaInstagram />, link: "/" },
    { icon: <FaYoutube />,   link: "/" },
  ];

  return (
    <footer
      className="py-8 px-[12vw] md:px-[7vw] lg:px-[20vw] transition-colors duration-300"
      style={{
        borderTop: "1px solid var(--color-border)",
        backgroundColor: "var(--color-surface)",
      }}
    >
      <div className="container mx-auto text-center">
        {/* Name / Logo */}
        <h2
          className="text-xl font-semibold"
          style={{ color: "var(--color-primary)" }}
        >
          Shiv Prakash
        </h2>

        {/* Navigation Links */}
        <nav className="flex flex-wrap justify-center space-x-4 sm:space-x-6 mt-4">
          {navItems.map((item, index) => (
            <button
              key={index}
              onClick={() => handleScroll(item.id)}
              className="text-sm sm:text-base my-1 transition-colors duration-200"
              style={{ color: "var(--color-text-muted)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-primary)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-text-muted)")}
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* Social Media Icons */}
        <div className="flex flex-wrap justify-center space-x-4 mt-6">
          {socialLinks.map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xl transition-all duration-200 transform hover:scale-110"
              style={{ color: "var(--color-text-muted)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-primary)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-text-muted)")}
            >
              {item.icon}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p
          className="text-sm mt-6"
          style={{ color: "var(--color-text-muted)" }}
        >
          © 2025 Shiv Prakash. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
