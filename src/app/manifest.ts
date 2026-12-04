import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/siteConfig";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.brand.name} — Calicut & Kerala Private Tour Operator`,
    short_name: siteConfig.brand.shortName,
    description: siteConfig.brand.description,
    start_url: "/",
    display: "standalone",
    background_color: "#FFFCF5",
    theme_color: "#183D2B",
    icons: [
      {
        src: "/images/logo.webp",
        sizes: "any",
        type: "image/webp",
      },
    ],
  };
}
