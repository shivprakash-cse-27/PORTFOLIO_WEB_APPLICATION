import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedinIn, FaYoutube, FaTwitter } from "react-icons/fa";

const socials = [
  {
    name: "GitHub",
    href: "https://github.com/shivprakash-cse-27",
    icon: FaGithub,
    size: 19,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/shiv-prakash-984914324",
    icon: FaLinkedinIn,
    size: 18,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@shivprakash-cse",
    icon: FaYoutube,
    size: 19,
  },
  {
    name: "X (Twitter)",
    href: "https://x.com/ShivPrakash_Dev",
    icon: FaTwitter,
    size: 18,
  },
];

const SocialLinks = () => {
  return (
    <div className="flex items-center gap-3">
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
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.94 }}
            className="w-11 h-11 rounded-xl bg-white/[0.06] border border-white/15 text-white/85
              hover:text-[#FF8577] hover:border-[#FF8577]/55 hover:bg-white/[0.11]
              flex items-center justify-center transition-all duration-200
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8577]"
          >
            <Icon size={social.size} />
          </motion.a>
        );
      })}
    </div>
  );
};

export default SocialLinks;
