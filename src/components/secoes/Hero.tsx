import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { rotaAgendar } from "@/config/navegacao";
import { fotos } from "@/data/fotos";
import { categorias } from "@/data/servicos";
import { VideoFundo } from "@/components/secoes/VideoFundo";
import { Botao } from "@/components/ui/Botao";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-5rem)] flex-col overflow-hidden bg-marinho text-white">
      <Image src={fotos.hero.src} alt="" fill preload sizes="100vw" className="-z-30 object-cover object-[60%_50%]" />
      <VideoFundo src="/video/abertura-oficina.mp4" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#001830f5_0%,#002449b8_40%,#00244900_80%),linear-gradient(0deg,#001830_0%,#00183000_45%)]" />
      <div className="absolute inset-0 -z-10 bg-marinho-fundo/35 lg:hidden" />
      <div className="abertura absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>

      <div className="miolo flex flex-1 flex-col justify-center py-14">
        <h1 className="titulo titulo-hero max-w-[13ch] text-white">Seu carro merece um cuidado RARO.</h1>
        <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-white/90 sm:text-xl">
          Mecânica, eletrônica e estética automotiva. Tecnologia, transparência e cuidado em cada etapa do atendimento.
        </p>
        <div className="mt-9 flex flex-col gap-4 px-1.5 sm:flex-row">
          <Botao href={rotaAgendar}>
            Agende seu atendimento <ArrowRight size={20} />
          </Botao>
          <Botao href="/servicos" variante="contorno">
            Conheça nossos serviços
          </Botao>
        </div>
      </div>

      <div className="miolo pb-24 sm:pb-8">
        <ul className="flex flex-wrap items-center gap-y-2 text-creme">
          {categorias.map((c, i) => (
            <li key={c.slug} className="flex items-center">
              {i > 0 && (
                <span aria-hidden="true" className="mx-3.5 h-5 w-1.5 -skew-x-[16deg] rounded-[1px] bg-laranja sm:mx-6" />
              )}
              <Link
                href={`/servicos/${c.slug}`}
                className="titulo-p !text-[0.82rem] tracking-wide uppercase underline-offset-8 hover:underline sm:!text-base"
              >
                {c.nomeCurto}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
