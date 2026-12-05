import "../styles/inicio.css";
import FundoEstrelas from "./FundoEstrelas";

function Inicio() {
  return (
    <div className="inicio-container" id="home">
      <div className="inicio">
        <FundoEstrelas />
        <div className="texto-icicio">
          <h1 className="titulo">Portfólio</h1>
          <p className="texto">
            Construindo <span className="destacado">soluções</span>
            do zero ao deploy
          </p>
        </div>
        <div className="botoes">
          <a href="#projetos">
            <button className="botao1">Ver Projetos</button>
          </a>
          <a href="#contatos">
            <button className="botao2">Entre em contato</button>
          </a>
        </div>
      </div>
    </div>
  );
}
export default Inicio;
