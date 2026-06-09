import type { Metadata } from "next";
import { Nunito_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import SchemaOrg from "@/components/shared/SchemaOrg";

// Avenir es fuente del sistema en Mac/iPhone — se usa directo en CSS
// Nunito Sans como respaldo para otros dispositivos
const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-fallback",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hecom.com.mx"),
  title: {
    default: "HECOM | Constructora en Puebla | Construcción Comercial, Residencial e Industrial",
    template: "%s | HECOM Constructora",
  },
  description:
    "Constructora en Puebla con más de 15 años de experiencia. Construcción comercial para Walmart, OXXO, Liverpool. Vivienda residencial y naves industriales en Puebla y todo México.",
  keywords: [
    "constructora en Puebla",
    "construcción comercial Puebla",
    "constructora Cholula",
    "nave industrial Puebla",
    "construcción residencial Puebla",
    "constructora llave en mano México",
    "HECOM constructora",
  ],
  authors: [{ name: "HECOM" }],
  creator: "HECOM",
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: "https://hecom.com.mx",
    siteName: "HECOM Constructora",
    title: "HECOM | Constructora en Puebla",
    description:
      "Más de 15 años construyendo para las empresas más importantes de México. Construcción comercial, residencial e industrial en Puebla.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "HECOM Constructora en Puebla",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HECOM | Constructora en Puebla",
    description:
      "Más de 15 años construyendo para las empresas más importantes de México.",
  },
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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${nunitoSans.variable}`}>
      <head>
        <SchemaOrg />
      </head>
      <body className="font-inter">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
