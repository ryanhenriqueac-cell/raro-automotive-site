import { empresa } from "@/config/empresa";
import { rotaAgendar } from "@/config/navegacao";
import { redes } from "@/config/redes";
import { formatarHora } from "@/lib/horario";
import { criarMetadata } from "@/lib/metadata";
import { linkWhatsApp, mensagens } from "@/lib/whatsapp";
import { CabecalhoPagina } from "@/components/secoes/CabecalhoPagina";
import { PerguntasFrequentes } from "@/components/secoes/PerguntasFrequentes";
import { Botao } from "@/components/ui/Botao";
import { IconeInstagram, IconeWhatsApp, IconeYouTube } from "@/components/ui/IconesRedes";
import { Pendencia } from "@/components/ui/Pendencia";

export const metadata = criarMetadata(
  "Contato",
  "Fale com a RARO Automotive pelo WhatsApp ou Instagram e solicite o atendimento do seu carro.",
  "/contato",
);

export default function Contato() {
  const { endereco, horarios, telefone, email, mapaLink, mapaEmbed, whatsapp } = empresa;
  const pendentes = [
    !telefone && "telefone",
    !email && "e-mail",
    !endereco && "endereço",
    !horarios && "horário de funcionamento",
    !mapaLink && "link do Google Maps",
    !mapaEmbed && "mapa incorporado",
  ].filter(Boolean);

  return (
    <>
      <CabecalhoPagina titulo="Converse com a RARO" texto="Conte o que o seu carro precisa. O jeito mais rápido é pelo WhatsApp.">
        <Botao href={linkWhatsApp(mensagens.geral)}>
          <IconeWhatsApp /> Abrir WhatsApp
        </Botao>
        <Botao href={rotaAgendar} variante="contorno">
          Agendar atendimento
        </Botao>
      </CabecalhoPagina>

      <section className="secao bg-papel" aria-labelledby="canais">
        <div className="miolo grid gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <h2 id="canais" className="titulo titulo-m text-marinho">
              Nossos canais
            </h2>
            <ul className="mt-6">
              <Canal href={linkWhatsApp(mensagens.geral)} icone={<IconeWhatsApp size={28} />} nome="WhatsApp" valor={whatsapp?.exibicao ?? "Abrir conversa"} />
              <Canal href={redes.instagram.url} icone={<IconeInstagram size={28} />} nome="Instagram" valor={redes.instagram.usuario} />
              <Canal href={redes.youtube.url} icone={<IconeYouTube size={28} />} nome="YouTube" valor="Canal da RARO" />
              {telefone && <Canal href={`tel:${telefone}`} nome="Telefone" valor={telefone} />}
              {email && <Canal href={`mailto:${email}`} nome="E-mail" valor={email} />}
            </ul>
            {pendentes.length > 0 && <Pendencia>{pendentes.join(", ")} (preencher em src/config/empresa.ts)</Pendencia>}
          </div>

          <div>
            {endereco ? (
              <>
                <h2 className="titulo titulo-m text-marinho">Onde estamos</h2>
                <address className="mt-6 text-lg not-italic">
                  {endereco.rua}
                  <br />
                  {endereco.bairro}, {endereco.cidade} - {endereco.uf}
                  <br />
                  CEP {endereco.cep}
                </address>
                {mapaLink && (
                  <div className="mt-6 px-1.5">
                    <Botao href={mapaLink} variante="marinho">
                      Como chegar
                    </Botao>
                  </div>
                )}
              </>
            ) : (
              <>
                <h2 className="titulo titulo-m text-marinho">Onde estamos</h2>
                <p className="mt-6 text-lg">
                  Enviamos a localização pelo WhatsApp quando combinamos o atendimento. Se preferir, podemos buscar o seu
                  carro, conforme a disponibilidade.
                </p>
                <div className="mt-7 px-1.5">
                  <Botao href="/busca-e-entrega" variante="marinho">
                    Consultar busca e entrega
                  </Botao>
                </div>
              </>
            )}
            {horarios && (
              <dl className="mt-8">
                {horarios.map((h) => (
                  <div key={h.rotulo + h.abre} className="flex justify-between gap-6 border-b border-marinho/20 py-3">
                    <dt>{h.rotulo}</dt>
                    <dd className="font-semibold">
                      {formatarHora(h.abre)} às {formatarHora(h.fecha)}
                    </dd>
                  </div>
                ))}
                {!horarios.some((h) => h.dias.includes(0)) && (
                  <div className="flex justify-between gap-6 border-b border-marinho/20 py-3">
                    <dt>Domingo</dt>
                    <dd className="font-semibold">Fechado</dd>
                  </div>
                )}
              </dl>
            )}
          </div>
        </div>
        {mapaEmbed && (
          <div className="miolo mt-14">
            <iframe src={mapaEmbed} title="Mapa com a localização da RARO Automotive" loading="lazy" className="h-[26rem] w-full rounded-md border-0" />
          </div>
        )}
      </section>
      <div className="border-t border-marinho/15">
        <PerguntasFrequentes />
      </div>
    </>
  );
}

function Canal({ href, icone, nome, valor }: { href: string; icone?: React.ReactNode; nome: string; valor: string }) {
  return (
    <li className="border-b border-marinho/20">
      <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="group flex items-center gap-5 py-4 text-marinho">
        {icone}
        <span>
          <span className="block text-sm text-grafite/75">{nome}</span>
          <span className="block text-lg font-semibold group-hover:underline">{valor}</span>
        </span>
      </a>
    </li>
  );
}
