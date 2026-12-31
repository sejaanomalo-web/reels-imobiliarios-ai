import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, type Clima, Flash,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0401-21 — "Cada um numa cidade" (grade 01/04/2027 · 21h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Três pinos → "vamos todos" → passagem riscada → três cartórios de notas → assinar é metade → registro no pino da casa → imposto da mesma cidade → cidade mais fácil → lista de papéis → chamada de vídeo → qual atende → valor por escrito → mesa e livro.
 * Pessoas e cidades inventadas para o caso, desenhos ilustrativos. Fontes na Parte A do roteiro.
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
/** Pino de mapa (ponta em 0, ~110 × 150): `k` cor. */
const Pin: React.FC<{ x: number; y: number; s?: number; k: string; c?: boolean }> = ({ x, y, s = 1, k, c }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 0 C-20 -44 -56 -66 -56 -100 A56 56 0 0 1 56 -100 C56 -66 20 -44 0 0 Z" fill={k} />{c ? <path d="M-28 -96 L0 -122 L28 -96 V-74 H-28 Z" fill="#F4F4F2" strokeWidth={9} /> : <circle cy={-100} r={20} fill="#F4F4F2" strokeWidth={10} />}</g>;
/** Prédio de cartório (base em 0, ~240 × 260): `a` nome na faixa. */
const Ctr: React.FC<{ x: number; y: number; s?: number; k: string; a: string; z?: number }> = ({ x, y, s = 1, k, a, z = 58 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-124 -176 L0 -256 L124 -176 Z" fill="#8E9096" /><rect x={-114} y={-176} width={228} height={76} fill={k} /><Tx y={-118} s={z} cor={INK}>{a}</Tx><rect x={-104} y={-100} width={208} height={82} fill="#F4F4F2" />{[-66, 0, 66].map((q) => <path key={q} d={`M${q} -96 V-22`} strokeWidth={18} />)}<rect x={-126} y={-20} width={252} height={22} fill="#8E9096" /></g>;
/** Mapa com três cidades: `n` 0–3. */
export const Mpa: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-330} y={-216} width={660} height={416} rx={26} fill="#59606E" /><path d="M-330 -60 Q-160 -110 -40 -30 T330 -70 M-120 200 Q-60 60 60 60 T200 -216" fill="none" stroke="#8E9096" strokeWidth={12} />{([["Curitiba", -206, 88], ["Recife", 206, -40], ["Goiânia", 0, 20]] as [string, number, number][]).map(([a, x, y], i) => <g key={a} opacity={n > i ? 1 : 0.3}><Pin x={x} y={y} s={0.96} k={n > i ? (i === 2 ? A.hex : "#F4F4F2") : "#C9CDD4"} c={i === 2} /><Tx x={x} y={y + 62} s={50} cor="#F4F4F2">{a}</Tx></g>)}</g>;
/** Passagem riscada: `n` 0–1. */
export const Pss: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="rotate(-6)"><path d="M-300 -130 H300 V-40 A40 40 0 0 0 300 40 V130 H-300 V40 A40 40 0 0 0 -300 -40 Z" fill="#F4F4F2" /><path d="M120 -116 V116" strokeWidth={9} strokeDasharray="18 18" /><path d="M-230 40 L-60 -6 L-116 -66 H-84 L-6 -22 L52 -38 Q80 -42 78 -20 L-206 66 Z" fill="#8E9096" strokeWidth={10} /><path d="M164 -46 H252 M164 0 H252 M164 46 H216" stroke="#C9CDD4" strokeWidth={15} /></g>{n > 0 ? <><path d="M-250 150 L250 -150" strokeWidth={44} /><path d="M-250 150 L250 -150" stroke={DS.cor.alerta.hex} strokeWidth={22} /></> : null}</g>;
/** Três cartórios de notas, qualquer um serve: `n` 0–3. */
export const Qql: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-336 176 H336" stroke="#C9CDD4" strokeWidth={18} />{[-226, 0, 226].map((x, i) => <g key={x} opacity={n > i ? 1 : 0.35}><Ctr x={x} y={166} s={0.86} k={n > 2 ? A.hex : "#C9CDD4"} a="notas" z={60} />{n > 2 ? <g transform={`translate(${x} -140)`}><circle r={40} fill={A.hex} strokeWidth={11} /><path d="M-18 2 l13 14 l24 -30" fill="none" strokeWidth={13} /></g> : null}</g>)}</g>;
/** Assinar é metade, registrar é a outra: `n` 0–2. */
export const Mtd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["assinar", "registrar"].map((a, i) => <g key={a} opacity={n > i ? 1 : 0.35}><path d={i ? "M8 -196 H300 Q326 -196 326 -170 V162 Q326 188 300 188 H8 Z" : "M-8 -196 H-300 Q-326 -196 -326 -170 V162 Q-326 188 -300 188 H-8 Z"} fill={n > i ? (i ? DS.cor.alerta.hex : A.hex) : "#C9CDD4"} />{i ? <g transform="translate(167 -36)"><path d="M0 -84 Q-54 -112 -112 -92 V62 Q-54 42 0 74 Q54 42 112 62 V-92 Q54 -112 0 -84 Z" fill="#F4F4F2" /><path d="M0 -84 V74" strokeWidth={11} /></g> : <g transform="translate(-167 -30)"><path d="M-104 56 q32 -78 60 -8 t54 -10 t64 -18" fill="none" strokeWidth={16} /><path d="M24 -10 L92 -104 L122 -82 L54 10 L16 26 Z" fill="#F4F4F2" strokeWidth={11} /></g>}<Tx x={i ? 167 : -167} y={142} s={64} cor={INK}>{a}</Tx></g>)}</g>;
/** Cartório de registro no pino da casa: `n` 0–1. */
export const Rgi: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-336 176 H336" stroke="#C9CDD4" strokeWidth={18} /><Ctr x={-130} y={166} s={1.3} k={n > 0 ? A.hex : "#C9CDD4"} a="registro" z={52} /><g opacity={n > 0 ? 1 : 0.4}><Pin x={200} y={96} s={1.5} k={n > 0 ? A.hex : "#C9CDD4"} c /><Tx x={200} y={158} s={58} cor="#F4F4F2">Goiânia</Tx></g></g>;
/** Imposto da cidade da casa: `n` 0–1. */
export const Imp: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-310} y={-196} width={340} height={384} rx={20} fill="#F4F4F2" /><Tx x={-140} y={-112} s={70} cor={INK}>imposto</Tx><path d="M-262 -66 H-18 M-262 -14 H-18" stroke="#C9CDD4" strokeWidth={15} /><Tx x={-140} y={126} s={124} cor={INK}>R$</Tx><path d="M44 0 H104 m-26 -28 l28 28 l-28 28" fill="none" stroke="#F4F4F2" strokeWidth={17} /><g opacity={n > 0 ? 1 : 0.4}><Pin x={222} y={100} s={1.45} k={n > 0 ? A.hex : "#C9CDD4"} c /><Tx x={222} y={164} s={58} cor="#F4F4F2">Goiânia</Tx></g></g>;
/** Escolher a cidade mais fácil para os dois: `n` 0–1. */
export const Fcl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-336 176 H336" stroke="#C9CDD4" strokeWidth={18} />{[-1, 1].map((d) => <g key={d} transform={`translate(${d * (n > 0 ? 226 : 262)} 0)`}><circle cy={-26} r={50} fill={DS.apoio.pele[d > 0 ? 4 : 1]} strokeWidth={11} /><path d="M-84 166 Q-84 38 0 38 Q84 38 84 166 Z" fill={d > 0 ? "#8E9096" : "#6E7480"} strokeWidth={11} /></g>)}<path d="M-150 -90 Q-90 -170 -50 -140 M150 -90 Q90 -170 50 -140" fill="none" stroke={n > 0 ? A.hex : "#8E9096"} strokeWidth={14} strokeDasharray="22 18" /><Ctr x={0} y={166} s={1.0} k={n > 0 ? A.hex : "#C9CDD4"} a="notas" z={60} /></g>;
/** Ligação e lista de papéis: `n` 0–2. */
export const Lgp: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4}><rect x={-320} y={-196} width={220} height={384} rx={36} fill="#59606E" /><rect x={-298} y={-160} width={176} height={312} rx={16} fill={n > 0 ? A.hex : "#C9CDD4"} /><path d="M-256 -44 q-14 52 34 100 q48 48 100 34 l0 -40 l-36 -14 l-22 18 q-30 -16 -44 -46 l20 -20 l-14 -38 Z" fill="#F4F4F2" strokeWidth={10} transform="translate(-14 -20)" /></g><g opacity={n > 1 ? 1 : 0.35}><rect x={-60} y={-196} width={380} height={384} rx={20} fill="#F4F4F2" />{["RG e CPF", "certidões", "matrícula"].map((a, i) => <g key={a} transform={`translate(0 ${-116 + i * 116})`}><rect x={-30} y={-24} width={48} height={48} rx={8} fill={n > 1 ? A.hex : "#C9CDD4"} strokeWidth={10} /><Tx x={172} y={18} s={52} cor={INK}>{a}</Tx></g>)}</g></g>;
/** Chamada de vídeo com as duas pessoas: `n` 0–2 (2 = a regra muda). */
export const Vdo: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-320} y={-206} width={640} height={340} rx={24} fill="#59606E" /><path d="M-70 184 H70 M0 134 V184" strokeWidth={24} />{[-1, 1].map((d) => <g key={d} transform={`translate(${d * 148} -36)`}><rect x={-134} y={-136} width={268} height={272} rx={14} fill={n > 0 ? "#F4F4F2" : "#C9CDD4"} /><circle cy={-34} r={46} fill={DS.apoio.pele[d > 0 ? 4 : 1]} strokeWidth={11} /><path d="M-78 130 Q-78 24 0 24 Q78 24 78 130 Z" fill={d > 0 ? "#8E9096" : "#6E7480"} strokeWidth={11} /></g>)}{n > 1 ? <g transform="translate(0 96) rotate(-3)"><rect x={-210} y={-50} width={420} height={104} rx={18} fill={DS.cor.alerta.hex} /><Tx y={26} s={66} cor={INK}>outra regra</Tx></g> : null}</g>;
/** Qual cartório pode atender por vídeo: `n` 0–1. */
export const Qal: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-336 176 H336" stroke="#C9CDD4" strokeWidth={18} />{[-226, 0, 226].map((x, i) => <g key={x} opacity={n > 0 && i !== 1 ? 0.4 : 1}><Ctr x={x} y={166} s={0.86} k={n > 0 && i === 1 ? A.hex : "#C9CDD4"} a="notas" z={60} /><g transform={`translate(${x} -140)`}><circle r={42} fill={n > 0 && i === 1 ? A.hex : "#F4F4F2"} strokeWidth={11} />{n > 0 && i === 1 ? <path d="M-18 2 l13 14 l24 -30" fill="none" strokeWidth={13} /> : <Tx y={22} s={62} cor={INK}>?</Tx>}</g></g>)}</g>;
/** Valor por escrito, tabela por estado: `n` 0–2. */
export const Vlr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["tabela PR", "tabela GO"].map((a, i) => <g key={a} transform={`translate(${-174 + i * 348} 0)`} opacity={n > i ? 1 : 0.35}><rect x={-160} y={-196} width={320} height={384} rx={20} fill="#F4F4F2" /><rect x={-160} y={-196} width={320} height={96} rx={20} fill={n > i ? A.hex : "#C9CDD4"} /><Tx y={-126} s={56} cor={INK}>{a}</Tx><Tx y={36} s={120} cor={INK}>R$</Tx><rect x={-104} y={92} width={i ? 208 : 130} height={40} rx={12} fill="#8E9096" strokeWidth={10} /></g>)}</g>;
/** Mesa de assinatura × livro da cidade da casa: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["você escolhe", "onde ela está"].map((a, i) => <g key={a} transform={`translate(${-174 + i * 348} 0)`} opacity={n > i ? 1 : 0.35}><rect x={-160} y={-196} width={320} height={384} rx={20} fill="#F4F4F2" />{i ? <g transform="translate(0 -46)"><path d="M-104 -4 L0 -106 L104 -4 Z" fill="#59606E" /><rect x={-82} y={-4} width={164} height={112} fill={n > 1 ? A.hex : "#C9CDD4"} /><rect x={-24} y={34} width={48} height={74} fill="#F4F4F2" strokeWidth={10} /></g> : <g transform="translate(0 -40)"><path d="M-104 66 q32 -78 60 -8 t54 -10 t64 -18" fill="none" strokeWidth={16} /><path d="M14 0 L82 -94 L112 -72 L44 20 L6 36 Z" fill={n > 0 ? A.hex : "#C9CDD4"} strokeWidth={11} /></g>}<Tx y={144} s={47} cor={INK}>{a}</Tx></g>)}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_todos - 2.0;
  const t3 = c.p_passagem - 0.9;
  const t4 = c.p_passagem + 0.75;
  const t5 = c.v_metade - 1.1;
  const t6 = c.a_regiao - 2.6;
  const t7 = c.a_imposto - 0.9;
  const t8 = c.a_facil - 1.9;
  const t9 = c.a_papeis - 2.0;
  const t10 = c.a_video - 2.4;
  const t11 = c.a_atender - 2.1;
  const t12 = c.a_valor - 0.75;
  const t13 = c.d_assinar - 0.95;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 mapa", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_curitiba, c.h_recife, c.h_casa], punch: [{ at: c.h_curitiba, s: 1.0 }, { at: c.h_recife, s: 1.0 }, { at: c.h_casa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mpa n={(t > c.h_curitiba - 0.3 ? 1 : 0) + (t > c.h_recife - 0.3 ? 1 : 0) + (t > c.h_casa - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="E QUEM VIAJA?" size={82} />,
    },
    {
      id: "2 todos", a: t2, b: t3, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_todos], punch: [{ at: c.t_todos, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={c.t_todos - 0.9} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Vamos todos</Tx><Tx y={80} s={92}>para Goiânia!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={{ ...VIS.comprador, cabeloTipo: "curto", terno: "#6E7480", sombraTerno: "#59606E" }} seed={4} humor="neutro" olhar={0} braco={gesto(t, t2, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="NO GRUPO" size={100} />,
    },
    {
      id: "3 passagem", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_passagem], punch: [{ at: c.p_passagem, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pss n={prog(t, c.p_passagem - 0.3, 0.2) > 0.5 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="NÃO COMPRE AINDA" cor="red" size={68} />,
    },
    {
      id: "4 notas", a: t4, b: t5, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.p_notas], punch: [{ at: c.p_notas, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Qql n={(t > t4 + 0.5 ? 1 : 0) + (t > t4 + 1.1 ? 1 : 0) + (t > c.p_notas - 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="QUALQUER UM SERVE" cor="green" size={66} />,
    },
    {
      id: "5 metade", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_metade, c.v_registro], punch: [{ at: c.v_metade, s: 1.0 }, { at: c.v_registro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mtd n={(t > c.v_metade - 0.6 ? 1 : 0) + (t > c.v_registro - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="FALTA A METADE" cor="red" size={78} />,
    },
    {
      id: "6 registro", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_regiao], punch: [{ at: c.a_regiao, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rgi n={t > c.a_regiao - 0.4 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="ESSE JÁ TEM LUGAR" size={66} />,
    },
    {
      id: "7 imposto", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_imposto], punch: [{ at: c.a_imposto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Imp n={t > c.a_imposto + 0.7 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="O IMPOSTO TAMBÉM" size={68} />,
    },
    {
      id: "8 facil", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_facil], punch: [{ at: c.a_facil, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fcl n={t > c.a_facil - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="A MAIS FÁCIL" cor="green" size={86} />,
    },
    {
      id: "9 papeis", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_papeis], punch: [{ at: c.a_papeis, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lgp n={(t > t9 + 0.4 ? 1 : 0) + (t > c.a_papeis - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="LIGUE ANTES" size={90} />,
    },
    {
      id: "10 video", a: t10, b: t11, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_video], punch: [{ at: c.a_video, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Vdo n={(t > c.a_video - 0.5 ? 1 : 0) + (t > c.a_video + 0.7 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="NINGUÉM PODE IR?" size={70} />,
    },
    {
      id: "11 qual", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_atender], punch: [{ at: c.a_atender, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Qal n={t > c.a_atender - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="PERGUNTE QUAL" size={82} />,
    },
    {
      id: "12 valor", a: t12, b: t13, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_valor], punch: [{ at: c.a_valor, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Vlr n={(t > c.a_valor - 0.3 ? 1 : 0) + (t > c.a_valor + 1.0 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="PEÇA POR ESCRITO" size={68} />,
    },
    {
      id: "13 final", a: t13, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_assinar, c.d_registrar], punch: [{ at: c.d_assinar, s: 1.0 }, { at: c.d_registrar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_assinar - 0.4 ? 1 : 0) + (t > c.d_registrar - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="DOIS LUGARES" cor="green" size={86} />,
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
