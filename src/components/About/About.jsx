import { motion } from "framer-motion";
import {
  FiDownload,
  FiCode,
  FiBriefcase,
  FiLayers,
  FiBookOpen,
  FiMail,
  FiSend,
} from "react-icons/fi";
import download from "../../assets/Shiv_Prakash_Resume.pdf";
import soundManager, { SOUND_EVENTS } from "../../audio/SoundManager";
import { SkillsInfo, education, experiences, projects } from "../../constants";
import Button from "../ui/Button";
import Card from "../ui/Card";
import IconTile from "../ui/IconTile";
import SectionHeader from "../ui/SectionHeader";
import { MOTION, TONE_STYLES } from "../ui/tokens";

const totalSkills = SkillsInfo.reduce(
  (sum, group) => sum + group.skills.length,
  0
);
const primaryEducation = education[0];

const revealAt = (delay = 0) => ({
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { ...MOTION.reveal, delay },
});

// eslint-disable-next-line react/prop-types
const About = ({ onOpenSection }) => {
  const highlights = [
    {
      icon: FiCode,
      tone: "indigo",
      value: `${projects.length}`,
      label: "Projects Completed",
      detail: "Full-stack & AI web apps",
    },
    {
      icon: FiBriefcase,
      tone: "coral",
      value: `${experiences.length}`,
      label: "Years Exp (Fresher)",
      detail: "Ready for entry-level roles",
    },
    {
      icon: FiLayers,
      tone: "violet",
      value: `${totalSkills}`,
      label: "Technical Skills",
      detail: `Across ${SkillsInfo.length} skill categories`,
    },
  ];

  return (
    <section
      id="about"
      className="relative w-full p-6 sm:p-8 lg:p-9"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: macOS Profile Summary Column */}
        <motion.aside
          {...revealAt(0)}
          className="lg:col-span-4"
          aria-label="Developer profile summary"
        >
          <Card className="p-5 sm:p-6">
            <div className="flex items-center gap-3.5 mb-5">
              <div
                aria-hidden="true"
                className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#6366F1] via-[#7C3AED] to-[#FF8577] p-[1px] shrink-0 shadow-[0_10px_24px_rgba(99,102,241,0.28)]"
              >
                <div className="w-full h-full rounded-[15px] bg-[var(--mac-window-bg)] flex items-center justify-center">
                  <span className="text-lg font-extrabold tracking-tight bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#F43F5E] bg-clip-text text-transparent">
                    SP
                  </span>
                </div>
              </div>

              <div className="min-w-0">
                <h3 className="text-lg font-bold text-[var(--mac-text-primary)] tracking-tight truncate">
                  Shiv Prakash
                </h3>
                <p className="text-xs font-medium text-[var(--mac-text-secondary)] truncate">
                  Full-Stack / MERN Developer
                </p>
                <span
                  className="mt-1.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold border"
                  style={TONE_STYLES.emerald}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                  Open to opportunities
                </span>
              </div>
            </div>

            {/* Profile Metadata Rows */}
            <div className="space-y-2.5 pt-4 border-t border-[var(--mac-card-border)] mb-5">
              {primaryEducation && (
                <div className="flex items-start gap-3">
                  <IconTile
                    icon={<FiBookOpen size={15} aria-hidden="true" />}
                    tone="indigo"
                    size="sm"
                  />
                  <div className="min-w-0">
                    <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[var(--mac-text-muted)]">
                      Education
                    </p>
                    <p className="text-xs font-semibold text-[var(--mac-text-primary)] leading-snug">
                      {primaryEducation.degree}
                    </p>
                    <p className="text-[11px] text-[var(--mac-text-muted)] leading-snug mt-0.5">
                      {primaryEducation.school} · {primaryEducation.date}
                    </p>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3">
                <IconTile
                  icon={<FiMail size={15} aria-hidden="true" />}
                  tone="sky"
                  size="sm"
                />
                <div className="min-w-0">
                  <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[var(--mac-text-muted)]">
                    Email
                  </p>
                  <a
                    href="mailto:shivprakash.dev@gmail.com"
                    onClick={() => soundManager.play(SOUND_EVENTS.BUTTON_CLICK)}
                    className="text-xs font-medium text-[var(--mac-text-secondary)] hover:text-[var(--mac-accent-indigo)] transition-colors break-all rounded
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                  >
                    shivprakash.dev@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Resume Download & Optional Quick Navigation */}
            <div className="space-y-2.5">
              <Button
                href={download}
                download="Shiv_Prakash_Resume.pdf"
                variant="coral"
                className="w-full"
              >
                <FiDownload size={15} aria-hidden="true" />
                <span>Download Resume</span>
              </Button>

              {typeof onOpenSection === "function" && (
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    disableSound
                    onClick={() => onOpenSection("experience")}
                  >
                    <FiBriefcase size={13} aria-hidden="true" />
                    <span>Experience</span>
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    disableSound
                    onClick={() => onOpenSection("contact")}
                  >
                    <FiSend size={13} aria-hidden="true" />
                    <span>Contact Me</span>
                  </Button>
                </div>
              )}
            </div>
          </Card>
        </motion.aside>

        {/* Right: Biography & Highlights Grid */}
        <div className="lg:col-span-8 flex flex-col gap-5">
          <motion.div {...revealAt(0.06)}>
            <SectionHeader
              eyebrow="About Me"
              title="Crafting High-Performance"
              accent="Web Applications"
              align="left"
              tone="indigo"
            />

            <Card className="p-5 sm:p-6 space-y-3.5">
              <p className="text-[var(--mac-text-primary)] text-sm sm:text-[15px] leading-relaxed">
                I&apos;m a passionate full-stack developer skilled in both
                frontend and backend development. I specialize in the MERN
                stack and modern technologies to build seamless, user-friendly,
                and high-performance web applications that scale effortlessly.
              </p>

              <p className="text-[var(--mac-text-secondary)] text-sm leading-relaxed">
                Whether building intuitive user interfaces in React and Next.js,
                crafting scalable APIs with Node.js and Express, or architecting
                robust database schemas with MongoDB and SQL, I focus on clean
                code, responsiveness, and delightful user experiences.
              </p>
            </Card>
          </motion.div>

          <motion.div
            {...revealAt(0.12)}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3.5"
          >
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.label} className="p-4 sm:p-5 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-3">
                    <IconTile
                      icon={<Icon size={18} aria-hidden="true" />}
                      tone={item.tone}
                      size="md"
                    />
                    <span className="text-2xl sm:text-[26px] font-extrabold text-[var(--mac-text-primary)] tracking-tight leading-none">
                      {item.value}
                    </span>
                  </div>
                  <div>
                    <div className="text-xs sm:text-sm font-semibold text-[var(--mac-text-primary)]">
                      {item.label}
                    </div>
                    <div className="text-[11px] text-[var(--mac-text-muted)] mt-0.5">
                      {item.detail}
                    </div>
                  </div>
                </Card>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
