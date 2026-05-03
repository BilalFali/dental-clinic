import type { Metadata } from "next";
import { DM_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cabinet-dechoucha-amroune.dz"),
  title: {
    default: "Cabinet Dentaire Dechoucha & Amroune | M'sila, Algérie",
    template: "%s | Cabinet Dentaire Dechoucha & Amroune",
  },
  description:
    "Cabinet dentaire moderne à M'sila, Algérie. Soins dentaires de qualité : détartrage, blanchiment, implants, orthodontie. Prenez rendez-vous dès aujourd'hui.",
  keywords: [
    "dentiste M'sila",
    "cabinet dentaire M'sila",
    "implants dentaires Algérie",
    "blanchiment dentaire M'sila",
    "orthodontie M'sila",
    "Dechoucha",
    "Amroune",
    "soins dentaires",
  ],
  authors: [{ name: "Cabinet Dentaire Dechoucha & Amroune" }],
  openGraph: {
    title: "Cabinet Dentaire Dechoucha & Amroune | M'sila, Algérie",
    description:
      "Des soins dentaires de qualité supérieure dans un environnement moderne et bienveillant. Votre santé bucco-dentaire est entre de bonnes mains.",
    url: "https://cabinet-dechoucha-amroune.dz",
    siteName: "Cabinet Dentaire Dechoucha & Amroune",
    locale: "fr_DZ",
    type: "website",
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
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${dmSans.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
