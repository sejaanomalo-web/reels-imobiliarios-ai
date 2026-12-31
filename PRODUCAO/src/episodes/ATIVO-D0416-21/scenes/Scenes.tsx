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
 * ATIVO-D0416-21 — "Qual você quer ver primeiro?" (grade 16/04/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Três fichas sem ordem → silêncio, varanda, preço → a pergunta → aponta a mais cara → pedido × ímã → três com foto e linha → primeiro e por quê → a palavra → o último → trajeto → amanhã → mudou → pódio.
 * Renata é personagem. Fontes na Parte A do roteiro.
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
/** Selo de certo (`c`) ou de errado (centro em 0). */
const Sel: React.FC<{ x: number; y: number; c: boolean; r?: number }> = ({ x, y, c, r = 44 }) => <g transform={`translate(${x} ${y}) scale(${r / 44})`}><circle r={44} fill={c ? A.hex : DS.cor.alerta.hex} strokeWidth={11} /><path d={c ? "M-19 2 l13 14 l25 -31" : "M-16 -16 L16 16 M16 -16 L-16 16"} fill="none" strokeWidth={12} /></g>;
/** Ficha de imóvel (centro em 0, 190 × 300): `k` cor da casa, `c` fundo. */
const Fix: React.FC<{ x: number; y: number; s?: number; r?: number; k: string; c?: string; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, k, c = "#F4F4F2", children }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-95} y={-150} width={190} height={300} rx={18} fill={c} /><rect x={-72} y={-126} width={144} height={128} rx={8} fill="#DDE6F0" strokeWidth={9} /><path d="M-42 -6 V-58 L0 -96 L42 -58 V-6 Z" fill={k} strokeWidth={9} />{children}</g>;
/** Três fichas sem ordem: `n` 0–1. */
export const Tfc: React.FC<{ n: number; q?: number }> = ({ n, q = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2].map((i) => <Fix key={i} x={-216 + i * 216} y={(i % 2 ? 16 : -10) * q} s={1.06} r={[-7, 3, 8][i] * (1 - 0.4 * q)} k={i === 1 ? A.hex : "#6E86B0"}><Tx y={104} s={104} cor={n > 0 ? A.hex : "#8E9096"}>?</Tx></Fix>)}</g>;
/** Três desejos: `n` 0–3, `p` preço em primeiro. */
export const Des: React.FC<{ n: number; p: boolean }> = ({ n, p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["silêncio", "varanda", "preço"].map((a, i) => { const o = n > i, v = p && i === 2; return <g key={a} transform={`translate(0 ${-132 + i * 132})`} opacity={o ? 1 : 0.3}><rect x={-280} y={-56} width={560} height={112} rx={20} fill={v ? A.hex : "#F4F4F2"} /><circle cx={-210} r={38} fill={v ? "#F4F4F2" : "#C9CDD4"} strokeWidth={9} /><Tx x={-210} y={18} s={50} cor={INK}>{v ? "1" : "·"}</Tx><Tx x={46} y={22} s={64} cor={INK}>{a}</Tx></g>; })}</g>;
/** Aponta a mais cara: `n` 0–2. */
export const Car: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["R$", "R$ R$", "R$"].map((a, i) => <Fix key={i} x={-216 + i * 216} y={n > 0 && i === 1 ? -24 : 0} s={1.06} k={n > 0 && i === 1 ? A.hex : "#8E9096"} c={n > 0 && i === 1 ? "#F4F4F2" : "#C9CDD4"}><Tx y={82} s={i === 1 ? 50 : 60} cor={INK}>{a}</Tx></Fix>)}{n > 1 ? <g><path d="M-52 -84 H52 V-28 M-52 -84 V-28 M-52 -56 H52 M-26 -84 V-28 M0 -84 V-28 M26 -84 V-28" fill="none" stroke={INK} strokeWidth={8} /><path d="M0 196 V130 m-32 32 l32 -32 l32 32" fill="none" stroke={A.hex} strokeWidth={22} /></g> : null}</g>;
/** Pedido × o que puxa: `n` 0–2. */
export const Ima: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.35} transform="translate(-170 0)"><rect x={-126} y={-170} width={252} height={340} rx={18} fill="#F4F4F2" />{[0, 1, 2].map((i) => <g key={i}><circle cx={-76} cy={-102 + i * 78} r={18} fill="#8E9096" strokeWidth={8} /><path d={`M-36 ${-102 + i * 78} H86`} stroke="#C9CDD4" strokeWidth={17} /></g>)}<Tx y={144} s={48} cor={INK}>pedido</Tx></g><g opacity={n > 1 ? 1 : 0.35} transform="translate(170 0)"><path d="M-110 -150 V-10 Q-110 104 0 104 Q110 104 110 -10 V-150 H44 V-10 Q44 40 0 40 Q-44 40 -44 -10 V-150 Z" fill={n > 1 ? A.hex : "#8E9096"} /><path d="M-110 -100 H-44 M44 -100 H110" strokeWidth={13} />{n > 1 ? <path d="M-78 -196 v-12 M78 -196 v-12 M0 -150 v-30" stroke={A.hex} strokeWidth={15} /> : null}<Tx y={172} s={54} cor={n > 1 ? A.hex : "#C9CDD4"}>ordem</Tx></g></g>;
/** Três, com foto e linha: `n` 0–2. */
export const Tff: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2].map((i) => <g key={i} opacity={n > 0 ? 1 : 0.5}><Fix x={-216 + i * 216} y={0} s={1.06} k={n > 1 ? A.hex : "#6E86B0"}><path d="M-58 48 H58" stroke={n > 1 ? A.hex : "#C9CDD4"} strokeWidth={19} /><Tx y={128} s={56} cor={INK}>{`${i + 1}`}</Tx></Fix></g>)}</g>;
/** Primeiro, e por quê: `n` 0–2. */
export const Prm: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Fix x={-160} y={0} s={1.22} k={A.hex}><Tx y={112} s={108} cor={INK}>{n > 0 ? "1º" : "?"}</Tx></Fix><g opacity={n > 1 ? 1 : 0.35}><path d="M16 -130 H310 V70 H130 L70 130 V70 H16 Z" fill={n > 1 ? A.hex : "#C9CDD4"} /><Tx x={163} y={-6} s={62} cor={INK}>por quê?</Tx></g></g>;
/** Anotar a palavra: `n` 0–1. */
export const Plv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-270} y={-180} width={460} height={360} rx={18} fill="#F4F4F2" /><path d="M-216 -200 V-150 M-140 -200 V-150 M-64 -200 V-150 M12 -200 V-150 M88 -200 V-150" strokeWidth={15} /><path d="M-220 90 H140 M-220 136 H60" stroke="#C9CDD4" strokeWidth={13} />{n > 0 ? <g><rect x={-222} y={-92} width={364} height={130} rx={14} fill={A.hex} strokeWidth={9} /><Tx x={-40} y={0} s={82} cor={INK}>“claro”</Tx></g> : null}<path d="M170 96 L270 -100 L312 -78 L212 118 L166 146 Z" fill="#6E86B0" /></g>;
/** O que ficou por último: `n` 0–1. */
export const Ult: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2].map((i) => <g key={i} opacity={n > 0 && i === 2 ? 0.6 : 1}><Fix x={-216 + i * 216} y={n > 0 && i === 2 ? 26 : 0} s={1.06} k={n > 0 && i === 2 ? "#8E9096" : A.hex} c={n > 0 && i === 2 ? "#8E9096" : "#F4F4F2"}><Tx y={104} s={86} cor={INK}>{`${i + 1}º`}</Tx></Fix></g>)}{n > 0 ? <Sel x={306} y={-130} c={false} r={48} /> : null}</g>;
/** Trajeto na ordem dela: `p` 0–1, `n` relógio. */
export const Trj: React.FC<{ p: number; n: number }> = ({ p, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-310} y={-190} width={620} height={380} rx={22} fill="#59606E" /><path d="M-310 -40 H310 M-110 -190 V190 M110 -190 V190" stroke="#8E9096" strokeWidth={26} /><path d="M-220 110 H-110 V-40 H110 V-120 H220" fill="none" stroke={A.hex} strokeWidth={22} strokeDasharray="800" strokeDashoffset={800 * (1 - p)} />{([[-220, 110], [0, -40], [220, -120]] as [number, number][]).map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`} opacity={p > i * 0.45 ? 1 : 0.4}><circle r={44} fill="#F4F4F2" /><Tx y={20} s={56} cor={INK}>{`${i + 1}`}</Tx></g>)}{n > 0 ? <g transform="translate(220 106)"><circle r={62} fill="#F4F4F2" /><path d="M0 -34 V0 L26 16" strokeWidth={12} /></g> : null}</g>;
/** A sequência muda: `q` 0–1, `n` ideia. */
export const Mud: React.FC<{ q: number; n: number }> = ({ q, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2].map((i) => { const x = i === 0 ? -216 + 216 * q : i === 1 ? -216 * q : 216; const y = i === 0 ? 34 * Math.sin(Math.PI * q) : i === 1 ? -34 * Math.sin(Math.PI * q) : 0; const o = q > 0.9 && i === 1; return <Fix key={i} x={x} y={y + 20} s={1.0} k={o ? A.hex : "#6E86B0"} c={i === 2 ? "#C9CDD4" : "#F4F4F2"}><Tx y={104} s={82} cor={INK}>{["A", "B", "C"][i]}</Tx></Fix>; })}{n > 0 ? <g transform="translate(-216 -166)"><circle r={50} fill={A.hex} /><Tx y={26} s={76} cor={INK}>!</Tx></g> : null}</g>;
/** Pódio de imóveis: `n` 0–2. */
export const Pdm: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([[-200, 110, "2", 1], [0, 170, "1", 0], [200, 80, "3", 2]] as [number, number, string, number][]).map(([x, h, a, o]) => <g key={a} opacity={n > 0 || o === 0 ? 1 : 0.6}><rect x={x - 96} y={190 - h} width={192} height={h} fill={o === 0 && n > 0 ? A.hex : "#C9CDD4"} /><Tx x={x} y={190 - h / 2 + 24} s={68} cor={INK}>{a}</Tx><path d={`M${x - 54} ${182 - h} V${110 - h} L${x} ${58 - h} L${x + 54} ${110 - h} V${182 - h} Z`} fill={o === 0 && n > 1 ? A.hex : "#6E86B0"} /></g>)}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_renata - 0.3;
  const t3 = c.p_pergunta - 1.9;
  const t4 = c.p_cara - 1.2;
  const t5 = c.v_pedido - 0.35;
  const t6 = c.a_maximo - 2.0;
  const t7 = c.a_primeiro - 1.5;
  const t8 = c.a_palavra - 1.0;
  const t9 = c.a_ultimo - 1.7;
  const t10 = c.a_trajeto - 1.0;
  const t11 = c.a_amanha - 2.0;
  const t12 = c.a_mudou - 0.4;
  const t13 = c.d_ordem - 0.9;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 fichas", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_tres + 0.4, c.h_ordem], punch: [{ at: c.h_tres + 0.4, s: 1.0 }, { at: c.h_ordem, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tfc n={t > c.h_ordem - 0.4 ? 1 : 0} q={0.5 + 0.5 * Math.sin(t * 2.4)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="EM QUE ORDEM?" size={84} />,
    },
    {
      id: "2 desejos", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_varanda, c.t_preco + 1.6], punch: [{ at: c.t_varanda, s: 1.0 }, { at: c.t_preco + 1.6, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Des n={(t > c.t_varanda - 0.7 ? 1 : 0) + (t > c.t_varanda - 0.2 ? 1 : 0) + (t > c.t_preco - 0.2 ? 1 : 0)} p={t > c.t_preco + 1.2} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={5} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="A RENATA PEDIU" size={80} />,
    },
    {
      id: "3 pergunta", a: t3, b: t4, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.p_pergunta], punch: [{ at: c.p_pergunta, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t3 + 0.05} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={84}>Qual você quer</Tx><Tx y={80} s={84}>ver primeiro?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t3, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="PERGUNTE" cor="green" size={96} />,
    },
    {
      id: "4 cara", a: t4, b: t5, clima: "evento", vin: 0.8, push: 0.015, hits: [c.p_cara, c.p_cara + 0.9], punch: [{ at: c.p_cara, s: 1.0 }, { at: c.p_cara + 0.9, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Car n={(t > c.p_cara - 0.3 ? 1 : 0) + (t > c.p_cara + 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={5} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="A MAIS CARA!" cor="green" size={88} />,
    },
    {
      id: "5 ima", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_pedido, c.v_puxa], punch: [{ at: c.v_pedido, s: 1.0 }, { at: c.v_puxa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ima n={(t > c.v_pedido - 0.2 ? 1 : 0) + (t > c.v_puxa - 1.0 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="PEDIDO × ORDEM" size={82} />,
    },
    {
      id: "6 tres", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_maximo, c.a_foto], punch: [{ at: c.a_maximo, s: 1.0 }, { at: c.a_foto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tff n={(t > c.a_maximo - 0.6 ? 1 : 0) + (t > c.a_foto - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="1 · MANDE TRÊS" size={82} />,
    },
    {
      id: "7 primeiro", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_primeiro, c.a_primeiro + 0.7], punch: [{ at: c.a_primeiro, s: 1.0 }, { at: c.a_primeiro + 0.7, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prm n={(t > c.a_primeiro - 0.2 ? 1 : 0) + (t > c.a_primeiro + 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={5} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="2 · E POR QUÊ?" cor="green" size={84} />,
    },
    {
      id: "8 palavra", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_palavra], punch: [{ at: c.a_palavra, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Plv n={t > c.a_palavra - 0.1 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="3 · ANOTE A PALAVRA" size={70} />,
    },
    {
      id: "9 ultimo", a: t9, b: t10, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_ultimo], punch: [{ at: c.a_ultimo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ult n={t > c.a_ultimo - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={5} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="4 · E O ÚLTIMO?" size={80} />,
    },
    {
      id: "10 trajeto", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_trajeto, c.a_trajeto + 2.4], punch: [{ at: c.a_trajeto, s: 1.0 }, { at: c.a_trajeto + 2.4, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Trj p={prog(t, c.a_trajeto - 0.4, 1.6)} n={t > c.a_trajeto + 2.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="5 · NA ORDEM DELA" size={76} />,
    },
    {
      id: "11 amanha", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_amanha], punch: [{ at: c.a_amanha, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t11 + 0.05} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={76}>E amanhã, qual</Tx><Tx y={80} s={76}>seria a primeira?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="6 · REPITA" cor="green" size={92} />,
    },
    {
      id: "12 mudou", a: t12, b: t13, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_mudou + 0.3, c.a_descobriu], punch: [{ at: c.a_mudou + 0.3, s: 1.0 }, { at: c.a_descobriu, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mud q={prog(t, c.a_mudou - 0.1, 0.8, ease.inOut)} n={t > c.a_descobriu - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={5} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="MUDOU? ÓTIMO" cor="green" size={86} />,
    },
    {
      id: "13 final", a: t13, b: tFim, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_ordem, c.d_imovel], punch: [{ at: c.d_ordem, s: 1.0 }, { at: c.d_imovel, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pdm n={(t > c.d_ordem - 0.3 ? 1 : 0) + (t > c.d_imovel - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={5} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="JÁ ESTÁ ESCOLHENDO" cor="green" size={68} />,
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
