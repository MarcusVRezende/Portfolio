import React, { useState } from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import "../styles/navbar.css"; // Verifique se o nome do arquivo está em minúsculo ou maiúsculo
import { FaBars, FaTimes } from 'react-icons/fa';
import BotaoTema from "./BotaoTema";

function NavBar() {
  const [menuAberto, setMenuAberto] = useState(false);

  const alterarMenu = () => {
    setMenuAberto(!menuAberto);
  };

  const fecharMenu = () => {
    setMenuAberto(false);
  };

  return (
    <Navbar fixed="top" className="navbar-completo">
      <Container className="navbar-container">
        <Navbar.Brand href="#home" aria-label="Marcus Rezende, voltar ao início">
          MR<span className="logo-ponto">.</span>
        </Navbar.Brand>

        {/* Menu Desktop */}
        <Nav className="navegacao">
          <Nav.Link href="#sobre">Sobre</Nav.Link>
          <Nav.Link href="#projetos">Projetos</Nav.Link>
          <Nav.Link href="#habilidades">Habilidades</Nav.Link>
          <Nav.Link href="#contatos">Contatos</Nav.Link>
        </Nav>

        <div className="navbar-acoes">
          <BotaoTema />

          {/* Botão Hambúrguer */}
          <button
            className="mobile-menu-icon"
            onClick={alterarMenu}
            aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
          >
            {menuAberto ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </Container>

      {/* Menu Mobile Dropdown */}
      <div className={`mobile-menu-dropdown ${menuAberto ? "show" : ""}`}>
        <a href="#sobre" className="nav-link-mobile" onClick={fecharMenu}>Sobre</a>
        <a href="#projetos" className="nav-link-mobile" onClick={fecharMenu}>Projetos</a>
        <a href="#habilidades" className="nav-link-mobile" onClick={fecharMenu}>Habilidades</a>
        <a href="#contatos" className="nav-link-mobile" onClick={fecharMenu}>Contatos</a>
      </div>
    </Navbar>
  );
}

export default NavBar;