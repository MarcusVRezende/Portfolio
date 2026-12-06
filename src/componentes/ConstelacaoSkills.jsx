import { useEffect, useMemo, useRef, useState } from "react";
import { TECNOLOGIAS, NOMES_CATEGORIA } from "../dados/tecnologias";
import "../styles/constelacao.css";

/*
  Constelação das skills
  ----------------------
  Cada tecnologia é uma estrela maior, ligada às da mesma categoria
  (front-end, back-end, ferramentas). As estrelas flutuam, são puxadas de
  leve na direção do mouse e, ao passar por cima de uma ela acende junto com as ligações.
  Os dados vêm de src/dados/tecnologias.js.
*/

const TAMANHO = 500; // área de desenho (viewBox)
const CENTROS = {
  front: { x: 140, y: 150 },
  back: { x: 390, y: 175 },
  ferramentas: { x: 265, y: 385 },
};
// Ligações extras entre categorias (por nome)
const PONTES = [
  ["React", "JavaScript"],
  ["JavaScript", "Java"],
  ["Python", "Docker"],
  ["Git", "GitHub"],
  ["Figma", "CSS"],
];

function montarGrafo() {
  const nos = [];
  const porCategoria = {};
  TECNOLOGIAS.forEach((t) => (porCategoria[t.categoria] ??= []).push(t));

  Object.entries(porCategoria).forEach(([cat, lista]) => {
    const c = CENTROS[cat];
    const raio = 50 + lista.length * 7;
    lista.forEach((t, i) => {
      const ang = (i / lista.length) * Math.PI * 2 + (cat === "back" ? 0.6 : 0);
      nos.push({
        ...t,
        bx: c.x + Math.cos(ang) * raio,
        by: c.y + Math.sin(ang) * raio * 0.8,
        fase: Math.random() * Math.PI * 2,
      });
    });
  });

  const indice = Object.fromEntries(nos.map((n, i) => [n.nome, i]));
  const ligacoes = [];
  Object.values(porCategoria).forEach((lista) => {
    // Liga em anel dentro da categoria
    lista.forEach((t, i) => {
      const prox = lista[(i + 1) % lista.length];
      if (lista.length > 2 || i === 0)
        ligacoes.push([indice[t.nome], indice[prox.nome]]);
    });
  });
  PONTES.forEach(([a, b]) => {
    if (a in indice && b in indice) ligacoes.push([indice[a], indice[b]]);
  });
  return { nos, ligacoes };
}

function ConstelacaoSkills() {
  const { nos, ligacoes } = useMemo(() => montarGrafo(), []);
  const svgRef = useRef(null);
  const nosRef = useRef([]);
  const linhasRef = useRef([]);
  const [ativo, setAtivo] = useState(null);

  useEffect(() => {
    const svg = svgRef.current;
    const reduzir = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const mouse = { x: null, y: null };
    const pos = nos.map((n) => ({ x: n.bx, y: n.by }));
    let animacaoId;

    function aoMover(e) {
      const r = svg.getBoundingClientRect();
      mouse.x = ((e.clientX - r.left) / r.width) * TAMANHO;
      mouse.y = ((e.clientY - r.top) / r.height) * TAMANHO;
    }
    function aoSair() {
      mouse.x = mouse.y = null;
    }

    function quadro(t) {
      nos.forEach((n, i) => {
        // Flutua devagar em volta da posição base
        let x = n.bx + (reduzir ? 0 : Math.sin(t / 1400 + n.fase) * 7);
        let y = n.by + (reduzir ? 0 : Math.cos(t / 1700 + n.fase) * 7);
        // É puxada de leve na direção do mouse (fica fácil de pegar)
        if (mouse.x !== null && !reduzir) {
          const dx = mouse.x - x;
          const dy = mouse.y - y;
          const d = Math.hypot(dx, dy);
          if (d < 120 && d > 0.1) {
            const forca = Math.min(d * 0.5, (1 - d / 120) * 18);
            x += (dx / d) * forca;
            y += (dy / d) * forca;
          }
        }
        // Suaviza o movimento
        pos[i].x += (x - pos[i].x) * 0.12;
        pos[i].y += (y - pos[i].y) * 0.12;
        nosRef.current[i]?.setAttribute(
          "transform",
          `translate(${pos[i].x} ${pos[i].y})`,
        );
      });
      ligacoes.forEach(([a, b], i) => {
        const l = linhasRef.current[i];
        if (!l) return;
        l.setAttribute("x1", pos[a].x);
        l.setAttribute("y1", pos[a].y);
        l.setAttribute("x2", pos[b].x);
        l.setAttribute("y2", pos[b].y);
      });
      animacaoId = requestAnimationFrame(quadro);
    }

    svg.addEventListener("pointermove", aoMover);
    svg.addEventListener("pointerleave", aoSair);
    animacaoId = requestAnimationFrame(quadro);
    return () => {
      cancelAnimationFrame(animacaoId);
      svg.removeEventListener("pointermove", aoMover);
      svg.removeEventListener("pointerleave", aoSair);
    };
  }, [nos, ligacoes]);

  const vizinhos = useMemo(() => {
    if (ativo === null) return null;
    const v = new Set([ativo]);
    ligacoes.forEach(([a, b]) => {
      if (a === ativo) v.add(b);
      if (b === ativo) v.add(a);
    });
    return v;
  }, [ativo, ligacoes]);

  return (
    <div className="constelacao-container">
      <svg
        ref={svgRef}
        className={`constelacao ${ativo !== null ? "tem-ativo" : ""}`}
        viewBox={`0 0 ${TAMANHO} ${TAMANHO}`}
        role="img"
        aria-label="Constelação das tecnologias que uso"
      >
        {Object.entries(CENTROS).map(([cat, c]) => (
          <text
            key={cat}
            className="constelacao-categoria"
            x={c.x}
            y={c.y + 4}
            textAnchor="middle"
          >
            {NOMES_CATEGORIA[cat]}
          </text>
        ))}

        {ligacoes.map(([a, b], i) => (
          <line
            key={i}
            ref={(el) => (linhasRef.current[i] = el)}
            className={`constelacao-linha ${ativo !== null && (a === ativo || b === ativo) ? "acesa" : ""}`}
            x1={nos[a].bx}
            y1={nos[a].by}
            x2={nos[b].bx}
            y2={nos[b].by}
          />
        ))}

        {nos.map(({ nome, cor, ...tec }, i) => {
          const IconeTec = tec.Icone;
          return (
            <g
              key={nome}
              ref={(el) => (nosRef.current[i] = el)}
              transform={`translate(${nos[i].bx} ${nos[i].by})`}
              className={`constelacao-no ${vizinhos?.has(i) ? "aceso" : ""} ${ativo === i ? "ativo" : ""}`}
              style={{ "--cor-tec": cor }}
              onPointerEnter={() => setAtivo(i)}
              onPointerLeave={() => setAtivo(null)}
              onClick={() => setAtivo(ativo === i ? null : i)}
            >
              <circle className="constelacao-brilho" r="22" />
              <circle className="constelacao-estrela" r="17" />
              <IconeTec x={-10} y={-10} width={20} height={20} />
              <text className="constelacao-nome" y="34" textAnchor="middle">
                {nome}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="constelacao-dica">
        {ativo !== null
          ? `${nos[ativo].nome} · ${NOMES_CATEGORIA[nos[ativo].categoria]}`
          : "Passe o mouse pelas estrelas"}
      </p>
    </div>
  );
}

export default ConstelacaoSkills;
