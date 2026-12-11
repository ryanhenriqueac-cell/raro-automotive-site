import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { rotaAgendar } from "@/config/navegacao";
import { categorias } from "@/data/servicos";
import { criarMetadata } from "@/lib/metadata";
import { linkWhatsApp, mensagens } from "@/lib/whatsapp";
import { CabecalhoPagina } from "@/components/secoes/CabecalhoPagina";
import { ListaServicos } from "@/components/secoes/ListaServicos";
import { ChamadaFinal } from "@/components/secoes/ChamadaFinal";
import { Botao } from "@/components/ui/Botao";
import { IconeWhatsApp } from "@/components/ui/IconesRedes";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return categorias.map((c) => ({ slug: c.slug }));
}

async function buscar(params: Props["params"]) {
  const { slug } = await params;
  return categorias.find((c) => c.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const c = await buscar(params);
  return criarMetadata(c.nome, `${c.resumo} ${c.chamada} Solicite seu atendimento na RARO Automotive.`, `/servicos/${c.slug}`);
}

export default async function PaginaServico({ params }: Props) {
  const c = await buscar(params);
  return (
    <>
      <CabecalhoPagina titulo={c.nome} texto={c.chamada} foto={c.foto}>
        <Botao href={`${rotaAgendar}?servico=${c.opcaoAgendamento}`}>Solicitar atendimento</Botao>
        <Botao href={linkWhatsApp(mensagens.servico(c.nome))} variante="contorno">
          <IconeWhatsApp /> Converse com a RARO
        </Botao>
      </CabecalhoPagina>

      <section className="secao bg-papel" aria-labelledby="oque">
        <div className="miolo grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <div>
            <h2 id="oque" className="titulo titulo-m text-marinho">
              Como cuidamos
            </h2>
            <p className="mt-5 text-lg">{c.descricao}</p>
          </div>
          <div>
            <h2 className="titulo titulo-m text-marinho">O que fazemos</h2>
            <ListaServicos itens={c.itens} className="mt-6" />
          </div>
        </div>
      </section>

      <section className="secao bg-creme text-marinho-fundo" aria-labelledby="quando">
        <div className="miolo grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
          <div>
            <h2 id="quando" className="titulo titulo-g">
              Quando procurar a RARO
            </h2>
            <p className="mt-5 max-w-sm text-lg">Reconheceu o seu carro? Vale uma avaliação.</p>
          </div>
          <ul>
            {c.quando.map((q) => (
              <li key={q} className="border-b border-marinho/25 py-4 text-lg font-medium">
                {q}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="secao bg-papel" aria-labelledby="beneficios">
        <div className="miolo">
          <h2 id="beneficios" className="titulo titulo-g text-marinho">
            O que muda para você
          </h2>
          <dl className="mt-12 grid gap-10 md:grid-cols-3 md:gap-14">
            {c.beneficios.map((b) => (
              <div key={b.titulo}>
                <dt className="titulo-p text-marinho">{b.titulo}</dt>
                <dd className="mt-2">{b.texto}</dd>
              </div>
            ))}
          </dl>
          <nav aria-label="Outros serviços" className="mt-16 flex flex-wrap gap-x-10 gap-y-4 border-t border-marinho/20 pt-8">
            {categorias
              .filter((o) => o.slug !== c.slug)
              .map((o) => (
                <Link key={o.slug} href={`/servicos/${o.slug}`} className="elo inline-flex items-center gap-2">
                  {o.nome} <ArrowRight size={18} />
                </Link>
              ))}
          </nav>
        </div>
      </section>
      <ChamadaFinal />
    </>
  );
}
