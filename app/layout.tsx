import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Budare Studio | Marketing Digital y Producción Audiovisual en Buenos Aires",
  description:
    "Estudio creativo especializado en marketing digital, estrategia de redes sociales, creación de contenido y producción audiovisual para gastronomía, marcas y negocios en Buenos Aires.",
  keywords: ["Budare Studio", "marketing digital", "producción audiovisual", "estrategia de redes sociales", "gastronomía", "Buenos Aires"],
  openGraph: {
    title: "Budare Studio — Aquí se cocinan grandes ideas",
    description:
      "Estrategia digital, creatividad y producción audiovisual para gastronomía, marcas y negocios locales.",
    locale: "es_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Budare Studio — Aquí se cocinan grandes ideas",
    description: "Estrategia digital y producción audiovisual en Buenos Aires.",
  },
  icons: {
    icon: "/brand/favicon/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#171717",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
