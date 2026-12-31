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
 * ATIVO-D0414-21 — "Troque dez elogios por um telefone" (grade 14/04/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Estrelas e telefone → medo de financiar → print → parte ruim escondida → é bom? × é parecido → lista → pares parecidos → licença → não × sim → sair da linha → pergunta → acalma → agradeça → conversa.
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
/** Celular (centro em 0, 220 × 380). */
const Clu: React.FC<{ x: number; y: number; s?: number; r?: number; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, children }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-110} y={-190} width={220} height={380} rx={30} fill="#2C3444" /><rect x={-92} y={-158} width={184} height={316} rx={12} fill="#F4F4F2" strokeWidth={9} />{children}</g>;
/** Estrela (centro em 0, raio ~40). */
const Est: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <path d="M0 -42 L12 -14 L42 -12 L19 8 L26 38 L0 22 L-26 38 L-19 8 L-42 -12 L-12 -14 Z" transform={`translate(${x} ${y}) scale(${s})`} fill={k} strokeWidth={9} />;
/** Fone de telefone (centro em 0, ~150 × 150). */
const Fon: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <path d="M-66 -40 Q-70 -72 -40 -74 L-24 -72 L-10 -34 L-30 -18 Q-14 18 20 32 L36 12 L74 26 L76 42 Q74 72 42 68 Q-56 54 -66 -40 Z" transform={`translate(${x} ${y}) scale(${s})`} fill={k} />;
/** Elogios em volta de um telefone: `n` 0–2. */
export const Tro: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{Array.from({ length: 10 }, (_, i) => <g key={i} transform={`translate(${-256 + (i % 5) * 128} ${i < 5 ? -140 : 140})`} opacity={n > 1 ? 0.35 : 1}><rect x={-56} y={-50} width={112} height={100} rx={16} fill="#F4F4F2" /><Est x={0} y={0} s={0.8} k={n > 1 ? "#8E9096" : "#C9CDD4"} /></g>)}<g opacity={n > 1 ? 1 : 0.3}><circle r={98} fill={n > 1 ? A.hex : "#8E9096"} /><Fon x={0} y={0} s={0.94} k="#F4F4F2" /></g></g>;
/** Print com cinco estrelas: `n` 0–5. */
export const Prt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-160} width={600} height={320} rx={26} fill="#F4F4F2" /><Pes x={-214} y={-44} s={0.42} k="#6E86B0" p={DS.apoio.pele[3]} /><path d="M-150 -96 H60 M-150 -60 H-20" stroke="#C9CDD4" strokeWidth={17} />{[0, 1, 2, 3, 4].map((i) => <Est key={i} x={-208 + i * 104} y={26} s={1.08} k={n > i ? A.hex : "#C9CDD4"} />)}<path d="M-240 112 H200" stroke="#C9CDD4" strokeWidth={17} /></g>;
/** Só o elogio aparece: `n` 0–1. */
export const Rui: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2].map((i) => <g key={i} transform={`translate(-150 ${-130 + i * 130})`}><rect x={-160} y={-54} width={320} height={108} rx={18} fill="#F4F4F2" /><path d="M0 26 C-32 2 -26 -24 -8 -22 C-2 -21 0 -16 0 -14 C0 -16 2 -21 8 -22 C26 -24 32 2 0 26 Z" transform="translate(-106 0) scale(1.2)" fill={A.hex} strokeWidth={8} /><path d="M-56 -14 H120 M-56 18 H60" stroke="#C9CDD4" strokeWidth={14} /></g>)}<g transform="translate(190 0)" opacity={n > 0 ? 1 : 0.3}><rect x={-124} y={-140} width={248} height={280} rx={20} fill="#59606E" strokeDasharray="30 22" /><Tx y={44} s={150} cor={DS.cor.alerta.hex}>?</Tx></g></g>;
/** É bom? × é parecido?: `n` 0–2. */
export const Bom: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(0 -20)"><path d="M-70 -170 L-24 -60 M70 -170 L24 -60" stroke="#6E86B0" strokeWidth={44} /><circle cy={40} r={118} fill={n > 1 ? "#8E9096" : "#C9CDD4"} /><Est x={0} y={40} s={1.7} k="#F4F4F2" /></g>{n > 1 ? <Sel x={112} y={-60} c={false} r={58} /> : null}</g>;
/** Duas pessoas parecidas: `n` 0–2. */
export const Par: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={-180} y={190} s={1.26} k="#6E86B0" p={DS.apoio.pele[2]} /><g opacity={n > 0 ? 1 : 0.3}><Pes x={180} y={190} s={1.26} k={n > 1 ? A.hex : "#6E86B0"} p={DS.apoio.pele[2]} /></g><path d="M-44 -10 H44 M-44 36 H44" stroke={n > 1 ? A.hex : "#8E9096"} strokeWidth={24} /></g>;
/** Procure na lista: `n` 0–3 (linha acesa = 3ª). */
export const Lis: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2].map((i) => { const o = n > 2 && i === 1; return <g key={i} transform={`translate(0 ${-132 + i * 132})`} opacity={n > i ? 1 : 0.35}><rect x={-300} y={-56} width={600} height={112} rx={18} fill={o ? A.hex : "#F4F4F2"} /><Pes x={-234} y={34} s={0.38} k={o ? "#2F3F66" : "#8E9096"} p={DS.apoio.pele[(i * 2 + 1) % 5]} /><path d="M-160 -14 H60 M-160 20 H-20" stroke={o ? INK : "#C9CDD4"} strokeWidth={15} />{o ? <Sel x={230} y={0} c r={36} /> : null}</g>; })}</g>;
/** Família com família: `n` 0–2. */
export const Fam: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1].map((i) => <g key={i} transform={`translate(${-176 + i * 352} 0)`} opacity={n > i ? 1 : 0.35}><Pes x={-76} y={190} s={0.86} k={i ? A.hex : "#6E86B0"} p={DS.apoio.pele[i ? 4 : 1]} /><Pes x={76} y={190} s={0.86} k={i ? "#8E9096" : "#59606E"} p={DS.apoio.pele[i ? 3 : 2]} /><Pes x={0} y={194} s={0.54} k="#F4F4F2" p={DS.apoio.pele[i ? 4 : 1]} /></g>)}<path d="M-26 -60 H26 M-26 -20 H26" stroke={n > 1 ? A.hex : "#8E9096"} strokeWidth={19} /></g>;
/** Ligue antes e peça licença: `n` 0–1. */
export const Lic: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Clu x={-206} y={0} s={1.02}><Fon x={0} y={0} s={0.8} k={A.hex} /></Clu><g opacity={n > 0 ? 1 : 0.35}><path d="M-50 -130 H320 V100 H20 L-60 150 L-34 100 H-50 Z" fill="#F4F4F2" /><Tx x={134} y={-54} s={46} cor={INK}>posso passar</Tx><Tx x={134} y={8} s={46} cor={INK}>o seu</Tx><Tx x={134} y={70} s={46} cor={INK}>contato?</Tx></g></g>;
/** Não: próxima pessoa: `n` 0–2. */
export const Prx: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 1 ? 0.5 : 1}><Pes x={-200} y={190} s={1.14} k="#8E9096" p={DS.apoio.pele[1]} /></g>{n > 0 ? <Sel x={-120} y={-150} c={false} r={48} /> : null}<path d="M-50 40 H50 m-34 -34 l34 34 l-34 34" fill="none" stroke={n > 1 ? A.hex : "#8E9096"} strokeWidth={22} /><g opacity={n > 1 ? 1 : 0.35}><Pes x={200} y={190} s={1.14} k={n > 1 ? A.hex : "#8E9096"} p={DS.apoio.pele[4]} /></g></g>;
/** Sim: dia e hora: `n` 0–2. */
export const Hor: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Cal x={-164} y={6} s={1.06} d={0} m={n > 0 ? 6 : -1} k={n > 0 ? A.hex : "#6E86B0"} /><g transform="translate(184 6)" opacity={n > 1 ? 1 : 0.4}><circle r={132} fill="#F4F4F2" /><path d="M0 0 V-86 M0 0 L60 38" strokeWidth={19} stroke={n > 1 ? A.hex : INK} /></g></g>;
/** O corretor sai da conversa: `n` 0–1, `p` 0–1 saída. */
export const Sai: React.FC<{ n: number; p: number }> = ({ n, p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={-236} y={190} s={0.96} k="#6E86B0" p={DS.apoio.pele[2]} /><Pes x={-64} y={190} s={0.96} k={A.hex} p={DS.apoio.pele[4]} /><path d="M-190 -96 q40 -56 80 0" fill="none" stroke={n > 0 ? A.hex : "#8E9096"} strokeWidth={19} /><rect x={150} y={-176} width={160} height={366} rx={8} fill="#2C3444" /><Pes x={90 + 138 * p} y={190} s={0.8} k="#2F3F66" p={DS.apoio.pele[0]} /><path d="M310 -176 L250 -140 V214 L310 190 Z" fill="#C9CDD4" opacity={0.9} /></g>;
/** A pergunta do cliente: `n` 0–2. */
export const Per: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-190} width={600} height={176} rx={22} fill={n > 0 ? "#F4F4F2" : "#C9CDD4"} /><Tx y={-82} s={58} cor={INK}>O que deu errado?</Tx><g opacity={n > 1 ? 1 : 0.35}><rect x={-300} y={14} width={600} height={176} rx={22} fill={n > 1 ? A.hex : "#C9CDD4"} /><Tx y={122} s={58} cor={INK}>Como resolveram?</Tx></g></g>;
/** Coração que acalma: `n` 0–1, `b` batida. */
export const Clm: React.FC<{ n: number; b: number }> = ({ n, b }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M0 150 C-190 10 -150 -150 -44 -140 C-14 -137 0 -110 0 -96 C0 -110 14 -137 44 -140 C150 -150 190 10 0 150 Z" transform={`scale(${1.1 + 0.06 * b * (n > 0 ? 0.3 : 1)})`} fill={n > 0 ? A.hex : DS.cor.alerta.hex} /><path d={n > 0 ? "M-120 0 H-30 l18 -26 l22 44 l16 -18 H120" : "M-120 0 H-74 l24 -70 l34 120 l34 -130 l30 80 H120"} fill="none" stroke="#F4F4F2" strokeWidth={17} /></g>;
/** Obrigado aos dois: `n` 0–2. */
export const Obr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1].map((i) => <g key={i} transform={`translate(${-164 + i * 328} 0)`} opacity={n > i ? 1 : 0.4}><rect x={-150} y={-170} width={300} height={340} rx={22} fill="#F4F4F2" /><Pes x={0} y={54} s={0.86} k={i ? A.hex : "#6E86B0"} p={DS.apoio.pele[i ? 4 : 2]} /><Tx y={136} s={52} cor={INK}>obrigado!</Tx></g>)}</g>;
/** Elogio escrito × conversa: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 1 ? 0.35 : 1}><Fol x={-216} y={0} s={0.86} k="#C9CDD4" n={2}><Est x={-52} y={92} s={0.7} k="#C9CDD4" /><Est x={14} y={92} s={0.7} k="#C9CDD4" /></Fol></g><g opacity={n > 1 ? 1 : 0.35}><Pes x={24} y={190} s={1.0} k="#6E86B0" p={DS.apoio.pele[2]} /><Pes x={226} y={190} s={1.0} k={A.hex} p={DS.apoio.pele[4]} /><path d="M40 -186 H190 V-106 H120 L84 -72 V-106 H40 Z" fill="#F4F4F2" /><path d="M70 -158 H160 M70 -132 H126" stroke="#8E9096" strokeWidth={10} /></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_medo - 1.1;
  const t3 = c.t_estrelas - 1.6;
  const t4 = c.p_ruim - 2.1;
  const t5 = c.v_bom - 1.6;
  const t6 = c.v_parecido - 1.3;
  const t7 = c.a_lista - 1.3;
  const t8 = c.a_crianca - 2.4;
  const t9 = c.a_licenca - 1.4;
  const t10 = c.a_nao - 0.8;
  const t11 = c.a_sim - 0.6;
  const t12 = c.a_saia - 0.05;
  const t13 = c.a_pergunta - 1.6;
  const t14 = c.a_arriscado - 0.9;
  const t15 = c.a_fim - 0.3;
  const t16 = c.d_elogio - 0.45;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 troca", a: 0, b: t2, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.h_elogios, c.h_telefone], punch: [{ at: c.h_elogios, s: 1.0 }, { at: c.h_telefone, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tro n={(t > 0.1 ? 1 : 0) + (t > c.h_telefone - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="10 ELOGIOS × 1" cor="green" size={84} />,
    },
    {
      id: "2 medo", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_medo - 0.6], punch: [{ at: c.t_medo - 0.6, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t2 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={80}>E se eu não</Tx><Tx y={80} s={80}>conseguir pagar?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="O MEDO" cor="red" size={96} />,
    },
    {
      id: "3 print", a: t3, b: t4, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_estrelas], punch: [{ at: c.t_estrelas, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prt n={Math.floor(5.99 * prog(t, c.t_estrelas - 0.8, 1.2, ease.linear))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="VOCÊ MANDA ISTO" size={78} />,
    },
    {
      id: "4 ruim", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_ruim], punch: [{ at: c.p_ruim, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rui n={t > c.p_ruim - 0.7 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="E A PARTE RUIM?" cor="red" size={78} />,
    },
    {
      id: "5 bom", a: t5, b: t6, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.v_bom], punch: [{ at: c.v_bom, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Bom n={1 + (t > c.v_bom - 0.1 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="NÃO É ISSO" size={92} />,
    },
    {
      id: "6 parecido", a: t6, b: t7, clima: "solucao", vin: 0.8, push: 0.015, hits: [t6 + 0.6, c.v_parecido], punch: [{ at: t6 + 0.6, s: 1.0 }, { at: c.v_parecido, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Par n={(t > t6 + 0.4 ? 1 : 0) + (t > c.v_parecido - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="ALGUÉM COMO ELE" cor="green" size={76} />,
    },
    {
      id: "7 lista", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_lista], punch: [{ at: c.a_lista, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lis n={(t > t7 + 0.2 ? 1 : 0) + (t > t7 + 0.5 ? 1 : 0) + (t > c.a_lista - 0.1 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="1 · MESMO MEDO" size={80} />,
    },
    {
      id: "8 familia", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [t8 + 0.7, c.a_crianca], punch: [{ at: t8 + 0.7, s: 1.0 }, { at: c.a_crianca, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fam n={(t > t8 + 0.3 ? 1 : 0) + (t > c.a_crianca - 0.8 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="PAR COM PAR" size={88} />,
    },
    {
      id: "9 licenca", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_licenca, c.a_licenca + 1.4], punch: [{ at: c.a_licenca, s: 1.0 }, { at: c.a_licenca + 1.4, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lic n={t > c.a_licenca - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t9, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="2 · PEÇA LICENÇA" size={76} />,
    },
    {
      id: "10 nao", a: t10, b: t11, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.a_nao, c.a_nao + 0.9], punch: [{ at: c.a_nao, s: 1.0 }, { at: c.a_nao + 0.9, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prx n={(t > c.a_nao - 0.3 ? 1 : 0) + (t > c.a_nao + 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="NÃO? OUTRA PESSOA" size={70} />,
    },
    {
      id: "11 sim", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_sim, c.a_hora], punch: [{ at: c.a_sim, s: 1.0 }, { at: c.a_hora, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Hor n={(t > c.a_sim - 0.2 ? 1 : 0) + (t > c.a_hora - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="3 · DIA E HORA" cor="green" size={84} />,
    },
    {
      id: "12 saia", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_saia + 0.4], punch: [{ at: c.a_saia + 0.4, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sai n={t > c.a_saia + 0.2 ? 1 : 0} p={prog(t, c.a_saia + 0.1, 1.0, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="4 · SAIA DA LINHA" size={72} />,
    },
    {
      id: "13 pergunta", a: t13, b: t14, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_pergunta, c.a_errado + 0.4], punch: [{ at: c.a_pergunta, s: 1.0 }, { at: c.a_errado + 0.4, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Per n={(t > c.a_pergunta - 0.5 ? 1 : 0) + (t > c.a_errado + 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="5 · A PERGUNTA" size={82} />,
    },
    {
      id: "14 acalma", a: t14, b: t15, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_arriscado, c.a_arriscado + 1.5], punch: [{ at: c.a_arriscado, s: 1.0 }, { at: c.a_arriscado + 1.5, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Clm n={t > c.a_arriscado + 1.2 ? 1 : 0} b={Math.abs(Math.sin(t * 6))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="É ISSO QUE ACALMA" cor="green" size={70} />,
    },
    {
      id: "15 obrigado", a: t15, b: t16, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_fim + 0.4], punch: [{ at: c.a_fim + 0.4, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Obr n={(t > c.a_fim - 0.1 ? 1 : 0) + (t > c.a_fim + 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="6 · AGRADEÇA" cor="green" size={88} />,
    },
    {
      id: "16 final", a: t16, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_elogio, c.d_ensaia], punch: [{ at: c.d_elogio, s: 1.0 }, { at: c.d_ensaia, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_elogio - 0.3 ? 1 : 0) + (t > c.d_ensaia - 1.1 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="CONVERSA DE VERDADE" cor="green" size={62} />,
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
