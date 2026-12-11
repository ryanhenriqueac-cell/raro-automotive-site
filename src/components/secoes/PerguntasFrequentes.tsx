import { Plus } from "lucide-react";
import { perguntas } from "@/data/faq";

export function PerguntasFrequentes() {
  return (
    <section className="secao bg-papel" aria-labelledby="faq-titulo">
      <div className="miolo grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
        <h2 id="faq-titulo" className="titulo titulo-g text-marinho">
          Perguntas frequentes
        </h2>
        <div>
          {perguntas.map((p) => (
            <details key={p.pergunta} className="group border-b border-marinho/20 first:border-t">
              <summary className="titulo-p flex list-none items-center justify-between gap-6 py-5 text-marinho [&::-webkit-details-marker]:hidden">
                {p.pergunta}
                <Plus size={24} aria-hidden="true" className="shrink-0 transition-transform group-open:rotate-45" />
              </summary>
              <p className="max-w-2xl pb-6">{p.resposta}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
