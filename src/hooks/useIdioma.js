import { useContext } from "react";
import { ContextoIdioma } from "../idioma/ContextoIdioma";

// Idioma atual, textos (t) e a função para alternar PT/EN
export function useIdioma() {
  return useContext(ContextoIdioma);
}
