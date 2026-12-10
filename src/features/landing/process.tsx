import SectionHeading from "@/components/section-heading";
import type { Dictionary } from "@/i18n/dictionaries";

const Process = ({ dict }: { dict: Dictionary }) => {
  const p = dict.process;

  return (
    <section id="process" aria-labelledby="process-title" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading id="process-title" eyebrow={p.eyebrow} title={p.title} />

        <ol className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <span
            aria-hidden="true"
            className="absolute top-7 right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-brand-500/0 via-brand-400/50 to-gold-400/0 lg:block"
          />
          {p.steps.map((step, i) => (
            <li key={step.title} className="reveal relative text-center">
              <span className="relative mx-auto grid size-14 place-items-center rounded-2xl bg-gradient-to-b from-brand-400 to-brand-700 text-lg font-bold text-white shadow-[0_10px_30px_-8px_rgba(58,109,255,0.8),inset_0_1px_0_rgba(255,255,255,0.3)]">
                {i + 1}
              </span>
              <h3 className="mt-6 text-lg font-semibold text-fg">{step.title}</h3>
              <p className="mx-auto mt-2.5 max-w-64 text-[15px] leading-relaxed text-mute">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Process;
