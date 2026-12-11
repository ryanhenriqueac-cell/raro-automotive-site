import { empresa } from "@/config/empresa";
import { criarMetadata } from "@/lib/metadata";
import { linkWhatsApp } from "@/lib/whatsapp";
import { CabecalhoPagina } from "@/components/secoes/CabecalhoPagina";

export const metadata = criarMetadata(
  "Política de privacidade",
  "Como o site da RARO Automotive trata os dados informados por quem solicita atendimento.",
  "/politica-de-privacidade",
);

export default function Privacidade() {
  return (
    <>
      <CabecalhoPagina titulo="Política de privacidade" />
      <div className="miolo secao">
        <div className="max-w-2xl space-y-4 [&_h2]:pt-6">
          <h2 className="titulo titulo-m text-marinho">O que você informa</h2>
          <p>
            Na solicitação de atendimento você informa dados do veículo, o serviço desejado, a data de preferência, seu
            nome e, se pedir busca e entrega, a sua região.
          </p>
          <p>
            Esses dados ficam apenas no seu navegador enquanto a página está aberta. O site não os grava nem os envia a um
            banco de dados. Eles só chegam à {empresa.nome} quando você toca em enviar dentro do WhatsApp.
          </p>
          <h2 className="titulo titulo-m text-marinho">Uso dos dados</h2>
          <p>
            O que você envia pelo WhatsApp é usado para responder à solicitação, preparar o orçamento e realizar o
            atendimento. A conversa também segue a política de privacidade do próprio WhatsApp.
          </p>
          <h2 className="titulo titulo-m text-marinho">Cookies e rastreamento</h2>
          <p>
            Este site não usa cookies de publicidade nem ferramentas de análise de visitas. Se isso mudar, esta página
            será atualizada e pediremos o seu consentimento quando necessário.
          </p>
          <p>
            O mapa com a nossa localização é fornecido pelo Google Maps, que pode registrar a sua visita conforme a
            política de privacidade do Google.
          </p>
          <h2 className="titulo titulo-m text-marinho">Seus direitos</h2>
          <p>
            Pela Lei Geral de Proteção de Dados (Lei 13.709/2018), você pode pedir acesso, correção ou exclusão dos seus
            dados. Basta{" "}
            <a className="elo" href={linkWhatsApp("Olá, RARO Automotive! Quero falar sobre os meus dados pessoais.")} target="_blank" rel="noopener noreferrer">
              falar com a gente pelo WhatsApp
            </a>
            .
          </p>
        </div>
      </div>
    </>
  );
}
