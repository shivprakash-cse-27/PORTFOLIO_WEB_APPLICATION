import { TONE_STYLES } from "./tokens";

const SectionHeader = ({
  eyebrow,
  title,
  accent,
  subtitle,
  tone = "indigo",
  align = "center",
}) => {
  const toneStyle = TONE_STYLES[tone] || TONE_STYLES.indigo;

  return (
    <div className={`mb-7 ${align === "center" ? "text-center" : "text-left"}`}>
      {eyebrow && (
        <span
          className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold tracking-[0.16em] uppercase border mb-2.5"
          style={toneStyle}
        >
          {eyebrow}
        </span>
      )}
      <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--mac-text-primary)] tracking-tight">
        {title}{" "}
        {accent && (
          <span className="bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#F43F5E] bg-clip-text text-transparent">
            {accent}
          </span>
        )}
      </h2>
      {subtitle && (
        <p
          className={`text-[var(--mac-text-secondary)] text-sm leading-relaxed mt-2 max-w-xl ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
