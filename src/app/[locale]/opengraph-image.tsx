import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Markaz EDU CRM";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

// Kirill harflari to'g'ri chiqishi uchun shriftni build vaqtida yuklaymiz (xato bo'lsa standart shrift)
const loadFont = async (text: string) => {
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=Onest:wght@600&text=${encodeURIComponent(text)}`)).text();
    const url = css.match(/src: url\((.+?)\) format/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
};

export default async function OgImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { meta } = getDictionary(isLocale(locale) ? locale : "uz");
  const logo = await readFile(join(process.cwd(), "public/logo-mark.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  const font = await loadFont(`Markaz EDU CRM edu-markaz.uz ${meta.ogTagline} ${meta.ogPills.join(" ")}`);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          color: "white",
          fontFamily: font ? "Onest" : undefined,
          background: "radial-gradient(circle at 20% 0%, #1b40c4 0%, #070b17 55%), #04060d",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={88} height={88} alt="" />
          <div style={{ display: "flex", fontSize: 40, fontWeight: 600 }}>
            Markaz&nbsp;<span style={{ color: "#93b2ff" }}>EDU</span>&nbsp;<span style={{ color: "#ffd666" }}>CRM</span>
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 68, lineHeight: 1.1, fontWeight: 600, letterSpacing: -2, maxWidth: 980 }}>
          {meta.ogTagline}
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 14 }}>
            {meta.ogPills.map((pill) => (
              <div
                key={pill}
                style={{
                  display: "flex",
                  padding: "12px 24px",
                  borderRadius: 999,
                  fontSize: 26,
                  background: "rgba(58,109,255,0.18)",
                  border: "1px solid rgba(147,178,255,0.35)",
                  color: "#dbe5ff",
                }}
              >
                {pill}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#ffd666" }}>edu-markaz.uz</div>
        </div>
      </div>
    ),
    { ...size, fonts: font ? [{ name: "Onest", data: font, weight: 600, style: "normal" }] : undefined },
  );
}
