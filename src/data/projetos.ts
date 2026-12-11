import { emDesenvolvimento } from "@/config/recursos";

export const categoriasProjeto = [
  "Mecânica",
  "Diagnóstico",
  "Eletrônica",
  "Manutenção preventiva",
  "Estética",
  "Personalização",
] as const;

export type CategoriaProjeto = (typeof categoriasProjeto)[number];

export interface Projeto {
  id: string;
  marca: string;
  modelo: string;
  ano: string;
  categorias: CategoriaProjeto[];
  servico: string;
  descricao: string;
  problema?: string;
  solucao?: string;
  /** Oculte placas e dados pessoais antes de publicar. */
  fotos: { src: string; alt: string }[];
  /** Arquivos .mp4 em public/videos. */
  videos?: { src: string; titulo: string }[];
  antesDepois?: { antes: string; depois: string };
}

/** Cadastre aqui os serviços realmente feitos pela RARO. */
const reais: Projeto[] = [];

/** Conteúdo fictício para testar a galeria. Nunca vai para produção. */
const exemplos: Projeto[] = [
  {
    id: "exemplo-estetica",
    marca: "Marca",
    modelo: "Modelo A",
    ano: "0000",
    categorias: ["Estética"],
    servico: "Exemplo com antes e depois",
    descricao: "Texto de exemplo. Aqui entra o relato do serviço realizado.",
    fotos: [{ src: "/fotos/detailing-preto.jpg", alt: "Imagem de exemplo" }],
    antesDepois: { antes: "/fotos/exemplo-antes.jpg", depois: "/fotos/detailing-preto.jpg" },
  },
  {
    id: "exemplo-eletronica",
    marca: "Marca",
    modelo: "Modelo B",
    ano: "0000",
    categorias: ["Eletrônica", "Diagnóstico"],
    servico: "Exemplo de diagnóstico",
    descricao: "Texto de exemplo para um caso de investigação de falha.",
    problema: "O que o cliente relatou.",
    solucao: "O que foi encontrado e resolvido.",
    fotos: [
      { src: "/fotos/central-multimidia.jpg", alt: "Imagem de exemplo" },
      { src: "/fotos/motor.jpg", alt: "Imagem de exemplo" },
    ],
  },
  {
    id: "exemplo-mecanica",
    marca: "Marca",
    modelo: "Modelo C",
    ano: "0000",
    categorias: ["Mecânica", "Manutenção preventiva"],
    servico: "Exemplo de manutenção",
    descricao: "Texto de exemplo para um serviço de mecânica.",
    fotos: [
      { src: "/fotos/mecanica.jpg", alt: "Imagem de exemplo" },
      { src: "/fotos/motor.jpg", alt: "Imagem de exemplo" },
    ],
  },
];

export const usandoExemplos = reais.length === 0 && emDesenvolvimento;
export const projetos: Projeto[] = usandoExemplos ? exemplos : reais;
