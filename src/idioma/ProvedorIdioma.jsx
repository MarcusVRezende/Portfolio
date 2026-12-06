import { useCallback, useEffect, useMemo, useState } from "react";
import { ContextoIdioma } from "./ContextoIdioma";
import pt from "./pt";
import en from "./en";

/*
  Idioma do site (PT/EN), sem biblioteca.
  - Os textos ficam em pt.js e en.js.
  - Idioma inicial: escolha salva > idioma do navegador (pt = português,
    qualquer outro = inglês).
  - Ao trocar, atualiza o lang da página, o título e a descrição.
  Nos componentes: const { t, idioma, alternarIdioma } = useIdioma();
*/

const TEXTOS = { pt, en };
const CHAVE = "idioma";

function idiomaInicial() {
  try {
    const salvo = localStorage.getItem(CHAVE);
    if (salvo === "pt" || salvo === "en") return salvo;
  } catch {
    // localStorage bloqueado: segue para o idioma do navegador
  }
  return (navigator.language || "pt").toLowerCase().startsWith("pt") ? "pt" : "en";
}

export function ProvedorIdioma({ children }) {
  const [idioma, setIdioma] = useState(idiomaInicial);
  const t = TEXTOS[idioma];

  useEffect(() => {
    document.documentElement.lang = t.codigo;
    document.title = t.meta.titulo;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", t.meta.descricao);
  }, [t]);

  const alternarIdioma = useCallback(() => {
    setIdioma((atual) => {
      const novo = atual === "pt" ? "en" : "pt";
      try {
        localStorage.setItem(CHAVE, novo);
      } catch {
        // sem localStorage a troca vale só até recarregar
      }
      return novo;
    });
  }, []);

  const valor = useMemo(() => ({ idioma, t, alternarIdioma }), [idioma, t, alternarIdioma]);

  return <ContextoIdioma.Provider value={valor}>{children}</ContextoIdioma.Provider>;
}
