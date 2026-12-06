import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import type { AtmosferaNome } from "../../../theme";
import {
  Bloco, Boneco, ConeLuz, Fluxo, ModulosSistema, Poeira, Predio,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D1218-10 — "A vaga presa" (grade 18/12/2026 · 10h · CORRETOR NA VIDA REAL · Maquete 3D).
 * Um só mundo: o prédio e a garagem; de frente, dois carros parecem lado a lado ("tem vaga para dois") → a câmera gira
 * para o lado: um carro atrás do outro, o de trás preso → toda manhã, alguém desce, tira o da frente e volta → vaga não é
 * só número: os arcos de entrada e saída → a câmera anda até o anúncio: livre ou presa, coberta ou descoberta, escrito
 * no anúncio → o cliente decide sabendo → SISTEMA. Situação ilustrativa.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const PREDIO: V3 = [-2.6, 0, -3.4];
const VAGA: V3 = [0.6, 0, 0];
const CARRO_F: V3 = [0.6, 0, 1.2];
const CARRO_T: V3 = [0.6, 0, -1.0];
const MOR: V3 = [2.4, 0, 1.6];
const ANUNCIO: V3 = [9.4, 0, -0.6];
const LIVRE: V3 = [7.9, 0, 1.4];
const PRESA: V3 = [10.9, 0, 1.4];
const COR: V3 = [8.9, 0, 3.5];
const CLI: V3 = [10.1, 0, 3.6];
const CTA_BASE: V3 = [21, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

/** Carro de argila: carroceria + cabine + 4 rodas. Comprido no eixo z. */
const Carro: React.FC<{ pos: V3; surge?: number; mat?: "argila" | "grafite" | "alerta" | "aceso"; acende?: number; escala?: number }> = ({ pos, surge = 1, mat = "argila", acende = 0, escala = 1 }) => {
  const k = escala;
  return (
    <>
      <Bloco pos={add(pos, [0, 0.12 * k, 0])} tam={[0.9 * k, 0.4 * k, 1.6 * k]} surge={surge} mat={mat} acende={acende} />
      <Bloco pos={add(pos, [0, 0.52 * k, -0.1 * k])} tam={[0.76 * k, 0.32 * k, 0.8 * k]} surge={surge} mat={mat} acende={acende} />
      {[-1, 1].map((x) => [-1, 1].map((z) => <Bloco key={`${x}${z}`} pos={add(pos, [x * 0.47 * k, 0, z * 0.52 * k])} tam={[0.1 * k, 0.26 * k, 0.26 * k]} surge={surge} mat="grafite" />))}
    </>
  );
};

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "NA VIDA REAL", titulo: <>Vaga para <G>dois carros</G></> },
  { de: ini(tl, "mudanca") + 0.1, atm: "tensao", chip: "A MUDANÇA", titulo: <>Um carro <G>prende o outro</G></> },
  { de: ini(tl, "manha") + 0.1, atm: "tensao", chip: "TODA MANHÃ", titulo: <>Descer <G>para manobrar</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "explicacao", chip: "A VIRADA", titulo: <>Não é <G>só número</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "ANTES DE ANUNCIAR", titulo: <>Livre ou presa, <G>coberta ou não</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "O RESULTADO", titulo: <>Decide <G>sabendo</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.45 * Math.sin(t * 0.41), cam.pos[1] + k * 0.2 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.4 * Math.sin(t * 0.27 + 0.5)] };
};
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, pos: [0.6, 6.4, 15.6], alvo: [0.0, 1.8, -0.6], fov: 40 },
  { t: c.h_respondeu, pos: [0.6, 6.0, 14.2], alvo: [0.2, 1.7, -0.4], fov: 40, e: ease.inOut },
  { t: c.m_descobriu + 0.3, pos: [13.4, 7.0, 6.0], alvo: [0.4, 1.6, -0.2], fov: 40, e: ease.inOut },
  { t: c.t_manobrar, pos: [12.6, 6.8, 7.4], alvo: [0.6, 1.6, 0.4], fov: 40, e: ease.inOut },
  { t: c.v_numero, pos: [9.0, 8.2, 13.6], alvo: [0.4, 1.6, 0.0], fov: 40, e: ease.inOut },
  { t: c.v_saem + 0.35, pos: [8.6, 8.0, 13.2], alvo: [0.4, 1.6, 0.2], fov: 40 },
  { t: c.a_anunciar + 0.4, pos: [9.4, 7.4, 17.2], alvo: [9.4, 1.3, 0.6], fov: 40, e: ease.inOut },
  { t: c.d_sabendo, pos: [9.6, 6.8, 16.4], alvo: [9.4, 1.2, 1.2], fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, pos: [9.6, 7.0, 16.8], alvo: [9.4, 1.1, 1.2], fov: 40 },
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
  const rua = 1 - prog(t, c.v_saem + 0.45, 0.5);
  const preso = prog(t, c.m_prendia - 0.2, 0.4) * (1 - prog(t, c.v_numero - 0.3, 0.5));
  // toda manhã: o carro da frente sai e volta
  const sai = prog(t, c.t_descer, 0.8, ease.inOut) * (1 - prog(t, c.t_manobrar + 0.6, 0.8, ease.inOut));
  const arcos = prog(t, c.v_entram - 0.3, 0.8) * rua;
  const livre = s(c.a_livre, 0.25), presa = s(c.a_presa, 0.25), coberta = prog(t, c.a_coberta - 0.1, 0.4);
  const escreve = prog(t, c.a_escreva - 0.2, 1.2);
  const fim = prog(t, c.d_sabendo - 0.2, 0.5);
  return (
    <>
      <Poeira t={t} centro={[5, 2, 0]} n={24} />
      <Bloco pos={[5, 0, 0]} tam={[22, 0.02, 10]} surge={s(0.05, 0.2) * fimCena} mat="grafite" />
      {/* a garagem: prédio, faixa da vaga, dois carros em fila */}
      <Predio pos={PREDIO} andares={3} escala={1.0} surge={s(0.1, 0.3) * rua * fimCena} />
      <Bloco pos={add(VAGA, [0, 0.03, 0.1])} tam={[1.3, 0.02, 4.4]} surge={s(0.2, 0.3) * rua * fimCena} mat={preso > 0.5 ? "alerta" : "argila"} />
      <Bloco pos={add(VAGA, [0, 0.6, -2.5])} tam={[1.8, 1.2, 0.2]} surge={s(0.2, 0.3) * rua * fimCena} mat="grafite" />
      <Carro pos={add(CARRO_F, [0, 0, 3.4 * sai])} surge={s(c.h_dois, 0.25) * rua * fimCena} />
      <Carro pos={CARRO_T} surge={s(c.h_carros, 0.25) * rua * fimCena} mat={preso > 0.5 ? "alerta" : "argila"} />
      <Boneco pos={add(MOR, [-0.9 * sai, 0, 0])} rot={-0.8} surge={s(c.t_manha, 0.3) * (1 - prog(t, c.v_numero - 0.3, 0.4)) * rua * fimCena} pose={sai > 0.2 ? "aponta" : "pe"} />
      <Fluxo de={add(CARRO_F, [0, 0.8, 0])} para={add(CARRO_F, [0, 0.8, 4.4])} altura={0.8} p={arcos} n={10} mat="aceso" anda={t} />
      <Fluxo de={add(CARRO_T, [0, 0.8, 0])} para={add(CARRO_T, [2.2, 0.8, 6.4])} altura={1.4} p={arcos * prog(t, c.v_saem - 0.2, 0.6)} n={14} mat="alerta" anda={t} />
      <ConeLuz pos={add(VAGA, [0, 0, 0])} alt={6} raio={2.8} p={prog(t, 0.1, 0.5) * rua * fimCena * 0.8} />
      {/* o anúncio: painel, vaga livre × presa, cobertura, corretor e cliente */}
      <Bloco pos={ANUNCIO} tam={[2.4, 2.8, 0.16]} surge={s(c.a_anunciar - 0.5, 0.3) * fimCena} mat="grafite" />
      {[0, 1, 2, 3].map((i) => <Bloco key={i} pos={add(ANUNCIO, [-0.1 - (i === 3 ? 0.3 : 0), 2.2 - i * 0.45, 0.1])} tam={[1.8 - (i === 3 ? 0.6 : 0), 0.14, 0.04]} surge={(i === 0 ? s(c.a_anunciar - 0.3, 0.3) : prog(t, c.a_escreva - 0.2 + (i - 1) * 0.35, 0.35)) * fimCena} mat={i === 0 ? "argila" : "aceso"} acende={i === 0 ? 0 : escreve * 0.6} />)}
      <Carro pos={add(LIVRE, [-0.55, 0, 0])} escala={0.7} surge={livre * fimCena} mat="aceso" acende={0.4} />
      <Carro pos={add(LIVRE, [0.55, 0, 0])} escala={0.7} surge={livre * fimCena} mat="aceso" acende={0.4} />
      <Carro pos={add(PRESA, [0, 0, 0.6])} escala={0.7} surge={presa * fimCena} />
      <Carro pos={add(PRESA, [0, 0, -0.6])} escala={0.7} surge={presa * fimCena} mat="alerta" />
      <Bloco pos={add(LIVRE, [0, 1.3, 0])} tam={[2.2, 0.08, 1.8]} surge={coberta * fimCena} mat="argila" />
      {[-1, 1].map((x) => [-1, 1].map((z) => <Bloco key={`p${x}${z}`} pos={add(LIVRE, [x * 1.0, 0, z * 0.8])} tam={[0.08, 1.3, 0.08]} surge={coberta * fimCena} mat="argila" />))}
      <Boneco pos={COR} rot={0.4} gravata surge={s(c.a_anunciar - 0.3, 0.3) * fimCena} pose={t > c.a_livre - 0.2 && t < c.d_sabendo ? "aponta" : fim > 0.5 ? "bracos" : "pe"} acende={fim * 0.4} />
      <Boneco pos={CLI} rot={-0.4} surge={s(c.d_sabendo - 0.3, 0.3) * fimCena} pose={fim > 0.5 ? "bracos" : "pe"} acende={fim * 0.4} />
      <ConeLuz pos={add(ANUNCIO, [0, 0, 1.6])} alt={6} raio={3.0} p={prog(t, c.a_anunciar - 0.5, 0.6) * fimCena * 0.75} verde={fim} />
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  if (t >= c.a_anunciar - 0.6) return { pos: [9.4, 8, 5] as V3, alvo: add(ANUNCIO, [0, 0, 1.4]), intensidade: 0.6 };
  return { pos: [1, 8, 5] as V3, alvo: VAGA, intensidade: 0.6 * prog(t, 0.2, 0.6) };
};

export const placas = (t: number, c: Record<string, number>, tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  return [
    { id: "dois", pos: add(VAGA, [1.4, 2.6, 0.4]), texto: "2 VAGAS?", tom: "neutra", p: ate(c.h_dois - 0.1, c.h_respondeu - 0.3) },
    { id: "tem", pos: add(VAGA, [1.4, 2.6, 0.4]), texto: "TEM.", tom: "acento", p: ate(c.h_respondeu - 0.6, c.m_mudanca - 0.2) },
    { id: "prende", pos: add(CARRO_T, [0, 2.4, 0]), texto: "UM PRENDE O OUTRO", tom: "alerta", p: ate(c.m_prendia - 0.1, c.t_manha - 0.2) },
    { id: "manha", pos: add(MOR, [0.6, 2.4, 0]), texto: "TODA MANHÃ: MANOBRAR", tom: "alerta", p: ate(c.t_manha - 0.1, c.v_numero - 0.3) },
    { id: "numero", pos: add(VAGA, [1.6, 2.8, 0]), texto: "NÃO É SÓ NÚMERO", tom: "neutra", p: ate(c.v_numero - 0.1, c.v_entram - 0.2) },
    { id: "entra", pos: add(VAGA, [1.6, 2.8, 0]), texto: "COMO ENTRA E SAI", tom: "acento", p: ate(c.v_entram - 0.1, c.a_anunciar - 0.6) },
    { id: "livre", pos: add(LIVRE, [0, 2.4, 0]), texto: "LIVRE", tom: "acento", p: ate(c.a_livre - 0.1, c.a_coberta - 0.2) },
    { id: "presa", pos: add(PRESA, [0, 2.0, 0]), texto: "PRESA", tom: "alerta", p: ate(c.a_presa - 0.1, c.d_sabendo - 0.3) },
    { id: "coberta", pos: add(LIVRE, [0, 2.4, 0]), texto: "COBERTA?", tom: "neutra", p: ate(c.a_coberta - 0.1, c.d_sabendo - 0.3) },
    { id: "anuncio", pos: add(ANUNCIO, [-1.7, 2.6, 0.4]), texto: "NO ANÚNCIO", tom: "acento", p: ate(c.a_escreva - 0.1, c.d_sabendo - 0.3) },
    { id: "sabendo", pos: add(CLI, [0, 2.6, 0]), texto: "DECIDE SABENDO", tom: "acento", p: ate(c.d_sabendo - 0.1, c.cta_quer + 0.2) },
  ];
};
