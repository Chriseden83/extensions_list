import { useContext } from "react";
import { ThemeContext } from "./context/theme.js";
import Header from "./layouts/Header";
import ExtensionList from "./layouts/ExtensionList.jsx";

function App() {
  const { theme } = useContext(ThemeContext);

  return (
    <div
      style={{ backgroundImage: "var(--gradient-page)" }}
      className={`min-h-screen p-4 ${theme === "dark" ? "dark" : ""}`}
    >
      <Header />
      <ExtensionList />
    </div>
  );
}

export default App;
