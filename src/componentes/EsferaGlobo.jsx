import { useEffect, useRef } from "react";

/*
  Esfera interativa (globo de pontos)
  -----------------------------------
  Um globo feito de pontos que gira devagar. O mouse inclina o globo e
  muda um pouco a velocidade; dá para arrastar para girar. Um ponto
  laranja pulsa em Brasília.
  As cores vêm das variáveis CSS do tema:
  - --estrela-sobre-rgb: pontos do globo (cinza claro / cinza escuro)
  - --estrela-rgb: destaque laranja (Brasília e alguns pontos)
  Pausa quando sai da tela e fica parado com "reduzir movimento".
*/

const QUANTIDADE_PONTOS = 700;
const VELOCIDADE_AUTO = 0.0025; // radianos por quadro
const INCLINACAO_BASE = -0.3; // inclina para mostrar mais o hemisfério sul
const BRASILIA = { lat: -15.79, lon: -47.88 };

function lerRgb(variavel, padrao) {
  const valor = getComputedStyle(document.documentElement)
    .getPropertyValue(variavel)
    .trim();
  return valor || padrao;
}

// Pontos distribuídos de forma uniforme (espiral de Fibonacci)
function pontosNaEsfera(n) {
  const pontos = [];
  const anguloDourado = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const raio = Math.sqrt(1 - y * y);
    const theta = anguloDourado * i;
    pontos.push({
      x: Math.cos(theta) * raio,
      y,
      z: Math.sin(theta) * raio,
      // ~4% dos pontos em laranja, para dar vida ao globo
      destaque: Math.random() < 0.04,
    });
  }
  return pontos;
}

function latLonParaXyz({ lat, lon }) {
  const phi = (lat * Math.PI) / 180;
  const lambda = (lon * Math.PI) / 180;
  return {
    x: Math.cos(phi) * Math.sin(lambda),
    y: Math.sin(phi),
    z: Math.cos(phi) * Math.cos(lambda),
  };
}

function EsferaGlobo({ className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pontos = pontosNaEsfera(QUANTIDADE_PONTOS);
    const brasilia = latLonParaXyz(BRASILIA);

    let largura = 0;
    let altura = 0;
    let dpr = 1;
    // Começa com Brasília virada para a frente
    let giro = -(BRASILIA.lon * Math.PI) / 180;
    let inclinacao = INCLINACAO_BASE;
    let alvoInclinacao = INCLINACAO_BASE;
    let velocidade = VELOCIDADE_AUTO;
    let alvoVelocidade = VELOCIDADE_AUTO;
    let arrasto = null;
    let corPonto = lerRgb("--estrela-sobre-rgb", "200, 200, 200");
    let corDestaque = lerRgb("--estrela-rgb", "255, 122, 0");
    let animacaoId = null;
    let visivel = true;
    let tempo = 0;

    function redimensionar() {
      const caixa = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      largura = caixa.width;
      altura = caixa.height;
      canvas.width = Math.round(largura * dpr);
      canvas.height = Math.round(altura * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function projetar(p) {
      // Giro em torno do eixo Y e depois inclinação em torno do eixo X
      const cg = Math.cos(giro);
      const sg = Math.sin(giro);
      const x1 = p.x * cg + p.z * sg;
      const z1 = -p.x * sg + p.z * cg;
      const ci = Math.cos(inclinacao);
      const si = Math.sin(inclinacao);
      const y2 = p.y * ci - z1 * si;
      const z2 = p.y * si + z1 * ci;
      return { x: x1, y: y2, z: z2 };
    }

    function desenhar() {
      ctx.clearRect(0, 0, largura, altura);
      const celular = largura < 800;
      const raio = Math.min(largura, altura) * (celular ? 0.42 : 0.36);
      const cx = celular ? largura / 2 : largura * 0.72;
      const cy = celular ? altura / 2 : altura * 0.46;

      // Contorno suave do globo
      ctx.beginPath();
      ctx.arc(cx, cy, raio, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${corPonto}, 0.12)`;
      ctx.lineWidth = 1;
      ctx.stroke();

      for (const p of pontos) {
        const q = projetar(p);
        // z de -1 (atrás) a 1 (frente): pontos de trás mais fracos e menores
        const profundidade = (q.z + 1) / 2;
        const alfa = 0.08 + profundidade * 0.7;
        const tamanho = 0.6 + profundidade * 1.3;
        ctx.beginPath();
        ctx.arc(cx + q.x * raio, cy - q.y * raio, tamanho, 0, Math.PI * 2);
        ctx.fillStyle = p.destaque
          ? `rgba(${corDestaque}, ${alfa})`
          : `rgba(${corPonto}, ${alfa})`;
        ctx.fill();
      }

      // Brasília: ponto laranja com um anel pulsando (só quando está na frente)
      const b = projetar(brasilia);
      if (b.z > -0.1) {
        const bx = cx + b.x * raio;
        const by = cy - b.y * raio;
        const forca = Math.min(1, (b.z + 0.1) / 0.4);
        const pulso = (tempo % 120) / 120;
        ctx.beginPath();
        ctx.arc(bx, by, 4 + pulso * 16, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${corDestaque}, ${(1 - pulso) * 0.8 * forca})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(bx, by, 4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${corDestaque}, ${forca})`;
        ctx.fill();
      }
    }

    function animar() {
      if (!arrasto) {
        velocidade += (alvoVelocidade - velocidade) * 0.05;
        giro += velocidade;
      }
      inclinacao += (alvoInclinacao - inclinacao) * 0.05;
      tempo++;
      desenhar();
      animacaoId = requestAnimationFrame(animar);
    }

    function iniciar() {
      cancelAnimationFrame(animacaoId);
      if (reduzir.matches || !visivel) {
        desenhar();
        return;
      }
      animacaoId = requestAnimationFrame(animar);
    }

    // Mouse sobre a seção: inclina o globo e muda um pouco a velocidade
    const secao = canvas.parentElement;
    function aoMover(e) {
      const caixa = secao.getBoundingClientRect();
      const nx = (e.clientX - caixa.left) / caixa.width - 0.5; // -0.5 a 0.5
      const ny = (e.clientY - caixa.top) / caixa.height - 0.5;
      if (arrasto) {
        giro = arrasto.giro + (e.clientX - arrasto.x) * 0.008;
        alvoInclinacao = Math.max(
          -1.2,
          Math.min(1.2, arrasto.inclinacao + (e.clientY - arrasto.y) * 0.006),
        );
        if (reduzir.matches) desenhar();
        return;
      }
      alvoInclinacao = INCLINACAO_BASE + ny * 0.6;
      alvoVelocidade = VELOCIDADE_AUTO + nx * 0.006;
    }
    function aoSair() {
      if (arrasto) return;
      alvoInclinacao = INCLINACAO_BASE;
      alvoVelocidade = VELOCIDADE_AUTO;
    }
    function aoPressionar(e) {
      // Só arrasta com o mouse; no celular o toque continua rolando a página
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      if (e.target.closest("a, button")) return;
      arrasto = { x: e.clientX, y: e.clientY, giro, inclinacao: alvoInclinacao };
      secao.classList.add("arrastando-globo");
    }
    function aoSoltar() {
      if (!arrasto) return;
      arrasto = null;
      secao.classList.remove("arrastando-globo");
    }

    redimensionar();
    iniciar();

    const observadorTamanho = new ResizeObserver(() => {
      redimensionar();
      desenhar();
    });
    observadorTamanho.observe(canvas);

    const observadorVisibilidade = new IntersectionObserver(([entrada]) => {
      visivel = entrada.isIntersecting;
      iniciar();
    });
    observadorVisibilidade.observe(canvas);

    const observadorTema = new MutationObserver(() => {
      corPonto = lerRgb("--estrela-sobre-rgb", "200, 200, 200");
      corDestaque = lerRgb("--estrela-rgb", "255, 122, 0");
      desenhar();
    });
    observadorTema.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    secao.addEventListener("pointermove", aoMover);
    secao.addEventListener("pointerleave", aoSair);
    secao.addEventListener("pointerdown", aoPressionar);
    window.addEventListener("pointerup", aoSoltar);
    reduzir.addEventListener("change", iniciar);

    return () => {
      cancelAnimationFrame(animacaoId);
      observadorTamanho.disconnect();
      observadorVisibilidade.disconnect();
      observadorTema.disconnect();
      secao.removeEventListener("pointermove", aoMover);
      secao.removeEventListener("pointerleave", aoSair);
      secao.removeEventListener("pointerdown", aoPressionar);
      window.removeEventListener("pointerup", aoSoltar);
      reduzir.removeEventListener("change", iniciar);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`esfera-globo ${className}`}
      aria-hidden="true"
    />
  );
}

export default EsferaGlobo;
