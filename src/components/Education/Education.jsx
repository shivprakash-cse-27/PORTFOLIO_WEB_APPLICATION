import { motion } from "framer-motion";
import { education } from "../../constants";
import { MOTION, TONE_STYLES } from "../ui/tokens";
import SectionHeader from "../ui/SectionHeader";
import Card from "../ui/Card";
import IconTile from "../ui/IconTile";
import { FiAward, FiBookOpen, FiCalendar } from "react-icons/fi";

const Education = () => {
  return (
    <section id="education" className="relative p-6 sm:p-8 lg:p-10">
      <SectionHeader
        eyebrow="Academic Background"
        title="My"
        accent="Education"
        subtitle="My academic journey has shaped my technical foundation and passion for building impactful software."
        tone="indigo"
      />

      <div className="relative max-w-3xl mx-auto">
        <motion.div
          aria-hidden="true"
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={MOTION.reveal}
          style={{ transformOrigin: "top" }}
          className="absolute left-5 top-2 bottom-2 w-px bg-gradient-to-b from-indigo-400/60 via-violet-400/40 to-transparent"
        />

        <div className="space-y-5">
          {education.map((edu, index) => {
            const tone = index === 0 ? "indigo" : "violet";
            const toneCls = TONE_STYLES[tone];

            return (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...MOTION.reveal, delay: index * 0.06 }}
                className="relative pl-12 sm:pl-14"
              >
                <div className="absolute left-0 top-1.5 z-10">
                  <IconTile
                    icon={
                      index === 0 ? (
                        <FiBookOpen size={17} />
                      ) : (
                        <FiAward size={17} />
                      )
                    }
                    tone={tone}
                    size="md"
                    className="shadow-[0_0_0_4px_rgba(12,17,36,0.92)]"
                  />
                </div>

                <Card className={`p-5 sm:p-6 ${toneCls.accentBorder}`}>
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5 min-w-0">
                      {edu.img && (
                        <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-white/20 bg-white/95">
                          <img
                            src={edu.img}
                            alt={edu.school}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}

                      <div className="min-w-0">
                        <h3 className="text-base sm:text-lg font-bold leading-snug text-white">
                          {edu.degree}
                        </h3>
                        <p className="text-sm font-semibold text-[#FF8577] mt-0.5">
                          {edu.school}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase border w-fit shrink-0 ${toneCls.badge}`}
                    >
                      <FiCalendar size={11} />
                      <span>{edu.date}</span>
                    </span>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Education;
