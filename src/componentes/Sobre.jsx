import { FaGraduationCap, FaBriefcase, FaMapMarkerAlt, FaCode, FaRegFileAlt } from "react-icons/fa";
import foto from "../assets/Foto-minha.jpg";
import FundoEstrelas from "./FundoEstrelas";
import "../styles/sobre.css";
import { useIdioma } from "../hooks/useIdioma";

/*
  Seção Sobre
  -----------
  À esquerda: foto e fatos rápidos. À direita: texto curto e linha do tempo.
  Os dados vêm do CV (public/cv.pdf). Os textos ficam em src/idioma/pt.js
  e en.js (bloco "sobre"); o layout se ajusta sozinho.
*/

// Ícones dos fatos rápidos, na ordem de sobre.fatos em src/idioma/pt.js e en.js
const ICONES_FATOS = [FaGraduationCap, FaBriefcase, FaMapMarkerAlt, FaCode];

// Tecnologias que aparecem embaixo dos fatos rápidos (do CV)
const STACK = ["React", "JavaScript", "Python", "SQL", "Java", "Docker", "Git"];

const CV_URL = `${import.meta.env.BASE_URL}cv.pdf`;

// A linha do tempo fica em sobre.linhaDoTempo (pt.js e en.js).
// O último marco é o atual (bolinha laranja).

function Sobre() {
  const { t: textos } = useIdioma();
  const t = textos.sobre;
  const linhaDoTempo = t.linhaDoTempo;

  return (
    <section className="sobre-container" id="sobre">
      {/* Mesmo fundo interativo da home, com estrelas cinza */}
      {/* densidade 5000: cerca de um terço das estrelas da home */}
      <FundoEstrelas
        variavelCor="--estrela-sobre-rgb"
        className="fundo-estrelas-sobre"
        densidade={5000}
      />
      <div className="sobre">
        <div className="sobre-coluna-perfil init-hidden">
          <div className="moldura-foto">
            <img
              src={foto}
              alt={t.fotoAlt}
              className="foto-sobre"
              loading="lazy"
            />
          </div>

          <ul className="fatos-sobre">
            {t.fatos.map(({ titulo, detalhe }, indice) => {
              const Icone = ICONES_FATOS[indice];
              return (
                <li className="fato" key={indice}>
                  <Icone className="fato-icone" aria-hidden="true" />
                  <span className="fato-titulo">{titulo}</span>
                  <span className="fato-detalhe">{detalhe}</span>
                </li>
              );
            })}
          </ul>

        </div>

        <div className="sobre-coluna-texto">
          <h2 className="titulo-sobre">
            {t.titulo[0]}<span className="destaque-sobre">{t.titulo[1]}</span>
          </h2>

          <div className="texto-sobre init-hidden">
            {t.paragrafos.map((paragrafo) => (
              <p key={paragrafo}>{paragrafo}</p>
            ))}
          </div>

          <div className="stack-sobre init-hidden">
            <span className="stack-rotulo">{t.stack}</span>
            <ul className="stack-tags">
              {STACK.map((tecnologia) => (
                <li className="stack-tag" key={tecnologia}>
                  {tecnologia}
                </li>
              ))}
            </ul>
            <a
              className="botao-cv-sobre"
              href={CV_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaRegFileAlt aria-hidden="true" /> {t.verCv}
            </a>
          </div>
        </div>

        {/* Trajetória na largura toda: horizontal no computador, vertical no celular */}
        <div className="sobre-trajetoria">
          <h3 className="subtitulo-sobre">{t.trajetoria}</h3>
          <ol
            className="linha-do-tempo init-hidden"
            style={{ "--total-marcos": linhaDoTempo.length }}
          >
            {linhaDoTempo.map((item, indice) => (
              <li
                className={`marco ${indice === linhaDoTempo.length - 1 ? "marco-atual" : ""}`}
                key={indice}
                style={{ "--ordem": indice }}
              >
                <div className="marco-conteudo">
                  <span className="marco-periodo">{item.periodo}</span>
                  <h4 className="marco-titulo">
                    {item.titulo} <span className="marco-lugar">{item.lugar}</span>
                  </h4>
                  <p className="marco-descricao">{item.descricao}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Sobre;
