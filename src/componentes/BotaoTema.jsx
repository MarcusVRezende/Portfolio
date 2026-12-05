import { FaMoon, FaSun } from "react-icons/fa";
import { useTema } from "../hooks/useTema";

function BotaoTema() {
  const { tema, alternarTema } = useTema();
  const escuro = tema === "dark";

  return (
    <button
      type="button"
      className="botao-tema"
      onClick={alternarTema}
      aria-label={escuro ? "Ativar tema claro" : "Ativar tema escuro"}
      title={escuro ? "Tema claro" : "Tema escuro"}
    >
      {escuro ? <FaSun /> : <FaMoon />}
    </button>
  );
}

export default BotaoTema;
