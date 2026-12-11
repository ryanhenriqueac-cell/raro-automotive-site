import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { redes } from "@/config/redes";
import { projetos, usandoExemplos } from "@/data/projetos";
import { Hero } from "@/components/secoes/Hero";
import { PaineisServicos } from "@/components/secoes/PaineisServicos";
import { LuzesPainel } from "@/components/secoes/LuzesPainel";
import { BuscaEntrega } from "@/components/secoes/BuscaEntrega";
import { PadraoAtendimento } from "@/components/secoes/PadraoAtendimento";
import { PerguntasFrequentes } from "@/components/secoes/PerguntasFrequentes";
import { ChamadaFinal } from "@/components/secoes/ChamadaFinal";
import { Necessidades } from "@/components/secoes/Necessidades";
import { Avaliacoes } from "@/components/secoes/Avaliacoes";
import { PainelMarca } from "@/components/secoes/PainelMarca";
import { Galeria } from "@/components/projetos/Galeria";
import { Botao } from "@/components/ui/Botao";
import { Pendencia } from "@/components/ui/Pendencia";
import { IconeInstagram } from "@/components/ui/IconesRedes";

export default function Inicio() {
  return (
    <>
      <Hero />
      <Necessidades />

      <section className="secao overflow-hidden bg-papel" aria-labelledby="servicos-titulo">
        <div className="miolo">
          <div className="mb-10 grid gap-5 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <h2 id="servicos-titulo" className="titulo titulo-g text-marinho">
              Tudo o que seu carro precisa, no mesmo lugar.
            </h2>
            <p className="max-w-md text-lg lg:justify-self-end">
              Do popular ao esportivo, nacional ou importado. O que muda é o carro. O padrão de cuidado é o mesmo.
            </p>
          </div>
          <PaineisServicos />
        </div>
      </section>

      <section className="secao bg-creme text-marinho-fundo" aria-labelledby="raro-titulo">
        <div className="miolo grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-20">
          <PainelMarca className="order-last min-h-[27rem] sm:min-h-[30rem] lg:order-first lg:aspect-[4/5]" />
          <div className="revelar">
            <h2 id="raro-titulo" className="titulo titulo-g">
              Mais do que uma oficina. Uma nova experiência automotiva.
            </h2>
            <p className="mt-7 text-lg">
              A RARO Automotive nasceu da paixão por carros e da busca por uma forma diferente de oferecer serviços
              automotivos. Unimos conhecimento técnico, tecnologia e transparência para proporcionar um atendimento
              cuidadoso, personalizado e comprometido com cada veículo.
            </p>
            <Link href="/a-raro" className="elo mt-8 inline-flex items-center gap-2 text-lg">
              Conheça a RARO <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      <section className="secao bg-grafite text-white" aria-labelledby="tecnologia-titulo">
        <div className="miolo grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            <h2 id="tecnologia-titulo" className="titulo titulo-g">
              Acendeu uma luz no painel?
            </h2>
            <p className="mt-7 max-w-md text-lg text-white/85">
              Toque nela e veja o que o seu carro está tentando dizer. Se precisar, a gente descobre a causa antes de trocar qualquer peça.
            </p>
            <div className="mt-9 px-1.5">
              <Botao href="/tecnologia" variante="contorno">
                Como descobrimos o defeito <ArrowRight size={20} />
              </Botao>
            </div>
          </div>
          <LuzesPainel />
        </div>
      </section>

      <BuscaEntrega />
      <PadraoAtendimento />

      <section className="secao border-t border-marinho/15 bg-papel" aria-labelledby="projetos-titulo">
        <div className="miolo">
          <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 id="projetos-titulo" className="titulo titulo-g text-marinho">
                De perto, o trabalho fala.
              </h2>
              <p className="mt-5 max-w-xl text-lg">Acompanhe os carros que passam pela RARO e os bastidores da oficina.</p>
            </div>
            <div className="px-1.5">
              <Botao href={redes.instagram.url} variante="marinho">
                <IconeInstagram /> {redes.instagram.usuario}
              </Botao>
            </div>
          </div>
          {usandoExemplos && <Pendencia>projetos abaixo são exemplos e não aparecem em produção</Pendencia>}
          {projetos.length > 0 && (
            <div className="mt-12">
              <Galeria projetos={projetos.slice(0, 6)} />
            </div>
          )}
        </div>
      </section>

      <Avaliacoes />
      <div className="border-t border-marinho/15">
        <PerguntasFrequentes />
      </div>
      <ChamadaFinal />
    </>
  );
}
