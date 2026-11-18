import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Experience from "./components/Experience/Experience";
import Work from "./components/Work/Work";
import Education from "./components/Education/Education";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

/* ── Scroll to Top Button ── */
const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="scroll-top"
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          style={{
            position: "fixed",
            bottom: "32px",
            right: "32px",
            zIndex: 99,
            width: "48px",
            height: "48px",
            borderRadius: "50%",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(135deg, #FF123D, #9E0016)",
            boxShadow: "0 4px 24px rgba(255, 18, 61, 0.5)",
            color: "#fff",
            fontSize: "20px",
          }}
          title="Back to top"
        >
          ↑
        </motion.button>
      )}
    </AnimatePresence>
  );
};

/* ── Page Loader ── */
const PageLoader = ({ onDone }) => {
  useEffect(() => {
    const t = setTimeout(onDone, 700);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "16px",
        background: "#050505",
      }}
    >
      <div style={{ display: "flex", gap: "3px", fontSize: "30px", fontWeight: 800 }}>
        {["<", "S", "P", "/", ">"].map((char, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07, duration: 0.3, ease: "backOut" }}
            style={{
              color: i === 0 || i === 3 || i === 4 ? "#FF123D" : "#ffffff",
            }}
          >
            {char}
          </motion.span>
        ))}
      </div>
      <div
        style={{
          width: "130px",
          height: "3px",
          background: "rgba(255,255,255,0.1)",
          borderRadius: "99px",
          overflow: "hidden",
        }}
      >
        <motion.div
          style={{
            height: "100%",
            background: "linear-gradient(to right, #FF123D, #9E0016)",
            borderRadius: "99px",
          }}
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 0.65, ease: "easeInOut" }}
        />
      </div>
    </motion.div>
  );
};

const App = () => {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <AnimatePresence>
        {!loaded && <PageLoader key="loader" onDone={() => setLoaded(true)} />}
      </AnimatePresence>

      <div className="min-h-screen bg-[#030303] text-white flex flex-col items-center justify-start overflow-x-hidden selection:bg-[#FF123D]/40 selection:text-white">
        
        {/* ── Fixed Universal Navbar (Works Across ALL Sections in 1920x1080) ── */}
        <Navbar />

        {/* ── Main Website Container: Framed Hero (Exact 1920x1080 Viewport Framed Hero) ── */}
        <div className="w-full h-screen max-h-screen flex items-center justify-center p-2 sm:p-3 md:p-4 box-border overflow-hidden">
          <main
            id="home"
            className="master-website-container flex flex-col justify-between"
          >
            <Hero />
          </main>
        </div>

        {/* ── Full 1920x1080 Responsive Page Sections (Projects, Skills, Experience, Contact) ── */}
        <div className="w-full max-w-[1760px] mx-auto px-4 sm:px-8 xl:px-12 space-y-4">
          <About />
          <Skills />
          <Experience />
          <Work />
          <Education />
          <Contact />
          <Footer />
        </div>
      </div>

      <ScrollToTop />
    </>
  );
};

export default App;
