/**
 * Municípios brasileiros por UF, carregados sob demanda.
 * Dados gerados por scripts/gerar-municipios.mjs (API de Localidades do IBGE).
 * Cada UF vira um chunk separado no build: a página inicial não carrega nada
 * até o visitante escolher um estado.
 */
export { UFS_BR, type Uf } from "./ufs-br";

const loaders = import.meta.glob<string[]>("./municipios/*.json", { import: "default" });
const cache = new Map<string, Promise<string[]>>();

export function carregarMunicipios(uf: string): Promise<string[]> {
  const loader = loaders[`./municipios/${uf}.json`];
  if (!loader) return Promise.resolve([]);
  let p = cache.get(uf);
  if (!p) {
    p = loader().catch(() => {
      cache.delete(uf);
      return [];
    });
    cache.set(uf, p);
  }
  return p;
}
