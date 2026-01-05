import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { Navbar, Footer } from "@/components/layout";
import { ScrollToTop } from "@/components/ui";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://thelane.co";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "The Lane | Wedding Planner en Bogotá - Bodas y Eventos Exclusivos",
    template: "%s | The Lane Weddings & Events",
  },
  description: "Wedding planner premium en Bogotá, Colombia. Organizamos bodas de ensueño, eventos corporativos y celebraciones exclusivas. +10 años de experiencia creando momentos inolvidables. Cotiza gratis.",
  keywords: [
    "wedding planner Bogotá",
    "organizador de bodas Colombia",
    "bodas exclusivas Bogotá",
    "planificación de bodas",
    "coordinador de bodas",
    "eventos corporativos Bogotá",
    "bodas destino Colombia",
    "destination wedding Colombia",
    "bodas de lujo",
    "quinceañeras Bogotá",
    "eventos sociales",
    "decoración de bodas",
    "catering bodas Bogotá",
    "mejor wedding planner Colombia",
    "organización de eventos",
  ],
  authors: [{ name: "The Lane Weddings & Events" }],
  creator: "The Lane Weddings & Events",
  publisher: "The Lane Weddings & Events",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: siteUrl,
    siteName: "The Lane Weddings & Events",
    title: "The Lane | Wedding Planner Premium en Bogotá",
    description: "Organizamos bodas de ensueño y eventos exclusivos en Bogotá, Colombia. Más de 10 años creando momentos inolvidables.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "The Lane - Wedding Planner en Bogotá",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Lane | Wedding Planner Premium en Bogotá",
    description: "Organizamos bodas de ensueño y eventos exclusivos en Bogotá, Colombia.",
    images: ["/og-image.jpg"],
  },
  verification: {
    google: "tu-codigo-de-verificacion-google",
  },
  alternates: {
    canonical: siteUrl,
  },
  category: "Wedding Planning",
};

// Structured Data - Organization Schema
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": siteUrl,
  name: "The Lane Weddings & Events",
  description: "Wedding planner premium en Bogotá, Colombia. Organizamos bodas de ensueño y eventos exclusivos.",
  url: siteUrl,
  telephone: "+57 300 123 4567",
  email: "hola@thelane.co",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Zona G",
    addressLocality: "Bogotá",
    addressRegion: "Cundinamarca",
    postalCode: "110111",
    addressCountry: "CO",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 4.6486,
    longitude: -74.0628,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "18:00",
  },
  priceRange: "$$$",
  image: `${siteUrl}/og-image.jpg`,
  sameAs: [
    "https://www.instagram.com/thelane_weddings",
    "https://www.facebook.com/thelaneweddings",
    "https://www.pinterest.com/thelaneweddings",
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5",
    reviewCount: "48",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Servicios de Wedding Planning",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Paquete Esencial",
          description: "Coordinación del día del evento para bodas íntimas",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Paquete Premium",
          description: "Planificación completa de 6 meses para tu boda",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Paquete Luxury",
          description: "Experiencia completa de wedding planning desde 12 meses",
        },
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${playfair.variable} ${inter.variable}`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}

