import { useEffect, useRef } from "react";
import {
  TOTAL_PONTOS,
  PASSO_GRAUS,
  TERRA,
  COSTA,
  FRONTEIRAS,
} from "./dadosGlobo";

/*
  Esfera interativa (globo de pontos)
  -----------------------------------
  Um globo em que os continentes são feitos de pontos e as linhas
  desenham a costa e as fronteiras dos países (dados em dadosGlobo.js).
  Ele balança devagar sempre com o Brasil de frente. O mouse inclina e
  gira um pouco o globo; dá para arrastar, e ao soltar ele volta para o
  Brasil. Um ponto laranja pulsa no Distrito Federal, com a etiqueta
  "Brasília, DF", e arcos laranja saem dele para outras cidades.
  As cores vêm das variáveis CSS do tema:
  - --estrela-sobre-rgb: pontos do globo (cinza claro / cinza escuro)
  - --estrela-rgb: destaque laranja (Brasília e arcos)
  Pausa quando sai da tela e fica parado com "reduzir movimento".
*/

const INCLINACAO_BASE = -0.3; // inclina para mostrar mais o hemisfério sul
const BALANCO = 0.3; // quanto o globo balança para os lados (radianos)
// Brasília um pouco à esquerda do centro: assim os arcos aparecem curvos
// e sobra espaço para a Europa e a África
const DESLOCAMENTO_BRASIL = -0.4;
const BRASILIA = { lat: -15.79, lon: -47.88 };
const ETIQUETA = "Brasília, DF";
// Destinos dos arcos ("trabalho de qualquer lugar")
const DESTINOS = [
  { lat: 40.71, lon: -74.01 }, // Nova York
  { lat: 38.72, lon: -9.14 }, // Lisboa
  { lat: 51.51, lon: -0.13 }, // Londres
  { lat: -33.92, lon: 18.42 }, // Cidade do Cabo
  { lat: -33.45, lon: -70.67 }, // Santiago
  { lat: 19.43, lon: -99.13 }, // Cidade do México
];
const PONTOS_ARCO = 48;
const DURACAO_ARCO = 150; // quadros para o brilho ir de Brasília ao destino
const NIVEIS_ALFA = 6; // pontos agrupados por transparência (mais rápido)

function lerRgb(variavel, padrao) {
  const valor = getComputedStyle(document.documentElement)
    .getPropertyValue(variavel)
    .trim();
  return valor || padrao;
}

function bytesDeBase64(texto) {
  const binario = atob(texto);
  const bytes = new Uint8Array(binario.length);
  for (let i = 0; i < binario.length; i++) bytes[i] = binario.charCodeAt(i);
  return bytes;
}

// Pontos da espiral de Fibonacci que caem em terra
function pontosDeTerra() {
  const bits = bytesDeBase64(TERRA);
  const anguloDourado = Math.PI * (3 - Math.sqrt(5));
  const pontos = [];
  for (let i = 0; i < TOTAL_PONTOS; i++) {
    if (!(bits[i >> 3] & (1 << (i & 7)))) continue;
    const y = 1 - (i / (TOTAL_PONTOS - 1)) * 2;
    const raio = Math.sqrt(1 - y * y);
    const theta = anguloDourado * i;
    pontos.push({ x: Math.cos(theta) * raio, y, z: Math.sin(theta) * raio });
  }
  return pontos;
}

// Linhas (costa ou fronteiras) como listas de pontos 3D
function linhasDeBase64(texto) {
  const bytes = bytesDeBase64(texto);
  const dados = new DataView(bytes.buffer);
  const linhas = [];
  let pos = 0;
  while (pos < bytes.length) {
    const quantidade = dados.getUint16(pos, true);
    let lon = dados.getInt16(pos + 2, true);
    let lat = dados.getInt16(pos + 4, true);
    pos += 6;
    const linha = [latLonParaXyz({ lat: lat * PASSO_GRAUS, lon: lon * PASSO_GRAUS })];
    for (let i = 1; i < quantidade; i++) {
      lon += dados.getInt8(pos);
      lat += dados.getInt8(pos + 1);
      pos += 2;
      linha.push(latLonParaXyz({ lat: lat * PASSO_GRAUS, lon: lon * PASSO_GRAUS }));
    }
    linhas.push(linha);
  }
  return linhas;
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

// Arco elevado entre dois pontos (caminho mais curto na esfera)
function arcoEntre(a, b) {
  const angulo = Math.acos(
    Math.max(-1, Math.min(1, a.x * b.x + a.y * b.y + a.z * b.z)),
  );
  const altura = 0.1 + angulo * 0.18;
  const pontos = [];
  for (let i = 0; i <= PONTOS_ARCO; i++) {
    const t = i / PONTOS_ARCO;
    const pa = Math.sin((1 - t) * angulo) / Math.sin(angulo);
    const pb = Math.sin(t * angulo) / Math.sin(angulo);
    const elevacao = 1 + Math.sin(Math.PI * t) * altura;
    pontos.push({
      x: (a.x * pa + b.x * pb) * elevacao,
      y: (a.y * pa + b.y * pb) * elevacao,
      z: (a.z * pa + b.z * pb) * elevacao,
    });
  }
  return pontos;
}

// Ângulo entre -PI e PI (para voltar ao Brasil pelo caminho mais curto)
function anguloCurto(angulo) {
  return Math.atan2(Math.sin(angulo), Math.cos(angulo));
}

function EsferaGlobo({ className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pontos = pontosDeTerra();
    const costa = linhasDeBase64(COSTA);
    const fronteiras = linhasDeBase64(FRONTEIRAS);
    const grupos = Array.from({ length: NIVEIS_ALFA }, () => []);
    const arcos = DESTINOS.map((d) => arcoEntre(latLonParaXyz(BRASILIA), latLonParaXyz(d)));
    const brasilia = latLonParaXyz(BRASILIA);

    let largura = 0;
    let altura = 0;
    let dpr = 1;
    // Giro que deixa Brasília virada para a frente
    const GIRO_BRASIL = -(BRASILIA.lon * Math.PI) / 180 + DESLOCAMENTO_BRASIL;
    let giro = GIRO_BRASIL;
    let desvioMouse = 0;
    let inclinacao = INCLINACAO_BASE;
    let alvoInclinacao = INCLINACAO_BASE;
    let arrasto = null;
    let corPonto = lerRgb("--estrela-sobre-rgb", "200, 200, 200");
    let corDestaque = lerRgb("--estrela-rgb", "255, 122, 0");
    let fonte = getComputedStyle(document.body).fontFamily || "sans-serif";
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

    // Senos e cossenos do quadro atual (calculados uma vez por quadro)
    let cg = 1;
    let sg = 0;
    let ci = 1;
    let si = 0;
    function prepararRotacao() {
      cg = Math.cos(giro);
      sg = Math.sin(giro);
      ci = Math.cos(inclinacao);
      si = Math.sin(inclinacao);
    }

    function projetar(p) {
      // Giro em torno do eixo Y e depois inclinação em torno do eixo X
      const x1 = p.x * cg + p.z * sg;
      const z1 = -p.x * sg + p.z * cg;
      const y2 = p.y * ci - z1 * si;
      const z2 = p.y * si + z1 * ci;
      return { x: x1, y: y2, z: z2 };
    }

    // Desenha só os trechos que estão na metade da frente do globo
    function desenharLinhas(linhas, cx, cy, raio, alfa, espessura) {
      ctx.beginPath();
      for (const linha of linhas) {
        let anteriorNaFrente = false;
        for (const p of linha) {
          const q = projetar(p);
          const naFrente = q.z > 0;
          const x = cx + q.x * raio;
          const y = cy - q.y * raio;
          if (naFrente && anteriorNaFrente) ctx.lineTo(x, y);
          else if (naFrente) ctx.moveTo(x, y);
          anteriorNaFrente = naFrente;
        }
      }
      ctx.strokeStyle = `rgba(${corPonto}, ${alfa})`;
      ctx.lineWidth = espessura;
      ctx.lineJoin = "round";
      ctx.stroke();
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

      prepararRotacao();

      // Continentes: pontos da frente, mais fortes e maiores no centro
      for (const grupo of grupos) grupo.length = 0;
      for (const p of pontos) {
        const q = projetar(p);
        if (q.z <= 0) continue;
        const nivel = Math.min(NIVEIS_ALFA - 1, Math.floor(q.z * NIVEIS_ALFA));
        grupos[nivel].push(cx + q.x * raio, cy - q.y * raio);
      }
      grupos.forEach((grupo, nivel) => {
        if (!grupo.length) return;
        const forca = (nivel + 0.5) / NIVEIS_ALFA;
        const tamanho = 0.8 + forca * 0.9;
        ctx.beginPath();
        for (let i = 0; i < grupo.length; i += 2) {
          ctx.moveTo(grupo[i] + tamanho, grupo[i + 1]);
          ctx.arc(grupo[i], grupo[i + 1], tamanho, 0, Math.PI * 2);
        }
        ctx.fillStyle = `rgba(${corPonto}, ${0.3 + forca * 0.6})`;
        ctx.fill();
      });

      // Contorno dos continentes e fronteiras dos países
      desenharLinhas(costa, cx, cy, raio, 0.45, 1);
      desenharLinhas(fronteiras, cx, cy, raio, 0.35, 0.7);

      // Arcos laranja saindo de Brasília
      desenharArcos(cx, cy, raio);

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

        // Etiqueta "Brasília, DF" numa pílula com fundo, para ler sobre o mapa
        const tamanhoFonte = celular ? 11 : 13;
        ctx.font = `600 ${tamanhoFonte}px ${fonte}`;
        ctx.textBaseline = "middle";
        const larguraTexto = ctx.measureText(ETIQUETA).width;
        const ex = bx + 12;
        const ey = by - tamanhoFonte / 2 - 5;
        const claro = document.documentElement.dataset.theme === "light";
        ctx.beginPath();
        ctx.roundRect(ex, ey, larguraTexto + 16, tamanhoFonte + 10, 999);
        ctx.fillStyle = claro
          ? `rgba(244, 244, 244, ${0.85 * forca})`
          : `rgba(10, 10, 10, ${0.8 * forca})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(${corDestaque}, ${0.6 * forca})`;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = `rgba(${corPonto}, ${forca})`;
        ctx.fillText(ETIQUETA, ex + 8, by);
      }
    }

    // Ponto do arco aparece se está na frente ou fora do disco do globo
    function arcoVisivel(q) {
      return q.z > 0 || q.x * q.x + q.y * q.y > 1;
    }

    function desenharArcos(cx, cy, raio) {
      ctx.lineCap = "round";
      arcos.forEach((arco, indice) => {
        const projetados = arco.map(projetar);

        // Arco inteiro, bem fraco
        ctx.beginPath();
        let anteriorVisivel = false;
        for (const q of projetados) {
          const visivel = arcoVisivel(q);
          const x = cx + q.x * raio;
          const y = cy - q.y * raio;
          if (visivel && anteriorVisivel) ctx.lineTo(x, y);
          else if (visivel) ctx.moveTo(x, y);
          anteriorVisivel = visivel;
        }
        ctx.strokeStyle = `rgba(${corDestaque}, 0.4)`;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Destino: ponto laranja pequeno
        const fim = projetados[projetados.length - 1];
        if (fim.z > 0) {
          ctx.beginPath();
          ctx.arc(cx + fim.x * raio, cy - fim.y * raio, 2.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${corDestaque}, 0.8)`;
          ctx.fill();
        }

        // Brilho que corre de Brasília até o destino (sem animação, não aparece)
        if (reduzir.matches) return;
        const progresso =
          ((tempo + (indice * DURACAO_ARCO) / DESTINOS.length) % DURACAO_ARCO) /
          DURACAO_ARCO;
        const cabeca = Math.round(progresso * (PONTOS_ARCO + 12));
        for (let i = Math.max(1, cabeca - 12); i <= Math.min(cabeca, PONTOS_ARCO); i++) {
          const q0 = projetados[i - 1];
          const q1 = projetados[i];
          if (!arcoVisivel(q0) || !arcoVisivel(q1)) continue;
          ctx.beginPath();
          ctx.moveTo(cx + q0.x * raio, cy - q0.y * raio);
          ctx.lineTo(cx + q1.x * raio, cy - q1.y * raio);
          ctx.strokeStyle = `rgba(${corDestaque}, ${1 - (cabeca - i) / 12})`;
          ctx.lineWidth = 1.8;
          ctx.stroke();
        }
      });
    }

    // Volta suavemente para o Brasil (com um balanço lento e o desvio do mouse)
    function voltarParaBrasil() {
      giro = GIRO_BRASIL + anguloCurto(giro - GIRO_BRASIL);
    }

    function animar() {
      if (!arrasto) {
        const alvoGiro =
          GIRO_BRASIL + Math.sin(tempo * 0.004) * BALANCO + desvioMouse;
        giro += (alvoGiro - giro) * 0.04;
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

    // Mouse sobre a seção: inclina e gira um pouco o globo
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
      desvioMouse = nx * 0.6;
    }
    function aoSair() {
      if (arrasto) return;
      alvoInclinacao = INCLINACAO_BASE;
      desvioMouse = 0;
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
      voltarParaBrasil();
      alvoInclinacao = INCLINACAO_BASE;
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
      // Quando a seção aparece, o Brasil já está de frente
      if (visivel && !arrasto) {
        giro = GIRO_BRASIL;
        alvoInclinacao = INCLINACAO_BASE;
      }
      iniciar();
    });
    observadorVisibilidade.observe(canvas);

    const observadorTema = new MutationObserver(() => {
      corPonto = lerRgb("--estrela-sobre-rgb", "200, 200, 200");
      corDestaque = lerRgb("--estrela-rgb", "255, 122, 0");
      fonte = getComputedStyle(document.body).fontFamily || "sans-serif";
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
