import SectionHeading from "@/components/section-heading";
import type { Dictionary } from "@/i18n/dictionaries";
import FeatureRow from "./feature-row";
import ChurnMockup from "./mockups/churn-mockup";
import ReportMockup from "./mockups/report-mockup";
import TelegramMockup from "./mockups/telegram-mockup";

const Advantages = ({ dict }: { dict: Dictionary }) => {
  const { advantages, churn, reports, bot } = dict;

  return (
    <section id="advantages" aria-labelledby="advantages-title" className="relative py-20 sm:py-28">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line/10 to-transparent" />
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading id="advantages-title" eyebrow={advantages.eyebrow} title={advantages.title} subtitle={advantages.subtitle} />

        <div className="mt-20 space-y-28 sm:space-y-36">
          <FeatureRow
            index="01"
            accent="rose"
            eyebrow={churn.eyebrow}
            title={churn.title}
            text={churn.text}
            bullets={churn.bullets}
            visual={<ChurnMockup m={churn.mock} />}
          />
          <FeatureRow
            index="02"
            accent="emerald"
            eyebrow={reports.eyebrow}
            title={reports.title}
            text={reports.text}
            bullets={reports.bullets}
            visual={<ReportMockup m={reports.mock} />}
            reverse
          />
          <FeatureRow
            id="telegram-bot"
            index="03"
            accent="sky"
            eyebrow={bot.eyebrow}
            title={bot.title}
            text={bot.text}
            visual={<TelegramMockup m={bot.mock} />}
            extra={
              <div className="mt-8">
                <p className="text-sm font-semibold tracking-wide text-mute uppercase">{bot.listTitle}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {bot.notifications.map((n) => (
                    <li key={n} className="rounded-full bg-sky-500/[0.08] px-3.5 py-1.5 text-sm font-medium text-sky-100 ring-1 ring-sky-400/20">
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
            }
          />
        </div>
      </div>
    </section>
  );
};

export default Advantages;
