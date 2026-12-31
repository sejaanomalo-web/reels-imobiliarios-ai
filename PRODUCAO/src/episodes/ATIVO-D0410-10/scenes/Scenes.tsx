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
 * ATIVO-D0410-10 — "O dono pediu luvas de novo" (grade 10/04/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Dono pede luvas → o que é → cobrança repetida → entrar × ficar → combinar na entrada → lei na renovação → nome certo → prazo → devolução → ponto com cliente → conta por mês → advogado → porta.
 * Loja, pessoas e valores inventados. Fontes na Parte A do roteiro.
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
/** Cartão (centro em 0). */
const Cd: React.FC<{ x: number; y?: number; w: number; h: number; k: string }> = ({ x, y = 0, w, h, k }) => <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={24} fill={k} />;
/** Luva de lã (centro em 0, ~230 × 270). */
const Luv: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-84 84 V-30 Q-84 -130 -14 -130 Q52 -130 52 -34 V6 Q74 -44 108 -32 Q138 -14 112 34 L62 84 Z" fill={k} /><rect x={-96} y={78} width={168} height={56} rx={16} fill="#F4F4F2" /><path d="M-54 82 V130 M-12 82 V130 M30 82 V130" strokeWidth={8} /></g>;
/** Loja de frente (base em 0, ~420 × 370): `a` aberta, `g` gente dentro. */
const Lja: React.FC<{ x: number; y: number; s?: number; k: string; a?: boolean; g?: boolean }> = ({ x, y, s = 1, k, a = true, g }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-190} y={-260} width={380} height={260} fill={k} /><rect x={-160} y={-176} width={200} height={136} rx={8} fill={a ? "#F4F4F2" : "#59606E"} strokeWidth={11} /><rect x={64} y={-176} width={96} height={176} rx={6} fill={a ? "#F4F4F2" : "#59606E"} strokeWidth={11} />{a ? null : <path d="M-156 -140 H36 M-156 -106 H36 M-156 -72 H36 M68 -140 H156 M68 -106 H156 M68 -72 H156 M68 -38 H156" stroke="#2C3444" strokeWidth={9} />}{a && g ? <g>{[-108, -14].map((q, i) => <g key={q} transform={`translate(${q} -44) scale(0.42)`}><circle cy={-196} r={52} fill={DS.apoio.pele[i ? 3 : 1]} strokeWidth={24} /><path d="M-84 0 Q-84 -126 0 -126 Q84 -126 84 0 Z" fill={i ? "#6E86B0" : "#2F3F66"} strokeWidth={24} /></g>)}</g> : null}<path d="M-214 -258 L-184 -352 H184 L214 -258 Z" fill="#C9CDD4" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-214 + i * 107} -258 a26.75 26.75 0 0 0 53.5 0 a26.75 26.75 0 0 0 53.5 0`} fill={i % 2 ? "#F4F4F2" : "#C9CDD4"} strokeWidth={10} />)}</g>;
/** Porta entreaberta (base em 0, 190 × 300). */
const Pta: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-95} y={-300} width={190} height={300} rx={8} fill="#2C3444" /><path d="M-95 -300 L40 -262 V28 L-95 0 Z" fill={k} /><circle cx={10} cy={-122} r={12} fill={INK} stroke="none" /></g>;
/** Balcão com caixa registradora (base em 0, ~300 × 240). */
const Bal: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-70} y={-236} width={140} height={90} rx={10} fill="#6E86B0" /><rect x={-46} y={-216} width={92} height={34} rx={6} fill="#F4F4F2" strokeWidth={8} /><rect x={-150} y={-146} width={300} height={36} rx={8} fill="#F4F4F2" /><rect x={-132} y={-110} width={264} height={110} fill={k} /></g>;
/** Loja e pedido de luvas: `n` 0–1. */
export const Ped: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lja x={-136} y={190} s={0.94} k="#6E86B0" g /><g opacity={n > 0 ? 1 : 0.3}><Luv x={212} y={-66} s={0.9} k={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} /><rect x={86} y={96} width={252} height={94} rx={18} fill="#F4F4F2" /><Tx x={212} y={162} s={60} cor={INK}>50 mil</Tx></g></g>;
/** Luvas × aluguel: `n` 0–2. */
export const Dfr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["uma vez", "todo mês"].map((a, i) => <g key={a} transform={`translate(${-174 + i * 348} 0)`} opacity={n > i ? 1 : 0.35}><Cd x={0} w={322} h={396} k={n > i ? "#F4F4F2" : "#C9CDD4"} />{i ? <g><rect x={-88} y={-146} width={176} height={176} rx={14} fill="#C9CDD4" /><rect x={-88} y={-146} width={176} height={46} rx={14} fill="#6E86B0" />{[0, 1, 2, 3, 4, 5].map((q) => <rect key={q} x={-66 + (q % 3) * 50} y={-82 + Math.floor(q / 3) * 50} width={32} height={32} rx={5} fill={q === 4 ? A.hex : "#F4F4F2"} strokeWidth={6} />)}</g> : <Luv x={-6} y={-54} s={0.7} k={A.hex} />}<Tx y={100} s={60} cor={INK}>{i ? "aluguel" : "luvas"}</Tx><Tx y={164} s={48} cor={INK}>{a}</Tx></g>)}</g>;
/** Pagou no ano 1 e pedem no ano 5: `n` 0–2. */
export const Rpt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-290 164 H290" stroke="#F4F4F2" strokeWidth={18} />{["entrada", "ano 5"].map((a, i) => <g key={a} transform={`translate(${-180 + i * 360} 0)`} opacity={n > i ? 1 : 0.3}><Luv x={0} y={-62} s={0.98} k={i ? DS.cor.alerta.hex : "#C9CDD4"} /><circle cy={164} r={24} fill={i ? DS.cor.alerta.hex : A.hex} /><Tx y={126} s={58} cor={i ? DS.cor.alerta.hex : "#F4F4F2"}>{a}</Tx>{i ? <g transform="translate(116 -150)"><circle r={48} fill="#F4F4F2" /><Tx y={24} s={70} cor={INK}>?</Tx></g> : n > 0 ? <Sel x={112} y={-150} c r={46} /> : null}</g>)}</g>;
/** Entrar × ficar: `n` 0–2. */
export const Ent: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["entrar", "ficar"].map((a, i) => <g key={a} transform={`translate(${-174 + i * 348} 0)`} opacity={n > i ? 1 : 0.35}><Cd x={0} w={322} h={396} k={n > i ? (i ? "#C9CDD4" : A.hex) : "#C9CDD4"} />{i ? <Bal x={0} y={84} s={0.86} k="#2F3F66" /> : <Pta x={0} y={76} s={0.76} k="#F4F4F2" />}<Tx y={166} s={68} cor={INK}>{a}</Tx></g>)}</g>;
/** Os dois combinam na entrada: `n` 0–1. */
export const Cmb: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={-190} y={190} s={1.08} k="#59606E" p={DS.apoio.pele[2]} /><Pes x={190} y={190} s={1.08} k="#6E86B0" p={DS.apoio.pele[4]} /><g opacity={n > 0 ? 1 : 0.35}><rect x={-170} y={-206} width={340} height={104} rx={20} fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx y={-134} s={58} cor={INK}>combinado</Tx><path d="M-76 72 H76 m-32 -32 l32 32 l-32 32 M-76 72 m32 -32 l-32 32 l32 32" fill="none" stroke={n > 0 ? A.hex : "#C9CDD4"} strokeWidth={22} /></g></g>;
/** Renovar não se cobra: `n` 0–1. */
export const Rnv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-196} width={300} height={388} rx={18} fill="#F4F4F2" /><rect x={-300} y={-196} width={300} height={84} rx={18} fill="#6E86B0" /><Tx x={-150} y={-136} s={50} cor={INK}>renovação</Tx>{[0, 1, 2].map((i) => <path key={i} d={`M-256 ${-56 + i * 56} H${i === 2 ? -120 : -44}`} stroke="#C9CDD4" strokeWidth={16} />)}<circle cx={-80} cy={136} r={34} fill="#C9CDD4" /><Luv x={184} y={-10} s={1.12} k={n > 0 ? "#8E9096" : "#C9CDD4"} />{n > 0 ? <path d="M64 -150 L300 130" stroke={DS.cor.alerta.hex} strokeWidth={34} /> : null}</g>;
/** Contrato curto × longo: `p` 0–1. */
export const Prz: React.FC<{ n: number; p: number }> = ({ n, p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["1 ano", "5 anos"].map((a, i) => <g key={a} transform={`translate(0 ${-92 + i * 190})`} opacity={i === 0 || n > 0 ? 1 : 0.35}><Tx x={-226} y={22} s={56} cor="#F4F4F2">{a}</Tx><rect x={-120} y={-52} width={430} height={104} rx={16} fill="none" stroke="#8E9096" strokeWidth={9} strokeDasharray="20 18" /><rect x={-120} y={-52} width={i ? 60 + 370 * p : 86} height={104} rx={16} fill={i ? A.hex : DS.cor.alerta.hex} /></g>)}</g>;
/** Saiu antes, volta alguma parte?: `n` 0–1. */
export const Vlt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lja x={-150} y={190} s={0.86} k="#8E9096" /><Pes x={226} y={190} s={0.98} k="#6E86B0" p={DS.apoio.pele[4]} /><g opacity={n > 0 ? 1 : 0.25}><path d="M-40 -196 Q100 -250 206 -110 m-58 -10 l58 10 l6 -58" fill="none" stroke={A.hex} strokeWidth={22} /><g transform="translate(60 -120)"><circle r={56} fill={A.hex} /><Tx y={20} s={56} cor={INK}>R$</Tx></g></g></g>;
/** Ponto com cliente × fechado: `n` 0–2. */
export const Mov: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4}><Lja x={-176} y={104} s={0.78} k={n > 0 ? A.hex : "#C9CDD4"} g /><Tx x={-176} y={182} s={52} cor={n > 0 ? A.hex : "#F4F4F2"}>tem cliente</Tx></g><g opacity={n > 1 ? 1 : 0.35}><Lja x={176} y={104} s={0.78} k="#8E9096" a={false} /><Tx x={176} y={182} s={52} cor={n > 1 ? DS.cor.alerta.hex : "#F4F4F2"}>fechado</Tx></g></g>;
/** A conta por mês: `n` 0–2. */
export const Cta: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-196} width={270} height={150} rx={22} fill="#F4F4F2" /><Tx x={-165} y={-98} s={70} cor={INK}>50 mil</Tx><g opacity={n > 0 ? 1 : 0.35}><circle cx={0} cy={-154} r={12} fill="#F4F4F2" strokeWidth={5} /><circle cx={0} cy={-86} r={12} fill="#F4F4F2" strokeWidth={5} /><path d="M-20 -120 H20" stroke="#F4F4F2" strokeWidth={16} /><rect x={30} y={-196} width={270} height={150} rx={22} fill="#C9CDD4" /><Tx x={165} y={-98} s={48} cor={INK}>60 meses</Tx></g><g opacity={n > 1 ? 1 : 0.35}><rect x={-300} y={6} width={600} height={186} rx={26} fill={n > 1 ? A.hex : "#C9CDD4"} /><Tx y={112} s={104} cor={INK}>R$ 833</Tx><Tx y={168} s={44} cor={INK}>por mês</Tx></g></g>;
/** Cláusula com o advogado: `n` 0–1. */
export const Clg: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-270} y={-200} width={300} height={396} rx={18} fill="#F4F4F2" />{[0, 1, 2, 3, 4].map((i) => <g key={i}>{i === 2 ? <rect x={-246} y={-28} width={252} height={52} rx={10} fill={n > 0 ? A.hex : "#C9CDD4"} strokeWidth={8} /> : <path d={`M-226 ${-138 + i * 68} H${i % 2 ? -60 : -14}`} stroke="#C9CDD4" strokeWidth={16} />}</g>)}<g transform="translate(190 0)"><Pes x={0} y={190} s={1.06} k="#2F3F66" p={DS.apoio.pele[1]} /><path d="M0 60 L-22 96 L0 176 L22 96 Z" fill="#F4F4F2" strokeWidth={9} /></g>{n > 0 ? <Sel x={20} y={-160} c r={52} /> : null}</g>;
/** Na porta, não lá dentro: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pta x={-178} y={178} s={1.12} k={n > 0 ? A.hex : "#C9CDD4"} /><Luv x={-96} y={-110} s={0.5} k={n > 0 ? "#F4F4F2" : "#C9CDD4"} />{n > 0 ? <Sel x={-290} y={-150} c r={46} /> : null}<g opacity={n > 1 ? 1 : 0.35}><Bal x={176} y={190} s={1.04} k="#2F3F66" /><Luv x={150} y={-130} s={0.5} k="#8E9096" />{n > 1 ? <Sel x={250} y={-140} c={false} r={46} /> : null}</g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_entrar - 1.9;
  const t3 = c.p_pagou - 0.75;
  const t4 = c.v_entrar - 1.25;
  const t5 = c.a_combinar - 1.3;
  const t6 = c.a_deixa - 2.9;
  const t7 = c.a_perguntas - 1.6;
  const t8 = c.a_tempo - 1.3;
  const t9 = c.a_volta - 1.7;
  const t10 = c.a_cliente - 0.9;
  const t11 = c.a_divididos - 1.9;
  const t12 = c.a_advogado - 1.9;
  const t13 = c.d_porta - 1.2;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 pedido", a: 0, b: t2, clima: "tensao", vin: 0.74, push: 0.015, hits: [c.h_dono, c.h_luvas], punch: [{ at: c.h_dono, s: 1.0 }, { at: c.h_luvas, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ped n={t > c.h_luvas - 0.5 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="PEDIU LUVAS" cor="red" size={88} />,
    },
    {
      id: "2 oque", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_entrar, c.t_aluguel], punch: [{ at: c.t_entrar, s: 1.0 }, { at: c.t_aluguel, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dfr n={(t > c.t_entrar - 0.6 ? 1 : 0) + (t > c.t_aluguel - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="O QUE É?" size={96} />,
    },
    {
      id: "3 denovo", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_pagou, c.p_renovar], punch: [{ at: c.p_pagou, s: 1.0 }, { at: c.p_renovar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rpt n={(t > c.p_pagou - 0.2 ? 1 : 0) + (t > c.p_renovar - 1.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="DE NOVO?" cor="red" size={96} />,
    },
    {
      id: "4 entrarficar", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.v_entrar, c.v_ficar], punch: [{ at: c.v_entrar, s: 1.0 }, { at: c.v_ficar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ent n={(t > c.v_entrar - 0.3 ? 1 : 0) + (t > c.v_ficar - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t4, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="SÃO DUAS COISAS" size={72} />,
    },
    {
      id: "5 combinar", a: t5, b: t6, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_combinar], punch: [{ at: c.a_combinar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cmb n={t > c.a_combinar - 0.4 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="NA ENTRADA" cor="green" size={92} />,
    },
    {
      id: "6 lei", a: t6, b: t7, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_deixa], punch: [{ at: c.a_deixa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rnv n={t > c.a_deixa - 0.4 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="NA RENOVAÇÃO" cor="red" size={80} />,
    },
    {
      id: "7 nome", a: t7, b: t8, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.a_perguntas, c.a_nome], punch: [{ at: c.a_perguntas, s: 1.0 }, { at: c.a_nome, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={c.a_perguntas + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={98}>É luvas, ou</Tx><Tx y={80} s={98}>é aluguel?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="1 · O NOME CERTO" size={72} />,
    },
    {
      id: "8 prazo", a: t8, b: t9, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_tempo], punch: [{ at: c.a_tempo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prz n={t > c.a_tempo - 0.4 ? 1 : 0} p={prog(t, c.a_tempo - 0.3, 0.6)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="2 · O PRAZO" size={88} />,
    },
    {
      id: "9 volta", a: t9, b: t10, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.a_volta], punch: [{ at: c.a_volta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Vlt n={t > c.a_volta - 0.4 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="3 · SAIU ANTES?" size={76} />,
    },
    {
      id: "10 cliente", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_cliente], punch: [{ at: c.a_cliente, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mov n={(t > c.a_cliente - 0.3 ? 1 : 0) + (t > c.a_cliente + 0.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="4 · O PONTO" size={88} />,
    },
    {
      id: "11 conta", a: t11, b: t12, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_divididos, c.a_oitocentos], punch: [{ at: c.a_divididos, s: 1.0 }, { at: c.a_oitocentos, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cta n={(t > c.a_divididos - 0.3 ? 1 : 0) + (t > c.a_oitocentos - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="POR MÊS" size={100} />,
    },
    {
      id: "12 advogado", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_advogado], punch: [{ at: c.a_advogado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Clg n={t > c.a_advogado - 0.7 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="ANTES DE ASSINAR" size={68} />,
    },
    {
      id: "13 final", a: t13, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_porta, c.d_dentro], punch: [{ at: c.d_porta, s: 1.0 }, { at: c.d_dentro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_porta - 0.3 ? 1 : 0) + (t > c.d_dentro - 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="SÓ NA PORTA" cor="green" size={88} />,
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
