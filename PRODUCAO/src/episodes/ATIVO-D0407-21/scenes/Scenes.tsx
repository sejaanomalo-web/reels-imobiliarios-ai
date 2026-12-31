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
 * ATIVO-D0407-21 — "Arrume um cliente chato, de mentira" (grade 07/04/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Cara emburrada → cinco papéis → frases em balões → vou pensar → treino × visita → sorteio → quinze segundos → resposta a dois → troca de lugar → como soa do outro lado → não inventar → eu confirmo → segunda-feira → papel novo → sozinho → colega × cliente.
 * Colega e frases inventados. Fontes na Parte A do roteiro.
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
/** Papel dobrado (centro em 0, ~150 × 190). */
const Ppd: React.FC<{ x: number; y: number; s?: number; r?: number; k: string; a?: string }> = ({ x, y, s = 1, r = 0, k, a }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-75 -95 H40 L75 -60 V95 H-75 Z" fill={k} /><path d="M40 -95 V-60 H75" fill="none" strokeWidth={11} />{a ? <Tx y={40} s={96} cor={INK}>{a}</Tx> : <path d="M-44 -10 H44 M-44 34 H20" stroke="#8E9096" strokeWidth={15} />}</g>;
/** Cliente emburrado com etiqueta: `n` 0–2. */
export const Cht: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><circle cy={-46} r={150} fill={DS.apoio.pele[2]} /><path d="M-150 -70 Q-140 -206 0 -206 Q140 -206 150 -70 Q70 -140 0 -136 Q-70 -140 -150 -70 Z" fill="#59606E" /><path d="M-92 -84 L-28 -58 M92 -84 L28 -58" strokeWidth={20} /><circle cx={-54} cy={-28} r={13} fill={INK} strokeWidth={4} /><circle cx={54} cy={-28} r={13} fill={INK} strokeWidth={4} /><path d={n > 0 ? "M-52 52 Q0 14 52 52" : "M-46 40 H46"} fill="none" strokeWidth={18} />{n > 1 ? <g transform="translate(0 142) rotate(-4)"><rect x={-220} y={-58} width={440} height={112} rx={18} fill={A.hex} /><Tx y={22} s={68} cor={INK}>de mentira</Tx></g> : null}</g>;
/** Cinco papéis: `n` 0–5. */
export const Cnc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2, 3, 4].map((i) => <g key={i} opacity={n > i ? 1 : 0.35}><Ppd x={-256 + i * 128} y={20 + 26 * Math.abs(i - 2)} r={-12 + i * 6} s={0.98} k={n > i ? (i % 2 ? "#F4F4F2" : "#C9CDD4") : "#8E9096"} a={String(i + 1)} /></g>)}</g>;
/** Frases que travam: `n` 0–3. */
export const Frs: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["tá caro", "vi mais barato", "vai valorizar?"].map((a, i) => <g key={a} transform={`translate(${i % 2 ? 36 : -36} ${-138 + i * 138})`} opacity={n > i ? 1 : 0.3}><rect x={-270} y={-58} width={540} height={114} rx={34} fill={n > i ? "#F4F4F2" : "#8E9096"} /><path d={i % 2 ? "M190 56 L226 84 L238 50 Z" : "M-190 56 L-226 84 L-238 50 Z"} fill={n > i ? "#F4F4F2" : "#8E9096"} strokeWidth={8} /><Tx y={24} s={64} cor={INK}>{a}</Tx></g>)}</g>;
/** Treino × visita: `n` 0–2. */
export const Trv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.35}><Cd x={-174} w={322} h={360} k={n > 0 ? A.hex : "#C9CDD4"} /><Tx x={-174} y={-60} s={74} cor={INK}>treino</Tx><path d="M-290 -20 H-58" strokeWidth={9} /><Tx x={-174} y={92} s={92} cor={INK}>R$ 0</Tx></g><g opacity={n > 1 ? 1 : 0.35}><Cd x={174} w={322} h={360} k={n > 1 ? DS.cor.alerta.hex : "#F4F4F2"} /><Tx x={174} y={-60} s={74} cor={INK}>visita</Tx><path d="M58 -20 H290" strokeWidth={9} /><Tx x={174} y={84} s={54} cor={INK}>o negócio</Tx></g></g>;
/** Sorteio: `p` papel subindo 0–1. */
export const Srt: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Ppd x={-60} y={-20} s={0.8} r={-14} k="#C9CDD4" /><Ppd x={74} y={-16} s={0.8} r={16} k="#C9CDD4" /><g transform={`translate(0 ${-10 - 100 * p})`}><Ppd x={0} y={0} s={0.96} r={6 * p} k={p > 0.5 ? A.hex : "#F4F4F2"} a={p > 0.5 ? "3" : undefined} /></g><path d="M-170 20 H170 L138 200 H-138 Z" fill="#6E86B0" /><path d="M-154 78 H154" stroke="#F4F4F2" strokeWidth={17} /></g>;
/** Cronômetro: `p` 0–1. */
export const Crn: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-32} y={-232} width={64} height={46} rx={8} fill="#8E9096" /><circle cy={6} r={186} fill="#59606E" /><circle cy={6} r={150} fill="#F4F4F2" strokeWidth={12} /><path d="M0 6 V-112" transform={`rotate(${90 * p} 0 6)`} stroke={A.hex} strokeWidth={20} /><Tx y={104} s={104} cor={INK}>15 s</Tx><circle cy={6} r={16} fill={INK} strokeWidth={4} /></g>;
/** Resposta escrita a dois: `n` 0–1. */
export const Esr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-190} y={-200} width={380} height={396} rx={22} fill="#F4F4F2" /><Tx y={-116} s={64} cor={INK}>resposta</Tx><path d={n > 0 ? "M-130 -40 H130 M-130 24 H130 M-130 88 H20" : "M-130 -40 H40"} stroke={n > 0 ? A.hex : "#C9CDD4"} strokeWidth={22} />{[-1, 1].map((d) => <g key={d} transform={`translate(${d * 196} ${d > 0 ? 96 : 10}) rotate(${d * 34}) scale(1.1)`}><path d="M-22 -140 H22 V60 L0 104 L-22 60 Z" fill={d > 0 ? "#6E86B0" : "#C9CDD4"} /><path d="M-22 60 H22" strokeWidth={10} /></g>)}</g>;
/** Troca de lugar: `p` 0–1. */
export const Tro: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={-190 + 380 * p} y={150} s={1.02} k={A.hex} p={DS.apoio.pele[1]} /><Pes x={190 - 380 * p} y={150} s={1.02} k="#6E7480" p={DS.apoio.pele[3]} /><path d="M-110 -160 Q0 -224 104 -164 M110 -156 l-46 6 M110 -156 l-12 -46" stroke="#F4F4F2" strokeWidth={18} fill="none" /><Tx x={-190} y={210} s={52} cor="#F4F4F2">corretor</Tx><Tx x={190} y={210} s={52} cor="#F4F4F2">cliente</Tx></g>;
/** Ouvir do outro lado: `n` 0–1. */
export const Ouv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-160 0)"><rect x={-150} y={-120} width={300} height={190} rx={34} fill="#F4F4F2" /><path d="M20 70 L70 124 L84 66 Z" fill="#F4F4F2" strokeWidth={10} /><path d="M-100 -60 H100 M-100 -14 H100 M-100 32 H30" stroke="#C9CDD4" strokeWidth={18} /></g><g transform="translate(200 0)"><path d="M-70 -40 Q-70 -150 20 -150 Q110 -150 110 -50 Q110 20 60 60 Q30 90 26 130 Q14 176 -34 160 Q-60 148 -56 116" fill={n > 0 ? A.hex : DS.apoio.pele[1]} /><path d="M-24 -40 Q-24 -104 26 -104 Q66 -104 62 -44 Q58 0 20 14" fill="none" strokeWidth={15} /></g>{n > 0 ? <path d="M40 -60 Q60 -20 40 20 M76 -84 Q108 -20 76 44" fill="none" stroke={A.hex} strokeWidth={16} /> : null}</g>;
/** Não pode inventar: `n` 0–1. */
export const Inv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-150} width={600} height={300} rx={28} fill="#F4F4F2" /><Tx y={-50} s={64} cor={INK}>a única regra</Tx><path d="M-240 -10 H240" strokeWidth={9} /><Tx y={92} s={92} cor={INK}>inventar</Tx>{n > 0 ? <><path d="M-226 96 L226 34" stroke={DS.cor.alerta.hex} strokeWidth={15} /><Sel x={276} y={-136} c={false} r={54} /></> : null}</g>;
/** Toda segunda, dez minutos: `n` 0–2. */
export const Sgd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-196} width={600} height={390} rx={26} fill="#F4F4F2" />{["seg", "ter", "qua", "qui", "sex"].map((a, i) => <g key={a} transform={`translate(${-232 + i * 116} 0)`}><Tx y={-126} s={46} cor={INK}>{a}</Tx>{[0, 1, 2].map((j) => <rect key={j} x={-42} y={-92 + j * 92} width={84} height={72} rx={11} fill={!i && n > 0 ? A.hex : "#C9CDD4"} strokeWidth={9} />)}{!i && n > 1 ? [0, 1, 2].map((j) => <Tx key={j} y={-38 + j * 92} s={48} cor={INK}>10</Tx>) : null}</g>)}</g>;
/** Papel fácil sai, papel novo entra: `n` 0–1. */
export const Nov: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 0.45 : 1}><Ppd x={-180} y={-20} s={1.5} k="#C9CDD4" /><Tx x={-180} y={190} s={62} cor="#F4F4F2">fácil</Tx></g><path d="M-48 -20 H26 M52 -20 l-40 -34 M52 -20 l-40 34" stroke="#F4F4F2" strokeWidth={20} fill="none" /><g opacity={n > 0 ? 1 : 0.35}><Ppd x={190} y={-20} s={1.5} k={n > 0 ? A.hex : "#8E9096"} a="?" /><Tx x={190} y={190} s={62} cor="#F4F4F2">nova</Tx></g></g>;
/** Colega × cliente: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["colega", "cliente"].map((a, i) => <g key={a} transform={`translate(${-174 + i * 348} 0)`} opacity={n > i ? 1 : 0.35}><Cd x={0} w={322} h={384} k={i ? "#C9CDD4" : n > 0 ? A.hex : "#8E9096"} /><Pes x={0} y={66} s={0.9} k={i ? "#6E86B0" : "#F4F4F2"} p={DS.apoio.pele[i ? 1 : 3]} /><Tx y={154} s={70} cor={INK}>{a}</Tx>{n > i ? <Sel x={118} y={-168} c={!i} r={48} /> : null}</g>)}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_colega - 0.75;
  const t3 = c.p_caro - 0.75;
  const t4 = c.p_pensar - 1.7;
  const t5 = c.v_treino - 0.5;
  const t6 = c.a_sorteia - 0.6;
  const t7 = c.a_quinze - 1.1;
  const t8 = c.a_escrevam - 0.7;
  const t9 = c.a_troquem - 0.75;
  const t10 = c.a_troquem + 2.4;
  const t11 = c.a_inventar - 1.7;
  const t12 = c.a_hoje - 2.6;
  const t13 = c.a_segunda - 1.3;
  const t14 = c.a_nova - 1.9;
  const t15 = c.a_sozinho - 1.0;
  const t16 = c.d_colega - 1.6;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 chato", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_chato, c.h_mentira], punch: [{ at: c.h_chato, s: 1.0 }, { at: c.h_mentira, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cht n={(t > c.h_chato - 0.4 ? 1 : 0) + (t > c.h_mentira - 0.15 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="ARRUME UM ASSIM" size={72} />,
    },
    {
      id: "2 papeis", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_colega, c.t_papeis], punch: [{ at: c.t_colega, s: 1.0 }, { at: c.t_papeis, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cnc n={Math.max(0, Math.min(5, Math.floor((t - c.t_papeis + 0.4) / 0.22) + 1))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="CINCO PAPÉIS" size={84} />,
    },
    {
      id: "3 frases", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_caro, c.p_barato, c.p_valorizar], punch: [{ at: c.p_caro, s: 1.0 }, { at: c.p_barato, s: 1.0 }, { at: c.p_valorizar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Frs n={(t > c.p_caro - 0.3 ? 1 : 0) + (t > c.p_barato - 0.5 ? 1 : 0) + (t > c.p_valorizar - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="O QUE TRAVA VOCÊ" cor="red" size={70} />,
    },
    {
      id: "4 pensar", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_pensar], punch: [{ at: c.p_pensar, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t4 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={84}>Vou falar com a</Tx><Tx y={80} s={84}>mãe e pensar…</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="E A PIOR DELAS" cor="red" size={76} />,
    },
    {
      id: "5 treino", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_treino, c.v_negocio], punch: [{ at: c.v_treino, s: 1.0 }, { at: c.v_negocio, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Trv n={(t > c.v_treino - 0.25 ? 1 : 0) + (t > c.v_negocio - 1.0 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="QUANTO CUSTA TRAVAR" size={62} />,
    },
    {
      id: "6 sorteio", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_sorteia], punch: [{ at: c.a_sorteia, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Srt p={prog(t, c.a_sorteia - 0.3, 0.5)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="ELE SORTEIA" size={86} />,
    },
    {
      id: "7 quinze", a: t7, b: t8, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_quinze], punch: [{ at: c.a_quinze, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Crn p={prog(t, t7, 1.6, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="RESPONDA!" cor="red" size={92} />,
    },
    {
      id: "8 escrevam", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_escrevam], punch: [{ at: c.a_escrevam, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Esr n={t > c.a_escrevam - 0.1 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="ESCREVAM JUNTOS" cor="green" size={72} />,
    },
    {
      id: "9 troca", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_troquem], punch: [{ at: c.a_troquem, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tro p={prog(t, c.a_troquem - 0.2, 0.9, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t9, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="AGORA, TROQUEM" size={76} />,
    },
    {
      id: "10 ouvir", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [t10 + 1.6], punch: [{ at: t10 + 1.6, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ouv n={t > t10 + 1.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="COMO ISSO SOA?" size={78} />,
    },
    {
      id: "11 inventar", a: t11, b: t12, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_inventar], punch: [{ at: c.a_inventar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Inv n={t > c.a_inventar - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="SEM INVENTAR" cor="red" size={82} />,
    },
    {
      id: "12 hoje", a: t12, b: t13, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_hoje], punch: [{ at: c.a_hoje, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t12 + 0.3} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Eu confirmo e</Tx><Tx y={80} s={92}>te falo hoje</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="QUANDO NÃO SABE" cor="green" size={70} />,
    },
    {
      id: "13 segunda", a: t13, b: t14, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_segunda], punch: [{ at: c.a_segunda, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sgd n={(t > c.a_segunda - 0.3 ? 1 : 0) + (t > c.a_segunda - 0.05 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="DEZ MINUTOS" size={86} />,
    },
    {
      id: "14 nova", a: t14, b: t15, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_nova], punch: [{ at: c.a_nova, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Nov n={t > c.a_nova - 0.5 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="TROQUE O PAPEL" size={76} />,
    },
    {
      id: "15 sozinho", a: t15, b: t16, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_sozinho], punch: [{ at: c.a_sozinho, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Srt p={prog(t, c.a_sozinho - 0.3, 0.5)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="FALE EM VOZ ALTA" cor="green" size={72} />,
    },
    {
      id: "16 final", a: t16, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_colega, c.d_cliente], punch: [{ at: c.d_colega, s: 1.0 }, { at: c.d_cliente, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_colega - 0.3 ? 1 : 0) + (t > c.d_cliente - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="ONDE TRAVAR?" cor="green" size={82} />,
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
