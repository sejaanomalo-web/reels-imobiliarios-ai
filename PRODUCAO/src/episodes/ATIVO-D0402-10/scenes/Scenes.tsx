import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { ease, prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, type Clima, Flash,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0402-10 — "Uma casa, dois lotes" (grade 02/04/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Casa em cima de dois lotes → uma matrícula só → sala e quarto separados → uma porta e dois registros → trena na frente → dez × vinte metros → cadê a outra → mesmo dono → dívida presa → juntar no cartório → pergunta ao banco → dois números na proposta → casa e terrenos.
 * Caso inventado, desenhos ilustrativos. Fontes na Parte A do roteiro.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

const INK = "#16181D";
/** Balão de fala; `pontos` = silêncio (três pontos que pulsam). */
export const Balao: React.FC<{ w: number; h: number; t: number; pontos?: boolean; bico?: number; cor?: string; children?: React.ReactNode }> = ({ w, h, t, pontos = false, bico = 1, cor = "#F4F4F2", children }) => (
  <g strokeLinejoin="round"><path d={`M${-w / 2 + 40} ${-h / 2} H${w / 2 - 40} q40 0 40 40 V${h / 2 - 40} q0 40 -40 40 H${bico * 70 + 30} L${bico * 90} ${h / 2 + 62} L${bico * 70 - 40} ${h / 2} H${-w / 2 + 40} q-40 0 -40 -40 V${-h / 2 + 40} q0 -40 40 -40 Z`} fill={cor} stroke={INK} strokeWidth={10} />
    {pontos ? [-1, 0, 1].map((i) => <circle key={i} cx={i * 74} r={24 + 7 * Math.sin(t * 5 - i * 0.9)} fill={INK} />) : null}{children}</g>
);
const Tx: React.FC<{ y: number; s?: number; x?: number; cor?: string; children: React.ReactNode }> = ({ y, s = 60, x = 0, cor = INK, children }) => <text x={x} y={y} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={s} fill={cor} stroke="none">{children}</text>;
/** Casa larga (base em 0, ~420 × 230): `e` cor da metade esquerda, `d` da direita. */
const Lar: React.FC<{ x: number; y: number; s?: number; e: string; d: string }> = ({ x, y, s = 1, e, d }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-190} y={-140} width={190} height={140} fill={e} /><rect x={0} y={-140} width={190} height={140} fill={d} /><path d="M-224 -136 L-120 -236 H120 L224 -136 Z" fill="#59606E" /><rect x={-150} y={-104} width={76} height={64} fill="#2C3E66" strokeWidth={11} /><rect x={-34} y={-100} width={68} height={100} fill="#8E9096" strokeWidth={11} /><rect x={74} y={-104} width={76} height={64} fill="#2C3E66" strokeWidth={11} /></g>;
/** Matrícula (centro em 0, 260 × 320): `n` número grande. */
const Mtr: React.FC<{ x: number; y: number; s?: number; k: string; a: string; o?: number }> = ({ x, y, s = 1, k, a, o = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><rect x={-130} y={-160} width={260} height={320} rx={18} fill="#F4F4F2" /><rect x={-130} y={-160} width={260} height={74} rx={18} fill={k} /><Tx y={-106} s={46} cor={INK}>matrícula</Tx><Tx y={54} s={150} cor={INK}>{a}</Tx><path d="M-90 104 H90" stroke="#C9CDD4" strokeWidth={16} /></g>;
/** Casa pisando nos dois lotes: `n` 0–2. */
export const Lts: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-330 84 H-6 V196 H-330 Z" fill={n > 0 ? "#8E9096" : "#59606E"} /><path d="M6 84 H330 V196 H6 Z" fill={n > 1 ? DS.cor.alerta.hex : "#8E9096"} /><Lar x={0} y={92} s={1.18} e="#F4F4F2" d="#F4F4F2" />{n > 1 ? <path d="M0 -236 V200" stroke={DS.cor.alerta.hex} strokeWidth={18} strokeDasharray="30 22" /> : null}<Tx x={-168} y={164} s={64} cor={INK}>lote 1</Tx>{n > 1 ? <Tx x={168} y={164} s={64} cor={INK}>lote 2</Tx> : null}</g>;
/** O dono mandou uma só: `n` 0–2. */
export const Uma: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 1 ? 1 : 0.35}><Mtr x={-172} y={-6} s={1.16} k={n > 1 ? A.hex : "#C9CDD4"} a="1" /></g><g transform="translate(172 -6) scale(1.16)" opacity={n > 1 ? 1 : 0.35}><rect x={-130} y={-160} width={260} height={320} rx={18} fill="#59606E" strokeDasharray="30 22" /><Tx y={54} s={170} cor="#F4F4F2">?</Tx></g></g>;
/** A casa cortada: `n` 0–2. */
export const Crt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-34 0)"><path d="M-300 196 H0" stroke="#C9CDD4" strokeWidth={18} /><rect x={-270} y={-26} width={266} height={216} fill={n > 0 ? A.hex : "#C9CDD4"} /><path d="M-310 -22 L-160 -170 H-4 V-22 Z" fill="#59606E" /><Tx x={-138} y={106} s={90} cor={INK}>sala</Tx></g><g transform={`translate(${n > 1 ? 52 : 34} 0) rotate(${n > 1 ? 3 : 0})`}><path d="M0 196 H300" stroke="#C9CDD4" strokeWidth={18} /><rect x={4} y={-26} width={266} height={216} fill={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} /><path d="M310 -22 L160 -170 H4 V-22 Z" fill="#59606E" /><Tx x={138} y={106} s={66} cor={INK}>quarto</Tx></g></g>;
/** Uma porta, dois registros: `n` 0–2. */
export const Prt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.35}><rect x={-316} y={-190} width={220} height={376} rx={12} fill="#8E9096" /><circle cx={-136} cy={10} r={15} fill="#F4F4F2" /><Tx x={-206} y={-60} s={140} cor={INK}>1</Tx></g><path d="M-74 0 H-26 m-22 -26 l24 26 l-24 26" fill="none" stroke="#F4F4F2" strokeWidth={17} /><Mtr x={88} y={0} s={0.74} k={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} a="1" o={n > 1 ? 1 : 0.35} /><Mtr x={290} y={0} s={0.74} k={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} a="2" o={n > 1 ? 1 : 0.35} /></g>;
/** Trena na frente do terreno: `p` 0–1. */
export const Trn: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={0} y={60} s={1.02} e="#F4F4F2" d="#F4F4F2" /><path d="M-330 66 H330" stroke="#8E9096" strokeWidth={20} /><path d="M-310 128 H310" strokeWidth={44} /><path d={`M-310 128 H${-310 + 620 * Math.max(0.02, p)}`} stroke={A.hex} strokeWidth={26} />{[-310, 310].map((x, i) => <path key={x} d={`M${x} 84 V172`} strokeWidth={16} opacity={i && p < 0.95 ? 0.3 : 1} />)}</g>;
/** O papel diz dez, a trena diz vinte: `n` 0–2. */
export const Dez: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[["no papel", "10 m"], ["na trena", "20 m"]].map(([a, b], i) => <g key={a} transform={`translate(${-174 + i * 348} 0)`} opacity={n > i ? 1 : 0.35}><rect x={-160} y={-196} width={320} height={384} rx={20} fill="#F4F4F2" /><rect x={-160} y={-196} width={320} height={100} rx={20} fill={n > i ? (i ? DS.cor.alerta.hex : A.hex) : "#C9CDD4"} /><Tx y={-126} s={60} cor={INK}>{a}</Tx><Tx y={64} s={102} cor={INK}>{b}</Tx><path d={i ? "M-116 132 H116" : "M-116 132 H0"} stroke="#8E9096" strokeWidth={24} /></g>)}</g>;
/** Mesmo dono nas duas: `n` 0–1. */
export const Dno: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Mtr x={-210} y={24} s={0.98} k={n > 0 ? A.hex : "#C9CDD4"} a="1" /><Mtr x={210} y={24} s={0.98} k={n > 0 ? A.hex : "#C9CDD4"} a="2" /><g transform="translate(0 20)"><circle cy={-52} r={50} fill={DS.apoio.pele[2]} strokeWidth={12} /><path d="M-72 118 Q-72 14 0 14 Q72 14 72 118 Z" fill="#59606E" strokeWidth={12} /></g><path d="M-150 -170 Q0 -230 150 -170" fill="none" stroke={n > 0 ? A.hex : "#8E9096"} strokeWidth={16} strokeDasharray="24 20" /></g>;
/** Dívida presa numa das matrículas: `n` 0–1. */
export const Div: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Mtr x={-172} y={-4} s={1.14} k={A.hex} a="1" /><Mtr x={172} y={-4} s={1.14} k={n > 0 ? DS.cor.alerta.hex : A.hex} a="2" />{n > 0 ? <g transform="translate(172 104) rotate(-5)"><rect x={-150} y={-52} width={300} height={104} rx={18} fill={DS.cor.alerta.hex} /><Tx y={26} s={74} cor={INK}>dívida</Tx></g> : null}</g>;
/** Juntar as duas numa só: `n` 0–2. */
export const Jnt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{n < 2 ? <><Mtr x={n > 0 ? -140 : -190} y={0} s={1.12} k={n > 0 ? A.hex : "#C9CDD4"} a="1" /><Mtr x={n > 0 ? 140 : 190} y={0} s={1.12} k={n > 0 ? A.hex : "#C9CDD4"} a="2" /></> : <><rect x={-290} y={-190} width={580} height={376} rx={22} fill="#F4F4F2" /><rect x={-290} y={-190} width={580} height={98} rx={22} fill={A.hex} /><Tx y={-120} s={64} cor={INK}>uma só</Tx><g transform="translate(0 154)"><path d="M-180 0 H-4 V-60 H-180 Z M4 0 H180 V-60 H4 Z" fill="#8E9096" /><g transform="translate(0 -56)"><Lar x={0} y={0} s={0.62} e="#F4F4F2" d="#F4F4F2" /></g></g></>}</g>;
/** Pergunta ao banco: `n` 0–1. */
export const Bnc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-160 0)"><path d="M-160 -90 L0 -196 L160 -90 Z" fill="#8E9096" /><rect x={-140} y={-90} width={280} height={74} fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx y={-34} s={58} cor={INK}>banco</Tx><rect x={-130} y={-16} width={260} height={166} fill="#F4F4F2" />{[-84, 0, 84].map((q) => <path key={q} d={`M${q} -10 V146`} strokeWidth={22} />)}<rect x={-164} y={150} width={328} height={32} fill="#8E9096" /></g><g opacity={n > 0 ? 1 : 0.4}><rect x={46} y={-176} width={280} height={156} rx={18} fill="#F4F4F2" /><Tx x={186} y={-74} s={60} cor={INK}>assim?</Tx><rect x={46} y={16} width={280} height={156} rx={18} fill="#F4F4F2" /><Tx x={186} y={112} s={52} cor={INK}>numa só?</Tx></g></g>;
/** Proposta com os dois números: `n` 0–1. */
export const Nms: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-280} y={-206} width={560} height={404} rx={22} fill="#F4F4F2" /><Tx y={-122} s={76} cor={INK}>proposta</Tx>{[0, 1].map((i) => <g key={i} transform={`translate(0 ${-26 + i * 124})`}><rect x={-230} y={-50} width={460} height={100} rx={18} fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx y={24} s={64} cor={INK}>{`matrícula ${i + 1}`}</Tx></g>)}</g>;
/** Ele vê a casa, você confere o chão: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 1 ? 0.55 : 1}><Lar x={0} y={26} s={1.06} e={n > 0 ? "#F4F4F2" : "#C9CDD4"} d={n > 0 ? "#F4F4F2" : "#C9CDD4"} /></g>{[0, 1].map((i) => <g key={i} transform={`translate(${-166 + i * 332} 116)`} opacity={n > 1 ? 1 : 0.4}><rect x={-158} y={-82} width={316} height={166} rx={10} fill={n > 1 ? A.hex : "#8E9096"} /><Tx y={32} s={96} cor={INK}>{String(i + 1)}</Tx></g>)}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_quintal - 1.0;
  const t3 = c.p_sala - 1.7;
  const t4 = c.v_porta - 0.55;
  const t5 = c.a_frente - 2.0;
  const t6 = c.a_frente + 0.75;
  const t7 = c.a_outra - 0.42;
  const t8 = c.a_dono - 1.55;
  const t9 = c.a_divida - 0.42;
  const t10 = c.a_juntar - 2.0;
  const t11 = c.a_banco - 1.0;
  const t12 = c.a_numeros - 1.9;
  const t13 = c.d_casa - 0.75;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 lotes", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_so, c.h_dois], punch: [{ at: c.h_so, s: 1.0 }, { at: c.h_dois, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lts n={(t > c.h_so - 0.3 ? 1 : 0) + (t > c.h_dois - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="UMA CASA SÓ" size={88} />,
    },
    {
      id: "2 uma", a: t2, b: t3, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_quintal, c.t_uma], punch: [{ at: c.t_quintal, s: 1.0 }, { at: c.t_uma, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Uma n={(t > c.t_quintal - 0.3 ? 1 : 0) + (t > c.t_uma - 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="ELE MANDOU UMA" size={78} />,
    },
    {
      id: "3 corte", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_sala, c.p_quarto], punch: [{ at: c.p_sala, s: 1.0 }, { at: c.p_quarto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Crt n={(t > c.p_sala - 0.3 ? 1 : 0) + (t > c.p_quarto - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="COMPRA A METADE" cor="red" size={74} />,
    },
    {
      id: "4 porta", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_porta, c.v_dois], punch: [{ at: c.v_porta, s: 1.0 }, { at: c.v_dois, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prt n={(t > c.v_porta - 0.3 ? 1 : 0) + (t > c.v_dois - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="DOIS REGISTROS" cor="red" size={80} />,
    },
    {
      id: "5 trena", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_frente], punch: [{ at: c.a_frente, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Trn p={prog(t, c.a_frente - 0.7, 0.9, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="MEÇA A FRENTE" size={86} />,
    },
    {
      id: "6 dez", a: t6, b: t7, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_vinte], punch: [{ at: c.a_vinte, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dez n={(t > c.a_vinte - 1.5 ? 1 : 0) + (t > c.a_vinte - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="NÃO BATE" cor="red" size={100} />,
    },
    {
      id: "7 outra", a: t7, b: t8, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_outra], punch: [{ at: c.a_outra, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t7 + 0.05} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={98}>Cadê a outra</Tx><Tx y={80} s={98}>matrícula?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t7, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="PROCURE" size={100} />,
    },
    {
      id: "8 dono", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_dono], punch: [{ at: c.a_dono, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dno n={t > c.a_dono - 0.4 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="É O MESMO DONO?" size={74} />,
    },
    {
      id: "9 divida", a: t9, b: t10, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_divida], punch: [{ at: c.a_divida, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Div n={t > c.a_divida - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="TEM DÍVIDA PRESA?" cor="red" size={68} />,
    },
    {
      id: "10 juntar", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_juntar, c.a_vizinhos], punch: [{ at: c.a_juntar, s: 1.0 }, { at: c.a_vizinhos, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Jnt n={(t > c.a_juntar - 0.5 ? 1 : 0) + (t > c.a_vizinhos + 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="DÁ PARA JUNTAR?" cor="green" size={74} />,
    },
    {
      id: "11 banco", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_banco], punch: [{ at: c.a_banco, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Bnc n={t > c.a_banco - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="PERGUNTE AO BANCO" size={66} />,
    },
    {
      id: "12 numeros", a: t12, b: t13, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_numeros], punch: [{ at: c.a_numeros, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Nms n={t > c.a_numeros - 0.6 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="ESCREVA OS DOIS" cor="green" size={74} />,
    },
    {
      id: "13 final", a: t13, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_casa, c.d_terrenos], punch: [{ at: c.d_casa, s: 1.0 }, { at: c.d_terrenos, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_casa - 0.4 ? 1 : 0) + (t > c.d_terrenos - 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="CONFIRA EMBAIXO" cor="green" size={74} />,
    },
  ];
};

export const Planos: React.FC<{ t: number; shots: Shot[] }> = ({ t, shots }) => {
  const s = shots.find((q) => t >= q.a && t < q.b);
  if (!s) return null;
  return (
    <>
      <Raios t={t} clima={s.clima} vin={s.vin} />
      <CamCartoon t={t} t0={s.a} push={s.push} punch={s.punch} hits={s.hits}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>{s.svg?.(t)}</svg>
        {s.html?.(t)}
      </CamCartoon>
      {s.selo?.(t)}
      {s.flash !== undefined ? <Flash t={t} at={s.flash} /> : null}
    </>
  );
};
