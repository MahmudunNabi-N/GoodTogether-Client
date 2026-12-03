"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./theme-provider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const dark = theme === "dark";
  return (
    <button className="[border:1px_solid_var(--line)] [background:var(--surface)] [color:var(--ink)] [width:40px] [height:40px] [display:inline-grid] [place-items:center] [border-radius:50%] [transition:.2s_ease] hover:[border-color:var(--forest)] hover:[transform:translateY(-1px)] max-[480px]:[width:36px] max-[480px]:[height:36px]" type="button" onClick={toggleTheme} aria-label={`Switch to ${dark ? "light" : "dark"} theme`} title={`Switch to ${dark ? "light" : "dark"} theme`}>
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
