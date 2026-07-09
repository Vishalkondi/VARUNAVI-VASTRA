import type { Metadata } from "next";
import { Cinzel, Jost } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AiStylist from "@/components/AiStylist";
import WhatsAppButton from "@/components/WhatsAppButton";
import MobileDock from "@/components/MobileDock";
import AnnouncementBar from "@/components/AnnouncementBar";
import { SITE_INFO } from "@/lib/site-info";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600"],
});

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://varunavi.example.com";
const TITLE = `${SITE_INFO.name} — Handwoven Sarees & Ethnic Wear`;
const DESCRIPTION =
  "Kanjeevaram, Banarasi, and handloom cotton sarees, lehengas, and kurta sets — woven by artisans across India. Worldwide shipping.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: `%s — ${SITE_INFO.name}` },
  description: DESCRIPTION,
  keywords: ["sarees", "kanjeevaram", "banarasi silk", "ethnic wear", "lehenga", "Indian clothing", "Solapur"],
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    siteName: SITE_INFO.name,
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: SITE_INFO.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: SITE_INFO.name,
  description: DESCRIPTION,
  telephone: SITE_INFO.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE_INFO.address.line,
    addressLocality: "Solapur",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  openingHours: "Mo-Su 00:00-23:59",
  image: `${SITE_URL}/og-image.png`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${cinzel.variable} ${jost.variable} antialiased`} suppressHydrationWarning>
        <AnnouncementBar />
        <Header />
        <main className="pb-16 md:pb-0">{children}</main>
        <Footer />
        <AiStylist />
        <WhatsAppButton />
        <MobileDock />
      </body>
    </html>
  );
}
