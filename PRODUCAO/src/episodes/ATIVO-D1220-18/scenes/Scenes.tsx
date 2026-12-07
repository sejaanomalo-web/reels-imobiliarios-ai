import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import type { AtmosferaNome } from "../../../theme";
import {
  Bloco, Boneco, Casa, ConeLuz, Fluxo, Haste, Instituicao, ModulosSistema, Poeira, Predio,
  camAt, clamp01, ease, mix, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D1220-18 — "A vila de 1917" (grade 20/12/2026 · 18h · HISTÓRIA QUE ENSINA · Maquete 3D).
 * Um só mundo: a fábrica com chaminé; ao lado brota a vila operária (Vila Maria Zélia, São Paulo, 1917) e, a poucos
 * passos das casas, escola, armazém, farmácia e capela → mais de cem anos depois, a capela e as casas continuam de pé →
 * a câmera anda até um prédio de hoje: um anel de 10 MIN A PÉ se abre em volta → padaria, farmácia, escola e ponto de
 * ônibus brotam no anel; o corretor (gravata verde) e o cliente fazem o caminho juntos → tudo acende: rotina. Ilustrativo.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const FAB: V3 = [-5.2, 0, 1.2];
const VILA: V3[] = [-1.5, 0, 1.5, 3.0].flatMap((x) => [[x, 0, 1.0] as V3, [x, 0, 2.6] as V3]);
const ESC: V3 = [4.8, 0, -1.8];
const ARM: V3 = [1.8, 0, -2.2];
const FARM: V3 = [-0.4, 0, -2.4];
const CAP: V3 = [5.4, 0, 2.0];
const OPER: V3[] = [[-2.4, 0, 0.2], [-1.8, 0, 0.5], [-1.2, 0, 0.2]];
const PRED: V3 = [16, 0, 0];
const PAD: V3 = [19.8, 0, 1.6];
const FARM2: V3 = [12.2, 0, 1.8];
const ESC2: V3 = [13.4, 0, -1.2];
const PONTO: V3 = [19.6, 0, -1.6];
const CTA_BASE: V3 = [30, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const lerp3 = (a: V3, b: V3, p: number): V3 => [mix(a[0], b[0], p), mix(a[1], b[1], p), mix(a[2], b[2], p)];

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "memoria", chip: "HISTÓRIA QUE ENSINA", titulo: <>Uma vila <G>inteira</G></> },
  { de: ini(tl, "nome") + 0.1, atm: "memoria", chip: "VILA MARIA ZÉLIA", titulo: <>Tudo a <G>poucos passos</G></> },
  { de: ini(tl, "pe") + 0.1, atm: "memoria", chip: "MAIS DE 100 ANOS", titulo: <>Ainda <G>de pé</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "explicacao", chip: "A VIRADA", titulo: <>Os <G>10 minutos</G> em volta</> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "NA VISITA", titulo: <>Mostre o que fica <G>a pé</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "O RESULTADO", titulo: <>Perto vira <G>rotina</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.45 * Math.sin(t * 0.41), cam.pos[1] + k * 0.2 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.4 * Math.sin(t * 0.27 + 0.5)] };
};
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, pos: [0.6, 4.2, 9.4], alvo: [-5.0, 1.2, 0.6], fov: 38 },
  { t: c.h_fabrica + 1.0, pos: [1.4, 4.8, 10.2], alvo: [-4.2, 1.2, 0.8], fov: 38, e: ease.inOut },
  { t: c.h_vila, pos: [6.4, 6.0, 10.4], alvo: [0.2, 0.6, 0.4], fov: 40, e: ease.inOut },
  { t: c.h_escola, pos: [8.0, 7.0, 11.4], alvo: [1.0, 0.6, -0.4], fov: 40, e: ease.inOut },
  { t: c.n_passos, pos: [6.6, 7.4, 10.0], alvo: [0.8, 0.4, -0.4], fov: 40, e: ease.inOut },
  { t: c.p_capela, pos: [11.0, 7.6, 12.6], alvo: [2.6, 0.6, 0.6], fov: 40, e: ease.inOut },
  { t: c.p_lugar, pos: [8.0, 7.2, 11.4], alvo: [0.8, 0.6, 0.0], fov: 40, e: ease.inOut },
  { t: c.v_casa + 0.2, pos: [20.4, 8.4, 13.6], alvo: [16, 1.4, 0.4], fov: 40, e: ease.inOut },
  { t: c.v_volta, pos: [16.2, 12.6, 15.2], alvo: [16, 0, -0.4], fov: 40, e: ease.inOut },
  { t: c.a_ponto, pos: [16.8, 13.2, 15.8], alvo: [16, 0.0, -0.6], fov: 40, e: ease.inOut },
  { t: c.a_junto + 0.3, pos: [18.8, 11.2, 14.0], alvo: [17.6, 0.0, 0.6], fov: 40, e: ease.inOut },
  { t: c.d_rotina, pos: [16.6, 13.0, 15.8], alvo: [16, 0.0, -0.6], fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, pos: [16.8, 13.2, 16.2], alvo: [16, 0.0, -0.6], fov: 40 },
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
  const hoje = prog(t, c.p_cem - 0.2, 0.6);
  const capela = prog(t, c.p_capela - 0.2, 0.5);
  const casas = prog(t, c.p_casas - 0.2, 0.5);
  const passos = prog(t, c.n_passos - 0.3, 0.9) * (1 - prog(t, c.p_cem - 0.3, 0.5));
  const anel = prog(t, c.v_dez - 0.3, 1.0, ease.out);
  const anelAc = prog(t, c.v_volta - 0.2, 0.5);
  const fim = prog(t, c.d_perto - 0.2, 0.6);
  const rot = prog(t, c.d_rotina - 0.2, 0.6);
  const anda = prog(t, c.a_junto - 0.1, 2.2, ease.inOut);
  const N = 32;
  return (
    <>
      <Poeira t={t} centro={[8, 2, 0]} n={24} />
      <Bloco pos={[12, 0, 0]} tam={[40, 0.02, 16]} surge={s(0.05, 0.2) * fimCena} mat="grafite" />
      {/* 1917: a fábrica e a chaminé */}
      <Bloco pos={FAB} tam={[3.0, 1.4, 2.0]} surge={s(c.h_fabrica, 0.4) * fimCena} acende={0} />
      <Bloco pos={add(FAB, [-0.9, 0, -0.6])} tam={[0.42, 2.8, 0.42]} surge={s(c.h_fabrica + 0.2, 0.4) * fimCena} />
      {/* a vila operária */}
      {VILA.map((p, i) => <Casa key={`v${i}`} pos={p} escala={0.55} surge={s(c.h_vila + i * 0.08, 0.3) * fimCena} acende={casas * 0.3 * (i % 3 === 2 ? 0.4 : 1)} />)}
      {OPER.map((p, i) => <Boneco key={`o${i}`} pos={p} rot={0.4} escala={0.42} surge={s(c.h_operarios + i * 0.08, 0.3) * (1 - hoje) * fimCena} />)}
      <Instituicao pos={ESC} escala={0.55} surge={s(c.h_escola, 0.3) * fimCena} acende={0.35 * prog(t, c.n_escola - 0.2, 0.4) * (1 - hoje)} />
      <Bloco pos={ARM} tam={[1.6, 0.9, 1.2]} surge={s(c.h_armazem, 0.3) * fimCena} acende={0.35 * prog(t, c.n_armazem - 0.2, 0.4) * (1 - hoje)} />
      <Bloco pos={FARM} tam={[1.0, 0.8, 1.0]} surge={s(c.h_farmacia, 0.3) * fimCena} acende={0.35 * prog(t, c.n_passos - 0.2, 0.4) * (1 - hoje)} />
      <Bloco pos={CAP} tam={[1.0, 1.2, 1.4]} surge={s(c.n_capela, 0.3) * fimCena} acende={capela * 0.7} />
      <Bloco pos={add(CAP, [0, 0, -0.9])} tam={[0.4, 2.3, 0.4]} surge={s(c.n_capela + 0.15, 0.3) * fimCena} acende={capela * 0.7} />
      {[ARM, ESC, FARM].map((p, i) => <Fluxo key={`f${i}`} de={[0, 0.2, 1.0]} para={add(p, [0, 0.2, 0.6])} altura={0.9} p={passos} n={10} mat="aceso" />)}
      <ConeLuz pos={[0.6, 0, 0.2]} alt={6.5} raio={3.6} p={prog(t, 0.3, 0.6) * (1 - prog(t, c.v_casa - 0.6, 0.6)) * 0.7} verde={capela * 0.5} />
      {/* hoje: o prédio, o anel de 10 minutos e o entorno */}
      <Predio pos={PRED} andares={6} escala={0.9} surge={s(c.v_casa - 0.3, 0.4) * fimCena} acende={rot * 0.5} />
      {Array.from({ length: N }).map((_, i) => {
        const a = (i / N) * Math.PI * 2;
        const q = clamp01(anel * N - i);
        return <Bloco key={`r${i}`} pos={[PRED[0] + 4.3 * Math.cos(a), 0.02, PRED[2] + 0.2 + 3.4 * Math.sin(a)]} tam={[0.3, 0.06, 0.3]} surge={q * fimCena} mat="aceso" acende={anelAc} />;
      })}
      <Casa pos={PAD} escala={0.62} rot={-0.5} surge={s(c.a_padaria, 0.3) * fimCena} acende={0.4 * prog(t, c.a_padaria, 0.4) + 0.3 * fim} />
      <Bloco pos={FARM2} tam={[0.9, 0.75, 0.9]} surge={s(c.a_farmacia, 0.3) * fimCena} acende={0.4 * prog(t, c.a_farmacia, 0.4) + 0.3 * fim} />
      <Instituicao pos={ESC2} escala={0.5} surge={s(c.a_escola, 0.3) * fimCena} acende={0.4 * prog(t, c.a_escola, 0.4) + 0.3 * fim} />
      <Haste pos={add(PONTO, [-0.4, 0, 0])} alt={1.2} surge={s(c.a_ponto, 0.3) * fimCena} />
      <Haste pos={add(PONTO, [0.4, 0, 0])} alt={1.2} surge={s(c.a_ponto, 0.3) * fimCena} />
      <Bloco pos={add(PONTO, [0, 1.18, 0])} tam={[1.1, 0.08, 0.5]} surge={s(c.a_ponto + 0.1, 0.3) * fimCena} acende={0.4 * prog(t, c.a_ponto, 0.4) + 0.3 * fim} />
      <Fluxo de={[PRED[0] + 0.6, 0.2, 1.2]} para={add(PAD, [-0.5, 0.2, 0.2])} altura={0.8} p={prog(t, c.a_caminho - 0.3, 0.8)} n={12} mat="aceso" />
      <Boneco pos={lerp3([15.5, 0, 1.6], [18.7, 0, 2.2], anda)} rot={1.3 * clamp01(anda * 6) * (1 - clamp01((anda - 0.9) * 10))} gravata surge={s(c.a_mostre - 0.2, 0.3) * fimCena} pose={t > c.a_mostre - 0.2 && t < c.a_junto - 0.2 ? "aponta" : rot > 0.5 ? "bracos" : "pe"} acende={rot * 0.4} />
      <Boneco pos={lerp3([16.4, 0, 1.9], [19.1, 0, 2.6], anda)} rot={1.3 * clamp01(anda * 6) * (1 - clamp01((anda - 0.9) * 10))} surge={s(c.a_mostre, 0.3) * fimCena} acende={rot * 0.4} />
      <ConeLuz pos={PRED} alt={7} raio={4.8} p={prog(t, c.v_casa - 0.5, 0.6) * fimCena * 0.7} verde={fim} />
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  if (t >= c.v_casa - 0.6) return { pos: [16, 9, 5] as V3, alvo: [16, 0, 0.4] as V3, intensidade: 0.6 };
  return { pos: [0, 8, 6] as V3, alvo: [0.4, 0, 0] as V3, intensidade: 0.6 * prog(t, 0.2, 0.6) };
};

export const placas = (t: number, c: Record<string, number>, tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  return [
    { id: "1917", pos: add(FAB, [0.8, 1.8, 1.0]), texto: "SÃO PAULO, 1917", tom: "neutra", p: ate(c.h_1917 - 0.1, c.h_vila - 0.2) },
    { id: "vila", pos: [0.8, 2.0, 1.8], texto: "VILA OPERÁRIA", tom: "acento", p: ate(c.h_vila - 0.1, c.h_escola - 0.3) },
    { id: "escola", pos: add(ESC, [0, 1.9, 0]), texto: "ESCOLA", tom: "neutra", p: ate(c.h_escola - 0.1, c.n_zelia - 0.3) },
    { id: "armazem", pos: add(ARM, [0, 1.7, 0]), texto: "ARMAZÉM", tom: "neutra", p: ate(c.h_armazem - 0.1, c.n_zelia - 0.3) },
    { id: "farmacia", pos: add(FARM, [0, 1.6, 0]), texto: "FARMÁCIA", tom: "neutra", p: ate(c.h_farmacia - 0.1, c.n_zelia - 0.3) },
    { id: "zelia", pos: [0.8, 2.2, 1.8], texto: "VILA MARIA ZÉLIA", tom: "acento", p: ate(c.n_zelia - 0.1, c.n_capela - 0.2) },
    { id: "capela", pos: add(CAP, [0, 2.9, -0.9]), texto: "CAPELA", tom: "neutra", p: ate(c.n_capela - 0.1, c.n_escola - 0.3) },
    { id: "passos", pos: [0.8, 2.2, -0.6], texto: "A POUCOS PASSOS", tom: "acento", p: ate(c.n_passos - 0.3, c.p_cem - 0.3) },
    { id: "hoje", pos: [0.8, 2.4, 0.4], texto: "1917 → HOJE", tom: "neutra", p: ate(c.p_cem - 0.1, c.p_capela - 0.2) },
    { id: "pe", pos: add(CAP, [0, 2.9, -0.9]), texto: "AINDA DE PÉ", tom: "acento", p: ate(c.p_capela - 0.1, c.v_casa - 0.6) },
    { id: "casa", pos: add(PRED, [1.6, 2.4, 1.2]), texto: "A CASA", tom: "neutra", p: ate(c.v_casa - 0.1, c.v_dez - 0.2) },
    { id: "dez", pos: [PRED[0] - 4.3, 1.6, 0.2], texto: "10 MIN A PÉ", tom: "acento", p: ate(c.v_dez - 0.1, c.a_mostre - 0.2) },
    { id: "pad", pos: add(PAD, [0, 1.7, 0]), texto: "PADARIA", tom: "acento", p: ate(c.a_padaria - 0.1, c.d_perto - 0.3) },
    { id: "farm2", pos: add(FARM2, [0, 1.6, 0]), texto: "FARMÁCIA", tom: "acento", p: ate(c.a_farmacia - 0.1, c.d_perto - 0.3) },
    { id: "esc2", pos: add(ESC2, [0, 1.7, 0]), texto: "ESCOLA", tom: "acento", p: ate(c.a_escola - 0.1, c.d_perto - 0.3) },
    { id: "ponto", pos: add(PONTO, [0, 1.9, 0]), texto: "PONTO DE ÔNIBUS", tom: "acento", p: ate(c.a_ponto - 0.1, c.a_caminho - 0.3) },
    { id: "junto", pos: [18.0, 2.0, 3.4], texto: "FAÇA O CAMINHO JUNTO", tom: "acento", p: ate(c.a_caminho - 0.1, c.d_perto - 0.3) },
    { id: "dias", pos: [19.4, 2.2, 2.8], texto: "TODOS OS DIAS", tom: "acento", p: ate(c.d_rotina - 0.1, c.cta_quer + 0.2) },
  ];
};
