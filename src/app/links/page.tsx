import Link from "next/link";
import { Calendar, Globe, MapPin, Star, Truck, Wrench } from "lucide-react";
import { empresa } from "@/config/empresa";
import { rotaAgendar } from "@/config/navegacao";
import { emDesenvolvimento } from "@/config/recursos";
import { redes } from "@/config/redes";
import { criarMetadata } from "@/lib/metadata";
import { linkWhatsApp, mensagens } from "@/lib/whatsapp";
import { IconeInstagram, IconeWhatsApp, IconeYouTube } from "@/components/ui/IconesRedes";
import { Logo } from "@/components/ui/Logo";

export const metadata = criarMetadata(
  "Links",
  "Todos os canais da RARO Automotive: WhatsApp, agendamento, serviços e redes sociais.",
  "/links",
);

/** Destino do QR Code dos impressos. Não mude esta URL. */
export default function Links() {
  const links = [
    { nome: "Agendar atendimento", href: rotaAgendar, icone: <Calendar /> },
    { nome: "Busca e entrega", href: "/busca-e-entrega", icone: <Truck /> },
    { nome: "Nossos serviços", href: "/servicos", icone: <Wrench /> },
    { nome: "Instagram", href: redes.instagram.url, icone: <IconeInstagram size={24} /> },
    { nome: "YouTube", href: redes.youtube.url, icone: <IconeYouTube size={24} /> },
    { nome: "Como chegar", href: empresa.mapaLink, icone: <MapPin /> },
    { nome: "Avaliar no Google", href: empresa.avaliarGoogle, icone: <Star /> },
    { nome: "Site oficial", href: "/", icone: <Globe /> },
  ];
  return (
    <main className="min-h-dvh bg-marinho text-white">
      <div className="mx-auto flex min-h-dvh max-w-md flex-col px-6 py-10">
        <h1>
          <Logo className="mx-auto w-56" />
        </h1>
        <p className="mt-5 text-center text-white/85">Mecânica, eletrônica e full detailing</p>

        <a
          href={linkWhatsApp(mensagens.geral)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-laranja mt-9 !min-h-16 !text-lg"
        >
          <IconeWhatsApp size={26} /> Chamar no WhatsApp
        </a>

        <ul className="mt-6">
          {links.map(({ nome, href, icone }) => {
            const classe = "flex min-h-15 items-center gap-4 text-lg font-semibold";
            if (!href)
              return emDesenvolvimento ? (
                <li key={nome} className={`${classe} border-b border-white/15 opacity-50`}>
                  {icone} {nome} <small className="ml-auto font-normal">pendente</small>
                </li>
              ) : null;
            return (
              <li key={nome} className="border-b border-white/15">
                {href.startsWith("http") ? (
                  <a href={href} target="_blank" rel="noopener noreferrer" className={`${classe} hover:text-creme`}>
                    {icone} {nome}
                  </a>
                ) : (
                  <Link href={href} className={`${classe} hover:text-creme`}>
                    {icone} {nome}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
        <p className="mt-auto pt-10 text-center text-sm text-white/65">{redes.instagram.usuario}</p>
      </div>
    </main>
  );
}
