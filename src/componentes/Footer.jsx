import { FaHeart, FaArrowUp } from "react-icons/fa";
import "../styles/footer.css";

function Footer() {
  function voltarAoTopo(e) {
    e.preventDefault();
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduzir ? "auto" : "smooth" });
  }

  return (
    <footer className="footer">
      <p className="texto-footer">
        © 2026 Marcus Rezende | Todos os direitos reservados.
      </p>
      <a href="#home" className="voltar-topo" onClick={voltarAoTopo}>
        Voltar ao topo <FaArrowUp aria-hidden="true" />
      </a>
      <p className="frase-footer">
        Feito com <FaHeart className="icone-footer" aria-label="amor" /> em
        Brasília
      </p>
    </footer>
  );
}

export default Footer;
