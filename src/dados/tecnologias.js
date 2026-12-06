import {
  SiHtml5, SiCss3, SiJavascript, SiTypescript, SiReact, SiBootstrap,
  SiTailwindcss, SiVite, SiDocker, SiPython, SiCplusplus, SiGit,
  SiGithub, SiFigma, SiSketch,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";

/*
  Tecnologias usadas na esfera 3D e na constelação do topo.
  Para adicionar uma, importe o ícone (react-icons) e coloque na lista.
  categoria: "front", "back" ou "ferramentas" (a constelação liga as da
  mesma categoria entre si).
*/
export const TECNOLOGIAS = [
  { nome: "HTML", Icone: SiHtml5, cor: "#E34C26", categoria: "front" },
  { nome: "CSS", Icone: SiCss3, cor: "#3498DB", categoria: "front" },
  { nome: "JavaScript", Icone: SiJavascript, cor: "#F7DF1E", categoria: "front" },
  { nome: "TypeScript", Icone: SiTypescript, cor: "#3178C6", categoria: "front" },
  { nome: "React", Icone: SiReact, cor: "#61DBFB", categoria: "front" },
  { nome: "Bootstrap", Icone: SiBootstrap, cor: "#7952B3", categoria: "front" },
  { nome: "Tailwind", Icone: SiTailwindcss, cor: "#38BDF8", categoria: "front" },
  { nome: "Java", Icone: FaJava, cor: "#ED8B00", categoria: "back" },
  { nome: "Python", Icone: SiPython, cor: "#4B8BBE", categoria: "back" },
  { nome: "C++", Icone: SiCplusplus, cor: "#00599C", categoria: "back" },
  { nome: "Docker", Icone: SiDocker, cor: "#1D63ED", categoria: "ferramentas" },
  { nome: "Git", Icone: SiGit, cor: "#F05032", categoria: "ferramentas" },
  { nome: "GitHub", Icone: SiGithub, cor: "#8B949E", categoria: "ferramentas" },
  { nome: "Vite", Icone: SiVite, cor: "#A855F7", categoria: "ferramentas" },
  { nome: "Figma", Icone: SiFigma, cor: "#F24E1E", categoria: "ferramentas" },
  { nome: "Sketch", Icone: SiSketch, cor: "#F7B500", categoria: "ferramentas" },
];

export const NOMES_CATEGORIA = {
  front: "Front-end",
  back: "Back-end",
  ferramentas: "Ferramentas",
};
