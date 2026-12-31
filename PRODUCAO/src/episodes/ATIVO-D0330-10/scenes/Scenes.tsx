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
 * ATIVO-D0330-10 — "A mãe que não lembra mais" (grade 30/03/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Casa com placa e mãe → filho cuida de tudo → contrato sem assinatura → filho não vende → contrato rasgado → casa protegida → juiz escolhe curador → duas ordens → avaliação e motivo → pergunta com carinho → procuração antiga → porta fechada até a ordem → cuidar × autorizar.
 * Família inventada, documentos ilustrativos. Fontes na Parte A do roteiro.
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
/** Casa (base em 0, ~260 × 260): `k` parede. */
const Lar: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-104} y={-140} width={208} height={140} fill={k} /><path d="M-136 -134 L0 -244 L136 -134 Z" fill="#59606E" /><rect x={-24} y={-84} width={56} height={84} fill="#8E9096" strokeWidth={10} /><rect x={-82} y={-104} width={42} height={42} fill="#C9CDD4" strokeWidth={9} /></g>;
/** Busto da mãe, cabelo branco em coque (base em 0, ~170 × 230): `k` roupa. */
const Mae: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle cx={0} cy={-212} r={32} fill="#F4F4F2" strokeWidth={10} /><path d="M-86 0 Q-86 -84 0 -84 Q86 -84 86 0 Z" fill={k} /><circle cy={-134} r={56} fill={DS.apoio.pele[4]} /><path d="M-60 -124 Q-68 -202 0 -202 Q68 -202 60 -124 Q44 -166 0 -166 Q-44 -166 -60 -124 Z" fill="#F4F4F2" strokeWidth={10} /><path d="M-20 -130 v4 M20 -130 v4" strokeWidth={13} /><path d="M-15 -104 Q0 -94 15 -104" fill="none" strokeWidth={9} /></g>;
/** Martelo do juiz (centro em 0). */
const Mrt: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-150} y={132} width={236} height={54} rx={16} fill="#59606E" /><g transform="rotate(-24)"><path d="M-15 0 H15 V146 H-15 Z" fill="#C9CDD4" /><rect x={-100} y={-100} width={200} height={106} rx={20} fill={k} /><path d="M-56 -100 V6 M56 -100 V6" strokeWidth={10} /></g></g>;
/** Casa com placa de venda e a mãe em dúvida: `n` 0–2. */
export const Mem: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={-190} y={190} s={1.12} k="#F4F4F2" /><g opacity={n > 0 ? 1 : 0.35}><path d="M-44 190 V20" strokeWidth={20} /><rect x={-126} y={-64} width={176} height={94} rx={14} fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx x={-38} y={1} s={50} cor={INK}>vende</Tx></g><g opacity={n > 1 ? 1 : 0.42}><Mae x={200} y={190} s={1.22} k={n > 1 ? "#C9CDD4" : "#8E9096"} /><Tx x={312} y={-60} s={110} cor={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"}>?</Tx></g></g>;
/** O que o filho faz por ela: `n` 0–3. */
export const Cui: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["conta", "médico", "remédio"].map((a, i) => <g key={a} transform={`translate(${-228 + i * 228} 0)`} opacity={n > i ? 1 : 0.35}><circle cy={-50} r={100} fill={n > i ? "#F4F4F2" : "#C9CDD4"} />{i === 0 ? <><rect x={-46} y={-106} width={92} height={112} rx={8} fill="#C9CDD4" strokeWidth={10} /><path d="M-26 -78 H26 M-26 -50 H26 M-26 -22 H8" strokeWidth={10} /></> : i === 1 ? <path d="M-20 -110 H20 V-70 H60 V-30 H20 V10 H-20 V-30 H-60 V-70 H-20 Z" fill={n > 1 ? A.hex : "#8E9096"} strokeWidth={10} /> : <g transform="translate(0 -50) rotate(-36)"><rect x={-66} y={-30} width={132} height={60} rx={30} fill="#F4F4F2" strokeWidth={10} /><path d="M0 -30 H36 A30 30 0 0 1 36 30 H0 Z" fill={n > 2 ? A.hex : "#8E9096"} strokeWidth={10} /></g>}<Tx y={134} s={56} cor={n > i ? "#F4F4F2" : "#C9CDD4"}>{a}</Tx></g>)}</g>;
/** Contrato esperando a assinatura: `n` 0–1. */
export const Asn: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-250} y={-200} width={420} height={396} rx={20} fill="#F4F4F2" /><path d="M-206 -140 H126 M-206 -88 H126 M-206 -36 H40" stroke="#C9CDD4" strokeWidth={16} /><path d="M-206 128 H126" strokeWidth={11} /><Tx x={-40} y={106} s={112} cor={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"}>?</Tx><g transform={`translate(${250 - 60 * n} ${-60 + 90 * n}) rotate(32)`}><path d="M-22 -150 H22 V60 L0 108 L-22 60 Z" fill="#8E9096" /><path d="M-22 -96 H22" strokeWidth={10} /></g></g>;
/** Filho não vende: `n` 0–1. */
export const Pod: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-336} y={-88} width={282} height={176} rx={24} fill="#F4F4F2" /><Tx x={-195} y={26} s={84} cor={INK}>filho</Tx><path d="M-30 0 H40 m-30 -32 l32 32 l-32 32" fill="none" stroke="#C9CDD4" strokeWidth={18} /><g opacity={n > 0 ? 1 : 0.4}><rect x={66} y={-88} width={270} height={176} rx={24} fill="#59606E" /><Tx x={201} y={24} s={72} cor="#F4F4F2">vende</Tx>{n > 0 ? <><path d="M52 104 L350 -104" strokeWidth={36} /><path d="M52 104 L350 -104" stroke={DS.cor.alerta.hex} strokeWidth={16} /></> : null}</g></g>;
/** Contrato que se parte: `n` 0–1. */
export const Rsg: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform={`translate(${-30 * n} 0) rotate(${-5 * n})`}><path d="M-250 -196 H6 L-22 -118 L30 -36 L-18 44 L24 118 L-6 196 H-250 Z" fill="#F4F4F2" /><path d="M-206 -130 H-50 M-206 -76 H-30 M-206 -22 H-40" stroke="#C9CDD4" strokeWidth={16} /><path d="M-206 118 q24 -56 48 -10 t48 -8 t44 4" fill="none" stroke={n > 0.5 ? DS.cor.alerta.hex : INK} strokeWidth={13} /></g><g transform={`translate(${30 * n} 0) rotate(${5 * n})`}><path d="M6 -196 H250 V196 H-6 L24 118 L-18 44 L30 -36 L-22 -118 Z" fill="#F4F4F2" /><path d="M56 -130 H206 M66 -76 H206 M66 -22 H150" stroke="#C9CDD4" strokeWidth={16} /></g></g>;
/** Casa dela com um escudo: `n` 0–2. */
export const Esc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.45}><Lar x={-180} y={186} s={1.3} k={n > 0 ? A.hex : "#C9CDD4"} /></g><g opacity={n > 1 ? 1 : 0.35}><path d="M170 -204 L326 -148 V-10 Q318 128 170 196 Q22 128 14 -10 V-148 Z" fill={n > 1 ? "#F4F4F2" : "#8E9096"} /><Mae x={170} y={112} s={0.98} k={n > 1 ? A.hex : "#59606E"} /></g></g>;
/** Juiz escolhe quem cuida dos bens: `n` 0–2. */
export const Cur: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4}><Mrt x={-206} y={0} k={n > 0 ? A.hex : "#8E9096"} /></g><g opacity={n > 1 ? 1 : 0.35}><path d="M100 -200 L172 -120 L244 -200" fill="none" stroke={INK} strokeWidth={34} /><path d="M100 -200 L172 -120 L244 -200" fill="none" stroke={n > 1 ? A.hex : "#C9CDD4"} strokeWidth={15} /><rect x={8} y={-126} width={328} height={314} rx={24} fill="#F4F4F2" /><circle cx={172} cy={-44} r={38} fill={DS.apoio.pele[4]} strokeWidth={10} /><path d="M104 76 Q104 10 172 10 Q240 10 240 76 Z" fill="#59606E" strokeWidth={10} /><Tx x={172} y={152} s={66} cor={INK}>curador</Tx></g></g>;
/** Duas ordens do juiz: `n` 0–2. */
export const Ord: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["cuidar", "vender"].map((a, i) => <g key={a} transform={`translate(${-174 + i * 348} 0)`} opacity={n > i ? 1 : 0.35}><rect x={-160} y={-196} width={320} height={384} rx={20} fill="#F4F4F2" /><circle cy={-104} r={58} fill={n > i ? A.hex : "#C9CDD4"} /><Tx y={-78} s={74} cor={INK}>{String(i + 1)}</Tx><path d="M-110 -6 H110 M-110 42 H60" stroke="#C9CDD4" strokeWidth={15} /><Tx y={146} s={70} cor={INK}>{a}</Tx></g>)}</g>;
/** Avaliação e motivo bom para ela: `n` 0–2. */
export const Mot: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4}><Lar x={-186} y={100} s={1.04} k="#F4F4F2" /><rect x={-306} y={110} width={240} height={86} rx={18} fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx x={-186} y={174} s={62} cor={INK}>R$ ?</Tx></g><g opacity={n > 1 ? 1 : 0.35}><path d="M30 186 V126 H102 V66 H174 V6 H246 V-54 H330 V186 Z" fill={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} /><Mae x={96} y={52} s={0.8} k={n > 1 ? "#F4F4F2" : "#8E9096"} /></g></g>;
/** Procuração antiga: `n` 0–1. */
export const Prc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-310} y={-196} width={470} height={388} rx={20} fill="#F4F4F2" /><Tx x={-75} y={-110} s={66} cor={INK}>procuração</Tx><path d="M-262 -56 H112 M-262 -6 H112 M-262 44 H20" stroke="#C9CDD4" strokeWidth={16} /><path d="M-262 138 q26 -58 52 -10 t52 -8 t50 4" fill="none" strokeWidth={12} /><g transform="translate(206 72)"><circle r={118} fill={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} /><path d={`M0 0 V-72 M0 0 L${50 - 90 * n} ${28 - 40 * n}`} strokeWidth={18} /><circle r={10} fill={INK} strokeWidth={0} /></g></g>;
/** Porta fechada até sair a ordem: `n` 0–1. */
export const Prt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-204} width={270} height={400} fill="#8E9096" /><rect x={-262} y={-168} width={194} height={364} fill="#59606E" strokeWidth={11} /><circle cx={-96} cy={24} r={15} fill="#F4F4F2" strokeWidth={9} /><g opacity={n > 0 ? 1 : 0.4}><rect x={14} y={-150} width={322} height={300} rx={22} fill="#F4F4F2" /><Tx x={175} y={-66} s={64} cor={INK}>só depois</Tx><Tx x={175} y={6} s={64} cor={INK}>da ordem</Tx><circle cx={175} cy={84} r={46} fill={n > 0 ? A.hex : "#C9CDD4"} strokeWidth={11} /><path d="M154 84 l16 17 l30 -37" fill="none" strokeWidth={15} /></g></g>;
/** Quem cuida e quem autoriza: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["cuida", "autoriza"].map((a, i) => <g key={a} transform={`translate(${-174 + i * 348} 0)`} opacity={n > i ? 1 : 0.35}><rect x={-160} y={-196} width={320} height={384} rx={20} fill={i ? "#59606E" : "#F4F4F2"} />{i ? <Mrt x={18} y={-74} s={0.8} k={n > 1 ? A.hex : "#8E9096"} /> : <Mae x={0} y={76} s={1.08} k={n > 0 ? A.hex : "#8E9096"} />}<rect x={-140} y={94} width={280} height={78} rx={16} fill={n > i ? A.hex : "#C9CDD4"} /><Tx y={152} s={56} cor={INK}>{a}</Tx></g>)}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_conta - 0.55;
  const t3 = c.t_assina - 1.5;
  const t4 = c.p_poder - 2.2;
  const t5 = c.p_derrubar - 2.6;
  const t6 = c.v_dela - 0.7;
  const t7 = c.a_curatela - 3.0;
  const t8 = c.a_curador - 0.7;
  const t9 = c.a_avaliado - 0.95;
  const t10 = c.a_carinho - 1.5;
  const t11 = c.a_procuracao - 0.45;
  const t12 = c.a_comprador - 0.8;
  const t13 = c.d_cuida - 0.55;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 mae", a: 0, b: t2, clima: "conflito", vin: 0.74, push: 0.015, hits: [c.h_filho, c.h_lembra], punch: [{ at: c.h_filho, s: 1.0 }, { at: c.h_lembra, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mem n={(t > 0.15 ? 1 : 0) + (t > c.h_lembra - 1.0 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.B} seed={6} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="A CASA DA MÃE" size={80} />,
    },
    {
      id: "2 cuida", a: t2, b: t3, clima: "memoria", vin: 0.8, push: 0.015, hits: [c.t_conta], punch: [{ at: c.t_conta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cui n={(t > c.t_conta - 0.2 ? 1 : 0) + (t > c.t_conta + 0.55 ? 1 : 0) + (t > c.t_conta + 1.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.B} seed={6} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="ELE CUIDA DELA" cor="green" size={78} />,
    },
    {
      id: "3 assina", a: t3, b: t4, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.t_assina], punch: [{ at: c.t_assina, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Asn n={prog(t, c.t_assina - 0.3, 0.4)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.B} seed={6} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="ELE ASSINA?" size={86} />,
    },
    {
      id: "4 poder", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_poder], punch: [{ at: c.p_poder, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pod n={t > c.p_poder - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.B} seed={6} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="NÃO DÁ ESSE PODER" cor="red" size={66} />,
    },
    {
      id: "5 rasga", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_derrubar], punch: [{ at: c.p_derrubar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rsg n={prog(t, c.p_derrubar - 0.2, 0.35, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.B} seed={6} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="A VENDA PODE CAIR" cor="red" size={66} />,
    },
    {
      id: "6 dela", a: t6, b: t7, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.v_dela, c.v_protege], punch: [{ at: c.v_dela, s: 1.0 }, { at: c.v_protege, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Esc n={(t > c.v_dela - 0.3 ? 1 : 0) + (t > c.v_protege - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="A CASA É DELA" cor="green" size={84} />,
    },
    {
      id: "7 curador", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_curatela, c.a_juiz], punch: [{ at: c.a_curatela, s: 1.0 }, { at: c.a_juiz, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cur n={(t > c.a_curatela - 0.9 ? 1 : 0) + (t > c.a_juiz + 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="O CAMINHO CERTO" size={72} />,
    },
    {
      id: "8 ordens", a: t8, b: t9, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_curador, c.a_ordem], punch: [{ at: c.a_curador, s: 1.0 }, { at: c.a_ordem, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ord n={(t > c.a_curador - 0.2 ? 1 : 0) + (t > c.a_ordem - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="SÃO DUAS ORDENS" size={72} />,
    },
    {
      id: "9 motivo", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_avaliado, c.a_escada], punch: [{ at: c.a_avaliado, s: 1.0 }, { at: c.a_escada, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mot n={(t > c.a_avaliado - 0.3 ? 1 : 0) + (t > c.a_escada - 1.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="UM MOTIVO BOM" size={80} />,
    },
    {
      id: "10 carinho", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_carinho], punch: [{ at: c.a_carinho, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t10 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={78}>Sua mãe participa</Tx><Tx y={80} s={78}>da decisão?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t10, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="PERGUNTE ASSIM" cor="green" size={74} />,
    },
    {
      id: "11 procuracao", a: t11, b: t12, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_procuracao], punch: [{ at: c.a_procuracao, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prc n={prog(t, c.a_procuracao, 0.7, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="AINDA VALE?" cor="red" size={88} />,
    },
    {
      id: "12 porta", a: t12, b: t13, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_comprador], punch: [{ at: c.a_comprador, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prt n={t > c.a_comprador - 0.1 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="E O COMPRADOR?" size={78} />,
    },
    {
      id: "13 final", a: t13, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_cuida, c.d_autoriza], punch: [{ at: c.d_cuida, s: 1.0 }, { at: c.d_autoriza, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_cuida - 0.3 ? 1 : 0) + (t > c.d_autoriza - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.B} seed={6} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="CADA UM NO SEU" cor="green" size={78} />,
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
