import { ArrowRight } from "lucide-react";
import { etapasBusca } from "@/data/processos";
import { Botao } from "@/components/ui/Botao";

export function EtapasBusca() {
  return (
    <ol className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
      {etapasBusca.map((e, i) => (
        <li key={e.titulo} className="border-t-4 border-marinho pt-4">
          <span className="titulo text-3xl" aria-hidden="true">
            {i + 1}
          </span>
          <h3 className="titulo-p mt-2">{e.titulo}</h3>
          <p className="mt-1">{e.texto}</p>
        </li>
      ))}
    </ol>
  );
}

export function BuscaEntrega() {
  return (
    <section className="secao bg-laranja text-marinho-fundo" aria-labelledby="busca-titulo">
      <div className="miolo grid gap-14 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-20">
        <div className="revelar">
          <h2 id="busca-titulo" className="titulo titulo-g">
            Seu tempo também merece cuidado.
          </h2>
          <p className="mt-6 max-w-xl text-lg font-medium">
            Conte com a comodidade de solicitar a busca e a entrega do seu veículo. Organize seu atendimento de acordo
            com sua rotina e deixe os cuidados automotivos com a RARO.
          </p>
          <div className="mt-8 px-1.5">
            <Botao href="/busca-e-entrega" variante="marinho">
              Consultar busca e entrega <ArrowRight size={20} />
            </Botao>
          </div>
          <p className="mt-6 max-w-md text-[0.95rem] font-medium">
            Sujeito à localização, disponibilidade, condições e valores previamente combinados.
          </p>
        </div>
        <div className="revelar">
          <EtapasBusca />
        </div>
      </div>
    </section>
  );
}
