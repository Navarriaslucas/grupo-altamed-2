/**
 * Gera os dados estáticos de UFs e municípios usados nas sugestões de
 * cidade/estado dos formulários do site.
 *
 * Fonte oficial: API de Localidades do IBGE
 *   https://servicodados.ibge.gov.br/api/docs/localidades
 *   - UFs:        GET /api/v1/localidades/estados?orderBy=nome
 *   - Municípios: GET /api/v1/localidades/estados/{UF}/municipios?orderBy=nome
 *
 * Saída:
 *   src/lib/municipios/{UF}.json  -> array de nomes de municípios (um arquivo por UF,
 *                                    carregado sob demanda por import dinâmico)
 *   src/lib/ufs-br.ts             -> lista das 27 UFs (sigla + nome)
 *
 * Uso: node scripts/gerar-municipios.mjs
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const API = "https://servicodados.ibge.gov.br/api/v1/localidades";

async function getJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`IBGE respondeu ${res.status} para ${url}`);
  return res.json();
}

const estados = await getJson(`${API}/estados?orderBy=nome`);
const ufs = estados
  .map((e) => ({ sigla: e.sigla, nome: e.nome }))
  .sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));

const outDir = path.join(root, "src/lib/municipios");
await mkdir(outDir, { recursive: true });

let total = 0;
for (const uf of ufs) {
  const municipios = await getJson(`${API}/estados/${uf.sigla}/municipios?orderBy=nome`);
  const nomes = municipios.map((m) => m.nome).sort((a, b) => a.localeCompare(b, "pt-BR"));
  total += nomes.length;
  await writeFile(path.join(outDir, `${uf.sigla}.json`), JSON.stringify(nomes) + "\n");
}

const ts = `/**
 * Unidades federativas do Brasil — gerado por scripts/gerar-municipios.mjs
 * a partir da API de Localidades do IBGE. Não edite à mão.
 * Os municípios ficam em src/lib/municipios/{UF}.json (um arquivo por UF).
 */
export type Uf = { sigla: string; nome: string };

export const UFS_BR: Uf[] = ${JSON.stringify(ufs, null, 2)};
`;
await writeFile(path.join(root, "src/lib/ufs-br.ts"), ts);

console.log(`OK: ${ufs.length} UFs, ${total} municípios.`);
