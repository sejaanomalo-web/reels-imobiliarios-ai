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
 * ATIVO-D0418-10 — "A dívida de água que não era dele" (grade 18/04/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Conta de água → inquilino antigo vai embora → torneira sem ligação → pergunta nervosa → dívida é da pessoa → foto dos relógios → última conta → troca de nome → contrato com data → recusa por escrito → Procon → condomínio gruda no prédio → foto com data.
 * Cena e valor inventados. Fontes na Parte A do roteiro.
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
/** Casa de frente (base em 0, ~420 × 390): `g` gente na janela, `v` vidro. */
const Lar: React.FC<{ x: number; y: number; s?: number; k: string; g?: string; v?: string }> = ({ x, y, s = 1, k, g, v = "#F4F4F2" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-170} y={-230} width={340} height={230} fill={k} /><path d="M-214 -224 L0 -390 L214 -224 Z" fill="#59606E" /><rect x={-96} y={-190} width={192} height={150} rx={10} fill={v} strokeWidth={12} />{g ? <g>{[[-42, 3, 1], [42, 1, 1], [0, 2, 0.72]].map(([q, p, e]) => <g key={q} transform={`translate(${q} -42) scale(${e})`}><circle cy={-86} r={27} fill={DS.apoio.pele[p]} strokeWidth={9} /><path d="M-42 0 Q-42 -56 0 -56 Q42 -56 42 0 Z" fill={g} strokeWidth={9} /></g>)}</g> : null}</g>;
/** Selo de certo (`c`) ou de errado (centro em 0). */
const Sel: React.FC<{ x: number; y: number; c: boolean; r?: number }> = ({ x, y, c, r = 44 }) => <g transform={`translate(${x} ${y}) scale(${r / 44})`}><circle r={44} fill={c ? A.hex : DS.cor.alerta.hex} strokeWidth={11} /><path d={c ? "M-19 2 l13 14 l25 -31" : "M-16 -16 L16 16 M16 -16 L-16 16"} fill="none" strokeWidth={12} /></g>;
/** Folha escrita (centro em 0, 260 × 340): `n` linhas prontas. */
const Fol: React.FC<{ x: number; y: number; s?: number; k: string; n?: number; children?: React.ReactNode }> = ({ x, y, s = 1, k, n = 4, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-130} y={-170} width={260} height={340} rx={16} fill="#F4F4F2" /><rect x={-130} y={-170} width={260} height={56} rx={16} fill={k} />{[0, 1, 2, 3].map((i) => n > i ? <path key={i} d={`M-94 ${-74 + i * 44} H${i % 2 ? 40 : 90}`} stroke="#C9CDD4" strokeWidth={15} /> : null)}{children}</g>;
/** Gota (centro em 0, ~90 × 130). */
const Gta: React.FC<{ x: number; y: number; s?: number; k?: string }> = ({ x, y, s = 1, k = "#6E86B0" }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -70 Q-56 4 -46 32 Q-36 62 0 62 Q36 62 46 32 Q56 4 0 -70 Z" fill={k} />;
/** Conta de água: `n` 0–1. */
export const Cta: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-220} y={-196} width={440} height={392} rx={18} fill="#F4F4F2" /><rect x={-220} y={-196} width={440} height={100} rx={18} fill="#6E86B0" /><Gta x={-140} y={-146} s={0.5} k="#F4F4F2" /><Tx x={36} y={-126} s={60} cor="#F4F4F2">água</Tx><path d="M-170 -50 H170" stroke="#C9CDD4" strokeWidth={17} /><rect x={-180} y={-14} width={360} height={126} rx={14} fill={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx y={78} s={84} cor={n > 0 ? "#F4F4F2" : INK}>R$ 300</Tx><Tx y={164} s={38} cor="#59606E">exemplo</Tx></g>;
/** O antigo vai embora e deixa a conta: `q` 0–1. */
export const Ant: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={-130} y={190} s={0.96} k="#8E9096" /><g transform={`translate(${-30} 130) rotate(-10)`}><rect x={-46} y={-60} width={92} height={120} rx={8} fill="#F4F4F2" strokeWidth={9} /><path d="M-24 -26 H24 M-24 4 H10" stroke={DS.cor.alerta.hex} strokeWidth={11} /></g><Pes x={124 + 70 * q} y={190} s={0.84} k="#59606E" p={DS.apoio.pele[3]} /><g transform={`translate(${224 + 70 * q} 190)`}><rect x={-34} y={-96} width={68} height={96} rx={10} fill="#A98A6A" strokeWidth={10} /><path d="M-15 -96 V-124 H15 V-96" fill="none" strokeWidth={9} /></g></g>;
/** Torneira sem água: `n` 0–1. */
export const Tor: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-290} y={-190} width={70} height={380} fill="#8E9096" /><path d="M-220 -84 H70 Q150 -84 150 -4 V50 H70 V10 Q70 -4 56 -4 H-220 Z" fill="#C9CDD4" /><path d="M-60 -84 V-140 M-130 -150 H10" strokeWidth={26} /><path d="M-130 -150 H10" stroke="#F4F4F2" strokeWidth={10} /><Gta x={110} y={128} s={0.62} k={n > 0 ? "#59606E" : "#6E86B0"} />{n > 0 ? <Sel x={212} y={120} c={false} r={60} /> : null}</g>;
/** A dívida fica com quem usou: `n` 0–2. */
export const Qdv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={-170} y={190} s={1.1} k="#59606E" p={DS.apoio.pele[3]} /><Lar x={160} y={190} s={0.66} k={n > 1 ? A.hex : "#8E9096"} /><g transform={`translate(${n > 0 ? -170 : 160} ${n > 0 ? 130 : 110})`}><rect x={-76} y={-54} width={152} height={96} rx={12} fill={DS.cor.alerta.hex} strokeWidth={10} /><Tx y={16} s={56} cor="#F4F4F2">R$</Tx></g>{n > 1 ? <Sel x={160} y={-120} c r={48} /> : null}</g>;
/** Relógio da água, da luz e a data: `n` 0–3. */
export const Rlg: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.35}><circle cx={-155} cy={-50} r={128} fill="#F4F4F2" /><circle cx={-155} cy={-50} r={100} fill="none" stroke="#6E86B0" strokeWidth={10} /><rect x={-228} y={-96} width={146} height={60} rx={8} fill={INK} strokeWidth={6} /><Tx x={-155} y={-50} s={44} cor="#F4F4F2">0482</Tx><Gta x={-155} y={8} s={0.46} /></g><g opacity={n > 1 ? 1 : 0.35}><rect x={40} y={-176} width={232} height={252} rx={20} fill="#F4F4F2" /><rect x={82} y={-144} width={148} height={60} rx={8} fill={INK} strokeWidth={6} /><Tx x={156} y={-98} s={44} cor="#F4F4F2">1730</Tx><path d="M170 -62 L120 10 H154 L138 60 L196 -14 H160 Z" fill="#C9CDD4" strokeWidth={9} /></g><g opacity={n > 2 ? 1 : 0.3}><rect x={-230} y={108} width={460} height={88} rx={16} fill={A.hex} /><Tx y={170} s={54} cor={INK}>foto com data</Tx></g></g>;
/** Última conta paga: `n` 0–2. */
export const Ult: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[2, 1].map((i) => <rect key={i} x={-130 - i * 46} y={-170 + i * 20} width={260} height={340} rx={16} fill="#8E9096" />)}<Fol x={60} y={0} s={1.14} k={n > 0 ? A.hex : "#C9CDD4"} n={3}><Tx y={-131} s={38} cor={INK}>última</Tx>{n > 1 ? <Sel x={70} y={104} c r={56} /> : null}</Fol></g>;
/** Troca do nome na conta: `n` 0–2. */
export const Nme: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["antigo", "novo"].map((a, i) => <g key={a} transform={`translate(0 ${-96 + i * 192})`} opacity={i ? (n > 0 ? 1 : 0.3) : n > 0 ? 0.55 : 1}><rect x={-280} y={-80} width={560} height={160} rx={22} fill={i && n > 0 ? A.hex : "#F4F4F2"} /><circle cx={-204} cy={-22} r={28} fill={DS.apoio.pele[i ? 1 : 3]} strokeWidth={9} /><path d="M-252 58 Q-252 12 -204 12 Q-156 12 -156 58 Z" fill={i ? "#6E86B0" : "#59606E"} strokeWidth={9} /><Tx x={50} y={24} s={78} cor={INK}>{a}</Tx>{!i && n > 0 ? <path d="M-110 0 H216" stroke={DS.cor.alerta.hex} strokeWidth={20} /> : null}</g>)}{n > 1 ? <Sel x={236} y={30} c r={50} /> : null}</g>;
/** Dívida velha × contrato novo: `n` 0–2. */
export const Ctt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 1 ? 0.5 : 1}><Fol x={-164} y={0} s={1.06} k={DS.cor.alerta.hex} n={2}><Tx y={-131} s={38} cor="#F4F4F2">dívida</Tx><Tx y={104} s={60} cor={INK}>março</Tx></Fol></g><g opacity={n > 1 ? 1 : 0.3}><Fol x={164} y={0} s={1.06} k={A.hex} n={2}><Tx y={-131} s={38} cor={INK}>contrato</Tx><Tx y={104} s={60} cor={INK}>abril</Tx></Fol></g></g>;
/** Recusa por escrito e protocolo: `n` 0–2. */
export const Rcs: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Fol x={-164} y={0} s={1.06} k={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} n={4}><Tx y={-131} s={38} cor={n > 0 ? "#F4F4F2" : INK}>recusa</Tx></Fol><g opacity={n > 1 ? 1 : 0.3}><rect x={10} y={-110} width={290} height={220} rx={20} fill={A.hex} /><Tx x={155} y={-34} s={46} cor={INK}>protocolo</Tx><rect x={42} y={-4} width={226} height={78} rx={10} fill="#F4F4F2" strokeWidth={8} /><Tx x={155} y={52} s={48} cor={INK}>número</Tx></g></g>;
/** Balcão do Procon. */
export const Prc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-270} y={-196} width={540} height={116} rx={18} fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx y={-114} s={74} cor={INK}>Procon</Tx><Pes x={-110} y={110} s={0.66} k="#6E86B0" p={DS.apoio.pele[4]} /><Pes x={130} y={110} s={0.66} k="#6E7480" p={DS.apoio.pele[1]} /><rect x={-280} y={70} width={560} height={120} rx={12} fill="#A98A6A" /><rect x={-40} y={24} width={84} height={56} rx={6} fill="#F4F4F2" strokeWidth={9} /></g>;
/** Condomínio: a dívida vem presa ao prédio: `n` 0–2. */
export const Cdo: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-250} y={-196} width={260} height={386} fill={n > 0 ? "#59606E" : "#8E9096"} />{[0, 1, 2].map((i) => [0, 1].map((j) => <rect key={`${i}${j}`} x={-214 + j * 112} y={-162 + i * 104} width={74} height={66} fill={n > 1 && i === 1 && j === 1 ? DS.cor.alerta.hex : "#F4F4F2"} strokeWidth={9} />))}<Pes x={190} y={190} s={0.96} k="#6E7480" p={DS.apoio.pele[1]} /><g opacity={n > 1 ? 1 : 0.25}><path d="M-60 -20 Q50 -130 160 -96" fill="none" stroke={DS.cor.alerta.hex} strokeWidth={18} strokeDasharray="30 24" /><rect x={104} y={-176} width={180} height={104} rx={12} fill={DS.cor.alerta.hex} strokeWidth={10} /><Tx x={194} y={-104} s={60} cor="#F4F4F2">R$</Tx></g></g>;
/** Foto do relógio com data livra a pessoa: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="rotate(-4)"><rect x={-290} y={-180} width={300} height={360} rx={12} fill="#F4F4F2" /><rect x={-264} y={-154} width={248} height={230} fill="#C9CDD4" strokeWidth={9} /><circle cx={-140} cy={-40} r={88} fill="#F4F4F2" strokeWidth={11} /><rect x={-198} y={-76} width={116} height={50} rx={6} fill={INK} strokeWidth={5} /><Tx x={-140} y={-38} s={36} cor="#F4F4F2">0482</Tx><Gta x={-140} y={10} s={0.4} /><Tx x={-140} y={144} s={50} cor={INK}>18 abril</Tx></g><g opacity={n > 0 ? 1 : 0.35}><Pes x={170} y={190} s={1.14} k={n > 0 ? A.hex : "#6E7480"} p={DS.apoio.pele[1]} /></g>{n > 1 ? <Sel x={256} y={-130} c r={50} /> : null}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_antigo - 1.4;
  const t3 = c.t_ligar - 1.8;
  const t4 = c.p_nervoso - 1.4;
  const t5 = c.v_usou - 1.75;
  const t6 = c.a_saida - 2.0;
  const t7 = c.a_ultima - 0.45;
  const t8 = c.a_nome - 1.5;
  const t9 = c.a_cobrou - 0.8;
  const t10 = c.a_recusou - 0.4;
  const t11 = c.a_procon - 1.5;
  const t12 = c.a_condominio - 1.6;
  const t13 = c.d_relogio - 0.15;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 conta", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_mudou, c.h_agua - 0.6], punch: [{ at: c.h_mudou, s: 1.0 }, { at: c.h_agua - 0.6, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cta n={t > c.h_agua - 1.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="NEM MUDOU, E DEVE?" cor="red" size={68} />,
    },
    {
      id: "2 antigo", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_antigo, c.t_antigo + 0.8], punch: [{ at: c.t_antigo, s: 1.0 }, { at: c.t_antigo + 0.8, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ant q={prog(t, c.t_antigo + 0.1, 1.2, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="O ANTIGO SE FOI" size={80} />,
    },
    {
      id: "3 ligar", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_ligar], punch: [{ at: c.t_ligar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tor n={t > c.t_ligar - 0.5 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="E NÃO QUEREM LIGAR" cor="red" size={66} />,
    },
    {
      id: "4 pergunta", a: t4, b: t5, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.p_nervoso, c.p_divida], punch: [{ at: c.p_nervoso, s: 1.0 }, { at: c.p_divida, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={c.p_nervoso - 0.7} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={74}>Eu pago a dívida</Tx><Tx y={80} s={74}>dos outros?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="ELE LIGA NERVOSO" size={74} />,
    },
    {
      id: "5 quem usou", a: t5, b: t6, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.v_usou, c.v_casa], punch: [{ at: c.v_usou, s: 1.0 }, { at: c.v_casa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Qdv n={(t > c.v_usou - 0.4 ? 1 : 0) + (t > c.v_casa - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="NÃO É DA CASA" cor="green" size={88} />,
    },
    {
      id: "6 relogio", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_saida, c.a_luz, c.a_data], punch: [{ at: c.a_saida, s: 1.0 }, { at: c.a_luz, s: 1.0 }, { at: c.a_data, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rlg n={(t > c.a_saida + 0.6 ? 1 : 0) + (t > c.a_luz - 0.3 ? 1 : 0) + (t > c.a_data - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t6, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="1 · SAIU? FOTO" cor="green" size={84} />,
    },
    {
      id: "7 ultima", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_ultima, c.a_ultima + 0.9], punch: [{ at: c.a_ultima, s: 1.0 }, { at: c.a_ultima + 0.9, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ult n={(t > c.a_ultima - 0.1 ? 1 : 0) + (t > c.a_ultima + 0.8 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="2 · ÚLTIMA CONTA" size={74} />,
    },
    {
      id: "8 nome", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_nome, c.a_semana], punch: [{ at: c.a_nome, s: 1.0 }, { at: c.a_semana, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Nme n={(t > c.a_nome - 0.2 ? 1 : 0) + (t > c.a_semana - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="3 · TROQUE O NOME" cor="green" size={72} />,
    },
    {
      id: "9 contrato", a: t9, b: t10, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_cobrou, c.a_contrato], punch: [{ at: c.a_cobrou, s: 1.0 }, { at: c.a_contrato, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ctt n={(t > c.a_cobrou - 0.2 ? 1 : 0) + (t > c.a_contrato - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="COMPARE AS DATAS" size={74} />,
    },
    {
      id: "10 recusa", a: t10, b: t11, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_recusou, c.a_protocolo], punch: [{ at: c.a_recusou, s: 1.0 }, { at: c.a_protocolo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rcs n={(t > c.a_recusou + 0.7 ? 1 : 0) + (t > c.a_protocolo - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="RECUSA POR ESCRITO" cor="red" size={66} />,
    },
    {
      id: "11 procon", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_procon], punch: [{ at: c.a_procon, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prc n={t > c.a_procon - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="NÃO RESOLVEU?" size={88} />,
    },
    {
      id: "12 condominio", a: t12, b: t13, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_condominio, c.a_junto], punch: [{ at: c.a_condominio, s: 1.0 }, { at: c.a_junto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cdo n={(t > c.a_condominio - 0.2 ? 1 : 0) + (t > c.a_junto - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="CONDOMÍNIO? VEM JUNTO" cor="red" size={56} />,
    },
    {
      id: "13 final", a: t13, b: tFim, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_relogio, c.d_errada], punch: [{ at: c.d_relogio, s: 1.0 }, { at: c.d_errada, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_relogio + 1.0 ? 1 : 0) + (t > c.d_errada - 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="FOTO COM DATA" cor="green" size={88} />,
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
