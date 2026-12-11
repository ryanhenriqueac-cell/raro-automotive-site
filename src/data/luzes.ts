/** Luzes de alerta explicadas para quem não entende de carro. */
export type IdLuz = "motor" | "bateria" | "oleo" | "temperatura" | "freio" | "abs";

export interface Luz {
  id: IdLuz;
  nome: string;
  nivel: "pare" | "atencao";
  podeRodar: string;
  significa: string;
  fazer: string;
}

export const luzes: Luz[] = [
  {
    id: "motor",
    nome: "Motor",
    nivel: "atencao",
    podeRodar: "Pode rodar com cuidado",
    significa: "O carro percebeu algo errado no funcionamento do motor. Pode ser simples ou sério.",
    fazer: "Agende uma avaliação logo. Se a luz estiver piscando, não acelere forte e pare assim que for seguro.",
  },
  {
    id: "temperatura",
    nome: "Temperatura",
    nivel: "pare",
    podeRodar: "Pare o carro",
    significa: "O motor está quente demais. Seguir viagem pode causar um estrago grande e caro.",
    fazer: "Pare em local seguro, desligue e espere esfriar. Nunca abra o reservatório de água com o motor quente.",
  },
  {
    id: "oleo",
    nome: "Óleo",
    nivel: "pare",
    podeRodar: "Pare o carro",
    significa: "O óleo pode não estar chegando ao motor como deveria. Sem ele, as peças se desgastam em minutos.",
    fazer: "Pare em local seguro, desligue o motor e não ligue de novo. Chame a gente.",
  },
  {
    id: "freio",
    nome: "Freio",
    nivel: "pare",
    podeRodar: "Não siga viagem",
    significa: "Pode ser só o freio de mão puxado. Se não for, há algo errado no freio do carro.",
    fazer: "Solte o freio de mão. Se a luz continuar acesa, pare em local seguro e chame a gente.",
  },
  {
    id: "bateria",
    nome: "Bateria",
    nivel: "pare",
    podeRodar: "Pare assim que puder",
    significa: "A bateria não está sendo carregada. O carro pode apagar no meio do caminho.",
    fazer: "Desligue o som e o ar-condicionado e vá até um lugar seguro. Se desligar o carro, ele pode não ligar mais.",
  },
  {
    id: "abs",
    nome: "ABS",
    nivel: "atencao",
    podeRodar: "Pode rodar com cuidado",
    significa: "O freio costuma funcionar, mas sem o sistema que impede as rodas de travar em uma freada forte.",
    fazer: "Dirija devagar, guarde distância do carro da frente e agende. Se a luz do freio acender junto, pare.",
  },
];
