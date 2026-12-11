"use client";

import { usePathname } from "next/navigation";
import { IconeWhatsApp } from "@/components/ui/IconesRedes";
import { linkWhatsApp, mensagens } from "@/lib/whatsapp";

export function WhatsAppFlutuante() {
  // No agendamento o próprio fluxo termina no WhatsApp.
  if (usePathname().replace(/\/$/, "") === "/agendar") return null;
  return (
    <aside aria-label="Atendimento">
    <a
      href={linkWhatsApp(mensagens.geral)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar com a RARO no WhatsApp"
      className="fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full bg-[#128c4a] text-white shadow-lg shadow-black/30 transition-transform hover:scale-105 sm:right-6 sm:bottom-6"
    >
      <IconeWhatsApp size={30} />
    </a>
    </aside>
  );
}
