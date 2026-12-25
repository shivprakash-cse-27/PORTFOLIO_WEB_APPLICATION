import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiAlertCircle } from "react-icons/fi";
import { FaLinkedinIn, FaGithub } from "react-icons/fa6";

const AnimatedCheck = ({ show }) => (
  <svg viewBox="0 0 80 80" className="w-20 h-20" fill="none">
    <circle
      cx="40"
      cy="40"
      r="34"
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

const Spinner = () => (
  <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
    <circle
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
      className="opacity-25"
    />
    <path
      fill="currentColor"
      className="opacity-75"
      d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
    />
  </svg>
);

const SendIcon = () => (
  <svg
    className="w-4 h-4"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
);

const ContactInfoItem = ({ icon, label, value, href }) => (
  <a
    href={href}
    target={href?.startsWith("http") ? "_blank" : undefined}
    rel="noopener noreferrer"
    className="flex items-center gap-3.5 group p-3.5 rounded-xl bg-white/[0.04] border border-white/10
      hover:border-[#FF8577]/45 hover:bg-white/[0.07] transition-all duration-200
      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8577]"
  >
    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-[#FF8577]/20 to-[#8B5CF6]/20 border border-white/15 text-[#FF8577]">
      {icon}
    </div>
    <div className="min-w-0">
      <p className="text-[10.5px] font-semibold uppercase tracking-widest text-slate-400">
        {label}
      </p>
      <p className="text-xs sm:text-sm font-medium text-slate-100 truncate">
        {value}
      </p>
    </div>
  </a>
);

const Field = ({ htmlFor, label, children, extra }) => (
  <div className="flex flex-col gap-1.5">
    <div className="flex items-center justify-between">
      <label
        htmlFor={htmlFor}
        className="text-[11px] font-bold uppercase tracking-widest text-slate-400"
      >
        {label}
      </label>
      {extra}
    </div>
    {children}
  </div>
);

const inputClass =
  "w-full px-3.5 py-2.5 rounded-xl text-sm text-white placeholder:text-slate-500 bg-white/[0.05] border border-white/12 focus:border-[#FF8577]/70 focus:bg-white/[0.08] focus:outline-none focus:ring-2 focus:ring-[#FF8577]/25 transition-all duration-200";

const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState("idle");
  const [charCount, setCharCount] = useState(0);

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    const formData = new FormData(e.target);
    formData.append("access_key", import.meta.env.VITE_WEB3FORMS_KEY);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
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

  return (
    <motion.section
      id="contact"
      className="relative p-6 sm:p-8 lg:p-10"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="text-center mb-8">
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] font-bold tracking-[0.2em] uppercase text-[#FF8577] bg-[#FF8577]/15 border border-[#FF8577]/30 mb-3">
          Let&apos;s Connect
        </span>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
          Get In{" "}
          <span className="bg-gradient-to-r from-[#FF8577] to-[#C084FC] bg-clip-text text-transparent">
            Touch
          </span>
        </h2>
        <p className="text-slate-400 text-sm max-w-lg mx-auto leading-relaxed">
          I&apos;d love to hear from you — reach out for any opportunities, collaborations, or questions!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* Left: Contact Info */}
        <div className="rounded-2xl p-5 sm:p-6 bg-white/[0.04] border border-white/12">
          <h3 className="text-lg sm:text-xl font-bold mb-2 text-white">
            Let&apos;s Build Something{" "}
            <span className="text-[#FF8577]">Amazing</span>
          </h3>
          <p className="text-xs sm:text-sm mb-5 leading-relaxed text-slate-300">
            Whether you have a project in mind, want to collaborate, or just want to say hi — my inbox is always open.
          </p>

          <div className="flex flex-col gap-3">
            <ContactInfoItem
              icon={<FiMail size={17} />}
              label="Email"
              value="shivprakash.dev@gmail.com"
              href="mailto:shivprakash.dev@gmail.com"
            />
            <ContactInfoItem
              icon={<FaLinkedinIn size={17} />}
              label="LinkedIn"
              value="linkedin.com/in/shiv-prakash-984914324"
              href="https://www.linkedin.com/in/shiv-prakash-984914324"
            />
            <ContactInfoItem
              icon={<FaGithub size={17} />}
              label="GitHub"
              value="github.com/shivprakash-cse-27"
              href="https://github.com/shivprakash-cse-27"
            />
          </div>

          <div className="mt-5 flex items-center gap-3 p-3 rounded-xl bg-emerald-500/10 border border-emerald-400/25">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
            <span className="text-xs sm:text-sm font-medium text-emerald-200">
              Currently available for freelance &amp; full-time opportunities
            </span>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="relative overflow-hidden rounded-2xl bg-white/[0.04] border border-white/12">
          <div className="p-5 sm:p-6">
            <h3 className="text-lg sm:text-xl font-bold mb-5 text-white">
              Send a <span className="text-[#FF8577]">Message</span>
            </h3>

            <form
              ref={form}
              onSubmit={onSubmit}
              className="flex flex-col gap-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Field htmlFor="contact-first-name" label="First Name">
                  <input
                    id="contact-first-name"
                    type="text"
                    name="first_name"
                    placeholder="Shiv"
                    required
                    className={inputClass}
                  />
                </Field>
                <Field htmlFor="contact-last-name" label="Last Name">
                  <input
                    id="contact-last-name"
                    type="text"
                    name="last_name"
                    placeholder="Prakash"
                    required
                    className={inputClass}
                  />
                </Field>
              </div>

              <Field htmlFor="contact-email" label="Email">
                <input
                  id="contact-email"
                  type="email"
                  name="user_email"
                  placeholder="shiv@example.com"
                  required
                  className={inputClass}
                />
              </Field>

              <Field htmlFor="contact-subject" label="Subject">
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder="What's this about?"
                  required
                  className={inputClass}
                />
              </Field>

              <Field
                htmlFor="contact-message"
                label="Message"
                extra={
                  <span className="text-[11px] text-slate-400">
                    {charCount} / 500
                  </span>
                }
              >
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Write your message here…"
                  rows={3}
                  maxLength={500}
                  required
                  onChange={(e) => setCharCount(e.target.value.length)}
                  className={`${inputClass} resize-none`}
                />
              </Field>

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full py-3.5 mt-1 font-semibold text-sm flex items-center justify-center gap-2 rounded-xl text-white
                  transition-all duration-200 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                style={{
                  background:
                    status === "error"
                      ? "linear-gradient(135deg, #dc2626, #991b1b)"
                      : "linear-gradient(135deg, #FF6B7A 0%, #E11D48 100%)",
                  boxShadow: "0 6px 22px rgba(244, 63, 94, 0.35)",
                }}
              >
                {status === "loading" ? (
                  <>
                    <Spinner />
                    <span>Sending…</span>
                  </>
                ) : status === "error" ? (
                  <>
                    <FiAlertCircle size={16} />
                    <span>Failed — try again</span>
                  </>
                ) : (
                  <>
                    <SendIcon />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Success overlay */}
          <div
            className={[
              "absolute inset-0 z-20 rounded-2xl flex flex-col items-center justify-center gap-4 p-8 transition-opacity duration-300 bg-[#0b1022]/98",
              status === "success"
                ? "opacity-100 pointer-events-auto"
                : "opacity-0 pointer-events-none",
            ].join(" ")}
          >
            <AnimatedCheck show={status === "success"} />
            <div className="text-center">
              <h4 className="text-2xl font-bold mb-1.5 text-white">
                Message Sent!
              </h4>
              <p className="text-sm text-slate-300">
                Thanks for reaching out. I&apos;ll get back to you as soon as possible.
              </p>
            </div>
            <button
              type="button"
              onClick={resetForm}
              className="mt-2 px-5 py-2.5 text-sm font-medium rounded-xl text-slate-200 bg-white/10 hover:bg-white/15 border border-white/15 transition-all cursor-pointer"
            >
              ← Send another message
            </button>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;
