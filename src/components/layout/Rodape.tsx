import Link from "next/link";
import { navegacao, rotaAgendar } from "@/config/navegacao";
import { empresa } from "@/config/empresa";
import { redes } from "@/config/redes";
import { categorias } from "@/data/servicos";
import { linkWhatsApp, mensagens } from "@/lib/whatsapp";
import { MapPin } from "lucide-react";
import { formatarHora } from "@/lib/horario";
import { Logo } from "@/components/ui/Logo";
import { IconeInstagram, IconeWhatsApp, IconeYouTube } from "@/components/ui/IconesRedes";

const elo = "inline-flex items-center gap-2.5 py-1 text-white/80 hover:text-white hover:underline underline-offset-4";

export function Rodape() {
  return (
    <footer className="bg-marinho-fundo text-white">
      <div className="miolo grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
        <div>
          <Logo className="w-48" />
          <p className="mt-6 max-w-xs text-white/80">
            Mecânica, eletrônica e estética automotiva com tecnologia, transparência e paixão por carros.
          </p>
          <p className="mt-4 text-sm text-white/60">Antiga {empresa.nomeAnterior}.</p>
        </div>

        <nav aria-label="Rodapé">
          <h2 className="titulo-p mb-3">Navegação</h2>
          <ul>
            {[...navegacao, { rotulo: "Agendar atendimento", href: rotaAgendar }].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className={elo}>
                  {n.rotulo}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="titulo-p mb-3">Serviços</h2>
          <ul>
            {categorias.map((c) => (
              <li key={c.slug}>
                <Link href={`/servicos/${c.slug}`} className={elo}>
                  {c.nome}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="titulo-p mb-3">Contato</h2>
          <ul>
            <li>
              <a href={linkWhatsApp(mensagens.geral)} target="_blank" rel="noopener noreferrer" className={elo}>
                <IconeWhatsApp size={20} /> {empresa.whatsapp?.exibicao ?? "WhatsApp"}
              </a>
            </li>
            <li>
              <a href={redes.instagram.url} target="_blank" rel="noopener noreferrer" className={elo}>
                <IconeInstagram size={20} /> {redes.instagram.usuario}
              </a>
            </li>
            <li>
              <a href={redes.youtube.url} target="_blank" rel="noopener noreferrer" className={elo}>
                <IconeYouTube size={20} /> YouTube
              </a>
            </li>
            {empresa.email && (
              <li>
                <a href={`mailto:${empresa.email}`} className={elo}>
                  {empresa.email}
                </a>
              </li>
            )}
            <li>
              <Link href="/politica-de-privacidade" className={elo}>
                Política de privacidade
              </Link>
            </li>
          </ul>
          {empresa.endereco && (
            <div className="mt-6">
              <a
                href={empresa.mapaLink ?? undefined}
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-2.5 text-white/80 hover:text-white hover:underline underline-offset-4"
              >
                <MapPin size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-laranja" />
                <span>
                  {empresa.endereco.rua} - {empresa.endereco.bairro}
                  <br />
                  {empresa.endereco.cidade} - {empresa.endereco.uf},{" "}
                  <span className="whitespace-nowrap">{empresa.endereco.cep}</span>
                </span>
              </a>
              {empresa.horarios && (
                <ul className="mt-3 ml-[1.875rem] text-sm text-white/70">
                  {empresa.horarios.map((h) => (
                    <li key={h.rotulo}>
                      {h.rotulo}: {formatarHora(h.abre)} às {formatarHora(h.fecha)}
                    </li>
                  ))}
                </ul>
              )}
              {empresa.mapaEmbed && (
                <iframe
                  src={empresa.mapaEmbed}
                  title="Mapa com a localização da RARO Automotive"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="mt-4 h-48 w-full rounded-md border-0"
                />
              )}
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="miolo">
          <p className="px-16 py-6 text-center text-sm text-white/70">
            © {new Date().getFullYear()} {empresa.razaoSocial ?? empresa.nome}. Todos os direitos reservados.
            {empresa.cnpj && ` CNPJ ${empresa.cnpj}.`}
          </p>
        </div>
      </div>
    </footer>
  );
}
