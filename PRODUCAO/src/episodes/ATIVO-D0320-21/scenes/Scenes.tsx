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
 * ATIVO-D0320-21 — "O desconto de quem paga em dia" (grade 20/03/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Dia cinco e dia oito → etiqueta menor → ciclo da multa → contrato de dois mil → mil e novecentos → perde × ganha → STJ → três campos → conta do ano → balança com o atraso → etiqueta falsa × preço da rua → atrasou → leitura junto → multa × desconto.
 * Valores de exemplo, documentos ilustrativos. Fontes na Parte A do roteiro.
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
/** Pessoa chapada (~160 × 280, base em 0). */
const Pes: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle cy={-226} r={54} fill={DS.apoio.pele[0]} /><path d="M-78 0 V-90 Q-78 -160 0 -160 Q78 -160 78 -90 V0 Z" fill={cor} /></g>;
/** Etiqueta de preço (~330 × 150, centro em 0). */
const Etq: React.FC<{ x: number; y: number; s?: number; v: string; k: string; r?: boolean; vs?: number }> = ({ x, y, s = 1, v, k, r, vs = 82 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-170 -74 H110 L176 0 L110 74 H-170 Z" fill={k} /><circle cx={116} r={13} fill={INK} strokeWidth={0} /><Tx x={-32} y={vs * 0.35} s={vs} cor={INK}>{v}</Tx>{r ? <path d="M-160 62 L120 -66" stroke={DS.cor.alerta.hex} strokeWidth={24} /> : null}</g>;
/** Folha do calendário com dia grande. */
const Dia: React.FC<{ x: number; d: string; t: string; k: string; o?: number }> = ({ x, d, t, k, o = 1 }) => <g transform={`translate(${x} 0)`} opacity={o}><rect x={-140} y={-180} width={280} height={364} rx={24} fill="#F4F4F2" /><path d="M-140 -156 Q-140 -180 -116 -180 H116 Q140 -180 140 -156 V-92 H-140 Z" fill={k} />{[-66, 66].map((q) => <path key={q} d={`M${q} -204 V-154`} strokeWidth={22} />)}<Tx y={74} s={190} cor={INK}>{d}</Tx><Tx y={150} s={48} cor={INK}>{t}</Tx></g>;
/** Vence no cinco, paga no oito: `n` 0–2. */
export const Cld: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Dia x={-180} d="5" t="vence" k="#8E9096" /><Dia x={180} d="8" t="paga" k={n > 0 ? DS.cor.alerta.hex : "#8E9096"} o={n > 0 ? 1 : 0.4} /><path d="M-22 0 H18 m-22 -22 l22 22 l-22 22" fill="none" stroke="#F4F4F2" strokeWidth={18} /></g>;
/** Etiqueta que encolhe: `p` 0–1. */
export const Mns: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Etq x={-20} y={-92} s={1.3} v="aluguel" k="#F4F4F2" vs={62} /><g opacity={0.3 + 0.7 * p}><Etq x={20} y={116} s={1.08} v="menor" k={A.hex} vs={70} /><path d="M-256 34 V150 m-34 -36 l34 38 l34 -38" fill="none" stroke={A.hex} strokeWidth={24} /></g></g>;
/** Ciclo do castigo: `n` 0–4 passos acesos. */
export const Cic: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["multa", -178, -104], ["reclama", 178, -104], ["paga", 178, 104], ["atrasa", -178, 104]] as [string, number, number][]).map(([a, x, y], i) => { const on = n > i; return <g key={a} transform={`translate(${x} ${y})`} opacity={on ? 1 : 0.42}><rect x={-140} y={-66} width={280} height={130} rx={26} fill={on ? (i === 0 || i === 3 ? DS.cor.alerta.hex : "#F4F4F2") : "#C9CDD4"} /><Tx y={20} s={58} cor={INK}>{a}</Tx></g>; })}<path d="M-20 -104 H18 m-16 -16 l16 16 l-16 16 M178 -26 V20 m-16 -16 l16 16 l16 -16 M20 104 H-18 m16 -16 l-16 16 l16 16 M-178 26 V-20 m-16 16 l16 -16 l16 16" fill="none" stroke="#F4F4F2" strokeWidth={13} /></g>;
/** Contrato com o valor cheio: `p` 0–1. */
export const Ctr: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-200} width={600} height={390} rx={24} fill="#F4F4F2" /><Tx y={-124} s={58} cor={INK}>contrato</Tx><path d="M-240 -78 H240" stroke="#C9CDD4" strokeWidth={16} /><g opacity={0.3 + 0.7 * p}><rect x={-240} y={-36} width={480} height={170} rx={24} fill={p > 0.5 ? "#C9CDD4" : "#F4F4F2"} strokeWidth={11} /><Tx y={92} s={124} cor={INK}>2.000</Tx></g></g>;
/** Dois mil riscado e mil e novecentos até o dia cinco: `p` 0–1. */
export const Novecentos: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={1 - 0.3 * p}><Etq x={-20} y={-122} s={0.98} v="2.000" k="#C9CDD4" r={p > 0.5} /></g><g opacity={0.3 + 0.7 * p}><Etq x={14} y={48} s={1.32} v="1.900" k={A.hex} /></g><Tx y={186} s={50} cor="#F4F4F2">até o dia 5</Tx></g>;
/** Gangorra perde × ganha: `p` 0–1 vira de lado. */
export const Gan: React.FC<{ p: number }> = ({ p }) => { const a = 9 - 18 * p; return <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M0 60 L-70 186 H70 Z" fill="#8E9096" /><g transform={`rotate(${a} 0 52)`}><rect x={-330} y={40} width={660} height={26} rx={12} fill="#C9CDD4" />{([["perde", -200, 0], ["ganha", 200, 1]] as [string, number, number][]).map(([b, x, g]) => { const on = g ? p > 0.5 : p <= 0.5; return <g key={b} transform={`translate(${x} -40)`} opacity={on ? 1 : 0.45}><rect x={-126} y={-70} width={252} height={146} rx={24} fill={on ? (g ? A.hex : DS.cor.alerta.hex) : "#C9CDD4"} /><Tx y={26} s={62} cor={INK}>{b}</Tx></g>; })}</g></g>; };
/** Decisão do tribunal com visto: `p` 0–1. */
export const Stj: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-196} width={400} height={384} rx={22} fill="#F4F4F2" /><Tx x={-100} y={-92} s={104} cor={INK}>STJ</Tx><path d="M-240 -40 H40 M-240 10 H40 M-240 60 H-40" stroke="#C9CDD4" strokeWidth={17} /><Tx x={-100} y={146} s={50} cor={INK}>desconto</Tx><g transform={`translate(180 40) scale(${0.55 + 0.45 * p})`} opacity={0.35 + 0.65 * p}><circle r={122} fill={p > 0.5 ? A.hex : "#C9CDD4"} /><path d="M-52 2 l38 40 l72 -86" fill="none" strokeWidth={32} /></g></g>;
/** Três campos do contrato: `n` 0–3. */
export const Cmp: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["valor cheio", "2.000"], ["desconto", "100"], ["até o dia", "5"]] as [string, string][]).map(([a, b], i) => { const on = n > i; return <g key={a} transform={`translate(0 ${-134 + i * 134})`} opacity={on ? 1 : 0.42}><rect x={-330} y={-58} width={660} height={116} rx={24} fill="#F4F4F2" /><Tx x={-150} y={19} s={54} cor={INK}>{a}</Tx><rect x={60} y={-42} width={240} height={84} rx={16} fill={on ? A.hex : "#C9CDD4"} strokeWidth={10} /><Tx x={180} y={24} s={66} cor={INK}>{b}</Tx></g>; })}</g>;
/** Conta do ano: `p` 0–1 mostra o total. */
export const Ano: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-330} y={-196} width={660} height={384} rx={26} fill="#F4F4F2" /><Tx y={-92} s={84} cor={INK}>100 × 12 meses</Tx><path d="M-250 -40 H250" stroke="#C9CDD4" strokeWidth={16} /><g opacity={0.2 + 0.8 * p}><rect x={-230} y={-6} width={460} height={158} rx={24} fill={p > 0.5 ? A.hex : "#C9CDD4"} strokeWidth={11} /><Tx y={110} s={112} cor={INK}>1.200</Tx></g></g>;
/** Balança: desconto do ano × custo do atraso (`p` 0–1). */
export const Blz: React.FC<{ p: number }> = ({ p }) => { const a = -7 + 14 * p; return <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M0 -150 V180 M-90 186 H90" stroke="#C9CDD4" strokeWidth={24} /><g transform={`rotate(${a} 0 -150)`}><path d="M-220 -150 H220" stroke="#C9CDD4" strokeWidth={22} /></g>{([[-1, "desconto", "#F4F4F2"], [1, "atraso", DS.cor.alerta.hex]] as [number, string, string][]).map(([l, b, k]) => { const y = -150 + l * Math.sin((a * Math.PI) / 180) * 220; return <g key={b} transform={`translate(${l * 215} ${y})`}><path d="M0 0 L-90 150 M0 0 L90 150" stroke="#C9CDD4" strokeWidth={11} /><rect x={-122} y={56} width={244} height={96} rx={18} fill={k} /><Tx y={120} s={46} cor={INK}>{b}</Tx><path d="M-124 164 H124" stroke="#C9CDD4" strokeWidth={22} /></g>; })}</g>; };
/** Etiqueta inflada riscada e preço da rua: `n` 0–2. */
export const Rua: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 1 ? 0.55 : 1}><Etq x={-10} y={-126} s={0.96} v="2.100" k="#F4F4F2" r={n > 0} /></g><path d="M-345 186 H345" stroke="#8E9096" strokeWidth={14} />{[-226, 0, 226].map((x, i) => <g key={x} transform={`translate(${x} 180)`} opacity={n > 1 ? 1 : 0.5}><rect x={-84} y={-112} width={168} height={112} fill={i === 1 && n > 1 ? A.hex : "#F4F4F2"} /><path d="M-106 -110 L0 -196 L106 -110 Z" fill="#8E9096" /><Tx y={-34} s={56} cor={INK}>2.000</Tx></g>)}</g>;
/** Atrasou: desconto riscado e multa ao lado (`n` 0–2). */
export const Prd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-172 0)"><rect x={-146} y={-120} width={292} height={236} rx={26} fill={n > 0 ? "#C9CDD4" : A.hex} /><Tx y={-14} s={54} cor={INK}>desconto</Tx><Tx y={66} s={72} cor={INK}>100</Tx>{n > 0 ? <path d="M-126 92 L126 -96" stroke={DS.cor.alerta.hex} strokeWidth={28} /> : null}</g><g transform="translate(180 0) rotate(4)" opacity={n > 1 ? 1 : 0.35}><rect x={-130} y={-170} width={260} height={336} rx={20} fill={n > 1 ? DS.cor.alerta.hex : "#F4F4F2"} /><Tx y={-78} s={64} cor={INK}>multa</Tx><path d="M-80 -30 H80 M-80 20 H80 M-80 70 H20" stroke={INK} strokeWidth={14} opacity={0.4} /></g></g>;
/** Leitura do contrato em voz alta: `t` anda as ondas. */
export const Vlt: React.FC<{ p: number; t: number }> = ({ p, t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={-236} y={186} s={1.18} cor={DS.cor.fundo.superficie3} /><Pes x={236} y={186} s={1.18} cor="#6E7480" /><g transform="translate(0 40)"><rect x={-96} y={-120} width={192} height={264} rx={16} fill="#F4F4F2" /><path d="M-58 -66 H58 M-58 86 H30" stroke="#C9CDD4" strokeWidth={14} /><rect x={-66} y={-36} width={132} height={90} rx={12} fill={p > 0.5 ? A.hex : "#C9CDD4"} strokeWidth={9} /><Tx y={24} s={44} cor={INK}>1.900</Tx></g>{[0, 1, 2].map((i) => <path key={i} d={`M${-150 + i * 34} ${-126 - i * 12} q22 ${22 + i * 8} 0 ${44 + i * 16}`} fill="none" stroke={p > 0.5 ? A.hex : "#8E9096"} strokeWidth={14} opacity={0.35 + 0.65 * Math.abs(Math.sin(t * 3 - i * 0.7))} />)}</g>;
/** Multa de cara feia × desconto que agradece: `n` 0–2. */
export const Car2: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["multa", -176, 0], ["desconto", 176, 1]] as [string, number, number][]).map(([a, x, g]) => { const on = n > g; return <g key={a} transform={`translate(${x} 0)`} opacity={on ? 1 : 0.42}><rect x={-156} y={-190} width={312} height={374} rx={28} fill={on ? (g ? A.hex : DS.cor.alerta.hex) : "#C9CDD4"} /><circle cx={-50} cy={-86} r={18} fill={INK} strokeWidth={0} /><circle cx={50} cy={-86} r={18} fill={INK} strokeWidth={0} /><path d={g ? "M-64 -22 Q0 52 64 -22" : "M-64 24 Q0 -44 64 24 M-84 -138 L-26 -118 M84 -138 L26 -118"} fill="none" strokeWidth={18} /><Tx y={134} s={58} cor={INK}>{a}</Tx></g>; })}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_menos - 1.75;
  const t3 = c.t_multa - 1.95;
  const t4 = c.p_mil - 2.6;
  const t5 = c.p_novecentos - 1.95;
  const t6 = c.v_lado - 1.05;
  const t7 = c.v_stj - 0.65;
  const t8 = c.a_valor - 2.7;
  const t9 = c.a_conta - 0.8;
  const t10 = c.a_compare - 0.6;
  const t11 = c.a_fingir - 1.3;
  const t12 = c.a_perde - 0.75;
  const t13 = c.a_voz - 1.3;
  const t14 = c.d_multa - 0.45;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 dias", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_tres], punch: [{ at: c.h_tres, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cld n={t > c.h_tres - 0.35 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="TODO MÊS" size={90} />,
    },
    {
      id: "2 menos", a: t2, b: t3, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.h_menos], punch: [{ at: c.h_menos, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mns p={prog(t, c.h_menos - 0.4, 0.35, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="E SE CUSTASSE MENOS?" cor="green" size={58} />,
    },
    {
      id: "3 castigo", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_multa, c.t_atrasa], punch: [{ at: c.t_multa, s: 1.0 }, { at: c.t_atrasa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cic n={(t > c.t_multa - 0.35 ? 1 : 0) + (t > c.t_multa + 0.35 ? 1 : 0) + (t > c.t_atrasa - 0.75 ? 1 : 0) + (t > c.t_atrasa - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="SÓ CASTIGO" cor="red" size={84} />,
    },
    {
      id: "4 mil", a: t4, b: t5, clima: "dados", vin: 0.8, push: 0.015, hits: [c.p_mil], punch: [{ at: c.p_mil, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ctr p={prog(t, c.p_mil - 0.4, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t4, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="NO CONTRATO" size={80} />,
    },
    {
      id: "5 novecentos", a: t5, b: t6, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.p_novecentos], punch: [{ at: c.p_novecentos, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 650)"><Novecentos p={prog(t, c.p_novecentos - 0.4, 0.35, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="PAGOU EM DIA" cor="green" size={78} />,
    },
    {
      id: "6 lado", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_lado, c.v_ganha], punch: [{ at: c.v_lado, s: 1.0 }, { at: c.v_ganha, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Gan p={prog(t, c.v_lado - 0.2, 0.7, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="MUDA DE LADO" cor="green" size={76} />,
    },
    {
      id: "7 stj", a: t7, b: t8, clima: "dados", vin: 0.8, push: 0.015, hits: [c.v_stj], punch: [{ at: c.v_stj, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Stj p={prog(t, c.v_stj - 0.1, 0.35, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="O STJ ACEITOU" size={76} />,
    },
    {
      id: "8 campos", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_valor], punch: [{ at: c.a_valor, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cmp n={(t > c.a_valor - 0.35 ? 1 : 0) + (t > c.a_valor + 0.55 ? 1 : 0) + (t > c.a_valor + 1.25 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="3 COISAS" cor="green" size={90} />,
    },
    {
      id: "9 conta", a: t9, b: t10, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_conta], punch: [{ at: c.a_conta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ano p={prog(t, c.a_conta + 1.6, 0.35, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="MOSTRE AO DONO" size={70} />,
    },
    {
      id: "10 compare", a: t10, b: t11, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_compare], punch: [{ at: c.a_compare, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Blz p={prog(t, c.a_compare + 0.4, 0.9, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="QUAL PESA MAIS?" size={66} />,
    },
    {
      id: "11 rua", a: t11, b: t12, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_fingir, c.a_rua], punch: [{ at: c.a_fingir, s: 1.0 }, { at: c.a_rua, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rua n={(t > c.a_fingir - 0.35 ? 1 : 0) + (t > c.a_rua - 1.0 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="SEM TRUQUE" cor="red" size={84} />,
    },
    {
      id: "12 perde", a: t12, b: t13, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_perde], punch: [{ at: c.a_perde, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prd n={(t > c.a_perde - 0.3 ? 1 : 0) + (t > c.a_perde + 1.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="ATRASOU?" cor="red" size={90} />,
    },
    {
      id: "13 voz", a: t13, b: t14, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_voz], punch: [{ at: c.a_voz, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t13} x={540} y={664}><Vlt p={prog(t, c.a_voz - 0.35, 0.3)} t={t} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="LEIA JUNTO" cor="green" size={86} />,
    },
    {
      id: "14 agradece", a: t14, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_multa, c.d_agradece], punch: [{ at: c.d_multa, s: 1.0 }, { at: c.d_agradece, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Car2 n={(t > c.d_multa - 0.3 ? 1 : 0) + (t > c.d_agradece - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="COBRAR × AGRADECER" size={58} />,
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
