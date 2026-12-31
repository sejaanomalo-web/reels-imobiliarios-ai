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
 * ATIVO-D0328-21 — "Mostre a casa de praia em maio" (grade 28/03/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Calendário de maio e casa → sol e varanda cheia → terça com a padaria fechada → casa trancada → comprou janeiro → telefone → convite para um dia comum → comércio aberto → vizinho o ano inteiro → quem cuida → custo por mês → folha → praia, serra, cidade → confiança → casa acesa numa terça nublada.
 * Método proposto, sem resultado medido; exemplo inventado. Fontes na Parte A do roteiro.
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
/** Casa de praia com varanda (base em 0, ~300 × 270): `k` parede; `j` janela. */
const Cpr: React.FC<{ x: number; y: number; s?: number; k: string; j: string }> = ({ x, y, s = 1, k, j }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-120} y={-160} width={240} height={160} fill={k} /><path d="M-160 -154 L0 -272 L160 -154 Z" fill="#59606E" /><rect x={-88} y={-122} width={72} height={62} rx={8} fill={j} strokeWidth={9} /><rect x={22} y={-110} width={62} height={110} rx={8} fill={j} strokeWidth={9} /></g>;
/** Sol com raios (centro em 0). */
const Sol: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d="M0 -72 V-100" transform={`rotate(${i * 45})`} stroke={k} strokeWidth={18} />)}<circle r={54} fill={k} /></g>;
/** Nuvem (centro em 0, ~220 × 110). */
const Nuv: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M-70 46 Q-116 46 -112 6 Q-108 -30 -68 -28 Q-54 -72 -6 -66 Q34 -72 48 -34 Q104 -36 108 8 Q108 46 66 46 Z" fill={k} />;
/** Folha de calendário (canto em 0): mês ou dia. */
const Cln: React.FC<{ x: number; y: number; w: number; h: number; k: string; a: string; sz: number; children?: React.ReactNode }> = ({ x, y, w, h, k, a, sz, children }) => <g transform={`translate(${x} ${y})`}><rect width={w} height={h} rx={20} fill="#F4F4F2" /><rect width={w} height={104} rx={20} fill={k} />{[0.25, 0.75].map((q) => <path key={q} d={`M${w * q} -22 V20`} strokeWidth={20} />)}<Tx x={w / 2} y={76} s={sz} cor={INK}>{a}</Tx>{children}</g>;
/** Pessoa de busto (base em 0). */
const Bst: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-52 0 V-20 Q-52 -58 0 -58 Q52 -58 52 -20 V0 Z" fill={k} /><circle cy={-88} r={34} fill={DS.apoio.pele[0]} /></g>;
/** Maio e a casa: `n` 0–2. */
export const Cma: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Cpr x={-172} y={180} s={1.02} k={n > 0 ? "#F4F4F2" : "#C9CDD4"} j={n > 0 ? A.hex : "#8E9096"} /><path d="M-336 186 H-10" stroke="#C9CDD4" strokeWidth={18} /><g opacity={n > 1 ? 1 : 0.4}><Cln x={36} y={-168} w={300} h={350} k={n > 1 ? A.hex : "#C9CDD4"} a="maio" sz={76}><Nuv x={150} y={214} s={1.05} k="#8E9096" /></Cln></g></g>;
/** Verão: sol e varanda cheia: `n` 0–2. */
export const Ver: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Sol x={-234} y={-92} s={0.98} k={n > 0 ? "#F4F4F2" : "#8E9096"} /><Cpr x={60} y={90} s={1.05} k="#C9CDD4" j="#F4F4F2" /><rect x={-336} y={90} width={672} height={94} rx={12} fill="#59606E" /><g opacity={n > 1 ? 1 : 0.3}>{[-262, -132, 0, 132, 262].map((q, i) => <Bst key={q} x={q} y={96} s={0.98} k={n > 1 ? (i % 2 ? A.hex : "#F4F4F2") : "#8E9096"} />)}</g></g>;
/** Terça de maio e padaria fechada: `n` 0–2. */
export const Trc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.42}><Cln x={-336} y={-160} w={272} h={330} k={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} a="terça" sz={72}><Nuv x={136} y={204} s={0.94} k="#8E9096" /></Cln></g><g opacity={n > 1 ? 1 : 0.42}><rect x={0} y={-90} width={330} height={274} fill="#8E9096" /><path d="M-16 -170 H346 L330 -84 H0 Z" fill="#59606E" /><Tx x={165} y={-108} s={50} cor="#F4F4F2">padaria</Tx>{[0, 1, 2, 3].map((i) => <path key={i} d={`M30 ${-44 + i * 56} H300`} stroke="#59606E" strokeWidth={14} />)}<rect x={42} y={36} width={246} height={92} rx={14} fill={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx x={165} y={98} s={50} cor={INK}>fechada</Tx></g></g>;
/** Casa trancada: `n` 0–1. */
export const Tcd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Cpr x={-150} y={180} s={1.2} k="#8E9096" j={INK} /><g opacity={n > 0 ? 1 : 0.4}><path d="M120 -20 V-86 Q120 -160 196 -160 Q272 -160 272 -86 V-20" fill="none" stroke="#C9CDD4" strokeWidth={30} /><rect x={76} y={-24} width={240} height={206} rx={26} fill={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx x={196} y={64} s={72} cor={INK}>2</Tx><Tx x={196} y={138} s={58} cor={INK}>meses</Tx></g></g>;
/** Comprou janeiro: `n` 0–2. */
export const Jnr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 1 ? 0.45 : 1}><Cpr x={-186} y={172} s={0.98} k={n > 0 ? "#F4F4F2" : "#C9CDD4"} j="#8E9096" />{n > 1 ? <><path d="M-330 150 L-40 -80" strokeWidth={34} /><path d="M-330 150 L-40 -80" stroke={DS.cor.alerta.hex} strokeWidth={14} /></> : null}</g><g opacity={n > 1 ? 1 : 0.38}><Cln x={30} y={-172} w={306} h={350} k={n > 1 ? A.hex : "#C9CDD4"} a="janeiro" sz={66}><Sol x={153} y={226} s={0.86} k="#8E9096" /></Cln></g></g>;
/** Ligar para quem gostou: `n` 0–1. */
export const Lgr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-190} width={216} height={380} rx={34} fill="#59606E" /><rect x={-274} y={-156} width={164} height={312} rx={16} fill="#F4F4F2" strokeWidth={9} /><circle cx={-192} cy={78} r={50} fill={n > 0 ? A.hex : "#C9CDD4"} strokeWidth={10} /><circle cx={-192} cy={-60} r={44} fill="#C9CDD4" strokeWidth={9} /><path d="M-52 -60 Q-22 0 -52 60 M-10 -92 Q34 0 -10 92" fill="none" stroke={n > 0 ? A.hex : "#8E9096"} strokeWidth={20} /><Bst x={196} y={78} s={1.45} k={n > 0 ? A.hex : "#C9CDD4"} /><rect x={66} y={100} width={264} height={86} rx={18} fill={n > 0 ? "#F4F4F2" : "#C9CDD4"} /><Tx x={198} y={160} s={54} cor={INK}>gostou</Tx></g>;
/** O que abre o ano inteiro: `n` 0–3. */
export const Abr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["mercado", "farmácia", "posto"].map((a, i) => <g key={a} transform={`translate(0 ${-130 + i * 130})`} opacity={n > i ? 1 : 0.38}><rect x={-336} y={-54} width={672} height={112} rx={24} fill={n > i ? "#F4F4F2" : "#C9CDD4"} /><circle cx={-268} cy={2} r={36} fill={n > i ? A.hex : "#8E9096"} strokeWidth={9} />{n > i ? <path d="M-284 2 l12 14 l22 -28" fill="none" strokeWidth={13} /> : null}<Tx x={40} y={22} s={68} cor={INK}>{a}</Tx></g>)}</g>;
/** Rua com uma casa acesa: `n` 0–1. */
export const Rua: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-336 132 H336 V188 H-336 Z" fill="#59606E" /><path d="M-300 160 H300" stroke="#F4F4F2" strokeWidth={12} strokeDasharray="50 40" />{[0, 1, 2].map((i) => <Cpr key={i} x={-224 + i * 224} y={132} s={0.68} k={i === 1 && n > 0 ? "#F4F4F2" : "#8E9096"} j={i === 1 && n > 0 ? A.hex : INK} />)}<g opacity={n > 0 ? 1 : 0.35}><rect x={-150} y={-190} width={300} height={92} rx={18} fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx y={-126} s={46} cor={INK}>o ano todo</Tx></g></g>;
/** Quem cuida: janela, grama, chave: `n` 0–3. */
export const Cui: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["abre", "corta", "olha"].map((a, i) => <g key={a} transform={`translate(${-226 + i * 226} 0)`} opacity={n > i ? 1 : 0.35}><rect x={-104} y={-176} width={208} height={250} rx={22} fill={n > i ? "#F4F4F2" : "#C9CDD4"} />{i === 0 ? <><rect x={-58} y={-128} width={116} height={150} fill={INK} strokeWidth={9} /><path d="M-58 -128 L-90 -106 V44 L-58 22 M58 -128 L90 -106 V44 L58 22" fill={A.hex} strokeWidth={9} /></> : i === 1 ? <><path d="M-78 30 L-58 -40 L-40 30 L-18 -66 L0 30 L22 -48 L40 30 L62 -30 L78 30 Z" fill={n > 1 ? A.hex : "#8E9096"} strokeWidth={9} /><path d="M-70 -108 H40 l30 28" fill="none" stroke="#59606E" strokeWidth={20} /></> : <><path d="M-80 -50 Q0 -130 80 -50 Q0 30 -80 -50 Z" fill="#F4F4F2" strokeWidth={11} /><circle cy={-50} r={30} fill={n > 2 ? A.hex : "#8E9096"} strokeWidth={9} /></>}<rect x={-104} y={96} width={208} height={92} rx={18} fill={n > i ? A.hex : "#C9CDD4"} /><Tx y={160} s={58} cor={INK}>{a}</Tx></g>)}</g>;
/** Custo por mês: `n` 0–1. */
export const Cst: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-320} y={-190} width={270} height={380} rx={26} fill="#59606E" /><rect x={-288} y={-156} width={206} height={84} rx={12} fill="#F4F4F2" strokeWidth={9} /><Tx x={-185} y={-94} s={56} cor={INK}>R$</Tx>{Array.from({ length: 9 }, (_, i) => <rect key={i} x={-288 + (i % 3) * 72} y={-42 + Math.floor(i / 3) * 74} width={62} height={56} rx={10} fill={i === 8 && n > 0 ? A.hex : "#C9CDD4"} strokeWidth={7} />)}<Cln x={24} y={-150} w={300} h={330} k={n > 0 ? A.hex : "#C9CDD4"} a="por mês" sz={60}>{Array.from({ length: 12 }, (_, i) => <rect key={i} x={30 + (i % 4) * 62} y={136 + Math.floor(i / 4) * 60} width={46} height={42} rx={6} fill="#C9CDD4" strokeWidth={6} />)}</Cln></g>;
/** Folha com as quatro respostas: `n` 0–4. */
export const Flh: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-290} y={-198} width={580} height={396} rx={22} fill="#F4F4F2" />{["o que abre", "quem mora", "quem cuida", "quanto custa"].map((a, i) => <g key={a} transform={`translate(0 ${-140 + i * 93})`} opacity={n > i ? 1 : 0.35}><circle cx={-226} cy={0} r={30} fill={n > i ? A.hex : "#C9CDD4"} strokeWidth={8} /><Tx x={-226} y={16} s={42} cor={INK}>{String(i + 1)}</Tx><Tx x={44} y={20} s={58} cor={INK}>{a}</Tx></g>)}</g>;
/** Praia, serra e cidade: `n` 0–3. */
export const Tri: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["praia", "serra", "cidade"].map((a, i) => <g key={a} transform={`translate(${-226 + i * 226} 0)`} opacity={n > i ? 1 : 0.35}><rect x={-104} y={-176} width={208} height={250} rx={22} fill={n > i ? "#F4F4F2" : "#C9CDD4"} />{i === 0 ? <><Sol x={30} y={-106} s={0.46} k="#8E9096" /><path d="M-78 -10 q26 -30 52 0 t52 0 t52 0 M-78 36 q26 -30 52 0 t52 0 t52 0" fill="none" stroke="#6E86B0" strokeWidth={16} /></> : i === 1 ? <path d="M-86 44 L-20 -120 L16 -44 L40 -88 L86 44 Z" fill="#8E9096" /> : <><rect x={-74} y={-60} width={56} height={104} fill="#8E9096" /><rect x={-14} y={-130} width={52} height={174} fill="#59606E" /><rect x={42} y={-30} width={40} height={74} fill="#8E9096" /></>}<rect x={-104} y={96} width={208} height={92} rx={18} fill={n > i ? A.hex : "#C9CDD4"} /><Tx y={158} s={i === 2 ? 52 : 56} cor={INK}>{a}</Tx></g>)}</g>;
/** Perdeu uma visita, não a confiança: `n` 0–2. */
export const Cnf: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4} transform="translate(0 -96)"><rect x={-320} y={-76} width={640} height={152} rx={26} fill={n > 0 ? "#C9CDD4" : "#8E9096"} /><Tx y={26} s={76} cor={INK}>uma visita</Tx>{n > 0 ? <><path d="M-230 40 L230 -40" strokeWidth={30} /><path d="M-230 40 L230 -40" stroke={DS.cor.alerta.hex} strokeWidth={14} /></> : null}</g><g opacity={n > 1 ? 1 : 0.4} transform="translate(0 96)"><rect x={-320} y={-76} width={640} height={152} rx={26} fill={n > 1 ? A.hex : "#C9CDD4"} /><circle cx={-240} cy={0} r={42} fill="#F4F4F2" strokeWidth={9} /><path d="M-260 0 l15 17 l28 -36" fill="none" strokeWidth={15} /><Tx x={50} y={26} s={78} cor={INK}>confiança</Tx></g></g>;
/** Casa acesa numa terça nublada: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-336 186 H336" stroke="#C9CDD4" strokeWidth={18} /><Cpr x={-160} y={180} s={1.12} k={n > 0 ? "#F4F4F2" : "#C9CDD4"} j={n > 0 ? A.hex : "#8E9096"} /><g opacity={n > 1 ? 1 : 0.42}><Cln x={76} y={-140} w={260} h={300} k={n > 1 ? A.hex : "#C9CDD4"} a="terça" sz={68}><Nuv x={130} y={194} s={0.9} k="#8E9096" /></Cln></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_sol - 1.4;
  const t3 = c.p_terca - 1.5;
  const t4 = c.p_trancada - 1.7;
  const t5 = c.v_casa - 0.95;
  const t6 = c.a_ligue - 0.5;
  const t7 = c.a_comum - 1.4;
  const t8 = c.a_aberto - 0.6;
  const t9 = c.a_mora - 0.4;
  const t10 = c.a_janelas - 0.7;
  const t11 = c.a_custa - 0.9;
  const t12 = c.a_folha - 0.95;
  const t13 = c.a_serra - 1.7;
  const t14 = c.a_desistiu - 0.5;
  const t15 = c.d_agrada - 0.95;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 maio", a: 0, b: t2, clima: "neutra", vin: 0.74, push: 0.015, hits: [c.h_praia, c.h_vazia], punch: [{ at: c.h_praia, s: 1.0 }, { at: c.h_vazia, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cma n={(t > 0.6 ? 1 : 0) + (t > c.h_vazia - 1.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="CASA DE PRAIA" size={82} />,
    },
    {
      id: "2 verao", a: t2, b: t3, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.t_sol, c.t_festa], punch: [{ at: c.t_sol, s: 1.0 }, { at: c.t_festa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ver n={(t > c.t_sol - 0.3 ? 1 : 0) + (t > c.t_sol + 1.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="NO VERÃO" cor="green" size={92} />,
    },
    {
      id: "3 terca", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_terca, c.p_padaria], punch: [{ at: c.p_terca, s: 1.0 }, { at: c.p_padaria, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Trc n={(t > c.p_terca - 0.3 ? 1 : 0) + (t > c.p_padaria - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="EM MAIO" cor="red" size={94} />,
    },
    {
      id: "4 trancada", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_trancada], punch: [{ at: c.p_trancada, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tcd n={t > c.p_trancada - 0.9 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="NINGUÉM ABRIU" cor="red" size={80} />,
    },
    {
      id: "5 janeiro", a: t5, b: t6, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.v_casa, c.v_janeiro], punch: [{ at: c.v_casa, s: 1.0 }, { at: c.v_janeiro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Jnr n={(t > c.v_casa - 0.3 ? 1 : 0) + (t > c.v_janeiro - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="O QUE ELE COMPROU?" size={66} />,
    },
    {
      id: "6 ligue", a: t6, b: t7, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_ligue], punch: [{ at: c.a_ligue, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lgr n={t > c.a_ligue - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="LIGUE AGORA" cor="green" size={84} />,
    },
    {
      id: "7 convite", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_comum], punch: [{ at: c.a_comum, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t7 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Vamos numa</Tx><Tx y={80} s={92}>quinta comum?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t7, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="O CONVITE" size={90} />,
    },
    {
      id: "8 aberto", a: t8, b: t9, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_aberto], punch: [{ at: c.a_aberto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Abr n={(t > c.a_aberto + 0.6 ? 1 : 0) + (t > c.a_aberto + 1.1 ? 1 : 0) + (t > c.a_aberto + 1.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="1 · O QUE ABRE?" size={78} />,
    },
    {
      id: "9 mora", a: t9, b: t10, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_mora], punch: [{ at: c.a_mora, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rua n={t > c.a_mora - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="2 · QUEM MORA?" size={78} />,
    },
    {
      id: "10 cuida", a: t10, b: t11, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_janelas], punch: [{ at: c.a_janelas, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cui n={(t > c.a_janelas - 0.4 ? 1 : 0) + (t > c.a_janelas + 0.6 ? 1 : 0) + (t > c.a_janelas + 1.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="3 · QUEM CUIDA?" size={78} />,
    },
    {
      id: "11 custo", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_custa], punch: [{ at: c.a_custa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cst n={t > c.a_custa - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="4 · QUANTO?" size={86} />,
    },
    {
      id: "12 folha", a: t12, b: t13, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_folha], punch: [{ at: c.a_folha, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Flh n={1 + Math.floor(3.9 * prog(t, c.a_folha - 0.7, 1.3, ease.linear))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="TUDO NUMA FOLHA" cor="green" size={74} />,
    },
    {
      id: "13 serra", a: t13, b: t14, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_serra], punch: [{ at: c.a_serra, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tri n={(t > c.a_serra - 1.0 ? 1 : 0) + (t > c.a_serra - 0.3 ? 1 : 0) + (t > c.a_serra + 0.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="VALE PARA" size={90} />,
    },
    {
      id: "14 desistiu", a: t14, b: t15, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_desistiu], punch: [{ at: c.a_desistiu, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cnf n={(t > c.a_desistiu + 0.7 ? 1 : 0) + (t > c.a_desistiu + 2.0 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="ELE DESISTIU?" size={82} />,
    },
    {
      id: "15 final", a: t15, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_agrada, c.d_terca], punch: [{ at: c.d_agrada, s: 1.0 }, { at: c.d_terca, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_agrada - 0.3 ? 1 : 0) + (t > c.d_terca - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="CASA BOA" cor="green" size={94} />,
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
