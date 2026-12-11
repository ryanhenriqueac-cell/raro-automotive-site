import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { rotaAgendar } from "@/config/navegacao";
import { categorias } from "@/data/servicos";
import { criarMetadata } from "@/lib/metadata";
import { CabecalhoPagina } from "@/components/secoes/CabecalhoPagina";
import { BuscaEntrega } from "@/components/secoes/BuscaEntrega";
import { ChamadaFinal } from "@/components/secoes/ChamadaFinal";
import { Botao } from "@/components/ui/Botao";
import { ListaServicos } from "@/components/secoes/ListaServicos";

export const metadata = criarMetadata(
  "Serviços",
  "Mecânica, eletrônica automotiva, diagnóstico avançado e full detailing em uma só oficina. Conheça os serviços da RARO Automotive.",
  "/servicos",
);

export default function Servicos() {
  return (
    <>
      <CabecalhoPagina
        titulo="Um lugar para cuidar do carro inteiro"
        texto="Mecânica, eletrônica e estética trabalhando juntas. Se não souber o que o carro tem, comece contando o que ele está fazendo."
      >
        <Botao href={rotaAgendar}>Solicite uma avaliação</Botao>
      </CabecalhoPagina>

      <div className="bg-papel">
        {categorias.map((c, i) => (
          <section key={c.slug} className="secao border-b border-marinho/15" aria-labelledby={c.slug}>
            <div className="miolo grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-20">
              <div className={`relative aspect-[4/3] overflow-hidden rounded-md ${i % 2 ? "lg:order-last" : ""}`}>
                <Image src={c.foto.src} alt={c.foto.alt} fill sizes="(min-width: 64rem) 50vw, 100vw" className="object-cover" />
              </div>
              <div>
                <h2 id={c.slug} className="titulo titulo-g text-marinho">
                  {c.nome}
                </h2>
                <p className="mt-5 text-lg">{c.descricao}</p>
                <ListaServicos itens={c.itens} className="mt-7" />
                <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5 px-1.5">
                  <Botao href={`${rotaAgendar}?servico=${c.opcaoAgendamento}`}>Solicitar atendimento</Botao>
                  <Link href={`/servicos/${c.slug}`} className="elo inline-flex items-center gap-2">
                    Saiba mais <span className="sr-only">sobre {c.nome}</span>
                    <ArrowRight size={20} />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
      <BuscaEntrega />
      <ChamadaFinal />
    </>
  );
}
