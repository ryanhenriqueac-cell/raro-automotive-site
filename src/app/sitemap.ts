import type { MetadataRoute } from "next";
import { navegacao, rotaAgendar } from "@/config/navegacao";
import { seo } from "@/config/seo";
import { categorias } from "@/data/servicos";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...navegacao.map((n) => n.href),
    ...categorias.map((c) => `/servicos/${c.slug}`),
    rotaAgendar,
    "/links",
    "/politica-de-privacidade",
  ].map((caminho) => ({ url: `${seo.url}${caminho === "/" ? "/" : `${caminho.replace(/\/$/, "")}/`}` }));
}
