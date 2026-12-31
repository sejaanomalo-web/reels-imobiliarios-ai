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
 * ATIVO-D0331-21 — "Onde vai a mala?" (grade 31/03/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Mala enorme na sala nova → alto do guarda-roupa → aspirador atrás da porta → árvore embaixo da cama → armários fechados → casa bonita × casa boa → pergunta → lista de três → mala no lugar → canto com tomada → depósito no papel → parede com armário → foto do armário vazio → sala × mala.
 * Situação inventada. Fontes na Parte A do roteiro.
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
/** Mala grande (base em 0, ~230 × 290): `k` cor. */
const Mal: React.FC<{ x: number; y: number; s?: number; k: string; r?: number }> = ({ x, y, s = 1, k, r = 0 }) => <g transform={`translate(${x} ${y}) scale(${s}) rotate(${r})`}><path d="M-44 -230 V-286 H44 V-230" fill="none" strokeWidth={16} /><rect x={-112} y={-234} width={224} height={214} rx={28} fill={k} /><path d="M-56 -200 V-54 M0 -200 V-54 M56 -200 V-54" strokeWidth={10} /><circle cx={-70} cy={-10} r={16} fill="#59606E" strokeWidth={10} /><circle cx={70} cy={-10} r={16} fill="#59606E" strokeWidth={10} /></g>;
/** Sofá de frente (base em 0, ~280 × 140). */
const Sof: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-112} y={-138} width={224} height={92} rx={22} fill={k} /><rect x={-140} y={-92} width={56} height={84} rx={18} fill={k} /><rect x={84} y={-92} width={56} height={84} rx={18} fill={k} /><rect x={-90} y={-62} width={180} height={54} rx={12} fill={k} /><path d="M-104 -4 V12 M104 -4 V12" strokeWidth={16} /></g>;
/** Guarda-roupa de duas portas (base em 0, ~280 × 300): `v` aberto e vazio. */
const Gua: React.FC<{ x: number; y: number; s?: number; k: string; v?: number }> = ({ x, y, s = 1, k, v = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-140} y={-300} width={280} height={286} rx={10} fill={v > 0 ? "#2C3E66" : k} /><path d="M-116 -12 V8 M116 -12 V8" strokeWidth={16} />{v > 0 ? <><path d="M-126 -226 H126" stroke="#C9CDD4" strokeWidth={12} /><path d="M-126 -100 H126" stroke="#C9CDD4" strokeWidth={14} /><path d="M-140 -300 L-206 -262 V-2 L-140 -14 Z M140 -300 L206 -262 V-2 L140 -14 Z" fill={k} /></> : <path d="M0 -300 V-14 M-28 -176 V-130 M28 -176 V-130" strokeWidth={12} />}</g>;
/** Aspirador de pé (base em 0, ~140 × 300). */
const Asp: React.FC<{ x: number; y: number; s?: number; k: string; r?: number }> = ({ x, y, s = 1, k, r = 0 }) => <g transform={`translate(${x} ${y}) scale(${s}) rotate(${r})`}><path d="M0 -40 V-250 q0 -46 42 -46" fill="none" strokeWidth={18} /><rect x={-42} y={-190} width={84} height={130} rx={30} fill={k} /><path d="M-82 0 L-58 -46 H58 L82 0 Z" fill="#59606E" /></g>;
/** Bicicleta (base em 0, ~280 × 180). */
const Bik: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} fill="none"><circle cx={-86} cy={-54} r={52} strokeWidth={13} /><circle cx={86} cy={-54} r={52} strokeWidth={13} /><path d="M-86 -54 L-34 -138 H52 L86 -54 M-34 -138 L4 -54 H-86 M4 -54 L52 -138 V-168 H84 M-34 -138 V-160 H-62 h54" stroke={k} strokeWidth={13} /></g>;
/** Berço (base em 0, ~230 × 190). */
const Brc: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-110} y={-130} width={220} height={96} fill="#F4F4F2" /><path d="M-66 -130 V-34 M-22 -130 V-34 M22 -130 V-34 M66 -130 V-34" strokeWidth={10} /><path d="M-110 -180 V0 M110 -180 V0" strokeWidth={24} /><path d="M-110 -180 V0 M110 -180 V0" stroke={k} strokeWidth={10} /></g>;
/** Mala enorme no meio da sala nova: `n` 0–2. */
export const Mls: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-336 190 L-250 90 H250 L336 190 Z" fill={n > 0 ? "#C9CDD4" : "#8E9096"} /><rect x={-250} y={-200} width={500} height={290} fill={n > 0 ? "#59606E" : "#8E9096"} /><rect x={-206} y={-160} width={150} height={120} fill="#C9CDD4" strokeWidth={11} /><Sof x={-130} y={140} s={0.92} k="#F4F4F2" /><g opacity={n > 1 ? 1 : 0.45}><Mal x={150} y={182} s={1.22} k={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} /></g></g>;
/** Mala em cima do guarda-roupa: `n` 0–1. */
export const Alt: React.FC<{ n: number; b?: number }> = ({ n, b = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-336 190 H336" stroke="#C9CDD4" strokeWidth={18} /><Gua x={0} y={180} s={0.86} k="#F4F4F2" /><g transform={`translate(0 ${-78 - 60 * (1 - n)})`}><Mal x={0} y={0} s={0.56} k={n > 0.5 ? (b ? A.hex : DS.cor.alerta.hex) : "#C9CDD4"} r={b ? 0 : 7} /></g></g>;
/** Aspirador atrás da porta: `n` 0–1. */
export const Atr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-336 190 H336" stroke="#C9CDD4" strokeWidth={18} /><rect x={-230} y={-206} width={210} height={396} fill="#2C3E66" /><path d="M-20 -206 L130 -166 V206 L-20 190 Z" fill="#8E9096" /><circle cx={96} cy={24} r={13} fill="#F4F4F2" strokeWidth={9} /><Asp x={224} y={182} s={1.14} k={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} r={9 * n} /></g>;
/** Árvore de Natal embaixo da cama: `n` 0–1. */
export const Cam: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-336 190 H336" stroke="#C9CDD4" strokeWidth={18} /><rect x={-300} y={-170} width={44} height={352} rx={12} fill="#8E9096" /><rect x={-270} y={-60} width={570} height={92} rx={22} fill="#F4F4F2" /><rect x={-244} y={-106} width={136} height={62} rx={20} fill="#C9CDD4" /><path d="M288 20 V182" strokeWidth={26} /><g opacity={n > 0 ? 1 : 0.35} transform="translate(10 112) rotate(90)"><path d="M0 -190 L46 -80 H20 L62 20 H-62 L-20 -80 H-46 Z" fill={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} /><path d="M0 20 V60" strokeWidth={20} /></g></g>;
/** Ninguém perguntou, armários fechados: `n` 0–2. */
export const Fch: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-336 190 H336" stroke="#C9CDD4" strokeWidth={18} />{[-174, 174].map((x, i) => <g key={x} opacity={n > 0 ? 1 : 0.45}><Gua x={x} y={180} s={1.1} k={n > 1 ? "#F4F4F2" : "#C9CDD4"} />{n > 1 ? <g transform={`translate(${x} ${46 + i * 0})`}><path d="M-26 -20 V-44 a26 26 0 0 1 52 0 V-20" fill="none" strokeWidth={13} /><rect x={-44} y={-22} width={88} height={70} rx={12} fill={DS.cor.alerta.hex} strokeWidth={11} /></g> : null}</g>)}</g>;
/** Casa bonita × casa boa (com as caixas dentro): `n` 0–2. */
export const Boa: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["bonita", "boa"].map((a, i) => <g key={a} transform={`translate(${-174 + i * 348} 0)`} opacity={n > i ? 1 : 0.35}><path d="M-166 -66 L0 -200 L166 -66 Z" fill="#59606E" /><rect x={-132} y={-66} width={264} height={176} fill={i && n > 1 ? A.hex : "#F4F4F2"} /><circle cx={-60} cy={18} r={22} fill={DS.apoio.pele[1]} strokeWidth={10} /><path d="M-98 104 Q-98 46 -60 46 Q-22 46 -22 104 Z" fill="#2C3E66" strokeWidth={10} />{i ? <><rect x={14} y={48} width={92} height={58} fill="#C9CDD4" strokeWidth={10} /><rect x={26} y={-10} width={68} height={56} fill="#C9CDD4" strokeWidth={10} /></> : null}<Tx y={184} s={64} cor={n > i ? "#F4F4F2" : "#C9CDD4"}>{a}</Tx></g>)}</g>;
/** Lista com três coisas grandes: `n` 0–3. */
export const Lst: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["mala", "bicicleta", "berço"].map((a, i) => <g key={a} transform={`translate(${-228 + i * 228} 0)`} opacity={n > i ? 1 : 0.35}><rect x={-106} y={-170} width={212} height={270} rx={18} fill={n > i ? "#F4F4F2" : "#C9CDD4"} />{i === 0 ? <Mal x={0} y={74} s={0.78} k={A.hex} /> : i === 1 ? <Bik x={0} y={48} s={0.68} k={A.hex} /> : <Brc x={0} y={62} s={0.78} k={A.hex} />}<Tx y={170} s={48} cor={n > i ? "#F4F4F2" : "#C9CDD4"}>{a}</Tx></g>)}</g>;
/** Canto com tomada para o aspirador: `n` 0–1. */
export const Tom: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-336 190 H336" stroke="#C9CDD4" strokeWidth={18} /><rect x={-250} y={-206} width={250} height={388} fill="#59606E" /><Asp x={-126} y={176} s={1.16} k={n > 0 ? A.hex : "#C9CDD4"} /><path d={`M-80 60 Q40 130 ${n > 0 ? 116 : 60} ${n > 0 ? 6 : 120}`} fill="none" strokeWidth={13} /><rect x={96} y={-104} width={190} height={210} rx={22} fill="#F4F4F2" /><rect x={128} y={-66} width={126} height={134} rx={40} fill={n > 0 ? A.hex : "#C9CDD4"} strokeWidth={11} /><circle cx={166} cy={2} r={10} fill={INK} strokeWidth={0} /><circle cx={216} cy={2} r={10} fill={INK} strokeWidth={0} /></g>;
/** Depósito: no papel × na garagem: `n` 0–2. */
export const Dep: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["no papel", "de verdade"].map((a, i) => <g key={a} transform={`translate(${-174 + i * 348} 0)`} opacity={n > i ? 1 : 0.35}><rect x={-160} y={-196} width={320} height={384} rx={20} fill={i ? "#59606E" : "#F4F4F2"} />{i ? <><rect x={-106} y={-160} width={212} height={222} fill={n > 1 ? A.hex : "#8E9096"} /><path d="M-106 -116 H106 M-106 -72 H106 M-106 -28 H106 M-106 16 H106" strokeWidth={9} /></> : <><rect x={-96} y={-150} width={192} height={196} fill="none" stroke="#8E9096" strokeWidth={12} strokeDasharray="26 20" /><Tx y={-22} s={96} cor={DS.cor.alerta.hex}>?</Tx></>}<Tx y={144} s={54} cor={i ? "#F4F4F2" : INK}>{a}</Tx></g>)}</g>;
/** Parede livre onde cabe um armário: `n` 0–1. */
export const Pde: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-204} width={600} height={390} fill="#8E9096" /><path d="M-336 190 H336" stroke="#C9CDD4" strokeWidth={18} />{n > 0 ? <Gua x={0} y={176} s={1.16} k={A.hex} /> : <rect x={-162} y={-172} width={324} height={332} rx={10} fill="none" stroke="#F4F4F2" strokeWidth={14} strokeDasharray="30 24" />}</g>;
/** Foto do armário vazio: `n` 0–2. */
export const Fot: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-290} y={-190} width={580} height={376} rx={14} fill="#8E9096" /><Gua x={0} y={150} s={1.0} k={n > 1 ? A.hex : "#F4F4F2"} v={n > 0 ? 1 : 0} /><path d="M-330 -130 V-204 H-240 M240 -204 H330 V-130 M330 126 V200 H240 M-240 200 H-330 V126" fill="none" stroke={n > 1 ? "#F4F4F2" : "#C9CDD4"} strokeWidth={24} opacity={n > 1 ? 1 : 0.4} /></g>;
/** Compra a sala, mora com a mala: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["compra", "mora com"].map((a, i) => <g key={a} transform={`translate(${-174 + i * 348} 0)`} opacity={n > i ? 1 : 0.35}><rect x={-160} y={-196} width={320} height={384} rx={20} fill="#F4F4F2" />{i ? <Mal x={0} y={62} s={0.86} k={n > 1 ? A.hex : "#C9CDD4"} /> : <Sof x={0} y={30} s={0.94} k={n > 0 ? "#8E9096" : "#C9CDD4"} />}<Tx y={148} s={62} cor={INK}>{a}</Tx></g>)}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_aspirador - 1.75;
  const t3 = c.t_aspirador - 0.45;
  const t4 = c.t_arvore - 0.45;
  const t5 = c.p_perguntou - 0.45;
  const t6 = c.v_bonita - 0.35;
  const t7 = c.a_lista - 1.55;
  const t8 = c.a_berco - 2.1;
  const t9 = c.a_lugar - 0.8;
  const t10 = c.a_aspirador - 0.5;
  const t11 = c.a_deposito - 0.5;
  const t12 = c.a_parede - 1.7;
  const t13 = c.a_captacao - 0.6;
  const t14 = c.d_sala - 1.2;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 sala", a: 0, b: t2, clima: "conflito", vin: 0.74, push: 0.015, hits: [c.h_amou, c.h_mala], punch: [{ at: c.h_amou, s: 1.0 }, { at: c.h_mala, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mls n={(t > c.h_amou - 0.3 ? 1 : 0) + (t > c.h_mala - 0.7 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="E A MALA?" cor="red" size={100} />,
    },
    {
      id: "2 alto", a: t2, b: t3, clima: "memoria", vin: 0.8, push: 0.015, hits: [t2 + 0.55], punch: [{ at: t2 + 0.55, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Alt n={prog(t, t2 + 0.1, 0.35, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="FOI PARA CIMA" size={82} />,
    },
    {
      id: "3 porta", a: t3, b: t4, clima: "memoria", vin: 0.8, push: 0.015, hits: [c.t_aspirador], punch: [{ at: c.t_aspirador, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Atr n={prog(t, c.t_aspirador - 0.2, 0.35, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="ATRÁS DA PORTA" size={78} />,
    },
    {
      id: "4 cama", a: t4, b: t5, clima: "memoria", vin: 0.8, push: 0.015, hits: [c.t_arvore], punch: [{ at: c.t_arvore, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cam n={t > c.t_arvore - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="EMBAIXO DA CAMA" size={72} />,
    },
    {
      id: "5 fechados", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_perguntou, c.p_fechados], punch: [{ at: c.p_perguntou, s: 1.0 }, { at: c.p_fechados, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fch n={(t > c.p_perguntou - 0.3 ? 1 : 0) + (t > c.p_fechados - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="NINGUÉM ABRIU" cor="red" size={80} />,
    },
    {
      id: "6 boa", a: t6, b: t7, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.v_bonita, c.v_coisas], punch: [{ at: c.v_bonita, s: 1.0 }, { at: c.v_coisas, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Boa n={(t > c.v_bonita - 0.3 ? 1 : 0) + (t > c.v_coisas - 1.7 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="CABE TUDO?" cor="green" size={92} />,
    },
    {
      id: "7 pergunta", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_lista], punch: [{ at: c.a_lista, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t7 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={70}>Três coisas grandes</Tx><Tx y={80} s={70}>que você usa pouco?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t7, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="PERGUNTE ANTES" size={78} />,
    },
    {
      id: "8 lista", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_berco], punch: [{ at: c.a_berco, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lst n={(t > t8 + 0.2 ? 1 : 0) + (t > c.a_berco - 1.0 ? 1 : 0) + (t > c.a_berco - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="A LISTA DELE" size={86} />,
    },
    {
      id: "9 lugar", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_lugar], punch: [{ at: c.a_lugar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Alt b={1} n={prog(t, c.a_lugar + 1.2, 0.4, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="CADA UMA NO LUGAR" cor="green" size={64} />,
    },
    {
      id: "10 tomada", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_aspirador], punch: [{ at: c.a_aspirador, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tom n={t > c.a_aspirador + 0.9 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="TEM TOMADA?" size={86} />,
    },
    {
      id: "11 deposito", a: t11, b: t12, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_deposito], punch: [{ at: c.a_deposito, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dep n={(t > c.a_deposito - 0.2 ? 1 : 0) + (t > c.a_deposito + 1.0 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="VÁ ATÉ LÁ" size={96} />,
    },
    {
      id: "12 parede", a: t12, b: t13, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_parede], punch: [{ at: c.a_parede, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pde n={t > c.a_parede + 0.4 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="CABE UM AQUI" cor="green" size={82} />,
    },
    {
      id: "13 foto", a: t13, b: t14, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_captacao, c.a_vazio], punch: [{ at: c.a_captacao, s: 1.0 }, { at: c.a_vazio, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fot n={(t > c.a_captacao + 0.7 ? 1 : 0) + (t > c.a_vazio - 0.7 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="A FOTO QUE FALTA" cor="green" size={68} />,
    },
    {
      id: "14 final", a: t14, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_sala, c.d_mala], punch: [{ at: c.d_sala, s: 1.0 }, { at: c.d_mala, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_sala - 0.5 ? 1 : 0) + (t > c.d_mala - 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="A MALA FICOU BEM" cor="green" size={68} />,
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
