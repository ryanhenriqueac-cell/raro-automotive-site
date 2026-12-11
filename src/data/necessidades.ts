import { fotos, type Foto } from "./fotos";

/** Cartões da seção "O que seu carro está pedindo?". `servico` é um id de opcoesAgendamento. */
export interface Necessidade {
  nome: string;
  texto: string;
  servico: string;
  foto: Foto;
}

export const necessidades: Necessidade[] = [
  { nome: "Revisão", texto: "Está na hora de revisar ou vai pegar estrada.", servico: "revisao", foto: fotos.revisao },
  { nome: "Freios", texto: "O freio faz barulho ou o pedal mudou.", servico: "freios", foto: fotos.freios },
  { nome: "Suspensão", texto: "Bate nos buracos ou puxa para um lado.", servico: "suspensao", foto: fotos.suspensao },
  { nome: "Motor", texto: "Está fraco, falhando, esquentando ou gastando mais.", servico: "motor", foto: fotos.motorMaos },
  { nome: "Luz no painel", texto: "Acendeu um aviso e você não sabe o que é.", servico: "diagnostico", foto: fotos.painel },
  { nome: "Parte elétrica", texto: "Bateria, partida, vidros, travas ou faróis.", servico: "eletrico", foto: fotos.fusiveis },
  { nome: "Estética", texto: "Pintura sem brilho ou interior pedindo cuidado.", servico: "detailing", foto: fotos.pintura },
];
