/* =============================================================
 * Fotos do site num lugar só. `Foto` mostra a imagem pedida e, se o arquivo
 * não abrir (ponteiro do CDN ainda não publicado), troca pela reserva: a página
 * nunca fica com um buraco.
 * ============================================================= */
import { useCallback, useState } from "react";
import { srcSetCdn } from "@/lib/site-seo";
import equipeMedica from "@/assets/medicina-equipe.webp";
import dupla from "@/assets/saude-e-seguranca.webp";
import campo from "@/assets/treinamento-campo.webp.asset.json";
import sala from "@/assets/treinamento-sala.webp.asset.json";
import esocial from "@/assets/gestao-esocial.webp.asset.json";
import capacete from "@/assets/seguranca-capacete.webp.asset.json";
import colete from "@/assets/protecao-trabalho.webp.asset.json";
import unidade from "@/assets/altamed-unidade-movel-nova.png.asset.json";
import van from "@/assets/altamed-unidade-movel-atual.png.asset.json";
import profissional from "@/assets/profissional-seguranca.png.asset.json";

export type FotoSite = { src: string; w: number; h: number; larguras?: readonly number[]; alt: string };

export const FOTOS = {
  equipe: { src: equipeMedica, w: 1200, h: 680, alt: "Equipe médica conversando com o cliente em volta de uma mesa" },
  dupla: { src: dupla, w: 840, h: 1100, alt: "Médica e técnico de segurança com capacetes verdes dentro de uma fábrica" },
  campo: { src: campo.url, w: 1000, h: 668, larguras: [500, 800, 1000], alt: "Turma com capacetes e cintos em um treinamento prático" },
  sala: { src: sala.url, w: 612, h: 408, larguras: [400, 612], alt: "Instrutora em sala com uma equipe de coletes refletivos" },
  esocial: { src: esocial.url, w: 789, h: 412, larguras: [400, 789], alt: "Notebook aberto com o eSocial na tela" },
  capacete: { src: capacete.url, w: 763, h: 402, larguras: [400, 763], alt: "Profissional segurando um capacete de segurança" },
  colete: { src: colete.url, w: 739, h: 415, larguras: [400, 739], alt: "Profissional de colete refletivo com o capacete na mão" },
  unidade: { src: unidade.url, w: 1376, h: 768, larguras: [600, 900, 1200], alt: "Van do Grupo Altamed em frente a uma das unidades" },
  van: { src: van.url, w: 1425, h: 773, larguras: [500, 800, 1200], alt: "Van verde da unidade móvel do Grupo Altamed" },
  profissional: { src: profissional.url, w: 509, h: 509, alt: "Profissional com capacete e cinto de segurança" },
} as const satisfies Record<string, FotoSite>;

/** Ilustrações da marca (src/assets/ilustra), uma para cada lugar do site. */
const DESENHOS = import.meta.glob<string>("../../assets/ilustra/*.svg", {
  eager: true,
  import: "default",
  query: "?no-inline",
});
export const desenho = (nome: string, alt: string): FotoSite => ({
  src: DESENHOS[`../../assets/ilustra/${nome}.svg`] ?? "",
  w: 1200,
  h: 800,
  alt,
});

export function Foto({
  foto,
  reserva,
  sizes = "(max-width: 900px) 92vw, 50vw",
  prioridade = false,
  decorativa = false,
  className,
}: {
  foto: FotoSite;
  reserva?: FotoSite;
  sizes?: string;
  prioridade?: boolean;
  /** Imagem que só acompanha um texto que já diz tudo */
  decorativa?: boolean;
  className?: string;
}) {
  const [falhou, setFalhou] = useState(false);
  // A imagem do HTML do servidor pode falhar antes de o React assumir a página
  const conferir = useCallback((el: HTMLImageElement | null) => {
    if (el?.complete && el.naturalWidth === 0 && el.currentSrc) setFalhou(true);
  }, []);
  const f = falhou && reserva ? reserva : foto;
  return (
    <img
      key={f.src}
      ref={reserva && !falhou ? conferir : undefined}
      src={f.src}
      {...(f.larguras ? { srcSet: srcSetCdn(f.src, f.larguras), sizes } : {})}
      width={f.w}
      height={f.h}
      alt={decorativa ? "" : f.alt}
      {...(className ? { className } : {})}
      {...(prioridade ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
      decoding="async"
      onError={() => setFalhou(true)}
    />
  );
}
