import { useTheme } from "../context/ThemeContext";

// Folie 11–12
export default function ContextDemo() {
  return (
    <div className="card">
      <h2>Context: Theme</h2>
      {/* <p className="muted">ContextDemo → Toolbar → ThemeButton (keine Props!)</p> */}
      <Toolbar />
    </div>
  );
}

function Toolbar() {
  return (
    <div>
      <ThemeButton />
    </div>
  );
}

function ThemeButton() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button type="button" onClick={toggleTheme}>
      Theme: {theme === "dark" ? "Dark 🌙" : "Light ☀️"}
    </button>
  );
}
