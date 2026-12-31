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
 * ATIVO-D0405-21 — "Desenhe a casa onde você cresceu" (grade 05/04/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Papel e lápis → risada → cozinha com a mesa → janela, quintal e avó → ficha × desenho → folha e dois minutos → onde todo mundo ficava → igual ou nunca mais → fila do banheiro → foto do desenho → comece pela cozinha → lembrança ruim → casa do amigo → ficha × desenho.
 * Cliente e casa inventados. Fontes na Parte A do roteiro.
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
const CLI = { ...VIS.comprador, cabeloTipo: "curto" as const, terno: "#6E7480", sombraTerno: "#59606E" };
/** Pessoa-ícone (base em 0, ~170 × 260). */
const Pes: React.FC<{ x: number; y: number; s?: number; k: string; p: string }> = ({ x, y, s = 1, k, p }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle cy={-196} r={52} fill={p} /><path d="M-84 0 Q-84 -126 0 -126 Q84 -126 84 0 Z" fill={k} /></g>;
/** Folha de papel (centro em 0). */
const Flh: React.FC<{ w: number; h: number; k?: string }> = ({ w, h, k = "#F4F4F2" }) => <g><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill={k} /><path d={`M${w / 2 - 60} ${-h / 2} V${-h / 2 + 60} H${w / 2}`} fill="#C9CDD4" strokeWidth={10} /></g>;
/** Lápis (ponta em 0, para cima e à direita). */
const Lap: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) rotate(38) scale(${s})`}><path d="M0 0 L-24 -52 H24 Z" fill="#E8B48C" /><rect x={-24} y={-228} width={48} height={176} fill={A.hex} /><rect x={-24} y={-262} width={48} height={36} rx={9} fill="#C9CDD4" /></g>;
/** Casa em traço de lápis (base em 0, ~300 × 270): `p` traço 0–1. */
const Trc: React.FC<{ x: number; y: number; s?: number; p?: number; k?: string }> = ({ x, y, s = 1, p = 1, k = INK }) => <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={k} strokeWidth={15}><path d="M-120 0 V-150 L0 -262 L120 -150 V0 Z" pathLength={1} strokeDasharray={`${p} 2`} /><path d="M-26 0 V-86 H34 V0" pathLength={1} strokeDasharray={`${Math.max(0, p * 2 - 1)} 2`} opacity={p > 0.5 ? 1 : 0} /></g>;
/** Papel, lápis e a casa surgindo: `n` 0–1, `p` 0–1. */
export const Fol: React.FC<{ n: number; p: number }> = ({ n, p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="rotate(-2)"><Flh w={600} h={400} /><Trc x={-30} y={150} s={1.12} p={p} /></g><g opacity={n > 0 ? 1 : 0.6}><Lap x={120 + 60 * Math.sin(p * 14)} y={120 - 120 * p} s={0.96} /></g></g>;
/** Cozinha com mesa no meio: `p` 0–1. */
export const Coz: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Flh w={620} h={404} /><g fill="none" strokeWidth={14}><path d="M-250 -150 H250 V160 H-250 Z" pathLength={1} strokeDasharray={`${Math.min(1, p * 1.6)} 2`} /><g opacity={p > 0.35 ? 1 : 0}><rect x={-226} y={-128} width={120} height={78} rx={8} /><circle cx={-186} cy={-90} r={17} /><circle cx={-144} cy={-90} r={17} /></g></g><g opacity={p > 0.6 ? 1 : 0}><rect x={-104} y={-26} width={208} height={108} rx={14} fill={A.hex} />{[[-150, 28], [150, 28], [0, -70], [0, 126]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={25} fill="#C9CDD4" strokeWidth={11} />)}</g></g>;
/** O desenho cresce sozinho: `n` 0–3. */
export const Ddn: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Flh w={660} h={404} /><Trc x={-80} y={160} s={1.2} />{n > 0 ? <g strokeWidth={13}><rect x={-196} y={-14} width={70} height={74} rx={6} fill={A.hex} /><path d="M-161 -14 V60 M-196 23 H-126" /></g> : null}{n > 1 ? <g strokeWidth={13}><path d="M196 160 V20" strokeWidth={24} /><circle cx={196} cy={-26} r={78} fill="#C9CDD4" /><path d="M98 160 H290" /></g> : null}{n > 2 ? <g transform="translate(-76 158)"><circle cy={-108} r={26} fill={DS.apoio.pele[2]} strokeWidth={10} /><circle cx={0} cy={-142} r={15} fill="#C9CDD4" strokeWidth={9} /><path d="M-42 0 Q-42 -78 0 -78 Q42 -78 42 0 Z" fill={DS.cor.alerta.hex} strokeWidth={10} /></g> : null}</g>;
/** Ficha × desenho: `n` 0–2. */
export const Fxd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-178 0)" opacity={n > 1 ? 0.55 : n > 0 ? 1 : 0.4}><rect x={-154} y={-196} width={308} height={386} rx={20} fill="#C9CDD4" /><Tx y={-116} s={64} cor={INK}>ficha</Tx><path d="M-120 -82 H120" strokeWidth={9} /><Tx y={14} s={54} cor={INK}>3 quartos</Tx><Tx y={110} s={54} cor={INK}>2 vagas</Tx></g><g transform="translate(178 0)" opacity={n > 1 ? 1 : 0.35}><rect x={-154} y={-196} width={308} height={386} rx={20} fill={n > 1 ? A.hex : "#F4F4F2"} /><Trc x={0} y={130} s={0.94} /><path d="M0 -16 C-34 -40 -28 -70 -10 -66 C-3 -65 0 -56 0 -53 C0 -56 3 -65 10 -66 C28 -70 34 -40 0 -16 Z" fill={DS.cor.alerta.hex} strokeWidth={8} /></g></g>;
/** Folha, caneta e dois minutos: `n` 0–2, `g` ponteiro 0–1. */
export const Doi: React.FC<{ n: number; g: number }> = ({ n, g }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-176 0)" opacity={n > 0 ? 1 : 0.4}><Flh w={290} h={380} /><Lap x={-20} y={96} s={0.86} /></g><g transform="translate(180 0)" opacity={n > 1 ? 1 : 0.35}><circle r={166} fill={n > 1 ? A.hex : "#C9CDD4"} /><circle r={130} fill="#F4F4F2" strokeWidth={11} /><path d="M0 0 V-96" transform={`rotate(${360 * g})`} strokeWidth={16} /><Tx y={76} s={62} cor={INK}>2 min</Tx></g></g>;
/** Todo mundo em volta da mesa: `n` 0–1. */
export const Mes: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[-222, -74, 74, 222].map((x, i) => <g key={x} opacity={n > 0 ? 1 : 0.35}><Pes x={x} y={92} s={0.86} k={["#6E7480", "#C9CDD4", "#6E86B0", "#59606E"][i]} p={DS.apoio.pele[[3, 2, 4, 3][i]]} /></g>)}<rect x={-330} y={62} width={660} height={62} rx={16} fill={n > 0 ? A.hex : "#8E9096"} /><path d="M-260 124 V196 M260 124 V196" strokeWidth={26} /></g>;
/** Igual ou nunca mais: `n` 0–2. */
export const Igu: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-176 0)" opacity={n > 0 ? 1 : 0.35}><rect x={-156} y={-190} width={312} height={380} rx={22} fill={n > 0 ? A.hex : "#C9CDD4"} /><path d="M0 26 C-88 -36 -74 -120 -28 -112 C-8 -109 0 -88 0 -78 C0 -88 8 -109 28 -112 C74 -120 88 -36 0 26 Z" fill="#F4F4F2" /><Tx y={138} s={84} cor={INK}>igual</Tx></g><g transform="translate(176 0)" opacity={n > 1 ? 1 : 0.35}><rect x={-156} y={-190} width={312} height={380} rx={22} fill={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} /><path d="M-58 -128 L58 -12 M58 -128 L-58 -12" strokeWidth={34} /><Tx y={88} s={68} cor={INK}>nunca</Tx><Tx y={154} s={68} cor={INK}>mais</Tx></g></g>;
/** Fila do banheiro: `n` 0–3. */
export const Bnh: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-336} y={-186} width={200} height={366} fill="#59606E" /><rect x={-314} y={-164} width={156} height={344} fill={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} /><circle cx={-184} cy={10} r={12} fill="#F4F4F2" strokeWidth={9} /><path d="M-336 184 H336" stroke="#C9CDD4" strokeWidth={16} />{[0, 1, 2].map((i) => n > i ? <Pes key={i} x={-46 + i * 144} y={176} s={0.86 - i * 0.05} k={["#6E7480", "#C9CDD4", "#6E86B0"][i]} p={DS.apoio.pele[[3, 2, 4][i]]} /> : null)}</g>;
/** Foto do desenho: `n` 0–1. */
export const Cel: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={0.6} transform="rotate(-3)"><Flh w={640} h={380} /></g><g><rect x={-130} y={-204} width={260} height={404} rx={34} fill="#59606E" /><rect x={-104} y={-164} width={208} height={300} rx={12} fill="#F4F4F2" strokeWidth={11} /><Trc x={0} y={90} s={0.68} /><circle cy={168} r={17} fill={n > 0 ? A.hex : "#C9CDD4"} strokeWidth={8} />{n > 0 ? <path d="M-84 -106 V-144 H-46 M84 -106 V-144 H46 M-84 78 V116 H-46 M84 78 V116 H46" fill="none" stroke={A.hex} strokeWidth={16} /> : null}</g></g>;
/** Visita começando pela cozinha: `n` 0–1, `p` caminho 0–1. */
export const Cam: React.FC<{ n: number; p: number }> = ({ n, p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-310} y={-196} width={620} height={384} rx={10} fill="#F4F4F2" /><rect x={0} y={-196} width={310} height={210} fill={n > 0 ? A.hex : "#C9CDD4"} /><path d="M0 -196 V188 M-310 14 H-90 M90 14 H310" /><Tx x={156} y={-92} s={66} cor={INK}>cozinha</Tx><Tx x={156} y={-20} s={66} cor={INK}>1º</Tx><path d="M-150 172 V96 H46 V-10" fill="none" stroke={DS.cor.alerta.hex} strokeWidth={20} pathLength={1} strokeDasharray={`${p} 2`} opacity={p > 0.02 ? 1 : 0} /></g>;
/** Lembrança ruim: `n` 0–1, `t` chuva. */
export const Rui: React.FC<{ n: number; t: number }> = ({ n, t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={0.8}><Flh w={600} h={400} k="#C9CDD4" /><Trc x={0} y={176} s={0.86} k="#59606E" /></g>{n > 0 ? <g><path d="M-120 -70 Q-180 -72 -176 -122 Q-168 -166 -112 -160 Q-90 -210 -20 -200 Q40 -206 64 -164 Q134 -174 142 -118 Q144 -72 96 -70 Z" fill="#59606E" />{[-96, -20, 56].map((x, i) => <path key={x} d={`M${x} ${-40 + 60 * ((t * 1.1 + i * 0.33) % 1)} v34`} stroke="#6E86B0" strokeWidth={17} />)}</g> : null}</g>;
/** A casa do amigo: `n` 0–1. */
export const Amg: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-336 186 H336" stroke="#C9CDD4" strokeWidth={16} /><g transform="translate(-190 178)" opacity={n > 0 ? 0.45 : 1}><path d="M-110 0 V-140 L0 -240 L110 -140 V0 Z" fill="#8E9096" /></g><g transform="translate(150 178)" opacity={n > 0 ? 1 : 0.35}><path d="M-170 0 V-210 L0 -366 L170 -210 V0 Z" fill={n > 0 ? A.hex : "#C9CDD4"} /><Pes x={-58} y={-4} s={0.66} k="#6E7480" p={DS.apoio.pele[3]} /><Pes x={62} y={-4} s={0.66} k="#F4F4F2" p={DS.apoio.pele[1]} /></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_rir - 0.75;
  const t3 = c.t_cozinha - 0.9;
  const t4 = c.p_janela - 0.8;
  const t5 = c.v_quartos - 1.4;
  const t6 = c.a_folha - 0.9;
  const t7 = c.a_ficava - 1.5;
  const t8 = c.a_igual - 0.85;
  const t9 = c.a_banheiro - 1.05;
  const t10 = c.a_fotografe - 0.6;
  const t11 = c.a_visita - 0.65;
  const t12 = c.a_boa - 1.1;
  const t13 = c.a_amigo - 1.2;
  const t14 = c.d_ficha - 1.7;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 papel", a: 0, b: t2, clima: "explicacao", vin: 0.74, push: 0.015, hits: [c.h_desenhar, c.h_cresceu], punch: [{ at: c.h_desenhar, s: 1.0 }, { at: c.h_cresceu, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fol n={t > c.h_desenhar - 0.5 ? 1 : 0} p={prog(t, c.h_desenhar - 0.2, 1.7, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="PEÇA UM DESENHO" size={72} />,
    },
    {
      id: "2 rir", a: t2, b: t3, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.t_rir], punch: [{ at: c.t_rir, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t2 + 0.05} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={100}>Desenhar?</Tx><Tx y={80} s={100}>Eu? Haha!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="ELE VAI RIR" size={92} />,
    },
    {
      id: "3 cozinha", a: t3, b: t4, clima: "memoria", vin: 0.8, push: 0.015, hits: [c.t_cozinha], punch: [{ at: c.t_cozinha, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Coz p={prog(t, c.t_cozinha - 0.5, 2.0, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="PELA COZINHA" size={84} />,
    },
    {
      id: "4 sozinho", a: t4, b: t5, clima: "memoria", vin: 0.8, push: 0.015, hits: [c.p_janela, c.p_quintal, c.p_avo], punch: [{ at: c.p_janela, s: 1.0 }, { at: c.p_quintal, s: 1.0 }, { at: c.p_avo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ddn n={(t > c.p_janela - 0.2 ? 1 : 0) + (t > c.p_quintal - 0.2 ? 1 : 0) + (t > c.p_avo - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="SEM VOCÊ PEDIR" size={76} />,
    },
    {
      id: "5 ficha", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_quartos, c.v_papel], punch: [{ at: c.v_quartos, s: 1.0 }, { at: c.v_papel, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fxd n={(t > c.v_quartos - 0.4 ? 1 : 0) + (t > c.v_papel - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="O PEDIDO E O PAPEL" size={64} />,
    },
    {
      id: "6 dois", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_folha, c.a_minutos], punch: [{ at: c.a_folha, s: 1.0 }, { at: c.a_minutos, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Doi n={(t > c.a_folha - 0.3 ? 1 : 0) + (t > c.a_minutos - 0.4 ? 1 : 0)} g={prog(t, c.a_minutos - 0.3, 1.8, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t6, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="DOIS MINUTOS" size={84} />,
    },
    {
      id: "7 ficava", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_ficava], punch: [{ at: c.a_ficava, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mes n={t > c.a_ficava - 0.5 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="1 · ONDE FICAVAM?" size={68} />,
    },
    {
      id: "8 igual", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_igual, c.a_mais], punch: [{ at: c.a_igual, s: 1.0 }, { at: c.a_mais, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Igu n={(t > c.a_igual - 0.3 ? 1 : 0) + (t > c.a_mais - 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="2 E 3 · IGUAL?" size={84} />,
    },
    {
      id: "9 banheiro", a: t9, b: t10, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_banheiro], punch: [{ at: c.a_banheiro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Bnh n={(t > c.a_banheiro - 0.3 ? 1 : 0) + (t > c.a_banheiro + 0.5 ? 1 : 0) + (t > c.a_banheiro + 0.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="UM BANHEIRO SÓ" cor="red" size={76} />,
    },
    {
      id: "10 foto", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_fotografe], punch: [{ at: c.a_fotografe, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cel n={t > c.a_fotografe - 0.1 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="PEÇA E FOTOGRAFE" size={68} />,
    },
    {
      id: "11 visita", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_visita], punch: [{ at: c.a_visita, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cam n={t > c.a_visita + 0.7 ? 1 : 0} p={prog(t, c.a_visita, 1.2, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="COMECE POR AQUI" cor="green" size={70} />,
    },
    {
      id: "12 ruim", a: t12, b: t13, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_boa], punch: [{ at: c.a_boa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rui t={t} n={t > c.a_boa - 0.4 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="NÃO INSISTA" size={90} />,
    },
    {
      id: "13 amigo", a: t13, b: t14, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_amigo], punch: [{ at: c.a_amigo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Amg n={t > c.a_amigo - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="A CASA DE UM AMIGO" cor="green" size={62} />,
    },
    {
      id: "14 final", a: t14, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_ficha, c.d_desenho], punch: [{ at: c.d_ficha, s: 1.0 }, { at: c.d_desenho, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fxd n={(t > c.d_ficha - 0.6 ? 1 : 0) + (t > c.d_desenho - 0.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="CABE NUM DESENHO" cor="green" size={68} />,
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
