import { motion } from "framer-motion";
import { FiFolder, FiUser, FiSend } from "react-icons/fi";
import shivPortrait from "../../assets/shiv-portrait.png";
import Button from "../ui/Button";
import { MOTION, TONE_STYLES } from "../ui/tokens";
import SocialLinks from "./SocialLinks";

const STAGGER_STEP = 0.06;

const revealAt = (step) => ({
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { ...MOTION.reveal, delay: step * STAGGER_STEP },
});

// eslint-disable-next-line react/prop-types
const Hero = ({ onOpenSection }) => {
  return (
    <div
      id="home"
      className="relative w-full min-h-full flex flex-col justify-between p-6 sm:p-8 lg:p-10 overflow-hidden"
    >
      {/* Main Two-Column Welcome Content */}
      <div className="relative z-10 flex-1 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        {/* Left: Introduction, Role, Actions & Social Links */}
        <div className="md:col-span-7 flex flex-col items-start text-left">
          <motion.div
            {...revealAt(0)}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase border mb-4"
            style={TONE_STYLES.emerald}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current" />
            <span>Available for opportunities</span>
          </motion.div>

          <motion.div {...revealAt(1)}>
            <p className="text-lg sm:text-xl lg:text-2xl font-semibold text-[var(--mac-text-secondary)] leading-snug mb-1">
              Hi, I am
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.06] mb-3">
              <span className="text-[var(--mac-text-primary)]">Shiv </span>
              <span className="bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#F43F5E] bg-clip-text text-transparent">
                Prakash
              </span>
            </h1>
          </motion.div>

          <motion.p
            {...revealAt(2)}
            className="text-base sm:text-lg font-medium text-[var(--mac-text-secondary)] mb-6"
          >
            Full-Stack Developer / MERN Developer
          </motion.p>

          {/* Primary & Secondary Actions */}
          <motion.div
            {...revealAt(3)}
            className="flex flex-wrap items-center gap-2.5 mb-7"
          >
            <Button
              variant="primary"
              disableSound
              onClick={() => onOpenSection?.("work")}
            >
              <FiFolder size={15} aria-hidden="true" />
              <span>View Projects</span>
            </Button>

            <Button
              variant="secondary"
              disableSound
              onClick={() => onOpenSection?.("contact")}
            >
              <FiSend size={14} aria-hidden="true" />
              <span>Contact Me</span>
            </Button>

            <Button
              variant="ghost"
              disableSound
              onClick={() => onOpenSection?.("about")}
            >
              <FiUser size={15} aria-hidden="true" />
              <span>About Me</span>
            </Button>
          </motion.div>

          <motion.div {...revealAt(4)}>
            <SocialLinks />
          </motion.div>
        </div>

        {/* Right: Framed Studio Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ ...MOTION.reveal, delay: 2 * STAGGER_STEP }}
          className="md:col-span-5 flex items-center justify-center"
        >
          <div
            className="relative w-56 h-64 sm:w-64 sm:h-72 lg:w-72 lg:h-80 rounded-3xl overflow-hidden
              bg-black/25 border border-[var(--mac-card-border)]
              shadow-[0_18px_42px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.14)]
              flex items-end justify-center"
          >
            <img
              src={shivPortrait}
              alt="Shiv Prakash - Full-Stack Developer"
              className="relative z-10 w-full h-[94%] object-contain object-bottom drop-shadow-[0_10px_22px_rgba(0,0,0,0.45)]"
            />
          </div>
        </motion.div>
      </div>

      {/* Subtle Bottom Status Line */}
      <motion.div
        {...revealAt(4)}
        className="relative z-10 mt-6 pt-4 border-t border-[var(--mac-card-border)] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--mac-text-muted)]"
      >
        <span>© 2025 Shiv Prakash · Built with React &amp; Tailwind CSS</span>
        <span className="opacity-85">Use the Dock below to open sections</span>
      </motion.div>
    </div>
  );
};

export default Hero;
