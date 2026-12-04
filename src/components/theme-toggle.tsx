
"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./theme-provider";

const subscribe = () => () => { };
const getSnapshot = () => true;
const getServerSnapshot = () => false;

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  const mounted = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  if (!mounted) {
    return (
      <button
        className="[border:1px_solid_var(--line)] [background:var(--surface)] [color:var(--ink)] [width:40px] [height:40px] [display:inline-grid] [place-items:center] [border-radius:50%] max-[480px]:[width:36px] max-[480px]:[height:36px]"
        type="button"
        aria-label="Change theme"
        title="Change theme"
        disabled
      >
        <Moon size={18} />
      </button>
    );
  }

  const dark = theme === "dark";

  return (
    <button
      className="[border:1px_solid_var(--line)] [background:var(--surface)] [color:var(--ink)] [width:40px] [height:40px] [display:inline-grid] [place-items:center] [border-radius:50%] [transition:.2s_ease] hover:[border-color:var(--forest)] hover:[transform:translateY(-1px)] max-[480px]:[width:36px] max-[480px]:[height:36px]"
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${dark ? "light" : "dark"} theme`}
      title={`Switch to ${dark ? "light" : "dark"} theme`}
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
