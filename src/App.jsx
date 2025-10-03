// src/App.jsx
import "./App.css";
import LanguageSwitcher from "./components/LanguageSwitcher";
import TextDisplay from "./components/TextDisplay";

function App() {
  return (
    <div className="app">
      <TextDisplay />
      <LanguageSwitcher />
    </div>
  );
}

export default App;
