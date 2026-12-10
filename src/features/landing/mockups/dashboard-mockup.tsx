import Image from "next/image";
import Icon, { TelegramLogo, type IconName } from "@/components/icon";
import type { Dictionary } from "@/i18n/dictionaries";
import { riskTone } from "./risk-tone";

const navIcons: IconName[] = ["grid", "users", "layers", "wallet", "calendar", "chart"];
const revenue = [52, 58, 61, 67, 76, 84.6];

const RevenueChart = ({ months }: { months: string[] }) => {
  const w = 320;
  const h = 130;
  const min = 40;
  const max = 92;
  const pts = revenue.map((v, i) => [(i / (revenue.length - 1)) * w, h - ((v - min) / (max - min)) * h] as const);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const [lx, ly] = pts[pts.length - 1];

  return (
    <div>
      <svg viewBox={`-6 -10 ${w + 12} ${h + 16}`} className="h-auto w-full overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id="rev-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#3a6dff" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#3a6dff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="rev-line" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#5f8dff" />
            <stop offset="100%" stopColor="#ffd666" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((g) => (
          <line key={g} x1="0" x2={w} y1={h * g} y2={h * g} stroke="currentColor" className="text-line/10" strokeDasharray="3 5" vectorEffect="non-scaling-stroke" />
        ))}
        <path d={`${line} L${w} ${h} L0 ${h} Z`} fill="url(#rev-fill)" />
        <path d={line} fill="none" stroke="url(#rev-line)" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        <circle cx={lx} cy={ly} r="9" fill="#ffc233" opacity="0.2" />
        <circle cx={lx} cy={ly} r="4" fill="#ffd666" strokeWidth="2" className="stroke-ink-900" />
      </svg>
      <div className="mt-2 flex justify-between text-[10px] text-mute">
        {months.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
    </div>
  );
};

const DashboardMockup = ({ d }: { d: Dictionary["dashboard"] }) => (
  <div className="relative mx-auto max-w-5xl">
    <div aria-hidden="true" className="absolute inset-x-[10%] top-[8%] h-3/4 rounded-full bg-brand-600/35 blur-[90px]" />

    <div className="relative rounded-[22px] bg-gradient-to-b from-line/20 via-line/[0.06] to-line/[0.02] p-px shadow-[0_50px_120px_-30px_rgba(36,83,240,0.6)]">
      <div className="overflow-hidden rounded-[21px] bg-ink-900">
        {/* Oyna paneli */}
        <div className="flex items-center gap-2 border-b border-line/[0.06] bg-ink-850 px-4 py-3">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
          <div className="mx-auto flex w-full max-w-xs items-center gap-2 rounded-lg bg-line/[0.04] px-3 py-1.5 text-[11px] text-mute ring-1 ring-line/[0.06]">
            <Icon name="shield" className="size-3 text-emerald-400" />
            Markaz EDU CRM
          </div>
          <span className="w-12" />
        </div>

        <div className="grid md:grid-cols-[190px_1fr]">
          {/* Yon menyu */}
          <aside className="hidden border-r border-line/[0.06] bg-ink-850/60 p-3 md:block">
            <div className="mb-4 flex items-center gap-2 px-2 pt-1">
              <Image src="/logo-mark.png" alt="" width={24} height={24} className="size-6" />
              <span className="text-xs font-bold text-fg">Markaz EDU</span>
            </div>
            <ul className="space-y-1">
              {d.nav.map((item, i) => (
                <li
                  key={item}
                  className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs ${
                    i === 0 ? "bg-brand-500/15 font-semibold text-fg ring-1 ring-brand-400/25" : "text-mute"
                  }`}
                >
                  <Icon name={navIcons[i]} className={`size-4 ${i === 0 ? "text-brand-300" : ""}`} />
                  {item}
                </li>
              ))}
            </ul>
          </aside>

          {/* Asosiy qism */}
          <div className="p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-fg">{d.title}</p>
              <span className="rounded-md bg-line/[0.05] px-2.5 py-1 text-[11px] text-body ring-1 ring-line/[0.08]">{d.period}</span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
              {d.kpis.map((kpi) => (
                <div key={kpi.label} className="rounded-xl bg-line/[0.03] p-3 ring-1 ring-line/[0.07]">
                  <p className="truncate text-[11px] text-mute">{kpi.label}</p>
                  <p className="mt-1.5 text-lg font-semibold tracking-tight text-fg sm:text-xl">{kpi.value}</p>
                  <p className={`mt-1 inline-flex items-center gap-1 text-[11px] font-medium ${kpi.up ? "text-emerald-400" : "text-sky-300"}`}>
                    <Icon name={kpi.up ? "trendUp" : "trendDown"} className="size-3" strokeWidth={2.4} />
                    {kpi.delta}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-2.5 grid gap-2.5 lg:grid-cols-[1.6fr_1fr]">
              <div className="rounded-xl bg-line/[0.03] p-4 ring-1 ring-line/[0.07]">
                <div className="mb-3 flex items-baseline justify-between">
                  <p className="text-xs font-semibold text-fg">{d.chartTitle}</p>
                  <p className="text-[10px] text-mute">{d.chartUnit}</p>
                </div>
                <RevenueChart months={d.months} />
              </div>

              <div className="rounded-xl bg-line/[0.03] p-4 ring-1 ring-line/[0.07]">
                <p className="mb-3 flex items-center gap-1.5 text-xs font-semibold text-fg">
                  <Icon name="alert" className="size-3.5 text-rose-400" />
                  {d.riskTitle}
                </p>
                <ul className="space-y-2.5">
                  {d.riskItems.map((r) => {
                    const tone = riskTone(r.risk);
                    return (
                      <li key={r.name} className="flex items-center gap-2.5">
                        <span className={`grid size-7 shrink-0 place-items-center rounded-full text-[10px] font-bold ${tone.soft}`}>
                          {r.name.slice(0, 1)}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[11px] font-medium text-fg-soft">{r.name}</p>
                          <p className="truncate text-[10px] text-mute">{r.reason}</p>
                        </div>
                        <span className={`text-[11px] font-semibold ${tone.text}`}>{r.risk}%</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Suzib turuvchi bildirishnomalar */}
    <div className="animate-float absolute top-[22%] -left-10 hidden w-64 rounded-2xl border border-line/10 bg-ink-800/90 p-3.5 shadow-2xl shadow-shade backdrop-blur-md xl:block">
      <div className="flex items-center gap-2 text-[11px] text-mute">
        <span className="grid size-5 place-items-center rounded-full bg-[#2aabee] text-white">
          <TelegramLogo className="size-3" />
        </span>
        <span className="font-medium text-body">{d.toastApp}</span>
        <span className="ml-auto">{d.toastTime}</span>
      </div>
      <p className="mt-2 text-sm font-semibold text-fg">✅ {d.toastTitle}</p>
      <p className="text-xs text-body">{d.toastText}</p>
    </div>

    <div className="animate-float-slow absolute -right-8 bottom-[14%] hidden w-60 rounded-2xl border border-rose-400/20 bg-ink-800/90 p-3.5 shadow-2xl shadow-shade backdrop-blur-md xl:block [animation-delay:-3s]">
      <p className="flex items-center gap-2 text-xs font-semibold text-rose-300">
        <Icon name="trendDown" className="size-4" strokeWidth={2.2} />
        {d.lossTitle}
      </p>
      <p className="mt-1.5 text-sm font-medium text-fg">{d.lossText}</p>
    </div>
  </div>
);

export default DashboardMockup;
