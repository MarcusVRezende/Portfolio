import { useCallback, useEffect, useState } from "react";

const CHAVE = "tema";

// Tema inicial: escolha salva > preferência do sistema > escuro.
// O index.html aplica o mesmo cálculo antes do React carregar, para não piscar.
function temaInicial() {
  const salvo = localStorage.getItem(CHAVE);
  if (salvo === "light" || salvo === "dark") return salvo;
  return window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

export function useTema() {
  const [tema, setTema] = useState(temaInicial);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", tema);
  }, [tema]);

  const alternarTema = useCallback(() => {
    setTema((atual) => {
      const novo = atual === "dark" ? "light" : "dark";
      localStorage.setItem(CHAVE, novo);
      return novo;
    });
  }, []);

  return { tema, alternarTema };
}
