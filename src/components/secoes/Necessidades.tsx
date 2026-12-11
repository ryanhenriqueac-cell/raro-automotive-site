import Link from "next/link";
import { necessidades } from "@/data/necessidades";
import { FaixaNecessidades } from "./FaixaNecessidades";

/** Cada cartão leva ao agendamento com o serviço já marcado. */
export function Necessidades() {
  return (
    <section className="secao overflow-hidden bg-marinho-fundo text-white" aria-labelledby="necessidades-titulo">
      <div className="miolo">
        <h2 id="necessidades-titulo" className="titulo titulo-g">
          O que seu carro está pedindo?
        </h2>
        <p className="mt-5 max-w-xl text-lg text-white/85">
          Toque no que mais parece com o seu caso. O pedido já sai preenchido.
        </p>
      </div>
      <FaixaNecessidades itens={necessidades} />
      <p className="miolo mt-5 text-sm text-white/70">
        <Link href="/creditos" className="underline-offset-4 hover:text-white hover:underline">
          Fotos ilustrativas: créditos
        </Link>
      </p>
    </section>
  );
}
