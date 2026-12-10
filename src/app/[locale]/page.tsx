import { notFound } from "next/navigation";
import SiteHeader from "@/components/header/site-header";
import SiteFooter from "@/components/site-footer";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildJsonLd } from "@/lib/json-ld";
import Advantages from "@/features/landing/advantages";
import CtaSection from "@/features/landing/cta-section";
import Faq from "@/features/landing/faq";
import Hero from "@/features/landing/hero";
import Modules from "@/features/landing/modules";
import Pains from "@/features/landing/pains";
import Process from "@/features/landing/process";

// Landing to'liq statik (SSG): sahifa server komponentlardan yig'iladi,
// brauzerga faqat forma va mobil menyu uchun kichik JS yuboriladi.
export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(locale, dict)).replace(/</g, "\\u003c") }}
      />
      <SiteHeader locale={locale} dict={dict} />
      <main>
        <Hero dict={dict} />
        <Pains dict={dict} />
        <Advantages dict={dict} />
        <Modules dict={dict} />
        <Process dict={dict} />
        <Faq dict={dict} />
        <CtaSection locale={locale} dict={dict} />
      </main>
      <SiteFooter locale={locale} dict={dict} />
    </>
  );
}
