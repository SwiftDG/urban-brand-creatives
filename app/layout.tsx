import type { Metadata } from "next";
import { DM_Serif_Display, Inter, Cormorant_Garamond } from "next/font/google";
import { ConceptNotice } from "@/components/layout/ConceptNotice";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-serif-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant-garamond",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Urban Brand Creatives",
    template: "%s | Urban Brand Creatives",
  },
  description:
    "A portfolio concept for a Pan-African brand strategy agency. The clients, quotes, figures and team members shown are invented.",
  metadataBase: new URL("https://urban-brand-creatives.vercel.app"),
  openGraph: {
    type: "website",
    siteName: "Urban Brand Creatives",
    url: "https://urban-brand-creatives.vercel.app/",
    title: "Urban Brand Creatives",
    description:
      "A portfolio concept for a Pan-African brand strategy agency. The clients, quotes, figures and team members shown are invented.",
    images: [
      {
        url: "/og-urban-brand.jpg",
        width: 1200,
        height: 630,
        alt: "Dark forest green printed texture with a band of burnt terracotta across the lower third",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${dmSerifDisplay.variable} ${inter.variable} ${cormorantGaramond.variable} font-sans antialiased bg-off-white text-black`}
      >
        <ConceptNotice />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
