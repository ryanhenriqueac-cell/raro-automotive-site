"use client";

import Image from "next/image";
import { useState } from "react";

export function AntesDepois({ antes, depois }: { antes: string; depois: string }) {
  const [pos, setPos] = useState(50);
  return (
    <figure className="mt-8">
      <div className="relative aspect-video overflow-hidden rounded-md bg-marinho-fundo has-focus-visible:outline-3 has-focus-visible:outline-laranja">
        <Image src={depois} alt="Depois do serviço" fill sizes="64rem" className="object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={antes} alt="Antes do serviço" fill sizes="64rem" className="object-cover" />
        </div>
        <div aria-hidden="true" className="absolute inset-y-0 w-1 -translate-x-1/2 bg-laranja" style={{ left: `${pos}%` }}>
          <span className="absolute top-1/2 left-1/2 h-11 w-7 -translate-x-1/2 -translate-y-1/2 -skew-x-[14deg] rounded bg-laranja" />
        </div>
        <span className="absolute bottom-3 left-3 rounded bg-marinho-fundo/85 px-2.5 text-sm text-white">Antes</span>
        <span className="absolute right-3 bottom-3 rounded bg-marinho-fundo/85 px-2.5 text-sm text-white">Depois</span>
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Comparar antes e depois"
          className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0"
        />
      </div>
      <figcaption className="mt-2 text-sm">Arraste para comparar.</figcaption>
    </figure>
  );
}
