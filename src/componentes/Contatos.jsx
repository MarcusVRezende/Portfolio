import React, { useState } from "react";
import { LuGithub } from "react-icons/lu";
import { FaLinkedinIn, FaEnvelope, FaRegCopy, FaCheck } from "react-icons/fa";
import FundoEstrelas from "./FundoEstrelas";
import EsferaGlobo from "./EsferaGlobo";
import Footer from "./Footer";
import "../styles/contatos.css";

const EMAIL = "marcusviniciusxmvr@gmail.com";
const ASSUNTO = "Contato pelo portfólio";
// Selo acima do título (mesmo estilo do selo da home). Deixe "" para esconder.
const DISPONIBILIDADE = "Disponível para estágio";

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
          {DISPONIBILIDADE && (
            <p className="selo-status selo-contatos">
              <span className="selo-bolinha" aria-hidden="true" />
              {DISPONIBILIDADE}
            </p>
          )}
          <h2 className="titulo-contatos">
            Vamos <span className="destaque-contatos">conversar</span>?
          </h2>
          <p className="texto-contatos">
            Estou aberto a oportunidades de estágio e a novos projetos. O jeito
            mais rápido de falar comigo é por e-mail ou LinkedIn.
          </p>

          <div className="botoes-contatos">
            <a
              href={`mailto:${EMAIL}?subject=${encodeURIComponent(ASSUNTO)}`}
              className="botao-contato botao-contato-principal"
            >
              <FaEnvelope aria-hidden="true" /> Enviar e-mail
            </a>
            <button
              type="button"
              className="botao-contato botao-contato-contorno"
              onClick={copiarEmail}
              aria-live="polite"
            >
              {copiado ? (
                <>
                  <FaCheck aria-hidden="true" /> Copiado!
                </>
              ) : (
                <>
                  <FaRegCopy aria-hidden="true" /> Copiar e-mail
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
