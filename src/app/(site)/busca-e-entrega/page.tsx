import { rotaAgendar } from "@/config/navegacao";
import { fotos } from "@/data/fotos";
import { criarMetadata } from "@/lib/metadata";
import { linkWhatsApp, mensagens } from "@/lib/whatsapp";
import { CabecalhoPagina } from "@/components/secoes/CabecalhoPagina";
import { EtapasBusca } from "@/components/secoes/BuscaEntrega";
import { ChamadaFinal } from "@/components/secoes/ChamadaFinal";
import { Botao } from "@/components/ui/Botao";
import { IconeWhatsApp } from "@/components/ui/IconesRedes";

export const metadata = criarMetadata(
  "Busca e entrega",
  "Buscamos e entregamos o seu carro mediante agendamento e disponibilidade. Consulte a sua região com a RARO Automotive.",
  "/busca-e-entrega",
);

const condicoes = [
  "O serviço depende da sua localização e da agenda do dia.",
  "Condições e valores são informados e combinados antes.",
  "Você recebe o orçamento e autoriza o serviço sem sair de casa ou do trabalho.",
];

export default function BuscaEEntrega() {
  return (
    <>
      <CabecalhoPagina
        titulo="Seu tempo também merece cuidado."
        texto="Buscamos e entregamos o seu carro, mediante agendamento e disponibilidade."
        foto={fotos.emMovimento}
      >
        <Botao href={`${rotaAgendar}?modalidade=busca`}>Consultar busca e entrega</Botao>
        <Botao href={linkWhatsApp(mensagens.buscaEntrega)} variante="contorno">
          <IconeWhatsApp /> Perguntar no WhatsApp
        </Botao>
      </CabecalhoPagina>

      <section className="secao bg-laranja text-marinho-fundo" aria-labelledby="como">
        <div className="miolo grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <h2 id="como" className="titulo titulo-g">
            Como funciona
          </h2>
          <EtapasBusca />
        </div>
      </section>

      <section className="secao bg-papel" aria-labelledby="condicoes">
        <div className="miolo grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <h2 id="condicoes" className="titulo titulo-g text-marinho">
            Bom saber
          </h2>
          <ul>
            {condicoes.map((c) => (
              <li key={c} className="border-b border-marinho/20 py-5 text-lg">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ChamadaFinal />
    </>
  );
}
