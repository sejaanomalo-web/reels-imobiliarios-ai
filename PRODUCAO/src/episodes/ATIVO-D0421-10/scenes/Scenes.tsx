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
 * ATIVO-D0421-10 — "Ele reformou o apartamento do vizinho" (grade 21/04/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Porta pintada do vizinho → chave do 101 × contrato do 102 → obra → outro morador na porta dele → ninguém comparou → Justiça → cinco minutos → pare na porta → números, planta, vaga → contar do elevador → foto → ninguém entra → o piso é seu?
 * Caso noticiado, sem nomes. Fontes na Parte A do roteiro.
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
/** Moeda (centro em 0). */
const Moe: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={62} fill={k} /><circle r={44} fill="none" strokeWidth={8} /><Tx y={20} s={52} cor={INK}>R$</Tx></g>;
/** Porta com número (base em 0, 170 × 300). */
const Pta: React.FC<{ x: number; y: number; s?: number; k: string; a?: string; kp?: string }> = ({ x, y, s = 1, k, a, kp = "#F4F4F2" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-98} y={-318} width={196} height={318} fill="#59606E" /><rect x={-80} y={-300} width={160} height={300} fill={k} /><circle cx={54} cy={-140} r={13} fill="#C9CDD4" strokeWidth={8} />{a ? <g><rect x={-60} y={-270} width={120} height={70} rx={10} fill={kp} strokeWidth={9} /><Tx y={-218} s={48} cor={INK}>{a}</Tx></g> : null}</g>;
/** Chave com etiqueta (centro em 0, ~200 × 320). */
const Chv: React.FC<{ x: number; y: number; s?: number; k: string; a: string; ke: string }> = ({ x, y, s = 1, k, a, ke }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-15 -60 H15 V150 H-15 Z M15 70 H54 V98 H15 M15 118 H44 V146 H15" fill={k} /><circle cy={-96} r={56} fill={k} /><circle cy={-108} r={17} fill={INK} stroke="none" /><path d="M14 -108 Q90 -120 104 -50" fill="none" strokeWidth={9} /><g transform="translate(112 0) rotate(8)"><rect x={-70} y={-52} width={140} height={104} rx={14} fill={ke} /><Tx y={19} s={54} cor={INK}>{a}</Tx></g></g>;
/** Duas portas, a do vizinho recém-pintada: `n` 0–2. */
export const Pin: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pta x={-160} y={192} s={0.96} k={n > 0 ? A.hex : "#A98A6A"} a="101" /><Pta x={180} y={192} s={0.96} k="#A98A6A" a="102" /><g transform={`translate(-20 ${n > 0 ? 20 : 60}) rotate(-14)`}><rect x={-56} y={-96} width={112} height={54} rx={16} fill={A.hex} /><path d="M56 -70 H84 V-20 H0 V20" fill="none" strokeWidth={13} /><rect x={-15} y={16} width={30} height={110} rx={12} fill="#8E9096" /></g>{n > 1 ? <g><rect x={-286} y={-196} width={252} height={72} rx={14} fill={DS.cor.alerta.hex} /><Tx x={-160} y={-146} s={42} cor="#F4F4F2">do vizinho</Tx></g> : null}</g>;
/** Contrato do 102 e chave do 101: `n` 0–2 (2 = não bate). */
export const Chc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Fol x={-160} y={0} s={1.06} k="#6E86B0" n={0}><Tx y={-130} s={38} cor="#F4F4F2">contrato</Tx><Tx y={30} s={100} cor={INK}>102</Tx><path d="M-90 90 H90 M-90 126 H30" stroke="#C9CDD4" strokeWidth={15} /></Fol><Chv x={120} y={0} s={1.1} k="#C9CDD4" a="101" ke={n > 0 ? DS.cor.alerta.hex : "#F4F4F2"} />{n > 1 ? <g transform="translate(14 -20)"><circle r={50} fill={DS.cor.alerta.hex} /><path d="M-24 -12 H24 M-24 14 H24 M16 -32 L-16 34" stroke="#F4F4F2" strokeWidth={11} /></g> : null}</g>;
/** Oitenta mil na obra: `n` 0–1. */
export const Obr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-250 190 L-226 30 H-74 L-50 190 Z" fill="#8E9096" /><ellipse cx={-150} cy={30} rx={76} ry={22} fill={A.hex} /><path d="M-226 30 Q-150 -90 -74 30" fill="none" strokeWidth={11} />{[0, 1, 2, 3].map((i) => <Moe key={i} x={30 + (i % 2) * 130} y={130 - Math.floor(i / 2) * 120} s={0.84} k={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} />)}<rect x={-60} y={-190} width={330} height={100} rx={18} fill={n > 0 ? DS.cor.alerta.hex : "#F4F4F2"} /><Tx x={105} y={-118} s={62} cor={n > 0 ? "#F4F4F2" : INK}>R$ 80 mil</Tx></g>;
/** Na porta 102 já mora outra pessoa: `n` 0–1. */
export const Oco: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-130} y={-110} width={260} height={300} fill="#F4F4F2" /><rect x={-150} y={-130} width={300} height={320} fill="none" stroke="#59606E" strokeWidth={34} /><Pes x={0} y={188} s={0.98} k="#6E7480" p={DS.apoio.pele[2]} /><path d="M130 -110 L236 -70 V216 L130 188 Z" fill="#A98A6A" /><rect x={-76} y={-196} width={152} height={72} rx={12} fill={n > 0 ? DS.cor.alerta.hex : "#F4F4F2"} /><Tx y={-142} s={52} cor={n > 0 ? "#F4F4F2" : INK}>102</Tx></g>;
/** Martelo do juiz: `q` batida 0–1. */
export const Jus: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-190} y={130} width={260} height={52} rx={14} fill="#604848" /><g transform={`translate(190 110) rotate(${46 - 46 * q}) translate(-190 -110)`}><rect x={-30} y={44} width={250} height={34} rx={15} fill="#A98A6A" /><rect x={-120} y={-16} width={110} height={142} rx={16} fill="#7A5C5C" /><path d="M-120 14 H-10 M-120 96 H-10" strokeWidth={11} /></g>{q > 0.9 ? <path d="M-220 92 L-262 66 M-206 44 L-236 4" stroke="#F4F4F2" strokeWidth={15} /> : null}</g>;
/** Parado diante da porta, com o contrato: `n` 0–1. */
export const Pdp: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pta x={150} y={192} s={1.1} k="#A98A6A" a="102" kp={n > 0 ? A.hex : "#F4F4F2"} /><Pes x={-180} y={192} s={1.0} k="#6E86B0" p={DS.apoio.pele[1]} /><Fol x={-50} y={60} s={0.44} k={A.hex} n={4} /></g>;
/** Contrato e matrícula com o mesmo número: `n` 0–2. */
export const Nms: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["contrato", "matrícula"].map((a, i) => <Fol key={a} x={-155 + i * 310} y={0} s={1.06} k={n > i ? A.hex : "#C9CDD4"} n={0}><Tx y={-130} s={38} cor={INK}>{a}</Tx><Tx y={30} s={100} cor={INK}>102</Tx>{n > i ? <Sel x={0} y={106} c r={40} /> : <path d="M-90 90 H90 M-90 126 H30" stroke="#C9CDD4" strokeWidth={15} />}</Fol>)}</g>;
/** A planta e a espelhada: `n` 0–1. */
export const Plt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[1, -1].map((d, i) => <g key={d} transform={`translate(${-150 + i * 300} 0)`} opacity={n > 0 && i ? 0.5 : 1}><rect x={-132} y={-130} width={264} height={270} fill="#F4F4F2" /><rect x={d > 0 ? -126 : 6} y={-124} width={120} height={258} fill={n > 0 && !i ? A.hex : "#C9CDD4"} strokeWidth={0} /><path d={d > 0 ? "M0 -130 V-40 M0 30 V140 M0 30 H132" : "M0 -130 V-40 M0 30 V140 M0 30 H-132"} strokeWidth={13} /><rect x={-132} y={-130} width={264} height={270} fill="none" /><Tx x={-66 * d} y={22} s={46} cor={INK}>sala</Tx>{n > 0 ? <Sel x={0} y={160} c={!i} r={34} /> : null}</g>)}</g>;
/** A vaga certa: `n` 0–1. */
export const Vag: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-286} y={-190} width={572} height={380} fill="#59606E" strokeWidth={11} /><path d="M-96 -180 V180 M96 -180 V180" stroke="#F4F4F2" strokeWidth={15} /><rect x={-82} y={-176} width={164} height={352} fill={n > 0 ? A.hex : "#8E9096"} strokeWidth={0} /><Tx y={150} s={68} cor={INK}>102</Tx><rect x={-56} y={-160} width={112} height={220} rx={34} fill="#6E86B0" /><path d="M-40 -96 H40 M-40 10 H40" strokeWidth={11} /><Tx x={-190} y={150} s={60} cor="#C9CDD4">101</Tx><Tx x={190} y={150} s={60} cor="#C9CDD4">103</Tx></g>;
/** Contar as portas a partir do elevador: `n` 0–2. */
export const Elv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-284} y={-110} width={176} height={300} fill="#8E9096" /><path d="M-196 -110 V190" strokeWidth={13} /><path d="M-220 -150 l24 -30 l24 30 Z" fill="#F4F4F2" strokeWidth={9} />{[0, 1].map((i) => <Pta key={i} x={10 + i * 194} y={190} s={0.88} k={i && n > 1 ? A.hex : "#A98A6A"} />)}{[0, 1].map((i) => <g key={i} transform={`translate(${10 + i * 194} -138)`} opacity={n > i ? 1 : 0}><circle r={44} fill={A.hex} /><Tx y={20} s={58} cor={INK}>{i + 1}</Tx></g>)}</g>;
/** Foto da porta e assinatura: `n` 0–2. */
export const Fto: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-284} y={-150} width={330} height={300} rx={30} fill="#2C3444" /><rect x={-258} y={-124} width={278} height={248} rx={10} fill="#F4F4F2" strokeWidth={9} /><Pta x={-119} y={120} s={0.7} k="#A98A6A" a="102" kp={A.hex} />{n > 0 ? <path d="M-244 -84 V-110 H-210 M6 -84 V-110 H-28" fill="none" stroke={A.hex} strokeWidth={13} /> : null}<Fol x={176} y={10} s={0.82} k="#C9CDD4" n={2}><path d="M-90 110 q22 -58 42 -10 t42 -10 t44 0 t44 0" fill="none" stroke={A.hex} strokeWidth={15} opacity={n > 1 ? 1 : 0} /><path d="M-94 134 H94" strokeWidth={9} /></Fol></g>;
/** Porta fechada com fita e o pedreiro do lado de fora: `n` 0–1. */
export const Fta: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pta x={120} y={192} s={1.16} k="#A98A6A" a="101" /><Pes x={-180} y={192} s={1.0} k="#6E7480" p={DS.apoio.pele[4]} /><path d="M-244 -14 Q-240 -66 -180 -66 Q-120 -66 -116 -14 Z M-260 -12 H-100" fill="#F4F4F2" />{n > 0 ? <path d="M0 -130 L240 150 M240 -130 L0 150" stroke={DS.cor.alerta.hex} strokeWidth={36} /> : null}</g>;
/** O piso com o número dele: `n` 0–1. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2].map((l) => [0, 1, 2, 3].map((i) => <rect key={`${l}${i}`} x={-284 + i * 142} y={-180 + l * 124} width={142} height={124} fill={n > 0 ? A.hex : (l + i) % 2 ? "#8E9096" : "#C9CDD4"} strokeWidth={10} />))}<rect x={-170} y={-70} width={340} height={144} rx={20} fill="#F4F4F2" /><Tx y={30} s={84} cor={INK}>{n > 0 ? "é seu" : "é seu?"}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_comprou - 0.35;
  const t3 = c.p_oitenta - 0.8;
  const t4 = c.p_percebeu - 0.6;
  const t5 = c.v_comparou - 0.5;
  const t6 = c.a_justica - 1.9;
  const t7 = c.a_justica + 0.7;
  const t8 = c.a_contrato - 1.5;
  const t9 = c.a_matricula - 4.3;
  const t10 = c.a_planta - 0.3;
  const t11 = c.a_vaga - 0.6;
  const t12 = c.a_engenheiro - 2.4;
  const t13 = c.a_foto - 1.2;
  const t14 = c.a_pedreiro - 2.0;
  const t15 = c.d_trocar - 0.6;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 pintou", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_reformou, c.h_vizinho], punch: [{ at: c.h_reformou, s: 1.0 }, { at: c.h_vizinho, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pin n={(t > c.h_reformou ? 1 : 0) + (t > c.h_vizinho - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="APARTAMENTO ERRADO" cor="red" size={64} />,
    },
    {
      id: "2 chave", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_comprou, c.t_chave], punch: [{ at: c.t_comprou, s: 1.0 }, { at: c.t_chave, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Chc n={t > c.t_chave + 0.6 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="CHAVE DO 101" cor="red" size={88} />,
    },
    {
      id: "3 obra", a: t3, b: t4, clima: "dados", vin: 0.8, push: 0.015, hits: [c.p_oitenta], punch: [{ at: c.p_oitenta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Obr n={t > c.p_oitenta - 0.1 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="TUDO NA OBRA" cor="red" size={88} />,
    },
    {
      id: "4 outro", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_percebeu, c.p_pessoa], punch: [{ at: c.p_percebeu, s: 1.0 }, { at: c.p_pessoa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Oco n={t > c.p_pessoa - 0.4 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.82} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="JÁ MORAVA GENTE" cor="red" size={74} />,
    },
    {
      id: "5 ninguem", a: t5, b: t6, clima: "evento", vin: 0.8, push: 0.015, hits: [c.v_comparou, c.v_papel], punch: [{ at: c.v_comparou, s: 1.0 }, { at: c.v_papel, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Chc n={(t > c.v_comparou - 0.3 ? 1 : 0) + (t > c.v_papel - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="NINGUÉM COMPAROU" cor="red" size={68} />,
    },
    {
      id: "6 justica", a: t6, b: t7, clima: "memoria", vin: 0.8, push: 0.015, hits: [c.a_justica], punch: [{ at: c.a_justica, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Jus q={prog(t, c.a_justica - 0.2, 0.25, ease.in)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="NA JUSTIÇA" size={88} />,
    },
    {
      id: "7 evitar", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [t7 + 0.3], punch: [{ at: t7 + 0.3, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t7 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={84}>Dá para evitar</Tx><Tx y={80} s={84}>em 5 minutos.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t7, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="NO DIA DA CHAVE" cor="green" size={78} />,
    },
    {
      id: "8 pare", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_contrato, c.a_porta], punch: [{ at: c.a_contrato, s: 1.0 }, { at: c.a_porta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pdp n={t > c.a_porta - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="PARE NA PORTA" size={86} />,
    },
    {
      id: "9 numeros", a: t9, b: t10, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_matricula - 2.0, c.a_matricula], punch: [{ at: c.a_matricula - 2.0, s: 1.0 }, { at: c.a_matricula, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Nms n={(t > c.a_matricula - 2.0 ? 1 : 0) + (t > c.a_matricula - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="1 E 2 · O NÚMERO" size={76} />,
    },
    {
      id: "10 planta", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_planta], punch: [{ at: c.a_planta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Plt n={t > c.a_planta + 0.9 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="3 · A PLANTA" size={90} />,
    },
    {
      id: "11 vaga", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_vaga], punch: [{ at: c.a_vaga, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Vag n={t > c.a_vaga - 0.1 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="4 · A VAGA" size={100} />,
    },
    {
      id: "12 elevador", a: t12, b: t13, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.a_engenheiro, c.a_elevador], punch: [{ at: c.a_engenheiro, s: 1.0 }, { at: c.a_elevador, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Elv n={(t > c.a_elevador - 1.3 ? 1 : 0) + (t > c.a_elevador - 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="CONTE AS PORTAS" cor="green" size={76} />,
    },
    {
      id: "13 foto", a: t13, b: t14, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_foto, c.a_foto + 0.7], punch: [{ at: c.a_foto, s: 1.0 }, { at: c.a_foto + 0.7, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fto n={(t > c.a_foto - 0.2 ? 1 : 0) + (t > c.a_foto + 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="BATEU? ASSINE" cor="green" size={88} />,
    },
    {
      id: "14 fora", a: t14, b: t15, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_pedreiro - 1.2, c.a_pedreiro], punch: [{ at: c.a_pedreiro - 1.2, s: 1.0 }, { at: c.a_pedreiro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fta n={t > c.a_pedreiro - 1.4 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="NÃO? NINGUÉM ENTRA" cor="red" size={64} />,
    },
    {
      id: "15 final", a: t15, b: tFim, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_trocar, c.d_piso], punch: [{ at: c.d_trocar, s: 1.0 }, { at: c.d_piso, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={t > c.d_piso + 0.9 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="ANTES DE QUEBRAR" cor="green" size={74} />,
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
