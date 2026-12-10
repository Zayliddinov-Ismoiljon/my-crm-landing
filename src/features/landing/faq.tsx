import Icon, { TelegramLogo } from "@/components/icon";
import SectionHeading from "@/components/section-heading";
import type { Dictionary } from "@/i18n/dictionaries";
import { contacts } from "@/lib/site";

// JavaScriptsiz akkordeon: <details name="faq"> — bir vaqtda bittasi ochiladi
const Faq = ({ dict }: { dict: Dictionary }) => {
  const f = dict.faq;

  return (
    <section id="faq" aria-labelledby="faq-title" className="relative py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading id="faq-title" eyebrow={f.eyebrow} title={f.title} align="left" />
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={contacts.telegramUrl} target="_blank" rel="noopener" className="btn-ghost h-11 px-5 text-sm">
              <TelegramLogo className="size-4.5 text-[#2aabee]" />@{contacts.telegram}
            </a>
            <a href={`tel:${contacts.phone}`} className="btn-ghost h-11 px-5 text-sm">
              <Icon name="phone" className="size-4 text-brand-300" />
              {contacts.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="space-y-3">
          {f.items.map((item, i) => (
            <details key={item.q} name="faq" open={i === 0} className="group card overflow-hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 text-left text-base font-semibold text-fg sm:text-lg [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-line/5 text-body ring-1 ring-line/10 transition-transform duration-300 group-open:rotate-45 group-open:bg-brand-500/20 group-open:text-fg">
                  <Icon name="plus" className="size-4" strokeWidth={2.2} />
                </span>
              </summary>
              <p className="px-6 pb-6 text-[15px] leading-relaxed text-mute">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
