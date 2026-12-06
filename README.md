# Portfólio | Marcus Rezende

[![Página inicial do portfólio](public/og-imagem.jpg)](https://marcusrezende.com)

<p align="center">
  <a href="https://marcusrezende.com"><strong>marcusrezende.com</strong></a>
</p>

Meu portfólio pessoal. Reúne quem eu sou, os projetos que fiz, as tecnologias que uso e as formas de falar comigo. Sou estudante de Engenharia de Software na UnB e estagiário de TI e dados na ANTAQ.

## Seções

- **Início:** apresentação, selo de disponibilidade e um terminal interativo (digite `help`).
- **Sobre:** foto, fatos rápidos, tecnologias e uma linha do tempo da minha trajetória.
- **Projetos:** Pincel Mágico, SeLiga e Recreya, com print da página inteira que rola ao passar o mouse, link do site e do código.
- **Habilidades:** áreas (front-end, back-end, dados, programação competitiva e ferramentas) e as tecnologias que uso.
- **Contatos:** e-mail, LinkedIn e GitHub, com um globo interativo que marca Brasília.

Também tem tema claro e escuro (segue o sistema e lembra a escolha), fundo de estrelas interativo em canvas e animações que respeitam a opção "reduzir movimento" do sistema.

## Tecnologias

- [React 19](https://react.dev) com [Vite 7](https://vite.dev)
- CSS próprio com variáveis para os temas, mais [React Bootstrap](https://react-bootstrap.github.io)
- [React Icons](https://react-icons.github.io/react-icons)
- Canvas API para o fundo de estrelas e o globo
- Dados do mapa do globo: [Natural Earth](https://www.naturalearthdata.com) (domínio público), via [world-atlas](https://github.com/topojson/world-atlas)
- Hospedagem no GitHub Pages, com domínio próprio

## Estrutura

```
public/            arquivos servidos como estão (CV, favicon, imagem de prévia, robots, sitemap, CNAME)
src/
  componentes/     uma seção por arquivo (Inicio, Sobre, Projetos, Habilidades, Contatos...)
  hooks/           useTema (tema claro/escuro) e useFrasesRotativas
  styles/          um CSS por seção
  assets/          fotos e prints dos projetos
  index.css        cores dos temas (variáveis CSS)
```

Os textos de cada seção ficam em listas no começo do próprio componente (por exemplo, `PROJETOS` em `Projetos.jsx` e `AREAS` em `Habilidades.jsx`), então dá para atualizar o conteúdo sem mexer no layout.

## Como rodar localmente

Precisa do [Node.js](https://nodejs.org) 20.19 ou mais novo.

```bash
git clone https://github.com/MarcusVRezende/Portfolio.git
cd Portfolio
npm install
npm run dev
```

O site abre em http://localhost:5173.

Outros comandos:

| Comando           | O que faz                                    |
| ----------------- | -------------------------------------------- |
| `npm run build`   | gera a versão de produção na pasta `dist`    |
| `npm run preview` | abre a versão de produção localmente         |
| `npm run lint`    | verifica o código com o ESLint               |

## Deploy

O site é publicado no GitHub Pages pelo pacote `gh-pages`:

```bash
npm run deploy
```

Esse comando roda o `build` e envia a pasta `dist` para a branch `gh-pages`. O arquivo `public/CNAME` mantém o domínio `marcusrezende.com`.

## Contato

- E-mail: marcusviniciusxmvr@gmail.com
- LinkedIn: [marcus-vrezende](https://www.linkedin.com/in/marcus-vrezende)
- GitHub: [MarcusVRezende](https://github.com/MarcusVRezende)
