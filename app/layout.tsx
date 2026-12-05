import type { Metadata, Viewport } from "next";
import "./globals.css";
import { siteConfig } from "./site-config";
import { siteUrl } from "./site-url";

const title = `${siteConfig.brand} | Estudio creativo en la Ciudad Autónoma de Buenos Aires`;
const socialTitle = `${siteConfig.brand} | ${siteConfig.positioning}`;

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.brand,
  slogan: siteConfig.tagline,
  description: siteConfig.description,
  email: siteConfig.email,
  telephone: siteConfig.telephone,
  areaServed: { "@type": "City", name: "Ciudad Autónoma de Buenos Aires", containedInPlace: { "@type": "Country", name: "Argentina" } },
  sameAs: [siteConfig.instagramUrl],
  ...(siteUrl && { url: siteUrl, logo: `${siteUrl}/brand/social/avatar.png` }),
};

export const metadata: Metadata = {
  ...(siteUrl && { metadataBase: new URL(siteUrl), alternates: { canonical: "/" } }),
  title,
  description: siteConfig.description,
  openGraph: {
    title: socialTitle,
    description: siteConfig.description,
    siteName: siteConfig.brand,
    ...(siteUrl && { url: "/" }),
    locale: "es_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description: siteConfig.description,
  },
  icons: {
    icon: [
      { url: "/brand/favicon/favicon.png", sizes: "64x64", type: "image/png" },
      { url: "/brand/favicon/favicon.svg", type: "image/svg+xml" },
    ],
    apple: { url: "/brand/favicon/icon-192.png", sizes: "192x192", type: "image/png" },
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-AR">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} />
        {children}
      </body>
    </html>
  );
}
