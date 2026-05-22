import React, { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

const themes = ["light", "dark", "neumorphism", "cyberpunk", "dark-neumorphism", "glassmorphism-dark"];

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    // Read persisted preference; default to dark
    return localStorage.getItem("portfolio-theme") || "dark";
  });

  useEffect(() => {
    // Apply data-theme to <html>
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => {
      const currentIndex = themes.indexOf(prev);
      const nextIndex = (currentIndex + 1) % themes.length;
      return themes[nextIndex];
    });
  };

  const setThemeExplicitly = (newTheme) => {
    if (themes.includes(newTheme)) {
      setTheme(newTheme);
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setThemeExplicitly, themes }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
