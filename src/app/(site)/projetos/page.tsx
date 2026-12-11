import { rotaAgendar } from "@/config/navegacao";
import { redes } from "@/config/redes";
import { projetos, usandoExemplos } from "@/data/projetos";
import { criarMetadata } from "@/lib/metadata";
import { CabecalhoPagina } from "@/components/secoes/CabecalhoPagina";
import { ChamadaFinal } from "@/components/secoes/ChamadaFinal";
import { Galeria } from "@/components/projetos/Galeria";
import { Botao } from "@/components/ui/Botao";
import { IconeInstagram } from "@/components/ui/IconesRedes";
import { Pendencia } from "@/components/ui/Pendencia";

export const metadata = criarMetadata(
  "Projetos",
  "Serviços de mecânica, eletrônica e estética realizados pela RARO Automotive.",
  "/projetos",
);

export default function Projetos() {
  return (
    <>
      <CabecalhoPagina
        titulo="Cada carro, uma história"
        texto="O que chegou, o que encontramos e como foi resolvido."
      />
      <section className="secao bg-papel" aria-label="Serviços realizados">
        <div className="miolo">
          {usandoExemplos && <Pendencia>todos os itens são exemplos e não aparecem em produção</Pendencia>}
          {projetos.length > 0 ? (
            <Galeria projetos={projetos} />
          ) : (
            <div className="max-w-2xl">
              <h2 className="titulo titulo-m text-marinho">Estamos preparando esta galeria</h2>
              <p className="mt-4 text-lg">
                Enquanto isso, os trabalhos e bastidores da RARO estão no Instagram. Se preferir, o próximo projeto pode
                ser o seu.
              </p>
              <div className="mt-8 flex flex-col gap-4 px-1.5 sm:flex-row">
                <Botao href={redes.instagram.url} variante="marinho">
                  <IconeInstagram /> Ver no Instagram
                </Botao>
                <Botao href={rotaAgendar}>Agendar atendimento</Botao>
              </div>
            </div>
          )}
        </div>
      </section>
      <ChamadaFinal />
    </>
  );
}
