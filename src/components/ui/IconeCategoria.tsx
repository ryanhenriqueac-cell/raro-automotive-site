import { CircuitBoard, Sparkles, Wrench } from "lucide-react";

const icones = { mecanica: Wrench, eletronica: CircuitBoard, "full-detailing": Sparkles };

interface Props {
  slug: string;
  size?: number;
  className?: string;
}

export function IconeCategoria({ slug, ...resto }: Props) {
  const Icone = icones[slug as keyof typeof icones] ?? Wrench;
  return <Icone strokeWidth={1.75} aria-hidden="true" {...resto} />;
}
