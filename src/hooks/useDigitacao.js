import { useEffect, useState } from "react";

/*
  Efeito de "digitação": devolve quantos caracteres já foram digitados.
  - total: quantidade de caracteres do texto
  - velocidadeMs: tempo por caractere (menor = mais rápido)
  - atrasoMs: espera antes de começar
  Quem prefere menos movimento (prefers-reduced-motion) vê o texto completo.
*/
export function useDigitacao(total, velocidadeMs, atrasoMs = 0) {
  const [digitados, setDigitados] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? total : 0,
  );

  useEffect(() => {
    if (digitados >= total) return;
    // Calcula pelo tempo passado (não por timeout a cada letra), assim a
    // velocidade é a mesma em qualquer computador
    const inicio = performance.now() + atrasoMs;
    const id = setInterval(() => {
      const n = Math.floor((performance.now() - inicio) / velocidadeMs);
      if (n <= 0) return;
      setDigitados(Math.min(total, n));
      if (n >= total) clearInterval(id);
    }, 30);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return digitados;
}
