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
 * ATIVO-D0401-10 — "Duas verdades e uma mentira" (grade 01/04/2027 · 10h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Padaria, porta secreta e mar → "qual delas?" → anúncio comum passa → informar × perguntar → primeiro de abril → três frases → votação → três proibidos → aviso de jogo → porta secreta na foto → quem votou viu → mensagem → anúncio × mentira.
 * Frases inventadas, telas ilustrativas. Fontes na Parte A do roteiro.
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
/** Pão (centro em 0, ~170 × 100). */
const Pao: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-84 34 Q-104 -44 -30 -50 H30 Q104 -44 84 34 Q80 52 60 52 H-60 Q-80 52 -84 34 Z" fill={DS.apoio.pele[2]} /><path d="M-46 -26 l22 40 M-6 -30 l22 40 M34 -28 l20 38" strokeWidth={11} /></g>;
/** Porta (centro em 0, ~120 × 180): `k` cor, `q` com interrogação. */
const Prt: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-60} y={-92} width={120} height={184} rx={8} fill={k} /><circle cx={34} cy={6} r={9} fill={INK} strokeWidth={0} /></g>;
/** Ondas do mar (centro em 0, ~180 × 110). */
const Mar: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-92} y={-70} width={184} height={140} rx={12} fill="#C9CDD4" /><path d="M-92 6 q23 -34 46 0 t46 0 t46 0 t46 0 V58 q0 12 -12 12 H-80 q-12 0 -12 -12 Z" fill="#2C3E66" /><circle cx={42} cy={-34} r={18} fill="#F4F4F2" strokeWidth={9} /></g>;
/** As três frases do apartamento: `n` 0–4 (4 = qual é a falsa?). */
export const Tri: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["padaria", "porta", "mar"].map((a, i) => <g key={a} transform={`translate(${-228 + i * 228} 0)`} opacity={n > i ? 1 : 0.35}><rect x={-106} y={-150} width={212} height={250} rx={18} fill={n > i ? "#F4F4F2" : "#C9CDD4"} />{i === 0 ? <Pao x={0} y={-24} s={0.94} /> : i === 1 ? <Prt x={0} y={-24} s={1.08} k="#8E9096" /> : <Mar x={0} y={-24} s={0.96} />}<Tx y={170} s={52} cor={n > i ? "#F4F4F2" : "#C9CDD4"}>{a}</Tx>{n > 3 ? <g transform="translate(74 -148)"><circle r={46} fill={DS.cor.alerta.hex} strokeWidth={11} /><Tx y={24} s={68} cor={INK}>?</Tx></g> : null}</g>)}</g>;
/** Anúncio comum que passa para o lado: `n` 0–2, `x` deslocamento. */
export const Psa: React.FC<{ n: number; x: number }> = ({ n, x }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-250} y={-206} width={500} height={400} rx={36} fill="#59606E" /><g transform={`translate(${-x} 0) rotate(${-x / 40})`} opacity={n > 1 ? 0.75 : 1}><rect x={-214} y={-170} width={428} height={328} rx={18} fill={n > 1 ? "#C9CDD4" : "#F4F4F2"} /><path d="M-60 -76 L0 -130 L60 -76 V-20 H-60 Z" fill="#8E9096" /><Tx y={56} s={62} cor={INK}>2 quartos</Tx><Tx y={122} s={44} cor={INK}>ótima localização</Tx></g>{n > 1 ? <path d="M250 0 H140 m40 -40 l-40 40 l40 40" fill="none" stroke={DS.cor.alerta.hex} strokeWidth={26} /> : null}</g>;
/** Informar × perguntar: `n` 0–2. */
export const Inf: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["informa", "segura"].map((a, i) => <g key={a} transform={`translate(${-174 + i * 348} 0)`} opacity={n > i ? 1 : 0.35}><rect x={-160} y={-196} width={320} height={384} rx={20} fill={i && n > 1 ? A.hex : "#F4F4F2"} />{i ? <Tx y={46} s={260} cor={INK}>?</Tx> : <path d="M-104 -130 H104 M-104 -76 H104 M-104 -22 H104 M-104 32 H20" stroke="#8E9096" strokeWidth={20} />}<Tx y={150} s={72} cor={INK}>{a}</Tx></g>)}</g>;
/** Calendário de primeiro de abril: `n` 0–1. */
export const Abr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-210} y={-170} width={420} height={360} rx={26} fill="#F4F4F2" /><rect x={-210} y={-170} width={420} height={100} rx={26} fill={n > 0 ? A.hex : "#C9CDD4"} /><path d="M-110 -206 V-134 M110 -206 V-134" strokeWidth={18} /><Tx y={-94} s={72} cor={INK}>abril</Tx><Tx y={142} s={240} cor={INK}>1</Tx></g>;
/** Três frases para escrever: `w` linhas prontas, `v` 0–2 (verdadeiras, inventada). */
export const Frs: React.FC<{ w: number; v: number }> = ({ w, v }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-206} width={600} height={404} rx={22} fill="#F4F4F2" />{["verdade", "verdade", "inventada"].map((a, i) => { const on = i < 2 ? v > 0 : v > 1; return <g key={i} transform={`translate(0 ${-128 + i * 126})`} opacity={w > i ? 1 : 0.3}><circle cx={-220} r={44} fill={on ? (i < 2 ? A.hex : DS.cor.alerta.hex) : "#C9CDD4"} strokeWidth={11} />{on ? <Tx x={48} y={26} s={78} cor={INK}>{a}</Tx> : <path d="M-140 0 H230" stroke="#C9CDD4" strokeWidth={22} />}<Tx x={-220} y={22} s={60} cor={INK}>{String(i + 1)}</Tx></g>; })}</g>;
/** Votação na tela: `p` 0–1. */
export const Vot: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-270} y={-210} width={540} height={414} rx={44} fill="#59606E" /><rect x={-236} y={-178} width={472} height={350} rx={24} fill="#F4F4F2" /><Tx y={-104} s={56} cor={INK}>qual é a falsa?</Tx>{[0.34, 0.86, 0.52].map((v, i) => <g key={i} transform={`translate(0 ${-42 + i * 74})`}><rect x={-206} y={-26} width={412} height={56} rx={16} fill="#C9CDD4" strokeWidth={9} /><rect x={-206} y={-26} width={Math.max(40, 412 * v * p)} height={56} rx={16} fill={i === 1 ? A.hex : "#8E9096"} strokeWidth={9} /></g>)}</g>;
/** Onde não se brinca: `n` 0–3. */
export const Nao: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["preço", "metragem", "documento"].map((a, i) => <g key={a} transform={`translate(0 ${-134 + i * 134})`} opacity={n > i ? 1 : 0.35}><rect x={-320} y={-58} width={640} height={116} rx={20} fill="#F4F4F2" /><circle cx={-240} r={38} fill={n > i ? DS.cor.alerta.hex : "#C9CDD4"} strokeWidth={11} /><path d="M-256 -16 L-224 16 M-224 -16 L-256 16" strokeWidth={13} /><Tx x={52} y={26} s={76} cor={INK}>{a}</Tx></g>)}</g>;
/** Aviso de jogo na tela: `n` 0–1. */
export const Jog: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-250} y={-210} width={500} height={414} rx={44} fill="#59606E" /><rect x={-216} y={-178} width={432} height={350} rx={24} fill="#F4F4F2" /><path d="M-160 -6 H160 M-160 50 H160 M-160 106 H40" stroke="#C9CDD4" strokeWidth={20} /><g transform={`translate(0 -104) rotate(${n > 0 ? -4 : 0})`}><rect x={-240} y={-54} width={480} height={108} rx={20} fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx y={28} s={80} cor={INK}>é um jogo</Tx></g></g>;
/** A foto da porta secreta atrás da estante: `p` 0–1 (abre). */
export const Sec: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-310} y={-206} width={620} height={404} rx={18} fill="#8E9096" /><rect x={-120} y={-170} width={240} height={356} fill={p > 0.4 ? A.hex : "#2C3E66"} />{[-1, 1].map((d) => <g key={d} transform={`translate(${d * 96 * p} 0)`}><rect x={d < 0 ? -266 : 6} y={-170} width={260} height={356} fill="#59606E" />{[-76, 20, 116].map((y) => <g key={y}><path d={`M${d < 0 ? -266 : 6} ${y} h260`} strokeWidth={12} />{[0, 1, 2, 3].map((j) => <rect key={j} x={(d < 0 ? -246 : 26) + j * 54} y={y - 66} width={34} height={60} fill={["#F4F4F2", "#C9CDD4", "#8E9096", "#F4F4F2"][(j + (y > 0 ? 1 : 0)) % 4]} strokeWidth={8} />)}</g>)}</g>)}</g>;
/** Quem votou viu o imóvel inteiro: `n` 0–2. */
export const Viu: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4}>{[0, 1, 2].map((i) => <g key={i} transform={`translate(-196 ${-128 + i * 128})`}><rect x={-124} y={-54} width={248} height={108} rx={18} fill="#F4F4F2" /><circle cx={-66} r={32} fill={DS.apoio.pele[(i * 2) % 5]} strokeWidth={10} /><circle cx={56} r={30} fill={n > 0 ? A.hex : "#C9CDD4"} strokeWidth={10} /><path d="M42 1 l11 12 l20 -25" fill="none" strokeWidth={11} /></g>)}</g><path d="M-44 0 H26 m-28 -30 l30 30 l-30 30" fill="none" stroke="#F4F4F2" strokeWidth={18} /><g opacity={n > 1 ? 1 : 0.35} transform="translate(196 0)"><path d="M-150 -40 L0 -176 L150 -40 Z" fill="#59606E" /><rect x={-122} y={-40} width={244} height={214} fill={n > 1 ? A.hex : "#8E9096"} /><path d="M-84 66 Q0 -20 84 66 Q0 152 -84 66 Z" fill="#F4F4F2" strokeWidth={12} /><circle cy={66} r={24} fill={INK} strokeWidth={0} /></g></g>;
/** Ler o anúncio × descobrir a mentira: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 1 ? 0.45 : n > 0 ? 1 : 0.4}><rect x={-334} y={-180} width={300} height={360} rx={20} fill="#C9CDD4" /><path d="M-224 -40 L-184 -78 L-144 -40 V0 H-224 Z" fill="#8E9096" /><path d="M-284 -124 H-84 M-284 60 H-84 M-284 114 H-150" stroke="#8E9096" strokeWidth={18} /></g><g opacity={n > 1 ? 1 : 0.35} transform="translate(176 0)"><circle cx={-20} cy={-36} r={128} fill={n > 1 ? A.hex : "#8E9096"} strokeWidth={22} /><path d="M72 58 L150 146" strokeWidth={46} /><path d="M72 58 L150 146" stroke="#8E9096" strokeWidth={22} /><Tx x={-20} y={30} s={190} cor={INK}>?</Tx></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_pensando - 0.85;
  const t3 = c.p_compare - 0.4;
  const t4 = c.v_informa - 0.5;
  const t5 = c.a_abril - 1.15;
  const t6 = c.a_tres - 1.3;
  const t7 = c.a_votacao - 1.35;
  const t8 = c.a_preco - 0.85;
  const t9 = c.a_jogo - 1.55;
  const t10 = c.a_resposta - 0.55;
  const t11 = c.a_votou - 0.5;
  const t12 = c.a_acertou - 1.0;
  const t13 = c.d_ler - 1.2;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 tres", a: 0, b: t2, clima: "pergunta", vin: 0.74, push: 0.015, hits: [c.h_padaria, c.h_mentira], punch: [{ at: c.h_padaria, s: 1.0 }, { at: c.h_mentira, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tri n={(t > c.h_padaria - 0.3 ? 1 : 0) + (t > c.h_padaria + 1.0 ? 1 : 0) + (t > c.h_padaria + 2.1 ? 1 : 0) + (t > c.h_mentira - 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="UMA É MENTIRA" cor="red" size={78} />,
    },
    {
      id: "2 qual", a: t2, b: t3, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_pensando], punch: [{ at: c.t_pensando, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t2 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={98}>Será que é</Tx><Tx y={80} s={98}>a do mar?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={{ ...VIS.comprador, cabeloTipo: "curto", terno: "#6E7480", sombraTerno: "#59606E" }} seed={4} humor="neutro" olhar={0} braco={gesto(t, t2, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="VOCÊ JÁ ENTROU" size={78} />,
    },
    {
      id: "3 passa", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_compare, c.p_passou], punch: [{ at: c.p_compare, s: 1.0 }, { at: c.p_passou, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Psa n={(t > c.p_compare - 0.2 ? 1 : 0) + (t > c.p_passou - 0.3 ? 1 : 0)} x={230 * prog(t, c.p_passou - 0.15, 0.7, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="ESSE PASSOU" cor="red" size={92} />,
    },
    {
      id: "4 informa", a: t4, b: t5, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.v_informa, c.v_segura], punch: [{ at: c.v_informa, s: 1.0 }, { at: c.v_segura, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Inf n={(t > c.v_informa - 0.3 ? 1 : 0) + (t > c.v_segura - 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="A PERGUNTA PRENDE" cor="green" size={66} />,
    },
    {
      id: "5 abril", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_abril], punch: [{ at: c.a_abril, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Abr n={t > c.a_abril - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="É HOJE" size={108} />,
    },
    {
      id: "6 frases", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_tres, c.a_verdadeiras, c.a_inventada], punch: [{ at: c.a_tres, s: 1.0 }, { at: c.a_verdadeiras, s: 1.0 }, { at: c.a_inventada, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Frs w={(t > c.a_tres - 0.3 ? 1 : 0) + (t > c.a_tres - 0.05 ? 1 : 0) + (t > c.a_tres + 0.2 ? 1 : 0)} v={(t > c.a_verdadeiras - 0.4 ? 1 : 0) + (t > c.a_inventada - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="TRÊS FRASES" size={88} />,
    },
    {
      id: "7 votacao", a: t7, b: t8, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_votacao], punch: [{ at: c.a_votacao, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Vot p={prog(t, c.a_votacao - 0.6, 0.7, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="POSTE COM VOTAÇÃO" cor="green" size={66} />,
    },
    {
      id: "8 nao", a: t8, b: t9, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_preco], punch: [{ at: c.a_preco, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Nao n={(t > c.a_preco - 0.3 ? 1 : 0) + (t > c.a_preco + 0.6 ? 1 : 0) + (t > c.a_preco + 1.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="AQUI, NÃO BRINQUE" cor="red" size={66} />,
    },
    {
      id: "9 jogo", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_jogo], punch: [{ at: c.a_jogo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Jog n={t > c.a_jogo - 0.4 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="AVISE NA TELA" size={82} />,
    },
    {
      id: "10 porta", a: t10, b: t11, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_resposta], punch: [{ at: c.a_resposta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sec p={prog(t, c.a_resposta + 0.5, 0.8, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="AMANHÃ, A RESPOSTA" cor="green" size={64} />,
    },
    {
      id: "11 viu", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_votou], punch: [{ at: c.a_votou, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Viu n={(t > c.a_votou - 0.3 ? 1 : 0) + (t > c.a_votou + 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="QUEM VOTOU, VIU" cor="green" size={74} />,
    },
    {
      id: "12 acertou", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_acertou], punch: [{ at: c.a_acertou, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={c.a_acertou - 0.45} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={70}>Acertou! Quer</Tx><Tx y={80} s={70}>conhecer de perto?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="MANDE PARA ELE" size={78} />,
    },
    {
      id: "13 final", a: t13, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_ler, c.d_mentira], punch: [{ at: c.d_ler, s: 1.0 }, { at: c.d_mentira, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_ler - 0.4 ? 1 : 0) + (t > c.d_mentira - 0.8 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="ACHE A MENTIRA" cor="green" size={78} />,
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
