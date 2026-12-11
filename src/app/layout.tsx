import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Saira } from "next/font/google";
import { seo } from "@/config/seo";
import { DadosEstruturados } from "@/components/layout/DadosEstruturados";
import "./globals.css";

const display = Saira({
  variable: "--fonte-display",
  subsets: ["latin"],
  axes: ["wdth"],
  style: ["normal", "italic"],
});

const texto = Instrument_Sans({ variable: "--fonte-texto", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(seo.url),
  title: { default: seo.titulo, template: "%s | RARO Automotive" },
  description: seo.descricao,
  applicationName: "RARO Automotive",
  alternates: { canonical: "/" },
  openGraph: {
    title: seo.titulo,
    description: seo.descricao,
    siteName: "RARO Automotive",
    locale: "pt_BR",
    type: "website",
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  robots: seo.indexar ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#002449" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${texto.variable}`} data-scroll-behavior="smooth">
      <body>
        {children}
        <DadosEstruturados />
      </body>
    </html>
  );
}
