import { emDesenvolvimento } from "@/config/recursos";

/** Aviso visível apenas em `npm run dev`. Em produção não renderiza nada. */
export function Pendencia({ children }: { children: React.ReactNode }) {
  if (!emDesenvolvimento) return null;
  return (
    <p className="my-4 w-fit rounded border-2 border-dashed border-amber-500 bg-amber-50 px-3 py-1.5 text-sm leading-snug text-amber-950">
      <strong>Pendente:</strong> {children}
    </p>
  );
}
