const SectionHeading = ({
  eyebrow,
  title,
  subtitle,
  id,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  id?: string;
  align?: "center" | "left";
}) => (
  <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
    <p className="inline-flex items-center gap-2 rounded-full border border-brand-400/25 bg-brand-500/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-brand-200 uppercase">
      <span className="size-1.5 rounded-full bg-gold-400 shadow-[0_0_10px] shadow-gold-400" />
      {eyebrow}
    </p>
    <h2 id={id} className="text-gradient mt-5 text-3xl leading-[1.12] font-semibold tracking-tight text-balance sm:text-4xl lg:text-[44px]">
      {title}
    </h2>
    {subtitle && <p className="mt-5 text-base leading-relaxed text-pretty text-mute sm:text-lg">{subtitle}</p>}
  </div>
);

export default SectionHeading;
