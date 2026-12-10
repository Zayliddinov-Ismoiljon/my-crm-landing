export const locales = ["uz", "ru"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "uz";

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const ogLocale: Record<Locale, string> = { uz: "uz_UZ", ru: "ru_RU" };
