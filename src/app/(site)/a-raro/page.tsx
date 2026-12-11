import Image from "next/image";
import { empresa } from "@/config/empresa";
import { rotaAgendar } from "@/config/navegacao";
import { fotos } from "@/data/fotos";
import { criarMetadata } from "@/lib/metadata";
import { CabecalhoPagina } from "@/components/secoes/CabecalhoPagina";
import { PadraoAtendimento } from "@/components/secoes/PadraoAtendimento";
import { ChamadaFinal } from "@/components/secoes/ChamadaFinal";
import { Barras } from "@/components/ui/Barras";
import { Botao } from "@/components/ui/Botao";
import { Pendencia } from "@/components/ui/Pendencia";

export const metadata = criarMetadata(
  "A RARO",
  "Conheça a RARO Automotive, antiga RR Reparação Automotiva: paixão por carros, conhecimento técnico e transparência em cada atendimento.",
  "/a-raro",
);

const valores = [
  ["Honestidade", "Dizer o que o carro precisa, e também o que ele não precisa."],
  ["Transparência", "Orçamento claro, explicação direta e serviço só com a sua autorização."],
  ["Tecnologia", "Usar informação e medição para decidir, no lugar do palpite."],
  ["Confiança", "Cumprir o combinado e responder pelo que foi feito."],
  ["Qualidade", "Cuidar do que aparece e do que ninguém vai ver."],
  ["Atendimento personalizado", "Cada carro e cada dono têm uma história. O atendimento parte dela."],
];

export default function ARaro() {
  return (
    <>
      <CabecalhoPagina
        titulo="Mais do que uma oficina. Uma nova experiência automotiva."
        texto="Nascemos da paixão por carros e da busca por uma forma diferente de cuidar deles."
        foto={fotos.ferramentas}
      >
        <Botao href={rotaAgendar}>Agende seu atendimento</Botao>
      </CabecalhoPagina>

      <section className="secao bg-papel" aria-labelledby="historia">
        <div className="miolo grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
          <h2 id="historia" className="titulo titulo-g text-marinho">
            De RR para RARO
          </h2>
          <div className="space-y-5 text-lg">
            <p>
              Foi como {empresa.nomeAnterior} que tudo começou. O nome mudou porque o trabalho cresceu: a reparação
              virou um cuidado completo, que reúne mecânica, eletrônica e estética.
            </p>
            <p>
              RARO é o que queremos que o atendimento seja. Raro pela atenção ao detalhe, pela explicação honesta e pelo
              respeito ao carro de cada pessoa, seja ele um popular do dia a dia ou um esportivo de fim de semana.
            </p>
            <p>
              Unimos conhecimento técnico, tecnologia e transparência para proporcionar um atendimento cuidadoso,
              personalizado e comprometido com cada veículo.
            </p>
            <Pendencia>história com datas, formação e fotos do responsável técnico (enviar para completar)</Pendencia>
          </div>
        </div>
      </section>

      <section className="secao bg-creme text-marinho-fundo" aria-labelledby="valores">
        <div className="miolo">
          <h2 id="valores" className="titulo titulo-g">
            No que acreditamos
          </h2>
          <dl className="mt-12 grid gap-x-14 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {valores.map(([nome, texto]) => (
              <div key={nome} className="revelar">
                <dt className="titulo-p">{nome}</dt>
                <dd className="mt-1.5">{texto}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-marinho-fundo text-white">
        <Image src={fotos.motor.src} alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-marinho-fundo/80" />
        <div className="miolo secao">
          <Barras className="text-5xl" />
          <p className="titulo titulo-g mt-8 max-w-[22ch]">
            Queremos que deixar o carro na oficina seja um momento de tranquilidade.
          </p>
          <p className="mt-7 max-w-xl text-lg text-white/90">
            É essa a visão que orienta a RARO: juntar conhecimento de eletrônica, diagnóstico e mecânica a um atendimento
            em que o cliente entende, decide e confia.
          </p>
        </div>
      </section>

      <PadraoAtendimento />
      <ChamadaFinal />
    </>
  );
}
