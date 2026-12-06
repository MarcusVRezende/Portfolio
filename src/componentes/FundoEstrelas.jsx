import { useEffect, useRef } from "react";

/*
  Fundo de estrelas interativo
  ----------------------------
  Estrelas se movem devagar e ligam-se com linhas finas quando estão perto.
  O mouse (ou o dedo, no celular) funciona como gerador de constelações.
  As cores vêm das variáveis CSS do tema (--estrela-rgb), então o fundo
  acompanha a troca entre tema claro e escuro.
*/

const DISTANCIA_ESTRELAS = 100;
const DISTANCIA_MOUSE = 120;
const DENSIDADE = 1800; // px² por estrela
const MAX_ESTRELAS = 650;
const VELOCIDADE = 0.5; // quanto maior, mais rápido as estrelas se movem (era 0.1)

function lerCorEstrela(variavelCor) {
  const valor = getComputedStyle(document.documentElement)
    .getPropertyValue(variavelCor)
    .trim();
  return valor || "255, 255, 255";
}

/*
  Props (opcionais):
  - variavelCor: variável CSS com a cor das estrelas em "r, g, b". A home usa
    --estrela-rgb; a seção Sobre usa --estrela-sobre-rgb (cinza).
  - className: classe extra para ajustar o canvas em cada seção.
  - densidade: px² por estrela. Maior = menos estrelas (padrão DENSIDADE).
*/
function FundoEstrelas({
  variavelCor = "--estrela-rgb",
  className = "",
  densidade = DENSIDADE,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduzirMovimento = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    let largura = 0;
    let altura = 0;
    let estrelas = [];
    let corEstrela = lerCorEstrela(variavelCor);
    let animacaoId = null;
    let visivel = true;
    const mouse = { x: null, y: null };

    function novaEstrela() {
      return {
        x: Math.random() * largura,
        y: Math.random() * altura,
        r: Math.random() * 2 + 0.5,
        vx: (Math.random() - 0.5) * VELOCIDADE,
        vy: (Math.random() - 0.5) * VELOCIDADE,
      };
    }

    // Quantidade proporcional à área: menos no celular, mais em telas grandes.
    // Diminua DENSIDADE para ter mais estrelas; MAX_ESTRELAS é o limite.
    function ajustarQuantidade() {
      const desejada = Math.min(
        MAX_ESTRELAS,
        Math.round((largura * altura) / densidade),
      );
      while (estrelas.length < desejada) estrelas.push(novaEstrela());
      if (estrelas.length > desejada) estrelas.length = desejada;
    }

    function redimensionar() {
      const novaLargura = canvas.clientWidth;
      const novaAltura = canvas.clientHeight;
      if (novaLargura === 0 || novaAltura === 0) return;

      const dpr = window.devicePixelRatio || 1;
      canvas.width = novaLargura * dpr;
      canvas.height = novaAltura * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Reposiciona proporcionalmente para não amontoar estrelas
      if (largura > 0 && altura > 0) {
        const fx = novaLargura / largura;
        const fy = novaAltura / altura;
        estrelas.forEach((s) => {
          s.x *= fx;
          s.y *= fy;
        });
      }
      largura = novaLargura;
      altura = novaAltura;

      // Recalcula a quantidade sempre que o tamanho muda. Antes, se o canvas
      // nascesse pequeno (antes do CSS carregar), ficava com poucas estrelas.
      ajustarQuantidade();
      desenhar(false);
    }

    function desenhar(mover) {
      ctx.clearRect(0, 0, largura, altura);

      ctx.fillStyle = `rgb(${corEstrela})`;
      for (const s of estrelas) {
        if (mover) {
          s.x += s.vx;
          s.y += s.vy;
          if (s.x < 0) s.x += largura;
          if (s.x > largura) s.x -= largura;
          if (s.y < 0) s.y += altura;
          if (s.y > altura) s.y -= altura;
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.lineWidth = 0.5;
      const limite = DISTANCIA_ESTRELAS * DISTANCIA_ESTRELAS;
      for (let i = 0; i < estrelas.length; i++) {
        for (let j = i + 1; j < estrelas.length; j++) {
          const dx = estrelas[i].x - estrelas[j].x;
          const dy = estrelas[i].y - estrelas[j].y;
          const dist = dx * dx + dy * dy;
          if (dist < limite) {
            const alpha = 1 - dist / limite;
            ctx.strokeStyle = `rgba(${corEstrela}, ${alpha * 0.3})`;
            ctx.beginPath();
            ctx.moveTo(estrelas[i].x, estrelas[i].y);
            ctx.lineTo(estrelas[j].x, estrelas[j].y);
            ctx.stroke();
          }
        }
      }

      if (mouse.x !== null) {
        const limiteMouse = DISTANCIA_MOUSE * DISTANCIA_MOUSE;
        for (const s of estrelas) {
          const dx = s.x - mouse.x;
          const dy = s.y - mouse.y;
          const dist = dx * dx + dy * dy;
          if (dist < limiteMouse) {
            const alpha = 1 - dist / limiteMouse;
            ctx.strokeStyle = `rgba(${corEstrela}, ${alpha * 0.6})`;
            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }
    }

    function animar() {
      desenhar(true);
      animacaoId = requestAnimationFrame(animar);
    }

    function iniciar() {
      if (animacaoId === null && visivel && !reduzirMovimento.matches) {
        animacaoId = requestAnimationFrame(animar);
      }
    }

    function parar() {
      if (animacaoId !== null) {
        cancelAnimationFrame(animacaoId);
        animacaoId = null;
      }
    }

    function moverPonteiro(e) {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      if (reduzirMovimento.matches) desenhar(false);
    }

    function sairPonteiro() {
      mouse.x = mouse.y = null;
      if (reduzirMovimento.matches) desenhar(false);
    }

    // O canvas fica atrás do conteúdo, então escutamos o ponteiro na seção pai
    const area = canvas.parentElement;
    area.addEventListener("pointermove", moverPonteiro);
    area.addEventListener("pointerleave", sairPonteiro);

    const observadorTamanho = new ResizeObserver(redimensionar);
    observadorTamanho.observe(canvas);

    // Pausa a animação quando o topo sai da tela (economiza bateria/CPU)
    const observadorVisibilidade = new IntersectionObserver(([entrada]) => {
      visivel = entrada.isIntersecting;
      if (visivel) iniciar();
      else parar();
    });
    observadorVisibilidade.observe(canvas);

    // Atualiza as cores quando o tema muda
    const observadorTema = new MutationObserver(() => {
      corEstrela = lerCorEstrela(variavelCor);
      desenhar(false);
    });
    observadorTema.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const mudarMovimento = () => (reduzirMovimento.matches ? parar() : iniciar());
    reduzirMovimento.addEventListener("change", mudarMovimento);

    redimensionar();
    iniciar();

    return () => {
      parar();
      area.removeEventListener("pointermove", moverPonteiro);
      area.removeEventListener("pointerleave", sairPonteiro);
      observadorTamanho.disconnect();
      observadorVisibilidade.disconnect();
      observadorTema.disconnect();
      reduzirMovimento.removeEventListener("change", mudarMovimento);
    };
  }, [variavelCor, densidade]);

  return (
    <canvas
      ref={canvasRef}
      className={`fundo-estrelas ${className}`.trim()}
      aria-hidden="true"
    />
  );
}

export default FundoEstrelas;
