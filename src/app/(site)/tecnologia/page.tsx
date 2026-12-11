import { rotaAgendar } from "@/config/navegacao";
import { fotos } from "@/data/fotos";
import { criarMetadata } from "@/lib/metadata";
import { CabecalhoPagina } from "@/components/secoes/CabecalhoPagina";
import { ChamadaFinal } from "@/components/secoes/ChamadaFinal";
import { LuzesPainel } from "@/components/secoes/LuzesPainel";
import { Botao } from "@/components/ui/Botao";
import { Pendencia } from "@/components/ui/Pendencia";

export const metadata = criarMetadata(
  "Tecnologia e diagnóstico",
  "Acendeu uma luz no painel? Veja o que significa e como a RARO Automotive descobre a causa do defeito antes de trocar peças.",
  "/tecnologia",
);

const metodo = [
  ["Ouvir", "Você conta o que o carro está fazendo, quando começou e o que já foi trocado."],
  ["Investigar", "Verificamos o que o carro registrou e testamos as partes que podem estar causando o defeito."],
  ["Ter certeza", "Só falamos em trocar peça depois de confirmar que o problema está nela."],
  ["Explicar", "Mostramos o que encontramos, sem palavra difícil, e você decide o que fazer."],
];

export default function Tecnologia() {
  return (
    <>
      <CabecalhoPagina
        titulo="Tecnologia para diagnosticar. Conhecimento para solucionar."
        texto="Seu carro deu defeito? Primeiro descobrimos a causa. Assim você não paga por peça que não precisava trocar."
        foto={fotos.eletronica}
      >
        <Botao href={`${rotaAgendar}?servico=diagnostico`}>Solicitar diagnóstico</Botao>
      </CabecalhoPagina>

      <section className="secao bg-grafite text-white" aria-labelledby="luzes">
        <div className="miolo grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            <h2 id="luzes" className="titulo titulo-g">
              Acendeu uma luz no painel?
            </h2>
            <p className="mt-6 text-lg text-white/85">
              A luz avisa que existe um problema, mas não diz qual é. Toque na que acendeu para saber o que fazer agora.
            </p>
          </div>
          <LuzesPainel />
        </div>
      </section>

      <section className="secao bg-papel" aria-labelledby="metodo">
        <div className="miolo grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <h2 id="metodo" className="titulo titulo-g text-marinho">
            Como descobrimos o defeito
          </h2>
          <ol>
            {metodo.map(([nome, texto]) => (
              <li key={nome} className="revelar grid gap-x-8 gap-y-1 border-b border-marinho/20 py-6 sm:grid-cols-[11rem_1fr]">
                <h3 className="titulo titulo-m text-marinho">{nome}</h3>
                <p className="text-lg">{texto}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="miolo">
          <Pendencia>fotos e vídeos reais de equipamentos e testes, com a lista do que a oficina possui</Pendencia>
        </div>
      </section>
      <ChamadaFinal />
    </>
  );
}
