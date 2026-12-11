"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

type Rede = Navigator & { connection?: { saveData?: boolean } };

/** Vídeo decorativo. A foto de fundo fica por baixo até ele começar (ou se não puder tocar). */
export function VideoFundo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [tocando, setTocando] = useState(false);

  useEffect(() => {
    const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (semMovimento || (navigator as Rede).connection?.saveData) return;
    // Só começa a baixar depois do primeiro desenho da página.
    ref.current?.play().catch(() => {});
  }, []);

  function alternar() {
    const video = ref.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  }

  return (
    <>
      <video
        ref={ref}
        src={src}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={() => setTocando(true)}
        onPause={() => setTocando(false)}
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[60%_50%]"
      />
      <button
        type="button"
        onClick={alternar}
        aria-label={tocando ? "Pausar vídeo de fundo" : "Reproduzir vídeo de fundo"}
        className="absolute top-4 right-4 z-10 grid size-11 place-items-center rounded-full bg-marinho-fundo/60 text-white/85 hover:text-white"
      >
        {tocando ? <Pause size={18} /> : <Play size={18} />}
      </button>
    </>
  );
}
