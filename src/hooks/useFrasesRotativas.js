import { useEffect, useState } from "react";

/*
  Digita uma frase, espera, apaga e digita a próxima, em loop.
  Devolve { indice, digitados }: qual frase está na tela e quantas letras dela.
  Quem prefere menos movimento (prefers-reduced-motion) vê as frases
  inteiras, trocando sem animação de digitação.
*/
export function useFrasesRotativas(
  tamanhos, // quantidade de letras de cada frase
  { digitarMs = 45, apagarMs = 22, pausaMs = 2200, atrasoMs = 600 } = {},
) {
  const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [estado, setEstado] = useState({
    indice: 0,
    digitados: reduzir ? tamanhos[0] : 0,
    apagando: false,
    iniciado: false,
  });

  useEffect(() => {
    const { indice, digitados, apagando, iniciado } = estado;
    const total = tamanhos[indice];
    let espera;
    let proximo;

    if (reduzir) {
      espera = pausaMs + 1500;
      const i = (indice + 1) % tamanhos.length;
      proximo = { indice: i, digitados: tamanhos[i], apagando: false, iniciado: true };
    } else if (!iniciado) {
      espera = atrasoMs;
      proximo = { ...estado, iniciado: true };
    } else if (!apagando && digitados < total) {
      espera = digitarMs;
      proximo = { ...estado, digitados: digitados + 1 };
    } else if (!apagando) {
      espera = pausaMs; // frase completa: deixa na tela um tempo
      proximo = { ...estado, apagando: true };
    } else if (digitados > 0) {
      espera = apagarMs;
      proximo = { ...estado, digitados: digitados - 1 };
    } else {
      espera = 350; // pausa curta antes da próxima frase
      proximo = { indice: (indice + 1) % tamanhos.length, digitados: 0, apagando: false, iniciado: true };
    }

    const id = setTimeout(() => setEstado(proximo), espera);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [estado]);

  return { indice: estado.indice, digitados: estado.digitados };
}
