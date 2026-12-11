import { etapasAtendimento } from "@/data/processos";

export function PadraoAtendimento() {
  return (
    <section className="secao bg-papel" aria-labelledby="padrao-titulo">
      <div className="miolo grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="padrao-titulo" className="titulo titulo-g text-marinho">
            Você sabe o que acontece com o seu carro.
          </h2>
          <p className="mt-6 max-w-md text-lg">
            Do primeiro contato à entrega, cada etapa tem um porquê. Comunicação clara, orçamento antes do serviço e a
            decisão sempre na sua mão.
          </p>
        </div>
        <ol>
          {etapasAtendimento.map((e, i) => (
            <li
              key={e.titulo}
              className={`revelar grid grid-cols-[3.25rem_1fr] gap-4 sm:grid-cols-[4.5rem_1fr] ${
                e.destaque
                  ? "-mx-5 my-1 rounded-md bg-marinho px-5 py-7 text-white"
                  : "border-b border-marinho/20 py-5"
              }`}
            >
              <span className={`titulo text-3xl ${e.destaque ? "text-laranja" : "text-marinho/75"}`} aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <h3 className="titulo-p">{e.titulo}</h3>
                <p className="mt-1">{e.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
