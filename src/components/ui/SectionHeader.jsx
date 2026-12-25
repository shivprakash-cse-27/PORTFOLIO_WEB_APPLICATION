import { TONE_STYLES } from "./tokens";

const SectionHeader = ({
  eyebrow,
  title,
  accent,
  subtitle,
  tone = "indigo",
  align = "center",
}) => {
  const badgeCls = TONE_STYLES[tone]?.badge || TONE_STYLES.indigo.badge;

  return (
    <div className={`mb-7 ${align === "center" ? "text-center" : "text-left"}`}>
      {eyebrow && (
        <span
          className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold tracking-[0.16em] uppercase border mb-2.5 ${badgeCls}`}
        >
          {eyebrow}
        </span>
      )}
      <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
        {title}{" "}
        {accent && (
          <span className="bg-gradient-to-r from-[#818CF8] via-[#A78BFA] to-[#FF8577] bg-clip-text text-transparent">
            {accent}
          </span>
        )}
      </h2>
      {subtitle && (
        <p
          className={`text-slate-300/85 text-sm leading-relaxed mt-2 max-w-xl ${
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
