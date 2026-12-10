const ymId = process.env.NEXT_PUBLIC_YM_ID;

// Lid yuborilganda konversiyani analitikaga yozish
export const trackLead = () => {
  if (typeof window === "undefined") return;
  const w = window as unknown as { gtag?: (...args: unknown[]) => void; ym?: (...args: unknown[]) => void };
  w.gtag?.("event", "generate_lead");
  if (ymId) w.ym?.(Number(ymId), "reachGoal", "lead");
};
