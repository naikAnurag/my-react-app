import { UserProfile } from "./components/UserProfile";
import { Counter } from "./components/Counter";
import { TodoList } from "./components/TodoList";
import { PortfolioPage } from "./components/Portfolio";
import { ToggleTheme } from "./components/ToggleTheme";
import { ThemeProvider } from "./components/ThemeProvider";

import "./index.css";

const App = () => {
  return (
    <>
      <ThemeProvider>
        <ToggleTheme />
        <UserProfile username="Alex" isAdmin={true} points={10} />
        <Counter />
        <TodoList />
        <PortfolioPage />
      </ThemeProvider>
    </>
  );
};

export default App;
