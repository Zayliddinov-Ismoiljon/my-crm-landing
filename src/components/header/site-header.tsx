import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import Logo from "@/components/logo";
import Icon from "@/components/icon";
import LanguageSwitch from "./language-switch";
import MobileMenu from "./mobile-menu";
import ThemeToggle from "./theme-toggle";
import { getNavLinks } from "./nav-links";

const SiteHeader = ({ locale, dict }: { locale: Locale; dict: Dictionary }) => {
  const links = getNavLinks(dict.nav);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between rounded-full border border-line/10 bg-ink-900/70 pr-2 pl-4 shadow-[0_10px_40px_-12px_var(--color-shade)] backdrop-blur-xl sm:pl-5">
        <Logo locale={locale} label={`Markaz EDU CRM — ${dict.nav.home}`} />

        <nav className="hidden items-center gap-0.5 xl:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium whitespace-nowrap text-body transition-colors hover:bg-line/5 hover:text-fg"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitch locale={locale} label={dict.nav.language} className="hidden sm:flex" />
          <ThemeToggle label={dict.nav.theme} />
          <a href="#demo" className="btn-primary hidden h-11 px-5 text-sm whitespace-nowrap sm:inline-flex">
            {dict.nav.cta}
            <Icon name="arrow" className="size-4" strokeWidth={2.2} />
          </a>
          <MobileMenu
            links={links}
            openLabel={dict.nav.menu}
            closeLabel={dict.nav.close}
            footer={
              <div className="flex items-center justify-between gap-3">
                <LanguageSwitch locale={locale} label={dict.nav.language} />
                <a href="#demo" className="btn-primary h-11 flex-1 px-5 text-sm">
                  {dict.nav.cta}
                </a>
              </div>
            }
          />
        </div>
      </div>
    </header>
  );
};

export default SiteHeader;
