import Icon, { TelegramLogo } from "@/components/icon";
import Logo from "@/components/logo";
import LanguageSwitch from "@/components/header/language-switch";
import { getNavLinks } from "@/components/header/nav-links";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { brandName, contacts } from "@/lib/site";

const SiteFooter = ({ locale, dict }: { locale: Locale; dict: Dictionary }) => {
  const f = dict.footer;

  return (
    <footer className="relative border-t border-line/[0.06] bg-ink-900/50">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo locale={locale} label={`${brandName} — ${dict.nav.home}`} />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-mute">{f.tagline}</p>
        </div>

        <nav aria-label={f.navTitle}>
          <p className="text-sm font-semibold text-fg">{f.navTitle}</p>
          <ul className="mt-4 space-y-2.5">
            {getNavLinks(dict.nav).map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sm text-mute transition-colors hover:text-fg">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-semibold text-fg">{f.contactTitle}</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={`tel:${contacts.phone}`} className="inline-flex items-center gap-2.5 text-mute transition-colors hover:text-fg">
                <Icon name="phone" className="size-4" />
                {contacts.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={contacts.telegramUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-2.5 text-mute transition-colors hover:text-fg">
                <TelegramLogo className="size-4" />@{contacts.telegram}
              </a>
            </li>
            <li>
              <a href={contacts.instagramUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-2.5 text-mute transition-colors hover:text-fg">
                <Icon name="instagram" className="size-4" />
                @markaz_edu_crm
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line/[0.06]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-6 text-xs text-subtle sm:flex-row sm:px-6">
          <p>
            © {new Date().getFullYear()} {brandName}. {f.rights}
          </p>
          <LanguageSwitch locale={locale} label={dict.nav.language} />
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
