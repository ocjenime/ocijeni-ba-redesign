import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "ocijeni.ba | Pronađi. Ocijeni. Pouzdano.",
  description:
    "Najveća platforma za recenzije tvrtki u Bosni i Hercegovini. Pronađite provjerene usluge, pročitajte iskustva korisnika i ocijenite kompanije koje zaslužuju vaše povjerenje.",
  keywords: [
    "recenzije",
    "ocijene",
    "tvrtke",
    "Bosna i Hercegovina",
    "review",
    "ocijeni.ba",
  ],
  authors: [{ name: "ocijeni.ba" }],
  openGraph: {
    title: "ocijeni.ba | Pronađi. Ocijeni. Pouzdano.",
    description:
      "Najveća platforma za recenzije tvrtki u Bosni i Hercegovini.",
    type: "website",
    locale: "bs_BA",
  },
  twitter: {
    card: "summary_large_image",
    title: "ocijeni.ba | Pronađi. Ocijeni. Pouzdano.",
    description:
      "Najveća platforma za recenzije tvrtki u Bosni i Hercegovini.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="bs"
      className={`${spaceGrotesk.variable} ${inter.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
