import Icon, { TelegramLogo } from "@/components/icon";
import type { Dictionary } from "@/i18n/dictionaries";
import { contacts } from "@/lib/site";
import DashboardMockup from "./mockups/dashboard-mockup";

const Hero = ({ dict }: { dict: Dictionary }) => {
  const h = dict.hero;

  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-44 sm:pb-28">
      <div aria-hidden="true" className="bg-grid absolute inset-0" />
      <div
        aria-hidden="true"
        className="absolute top-[-18rem] left-1/2 h-[46rem] w-[72rem] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(58,109,255,0.32),transparent)]"
      />
      <div
        aria-hidden="true"
        className="absolute top-40 left-[12%] size-72 rounded-full bg-[radial-gradient(closest-side,rgba(255,194,51,0.12),transparent)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <p className="fade-up inline-flex items-center gap-2 rounded-full border border-line/10 bg-line/[0.04] py-1.5 pr-4 pl-1.5 text-sm text-fg-soft shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            <span className="grid size-6 place-items-center rounded-full bg-gradient-to-b from-gold-300 to-gold-500 text-ink-950">
              <Icon name="sparkles" className="size-3.5" strokeWidth={2.2} />
            </span>
            {h.badge}
          </p>

          <h1 className="mt-7 text-[2.6rem] leading-[1.04] font-semibold tracking-[-0.035em] text-balance sm:text-6xl lg:text-[76px]">
            <span className="text-gradient">{h.titleStart} </span>
            <span className="text-gradient-brand">{h.titleAccent}</span>
            <span className="text-gradient"> {h.titleEnd}</span>
          </h1>

          <p className="fade-up mx-auto mt-7 max-w-2xl text-base leading-relaxed text-pretty text-mute [animation-delay:120ms] sm:text-lg">
            {h.subtitle}
          </p>

          <div className="fade-up mt-10 flex flex-col items-center justify-center gap-3 [animation-delay:220ms] sm:flex-row">
            <a href="#demo" className="btn-primary h-13 w-full px-7 text-base sm:w-auto">
              {h.ctaPrimary}
              <Icon name="arrow" className="size-4.5" strokeWidth={2.2} />
            </a>
            <a href={contacts.telegramUrl} target="_blank" rel="noopener" className="btn-ghost h-13 w-full px-7 text-base sm:w-auto">
              <TelegramLogo className="size-5 text-[#2aabee]" />
              {h.ctaSecondary}
            </a>
          </div>

          <ul className="fade-up mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-sm text-mute [animation-delay:320ms]">
            {h.points.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <Icon name="check" className="size-4 text-gold-400" strokeWidth={2.6} />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="fade-up mt-16 [animation-delay:400ms] sm:mt-20">
          <DashboardMockup d={dict.dashboard} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
