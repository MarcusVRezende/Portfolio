import { useIdioma } from "../hooks/useIdioma";

// Botão "PT | EN" da navbar: o idioma atual fica destacado
function BotaoIdioma() {
  const { idioma, t, alternarIdioma } = useIdioma();

  return (
    <button
      type="button"
      className="botao-idioma"
      onClick={alternarIdioma}
      aria-label={t.nav.trocarIdioma}
      title={t.nav.trocarIdioma}
    >
      <span className={idioma === "pt" ? "idioma-ativo" : undefined}>PT</span>
      <span className="idioma-separador" aria-hidden="true">|</span>
      <span className={idioma === "en" ? "idioma-ativo" : undefined}>EN</span>
    </button>
  );
}

export default BotaoIdioma;
