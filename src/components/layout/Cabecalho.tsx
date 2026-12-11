"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { navegacao, rotaAgendar } from "@/config/navegacao";
import { Logo } from "@/components/ui/Logo";
import { Botao } from "@/components/ui/Botao";

export function Cabecalho() {
  const rota = usePathname();
  const [aberto, setAberto] = useState(false);
  const [oculto, setOculto] = useState(false);
  const botaoMenu = useRef<HTMLButtonElement>(null);

  // Some ao descer e volta ao subir, para liberar espaço no celular.
  useEffect(() => {
    let ultimo = window.scrollY;
    const aoRolar = () => {
      const y = window.scrollY;
      if (Math.abs(y - ultimo) < 8) return;
      setOculto(y > ultimo && y > 320);
      ultimo = y;
    };
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  useEffect(() => {
    if (!aberto) return;
    document.body.style.overflow = "hidden";
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAberto(false);
        botaoMenu.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 76rem)");
    const aoMudar = () => desktop.matches && setAberto(false);
    window.addEventListener("keydown", aoTeclar);
    desktop.addEventListener("change", aoMudar);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", aoTeclar);
      desktop.removeEventListener("change", aoMudar);
    };
  }, [aberto]);

  const ativo = (href: string) => (href === "/" ? rota === "/" : rota.startsWith(href));

  return (
    <header
      className={`sticky top-0 z-50 bg-marinho text-white transition-transform duration-300 focus-within:translate-y-0 ${
        oculto && !aberto ? "-translate-y-full" : ""
      }`}
    >
      <div className="miolo flex h-20 items-center justify-between gap-6">
        <Link href="/" aria-label="RARO Automotive, página inicial" className="relative z-10 shrink-0">
          <Logo className="w-36" />
        </Link>

        <nav aria-label="Principal" className="hidden xl:block">
          <ul className="flex items-center gap-7">
            {navegacao.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={ativo(n.href) ? "page" : undefined}
                  className="relative block py-2 text-[0.98rem] whitespace-nowrap text-white/85 hover:text-white aria-[current]:text-white aria-[current]:after:absolute aria-[current]:after:inset-x-0 aria-[current]:after:bottom-0 aria-[current]:after:h-1 aria-[current]:after:-skew-x-[30deg] aria-[current]:after:bg-laranja"
                >
                  {n.rotulo}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="relative z-10 flex items-center gap-3">
          <div className="hidden sm:block">
            <Botao href={rotaAgendar} className="!min-h-11 !px-5 !py-2 !text-[0.92rem] uppercase">
              Agendar atendimento
            </Botao>
          </div>
          <button
            ref={botaoMenu}
            type="button"
            aria-expanded={aberto}
            aria-controls="menu-mobile"
            aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            onClick={() => setAberto(!aberto)}
            className="-mr-3 grid size-12 place-items-center xl:hidden"
          >
            {aberto ? <X size={30} /> : <Menu size={30} />}
          </button>
        </div>
      </div>

      <div
        id="menu-mobile"
        inert={!aberto}
        className={`absolute inset-x-0 top-0 flex h-dvh flex-col overflow-y-auto bg-marinho pt-24 transition-[opacity,visibility,transform] duration-300 xl:hidden ${
          aberto ? "visible translate-y-0 opacity-100" : "invisible -translate-y-4 opacity-0"
        }`}
      >
        <nav aria-label="Menu" className="miolo flex flex-1 flex-col pb-8">
          <ul>
            {navegacao.map((n) => (
              <li key={n.href} className="border-b border-white/15">
                <Link
                  href={n.href}
                  onClick={() => setAberto(false)}
                  aria-current={ativo(n.href) ? "page" : undefined}
                  className="titulo block py-3.5 text-[1.45rem] aria-[current]:text-laranja"
                >
                  {n.rotulo}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 px-2" onClick={() => setAberto(false)}>
            <Botao href={rotaAgendar} className="w-full uppercase">
              Agendar atendimento
            </Botao>
          </div>
        </nav>
      </div>
    </header>
  );
}
