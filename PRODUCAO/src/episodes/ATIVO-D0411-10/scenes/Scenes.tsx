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
 * ATIVO-D0411-10 — "A festa foi do inquilino. A multa, do dono" (grade 11/04/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Festa e multa → três da manhã → dono no boleto → um faz, outro é cobrado → regras com a chave → síndico → aviso aos dois → prazo → ouvir → sem defesa → contrato e recibo → primeiro sábado.
 * Prédio e pessoas inventados. Fontes na Parte A do roteiro.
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
/** Prédio com nove janelas (base em 0, 280 × 400): `j` janela acesa, `c` cor dela. */
const Prd: React.FC<{ x: number; y: number; s?: number; k?: string; j?: number; c?: string }> = ({ x, y, s = 1, k = "#6E86B0", j = -1, c = A.hex }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-140} y={-400} width={280} height={400} rx={10} fill={k} />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={-112 + (i % 3) * 80} y={-366 + Math.floor(i / 3) * 94} width={64} height={64} rx={6} fill={i === j ? c : "#2C3444"} strokeWidth={9} />)}<rect x={-34} y={-84} width={68} height={84} rx={6} fill="#C9CDD4" /></g>;
/** Papel de multa (centro em 0, 250 × 320): `k` cor do alto. */
const Mul: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-125} y={-160} width={250} height={320} rx={16} fill="#F4F4F2" /><rect x={-125} y={-160} width={250} height={92} rx={16} fill={k} /><Tx y={-92} s={62} cor={INK}>multa</Tx><path d="M-84 -24 H84 M-84 28 H84" stroke="#C9CDD4" strokeWidth={16} /><Tx y={122} s={66} cor={INK}>R$</Tx></g>;
/** Página de regras (centro em 0, 250 × 320): `n` linhas marcadas. */
const Rgs: React.FC<{ x: number; y: number; s?: number; n: number; a?: boolean }> = ({ x, y, s = 1, n, a }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-125} y={-160} width={250} height={320} rx={16} fill="#F4F4F2" /><rect x={-125} y={-160} width={250} height={80} rx={16} fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx y={-102} s={54} cor={INK}>regras</Tx>{[0, 1, 2].map((i) => <g key={i}><circle cx={-86} cy={-40 + i * 48} r={11} fill={n > i ? A.hex : "#C9CDD4"} strokeWidth={6} /><path d={`M-58 ${-40 + i * 48} H84`} stroke="#C9CDD4" strokeWidth={14} /></g>)}{a ? <path d="M-60 126 q20 -44 38 -6 t38 -8 t44 -4" fill="none" strokeWidth={12} /> : <path d="M-70 132 H70" stroke="#8E9096" strokeWidth={8} />}</g>;
/** Celular (centro em 0, 220 × 380). */
const Cel: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode }> = ({ x, y, s = 1, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-110} y={-190} width={220} height={380} rx={30} fill="#2C3444" /><rect x={-92} y={-158} width={184} height={316} rx={12} fill="#F4F4F2" strokeWidth={9} />{children}</g>;
/** Janela em festa e a multa: `n` 0–1, `w` onda do som. */
export const Fst: React.FC<{ n: number; w: number }> = ({ n, w }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Prd x={-150} y={194} j={5} c={DS.cor.alerta.hex} />{[0, 1, 2].map((i) => <path key={i} d={`M${2 + i * 34} ${-150 - i * 24} Q${34 + i * 44} -112 ${2 + i * 34} ${-74 + i * 24}`} fill="none" stroke={DS.cor.alerta.hex} strokeWidth={15} opacity={(w + i) % 3 < 1.6 ? 1 : 0.35} />)}<g opacity={n > 0 ? 1 : 0.25}><Mul x={204} y={34} s={0.98} k={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} /></g></g>;
/** Três da manhã: `n` 0–1. */
export const Tre: React.FC<{ n: number; w: number }> = ({ n, w }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-200} width={360} height={394} rx={16} fill={DS.cor.alerta.hex} />{[0, 1, 2].map((i) => <g key={i} transform={`translate(${-222 + i * 102} ${190 - 16 * Math.abs(Math.sin(w * 2 + i))})`}><Pes x={0} y={0} s={0.64} k={["#2F3F66", "#59606E", "#6E86B0"][i]} p={DS.apoio.pele[i + 1]} /></g>)}<path d="M-250 -96 V-166 L-196 -178 V-108 M-96 -110 V-170 M0 -90 V-160 L-46 -150" fill="none" strokeWidth={11} />{[[-262, -92], [-208, -104], [-108, -106], [-12, -86]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx={15} ry={11} fill={INK} stroke="none" />)}<g transform="translate(196 -92)"><circle r={98} fill="#F4F4F2" /><path d="M0 0 V-66 M0 0 H48" strokeWidth={16} /></g><g opacity={n > 0 ? 1 : 0.25}><rect x={90} y={52} width={214} height={130} rx={18} fill={n > 0 ? "#F4F4F2" : "#C9CDD4"} /><Tx x={197} y={136} s={60} cor={n > 0 ? DS.cor.alerta.hex : INK}>multa</Tx></g></g>;
/** O dono descobre no boleto: `n` 0–2. */
export const Bol: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4}><rect x={-296} y={-150} width={300} height={336} rx={16} fill="#F4F4F2" /><Tx x={-146} y={-84} s={60} cor={INK}>boleto</Tx><path d="M-250 -46 H-44" stroke="#C9CDD4" strokeWidth={14} /><rect x={-260} y={-8} width={228} height={64} rx={10} fill={DS.cor.alerta.hex} strokeWidth={8} /><Tx x={-146} y={40} s={48} cor={INK}>+ multa</Tx>{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-244 + i * 18} 96 V156`} strokeWidth={i % 3 ? 6 : 11} />)}</g><Pes x={180} y={190} s={1.16} k="#59606E" p={DS.apoio.pele[2]} /><g opacity={n > 1 ? 1 : 0}><path d="M146 -56 L172 -44 M214 -56 L188 -44" strokeWidth={11} /><g transform="translate(260 -150)"><circle r={52} fill={DS.cor.alerta.hex} /><Tx y={26} s={76} cor={INK}>!</Tx></g></g></g>;
/** Quem faz × quem é cobrado: `n` 0–2. */
export const Udo: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["faz barulho", "é cobrado"].map((a, i) => <g key={a} transform={`translate(${-174 + i * 348} 0)`} opacity={n > i ? 1 : 0.35}><Cd x={0} w={326} h={400} k={n > i ? "#F4F4F2" : "#C9CDD4"} /><Pes x={-50} y={104} s={0.9} k={i ? "#59606E" : "#6E86B0"} p={DS.apoio.pele[i ? 2 : 4]} />{i ? <Mul x={92} y={-60} s={0.46} k={DS.cor.alerta.hex} /> : <g transform="translate(88 -40)"><rect x={-42} y={-74} width={84} height={148} rx={12} fill="#2C3444" /><circle cy={-34} r={18} fill="#C9CDD4" strokeWidth={8} /><circle cy={30} r={28} fill={DS.cor.alerta.hex} strokeWidth={9} /></g>}<Tx y={168} s={50} cor={INK}>{a}</Tx></g>)}</g>;
/** Regras junto com a chave: `n` 0–2. */
export const Rgr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-180 -10) rotate(-20)"><circle cy={-96} r={72} fill="#C9CDD4" /><circle cy={-112} r={22} fill="#59606E" strokeWidth={10} /><path d="M-18 -26 H18 V160 H-18 Z M18 96 H58 V124 H18 M18 40 H46 V66 H18" fill="#C9CDD4" /></g><path d="M-30 -14 V46 M-60 16 H0" stroke="#F4F4F2" strokeWidth={20} /><g opacity={n > 0 ? 1 : 0.35}><Rgs x={170} y={0} s={1.2} n={n > 0 ? 3 : 0} a={n > 1} /></g></g>;
/** Telefone de quem mora vai para o síndico: `n` 0–1. */
export const Snd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Cel x={-190} y={0} s={1.02}><g transform="translate(0 -58)"><Pes x={0} y={58} s={0.44} k="#6E86B0" p={DS.apoio.pele[4]} /></g><Tx y={64} s={42} cor={INK}>apto 52</Tx><path d="M-62 104 H62" stroke={A.hex} strokeWidth={16} /></Cel><path d="M-44 0 H40 m-34 -34 l34 34 l-34 34" fill="none" stroke={n > 0 ? A.hex : "#8E9096"} strokeWidth={22} /><g opacity={n > 0 ? 1 : 0.4}><Pes x={186} y={96} s={1.08} k="#2F3F66" p={DS.apoio.pele[3]} /><Tx x={186} y={176} s={62} cor="#F4F4F2">síndico</Tx></g></g>;
/** A multa vai para os dois: `n` 0–2. */
export const Dsd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Mul x={0} y={-46} s={0.86} k={DS.cor.alerta.hex} />{["dono", "inquilino"].map((a, i) => <g key={a} transform={`translate(${i ? 214 : -214} 0)`} opacity={n > i ? 1 : 0.35}><Pes x={0} y={114} s={0.88} k={i ? "#6E86B0" : "#59606E"} p={DS.apoio.pele[i ? 4 : 2]} /><Tx y={180} s={52} cor="#F4F4F2">{a}</Tx>{n > i ? <Sel x={i ? 62 : -62} y={-120} c r={38} /> : null}</g>)}<Tx y={180} s={48} cor={n > 1 ? A.hex : "#8E9096"}>hoje</Tx></g>;
/** Prazo de defesa: `p` 0–1 dias passando. */
export const Pzo: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-270} y={-200} width={540} height={396} rx={22} fill="#F4F4F2" /><rect x={-270} y={-200} width={540} height={90} rx={22} fill={DS.cor.alerta.hex} /><Tx y={-134} s={62} cor={INK}>defesa até</Tx>{Array.from({ length: 10 }, (_, i) => <g key={i}><rect x={-232 + (i % 5) * 96} y={-72 + Math.floor(i / 5) * 122} width={80} height={96} rx={10} fill={i === 9 ? DS.cor.alerta.hex : "#C9CDD4"} strokeWidth={8} />{p * 9 > i && i < 9 ? <path d={`M${-216 + (i % 5) * 96} ${-52 + Math.floor(i / 5) * 122} l48 56 m0 -56 l-48 56`} strokeWidth={10} /> : null}</g>)}</g>;
/** O vídeo do inquilino: `n` 0–1. */
export const Vdo: React.FC<{ n: number }> = ({ n }) => <g><g opacity={n > 0 ? 1 : 0.3}><rect x={-160} y={-84} width={320} height={176} rx={20} fill={n > 0 ? A.hex : "#C9CDD4"} stroke={INK} strokeWidth={12} /><path d="M-34 -48 L48 4 L-34 56 Z" fill="#F4F4F2" stroke={INK} strokeWidth={11} strokeLinejoin="round" /></g></g>;
/** Sem defesa, cai na Justiça: `n` 0–1. */
export const Jst: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Mul x={-150} y={10} s={1.14} k={n > 0 ? "#8E9096" : DS.cor.alerta.hex} />{n > 0 ? <path d="M-300 170 L0 -160" stroke={DS.cor.alerta.hex} strokeWidth={30} /> : null}<g transform={`translate(196 60) rotate(${n > 0 ? 0 : -34})`}><rect x={-96} y={-150} width={150} height={96} rx={14} fill="#A98A6A" /><path d="M-20 -54 V80" stroke={INK} strokeWidth={38} /><path d="M-20 -54 V80" stroke="#A98A6A" strokeWidth={20} /></g><rect x={96} y={150} width={200} height={42} rx={12} fill="#59606E" /></g>;
/** Caminho do dinheiro: `n` 0–2. */
export const Rcb: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Prd x={-222} y={110} s={0.66} /><Pes x={0} y={110} s={0.88} k="#59606E" p={DS.apoio.pele[2]} /><Pes x={222} y={110} s={0.88} k="#6E86B0" p={DS.apoio.pele[4]} />{["prédio", "dono", "inquilino"].map((a, i) => <Tx key={a} x={-222 + i * 222} y={182} s={48} cor="#F4F4F2">{a}</Tx>)}<g opacity={n > 0 ? 1 : 0.25}><path d="M-10 -120 Q-84 -196 -160 -168 m46 -34 l-46 34 l38 42" fill="none" stroke={n > 0 ? A.hex : "#8E9096"} strokeWidth={18} /></g><g opacity={n > 1 ? 1 : 0.25}><path d="M214 -120 Q120 -230 26 -140 m4 -58 l-4 58 l58 2" fill="none" stroke={n > 1 ? A.hex : "#8E9096"} strokeWidth={18} /><rect x={62} y={-66} width={98} height={112} rx={10} fill={n > 1 ? A.hex : "#C9CDD4"} strokeWidth={9} /><Tx x={111} y={8} s={46} cor={INK}>R$</Tx></g></g>;
/** Regras no primeiro dia, sábado tranquilo: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4}><Rgs x={-170} y={0} s={1.16} n={n > 0 ? 3 : 0} a={n > 0} />{n > 0 ? <Sel x={-40} y={140} c r={50} /> : null}</g><g opacity={n > 1 ? 1 : 0.35}><Prd x={180} y={194} s={0.88} j={5} c={n > 1 ? A.hex : "#2C3444"} /><path d="M40 -196 a44 44 0 1 0 40 66 a36 36 0 1 1 -40 -66 Z" fill="#F4F4F2" strokeWidth={9} /></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_alto - 0.75;
  const t3 = c.p_cidade - 1.3;
  const t4 = c.v_barulho - 0.5;
  const t5 = c.a_regras - 3.9;
  const t6 = c.a_sindico - 0.8;
  const t7 = c.a_dois - 1.6;
  const t8 = c.a_defender - 1.3;
  const t9 = c.a_ouca - 1.0;
  const t10 = c.a_caiu - 2.0;
  const t11 = c.a_contrato - 1.0;
  const t12 = c.d_regra - 0.15;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 festa", a: 0, b: t2, clima: "tensao", vin: 0.74, push: 0.015, hits: [c.h_festa, c.h_multa], punch: [{ at: c.h_festa, s: 1.0 }, { at: c.h_multa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fst n={t > c.h_multa - 0.4 ? 1 : 0} w={t * 5} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="DE QUEM É A MULTA?" cor="red" size={64} />,
    },
    {
      id: "2 tres", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_alto, c.t_multou], punch: [{ at: c.t_alto, s: 1.0 }, { at: c.t_multou, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tre n={t > c.t_multou - 0.4 ? 1 : 0} w={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="3 DA MANHÃ" cor="red" size={92} />,
    },
    {
      id: "3 boleto", a: t3, b: t4, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_cidade, c.p_furioso], punch: [{ at: c.p_cidade, s: 1.0 }, { at: c.p_furioso, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Bol n={(t > c.p_cidade + 1.0 ? 1 : 0) + (t > c.p_furioso - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="SÓ NO BOLETO" size={82} />,
    },
    {
      id: "4 umeoutro", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.v_barulho, c.v_cobrar], punch: [{ at: c.v_barulho, s: 1.0 }, { at: c.v_cobrar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Udo n={(t > c.v_barulho - 0.3 ? 1 : 0) + (t > c.v_cobrar - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="NÃO É O MESMO" size={76} />,
    },
    {
      id: "5 regras", a: t5, b: t6, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_regras, c.a_assinatura], punch: [{ at: c.a_regras, s: 1.0 }, { at: c.a_assinatura, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rgr n={(t > c.a_regras - 0.4 ? 1 : 0) + (t > c.a_assinatura - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t5, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="1 · JUNTO DA CHAVE" cor="green" size={68} />,
    },
    {
      id: "6 sindico", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_sindico], punch: [{ at: c.a_sindico, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Snd n={t > c.a_sindico - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="2 · QUEM MORA ALI" size={68} />,
    },
    {
      id: "7 dois", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_dois], punch: [{ at: c.a_dois, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dsd n={(t > c.a_dois - 0.5 ? 1 : 0) + (t > c.a_dois - 0.1 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="3 · AVISE OS DOIS" size={70} />,
    },
    {
      id: "8 prazo", a: t8, b: t9, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_defender], punch: [{ at: c.a_defender, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pzo p={prog(t, c.a_defender - 0.7, 1.8)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="TEM PRAZO" cor="red" size={96} />,
    },
    {
      id: "9 ouca", a: t9, b: t10, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.a_ouca, c.a_video], punch: [{ at: c.a_ouca, s: 1.0 }, { at: c.a_video, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={c.a_ouca - 0.2} x={540} y={570}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={74}>Você estava</Tx><Tx y={80} s={74}>em casa?</Tx></Balao></Pop><g transform="translate(540 806) scale(0.74)"><Vdo n={t > c.a_video - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="4 · OUÇA ANTES" size={78} />,
    },
    {
      id: "10 justica", a: t10, b: t11, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_caiu], punch: [{ at: c.a_caiu, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Jst n={t > c.a_caiu - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="SEM DEFESA, CAI" cor="red" size={74} />,
    },
    {
      id: "11 recibo", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_contrato, c.a_recibo], punch: [{ at: c.a_contrato, s: 1.0 }, { at: c.a_recibo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rcb n={(t > c.a_contrato + 1.6 ? 1 : 0) + (t > c.a_recibo - 1.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="OLHE O CONTRATO" size={72} />,
    },
    {
      id: "12 final", a: t12, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_regra, c.d_sabado], punch: [{ at: c.d_regra, s: 1.0 }, { at: c.d_sabado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_regra - 0.2 ? 1 : 0) + (t > c.d_sabado - 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="NO PRIMEIRO DIA" cor="green" size={74} />,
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
