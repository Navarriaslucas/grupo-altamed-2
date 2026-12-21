/* =============================================================
 * Calendário SST 2027 interativo: campanhas do ano, grade do mês com
 * feriados e datas de saúde e segurança, filtros e próximas datas.
 * O mês e o filtro vêm da URL (página /calendario-sst), então o link
 * de um mês pode ser compartilhado. Dados: src/lib/calendario-sst-2027.ts.
 * ============================================================= */
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, ChevronLeft, ChevronRight, Download, Lightbulb } from "lucide-react";
import pdf from "../assets/calendario-sst-2027.pdf.asset.json";
import {
  ANO_CALENDARIO,
  campanhaDoMes,
  campanhas,
  datasDoMes,
  diaDaSemana,
  DIAS_SEMANA,
  diasNoMes,
  hojeEmBrasilia,
  MESES,
  primeiroDiaDaSemana,
  proximasDatas,
  ROTULO_TIPO,
  type DataCalendario,
  type FiltroCalendario,
} from "@/lib/calendario-sst-2027";

const SEMANA_EXTENSO = [
  "Domingo",
  "Segunda-feira",
  "Terça-feira",
  "Quarta-feira",
  "Quinta-feira",
  "Sexta-feira",
  "Sábado",
] as const;

const FILTROS_UI: { id: FiltroCalendario; rotulo: string }[] = [
  { id: "todos", rotulo: "Tudo" },
  { id: "campanhas", rotulo: "Só campanhas" },
  { id: "sst", rotulo: "Datas de SST" },
  { id: "feriados", rotulo: "Feriados" },
];

/** Faixa colorida da campanha (uma ou duas cores). */
const faixa = (cores: readonly string[]): CSSProperties => ({
  background: cores.length > 1 ? `linear-gradient(90deg, ${cores[0]} 50%, ${cores[1]} 50%)` : (cores[0] ?? "transparent"),
});

const dataPorExtenso = (mes: number, dia: number) =>
  `${SEMANA_EXTENSO[diaDaSemana(mes, dia)]}, ${dia} de ${MESES[mes - 1]!.toLowerCase()} de ${ANO_CALENDARIO}`;

export function CalendarioSst({
  mes,
  filtro,
  aoMudar,
}: {
  mes: number;
  filtro: FiltroCalendario;
  aoMudar: (novo: { mes?: number; filtro?: FiltroCalendario }) => void;
}) {
  const hoje = hojeEmBrasilia();
  const [dia, setDia] = useState<number | null>(null);
  const [sentido, setSentido] = useState<"avanca" | "volta">("avanca");
  const mesAnterior = useRef(mes);

  // Trocar de mês (pelos botões, pelas campanhas ou pelo "voltar" do navegador) limpa o dia escolhido
  useEffect(() => {
    if (mesAnterior.current === mes) return;
    setSentido(mes > mesAnterior.current ? "avanca" : "volta");
    mesAnterior.current = mes;
  }, [mes]);

  const irPara = (novoMes: number, novoDia: number | null = null) => {
    setSentido(novoMes >= mes ? "avanca" : "volta");
    setDia(novoDia);
    if (novoMes !== mes) aoMudar({ mes: novoMes });
  };

  const campanha = campanhaDoMes(mes);
  const doMes = datasDoMes(mes, filtro);
  const porDia = new Map<number, DataCalendario[]>();
  for (const x of doMes) porDia.set(x.dia, [...(porDia.get(x.dia) ?? []), x]);
  const vazios = primeiroDiaDaSemana(mes);
  const total = diasNoMes(mes);
  const escolhidas = dia ? (porDia.get(dia) ?? []) : [];
  const ehHoje = (d: number) => hoje.ano === ANO_CALENDARIO && hoje.mes === mes && hoje.dia === d;
  const proximas = proximasDatas(hoje, 4, filtro === "campanhas" ? "todos" : filtro);

  return (
    <div className="cal">
      {/* Campanhas do ano: um botão por mês, na cor da campanha */}
      <div className="cal-ano" role="group" aria-label={`Campanhas de ${ANO_CALENDARIO}, escolha um mês`}>
        {campanhas.map((c, i) => (
          <button
            key={c.nome}
            type="button"
            className={`cal-mes-chip${i + 1 === mes ? " is-active" : ""}`}
            aria-pressed={i + 1 === mes}
            onClick={() => irPara(i + 1)}
          >
            <i style={faixa(c.cores)} aria-hidden="true" />
            <small>{MESES[i]!.slice(0, 3)}</small>
            <span>{c.nome.replace(`${MESES[i]} `, "")}</span>
          </button>
        ))}
      </div>

      <div className="cal-barra">
        <div className="cal-filtros" role="group" aria-label="O que mostrar no calendário">
          {FILTROS_UI.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`cal-filtro${f.id === filtro ? " is-active" : ""}`}
              aria-pressed={f.id === filtro}
              onClick={() => {
                setDia(null);
                aoMudar({ filtro: f.id });
              }}
            >
              {f.rotulo}
            </button>
          ))}
        </div>
        <a className="cal-baixar" href={pdf.url} download="calendario-sst-2027-grupo-altamed.pdf">
          <Download size={17} aria-hidden="true" /> Baixar calendário em PDF
        </a>
      </div>

      <div className="cal-corpo">
        <div className="cal-quadro">
          <div className="cal-topo">
            <button
              type="button"
              className="cal-seta"
              onClick={() => irPara(mes - 1)}
              disabled={mes === 1}
              aria-label="Mês anterior"
            >
              <ChevronLeft size={20} />
            </button>
            <h2 className="cal-titulo" aria-live="polite">
              {MESES[mes - 1]} <span>{ANO_CALENDARIO}</span>
            </h2>
            <button
              type="button"
              className="cal-seta"
              onClick={() => irPara(mes + 1)}
              disabled={mes === 12}
              aria-label="Próximo mês"
            >
              <ChevronRight size={20} />
            </button>
            {hoje.ano === ANO_CALENDARIO && (
              <button type="button" className="cal-hoje" onClick={() => irPara(hoje.mes, null)}>
                Hoje
              </button>
            )}
          </div>

          <div className="cal-semana" aria-hidden="true">
            {DIAS_SEMANA.map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>
          <div className={`cal-grade cal-${sentido}`} key={`${mes}-${filtro}`}>
            {Array.from({ length: vazios }, (_, i) => (
              <span key={`v${i}`} className="cal-dia is-vazio" aria-hidden="true" />
            ))}
            {Array.from({ length: total }, (_, i) => {
              const d = i + 1;
              const eventos = porDia.get(d);
              const fimDeSemana = (vazios + i) % 7 === 0 || (vazios + i) % 7 === 6;
              const base = `cal-dia${fimDeSemana ? " is-fds" : ""}${ehHoje(d) ? " is-hoje" : ""}`;
              if (!eventos) {
                return (
                  <span key={d} className={base}>
                    <b>{d}</b>
                  </span>
                );
              }
              const tipo = eventos[0]!.tipo;
              return (
                <button
                  key={d}
                  type="button"
                  className={`${base} tem-data tipo-${tipo}${dia === d ? " is-selecionado" : ""}`}
                  style={{ "--i": i } as CSSProperties}
                  aria-pressed={dia === d}
                  aria-label={`${d} de ${MESES[mes - 1]!.toLowerCase()}: ${eventos
                    .map((e) => `${e.nome} (${ROTULO_TIPO[e.tipo]})`)
                    .join("; ")}`}
                  onClick={() => setDia(dia === d ? null : d)}
                >
                  <b>{d}</b>
                  <em>{eventos[0]!.nome}</em>
                  {eventos.some((e) => e.tipo === "sst") && <i className="cal-ponto" aria-hidden="true" />}
                </button>
              );
            })}
          </div>

          <ul className="cal-legenda" aria-label="Legenda">
            <li>
              <i className="leg-feriado" /> Feriado
            </li>
            <li>
              <i className="leg-facultativo" /> Ponto facultativo
            </li>
            <li>
              <i className="leg-sst" /> Data de saúde e segurança
            </li>
            <li className="cal-legenda-nota">Confira também feriados estaduais e municipais.</li>
          </ul>

          <div className="cal-detalhe" aria-live="polite">
            {dia && escolhidas.length > 0 ? (
              <>
                <p className="cal-detalhe-data">{dataPorExtenso(mes, dia)}</p>
                {escolhidas.map((e) => (
                  <p key={e.nome} className="cal-detalhe-item">
                    <span className={`cal-etiqueta tipo-${e.tipo}`}>{ROTULO_TIPO[e.tipo]}</span>
                    <strong>{e.nome}</strong>
                  </p>
                ))}
              </>
            ) : (
              <p className="cal-detalhe-dica">
                <CalendarDays size={18} aria-hidden="true" />
                {filtro === "campanhas"
                  ? "Mostrando só as campanhas. Escolha “Tudo” para ver também as datas de cada mês."
                  : doMes.length > 0
                    ? "Toque em um dia marcado para ver o que é a data."
                    : "Nenhuma data deste tipo neste mês."}
              </p>
            )}
          </div>
        </div>

        <aside className="cal-lado">
          <article className="cal-campanha" key={mes}>
            <i className="cal-campanha-faixa" style={faixa(campanha.cores)} aria-hidden="true" />
            <p className="cal-rotulo">Campanha do mês</p>
            <h3>{campanha.nome}</h3>
            <p className="cal-campanha-tema">{campanha.tema}</p>
            <div className="cal-acao">
              <p className="cal-rotulo">
                <Lightbulb size={15} aria-hidden="true" /> Ideia de ação
              </p>
              <p>{campanha.acao}</p>
            </div>
            <Link className="button cal-cta" to="/contato" search={{ campanha: campanha.nome }}>
              Quero fazer essa ação na minha empresa <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </article>

          {filtro !== "campanhas" && doMes.length > 0 && (
            <div className="cal-lista">
              <p className="cal-rotulo">Datas de {MESES[mes - 1]!.toLowerCase()}</p>
              <ul>
                {doMes.map((e) => (
                  <li key={`${e.dia}-${e.nome}`}>
                    <button
                      type="button"
                      className={dia === e.dia ? "is-selecionado" : ""}
                      aria-pressed={dia === e.dia}
                      onClick={() => setDia(dia === e.dia ? null : e.dia)}
                    >
                      <b className={`tipo-${e.tipo}`}>{String(e.dia).padStart(2, "0")}</b>
                      <span>{e.nome}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      {proximas.length > 0 && (
        <div className="cal-proximas">
          <h2>Próximas datas</h2>
          <div className="cal-proximas-grade">
            {proximas.map((e) => (
              <button key={`${e.mes}-${e.dia}-${e.nome}`} type="button" onClick={() => irPara(e.mes, e.dia)}>
                <span className="cal-proximas-dia">
                  <b>{String(e.dia).padStart(2, "0")}</b>
                  <small>{MESES[e.mes - 1]!.slice(0, 3)}</small>
                </span>
                <span>
                  <small className={`cal-etiqueta tipo-${e.tipo}`}>{ROTULO_TIPO[e.tipo]}</small>
                  <strong>{e.nome}</strong>
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
