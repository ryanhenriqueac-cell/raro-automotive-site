import { emDesenvolvimento } from "@/config/recursos";
import { fotos, type Foto } from "./fotos";

/**
 * confirmado → publicado
 * pendente   → visível só em desenvolvimento, até a RARO confirmar
 * desativado → nunca aparece
 */
export type Situacao = "confirmado" | "pendente" | "desativado";

export interface Subservico {
  nome: string;
  situacao: Situacao;
}

export interface Categoria {
  slug: string;
  nome: string;
  nomeCurto: string;
  situacao: Situacao;
  chamada: string;
  resumo: string;
  descricao: string;
  foto: Foto;
  beneficios: { titulo: string; texto: string }[];
  /** Situações em que o cliente costuma procurar este serviço. */
  quando: string[];
  itens: Subservico[];
  /** Opção pré-selecionada no agendamento (id de opcoesAgendamento). */
  opcaoAgendamento: string;
}

const c = (nome: string): Subservico => ({ nome, situacao: "confirmado" });
const p = (nome: string): Subservico => ({ nome, situacao: "pendente" });

const todas: Categoria[] = [
  {
    slug: "mecanica",
    nome: "Mecânica Automotiva",
    nomeCurto: "Mecânica",
    situacao: "confirmado",
    chamada: "Seu carro pronto para rodar. E você sabendo por quê.",
    resumo: "Manutenção preventiva e corretiva, da revisão ao motor.",
    descricao:
      "Cuidar da mecânica é mais do que trocar peças. É entender como o carro é usado, o que ele precisa agora e o que pode esperar. Avaliamos, explicamos e só executamos o que você autorizar.",
    foto: fotos.mecanica,
    beneficios: [
      {
        titulo: "Prioridades claras",
        texto: "Você sabe o que é urgente, o que é preventivo e o que pode ficar para depois.",
      },
      {
        titulo: "Menos surpresas",
        texto: "A manutenção em dia reduz o risco de uma falha pequena virar um reparo maior.",
      },
      {
        titulo: "Decisão sua",
        texto: "O orçamento vem antes do serviço. Nada é feito sem aprovação.",
      },
    ],
    quando: [
      "Ruído, vibração ou pedal diferente ao frear",
      "Barulho ao passar em buracos e lombadas",
      "Carro puxando para um lado",
      "Temperatura do motor acima do normal",
      "Perda de força ou consumo mais alto",
      "Revisão vencida ou viagem marcada",
    ],
    itens: [
      c("Revisões periódicas"),
      c("Manutenção preventiva"),
      c("Manutenção corretiva"),
      c("Sistema de freios"),
      c("Suspensão"),
      c("Motor"),
      p("Direção"),
      p("Arrefecimento"),
      p("Troca de óleo e filtros"),
      p("Correias"),
      p("Diagnóstico mecânico"),
    ],
    opcaoAgendamento: "preventiva",
  },
  {
    slug: "eletronica",
    nome: "Eletrônica Automotiva",
    nomeCurto: "Eletrônica",
    situacao: "confirmado",
    chamada: "A luz acendeu. A gente descobre o motivo.",
    resumo: "Diagnóstico avançado para encontrar a causa, não só o código.",
    descricao:
      "Um código de falha diz por onde começar, não o que trocar. Investigamos o sistema com medições e testes até encontrar a origem do problema, para que o reparo seja feito no lugar certo.",
    foto: fotos.eletronica,
    beneficios: [
      {
        titulo: "Causa antes da peça",
        texto: "A investigação vem primeiro. Assim você evita trocar componentes por tentativa.",
      },
      {
        titulo: "Explicação que se entende",
        texto: "Mostramos o que foi encontrado e o que isso significa para o seu carro.",
      },
      {
        titulo: "Falhas difíceis",
        texto: "Defeitos que aparecem e somem pedem método. É esse o trabalho.",
      },
    ],
    quando: [
      "Luz de injeção ou outra luz de alerta acesa",
      "Dificuldade para dar partida",
      "Bateria que descarrega sem motivo aparente",
      "Motor falhando ou marcha lenta irregular",
      "Vidros, travas, luzes ou painel com defeito",
      "Problema que já voltou depois de um reparo",
    ],
    itens: [
      c("Diagnóstico eletrônico"),
      c("Sistemas elétricos"),
      c("Investigação de falhas eletrônicas"),
      p("Injeção eletrônica"),
      p("Sensores e atuadores"),
      p("Diagnóstico com scanner"),
      p("Análise de sinais com osciloscópio"),
      p("Redes de comunicação automotiva"),
      p("Sistemas de partida e carregamento"),
    ],
    opcaoAgendamento: "diagnostico",
  },
  {
    slug: "full-detailing",
    nome: "Full Detailing",
    nomeCurto: "Full Detailing",
    situacao: "confirmado",
    chamada: "Cada detalhe do seu carro, tratado como deve ser.",
    resumo: "Estética e conservação para quem gosta do carro que tem.",
    descricao:
      "Detailing é cuidado levado a sério: entender cada superfície, usar a técnica certa e respeitar o material. Vale para o carro novo que você quer preservar e para o que já tem história.",
    foto: fotos.detailing,
    beneficios: [
      {
        titulo: "Avaliação antes de tudo",
        texto: "Cada pintura e cada interior têm um estado. O cuidado é definido depois de olhar.",
      },
      {
        titulo: "Conservação",
        texto: "Um carro bem cuidado envelhece melhor por dentro e por fora.",
      },
      {
        titulo: "Prazer de dirigir",
        texto: "Entrar em um carro limpo e bem tratado muda o seu dia.",
      },
    ],
    quando: [
      "Pintura opaca ou com marcas de lavagem",
      "Interior com manchas ou odor",
      "Carro recém-comprado, para preservar",
      "Antes de vender ou de um dia especial",
    ],
    itens: [
      c("Estética automotiva"),
      c("Conservação veicular"),
      p("Higienização interna"),
      p("Polimento técnico"),
      p("Proteção de pintura"),
      p("Revitalização de componentes"),
      p("Cuidados com rodas"),
      p("Vitrificação"),
      p("PPF"),
      p("Insulfilm"),
      p("Personalização automotiva"),
    ],
    opcaoAgendamento: "detailing",
  },
];

const visivel = (s: Situacao) => s === "confirmado" || (s === "pendente" && emDesenvolvimento);

export const categorias: Categoria[] = todas
  .filter((x) => visivel(x.situacao))
  .map((x) => ({ ...x, itens: x.itens.filter((i) => visivel(i.situacao)) }));

/** Opções do passo 2 do agendamento. */
export const opcoesAgendamento = [
  { id: "revisao", nome: "Revisão" },
  { id: "preventiva", nome: "Manutenção preventiva" },
  { id: "corretiva", nome: "Manutenção corretiva" },
  { id: "diagnostico", nome: "Diagnóstico eletrônico" },
  { id: "eletrico", nome: "Problema elétrico" },
  { id: "freios", nome: "Freios" },
  { id: "suspensao", nome: "Suspensão" },
  { id: "motor", nome: "Motor" },
  { id: "detailing", nome: "Full Detailing" },
  { id: "outros", nome: "Outros serviços" },
  { id: "nao-sei", nome: "Não sei identificar o problema" },
];
