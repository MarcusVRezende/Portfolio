import React from "react";
import "../styles/projetos.css";
import { FaGithub, FaExternalLinkAlt, FaArrowRight } from "react-icons/fa";
import FundoEstrelas from "./FundoEstrelas";
import { useIdioma } from "../hooks/useIdioma";

/*
  PRINTS DOS PROJETOS
  -------------------
  Cada projeto usa um print só. Para trocar, salve o arquivo novo na pasta do
  projeto (src/assets/projetos-fotos/<pasta>/) e mude só a linha do import.

  Dica: tire um print da PÁGINA INTEIRA (bem alto, ~1440px de largura).
  No hover o card mostra o topo e vai rolando devagar até o fim da página.
  Um print do tamanho da tela também funciona, só não rola.
  (Chrome: F12 > Ctrl+Shift+P > "Capture full size screenshot")
*/
import printPincel from "../assets/projetos-fotos/pincel-magico/pagina-inteira.webp";
import printSeLiga from "../assets/projetos-fotos/seLiga/pagina-inteira.webp";
import printRecreya from "../assets/projetos-fotos/recreya/pagina-inteira.webp";

// Para adicionar um projeto, inclua mais um item aqui e o papel/descrição
// dele em projetos.lista, na mesma posição, em src/idioma/pt.js e en.js.
// "codigo" é opcional: sem ele, o botão "Código" não aparece.
const PROJETOS = [
  {
    nome: "Pincel Mágico",
    stack: ["React", "Bootstrap"],
    site: "https://pincelmagicoanimacoes.com.br",
    codigo: "https://github.com/MarcusVRezende/Pincel-Magico",
    print: printPincel,
  },
  {
    nome: "SeLiga",
    stack: ["React", "JavaScript"],
    site: "https://seliga-portal.onrender.com",
    codigo: "https://github.com/unb-mds/2025-2-SeLiga",
    print: printSeLiga,
  },
  {
    nome: "Recreya",
    stack: ["React", "Tailwind CSS"],
    site: "https://marcusvrezende.github.io/recreya/",
    codigo: "https://github.com/MarcusVRezende/recreya",
    print: printRecreya,
  },
];

function Projetos() {
  const { t: textos } = useIdioma();
  const t = textos.projetos;

  return (
    <section className="projetos-container" id="projetos">
      <FundoEstrelas
        variavelCor="--estrela-sobre-rgb"
        className="fundo-estrelas-projetos"
        densidade={5000}
      />

      <div className="projetos">
        <header className="cabecalho-projetos init-hidden">
          <h2 className="titulo-projetos">
            {t.titulo[0]}<span className="destaque-projetos">{t.titulo[1]}</span>
          </h2>
          <p className="subtitulo-projetos">{t.subtitulo}</p>
        </header>

        <ul className="lista-projetos">
          {PROJETOS.map((projeto, indice) => (
            <li
              key={projeto.nome}
              className="item-projeto init-hidden"
              style={{ transitionDelay: `${indice * 150}ms` }}
            >
              <article className="card-projeto">
                <a
                  href={projeto.site}
                  className="moldura-print"
                  target="_blank"
                  rel="noreferrer"
                  aria-label={t.abrirSite(projeto.nome)}
                >
                  <img
                    src={projeto.print}
                    alt={t.printAlt(projeto.nome)}
                    className="print-projeto"
                    loading="lazy"
                  />
                </a>

                <div className="corpo-projeto">
                  <span className="papel-projeto">{t.lista[indice].papel}</span>
                  <h3 className="nome-projeto">{projeto.nome}</h3>
                  <p className="descricao-projeto">{t.lista[indice].descricao}</p>

                  <ul className="tags-projeto" aria-label={t.tecnologias}>
                    {projeto.stack.map((tecnologia) => (
                      <li key={tecnologia} className="tag-projeto">
                        {tecnologia}
                      </li>
                    ))}
                  </ul>

                  <div className="botoes-projeto">
                    <a
                      href={projeto.site}
                      className="botao-projeto botao-projeto-principal"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <FaExternalLinkAlt aria-hidden="true" /> {t.verSite}
                    </a>
                    {projeto.codigo && (
                      <a
                        href={projeto.codigo}
                        className="botao-projeto botao-projeto-contorno"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <FaGithub aria-hidden="true" /> {t.codigo}
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <div className="mais-projetos init-hidden">
          <a
            href="https://github.com/MarcusVRezende"
            className="link-mais-projetos"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub aria-hidden="true" /> {t.maisProjetos}{" "}
            <FaArrowRight aria-hidden="true" className="seta-mais-projetos" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projetos;
