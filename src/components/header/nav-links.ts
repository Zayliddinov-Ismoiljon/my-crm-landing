import type { Dictionary } from "@/i18n/dictionaries";

export const getNavLinks = (nav: Dictionary["nav"]) => [
  { href: "#advantages", label: nav.advantages },
  { href: "#modules", label: nav.modules },
  { href: "#telegram-bot", label: nav.bot },
  { href: "#process", label: nav.process },
  { href: "#faq", label: nav.faq },
];
