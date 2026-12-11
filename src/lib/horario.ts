import type { Horario } from "@/config/empresa";

const formato = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Sao_Paulo",
  weekday: "short",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
const dias = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** Data e hora no fuso da oficina, seja qual for o do visitante. */
export function agoraNaOficina(instante: number) {
  const p = Object.fromEntries(formato.formatToParts(instante).map((x) => [x.type, x.value]));
  return { dia: dias.indexOf(p.weekday), hora: `${p.hour}:${p.minute}`, data: `${p.year}-${p.month}-${p.day}` };
}

/** "08:00" vira "8h"; "08:30" vira "8h30". */
export function formatarHora(h: string) {
  const [hh, mm] = h.split(":");
  return `${Number(hh)}h${mm === "00" ? "" : mm}`;
}

export function situacao(horarios: Horario[], instante: number) {
  const { dia, hora } = agoraNaOficina(instante);
  const turnos = horarios.filter((h) => h.dias.includes(dia));
  const aberto = turnos.find((h) => hora >= h.abre && hora < h.fecha);
  if (aberto) return { aberto: true, texto: `Aberto agora, fecha às ${formatarHora(aberto.fecha)}` };
  const maisTarde = turnos.filter((h) => hora < h.abre).sort((a, b) => a.abre.localeCompare(b.abre))[0];
  if (maisTarde) return { aberto: false, texto: `Fechado, abre às ${formatarHora(maisTarde.abre)}` };
  // Próximo dia com expediente.
  for (let i = 1; i <= 7; i++) {
    const d = (dia + i) % 7;
    const primeiro = horarios.filter((h) => h.dias.includes(d)).sort((a, b) => a.abre.localeCompare(b.abre))[0];
    if (primeiro) {
      const quando = i === 1 ? "amanhã" : nomesDias[d];
      return { aberto: false, texto: `Fechado, abre ${quando} às ${formatarHora(primeiro.abre)}` };
    }
  }
  return { aberto: false, texto: "Fechado agora" };
}

const nomesDias = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
