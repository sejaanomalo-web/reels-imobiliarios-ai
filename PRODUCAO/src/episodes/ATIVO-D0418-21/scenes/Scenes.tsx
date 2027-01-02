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
 * ATIVO-D0418-21 — "As fotos que só o dono tem" (grade 18/04/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Dois celulares → terça cinza → quintal vazio → ipê florido → sala e mesa de domingo → um dia × a casa → cinco fotos → árvore e vista → quintal e rua → reforma → sem rosto → autorização → data → mudou, fora → ordem no anúncio → a vida que cabe.
 * Cena inventada. Fontes na Parte A do roteiro.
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
/** Pessoa-ícone (base em 0, ~170 × 260). */
const Pes: React.FC<{ x: number; y: number; s?: number; k: string; p: string }> = ({ x, y, s = 1, k, p }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle cy={-196} r={52} fill={p} /><path d="M-84 0 Q-84 -126 0 -126 Q84 -126 84 0 Z" fill={k} /></g>;
/** Casa de frente (base em 0, ~420 × 390): `g` gente na janela, `v` vidro. */
const Lar: React.FC<{ x: number; y: number; s?: number; k: string; g?: string; v?: string }> = ({ x, y, s = 1, k, g, v = "#F4F4F2" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-170} y={-230} width={340} height={230} fill={k} /><path d="M-214 -224 L0 -390 L214 -224 Z" fill="#59606E" /><rect x={-96} y={-190} width={192} height={150} rx={10} fill={v} strokeWidth={12} />{g ? <g>{[[-42, 3, 1], [42, 1, 1], [0, 2, 0.72]].map(([q, p, e]) => <g key={q} transform={`translate(${q} -42) scale(${e})`}><circle cy={-86} r={27} fill={DS.apoio.pele[p]} strokeWidth={9} /><path d="M-42 0 Q-42 -56 0 -56 Q42 -56 42 0 Z" fill={g} strokeWidth={9} /></g>)}</g> : null}</g>;
/** Celular (centro em 0, 220 × 380). */
const Clu: React.FC<{ x: number; y: number; s?: number; r?: number; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, children }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-110} y={-190} width={220} height={380} rx={30} fill="#2C3444" /><rect x={-92} y={-158} width={184} height={316} rx={12} fill="#F4F4F2" strokeWidth={9} />{children}</g>;
/** Ipê (base em 0, ~300 × 360): `f` flor 0–1. */
const Arv: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 -110 L-80 -210 M0 -120 L74 -216 M0 -110 V-250" fill="none" strokeWidth={34} /><path d="M-26 0 L-17 -150 H17 L26 0 Z" fill="#A98A6A" strokeWidth={12} /><path d="M0 -112 L-80 -210 M0 -120 L74 -216 M0 -110 V-250" fill="none" stroke="#A98A6A" strokeWidth={16} />{[[-90, -220, 62], [84, -230, 62], [0, -290, 76], [-38, -226, 52], [44, -222, 52]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={Math.max(1, r * f)} fill="#C98C94" />)}</g>;
/** Foto impressa (centro em 0, 270 × 300): `k` 0 árvore, 1 vista, 2 quintal, 3 rua, 4 reforma. */
const Fto: React.FC<{ x: number; y?: number; s?: number; k: number; o?: boolean }> = ({ x, y = 0, s = 1, k, o = true }) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o ? 1 : 0.3}><rect x={-135} y={-160} width={270} height={320} rx={12} fill="#F4F4F2" /><rect x={-112} y={-138} width={224} height={220} fill="#C9CDD4" strokeWidth={9} />{k === 0 ? <Arv x={0} y={78} s={0.56} f={1} /> : k === 1 ? <g strokeWidth={10}><path d="M-64 40 Q-64 -60 0 -60 Q64 -60 64 40 Z" fill="#D98C7A" /><path d="M-112 40 H112 V82 H-112 Z" fill="#59606E" /><path d="M0 -84 V-112 M-76 -50 L-94 -72 M76 -50 L94 -72" fill="none" /></g> : k === 2 ? <g><path d="M-112 30 H112 V82 H-112 Z" fill="#8E9096" strokeWidth={9} /><Pes x={-50} y={50} s={0.5} k="#6E86B0" p={DS.apoio.pele[2]} /><Pes x={50} y={50} s={0.5} k="#6E7480" p={DS.apoio.pele[4]} /></g> : k === 3 ? <g strokeWidth={9}><path d="M-100 82 V-30 H-30 V82 Z M30 82 V-50 H100 V82 Z" fill="#8E9096" /><path d="M-112 -110 Q0 -50 112 -110" fill="none" />{[-76, -26, 26, 76].map((q, i) => <path key={q} d={`M${q - 17} ${-90 + (i === 1 || i === 2 ? 8 : 0)} h34 l-17 38 Z`} fill={i % 2 ? A.hex : DS.cor.alerta.hex} strokeWidth={7} />)}</g> : <g strokeWidth={9}><path d="M-70 -100 L-20 -116 L60 -96 L84 -30 L60 50 L-30 60 L-84 10 Z" fill="#A98A6A" /><path d="M-10 -106 V52 M30 -98 V50" stroke="#F4F4F2" strokeWidth={17} /></g>}</g>;
/** Seu celular × o do dono: `n` 0–2. */
export const Cls: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 1 ? 0.5 : 1}><Clu x={-160} y={0} s={1.0} r={-5}><Tx y={44} s={150} cor={DS.cor.alerta.hex}>?</Tx></Clu></g><g opacity={n > 1 ? 1 : 0.35}><Clu x={160} y={0} s={1.0} r={5}><rect x={-92} y={80} width={184} height={78} fill="#8E9096" strokeWidth={9} /><Arv x={0} y={112} s={0.62} f={1} /></Clu></g></g>;
/** Terça cinza: `n` 0–1. */
export const Ter: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={-120} y={190} s={0.8} k="#8E9096" />{[[-200, -130], [60, -150]].map(([x, y]) => <path key={x} transform={`translate(${x} ${y})`} d="M-90 30 Q-120 -20 -66 -30 Q-50 -76 0 -60 Q50 -76 62 -26 Q112 -14 84 30 Z" fill="#59606E" />)}<g opacity={n > 0 ? 1 : 0.35}><rect x={70} y={-50} width={220} height={220} rx={18} fill="#F4F4F2" /><rect x={70} y={-50} width={220} height={74} rx={18} fill="#6E86B0" /><Tx x={180} y={4} s={48} cor="#F4F4F2">terça</Tx><Tx x={180} y={126} s={86} cor={INK}>10h</Tx></g></g>;
/** Quintal vazio. */
export const Qtv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-290} y={60} width={580} height={130} fill="#59606E" />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${-284 + i * 84} 62 V-90 L${-252 + i * 84} -126 L${-220 + i * 84} -90 V62 Z`} fill="#8E9096" strokeWidth={10} />)}<Tx y={160} s={66} cor="#F4F4F2" >{n > 0 ? "vazio" : ""}</Tx></g>;
/** Ipê que floresce na frente da casa: `q` 0–1. */
export const Ipe: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={-140} y={190} s={0.8} k="#8E9096" g={A.hex} /><Arv x={150} y={190} s={1.06} f={q} /></g>;
/** Sol na sala e mesa cheia: `n` 0–2. */
export const Msa: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-290} y={-196} width={580} height={200} fill={n > 0 ? "#D98C7A" : "#8E9096"} /><path d="M-90 4 Q-90 -96 0 -96 Q90 -96 90 4 Z" fill="#F4F4F2" opacity={n > 0 ? 1 : 0.3} /><path d="M-96 -196 V4 M96 -196 V4" /><g opacity={n > 1 ? 1 : 0.25}>{[-210, -70, 70, 210].map((x, i) => <Pes key={x} x={x} y={140} s={0.7} k={i % 2 ? A.hex : "#6E86B0"} p={DS.apoio.pele[i + 1]} />)}</g><rect x={-290} y={90} width={580} height={56} rx={12} fill="#A98A6A" /><path d="M-230 146 V196 M230 146 V196" strokeWidth={26} /></g>;
/** Uma foto × a pilha de doze anos: `n` 0–2. */
export const Udc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.35}><rect x={-290} y={-130} width={220} height={260} rx={12} fill="#F4F4F2" /><rect x={-268} y={-108} width={176} height={160} fill="#8E9096" strokeWidth={9} /><Tx x={-180} y={108} s={46} cor={INK}>1 dia</Tx></g><g opacity={n > 1 ? 1 : 0.3}>{[[3, 30], [1, 14], [2, -6]].map(([k, r], i) => <g key={k} transform={`translate(${140 + 26 * i} ${-10 * i}) rotate(${r})`}><Fto x={0} k={k} s={0.84} /></g>)}<g transform="translate(150 20) rotate(-8)"><Fto x={0} k={0} s={0.94} /></g></g></g>;
/** Duas fotos pedidas ao dono: `a` e `b` tipos, `n` 0–2. */
export const Dup: React.FC<{ a: number; b: number; n: number }> = ({ a, b, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Fto x={-152} k={a} s={1.04} o={n > 0} /><Fto x={152} k={b} s={1.04} o={n > 1} /></g>;
/** Foto da reforma, com a parede aberta: `n` 0–1. */
export const Rfm: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Fto x={-110} k={4} s={1.2} /><g opacity={n > 0 ? 1 : 0.3} transform="translate(190 0)"><path d="M-70 -110 H60 V-50 H-70 Z M-20 -50 V130" fill={A.hex} strokeWidth={15} /><path d="M-20 -46 V126" stroke="#A98A6A" strokeWidth={22} /></g></g>;
/** Nada de rosto: `n` 0–2. */
export const Ros: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1].map((i) => <g key={i} transform={`translate(${-152 + i * 304} 0)`}><rect x={-135} y={-170} width={270} height={340} rx={12} fill="#F4F4F2" /><rect x={-112} y={-146} width={224} height={292} fill="#C9CDD4" strokeWidth={9} /><Pes x={0} y={140} s={i ? 0.66 : 0.98} k={i ? "#C98C94" : "#6E86B0"} p={DS.apoio.pele[i ? 1 : 3]} />{n > i ? <path d="M-104 128 L104 -128" stroke={DS.cor.alerta.hex} strokeWidth={28} /> : null}</g>)}</g>;
/** Autorização assinada: `q` 0–1. */
export const Aut: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-230} y={-196} width={460} height={392} rx={18} fill="#F4F4F2" /><rect x={-230} y={-196} width={460} height={92} rx={18} fill={A.hex} /><Tx y={-132} s={56} cor={INK}>autorizo</Tx><path d="M-176 -58 H176 M-176 -8 H176 M-176 42 H60" stroke="#C9CDD4" strokeWidth={17} /><path d="M-150 140 q30 -70 60 -10 q24 40 50 -16 q20 -40 46 6 q24 40 60 -8 L110 124" fill="none" strokeWidth={13} strokeDasharray="420" strokeDashoffset={420 * (1 - q)} /><path d="M-176 166 H176" stroke="#8E9096" strokeWidth={9} /></g>;
/** Foto com a data: `n` 0–1. */
export const Dta: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-250} y={-200} width={500} height={400} rx={14} fill="#F4F4F2" /><rect x={-222} y={-172} width={444} height={210} fill="#C9CDD4" strokeWidth={9} /><Arv x={0} y={34} s={0.54} f={1} /><rect x={-222} y={62} width={444} height={112} rx={12} fill={n > 0 ? A.hex : "#C9CDD4"} strokeWidth={9} /><g opacity={n > 0 ? 1 : 0}><Tx y={110} s={42} cor={INK}>foto do morador</Tx><Tx y={156} s={42} cor={INK}>maio de 2026</Tx></g></g>;
/** Árvore cortada, foto fora: `n` 0–2. */
export const Ctd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Fto x={-150} k={0} s={1.1} />{n > 1 ? <path d="M-270 150 L-30 -160" stroke={DS.cor.alerta.hex} strokeWidth={30} /> : null}<g opacity={n > 0 ? 1 : 0.3}><path d="M90 150 Q110 120 110 60 H230 Q230 120 250 150 Z" fill="#A98A6A" /><ellipse cx={170} cy={60} rx={60} ry={22} fill="#C9CDD4" strokeWidth={10} /><ellipse cx={170} cy={60} rx={28} ry={10} fill="none" strokeWidth={7} /><path d="M50 156 H290" /></g></g>;
/** Ordem no anúncio: `n` 0–2. */
export const Ord: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["1", "sua", 0], ["2", "sua", 0], ["3", "dele", 1], ["4", "dele", 1]] as [string, string, number][]).map(([a, b, k], i) => <g key={a} transform={`translate(${-225 + i * 150} 0)`} opacity={n > k ? 1 : 0.3}><rect x={-66} y={-130} width={132} height={260} rx={14} fill={k ? "#6E86B0" : A.hex} /><Tx y={0} s={92} cor={k ? "#F4F4F2" : INK}>{a}</Tx><Tx y={94} s={42} cor={k ? "#F4F4F2" : INK}>{b}</Tx></g>)}</g>;
/** A casa e a vida que cabe nela: `n` 0–2. */
export const Vda: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={-60} y={190} s={0.98} k={n > 1 ? "#59606E" : "#8E9096"} g={n > 1 ? A.hex : undefined} /><Arv x={208} y={190} s={0.72} f={n > 1 ? 1 : 0} /></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_terca - 1.2;
  const t3 = c.t_quintal - 0.35;
  const t4 = c.p_doze - 1.1;
  const t5 = c.p_mesa - 2.2;
  const t6 = c.v_dia - 1.0;
  const t7 = c.a_cinco - 1.3;
  const t8 = c.a_arvore - 0.25;
  const t9 = c.a_quintal - 0.3;
  const t10 = c.a_reforma - 0.4;
  const t11 = c.a_rosto - 1.6;
  const t12 = c.a_autorizacao - 0.6;
  const t13 = c.a_data - 0.8;
  const t14 = c.a_mudou - 0.8;
  const t15 = c.a_primeiro - 1.3;
  const t16 = c.d_sua - 0.2;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 celular", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_celular, c.h_dono], punch: [{ at: c.h_celular, s: 1.0 }, { at: c.h_dono, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cls n={(t > c.h_celular - 0.3 ? 1 : 0) + (t > c.h_dono - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="NÃO ESTÁ COM VOCÊ" size={70} />,
    },
    {
      id: "2 terca", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_terca], punch: [{ at: c.t_terca, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ter n={t > c.t_terca - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="VOCÊ FOI UM DIA" size={78} />,
    },
    {
      id: "3 quintal", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_quintal], punch: [{ at: c.t_quintal, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Qtv n={t > c.t_quintal + 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="CÉU CINZA" cor="red" size={108} />,
    },
    {
      id: "4 ipe", a: t4, b: t5, clima: "memoria", vin: 0.8, push: 0.015, hits: [c.p_doze, c.p_ipe], punch: [{ at: c.p_doze, s: 1.0 }, { at: c.p_ipe, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ipe q={prog(t, c.p_ipe - 0.5, 0.8)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="12 ANOS ALI" size={104} />,
    },
    {
      id: "5 mesa", a: t5, b: t6, clima: "memoria", vin: 0.8, push: 0.015, hits: [c.p_mesa - 1.4, c.p_mesa], punch: [{ at: c.p_mesa - 1.4, s: 1.0 }, { at: c.p_mesa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Msa n={(t > c.p_mesa - 1.7 ? 1 : 0) + (t > c.p_mesa - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="E DOMINGO CHEIO" size={76} />,
    },
    {
      id: "6 um dia", a: t6, b: t7, clima: "evento", vin: 0.8, push: 0.015, hits: [c.v_dia, c.v_casa], punch: [{ at: c.v_dia, s: 1.0 }, { at: c.v_casa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Udc n={(t > c.v_dia - 0.3 ? 1 : 0) + (t > c.v_casa - 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="ELE TEM A CASA" cor="green" size={84} />,
    },
    {
      id: "7 cinco", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_cinco], punch: [{ at: c.a_cinco, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t7 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={88}>Me empresta</Tx><Tx y={80} s={88}>cinco fotos?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="PEÇA CINCO" cor="green" size={104} />,
    },
    {
      id: "8 arvore", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_arvore, c.a_vista], punch: [{ at: c.a_arvore, s: 1.0 }, { at: c.a_vista, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dup a={0} b={1} n={(t > c.a_arvore - 0.2 ? 1 : 0) + (t > c.a_vista - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="ÁRVORE E VISTA" size={82} />,
    },
    {
      id: "9 quintal", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_quintal, c.a_festa], punch: [{ at: c.a_quintal, s: 1.0 }, { at: c.a_festa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dup a={2} b={3} n={(t > c.a_quintal - 0.2 ? 1 : 0) + (t > c.a_festa - 1.0 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="QUINTAL E RUA" size={88} />,
    },
    {
      id: "10 reforma", a: t10, b: t11, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_reforma, c.a_reforma + 1.0], punch: [{ at: c.a_reforma, s: 1.0 }, { at: c.a_reforma + 1.0, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rfm n={t > c.a_reforma + 0.8 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="E A REFORMA" size={104} />,
    },
    {
      id: "11 rosto", a: t11, b: t12, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_rosto, c.a_rosto + 0.9], punch: [{ at: c.a_rosto, s: 1.0 }, { at: c.a_rosto + 0.9, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ros n={(t > c.a_rosto - 0.2 ? 1 : 0) + (t > c.a_rosto + 0.8 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="NADA DE ROSTO" cor="red" size={88} />,
    },
    {
      id: "12 autoriza", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_autorizacao], punch: [{ at: c.a_autorizacao, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Aut q={prog(t, c.a_autorizacao, 1.0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="POR ESCRITO" size={104} />,
    },
    {
      id: "13 data", a: t13, b: t14, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_data], punch: [{ at: c.a_data, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dta n={t > c.a_data - 0.1 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="PONHA A DATA" cor="green" size={96} />,
    },
    {
      id: "14 mudou", a: t14, b: t15, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_mudou, c.a_fora], punch: [{ at: c.a_mudou, s: 1.0 }, { at: c.a_fora, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ctd n={(t > c.a_mudou + 0.9 ? 1 : 0) + (t > c.a_fora - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="MUDOU? NÃO USE" cor="red" size={84} />,
    },
    {
      id: "15 ordem", a: t15, b: t16, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_primeiro, c.a_depois - 0.5], punch: [{ at: c.a_primeiro, s: 1.0 }, { at: c.a_depois - 0.5, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ord n={(t > c.a_primeiro - 0.5 ? 1 : 0) + (t > c.a_depois - 0.8 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t15, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="AS SUAS PRIMEIRO" cor="green" size={74} />,
    },
    {
      id: "16 final", a: t16, b: tFim, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_sua, c.d_vida], punch: [{ at: c.d_sua, s: 1.0 }, { at: c.d_vida, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Vda n={(t > c.d_sua ? 1 : 0) + (t > c.d_vida - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="A VIDA QUE CABE" cor="green" size={80} />,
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
