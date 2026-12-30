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
 * ATIVO-D0322-10 — "O aluguel foi para o dono errado" (grade 22/03/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Casa vendida e aluguel na conta antiga → nenhum aviso → um cobra, outro adia → telefone tocando → duas chaves → carta com duas assinaturas → quatro perguntas → cópia do registro → conta nova parece golpe → prazo de noventa dias → contrato que continua → casa e inquilino avisado.
 * Situação inventada, documentos e valores ilustrativos. Fontes na Parte A do roteiro.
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
/** Casinha (~220 × 200, base em 0). */
const Lar: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-88 0 V-108 H88 V0 Z" fill={k} /><path d="M-116 -104 L0 -198 L116 -104 Z" fill="#59606E" /><rect x={-24} y={-66} width={48} height={66} fill={INK} strokeWidth={0} /></g>;
/** Moeda (centro em 0). */
const Moe: React.FC<{ x: number; y: number; s?: number; k?: string }> = ({ x, y, s = 1, k = "#F4F4F2" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={46} fill={k} /><Tx y={22} s={62} cor={INK}>$</Tx></g>;
/** Pessoa de meio corpo (base em 0, ~120 × 150). */
const Pss: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-62 0 V-34 Q-62 -76 0 -76 Q62 -76 62 -34 V0 Z" fill={k} /><circle cy={-112} r={36} fill={k} /></g>;
/** Chave (~230 de largura, argola à esquerda). */
const Chv: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-34 -13 H128 V44 H98 V15 H76 V36 H50 V15 H-34 Z" fill={k} /><circle cx={-74} r={52} fill={k} /><circle cx={-74} r={19} fill={INK} strokeWidth={0} /></g>;
/** Casa vendida e aluguel que vai para o antigo dono: `n` 0–3; `p` 0–1 leva a moeda. */
export const Vnd: React.FC<{ n: number; p: number }> = ({ n, p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={-215} y={184} s={1.35} k={n > 0 ? A.hex : "#C9CDD4"} /><g transform={`translate(-215 -122) rotate(-6) scale(${n > 0 ? 1 : 0.85})`} opacity={n > 0 ? 1 : 0.4}><rect x={-128} y={-46} width={256} height={92} rx={16} fill="#F4F4F2" /><Tx y={18} s={52} cor={INK}>vendida</Tx></g><rect x={62} y={-120} width={284} height={304} rx={26} fill={n > 2 ? DS.cor.alerta.hex : "#8E9096"} opacity={n > 1 ? 1 : 0.35} /><g opacity={n > 1 ? 1 : 0.35}><Pss x={204} y={76} s={1.05} k="#F4F4F2" /><Tx x={204} y={148} s={42} cor={INK}>antigo dono</Tx></g>{n > 1 ? <Moe x={-60 + 190 * p} y={-26 - 90 * Math.sin(p * Math.PI)} s={0.95} /> : null}</g>;
/** Caixa de avisos vazia no celular: `n` 0–2. */
export const Avi: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-196} width={600} height={384} rx={34} fill={INK} stroke="#F4F4F2" strokeWidth={14} /><Tx y={-122} s={54} cor="#F4F4F2">avisos da venda</Tx><g opacity={n > 0 ? 1 : 0.4}><rect x={-240} y={-84} width={480} height={214} rx={24} fill="none" stroke="#C9CDD4" strokeWidth={11} strokeDasharray="26 20" /><Tx y={n > 1 ? 74 : 48} s={n > 1 ? 160 : 60} cor={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"}>{n > 1 ? "0" : "vazio"}</Tx></g></g>;
/** Dono novo cobra, antigo adia: `n` 0–2. */
export const Dds: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["novo dono", "e o meu", "aluguel?"], ["antigo dono", "depois", "eu acerto"]] as [string, string, string][]).map(([a, b, d], i) => { const on = n > i; return <g key={a} transform={`translate(${-178 + i * 356} 0)`} opacity={on ? 1 : 0.35}><path d="M-140 -196 H140 Q164 -196 164 -172 V-40 Q164 -16 140 -16 H20 L0 22 L-20 -16 H-140 Q-164 -16 -164 -40 V-172 Q-164 -196 -140 -196 Z" fill={on ? (i ? DS.cor.alerta.hex : "#F4F4F2") : "#C9CDD4"} /><Tx y={-122} s={58} cor={INK}>{b}</Tx><Tx y={-56} s={58} cor={INK}>{d}</Tx><Pss x={0} y={150} s={0.78} k={i ? "#8E9096" : A.hex} /><Tx y={204} s={42} cor="#F4F4F2">{a}</Tx></g>; })}</g>;
/** Telefone tocando com o nome do inquilino: `t` treme. */
export const Tel: React.FC<{ p: number; t: number }> = ({ p, t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform={`rotate(${3 * Math.sin(t * 26) * p})`}><rect x={-190} y={-206} width={380} height={400} rx={40} fill={INK} stroke="#F4F4F2" strokeWidth={15} /><Pss x={0} y={14} s={1.05} k={p > 0.5 ? A.hex : "#8E9096"} /><Tx y={70} s={52} cor="#F4F4F2">inquilino</Tx><circle cx={-84} cy={132} r={38} fill={DS.cor.alerta.hex} /><circle cx={84} cy={132} r={38} fill={A.hex} /></g><g opacity={p}>{[-1, 1].map((l) => <path key={l} d={`M${l * 236} -70 q ${l * 44} 60 0 120 M${l * 284} -104 q ${l * 66} 94 0 188`} fill="none" stroke={A.hex} strokeWidth={16} />)}</g></g>;
/** Duas chaves da mesma casa: `n` 0–2. */
export const Dch: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["comprador", "inquilino"].map((a, i) => { const on = n > i; return <g key={a} transform={`translate(${-178 + i * 356} 0)`} opacity={on ? (i === 0 && n > 1 ? 0.6 : 1) : 0.35}><rect x={-162} y={-176} width={324} height={356} rx={26} fill="#59606E" /><Chv x={-22} y={-40} s={1.08} k={on ? (i ? DS.cor.alerta.hex : A.hex) : "#C9CDD4"} /><Tx y={124} s={50} cor="#F4F4F2">{a}</Tx></g>; })}</g>;
/** Carta com as duas assinaturas: `n` 0–2. */
export const Crt: React.FC<{ n: number; q: number }> = ({ n, q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-200} width={600} height={392} rx={24} fill={n > 0 ? "#F4F4F2" : "#C9CDD4"} /><Tx y={-120} s={60} cor={INK}>ao inquilino</Tx><path d="M-240 -66 H240 M-240 -22 H240 M-240 22 H80" stroke="#C9CDD4" strokeWidth={17} />{["antigo", "novo"].map((a, i) => { const p = Math.max(0, Math.min(1, q * 2 - i)); return <g key={a} transform={`translate(${-140 + i * 280} 118)`}><path d="M-104 0 H104" stroke="#8E9096" strokeWidth={9} /><path d="M-86 -14 Q-60 -66 -38 -18 T10 -22 T56 -18 T88 -32" fill="none" stroke={A.hex} strokeWidth={14} strokeDasharray={260} strokeDashoffset={260 * (1 - p)} opacity={p > 0.01 ? 1 : 0} /><Tx y={46} s={38} cor={INK}>{a}</Tx></g>; })}</g>;
/** Duas das quatro perguntas por vez: `b` bloco 0 ou 1; `n` 0–2. */
export const Qtr: React.FC<{ b: number; n: number }> = ({ b, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{(b ? ["cai em que conta?", "e a caução?"] : ["quem é o dono?", "desde que mês?"]).map((a, i) => { const on = n > i; return <g key={a} transform={`translate(0 ${-94 + i * 192})`} opacity={on ? 1 : 0.4}><rect x={-338} y={-80} width={676} height={160} rx={28} fill={on ? "#F4F4F2" : "#C9CDD4"} /><circle cx={-254} r={52} fill={on ? A.hex : "#8E9096"} strokeWidth={11} /><Tx x={-254} y={26} s={72} cor={INK}>{String(b * 2 + i + 1)}</Tx><Tx x={60} y={22} s={58} cor={INK}>{a}</Tx></g>; })}</g>;
/** Carta e cópia do registro presas com clipe: `p` 0–1. */
export const Cop: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-120 0) rotate(-5)"><rect x={-140} y={-180} width={280} height={360} rx={18} fill="#F4F4F2" /><Tx y={-104} s={56} cor={INK}>carta</Tx><path d="M-92 -56 H92 M-92 -12 H92 M-92 32 H40" stroke="#C9CDD4" strokeWidth={16} /></g><g transform={`translate(${230 - 100 * p} 6) rotate(6)`} opacity={0.35 + 0.65 * p}><rect x={-148} y={-180} width={296} height={360} rx={18} fill={p > 0.5 ? A.hex : "#C9CDD4"} /><Tx y={-104} s={56} cor={INK}>registro</Tx><path d="M-96 -56 H96 M-96 -12 H96" stroke={INK} strokeWidth={13} opacity={0.5} /><circle cx={62} cy={92} r={46} fill="#F4F4F2" /><path d="M42 92 l15 16 l28 -34" fill="none" strokeWidth={14} /></g></g>;
/** Mensagem de conta nova sem prova: `p` 0–1 carimba. */
export const Glp: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-335} y={-190} width={670} height={380} rx={34} fill={INK} stroke="#F4F4F2" strokeWidth={14} /><path d="M-250 -140 H260 Q286 -140 286 -114 V6 Q286 32 260 32 H-250 Q-276 32 -276 6 V-114 Q-276 -140 -250 -140 Z" fill="#F4F4F2" /><Tx x={5} y={-76} s={54} cor={INK}>mudou a conta,</Tx><Tx x={5} y={-10} s={54} cor={INK}>pague nesta aqui</Tx><g transform={`translate(96 92) rotate(-8) scale(${1.5 - 0.5 * p})`} opacity={p}><rect x={-160} y={-58} width={320} height={112} rx={18} fill={DS.cor.alerta.hex} /><Tx y={24} s={72} cor={INK}>golpe?</Tx></g></g>;
/** Prazo de noventa dias depois do registro: `p` 0–1. */
export const Nov: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(0 -60)"><Tx y={48} s={210} cor={p > 0.9 ? A.hex : "#F4F4F2"}>{String(Math.round(90 * p))}</Tx><Tx y={112} s={54} cor="#F4F4F2">dias</Tx></g><rect x={-330} y={82} width={660} height={44} rx={22} fill="#59606E" /><rect x={-330} y={82} width={660 * Math.max(0.07, p)} height={44} rx={22} fill={A.hex} /><Tx x={-238} y={176} s={42} cor="#F4F4F2">registro</Tx><Tx x={236} y={176} s={42} cor="#F4F4F2">decidiu?</Tx></g>;
/** Contrato que segue valendo: `p` 0–1. */
export const Sgu: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-290} y={-196} width={580} height={384} rx={24} fill="#F4F4F2" /><Tx y={-112} s={62} cor={INK}>contrato</Tx><path d="M-220 -62 H220 M-220 -20 H220" stroke="#C9CDD4" strokeWidth={17} /><g transform={`translate(0 94) scale(${0.85 + 0.15 * p})`} opacity={0.25 + 0.75 * p}><rect x={-218} y={-60} width={436} height={116} rx={22} fill={p > 0.5 ? A.hex : "#C9CDD4"} /><Tx y={20} s={66} cor={INK}>continua</Tx></g></g>;
/** Casa de dono novo e inquilino com a carta: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 1 ? 0.6 : 1}><Lar x={-190} y={128} s={1.5} k={n > 0 ? A.hex : "#C9CDD4"} /><Tx x={-190} y={194} s={50} cor="#F4F4F2">trocou</Tx></g><g opacity={n > 1 ? 1 : 0.4}><Pss x={150} y={128} s={1.45} k={n > 1 ? A.hex : "#8E9096"} /><g transform="translate(278 40) rotate(8)"><rect x={-62} y={-80} width={124} height={156} rx={12} fill="#F4F4F2" /><path d="M-34 -40 H34 M-34 -8 H34 M-34 24 H10" stroke="#8E9096" strokeWidth={11} /></g><Tx x={176} y={194} s={50} cor="#F4F4F2">já sabe</Tx></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_errado - 1.15;
  const t3 = c.p_cobra - 1.5;
  const t4 = c.p_voce - 1.15;
  const t5 = c.v_comprador - 1.6;
  const t6 = c.a_carta - 1.6;
  const t7 = c.a_quatro - 0.45;
  const t8 = c.a_conta - 0.95;
  const t9 = c.a_copia - 0.45;
  const t10 = c.a_golpe - 2.0;
  const t11 = c.a_noventa - 3.0;
  const t12 = c.a_noventa - 0.95;
  const t13 = c.a_continua - 1.6;
  const t14 = c.d_trocou - 0.65;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 vendida", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_vendido, c.h_aluguel, c.h_antigo], punch: [{ at: c.h_vendido, s: 1.0 }, { at: c.h_aluguel, s: 1.0 }, { at: c.h_antigo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Vnd n={(t > c.h_vendido - 0.4 ? 1 : 0) + (t > c.h_aluguel - 0.6 ? 1 : 0) + (t > c.h_antigo - 0.1 ? 1 : 0)} p={prog(t, c.h_aluguel - 0.5, 1.2, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="DIA DO ALUGUEL" size={72} />,
    },
    {
      id: "2 aviso", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_errado, c.t_contou], punch: [{ at: c.t_errado, s: 1.0 }, { at: c.t_contou, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Avi n={(t > c.t_errado - 0.5 ? 1 : 0) + (t > c.t_contou - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="NINGUÉM AVISOU" size={68} />,
    },
    {
      id: "3 cobra", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_cobra, c.p_acerto], punch: [{ at: c.p_cobra, s: 1.0 }, { at: c.p_acerto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dds n={(t > c.p_cobra - 0.35 ? 1 : 0) + (t > c.p_acerto - 0.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="E AÍ COMEÇA" cor="red" size={80} />,
    },
    {
      id: "4 telefone", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_voce], punch: [{ at: c.p_voce, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tel p={prog(t, t4 + 0.15, 0.25)} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="SOBROU PARA VOCÊ" cor="red" size={62} />,
    },
    {
      id: "5 chaves", a: t5, b: t6, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.v_comprador, c.v_outra], punch: [{ at: c.v_comprador, s: 1.0 }, { at: c.v_outra, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dch n={(t > c.v_comprador - 0.4 ? 1 : 0) + (t > c.v_outra - 0.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t5, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="SÃO DUAS CHAVES" size={66} />,
    },
    {
      id: "6 carta", a: t6, b: t7, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_carta, c.a_dois], punch: [{ at: c.a_carta, s: 1.0 }, { at: c.a_dois, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Crt n={t > c.a_carta - 0.4 ? 1 : 0} q={prog(t, c.a_dois - 0.9, 0.95, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="MANDE UMA CARTA" cor="green" size={66} />,
    },
    {
      id: "7 quem", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_quatro, c.a_mes], punch: [{ at: c.a_quatro, s: 1.0 }, { at: c.a_mes, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Qtr b={0} n={(t > c.a_quatro + 0.6 ? 1 : 0) + (t > c.a_mes - 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="4 PERGUNTAS" size={80} />,
    },
    {
      id: "8 conta", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_conta, c.a_caucao], punch: [{ at: c.a_conta, s: 1.0 }, { at: c.a_caucao, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Qtr b={1} n={(t > c.a_conta - 0.5 ? 1 : 0) + (t > c.a_caucao - 0.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="4 PERGUNTAS" size={80} />,
    },
    {
      id: "9 copia", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_copia], punch: [{ at: c.a_copia, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cop p={prog(t, c.a_copia - 0.05, 0.4, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="JUNTE A PROVA" cor="green" size={72} />,
    },
    {
      id: "10 golpe", a: t10, b: t11, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_golpe], punch: [{ at: c.a_golpe, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Glp p={prog(t, c.a_golpe - 0.25, 0.22, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="SEM PROVA" cor="red" size={86} />,
    },
    {
      id: "11 prazo", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [t11 + 0.9], punch: [{ at: t11 + 0.9, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t11 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>O comprador</Tx><Tx y={80} s={92}>tem um prazo.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="E AVISE" size={90} />,
    },
    {
      id: "12 noventa", a: t12, b: t13, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_noventa], punch: [{ at: c.a_noventa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Nov p={prog(t, t12 + 0.1, 0.95, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="QUER VAZIO?" cor="green" size={80} />,
    },
    {
      id: "13 continua", a: t13, b: t14, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_continua], punch: [{ at: c.a_continua, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sgu p={prog(t, c.a_continua - 0.3, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="FICOU QUIETO?" size={72} />,
    },
    {
      id: "14 sabe", a: t14, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_trocou, c.d_saber], punch: [{ at: c.d_trocou, s: 1.0 }, { at: c.d_saber, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_trocou - 0.35 ? 1 : 0) + (t > c.d_saber - 1.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="A CASA E QUEM MORA" cor="green" size={60} />,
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
