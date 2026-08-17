import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Great_Vibes } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const script = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-script",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Carmesim Joias — Detalhes que eternizam momentos",
  description:
    "Semijoias escolhidas para transformar momentos especiais em memórias que permanecem. Carmesim Joias — curadoria, qualidade e significado em cada peça.",
  openGraph: {
    title: "Carmesim Joias — Detalhes que eternizam momentos",
    description:
      "Semijoias escolhidas para transformar momentos especiais em memórias que permanecem.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${sans.variable} ${script.variable}`}>
      <body className="bg-wine-dark text-cream antialiased">{children}</body>
    </html>
  );
}
