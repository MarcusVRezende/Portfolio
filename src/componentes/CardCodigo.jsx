import { useEffect, useState } from "react";
import "../styles/card-codigo.css";

/*
  Card de código estilizado
  -------------------------
  Simula um editor mostrando um objeto JavaScript sobre o Marcus.
  O código é "digitado" uma vez quando a página abre. Quem prefere menos
  movimento (prefers-reduced-motion) vê o código completo direto.

  Para mudar o conteúdo, edite a lista LINHAS abaixo. Cada linha é uma
  lista de pedaços [tipo, texto]; o tipo define a cor (veja card-codigo.css).
*/
const LINHAS = [
  [["kw", "const "], ["var", "marcus"], ["op", " = {"]],
  [["prop", "  cargo"], ["op", ": "], ["str", '"Dev Full Stack"'], ["op", ","]],
  [["prop", "  formacao"], ["op", ": "], ["str", '"Engenharia de Software"'], ["op", ","]],
  [["prop", "  stack"], ["op", ": ["]],
  [["str", '    "React"'], ["op", ", "], ["str", '"JavaScript"'], ["op", ","]],
  [["str", '    "Java"'], ["op", ", "], ["str", '"Python"'], ["op", ", "], ["str", '"Docker"'], ["op", ","]],
  [["op", "  ],"]],
  [["prop", "  foco"], ["op", ": "], ["str", '"do zero ao deploy"'], ["op", ","]],
  [["prop", "  disponivel"], ["op", ": "], ["kw", "true"], ["op", ","]],
  [["op", "};"]],
];

const TOTAL = LINHAS.reduce(
  (soma, linha) => soma + linha.reduce((s, [, t]) => s + t.length, 0) + 1,
  0,
);

const VELOCIDADE_MS = 14; // tempo por caractere (menor = mais rápido)
const ATRASO_INICIAL_MS = 500;

// Monta só a parte já "digitada" de cada linha e acha onde fica o cursor
function montarLinhas(digitados) {
  let restante = digitados;
  let linhaCursor = -1;
  const linhasVisiveis = LINHAS.map((linha, i) => {
    const pedacos = [];
    for (const [tipo, texto] of linha) {
      if (restante <= 0) break;
      pedacos.push([tipo, texto.slice(0, restante)]);
      restante -= texto.length;
    }
    // Se ainda não chegou na quebra desta linha, o cursor está aqui
    if (linhaCursor === -1 && restante <= 0) linhaCursor = i;
    restante -= 1; // quebra de linha
    return pedacos;
  });
  if (linhaCursor === -1) linhaCursor = LINHAS.length - 1;
  return { linhasVisiveis, linhaCursor };
}

function CardCodigo() {
  const [digitados, setDigitados] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? TOTAL : 0,
  );

  useEffect(() => {
    if (digitados >= TOTAL) return;
    // Calcula pelo tempo passado (não por timeout a cada letra), assim a
    // velocidade é a mesma em qualquer computador
    const inicio = performance.now() + ATRASO_INICIAL_MS;
    const id = setInterval(() => {
      const n = Math.floor((performance.now() - inicio) / VELOCIDADE_MS);
      if (n <= 0) return;
      setDigitados(Math.min(TOTAL, n));
      if (n >= TOTAL) clearInterval(id);
    }, 30);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const { linhasVisiveis, linhaCursor } = montarLinhas(digitados);

  return (
    <div className="card-codigo" aria-label="Resumo sobre Marcus em formato de código">
      <div className="card-codigo-barra">
        <span className="bolinha vermelha" />
        <span className="bolinha amarela" />
        <span className="bolinha verde" />
        <span className="card-codigo-arquivo">marcus.js</span>
      </div>

      <pre className="card-codigo-corpo">
        {/* Versão invisível com o código completo: reserva o tamanho do card
            para ele não "pular" enquanto digita */}
        <code className="card-codigo-fantasma" aria-hidden="true">
          {LINHAS.map((linha, i) => (
            <span className="linha" key={i}>
              <span className="numero">{i + 1}</span>
              {linha.map(([, t]) => t).join("")}
              {"\n"}
            </span>
          ))}
        </code>
        <code className="card-codigo-texto">
          {linhasVisiveis.map((pedacos, i) => (
            <span className="linha" key={i}>
              <span className="numero">{i + 1}</span>
              {pedacos.map(([tipo, texto], j) => (
                <span className={`tk-${tipo}`} key={j}>
                  {texto}
                </span>
              ))}
              {i === linhaCursor && <span className="cursor" />}
              {"\n"}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}

export default CardCodigo;
