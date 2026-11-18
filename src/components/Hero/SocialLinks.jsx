import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedinIn, FaYoutube, FaTwitter } from "react-icons/fa";

const socials = [
  {
    name: "GitHub",
    href: "https://github.com/shivprakash-cse-27",
    icon: FaGithub,
    size: 24,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/shiv-prakash-984914324",
    icon: FaLinkedinIn,
    size: 22,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@shivprakash-cse",
    icon: FaYoutube,
    size: 24,
  },
  {
    name: "X (Twitter)",
    href: "https://x.com/ShivPrakash_Dev",
    icon: FaTwitter,
    size: 22,
  },
];

const SocialLinks = () => {
  return (
    <div className="flex items-center gap-[25px]">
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
            whileTap={{ scale: 0.95 }}
            className="social-square-btn"
          >
            <Icon size={social.size} />
          </motion.a>
        );
      })}
    </div>
  );
};

export default SocialLinks;
