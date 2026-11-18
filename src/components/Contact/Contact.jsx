import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { FiMail, FiAlertCircle } from "react-icons/fi";
import { FaLinkedinIn, FaGithub } from "react-icons/fa6";

// ── Animated SVG Checkmark ─────────────────────────────────────────────────────
const AnimatedCheck = ({ show }) => (
  <svg viewBox="0 0 80 80" className="w-20 h-20" fill="none">
    <circle
      cx="40" cy="40" r="34"
      stroke="#22c55e"
      strokeWidth="3"
      strokeLinecap="round"
      style={{
        strokeDasharray: 214,
        strokeDashoffset: show ? 0 : 214,
        transition: "stroke-dashoffset 0.7s cubic-bezier(0.4,0,0.2,1) 0.1s",
      }}
    />
    <polyline
      points="22,40 34,52 58,26"
      stroke="#22c55e"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{
        strokeDasharray: 70,
        strokeDashoffset: show ? 0 : 70,
        transition: "stroke-dashoffset 0.4s cubic-bezier(0.4,0,0.2,1) 0.75s",
      }}
    />
  </svg>
);

// ── Spinner ────────────────────────────────────────────────────────────────────
const Spinner = () => (
  <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
    <path fill="currentColor" className="opacity-75" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
  </svg>
);

// ── Send Icon ──────────────────────────────────────────────────────────────────
const SendIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
);

// ── Contact Info Item ──────────────────────────────────────────────────────────
const ContactInfoItem = ({ icon, label, value, href }) => (
  <a
    href={href}
    target={href?.startsWith("http") ? "_blank" : undefined}
    rel="noopener noreferrer"
    className="flex items-center gap-4 group p-4 rounded-xl transition-all duration-300"
    style={{
      background: "rgba(255,0,51,0.04)",
      border: "1px solid rgba(255,255,255,0.08)",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.borderColor = "rgba(255,0,51,0.3)";
      e.currentTarget.style.background = "rgba(255,0,51,0.08)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
      e.currentTarget.style.background = "rgba(255,0,51,0.04)";
    }}
  >
    <div
      className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 text-lg"
      style={{
        background: "rgba(255,0,51,0.12)",
        border: "1px solid rgba(255,0,51,0.3)",
        color: "#FF0033",
      }}
    >
      {icon}
    </div>
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-widest mb-0.5" style={{ color: "#666" }}>{label}</p>
      <p className="text-sm font-medium" style={{ color: "#E0E0E0" }}>{value}</p>
    </div>
  </a>
);

// ── Field wrapper ──────────────────────────────────────────────────────────────
const Field = ({ label, children, extra }) => (
  <div className="flex flex-col gap-2">
    <div className="flex items-center justify-between">
      <label className="text-[11px] font-bold uppercase tracking-widest" style={{ color: "#888" }}>
        {label}
      </label>
      {extra}
    </div>
    {children}
  </div>
);

// ── Input styles ───────────────────────────────────────────────────────────────
const inputStyle = {
  width: "100%",
  padding: "12px 16px",
  borderRadius: "10px",
  fontSize: "14px",
  color: "#FFFFFF",
  caretColor: "#FF0033",
  background: "linear-gradient(180deg, rgba(28,16,22,0.9) 0%, rgba(10,6,10,0.95) 100%)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderTop: "1.5px solid rgba(255,255,255,0.2)",
  outline: "none",
  transition: "border-color 0.2s, box-shadow 0.2s",
};

// ── Section Header ─────────────────────────────────────────────────────────────
const SectionHeader = ({ tag, title, redWord, subtitle }) => (
  <div className="text-center mb-14">
    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
      style={{ background: "rgba(255,0,51,0.1)", border: "1px solid rgba(255,0,51,0.3)" }}>
      <span className="w-2 h-2 rounded-full bg-[#FF0033] animate-pulse" />
      <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#FF0033]">{tag}</span>
    </div>
    <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-5 text-white">
      {title.split(" ").map((word, i) =>
        word === redWord
          ? <span key={i} className="text-[#FF0033]"> {word}</span>
          : <span key={i}> {word}</span>
      )}
    </h2>
    <div className="flex items-center justify-center gap-3 mb-5">
      <div className="h-px w-16" style={{ background: "linear-gradient(to right, transparent, #FF0033)" }} />
      <div className="w-2 h-2 rounded-full bg-[#FF0033]" style={{ boxShadow: "0 0 8px #FF0033" }} />
      <div className="h-px w-16" style={{ background: "linear-gradient(to left, transparent, #FF0033)" }} />
    </div>
    <p className="text-base md:text-lg max-w-xl mx-auto leading-relaxed" style={{ color: "#B8B8B8" }}>
      {subtitle}
    </p>
  </div>
);

// ── Main Component ─────────────────────────────────────────────────────────────
const Contact = () => {
  const sectionRef = useRef(null);
  const sectionInView = useInView(sectionRef, { once: true, margin: "-80px" });
  const form = useRef();

  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [charCount, setCharCount] = useState(0);

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    const formData = new FormData(e.target);
    formData.append("access_key", import.meta.env.VITE_WEB3FORMS_KEY);
    try {
      const res  = await fetch("https://api.web3forms.com/submit", { method: "POST", body: formData });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        e.target.reset();
        setCharCount(0);
      } else throw new Error();
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  const resetForm = () => setStatus("idle");

  const focusInput = (e) => {
    e.target.style.borderColor = "rgba(255,0,51,0.6)";
    e.target.style.boxShadow = "0 0 0 3px rgba(255,0,51,0.12), inset 0 1px 0 rgba(255,255,255,0.1)";
  };
  const blurInput = (e) => {
    e.target.style.borderColor = "rgba(255,255,255,0.1)";
    e.target.style.boxShadow = "none";
  };

  return (
    <motion.section
      ref={sectionRef}
      id="contact"
      className="relative flex flex-col items-center justify-center py-28 px-6 md:px-[7vw] overflow-hidden"
      style={{ background: "linear-gradient(180deg, #050505 0%, #060208 50%, #050505 100%)" }}
      initial={{ opacity: 0, y: 32 }}
      animate={sectionInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[600px] rounded-full opacity-[0.05] blur-3xl"
          style={{ background: "radial-gradient(circle, #FF0033, transparent 70%)" }}
        />
      </div>
      {/* Dot patterns */}
      <div
        className="pointer-events-none absolute left-0 top-0 w-36 h-full opacity-[0.06]"
        style={{
          backgroundImage: "radial-gradient(circle, #FF0033 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />
      <div
        className="pointer-events-none absolute right-0 top-0 w-36 h-full opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle, #FF0033 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />

      <div className="w-full max-w-6xl">
        <SectionHeader
          tag="Let's Connect"
          title="Get In Touch"
          redWord="Touch"
          subtitle="I'd love to hear from you — reach out for any opportunities, collaborations, or questions!"
        />

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

          {/* ── Left: Contact Info ── */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={sectionInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            <div
              className="relative overflow-hidden rounded-2xl p-8"
              style={{
                background: "linear-gradient(180deg, rgba(28,16,22,0.95) 0%, rgba(10,6,10,0.98) 100%)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderTop: "1.5px solid rgba(255,255,255,0.22)",
                boxShadow: "inset 0 1px 1.5px rgba(255,255,255,0.22), 0 20px 50px rgba(0,0,0,0.85)",
              }}
            >
              {/* Red top bar */}
              <div className="absolute top-0 left-0 w-full h-[3px]"
                style={{ background: "linear-gradient(to right, #FF0033, rgba(139,0,21,0.4))" }} />
              {/* Corner glow */}
              <div className="absolute top-0 left-0 w-32 h-32 pointer-events-none opacity-10"
                style={{ background: "radial-gradient(circle at top left, #FF0033, transparent 70%)" }} />
              {/* Specular */}
              <div className="absolute top-0 left-0 right-0 h-px pointer-events-none"
                style={{ background: "linear-gradient(to right, transparent 10%, rgba(255,255,255,0.3) 50%, transparent 90%)" }} />

              <h3 className="text-xl font-bold mb-2 text-white">Let's Build Something <span className="text-[#FF0033]">Amazing</span></h3>
              <p className="text-sm mb-7 leading-relaxed" style={{ color: "#B8B8B8" }}>
                Whether you have a project in mind, want to collaborate, or just want to say hi — my inbox is always open.
              </p>

              <div className="flex flex-col gap-3">
                <ContactInfoItem
                  icon={<FiMail size={18} />}
                  label="Email"
                  value="shivprakash.dev@gmail.com"
                  href="mailto:shivprakash.dev@gmail.com"
                />
                <ContactInfoItem
                  icon={<FaLinkedinIn size={18} />}
                  label="LinkedIn"
                  value="linkedin.com/in/shiv-prakash-984914324"
                  href="https://www.linkedin.com/in/shiv-prakash-984914324"
                />
                <ContactInfoItem
                  icon={<FaGithub size={18} />}
                  label="GitHub"
                  value="github.com/shivprakash-cse-27"
                  href="https://github.com/shivprakash-cse-27"
                />
              </div>

              {/* Availability badge */}
              <div className="mt-7 flex items-center gap-3 p-3 rounded-xl"
                style={{ background: "rgba(34,197,94,0.07)", border: "1px solid rgba(34,197,94,0.2)" }}>
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse flex-shrink-0" />
                <span className="text-sm font-medium" style={{ color: "#86efac" }}>
                  Currently available for freelance &amp; full-time opportunities
                </span>
              </div>
            </div>
          </motion.div>

          {/* ── Right: Contact Form ── */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={sectionInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            <div
              className="relative overflow-hidden rounded-2xl"
              style={{
                background: "linear-gradient(180deg, rgba(28,16,22,0.95) 0%, rgba(10,6,10,0.98) 100%)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderTop: "1.5px solid rgba(255,255,255,0.22)",
                boxShadow: "inset 0 1px 1.5px rgba(255,255,255,0.22), 0 20px 50px rgba(0,0,0,0.85)",
              }}
            >
              {/* Red top bar */}
              <div className="absolute top-0 left-0 w-full h-[3px]"
                style={{ background: "linear-gradient(to right, #FF0033, rgba(139,0,21,0.4))" }} />
              {/* Corner glow */}
              <div className="absolute top-0 left-0 w-32 h-32 pointer-events-none opacity-10"
                style={{ background: "radial-gradient(circle at top left, #FF0033, transparent 70%)" }} />
              {/* Specular */}
              <div className="absolute top-0 left-0 right-0 h-px pointer-events-none"
                style={{ background: "linear-gradient(to right, transparent 10%, rgba(255,255,255,0.3) 50%, transparent 90%)" }} />

              <div className="p-8">
                <h3 className="text-xl font-bold mb-7 text-white">
                  Send a <span className="text-[#FF0033]">Message</span>
                </h3>

                {/* ── Form ── */}
                <form ref={form} onSubmit={onSubmit} className="flex flex-col gap-5">

                  {/* Name row */}
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="First Name">
                      <input
                        type="text"
                        name="first_name"
                        placeholder="Shiv"
                        required
                        style={inputStyle}
                        onFocus={focusInput}
                        onBlur={blurInput}
                      />
                    </Field>
                    <Field label="Last Name">
                      <input
                        type="text"
                        name="last_name"
                        placeholder="Prakash"
                        required
                        style={inputStyle}
                        onFocus={focusInput}
                        onBlur={blurInput}
                      />
                    </Field>
                  </div>

                  {/* Email */}
                  <Field label="Email">
                    <input
                      type="email"
                      name="user_email"
                      placeholder="shiv@example.com"
                      required
                      style={inputStyle}
                      onFocus={focusInput}
                      onBlur={blurInput}
                    />
                  </Field>

                  {/* Subject */}
                  <Field label="Subject">
                    <input
                      type="text"
                      name="subject"
                      placeholder="What's this about?"
                      required
                      style={inputStyle}
                      onFocus={focusInput}
                      onBlur={blurInput}
                    />
                  </Field>

                  {/* Message */}
                  <Field
                    label="Message"
                    extra={
                      <span className="text-[11px]" style={{ color: "#666" }}>
                        {charCount} / 500
                      </span>
                    }
                  >
                    <textarea
                      name="message"
                      placeholder="Write your message here…"
                      rows={4}
                      maxLength={500}
                      required
                      onChange={(e) => setCharCount(e.target.value.length)}
                      style={{ ...inputStyle, resize: "none" }}
                      onFocus={focusInput}
                      onBlur={blurInput}
                    />
                  </Field>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full py-4 mt-1 font-bold text-sm flex items-center justify-center gap-2 rounded-xl transition-all duration-300"
                    style={{
                      background: status === "error"
                        ? "linear-gradient(135deg, #c53030, #7b0000)"
                        : "linear-gradient(135deg, #FF2E4F 0%, #9E0016 100%)",
                      color: "#ffffff",
                      boxShadow: status === "error"
                        ? "0 4px 24px rgba(197,48,48,0.4), inset 0 1px 1px rgba(255,255,255,0.2)"
                        : "0 4px 24px rgba(255,0,51,0.4), inset 0 1px 1px rgba(255,255,255,0.2)",
                      border: "none",
                      cursor: status === "loading" ? "not-allowed" : "pointer",
                      opacity: status === "loading" ? 0.7 : 1,
                    }}
                    onMouseEnter={(e) => {
                      if (status !== "loading") {
                        e.currentTarget.style.transform = "translateY(-2px) scale(1.02)";
                        e.currentTarget.style.boxShadow = "0 8px 32px rgba(255,0,51,0.55), inset 0 1px 1px rgba(255,255,255,0.25)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "none";
                      e.currentTarget.style.boxShadow = "0 4px 24px rgba(255,0,51,0.4), inset 0 1px 1px rgba(255,255,255,0.2)";
                    }}
                  >
                    {status === "loading" ? (
                      <><Spinner /><span>Sending…</span></>
                    ) : status === "error" ? (
                      <><FiAlertCircle size={16} /><span>Failed — try again</span></>
                    ) : (
                      <><SendIcon /><span>Send Message</span></>
                    )}
                  </button>

                </form>
              </div>

              {/* ── Success overlay ── */}
              <div
                className={[
                  "absolute inset-0 z-20 rounded-2xl",
                  "flex flex-col items-center justify-center gap-5 p-8",
                  "transition-opacity duration-500",
                  status === "success" ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
                ].join(" ")}
                style={{
                  background: "linear-gradient(180deg, rgba(14,8,12,0.98) 0%, rgba(8,4,8,0.99) 100%)",
                }}
              >
                <AnimatedCheck show={status === "success"} />
                <div
                  className={[
                    "text-center transition-all duration-500",
                    status === "success" ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3",
                  ].join(" ")}
                  style={{ transitionDelay: "1.1s" }}
                >
                  <h4 className="text-2xl font-bold mb-2 text-white">Message Sent! 🎉</h4>
                  <p className="text-sm" style={{ color: "#B8B8B8" }}>
                    Thanks for reaching out. I'll get back<br />to you as soon as possible.
                  </p>
                </div>
                <button
                  onClick={resetForm}
                  className={[
                    "mt-2 px-6 py-2.5 text-sm font-medium rounded-xl transition-all duration-300",
                    status === "success" ? "opacity-100" : "opacity-0",
                  ].join(" ")}
                  style={{
                    color: "#B8B8B8",
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    transitionDelay: "1.6s",
                    cursor: "pointer",
                  }}
                >
                  ← Send another message
                </button>
              </div>

            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;
