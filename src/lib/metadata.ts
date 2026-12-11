import type { Metadata } from "next";
import { seo } from "@/config/seo";

export function criarMetadata(titulo: string, descricao: string, rota: string): Metadata {
  // trailingSlash: true no next.config: o endereço oficial termina em "/".
  const caminho = rota === "/" ? "/" : `${rota.replace(/\/$/, "")}/`;
  return {
    title: titulo,
    description: descricao,
    alternates: { canonical: caminho },
    openGraph: {
      title: `${titulo} | RARO Automotive`,
      description: descricao,
      url: caminho,
      siteName: "RARO Automotive",
      locale: "pt_BR",
      type: "website",
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "RARO Automotive" }],
    },
    metadataBase: new URL(seo.url),
  };
}
