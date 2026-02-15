import { createContext, useContext, useState } from "react";

const ThemeContext = createContext();

// ✅ Provider
export function Themeprovider({ children }) {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const value = {
    theme,
    toggleTheme,
    isDark: theme === "dark",
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

// ✅ Custom Hook
export function usetheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("usetheme must be used inside Themeprovider");
  }

  return context;
}

// ✅ Toggle Button Component
function ThemeToggleButton() {
  const { toggleTheme, isDark } = usetheme();

  return (
    <button
      onClick={toggleTheme}
      className={`px-6 py-2 rounded-xl font-semibold transition-all duration-300 ${
        isDark
          ? "bg-yellow-400 text-black"
          : "bg-gray-800 text-white"
      }`}
    >
      Change Color
    </button>
  );
}

// ✅ Exported Component
function ThemeToggler() {
  return (
    <div className="text-center">
      <ThemeToggleButton />
    </div>
  );
}

export default ThemeToggler;
