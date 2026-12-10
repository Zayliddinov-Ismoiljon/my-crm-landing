export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://edu-markaz.uz").replace(/\/$/, "");

export const contacts = {
  phone: "+998953747724",
  phoneDisplay: "+998 95 374 77 24",
  telegram: "markaz_edu_crm_admin",
  telegramUrl: "https://t.me/markaz_edu_crm_admin",
  instagramUrl: "https://www.instagram.com/markaz_edu_crm/",
} as const;

export const brandName = "Markaz EDU CRM";
