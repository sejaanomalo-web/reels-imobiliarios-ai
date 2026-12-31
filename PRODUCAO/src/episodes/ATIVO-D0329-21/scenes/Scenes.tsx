import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { ease, prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, type Clima, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0329-21 — "Quem vai limpar esta casa?" (grade 29/03/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Casa, balde e vassoura → vista e piso → janela alta e folhas → banheiros contados → visitar × morar → assustar × acertar → sábado e lavanderia → tanque e despensa → contar juntos → vidro que abre por dentro → preço da fachada → pergunta ao casal → casa e rotina.
 * Situação inventada, valores não informados. Fontes na Parte A do roteiro.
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
/** Casa (base em 0, ~260 × 260). */
const Lar: React.FC<{ x: number; y: number; s?: number; k: string; p?: string }> = ({ x, y, s = 1, k, p = "#8E9096" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-104} y={-140} width={208} height={140} fill={k} /><path d="M-136 -134 L0 -244 L136 -134 Z" fill="#59606E" /><rect x={-24} y={-84} width={56} height={84} fill={p} strokeWidth={10} /><rect x={-82} y={-104} width={42} height={42} fill="#C9CDD4" strokeWidth={9} /></g>;
/** Vassoura (base em 0, ~110 × 330): `k` cerdas. */
const Vss: React.FC<{ x: number; y: number; s?: number; k: string; r?: number }> = ({ x, y, s = 1, k, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M0 -100 V-330" stroke={INK} strokeWidth={36} /><path d="M0 -100 V-326" stroke="#C9CDD4" strokeWidth={14} /><path d="M-28 -112 H28 L62 0 H-62 Z" fill={k} /><path d="M-20 -30 V-6 M20 -30 V-6 M0 -44 V-6" strokeWidth={8} /></g>;
/** Balde (base em 0, ~150 × 130). */
const Bld: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-66 -106 Q0 -190 66 -106" fill="none" stroke="#C9CDD4" strokeWidth={13} /><path d="M-76 -110 H76 L56 0 H-56 Z" fill={k} /><path d="M-70 -76 H70" strokeWidth={9} /></g>;
/** Vaso sanitário (base em 0, ~110 × 160). */
const Vso: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-52} y={-160} width={56} height={86} rx={10} fill={k} /><path d="M-52 -76 H62 Q66 -30 22 -22 L30 0 H-34 L-32 -26 Q-52 -40 -52 -76 Z" fill={k} /><path d="M-56 -78 H66" strokeWidth={17} /></g>;
/** Casa com balde e vassoura: `n` 0–2. */
export const Lmp: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-336 190 H336" stroke="#C9CDD4" strokeWidth={18} /><Lar x={-150} y={186} s={1.4} k={n > 0 ? "#F4F4F2" : "#C9CDD4"} /><g opacity={n > 1 ? 1 : 0.35}><Vss x={148} y={184} s={1.06} k={n > 1 ? A.hex : "#8E9096"} r={8} /><Bld x={270} y={184} s={0.86} k={n > 1 ? A.hex : "#8E9096"} /></g></g>;
/** Vista e piso claro: `n` 0–2. */
export const Vst: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4}><rect x={-336} y={-190} width={320} height={376} rx={18} fill="#59606E" /><path d="M-336 90 L-250 -40 L-180 40 L-110 -70 L-16 80 V168 Q-16 186 -34 186 H-318 Q-336 186 -336 168 Z" fill={n > 0 ? A.hex : "#C9CDD4"} /><circle cx={-82} cy={-122} r={34} fill="#F4F4F2" /><path d="M-176 -190 V186" strokeWidth={15} /></g><g opacity={n > 1 ? 1 : 0.38}><path d="M100 -130 H252 L336 186 H16 Z" fill="#F4F4F2" /><path d="M70 -20 H282 M42 84 H310 M150 -130 L122 186 M206 -130 L232 186" strokeWidth={9} stroke="#8E9096" /><path d="M176 -86 V66 M100 -10 H252" stroke={n > 1 ? A.hex : "#C9CDD4"} strokeWidth={20} /><path d="M128 -58 L224 38 M224 -58 L128 38" stroke={n > 1 ? A.hex : "#C9CDD4"} strokeWidth={9} /></g></g>;
/** Janela de cinco metros e árvores com folhas: `n` 0–2. */
export const Jna: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.42}><rect x={-320} y={-200} width={170} height={390} rx={10} fill={n > 0 ? "#F4F4F2" : "#C9CDD4"} /><path d="M-235 -200 V190 M-320 -70 H-150 M-320 60 H-150" strokeWidth={11} /><path d="M-116 -196 V186 M-140 -196 H-92 M-140 186 H-92" stroke={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} strokeWidth={15} /><Tx x={-42} y={16} s={62} cor={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"}>5 m</Tx></g><g opacity={n > 1 ? 1 : 0.38}>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${78 + i * 110} 60)`}><path d="M0 60 V-60" stroke="#8E9096" strokeWidth={20} /><ellipse cy={-110} rx={50} ry={76} fill={n > 1 ? "#F4F4F2" : "#C9CDD4"} /></g>)}{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} transform={`translate(${46 + i * 40} ${148 + (i % 3) * 18}) rotate(${i * 47})`} d="M-18 0 Q0 -18 18 0 Q0 18 -18 0 Z" fill={n > 1 ? DS.cor.alerta.hex : "#8E9096"} strokeWidth={7} />)}</g></g>;
/** Banheiros contados: `n` 0–4. */
export const Bnh: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${-252 + i * 168} 0)`} opacity={n > i ? 1 : 0.3}><Vso x={0} y={76} s={1.18} k="#F4F4F2" /><circle cy={140} r={44} fill={n > i ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx y={161} s={58} cor={INK}>{String(i + 1)}</Tx></g>)}</g>;
/** Visitar × morar: `n` 0–2. */
export const Mor: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["visita", "mora"].map((a, i) => <g key={a} transform={`translate(${-174 + i * 348} 0)`} opacity={n > i ? 1 : 0.38}><rect x={-160} y={-196} width={320} height={384} rx={20} fill={i ? "#59606E" : "#F4F4F2"} />{i ? <><Vss x={-44} y={66} s={0.68} k={n > 1 ? A.hex : "#8E9096"} r={-8} /><Bld x={70} y={66} s={0.72} k={n > 1 ? A.hex : "#8E9096"} /></> : <><path d="M-108 -50 Q0 -148 108 -50 Q0 48 -108 -50 Z" fill="#C9CDD4" /><circle cy={-50} r={34} fill={INK} strokeWidth={0} /></>}<rect x={-128} y={90} width={256} height={80} rx={16} fill={n > i ? (i ? A.hex : "#8E9096") : "#C9CDD4"} /><Tx y={148} s={58} cor={INK}>{a}</Tx></g>)}</g>;
/** Assustar não, acertar sim: `n` 0–2. */
export const Acr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["assustar", "acertar"].map((a, i) => <g key={a} transform={`translate(0 ${-96 + i * 192})`} opacity={n > i ? 1 : 0.38}><rect x={-320} y={-76} width={640} height={152} rx={26} fill={n > i ? (i ? A.hex : "#C9CDD4") : "#8E9096"} /><circle cx={-236} r={46} fill="#F4F4F2" strokeWidth={9} /><path d={i ? "M-258 2 l17 18 l30 -38" : "M-254 -18 l36 36 M-218 -18 l-36 36"} fill="none" strokeWidth={16} /><Tx x={54} y={28} s={82} cor={INK}>{a}</Tx></g>)}</g>;
/** Sábado dele e a lavanderia: `n` 0–2. */
export const Sab: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4}><rect x={-336} y={-150} width={310} height={336} rx={22} fill="#F4F4F2" /><path d="M-336 -46 V-128 Q-336 -150 -314 -150 H-48 Q-26 -150 -26 -128 V-46 Z" fill={n > 0 ? A.hex : "#C9CDD4"} /><path d="M-262 -180 V-128 M-100 -180 V-128" strokeWidth={18} /><Tx x={-181} y={-68} s={66} cor={INK}>sábado</Tx><Vss x={-181} y={166} s={0.56} k={n > 0 ? A.hex : "#8E9096"} r={10} /></g><g opacity={n > 1 ? 1 : 0.35}><rect x={26} y={-190} width={310} height={376} rx={24} fill={n > 1 ? "#F4F4F2" : "#C9CDD4"} /><path d="M26 -104 H336" strokeWidth={11} /><circle cx={82} cy={-148} r={18} fill="#8E9096" strokeWidth={8} /><path d="M140 -148 H296" stroke="#8E9096" strokeWidth={18} /><circle cx={181} cy={40} r={112} fill="#8E9096" /><circle cx={181} cy={40} r={78} fill={n > 1 ? A.hex : "#59606E"} /><path d="M112 44 q34 -26 68 0 t70 0" fill="none" strokeWidth={11} /></g></g>;
/** Tanque e despensa: `n` 0–2. */
export const Aju: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["tanque", "despensa"].map((a, i) => <g key={a} transform={`translate(${-174 + i * 348} 0)`} opacity={n > i ? 1 : 0.35}>{i ? <><rect x={-150} y={-196} width={300} height={272} rx={14} fill="#59606E" /><path d="M-150 -104 H150 M-150 -14 H150" strokeWidth={13} />{[0, 1, 2, 3, 4, 5].map((q) => <rect key={q} x={-124 + (q % 3) * 88} y={(q < 3 ? -170 : -78)} width={62} height={(q < 3 ? 60 : 58)} rx={8} fill={q % 2 ? "#F4F4F2" : n > 1 ? A.hex : "#8E9096"} strokeWidth={9} />)}<rect x={-124} y={4} width={248} height={58} rx={10} fill="#C9CDD4" strokeWidth={9} /></> : <><path d="M0 -196 V-128 H-40" fill="none" stroke={INK} strokeWidth={40} /><path d="M0 -196 V-128 H-40" fill="none" stroke="#C9CDD4" strokeWidth={18} /><path d="M-150 -76 H150 L126 76 H-126 Z" fill="#F4F4F2" /><path d="M-116 -46 H116 L104 -6 H-104 Z" fill={n > 0 ? A.hex : "#C9CDD4"} strokeWidth={9} /></>}<rect x={-150} y={98} width={300} height={90} rx={18} fill={n > i ? A.hex : "#C9CDD4"} /><Tx y={161} s={58} cor={INK}>{a}</Tx></g>)}</g>;
/** Contagem feita pelos dois: `n` 0–3. */
export const Ctm: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-200} width={600} height={396} rx={22} fill="#F4F4F2" />{["banheiros", "vidros", "quintal"].map((a, i) => <g key={a} transform={`translate(0 ${-126 + i * 124})`} opacity={n > i ? 1 : 0.35}><rect x={-264} y={-42} width={84} height={84} rx={16} fill={n > i ? A.hex : "#C9CDD4"} /><path d="M-244 2 l16 17 l28 -36" fill="none" strokeWidth={15} opacity={n > i ? 1 : 0} /><text x={-140} y={24} textAnchor="start" fontFamily={F.sans} fontWeight={800} fontSize={70} fill={INK} stroke="none">{a}</text></g>)}</g>;
/** Vidro alto que abre por dentro: `n` 0–1. */
export const Vdr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-200} width={250} height={396} rx={12} fill="#59606E" /><g transform={`translate(-300 0) scale(${1 - 0.42 * n} 1)`}><rect x={0} y={-176} width={226} height={348} rx={8} fill={n > 0 ? A.hex : "#C9CDD4"} /><path d="M50 -120 L160 -20 M50 -30 L120 34" stroke="#F4F4F2" strokeWidth={14} /></g><path d="M40 0 H-40 m32 -34 l-34 34 l34 34" fill="none" stroke={n > 0 ? A.hex : "#8E9096"} strokeWidth={20} /><g opacity={n > 0 ? 1 : 0.4}><rect x={66} y={-92} width={270} height={184} rx={22} fill={n > 0 ? "#F4F4F2" : "#C9CDD4"} /><Tx x={201} y={-14} s={58} cor={INK}>abre por</Tx><Tx x={201} y={54} s={58} cor={INK}>dentro?</Tx></g></g>;
/** Lavagem da fachada com preço: `n` 0–2. */
export const Fch: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-200} width={300} height={390} rx={10} fill="#F4F4F2" />{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <rect key={i} x={-268 + (i % 3) * 88} y={-168 + Math.floor(i / 3) * 118} width={60} height={76} rx={6} fill="#59606E" strokeWidth={9} />)}<path d="M-222 -200 V10 M-78 -200 V10" stroke={INK} strokeWidth={9} /><g transform="translate(-150 60)"><rect x={-112} y={-50} width={224} height={62} rx={12} fill={n > 0 ? A.hex : "#8E9096"} /><circle cy={-120} r={30} fill={DS.apoio.pele[1]} /><path d="M-42 -50 Q-42 -88 0 -88 Q42 -88 42 -50 Z" fill="#59606E" /></g><g opacity={n > 1 ? 1 : 0.35}><path d="M40 -70 H270 L336 0 L270 70 H40 Z" fill={n > 1 ? A.hex : "#C9CDD4"} /><circle cx={282} cy={0} r={13} fill="#F4F4F2" strokeWidth={8} /><Tx x={154} y={27} s={76} cor={INK}>R$ ?</Tx></g></g>;
/** Casa bonita e casa que cabe na semana: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={-172} y={186} s={1.3} k={n > 0 ? "#F4F4F2" : "#C9CDD4"} p={n > 1 ? A.hex : "#8E9096"} /><g opacity={n > 1 ? 1 : 0.4}><rect x={40} y={-150} width={296} height={336} rx={22} fill="#F4F4F2" /><path d="M40 -46 V-128 Q40 -150 62 -150 H314 Q336 -150 336 -128 V-46 Z" fill={n > 1 ? A.hex : "#C9CDD4"} /><path d="M112 -180 V-128 M264 -180 V-128" strokeWidth={18} /><Tx x={188} y={-70} s={60} cor={INK}>semana</Tx><path d="M112 68 l52 56 l100 -122" fill="none" stroke={INK} strokeWidth={46} /><path d="M112 68 l52 56 l100 -122" fill="none" stroke={n > 1 ? A.hex : "#8E9096"} strokeWidth={24} /></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_vista - 2.4;
  const t3 = c.p_janela - 1.9;
  const t4 = c.p_banheiros - 1.4;
  const t5 = c.v_visitava - 0.9;
  const t6 = c.a_assustar - 1.0;
  const t7 = c.a_sabado - 1.2;
  const t8 = c.a_ajuda - 0.5;
  const t9 = c.a_contem - 2.6;
  const t10 = c.a_vidro - 0.6;
  const t11 = c.a_fachada - 1.6;
  const t12 = c.a_casal - 1.3;
  const t13 = c.d_bonita - 0.7;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 pergunta", a: 0, b: t2, clima: "pergunta", vin: 0.74, push: 0.015, hits: [c.h_visita, c.h_limpar], punch: [{ at: c.h_visita, s: 1.0 }, { at: c.h_limpar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lmp n={(t > 0.5 ? 1 : 0) + (t > c.h_limpar - 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="QUEM VAI LIMPAR?" size={72} />,
    },
    {
      id: "2 vista", a: t2, b: t3, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.t_vista, c.t_claro], punch: [{ at: c.t_vista, s: 1.0 }, { at: c.t_claro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Vst n={(t > c.t_vista - 0.3 ? 1 : 0) + (t > c.t_claro - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="ELE SÓ OLHA A VISTA" cor="green" size={64} />,
    },
    {
      id: "3 janela", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_janela, c.p_arvores], punch: [{ at: c.p_janela, s: 1.0 }, { at: c.p_arvores, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Jna n={(t > c.p_janela - 0.3 ? 1 : 0) + (t > c.p_arvores - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="AÍ, ELE PARA" cor="red" size={86} />,
    },
    {
      id: "4 banheiros", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_banheiros], punch: [{ at: c.p_banheiros, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Bnh n={Math.floor(4.9 * prog(t, t4 + 0.1, 1.5, ease.linear))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="E COMEÇA A CONTAR" cor="red" size={68} />,
    },
    {
      id: "5 mora", a: t5, b: t6, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.v_visitava, c.v_morando], punch: [{ at: c.v_visitava, s: 1.0 }, { at: c.v_morando, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mor n={(t > c.v_visitava - 0.3 ? 1 : 0) + (t > c.v_morando - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="O QUE MUDOU?" size={84} />,
    },
    {
      id: "6 acertar", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_assustar], punch: [{ at: c.a_assustar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Acr n={(t > c.a_assustar - 0.2 ? 1 : 0) + (t > c.a_assustar + 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="A IDEIA É" size={90} />,
    },
    {
      id: "7 sabado", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_sabado, c.a_lavanderia], punch: [{ at: c.a_sabado, s: 1.0 }, { at: c.a_lavanderia, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sab n={(t > c.a_sabado - 0.4 ? 1 : 0) + (t > c.a_lavanderia - 0.1 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="ELE MESMO?" cor="green" size={86} />,
    },
    {
      id: "8 ajuda", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_ajuda], punch: [{ at: c.a_ajuda, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Aju n={(t > c.a_ajuda + 0.5 ? 1 : 0) + (t > c.a_ajuda + 1.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="ALGUÉM AJUDA?" cor="green" size={78} />,
    },
    {
      id: "9 contem", a: t9, b: t10, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_contem], punch: [{ at: c.a_contem, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ctm n={(t > c.a_contem + 0.5 ? 1 : 0) + (t > c.a_contem + 1.4 ? 1 : 0) + (t > c.a_contem + 2.1 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="CONTEM JUNTOS" size={78} />,
    },
    {
      id: "10 vidro", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_vidro], punch: [{ at: c.a_vidro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Vdr n={prog(t, c.a_vidro - 0.1, 0.5) > 0.5 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="LEVE A RESPOSTA" size={74} />,
    },
    {
      id: "11 fachada", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_fachada], punch: [{ at: c.a_fachada, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fch n={(t > t11 + 0.2 ? 1 : 0) + (t > c.a_fachada - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="E O PREÇO ANTES" size={74} />,
    },
    {
      id: "12 casal", a: t12, b: t13, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_casal], punch: [{ at: c.a_casal, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t12 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={86}>Como vocês</Tx><Tx y={80} s={86}>cuidam da casa?</Tx></Balao></Pop><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><Personagem t={t} x={330} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0.5} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={VIS.comprador} seed={5} humor="feliz" olhar={-0.5} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="PERGUNTE AOS DOIS" cor="green" size={68} />,
    },
    {
      id: "13 rotina", a: t13, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_bonita, c.d_rotina], punch: [{ at: c.d_bonita, s: 1.0 }, { at: c.d_rotina, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_bonita - 0.3 ? 1 : 0) + (t > c.d_rotina - 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t13, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="CABE NA ROTINA?" cor="green" size={74} />,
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
