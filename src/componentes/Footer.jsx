import { FaHeart, FaArrowUp } from "react-icons/fa";
import "../styles/footer.css";
import { useIdioma } from "../hooks/useIdioma";

function Footer() {
  const { t: textos } = useIdioma();
  const t = textos.footer;

  function voltarAoTopo(e) {
    e.preventDefault();
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduzir ? "auto" : "smooth" });
  }

  return (
    <footer className="footer">
      <p className="texto-footer">{t.direitos}</p>
      <a href="#home" className="voltar-topo" onClick={voltarAoTopo}>
        {t.voltarTopo} <FaArrowUp aria-hidden="true" />
      </a>
      <p className="frase-footer">
        {t.feitoCom} <FaHeart className="icone-footer" aria-label={t.amor} />{" "}
        {t.lugar}
      </p>
    </footer>
  );
}

export default Footer;
