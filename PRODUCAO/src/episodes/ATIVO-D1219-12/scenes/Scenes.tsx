import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import type { AtmosferaNome } from "../../../theme";
import {
  Bloco, Boneco, Casa, ConeLuz, Fluxo, Instituicao, ModulosSistema, Poeira,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D1219-12 — "A pedra do aviso" (grade 19/12/2026 · 12h · FORA DA BOLHA · Maquete 3D).
 * Um só mundo: uma encosta em degraus com uma pedra no meio ("não construa casas abaixo deste ponto") → a vila de baixo
 * (Aneyoshi) brota e afunda: destruída mais de uma vez → 2011: a água sobe a encosta e para abaixo da linha da pedra; as
 * casas de cima ficam de pé → o terreno tem memória: o morador sabe → a câmera anda até uma rua: o corretor pergunta ao
 * vizinho se alaga; a prefeitura e o mapa de risco → plano aberto: a pedra acende → SISTEMA.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const PEDRA: V3 = [1.2, 1.0, 0.1];
const VILA: V3[] = [[-2.8, 0, 4.4], [0.2, 0, 4.6], [3.0, 0, 4.2], [-1.4, 0.5, 2.3], [2.4, 0.5, 2.2]];
const ALTO: V3[] = [[-2.6, 1.5, -2.0], [0.4, 1.5, -2.2], [-1.0, 2.0, -4.0], [2.4, 2.0, -4.1]];
const MOR: V3 = [2.2, 1.5, -1.4];
const RUA: V3[] = [[11.2, 0, -1.4], [13.4, 0, -1.6], [15.6, 0, -1.4]];
const COR: V3 = [12.4, 0, 1.4];
const VIZ: V3 = [14.0, 0, 1.2];
const PREF: V3 = [19.0, 0, -1.6];
const MAPA: V3 = [19.0, 0, 1.6];
const CTA_BASE: V3 = [28, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "memoria", chip: "FORA DA BOLHA", titulo: <>Uma pedra <G>que avisa</G></> },
  { de: ini(tl, "vila") + 0.1, atm: "memoria", chip: "QUEM AVISOU", titulo: <>Uma vila <G>que aprendeu</G></> },
  { de: ini(tl, "onda") + 0.1, atm: "tensao", chip: "2011", titulo: <>A água <G>parou abaixo</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "explicacao", chip: "A VIRADA", titulo: <>O terreno <G>tem memória</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "ANTES DE ANUNCIAR", titulo: <>Pergunte a <G>quem mora</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "O RESULTADO", titulo: <>O aviso <G>antes da água</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.45 * Math.sin(t * 0.41), cam.pos[1] + k * 0.2 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.4 * Math.sin(t * 0.27 + 0.5)] };
};
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, pos: [7.0, 4.4, 9.4], alvo: [1.0, 1.5, 0.2], fov: 38 },
  { t: c.h_abaixo, pos: [8.6, 6.0, 12.6], alvo: [0.6, 1.2, 1.0], fov: 40, e: ease.inOut },
  { t: c.i_moradores, pos: [9.4, 7.0, 13.6], alvo: [0.0, 1.0, 1.6], fov: 40, e: ease.inOut },
  { t: c.o_onda, pos: [10.4, 7.6, 14.6], alvo: [0.0, 1.0, 1.0], fov: 40, e: ease.inOut },
  { t: c.o_acima, pos: [8.2, 8.4, 12.2], alvo: [0.0, 1.6, -1.6], fov: 40, e: ease.inOut },
  { t: c.v_saber + 0.2, pos: [7.6, 8.2, 11.6], alvo: [0.4, 1.6, -1.4], fov: 40, e: ease.inOut },
  { t: c.a_anunciar + 0.4, pos: [13.4, 6.6, 11.6], alvo: [13.4, 1.0, 0.2], fov: 40, e: ease.inOut },
  { t: c.a_alaga + 0.6, pos: [14.2, 6.4, 11.0], alvo: [14.0, 1.0, 0.4], fov: 40, e: ease.inOut },
  { t: c.a_prefeitura + 0.3, pos: [17.2, 7.0, 12.2], alvo: [17.4, 1.0, 0.2], fov: 40, e: ease.inOut },
  { t: c.d_aviso, pos: [15.6, 7.8, 14.2], alvo: [15.6, 1.0, 0.2], fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, pos: [15.8, 8.0, 14.6], alvo: [15.6, 1.0, 0.2], fov: 40 },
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
  // a vila de baixo: brota com os moradores, afunda na palavra "destruída" (e treme de novo em "tsunamis")
  const vila = s(c.i_moradores, 0.3) * (1 - prog(t, c.i_destruida - 0.1, 0.7, ease.inOut));
  const vilaAlerta = prog(t, c.i_destruida - 0.3, 0.3);
  // a água de 2011: sobe a encosta e para abaixo da linha da pedra
  const nivel = 0.92 * prog(t, c.o_onda - 0.3, c.o_parou - c.o_onda + 0.3, ease.out) * (1 - prog(t, c.v_memoria - 0.2, 1.0, ease.inOut));
  const linha = prog(t, c.h_ponto - 0.2, 0.4) * (1 - prog(t, c.a_anunciar - 0.4, 0.4));
  const alto = s(c.o_acima, 0.3);
  const pe = prog(t, c.o_pe - 0.2, 0.5) * (1 - prog(t, c.v_memoria + 0.4, 0.6));
  const aviso = prog(t, c.d_aviso - 0.2, 0.6);
  const viz = s(c.a_vizinhos, 0.3);
  const mapa = prog(t, c.a_mapa - 0.2, 0.6);
  return (
    <>
      <Poeira t={t} centro={[8, 2, 0]} n={24} />
      <Bloco pos={[9, 0, 0]} tam={[34, 0.02, 14]} surge={s(0.05, 0.2) * fimCena} mat="grafite" />
      {/* a encosta em degraus */}
      {[1, 2, 3, 4].map((i) => <Bloco key={`d${i}`} pos={[0, 0, 4 - 2 * i]} tam={[9, 0.5 * i, 2.02]} surge={s(0.1 + i * 0.06, 0.3) * fimCena} mat="argila" />)}
      {/* a pedra do aviso e a linha "deste ponto" */}
      <Bloco pos={PEDRA} tam={[0.5, 1.05, 0.3]} surge={s(c.h_pedra, 0.3) * fimCena} mat="grafite" acende={aviso * 0.8} />
      <Bloco pos={[0, 1.0, 1.02]} tam={[9.2, 0.05, 0.08]} surge={linha * fimCena} mat="alerta" />
      {/* a vila de baixo (Aneyoshi) */}
      {VILA.map((p, i) => <Casa key={`v${i}`} pos={p} escala={0.7} rot={0.1 * (i % 2 ? 1 : -1)} surge={vila * fimCena} mat={vilaAlerta > 0.5 ? "alerta" : "argila"} />)}
      {/* a água de 2011 */}
      <Bloco pos={[0, 0, 3.8]} tam={[9.4, Math.max(nivel, 0.001), 5.5]} surge={nivel > 0.01 ? 1 : 0} mat="alerta" />
      <Fluxo de={[0, 0.5, 9.5]} para={[0, 1.0, 1.6]} altura={1.2} p={prog(t, c.o_onda - 0.3, 0.8) * (1 - prog(t, c.o_parou + 0.4, 0.6))} n={14} mat="alerta" anda={t} />
      {/* as casas de cima ficaram de pé */}
      {ALTO.map((p, i) => <Casa key={`a${i}`} pos={p} escala={0.7} surge={alto * fimCena} acende={pe * 0.5 + aviso * 0.3} />)}
      <Boneco pos={MOR} rot={0.6} surge={s(c.v_perto, 0.3) * (1 - prog(t, c.a_anunciar - 0.4, 0.4)) * fimCena} pose={t > c.v_saber - 0.3 ? "aponta" : "pe"} />
      <ConeLuz pos={add(PEDRA, [0, -1.0, 0])} alt={6} raio={2.4} p={prog(t, 0.1, 0.5) * fimCena * 0.8} verde={aviso} />
      {/* a rua de hoje: casas, corretor, vizinho, prefeitura e mapa de risco */}
      {RUA.map((p, i) => <Casa key={`r${i}`} pos={p} escala={0.9} surge={s(c.a_anunciar - 0.4 + i * 0.12, 0.3) * fimCena} acende={aviso * 0.3} />)}
      <Boneco pos={COR} rot={0.5} gravata surge={s(c.a_anunciar - 0.2, 0.3) * fimCena} pose={t > c.a_alaga - 0.3 && t < c.d_aviso ? "aponta" : aviso > 0.5 ? "bracos" : "pe"} acende={aviso * 0.4} />
      <Boneco pos={VIZ} rot={-0.5} surge={viz * fimCena} pose={t > c.a_alaga + 0.6 && t < c.a_prefeitura ? "aponta" : "pe"} acende={aviso * 0.4} />
      <Instituicao pos={PREF} escala={0.9} surge={s(c.a_prefeitura, 0.3) * fimCena} />
      {[0, 1, 2, 3].map((x) => [0, 1, 2].map((z) => {
        const risco = (x === 0 && z === 2) || (x === 1 && z === 2) || (x === 0 && z === 1);
        return <Bloco key={`m${x}${z}`} pos={add(MAPA, [-1.2 + x * 0.8, 0.02, -0.7 + z * 0.7])} tam={[0.72, 0.06, 0.62]} surge={prog(t, c.a_mapa - 0.2 + (x + z) * 0.06, 0.3) * fimCena} mat={risco ? "alerta" : "aceso"} acende={risco ? 0 : 0.2 + aviso * 0.3} />;
      }))}
      <ConeLuz pos={add(COR, [0.8, 0, -0.2])} alt={6} raio={2.6} p={prog(t, c.a_anunciar - 0.5, 0.6) * fimCena * 0.7} verde={aviso} />
      <ConeLuz pos={MAPA} alt={6} raio={2.0} p={mapa * fimCena * 0.6} />
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
    if (t >= c.a_anunciar - 0.6) return { pos: [15, 8, 5] as V3, alvo: [15, 0, 0.4] as V3, intensidade: 0.6 };
  return { pos: [2, 8, 6] as V3, alvo: PEDRA, intensidade: 0.6 * prog(t, 0.2, 0.6) };
};

export const placas = (t: number, c: Record<string, number>, tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  return [
    { id: "pedra", pos: add(PEDRA, [0, 1.7, 0]), texto: "NÃO CONSTRUA ABAIXO", tom: "neutra", p: ate(c.h_pedra - 0.1, c.i_aviso - 0.2) },
    { id: "limite", pos: [-3.2, 1.9, 1.0], texto: "DESTE PONTO", tom: "alerta", p: ate(c.h_ponto - 0.1, c.i_aviso - 0.2) },
    { id: "aneyoshi", pos: [0, 1.9, 4.2], texto: "VILA DE ANEYOSHI", tom: "neutra", p: ate(c.i_aneyoshi - 0.1, c.i_destruida - 0.2) },
    { id: "destruida", pos: [0, 1.9, 4.2], texto: "MAIS DE UMA VEZ", tom: "alerta", p: ate(c.i_destruida - 0.1, c.o_onda - 0.4) },
    { id: "ano", pos: [0, 2.0, 5.6], texto: "2011", tom: "neutra", p: ate(c.o_onda - 0.1, c.o_parou - 0.2) },
    { id: "parou", pos: [-3.2, 1.9, 1.0], texto: "PAROU AQUI", tom: "alerta", p: ate(c.o_parou - 0.1, c.o_pe - 0.2) },
    { id: "pe", pos: [-0.2, 3.6, -3.0], texto: "DE PÉ", tom: "acento", p: ate(c.o_pe - 0.1, c.v_memoria - 0.2) },
    { id: "memoria", pos: [-1.6, 2.6, 0.6], texto: "O TERRENO TEM MEMÓRIA", tom: "neutra", p: ate(c.v_memoria - 0.1, c.v_perto - 0.2) },
    { id: "sabe", pos: add(MOR, [0, 2.0, 0]), texto: "QUEM MORA PERTO SABE", tom: "acento", p: ate(c.v_perto - 0.1, c.a_anunciar - 0.5) },
    { id: "alaga", pos: add(VIZ, [0, 2.3, 0]), texto: "ALAGA NA CHUVA?", tom: "alerta", p: ate(c.a_alaga - 0.1, c.a_prefeitura - 0.2) },
    { id: "mapa", pos: add(MAPA, [0, 2.0, 0]), texto: "MAPA DE RISCO", tom: "acento", p: ate(c.a_mapa - 0.1, c.d_aviso - 0.3) },
    { id: "ouca", pos: add(COR, [0, 2.3, 0]), texto: "OUÇA O AVISO", tom: "acento", p: ate(c.d_aviso - 0.1, c.cta_quer + 0.2) },
    { id: "antes", pos: add(MAPA, [0, 2.0, 0]), texto: "ANTES DA ÁGUA", tom: "acento", p: ate(c.d_agua - 0.1, c.cta_quer + 0.2) },
  ];
};
