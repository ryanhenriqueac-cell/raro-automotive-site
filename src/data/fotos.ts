/**
 * Fotografias do site. Para trocar uma imagem provisória por uma foto real:
 * salve em public/fotos com um nome NOVO, ajuste `src`/`alt`, marque
 * `provisoria: false` e remova `credito`.
 */
export interface Credito {
  titulo: string;
  autor: string;
  licenca: "CC0" | "Domínio público" | "CC BY 2.0" | "CC BY 4.0" | "CC BY-SA 4.0";
  /** Página da foto no Wikimedia Commons ou no Flickr. */
  fonte: string;
}

export interface Foto {
  src: string;
  alt: string;
  provisoria: boolean;
  /** Obrigatório para fotos com licença Creative Commons: aparece em /creditos. */
  credito?: Credito;
}

const commons = "https://commons.wikimedia.org/wiki/File:";

function credito(arquivo: string, autor: string, licenca: Credito["licenca"]): Credito {
  return {
    titulo: arquivo.replace(/_/g, " ").replace(/\.jpg$/i, ""),
    autor,
    licenca,
    fonte: commons + encodeURIComponent(arquivo),
  };
}

function flickr(titulo: string, autor: string, pagina: string): Credito {
  return { titulo, autor, licenca: "CC BY 2.0", fonte: `https://www.flickr.com/photos/${pagina}` };
}

function provisoria(arquivo: string, alt: string, c: Credito): Foto {
  return { src: arquivo.startsWith("/") ? arquivo : `/fotos/${arquivo}`, alt, provisoria: true, credito: c };
}

export const fotos = {
  /** Quadro do vídeo public/video/abertura-oficina.mp4 (Mixkit, licença gratuita). */
  hero: { src: "/fotos/abertura-oficina.jpg", alt: "Mãos com luvas trabalhando em um motor", provisoria: true },
  revisao: provisoria(
    "revisao-chaves.jpg",
    "Chaves de boca organizadas por tamanho no painel de uma oficina",
    flickr("Wrenches sorted by size in a car mechanic's workshop", "Ivan Radic", "26344495@N05/51316530359"),
  ),
  freios: provisoria(
    "freios-roda.jpg",
    "Mão de luva segurando uma roda, com o disco de freio ao fundo",
    flickr("Person holding a wheel with car brake disc and axle visible", "Ivan Radic", "26344495@N05/49966624123"),
  ),
  suspensao: provisoria(
    "suspensao-amortecedores.jpg",
    "Amortecedores com molas laranja ao lado de pastilhas de freio",
    flickr("Sports car suspension and break pads", "Ivan Radic", "26344495@N05/49645567296"),
  ),
  motorMaos: provisoria(
    "motor-maos.jpg",
    "Mãos com luvas desmontando o cabeçote de um motor",
    flickr("Two car mechanics disassembling an engine head", "Ivan Radic", "26344495@N05/50567602116"),
  ),
  fusiveis: provisoria(
    "fusiveis.jpg",
    "Caixa de fusíveis de um carro",
    credito(
      "Understanding_car_fuse_box_components_and_their_arrangement_in_a_vehicle_engine_bay_at_midday.jpg",
      "Shixart1985",
      "CC BY 2.0",
    ),
  ),
  painel: { src: "/fotos/painel-aceso.jpg", alt: "Painel de carro aceso no escuro", provisoria: true },
  mecanica: provisoria(
    "mecanica.jpg",
    "Cabeçote de motor aberto, com comandos de válvulas e corrente à mostra",
    credito("Engine_block_(Unsplash).jpg", "Garett Mizunaka", "CC0"),
  ),
  /** Quadro de vídeo do Mixkit (licença gratuita, sem crédito obrigatório). */
  eletronica: { src: "/fotos/central-multimidia.jpg", alt: "Central multimídia e painel de um carro", provisoria: true },
  detailing: provisoria(
    "detailing-preto.jpg",
    "Lateral de um BMW preto com a pintura refletindo a rua",
    credito("BMW_3_SERIES_SEDAN_(G20)_China_(5).jpg", "Dinkun Chen", "CC BY-SA 4.0"),
  ),
  pintura: provisoria(
    "pintura.jpg",
    "Reflexo na pintura de um carro escuro",
    credito("BMW_3_SERIES_SEDAN_(G20)_China_(5).jpg", "Dinkun Chen", "CC BY-SA 4.0"),
  ),
  emMovimento: provisoria(
    "em-movimento.jpg",
    "BMW cinza em movimento em uma avenida",
    credito("BMW_M3_(G80)_China.jpg", "Dinkun Chen", "CC BY-SA 4.0"),
  ),
  ferramentas: provisoria(
    "ferramentas.jpg",
    "Ferramentas reunidas em uma bancada com pouca luz",
    credito("Workshop_Tools_(Unsplash).jpg", "Igor Ovsyannykov", "CC0"),
  ),
  motor: provisoria(
    "motor.jpg",
    "Polias e correias de um motor vistas de perto",
    credito("Macro_engine_(Unsplash).jpg", "Chad Kirchoff", "CC0"),
  ),
} satisfies Record<string, Foto>;

const todas: Foto[] = Object.values(fotos);

export const haFotosProvisorias = todas.some((f) => f.provisoria);

/** Um item por obra original, mesmo que a foto apareça em vários lugares. */
export const creditos: Credito[] = [
  ...new Map(todas.flatMap((f) => (f.credito ? [[f.credito.fonte, f.credito] as const] : []))).values(),
];
