"use client";

import Icon from "@/components/icon";

type Theme = "light" | "dark";

const applyTheme = (theme: Theme) => {
  const root = document.documentElement;
  root.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {}
};

// Ikonka holati CSS orqali (light: variant) ko'rsatiladi — hydration farqi bo'lmaydi
const ThemeToggle = ({ label }: { label: string }) => {
  const toggle = () => {
    const next: Theme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (doc.startViewTransition && !reduce) doc.startViewTransition(() => applyTheme(next));
    else applyTheme(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="grid size-10 shrink-0 place-items-center rounded-full text-fg-soft ring-1 ring-line/10 transition-colors hover:bg-line/5 hover:text-fg"
    >
      <Icon name="sun" className="size-[18px] light:hidden" />
      <Icon name="moon" className="hidden size-[18px] light:block" />
    </button>
  );
};

export default ThemeToggle;
