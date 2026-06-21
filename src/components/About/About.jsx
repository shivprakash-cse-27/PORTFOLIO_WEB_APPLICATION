import React from "react";
import ReactTypingEffect from "react-typing-effect";
import Image from "../Image/Image";
import dow from "../../assets/download-icon.png";
import con from "../../assets/right-arrow-white.png";
import { useTheme } from "../../context/ThemeContext";
import download from "../../assets/Shiv_Prakash_Resume.pdf";
const About = () => {
  const { theme } = useTheme();

  return (
    <section
      id="about"
      className="py-4 px-[7vw] md:px-[7vw] lg:px-[20vw] font-sans mt-16 md:mt-24 lg:mt-32"
    >
      <div className="flex flex-col-reverse md:flex-row justify-between items-center">
        {/* Left Side */}
        <div className="md:w-1/2 text-center md:text-left mt-8 md:mt-0">
          {/* Greeting */}
          <h1
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2 leading-tight"
            style={{ color: "var(--color-text-primary)" }}
          >
            Hi, I am
          </h1>

          {/* Name */}
          <h2
            className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 leading-tight"
            style={{ color: "var(--color-text-primary)" }}
          >
            Shiv Prakash
          </h2>

          {/* Skills Heading with Typing Effect */}
          <h3
            className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 leading-tight"
            style={{ color: "var(--color-primary)" }}
          >
            <span style={{ color: "var(--color-text-primary)" }}>I am a </span>
            <ReactTypingEffect
              text={["Fullstack Developer", "UI/UX Designer", "Coder"]}
              speed={100}
              eraseSpeed={50}
              typingDelay={500}
              eraseDelay={2000}
              cursorRenderer={(cursor) => (
                <span style={{ color: "var(--color-primary)" }}>{cursor}</span>
              )}
            />
          </h3>

          {/* About Me Paragraph */}
          <p
            className="text-base sm:text-lg md:text-lg mb-10 mt-8 leading-relaxed"
            style={{ color: "var(--color-text-muted)" }}
          >
            I'm a full-stack developer skilled in both front-end and back-end
            development. I specialize in the MERN stack and other modern
            technologies to build seamless, user-friendly, and high-performance
            web applications.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
            <a
              href="#contact"
              className="px-10 py-2.5 rounded-full text-white flex items-center gap-2 transition-all duration-300 hover:scale-105 active:scale-95"
              style={{
                background: `linear-gradient(to right, var(--gradient-hero-from), var(--gradient-hero-to))`,
                boxShadow: "var(--shadow-button)",
              }}
            >
              contact me <img src={con} alt="" className="w-4" />
            </a>

            <a
              href="https://1drv.ms/w/c/160cfd3ea7a1a0c1/IQCYLss1yln9ToV5TMDKDzE1AQ3EhefuIMCaTF36WTeNxIQ?e=aV6Jly"
              Download
              className="px-10 py-2.5 rounded-full flex items-center gap-2 transition-all duration-300 hover:scale-105 active:scale-95"
              style={{
                border: "1px solid var(--color-border)",
                color: "var(--color-text-primary)",
                background: "var(--color-surface)",
                boxShadow: "var(--shadow-button)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--color-surface-alt)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "var(--color-surface)";
              }}
            >
              my resume{" "}
              <img
                src={dow}
                alt=""
                className="w-4"
                style={{ filter: theme === 'dark' ? "none" : "invert(1)" }}
              />
            </a>
          </div>
        </div>

        {/* Right Side */}
        <div className="md:w-1/2 flex justify-center md:justify-end">
          <div>
            <Image />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
