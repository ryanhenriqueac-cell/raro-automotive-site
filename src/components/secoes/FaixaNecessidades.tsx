"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { rotaAgendar } from "@/config/navegacao";
import type { Necessidade } from "@/data/necessidades";
import { Barras } from "@/components/ui/Barras";

const VELOCIDADE = 32; // pixels por segundo
const ESPERA = 2500; // depois que a pessoa mexe, volta a andar sozinha

/**
 * Faixa que passa sozinha para o lado. A lista aparece duas vezes para o laço
 * não ter emenda; a segunda cópia fica fora do leitor de tela e do Tab.
 * Para ao passar o mouse, ao focar com o teclado, ao arrastar ou no botão de pausa.
 * Com "reduzir movimento" ligado, não anda: a pessoa rola com o dedo ou com as setas.
 */
export function FaixaNecessidades({ itens }: { itens: Necessidade[] }) {
  const trilho = useRef<HTMLDivElement>(null);
  const [pausado, setPausado] = useState(false);
  const [semMovimento, setSemMovimento] = useState(false);
  const segura = useRef(false);
  const ultimoToque = useRef(0);
  const pausadoRef = useRef(pausado);
  useEffect(() => {
    pausadoRef.current = pausado;
  }, [pausado]);

  useEffect(() => {
    const consulta = window.matchMedia("(prefers-reduced-motion: reduce)");
    const atualizar = () => setSemMovimento(consulta.matches);
    atualizar();
    consulta.addEventListener("change", atualizar);
    return () => consulta.removeEventListener("change", atualizar);
  }, []);

  useEffect(() => {
    const el = trilho.current;
    if (!el || semMovimento) return;
    let quadro = 0;
    let antes = performance.now();
    let posicao = el.scrollLeft;

    function passo(agora: number) {
      const dt = Math.min(agora - antes, 64);
      antes = agora;
      if (!el) return;
      const listas = el.querySelectorAll("ul");
      const metade = (listas[1] as HTMLElement).offsetLeft - (listas[0] as HTMLElement).offsetLeft;
      const parado =
        pausadoRef.current || segura.current || agora - ultimoToque.current < ESPERA || el.matches(":hover, :focus-within");
      if (parado) {
        posicao = el.scrollLeft;
      } else {
        posicao += (VELOCIDADE * dt) / 1000;
        if (posicao >= metade) posicao -= metade;
        el.scrollLeft = posicao;
      }
      if (el.scrollLeft >= metade) {
        el.scrollLeft -= metade;
        posicao = el.scrollLeft;
      }
      quadro = requestAnimationFrame(passo);
    }
    quadro = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(quadro);
  }, [semMovimento]);

  function mexeu() {
    ultimoToque.current = performance.now();
  }

  function andar(direcao: 1 | -1) {
    const el = trilho.current;
    if (!el) return;
    mexeu();
    const cartao = el.querySelector("li");
    const passo = cartao ? cartao.getBoundingClientRect().width + 16 : 300;
    const listas = el.querySelectorAll("ul");
    const metade = (listas[1] as HTMLElement).offsetLeft - (listas[0] as HTMLElement).offsetLeft;
    if (direcao < 0 && el.scrollLeft < passo) el.scrollLeft += metade;
    el.scrollBy({ left: direcao * passo, behavior: semMovimento ? "auto" : "smooth" });
  }

  // Arrastar com o mouse, como no celular.
  const arrasto = useRef<{ x: number; inicio: number; moveu: boolean } | null>(null);
  function aoApertar(e: React.PointerEvent) {
    if (e.pointerType !== "mouse" || !trilho.current) return;
    arrasto.current = { x: e.clientX, inicio: trilho.current.scrollLeft, moveu: false };
    segura.current = true;
  }
  function aoMover(e: React.PointerEvent) {
    const a = arrasto.current;
    if (!a || !trilho.current) return;
    const dx = e.clientX - a.x;
    if (Math.abs(dx) > 5) a.moveu = true;
    trilho.current.scrollLeft = a.inicio - dx;
  }
  function aoSoltar() {
    segura.current = false;
    mexeu();
    setTimeout(() => (arrasto.current = null), 0);
  }

  const cartoes = (copia: boolean) =>
    itens.map((n) => (
      <li key={n.nome} className="w-[14.5rem] shrink-0 sm:w-[17rem]">
        <Link
          href={`${rotaAgendar}?servico=${n.servico}`}
          tabIndex={copia ? -1 : undefined}
          draggable={false}
          onClick={(e) => arrasto.current?.moveu && e.preventDefault()}
          className="group flex h-full flex-col overflow-hidden rounded-md bg-marinho transition-colors hover:bg-marinho-claro"
        >
          <span className="relative block aspect-[3/2] overflow-hidden">
            <Image
              src={n.foto.src}
              alt=""
              fill
              draggable={false}
              sizes="17rem"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </span>
          <span className="flex flex-1 flex-col p-4 sm:p-5">
            <span className="titulo titulo-p !text-[1.25rem] italic">{n.nome}</span>
            <span className="mt-1.5 mb-3 text-[0.95rem] leading-snug text-white/85">{n.texto}</span>
            <span className="mt-auto inline-flex items-center gap-2 font-semibold text-creme">
              Agendar
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </span>
          </span>
        </Link>
      </li>
    ));

  const naoSei = (copia: boolean) => (
    <li key="nao-sei" className="w-[14.5rem] shrink-0 sm:w-[17rem]">
      <Link
        href={`${rotaAgendar}?servico=nao-sei`}
        tabIndex={copia ? -1 : undefined}
        draggable={false}
        onClick={(e) => arrasto.current?.moveu && e.preventDefault()}
        className="group flex h-full flex-col rounded-md bg-laranja p-4 text-marinho-fundo transition-colors hover:bg-laranja-claro sm:p-5"
      >
        <Barras className="text-[1.75rem] [&_i]:!bg-marinho-fundo" />
        <span className="titulo titulo-p mt-auto pt-6 !text-[1.25rem] italic">Não sei o que é</span>
        <span className="mt-1.5 mb-3 text-[0.95rem] leading-snug">Conte o que está sentindo. A gente descobre com você.</span>
        <span className="inline-flex items-center gap-2 font-semibold">
          Contar
          <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
        </span>
      </Link>
    </li>
  );

  const botao =
    "grid size-11 place-items-center rounded-full border-2 border-white/40 text-white transition-colors hover:border-white hover:bg-white/10";

  return (
    <div className="mt-10">
      <div
        ref={trilho}
        onPointerDown={aoApertar}
        onPointerMove={aoMover}
        onPointerUp={aoSoltar}
        onPointerLeave={() => arrasto.current && aoSoltar()}
        onWheel={mexeu}
        onTouchStart={mexeu}
        onTouchMove={mexeu}
        className="faixa relative cursor-grab overflow-x-auto active:cursor-grabbing"
      >
        <div className="flex w-max gap-4 px-[max(1.25rem,calc((100vw-84rem)/2+3rem))]">
          <ul className="flex gap-4" aria-label="Serviços para agendar">
            {cartoes(false)}
            {naoSei(false)}
          </ul>
          <ul className="flex gap-4" aria-hidden="true">
            {cartoes(true)}
            {naoSei(true)}
          </ul>
        </div>
      </div>

      <div className="miolo mt-6 flex gap-3">
        <button type="button" className={botao} onClick={() => andar(-1)} aria-label="Ver anteriores">
          <ArrowLeft size={20} />
        </button>
        <button type="button" className={botao} onClick={() => andar(1)} aria-label="Ver próximos">
          <ArrowRight size={20} />
        </button>
        {!semMovimento && (
          <button
            type="button"
            className={botao}
            onClick={() => setPausado((p) => !p)}
            aria-label={pausado ? "Voltar a passar sozinho" : "Parar de passar sozinho"}
          >
            {pausado ? <Play size={18} /> : <Pause size={18} />}
          </button>
        )}
      </div>
    </div>
  );
}
