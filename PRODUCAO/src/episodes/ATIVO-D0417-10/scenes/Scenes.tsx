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
 * ATIVO-D0417-10 — "O aluguel pago para o golpista" (grade 17/04/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Comprovante vai para o golpista → mensagem de conta nova → cobrança no dia 10 → falou antes → aviso a todos → a conta certa → não muda por mensagem → ligação de volta → nome de quem recebe → banco → boletim → avisar os outros → advogado → confiança.
 * Cena e empresa inventadas. Fontes na Parte A do roteiro.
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
/** Selo de certo (`c`) ou de errado (centro em 0). */
const Sel: React.FC<{ x: number; y: number; c: boolean; r?: number }> = ({ x, y, c, r = 44 }) => <g transform={`translate(${x} ${y}) scale(${r / 44})`}><circle r={44} fill={c ? A.hex : DS.cor.alerta.hex} strokeWidth={11} /><path d={c ? "M-19 2 l13 14 l25 -31" : "M-16 -16 L16 16 M16 -16 L-16 16"} fill="none" strokeWidth={12} /></g>;
/** Folha escrita (centro em 0, 260 × 340): `n` linhas prontas. */
const Fol: React.FC<{ x: number; y: number; s?: number; k: string; n?: number; children?: React.ReactNode }> = ({ x, y, s = 1, k, n = 4, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-130} y={-170} width={260} height={340} rx={16} fill="#F4F4F2" /><rect x={-130} y={-170} width={260} height={56} rx={16} fill={k} />{[0, 1, 2, 3].map((i) => n > i ? <path key={i} d={`M-94 ${-74 + i * 44} H${i % 2 ? 40 : 90}`} stroke="#C9CDD4" strokeWidth={15} /> : null)}{children}</g>;
/** Calendário (centro em 0, 300 × 330): `d` dias passados de 12, `m` dia marcado. */
const Cal: React.FC<{ x: number; y: number; s?: number; d: number; m?: number; k?: string }> = ({ x, y, s = 1, d, m = -1, k = "#6E86B0" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-150} y={-165} width={300} height={330} rx={18} fill="#F4F4F2" /><rect x={-150} y={-165} width={300} height={68} rx={18} fill={k} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-126 + (i % 4) * 66} y={-74 + Math.floor(i / 4) * 74} width={52} height={54} rx={8} fill={i === m ? A.hex : i < d ? "#8E9096" : "#DADDE2"} strokeWidth={7} />)}</g>;
/** Celular (centro em 0, 220 × 380). */
const Clu: React.FC<{ x: number; y: number; s?: number; r?: number; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, children }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-110} y={-190} width={220} height={380} rx={30} fill="#2C3444" /><rect x={-92} y={-158} width={184} height={316} rx={12} fill="#F4F4F2" strokeWidth={9} />{children}</g>;
/** Golpista: capuz e máscara (base em 0, ~200 × 280). */
const Gol: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-104 0 Q-104 -130 -60 -150 Q-84 -286 0 -292 Q84 -286 60 -150 Q104 -130 104 0 Z" fill="#2C3444" /><circle cy={-200} r={50} fill="#8E9096" strokeWidth={10} /><path d="M-50 -220 H50 V-186 H-50 Z" fill={INK} strokeWidth={6} /><circle cx={-20} cy={-203} r={8} fill="#F4F4F2" strokeWidth={0} /><circle cx={20} cy={-203} r={8} fill="#F4F4F2" strokeWidth={0} /></g>;
/** Moeda (centro em 0). */
const Moe: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={62} fill={k} /><circle r={44} fill="none" strokeWidth={8} /><Tx y={20} s={52} cor={INK}>R$</Tx></g>;
/** Comprovante que voa para o golpista: `q` 0–1. */
export const Cpv: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Gol x={190} y={190} s={q > 0.5 ? 1.24 : 1.04} /><g transform={`translate(${-150 + 60 * q} ${-10 - 20 * q}) rotate(${-6 + 10 * q})`}><rect x={-130} y={-170} width={260} height={340} rx={16} fill="#F4F4F2" /><rect x={-130} y={-170} width={260} height={92} rx={16} fill={q > 0.5 ? DS.cor.alerta.hex : A.hex} /><Tx y={-104} s={62} cor={q > 0.5 ? "#F4F4F2" : INK}>pago</Tx><path d="M-90 -30 H90 M-90 20 H50" stroke="#C9CDD4" strokeWidth={15} /><Tx y={126} s={66} cor={INK}>dia 5</Tx></g></g>;
/** Mensagem de conta nova: `n` 0–2. */
export const Msg: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-290} y={-190} width={580} height={380} rx={34} fill="#2C3444" /><rect x={-262} y={-162} width={524} height={324} rx={16} fill="#C9CDD4" strokeWidth={9} /><path d="M-230 -130 H210 V-20 H-180 L-230 14 Z" fill="#F4F4F2" /><Tx x={-10} y={-60} s={42} cor={INK}>mudamos de conta</Tx><g opacity={n > 0 ? 1 : 0.3}><path d="M-230 40 H210 V138 H-230 Z" fill={n > 1 ? DS.cor.alerta.hex : "#F4F4F2"} /><Tx x={-10} y={105} s={46} cor={n > 1 ? "#F4F4F2" : INK}>pague neste Pix</Tx></g></g>;
/** Dia da cobrança e comprovante: `n` 0–2. */
export const Cob: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Cal x={-165} y={0} s={1.14} d={n > 0 ? 9 : 4} m={n > 0 ? 9 : 4} /><g opacity={n > 1 ? 1 : 0.35}><Fol x={170} y={0} s={1.1} k={A.hex} n={2}><Tx y={-131} s={38} cor={INK}>pago</Tx><Sel x={0} y={86} c r={50} /></Fol></g></g>;
/** Quem falou primeiro: `n` 0–2. */
export const Prf: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Gol x={-170} y={190} s={0.92} /><Pes x={170} y={190} s={0.96} k={A.hex} p={DS.apoio.pele[2]} /><g opacity={n > 0 ? 1 : 0.25}><path d="M-290 -196 H-50 V-106 H-150 L-176 -78 L-196 -106 H-290 Z" fill={DS.cor.alerta.hex} /><Tx x={-170} y={-128} s={64} cor="#F4F4F2">1º</Tx></g><g opacity={n > 1 ? 1 : 0.25}><path d="M50 -196 H290 V-106 H196 L172 -78 L150 -106 H50 Z" fill="#F4F4F2" /><Tx x={170} y={-128} s={64} cor={INK}>2º</Tx></g></g>;
/** Aviso para todos os inquilinos: `n` 0–4. */
export const Avt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-196 0)"><path d="M-90 -44 H-20 L90 -120 V120 L-20 44 H-90 Z" fill={A.hex} /><path d="M-60 44 L-40 130 H6 L-12 44" fill="#59606E" /></g>{[0, 1, 2, 3].map((i) => <g key={i} opacity={n > i ? 1 : 0.35}><Clu x={60 + (i % 2) * 180} y={-100 + Math.floor(i / 2) * 200} s={0.48}><Sel x={0} y={0} c={n > i} r={64} /></Clu></g>)}</g>;
/** A conta certa: `n` 0–2. */
export const Cnt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-180} width={600} height={360} rx={26} fill="#F4F4F2" /><rect x={-300} y={-180} width={600} height={96} rx={26} fill={A.hex} /><Tx y={-110} s={56} cor={INK}>nossa conta</Tx><g opacity={n > 0 ? 1 : 0.3}><Tx x={-60} y={0} s={54} cor={INK}>Casa Certa</Tx><path d="M-240 60 H90 M-240 116 H20" stroke="#C9CDD4" strokeWidth={17} /></g><g transform="translate(206 50)" opacity={n > 1 ? 1 : 0.3}><path d="M-34 -20 V-56 Q-34 -92 0 -92 Q34 -92 34 -56 V-20" fill="none" strokeWidth={17} /><rect x={-58} y={-20} width={116} height={94} rx={14} fill={A.hex} /><circle cy={26} r={11} fill={INK} /></g></g>;
/** Mensagem não muda a conta: `n` 0–1. */
export const Nmg: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-240 -150 H240 V90 H-90 L-170 170 V90 H-240 Z" fill="#F4F4F2" /><Tx y={4} s={74} cor={INK}>conta nova</Tx>{n > 0 ? <path d="M-230 140 L230 -170" stroke={DS.cor.alerta.hex} strokeWidth={30} /> : null}</g>;
/** Ligação e retorno no número do contrato: `n` 0–2. */
export const Lig: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Clu x={-210} y={0} s={0.94}><path d="M-44 -50 q-20 24 20 70 q44 48 72 28 l14 -22 l-32 -30 l-20 14 q-22 -14 -30 -38 l18 -18 l-22 -34 Z" fill={A.hex} strokeWidth={9} /></Clu><g opacity={n > 0 ? 1 : 0.3}><path d="M-80 -70 H70 m-32 -32 l32 32 l-32 32" fill="none" stroke="#F4F4F2" strokeWidth={20} /></g><g opacity={n > 1 ? 1 : 0.3}><path d="M70 70 H-80 m32 -32 l-32 32 l32 32" fill="none" stroke={A.hex} strokeWidth={20} /><Fol x={204} y={0} s={1.0} k={A.hex} n={2}><Tx y={-131} s={38} cor={INK}>contrato</Tx><rect x={-104} y={40} width={208} height={76} rx={12} fill={A.hex} strokeWidth={8} /><path d="M-76 78 H76" strokeWidth={14} strokeDasharray="22 20" /></Fol></g></g>;
/** Tela do Pix com o nome de quem recebe: `n` 0–2. */
export const Rcb: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-290} y={-190} width={580} height={380} rx={26} fill="#F4F4F2" /><Tx y={-112} s={60} cor={INK}>quem recebe</Tx><rect x={-250} y={-74} width={500} height={120} rx={16} fill={n > 1 ? DS.cor.alerta.hex : n > 0 ? A.hex : "#C9CDD4"} /><Tx y={10} s={60} cor={n > 1 ? "#F4F4F2" : INK}>{n > 1 ? "João de Tal?" : "Casa Certa"}</Tx><rect x={-130} y={82} width={260} height={80} rx={16} fill={n > 1 ? "#8E9096" : "#6E86B0"} /><Tx y={138} s={48} cor="#F4F4F2">{n > 1 ? "pare" : "pagar"}</Tx></g>;
/** Banco e devolução: `q` 0–1. */
export const Bnd: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-290 -70 L-130 -180 L30 -70 Z" fill="#6E86B0" />{[-250, -170, -90, -10].map((x) => <rect key={x} x={x - 20} y={-62} width={40} height={180} fill="#F4F4F2" strokeWidth={10} />)}<rect x={-296} y={118} width={332} height={52} fill="#59606E" /><Moe x={80 + 140 * q} y={-20 - 70 * Math.sin(Math.PI * q)} s={1.16} k={q > 0.9 ? A.hex : "#8E9096"} /><path d="M270 120 H110 m34 -34 l-34 34 l34 34" fill="none" stroke={A.hex} strokeWidth={20} opacity={q} /></g>;
/** Boletim de ocorrência: `n` 0–1. */
export const Bol: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-210} y={-196} width={420} height={392} rx={18} fill="#F4F4F2" /><rect x={-210} y={-196} width={420} height={96} rx={18} fill="#6E86B0" /><Tx y={-128} s={56} cor="#F4F4F2">boletim</Tx><path d="M-160 -50 H150 M-160 10 H150 M-160 70 H40" stroke="#C9CDD4" strokeWidth={17} />{n > 0 ? <Sel x={130} y={120} c r={58} /> : null}</g>;
/** Alerta para os outros: `n` 0–3. */
export const Alr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2].map((i) => <g key={i} opacity={n > i ? 1 : 0.35}><Clu x={-206 + i * 206} y={0} s={0.86}><path d="M0 -84 L70 44 H-70 Z" fill={n > i ? DS.cor.alerta.hex : "#C9CDD4"} /><path d="M0 -40 V4 M0 24 V26" stroke="#F4F4F2" strokeWidth={15} /></Clu></g>)}</g>;
/** Advogado antes de cobrar: `n` 0–1. */
export const Adv: React.FC<{ n: number }> = ({ n }) => { const a = n > 0 ? 0 : 12; return <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M0 -150 V150 M-90 160 H90" strokeWidth={26} stroke="#F4F4F2" /><g transform={`translate(0 -140) rotate(${a})`}><path d="M-190 0 H190" stroke="#F4F4F2" strokeWidth={22} />{[-190, 190].map((x) => <g key={x} transform={`translate(${x} 0) rotate(${-a})`}><path d="M0 0 L-76 140 H76 Z" fill="none" stroke="#C9CDD4" strokeWidth={10} /><path d="M-90 140 H90 Q70 204 0 204 Q-70 204 -90 140 Z" fill={n > 0 ? A.hex : "#8E9096"} /></g>)}</g></g>; };
/** Conta conferida, golpista para trás: `n` 0–2. */
export const Cnf: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 0.35 : 1}><Gol x={210 + (n > 0 ? 30 : 0)} y={190} s={n > 0 ? 0.8 : 1} /></g><Pes x={-190} y={190} s={1.24} k={A.hex} p={DS.apoio.pele[2]} /><g opacity={n > 1 ? 1 : 0.3}><Pes x={20} y={190} s={1.1} k="#6E86B0" p={DS.apoio.pele[4]} /><Sel x={-84} y={-150} c r={50} /></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_mensagem - 0.9;
  const t3 = c.p_pagou - 0.35;
  const t4 = c.v_invadiu - 0.9;
  const t5 = c.a_escreva - 0.4;
  const t6 = c.a_esta - 1.1;
  const t7 = c.a_mensagem - 0.9;
  const t8 = c.a_ligo - 0.7;
  const t9 = c.a_recebe - 2.4;
  const t10 = c.a_banco - 1.7;
  const t11 = c.a_boletim - 0.5;
  const t12 = c.a_outros - 0.5;
  const t13 = c.a_advogado - 1.9;
  const t14 = c.d_avisa - 0.3;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 comprovante", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_aluguel, c.h_golpista], punch: [{ at: c.h_aluguel, s: 1.0 }, { at: c.h_golpista, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cpv q={prog(t, c.h_golpista - 0.5, 0.6)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="PAGOU EM DIA" size={86} />,
    },
    {
      id: "2 mensagem", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_conta, c.t_pix], punch: [{ at: c.t_conta, s: 1.0 }, { at: c.t_pix, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Msg n={(t > c.t_conta ? 1 : 0) + (t > c.t_pix - 0.1 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="CONTA NOVA?" cor="red" size={92} />,
    },
    {
      id: "3 cobranca", a: t3, b: t4, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.p_cobrou, c.p_comprovante], punch: [{ at: c.p_cobrou, s: 1.0 }, { at: c.p_comprovante, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cob n={(t > c.p_cobrou - 0.5 ? 1 : 0) + (t > c.p_comprovante - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="DIA 10: CADÊ?" size={80} />,
    },
    {
      id: "4 antes", a: t4, b: t5, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.v_invadiu, c.v_antes], punch: [{ at: c.v_invadiu, s: 1.0 }, { at: c.v_antes, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prf n={(t > c.v_invadiu - 0.3 ? 1 : 0) + (t > c.v_antes - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="FALOU ANTES" cor="red" size={90} />,
    },
    {
      id: "5 todos", a: t5, b: t6, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_escreva], punch: [{ at: c.a_escreva, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Avt n={Math.floor(4.99 * prog(t, c.a_escreva, 1.3, ease.linear))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="1 · AVISE TODOS" cor="green" size={76} />,
    },
    {
      id: "6 conta", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_esta, c.a_esta + 1.0], punch: [{ at: c.a_esta, s: 1.0 }, { at: c.a_esta + 1.0, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cnt n={(t > c.a_esta - 0.2 ? 1 : 0) + (t > c.a_esta + 1.0 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t6, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="A CONTA É ESTA" size={80} />,
    },
    {
      id: "7 mensagem", a: t7, b: t8, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_mensagem], punch: [{ at: c.a_mensagem, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Nmg n={t > c.a_mensagem - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="NÃO MUDA ASSIM" cor="red" size={76} />,
    },
    {
      id: "8 ligacao", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_ligo, c.a_contrato - 1.2], punch: [{ at: c.a_ligo, s: 1.0 }, { at: c.a_contrato - 1.2, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lig n={(t > c.a_ligo - 0.2 ? 1 : 0) + (t > c.a_contrato - 1.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="2 · LIGUE DE VOLTA" cor="green" size={66} />,
    },
    {
      id: "9 nome", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_recebe, c.a_estranho], punch: [{ at: c.a_recebe, s: 1.0 }, { at: c.a_estranho, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rcb n={(t > c.a_recebe - 0.6 ? 1 : 0) + (t > c.a_estranho - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="3 · LEIA O NOME" size={76} />,
    },
    {
      id: "10 banco", a: t10, b: t11, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_banco, c.a_devolucao], punch: [{ at: c.a_banco, s: 1.0 }, { at: c.a_devolucao, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Bnd q={prog(t, c.a_devolucao - 0.3, 0.9)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="JÁ PAGOU? BANCO" cor="red" size={72} />,
    },
    {
      id: "11 boletim", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_boletim], punch: [{ at: c.a_boletim, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Bol n={t > c.a_boletim + 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="E O BOLETIM" size={92} />,
    },
    {
      id: "12 outros", a: t12, b: t13, clima: "evento", vin: 0.8, push: 0.015, hits: [c.a_outros], punch: [{ at: c.a_outros, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Alr n={Math.floor(3.99 * prog(t, c.a_outros - 0.5, 1.0, ease.linear))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="AVISE OS OUTROS" cor="red" size={74} />,
    },
    {
      id: "13 advogado", a: t13, b: t14, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_advogado], punch: [{ at: c.a_advogado, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t13 + 0.02} x={540} y={610}><Adv n={t > c.a_advogado - 0.3 ? 1 : 0} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="ANTES DE COBRAR" size={74} />,
    },
    {
      id: "14 final", a: t14, b: tFim, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_avisa, c.d_confianca], punch: [{ at: c.d_avisa, s: 1.0 }, { at: c.d_confianca, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cnf n={(t > c.d_avisa + 0.1 ? 1 : 0) + (t > c.d_confianca - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="AVISE PRIMEIRO" cor="green" size={80} />,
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
