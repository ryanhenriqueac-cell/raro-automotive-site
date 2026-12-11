import { Suspense } from "react";
import { criarMetadata } from "@/lib/metadata";
import { linkWhatsApp, mensagens } from "@/lib/whatsapp";
import { Agendamento } from "@/components/agendamento/Agendamento";

export const metadata = criarMetadata(
  "Agendar atendimento",
  "Solicite o atendimento do seu carro em poucos passos e envie tudo pronto pelo WhatsApp da RARO Automotive.",
  "/agendar",
);

export default function Agendar() {
  return (
    <div className="miolo min-h-[80svh] py-10 lg:py-16">
      <h1 className="titulo titulo-g mb-10 text-marinho">Agende seu atendimento</h1>
      <Suspense fallback={<p>Carregando o agendamento…</p>}>
        <Agendamento />
      </Suspense>
      <noscript>
        <p>
          Para agendar sem JavaScript, <a href={linkWhatsApp(mensagens.geral)}>fale com a RARO pelo WhatsApp</a>.
        </p>
      </noscript>
    </div>
  );
}
