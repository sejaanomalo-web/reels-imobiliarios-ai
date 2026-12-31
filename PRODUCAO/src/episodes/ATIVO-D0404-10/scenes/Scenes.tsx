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
 * ATIVO-D0404-10 — "O dono dentro do apartamento" (grade 04/04/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Porta aberta e o dono na sala → cópia da chave → só uma olhadinha → quem entregou → imóvel dele, casa dela → dia e hora → quem guarda a cópia → pedido passa pelo corretor → três horários e um sim → ir junto e fotografar só o conserto → cano estourado → ninguém sozinho → chave e porta.
 * Dono e inquilina inventados, desenhos ilustrativos. Fontes na Parte A do roteiro.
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
/** Chave (centro em 0, ~260 × 100): `k` cor. */
const Chv: React.FC<{ x: number; y: number; s?: number; r?: number; k: string }> = ({ x, y, s = 1, r = 0, k }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-30 -14 H130 V14 H112 V44 H88 V14 H66 V36 H42 V14 H-30 Z" fill={k} /><circle cx={-76} r={56} fill={k} /><circle cx={-84} r={19} fill="#F4F4F2" strokeWidth={11} /></g>;
/** Porta (base em 0, 190 × 330): `a` abertura 0–1. */
const Prt: React.FC<{ x: number; y: number; s?: number; k: string; a?: number }> = ({ x, y, s = 1, k, a = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-108} y={-346} width={216} height={346} fill="#59606E" /><path d={`M-88 0 V-326 L${88 - 70 * a} ${-326 + 34 * a} V${30 * a} Z`} fill={k} /><circle cx={56 - 60 * a} cy={-150 + 18 * a} r={13} fill="#F4F4F2" strokeWidth={9} /></g>;
/** Sala com a porta aberta e o dono dentro: `n` 0–2. */
export const Dnt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-340} y={-206} width={680} height={404} rx={18} fill="#59606E" /><path d="M-340 150 H340" /><Prt x={-214} y={190} k={n > 0 ? A.hex : "#C9CDD4"} a={n > 0 ? 1 : 0} /><g opacity={n > 1 ? 1 : 0.3}><circle cx={56} cy={-88} r={54} fill={n > 1 ? DS.apoio.pele[1] : "#2C3444"} /><path d="M-36 150 Q-36 -14 56 -14 Q148 -14 148 150 Z" fill={n > 1 ? DS.cor.alerta.hex : "#2C3444"} /></g><path d="M176 150 V60 Q176 30 206 30 H300 Q326 30 326 60 V150 Z" fill="#8E9096" /></g>;
/** Chave e cópia: `n` 0–1. */
export const Cpa: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Chv x={-20} y={-104} s={1.36} k="#C9CDD4" /><g opacity={n > 0 ? 1 : 0.3}><Chv x={-20} y={84} s={1.36} k={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} /></g><Tx x={248} y={-84} s={58} cor="#F4F4F2">dela</Tx><Tx x={262} y={104} s={58} cor="#F4F4F2">cópia</Tx></g>;
/** Contrato e a chave entregue: `n` 0–2. */
export const Ent: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-180 0)"><rect x={-150} y={-200} width={300} height={390} rx={20} fill={n > 0 ? "#F4F4F2" : "#C9CDD4"} /><Tx y={-126} s={54} cor={INK}>contrato</Tx><path d="M-104 -60 H104 M-104 -8 H104 M-104 44 H30" stroke="#C9CDD4" strokeWidth={17} /><path d="M-96 132 q28 -56 50 -4 t44 -6 t52 -12" fill="none" strokeWidth={12} /></g><path d="M10 0 H76 m-28 -30 l30 30 l-30 30" fill="none" stroke="#F4F4F2" strokeWidth={17} /><g opacity={n > 1 ? 1 : 0.35}><Chv x={226} y={-60} s={0.86} k={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx x={226} y={120} s={92} cor="#F4F4F2">você</Tx></g></g>;
/** Imóvel dele × casa dela: `n` 0–2. */
export const Dlh: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["imóvel", "casa"].map((a, i) => <g key={a} transform={`translate(${-174 + i * 348} 0)`} opacity={n > i ? 1 : 0.35}><rect x={-160} y={-196} width={320} height={384} rx={20} fill={n > i ? (i ? A.hex : "#F4F4F2") : "#C9CDD4"} /><path d="M-86 14 V-70 L0 -146 L86 -70 V14 Z" fill={i ? "#F4F4F2" : "#8E9096"} />{i ? <path d="M0 -4 C-46 -34 -36 -70 -14 -66 C-4 -65 0 -54 0 -50 C0 -54 4 -65 14 -66 C36 -70 46 -34 0 -4 Z" fill={DS.cor.alerta.hex} strokeWidth={9} /> : <rect x={-24} y={-46} width={48} height={60} fill="#59606E" strokeWidth={10} />}<Tx y={92} s={64} cor={INK}>{a}</Tx><Tx y={160} s={64} cor={INK}>{i ? "dela" : "dele"}</Tx></g>)}</g>;
/** Dia e hora combinados: `n` 0–1. */
export const Dhr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-172 0)"><rect x={-150} y={-150} width={300} height={320} rx={24} fill="#F4F4F2" /><rect x={-150} y={-150} width={300} height={82} rx={24} fill={n > 0 ? A.hex : "#C9CDD4"} /><path d="M-76 -186 V-118 M76 -186 V-118" strokeWidth={17} /><Tx y={66} s={150} cor={INK}>12</Tx><Tx y={138} s={56} cor={INK}>abril</Tx></g><g transform="translate(180 8)"><circle r={158} fill={n > 0 ? A.hex : "#C9CDD4"} /><circle r={122} fill="#F4F4F2" strokeWidth={11} /><path d="M0 -84 V0 L58 34" fill="none" strokeWidth={21} /></g></g>;
/** Quem fica com a cópia: `n` 0–2. */
export const Qfc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(0 -122)"><Chv x={6} y={0} s={1.02} k={n > 0 ? A.hex : "#C9CDD4"} /></g><g transform="translate(0 74)" opacity={n > 0 ? 1 : 0.4}><rect x={-334} y={-112} width={668} height={226} rx={22} fill="#F4F4F2" /><Tx y={-34} s={52} cor={INK}>cópia fica com:</Tx><path d="M-262 74 H262" stroke="#C9CDD4" strokeWidth={14} />{n > 1 ? <Tx y={58} s={74} cor={INK}>imobiliária</Tx> : null}</g></g>;
/** O pedido passa por você: `p` 0–1. */
export const Pas: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-228 40 H228" stroke="#F4F4F2" strokeWidth={17} strokeDasharray="30 26" />{["dono", "você", "inquilina"].map((a, i) => <g key={a} transform={`translate(${-228 + i * 228} 0)`}><circle cy={-84} r={48} fill={DS.apoio.pele[[1, 2, 4][i]]} /><path d="M-78 92 Q-78 -20 0 -20 Q78 -20 78 92 Z" fill={["#59606E", A.hex, "#6E86B0"][i]} /><Tx y={166} s={52} cor="#F4F4F2">{a}</Tx></g>)}<g transform={`translate(${-228 + 456 * p} -182)`}><rect x={-62} y={-36} width={124} height={74} rx={12} fill="#F4F4F2" strokeWidth={11} /><path d="M-56 -28 L0 12 L56 -28" fill="none" strokeWidth={10} /></g></g>;
/** Três horários e um sim: `n` 0–2. */
export const Hrs: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["seg 18h", "ter 12h", "sáb 10h"].map((a, i) => { const ok = n > 1 && i === 2; return <g key={a} transform={`translate(0 ${-134 + i * 134})`} opacity={n > 1 && i < 2 ? 0.45 : n > 0 ? 1 : 0.4}><rect x={-320} y={-58} width={640} height={116} rx={20} fill={ok ? A.hex : "#F4F4F2"} /><Tx x={ok ? -100 : 0} y={26} s={74} cor={INK}>{a}</Tx>{ok ? <g transform="translate(210 0)"><rect x={-90} y={-40} width={180} height={80} rx={18} fill="#F4F4F2" strokeWidth={10} /><Tx y={22} s={62} cor={INK}>sim</Tx></g> : null}</g>; })}</g>;
/** Foto só do conserto: `n` 0–2. */
export const Fto: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-180 0)" opacity={n > 0 ? 1 : 0.4}>{[-70, 70].map((x, i) => <g key={x} transform={`translate(${x} 0)`}><circle cy={-84} r={50} fill={DS.apoio.pele[i ? 1 : 2]} /><path d="M-70 150 Q-70 -16 0 -16 Q70 -16 70 150 Z" fill={i ? "#59606E" : "#2C3E66"} /></g>)}</g><g transform="translate(180 0)" opacity={n > 1 ? 1 : 0.35}><rect x={-150} y={-180} width={300} height={350} rx={22} fill={n > 1 ? "#F4F4F2" : "#C9CDD4"} /><path d="M-90 -60 H10 Q54 -60 54 -16 V20 H14 V-14 Q14 -22 4 -22 H-90 Z" fill="#8E9096" /><path d="M-44 -60 V-104 M-84 -108 H-4" strokeWidth={19} /><path d="M34 44 q-24 38 0 56 q24 -18 0 -56" fill="#6E86B0" strokeWidth={10} /><path d="M-124 -104 V-152 H-76 M124 -104 V-152 H76 M-124 96 V144 H-76 M124 96 V144 H76" fill="none" stroke={n > 1 ? A.hex : "#8E9096"} strokeWidth={17} /></g></g>;
/** Cano estourado: `t` anima a água, `n` 0–1. */
export const Cno: React.FC<{ t: number; n: number }> = ({ t, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-160 0)"><path d="M-160 -20 H160" strokeWidth={96} /><path d="M-160 -20 H160" stroke="#8E9096" strokeWidth={70} />{n > 0 ? [-60, -20, 24, 66].map((x, i) => <path key={x} d={`M${x * 0.4} -50 Q${x} ${-150 - 16 * Math.sin(t * 13 + i)} ${x * 2.0} ${-120 + 8 * i}`} fill="none" stroke="#6E86B0" strokeWidth={19} />) : null}<path d="M-26 -58 L2 -22 L-20 2 L14 22" fill="none" strokeWidth={13} /><path d="M-150 150 Q0 104 150 150 Z" fill="#6E86B0" /></g><g transform="translate(196 0)" opacity={n > 0 ? 1 : 0.4}><rect x={-108} y={-196} width={216} height={384} rx={32} fill="#59606E" /><rect x={-84} y={-160} width={168} height={300} rx={14} fill="#F4F4F2" strokeWidth={11} /><Tx y={-80} s={52} cor={INK}>ligar</Tx><Tx y={-24} s={50} cor={INK}>p/ ela</Tx><circle cy={72} r={44} fill={A.hex} strokeWidth={11} /></g></g>;
/** Ninguém entra sozinho: `n` 0–2. */
export const Ngm: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Prt x={-230} y={180} k="#C9CDD4" />{["você", "síndico"].map((a, i) => <g key={a} transform={`translate(${36 + i * 214} 0)`} opacity={i === 0 || n > 0 ? 1 : 0.35}><circle cy={-96} r={56} fill={DS.apoio.pele[i ? 4 : 2]} /><path d="M-86 106 Q-86 -22 0 -22 Q86 -22 86 106 Z" fill={n > 1 ? A.hex : i ? "#8E9096" : "#2C3E66"} /><Tx y={180} s={58} cor="#F4F4F2">{a}</Tx></g>)}</g>;
/** Chave e quem abre: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 1 ? 0.45 : n > 0 ? 1 : 0.4}><Chv x={-160} y={-10} s={1.12} k="#C9CDD4" /></g><g opacity={n > 1 ? 1 : 0.5}><Prt x={190} y={186} s={1.1} k={n > 1 ? A.hex : "#C9CDD4"} a={n > 1 ? 1 : 0} /></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_copia - 0.9;
  const t3 = c.t_olhadinha - 1.2;
  const t4 = c.p_contrato - 2.6;
  const t5 = c.v_dele - 0.7;
  const t6 = c.v_hora - 1.5;
  const t7 = c.a_copia - 3.3;
  const t8 = c.a_pode - 2.1;
  const t9 = c.a_horarios - 0.9;
  const t10 = c.a_junto - 0.95;
  const t11 = c.a_cano - 1.0;
  const t12 = c.a_sindico - 1.5;
  const t13 = c.d_porta - 1.2;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 dono dentro", a: 0, b: t2, clima: "tensao", vin: 0.74, push: 0.015, hits: [c.h_trabalho, c.h_dono], punch: [{ at: c.h_trabalho, s: 1.0 }, { at: c.h_dono, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dnt n={(t > c.h_trabalho - 0.4 ? 1 : 0) + (t > c.h_dono - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={5} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="QUEM ESTÁ AÍ?" cor="red" size={84} />,
    },
    {
      id: "2 copia", a: t2, b: t3, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_copia], punch: [{ at: c.t_copia, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cpa n={t > c.t_copia - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="ELE TINHA A CÓPIA" size={66} />,
    },
    {
      id: "3 olhadinha", a: t3, b: t4, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_olhadinha], punch: [{ at: c.t_olhadinha, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t3 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={96}>Era só uma</Tx><Tx y={80} s={96}>olhadinha!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="DESCULPA CLÁSSICA" size={64} />,
    },
    {
      id: "4 voce", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_contrato, c.p_voce], punch: [{ at: c.p_contrato, s: 1.0 }, { at: c.p_voce, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ent n={(t > t4 + 0.5 ? 1 : 0) + (t > c.p_voce - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="QUEM ENTREGOU?" cor="red" size={76} />,
    },
    {
      id: "5 dele dela", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_dele, c.v_dela], punch: [{ at: c.v_dele, s: 1.0 }, { at: c.v_dela, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dlh n={(t > c.v_dele - 0.3 ? 1 : 0) + (t > c.v_dela - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="DE QUEM É?" size={92} />,
    },
    {
      id: "6 dia e hora", a: t6, b: t7, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.v_hora], punch: [{ at: c.v_hora, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dhr n={t > c.v_hora - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="SÓ COMBINADO" cor="green" size={84} />,
    },
    {
      id: "7 quem guarda", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_copia, c.a_escreva], punch: [{ at: c.a_copia, s: 1.0 }, { at: c.a_escreva, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Qfc n={(t > c.a_copia - 0.5 ? 1 : 0) + (t > c.a_escreva - 0.1 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="NA ASSINATURA" size={80} />,
    },
    {
      id: "8 passa", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_pode], punch: [{ at: c.a_pode, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pas p={prog(t, c.a_pode + 0.3, 1.3, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t8, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="PODE, POR VOCÊ" size={78} />,
    },
    {
      id: "9 horarios", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_horarios, c.a_sim], punch: [{ at: c.a_horarios, s: 1.0 }, { at: c.a_sim, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Hrs n={(t > c.a_horarios - 0.5 ? 1 : 0) + (t > c.a_sim - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={5} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="3 HORÁRIOS" cor="green" size={92} />,
    },
    {
      id: "10 junto", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_junto, c.a_conserto], punch: [{ at: c.a_junto, s: 1.0 }, { at: c.a_conserto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fto n={(t > c.a_junto - 0.3 ? 1 : 0) + (t > c.a_conserto - 1.0 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="VÁ JUNTO" size={100} />,
    },
    {
      id: "11 cano", a: t11, b: t12, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_cano], punch: [{ at: c.a_cano, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cno t={t} n={t > c.a_cano - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="E SE ESTOURAR?" cor="red" size={80} />,
    },
    {
      id: "12 sindico", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_sindico, c.a_sozinho], punch: [{ at: c.a_sindico, s: 1.0 }, { at: c.a_sozinho, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ngm n={(t > c.a_sindico - 0.3 ? 1 : 0) + (t > c.a_sozinho - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="NINGUÉM SOZINHO" size={72} />,
    },
    {
      id: "13 final", a: t13, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_porta, c.d_mora], punch: [{ at: c.d_porta, s: 1.0 }, { at: c.d_mora, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_porta - 0.5 ? 1 : 0) + (t > c.d_mora - 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={5} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="É QUEM MORA" cor="green" size={88} />,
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
