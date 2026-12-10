import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { uz: `${siteUrl}/uz`, ru: `${siteUrl}/ru`, "x-default": `${siteUrl}/uz` };

  return locales.map((locale) => ({
    url: `${siteUrl}/${locale}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: locale === "uz" ? 1 : 0.9,
    alternates: { languages },
  }));
}
