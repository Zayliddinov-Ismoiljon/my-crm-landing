import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { brandName, contacts, siteUrl } from "./site";

// Google / Yandex uchun tuzilgan ma'lumotlar (schema.org)
export const buildJsonLd = (locale: Locale, dict: Dictionary) => {
  const pageUrl = `${siteUrl}/${locale}`;
  const orgId = `${siteUrl}/#organization`;
  const inLanguage = locale === "uz" ? "uz-Latn" : "ru";

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: brandName,
        url: siteUrl,
        logo: `${siteUrl}/logo.png`,
        sameAs: [contacts.instagramUrl, contacts.telegramUrl],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: contacts.phone,
          contactType: "sales",
          areaServed: "UZ",
          availableLanguage: ["Uzbek", "Russian"],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: brandName,
        publisher: { "@id": orgId },
        inLanguage: ["uz-Latn", "ru"],
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: dict.meta.title,
        description: dict.meta.description,
        inLanguage,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#software` },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${siteUrl}/#software`,
        name: brandName,
        url: pageUrl,
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "CRM",
        operatingSystem: "Web",
        description: dict.meta.description,
        featureList: dict.modules.items.map((item) => item.title),
        publisher: { "@id": orgId },
        inLanguage,
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        inLanguage,
        mainEntity: dict.faq.items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
};
