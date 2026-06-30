"use client";
import React, { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

// Toggles [data-theme] on <html>. Defaults to system (no stored choice);
// once the user picks, the choice persists in localStorage and overrides system.
export default function ThemeToggle() {
  const [theme, setTheme] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const resolved = stored || (mq.matches ? "dark" : "light");
    setTheme(resolved);
    document.documentElement.setAttribute("data-theme", resolved);

    // keep following the system while no explicit choice is stored
    const onChange = (e) => {
      if (!localStorage.getItem("theme")) {
        const r = e.matches ? "dark" : "light";
        setTheme(r);
        document.documentElement.setAttribute("data-theme", r);
      }
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  };

  // reserve space before mount to avoid layout shift (no color FOUC — the
  // inline script in <head> already set the theme)
  if (!theme) return <span className="theme-toggle" aria-hidden="true" />;

  return (
    <button
      type="button"
      onClick={toggle}
      className="theme-toggle"
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      title="Toggle theme"
    >
      {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
    </button>
  );
}
