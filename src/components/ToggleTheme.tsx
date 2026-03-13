import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

export const ToggleTheme = () => {
  const context = useContext(ThemeContext);

  if (!context) return null; // Safety check for TypeScript

  return (
    <button onClick={context.toggleTheme} className="p-2 border rounded-md">
      Switch to {context.theme === "light" ? "Dark" : "Light"} Mode
    </button>
  );
};
