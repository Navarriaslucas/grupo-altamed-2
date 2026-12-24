/**
 * Clientes mostrados no carrossel do início e na página /clientes.
 * Para incluir um cliente: salve o logotipo (recortado, fundo branco ou
 * transparente, até 420 px) em src/assets/clientes/ e acrescente uma linha.
 * `largura` é o tamanho de exibição em px: logos largos e quadrados recebem
 * valores diferentes para parecerem do mesmo tamanho.
 */
import beniCar from "@/assets/clientes/beni-car.webp";
import capivari from "@/assets/clientes/capivari.webp";
import ciandt from "@/assets/clientes/ciandt.webp";
import magaAviation from "@/assets/clientes/maga-aviation.webp";
import selmi from "@/assets/clientes/selmi.webp";
import toyotaEmpilhadeiras from "@/assets/clientes/toyota-empilhadeiras.webp";
import uniasselvi from "@/assets/clientes/uniasselvi.webp";
import unicesumar from "@/assets/clientes/unicesumar.webp";
import vitru from "@/assets/clientes/vitru.webp";
import voith from "@/assets/clientes/voith.webp";
import zarelli from "@/assets/clientes/zarelli.webp";

export type Cliente = {
  nome: string;
  setor: string;
  logo: string;
  largura: number;
  proporcao: number;
};

export const clientes: readonly Cliente[] = [
  { nome: "CI&T", setor: "Tecnologia", logo: ciandt, largura: 150, proporcao: 420 / 136 },
  { nome: "Voith", setor: "Indústria", logo: voith, largura: 156, proporcao: 420 / 95 },
  { nome: "Selmi", setor: "Alimentos", logo: selmi, largura: 118, proporcao: 253 / 155 },
  {
    nome: "Toyota Empilhadeiras",
    setor: "Movimentação de cargas",
    logo: toyotaEmpilhadeiras,
    largura: 138,
    proporcao: 420 / 181,
  },
  { nome: "Vitru Educação", setor: "Educação", logo: vitru, largura: 146, proporcao: 420 / 165 },
  {
    nome: "Maga Aviation",
    setor: "Aviação",
    logo: magaAviation,
    largura: 140,
    proporcao: 372 / 179,
  },
  { nome: "Zarelli Supermercados", setor: "Varejo", logo: zarelli, largura: 84, proporcao: 1 },
  { nome: "UniCesumar", setor: "Educação", logo: unicesumar, largura: 160, proporcao: 254 / 47 },
  {
    nome: "Capivari Soluções Logísticas",
    setor: "Logística",
    logo: capivari,
    largura: 150,
    proporcao: 420 / 161,
  },
  { nome: "Uniasselvi", setor: "Educação", logo: uniasselvi, largura: 105, proporcao: 310 / 240 },
  { nome: "Beni Car", setor: "Automotivo", logo: beniCar, largura: 150, proporcao: 260 / 85 },
];
