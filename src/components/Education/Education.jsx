import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { education } from "../../constants";
import { FiCalendar } from "react-icons/fi";

/* ── Section Header ── */
const SectionHeader = ({ tag, title, redWord, subtitle }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      className="text-center mb-16"
      initial={{ opacity: 0, y: -28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Tag pill */}
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
        style={{ background: "rgba(255,0,51,0.1)", border: "1px solid rgba(255,0,51,0.3)" }}>
        <span className="w-2 h-2 rounded-full bg-[#FF0033] animate-pulse" />
        <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#FF0033]">{tag}</span>
      </div>

      {/* Title */}
      <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-5" style={{ color: "#FFFFFF" }}>
        {title.split(" ").map((word, i) =>
          word === redWord
            ? <span key={i} className="text-[#FF0033]"> {word}</span>
            : <span key={i}> {word}</span>
        )}
      </h2>

      {/* Dot-line divider */}
      <div className="flex items-center justify-center gap-3 mb-5">
        <div className="h-px w-16" style={{ background: "linear-gradient(to right, transparent, #FF0033)" }} />
        <div className="w-2 h-2 rounded-full bg-[#FF0033]" style={{ boxShadow: "0 0 8px #FF0033" }} />
        <div className="h-px w-16" style={{ background: "linear-gradient(to left, transparent, #FF0033)" }} />
      </div>

      <p className="text-base md:text-lg max-w-xl mx-auto leading-relaxed" style={{ color: "#B8B8B8" }}>
        {subtitle}
      </p>
    </motion.div>
  );
};

/* ── Education Card ── */
const EducationCard = ({ edu, index }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const isEven = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`flex mb-16 relative ${isEven ? "justify-start" : "justify-end"}`}
    >
      {/* Ping dot on timeline */}
      <div
        className="absolute left-1/2 top-10 -translate-x-1/2 z-10 flex items-center justify-center"
      >
        <span
          className="absolute w-5 h-5 rounded-full animate-ping opacity-40"
          style={{ background: "#FF0033" }}
        />
        <span
          className="relative w-3.5 h-3.5 rounded-full border-2"
          style={{ background: "#FF0033", borderColor: "#050505", boxShadow: "0 0 12px #FF0033" }}
        />
      </div>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? -70 : 70 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ y: -6, scale: 1.015 }}
        className="w-full sm:max-w-[42%] relative overflow-hidden rounded-2xl"
        style={{
          background: "linear-gradient(180deg, rgba(28,16,22,0.95) 0%, rgba(10,6,10,0.98) 100%)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderTop: "1.5px solid rgba(255,255,255,0.22)",
          boxShadow: "inset 0 1px 1.5px rgba(255,255,255,0.22), 0 20px 50px rgba(0,0,0,0.85)",
          marginLeft: isEven ? "calc(50% + 2rem)" : "0",
          marginRight: isEven ? "0" : "calc(50% + 2rem)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = "rgba(255,0,51,0.4)";
          e.currentTarget.style.boxShadow = "inset 0 1px 1.5px rgba(255,255,255,0.22), 0 20px 50px rgba(0,0,0,0.85), 0 0 40px rgba(255,0,51,0.15)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
          e.currentTarget.style.boxShadow = "inset 0 1px 1.5px rgba(255,255,255,0.22), 0 20px 50px rgba(0,0,0,0.85)";
        }}
      >
        {/* Red accent top bar */}
        <div
          className="absolute top-0 left-0 w-full h-[3px]"
          style={{ background: "linear-gradient(to right, #FF0033, rgba(139,0,21,0.4))" }}
        />

        {/* Corner glow */}
        <div
          className="absolute top-0 left-0 w-28 h-28 pointer-events-none opacity-10"
          style={{ background: "radial-gradient(circle at top left, #FF0033, transparent 70%)" }}
        />

        {/* Specular highlight */}
        <div
          className="absolute top-0 left-0 right-0 h-px pointer-events-none"
          style={{ background: "linear-gradient(to right, transparent 10%, rgba(255,255,255,0.35) 50%, transparent 90%)" }}
        />

        <div className="p-7 flex items-start gap-5 mt-1">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.1, rotate: -3 }}
            className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 shadow-lg"
            style={{
              border: "2px solid #FF0033",
              boxShadow: "0 0 16px rgba(255,0,51,0.35)",
            }}
          >
            <img src={edu.img} alt={edu.school} className="w-full h-full object-cover" />
          </motion.div>

          {/* Content */}
          <div className="flex flex-col flex-1 min-w-0">
            {/* Date pill */}
            <span
              className="text-[11px] font-bold tracking-widest uppercase px-3 py-1 rounded-full inline-flex items-center gap-1.5 w-fit mb-3"
              style={{
                background: "rgba(255,0,51,0.12)",
                border: "1px solid rgba(255,0,51,0.3)",
                color: "#FF0033",
              }}
            >
              <FiCalendar size={12} />
              <span>{edu.date}</span>
            </span>

            {/* Degree */}
            <h3 className="text-base sm:text-lg font-bold leading-snug mb-1.5" style={{ color: "#FFFFFF" }}>
              {edu.degree}
            </h3>

            {/* School */}
            <h4 className="text-sm font-semibold" style={{ color: "#FF0033" }}>
              {edu.school}
            </h4>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

/* ── Main Section ── */
const Education = () => {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-50px" });

  return (
    <section
      id="education"
      className="relative py-28 px-[6vw] md:px-[8vw] lg:px-[10vw] overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #050505 0%, #070309 50%, #050505 100%)",
      }}
    >
      {/* Background red radial glow */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[500px] opacity-[0.04] blur-3xl"
        style={{ background: "radial-gradient(ellipse, #FF0033 0%, transparent 70%)" }}
      />

      {/* Matrix dot pattern — left */}
      <div
        className="pointer-events-none absolute left-0 top-0 w-40 h-full opacity-[0.07]"
        style={{
          backgroundImage: "radial-gradient(circle, #FF0033 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />
      {/* Matrix dot pattern — right */}
      <div
        className="pointer-events-none absolute right-0 top-0 w-40 h-full opacity-[0.05]"
        style={{
          backgroundImage: "radial-gradient(circle, #FF0033 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />

      <SectionHeader
        tag="Academic Background"
        title="My Education"
        redWord="Education"
        subtitle="My academic journey has shaped my technical foundation and passion for building impactful software."
      />

      {/* Timeline */}
      <div ref={titleRef} className="relative max-w-4xl mx-auto">
        {/* Animated vertical line */}
        <motion.div
          className="absolute left-1/2 -translate-x-1/2 top-0 w-0.5"
          style={{
            background: "linear-gradient(to bottom, #FF0033, rgba(139,0,21,0.5), rgba(255,0,51,0.1))",
            transformOrigin: "top center",
            height: "100%",
            boxShadow: "0 0 10px rgba(255,0,51,0.3)",
          }}
          initial={{ scaleY: 0 }}
          animate={titleInView ? { scaleY: 1 } : {}}
          transition={{ duration: 1.4, ease: "easeInOut", delay: 0.2 }}
        />

        {education.map((edu, index) => (
          <EducationCard key={edu.id} edu={edu} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Education;
