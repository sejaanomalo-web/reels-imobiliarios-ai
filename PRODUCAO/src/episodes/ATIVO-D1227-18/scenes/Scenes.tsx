import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { C, type AtmosferaNome } from "../../../theme";
import {
  Bloco, Boneco, Casa, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D1227-18 — "A cidade de Ford" (grade 27/12/2026 · 18h · HISTÓRIA QUE ENSINA · Maquete 3D).
 * Um só mundo: a floresta (colunas de argila) e o rio; a cidade brota no meio (casas no estilo americano em grade, campo de
 * golfe, cinema) → o refeitório e o cardápio imposto → o refeitório racha em vermelho (1930, Quebra-Panelas) → a floresta
 * cresce entre as casas, que se apagam (1945, vendida com prejuízo) → virada: uma família de bonecos diante de UMA casa →
 * PERGUNTE DA ROTINA (quem mora, horários, fim de semana) → a casa acende: cabe na vida do cliente.
 * Fontes: Wikipedia "Fordlândia" (Greg Grandin, 2009; NPR, 2009). Maquete ilustrativa, fora de escala.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const R: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: C.warn }}>{children}</span>;
const CASAS: V3[] = [-2.1, -0.7, 0.7, 2.1].flatMap((x) => [[x, 0, -1.2] as V3, [x, 0, 0.2] as V3]);
const MATA: V3[] = [
  [-5.2, 0, -2.8], [-4.4, 0, -3.4], [-3.4, 0, -3.0], [-2.4, 0, -3.6], [-1.3, 0, -3.1], [0, 0, -3.5], [1.2, 0, -3.0], [2.3, 0, -3.6],
  [3.4, 0, -3.1], [4.4, 0, -3.5], [5.3, 0, -2.7], [-5.4, 0, -1.2], [-5.0, 0, 0.4], [5.4, 0, -1.0], [5.1, 0, 0.6],
];
const INVADE: V3[] = [[-1.4, 0, -0.5], [0, 0, -1.2], [1.4, 0, -0.4], [-2.8, 0, 0.6], [2.8, 0, 0.7], [0, 0, 0.9]];
const REF: V3 = [0, 0, 1.7];
const LAR: V3 = [0.7, 0, 0.2];
const CTA_BASE: V3 = [30, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "memoria", chip: "HISTÓRIA", titulo: <>Uma cidade de Ford <G>na Amazônia</G></> },
  { de: ini(tl, "cidade") + 0.1, atm: "memoria", chip: "PARÁ · 1928", titulo: <>Casas, golfe <G>e cinema</G></> },
  { de: ini(tl, "regras") + 0.1, atm: "dilema", chip: "AS REGRAS", titulo: <>A comida <R>que Ford escolheu</R></> },
  { de: ini(tl, "fim") + 0.1, atm: "tensao", chip: "O FIM", titulo: <>A revolta <R>e o prejuízo</R></> },
  { de: ini(tl, "virada") + 0.1, atm: "explicacao", chip: "A LIÇÃO", titulo: <>Ele não perguntou <G>como viviam</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "O MÉTODO", titulo: <>Pergunte <G>da rotina</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "O RESULTADO", titulo: <>Cabe na vida <G>do cliente</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d = 12.5, z = 0.4, y = 5.2, ay = 1.3): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, y, d], alvo: [x, ay, z] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 15.5, -1.0, 8.0, 0.6), fov: 40 },
  { t: c.t_fordlandia - 0.3, ...est(0, 12.5, -0.4, 6.4, 0.6), fov: 40, e: ease.inOut },
  { t: c.t_golfe - 0.3, ...est(1.2, 11.5, -0.4, 5.8, 0.6), fov: 40, e: ease.inOut },
  { t: c.p_comida - 0.3, ...est(0, 9.5, 1.4, 4.6, 0.7), fov: 40, e: ease.inOut },
  { t: c.q_quebraram - 0.3, ...est(-0.4, 8.5, 1.5, 4.2, 0.7), fov: 40, e: ease.inOut },
  { t: c.q_vendido - 0.3, ...est(0, 15.0, -0.6, 8.6, 0.4), fov: 40, e: ease.inOut },
  { t: c.v_perguntou - 0.3, ...est(0.7, 10.0, 0.6, 4.8, 0.8), fov: 40, e: ease.inOut },
  { t: c.a_rotina - 0.3, ...est(0.9, 8.5, 0.8, 4.2, 0.8), fov: 40, e: ease.inOut },
  { t: c.d_casa - 0.2, ...est(0.7, 9.5, 0.4, 4.6, 0.9), fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, ...est(0.7, 10.5, 0.4, 5.2, 0.9), fov: 40 },
  { t: c.cta_quer + 0.9, pos: [CTA_BASE[0], 9.0, CTA_BASE[2] + 13.5], alvo: [CTA_BASE[0], 2.1, CTA_BASE[2] - 0.8], fov: 38, e: ease.inOut },
  { t: c.cta_comment - 0.2, pos: [CTA_BASE[0], 9.2, CTA_BASE[2] + 13.8], alvo: [CTA_BASE[0], 2.2, CTA_BASE[2] - 0.8], fov: 38 },
  { t: c.cta_comment + 0.5, pos: [CTA_BASE[0], 10.0, CTA_BASE[2] + 15.0], alvo: [CTA_BASE[0], 3.2, CTA_BASE[2] - 1.0], fov: 38, e: ease.inOut },
  { t: tl.duration, pos: [CTA_BASE[0] + 0.6, 10.4, CTA_BASE[2] + 15.8], alvo: [CTA_BASE[0], 3.2, CTA_BASE[2] - 1.0], fov: 38 },
]));

export const clima = (t: number, c: Record<string, number>, tl: Timeline) => {
  const caps = capitulos(c, tl);
  const i = caps.reduce((acc, k, j) => (t >= k.de ? j : acc), 0);
  const ant = caps[Math.max(0, i - 1)].atm;
  return { atm: ant, atmPara: caps[i].atm, atmK: i === 0 ? 1 : prog(t, caps[i].de, 0.6, ease.inOut) };
};

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const s = (at: number, d = 0.35) => sp(t, at - d, { damping: 12, stiffness: 170 });
  const fimCena = 1 - prog(t, c.cta_quer + 0.4, 0.5);
  const cidade = 1 - 0.75 * prog(t, c.q_vendido - 0.2, 0.8) * (1 - prog(t, c.v_desenhou - 0.3, 0.6));
  const sozinha = prog(t, c.v_desenhou - 0.3, 0.6);
  const revolta = prog(t, c.q_quebraram - 0.15, 0.3) * (1 - prog(t, c.q_vendido, 0.5));
  const familia = s(c.v_perguntou, 0.3) * fimCena;
  const lar = prog(t, c.d_casa - 0.2, 0.6);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={22} />
      <Bloco pos={[0, 0, -0.4]} tam={[12, 0.02, 7]} surge={s(0.05, 0.2) * fimCena} mat="grafite" />
      {/* o rio */}
      <Bloco pos={[0, 0, 3.2]} tam={[12, 0.03, 0.8]} surge={s(c.h_amazonia, 0.3) * fimCena} mat="argila" />
      {/* a floresta */}
      {MATA.map((p, i) => <Bloco key={i} pos={p} tam={[0.5, 0.6 + (i % 3) * 0.3, 0.5]} surge={s(c.h_amazonia + 0.04 * i, 0.3) * fimCena} mat="argila" />)}
      {/* a cidade */}
      {CASAS.map((p, i) => {
        const eLar = p[0] === LAR[0] && p[2] === LAR[2];
        const k = eLar ? 1 : cidade * (1 - sozinha);
        return <Casa key={i} pos={p} escala={0.42} surge={s(c.t_casas + 0.05 * i, 0.3) * fimCena * Math.max(k, 0.0001)} acende={eLar ? lar : 0} mat={eLar && lar > 0.5 ? "aceso" : "argila"} />;
      })}
      {/* golfe e cinema */}
      <Bloco pos={[3.8, 0, 1.2]} tam={[1.4, 0.04, 1.0]} surge={s(c.t_golfe, 0.3) * fimCena * cidade * (1 - sozinha)} mat="argila" />
      <Bloco pos={[4.2, 0, 1.2]} tam={[0.04, 0.6, 0.04]} surge={s(c.t_golfe + 0.1, 0.3) * fimCena * cidade * (1 - sozinha)} mat="aceso" acende={0.6} />
      <Bloco pos={[-3.8, 0, 1.0]} tam={[1.0, 1.1, 0.9]} surge={s(c.t_cinema, 0.3) * fimCena * cidade * (1 - sozinha)} mat="grafite" />
      {/* o refeitório */}
      <Bloco pos={REF} tam={[1.4, 0.5, 0.7]} surge={s(c.p_comida, 0.3) * fimCena * (1 - prog(t, c.q_vendido, 0.5))} mat={revolta > 0.5 ? "alerta" : "argila"} acende={revolta} />
      {[-1.3, 1.3].map((x, i) => <Boneco key={i} pos={[x, 0, 2.4]} rot={i ? -0.6 : 0.6} escala={0.42} surge={s(c.q_quebraram + 0.1 * i, 0.3) * fimCena * (1 - prog(t, c.q_vendido, 0.5))} pose="bracos" mat="argila" />)}
      {/* a floresta toma a cidade */}
      {INVADE.map((p, i) => <Bloco key={i} pos={p} tam={[0.45, 0.9, 0.45]} surge={s(c.q_vendido + 0.06 * i, 0.3) * fimCena * (1 - sozinha)} mat="argila" />)}
      {/* a família diante da casa */}
      {[[0.2, 0, 1.2], [0.7, 0, 1.4], [1.2, 0, 1.2]].map((p, i) => <Boneco key={i} pos={p as V3} rot={Math.PI} escala={i === 1 ? 0.32 : 0.42} surge={familia} acende={lar * 0.8} pose={i === 0 && t > c.a_rotina ? "aponta" : "pe"} />)}
      <Boneco pos={[2.0, 0, 1.0]} rot={-0.9} escala={0.45} gravata surge={s(c.a_mostrar, 0.3) * fimCena} acende={prog(t, c.a_rotina - 0.2, 0.5)} pose={t > c.a_mora ? "aponta" : "pe"} />
      <ConeLuz pos={LAR} alt={5} raio={1.3} p={lar * 0.8 * fimCena} verde={lar} />
      <ModulosSistema t={t} tl={tl} segPergunta="s8" segComente="s8" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  return { pos: [0, 9, 5] as V3, alvo: [0, 0, 0] as V3, intensidade: 0.6 * prog(t, 0.2, 0.6) };
};

export const placas = (t: number, c: Record<string, number>, tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  return [
    { id: "ford", pos: [0, 1.2, 0.6], texto: "UMA CIDADE DE HENRY FORD", tom: "neutra", p: ate(c.h_ford - 0.1, c.t_novecentos - 0.2) },
    { id: "para", pos: [0, 1.4, 0.4], texto: "PARÁ · 1928 · RIO TAPAJÓS", tom: "neutra", p: ate(c.t_para - 0.1, c.t_casas - 0.2) },
    { id: "casas", pos: [-0.7, 1.9, -0.5], texto: "CASAS NO ESTILO AMERICANO", tom: "neutra", p: ate(c.t_casas - 0.1, c.t_golfe - 0.2) },
    { id: "golfe", pos: [3.8, 1.4, 1.2], texto: "GOLFE", tom: "neutra", p: ate(c.t_golfe - 0.1, c.p_comida - 0.2) },
    { id: "cinema", pos: [-3.8, 1.5, 1.0], texto: "CINEMA", tom: "neutra", p: ate(c.t_cinema - 0.1, c.p_comida - 0.2) },
    { id: "menu", pos: [0, 1.4, 1.7], texto: "ARROZ INTEGRAL · AVEIA", tom: "neutra", p: ate(c.p_arroz - 0.1, c.p_pessego - 0.2) },
    { id: "pessego", pos: [0, 1.4, 1.7], texto: "PÊSSEGO EM LATA", tom: "neutra", p: ate(c.p_pessego - 0.1, c.p_bebida - 0.2) },
    { id: "bebida", pos: [0, 1.4, 1.7], texto: "BEBIDA PROIBIDA ATÉ EM CASA", tom: "alerta", p: ate(c.p_bebida - 0.1, c.q_dois - 0.2) },
    { id: "revolta", pos: [0, 1.4, 1.7], texto: "1930 · QUEBRA-PANELAS", tom: "alerta", p: ate(c.q_quebraram - 0.1, c.q_vendido - 0.2) },
    { id: "venda", pos: [0, 1.4, 0.4], texto: "1945 · VENDIDA COM PREJUÍZO", tom: "alerta", p: ate(c.q_vendido - 0.1, c.v_desenhou - 0.2) },
    { id: "naopergunta", pos: [0.7, 2.0, 0.2], texto: "NÃO PERGUNTOU COMO VIVIAM", tom: "alerta", p: ate(c.v_perguntou - 0.1, c.a_mostrar - 0.2) },
    { id: "rotina", pos: [0.7, 2.0, 0.2], texto: "PERGUNTE DA ROTINA", tom: "acento", p: ate(c.a_rotina - 0.1, c.a_mora - 0.2) },
    { id: "mora", pos: [0.7, 2.0, 0.2], texto: "QUEM MORA?", tom: "acento", p: ate(c.a_mora - 0.1, c.a_horas - 0.2) },
    { id: "horas", pos: [0.7, 2.0, 0.2], texto: "A QUE HORAS SAI E VOLTA?", tom: "acento", p: ate(c.a_horas - 0.1, c.a_semana - 0.2) },
    { id: "semana", pos: [0.7, 2.0, 0.2], texto: "ONDE PASSA O FIM DE SEMANA?", tom: "acento", p: ate(c.a_semana - 0.1, c.d_casa - 0.2) },
    { id: "cabe", pos: [0.7, 2.0, 0.2], texto: "CABE NA VIDA DO CLIENTE", tom: "acento", p: ate(c.d_cabe - 0.1, c.cta_quer) },
  ];
};
