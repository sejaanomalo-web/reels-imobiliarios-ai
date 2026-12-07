import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import type { AtmosferaNome } from "../../../theme";
import {
  Bloco, Boneco, ConeLuz, Fluxo, ModulosSistema, Poeira, Predio,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D1221-15 — "O custo do mês" (grade 21/12/2026 · 15h · IDEIA QUE MUDA O JOGO · Maquete 3D).
 * Um só mundo: o prédio novo e o cliente; ao lado brota o bloco PARCELA (cabe) → em cima caem CONDOMÍNIO e IPTU ÷ 12
 * e a pilha passa da linha do que cabe → no primeiro mês, três envelopes chegam na porta → a virada: ele paga um mês →
 * o corretor manda o custo do mês: os três blocos acendem juntos, um número só → o prédio acende: sem susto. Valores
 * ilustrativos, sem números.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const PRED: V3 = [0, 0, 0];
const CLI: V3 = [-1.7, 0, 1.8];
const COR: V3 = [-0.9, 0, 2.7];
const PIL: V3 = [2.0, 0, 1.4];
const H = [0.7, 0.45, 0.32];
const ENV: V3[] = [[-0.5, 0, 2.6], [0.1, 0, 2.8], [0.7, 0, 2.6]];
const CTA_BASE: V3 = [30, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "IDEIA QUE MUDA O JOGO", titulo: <>A parcela cabe. <G>E o mês?</G></> },
  { de: ini(tl, "conta") + 0.1, atm: "dilema", chip: "A CONTA", titulo: <>Esqueceu <G>o resto</G></> },
  { de: ini(tl, "contas") + 0.1, atm: "tensao", chip: "PRIMEIRO MÊS", titulo: <>Três contas, <G>não uma</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "explicacao", chip: "A VIRADA", titulo: <>Ele paga <G>um mês</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "EM CADA OPÇÃO", titulo: <>O <G>custo do mês</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "O RESULTADO", titulo: <>Compra <G>sem susto</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.4 * Math.sin(t * 0.41), cam.pos[1] + k * 0.2 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.35 * Math.sin(t * 0.27 + 0.5)] };
};
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, pos: [0.9, 5.9, 14.2], alvo: [0.6, 1.8, 0.9], fov: 40 },
  { t: c.h_mes, pos: [1.2, 5.9, 14.0], alvo: [0.9, 1.8, 0.9], fov: 40, e: ease.inOut },
  { t: c.c_iptu + 0.3, pos: [1.8, 5.6, 13.2], alvo: [1.3, 1.6, 1.0], fov: 40, e: ease.inOut },
  { t: c.t_primeiro + 0.2, pos: [0.8, 5.8, 14.2], alvo: [0.6, 1.5, 1.4], fov: 40, e: ease.inOut },
  { t: c.t_uma, pos: [0.7, 5.6, 13.8], alvo: [0.5, 1.4, 1.5], fov: 40, e: ease.inOut },
  { t: c.v_mes, pos: [1.0, 6.0, 14.2], alvo: [0.8, 1.8, 0.9], fov: 40, e: ease.inOut },
  { t: c.a_condominio, pos: [1.4, 5.7, 13.6], alvo: [1.0, 1.6, 1.2], fov: 40, e: ease.inOut },
  { t: c.a_somado, pos: [0.9, 5.9, 14.2], alvo: [0.6, 1.7, 1.2], fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, pos: [0.8, 6.4, 15.0], alvo: [0.6, 1.7, 1.0], fov: 40 },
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
  const soma = prog(t, c.a_numero - 0.3, 0.6);
  const fim = prog(t, c.d_conhece - 0.2, 0.6);
  const vira = prog(t, c.v_parcela - 0.2, 0.5) * (1 - prog(t, c.a_opcao - 0.2, 0.5));
  const hi = (at: number) => prog(t, at - 0.2, 0.3) * (1 - prog(t, at + 0.9, 0.4));
  const ac = [
    0.5 * prog(t, c.h_bolso - 0.2, 0.4) * (1 - prog(t, c.h_mes - 0.2, 0.4)) + 0.7 * hi(c.a_parcela) + soma,
    0.7 * hi(c.a_condominio) + soma,
    0.7 * hi(c.a_iptu) + soma,
  ];
  const quedas = [c.h_parcela, c.h_mes, c.h_mes + 0.25];
  const env = (i: number) => s(c.t_tres - 0.3 + i * 0.18, 0.3) * (1 - prog(t, c.v_mes - 0.2, 0.5));
  let base = 0;
  return (
    <>
      <Poeira t={t} centro={[1, 2, 0]} n={22} />
      <Bloco pos={[4, 0, 0]} tam={[30, 0.02, 14]} surge={s(0.05, 0.2) * fimCena} mat="grafite" />
      <Predio pos={PRED} andares={5} escala={0.85} surge={s(0.1, 0.3) * fimCena} acende={fim * 0.55} />
      <Boneco pos={CLI} rot={0.7} escala={0.6} surge={s(0.2, 0.3) * fimCena} pose={vira > 0.5 ? "bracos" : "pe"} acende={fim * 0.4} />
      {/* a pilha: parcela, condomínio, IPTU ÷ 12 */}
      {H.map((h, i) => {
        const y = base; base += h;
        return <Bloco key={`b${i}`} pos={add(PIL, [0, y, 0])} tam={[1.2, h - 0.02, 1.2]} surge={s(quedas[i], 0.35) * fimCena} mat={i === 0 ? "argila" : "argila"} acende={Math.min(1, ac[i])} />;
      })}
      <Bloco pos={add(PIL, [0, 0.86, 0])} tam={[1.9, 0.04, 0.06]} surge={s(c.h_bolso, 0.3) * (1 - prog(t, c.v_parcela - 0.3, 0.4)) * fimCena} mat="aceso" acende={1} />
      {/* três envelopes na porta */}
      {ENV.map((p, i) => <Bloco key={`e${i}`} pos={add(p, [0, 0.02, 0])} tam={[0.5, 0.05, 0.36]} rot={0.2 * (i - 1)} surge={env(i) * fimCena} mat="alerta" acende={0.4} />)}
      {/* o corretor */}
      <Boneco pos={COR} rot={0.8} gravata escala={0.62} surge={s(c.a_opcao - 0.2, 0.3) * fimCena} pose={t > c.a_custo - 0.2 && t < c.d_conhece ? "aponta" : fim > 0.5 ? "bracos" : "pe"} acende={fim * 0.4} />
      <Fluxo de={add(COR, [0.3, 1.0, 0])} para={add(PIL, [-0.5, 1.4, 0])} altura={1.2} p={prog(t, c.a_custo - 0.3, 0.8) * (1 - prog(t, c.d_conhece, 0.5))} n={12} mat="aceso" />
      <ConeLuz pos={[0.8, 0, 0.8]} alt={6.5} raio={3.8} p={prog(t, 0.3, 0.6) * fimCena * 0.7} verde={fim} />
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  return { pos: [1.2, 8, 6] as V3, alvo: [1.2, 0, 0.8] as V3, intensidade: 0.6 * prog(t, 0.2, 0.6) };
};

export const placas = (t: number, c: Record<string, number>, tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  return [
    { id: "parcela", pos: add(PIL, [1.4, 0.4, 0.4]), texto: "PARCELA", tom: "neutra", p: ate(c.h_parcela - 0.1, c.cta_quer) },
    { id: "cabe", pos: add(PIL, [-1.4, 0.9, 0.4]), texto: "CABE NO BOLSO", tom: "acento", p: ate(c.h_bolso - 0.1, c.h_mes - 0.2) },
    { id: "mes", pos: add(PIL, [-1.4, 1.7, 0.4]), texto: "E O MÊS?", tom: "alerta", p: ate(c.h_mes - 0.1, c.c_conta - 0.2) },
    { id: "so", pos: add(CLI, [0, 1.7, 0]), texto: "SÓ A PARCELA", tom: "neutra", p: ate(c.c_conta - 0.1, c.c_esqueceu - 0.2) },
    { id: "cond", pos: add(PIL, [1.5, 0.95, 0.4]), texto: "CONDOMÍNIO", tom: "alerta", p: ate(c.c_condominio - 0.1, c.v_parcela - 0.3) },
    { id: "iptu", pos: add(PIL, [1.5, 1.5, 0.4]), texto: "IPTU ÷ 12", tom: "alerta", p: ate(c.c_iptu - 0.1, c.v_parcela - 0.3) },
    { id: "tres", pos: add(ENV[1], [0, 1.2, 0]), texto: "3 CONTAS NO 1º MÊS", tom: "alerta", p: ate(c.t_tres - 0.1, c.v_parcela - 0.3) },
    { id: "um", pos: add(PIL, [-1.4, 1.7, 0.4]), texto: "PAGA UM MÊS", tom: "acento", p: ate(c.v_mes - 0.2, c.a_opcao - 0.2) },
    { id: "cond2", pos: add(PIL, [1.5, 0.95, 0.4]), texto: "+ CONDOMÍNIO", tom: "acento", p: ate(c.a_condominio - 0.1, c.cta_quer) },
    { id: "iptu2", pos: add(PIL, [1.5, 1.5, 0.4]), texto: "+ IPTU ÷ 12", tom: "acento", p: ate(c.a_iptu - 0.1, c.cta_quer) },
    { id: "custo", pos: add(PIL, [0, 2.3, 0]), texto: "CUSTO DO MÊS", tom: "acento", p: ate(c.a_custo - 0.1, c.cta_quer + 0.2) },
    { id: "num", pos: add(COR, [0, 1.9, 0]), texto: "UM NÚMERO SÓ", tom: "acento", p: ate(c.a_numero - 0.1, c.d_conhece - 0.2) },
    { id: "susto", pos: add(CLI, [0, 1.8, 0]), texto: "SEM SUSTO", tom: "acento", p: ate(c.d_susto - 0.3, c.cta_quer + 0.2) },
  ];
};
