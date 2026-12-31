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
 * ATIVO-D0415-10 — "O dono quer fiador e depósito" (grade 15/04/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Dois cadeados na porta → ficou sem receber → tudo em dobro → só uma → problema a mais → segunda some → infração → três cartões → fiador → depósito → seguro → qual é o medo → renda → vistoria → uma no contrato → uma tranca.
 * Pessoas inventadas. Fontes na Parte A do roteiro.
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
/** Cadeado (centro em 0, ~120 × 160): `k` cor, `a` aberto. */
const Cad: React.FC<{ x: number; y: number; s?: number; k: string; a?: boolean }> = ({ x, y, s = 1, k, a }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d={a ? "M-36 -6 V-50 Q-36 -86 0 -86 Q36 -86 36 -56" : "M-36 -6 V-50 Q-36 -86 0 -86 Q36 -86 36 -50 V-6"} fill="none" strokeWidth={30} /><path d={a ? "M-36 -6 V-50 Q-36 -86 0 -86 Q36 -86 36 -56" : "M-36 -6 V-50 Q-36 -86 0 -86 Q36 -86 36 -50 V-6"} fill="none" stroke="#C9CDD4" strokeWidth={13} /><rect x={-60} y={-8} width={120} height={92} rx={14} fill={k} /><circle cy={30} r={12} fill={INK} stroke="none" /><path d="M0 34 V56" strokeWidth={11} /></g>;
/** Porta com batente (centro em 0, 220 × 380). */
const Por: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-128} y={-206} width={256} height={400} rx={10} fill="#59606E" /><rect x={-102} y={-180} width={204} height={374} rx={6} fill={k} /><rect x={-66} y={-146} width={132} height={110} rx={8} fill="none" strokeWidth={10} /><rect x={-66} y={56} width={132} height={104} rx={8} fill="none" strokeWidth={10} /><circle cx={72} cy={10} r={12} fill="#F4F4F2" strokeWidth={7} /></g>;
/** Porta com dois cadeados: `n` 0–2. */
export const Dcd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Por x={0} y={0} s={1} k="#6E86B0" />{["fiador", "depósito"].map((a, i) => <g key={a} opacity={n > i ? 1 : 0.35}><g transform={`translate(${i ? 226 : -226} -40)`}><Cad x={0} y={0} s={0.98} k={i ? DS.cor.alerta.hex : A.hex} /><rect x={-104} y={106} width={208} height={70} rx={14} fill="#F4F4F2" strokeWidth={10} /><Tx y={156} s={44} cor={INK}>{a}</Tx></g></g>)}</g>;
/** Mês sem pagamento: `n` 0–3. */
export const Cal3: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Cal x={-150} y={6} s={1.08} d={0} m={-1} k={DS.cor.alerta.hex} /><g transform="translate(180 0)">{[0, 1, 2].map((i) => <g key={i} transform={`translate(0 ${-124 + i * 124})`} opacity={n > i ? 1 : 0.35}><rect x={-120} y={-50} width={240} height={100} rx={18} fill="#F4F4F2" /><Tx x={-26} y={22} s={62} cor={INK}>R$</Tx><Sel x={72} y={0} c={false} r={32} /></g>)}</g></g>;
/** Contrato com tudo em dobro: `n` 0–1. */
export const Dob: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Fol x={-150} y={0} s={1.1} k="#6E86B0" n={2}><Cad x={-52} y={84} s={0.62} k={A.hex} /><Cad x={52} y={84} s={0.62} k={DS.cor.alerta.hex} /></Fol><g opacity={n > 0 ? 1 : 0.35}><circle cx={176} cy={0} r={116} fill={DS.cor.alerta.hex} /><Tx x={176} y={42} s={118} cor="#F4F4F2">×2</Tx></g></g>;
/** A lei aceita uma: `n` 0–2. */
export const Uma: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-140} width={270} height={300} rx={22} fill={n > 0 ? "#F4F4F2" : "#C9CDD4"} /><Cad x={-165} y={24} s={1.3} k={A.hex} />{n > 1 ? <Sel x={-48} y={-124} c r={46} /> : null}<g opacity={n > 1 ? 0.5 : 1}><rect x={30} y={-140} width={270} height={300} rx={22} fill="#C9CDD4" /><Cad x={165} y={24} s={1.3} k="#8E9096" /></g>{n > 1 ? <Sel x={282} y={-124} c={false} r={46} /> : null}</g>;
/** O segundo cadeado vira problema: `n` 0–2. */
export const Prb: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Por x={-150} y={0} s={0.98} k="#6E86B0" /><Cad x={-150} y={10} s={0.8} k={A.hex} /><g transform={`translate(170 ${n > 1 ? 70 : 0}) rotate(${n > 1 ? 24 : 0})`}><Cad x={0} y={0} s={1.44} k={DS.cor.alerta.hex} a={n > 1} /></g>{n > 1 ? <path d="M70 -150 l24 44 M170 -180 v50 M272 -150 l-26 44" stroke={DS.cor.alerta.hex} strokeWidth={19} /> : null}</g>;
/** A segunda pode não valer: `n` 0–1. */
export const Som: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1].map((i) => <g key={i} opacity={i && n > 0 ? 0.35 : 1}><Fol x={-160 + i * 320} y={0} s={1.06} k={i ? "#8E9096" : A.hex} n={3}><Cad x={0} y={96} s={0.6} k={i ? "#8E9096" : A.hex} /></Fol></g>)}{n > 0 ? <g><circle cx={160} cy={-20} r={88} fill="#F4F4F2" /><Tx x={160} y={30} s={140} cor={DS.cor.alerta.hex}>?</Tx></g> : null}</g>;
/** Está na lei: `n` 0–1. */
export const Lei: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-290 -150 Q-150 -190 0 -130 Q150 -190 290 -150 V150 Q150 110 0 170 Q-150 110 -290 150 Z" fill="#F4F4F2" /><path d="M0 -130 V170" strokeWidth={12} /><Tx x={-146} y={16} s={98} cor={INK}>lei</Tx><path d="M60 -80 L230 -104 M60 -26 L230 -50" stroke="#C9CDD4" strokeWidth={17} /><g opacity={n > 0 ? 1 : 0.35}><path d="M146 -20 L226 118 H66 Z" fill={DS.cor.alerta.hex} /><path d="M146 26 V72 M146 96 V98" stroke="#F4F4F2" strokeWidth={17} /></g></g>;
/** Três opções: `n` 0–3. */
export const Tro: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["fiador", "depósito", "seguro"].map((a, i) => <g key={a} transform={`translate(${-214 + i * 214} 0)`} opacity={n > i ? 1 : 0.35}><rect x={-100} y={-180} width={200} height={360} rx={20} fill={n > i ? "#F4F4F2" : "#C9CDD4"} />{i === 0 ? <Pes x={0} y={74} s={0.9} k={A.hex} p={DS.apoio.pele[2]} /> : i === 1 ? <g>{[0, 1, 2].map((j) => <rect key={j} x={-62} y={20 - j * 56} width={124} height={46} rx={22} fill={A.hex} strokeWidth={10} />)}</g> : <path d="M0 -140 L70 -112 V-30 Q70 40 0 74 Q-70 40 -70 -30 V-112 Z M-30 -34 l22 24 l42 -52" fill={A.hex} />}<Tx y={144} s={37} cor={INK}>{a}</Tx></g>)}</g>;
/** Fiador: alguém precisa aceitar: `n` 0–1. */
export const Fia: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={-190} y={190} s={1.2} k="#6E86B0" p={DS.apoio.pele[3]} /><path d="M-70 60 H70" strokeWidth={36} /><path d="M-70 60 H70" stroke={n > 0 ? A.hex : "#8E9096"} strokeWidth={17} strokeDasharray={n > 0 ? "0" : "26 30"} /><Pes x={190} y={190} s={1.2} k={n > 0 ? A.hex : "#8E9096"} p={DS.apoio.pele[1]} />{n > 0 ? <Sel x={0} y={-76} c r={56} /> : <Tx x={0} y={-34} s={130} cor="#F4F4F2">?</Tx>}</g>;
/** Depósito: até três aluguéis na poupança: `n` 0–3. */
export const Dep: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-150 30)"><path d="M-140 10 Q-146 -96 0 -98 Q134 -96 136 10 Q130 92 40 104 H-60 Q-128 96 -140 10 Z M-80 96 V146 M64 96 V146" fill="#C98C94" /><path d="M136 -10 h36 v50 h-40 Z" fill="#C98C94" /><circle cx={78} cy={-22} r={11} fill={INK} stroke="none" /><path d="M-36 -70 H36" strokeWidth={17} /></g>{[0, 1, 2].map((i) => <g key={i} transform={`translate(190 ${120 - i * 116})`} opacity={n > i ? 1 : 0.3}><rect x={-112} y={-48} width={224} height={96} rx={18} fill={n > i ? A.hex : "#C9CDD4"} /><Tx y={20} s={50} cor={INK}>{`${i + 1}º mês`}</Tx></g>)}</g>;
/** Seguro: a empresa analisa: `n` 0–2. */
export const Sgr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-170 -180 L-40 -130 V0 Q-40 130 -170 190 Q-300 130 -300 0 V-130 Z" fill={n > 0 ? A.hex : "#8E9096"} /><path d="M-232 0 l44 50 l84 -104" fill="none" stroke="#F4F4F2" strokeWidth={24} /><g opacity={n > 1 ? 1 : 0.35}><Fol x={146} y={0} s={1.0} k="#6E86B0" n={3} /><circle cx={220} cy={70} r={66} fill="#DDE6F0" /><path d="M266 118 L312 166" strokeWidth={28} /></g></g>;
/** Renda e histórico: `n` 0–2. */
export const Ren: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.35}><rect x={-300} y={-180} width={280} height={360} rx={20} fill="#F4F4F2" />{[0, 1, 2].map((i) => <rect key={i} x={-256 + i * 70} y={70 - 60 * (i + 1)} width={52} height={60 * (i + 1)} fill={A.hex} strokeWidth={9} />)}<Tx x={-160} y={140} s={56} cor={INK}>renda</Tx></g><g opacity={n > 1 ? 1 : 0.35}><rect x={20} y={-180} width={280} height={360} rx={20} fill="#F4F4F2" />{[0, 1, 2].map((i) => <g key={i}><path d={`M66 ${-116 + i * 76} H176`} stroke="#C9CDD4" strokeWidth={17} /><Sel x={238} y={-116 + i * 76} c r={27} /></g>)}<Tx x={160} y={148} s={52} cor={INK}>em dia</Tx></g></g>;
/** Vistoria com foto: `n` 0–1. */
export const Vis: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-180} width={330} height={360} rx={12} fill="#DADDE2" /><path d="M-300 110 H30" strokeWidth={11} /><path d="M-190 -120 l44 62 l-34 44 l46 74" fill="none" stroke={DS.cor.alerta.hex} strokeWidth={16} /><g transform="translate(176 20)"><path d="M-126 -70 H-60 L-36 -108 H36 L60 -70 H126 V96 H-126 Z" fill="#59606E" /><circle cy={10} r={58} fill="#DDE6F0" /><circle cy={10} r={24} fill={INK} stroke="none" /></g>{n > 0 ? <path d="M104 -150 l-26 -36 M176 -164 v-34 M248 -150 l26 -36" stroke={A.hex} strokeWidth={17} /> : null}</g>;
/** Uma só no contrato: `n` 0–2. */
export const Esc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Fol x={0} y={0} s={1.24} k={A.hex} n={2}><Cad x={-46} y={74} s={0.66} k={n > 0 ? A.hex : "#C9CDD4"} />{n > 1 ? <path d="M16 110 q20 -46 38 -6 t34 0" fill="none" strokeWidth={12} /> : null}</Fol>{n > 1 ? <Sel x={196} y={-150} c r={52} /> : null}</g>;
/** Uma tranca só: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Fol x={-190} y={0} s={1.0} k={n > 0 ? A.hex : "#8E9096"} n={0}>{[0, 1, 2].map((i) => <g key={i}><Sel x={-62} y={-60 + i * 74} c r={24} /><path d={`M-16 ${-60 + i * 74} H76`} stroke="#C9CDD4" strokeWidth={15} /></g>)}</Fol><Por x={176} y={0} s={0.98} k="#6E86B0" /><Cad x={176} y={10} s={0.9} k={n > 1 ? A.hex : "#8E9096"} /></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_receber - 1.1;
  const t3 = c.t_dobro - 0.9;
  const t4 = c.p_lei - 0.8;
  const t5 = c.v_seguro - 2.0;
  const t6 = c.a_segunda - 0.3;
  const t7 = c.a_infracao - 1.0;
  const t8 = c.a_compare - 1.3;
  const t9 = c.a_fiador + 1.2;
  const t10 = c.a_deposito - 0.45;
  const t11 = c.a_seguro - 0.45;
  const t12 = c.a_medo - 2.6;
  const t13 = c.a_atraso - 0.35;
  const t14 = c.a_estrago - 0.5;
  const t15 = c.a_escolham - 0.35;
  const t16 = c.d_confere - 0.35;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 dois", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_fiador, c.h_deposito], punch: [{ at: c.h_fiador, s: 1.0 }, { at: c.h_deposito, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dcd n={(t > c.h_fiador - 0.7 ? 1 : 0) + (t > c.h_deposito - 0.7 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="O DONO QUER OS DOIS" size={68} />,
    },
    {
      id: "2 calote", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_receber], punch: [{ at: c.t_receber, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cal3 n={Math.floor(3.99 * prog(t, c.t_receber - 0.9, 1.2, ease.linear))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="JÁ FICOU SEM" cor="red" size={84} />,
    },
    {
      id: "3 dobro", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_dobro], punch: [{ at: c.t_dobro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dob n={t > c.t_dobro - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="TUDO EM DOBRO" cor="red" size={84} />,
    },
    {
      id: "4 uma", a: t4, b: t5, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.p_lei, c.p_uma], punch: [{ at: c.p_lei, s: 1.0 }, { at: c.p_uma, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Uma n={(t > c.p_lei - 0.3 ? 1 : 0) + (t > c.p_uma - 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="A LEI ACEITA UMA" cor="green" size={76} />,
    },
    {
      id: "5 problema", a: t5, b: t6, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.v_seguro, c.v_problema], punch: [{ at: c.v_seguro, s: 1.0 }, { at: c.v_problema, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prb n={1 + (t > c.v_problema - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="UM PROBLEMA A MAIS" cor="red" size={68} />,
    },
    {
      id: "6 segunda", a: t6, b: t7, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_segunda + 0.4], punch: [{ at: c.a_segunda + 0.4, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Som n={t > c.a_segunda + 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="A SEGUNDA VALE?" cor="red" size={78} />,
    },
    {
      id: "7 lei", a: t7, b: t8, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.a_infracao], punch: [{ at: c.a_infracao, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lei n={t > c.a_infracao - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="É INFRAÇÃO" cor="red" size={96} />,
    },
    {
      id: "8 tres", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_compare, c.a_fiador + 0.6], punch: [{ at: c.a_compare, s: 1.0 }, { at: c.a_fiador + 0.6, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tro n={Math.floor(3.99 * prog(t, c.a_compare - 0.9, 1.1, ease.linear))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t8, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="COMPARE AS TRÊS" size={78} />,
    },
    {
      id: "9 fiador", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [t9 + 1.2], punch: [{ at: t9 + 1.2, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fia n={t > t9 + 1.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="ALGUÉM ACEITA?" size={84} />,
    },
    {
      id: "10 deposito", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_deposito, c.a_deposito + 1.3], punch: [{ at: c.a_deposito, s: 1.0 }, { at: c.a_deposito + 1.3, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dep n={Math.floor(3.99 * prog(t, c.a_deposito + 0.1, 1.3, ease.linear))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="ATÉ TRÊS ALUGUÉIS" size={74} />,
    },
    {
      id: "11 seguro", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_seguro, c.a_seguro + 1.7], punch: [{ at: c.a_seguro, s: 1.0 }, { at: c.a_seguro + 1.7, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sgr n={(t > c.a_seguro - 0.2 ? 1 : 0) + (t > c.a_seguro + 1.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="A EMPRESA ANALISA" size={72} />,
    },
    {
      id: "12 medo", a: t12, b: t13, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_medo], punch: [{ at: c.a_medo, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t12 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={96}>Qual é o</Tx><Tx y={80} s={96}>seu medo?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="A PERGUNTA CERTA" cor="green" size={76} />,
    },
    {
      id: "13 atraso", a: t13, b: t14, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_atraso, c.a_atraso + 1.6], punch: [{ at: c.a_atraso, s: 1.0 }, { at: c.a_atraso + 1.6, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ren n={(t > c.a_atraso + 0.2 ? 1 : 0) + (t > c.a_atraso + 1.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="MEDO DE ATRASO?" cor="green" size={78} />,
    },
    {
      id: "14 estrago", a: t14, b: t15, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_estrago], punch: [{ at: c.a_estrago, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Vis n={t > c.a_estrago + 0.5 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="MEDO DE ESTRAGO?" cor="green" size={74} />,
    },
    {
      id: "15 escolham", a: t15, b: t16, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_escolham, c.a_escolham + 1.4], punch: [{ at: c.a_escolham, s: 1.0 }, { at: c.a_escolham + 1.4, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Esc n={(t > c.a_escolham - 0.1 ? 1 : 0) + (t > c.a_escolham + 1.1 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="SÓ UMA NO CONTRATO" cor="green" size={68} />,
    },
    {
      id: "16 final", a: t16, b: tFim, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_confere, c.d_trancas], punch: [{ at: c.d_confere, s: 1.0 }, { at: c.d_trancas, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_confere - 0.3 ? 1 : 0) + (t > c.d_trancas - 0.8 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="CONFERIR ANTES" cor="green" size={84} />,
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
