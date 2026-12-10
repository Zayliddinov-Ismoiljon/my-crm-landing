import type { ReactNode } from "react";
import Icon from "@/components/icon";

const accents = {
  rose: "text-rose-300 bg-rose-500/10 ring-rose-400/25",
  emerald: "text-emerald-300 bg-emerald-500/10 ring-emerald-400/25",
  sky: "text-sky-300 bg-sky-500/10 ring-sky-400/25",
};

const FeatureRow = ({
  id,
  index,
  accent,
  eyebrow,
  title,
  text,
  bullets,
  visual,
  reverse = false,
  extra,
}: {
  id?: string;
  index: string;
  accent: keyof typeof accents;
  eyebrow: string;
  title: string;
  text: string;
  bullets?: string[];
  visual: ReactNode;
  reverse?: boolean;
  extra?: ReactNode;
}) => (
  <article id={id} className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
    <div className={`reveal ${reverse ? "lg:order-2" : ""}`}>
      <div className="flex items-center gap-3">
        <span className="text-gradient-brand text-sm font-bold tabular-nums">{index}</span>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${accents[accent]}`}>{eyebrow}</span>
      </div>
      <h3 className="text-gradient mt-5 text-3xl leading-[1.12] font-semibold tracking-tight text-balance sm:text-4xl">{title}</h3>
      <p className="mt-5 text-base leading-relaxed text-pretty text-mute sm:text-lg">{text}</p>
      {bullets && (
        <ul className="mt-7 space-y-3.5">
          {bullets.map((b) => (
            <li key={b} className="flex items-start gap-3 text-[15px] text-fg-soft">
              <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold-400/15 text-gold-300 ring-1 ring-gold-400/30">
                <Icon name="check" className="size-3" strokeWidth={3} />
              </span>
              {b}
            </li>
          ))}
        </ul>
      )}
      {extra}
    </div>
    <div className={`reveal ${reverse ? "lg:order-1" : ""}`}>{visual}</div>
  </article>
);

export default FeatureRow;
