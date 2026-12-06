import { useCallback, useEffect, useRef, useState } from "react";
import "../styles/card-codigo.css";
import "../styles/terminal.css";

/*
  Terminal interativo
  -------------------
  O visitante digita comandos (ou clica nos atalhos) e o terminal responde.
  Para mudar textos ou adicionar comandos, edite o objeto COMANDOS abaixo.
  Cada comando devolve uma lista de linhas; uma linha pode ser texto ou
  { texto, link } para virar link clicável, ou { texto, classe } para cor.
*/

const PROJETOS = [
  { nome: "Pincel Mágico", desc: "site oficial de uma empresa de animação de eventos", link: "https://pincelmagicoanimacoes.com.br" },
  { nome: "SeLiga", desc: "checagem de notícias (projeto da faculdade)", link: "https://seliga-portal.onrender.com" },
  { nome: "Recreya", desc: "site institucional em React + Tailwind", link: "https://marcusvrezende.github.io/recreya/" },
];

// Resumo em formato de código, com cores por tipo (classes tk-* em card-codigo.css)
const PERFIL = [
  [["kw", "const "], ["var", "marcus"], ["op", " = {"]],
  [["prop", "  cargo"], ["op", ": "], ["str", '"Dev Full Stack"'], ["op", ","]],
  [["prop", "  formacao"], ["op", ": "], ["str", '"Engenharia de Software · UnB"'], ["op", ","]],
  [["prop", "  stack"], ["op", ": ["], ["str", '"React"'], ["op", ", "], ["str", '"JavaScript"'], ["op", ","]],
  [["str", '          "Java"'], ["op", ", "], ["str", '"Python"'], ["op", ", "], ["str", '"Docker"'], ["op", "],"]],
  [["prop", "  foco"], ["op", ": "], ["str", '"do zero ao deploy"'], ["op", ","]],
  [["prop", "  disponivel"], ["op", ": "], ["kw", "true"], ["op", ","]],
  [["op", "};"]],
];

// Comando digitado sozinho quando a página abre
const COMANDO_INICIAL = "cat marcus.js";

const COMANDOS = {
  perfil: {
    desc: "resumo em código",
    run: () => PERFIL.map((tokens) => ({ tokens })),
  },
  help: {
    desc: "lista os comandos",
    run: () => [
      "Comandos disponíveis:",
      ...Object.entries(COMANDOS)
        .filter(([, c]) => !c.oculto)
        .map(([nome, c]) => ({ texto: `  ${nome.padEnd(12)} ${c.desc}`, classe: "t-dim" })),
    ],
  },
  sobre: {
    desc: "quem sou eu",
    run: () => [
      "Marcus Rezende, estudante de Engenharia de Software",
      "na Universidade de Brasília (UnB) e dev Full Stack.",
      "Hoje focado em front-end: interfaces intuitivas e",
      "performáticas, do zero ao deploy.",
    ],
  },
  projetos: {
    desc: "meus projetos",
    run: () => PROJETOS.flatMap((p, i) => [
      { texto: `${i + 1}. ${p.nome}`, classe: "t-destaque" },
      { texto: `   ${p.desc}`, classe: "t-dim" },
      { texto: `   ${p.link.replace("https://", "")}`, link: p.link },
    ]),
  },
  habilidades: {
    desc: "tecnologias que uso",
    run: () => [
      { texto: "front:  HTML · CSS · JavaScript · React", classe: "t-destaque" },
      { texto: "back:   Java · Python · C++", classe: "t-destaque" },
      { texto: "infra:  Docker", classe: "t-destaque" },
    ],
  },
  contato: {
    desc: "como falar comigo",
    run: () => [
      { texto: "email     marcusviniciusxmvr@gmail.com", link: "mailto:marcusviniciusxmvr@gmail.com" },
      { texto: "github    github.com/MarcusVRezende", link: "https://github.com/MarcusVRezende" },
      { texto: "linkedin  linkedin.com/in/marcus-vrezende", link: "https://www.linkedin.com/in/marcus-vrezende" },
      { texto: "insta     @marcus_rezende_", link: "https://www.instagram.com/marcus_rezende_/" },
    ],
  },
  tema: {
    desc: "alterna tema claro/escuro",
    run: () => {
      // Usa o mesmo botão da navbar, assim o ícone dele fica certo
      document.querySelector(".botao-tema")?.click();
      return [{ texto: "Tema alterado ✨", classe: "t-ok" }];
    },
  },
  clear: { desc: "limpa a tela", run: () => null },
  "cat marcus.js": { oculto: true, run: () => COMANDOS.perfil.run() },
  whoami: { oculto: true, run: () => ["visitante 👋 (mas pode me chamar pelo contato)"] },
  ls: { oculto: true, run: () => [{ texto: "marcus.js  sobre.txt  projetos/  habilidades.md  contato.vcf", classe: "t-destaque" }] },
  sudo: { oculto: true, run: () => [{ texto: "Permissão negada. Boa tentativa 😄", classe: "t-erro" }] },
};

const ATALHOS = ["sobre", "projetos", "habilidades", "contato"];

// Aparece depois do resumo inicial
const DICA = [
  { texto: "Digite 'help' para ver os comandos ou clique abaixo.", classe: "t-dim" },
];

function Linha({ linha }) {
  if (typeof linha === "string") return <div>{linha}</div>;
  if (linha.tokens) {
    return (
      <div>
        {linha.tokens.map(([tipo, texto], i) => (
          <span className={`tk-${tipo}`} key={i}>
            {texto}
          </span>
        ))}
      </div>
    );
  }
  if (linha.link) {
    return (
      <div>
        <a className="t-link" href={linha.link} target="_blank" rel="noopener noreferrer">
          {linha.texto}
        </a>
      </div>
    );
  }
  return <div className={linha.classe}>{linha.texto}</div>;
}

const MS_POR_LINHA = 90; // tempo entre uma linha e outra da resposta

// Mostra as linhas de uma resposta uma por uma
function SaidaAnimada({ linhas, aoAvancar }) {
  const [mostradas, setMostradas] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? linhas.length : 0,
  );

  useEffect(() => {
    if (mostradas >= linhas.length) return;
    const id = setTimeout(() => setMostradas((n) => n + 1), MS_POR_LINHA);
    return () => clearTimeout(id);
  }, [mostradas, linhas.length]);

  useEffect(() => {
    aoAvancar?.();
  }, [mostradas, aoAvancar]);

  return (
    <div className="terminal-saida">
      {linhas.slice(0, mostradas).map((l, j) => (
        <Linha linha={l} key={j} />
      ))}
    </div>
  );
}

function TerminalInterativo() {
  const [historico, setHistorico] = useState([]);
  const [entrada, setEntrada] = useState("");
  const [comandosUsados, setComandosUsados] = useState([]);
  const [posicao, setPosicao] = useState(-1); // navegação com ↑ ↓
  const corpoRef = useRef(null);
  const inputRef = useRef(null);

  // Ao abrir, "digita" o comando inicial sozinho e mostra o resumo.
  // Se o visitante começar a digitar antes, a digitação automática para.
  const autoRef = useRef(true);
  useEffect(() => {
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let i = 0;
    let id;
    function terminar() {
      setEntrada("");
      setHistorico([
        { tipo: "cmd", texto: COMANDO_INICIAL },
        { tipo: "saida", linhas: [...COMANDOS.perfil.run(), ...DICA] },
      ]);
      autoRef.current = false;
    }
    if (reduzir) {
      terminar();
      return;
    }
    const inicio = setTimeout(() => {
      id = setInterval(() => {
        if (!autoRef.current) return clearInterval(id);
        i += 1;
        setEntrada(COMANDO_INICIAL.slice(0, i));
        if (i >= COMANDO_INICIAL.length) {
          clearInterval(id);
          setTimeout(() => autoRef.current && terminar(), 350);
        }
      }, 70);
    }, 900);
    return () => {
      clearTimeout(inicio);
      clearInterval(id);
    };
  }, []);

  // Rola para o fim sempre que aparece algo novo (só dentro do terminal)
  const rolarParaFim = useCallback(() => {
    const corpo = corpoRef.current;
    if (corpo) corpo.scrollTop = corpo.scrollHeight;
  }, []);
  useEffect(rolarParaFim, [historico, rolarParaFim]);

  function executar(texto) {
    if (autoRef.current) {
      // Visitante agiu antes da digitação automática acabar
      autoRef.current = false;
      setHistorico([{ tipo: "saida", linhas: DICA }]);
    }
    const cmd = texto.trim().toLowerCase();
    if (!cmd) return;
    setComandosUsados((lista) => [...lista, cmd]);
    setPosicao(-1);

    if (cmd === "clear") {
      setHistorico([]);
      return;
    }
    const comando = COMANDOS[cmd];
    const linhas = comando
      ? comando.run()
      : [{ texto: `comando não encontrado: ${cmd}. Tente 'help'.`, classe: "t-erro" }];
    setHistorico((h) => [...h, { tipo: "cmd", texto: cmd }, { tipo: "saida", linhas }]);
  }

  function aoTeclar(e) {
    if (e.key === "Enter") {
      executar(entrada);
      setEntrada("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!comandosUsados.length) return;
      const nova = posicao === -1 ? comandosUsados.length - 1 : Math.max(0, posicao - 1);
      setPosicao(nova);
      setEntrada(comandosUsados[nova]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (posicao === -1) return;
      const nova = posicao + 1;
      if (nova >= comandosUsados.length) {
        setPosicao(-1);
        setEntrada("");
      } else {
        setPosicao(nova);
        setEntrada(comandosUsados[nova]);
      }
    } else if (e.key === "Tab") {
      // Autocompletar
      const parcial = entrada.trim().toLowerCase();
      const opcoes = Object.keys(COMANDOS).filter((c) => !COMANDOS[c].oculto && c.startsWith(parcial));
      if (parcial && opcoes.length === 1) {
        e.preventDefault();
        setEntrada(opcoes[0]);
      }
    }
  }

  return (
    <div
      className="card-codigo terminal"
      onClick={() => inputRef.current?.focus({ preventScroll: true })}
    >
      <div className="card-codigo-barra">
        <span className="bolinha vermelha" />
        <span className="bolinha amarela" />
        <span className="bolinha verde" />
        <span className="card-codigo-arquivo">marcus@portfolio: ~</span>
      </div>

      <div className="terminal-corpo" ref={corpoRef} aria-live="polite">
        {historico.map((item, i) =>
          item.tipo === "cmd" ? (
            <div key={i} className="terminal-cmd">
              <span className="t-prompt">❯</span> {item.texto}
            </div>
          ) : (
            item.linhas && (
              <SaidaAnimada key={i} linhas={item.linhas} aoAvancar={rolarParaFim} />
            )
          ),
        )}

        <div className="terminal-entrada">
          <span className="t-prompt">❯</span>
          <input
            ref={inputRef}
            value={entrada}
            onChange={(e) => {
              if (autoRef.current) {
                autoRef.current = false;
                setHistorico([{ tipo: "saida", linhas: DICA }]);
                setEntrada(e.nativeEvent.data ?? ""); // só o que o visitante digitou
                return;
              }
              setEntrada(e.target.value);
            }}
            onKeyDown={aoTeclar}
            aria-label="Digite um comando do terminal"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck="false"
            placeholder="help"
          />
        </div>
      </div>

      <div className="terminal-atalhos">
        {ATALHOS.map((cmd) => (
          <button
            type="button"
            key={cmd}
            // Não tira o foco do campo de digitação (evita a página rolar)
            onMouseDown={(e) => e.preventDefault()}
            onClick={(e) => {
              e.stopPropagation();
              executar(cmd);
              inputRef.current?.focus({ preventScroll: true });
            }}
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}

export default TerminalInterativo;
