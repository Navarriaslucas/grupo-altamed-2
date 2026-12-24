/* =============================================================
 * Fotos da galeria de cada unidade: tudo o que estiver em src/assets/unidades/<cidade>/.
 * Para trocar uma ilustração pela foto real, envie a foto (jpg, png ou webp) com o MESMO nome:
 * 1-recepcao.jpg entra no lugar de 1-recepcao.svg e o aviso "Imagem ilustrativa" some.
 * Para acrescentar um espaço, envie outro arquivo: 5-fachada.jpg, 6-sala-de-treinamento.jpg...
 * ============================================================= */
import type { FotoSite } from "@/components/site/Foto";

const ARQUIVOS = import.meta.glob<string>("../assets/unidades/*/*.{svg,jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
  query: "?no-inline",
});

const LEGENDAS: Record<string, string> = {
  recepcao: "Recepção",
  consultorio: "Consultório",
  "sala-de-exames": "Sala de exames",
  equipe: "Nossa equipe",
};

export type FotoDaGaleria = FotoSite & { legenda: string; ilustrativa: boolean };

export function fotosDaCidade(id: string, nome: string): FotoDaGaleria[] {
  const porNome = new Map<string, FotoDaGaleria>();
  for (const [caminho, src] of Object.entries(ARQUIVOS)) {
    const achado = /unidades\/([^/]+)\/([^/]+)\.(\w+)$/.exec(caminho);
    if (!achado || achado[1] !== id) continue;
    const [, , arquivo = "", tipo] = achado;
    const ilustrativa = tipo === "svg";
    if (ilustrativa && porNome.has(arquivo)) continue; // a foto real tem preferência
    const chave = arquivo.replace(/^\d+-/, "");
    const legenda =
      LEGENDAS[chave] ?? chave.replace(/-/g, " ").replace(/^./, (l) => l.toUpperCase());
    porNome.set(arquivo, {
      src,
      w: 1200,
      h: 800,
      legenda,
      ilustrativa,
      alt: `${legenda} da unidade de ${nome}`,
    });
  }
  return [...porNome.entries()]
    .sort(([a], [b]) => a.localeCompare(b, "pt-BR", { numeric: true }))
    .map(([, f]) => f);
}
