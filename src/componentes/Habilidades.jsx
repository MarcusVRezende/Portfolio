import React from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJava,
  FaReact,
  FaDocker,
  FaPython,
  FaGitAlt,
  FaDatabase,
  FaLaptopCode,
  FaServer,
  FaChartBar,
  FaTrophy,
  FaTools,
} from "react-icons/fa";
import { RiJavascriptFill } from "react-icons/ri";
import { TbBrandCpp } from "react-icons/tb";
import { SiQlik } from "react-icons/si";
import FundoEstrelas from "./FundoEstrelas";
import "../styles/habilidades.css";

/*
  Cada área tem: ícone, título, tecnologias e uma linha de "prova"
  (onde a habilidade foi usada). Para mudar, é só editar a lista.
*/
const AREAS = [
  {
    icone: FaLaptopCode,
    titulo: "Front-end",
    tecnologias: ["React", "JavaScript", "HTML", "CSS"],
    prova: "Sites: Pincel Mágico e Recreya.",
  },
  {
    icone: FaServer,
    titulo: "Back-end",
    tecnologias: ["Python", "Java", "APIs REST"],
    prova: "Lógica de back-end, scripts e integração com APIs.",
  },
  {
    icone: FaChartBar,
    titulo: "Dados",
    tecnologias: ["Python", "SQL", "Qlik Sense"],
    prova: "Dashboards e tratamento de dados no estágio na ANTAQ.",
  },
  {
    icone: FaTrophy,
    titulo: "Programação competitiva",
    tecnologias: ["C++", "Algoritmos", "Estruturas de dados"],
    prova: "Treino de algoritmos e resolução de problemas em C++.",
  },
  {
    icone: FaTools,
    titulo: "Ferramentas",
    tecnologias: ["Git", "Docker", "Scrum"],
    prova: "Trabalho em equipe com Scrum no SeLiga e no IEEE EMBS.",
  },
];

// Faixa "Tecnologias que uso": ícones brancos que ficam laranja no hover
const TECNOLOGIAS = [
  { nome: "HTML", icone: FaHtml5 },
  { nome: "CSS", icone: FaCss3Alt },
  { nome: "JavaScript", icone: RiJavascriptFill },
  { nome: "React", icone: FaReact },
  { nome: "Python", icone: FaPython },
  { nome: "Java", icone: FaJava },
  { nome: "C++", icone: TbBrandCpp },
  { nome: "SQL", icone: FaDatabase },
  { nome: "Qlik Sense", icone: SiQlik },
  { nome: "Docker", icone: FaDocker },
  { nome: "Git", icone: FaGitAlt },
];

function Habilidades() {
  return (
    <section className="habilidades-container" id="habilidades">
      <FundoEstrelas
        variavelCor="--estrela-sobre-rgb"
        className="fundo-estrelas-habilidades"
        densidade={5000}
      />

      <div className="habilidades">
        <header className="cabecalho-habilidades init-hidden">
          <h2 className="titulo-habilidades">
            Minhas <span className="destaque-habilidades">habilidades</span>
          </h2>
          <p className="subtitulo-habilidades">
            Do front-end aos dados, o que uso no dia a dia.
          </p>
        </header>

        <ul className="lista-areas">
          {AREAS.map((area, indice) => {
            const Icone = area.icone;
            return (
              <li
                key={area.titulo}
                className="item-area init-hidden"
                style={{ transitionDelay: `${indice * 150}ms` }}
              >
                <article className="card-area">
                  <span className="icone-area" aria-hidden="true">
                    <Icone />
                  </span>
                  <h3 className="titulo-area">{area.titulo}</h3>
                  <ul className="tags-area" aria-label="Tecnologias">
                    {area.tecnologias.map((tecnologia) => (
                      <li key={tecnologia} className="tag-area">
                        {tecnologia}
                      </li>
                    ))}
                  </ul>
                  <p className="prova-area">{area.prova}</p>
                </article>
              </li>
            );
          })}
        </ul>

        <div className="faixa-tecnologias init-hidden">
          <h3 className="titulo-tecnologias">Tecnologias que uso</h3>
          <ul className="lista-tecnologias">
            {TECNOLOGIAS.map(({ nome, icone: Icone }) => (
              <li key={nome} className="tecnologia">
                <Icone className="icone-tecnologia" aria-hidden="true" />
                <span className="nome-tecnologia">{nome}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Habilidades;
