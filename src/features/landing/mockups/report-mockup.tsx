import Icon from "@/components/icon";
import type { Dictionary } from "@/i18n/dictionaries";

const formatValue = (v: number, unit: string) =>
  `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v).toFixed(1).replace(".", ",")} ${unit}`;

const tagStyles: Record<string, string> = {
  best: "bg-emerald-500/10 text-emerald-300 ring-emerald-400/25",
  low: "bg-amber-500/10 text-amber-300 ring-amber-400/25",
  loss: "bg-rose-500/10 text-rose-300 ring-rose-400/25",
};

const ReportMockup = ({ m }: { m: Dictionary["reports"]["mock"] }) => {
  const max = Math.max(...m.groups.map((g) => Math.abs(g.value)));
  const tags = m.tags as Record<string, string>;

  return (
    <div className="card overflow-hidden p-5 shadow-[0_40px_100px_-40px_rgba(16,185,129,0.3)] sm:p-6">
      <div aria-hidden="true" className="absolute -bottom-24 -left-24 size-64 rounded-full bg-emerald-500/10 blur-3xl" />

      <div className="relative flex items-center justify-between">
        <p className="flex items-center gap-2 text-base font-semibold text-fg">
          <span className="grid size-8 place-items-center rounded-lg bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/25">
            <Icon name="chart" className="size-4" />
          </span>
          {m.title}
        </p>
        <span className="rounded-md bg-line/[0.05] px-2.5 py-1 text-xs text-body ring-1 ring-line/[0.08]">{m.period}</span>
      </div>

      <div className="relative mt-5 grid grid-cols-3 gap-2">
        {m.summary.map((s, i) => (
          <div key={s.label} className={`rounded-xl p-3 ring-1 ${i === 2 ? "bg-emerald-500/[0.08] ring-emerald-400/20" : "bg-line/[0.03] ring-line/[0.07]"}`}>
            <p className="truncate text-[11px] text-mute">{s.label}</p>
            <p className={`mt-1 text-sm font-semibold tracking-tight sm:text-base ${i === 2 ? "text-emerald-300" : "text-fg"}`}>{s.value}</p>
          </div>
        ))}
      </div>

      <ul className="relative mt-5 space-y-3.5">
        {m.groups.map((g) => {
          const negative = g.value < 0;
          return (
            <li key={g.name}>
              <div className="flex items-center gap-2">
                <p className="truncate text-sm text-fg-soft">{g.name}</p>
                {g.tag && (
                  <span className={`shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-semibold ring-1 ${tagStyles[g.tag]}`}>{tags[g.tag]}</span>
                )}
                <p className={`ml-auto shrink-0 text-sm font-semibold tabular-nums ${negative ? "text-rose-400" : "text-emerald-300"}`}>
                  {formatValue(g.value, m.unit)}
                </p>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-line/[0.06]">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${negative ? "from-rose-600 to-rose-400" : "from-emerald-600 to-emerald-300"}`}
                  style={{ width: `${Math.max(6, (Math.abs(g.value) / max) * 100)}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default ReportMockup;
