import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Budare Studio — Digital & Creative Studio",
    short_name: "Budare",
    description:
      "Estudio creativo especializado en marketing digital, producción audiovisual y gestión de redes sociales.",
    start_url: "/",
    display: "standalone",
    background_color: "#171717",
    theme_color: "#171717",
    icons: [
      {
        src: "/brand/favicon/favicon.svg",
        sizes: "476x476",
        type: "image/svg+xml",
      },
    ],
  };
}
