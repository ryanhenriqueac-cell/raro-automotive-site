import Link from "next/link";
import { navegacao, rotaAgendar } from "@/config/navegacao";
import { empresa } from "@/config/empresa";
import { redes } from "@/config/redes";
import { categorias } from "@/data/servicos";
import { haFotosProvisorias } from "@/data/fotos";
import { linkWhatsApp, mensagens } from "@/lib/whatsapp";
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
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="miolo">
          <div className="flex flex-col gap-x-8 gap-y-2 py-6 pr-16 text-sm text-white/70 sm:flex-row sm:flex-wrap">
            <p>
              © {new Date().getFullYear()} {empresa.razaoSocial ?? empresa.nome}. Todos os direitos reservados.
              {empresa.cnpj && ` CNPJ ${empresa.cnpj}.`}
            </p>
            <Link href="/politica-de-privacidade" className="underline underline-offset-4 hover:text-white">
              Política de privacidade
            </Link>
            {haFotosProvisorias && (
              <Link href="/creditos" className="underline underline-offset-4 hover:text-white">
                Fotografias ilustrativas: créditos
              </Link>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
