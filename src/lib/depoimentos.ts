/* Depoimentos de clientes. A seção só aparece no site quando houver pelo menos um item aqui.
 * Só publique texto real, com autorização por escrito do cliente (guarde o e-mail ou documento):
 *   { texto: "…", nome: "…", cargo: "…", empresa: "…", unidade: "campinas", autorizadoEm: "2027-01-15" } */
import type { CidadeId } from "./cidades";

export type Depoimento = {
  texto: string;
  nome: string;
  cargo: string;
  empresa: string;
  unidade?: CidadeId;
  /** Data da autorização do cliente (AAAA-MM-DD) */
  autorizadoEm: string;
};

export const depoimentos: readonly Depoimento[] = [];
