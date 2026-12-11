"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { rotaAgendar } from "@/config/navegacao";
import { luzes } from "@/data/luzes";
import { IconeLuz } from "@/components/ui/IconeLuz";

const cor = { pare: "#ff5a4d", atencao: "#ffc02e" };

/** A pessoa toca na luz que acendeu e entende o que fazer. */
export function LuzesPainel() {
  const [id, setId] = useState(luzes[0].id);
  const luz = luzes.find((l) => l.id === id) ?? luzes[0];
  const sintoma = `A luz "${luz.nome}" acendeu no painel.`;

  return (
    <div className="overflow-hidden rounded-xl bg-[#0a0d11] ring-1 ring-white/15">
      <div className="grid grid-cols-3 sm:grid-cols-6" role="group" aria-label="Luzes do painel">
        {luzes.map((l) => (
          <button
            key={l.id}
            type="button"
            aria-pressed={l.id === id}
            onClick={() => setId(l.id)}
            style={{ "--luz": cor[l.nivel] } as React.CSSProperties}
            className="luz flex flex-col items-center gap-2 px-2 pt-6 pb-4"
          >
            <IconeLuz id={l.id} />
            <span className="text-[0.95rem] text-white/85">{l.nome}</span>
          </button>
        ))}
      </div>

      <div className="border-t border-white/15 p-6 sm:p-8" aria-live="polite">
        <div key={luz.id} className="etapa-entra">
          <p className="flex items-center gap-3 font-semibold" style={{ color: cor[luz.nivel] }}>
            <span aria-hidden="true" className="size-3 rounded-full bg-current" />
            {luz.podeRodar}
          </p>
          <dl className="mt-5 grid gap-x-10 gap-y-5 sm:min-h-40 sm:grid-cols-2">
            <div>
              <dt className="titulo-p">O que significa</dt>
              <dd className="mt-1.5 text-white/85">{luz.significa}</dd>
            </div>
            <div>
              <dt className="titulo-p">O que fazer</dt>
              <dd className="mt-1.5 text-white/85">{luz.fazer}</dd>
            </div>
          </dl>
        </div>
        <div className="mt-7 flex flex-col gap-4 px-1.5 sm:flex-row sm:items-center sm:gap-7">
          <Link
            href={`${rotaAgendar}?servico=diagnostico&sintoma=${encodeURIComponent(sintoma)}`}
            className="btn btn-laranja shrink-0"
          >
            Agendar avaliação <ArrowRight size={20} />
          </Link>
          <p className="text-sm text-white/65">Orientação geral. Na dúvida, siga o manual do seu carro.</p>
        </div>
      </div>
    </div>
  );
}
