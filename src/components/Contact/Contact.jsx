import React, { useRef, useState } from "react";
import { useTheme } from "../../context/ThemeContext";

// ── Animated SVG Checkmark ───────────────────────────────────────────────────
const AnimatedCheck = ({ show }) => (
  <svg viewBox="0 0 80 80" className="w-20 h-20" fill="none">
    <circle
      cx="40" cy="40" r="34"
      stroke="var(--color-success)"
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
      stroke="var(--color-success)"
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

// ── Spinner ──────────────────────────────────────────────────────────────────
const Spinner = () => (
  <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
    <path fill="currentColor" className="opacity-75" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
  </svg>
);

// ── Send Icon ────────────────────────────────────────────────────────────────
const SendIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
);

// ── Field wrapper ────────────────────────────────────────────────────────────
const Field = ({ label, children, extra }) => (
  <div className="flex flex-col gap-1.5 group">
    <div className="flex items-center justify-between">
      <label
        className="text-[11px] font-semibold uppercase tracking-widest transition-colors duration-200"
        style={{ color: "var(--color-text-muted)" }}
      >
        {label}
      </label>
      {extra}
    </div>
    {children}
  </div>
);

// ── Main Component ───────────────────────────────────────────────────────────
const Contact = () => {
  const form = useRef();
  const { theme } = useTheme();

  const [status, setStatus]     = useState("idle"); // idle | loading | success | error
  const [charCount, setCharCount] = useState(0);

  // Derive per-theme accent for the top card stripe & focus ring
  const isLight        = theme === "light";
  const isNeumorphism  = theme === "neumorphism";
  const isDarkNeu      = theme === "dark-neumorphism";
  const isCyberpunk    = theme === "cyberpunk";
  const isGlass        = theme === "glassmorphism-dark";

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    const formData = new FormData(e.target);
    formData.append("access_key", "01cafc28-79e3-422a-b2f1-32a7e5e51c0d");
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

  // ── Input class — uses .input-neumorphic from global CSS + token colors ──
  const inputBase = [
    "input-neumorphic",
    "w-full text-sm transition-all duration-200",
    "focus:outline-none",
  ].join(" ");

  // Focus ring color via inline style (token-aware)
  const inputStyle = {
    color:           "var(--color-text-primary)",
    caretColor:      "var(--color-primary)",
    backgroundColor: "var(--color-surface-alt)",
  };

  return (
    <section
      id="contact"
      className="relative flex flex-col items-center justify-center py-24 px-6 md:px-[7vw] lg:px-[20vw] overflow-hidden"
    >
      {/* ── Ambient background glow ── */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[520px] h-[520px] rounded-full opacity-[0.07] blur-3xl"
          style={{ background: "radial-gradient(circle, var(--gradient-hero-from), var(--gradient-hero-to))" }}
        />
      </div>

      {/* ── Section heading ── */}
      <div className="text-center mb-14">
        <p
          className="text-[11px] font-bold tracking-[0.3em] uppercase mb-3"
          style={{ color: "var(--color-primary)" }}
        >
          Let's talk
        </p>

        <h2
          className="text-4xl md:text-5xl font-bold tracking-tight"
          style={{ color: "var(--color-text-primary)" }}
        >
          CONTACT
        </h2>

        {/* Decorative rule */}
        <div className="flex items-center justify-center gap-2 mt-4">
          <div
            className="h-px w-10"
            style={{ background: "linear-gradient(to right, transparent, var(--color-primary))" }}
          />
          <div
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: "var(--color-primary)" }}
          />
          <div
            className="h-px w-10"
            style={{ background: "linear-gradient(to left, transparent, var(--color-primary))" }}
          />
        </div>

        <p className="mt-5 text-base font-semibold" style={{ color: "var(--color-text-muted)" }}>
          I'd love to hear from you — reach out for any opportunities or questions!
        </p>
      </div>

      {/* ── Card ── */}
      <div className="card-surface relative w-full max-w-md overflow-hidden">

        {/* Top gradient stripe */}
        <div
          className="h-[3px] w-full"
          style={{ background: "linear-gradient(to right, var(--gradient-hero-from), var(--gradient-hero-to))" }}
        />

        <div className="p-8">

          {/* Card title */}
          <h3
            className="text-xl font-bold text-center mb-8"
            style={{ color: "var(--color-text-primary)" }}
          >
            Connect With Me <span className="ml-1" role="img" aria-label="rocket">🚀</span>
          </h3>

          {/* ── Form ── */}
          <form ref={form} onSubmit={onSubmit} className="flex flex-col gap-5">

            {/* Name row */}
            <div className="grid grid-cols-2 gap-3">
              <Field label="First Name">
                <input
                  type="text"
                  name="first_name"
                  placeholder="Alex"
                  required
                  className={inputBase}
                  style={inputStyle}
                />
              </Field>
              <Field label="Last Name">
                <input
                  type="text"
                  name="last_name"
                  placeholder="Smith"
                  required
                  className={inputBase}
                  style={inputStyle}
                />
              </Field>
            </div>

            {/* Email */}
            <Field label="Email">
              <input
                type="email"
                name="user_email"
                placeholder="alex@example.com"
                required
                className={inputBase}
                style={inputStyle}
              />
            </Field>

            {/* Subject */}
            <Field label="Subject">
              <input
                type="text"
                name="subject"
                placeholder="What's this about?"
                required
                className={inputBase}
                style={inputStyle}
              />
            </Field>

            {/* Message + char counter */}
            <Field
              label="Message"
              extra={
                <span className="text-[11px]" style={{ color: "var(--color-text-muted)" }}>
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
                className={inputBase + " resize-none"}
                style={{ ...inputStyle, borderRadius: "10px" }}
              />
            </Field>

            {/* ── Submit button ── */}
            <button
              type="submit"
              disabled={status === "loading"}
              className={[
                "btn-neumorphic",
                "w-full py-4 mt-1 font-bold text-sm",
                "flex items-center justify-center gap-2",
                "transition-all duration-300",
                status !== "loading"
                  ? "hover:scale-[1.02] hover:brightness-110 active:scale-95"
                  : "opacity-70 cursor-not-allowed",
              ].join(" ")}
              style={{
                background: status === "error"
                  ? "linear-gradient(to right, var(--color-error), #c53030)"
                  : "linear-gradient(to right, var(--gradient-hero-from), var(--gradient-hero-to))",
                color: "#ffffff",
                boxShadow: "var(--shadow-button)",
              }}
            >
              {status === "loading" ? (
                <><Spinner /><span>Sending…</span></>
              ) : status === "error" ? (
                <><span>⚠️</span><span>Failed — try again</span></>
              ) : (
                <><SendIcon /><span>Send Message</span></>
              )}
            </button>

          </form>
        </div>

        {/* ── Success overlay ── */}
        <div
          className={[
            "absolute inset-0 z-20",
            "flex flex-col items-center justify-center gap-5 p-8",
            "transition-opacity duration-500",
            status === "success" ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
          ].join(" ")}
          style={{ backgroundColor: "var(--color-surface)" }}
        >
          {/* Animated checkmark */}
          <AnimatedCheck show={status === "success"} />

          {/* Text — staggered fade-in via transitionDelay */}
          <div
            className={[
              "text-center transition-all duration-500",
              status === "success" ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3",
            ].join(" ")}
            style={{ transitionDelay: "1.1s" }}
          >
            <h4
              className="text-2xl font-bold mb-2"
              style={{ color: "var(--color-text-primary)" }}
            >
              Message Sent! 🎉
            </h4>
            <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
              Thanks for reaching out. I'll get back<br />to you as soon as possible.
            </p>
          </div>

          {/* Reset button */}
          <button
            onClick={resetForm}
            className={[
              "btn-neumorphic mt-2 px-6 py-2.5 text-sm font-medium",
              "transition-all duration-300",
              status === "success" ? "opacity-100" : "opacity-0",
            ].join(" ")}
            style={{
              color:           "var(--color-text-secondary)",
              transitionDelay: "1.6s",
            }}
          >
            ← Send another message
          </button>
        </div>

      </div>
    </section>
  );
};

export default Contact;