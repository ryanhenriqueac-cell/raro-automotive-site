import { ArrowRight } from "lucide-react";
import { rotaAgendar } from "@/config/navegacao";

/** Começa o agendamento ali mesmo. Formulário GET: leva os dados pela URL. */
export function ChamadaFinal() {
  return (
    <section className="secao bg-marinho text-white" aria-labelledby="chamada-titulo">
      <div className="miolo">
        <h2 id="chamada-titulo" className="titulo titulo-g max-w-[16ch]">
          Qual carro vamos cuidar?
        </h2>
        <form action={rotaAgendar} className="mt-10 grid gap-5 md:grid-cols-[1fr_1fr_auto] md:items-end">
          <label className="block">
            <span className="mb-2 block font-semibold">Marca</span>
            <input name="marca" className="campo" placeholder="Ex.: Fiat" autoComplete="off" maxLength={40} />
          </label>
          <label className="block">
            <span className="mb-2 block font-semibold">Modelo</span>
            <input name="modelo" className="campo" placeholder="Ex.: Argo" autoComplete="off" maxLength={60} />
          </label>
          <div className="px-1.5">
            <button type="submit" className="btn btn-laranja w-full">
              Começar agendamento <ArrowRight size={20} />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
