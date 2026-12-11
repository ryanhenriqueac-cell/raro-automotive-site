import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

export default function NaoEncontrada() {
  return (
    <main className="grid min-h-dvh place-items-center bg-marinho px-6 text-white">
      <div className="max-w-lg">
        <Logo className="w-44" />
        <h1 className="titulo titulo-g mt-10">Essa rota não existe.</h1>
        <p className="mt-4 text-lg text-white/85">O endereço pode ter mudado. Volte ao início e siga por lá.</p>
        <div className="mt-8 px-1.5">
          <Link href="/" className="btn btn-laranja">
            Ir para o início
          </Link>
        </div>
      </div>
    </main>
  );
}
