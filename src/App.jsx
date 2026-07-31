import React from "react";
import Navbar from "./components/Navbar/Navbar";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Experience from "./components/Experience/Experience";
import Work from "./components/Work/Work";
import Education from "./components/Education/Education";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import BlurBlob from "./components/BlurBlob";
import WebsiteBgAnimation from "./components/WebsiteBgAnimation/WebsiteBgAnimation";
import { useTheme } from "./context/ThemeContext";

const App = () => {
  const { theme } = useTheme();

  // "dark" is the main default theme
  const isMainTheme = theme === "dark";

  return (
    <div
      className="min-h-screen transition-colors duration-300 relative"
      style={{ backgroundColor: isMainTheme ? "transparent" : "var(--color-background)" }}
    >
      {isMainTheme ? (
        /* Image sequence scroll animation for Main (Dark) Theme */
        <WebsiteBgAnimation opacity={1.0} overlayColor="rgba(0, 0, 0, 0.15)" />
      ) : (
        /* Previous background style for all other themes */
        <>
          <BlurBlob position={{ top: "35%", left: "20%" }} size={{ width: "30%", height: "40%" }} />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: `linear-gradient(to right, var(--color-grid-line) 1px, transparent 10px),
                                linear-gradient(to bottom, var(--color-grid-line-2) 1px, transparent 1px)`,
              backgroundSize: "34px 44px",
              maskImage:
                "radial-gradient(ellipse 60% 50% at 50% 0%, #000 70%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 60% 50% at 50% 0%, #000 70%, transparent 100%)",
            }}
          />
        </>
      )}

      <div className="relative pt-20">
        <Navbar />
        <About />
        <Skills />
        <Experience />
        <Work />
        <Education />
        <Contact />
        <Footer />
      </div>
    </div>
  );
};

export default App;
