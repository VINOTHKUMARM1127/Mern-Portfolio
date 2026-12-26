import { startTransition, useEffect, useRef, useState } from "react";
import { ThemeContext } from "./themeContextValue";

export function ThemeProvider({ children }) {
  // The first React render matches the prerender. CSS already uses the saved theme.
  const [theme, setTheme] = useState("dark");
  const transitionTimer = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    startTransition(() => setTheme(root.dataset.theme));
    return () => {
      clearTimeout(transitionTimer.current);
      delete root.dataset.themeChanging;
    };
  }, []);

  function toggleTheme() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.themeChanging = "";
    root.dataset.theme = next;
    setTheme(next);
    clearTimeout(transitionTimer.current);
    transitionTimer.current = setTimeout(() => {
      delete root.dataset.themeChanging;
    }, 300);

    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {
      // The in-memory choice still works when storage is blocked.
    }
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
