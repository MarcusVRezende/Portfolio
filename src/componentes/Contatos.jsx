import React, { useState } from "react";
import { LuGithub } from "react-icons/lu";
import { FaLinkedinIn, FaEnvelope, FaRegCopy, FaCheck } from "react-icons/fa";
import FundoEstrelas from "./FundoEstrelas";
import EsferaGlobo from "./EsferaGlobo";
import Footer from "./Footer";
import "../styles/contatos.css";
import { useIdioma } from "../hooks/useIdioma";

const EMAIL = "marcusviniciusxmvr@gmail.com";
// Textos (selo, título, botões, assunto do e-mail) ficam em
// src/idioma/pt.js e en.js, bloco "contatos". Selo vazio ("") some.

const REDES = [
  {
    nome: "LinkedIn",
    url: "https://www.linkedin.com/in/marcus-vrezende",
    icone: FaLinkedinIn,
  },
  {
    nome: "GitHub",
    url: "https://github.com/MarcusVRezende",
    icone: LuGithub,
  },
];

function Contatos() {
  const { t: textos } = useIdioma();
  const t = textos.contatos;
  const [copiado, setCopiado] = useState(false);

  async function copiarEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      // Navegadores antigos ou sem permissão: copia por um campo temporário
      const campo = document.createElement("textarea");
      campo.value = EMAIL;
      document.body.appendChild(campo);
      campo.select();
      document.execCommand("copy");
      campo.remove();
    }
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  }

  return (
    <section className="contatos-container" id="contatos">
      <FundoEstrelas
        variavelCor="--estrela-sobre-rgb"
        className="fundo-estrelas-contatos"
        densidade={12000}
      />
      <EsferaGlobo className="globo-contatos" />

      <div className="contatos">
        <div className="conteudo-contatos init-hidden">
          {t.selo && (
            <p className="selo-status selo-contatos">
              <span className="selo-bolinha" aria-hidden="true" />
              {t.selo}
            </p>
          )}
          <h2 className="titulo-contatos">
            {t.titulo[0]}
            <span className="destaque-contatos">{t.titulo[1]}</span>
            {t.titulo[2]}
          </h2>
          <p className="texto-contatos">{t.texto}</p>

          <div className="botoes-contatos">
            <a
              href={`mailto:${EMAIL}?subject=${encodeURIComponent(t.assunto)}`}
              className="botao-contato botao-contato-principal"
            >
              <FaEnvelope aria-hidden="true" /> {t.enviar}
            </a>
            <button
              type="button"
              className="botao-contato botao-contato-contorno"
              onClick={copiarEmail}
              aria-live="polite"
            >
              {copiado ? (
                <>
                  <FaCheck aria-hidden="true" /> {t.copiado}
                </>
              ) : (
                <>
                  <FaRegCopy aria-hidden="true" /> {t.copiar}
                </>
              )}
            </button>
          </div>

          <ul className="redes-contatos">
            {REDES.map(({ nome, url, icone: Icone }) => (
              <li key={nome}>
                <a
                  href={url}
                  className="rede-contato"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="icone-rede" aria-hidden="true">
                    <Icone />
                  </span>
                  <span className="nome-rede">{nome}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Footer />
    </section>
  );
}

export default Contatos;
