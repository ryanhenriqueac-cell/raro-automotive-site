"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { CategoriaProjeto, Projeto } from "@/data/projetos";
import { AntesDepois } from "./AntesDepois";

export function Galeria({ projetos }: { projetos: Projeto[] }) {
  const [filtro, setFiltro] = useState<CategoriaProjeto | "Todos">("Todos");
  const [aberto, setAberto] = useState<Projeto | null>(null);
  const [foto, setFoto] = useState(0);
  const dialogo = useRef<HTMLDialogElement>(null);

  const usadas = [...new Set(projetos.flatMap((p) => p.categorias))];
  const lista = filtro === "Todos" ? projetos : projetos.filter((p) => p.categorias.includes(filtro));

  function abrir(p: Projeto) {
    setAberto(p);
    setFoto(0);
    dialogo.current?.showModal();
  }

  const total = aberto?.fotos.length ?? 0;
  const mover = (passo: number) => total && setFoto((f) => (f + passo + total) % total);

  return (
    <>
      <div className="flex flex-wrap gap-x-4 gap-y-3 px-1.5" role="group" aria-label="Filtrar projetos">
        {(["Todos", ...usadas] as const).map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filtro === c}
            onClick={() => setFiltro(c)}
            className={`btn !min-h-11 !px-5 !py-2 !text-[0.95rem] ${filtro === c ? "btn-marinho" : "btn-contorno text-marinho"}`}
          >
            {c}
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {lista.length} {lista.length === 1 ? "projeto" : "projetos"}
      </p>

      <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {lista.map((p) => (
          <li key={p.id}>
            <button type="button" onClick={() => abrir(p)} className="group block w-full text-left">
              <span className="relative block aspect-[4/3] overflow-hidden rounded-md bg-marinho">
                <Image src={p.fotos[0].src} alt={p.fotos[0].alt} fill sizes="(min-width: 64rem) 33vw, (min-width: 40rem) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </span>
              <span className="titulo-p mt-4 block text-marinho">
                {p.marca} {p.modelo}, {p.ano}
              </span>
              <span className="block">{p.servico}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogo}
        aria-label={aberto ? `${aberto.marca} ${aberto.modelo}` : "Projeto"}
        onClose={() => setAberto(null)}
        onClick={(e) => e.target === e.currentTarget && dialogo.current?.close()}
        onKeyDown={(e) => {
          if ((e.target as HTMLElement).tagName === "INPUT") return;
          if (e.key === "ArrowRight") mover(1);
          if (e.key === "ArrowLeft") mover(-1);
        }}
        className="m-auto max-h-[94dvh] w-[min(64rem,94vw)] overflow-y-auto rounded-md bg-papel p-0 text-grafite backdrop:bg-marinho-fundo/85"
      >
        {aberto && (
          <>
            <button type="button" onClick={() => dialogo.current?.close()} aria-label="Fechar" className="sticky top-3 z-10 mr-3 -mb-12 ml-auto grid size-12 place-items-center rounded-full bg-marinho-fundo/85 text-white">
              <X size={26} />
            </button>
            <div className="relative aspect-[4/3] bg-marinho-fundo sm:aspect-video">
              <Image src={aberto.fotos[foto].src} alt={aberto.fotos[foto].alt} fill sizes="(min-width: 68rem) 64rem, 94vw" className="object-contain" />
              {total > 1 && (
                <>
                  <button type="button" onClick={() => mover(-1)} aria-label="Foto anterior" className="absolute top-1/2 left-3 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-marinho-fundo/85 text-white">
                    <ChevronLeft size={28} />
                  </button>
                  <button type="button" onClick={() => mover(1)} aria-label="Próxima foto" className="absolute top-1/2 right-3 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-marinho-fundo/85 text-white">
                    <ChevronRight size={28} />
                  </button>
                  <p className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded bg-marinho-fundo/85 px-3 text-sm text-white" aria-live="polite">
                    {foto + 1} de {total}
                  </p>
                </>
              )}
            </div>
            <div className="p-6 sm:p-10">
              <h2 className="titulo titulo-m text-marinho">
                {aberto.marca} {aberto.modelo}, {aberto.ano}
              </h2>
              <p className="mt-2 font-semibold">{aberto.servico}</p>
              <p className="mt-4 max-w-2xl">{aberto.descricao}</p>
              {(aberto.problema || aberto.solucao) && (
                <dl className="mt-6 grid gap-6 sm:grid-cols-2">
                  {aberto.problema && (
                    <div>
                      <dt className="titulo-p text-marinho">Problema identificado</dt>
                      <dd className="mt-1">{aberto.problema}</dd>
                    </div>
                  )}
                  {aberto.solucao && (
                    <div>
                      <dt className="titulo-p text-marinho">Solução aplicada</dt>
                      <dd className="mt-1">{aberto.solucao}</dd>
                    </div>
                  )}
                </dl>
              )}
              {aberto.antesDepois && <AntesDepois {...aberto.antesDepois} />}
              {aberto.videos?.map((v) => (
                <figure key={v.src} className="mt-8">
                  <video src={v.src} controls preload="metadata" className="w-full rounded-md bg-black" />
                  <figcaption className="mt-2 text-sm">{v.titulo}</figcaption>
                </figure>
              ))}
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
