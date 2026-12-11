import { empresa } from "@/config/empresa";
import { Logo } from "@/components/ui/Logo";

/**
 * Painel da marca no lugar de uma foto. Troque por uma foto real da oficina
 * ou da equipe quando houver (fotos de banco dariam a entender que são da RARO).
 */
export function PainelMarca({ className = "" }: { className?: string }) {
  return (
    <div className={`relative isolate overflow-hidden rounded-md bg-marinho-fundo text-white ${className}`}>
      <div className="painel-marca-barras" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className="flex h-full flex-col justify-between gap-10 p-7 sm:p-10">
        <Logo className="w-44 sm:w-56" />
        <dl className="max-w-[14rem] rounded-md sm:max-w-[17rem] bg-marinho-fundo p-5 shadow-[0_0_0_10px_var(--color-marinho-fundo)]">
          <dt className="text-sm font-semibold tracking-[0.14em] text-white/70 uppercase">Antes</dt>
          <dd className="mt-1 text-lg text-white/85">{empresa.nomeAnterior}</dd>
          <dt className="mt-4 text-sm font-semibold tracking-[0.14em] text-laranja uppercase">Hoje</dt>
          <dd className="titulo titulo-p mt-1 !text-[1.35rem] italic">A mesma paixão, um novo jeito de cuidar.</dd>
        </dl>
      </div>
    </div>
  );
}
