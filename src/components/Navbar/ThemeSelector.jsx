import React, { useState, useEffect, useRef } from "react";
import { useTheme } from "../../context/ThemeContext";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FiSun, 
  FiMoon, 
  FiZap, 
  FiLayers, 
  FiGrid, 
  FiActivity, 
  FiChevronDown,
  FiCheck 
} from "react-icons/fi";

const themeData = {
  light: {
    name: "Light",
    icon: FiSun,
    colors: ["#7c3aed", "#ea580c", "#ffffff"],
  },
  dark: {
    name: "Dark",
    icon: FiMoon,
    colors: ["#8245ec", "#da7d20", "#050414"],
  },
  neumorphism: {
    name: "Soft Light",
    icon: FiLayers,
    colors: ["#555555", "#999999", "#e0e0e0"],
  },
  cyberpunk: {
    name: "Cyberpunk",
    icon: FiZap,
    colors: ["#06b6d4", "#f43f5e", "#050914"],
  },
  "dark-neumorphism": {
    name: "Soft Dark",
    icon: FiGrid,
    colors: ["#8245ec", "#b820e6", "#1e1e24"],
  },
  "glassmorphism-dark": {
    name: "Glass Dark",
    icon: FiActivity,
    colors: ["#4f46e5", "#ec4899", "#0d0d1a"],
  },
};

const ThemeSelector = () => {
  const { theme: activeTheme, setThemeExplicitly, themes } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const activeThemeInfo = themeData[activeTheme] || themeData.dark;
  const ActiveIcon = activeThemeInfo.icon;

  return (
    <div className="relative z-50" ref={dropdownRef}>
      {/* Selector Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-3 py-2 rounded-xl transition-all duration-300 font-medium text-sm cursor-pointer select-none"
        style={{
          backgroundColor: "var(--color-surface)",
          border: "1px solid var(--color-border)",
          color: "var(--color-text-primary)",
          boxShadow: isOpen ? "0 0 10px var(--color-primary-light)" : "var(--shadow-inset)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = "var(--color-primary)";
          e.currentTarget.style.boxShadow = "0 0 10px var(--color-primary-light)";
        }}
        onMouseLeave={(e) => {
          if (!isOpen) {
            e.currentTarget.style.borderColor = "var(--color-border)";
            e.currentTarget.style.boxShadow = "var(--shadow-inset)";
          }
        }}
      >
        <span className="text-base" style={{ color: "var(--color-primary)" }}>
          <ActiveIcon />
        </span>
        <span className="hidden sm:inline">{activeThemeInfo.name}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          style={{ color: "var(--color-text-muted)" }}
        >
          <FiChevronDown />
        </motion.span>
      </button>

      {/* Dropdown Options */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute right-0 mt-2 w-64 rounded-2xl p-2 shadow-2xl"
            style={{
              backgroundColor: "var(--color-glass-bg)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1px solid var(--color-border)",
              boxShadow: "var(--shadow-card)",
            }}
          >
            <div className="text-[10px] font-semibold tracking-wider text-muted-foreground uppercase px-3 py-1.5" style={{ color: "var(--color-text-muted)" }}>
              Select Visual Theme
            </div>
            
            <div className="space-y-1">
              {themes.map((themeName) => {
                const info = themeData[themeName];
                if (!info) return null;
                const IconComponent = info.icon;
                const isSelected = activeTheme === themeName;

                return (
                  <button
                    key={themeName}
                    onClick={() => {
                      setThemeExplicitly(themeName);
                      setIsOpen(false);
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl transition-all duration-200 text-left text-sm cursor-pointer"
                    style={{
                      backgroundColor: isSelected ? "var(--color-primary-light)" : "transparent",
                      color: isSelected ? "var(--color-primary)" : "var(--color-text-secondary)",
                    }}
                    onMouseEnter={(e) => {
                      if (!isSelected) {
                        e.currentTarget.style.backgroundColor = "var(--color-surface)";
                        e.currentTarget.style.color = "var(--color-text-primary)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isSelected) {
                        e.currentTarget.style.backgroundColor = "transparent";
                        e.currentTarget.style.color = "var(--color-text-secondary)";
                      }
                    }}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-base" style={{ color: isSelected ? "var(--color-primary)" : "var(--color-text-muted)" }}>
                        <IconComponent />
                      </span>
                      <span className="font-medium">{info.name}</span>
                    </div>

                    <div className="flex items-center space-x-2">
                      {/* Theme Colors Preview Dots */}
                      <div className="flex space-x-1 items-center bg-black/10 dark:bg-white/5 px-1.5 py-1 rounded-full">
                        {info.colors.map((color, idx) => (
                          <span
                            key={idx}
                            className="w-2.5 h-2.5 rounded-full border border-black/10 dark:border-white/10"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                      
                      {/* Active check indicator */}
                      <div className="w-4 h-4 flex items-center justify-center">
                        {isSelected && <FiCheck className="text-sm font-bold" style={{ color: "var(--color-primary)" }} />}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ThemeSelector;
