import Icon, { TelegramLogo } from "@/components/icon";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { contacts } from "@/lib/site";
import LeadForm from "./lead-form";

const CtaSection = ({ locale, dict }: { locale: Locale; dict: Dictionary }) => {
  const c = dict.cta;
  const contactLinks = [
    { href: `tel:${contacts.phone}`, label: contacts.phoneDisplay, icon: <Icon name="phone" className="size-4.5 text-brand-300" /> },
    { href: contacts.telegramUrl, label: `@${contacts.telegram}`, icon: <TelegramLogo className="size-4.5 text-[#2aabee]" />, external: true },
    { href: contacts.instagramUrl, label: "@markaz_edu_crm", icon: <Icon name="instagram" className="size-4.5 text-pink-400" />, external: true },
  ];

  return (
    <section id="demo" aria-labelledby="demo-title" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-b from-brand-400/40 via-line/10 to-line/[0.04] p-px">
          <div className="relative overflow-hidden rounded-[31px] bg-ink-900 px-6 py-10 sm:px-10 sm:py-14 lg:px-14">
            <div aria-hidden="true" className="absolute -top-40 -left-40 size-[34rem] rounded-full bg-[radial-gradient(closest-side,rgba(58,109,255,0.35),transparent)]" />
            <div aria-hidden="true" className="absolute -right-32 -bottom-48 size-[30rem] rounded-full bg-[radial-gradient(closest-side,rgba(255,194,51,0.14),transparent)]" />
            <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-60" />

            <div className="relative grid items-center gap-12 lg:grid-cols-2 lg:gap-14">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-gold-200 uppercase">
                  <Icon name="sparkles" className="size-3.5" />
                  {c.eyebrow}
                </p>
                <h2 id="demo-title" className="text-gradient mt-5 text-3xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-[44px]">
                  {c.title}
                </h2>
                <p className="mt-5 text-base leading-relaxed text-pretty text-mute sm:text-lg">{c.subtitle}</p>

                <ul className="mt-8 space-y-3.5">
                  {c.perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-3 text-[15px] text-fg-soft">
                      <span className="grid size-5 shrink-0 place-items-center rounded-full bg-gold-400/15 text-gold-300 ring-1 ring-gold-400/30">
                        <Icon name="check" className="size-3" strokeWidth={3} />
                      </span>
                      {perk}
                    </li>
                  ))}
                </ul>

                <p className="mt-10 text-sm font-medium text-mute">{c.orContact}</p>
                <ul className="mt-4 flex flex-wrap gap-2.5">
                  {contactLinks.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        {...(link.external ? { target: "_blank", rel: "noopener" } : {})}
                        className="btn-ghost h-11 px-4 text-sm"
                      >
                        {link.icon}
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl bg-ink-850/80 p-6 shadow-[0_30px_80px_-30px_var(--color-shade)] ring-1 ring-line/10 backdrop-blur-sm sm:p-8">
                <LeadForm locale={locale} t={c.form} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
