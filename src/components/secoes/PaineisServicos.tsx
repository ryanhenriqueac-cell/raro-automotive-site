import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categorias } from "@/data/servicos";
import { IconeCategoria } from "@/components/ui/IconeCategoria";

export function PaineisServicos() {
  return (
    <div className="paineis">
      {categorias.map((c) => (
        <Link key={c.slug} href={`/servicos/${c.slug}`} className="painel-servico group">
          <span className="painel-fundo">
            <Image
              src={c.foto.src}
              alt=""
              fill
              sizes="(min-width: 64rem) 45vw, 100vw"
              className="object-cover object-[50%_40%] transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-[linear-gradient(0deg,#001830f2_8%,#00183099_48%,#00183026_100%)]" />
          </span>
          <span className="painel-texto relative flex w-full flex-col justify-end p-5 lg:p-6">
            <IconeCategoria slug={c.slug} size={36} className="mb-auto hidden text-creme lg:ml-12 lg:block" />
            <span className="titulo titulo-m lg:mt-10">{c.nome}</span>
            <span className="mt-1.5 max-w-sm leading-snug text-white/90 lg:mt-3">{c.resumo}</span>
            <span className="mt-3 inline-flex lg:mt-5 items-center gap-2 font-semibold text-creme">
              Ver serviços
              <ArrowRight size={20} className="transition-transform group-hover:translate-x-1.5" />
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}
