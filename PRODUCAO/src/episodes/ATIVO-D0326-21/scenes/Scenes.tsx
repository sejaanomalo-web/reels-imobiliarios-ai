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
 * ATIVO-D0326-21 — "Mostre primeiro aos concorrentes" (grade 26/03/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Porta aberta para os colegas → cinco minutos de olhar → o que ninguém vê → visita só de corretores → olhos emprestados → licença do dono → meia hora e café → papel com três perguntas → cinco folhas → conversa com o dono → parceria escrita → clientes atrás dos colegas.
 * Ideia adaptada, sem resultado medido. Fontes na Parte A do roteiro.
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
/** Busto de colega (centro em 0): `k` roupa. */
const Bst: React.FC<{ x: number; y: number; s?: number; k: string; g?: boolean }> = ({ x, y, s = 1, k, g }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-66 76 V48 Q-66 6 0 6 Q66 6 66 48 V76 Z" fill={k} />{g ? <path d="M-10 8 H10 L16 58 L0 74 L-16 58 Z" fill={INK} strokeWidth={0} /> : null}<circle cx={0} cy={-34} r={44} fill={DS.apoio.pele[0]} /><path d="M-44 -38 Q-44 -82 0 -82 Q44 -82 44 -38 Q20 -58 -44 -38 Z" fill={INK} strokeWidth={0} /></g>;
/** Olho (centro em 0): `o` 0–1 abre; `dx` pupila. */
const Olh: React.FC<{ x: number; y: number; s?: number; o: number; k: string; dx?: number }> = ({ x, y, s = 1, o, k, dx = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d={`M-74 0 Q0 ${-78 * Math.max(0.08, o)} 74 0 Q0 ${78 * Math.max(0.08, o)} -74 0 Z`} fill="#F4F4F2" />{o > 0.5 ? <><circle cx={dx} r={27} fill={k} strokeWidth={9} /><circle cx={dx} r={9} fill={INK} strokeWidth={0} /></> : null}</g>;
/** Casa com porta (base em 0, ~330 × 340): `p` 0–1 porta abre. */
const Lar: React.FC<{ x: number; y: number; s?: number; k: string; p: number }> = ({ x, y, s = 1, k, p }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-140 0 V-190 H140 V0 Z" fill={k} /><path d="M-184 -180 L0 -330 L184 -180 Z" fill="#59606E" /><rect x={-46} y={-140} width={92} height={140} fill={p > 0.3 ? "#F4F4F2" : INK} /><path d={`M-46 -140 L${46 - 70 * p} ${-140 + 18 * p} V${-18 * p} L-46 0 Z`} fill="#8E9096" strokeWidth={9} /></g>;
/** Colegas chegando na casa: `n` 0–2; `t` passo. */
export const Prm: React.FC<{ n: number; t: number }> = ({ n, t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={-172} y={186} s={1.04} k={n > 0 ? A.hex : "#C9CDD4"} p={n > 0 ? 1 : 0} />{[0, 1, 2].map((i) => <Bst key={i} x={86 + i * 112} y={98 + 6 * Math.abs(Math.sin(t * 5 + i))} s={0.95} k={n > 1 ? "#F4F4F2" : "#8E9096"} g />)}<g opacity={n > 1 ? 1 : 0.4}><rect x={36} y={-180} width={300} height={104} rx={20} fill={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx x={186} y={-112} s={43} cor={INK}>concorrentes</Tx></g></g>;
/** Cinco minutos de olhar: `p` 0–1 ponteiro; `n` 0–2. */
export const Mnt: React.FC<{ p: number; n: number }> = ({ p, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Olh x={-180} y={0} s={1.9} o={n > 0 ? 1 : 0.55} k={A.hex} dx={14 * Math.sin(p * 9)} /><g transform="translate(180 -10)" opacity={n > 1 ? 1 : 0.55}><rect x={-22} y={-186} width={44} height={36} fill="#8E9096" /><circle r={142} fill="#F4F4F2" /><path d={`M0 0 L0 -112 A112 112 0 0 1 ${112 * Math.sin(p * 0.5236 * 5)} ${-112 * Math.cos(p * 0.5236 * 5)} Z`} fill={A.hex} strokeWidth={9} /><Tx y={92} s={54} cor={INK}>5 min</Tx></g></g>;
/** O que ninguém vê mais: `n` 0–2. */
export const Vej: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["o dono não vê", "você parou de ver"].map((a, i) => <g key={a} transform={`translate(0 ${-96 + i * 192})`} opacity={n > i ? 1 : 0.4}><rect x={-336} y={-78} width={672} height={156} rx={28} fill={n > i ? "#F4F4F2" : "#C9CDD4"} /><Olh x={-242} y={0} s={0.92} o={n > i ? 0.1 : 1} k={A.hex} /><Tx x={82} y={20} s={i ? 50 : 58} cor={INK}>{a}</Tx></g>)}</g>;
/** Porta só para corretores: `n` 0–2. */
export const Sco: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4}><rect x={-336} y={-190} width={340} height={380} rx={22} fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx x={-166} y={-100} s={52} cor={INK}>corretores</Tx><Bst x={-236} y={66} s={1.0} k="#F4F4F2" g /><Bst x={-96} y={66} s={1.0} k="#F4F4F2" g /></g><g opacity={n > 1 ? 1 : 0.4}><rect x={48} y={-190} width={290} height={380} rx={22} fill="#C9CDD4" /><Tx x={193} y={-100} s={54} cor={INK}>público</Tx><path d="M193 -40 m-80 80 a80 80 0 1 0 160 0 a80 80 0 1 0 -160 0 M193 -6 V44 L228 66" fill="none" strokeWidth={18} /><Tx x={193} y={172} s={46} cor={INK}>depois</Tx></g></g>;
/** Cinco pares de olhos: `n` 0–5. */
export const Par: React.FC<{ n: number; t: number }> = ({ n, t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[[-226, -94], [0, -94], [226, -94], [-116, 94], [116, 94]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`} opacity={n > i ? 1 : 0.42}><circle r={92} fill={n > i ? A.hex : "#8E9096"} /><Olh x={-40} y={0} s={0.5} o={n > i ? 1 : 0.1} k="#8E9096" dx={14 * Math.sin(t * 2 + i)} /><Olh x={40} y={0} s={0.5} o={n > i ? 1 : 0.1} k="#8E9096" dx={14 * Math.sin(t * 2 + i)} /></g>)}</g>;
/** Meia hora com café: `n` 0–1; `t` vapor. */
export const Cfe: React.FC<{ n: number; t: number }> = ({ n, t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-190 0)"><circle r={160} fill="#F4F4F2" /><path d="M0 0 V-128 A128 128 0 0 1 0 128 Z" fill={A.hex} strokeWidth={9} /><Tx x={-66} y={20} s={60} cor={INK}>30</Tx></g><g transform="translate(176 30)" opacity={n > 0 ? 1 : 0.45}><path d="M-110 -70 H90 V40 Q90 120 -10 120 Q-110 120 -110 40 Z" fill={n > 0 ? A.hex : "#F4F4F2"} /><path d="M90 -40 Q156 -40 150 16 Q144 62 86 58" fill="none" strokeWidth={24} /><path d="M-136 150 H116" strokeWidth={26} />{[-60, -10, 40].map((x, i) => <path key={x} d={`M${x} -100 q ${18 * Math.sin(t * 3 + i)} -30 0 -56`} fill="none" stroke="#F4F4F2" strokeWidth={13} />)}</g></g>;
/** Papel sem nome com três perguntas: `n` 0–3. */
export const Ppl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-336} y={-196} width={672} height={392} rx={24} fill="#F4F4F2" />{["que preço?", "arrumar o quê?", "tem cliente?"].map((a, i) => <g key={a} transform={`translate(0 ${-118 + i * 118})`} opacity={n > i ? 1 : 0.35}><circle cx={-262} r={39} fill={n > i ? A.hex : "#C9CDD4"} strokeWidth={10} /><Tx x={-262} y={18} s={50} cor={INK}>{`${i + 1}`}</Tx><text x={-192} y={21} fontFamily="Manrope" fontWeight={800} fontSize={58} fill={INK} stroke="none">{a}</text></g>)}</g>;
/** Cinco folhas: `n` 0–2 (juntas; quatro pedem menos). */
export const Cin: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2, 3, 4].map((i) => { const b = i < 4; return <g key={i} transform={`translate(${-268 + i * 134} ${n > 1 && b ? 34 : -20})`} opacity={n > 0 ? 1 : 0.42}><rect x={-58} y={-130} width={116} height={230} rx={12} fill={n > 1 ? (b ? DS.cor.alerta.hex : A.hex) : "#F4F4F2"} /><path d="M-32 -90 H32 M-32 -52 H32" stroke={n > 1 ? INK : "#C9CDD4"} strokeWidth={12} />{n > 1 ? <path d={b ? "M0 -16 V66 m-28 -30 l28 30 l28 -30" : "M0 66 V-16 m-28 30 l28 -30 l28 30"} fill="none" strokeWidth={17} /> : null}</g>; })}</g>;
/** Parceria por escrito: `p` 0–1 assina. */
export const Prr: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Bst x={-262} y={36} s={1.15} k={A.hex} g /><Bst x={262} y={36} s={1.15} k="#F4F4F2" g /><rect x={-168} y={-186} width={336} height={372} rx={20} fill="#F4F4F2" /><Tx y={-106} s={60} cor={INK}>parceria</Tx><path d="M-118 -56 H118 M-118 -10 H60" stroke="#C9CDD4" strokeWidth={15} />{[0, 1].map((i) => { const z = Math.min(1, Math.max(0, p * 2 - i)); return <path key={i} d={`M${-128 + i * 138} 110 q 18 -46 36 -4 t 36 -6 t 38 -6`} fill="none" stroke={A.hex} strokeWidth={14} strokeDasharray={190} strokeDashoffset={190 * (1 - z)} opacity={z > 0.02 ? 1 : 0} />; })}<path d="M-128 142 H-18 M18 142 H128" stroke="#8E9096" strokeWidth={9} /></g>;
/** Colegas e os clientes deles: `n` 0–2. */
export const Esd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={-196} y={186} s={0.94} k={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} p={0} /><Bst x={60} y={20} s={1.2} k={n > 0 ? "#F4F4F2" : "#8E9096"} g />{[[190, -96], [290, -96], [190, 34], [290, 34], [190, 164], [290, 164]].map(([x, y], i) => <Bst key={i} x={x} y={y - 24} s={0.62} k={n > 1 ? A.hex : "#8E9096"} />)}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_loucura - 0.7;
  const t3 = c.t_minutos + 1.35;
  const t4 = c.p_unidos - 0.95;
  const t5 = c.v_entregando - 1.25;
  const t6 = c.a_licenca - 0.75;
  const t7 = c.a_cafe - 1.15;
  const t8 = c.a_papel - 0.5;
  const t9 = c.a_junte - 0.3;
  const t10 = c.a_quatro + 2.6;
  const t11 = c.a_parceria - 1.95;
  const t12 = c.d_esconde - 0.75;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 concorrentes", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_casa, c.h_concorrentes], punch: [{ at: c.h_casa, s: 1.0 }, { at: c.h_concorrentes, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prm n={(t > c.h_casa - 0.4 ? 1 : 0) + (t > c.h_concorrentes - 0.5 ? 1 : 0)} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="ANTES DO ANÚNCIO" size={74} />,
    },
    {
      id: "2 minutos", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_loucura, c.t_minutos], punch: [{ at: c.t_loucura, s: 1.0 }, { at: c.t_minutos, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mnt n={(t > c.t_loucura + 0.6 ? 1 : 0) + (t > c.t_minutos - 0.8 ? 1 : 0)} p={prog(t, c.t_minutos - 0.8, 1.6, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="OLHO TREINADO" size={78} />,
    },
    {
      id: "3 ver", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [t4 - 0.9], punch: [{ at: t4 - 0.9, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Vej n={(t > t3 + 0.35 ? 1 : 0) + (t > t3 + 1.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="NINGUÉM VÊ MAIS" cor="red" size={72} />,
    },
    {
      id: "4 so corretores", a: t4, b: t5, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.p_unidos, c.p_publico], punch: [{ at: c.p_unidos, s: 1.0 }, { at: c.p_publico, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sco n={(t > c.p_unidos + 0.8 ? 1 : 0) + (t > c.p_publico - 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="LÁ FORA É COMUM" size={72} />,
    },
    {
      id: "5 olhos", a: t5, b: t6, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.v_entregando, c.v_emprestado], punch: [{ at: c.v_entregando, s: 1.0 }, { at: c.v_emprestado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Par n={Math.floor(5.9 * prog(t, c.v_emprestado - 0.2, 1.0, ease.linear))} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t5, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="OLHOS EMPRESTADOS" cor="green" size={66} />,
    },
    {
      id: "6 licenca", a: t6, b: t7, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_licenca], punch: [{ at: c.a_licenca, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t6 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={88}>Posso trazer</Tx><Tx y={80} s={88}>cinco colegas?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="PEÇA LICENÇA" cor="green" size={80} />,
    },
    {
      id: "7 cafe", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_cafe], punch: [{ at: c.a_cafe, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cfe n={t > c.a_cafe - 0.35 ? 1 : 0} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="MEIA HORA" cor="green" size={86} />,
    },
    {
      id: "8 papel", a: t8, b: t9, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_papel, c.a_preco, c.a_cliente], punch: [{ at: c.a_papel, s: 1.0 }, { at: c.a_preco, s: 1.0 }, { at: c.a_cliente, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ppl n={(t > c.a_preco - 0.6 ? 1 : 0) + (t > c.a_preco + 1.1 ? 1 : 0) + (t > c.a_cliente - 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="PAPEL SEM NOME" size={76} />,
    },
    {
      id: "9 folhas", a: t9, b: t10, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_junte, c.a_quatro], punch: [{ at: c.a_junte, s: 1.0 }, { at: c.a_quatro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cin n={(t > c.a_junte - 0.15 ? 1 : 0) + (t > c.a_quatro + 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="QUATRO PEDEM MENOS" cor="red" size={64} />,
    },
    {
      id: "10 opiniao", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [t10 + 1.2], punch: [{ at: t10 + 1.2, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t10 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={88}>Não sou só eu.</Tx><Tx y={80} s={88}>São cinco.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="LEVE AO DONO" cor="green" size={80} />,
    },
    {
      id: "11 parceria", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_parceria], punch: [{ at: c.a_parceria, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prr p={prog(t, c.a_parceria - 0.2, 1.0, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="TUDO POR ESCRITO" cor="green" size={70} />,
    },
    {
      id: "12 clientes", a: t12, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_esconde, c.d_clientes], punch: [{ at: c.d_esconde, s: 1.0 }, { at: c.d_clientes, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Esd n={(t > c.d_esconde + 0.5 ? 1 : 0) + (t > c.d_clientes - 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="NÃO ESCONDA" cor="green" size={84} />,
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
