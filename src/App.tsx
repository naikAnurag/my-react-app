import { UserProfile } from "./components/UserProfile";
import "./index.css";

const App = () => {
  return <UserProfile username="Alex" isAdmin={true} points={10} />;
};

export default App;
