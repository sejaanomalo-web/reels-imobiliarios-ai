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
 * ATIVO-D0330-21 — "A sala que não tem parede" (grade 30/03/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Sala enorme e televisão no ar → vidro, varanda, corredor e cozinha tomam os quatro lados → móvel empurrado → régua do chão × parede → giro no meio da sala → sem porta, janela, passagem → parede de três metros → cama → duas saídas → planta com móveis → pergunta → lugar escolhido → metro × parede.
 * Planta e situação inventadas. Fontes na Parte A do roteiro.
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
/** Televisão (centro em 0, ~230 × 170): `k` tela. */
const Tel: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-44 92 H44 M0 66 V92" strokeWidth={16} /><rect x={-114} y={-76} width={228} height={144} rx={14} fill="#59606E" /><rect x={-92} y={-54} width={184} height={100} rx={6} fill={k} strokeWidth={9} /></g>;
/** Sofá de frente (base em 0, ~280 × 140): `k` tecido. */
const Sof: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-112} y={-138} width={224} height={92} rx={22} fill={k} /><rect x={-140} y={-92} width={56} height={84} rx={18} fill={k} /><rect x={84} y={-92} width={56} height={84} rx={18} fill={k} /><rect x={-90} y={-62} width={180} height={54} rx={12} fill={k} /><path d="M-104 -4 V12 M104 -4 V12" strokeWidth={16} /></g>;
/** Boneco visto de cima. */
const Cim: React.FC<{ k: string }> = ({ k }) => <g><ellipse rx={52} ry={30} fill="#2C3E66" /><circle r={26} fill={k} strokeWidth={10} /></g>;
/** Sala larga com a televisão no ar: `n` 0–2. */
export const Sal: React.FC<{ n: number; y?: number }> = ({ n, y = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-336 190 L-206 60 H206 L336 190 Z" fill={n > 0 ? "#C9CDD4" : "#8E9096"} /><path d="M-336 -196 L-206 -120 H206 L336 -196 M-206 -120 V60 M206 -120 V60" fill="none" stroke="#C9CDD4" strokeWidth={15} /><path d="M-250 126 H250 M-120 60 L-196 190 M0 60 V190 M120 60 L196 190" stroke="#8E9096" strokeWidth={9} /><g opacity={n > 1 ? 1 : 0.4}><Tel x={-40} y={-30 + y} s={0.98} k={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx x={146} y={14 + y} s={124} cor={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"}>?</Tx></g></g>;
/** Quatro lados tomados, vistos de cima: `n` 0–4. */
export const Qtr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-150} y={-132} width={300} height={262} fill="#F4F4F2" strokeWidth={0} />{["vidro", "varanda", "corredor", "cozinha"].map((a, i) => { const on = n > i, k = on ? DS.cor.alerta.hex : "#C9CDD4"; const P: [number, number, number, number][] = [[-150, -152, 300, 40], [130, -132, 40, 262], [-150, 112, 300, 40], [-170, -132, 40, 262]]; const [x, y, w, h] = P[i]; const T: [number, number][] = [[0, -176], [256, 14], [0, 204], [-258, 14]]; return <g key={a} opacity={on ? 1 : 0.45}><rect x={x} y={y} width={w} height={h} rx={6} fill={k} strokeWidth={11} /><Tx x={T[i][0]} y={T[i][1]} s={44} cor={on ? "#F4F4F2" : "#C9CDD4"}>{a}</Tx></g>; })}<Tx y={26} s={76} cor={n > 3 ? DS.cor.alerta.hex : INK}>{String(4 - Math.min(4, n))}</Tx></g>;
/** Morador empurrando o móvel: `x` desloca. */
export const Emp: React.FC<{ x: number; n: number }> = ({ x, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-336 176 H336" stroke="#C9CDD4" strokeWidth={18} /><g transform={`translate(${x} 0)`}><rect x={-150} y={70} width={300} height={92} rx={12} fill="#8E9096" /><path d="M0 70 V162" strokeWidth={10} /><Tel x={0} y={-26} s={0.96} k={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} /></g><g opacity={n > 1 ? 1 : 0.3} stroke={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} fill="none" strokeWidth={18}><path d="M-196 -170 H-300 m34 -32 l-34 32 l34 32 M196 -170 H300 m-34 -32 l34 32 l-34 32" /></g></g>;
/** Medida do chão × medida da parede: `n` 0–2. */
export const Med: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-250} y={-196} width={500} height={250} fill={n > 1 ? A.hex : "#8E9096"} /><path d="M-250 54 L-336 190 H336 L250 54 Z" fill={n > 0 ? "#F4F4F2" : "#C9CDD4"} /><Tx y={146} s={64} cor={INK}>30 m² de chão</Tx><g opacity={n > 1 ? 1 : 0.35}><path d="M-210 -36 H210 M-210 -68 V-4 M210 -68 V-4" strokeWidth={15} /><Tx y={-92} s={76} cor={INK}>parede: ?</Tx></g></g>;
/** Giro no meio da sala, visto de cima: `a` graus, `n` 0–1. */
export const Gir: React.FC<{ a: number; n: number }> = ({ a, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-250} y={-196} width={500} height={388} rx={10} fill="#F4F4F2" strokeWidth={22} /><g transform={`rotate(${a})`}><path d="M0 0 L-92 -168 H92 Z" fill={n > 0 ? A.hex : "#C9CDD4"} strokeWidth={0} opacity={0.75} /></g><path d="M-116 -18 A118 118 0 1 1 -40 110" fill="none" stroke={n > 0 ? INK : "#8E9096"} strokeWidth={14} /><path d="M-66 84 L-40 110 L-62 138" fill="none" stroke={n > 0 ? INK : "#8E9096"} strokeWidth={14} /><g transform={`rotate(${a})`}><Cim k={DS.apoio.pele[1]} /></g></g>;
/** O que não conta como parede: `n` 0–3. */
export const Liv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["porta", "janela", "passagem"].map((a, i) => <g key={a} transform={`translate(${-228 + i * 228} 0)`} opacity={n > i ? 1 : 0.38}><rect x={-100} y={-170} width={200} height={232} rx={16} fill="#F4F4F2" />{i === 0 ? <><rect x={-48} y={-134} width={96} height={196} fill="#8E9096" strokeWidth={10} /><circle cx={26} cy={-30} r={8} fill={INK} strokeWidth={0} /></> : i === 1 ? <><rect x={-66} y={-124} width={132} height={132} fill="#8E9096" strokeWidth={10} /><path d="M0 -124 V8 M-66 -58 H66" strokeWidth={9} /></> : <><path d="M-52 62 V-134 H52 V62" fill="#59606E" strokeWidth={10} /><path d="M-22 -30 H26 m-18 -20 l20 20 l-20 20" fill="none" stroke="#F4F4F2" strokeWidth={12} /></>}{n > i ? <><path d="M-84 46 L84 -154" strokeWidth={30} /><path d="M-84 46 L84 -154" stroke={DS.cor.alerta.hex} strokeWidth={14} /></> : null}<Tx y={136} s={46} cor={n > i ? "#F4F4F2" : "#C9CDD4"}>{a}</Tx></g>)}</g>;
/** Parede de três metros enquadrada: `n` 0–2. */
export const Par: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-230} y={-130} width={460} height={270} fill={n > 0 ? A.hex : "#C9CDD4"} /><path d="M-190 86 H190 M-190 56 V116 M190 56 V116" strokeWidth={14} /><Tx y={30} s={108} cor={INK}>3 m</Tx><path d="M-316 -110 V-190 H-226 M226 -190 H316 V-110 M316 110 V190 H226 M-226 190 H-316 V110" fill="none" stroke={n > 1 ? "#F4F4F2" : "#8E9096"} strokeWidth={24} opacity={n > 1 ? 1 : 0.4} /></g>;
/** Cama encostada: `n` 0–1. */
export const Cmq: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-196} width={600} height={300} fill={n > 0 ? A.hex : "#8E9096"} /><path d="M-336 186 L-300 104 H300 L336 186 Z" fill="#59606E" /><g transform={`translate(0 ${50 * (1 - n)})`}><rect x={-170} y={-90} width={340} height={130} rx={24} fill="#8E9096" /><rect x={-140} y={-24} width={124} height={60} rx={18} fill="#F4F4F2" /><rect x={16} y={-24} width={124} height={60} rx={18} fill="#F4F4F2" /><path d="M-170 30 H170 L196 146 H-196 Z" fill="#F4F4F2" /><path d="M-182 84 H182" stroke="#C9CDD4" strokeWidth={14} /></g></g>;
/** Duas saídas: `n` 0–2. */
export const Sai: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["na janela", "no meio"].map((a, i) => <g key={a} transform={`translate(${-174 + i * 348} 0)`} opacity={n > i ? 1 : 0.35}><rect x={-160} y={-196} width={320} height={384} rx={20} fill="#F4F4F2" />{i ? <><Sof x={0} y={40} s={0.92} k={n > 1 ? A.hex : "#C9CDD4"} /><path d="M-126 66 H126" stroke="#C9CDD4" strokeWidth={14} /></> : <><rect x={-96} y={-160} width={192} height={128} fill="#C9CDD4" strokeWidth={10} /><path d="M0 -160 V-32" strokeWidth={9} /><rect x={-124} y={-10} width={248} height={66} rx={10} fill={n > 0 ? A.hex : "#8E9096"} /><path d="M0 -10 V56" strokeWidth={9} /></>}<Tx y={146} s={58} cor={INK}>{a}</Tx></g>)}</g>;
/** Planta com os móveis desenhados: `n` 0–3. */
export const Pln: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-320} y={-196} width={640} height={388} rx={10} fill="#F4F4F2" strokeWidth={22} /><path d="M-60 -196 V-60 M-60 40 V192" strokeWidth={16} /><g opacity={n > 0 ? 1 : 0.25}><rect x={30} y={-10} width={206} height={76} rx={18} fill={A.hex} /><path d="M66 -10 V66 M200 -10 V66" strokeWidth={9} /></g><g opacity={n > 1 ? 1 : 0.25}><rect x={40} y={-172} width={186} height={34} rx={8} fill={A.hex} /></g><g opacity={n > 2 ? 1 : 0.25}><rect x={-286} y={-60} width={170} height={130} rx={12} fill={A.hex} /><path d="M-236 -60 V70" strokeWidth={9} /></g></g>;
/** Televisão no lugar que ele escolheu: `n` 0–1. */
export const Del: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-200} width={600} height={300} fill={n > 0 ? A.hex : "#8E9096"} /><path d="M-336 190 L-300 100 H300 L336 190 Z" fill="#59606E" /><Tel x={0} y={-70 - 60 * (1 - n)} s={1.0} k="#F4F4F2" /><Sof x={0} y={176} s={0.94} k="#F4F4F2" /></g>;
/** Metro no chão × parede livre: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["metros", "parede"].map((a, i) => <g key={a} transform={`translate(${-174 + i * 348} 0)`} opacity={n > i ? 1 : 0.35}><rect x={-160} y={-196} width={320} height={384} rx={20} fill="#F4F4F2" />{i ? <><rect x={-116} y={-156} width={232} height={208} fill={n > 1 ? A.hex : "#C9CDD4"} /><Tel x={0} y={-52} s={0.72} k="#F4F4F2" /></> : <><path d="M-60 -120 H60 L124 40 H-124 Z" fill="#8E9096" /><path d="M-82 -66 H82 M-104 -14 H104 M-20 -120 L-42 40 M20 -120 L42 40" strokeWidth={8} /></>}<Tx y={140} s={70} cor={INK}>{a}</Tx></g>)}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_vidro - 2.5;
  const t3 = c.p_linda - 1.5;
  const t4 = c.v_chao - 1.9;
  const t5 = c.a_gire - 1.95;
  const t6 = c.a_livres - 0.6;
  const t7 = c.a_frente - 2.2;
  const t8 = c.a_cama - 1.0;
  const t9 = c.a_saida - 1.7;
  const t10 = c.a_planta - 1.1;
  const t11 = c.a_televisao - 1.9;
  const t12 = c.a_dele - 2.6;
  const t13 = c.d_impressiona - 1.05;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 sala", a: 0, b: t2, clima: "conflito", vin: 0.74, push: 0.015, hits: [c.h_enorme, c.h_televisao], punch: [{ at: c.h_enorme, s: 1.0 }, { at: c.h_televisao, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sal n={(t > 0.4 ? 1 : 0) + (t > c.h_televisao - 0.7 ? 1 : 0)} y={8 * Math.sin(t * 3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="CADÊ O LUGAR?" cor="red" size={80} />,
    },
    {
      id: "2 lados", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_vidro, c.t_varanda, c.t_corredor, c.t_cozinha], punch: [{ at: c.t_vidro, s: 1.0 }, { at: c.t_varanda, s: 1.0 }, { at: c.t_corredor, s: 1.0 }, { at: c.t_cozinha, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Qtr n={(t > c.t_vidro - 0.3 ? 1 : 0) + (t > c.t_varanda - 0.3 ? 1 : 0) + (t > c.t_corredor - 0.3 ? 1 : 0) + (t > c.t_cozinha - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="QUATRO PAREDES?" cor="red" size={74} />,
    },
    {
      id: "3 domingo", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_linda, c.p_empurrando], punch: [{ at: c.p_linda, s: 1.0 }, { at: c.p_empurrando, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Emp x={t > c.p_empurrando - 0.4 ? 130 * Math.sin((t - c.p_empurrando + 0.4) * 2.6) : 0} n={(t > c.p_linda - 0.3 ? 1 : 0) + (t > c.p_empurrando - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="E NO DOMINGO…" cor="red" size={78} />,
    },
    {
      id: "4 sobra", a: t4, b: t5, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.v_chao, c.v_sobra], punch: [{ at: c.v_chao, s: 1.0 }, { at: c.v_sobra, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Med n={(t > c.v_chao - 0.3 ? 1 : 0) + (t > c.v_sobra - 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t4, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="MEÇA A PAREDE" cor="green" size={80} />,
    },
    {
      id: "5 gire", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_gire], punch: [{ at: c.a_gire, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Gir a={300 * prog(t, c.a_gire - 0.5, 1.8, ease.inOut)} n={t > c.a_gire - 0.4 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="PARE E GIRE" size={88} />,
    },
    {
      id: "6 livres", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_livres], punch: [{ at: c.a_livres, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Liv n={(t > c.a_livres + 0.15 ? 1 : 0) + (t > c.a_livres + 0.85 ? 1 : 0) + (t > c.a_livres + 1.55 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="ESSAS NÃO CONTAM" size={72} />,
    },
    {
      id: "7 parede", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_frente], punch: [{ at: c.a_frente, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Par n={(t > t7 + 0.4 ? 1 : 0) + (t > c.a_frente - 0.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="ESSA É A FOTO" cor="green" size={80} />,
    },
    {
      id: "8 cama", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_cama], punch: [{ at: c.a_cama, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cmq n={prog(t, c.a_cama - 0.2, 0.4, ease.out) > 0.5 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="E A CAMA?" size={90} />,
    },
    {
      id: "9 saidas", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_saida, c.a_sofa], punch: [{ at: c.a_saida, s: 1.0 }, { at: c.a_sofa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sai n={(t > c.a_saida + 0.2 ? 1 : 0) + (t > c.a_sofa - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="NÃO TEM NENHUMA?" size={72} />,
    },
    {
      id: "10 planta", a: t10, b: t11, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_planta], punch: [{ at: c.a_planta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pln n={(t > c.a_planta - 0.8 ? 1 : 0) + (t > c.a_planta - 0.4 ? 1 : 0) + (t > c.a_planta ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="DESENHE ISSO" size={84} />,
    },
    {
      id: "11 pergunta", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_televisao], punch: [{ at: c.a_televisao, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t11 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={72}>Onde você colocaria</Tx><Tx y={80} s={72}>a televisão?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="NA VISITA" cor="green" size={88} />,
    },
    {
      id: "12 dele", a: t12, b: t13, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_dele], punch: [{ at: c.a_dele, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Del n={prog(t, c.a_dele - 0.9, 0.5, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="ELE ACHOU O LUGAR" cor="green" size={68} />,
    },
    {
      id: "13 final", a: t13, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_impressiona, c.d_resolve], punch: [{ at: c.d_impressiona, s: 1.0 }, { at: c.d_resolve, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_impressiona - 0.5 ? 1 : 0) + (t > c.d_resolve - 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="O QUE RESOLVE?" cor="green" size={78} />,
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
