import { useEffect, useRef, useState } from "react";
import { TECNOLOGIAS } from "../dados/tecnologias";
import "../styles/esfera.css";

/*
  Esfera 3D de tecnologias
  ------------------------
  Os ícones ficam distribuídos numa esfera que gira sozinha. A posição do
  mouse muda a direção e a velocidade; dá para arrastar para girar.
  Passar o mouse num ícone mostra o nome e pausa a rotação.
*/

const VELOCIDADE_AUTO = 0.004; // rotação sozinha (radianos por quadro)

// Distribui N pontos de forma uniforme numa esfera (espiral de Fibonacci)
function pontosNaEsfera(n) {
  const pontos = [];
  const anguloDourado = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const raio = Math.sqrt(1 - y * y);
    const theta = anguloDourado * i;
    pontos.push({ x: Math.cos(theta) * raio, y, z: Math.sin(theta) * raio });
  }
  return pontos;
}

function EsferaTecnologias() {
  const areaRef = useRef(null);
  const itensRef = useRef([]);
  const pausadoRef = useRef(false);
  const [ativo, setAtivo] = useState(null);

  useEffect(() => {
    const area = areaRef.current;
    const reduzir = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let pontos = pontosNaEsfera(TECNOLOGIAS.length);
    let velX = VELOCIDADE_AUTO; // giro em torno do eixo Y
    let velY = VELOCIDADE_AUTO * 0.4; // giro em torno do eixo X
    let alvoX = velX;
    let alvoY = velY;
    let arrastando = null;
    let animacaoId;

    function girar(ax, ay) {
      const cx = Math.cos(ax),
        sx = Math.sin(ax);
      const cy = Math.cos(ay),
        sy = Math.sin(ay);
      pontos = pontos.map(({ x, y, z }) => {
        // Rotação em Y
        const x1 = x * cx + z * sx;
        const z1 = -x * sx + z * cx;
        // Rotação em X
        const y2 = y * cy - z1 * sy;
        const z2 = y * sy + z1 * cy;
        return { x: x1, y: y2, z: z2 };
      });
    }

    function desenhar() {
      const raio = area.clientWidth * 0.38;
      pontos.forEach((p, i) => {
        const el = itensRef.current[i];
        if (!el) return;
        const escala = 0.6 + (p.z + 1) * 0.35; // atrás menor, na frente maior
        el.style.transform = `translate(-50%, -50%) translate3d(${p.x * raio}px, ${p.y * raio}px, 0) scale(${escala})`;
        el.style.opacity = String(0.35 + (p.z + 1) * 0.325);
        el.style.zIndex = String(Math.round((p.z + 1) * 100));
      });
    }

    function animar() {
      velX += (alvoX - velX) * 0.05;
      velY += (alvoY - velY) * 0.05;
      if (!pausadoRef.current && !arrastando) girar(velX, velY);
      desenhar();
      animacaoId = requestAnimationFrame(animar);
    }

    function aoMover(e) {
      const r = area.getBoundingClientRect();
      if (arrastando) {
        const dx = e.clientX - arrastando.x;
        const dy = e.clientY - arrastando.y;
        girar(dx * 0.008, -dy * 0.008);
        arrastando = { x: e.clientX, y: e.clientY };
        return;
      }
      // Distância do centro controla direção e velocidade
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      alvoX = nx * 0.03;
      alvoY = -ny * 0.03;
    }

    function aoSair() {
      alvoX = VELOCIDADE_AUTO;
      alvoY = VELOCIDADE_AUTO * 0.4;
      arrastando = null;
    }

    function aoApertar(e) {
      arrastando = { x: e.clientX, y: e.clientY };
      area.setPointerCapture(e.pointerId);
    }

    function aoSoltar() {
      arrastando = null;
    }

    area.addEventListener("pointermove", aoMover);
    area.addEventListener("pointerleave", aoSair);
    area.addEventListener("pointerdown", aoApertar);
    area.addEventListener("pointerup", aoSoltar);
    area.addEventListener("pointercancel", aoSoltar);

    desenhar();
    if (!reduzir) animacaoId = requestAnimationFrame(animar);

    return () => {
      cancelAnimationFrame(animacaoId);
      area.removeEventListener("pointermove", aoMover);
      area.removeEventListener("pointerleave", aoSair);
      area.removeEventListener("pointerdown", aoApertar);
      area.removeEventListener("pointerup", aoSoltar);
      area.removeEventListener("pointercancel", aoSoltar);
    };
  }, []);

  function destacar(i) {
    setAtivo(i);
    pausadoRef.current = i !== null;
  }

  return (
    <div className="esfera-container">
      <div className="esfera" ref={areaRef} aria-label="Tecnologias que uso">
        {TECNOLOGIAS.map(({ nome, cor, ...tec }, i) => {
          const IconeTec = tec.Icone;
          return (
            <div
              key={nome}
              className={`esfera-item ${ativo === i ? "ativo" : ""}`}
              ref={(el) => (itensRef.current[i] = el)}
              style={{ "--cor-tec": cor }}
              onPointerEnter={() => destacar(i)}
              onPointerLeave={() => destacar(null)}
            >
              <IconeTec aria-hidden="true" />
              <span className="esfera-nome">{nome}</span>
            </div>
          );
        })}
      </div>
      <p className="esfera-dica">
        {ativo !== null
          ? TECNOLOGIAS[ativo].nome
          : "Arraste ou mova o mouse para girar"}
      </p>
    </div>
  );
}

export default EsferaTecnologias;
