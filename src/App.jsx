 import { PasswordProvider } from "./context/PasswordContext";
import PasswordGenerator from "./components/PasswordGenerator";
import "./App.css";

function App() {
  return (
    <PasswordProvider>
      <div className="app">
        <PasswordGenerator />
      </div>
    </PasswordProvider>
  );
}

export default App;