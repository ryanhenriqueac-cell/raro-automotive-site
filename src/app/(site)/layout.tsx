import { BarraTopo } from "@/components/layout/BarraTopo";
import { Cabecalho } from "@/components/layout/Cabecalho";
import { Rodape } from "@/components/layout/Rodape";
import { WhatsAppFlutuante } from "@/components/layout/WhatsAppFlutuante";
import { recursos } from "@/config/recursos";

// Regenera as páginas uma vez por dia (mantém o ano do rodapé atual).

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only z-[60] bg-laranja px-4 py-2 font-semibold text-marinho focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Pular para o conteúdo
      </a>
      <BarraTopo />
      <Cabecalho />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Rodape />
      {recursos.whatsappFlutuante && <WhatsAppFlutuante />}
    </>
  );
}
