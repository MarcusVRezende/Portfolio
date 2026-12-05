import "../styles/inicio.css";
import FundoEstrelas from "./FundoEstrelas";
import CardCodigo from "./CardCodigo";

function Inicio() {
  return (
    <div className="inicio-container" id="home">
      <div className="inicio">
        <FundoEstrelas />

        <div className="inicio-conteudo">
          <div className="inicio-texto">
            <h1 className="titulo">Marcus Rezende</h1>
            <p className="subtitulo">
              Construindo <span className="destacado">soluções</span> do zero
              ao deploy
            </p>

            <div className="botoes">
              <a href="#projetos">
                <button className="botao1">Ver Projetos</button>
              </a>
              <a href="#contatos">
                <button className="botao2">Entre em contato</button>
              </a>
            </div>
          </div>

          <CardCodigo />
        </div>
      </div>
    </div>
  );
}
export default Inicio;
