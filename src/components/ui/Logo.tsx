import Image from "next/image";

/**
 * Logo oficial, sem alterações. As letras A e O são creme: use SOMENTE sobre
 * fundo escuro. O arquivo tem 374px de largura; evite exibir acima de 260px.
 */
export function Logo({ className = "w-32" }: { className?: string }) {
  return (
    <Image
      src="/marca/raro-automotive.png"
      alt="RARO Automotive"
      width={374}
      height={131}
      unoptimized
      loading="eager"
      className={`h-auto ${className}`}
    />
  );
}
