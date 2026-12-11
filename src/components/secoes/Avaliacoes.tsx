import { empresa } from "@/config/empresa";
import { recursos } from "@/config/recursos";
import { depoimentos, resumoGoogle } from "@/data/depoimentos";
import { Botao } from "@/components/ui/Botao";
import { Pendencia } from "@/components/ui/Pendencia";

export function Avaliacoes() {
  if (!recursos.avaliacoes || depoimentos.length === 0)
    return (
      <div className="miolo">
        <Pendencia>seção de avaliações oculta até haver depoimentos reais em src/data/depoimentos.ts</Pendencia>
      </div>
    );
  return (
    <section className="secao bg-papel" aria-labelledby="avaliacoes-titulo">
      <div className="miolo">
        <h2 id="avaliacoes-titulo" className="titulo titulo-g text-marinho">
          Quem confia o carro à RARO
        </h2>
        {resumoGoogle && (
          <p className="mt-4 text-lg">
            Nota {resumoGoogle.nota.toLocaleString("pt-BR")} no Google, em {resumoGoogle.quantidade} avaliações.
          </p>
        )}
        <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {depoimentos.map((d) => (
            <figure key={d.autor + d.texto} className="border-t-4 border-laranja pt-5">
              <blockquote className="text-lg">“{d.texto}”</blockquote>
              <figcaption className="mt-4 font-semibold">
                {d.link ? (
                  <a href={d.link} className="elo" target="_blank" rel="noopener noreferrer">
                    {d.autor}
                  </a>
                ) : (
                  d.autor
                )}
                <span className="font-normal"> · {d.origem}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        {empresa.avaliarGoogle && (
          <div className="mt-10 px-1.5">
            <Botao href={empresa.avaliarGoogle} variante="marinho">
              Avaliar no Google
            </Botao>
          </div>
        )}
      </div>
    </section>
  );
}
