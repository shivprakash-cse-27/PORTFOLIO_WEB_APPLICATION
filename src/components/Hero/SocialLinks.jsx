import { motion } from "framer-motion";
import { FaGithub, FaLinkedinIn, FaYoutube, FaTwitter } from "react-icons/fa";
import { MOTION } from "../ui/tokens";

const socials = [
  {
    name: "GitHub",
    href: "https://github.com/shivprakash-cse-27",
    icon: FaGithub,
    size: 18,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/shiv-prakash-984914324",
    icon: FaLinkedinIn,
    size: 17,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@shivprakash-cse",
    icon: FaYoutube,
    size: 18,
  },
  {
    name: "X (Twitter)",
    href: "https://x.com/ShivPrakash_Dev",
    icon: FaTwitter,
    size: 17,
  },
];

const SocialLinks = () => {
  return (
    <div className="flex items-center gap-2.5" aria-label="Social profiles">
      {socials.map((social) => {
        const Icon = social.icon;
        return (
          <motion.a
            key={social.name}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            title={social.name}
            aria-label={social.name}
            whileHover={{ y: -2, transition: MOTION.control }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 rounded-xl bg-[var(--mac-surface-subtle)] border border-[var(--mac-card-border)] text-[var(--mac-text-secondary)]
              hover:text-[var(--mac-accent-coral)] hover:border-[var(--mac-accent-indigo-border)] hover:bg-[var(--mac-surface-hover)]
              flex items-center justify-center transition-colors duration-200
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--mac-window-bg)]"
          >
            <Icon size={social.size} aria-hidden="true" />
          </motion.a>
        );
      })}
    </div>
  );
};

export default SocialLinks;
