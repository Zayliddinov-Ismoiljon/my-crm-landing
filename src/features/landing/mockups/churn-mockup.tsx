import Icon from "@/components/icon";
import type { Dictionary } from "@/i18n/dictionaries";
import { riskTone } from "./risk-tone";

const ChurnMockup = ({ m }: { m: Dictionary["churn"]["mock"] }) => (
  <div className="card overflow-hidden p-5 shadow-[0_40px_100px_-40px_rgba(244,63,94,0.35)] sm:p-6">
    <div aria-hidden="true" className="absolute -top-24 -right-24 size-64 rounded-full bg-rose-500/15 blur-3xl" />

    <div className="relative flex items-start justify-between gap-4">
      <div>
        <p className="flex items-center gap-2 text-base font-semibold text-fg">
          <span className="grid size-8 place-items-center rounded-lg bg-rose-500/15 text-rose-300 ring-1 ring-rose-400/25">
            <Icon name="alert" className="size-4" />
          </span>
          {m.title}
        </p>
        <p className="mt-1.5 text-xs text-mute">{m.subtitle}</p>
      </div>
      <span className="shrink-0 rounded-full bg-rose-500/10 px-3 py-1 text-xs font-semibold text-rose-300 ring-1 ring-rose-400/25">{m.count}</span>
    </div>

    <ul className="relative mt-5 space-y-2.5">
      {m.rows.map((row) => {
        const tone = riskTone(row.risk);
        return (
          <li key={row.name} className="rounded-2xl bg-line/[0.03] p-3.5 ring-1 ring-line/[0.07] sm:p-4">
            <div className="flex items-center gap-3">
              <span className={`grid size-10 shrink-0 place-items-center rounded-full text-sm font-bold ${tone.soft}`}>
                {row.name.split(" ").map((p) => p[0]).join("")}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-fg">{row.name}</p>
                <p className="truncate text-xs text-mute">{row.group}</p>
              </div>
              <div className="text-right">
                <p className={`text-lg leading-none font-bold ${tone.text}`}>{row.risk}%</p>
                <p className="mt-1 text-[10px] tracking-wide text-mute uppercase">{m.riskLabel}</p>
              </div>
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-line/[0.06]">
              <div className={`h-full rounded-full bg-gradient-to-r ${tone.bar}`} style={{ width: `${row.risk}%` }} />
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              {row.signals.map((s) => (
                <span key={s} className={`rounded-md px-2 py-0.5 text-[11px] font-medium ring-1 ${tone.chip}`}>
                  {s}
                </span>
              ))}
              <span className="ml-auto inline-flex items-center gap-1 rounded-md bg-brand-500/15 px-2.5 py-1 text-[11px] font-semibold text-brand-200 ring-1 ring-brand-400/25">
                <Icon name="phone" className="size-3" />
                {m.action}
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  </div>
);

export default ChurnMockup;
