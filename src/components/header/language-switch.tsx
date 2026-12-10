import Link from "next/link";
import { locales, type Locale } from "@/i18n/config";

const LanguageSwitch = ({ locale, label, className = "" }: { locale: Locale; label: string; className?: string }) => (
  <nav aria-label={label} className={`flex items-center rounded-full bg-line/5 p-1 ring-1 ring-line/10 ${className}`}>
    {locales.map((l) => (
      <Link
        key={l}
        href={`/${l}`}
        hrefLang={l}
        lang={l}
        aria-current={l === locale ? "page" : undefined}
        className={`rounded-full px-2.5 py-1 text-xs font-semibold uppercase transition-colors ${
          l === locale ? "bg-line/12 text-fg" : "text-mute hover:text-fg"
        }`}
      >
        {l === "uz" ? "Oʻz" : "Ру"}
      </Link>
    ))}
  </nav>
);

export default LanguageSwitch;
