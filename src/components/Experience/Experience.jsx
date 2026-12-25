/* eslint-disable react/prop-types */
import { motion } from "framer-motion";
import { experiences, education, projects, creations } from "../../constants";
import { MOTION, TONE_STYLES } from "../ui/tokens";
import SectionHeader from "../ui/SectionHeader";
import Card from "../ui/Card";
import IconTile from "../ui/IconTile";
import Button from "../ui/Button";
import {
  FiAward,
  FiBookOpen,
  FiBriefcase,
  FiCalendar,
  FiLayers,
  FiSend,
  FiTrendingUp,
} from "react-icons/fi";

const btechEntry = education.find((item) =>
  item.school.toLowerCase().includes("subharti")
);

const hackathonEntry = creations.find((item) =>
  item.title.toLowerCase().includes("vigyanotsav")
);

const featuredProjectNames = projects.slice(0, 3).map((item) => item.title);

const FRESHER_MILESTONES = [
  {
    id: "hackathon-2026",
    date: "2026",
    title: "AI Hackathon — VIGYANOTSAV 2026",
    organization: "Team Smart Judicial System · AI Solution",
    description:
      hackathonEntry?.description ||
      "Participated in AI Hackathon – VIGYANOTSAV 2026 and developed a Smart Judicial System, an AI-powered solution designed to improve judicial efficiency and transparency.",
    tags: ["Smart Judicial System", "AI Solution", "Team Collaboration"],
    tone: "coral",
    icon: <FiAward size={18} />,
  },
  {
    id: "btech-2023-2027",
    date: btechEntry ? btechEntry.date.replace("-", "–") : "2023 – 2027",
    title: btechEntry?.degree || "B.Tech in Computer Science Engineering",
    organization:
      btechEntry?.school || "Swami Vivekanand Subharti University",
    description:
      "Building core computer science foundations across Data Structures & Algorithms, OOP, databases, and full-stack web engineering.",
    tags: ["Computer Science", "DSA & OOP", "Full-Stack Web"],
    tone: "indigo",
    icon: <FiBookOpen size={18} />,
  },
  {
    id: "mern-portfolio-ongoing",
    date: "Ongoing",
    title: "Full-Stack MERN Portfolio",
    organization: `${projects.length} Deployed Projects · Production Builds`,
    description: `Designed, built, and deployed ${projects.length} full-stack web and AI applications including ${featuredProjectNames.join(
      ", "
    )}, and more.`,
    tags: featuredProjectNames,
    tone: "emerald",
    icon: <FiLayers size={18} />,
  },
];

const TimelineRow = ({
  index,
  tone = "indigo",
  icon,
  img,
  imgAlt,
  date,
  title,
  organization,
  description,
  tags = [],
}) => {
  const toneStyle = TONE_STYLES[tone] || TONE_STYLES.indigo;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...MOTION.reveal, delay: index * 0.06 }}
      className="relative pl-12 sm:pl-14"
    >
      <div className="absolute left-0 top-1.5 z-10">
        <IconTile
          icon={icon}
          tone={tone}
          size="md"
          className="ring-4 ring-[var(--mac-window-bg)]"
        />
      </div>

      <Card
        className="p-5 sm:p-6"
        style={{ borderColor: toneStyle.borderColor }}
      >
        <div className="flex flex-wrap items-start justify-between gap-3 mb-2.5">
          <div className="flex items-start gap-3 min-w-0">
            {img && (
              <div className="w-11 h-11 rounded-xl bg-white overflow-hidden shrink-0 border border-[var(--mac-card-border)]">
                <img
                  src={img}
                  alt={imgAlt || organization}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="min-w-0">
              <h3 className="text-base sm:text-lg font-bold text-[var(--mac-text-primary)] leading-snug">
                {title}
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-[var(--mac-text-secondary)] mt-0.5">
                {organization}
              </p>
            </div>
          </div>

          <span
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide border shrink-0"
            style={toneStyle}
          >
            <FiCalendar size={11} />
            <span>{date}</span>
          </span>
        </div>

        <p className="text-xs sm:text-sm text-[var(--mac-text-secondary)] leading-relaxed mb-3.5">
          {description}
        </p>

        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 text-[11px] rounded-full font-semibold bg-[var(--mac-surface-subtle)] border border-[var(--mac-card-border)] text-[var(--mac-text-secondary)]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </Card>
    </motion.div>
  );
};

const Experience = ({ onOpenSection }) => {
  const hasExperiences = experiences.length > 0;

  return (
    <section id="experience" className="relative p-6 sm:p-8 lg:p-10">
      <SectionHeader
        eyebrow={hasExperiences ? "Career Timeline" : "0 Years Experience · Fresher"}
        title={hasExperiences ? "Work" : "Experience &"}
        accent={hasExperiences ? "Experience" : "Milestones"}
        subtitle={
          hasExperiences
            ? "Roles, organizations, and engineering work delivered across full-stack projects."
            : "A transparent timeline of real academic, hackathon, and full-stack engineering milestones as a fresher developer."
        }
        tone="emerald"
      />

      <div className="max-w-3xl mx-auto">
        {!hasExperiences && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={MOTION.reveal}
            className="mb-7"
          >
            <Card
              className="p-4 sm:p-5"
              style={{
                borderColor: TONE_STYLES.emerald.borderColor,
                backgroundColor: TONE_STYLES.emerald.backgroundColor,
              }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <IconTile
                    icon={<FiTrendingUp size={18} />}
                    tone="emerald"
                    size="md"
                  />
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-bold text-[var(--mac-text-primary)]">
                      0 Years Experience · Fresher · Open to Full-Stack / MERN Roles
                    </p>
                    <p className="text-xs text-[var(--mac-text-secondary)] mt-0.5">
                      No prior formal employment listed yet — ready to contribute to production teams.
                    </p>
                  </div>
                </div>

                <Button
                  variant="coral"
                  size="sm"
                  href="#contact"
                  onClick={(e) => {
                    if (onOpenSection) {
                      e.preventDefault();
                      onOpenSection("contact");
                    }
                  }}
                  className="shrink-0"
                >
                  <FiSend size={13} />
                  <span>Get In Touch</span>
                </Button>
              </div>
            </Card>
          </motion.div>
        )}

        <div className="relative">
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            transition={MOTION.reveal}
            style={{ transformOrigin: "top" }}
            className="absolute left-5 top-2 bottom-2 w-px bg-gradient-to-b from-emerald-400/60 via-indigo-400/40 to-transparent"
          />

          <div className="space-y-5">
            {hasExperiences
              ? experiences.map((exp, index) => (
                  <TimelineRow
                    key={exp.id}
                    index={index}
                    tone="emerald"
                    icon={<FiBriefcase size={17} />}
                    img={exp.img}
                    imgAlt={exp.company}
                    date={exp.date}
                    title={exp.role}
                    organization={exp.company}
                    description={exp.desc}
                    tags={exp.skills}
                  />
                ))
              : FRESHER_MILESTONES.map((milestone, index) => (
                  <TimelineRow
                    key={milestone.id}
                    index={index}
                    tone={milestone.tone}
                    icon={milestone.icon}
                    date={milestone.date}
                    title={milestone.title}
                    organization={milestone.organization}
                    description={milestone.description}
                    tags={milestone.tags}
                  />
                ))}
          </div>
        </div>

        {!hasExperiences && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...MOTION.reveal, delay: 0.18 }}
            className="mt-7 flex justify-center"
          >
            <Button
              variant="coral"
              size="lg"
              href="#contact"
              onClick={(e) => {
                if (onOpenSection) {
                  e.preventDefault();
                  onOpenSection("contact");
                }
              }}
            >
              <FiSend size={15} />
              <span>Get In Touch</span>
            </Button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Experience;
