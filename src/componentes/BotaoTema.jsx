import { FaMoon, FaSun } from "react-icons/fa";
import { useTema } from "../hooks/useTema";
import { useIdioma } from "../hooks/useIdioma";

function BotaoTema() {
  const { tema, alternarTema } = useTema();
  const { t } = useIdioma();
  const escuro = tema === "dark";

  return (
    <button
      type="button"
      className="botao-tema"
      onClick={alternarTema}
      aria-label={escuro ? t.nav.ativarClaro : t.nav.ativarEscuro}
      title={escuro ? t.nav.temaClaro : t.nav.temaEscuro}
    >
      {escuro ? <FaSun /> : <FaMoon />}
    </button>
  );
}

export default BotaoTema;
