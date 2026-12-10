/* =============================================================
 * Estado (select com as 27 UFs) + Cidade (combobox com sugestões).
 * A lista de municípios da UF escolhida é carregada sob demanda
 * (um chunk por UF, gerado a partir do IBGE). A busca ignora acentos:
 * "sao jose" encontra "São José dos Campos".
 * ============================================================= */
import { useEffect, useId, useState, type KeyboardEvent } from "react";
import { carregarMunicipios, UFS_BR } from "@/lib/municipios-br";
import { cidadeOficial, filtrarCidades } from "@/lib/site-forms";
import { Campo, idsDoCampo } from "./campos";

export function CidadeUf({
  idPrefixo,
  uf,
  cidade,
  erroUf,
  erroCidade,
  aoMudarUf,
  aoMudarCidade,
  aoSairUf,
  aoSairCidade,
  aoFocarUf,
  aoFocarCidade,
}: {
  idPrefixo: string;
  uf: string;
  cidade: string;
  erroUf?: string | undefined;
  erroCidade?: string | undefined;
  aoMudarUf: (v: string) => void;
  aoMudarCidade: (v: string) => void;
  aoSairUf: () => void;
  aoSairCidade: () => void;
  aoFocarUf: () => void;
  aoFocarCidade: () => void;
}) {
  const idUf = `${idPrefixo}uf`;
  const idCidade = `${idPrefixo}cidade`;
  const listaId = useId();
  const [municipios, setMunicipios] = useState<string[]>([]);
  const [aberto, setAberto] = useState(false);
  const [ativo, setAtivo] = useState(-1);

  useEffect(() => {
    let vivo = true;
    setMunicipios([]);
    if (uf) carregarMunicipios(uf).then((l) => vivo && setMunicipios(l));
    return () => {
      vivo = false;
    };
  }, [uf]);

  const sugestoes = aberto ? filtrarCidades(municipios, cidade) : [];
  const exato = sugestoes.length === 1 && sugestoes[0] === cidade;
  const mostrar = sugestoes.length > 0 && !exato;

  const escolher = (nome: string) => {
    aoMudarCidade(nome);
    setAberto(false);
    setAtivo(-1);
  };

  const teclado = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setAberto(true);
      setAtivo((a) => Math.min(a + 1, sugestoes.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setAtivo((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter" && mostrar && ativo >= 0) {
      e.preventDefault();
      escolher(sugestoes[ativo]!);
    } else if (e.key === "Escape" && mostrar) {
      e.preventDefault();
      setAberto(false);
    }
  };

  return (
    <div className="sf-row sf-row-uf">
      <Campo id={idUf} rotulo="Estado" erro={erroUf}>
        <select
          id={idUf}
          name="uf"
          value={uf}
          autoComplete="address-level1"
          onChange={(e) => {
            aoMudarUf(e.target.value);
            if (cidade) aoMudarCidade("");
          }}
          onBlur={aoSairUf}
          onFocus={aoFocarUf}
          className={uf ? "" : "is-placeholder"}
          {...idsDoCampo(idUf, erroUf)}
        >
          <option value="">UF</option>
          {UFS_BR.map((u) => (
            <option key={u.sigla} value={u.sigla}>
              {u.sigla} — {u.nome}
            </option>
          ))}
        </select>
      </Campo>
      <Campo
        id={idCidade}
        rotulo="Cidade"
        erro={erroCidade}
        dica={uf ? undefined : "Escolha o estado para ver as sugestões."}
        className="sf-combo"
      >
        <input
          id={idCidade}
          name="cidade"
          autoComplete="address-level2"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={mostrar}
          aria-controls={listaId}
          aria-activedescendant={mostrar && ativo >= 0 ? `${listaId}-${ativo}` : undefined}
          value={cidade}
          placeholder={uf ? "Comece a digitar" : "Cidade"}
          onChange={(e) => {
            aoMudarCidade(e.target.value);
            setAberto(true);
            setAtivo(-1);
          }}
          onKeyDown={teclado}
          onFocus={aoFocarCidade}
          onBlur={() => {
            // Corrige para o nome oficial ("sao paulo" -> "São Paulo").
            const oficial = cidadeOficial(municipios, cidade);
            if (oficial && oficial !== cidade) aoMudarCidade(oficial);
            setAberto(false);
            aoSairCidade();
          }}
          {...idsDoCampo(idCidade, erroCidade, uf ? undefined : "dica")}
        />
        <ul
          id={listaId}
          role="listbox"
          aria-label="Sugestões de cidade"
          className="sf-options"
          hidden={!mostrar}
        >
          {mostrar &&
            sugestoes.map((nome, i) => (
              <li
                key={nome}
                id={`${listaId}-${i}`}
                role="option"
                aria-selected={i === ativo}
                className={i === ativo ? "is-active" : ""}
                // mousedown em vez de click: escolhe antes do blur do campo.
                onMouseDown={(e) => {
                  e.preventDefault();
                  escolher(nome);
                }}
              >
                {nome}
              </li>
            ))}
        </ul>
      </Campo>
    </div>
  );
}
