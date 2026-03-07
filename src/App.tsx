import { UserProfile } from "./components/UserProfile";
import { Counter } from "./components/Counter";
import { TodoList } from "./components/TodoList";
import { PortfolioPage } from "./components/Portfolio";
import "./index.css";

const App = () => {
  return (
    <>
      <UserProfile username="Alex" isAdmin={true} points={10} />
      <Counter />
      <TodoList />
      <PortfolioPage />
    </>
  );
};

export default App;
