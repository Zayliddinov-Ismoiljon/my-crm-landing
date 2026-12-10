import Icon, { type IconName } from "@/components/icon";
import SectionHeading from "@/components/section-heading";
import type { Dictionary } from "@/i18n/dictionaries";

const icons: Record<string, IconName> = {
  students: "users",
  groups: "layers",
  payments: "wallet",
  attendance: "calendar",
  leads: "target",
  expenses: "receipt",
  salary: "banknote",
  reports: "chart",
  churn: "alert",
  bot: "send",
};

const highlighted = new Set(["reports", "churn", "bot"]);

const Modules = ({ dict }: { dict: Dictionary }) => {
  const m = dict.modules;

  return (
    <section id="modules" aria-labelledby="modules-title" className="relative overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-1/2 h-[30rem] w-[60rem] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(58,109,255,0.14),transparent)]"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading id="modules-title" eyebrow={m.eyebrow} title={m.title} subtitle={m.subtitle} />

        <ul className="mt-14 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
          {m.items.map((item) => {
            const hot = highlighted.has(item.id);
            return (
              <li
                key={item.id}
                className={`reveal card group p-5 transition-transform duration-300 hover:-translate-y-1 ${
                  hot ? "shadow-[0_0_0_1px_rgba(255,194,51,0.22),0_20px_50px_-25px_rgba(255,194,51,0.4)]" : ""
                }`}
              >
                <span
                  className={`grid size-11 place-items-center rounded-xl ring-1 transition-colors ${
                    hot ? "bg-gold-400/10 text-gold-300 ring-gold-400/30" : "bg-brand-500/10 text-brand-300 ring-brand-400/20 group-hover:bg-brand-500/20"
                  }`}
                >
                  <Icon name={icons[item.id]} />
                </span>
                <h3 className="mt-4 text-base font-semibold text-fg">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mute">{item.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Modules;
