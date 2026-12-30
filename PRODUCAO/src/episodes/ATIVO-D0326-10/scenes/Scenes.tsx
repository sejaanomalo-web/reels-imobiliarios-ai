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
 * ATIVO-D0326-10 — "O lote que não existia" (grade 26/03/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Recibos de três anos no balcão → rua, poste e placa sem registro → venda proibida → trator × cartório → esse lote tem número? → fazenda inteira × um lote → certidão → prefeitura aprovou? → em andamento → quem já comprou → trator × cartório de novo.
 * Comprador imaginário, documentos ilustrativos. Fontes na Parte A do roteiro.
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
/** Prédio do cartório (~250 × 210, base em 0): `k` cor. */
const Crt: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-130 -130 L0 -206 L130 -130 Z" fill={k} /><rect x={-112} y={-130} width={224} height={24} fill={k} />{[-84, -28, 28, 84].map((q) => <rect key={q} x={q - 14} y={-104} width={28} height={78} fill="#F4F4F2" strokeWidth={9} />)}<rect x={-130} y={-26} width={260} height={28} fill={k} /></g>;
/** Trator (~270 × 180, base em 0). */
const Trt: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-100 -50 V-104 H-30 V-176 H56 V-104 H78 V-50 Z" fill={k} /><rect x={-14} y={-158} width={50} height={46} rx={6} fill="#F4F4F2" strokeWidth={9} /><path d="M-100 -70 H-138 V-104 L-160 -20 H-128" fill="#8E9096" /><circle cx={-58} cy={-32} r={32} fill="#59606E" /><circle cx={42} cy={-46} r={46} fill="#59606E" /><circle cx={42} cy={-46} r={15} fill="#C9CDD4" strokeWidth={8} /></g>;
/** Placa de lotes com dois pés (base em 0). */
const Plc: React.FC<{ x: number; y: number; s?: number; k: string; a: string; sz: number }> = ({ x, y, s = 1, k, a, sz }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-90 0 V-120 M90 0 V-120" strokeWidth={26} /><path d="M-90 0 V-120 M90 0 V-120" stroke="#8E9096" strokeWidth={10} /><rect x={-150} y={-230} width={300} height={130} rx={18} fill={k} /><Tx y={-144} s={sz} cor={INK}>{a}</Tx></g>;
/** Recibos pagos e lote que não consta: `n` 0–2. */
export const Rcb: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.45}>{[3, 2, 1, 0].map((i) => <rect key={i} x={-332 + i * 14} y={-150 - i * 16} width={256} height={280} rx={14} fill={i ? "#C9CDD4" : "#F4F4F2"} />)}<path d="M-292 -92 H-116 M-292 -42 H-116 M-292 8 H-180" stroke="#8E9096" strokeWidth={14} /><rect x={-344} y={54} width={280} height={86} rx={18} fill={A.hex} /><Tx x={-204} y={113} s={48} cor={INK}>3 anos</Tx></g><g opacity={n > 1 ? 1 : 0.4}><rect x={36} y={-190} width={300} height={380} rx={20} fill={n > 1 ? DS.cor.alerta.hex : "#F4F4F2"} /><Tx x={186} y={-116} s={64} cor={INK}>lote</Tx><Tx x={186} y={64} s={180} cor={INK}>?</Tx><Tx x={186} y={150} s={46} cor={INK}>não consta</Tx></g></g>;
/** Rua pronta sem registro: `n` 0–2. */
export const Rua: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-120 196 L-30 -60 H30 L120 196 Z" fill="#59606E" /><path d="M0 -30 V10 M0 50 V96 M0 136 V186" stroke="#F4F4F2" strokeWidth={14} /><g transform="translate(-228 186)"><path d="M0 0 V-330 H70" fill="none" strokeWidth={30} /><path d="M0 0 V-330 H70" fill="none" stroke="#C9CDD4" strokeWidth={13} /><path d="M46 -318 h52 l-10 34 h-32 Z" fill={n > 0 ? A.hex : "#F4F4F2"} /></g><Plc x={214} y={186} s={0.82} k={n > 0 ? A.hex : "#F4F4F2"} a="LOTES" sz={80} /><g opacity={n > 1 ? 1 : 0} transform="translate(60 -138)"><rect x={-236} y={-52} width={472} height={104} rx={20} fill={DS.cor.alerta.hex} /><Tx y={22} s={60} cor={INK}>sem registro</Tx></g></g>;
/** Venda proibida: `n` 0–2. */
export const Prb: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-196 176)"><Plc x={0} y={0} s={0.95} k={n > 0 ? DS.cor.alerta.hex : "#F4F4F2"} a="VENDE" sz={78} />{n > 0 ? <path d="M-170 -40 L170 -290" strokeWidth={34} /> : null}{n > 0 ? <path d="M-170 -40 L170 -290" stroke="#F4F4F2" strokeWidth={14} /> : null}</g>{["nem barato", "nem morando"].map((a, i) => <g key={a} transform={`translate(172 ${-76 + i * 152})`} opacity={n > i ? 1 : 0.4}><rect x={-166} y={-58} width={332} height={116} rx={20} fill={n > i ? "#F4F4F2" : "#C9CDD4"} /><Tx y={16} s={i ? 45 : 50} cor={INK}>{a}</Tx></g>)}</g>;
/** Trator abre rua, cartório cria o lote: `n` 0–2; `t` treme. */
export const Nas: React.FC<{ n: number; t: number }> = ({ n, t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? (n > 1 ? 0.6 : 1) : 0.45}><Trt x={-180} y={70 + 3 * Math.sin(t * 22)} s={1.2} k="#C9CDD4" /><rect x={-306} y={98} width={252} height={88} rx={18} fill="#F4F4F2" /><Tx x={-180} y={157} s={50} cor={INK}>só rua</Tx></g><g opacity={n > 1 ? 1 : 0.4}><Crt x={180} y={70} s={1.15} k={n > 1 ? A.hex : "#C9CDD4"} /><rect x={54} y={98} width={252} height={88} rx={18} fill={n > 1 ? A.hex : "#C9CDD4"} /><Tx x={180} y={157} s={50} cor={INK}>o lote</Tx></g></g>;
/** Fazenda inteira × um lote: `n` 0–2. */
export const Fzd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-336} y={-190} width={410} height={380} rx={18} fill={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} />{[0, 1, 2].map((i) => <path key={i} d={`M${-234 + i * 102} -190 V190`} strokeWidth={9} />)}{[0, 1].map((i) => <path key={i} d={`M-336 ${-63 + i * 126} H74`} strokeWidth={9} />)}<rect x={-132} y={-63} width={102} height={126} fill={n > 0 ? A.hex : "#F4F4F2"} /><path d="M-20 0 H92 m-22 -22 l22 22 l-22 22" fill="none" stroke="#F4F4F2" strokeWidth={18} opacity={n > 0 ? 1 : 0.3} /><g opacity={n > 0 ? 1 : 0.4}><rect x={112} y={-110} width={226} height={220} rx={20} fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx x={225} y={-22} s={58} cor={INK}>o dele</Tx><Tx x={225} y={64} s={84} cor={INK}>nº ?</Tx></g></g>;
/** Certidão com carimbo que bate: `p` 0–1. */
export const Ctd: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-280} y={-196} width={400} height={392} rx={20} fill="#F4F4F2" /><Tx x={-80} y={-118} s={74} cor={INK}>certidão</Tx><path d="M-232 -64 H72 M-232 -12 H72 M-232 40 H-60" stroke="#C9CDD4" strokeWidth={16} /><g transform="translate(-10 116) rotate(-9)" opacity={p > 0.5 ? 1 : 0}><rect x={-146} y={-44} width={292} height={88} rx={14} fill={A.hex} /><Tx y={18} s={50} cor={INK}>registrado</Tx></g><g transform={`translate(${200 - 30 * Math.sin(Math.min(1, p * 2) * Math.PI)} ${p < 0.5 ? -60 + 120 * p : -20 - 80 * (p - 0.5)})`}><rect x={-26} y={-120} width={52} height={96} rx={24} fill="#8E9096" /><rect x={-74} y={-30} width={148} height={62} rx={14} fill="#59606E" /></g></g>;
/** Prefeitura aprovou: `n` 0–1. */
export const Prf: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Crt x={-180} y={120} s={1.3} k={n > 0 ? A.hex : "#C9CDD4"} /><g transform="translate(180 -10)"><rect x={-156} y={-150} width={312} height={300} rx={24} fill="#F4F4F2" /><Tx y={-62} s={58} cor={INK}>aprovou?</Tx><circle cy={50} r={62} fill={n > 0 ? A.hex : "#C9CDD4"} />{n > 0 ? <path d="M-28 50 l21 23 l38 -48" fill="none" strokeWidth={19} /> : null}</g></g>;
/** Em andamento: espera; `p` 0–1 areia desce; `n` 0–1 venda parada. */
export const And: React.FC<{ p: number; n: number }> = ({ p, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-210 0)"><path d="M-84 -170 H84 V-150 Q84 -60 14 0 Q84 60 84 150 V170 H-84 V150 Q-84 60 -14 0 Q-84 -60 -84 -150 Z" fill="#F4F4F2" /><path d={`M${-62 + 40 * p} ${-126 + 84 * p} H${62 - 40 * p} Q30 -34 0 -8 Q-30 -34 ${-62 + 40 * p} ${-126 + 84 * p} Z`} fill={DS.cor.alerta.hex} strokeWidth={0} /><path d={`M-66 156 H66 Q50 ${140 - 74 * p} 0 ${128 - 84 * p} Q-50 ${140 - 74 * p} -66 156 Z`} fill={DS.cor.alerta.hex} strokeWidth={0} /><path d="M-104 -176 H104 M-104 176 H104" strokeWidth={30} /></g><g transform="translate(130 0)"><rect x={-206} y={-148} width={412} height={128} rx={22} fill="#F4F4F2" /><Tx y={-64} s={54} cor={INK}>em andamento</Tx><g opacity={n > 0 ? 1 : 0.38}><rect x={-206} y={20} width={412} height={128} rx={22} fill={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx y={104} s={54} cor={INK}>não anuncie</Tx></g></g></g>;
/** Quem já comprou: `n` 0–3. */
export const Cmp: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["não suma", "depósito no cartório", "advogado"].map((a, i) => <g key={a} transform={`translate(0 ${-130 + i * 130})`} opacity={n > i ? 1 : 0.38}><rect x={-336} y={-54} width={672} height={112} rx={24} fill={n > i ? A.hex : "#C9CDD4"} /><circle cx={-268} r={38} fill="#F4F4F2" strokeWidth={10} /><Tx x={-268} y={18} s={50} cor={INK}>{`${i + 1}`}</Tx><Tx x={42} y={18} s={i === 1 ? 50 : 60} cor={INK}>{a}</Tx></g>)}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_poste - 0.95;
  const t3 = c.p_proibe - 1.45;
  const t4 = c.v_nasce - 0.9;
  const t5 = c.a_perguntas - 1.7;
  const t6 = c.a_perguntas + 0.75;
  const t7 = c.a_certidao - 1.9;
  const t8 = c.a_prefeitura - 0.6;
  const t9 = c.a_andamento - 1.65;
  const t10 = c.a_comprou - 1.1;
  const t11 = c.d_trator - 0.75;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 recibos", a: 0, b: t2, clima: "conflito", vin: 0.74, push: 0.015, hits: [c.h_pagou, c.h_existia], punch: [{ at: c.h_pagou, s: 1.0 }, { at: c.h_existia, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rcb n={(t > 0.05 ? 1 : 0) + (t > c.h_existia - 0.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="CADÊ O LOTE?" cor="red" size={84} />,
    },
    {
      id: "2 rua", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_poste, c.t_registro], punch: [{ at: c.t_poste, s: 1.0 }, { at: c.t_registro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rua n={(t > c.t_poste - 0.35 ? 1 : 0) + (t > c.t_registro - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="TUDO PRONTO, MENOS…" cor="red" size={62} />,
    },
    {
      id: "3 proibe", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_proibe, c.p_vizinho], punch: [{ at: c.p_proibe, s: 1.0 }, { at: c.p_vizinho, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prb n={(t > c.p_proibe - 0.3 ? 1 : 0) + (t > c.p_vizinho - 0.45 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="A LEI NÃO DEIXA" cor="red" size={78} />,
    },
    {
      id: "4 nasce", a: t4, b: t5, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_nasce, c.v_cartorio], punch: [{ at: c.v_nasce, s: 1.0 }, { at: c.v_cartorio, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Nas n={(t > c.v_nasce - 0.4 ? 1 : 0) + (t > c.v_cartorio - 0.6 ? 1 : 0)} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t4, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="ONDE NASCE O LOTE" cor="green" size={68} />,
    },
    {
      id: "5 pergunta", a: t5, b: t6, clima: "solucao", vin: 0.8, push: 0.015, hits: [t5 + 0.8], punch: [{ at: t5 + 0.8, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t5 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={96}>Esse lote já</Tx><Tx y={80} s={96}>tem número?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="ANTES DE ANUNCIAR" cor="green" size={68} />,
    },
    {
      id: "6 fazenda", a: t6, b: t7, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_fazenda], punch: [{ at: c.a_fazenda, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fzd n={(t > t6 + 0.4 ? 1 : 0) + (t > c.a_fazenda - 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="SÓ O NÚMERO DELE" size={72} />,
    },
    {
      id: "7 certidao", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_certidao], punch: [{ at: c.a_certidao, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ctd p={prog(t, c.a_certidao - 0.15, 0.7, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="PEÇA A CERTIDÃO" cor="green" size={74} />,
    },
    {
      id: "8 prefeitura", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_prefeitura], punch: [{ at: c.a_prefeitura, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prf n={t > c.a_prefeitura + 0.5 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="CONFIRA LÁ" size={84} />,
    },
    {
      id: "9 andamento", a: t9, b: t10, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_andamento], punch: [{ at: c.a_andamento, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><And p={prog(t, t9, 4.5, ease.linear)} n={t > c.a_andamento + 0.9 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="AINDA NÃO DÁ" cor="red" size={84} />,
    },
    {
      id: "10 comprou", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_comprou, c.a_deposito, c.a_advogado], punch: [{ at: c.a_comprou, s: 1.0 }, { at: c.a_deposito, s: 1.0 }, { at: c.a_advogado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cmp n={(t > c.a_comprou + 0.3 ? 1 : 0) + (t > c.a_deposito - 0.35 ? 1 : 0) + (t > c.a_advogado - 0.55 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="E QUEM JÁ COMPROU?" cor="green" size={64} />,
    },
    {
      id: "11 cartorio", a: t11, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_trator, c.d_cartorio], punch: [{ at: c.d_trator, s: 1.0 }, { at: c.d_cartorio, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Nas n={(t > c.d_trator - 0.4 ? 1 : 0) + (t > c.d_cartorio - 0.75 ? 1 : 0)} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="SÓ O CARTÓRIO" cor="green" size={78} />,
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
