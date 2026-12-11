import { useId } from "react";

export function MensagemErro({ id, children }: { id: string; children?: string }) {
  return (
    <p id={id} role={children ? "alert" : undefined} className="mt-2 text-[0.95rem] font-medium text-[#b3261e] empty:hidden">
      {children}
    </p>
  );
}

interface CampoProps {
  rotulo: string;
  valor: string;
  aoMudar: (v: string) => void;
  erro?: string;
  opcional?: boolean;
  exemplo?: string;
  lista?: string;
  numerico?: boolean;
  tipo?: "text" | "date";
  minimo?: string;
  maximo?: number;
  completar?: string;
}

export function CampoTexto(p: CampoProps) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-semibold text-marinho">
        {p.rotulo} {p.opcional && <span className="font-normal text-grafite/75">(opcional)</span>}
      </label>
      <input
        id={id}
        type={p.tipo ?? "text"}
        inputMode={p.numerico ? "numeric" : undefined}
        className="campo"
        value={p.valor}
        onChange={(e) => p.aoMudar(e.target.value)}
        placeholder={p.exemplo}
        list={p.lista}
        min={p.minimo}
        maxLength={p.maximo}
        autoComplete={p.completar ?? "off"}
        required={!p.opcional}
        aria-invalid={p.erro ? true : undefined}
        aria-describedby={p.erro ? `${id}-erro` : undefined}
      />
      <MensagemErro id={`${id}-erro`}>{p.erro}</MensagemErro>
    </div>
  );
}

interface EscolhaProps {
  tipo: "radio" | "checkbox";
  nome: string;
  rotulo: string;
  detalhe?: string;
  marcado: boolean;
  aoMudar: () => void;
}

export function Escolha({ tipo, nome, rotulo, detalhe, marcado, aoMudar }: EscolhaProps) {
  return (
    <label className="flex min-h-14 cursor-pointer items-center gap-3.5 rounded border-[1.5px] border-[#8b95a1] bg-white px-4 py-3 transition-colors hover:border-marinho has-checked:border-marinho has-checked:bg-marinho has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-laranja">
      <input type={tipo} name={nome} checked={marcado} onChange={aoMudar} className="size-5 shrink-0 accent-laranja outline-none" />
      <span>
        <span className="font-medium">{rotulo}</span>
        {detalhe && <span className="mt-0.5 block text-sm opacity-85">{detalhe}</span>}
      </span>
    </label>
  );
}
