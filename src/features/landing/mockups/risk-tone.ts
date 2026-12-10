export const riskTone = (risk: number) => {
  if (risk >= 75) return { text: "text-rose-400", bar: "from-rose-500 to-rose-400", soft: "bg-rose-500/15 text-rose-300", chip: "bg-rose-500/10 text-rose-300 ring-rose-400/20" };
  if (risk >= 50) return { text: "text-amber-400", bar: "from-amber-500 to-amber-300", soft: "bg-amber-500/15 text-amber-300", chip: "bg-amber-500/10 text-amber-300 ring-amber-400/20" };
  return { text: "text-yellow-300", bar: "from-yellow-400 to-yellow-300", soft: "bg-yellow-400/15 text-yellow-200", chip: "bg-yellow-400/10 text-yellow-200 ring-yellow-300/20" };
};
