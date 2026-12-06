import React, { useEffect, useState } from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import "../styles/navbar.css";
import { FaBars, FaTimes } from "react-icons/fa";
import BotaoTema from "./BotaoTema";
import BotaoIdioma from "./BotaoIdioma";
import { useIdioma } from "../hooks/useIdioma";

// Links da navbar. O id é o id da seção na página; o texto vem de
// nav.links em src/idioma/pt.js e en.js.
const LINKS = [{ id: "sobre" }, { id: "projetos" }, { id: "habilidades" }, { id: "contatos" }];

// A partir de quantos pixels rolados a navbar encolhe
const LIMITE_ROLAGEM = 40;

/*
  Descobre qual seção está na tela: é a última seção cujo topo já passou
  de 40% da altura da janela. No fim da página, marca a última seção
  (Contatos costuma ser baixa e nunca chega nesse ponto).
*/
function secaoVisivel() {
  const linha = window.innerHeight * 0.4;
  const noFim =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  if (noFim) return LINKS[LINKS.length - 1].id;

  let atual = "";
  LINKS.forEach(({ id }) => {
    const secao = document.getElementById(id);
    if (secao && secao.getBoundingClientRect().top <= linha) atual = id;
  });
  return atual;
}

function NavBar() {
  const { t } = useIdioma();
  const [menuAberto, setMenuAberto] = useState(false);
  const [rolou, setRolou] = useState(false);
  const [ativo, setAtivo] = useState("");

  // Encolhe a navbar e atualiza o link ativo enquanto a pessoa rola
  useEffect(() => {
    let agendado = false;

    const atualizar = () => {
      agendado = false;
      setRolou(window.scrollY > LIMITE_ROLAGEM);
      setAtivo(secaoVisivel());
    };

    const aoRolar = () => {
      if (!agendado) {
        agendado = true;
        window.requestAnimationFrame(atualizar);
      }
    };

    atualizar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    window.addEventListener("resize", aoRolar);
    return () => {
      window.removeEventListener("scroll", aoRolar);
      window.removeEventListener("resize", aoRolar);
    };
  }, []);

  // Fecha o menu do celular com Esc
  useEffect(() => {
    if (!menuAberto) return undefined;
    const aoTeclar = (evento) => {
      if (evento.key === "Escape") setMenuAberto(false);
    };
    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, [menuAberto]);

  const alterarMenu = () => setMenuAberto((aberto) => !aberto);
  const fecharMenu = () => setMenuAberto(false);

  return (
    <Navbar fixed="top" className={`navbar-completo ${rolou ? "rolada" : ""}`}>
      <Container className="navbar-container">
        <Navbar.Brand href="#home" aria-label={t.nav.logo}>
          MR<span className="logo-ponto">.</span>
        </Navbar.Brand>

        {/* Menu Desktop */}
        <Nav className="navegacao">
          {LINKS.map(({ id }) => (
            <Nav.Link
              key={id}
              href={`#${id}`}
              className={ativo === id ? "ativo" : ""}
              aria-current={ativo === id ? "location" : undefined}
            >
              {t.nav.links[id]}
            </Nav.Link>
          ))}
        </Nav>

        <div className="navbar-acoes">
          <BotaoIdioma />
          <BotaoTema />

          {/* Botão Hambúrguer */}
          <button
            className="mobile-menu-icon"
            onClick={alterarMenu}
            aria-label={menuAberto ? t.nav.fecharMenu : t.nav.abrirMenu}
            aria-expanded={menuAberto}
            aria-controls="menu-celular"
          >
            {menuAberto ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </Container>

      {/* Menu Mobile Dropdown */}
      <div
        id="menu-celular"
        className={`mobile-menu-dropdown ${menuAberto ? "show" : ""}`}
        inert={menuAberto ? undefined : true}
      >
        {LINKS.map(({ id }, indice) => (
          <a
            key={id}
            href={`#${id}`}
            className={`nav-link-mobile ${ativo === id ? "ativo" : ""}`}
            aria-current={ativo === id ? "location" : undefined}
            style={{ "--atraso": `${indice * 60}ms` }}
            onClick={fecharMenu}
          >
            {t.nav.links[id]}
          </a>
        ))}
      </div>
    </Navbar>
  );
}

export default NavBar;
