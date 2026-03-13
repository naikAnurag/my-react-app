import { UserProfile } from "./components/UserProfile";
import { Counter } from "./components/Counter";
import { TodoList } from "./components/TodoList";
import { PortfolioPage } from "./components/Portfolio";
import { ThemeContext } from "./components/ThemeContext";
import { ToggleTheme } from "./components/ToggleTheme";
import { useState } from "react";
import "./index.css";

const App = () => {
  const [theme, setTheme] = useState("dark");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };
  return (
    <>
      <ThemeContext.Provider value={{ theme, toggleTheme }}>
        <div
          className={`${theme === "dark" ? "bg-slate-900 text-white" : "bg-white text-black"} min-h-screen transition-all`}
        >
          <ToggleTheme />
          <UserProfile username="Alex" isAdmin={true} points={10} />
          <Counter />
          <TodoList />
          <PortfolioPage />
        </div>
      </ThemeContext.Provider>
    </>
  );
};

export default App;
