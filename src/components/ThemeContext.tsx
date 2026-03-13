import { createContext } from "react";

interface ThemeContextType {
  theme: string;
  toggleTheme: () => void;
}

// We give it a default undefined to catch errors if we use it outside a Provider
export const ThemeContext = createContext<ThemeContextType | undefined>(
  undefined,
);
