import "../styles/inicio.css";
import FundoEstrelas from "./FundoEstrelas";
import TerminalInterativo from "./TerminalInterativo";
import { useFrasesRotativas } from "../hooks/useFrasesRotativas";
import { useIdioma } from "../hooks/useIdioma";
import { FaGithub, FaLinkedinIn, FaRegFileAlt, FaChevronDown } from "react-icons/fa";

// Textos (selo, frases, botões) ficam em src/idioma/pt.js e en.js, bloco "inicio".
// Para esconder o selo, deixe inicio.status = "".

/*
  Arquivo do currículo: coloque o PDF em public/cv.pdf.
  (BASE_URL faz o link funcionar também se o site mudar de pasta.)
*/
const CV_URL = `${import.meta.env.BASE_URL}cv.pdf`;

const textoDaFrase = (frase) => frase.map(([, t]) => t).join("");

function fraseDigitada(frase, digitados) {
  let restante = digitados;
  return frase.map(([classe, texto], i) => {
    const parte = texto.slice(0, Math.max(0, restante));
    restante -= texto.length;
    return parte ? (
      <span className={classe || undefined} key={i}>
        {parte}
      </span>
    ) : null;
  });
}

// Componente separado: só ele re-renderiza a cada letra, não o topo inteiro
function SubtituloRotativo({ frases }) {
  const { indice, digitados } = useFrasesRotativas(frases.map((f) => textoDaFrase(f).length));

  return (
    <p className="subtitulo" aria-label={textoDaFrase(frases[0])}>
      {/* Versões invisíveis de todas as frases, empilhadas: reservam o
          espaço da maior para o layout não "pular" */}
      {frases.map((frase, i) => (
        <span className="subtitulo-fantasma" aria-hidden="true" key={i}>
          {fraseDigitada(frase, Infinity)}
        </span>
      ))}
      <span className="subtitulo-texto" aria-hidden="true">
        {fraseDigitada(frases[indice], digitados)}
        <span className="cursor-texto" />
      </span>
    </p>
  );
}

function Inicio() {
  const { idioma, t } = useIdioma();
  const status = t.inicio.status;
  return (
    <div className="inicio-container" id="home">
      <div className="inicio">
        <FundoEstrelas />

        <div className="inicio-conteudo">
          <div className="inicio-texto">
            {status && (
              <p className="selo-status">
                <span className="selo-bolinha" aria-hidden="true" />
                {status}
              </p>
            )}
            <p className="saudacao">{t.inicio.saudacao}</p>
            <h1 className="titulo">Marcus Rezende</h1>

            {/* key: ao trocar de idioma, recomeça a digitação do zero */}
            <SubtituloRotativo key={idioma} frases={t.inicio.frases} />

            <div className="botoes">
              <a href="#projetos">
                <button className="botao1">{t.inicio.verProjetos}</button>
              </a>
              <a href="#contatos">
                <button className="botao2">{t.inicio.contato}</button>
              </a>
            </div>

            <div className="links-rapidos">
              {/* Abre o PDF numa nova aba; o navegador já mostra e oferece baixar */}
              <a className="botao-cv" href={CV_URL} target="_blank" rel="noopener noreferrer">
                <FaRegFileAlt aria-hidden="true" /> {t.inicio.verCv}
              </a>
              <a
                className="link-social"
                href="https://www.linkedin.com/in/marcus-vrezende"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <FaLinkedinIn />
              </a>
              <a
                className="link-social"
                href="https://github.com/MarcusVRezende"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
              >
                <FaGithub />
              </a>
            </div>
          </div>

          {/* key: ao trocar de idioma, o terminal recomeça no novo idioma */}
          <TerminalInterativo key={idioma} />
        </div>
      </div>

      {/* Seta para descer até a seção Sobre */}
      <a href="#sobre" className="seta-rolar" aria-label={t.inicio.rolar}>
        <FaChevronDown />
      </a>
    </div>
  );
}
export default Inicio;
