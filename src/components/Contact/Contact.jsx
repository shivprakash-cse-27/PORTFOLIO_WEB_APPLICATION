/* eslint-disable react/prop-types */
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  FiAlertCircle,
  FiArrowLeft,
  FiArrowUpRight,
  FiMail,
  FiMessageSquare,
  FiSend,
} from "react-icons/fi";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import soundManager, { SOUND_EVENTS } from "../../audio/SoundManager";
import { MOTION, TONE_STYLES } from "../ui/tokens";
import SectionHeader from "../ui/SectionHeader";
import Card from "../ui/Card";
import IconTile from "../ui/IconTile";
import Button from "../ui/Button";

const AnimatedCheck = ({ show }) => (
  <svg viewBox="0 0 80 80" className="w-20 h-20" fill="none" aria-hidden="true">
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
  <svg
    className="animate-spin w-4 h-4"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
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

const ContactInfoItem = ({ icon, tone, label, value, href }) => {
  const isExternal = href?.startsWith("http");

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      onClick={() => soundManager.play(SOUND_EVENTS.BUTTON_CLICK)}
      className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[var(--mac-surface-subtle)] border border-[var(--mac-card-border)]
        hover:border-[var(--mac-accent-indigo-border)] hover:bg-[var(--mac-surface-hover)] transition-all duration-150 active:scale-[0.985]
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--mac-window-bg)]"
    >
      <div className="flex items-center gap-3 min-w-0">
        <IconTile icon={icon} tone={tone} size="md" />
        <div className="min-w-0">
          <p className="text-[10.5px] font-bold uppercase tracking-widest text-[var(--mac-text-muted)]">
            {label}
          </p>
          <p className="text-xs sm:text-sm font-medium text-[var(--mac-text-primary)] truncate">
            {value}
          </p>
        </div>
      </div>
      <FiArrowUpRight size={15} className="text-[var(--mac-text-muted)] shrink-0" aria-hidden="true" />
    </a>
  );
};

const Field = ({ htmlFor, label, error, extra, children }) => (
  <div className="flex flex-col gap-1.5">
    <div className="flex items-center justify-between gap-2">
      <label
        htmlFor={htmlFor}
        className="text-[11px] font-bold uppercase tracking-widest text-[var(--mac-text-secondary)]"
      >
        {label}
      </label>
      {extra}
    </div>
    {children}
    {error && (
      <p id={`${htmlFor}-error`} role="alert" className="text-xs text-[var(--mac-accent-coral)]">
        {error}
      </p>
    )}
  </div>
);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateFieldValue = (name, value) => {
  const trimmed = value.trim();
  if (!trimmed) {
    switch (name) {
      case "first_name":
        return "First name is required.";
      case "last_name":
        return "Last name is required.";
      case "user_email":
        return "Email address is required.";
      case "subject":
        return "Subject is required.";
      case "message":
        return "Message is required.";
      default:
        return "This field is required.";
    }
  }
  if (name === "user_email" && !EMAIL_PATTERN.test(trimmed)) {
    return "Please enter a valid email address.";
  }
  if (name === "message" && value.length > 500) {
    return "Message must be 500 characters or fewer.";
  }
  return "";
};

const getInputClass = (hasError) =>
  `w-full px-3.5 py-2.5 rounded-xl text-sm bg-[var(--mac-input-bg)] text-[var(--mac-text-primary)] placeholder:text-[var(--mac-text-muted)] border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 ${
    hasError
      ? "border-rose-500/80 focus-visible:border-rose-500 focus-visible:ring-rose-500/30"
      : "border-[var(--mac-input-border)] focus-visible:border-[var(--mac-accent-coral)] focus-visible:ring-[var(--mac-accent-coral-border)]"
  }`;

const Contact = () => {
  const form = useRef(null);
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [charCount, setCharCount] = useState(0);

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    if (name === "message") {
      setCharCount(value.length);
    }
    if (status === "error") {
      setStatus("idle");
      setErrorMessage("");
    }
    if (fieldErrors[name]) {
      const nextErr = validateFieldValue(name, value);
      setFieldErrors((prev) => ({ ...prev, [name]: nextErr }));
    }
  };

  const handleFieldBlur = (e) => {
    const { name, value } = e.target;
    if (value.length > 0) {
      const nextErr = validateFieldValue(name, value);
      setFieldErrors((prev) => ({ ...prev, [name]: nextErr }));
    }
  };

  const handleFieldInvalid = (e) => {
    const { name, value, validationMessage } = e.target;
    const customErr = validateFieldValue(name, value) || validationMessage;
    setFieldErrors((prev) => ({ ...prev, [name]: customErr }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const formEl = e.target;
    const formData = new FormData(formEl);

    const nextErrors = {};
    for (const fieldName of [
      "first_name",
      "last_name",
      "user_email",
      "subject",
      "message",
    ]) {
      const err = validateFieldValue(
        fieldName,
        String(formData.get(fieldName) || "")
      );
      if (err) nextErrors[fieldName] = err;
    }

    if (Object.keys(nextErrors).length > 0) {
      soundManager.play(SOUND_EVENTS.ERROR);
      setFieldErrors(nextErrors);
      setStatus("error");
      setErrorMessage("Please complete all required fields accurately before sending.");
      const firstInvalidName = Object.keys(nextErrors)[0];
      formEl.elements[firstInvalidName]?.focus();
      return;
    }

    setFieldErrors({});
    setErrorMessage("");
    setStatus("loading");

    formData.append("access_key", import.meta.env.VITE_WEB3FORMS_KEY);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        soundManager.play(SOUND_EVENTS.SUCCESS);
        setStatus("success");
        formEl.reset();
        setCharCount(0);
      } else {
        throw new Error(data.message || "Submission failed");
      }
    } catch {
      soundManager.play(SOUND_EVENTS.ERROR);
      setStatus("error");
      setErrorMessage(
        "Unable to send right now. Please try again or email shivprakash.dev@gmail.com directly."
      );
    }
  };

  const resetForm = () => {
    setStatus("idle");
    setErrorMessage("");
    setFieldErrors({});
  };

  return (
    <motion.section
      id="contact"
      className="relative p-6 sm:p-8 lg:p-10"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={MOTION.reveal}
    >
      <SectionHeader
        eyebrow="Let's Connect"
        title="Get In"
        accent="Touch"
        subtitle="Reach out directly via Mail, LinkedIn, GitHub, or compose a message right here."
        tone="coral"
      />

      <Card className="overflow-hidden max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[var(--mac-card-border)]">
          {/* Left Pane: macOS Messages/Mail Sidebar */}
          <div className="lg:col-span-5 bg-[var(--mac-sidebar-bg)] p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-[var(--mac-card-border)]">
                <div className="flex items-center gap-2.5">
                  <IconTile
                    icon={<FiMail size={16} />}
                    tone="coral"
                    size="sm"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-[var(--mac-text-primary)] leading-tight">
                      Contact Channels
                    </h3>
                    <p className="text-[11px] text-[var(--mac-text-muted)]">
                      Direct inbox &amp; profiles
                    </p>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10.5px] font-semibold bg-[var(--mac-surface-subtle)] border border-[var(--mac-card-border)] text-[var(--mac-text-secondary)]">
                  3 links
                </span>
              </div>

              <p className="text-xs sm:text-sm leading-relaxed text-[var(--mac-text-secondary)] mb-4">
                Whether you have a full-stack role, project idea, or collaboration in mind — my inbox is always open.
              </p>

              <div className="flex flex-col gap-2.5">
                <ContactInfoItem
                  icon={<FiMail size={16} />}
                  tone="coral"
                  label="Email"
                  value="shivprakash.dev@gmail.com"
                  href="mailto:shivprakash.dev@gmail.com"
                />
                <ContactInfoItem
                  icon={<FaLinkedinIn size={16} />}
                  tone="sky"
                  label="LinkedIn"
                  value="linkedin.com/in/shiv-prakash-984914324"
                  href="https://www.linkedin.com/in/shiv-prakash-984914324"
                />
                <ContactInfoItem
                  icon={<FaGithub size={16} />}
                  tone="violet"
                  label="GitHub"
                  value="github.com/shivprakash-cse-27"
                  href="https://github.com/shivprakash-cse-27"
                />
              </div>
            </div>

            <div
              className="flex items-center gap-3 p-3.5 rounded-xl border"
              style={TONE_STYLES.emerald}
            >
              <span
                aria-hidden="true"
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: "var(--mac-accent-emerald)" }}
              />
              <span className="text-xs sm:text-sm font-medium">
                Currently available for freelance &amp; full-time opportunities
              </span>
            </div>
          </div>

          {/* Right Pane: macOS Mail Compose Sheet */}
          <div className="lg:col-span-7 relative p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-[var(--mac-card-border)]">
              <div className="flex items-center gap-2.5">
                <IconTile
                  icon={<FiMessageSquare size={15} />}
                  tone="indigo"
                  size="sm"
                />
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-[var(--mac-text-primary)] leading-tight">
                    New Message
                  </h3>
                  <p className="text-[11px] text-[var(--mac-text-muted)]">
                    To: shivprakash.dev@gmail.com
                  </p>
                </div>
              </div>
              <span
                className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold border"
                style={TONE_STYLES.indigo}
              >
                Web3Forms
              </span>
            </div>

            <form
              ref={form}
              onSubmit={onSubmit}
              className="flex flex-col gap-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <Field
                  htmlFor="contact-first-name"
                  label="First Name"
                  error={fieldErrors.first_name}
                >
                  <input
                    id="contact-first-name"
                    type="text"
                    name="first_name"
                    placeholder="Shiv"
                    required
                    aria-invalid={Boolean(fieldErrors.first_name)}
                    aria-describedby={
                      fieldErrors.first_name
                        ? "contact-first-name-error"
                        : undefined
                    }
                    onChange={handleFieldChange}
                    onBlur={handleFieldBlur}
                    onInvalid={handleFieldInvalid}
                    className={getInputClass(Boolean(fieldErrors.first_name))}
                  />
                </Field>

                <Field
                  htmlFor="contact-last-name"
                  label="Last Name"
                  error={fieldErrors.last_name}
                >
                  <input
                    id="contact-last-name"
                    type="text"
                    name="last_name"
                    placeholder="Prakash"
                    required
                    aria-invalid={Boolean(fieldErrors.last_name)}
                    aria-describedby={
                      fieldErrors.last_name
                        ? "contact-last-name-error"
                        : undefined
                    }
                    onChange={handleFieldChange}
                    onBlur={handleFieldBlur}
                    onInvalid={handleFieldInvalid}
                    className={getInputClass(Boolean(fieldErrors.last_name))}
                  />
                </Field>
              </div>

              <Field
                htmlFor="contact-email"
                label="Email"
                error={fieldErrors.user_email}
              >
                <input
                  id="contact-email"
                  type="email"
                  name="user_email"
                  placeholder="shiv@example.com"
                  required
                  aria-invalid={Boolean(fieldErrors.user_email)}
                  aria-describedby={
                    fieldErrors.user_email ? "contact-email-error" : undefined
                  }
                  onChange={handleFieldChange}
                  onBlur={handleFieldBlur}
                  onInvalid={handleFieldInvalid}
                  className={getInputClass(Boolean(fieldErrors.user_email))}
                />
              </Field>

              <Field
                htmlFor="contact-subject"
                label="Subject"
                error={fieldErrors.subject}
              >
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder="What's this about?"
                  required
                  aria-invalid={Boolean(fieldErrors.subject)}
                  aria-describedby={
                    fieldErrors.subject ? "contact-subject-error" : undefined
                  }
                  onChange={handleFieldChange}
                  onBlur={handleFieldBlur}
                  onInvalid={handleFieldInvalid}
                  className={getInputClass(Boolean(fieldErrors.subject))}
                />
              </Field>

              <Field
                htmlFor="contact-message"
                label="Message"
                error={fieldErrors.message}
                extra={
                  <span className="text-[11px] font-medium text-[var(--mac-text-muted)]">
                    {charCount} / 500
                  </span>
                }
              >
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Write your message here…"
                  rows={4}
                  maxLength={500}
                  required
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={
                    fieldErrors.message ? "contact-message-error" : undefined
                  }
                  onChange={handleFieldChange}
                  onBlur={handleFieldBlur}
                  onInvalid={handleFieldInvalid}
                  className={`${getInputClass(Boolean(fieldErrors.message))} resize-none`}
                />
              </Field>

              {status === "error" && errorMessage && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3 rounded-xl border text-xs"
                  style={TONE_STYLES.coral}
                >
                  <FiAlertCircle size={16} className="shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <Button
                type="submit"
                variant="coral"
                size="lg"
                disabled={status === "loading"}
                className={`w-full mt-1 ${
                  status === "error"
                    ? "!from-red-600 !to-red-800 !shadow-[0_6px_22px_rgba(220,38,38,0.35)]"
                    : ""
                }`}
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
                    <FiSend size={15} />
                    <span>Send Message</span>
                  </>
                )}
              </Button>
            </form>

            {/* Success overlay */}
            <div
              aria-hidden={status !== "success"}
              style={{ backgroundColor: "var(--mac-overlay-bg)" }}
              className={`absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 p-8 mac-glass-overlay transition-opacity duration-300 ${
                status === "success"
                  ? "opacity-100 pointer-events-auto"
                  : "opacity-0 pointer-events-none"
              }`}
            >
              <AnimatedCheck show={status === "success"} />
              <div className="text-center">
                <h4 className="text-2xl font-bold mb-1.5 text-[var(--mac-text-primary)]">
                  Message Sent!
                </h4>
                <p className="text-sm text-[var(--mac-text-secondary)]">
                  Thanks for reaching out. I&apos;ll get back to you as soon as possible.
                </p>
              </div>
              <Button
                type="button"
                variant="secondary"
                size="md"
                onClick={resetForm}
                tabIndex={status === "success" ? 0 : -1}
                className="mt-2"
              >
                <FiArrowLeft size={14} />
                <span>Send another message</span>
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </motion.section>
  );
};

export default Contact;
