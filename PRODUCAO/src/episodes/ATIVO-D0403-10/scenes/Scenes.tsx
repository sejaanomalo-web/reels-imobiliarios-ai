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
 * ATIVO-D0403-10 — "Seis meses adiantados" (grade 03/04/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Seis maços e mais três → carro à venda → contrato que parecia seguro → adiantado com caução é proibido → multa para o inquilino → temporada → fiador, caução ou seguro → só o mês que começa → lei impressa → resposta ao dono → uma garantia e renda → advogado → dinheiro que vira multa.
 * Dono e inquilino inventados, desenhos ilustrativos. Fontes na Parte A do roteiro.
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
/** Maço de dinheiro (centro em 0, ~150 × 84): `k` cor. */
const Mco: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-76} y={-42} width={152} height={84} rx={12} fill={k} /><rect x={-22} y={-42} width={44} height={84} fill="#F4F4F2" strokeWidth={10} /><Tx y={14} s={34} cor={INK}>R$</Tx></g>;
/** Seis maços e mais três: `n` 0–2. */
export const Mnt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2, 3, 4, 5].map((i) => <g key={i} opacity={n > 0 ? 1 : 0.35}><Mco x={-242 + (i % 2) * 166} y={-154 + Math.floor(i / 2) * 104} k={n > 0 ? A.hex : "#C9CDD4"} /></g>)}<Tx x={-160} y={194} s={58} cor="#F4F4F2">6 aluguéis</Tx><path d="M10 -50 H66 M38 -78 V-22" stroke="#F4F4F2" strokeWidth={18} />{[0, 1, 2].map((i) => <g key={i} opacity={n > 1 ? 1 : 0.35}><Mco x={206} y={-154 + i * 104} k={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} /></g>)}<Tx x={206} y={194} s={58} cor="#F4F4F2">3 de caução</Tx></g>;
/** Carro com placa de venda: `n` 0–2. */
export const Car: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-336 170 H336" stroke="#C9CDD4" strokeWidth={18} /><g opacity={n > 0 ? 1 : 0.4}><path d="M-290 110 V20 Q-290 -14 -250 -18 L-180 -26 L-110 -120 Q-98 -136 -76 -136 H70 Q92 -136 106 -118 L170 -26 L250 -8 Q290 0 290 36 V110 Z" fill="#6E86B0" /><path d="M-128 -28 L-72 -98 H-14 V-28 Z M20 -28 V-98 H64 L116 -28 Z" fill="#F4F4F2" strokeWidth={11} />{[-170, 172].map((x) => <g key={x}><circle cx={x} cy={114} r={54} fill="#59606E" /><circle cx={x} cy={114} r={20} fill="#C9CDD4" strokeWidth={10} /></g>)}</g>{n > 1 ? <g transform="translate(30 32) rotate(-5)"><rect x={-150} y={-54} width={300} height={108} rx={18} fill={DS.cor.alerta.hex} /><Tx y={28} s={78} cor={INK}>vendido</Tx></g> : null}</g>;
/** Contrato com escudo: `n` 0–2. */
export const Seg: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-150 0)"><rect x={-160} y={-200} width={320} height={394} rx={20} fill={n > 0 ? "#F4F4F2" : "#C9CDD4"} /><Tx y={-124} s={58} cor={INK}>contrato</Tx><path d="M-112 -60 H112 M-112 -6 H112 M-112 48 H40" stroke="#C9CDD4" strokeWidth={18} /><path d="M-104 136 q30 -60 54 -4 t48 -6 t56 -14" fill="none" strokeWidth={13} /></g><g transform="translate(180 -10)" opacity={n > 1 ? 1 : 0.35}><path d="M0 -170 L126 -118 V6 Q126 120 0 176 Q-126 120 -126 6 V-118 Z" fill={n > 1 ? A.hex : "#C9CDD4"} strokeWidth={16} /><path d="M-52 4 L-12 46 L62 -48" fill="none" strokeWidth={28} /></g></g>;
/** Adiantado com caução: proibido. `n` 0–1. */
export const Prb: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["adiantado", "caução"].map((a, i) => <g key={a} transform={`translate(${-180 + i * 360} -30)`}><rect x={-154} y={-170} width={308} height={270} rx={20} fill="#F4F4F2" /><Mco x={0} y={-62} s={1.3} k={i ? "#C9CDD4" : A.hex} /><Tx y={66} s={54} cor={INK}>{a}</Tx></g>)}<path d="M-26 -40 H26 M0 -66 V-14" stroke="#F4F4F2" strokeWidth={16} />{n > 0 ? <g transform="translate(0 134) rotate(-3)"><rect x={-290} y={-58} width={580} height={116} rx={18} fill={DS.cor.alerta.hex} /><Tx y={28} s={80} cor={INK}>não pode</Tx></g> : null}</g>;
/** Multa que vai do dono para o inquilino: `p` 0–1. */
export const Mul: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["dono", "inquilino"].map((a, i) => <g key={a} transform={`translate(${-226 + i * 452} 0)`}><circle cy={-92} r={56} fill={DS.apoio.pele[i ? 1 : 3]} /><path d="M-92 118 Q-92 -18 0 -18 Q92 -18 92 118 Z" fill={i ? "#6E86B0" : "#59606E"} /><Tx y={184} s={56} cor="#F4F4F2">{a}</Tx></g>)}<path d="M-96 74 H96 m-32 -32 l32 32 l-32 32" fill="none" stroke="#F4F4F2" strokeWidth={18} /><g transform={`translate(${-70 + 140 * p} -66)`}><rect x={-92} y={-60} width={184} height={112} rx={14} fill={DS.cor.alerta.hex} /><Tx y={14} s={60} cor={INK}>multa</Tx></g></g>;
/** Temporada de até noventa dias: `n` 0–1. */
export const Tmp: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-160 0)"><rect x={-164} y={-164} width={328} height={354} rx={24} fill="#F4F4F2" /><rect x={-164} y={-164} width={328} height={90} rx={24} fill={n > 0 ? A.hex : "#C9CDD4"} /><path d="M-86 -200 V-130 M86 -200 V-130" strokeWidth={17} /><Tx y={-100} s={48} cor={INK}>temporada</Tx><Tx y={76} s={160} cor={INK}>90</Tx><Tx y={150} s={58} cor={INK}>dias</Tx></g><g transform="translate(196 0)" opacity={n > 0 ? 1 : 0.35}><circle r={128} fill={n > 0 ? A.hex : "#C9CDD4"} /><path d="M-54 4 L-14 46 L62 -46" fill="none" strokeWidth={30} /></g></g>;
/** Tem garantia? `n` 0–3. */
export const Gar: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["fiador", "caução", "seguro"].map((a, i) => <g key={a} transform={`translate(${-228 + i * 228} -34)`} opacity={n > i ? 1 : 0.35}><rect x={-106} y={-160} width={212} height={250} rx={18} fill={n > i ? "#F4F4F2" : "#C9CDD4"} />{i === 0 ? <g transform="translate(0 -12) scale(0.9)"><circle cy={-84} r={34} fill={DS.apoio.pele[2]} strokeWidth={11} /><path d="M-54 32 Q-54 -40 0 -40 Q54 -40 54 32 Z" fill="#59606E" strokeWidth={11} /></g> : i === 1 ? <Mco x={0} y={-54} s={1.04} k="#C9CDD4" /> : <path transform="translate(0 -14) scale(0.88)" d="M0 -122 L62 -96 V-36 Q62 14 0 38 Q-62 14 -62 -36 V-96 Z" fill="#6E86B0" strokeWidth={12} />}<Tx y={74} s={48} cor={INK}>{a}</Tx></g>)}<g opacity={n > 2 ? 1 : 0.3}><rect x={-334} y={84} width={668} height={104} rx={18} fill={n > 2 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx y={156} s={60} cor={INK}>não exija antes</Tx></g></g>;
/** Sem garantia: só o mês que está começando. `n` 0–2. */
export const Mes: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["abril", "maio", "junho"].map((a, i) => <g key={a} transform={`translate(${-228 + i * 228} 0)`} opacity={i ? 0.4 : n > 0 ? 1 : 0.6}><rect x={-104} y={-150} width={208} height={300} rx={20} fill="#F4F4F2" /><rect x={-104} y={-150} width={208} height={80} rx={20} fill={i === 0 && n > 1 ? A.hex : "#C9CDD4"} /><Tx y={-92} s={52} cor={INK}>{a}</Tx>{i ? <path d="M-40 0 L40 80 M40 0 L-40 80" stroke="#8E9096" strokeWidth={20} /> : <Tx y={76} s={96} cor={INK}>R$</Tx>}</g>)}</g>;
/** A lei impressa: `n` 0–1. */
export const Lei: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-196} y={-206} width={392} height={404} rx={20} fill="#F4F4F2" /><Tx y={-112} s={86} cor={INK}>lei 8.245</Tx><path d="M-140 -50 H140 M-140 4 H140 M-140 122 H140 M-140 168 H20" stroke="#C9CDD4" strokeWidth={17} /><rect x={-160} y={34} width={320} height={60} rx={12} fill={n > 0 ? A.hex : "#C9CDD4"} strokeWidth={10} /><path d="M-126 64 H126" strokeWidth={16} /></g>;
/** Uma garantia só e a renda conferida: `n` 0–2. */
export const Uma: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-176 0)" opacity={n > 0 ? 1 : 0.35}><path d="M0 -190 L136 -134 V0 Q136 128 0 188 Q-136 128 -136 0 V-134 Z" fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx y={48} s={170} cor={INK}>1</Tx></g><g transform="translate(180 0)" opacity={n > 1 ? 1 : 0.35}><rect x={-150} y={-190} width={300} height={376} rx={20} fill="#F4F4F2" /><Tx y={-108} s={72} cor={INK}>renda</Tx>{[0, 1, 2].map((i) => <g key={i} transform={`translate(0 ${-34 + i * 74})`}><circle cx={-96} r={24} fill={n > 1 ? A.hex : "#C9CDD4"} strokeWidth={10} /><path d="M-46 0 H104" stroke="#C9CDD4" strokeWidth={18} /></g>)}</g></g>;
/** Maço que vira multa: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{n < 2 ? <g opacity={n > 0 ? 1 : 0.4}><rect x={-246} y={-150} width={492} height={290} rx={28} fill={A.hex} /><rect x={-66} y={-150} width={132} height={290} fill="#F4F4F2" /><Tx y={34} s={92} cor={INK}>R$</Tx></g> : <g transform="rotate(-4)"><rect x={-270} y={-160} width={540} height={320} rx={24} fill={DS.cor.alerta.hex} /><Tx y={14} s={160} cor={INK}>multa</Tx><path d="M-190 88 H190" strokeWidth={18} /></g>}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_topou - 0.6;
  const t3 = c.p_contrato - 1.6;
  const t4 = c.v_antecipado - 1.3;
  const t5 = c.v_multa - 0.9;
  const t6 = c.a_temporada - 3.05;
  const t7 = c.a_temporada - 0.9;
  const t8 = c.a_garantia - 1.1;
  const t9 = c.a_nenhuma - 1.2;
  const t10 = c.a_comecando + 0.6;
  const t11 = c.a_medo - 0.95;
  const t12 = c.a_certo + 0.75;
  const t13 = c.a_advogado - 1.2;
  const t14 = c.d_seguranca - 1.4;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 seis", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_seis, c.h_tres], punch: [{ at: c.h_seis, s: 1.0 }, { at: c.h_tres, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mnt n={(t > c.h_seis - 0.3 ? 1 : 0) + (t > c.h_tres - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="PODE ISSO?" size={100} />,
    },
    {
      id: "2 carro", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_topou, c.t_carro], punch: [{ at: c.t_topou, s: 1.0 }, { at: c.t_carro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Car n={(t > c.t_topou - 0.3 ? 1 : 0) + (t > c.t_carro - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="ELE TOPOU" cor="red" size={100} />,
    },
    {
      id: "3 seguro", a: t3, b: t4, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.p_contrato, c.p_seguro], punch: [{ at: c.p_contrato, s: 1.0 }, { at: c.p_seguro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Seg n={(t > c.p_contrato - 0.3 ? 1 : 0) + (t > c.p_seguro - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="PARECIA SEGURO" size={78} />,
    },
    {
      id: "4 proibido", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_antecipado], punch: [{ at: c.v_antecipado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prb n={t > c.v_antecipado + 0.5 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="É CONTRAVENÇÃO" cor="red" size={74} />,
    },
    {
      id: "5 multa", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_multa], punch: [{ at: c.v_multa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mul p={prog(t, c.v_multa - 0.2, 0.8, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="O DONO PAGA" cor="red" size={84} />,
    },
    {
      id: "6 perguntas", a: t6, b: t7, clima: "pergunta", vin: 0.8, push: 0.015, hits: [t6 + 0.4], punch: [{ at: t6 + 0.4, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t6 + 0.05} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={78}>Dono, antes disso,</Tx><Tx y={80} s={78}>três perguntas</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t6, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="PERGUNTE ANTES" size={78} />,
    },
    {
      id: "7 temporada", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_temporada], punch: [{ at: c.a_temporada, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tmp n={t > c.a_temporada + 1.4 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="1 · É TEMPORADA?" size={72} />,
    },
    {
      id: "8 garantia", a: t8, b: t9, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_garantia, c.a_seguro], punch: [{ at: c.a_garantia, s: 1.0 }, { at: c.a_seguro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Gar n={(t > c.a_garantia ? 1 : 0) + (t > c.a_garantia + 0.5 ? 1 : 0) + (t > c.a_seguro - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="2 · TEM GARANTIA?" cor="red" size={68} />,
    },
    {
      id: "9 mes", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_nenhuma, c.a_comecando], punch: [{ at: c.a_nenhuma, s: 1.0 }, { at: c.a_comecando, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mes n={(t > c.a_nenhuma - 0.3 ? 1 : 0) + (t > c.a_comecando - 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="3 · NÃO TEM? SÓ O MÊS" size={56} />,
    },
    {
      id: "10 lei", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_impressa], punch: [{ at: c.a_impressa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lei n={t > c.a_impressa - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="LEVE IMPRESSA" size={84} />,
    },
    {
      id: "11 medo", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_medo], punch: [{ at: c.a_medo, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={c.a_medo - 0.55} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={68}>Eu entendo o medo.</Tx><Tx y={80} s={68}>Tem um jeito certo.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="DIGA ASSIM" cor="green" size={96} />,
    },
    {
      id: "12 uma", a: t12, b: t13, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_renda], punch: [{ at: c.a_renda, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Uma n={(t > t12 + 0.3 ? 1 : 0) + (t > c.a_renda - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="UMA, BEM ESCOLHIDA" cor="green" size={64} />,
    },
    {
      id: "13 advogado", a: t13, b: t14, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_advogado], punch: [{ at: c.a_advogado, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t13 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={82}>Doutora, posso</Tx><Tx y={80} s={82}>escrever assim?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="NA DÚVIDA, ADVOGADO" size={60} />,
    },
    {
      id: "14 final", a: t14, b: tFim, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.d_seguranca, c.d_multa], punch: [{ at: c.d_seguranca, s: 1.0 }, { at: c.d_multa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_seguranca - 0.4 ? 1 : 0) + (t > c.d_multa - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="PARECE SEGURANÇA" cor="red" size={70} />,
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
