/* Telas de explicação das páginas de serviço (textos em src/lib/servico-explica.ts)
 * e a grade de cartões com ícone, usada também nas páginas das unidades. */
import type { CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Building2, CheckCircle2, ShieldCheck, type LucideIcon } from "lucide-react";
import { EXPLICA } from "@/lib/servico-explica";
import type { ServicoId } from "@/lib/site-conteudo";
import { Foto } from "./Foto";

export function CartoesIcone({
  itens,
}: {
  itens: readonly (readonly [LucideIcon, string, string])[];
}) {
  // Linhas completas no computador: 10 cartões em 5 colunas, 9 em 3, 8 em 4...
  const colunas = itens.length % 4 === 0 ? 4 : itens.length % 5 === 0 ? 5 : 3;
  return (
    <ul className="cartoes-icone" style={{ "--colunas": colunas } as CSSProperties}>
      {itens.map(([Icone, nome, texto], n) => (
        <li key={nome} className="reveal-item" style={{ "--i": n % 4 } as CSSProperties}>
          <span className="icone-turquesa">
            <Icone size={24} aria-hidden="true" />
          </span>
          <h3>{nome}</h3>
          <p>{texto}</p>
        </li>
      ))}
    </ul>
  );
}

export function CartoesServico({ id }: { id: ServicoId }) {
  const { cartoes } = EXPLICA[id];
  return (
    <section className="tela tela-suave section-reveal" aria-labelledby="cartoes-titulo">
      <div className="container">
        <div className="tela-topo">
          <h2 id="cartoes-titulo">{cartoes.titulo}</h2>
          {id === "medicina" && (
            <Link className="text-link" to="/unidades">
              Ver por unidade <ArrowRight size={16} aria-hidden="true" />
            </Link>
          )}
        </div>
        <p className="tela-texto">{cartoes.texto}</p>
        <CartoesIcone itens={cartoes.itens} />
      </div>
    </section>
  );
}

export function PartesServico({ id }: { id: ServicoId }) {
  const { partes } = EXPLICA[id];
  return (
    <section className="tela section-reveal" aria-labelledby="partes-titulo">
      <div className="container partes-grade">
        <div>
          <h2 id="partes-titulo">Quem faz o quê.</h2>
          <div className="partes-colunas">
            <div>
              <h3>
                <Building2 size={22} aria-hidden="true" /> Sua empresa envia
              </h3>
              <ul>
                {partes.empresa.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="partes-altamed">
              <h3>
                <ShieldCheck size={22} aria-hidden="true" /> A Altamed cuida
              </h3>
              <ul>
                {partes.altamed.map((t) => (
                  <li key={t}>
                    <CheckCircle2 size={18} aria-hidden="true" /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <Foto foto={partes.foto} className="foto-marca" />
      </div>
    </section>
  );
}
