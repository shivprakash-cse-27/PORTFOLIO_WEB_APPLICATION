import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const socials = [
  { icon: FaGithub, href: "https://github.com/shivprakash-cse-27", label: "GitHub" },
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/shiv-prakash-984914324", label: "LinkedIn" },
  { icon: FaYoutube, href: "https://youtube.com", label: "YouTube" },
  { icon: FaXTwitter, href: "https://twitter.com", label: "X" },
];

const FloatingSocials = () => {
  return (
    <aside 
      aria-label="Social links"
      className="fixed bottom-20 right-6 sm:right-10 xl:right-[120px] z-50 pointer-events-auto select-none"
    >
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="w-[280px] h-[52px] flex items-center justify-around px-4 rounded-full glossy-dark-btn shadow-[0_20px_50px_rgba(0,0,0,0.92),0_0_30px_rgba(255,0,51,0.25)] border border-white/20 border-t-white/40"
      >
        {socials.map((social) => {
          const Icon = social.icon;
          return (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              title={social.label}
              whileHover={{ scale: 1.2, y: -2 }}
              whileTap={{ scale: 0.9 }}
              className="w-9 h-9 rounded-full flex items-center justify-center text-zinc-300 hover:text-white hover:bg-[#FF0033] hover:shadow-[0_0_18px_#FF0033] transition-all duration-200 cursor-pointer"
            >
              <Icon size={17} />
            </motion.a>
          );
        })}
      </motion.div>
    </aside>
  );
};

export default FloatingSocials;
