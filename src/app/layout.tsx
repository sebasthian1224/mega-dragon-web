import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { siteConfig } from "@/data/siteConfig";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://mega-dragon-riobamba.vercel.app";

const defaultTitle =
  "Mega Dragón Centro Comercial | Importadora y Novedades en Riobamba";
const defaultDescription =
  "Todo en hogar, juguetería, tecnología, ferretería, belleza y artículos de temporada en Riobamba. Visítanos en Calles La Habana y Cien Fuegos.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: "%s | Mega Dragón Centro Comercial",
  },
  description: defaultDescription,
  keywords: [
    "Mega Dragón Centro Comercial Riobamba",
    "importadora en Riobamba",
    "centro comercial Riobamba",
    "variedad Riobamba",
    "hogar y decoración Riobamba",
    "juguetería Riobamba",
    "ferretería Riobamba",
    "novedades Riobamba",
  ],
  authors: [{ name: siteConfig.name }],
  icons: {
    icon: "/images/logo-mega-dragon.png",
    apple: "/images/logo-mega-dragon.png",
  },
  openGraph: {
    title: defaultTitle,
    description: defaultDescription,
    url: "/",
    siteName: siteConfig.name,
    locale: "es_EC",
    type: "website",
    images: [
      {
        url: "/images/fachada.jpeg",
        width: 1200,
        height: 630,
        alt: `Fachada de ${siteConfig.name} en Riobamba`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: ["/images/fachada.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Store", "LocalBusiness"],
  name: siteConfig.name,
  description: defaultDescription,
  url: siteUrl,
  image: `${siteUrl}/images/fachada.jpeg`,
  logo: `${siteUrl}/images/logo-mega-dragon.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Calles La Habana y Cien Fuegos",
    postalCode: "060101",
    addressLocality: "Riobamba",
    addressCountry: "EC",
  },
  hasMap: siteConfig.maps.url,
  sameAs: [siteConfig.social.tiktok.url],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "09:00",
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-brand-red selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        <WhatsAppButton />
      </body>
    </html>
  );
}
