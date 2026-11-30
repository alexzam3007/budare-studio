import type { MetadataRoute } from "next";
import { siteConfig } from "./site-config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.brand} | ${siteConfig.descriptor}`,
    short_name: siteConfig.brand,
    description: siteConfig.description,
    lang: "es-AR",
    start_url: "/",
    display: "standalone",
    background_color: "#171717",
    theme_color: "#171717",
    icons: [
      { src: "/brand/favicon/favicon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/brand/favicon/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/favicon/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
