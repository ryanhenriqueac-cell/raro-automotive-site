import Image from "next/image";
import type { Foto } from "@/data/fotos";

interface Props {
  titulo: string;
  texto?: string;
  foto?: Foto;
  children?: React.ReactNode;
}

/** Abertura das páginas internas. */
export function CabecalhoPagina({ titulo, texto, foto, children }: Props) {
  return (
    <section
      className={`relative isolate flex items-center overflow-hidden bg-marinho text-white ${foto ? "lg:min-h-[36rem]" : ""}`}
    >
      {foto && (
        <>
          <div className="absolute inset-0 -z-10 lg:right-[-12%] lg:left-[52%] lg:-skew-x-[10deg] lg:overflow-hidden">
            <Image
              src={foto.src}
              alt=""
              fill
              preload
              sizes="(min-width: 64rem) 60vw, 100vw"
              className="object-cover lg:scale-125 lg:skew-x-[10deg]"
            />
          </div>
          <div className="absolute inset-0 -z-10 bg-marinho/85 lg:hidden" />
        </>
      )}
      <div className="miolo py-16 lg:py-24">
        <div className={foto ? "lg:max-w-[50%] lg:pr-12" : "max-w-4xl"}>
          <h1 className="titulo titulo-g">{titulo}</h1>
          {texto && <p className="mt-6 max-w-2xl text-lg text-white/90">{texto}</p>}
          {children && <div className="mt-9 flex flex-col gap-4 px-1.5 sm:flex-row sm:flex-wrap">{children}</div>}
        </div>
      </div>
    </section>
  );
}
