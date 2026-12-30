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
 * ATIVO-D0320-10 — "Metade do cartório" (grade 20/03/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Celular na porta do cartório → recibo pago inteiro → você sabia → folha da lei → recibo pela metade → balcão calado → pedido em voz alta → três perguntas → pedido junto do contrato → ligação na véspera → taxa × imposto → motivo por escrito → quem lembra.
 * História de exemplo, documentos ilustrativos. Fontes na Parte A do roteiro.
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
/** Prédio do cartório (~300 × 280, base em 0): `o` porta acesa. */
const Crt: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-150} y={-210} width={300} height={210} fill="#C9CDD4" /><rect x={-168} y={-262} width={336} height={76} rx={10} fill="#59606E" /><Tx y={-206} s={50} cor="#F4F4F2">cartório</Tx><rect x={-38} y={-116} width={76} height={116} fill={INK} strokeWidth={0} />{[-96, 96].map((k) => <rect key={k} x={k - 32} y={-134} width={64} height={62} fill="#F4F4F2" strokeWidth={9} />)}</g>;
/** Recibo (~230 × 360, centro em 0): `v` valor, `k` cor da faixa. */
const Rcb: React.FC<{ x: number; y?: number; s?: number; t: string; v: string; k: string; vs?: number }> = ({ x, y = 0, s = 1, t, v, k, vs = 62 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-122 -190 H122 V170 l-24 20 l-25 -20 l-24 20 l-25 -20 l-24 20 l-25 -20 l-24 20 l-25 -20 l-24 20 l-24 -20 Z" fill="#F4F4F2" /><Tx y={-126} s={44} cor={INK}>{t}</Tx><path d="M-84 -86 H84 M-84 -46 H50" stroke="#C9CDD4" strokeWidth={15} /><rect x={-98} y={-6} width={196} height={116} rx={16} fill={k} strokeWidth={10} /><Tx y={74} s={vs} cor={INK}>{v}</Tx></g>;
/** Pessoa chapada (~160 × 280, base em 0). */
const Pes: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle cy={-226} r={54} fill={DS.apoio.pele[0]} /><path d="M-78 0 V-90 Q-78 -160 0 -160 Q78 -160 78 -90 V0 Z" fill={cor} /></g>;
/** Cartório e celular com a metade: `p` 0–1. */
export const Por: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Crt x={-168} y={186} s={1.14} /><g transform="translate(196 0) rotate(5)"><rect x={-112} y={-198} width={224} height={384} rx={34} fill={INK} stroke="#F4F4F2" strokeWidth={14} /><rect x={-86} y={-158} width={172} height={304} rx={12} fill={p > 0.5 ? A.hex : "#C9CDD4"} strokeWidth={8} /><Tx y={-70} s={34} cor={INK}>direito a</Tx><g opacity={0.25 + 0.75 * p}><Tx y={44} s={112} cor={INK}>½</Tx></g><path d="M-52 96 H52" stroke={INK} strokeWidth={12} opacity={0.4} /></g></g>;
/** Recibo inteiro com carimbo de pago: `p` 0–1. */
export const Pgo: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Rcb x={-130} t="registro" v="100%" k="#C9CDD4" s={1.04} />{p > 0.03 ? <g transform={`translate(160 0) rotate(-9) scale(${1.5 - 0.5 * p})`} opacity={p}><rect x={-150} y={-76} width={300} height={146} rx={20} fill={DS.cor.alerta.hex} /><Tx y={30} s={92} cor={INK}>PAGO</Tx></g> : null}</g>;
/** Folha da lei com duas linhas: `n` 0–3. */
export const Lei: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-320} y={-202} width={640} height={396} rx={26} fill="#F4F4F2" /><rect x={-320} y={-202} width={640} height={104} rx={26} fill={n > 0 ? A.hex : "#8E9096"} /><Tx y={-128} s={60} cor={INK}>lei, há 50 anos</Tx>{["1ª moradia", "com financiamento"].map((a, i) => { const on = n > i + 1; return <g key={a} transform={`translate(0 ${-22 + i * 124})`} opacity={on ? 1 : 0.4}><circle cx={-250} r={40} fill={on ? A.hex : "#C9CDD4"} strokeWidth={10} /><path d="M-268 0 l13 14 l26 -30" fill="none" strokeWidth={13} /><Tx x={52} y={16} s={46} cor={INK}>{a}</Tx></g>; })}</g>;
/** Recibo cortado no meio: `p` 0–1 separa. */
export const Met: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform={`translate(${-168 - 14 * p} 0) rotate(${-3 * p})`}><rect x={-140} y={-190} width={280} height={376} rx={18} fill={p > 0.5 ? A.hex : "#F4F4F2"} /><Tx y={-104} s={48} cor={INK}>ele paga</Tx><Tx y={86} s={176} cor={INK}>½</Tx></g><g transform={`translate(${168 + 14 * p} ${16 * p}) rotate(${4 * p})`} opacity={1 - 0.45 * p}><rect x={-140} y={-190} width={280} height={376} rx={18} fill="#C9CDD4" /><Tx y={-104} s={48} cor={INK}>não paga</Tx><Tx y={86} s={176} cor={INK}>½</Tx><path d="M-104 146 L104 -60" stroke={DS.cor.alerta.hex} strokeWidth={22} opacity={p} /></g><path d="M0 -204 V200" stroke="#F4F4F2" strokeWidth={10} strokeDasharray="24 20" /></g>;
/** Balcão do cartório: atendente calado (`n` 0–3 pontos). */
export const Blc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={-150} y={92} s={0.98} cor="#6E7480" /><rect x={-345} y={60} width={690} height={134} rx={14} fill="#8E9096" /><Tx x={-150} y={150} s={52} cor={INK}>registro</Tx><g transform="translate(130 -90)"><path d="M-140 -92 H150 Q176 -92 176 -66 V34 Q176 60 150 60 H-104 L-176 100 L-146 40 Q-166 34 -166 14 V-66 Q-166 -92 -140 -92 Z" fill="#F4F4F2" />{[-76, 4, 84].map((x, i) => <circle key={x} cx={x} cy={-16} r={21} fill={n > i ? INK : "#C9CDD4"} strokeWidth={0} />)}</g></g>;
/** Três perguntas com visto: `n` 0–3. */
export const Tpg: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["1ª moradia?", "é da habitação?", "vai morar lá?"].map((a, i) => { const on = n > i; return <g key={a} transform={`translate(0 ${-134 + i * 134})`} opacity={on ? 1 : 0.42}><rect x={-330} y={-58} width={660} height={116} rx={24} fill="#F4F4F2" /><circle cx={-262} r={38} fill={on ? A.hex : "#C9CDD4"} strokeWidth={10} /><path d="M-280 0 l13 14 l26 -30" fill="none" strokeWidth={13} opacity={on ? 1 : 0.3} /><Tx x={42} y={21} s={60} cor={INK}>{a}</Tx></g>; })}</g>;
/** Pedido entra junto do contrato, antes do caixa: `p` 0–1 e `q` 0–1. */
export const Jnt: React.FC<{ p: number; q: number }> = ({ p, q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform={`translate(${-190 + 30 * p} 0) rotate(-4)`}><rect x={-126} y={-184} width={252} height={360} rx={18} fill="#C9CDD4" /><Tx y={-104} s={48} cor={INK}>contrato</Tx><path d="M-82 -50 H82 M-82 -4 H82 M-82 42 H40" stroke="#8E9096" strokeWidth={15} /></g><g transform={`translate(${-60 + 30 * p} ${(1 - p) * -60 + 8}) rotate(3)`} opacity={0.35 + 0.65 * p}><rect x={-126} y={-184} width={252} height={360} rx={18} fill={A.hex} /><Tx y={-104} s={54} cor={INK}>pedido</Tx><path d="M-82 -50 H82 M-82 -4 H60" stroke={INK} strokeWidth={13} opacity={0.35} /><path d="M-80 104 Q-60 60 -40 96 T4 92 T60 84" fill="none" strokeWidth={13} /></g><g transform="translate(248 20)" opacity={0.45 + 0.55 * q}><rect x={-88} y={-100} width={176} height={220} rx={18} fill="#59606E" /><rect x={-66} y={-78} width={132} height={62} rx={8} fill="#F4F4F2" strokeWidth={9} /><Tx y={-30} s={46} cor={INK}>caixa</Tx>{[-40, 0, 40].map((x) => [20, 62].map((y) => <rect key={`${x}${y}`} x={x - 14} y={y} width={28} height={28} rx={6} fill="#C9CDD4" strokeWidth={6} />))}</g></g>;
/** Ligação para o cartório: `p` 0–1; `t` anda as ondas. */
export const Tel: React.FC<{ p: number; t: number }> = ({ p, t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Crt x={186} y={176} s={0.94} /><g transform="translate(-212 0) rotate(-6)"><rect x={-104} y={-195} width={208} height={380} rx={34} fill={INK} stroke="#F4F4F2" strokeWidth={14} /><rect x={-78} y={-150} width={156} height={230} rx={10} fill="#F4F4F2" strokeWidth={8} /><Tx y={-52} s={36} cor={INK}>tem</Tx><Tx y={-4} s={32} cor={INK}>modelo?</Tx><circle cy={128} r={32} fill={A.hex} strokeWidth={9} /></g>{[0, 1, 2].map((i) => <path key={i} d={`M${-84 + i * 36} ${-70 - i * 14} q28 ${50 + i * 14} 0 ${100 + i * 28}`} fill="none" stroke={p > 0.5 ? A.hex : "#8E9096"} strokeWidth={17} opacity={0.35 + 0.65 * Math.abs(Math.sin(t * 3 - i * 0.7))} />)}</g>;
/** Duas contas: taxa pela metade e imposto inteiro (`n` 0–2). */
export const Duc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.45}><Rcb x={-176} t="cartório" v="½" k={n > 0 ? A.hex : "#C9CDD4"} vs={96} s={1.02} /></g><g opacity={n > 1 ? 1 : 0.45}><Rcb x={176} t="imposto" v="inteiro" k={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} vs={50} s={1.02} /></g></g>;
/** Resposta por escrito: `p` 0–1 escreve o motivo. */
export const Mot: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-200} width={600} height={390} rx={24} fill="#F4F4F2" /><rect x={-256} y={-164} width={190} height={104} rx={18} fill={DS.cor.alerta.hex} strokeWidth={11} /><Tx x={-161} y={-90} s={66} cor={INK}>não</Tx><Tx x={-146} y={18} s={56} cor={INK}>motivo:</Tx>{[72, 122].map((y, i) => <path key={y} d={`M-250 ${y} H${-250 + (i ? 360 : 470) * Math.max(0.02, Math.min(1, p * 2 - i))}`} stroke="#59606E" strokeWidth={17} />)}<g transform={`translate(${-230 + 440 * p} ${70 + 40 * p}) rotate(28)`}><rect x={-15} y={-150} width={30} height={120} rx={8} fill={A.hex} strokeWidth={9} /><path d="M-15 -30 L0 4 L15 -30 Z" fill="#C9CDD4" strokeWidth={8} /></g></g>;
/** Folha da lei guardada na gaveta e o corretor que tira: `p` 0–1. */
export const Gvt: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform={`translate(0 ${60 - 90 * p})`}><rect x={-170} y={-120} width={340} height={260} rx={18} fill={p > 0.5 ? A.hex : "#F4F4F2"} /><Tx y={-30} s={92} cor={INK}>lei</Tx><path d="M-116 10 H116 M-116 52 H60" stroke={INK} strokeWidth={13} opacity={0.3} /></g><rect x={-260} y={60} width={520} height={136} rx={16} fill="#8E9096" /><rect x={-60} y={108} width={120} height={36} rx={16} fill="#F4F4F2" strokeWidth={10} /></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_pagado - 0.8;
  const t3 = c.t_sabia - 0.9;
  const t4 = c.p_cinquenta - 1.3;
  const t5 = c.p_metade - 0.75;
  const t6 = c.v_desconto - 0.85;
  const t7 = c.v_pedir - 1.05;
  const t8 = c.a_tres - 1.9;
  const t9 = c.a_pedido - 0.95;
  const t10 = c.a_ligue - 1.7;
  const t11 = c.a_taxa - 1.25;
  const t12 = c.a_motivo - 1.6;
  const t13 = c.d_lei - 1.35;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 porta", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_cartorio, c.h_metade], punch: [{ at: c.h_cartorio, s: 1.0 }, { at: c.h_metade, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Por p={prog(t, c.h_metade - 0.35, 0.35, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="NA PORTA DO CARTÓRIO" size={56} />,
    },
    {
      id: "2 pago", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_pagado], punch: [{ at: c.t_pagado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pgo p={prog(t, c.t_pagado - 0.1, 0.2, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="JÁ TINHA PAGADO" cor="red" size={68} />,
      flash: c.t_pagado,
    },
    {
      id: "3 sabia", a: t3, b: t4, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_sabia], punch: [{ at: c.t_sabia, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t3 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={100}>Você sabia</Tx><Tx y={80} s={100}>disso?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="E OLHOU PARA ELE" size={66} />,
    },
    {
      id: "4 lei", a: t4, b: t5, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.p_cinquenta, c.p_moradia], punch: [{ at: c.p_cinquenta, s: 1.0 }, { at: c.p_moradia, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lei n={(t > c.p_cinquenta - 0.35 ? 1 : 0) + (t > c.p_moradia - 0.35 ? 1 : 0) + (t > c.p_moradia + 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t4, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="ESTÁ NA LEI" cor="green" size={80} />,
    },
    {
      id: "5 metade", a: t5, b: t6, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.p_metade], punch: [{ at: c.p_metade, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Met p={prog(t, c.p_metade - 0.35, 0.45, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="METADE DA TAXA" cor="green" size={74} />,
    },
    {
      id: "6 balcao", a: t6, b: t7, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.v_desconto], punch: [{ at: c.v_desconto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Blc n={[0, 1, 2].filter((i) => t > t6 + 0.5 + i * 0.45).length} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="NINGUÉM AVISA" cor="red" size={76} />,
    },
    {
      id: "7 pedir", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.v_pedir], punch: [{ at: c.v_pedir, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t7 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={94}>Posso pagar</Tx><Tx y={80} s={94}>a metade?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="TEM QUE PEDIR" cor="green" size={78} />,
    },
    {
      id: "8 tres", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_tres, c.a_primeira, c.a_contrato, c.a_morar], punch: [{ at: c.a_tres, s: 1.0 }, { at: c.a_primeira, s: 1.0 }, { at: c.a_contrato, s: 1.0 }, { at: c.a_morar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tpg n={(t > c.a_primeira - 0.35 ? 1 : 0) + (t > c.a_contrato - 0.35 ? 1 : 0) + (t > c.a_morar - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="3 PERGUNTAS" cor="green" size={82} />,
    },
    {
      id: "9 pedido", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_pedido], punch: [{ at: c.a_pedido, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Jnt p={prog(t, c.a_pedido - 0.4, 0.4, ease.out)} q={prog(t, c.a_pedido + 2.0, 0.4)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="JUNTO, E ANTES" cor="green" size={78} />,
    },
    {
      id: "10 ligue", a: t10, b: t11, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_ligue], punch: [{ at: c.a_ligue, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tel p={prog(t, c.a_ligue - 0.35, 0.3)} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="LIGUE NA VÉSPERA" cor="green" size={68} />,
    },
    {
      id: "11 contas", a: t11, b: t12, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_taxa, c.a_imposto], punch: [{ at: c.a_taxa, s: 1.0 }, { at: c.a_imposto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Duc n={(t > c.a_taxa - 0.35 ? 1 : 0) + (t > c.a_imposto - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="SÃO DUAS CONTAS" size={68} />,
    },
    {
      id: "12 motivo", a: t12, b: t13, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_motivo], punch: [{ at: c.a_motivo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mot p={prog(t, c.a_motivo - 0.6, 1.3, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="POR ESCRITO" cor="red" size={84} />,
    },
    {
      id: "13 lembra", a: t13, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_lei, c.d_lembra], punch: [{ at: c.d_lei, s: 1.0 }, { at: c.d_lembra, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Gvt p={prog(t, c.d_lembra - 0.35, 0.45, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="QUEM LEMBRA?" cor="green" size={80} />,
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
