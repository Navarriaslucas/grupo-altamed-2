/* Modo claro e escuro. O site abre no claro; a escolha do visitante fica guardada no navegador.
 * As cores do modo escuro estão em src/styles/faixas.css (classe "escuro" no <html>). */
import { useSyncExternalStore } from "react";

const CHAVE = "altamed-tema";
const EVENTO = "altamed-tema-mudou";

/** Roda no <head>, antes de a página aparecer, para não piscar o modo claro em quem escolheu o escuro. */
export const SCRIPT_TEMA = `try{if(localStorage.getItem("${CHAVE}")==="escuro")document.documentElement.classList.add("escuro")}catch(e){}`;

const assinar = (cb: () => void) => {
  window.addEventListener(EVENTO, cb);
  return () => window.removeEventListener(EVENTO, cb);
};

export const useEscuro = () =>
  useSyncExternalStore(
    assinar,
    () => document.documentElement.classList.contains("escuro"),
    () => false,
  );

export function alternarTema() {
  const escuro = document.documentElement.classList.toggle("escuro");
  try {
    window.localStorage.setItem(CHAVE, escuro ? "escuro" : "claro");
  } catch {
    /* sem armazenamento: a escolha vale só até recarregar */
  }
  window.dispatchEvent(new Event(EVENTO));
}
