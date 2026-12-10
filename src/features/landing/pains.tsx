import Image from "next/image";
import Icon, { type IconName } from "@/components/icon";
import SectionHeading from "@/components/section-heading";
import type { Dictionary } from "@/i18n/dictionaries";

const icons: IconName[] = ["users", "trendDown", "wallet", "receipt"];

const Pains = ({ dict }: { dict: Dictionary }) => {
  const p = dict.pains;

  return (
    <section aria-labelledby="pains-title" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading id="pains-title" eyebrow={p.eyebrow} title={p.title} />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {p.items.map((item, i) => (
            <article key={item.title} className="reveal card p-6">
              <span className="grid size-11 place-items-center rounded-xl bg-rose-500/10 text-rose-300 ring-1 ring-rose-400/20">
                <Icon name={icons[i]} />
              </span>
              <h3 className="mt-5 text-lg leading-snug font-semibold text-fg">{item.title}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-mute">{item.text}</p>
            </article>
          ))}
        </div>

        <div className="reveal mt-12 flex flex-col items-center gap-4">
          <span aria-hidden="true" className="h-12 w-px bg-gradient-to-b from-transparent to-brand-400" />
          <p className="inline-flex items-center gap-3 rounded-full border border-brand-400/30 bg-brand-500/10 py-2 pr-5 pl-2 text-left text-base font-semibold text-fg shadow-[0_0_40px_-10px_rgba(58,109,255,0.7)] sm:text-lg">
            <Image src="/logo-mark.png" alt="" width={32} height={32} className="size-8 shrink-0" />
            {p.solution}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pains;
