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
  FaArrowRight,
} from "react-icons/fa";
import { RiJavascriptFill } from "react-icons/ri";
import { TbBrandCpp } from "react-icons/tb";
import { SiQlik } from "react-icons/si";
import FundoEstrelas from "./FundoEstrelas";
import { useIdioma } from "../hooks/useIdioma";
import "../styles/habilidades.css";

/*
  Cada área tem: ícone e, opcionalmente, um link (url). O título, a linha
  de "prova" (onde a habilidade foi usada) e o texto do link ficam em
  habilidades.areas, na mesma ordem, em src/idioma/pt.js e en.js.
  As tecnologias ficam só na faixa de ícones, para não repetir.
*/
const AREAS = [
  { icone: FaLaptopCode },
  { icone: FaServer },
  { icone: FaChartBar },
  { icone: FaTrophy, link: "https://codeforces.com/profile/Marcolino" },
  { icone: FaTools },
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
  const { t: textos } = useIdioma();
  const t = textos.habilidades;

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
            {t.titulo[0]}<span className="destaque-habilidades">{t.titulo[1]}</span>
          </h2>
          <p className="subtitulo-habilidades">{t.subtitulo}</p>
        </header>

        <ul className="lista-areas">
          {AREAS.map((area, indice) => {
            const Icone = area.icone;
            const texto = t.areas[indice];
            return (
              <li
                key={indice}
                className="item-area init-hidden"
                style={{ transitionDelay: `${indice * 150}ms` }}
              >
                <article className="card-area">
                  <span className="icone-area" aria-hidden="true">
                    <Icone />
                  </span>
                  <h3 className="titulo-area">{texto.titulo}</h3>
                  <p className="prova-area">{texto.prova}</p>
                  {area.link && (
                    <a
                      href={area.link}
                      className="link-area"
                      target="_blank"
                      rel="noreferrer"
                    >
                      {texto.link} <FaArrowRight aria-hidden="true" />
                    </a>
                  )}
                </article>
              </li>
            );
          })}
        </ul>

        <div className="faixa-tecnologias init-hidden">
          <h3 className="titulo-tecnologias">{t.tecnologias}</h3>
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
