import { ThemeContext } from "./ThemeContext";
import { useState, useEffect, type ReactNode } from "react";

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState(() => {
    const currentTheme = localStorage.getItem("Theme");
    return currentTheme ? currentTheme : "dark";
  });

  useEffect(() => {
    localStorage.setItem("Theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <>
      <ThemeContext.Provider value={{ theme, toggleTheme }}>
        <div
          className={`${theme === "dark" ? "bg-slate-900 text-white" : "bg-white text-black"} min-h-screen transition-all`}
        >
          {children}
        </div>
      </ThemeContext.Provider>
    </>
  );
};
