import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useIdioma } from "../hooks/useIdioma";
import "../styles/card-codigo.css";
import "../styles/terminal.css";

/*
  Terminal interativo
  -------------------
  O visitante digita comandos (ou clica nos atalhos) e o terminal responde.
  Os textos ficam em src/idioma/pt.js e en.js; para adicionar comandos,
  edite criarComandos abaixo.
*/

// Textos do terminal: src/idioma/pt.js e en.js, bloco "terminal"
const PROJETOS = [
  { nome: "Pincel Mágico", link: "https://pincelmagicoanimacoes.com.br" },
  { nome: "SeLiga", link: "https://seliga-portal.onrender.com" },
  { nome: "Recreya", link: "https://marcusvrezende.github.io/recreya/" },
];

// Resumo em formato de código, com cores por tipo (classes tk-* em card-codigo.css)
function criarPerfil(p) {
  return [
    [["kw", "const "], ["var", "marcus"], ["op", " = {"]],
    [["prop", `  ${p.cargo}`], ["op", ": "], ["str", `"${p.cargoValor}"`], ["op", ","]],
    [["prop", `  ${p.formacao}`], ["op", ": "], ["str", `"${p.formacaoValor}"`], ["op", ","]],
    [["prop", "  stack"], ["op", ": ["], ["str", '"React"'], ["op", ", "], ["str", '"JavaScript"'], ["op", ","]],
    [["str", '          "Java"'], ["op", ", "], ["str", '"Python"'], ["op", ", "], ["str", '"Docker"'], ["op", "],"]],
    [["prop", `  ${p.foco}`], ["op", ": "], ["str", `"${p.focoValor}"`], ["op", ","]],
    [["prop", `  ${p.disponivel}`], ["op", ": "], ["kw", "true"], ["op", ","]],
    [["op", "};"]],
  ];
}

const COMANDO_INICIAL = "cat marcus.js";

/*
  Monta os comandos no idioma atual. Os nomes vêm de terminal.nomes
  (ex.: "sobre" em português, "about" em inglês).
  Cada comando devolve uma lista de linhas; uma linha pode ser texto ou
  { texto, link } para virar link clicável, ou { texto, classe } para cor.
*/
function criarComandos(t) {
  const n = t.nomes;
  const d = t.descricoes;
  const perfil = () => criarPerfil(t.perfil).map((tokens) => ({ tokens }));
  const comandos = {
    [n.perfil]: { desc: d.perfil, run: perfil },
    help: {
      desc: d.help,
      run: () => [
        t.comandosDisponiveis,
        ...Object.entries(comandos)
          .filter(([, c]) => !c.oculto)
          .map(([nome, c]) => ({ texto: `  ${nome.padEnd(12)} ${c.desc}`, classe: "t-dim" })),
      ],
    },
    [n.sobre]: { desc: d.sobre, run: () => t.sobre },
    [n.projetos]: {
      desc: d.projetos,
      run: () => PROJETOS.flatMap((p, i) => [
        { texto: `${i + 1}. ${p.nome}`, classe: "t-destaque" },
        { texto: `   ${t.projetos[i]}`, classe: "t-dim" },
        { texto: `   ${p.link.replace("https://", "")}`, link: p.link },
      ]),
    },
    [n.habilidades]: {
      desc: d.habilidades,
      run: () => [
        { texto: "front:  HTML · CSS · JavaScript · React", classe: "t-destaque" },
        { texto: "back:   Java · Python · C++", classe: "t-destaque" },
        { texto: "infra:  Docker", classe: "t-destaque" },
      ],
    },
    [n.contato]: {
      desc: d.contato,
      run: () => [
        { texto: "email     marcusviniciusxmvr@gmail.com", link: "mailto:marcusviniciusxmvr@gmail.com" },
        { texto: "github    github.com/MarcusVRezende", link: "https://github.com/MarcusVRezende" },
        { texto: "linkedin  linkedin.com/in/marcus-vrezende", link: "https://www.linkedin.com/in/marcus-vrezende" },
      ],
    },
    [n.tema]: {
      desc: d.tema,
      run: () => {
        // Usa o mesmo botão da navbar, assim o ícone dele fica certo
        document.querySelector(".botao-tema")?.click();
        return [{ texto: t.temaAlterado, classe: "t-ok" }];
      },
    },
    clear: { desc: d.clear, run: () => null },
    [COMANDO_INICIAL]: { oculto: true, run: perfil },
    whoami: { oculto: true, run: () => [t.whoami] },
    ls: { oculto: true, run: () => [{ texto: t.ls, classe: "t-destaque" }] },
    sudo: { oculto: true, run: () => [{ texto: t.sudo, classe: "t-erro" }] },
  };
  return comandos;
}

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
  const { t: textos } = useIdioma();
  const t = textos.terminal;
  // O componente é recriado ao trocar de idioma (key na Inicio), então
  // comandos, atalhos e dica ficam fixos enquanto ele existe.
  const COMANDOS = useMemo(() => criarComandos(t), [t]);
  const ATALHOS = [t.nomes.sobre, t.nomes.projetos, t.nomes.habilidades, t.nomes.contato];
  const DICA = useMemo(() => [{ texto: t.dica, classe: "t-dim" }], [t]);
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
        { tipo: "saida", linhas: [...COMANDOS[COMANDO_INICIAL].run(), ...DICA] },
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
  }, [COMANDOS, DICA]);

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
      : [{ texto: t.naoEncontrado(cmd), classe: "t-erro" }];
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
            aria-label={t.campo}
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
