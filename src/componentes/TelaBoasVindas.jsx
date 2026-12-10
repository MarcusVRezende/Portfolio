import { useCallback, useEffect, useRef, useState } from "react";
import { useIdioma } from "../hooks/useIdioma";
import "../styles/boas-vindas.css";

/*
  Tela de boas-vindas
  -------------------
  Aparece por cima do site ao entrar, uma vez por aba (sessionStorage):
    1. "Bem-vindo." surge letra por letra (texto em pt.js / en.js).
    2. O texto some e nasce uma esfera de pontos, girando, com o equador laranja.
    3. A esfera se abre ao meio: a metade de cima sobe, a de baixo desce,
       levando o fundo junto, e o site aparece por trás de uma faixa de luz.
  Clique, Esc/Enter/Espaço ou o botão "Pular" encerram na hora.
  Com "reduzir movimento" ligado no sistema, só mostra o texto e some.
  As cores vêm das variáveis do tema (--cor-fundo, --cor-texto, --cor-neon).
*/

const CHAVE = "boasVindasVista";

// Linha do tempo em milissegundos
const T = {
  esferaNasce: 1700, // texto começa a sair, esfera começa a crescer
  esferaPronta: 2500,
  abre: 2950, // esfera começa a se abrir
  fim: 4100,
};
const T_REDUZIDO = 1600;

const PONTOS = 520;
const TAU = Math.PI * 2;

// Pontos espalhados por igual na superfície de uma esfera (espiral de Fibonacci)
function pontosEsfera(n) {
  const lista = [];
  const passo = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    lista.push([Math.cos(passo * i) * r, y, Math.sin(passo * i) * r]);
  }
  return lista;
}

const limitar = (v) => Math.min(1, Math.max(0, v));
const suave = (v) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);
const saida = (v) => 1 - Math.pow(1 - v, 3);

function rgb(cor) {
  const c = document.createElement("canvas").getContext("2d");
  c.fillStyle = cor.trim() || "#000";
  const hex = c.fillStyle; // o navegador normaliza para #rrggbb
  if (hex.startsWith("#")) {
    return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(", ");
  }
  return hex.replace(/rgba?\(|\)/g, "").split(",").slice(0, 3).join(",");
}

function deveMostrar() {
  try {
    return sessionStorage.getItem(CHAVE) !== "1";
  } catch {
    return true;
  }
}

// Só monta a tela se ela ainda não foi vista nesta aba
export default function TelaBoasVindas() {
  const [ativa, setAtiva] = useState(deveMostrar);
  if (!ativa) return null;
  return <Animacao aoTerminar={() => setAtiva(false)} />;
}

function Animacao({ aoTerminar }) {
  const { t } = useIdioma();
  const canvasRef = useRef(null);
  const [saindo, setSaindo] = useState(false);
  const [abrindo, setAbrindo] = useState(false);
  const terminou = useRef(false);
  const reduzido =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const terminar = useCallback(() => {
    if (terminou.current) return;
    terminou.current = true;
    try {
      sessionStorage.setItem(CHAVE, "1");
    } catch {
      // sem sessionStorage a tela volta a aparecer ao recarregar
    }
    aoTerminar();
  }, [aoTerminar]);

  // Pular: some com um fade rápido
  const pular = useCallback(() => {
    if (terminou.current) return;
    setSaindo(true);
    setTimeout(terminar, 350);
  }, [terminar]);

  // Trava a rolagem do site enquanto a tela está aberta
  useEffect(() => {
    const antes = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const tecla = (e) => {
      if (["Escape", "Enter", " "].includes(e.key)) pular();
    };
    window.addEventListener("keydown", tecla);
    return () => {
      document.body.style.overflow = antes;
      window.removeEventListener("keydown", tecla);
    };
  }, [pular]);

  // Quando a esfera abre, o site por trás já pode receber o mouse
  useEffect(() => {
    if (reduzido) return;
    const id = setTimeout(() => setAbrindo(true), T.abre);
    return () => clearTimeout(id);
  }, [reduzido]);

  // Movimento reduzido: só o texto, sem esfera
  useEffect(() => {
    if (!reduzido) return;
    const id = setTimeout(pular, T_REDUZIDO);
    return () => clearTimeout(id);
  }, [reduzido, pular]);

  // Animação da esfera no canvas
  useEffect(() => {
    if (reduzido) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const estilo = getComputedStyle(document.documentElement);
    const corFundo = estilo.getPropertyValue("--cor-fundo") || "#000";
    const corPonto = rgb(estilo.getPropertyValue("--cor-texto") || "#fff");
    const corNeon = rgb(estilo.getPropertyValue("--cor-neon") || "#ff7a00");
    const pontos = pontosEsfera(PONTOS);

    let largura = 0;
    let altura = 0;
    const ajustar = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      largura = window.innerWidth;
      altura = window.innerHeight;
      canvas.width = largura * dpr;
      canvas.height = altura * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    ajustar();
    window.addEventListener("resize", ajustar);

    const inicio = performance.now();
    let quadro;

    // Desenha um hemisfério (cima = -1, baixo = 1) deslocado em dy
    const hemisferio = (lado, cx, cy, raio, giro, inclinacao, dy, brilho) => {
      const cosG = Math.cos(giro);
      const sinG = Math.sin(giro);
      const cosI = Math.cos(inclinacao);
      const sinI = Math.sin(inclinacao);
      for (const [x, y, z] of pontos) {
        // o corte é no equador do próprio globo
        if ((lado < 0 && y > 0) || (lado > 0 && y <= 0)) continue;
        const x1 = x * cosG + z * sinG;
        const z1 = -x * sinG + z * cosG;
        const y2 = -y * cosI - z1 * sinI;
        const z2 = -y * sinI + z1 * cosI;
        const prof = (z2 + 1) / 2; // 0 = fundo, 1 = frente
        const tam = (0.6 + prof * 1.3) * Math.max(1, raio / 160);
        ctx.fillStyle = `rgba(${corPonto}, ${(0.12 + prof * 0.75) * brilho})`;
        ctx.beginPath();
        ctx.arc(cx + x1 * raio, cy + y2 * raio + dy, tam, 0, TAU);
        ctx.fill();
      }
    };

    // Equador laranja (elipse por causa da inclinação)
    const equador = (cx, cy, raio, inclinacao, dy, alfa) => {
      ctx.save();
      ctx.strokeStyle = `rgba(${corNeon}, ${alfa})`;
      ctx.lineWidth = 1.6;
      ctx.shadowColor = `rgba(${corNeon}, ${alfa})`;
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.ellipse(cx, cy + dy, raio, Math.abs(Math.sin(inclinacao)) * raio, 0, 0, TAU);
      ctx.stroke();
      ctx.restore();
    };

    const desenhar = (agora) => {
      const tempo = agora - inicio;
      const cx = largura / 2;
      const cy = altura / 2;
      const raioMax = Math.min(largura, altura) * 0.26;

      const nasce = saida(limitar((tempo - T.esferaNasce) / (T.esferaPronta - T.esferaNasce)));
      const abre = suave(limitar((tempo - T.abre) / (T.fim - T.abre)));
      const raio = raioMax * (0.15 + 0.85 * nasce);
      const giro = tempo * 0.0012 + abre * 1.2;
      const inclinacao = 0.38;
      const afastar = abre * (altura / 2 + raioMax); // quanto cada metade anda

      ctx.clearRect(0, 0, largura, altura);

      // Fundo: duas metades que se separam e revelam o site
      ctx.fillStyle = corFundo;
      ctx.fillRect(0, -afastar, largura, cy);
      ctx.fillRect(0, cy + afastar, largura, altura - cy);

      // Bordas de luz laranja nas duas metades que se abrem
      if (abre > 0) {
        const alfa = 1 - abre;
        const brilhoBorda = (y, para) => {
          const g = ctx.createLinearGradient(0, y, 0, y + para * 70);
          g.addColorStop(0, `rgba(${corNeon}, ${0.45 * alfa})`);
          g.addColorStop(1, `rgba(${corNeon}, 0)`);
          ctx.fillStyle = g;
          ctx.fillRect(0, Math.min(y, y + para * 70), largura, 70);
          ctx.fillStyle = `rgba(${corNeon}, ${0.9 * alfa})`;
          ctx.fillRect(0, y - 1, largura, 2);
        };
        brilhoBorda(cy - afastar, 1);
        brilhoBorda(cy + afastar, -1);
      }

      if (nasce > 0) {
        const brilho = nasce * (1 - abre * 0.6);

        // Núcleo laranja que acende antes de abrir
        const pulso = limitar((tempo - T.esferaPronta) / (T.abre - T.esferaPronta));
        const nucleo = ctx.createRadialGradient(cx, cy, 0, cx, cy, raio * 1.1);
        const forca = (0.1 + pulso * 0.35) * nasce * (1 - abre);
        nucleo.addColorStop(0, `rgba(${corNeon}, ${forca})`);
        nucleo.addColorStop(1, `rgba(${corNeon}, 0)`);
        ctx.fillStyle = nucleo;
        ctx.fillRect(cx - raio * 1.2, cy - raio * 1.2, raio * 2.4, raio * 2.4);

        hemisferio(-1, cx, cy, raio, giro, inclinacao, -afastar, brilho);
        hemisferio(1, cx, cy, raio, giro, inclinacao, afastar, brilho);
        const alfaEquador = nasce * (1 - abre);
        if (abre === 0) {
          equador(cx, cy, raio, inclinacao, 0, alfaEquador);
        } else {
          equador(cx, cy, raio, inclinacao, -afastar, alfaEquador);
          equador(cx, cy, raio, inclinacao, afastar, alfaEquador);
        }
      }

      if (tempo >= T.fim) {
        terminar();
        return;
      }
      quadro = requestAnimationFrame(desenhar);
    };
    quadro = requestAnimationFrame(desenhar);

    return () => {
      cancelAnimationFrame(quadro);
      window.removeEventListener("resize", ajustar);
    };
  }, [reduzido, terminar]);

  const letras = Array.from(t.boasVindas.titulo);

  return (
    <div
      className={`boas-vindas${saindo ? " boas-vindas--saindo" : ""}${abrindo ? " boas-vindas--abrindo" : ""}${reduzido ? " boas-vindas--reduzido" : ""}`}
      role="dialog"
      aria-label={t.boasVindas.titulo}
      onClick={pular}
    >
      {!reduzido && <canvas ref={canvasRef} className="boas-vindas__canvas" aria-hidden="true" />}

      <h1 className="boas-vindas__titulo">
        {letras.map((letra, i) => (
          <span key={i} className="boas-vindas__letra" style={{ "--i": i }} aria-hidden="true">
            {letra === " " ? " " : letra}
          </span>
        ))}
        <span className="boas-vindas__ponto" style={{ "--i": letras.length }} aria-hidden="true">
          .
        </span>
      </h1>

      <button
        type="button"
        className="boas-vindas__pular"
        onClick={(e) => {
          e.stopPropagation();
          pular();
        }}
      >
        {t.boasVindas.pular}
      </button>
    </div>
  );
}
