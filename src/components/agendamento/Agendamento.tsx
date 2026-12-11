"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { opcoesAgendamento } from "@/data/servicos";
import {
  formatarData,
  linkWhatsApp,
  mensagemSolicitacao,
  rotuloModalidade,
  rotuloPeriodo,
  type Solicitacao,
} from "@/lib/whatsapp";
import { IconeWhatsApp } from "@/components/ui/IconesRedes";
import { CampoTexto, Escolha, MensagemErro } from "./Campos";

const etapas = [
  { curto: "Veículo", titulo: "Qual é o seu carro?" },
  { curto: "Serviço", titulo: "Como podemos ajudar?" },
  { curto: "Atendimento", titulo: "Como e quando fica melhor?" },
  { curto: "Revisão", titulo: "Está tudo certo?" },
];

const marcasSugeridas =
  "Audi,BMW,BYD,Caoa Chery,Chevrolet,Citroën,Fiat,Ford,GWM,Honda,Hyundai,Jeep,Kia,Land Rover,Mercedes-Benz,Mini,Mitsubishi,Nissan,Peugeot,Porsche,RAM,Renault,Subaru,Suzuki,Toyota,Volkswagen,Volvo".split(
    ",",
  );

type Erros = Partial<Record<keyof Solicitacao, string>>;

function hojeLocal() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function validar(etapa: number, s: Solicitacao): Erros {
  const e: Erros = {};
  if (etapa === 0) {
    if (!s.marca.trim()) e.marca = "Informe a marca do veículo.";
    if (!s.modelo.trim()) e.modelo = "Informe o modelo do veículo.";
    const ano = Number(s.ano);
    const limite = new Date().getFullYear() + 1;
    if (!/^\d{4}$/.test(s.ano) || ano < 1900 || ano > limite) e.ano = `Informe um ano entre 1900 e ${limite}.`;
  }
  if (etapa === 1) {
    if (s.servicos.length === 0) e.servicos = "Escolha pelo menos uma opção. Se tiver dúvida, marque a última.";
  }
  if (etapa === 2) {
    if (!s.modalidade) e.modalidade = "Escolha como prefere ser atendido.";
    if (s.modalidade === "busca" && !s.regiao.trim()) e.regiao = "Informe o bairro ou a região para a busca.";
    if (!s.data) e.data = "Escolha uma data de preferência.";
    else if (s.data < hojeLocal()) e.data = "Escolha uma data a partir de hoje.";
    if (!s.periodo) e.periodo = "Escolha manhã ou tarde.";
    if (!s.nome.trim()) e.nome = "Informe seu nome.";
  }
  return e;
}

export function Agendamento() {
  const params = useSearchParams();
  const [etapa, setEtapa] = useState(0);
  const [erros, setErros] = useState<Erros>({});
  const [enviado, setEnviado] = useState(false);
  const titulo = useRef<HTMLHeadingElement>(null);
  const formulario = useRef<HTMLFormElement>(null);
  const jaNavegou = useRef(false);

  // Os dados vivem só na memória da página: nada é salvo nem enviado a servidor.
  const [dados, setDados] = useState<Solicitacao>(() => {
    const servico = opcoesAgendamento.find((o) => o.id === params.get("servico"));
    return {
      marca: params.get("marca")?.slice(0, 40) ?? "",
      modelo: params.get("modelo")?.slice(0, 60) ?? "",
      ano: "",
      motorizacao: "",
      quilometragem: "",
      servicos: servico ? [servico.nome] : [],
      descricao: params.get("sintoma")?.slice(0, 200) ?? "",
      modalidade: params.get("modalidade") === "busca" ? "busca" : "",
      regiao: "",
      data: "",
      periodo: "",
      nome: "",
    };
  });

  useEffect(() => {
    if (!jaNavegou.current) return;
    titulo.current?.focus({ preventScroll: true });
    titulo.current?.scrollIntoView({ block: "center" });
  }, [etapa]);

  function mudar<K extends keyof Solicitacao>(campo: K, valor: Solicitacao[K]) {
    setDados((d) => ({ ...d, [campo]: valor }));
    setErros((e) => ({ ...e, [campo]: undefined }));
    setEnviado(false);
  }

  function irPara(n: number) {
    jaNavegou.current = true;
    setErros({});
    setEtapa(n);
  }

  function avancar() {
    const novos = validar(etapa, dados);
    if (Object.keys(novos).length) {
      setErros(novos);
      requestAnimationFrame(() =>
        formulario.current?.querySelector<HTMLElement>("[aria-invalid=true], [data-erro=true] input")?.focus(),
      );
      return;
    }
    irPara(etapa + 1);
  }

  const alternarServico = (nome: string) =>
    mudar(
      "servicos",
      dados.servicos.includes(nome) ? dados.servicos.filter((s) => s !== nome) : [...dados.servicos, nome],
    );

  const resumo = [
    { etapa: 0, rotulo: "Veículo", valor: [dados.marca, dados.modelo, dados.ano].filter(Boolean).join(" ") },
    { etapa: 0, rotulo: "Motorização", valor: dados.motorizacao },
    { etapa: 0, rotulo: "Quilometragem", valor: dados.quilometragem && `${dados.quilometragem} km` },
    { etapa: 1, rotulo: "Serviços", valor: dados.servicos.join(", ") },
    { etapa: 1, rotulo: "Descrição", valor: dados.descricao },
    {
      etapa: 2,
      rotulo: "Atendimento",
      valor:
        rotuloModalidade[dados.modalidade] + (dados.modalidade === "busca" && dados.regiao ? ` (${dados.regiao})` : ""),
    },
    { etapa: 2, rotulo: "Preferência", valor: [formatarData(dados.data), rotuloPeriodo[dados.periodo]].filter(Boolean).join(", ") },
    { etapa: 2, rotulo: "Nome", valor: dados.nome },
  ].filter((r) => r.valor.trim());

  const ultima = etapa === etapas.length - 1;

  return (
    <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
      <form
        ref={formulario}
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          if (!ultima) avancar();
        }}
        className="min-w-0"
      >
        <ol className="flex gap-2.5 px-1 sm:gap-3" aria-label="Etapas da solicitação">
          {etapas.map((e, i) => (
            <li key={e.curto} className="flex-1" aria-current={i === etapa ? "step" : undefined}>
              <button
                type="button"
                disabled={i >= etapa}
                onClick={() => irPara(i)}
                className="block w-full text-left disabled:cursor-default"
              >
                <span
                  className={`block h-3 -skew-x-[24deg] rounded-[2px] transition-colors duration-500 ${
                    i <= etapa ? "bg-laranja" : "bg-marinho/20"
                  }`}
                />
                <span
                  className={`mt-2 hidden text-sm sm:block ${i === etapa ? "font-semibold text-marinho" : "text-grafite/75"}`}
                >
                  {e.curto}
                </span>
                <span className="sr-only sm:hidden">{e.curto}</span>
              </button>
            </li>
          ))}
        </ol>

        <div key={etapa} className="etapa-entra mt-9">
          <p className="text-sm text-grafite/75">
            Etapa {etapa + 1} de {etapas.length}
          </p>
          <h2 ref={titulo} tabIndex={-1} className="titulo titulo-m mt-1 text-marinho !outline-none">
            {etapas[etapa].titulo}
          </h2>

          {etapa === 0 && (
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <CampoTexto rotulo="Marca" valor={dados.marca} aoMudar={(v) => mudar("marca", v)} erro={erros.marca} exemplo="Ex.: Volkswagen" lista="marcas" maximo={40} />
              <datalist id="marcas">
                {marcasSugeridas.map((m) => (
                  <option key={m} value={m} />
                ))}
              </datalist>
              <CampoTexto rotulo="Modelo" valor={dados.modelo} aoMudar={(v) => mudar("modelo", v)} erro={erros.modelo} exemplo="Ex.: Gol" maximo={60} />
              <CampoTexto rotulo="Ano" valor={dados.ano} aoMudar={(v) => mudar("ano", v.replace(/\D/g, ""))} erro={erros.ano} exemplo="Ex.: 2018" numerico maximo={4} />
              <CampoTexto rotulo="Motorização" opcional valor={dados.motorizacao} aoMudar={(v) => mudar("motorizacao", v)} exemplo="Ex.: 1.6 flex" maximo={40} />
              <CampoTexto
                rotulo="Quilometragem"
                opcional
                valor={dados.quilometragem}
                aoMudar={(v) => {
                  const n = v.replace(/\D/g, "");
                  mudar("quilometragem", n ? Number(n).toLocaleString("pt-BR") : "");
                }}
                exemplo="Ex.: 80.000"
                numerico
                maximo={9}
              />
            </div>
          )}

          {etapa === 1 && (
            <>
              <fieldset className="mt-6" data-erro={Boolean(erros.servicos)}>
                <legend className="mb-4">Marque uma ou mais opções.</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  {opcoesAgendamento.map((o) => (
                    <Escolha key={o.id} tipo="checkbox" nome="servicos" rotulo={o.nome} marcado={dados.servicos.includes(o.nome)} aoMudar={() => alternarServico(o.nome)} />
                  ))}
                </div>
                <MensagemErro id="erro-servicos">{erros.servicos}</MensagemErro>
              </fieldset>
              <label className="mt-8 block">
                <span className="mb-2 block font-semibold text-marinho">
                  Conte o que está acontecendo <span className="font-normal text-grafite/75">(opcional)</span>
                </span>
                <textarea
                  className="campo min-h-32"
                  maxLength={800}
                  value={dados.descricao}
                  onChange={(e) => mudar("descricao", e.target.value)}
                  placeholder="Ex.: faz um barulho na frente quando passo em lombada"
                />
              </label>
            </>
          )}

          {etapa === 2 && (
            <>
              <fieldset className="mt-6" data-erro={Boolean(erros.modalidade)}>
                <legend className="mb-3 font-semibold text-marinho">Como o carro chega até nós?</legend>
                <div className="grid gap-3">
                  <Escolha tipo="radio" nome="modalidade" rotulo={rotuloModalidade.levar} marcado={dados.modalidade === "levar"} aoMudar={() => mudar("modalidade", "levar")} />
                  <Escolha tipo="radio" nome="modalidade" rotulo={rotuloModalidade.busca} detalhe="Sujeito à localização, disponibilidade e condições combinadas antes." marcado={dados.modalidade === "busca"} aoMudar={() => mudar("modalidade", "busca")} />
                </div>
                <MensagemErro id="erro-modalidade">{erros.modalidade}</MensagemErro>
              </fieldset>
              {dados.modalidade === "busca" && (
                <div className="mt-6 sm:max-w-md">
                  <CampoTexto rotulo="Bairro ou região" valor={dados.regiao} aoMudar={(v) => mudar("regiao", v)} erro={erros.regiao} maximo={80} />
                </div>
              )}
            <div className="mt-9 grid gap-7 sm:max-w-lg">
              <p className="rounded border-l-4 border-laranja bg-creme/50 px-4 py-3">
                Esta é uma preferência. A data só vale depois da confirmação pelo WhatsApp.
              </p>
              <CampoTexto rotulo="Data desejada" tipo="date" minimo={hojeLocal()} valor={dados.data} aoMudar={(v) => mudar("data", v)} erro={erros.data} />
              <fieldset data-erro={Boolean(erros.periodo)}>
                <legend className="mb-3 font-semibold text-marinho">Período</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Escolha tipo="radio" nome="periodo" rotulo="Manhã" marcado={dados.periodo === "manha"} aoMudar={() => mudar("periodo", "manha")} />
                  <Escolha tipo="radio" nome="periodo" rotulo="Tarde" marcado={dados.periodo === "tarde"} aoMudar={() => mudar("periodo", "tarde")} />
                </div>
                <MensagemErro id="erro-periodo">{erros.periodo}</MensagemErro>
              </fieldset>
              <CampoTexto rotulo="Seu nome" valor={dados.nome} aoMudar={(v) => mudar("nome", v)} erro={erros.nome} completar="name" maximo={80} />
            </div>
            </>
          )}

          {etapa === 3 && (
            <div className="mt-6">
              <p>Confira os dados. Ao enviar, o WhatsApp abre com a mensagem pronta.</p>
              <dl className="mt-6">
                {resumo.map((r) => (
                  <div key={r.rotulo} className="grid grid-cols-[1fr_auto] gap-x-4 border-b border-marinho/20 py-3.5 sm:grid-cols-[9rem_1fr_auto]">
                    <dt className="text-grafite/75">{r.rotulo}</dt>
                    <dd className="col-start-1 font-semibold break-words whitespace-pre-line sm:col-start-2">{r.valor}</dd>
                    <dd className="col-start-2 row-span-2 row-start-1 sm:col-start-3">
                      <button type="button" onClick={() => irPara(r.etapa)} className="elo py-1" aria-label={`Corrigir ${r.rotulo.toLowerCase()}`}>
                        Corrigir
                      </button>
                    </dd>
                  </div>
                ))}
              </dl>
              <div aria-live="polite">
                {enviado && (
                  <p className="mt-6 flex gap-3 rounded bg-marinho px-4 py-3 text-white">
                    <Check className="mt-0.5 shrink-0 text-laranja" size={22} aria-hidden="true" />
                    Abrimos o WhatsApp em outra aba. Toque em enviar por lá para concluir. Depois é só aguardar a
                    confirmação da data.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="mt-10 flex flex-col-reverse gap-4 px-1.5 sm:flex-row sm:items-center">
          {etapa > 0 && (
            <button type="button" onClick={() => irPara(etapa - 1)} className="btn btn-contorno text-marinho">
              <ArrowLeft size={20} /> Voltar
            </button>
          )}
          {ultima ? (
            <a href={linkWhatsApp(mensagemSolicitacao(dados))} target="_blank" rel="noopener noreferrer" onClick={() => setEnviado(true)} className="btn btn-laranja">
              <IconeWhatsApp /> Enviar solicitação pelo WhatsApp
            </a>
          ) : (
            <button type="submit" className="btn btn-laranja">
              Continuar <ArrowRight size={20} />
            </button>
          )}
        </div>
      </form>

      {/* Ficha que se preenche conforme o cliente avança, como num configurador. */}
      {!ultima && (
        <aside aria-label="Resumo da solicitação" className="hidden self-start rounded-md bg-marinho p-8 text-white lg:sticky lg:top-28 lg:block">
          <p className="text-white/75">Sua solicitação</p>
          <p className="titulo mt-3 min-h-[2.2em] text-[2rem] break-words">
            {[dados.marca, dados.modelo].filter(Boolean).join(" ") || <span className="text-white/35">Seu carro</span>}
          </p>
          <dl className="mt-6 space-y-4 border-t border-white/20 pt-6">
            {resumo
              .filter((r) => r.rotulo !== "Veículo")
              .map((r) => (
                <div key={r.rotulo}>
                  <dt className="text-sm text-white/70">{r.rotulo}</dt>
                  <dd className="line-clamp-4 font-medium break-words">{r.valor}</dd>
                </div>
              ))}
            {dados.ano && (
              <div>
                <dt className="text-sm text-white/70">Ano</dt>
                <dd className="font-medium">{dados.ano}</dd>
              </div>
            )}
          </dl>
          <p className="mt-6 text-sm text-white/70">Seus dados não ficam salvos no site.</p>
        </aside>
      )}
    </div>
  );
}
