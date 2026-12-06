import "../styles/inicio.css";
import FundoEstrelas from "./FundoEstrelas";
import CardCodigo from "./CardCodigo";
import TerminalInterativo from "./TerminalInterativo";
import EsferaTecnologias from "./EsferaTecnologias";
import ConstelacaoSkills from "./ConstelacaoSkills";
import { useFrasesRotativas } from "../hooks/useFrasesRotativas";
import { FaGithub, FaLinkedinIn, FaRegFileAlt } from "react-icons/fa";

// Selo acima do nome. Mude o texto ou deixe vazio ("") para esconder.
const STATUS = "Aberto a novas oportunidades";

/*
  Arquivo do currículo: coloque o PDF em public/cv.pdf.
  (BASE_URL faz o link funcionar também se o site mudar de pasta.)
*/
const CV_URL = `${import.meta.env.BASE_URL}cv.pdf`;

/*
  Frases que vão se alternando abaixo do nome.
  Cada frase é uma lista de pedaços [classe, texto]; use "destacado" para
  a palavra em azul. Para adicionar, remover ou mudar frases, edite aqui.
*/
const FRASES = [
  [["", "Construindo "], ["destacado", "soluções"], ["", " do zero ao deploy"]],
  [["", "Estudante de "], ["destacado", "Engenharia de Software"], ["", " na UnB"]],
  [["", "Transformando "], ["destacado", "ideias"], ["", " em projetos reais"]],
];

/*
  O que aparece à direita do texto. Para testar outra versão, troque o nome
  em LADO_DIREITO: "terminal", "esfera", "constelacao" ou "codigo"
  (o card de código anterior).
*/
const LADO_DIREITO = "terminal";
const OPCOES_LADO_DIREITO = {
  codigo: CardCodigo,
  terminal: TerminalInterativo,
  esfera: EsferaTecnologias,
  constelacao: ConstelacaoSkills,
};

const textoDaFrase = (frase) => frase.map(([, t]) => t).join("");
const TAMANHOS = FRASES.map((f) => textoDaFrase(f).length);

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
function SubtituloRotativo() {
  const { indice, digitados } = useFrasesRotativas(TAMANHOS);

  return (
    <p className="subtitulo" aria-label={textoDaFrase(FRASES[0])}>
      {/* Versões invisíveis de todas as frases, empilhadas: reservam o
          espaço da maior para o layout não "pular" */}
      {FRASES.map((frase, i) => (
        <span className="subtitulo-fantasma" aria-hidden="true" key={i}>
          {fraseDigitada(frase, Infinity)}
        </span>
      ))}
      <span className="subtitulo-texto" aria-hidden="true">
        {fraseDigitada(FRASES[indice], digitados)}
        <span className="cursor-texto" />
      </span>
    </p>
  );
}

function Inicio() {
  const LadoDireito = OPCOES_LADO_DIREITO[LADO_DIREITO];

  return (
    <div className="inicio-container" id="home">
      <div className="inicio">
        <FundoEstrelas />

        <div className="inicio-conteudo">
          <div className="inicio-texto">
            {STATUS && (
              <p className="selo-status">
                <span className="selo-bolinha" aria-hidden="true" />
                {STATUS}
              </p>
            )}
            <p className="saudacao">Olá, eu sou</p>
            <h1 className="titulo">Marcus Rezende</h1>

            <SubtituloRotativo />

            <div className="botoes">
              <a href="#projetos">
                <button className="botao1">Ver Projetos</button>
              </a>
              <a href="#contatos">
                <button className="botao2">Entre em contato</button>
              </a>
            </div>

            <div className="links-rapidos">
              {/* Abre o PDF numa nova aba; o navegador já mostra e oferece baixar */}
              <a className="botao-cv" href={CV_URL} target="_blank" rel="noopener noreferrer">
                <FaRegFileAlt aria-hidden="true" /> Ver CV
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

          <LadoDireito />
        </div>
      </div>
    </div>
  );
}
export default Inicio;
