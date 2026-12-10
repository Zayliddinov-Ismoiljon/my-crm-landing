"use client";

import { useEffect, useState, type ReactNode } from "react";
import Icon from "@/components/icon";

const MobileMenu = ({
  links,
  openLabel,
  closeLabel,
  footer,
}: {
  links: { href: string; label: string }[];
  openLabel: string;
  closeLabel: string;
  footer: ReactNode;
}) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? closeLabel : openLabel}
        className="grid size-10 place-items-center rounded-full text-fg-soft ring-1 ring-line/10 transition-colors hover:bg-line/5"
      >
        <Icon name={open ? "close" : "menu"} />
      </button>

      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-4 top-[calc(100%+0.5rem)] rounded-3xl border border-line/10 bg-ink-900/95 p-3 shadow-2xl shadow-shade backdrop-blur-xl"
      >
        <nav className="flex flex-col">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-4 py-3 text-base font-medium text-fg-soft transition-colors hover:bg-line/5"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="mt-2 border-t border-line/10 p-2 pt-4" onClick={() => setOpen(false)}>
          {footer}
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;
