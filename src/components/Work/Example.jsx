import { motion } from "framer-motion";
import { creations } from "../../constants";
import Card from "../ui/Card";
import SectionHeader from "../ui/SectionHeader";
import { MOTION, TONE_STYLES } from "../ui/tokens";

export default function Example() {
  return (
    <div className="w-full">
      <SectionHeader
        eyebrow="Tech Journey"
        title="My Journey in"
        accent="Tech"
        subtitle="A collection of memorable moments from my learning journey, coding experiences, hackathons, team collaborations, and achievements that have shaped my growth as a developer."
        tone="coral"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {creations.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              ...MOTION.reveal,
              delay: Math.min(index * 0.04, 0.2),
            }}
          >
            <Card className="group h-full overflow-hidden flex flex-col mac-card-interactive">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0a0f22] shrink-0">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className={`w-full h-full object-cover ${
                    item.objectPosition || "object-center"
                  } transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]`}
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(17,23,45,0.72) 0%, rgba(17,23,45,0.12) 45%, transparent 100%)",
                  }}
                />
                <span
                  className="absolute top-3 left-3 inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wider border backdrop-blur-md"
                  style={{
                    ...TONE_STYLES.coral,
                    backgroundColor: "var(--mac-card-bg)",
                  }}
                >
                  #{String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="p-4 sm:p-5 flex-1 flex flex-col">
                <h3 className="text-sm sm:text-base font-bold text-[var(--mac-text-primary)] leading-snug mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--mac-text-secondary)] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
