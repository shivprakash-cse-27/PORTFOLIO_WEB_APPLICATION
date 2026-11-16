import React, { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

const themes = ["cinematic-red"];

export const ThemeProvider = ({ children }) => {
  const [theme] = useState("cinematic-red");

  useEffect(() => {
    // Apply data-theme="cinematic-red" to <html>
    document.documentElement.setAttribute("data-theme", "cinematic-red");
    localStorage.setItem("portfolio-theme", "cinematic-red");
  }, []);

  const toggleTheme = () => {};
  const setThemeExplicitly = () => {};

  return (
    <ThemeContext.Provider value={{ theme: "cinematic-red", toggleTheme, setThemeExplicitly, themes }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
