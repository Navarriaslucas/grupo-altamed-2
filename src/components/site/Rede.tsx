/* Rede credenciada: consulta por cidade e o bloco das páginas de unidade.
 * Nunca liste nomes de clínicas aqui: a equipe confirma a opção de cada cidade. */
import { useId, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, MessageCircle, Truck } from "lucide-react";
import { whatsappDaCidade, type Cidade } from "@/lib/cidades";
import { linkWhatsapp } from "@/lib/site-conteudo";
import { desenho, Foto } from "./Foto";

/** Campo de cidade que abre o WhatsApp com a pergunta pronta. */
export function ConsultaCidade({ cidade }: { cidade?: Cidade }) {
  const id = useId();
  const [local, setLocal] = useState("");
  const [falta, setFalta] = useState(false);
  return (
    <form
      className="consulta-cidade"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const onde = local.trim();
        setFalta(!onde);
        if (!onde) return document.getElementById(id)?.focus();
        const pergunta = `Quero saber sobre a rede credenciada em ${onde}.`;
        window.open(
          cidade
            ? whatsappDaCidade(cidade, pergunta)
            : linkWhatsapp(`Olá, vim pelo site do Grupo Altamed. ${pergunta}`),
          "_blank",
          "noopener",
        );
      }}
    >
      <label htmlFor={id}>Em qual cidade está a sua equipe?</label>
      <div>
        <input
          id={id}
          value={local}
          onChange={(e) => {
            setLocal(e.target.value);
            setFalta(false);
          }}
          placeholder="Ex.: Curitiba, PR"
          autoComplete="off"
          maxLength={80}
          aria-invalid={falta}
          aria-describedby={falta ? `${id}-erro` : undefined}
        />
        <button type="submit" className="button">
          <MessageCircle size={18} aria-hidden="true" /> Consultar no WhatsApp
        </button>
      </div>
      {falta && (
        <p id={`${id}-erro`} role="alert">
          Escreva a cidade para continuar.
        </p>
      )}
    </form>
  );
}

/** Na página da unidade: quem está fora da cidade. */
export function RedeNaCidade({ cidade: c }: { cidade: Cidade }) {
  return (
    <section className="tela section-reveal" aria-labelledby="cidade-rede">
      <div className="container rede-grade">
        <Foto
          foto={desenho("credenciada", "Trabalhador chegando a uma clínica credenciada")}
          className="foto-marca"
        />
        <div>
          <h2 id="cidade-rede">Equipe fora de {c.nome}? Use a rede credenciada.</h2>
          <p className="tela-texto">
            Temos clínicas parceiras em todos os estados. Você fala com a unidade de {c.nome} e nós
            indicamos onde cada pessoa pode ser atendida.
          </p>
          <ul className="chips-cidades" aria-label={`Cidades perto de ${c.nome}`}>
            {c.proximas.map((p) => (
              <li key={p}>
                <a
                  href={whatsappDaCidade(
                    c,
                    `Minha equipe está em ${p}. Onde ela pode ser atendida?`,
                  )}
                  data-unidade={c.id}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MapPin size={15} aria-hidden="true" /> {p}
                </a>
              </li>
            ))}
          </ul>
          <ConsultaCidade cidade={c} />
          <p className="rede-nota">
            <Truck size={18} aria-hidden="true" /> Prefere não deslocar ninguém? Também levamos
            exames e treinamentos até a sua empresa.
          </p>
          <Link className="text-link" to="/rede-credenciada">
            Como funciona a rede credenciada <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
