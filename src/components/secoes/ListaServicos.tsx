import { Check } from "lucide-react";
import type { Subservico } from "@/data/servicos";

/** Itens pendentes só chegam aqui em desenvolvimento, com marcação própria. */
export function ListaServicos({ itens, className = "" }: { itens: Subservico[]; className?: string }) {
  return (
    <ul className={`grid gap-x-8 gap-y-2.5 sm:grid-cols-2 ${className}`}>
      {itens.map((i) => (
        <li key={i.nome} className="flex items-start gap-3">
          <Check size={22} strokeWidth={2.75} className="mt-0.5 shrink-0 text-laranja" aria-hidden="true" />
          <span>
            {i.nome}
            {i.situacao === "pendente" && (
              <span className="ml-2 rounded border border-dashed whitespace-nowrap border-amber-500 bg-amber-50 px-1.5 text-xs text-amber-950">
                a confirmar
              </span>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}
