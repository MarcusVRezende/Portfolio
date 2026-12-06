import { FaGraduationCap, FaBriefcase, FaMapMarkerAlt, FaRocket } from "react-icons/fa";
import foto from "../assets/Foto-minha.jpg";
import "../styles/sobre.css";

/*
  Seção Sobre
  -----------
  À esquerda: foto e fatos rápidos. À direita: texto curto e linha do tempo.
  Os dados vêm do CV (public/cv.pdf). Para atualizar, mude só as listas
  abaixo; o layout se ajusta sozinho.
*/

const FATOS = [
  { icone: FaGraduationCap, titulo: "Eng. de Software", detalhe: "UnB · 7º semestre concluído" },
  { icone: FaBriefcase, titulo: "Estágio em TI/Dados", detalhe: "ANTAQ" },
  { icone: FaMapMarkerAlt, titulo: "Brasília", detalhe: "DF, Brasil" },
  { icone: FaRocket, titulo: "3 projetos", detalhe: "neste portfólio" },
];

// Da mais antiga para a mais recente, para mostrar a evolução
const LINHA_DO_TEMPO = [
  {
    periodo: "ago 2023",
    titulo: "Entrada na UnB",
    lugar: "Engenharia de Software",
    descricao: "Início do bacharelado em Engenharia de Software na Universidade de Brasília.",
  },
  {
    periodo: "set 2024 – jul 2025",
    titulo: "Equipe Titans",
    lugar: "Robótica",
    descricao: "Membro de uma equipe de competição de robótica.",
  },
  {
    periodo: "2024 – 2025",
    titulo: "Desenvolvedor Web Freelancer",
    lugar: "Recreya e Pincel Mágico",
    descricao: "Sites em React e Bootstrap, responsivos e pensados primeiro para o celular.",
  },
  {
    periodo: "nov 2024 – nov 2026",
    titulo: "Membro do IEEE EMBS",
    lugar: "UnB",
    descricao: "Interfaces e scripts para o projeto H2H, em equipe multidisciplinar com Scrum.",
  },
  {
    periodo: "jun 2026 – hoje",
    titulo: "Estagiário de TI / Dados",
    lugar: "ANTAQ",
    descricao: "Dashboards em Qlik Sense e Oracle APEX e tratamento de dados em SQL.",
    atual: true,
  },
];

function Sobre() {
  return (
    <section className="sobre-container" id="sobre">
      <div className="sobre">
        <div className="sobre-coluna-perfil init-hidden">
          <div className="moldura-foto">
            <img
              src={foto}
              alt="Foto de Marcus Rezende"
              className="foto-sobre"
              loading="lazy"
            />
          </div>

          <ul className="fatos-sobre">
            {FATOS.map(({ icone: Icone, titulo, detalhe }) => (
              <li className="fato" key={titulo}>
                <Icone className="fato-icone" aria-hidden="true" />
                <span className="fato-titulo">{titulo}</span>
                <span className="fato-detalhe">{detalhe}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="sobre-coluna-texto">
          <h2 className="titulo-sobre">
            Sobre <span className="destaque-sobre">mim</span>
          </h2>

          <div className="texto-sobre init-hidden">
            <p>
              Sou estudante de Engenharia de Software na UnB e desenvolvedor
              Full Stack. Gosto de levar uma ideia do zero até o deploy, com
              React no front-end e Python, SQL e APIs REST no back-end.
            </p>
            <p>
              Hoje estagio em TI e Dados na ANTAQ, criando dashboards e tratando
              dados que apoiam decisões. Antes, desenvolvi sites como freelancer
              e participei do IEEE EMBS na UnB.
            </p>
            <p>
              Estou em busca de oportunidades para crescer como desenvolvedor e
              encarar desafios em produtos reais.
            </p>
          </div>

          <h3 className="subtitulo-sobre">Minha trajetória</h3>
          <ol className="linha-do-tempo init-hidden">
            {LINHA_DO_TEMPO.map((item, indice) => (
              <li
                className={`marco ${item.atual ? "marco-atual" : ""}`}
                key={item.titulo}
                style={{ "--ordem": indice }}
              >
                <span className="marco-periodo">{item.periodo}</span>
                <h4 className="marco-titulo">
                  {item.titulo} <span className="marco-lugar">· {item.lugar}</span>
                </h4>
                <p className="marco-descricao">{item.descricao}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Sobre;
