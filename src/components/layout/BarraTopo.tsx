"use client";

import { useState, useSyncExternalStore } from "react";
import { MapPin, X } from "lucide-react";
import { aviso } from "@/config/aviso";
import { empresa } from "@/config/empresa";
import { agoraNaOficina, situacao } from "@/lib/horario";

function assinar(avisar: () => void) {
  const id = setInterval(avisar, 30_000);
  return () => clearInterval(id);
}
const minutoAtual = () => Math.floor(Date.now() / 60_000);

/** Aviso temporário e horário ao vivo. Some por completo sem dados. */
export function BarraTopo() {
  const minuto = useSyncExternalStore<number | null>(assinar, minutoAtual, () => null);
  const [fechado, setFechado] = useState(false);
  const instante = minuto === null ? null : minuto * 60_000;

  const hoje = instante === null ? "" : agoraNaOficina(instante).data;
  const avisoAtivo = aviso && !fechado && hoje >= aviso.inicio && hoje <= aviso.fim ? aviso : null;
  const { endereco, horarios, mapaLink } = empresa;
  const estado = horarios && instante !== null ? situacao(horarios, instante) : null;
  const local = endereco && `${endereco.rua}, ${endereco.bairro}`;

  return (
    <>
      {avisoAtivo && (
        <div role="region" aria-label="Aviso" className="bg-laranja text-marinho-fundo">
          <div className="miolo flex items-center gap-4 py-2 text-[0.95rem] leading-snug font-medium">
            <p className="flex-1">{avisoAtivo.texto}</p>
            <button type="button" onClick={() => setFechado(true)} aria-label="Fechar aviso" className="-mr-2 grid size-10 shrink-0 place-items-center">
              <X size={20} />
            </button>
          </div>
        </div>
      )}
      {(local || horarios) && (
        <div role="region" aria-label="Localização e horário" className="bg-marinho-fundo text-white">
          <div className="miolo flex min-h-10 items-center justify-between gap-5 text-sm">
            {local && mapaLink ? (
              <a href={mapaLink} target="_blank" rel="noopener noreferrer" className="flex min-w-0 items-center gap-2 py-2 hover:underline">
                <MapPin size={16} aria-hidden="true" className="shrink-0 text-laranja" />
                <span className="truncate">{local}</span>
              </a>
            ) : (
              <span className="truncate">{local}</span>
            )}
            {estado && (
              <p className="flex shrink-0 items-center gap-2">
                <span aria-hidden="true" className={`size-2 rounded-full ${estado.aberto ? "bg-[#3ddc84]" : "bg-white/50"}`} />
                {estado.texto}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
