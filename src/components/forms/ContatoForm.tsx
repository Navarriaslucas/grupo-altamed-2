/* =============================================================
 * Formulário de contato (página /contato e fechamento da página inicial). Cria o lead no OrkeSSTra
 * (origem site_contato); se a API falhar ou não estiver configurada,
 * o servidor envia o e-mail ao comercial como reserva.
 * A proposta é pedida em quatro etapas curtas (o que precisa, equipe, cidade e contato);
 * o interesse em franquia continua em uma etapa só.
 * Mantém o visual original (.contact-form) com os campos novos:
 * e-mail OU WhatsApp, estado/cidade com sugestões e consentimento.
 * ============================================================= */
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { flushSync } from "react-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, Mail } from "lucide-react";
import { toast } from "sonner";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { CIDADES, cidadePorId, type CidadeId } from "@/lib/cidades";
import { registrar } from "@/lib/medicao";
import { criarLeadSite } from "@/lib/orkesstra.functions";
import {
  CONTATO_TERMO,
  faixaDoPorteDetalhado,
  INTERESSE_DO_SERVICO,
  INTERESSES,
  mascararWhatsapp,
  mensagemComUnidade,
  montarLead,
  partesDoTermo,
  validarContatoSite,
  type Erros,
  type LeadCampos,
} from "@/lib/site-forms";
import { CaixaMarcacao, Campo, Honeypot, idsDoCampo, LinkPolitica, useCampos } from "./campos";
import { CidadeUf } from "./CidadeUf";

/** Valores iniciais do formulário (todos os campos do lead). */
export const LEAD_VAZIO: LeadCampos = {
  nome: "",
  email: "",
  whatsapp: "",
  empresa: "",
  cargo: "",
  cidade: "",
  uf: "",
  multiunidade: false,
  outras_unidades: "",
  funcionarios: "",
  interesses: [],
  mensagem: "",
  consentimento_contato: false,
};

type ContatoCampos = LeadCampos & { porte: string; unidade: string };
type K = keyof ContatoCampos;
/** Campos de cada etapa, na ordem em que aparecem na tela. */
const ETAPAS: readonly { titulo: string; campos: readonly K[] }[] = [
  { titulo: "O que você precisa?", campos: ["interesses"] },
  { titulo: "Qual é o tamanho da equipe?", campos: ["porte", "multiunidade", "outras_unidades"] },
  { titulo: "Onde fica a empresa?", campos: ["uf", "cidade", "unidade"] },
  { titulo: "Como falamos com você?", campos: ["nome", "empresa", "cargo", "email", "whatsapp", "mensagem", "consentimento_contato"] },
];
const ORDEM: K[] = ETAPAS.flatMap((e) => e.campos);
const VAZIO: ContatoCampos = { ...LEAD_VAZIO, porte: "", unidade: "" };
// Mantém os ids originais (name, company, employees, phone, message) para âncoras e estilos existentes.
const IDS: Partial<Record<K, string>> = {
  nome: "name",
  empresa: "company",
  porte: "employees",
  whatsapp: "phone",
  mensagem: "message",
};
const idDe = (k: K) => IDS[k] ?? `contato-${k}`;

const PORTES = [
  ["até 5", "Até 5 funcionários"],
  ["6 a 10", "De 6 a 10 funcionários"],
  ["11 a 20", "De 11 a 20 funcionários"],
  ["21 a 50", "De 21 a 50 funcionários"],
  ["51 a 100", "De 51 a 100 funcionários"],
  ["101 a 200", "De 101 a 200 funcionários"],
  ["201 a 500", "De 201 a 500 funcionários"],
  ["501 a 1.000", "De 501 a 1.000 funcionários"],
  ["1.001 a 5.000", "De 1.001 a 5.000 funcionários"],
  ["mais de 5.000", "Mais de 5.000 funcionários"],
] as const;

export function ContatoForm({
  aoAbrirPolitica,
  mensagemInicial = "",
  modo = "proposta",
  servico,
  unidade,
}: {
  aoAbrirPolitica: () => void;
  /** Texto já preenchido em "Como podemos ajudar?" (vem do serviço ou da campanha escolhida). */
  mensagemInicial?: string;
  modo?: "proposta" | "franquia";
  /** Serviço da página de origem: já vem marcado na primeira etapa. */
  servico?: string;
  /** Unidade escolhida: já vem marcada, com a cidade preenchida (a pessoa pode trocar). */
  unidade?: CidadeId;
}) {
  const franquia = modo === "franquia";
  const validarContato = useCallback((v: ContatoCampos, envio: boolean) => validarContatoSite(v, envio, franquia), [franquia]);
  const cidadeInicial = cidadePorId(unidade);
  const interesseInicial = servico ? INTERESSE_DO_SERVICO[servico] : undefined;
  const criarLead = useServerFn(criarLeadSite);
  const envioLead = useMutation({ mutationFn: criarLead });
  const {
    valores: v,
    erros,
    definir,
    aoSair,
    aoFocar,
    validarEnvio,
    reiniciar,
  } = useCampos<ContatoCampos>(
    {
      ...VAZIO,
      mensagem: mensagemInicial,
      interesses: interesseInicial ? [interesseInicial] : [],
      ...(cidadeInicial ? { unidade: cidadeInicial.id, uf: cidadeInicial.uf, cidade: cidadeInicial.nome } : {}),
    },
    validarContato, ORDEM, useCallback(idDe, []));
  const [etapa, setEtapa] = useState(0);
  const tituloRef = useRef<HTMLParagraphElement>(null);
  const [hp, setHp] = useState("");
  const [enviando, setEnviando] = useState(false);
  const enviandoRef = useRef(false);
  const [erroEnvio, setErroEnvio] = useState<string | null>(null);
  const [enviado, setEnviado] = useState<ContatoCampos | null>(null);
  const sucessoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (enviado) sucessoRef.current?.focus();
  }, [enviado]);

  const irPara = (n: number) => {
    flushSync(() => setEtapa(n));
    tituloRef.current?.focus();
  };

  /** Confere só os campos da etapa; com erro, mostra a mensagem e leva o foco ao primeiro. */
  const avancar = () => {
    const { campos } = ETAPAS[etapa]!;
    const problemas = validarContato(v, false);
    const primeiro = campos.find((k) => problemas[k]);
    if (!primeiro) return irPara(etapa + 1);
    document.getElementById(idDe(primeiro))?.focus();
    // Depois do foco: focar um campo limpa a mensagem dele
    campos.forEach(aoSair);
  };

  const enviar = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (enviandoRef.current) return;
    setErroEnvio(null);
    // Enter em uma etapa do meio avança em vez de enviar
    if (!franquia && etapa < ETAPAS.length - 1) return avancar();
    if (!validarEnvio()) return;
    enviandoRef.current = true;
    setEnviando(true);
    try {
      const r = await envioLead.mutateAsync({
        data: montarLead(
          {
            ...v,
            funcionarios: faixaDoPorteDetalhado(v.porte) ?? "",
            mensagem: mensagemComUnidade(v.mensagem, cidadePorId(v.unidade)?.nome ?? ""),
          },
          "site_contato",
          {
            pagina: window.location.pathname + window.location.search,
            porte_detalhado: v.porte,
            website: hp,
          },
        ),
      });
      if (r.ok) {
        registrar(franquia ? "interesse_franquia" : "proposta_enviada", {
          unidade: v.unidade || "nao_informada",
          servico: v.interesses.join(",") || "nao_informado",
          porte: v.porte || "nao_informado",
        });
        toast.success("Mensagem enviada! Obrigado pelo contato.", {
          description: "Nossa equipe vai responder pelo canal que você informou.",
        });
        setEnviado(v);
      } else {
        setErroEnvio(r.erro);
      }
    } catch {
      setErroEnvio(
        "Não conseguimos enviar sua mensagem agora. Confira sua conexão e tente de novo, ou fale com uma de nossas unidades pelo WhatsApp.",
      );
    } finally {
      enviandoRef.current = false;
      setEnviando(false);
    }
  };

  if (enviado) {
    return (
      <div className="contact-form contact-form-done">
        <div className="sf-success" ref={sucessoRef} tabIndex={-1} role="status">
          <CheckCircle2 aria-hidden="true" />
          <div>
            <strong>Mensagem enviada. Obrigado pelo contato!</strong>
            <p>Nossa equipe vai responder pelo canal que você informou.</p>
          </div>
        </div>
        <button
          type="button"
          className="sf-skip"
          onClick={() => {
            reiniciar(VAZIO);
            setEtapa(0);
            setEnviado(null);
          }}
        >
          Enviar outra mensagem
        </button>
      </div>
    );
  }

  const nErros = Object.keys(erros).length;
  const [antes, link, depois] = partesDoTermo(CONTATO_TERMO);

  return (
    <form
      className="contact-form sf-form"
      noValidate
      onSubmit={enviar}
      aria-label={franquia ? "Formulário de interesse em franquia" : "Formulário de contato"}
    >
      <Honeypot valor={hp} aoMudar={setHp} />
      {!franquia && (
        <div className="sf-progresso">
          <p ref={tituloRef} tabIndex={-1}>
            <small>
              Etapa {etapa + 1} de {ETAPAS.length}
            </small>
            {ETAPAS[etapa]!.titulo}
          </p>
          <progress value={etapa + 1} max={ETAPAS.length} aria-hidden="true" />
        </div>
      )}
      {!franquia && (
        <>
          <div className="sf-etapa" hidden={etapa !== 0}>
            <fieldset className="sf-fieldset sf-chips">
              <legend className="sr-only">O que a sua empresa precisa?</legend>
              {INTERESSES.map((it, n) => (
                <label key={it.value} className="sf-chip">
                  <input
                    type="checkbox"
                    {...(n === 0 ? { id: idDe("interesses") } : {})}
                    checked={v.interesses.includes(it.value)}
                    onChange={(e) =>
                      definir(
                        "interesses",
                        e.target.checked ? [...v.interesses, it.value] : v.interesses.filter((x) => x !== it.value),
                      )
                    }
                  />
                  <span>{it.label}</span>
                </label>
              ))}
            </fieldset>
            <p className="sf-hint">Marque quantos quiser. Se não souber, siga em frente: nós ajudamos.</p>
          </div>
          <div className="sf-etapa" hidden={etapa !== 1}>
            <Campo id={idDe("porte")} rotulo="Quantos funcionários a empresa tem?" erro={erros.porte}>
              <select
                id={idDe("porte")}
                name="employees"
                required
                value={v.porte}
                className={v.porte ? "" : "is-placeholder"}
                onChange={(e) => definir("porte", e.target.value)}
                onBlur={() => aoSair("porte")}
                onFocus={() => aoFocar("porte")}
                {...idsDoCampo(idDe("porte"), erros.porte)}
              >
                <option value="" disabled>
                  Selecione o porte da equipe
                </option>
                {PORTES.map(([valor, rotulo]) => (
                  <option key={valor} value={valor}>
                    {rotulo}
                  </option>
                ))}
              </select>
            </Campo>
            <CaixaMarcacao
              id={idDe("multiunidade")}
              marcado={v.multiunidade}
              aoMudar={(x) => definir("multiunidade", x)}
            >
              Minha empresa tem mais de uma unidade
            </CaixaMarcacao>
            {v.multiunidade && (
              <Campo id={idDe("outras_unidades")} rotulo="Quais cidades?" opcional erro={erros.outras_unidades}>
                <input
                  id={idDe("outras_unidades")}
                  placeholder="Ex.: Campinas/SP, Uberlândia/MG"
                  value={v.outras_unidades}
                  maxLength={500}
                  onChange={(e) => definir("outras_unidades", e.target.value)}
                  onBlur={() => aoSair("outras_unidades")}
                  onFocus={() => aoFocar("outras_unidades")}
                  {...idsDoCampo(idDe("outras_unidades"), erros.outras_unidades)}
                />
              </Campo>
            )}
          </div>
          <div className="sf-etapa" hidden={etapa !== 2}>
            <CidadeUf
              idPrefixo="contato-"
              uf={v.uf}
              cidade={v.cidade}
              erroUf={erros.uf}
              erroCidade={erros.cidade}
              aoMudarUf={(x) => definir("uf", x)}
              aoMudarCidade={(x) => definir("cidade", x)}
              aoSairUf={() => aoSair("uf")}
              aoSairCidade={() => aoSair("cidade")}
              aoFocarUf={() => aoFocar("uf")}
              aoFocarCidade={() => aoFocar("cidade")}
            />
            <Campo id={idDe("unidade")} rotulo="Qual unidade prefere?" opcional>
              <select
                id={idDe("unidade")}
                value={v.unidade}
                onChange={(e) => definir("unidade", e.target.value)}
              >
                <option value="">Indiquem a melhor para mim</option>
                {CIDADES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nome} ({c.uf})
                  </option>
                ))}
              </select>
            </Campo>
          </div>
        </>
      )}
      {/* Contato: última etapa da proposta e, na franquia, o formulário inteiro */}
      <div className="sf-etapa" hidden={!franquia && etapa !== ETAPAS.length - 1}>
      <Campo id={idDe("nome")} rotulo="Seu nome" erro={erros.nome}>
        <input
          id={idDe("nome")}
          name="name"
          autoComplete="name"
          required
          placeholder="Como podemos chamar você?"
          value={v.nome}
          onChange={(e) => definir("nome", e.target.value)}
          onBlur={() => aoSair("nome")}
          onFocus={() => aoFocar("nome")}
          {...idsDoCampo(idDe("nome"), erros.nome)}
        />
      </Campo>
      <Campo id={idDe("empresa")} rotulo={franquia ? "Empresa atual" : "Empresa"} opcional erro={erros.empresa}>
        <input
          id={idDe("empresa")}
          name="company"
          autoComplete="organization"
          placeholder="Nome da sua empresa"
          maxLength={160}
          value={v.empresa}
          onChange={(e) => definir("empresa", e.target.value)}
          onBlur={() => aoSair("empresa")}
          onFocus={() => aoFocar("empresa")}
          {...idsDoCampo(idDe("empresa"), erros.empresa)}
        />
      </Campo>
      {!franquia && <Campo id={idDe("cargo")} rotulo="Seu cargo" opcional erro={erros.cargo}>
        <input
          id={idDe("cargo")}
          autoComplete="organization-title"
          placeholder="Ex.: RH, Compras, Técnico de Segurança"
          value={v.cargo}
          onChange={(e) => definir("cargo", e.target.value)}
          onBlur={() => aoSair("cargo")}
          onFocus={() => aoFocar("cargo")}
          {...idsDoCampo(idDe("cargo"), erros.cargo)}
        />
      </Campo>}
      <div className="sf-row">
        <Campo id={idDe("email")} rotulo="E-mail" erro={erros.email}>
          <input
            id={idDe("email")}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="nome@empresa.com.br"
            value={v.email}
            onChange={(e) => definir("email", e.target.value)}
            onBlur={() => aoSair("email")}
            onFocus={() => aoFocar("email")}
            {...idsDoCampo(idDe("email"), erros.email)}
          />
        </Campo>
        <Campo id={idDe("whatsapp")} rotulo="WhatsApp" erro={erros.whatsapp}>
          <input
            id={idDe("whatsapp")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            placeholder="(00) 00000-0000"
            value={v.whatsapp}
            onChange={(e) => definir("whatsapp", mascararWhatsapp(e.target.value))}
            onBlur={() => aoSair("whatsapp")}
            onFocus={() => aoFocar("whatsapp")}
            {...idsDoCampo(idDe("whatsapp"), erros.whatsapp)}
          />
        </Campo>
      </div>
      <p className="sf-hint sf-hint-group">
        Preencha e-mail ou WhatsApp (pelo menos um) para receber a resposta.
      </p>
      {franquia && (
        <>
          <p className="sf-hint">Informe o estado e a cidade onde deseja atuar.</p>
          <CidadeUf
            idPrefixo="contato-"
            uf={v.uf}
            cidade={v.cidade}
            erroUf={erros.uf}
            erroCidade={erros.cidade}
            aoMudarUf={(x) => definir("uf", x)}
            aoMudarCidade={(x) => definir("cidade", x)}
            aoSairUf={() => aoSair("uf")}
            aoSairCidade={() => aoSair("cidade")}
            aoFocarUf={() => aoFocar("uf")}
            aoFocarCidade={() => aoFocar("cidade")}
          />
        </>
      )}
      <Campo id={idDe("mensagem")} rotulo="Como podemos ajudar?" opcional erro={erros.mensagem}>
        <textarea
          id={idDe("mensagem")}
          name="message"
          rows={4}
          maxLength={2900}
          placeholder="Conte brevemente o que sua empresa precisa"
          value={v.mensagem}
          onChange={(e) => definir("mensagem", e.target.value)}
          onBlur={() => aoSair("mensagem")}
          onFocus={() => aoFocar("mensagem")}
          {...idsDoCampo(idDe("mensagem"), erros.mensagem)}
        />
      </Campo>
      <CaixaMarcacao
        id={idDe("consentimento_contato")}
        marcado={v.consentimento_contato}
        aoMudar={(x) => definir("consentimento_contato", x)}
        erro={erros.consentimento_contato}
      >
        {antes}
        <LinkPolitica aoAbrir={aoAbrirPolitica}>{link}</LinkPolitica>
        {depois}
      </CaixaMarcacao>
      </div>
      <p className="sf-live" aria-live="polite">
        {nErros > 0
          ? `Revise ${nErros === 1 ? "o campo destacado" : `os ${nErros} campos destacados`}.`
          : ""}
      </p>
      {erroEnvio && (
        <p className="sf-alert" role="alert">
          {erroEnvio}
        </p>
      )}
      <div className="sf-acoes">
        {!franquia && etapa > 0 && (
          <button type="button" className="sf-voltar" onClick={() => irPara(etapa - 1)}>
            <ArrowLeft size={18} aria-hidden="true" /> Voltar
          </button>
        )}
        {!franquia && etapa < ETAPAS.length - 1 ? (
          <Button key="avancar" className="button form-button" type="submit">
            Continuar <ArrowRight size={18} aria-hidden="true" />
          </Button>
        ) : (
          // O botão nunca fica desabilitado: o clique duplo é barrado por enviandoRef
          <Button key="enviar" className="button form-button" type="submit" aria-disabled={enviando || undefined}>
            {enviando ? "Enviando…" : franquia ? "Enviar interesse em franquia" : "Pedir a proposta"}{" "}
            <Mail size={18} aria-hidden="true" />
          </Button>
        )}
      </div>
      {(franquia || etapa === ETAPAS.length - 1) && <p>Ao enviar sua mensagem nossa equipe entrará em contato</p>}
    </form>
  );
}
