import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Markaz EDU CRM",
    short_name: "Markaz EDU",
    description: "Oʻquv markazlar uchun aqlli CRM tizimi",
    start_url: "/uz",
    display: "standalone",
    background_color: "#04060d",
    theme_color: "#04060d",
    icons: [
      { src: "/icon.png", sizes: "192x192", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
