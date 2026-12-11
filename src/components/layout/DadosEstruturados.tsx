import { empresa } from "@/config/empresa";
import { redes } from "@/config/redes";
import { seo } from "@/config/seo";

/** JSON-LD só com dados reais. Vira AutoRepair quando houver endereço. */
export function DadosEstruturados() {
  const { endereco, whatsapp, telefone, email } = empresa;
  const dados = {
    "@context": "https://schema.org",
    "@type": endereco ? "AutoRepair" : "Organization",
    name: empresa.nome,
    alternateName: [empresa.nomeComercial, empresa.nomeAnterior],
    url: seo.url,
    logo: `${seo.url}/icon.png`,
    image: `${seo.url}/opengraph-image.png`,
    sameAs: [redes.instagram.url, redes.youtube.url],
    telephone: telefone ?? (whatsapp ? `+${whatsapp.numero}` : undefined),
    email: email ?? undefined,
    areaServed: empresa.regiao ?? undefined,
    hasMap: empresa.mapaLink ?? undefined,
    address: endereco
      ? {
          "@type": "PostalAddress",
          streetAddress: `${endereco.rua} - ${endereco.bairro}`,
          addressLocality: endereco.cidade,
          addressRegion: endereco.uf,
          postalCode: endereco.cep,
          addressCountry: "BR",
        }
      : undefined,
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(dados).replace(/</g, "\\u003c") }}
    />
  );
}
