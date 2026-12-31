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
 * ATIVO-D0331-10 — "O contrato ficou com quem ficou" (grade 31/03/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Mala na porta e contrato no nome dele → ela liga → contrato muda de mão → casamento e união estável → contrato anda, aviso não → carta curta → fiador recebe e tem 30 dias → mais 120 → troca do fiador → contas no nome dela → carta guardada → um ano depois → casa e papel.
 * Casal inventado, documentos ilustrativos. Fontes na Parte A do roteiro.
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
/** Contrato com um nome (centro em 0, ~260 × 340): `a` nome, `k` cor da faixa. */
const Doc: React.FC<{ x: number; y: number; s?: number; a: string; k: string }> = ({ x, y, s = 1, a, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-130} y={-170} width={260} height={340} rx={18} fill="#F4F4F2" /><path d="M-92 -120 H92 M-92 -76 H92 M-92 -32 H30" stroke="#C9CDD4" strokeWidth={15} /><rect x={-102} y={24} width={204} height={104} rx={18} fill={k} /><Tx y={98} s={76} cor={INK}>{a}</Tx></g>;
/** Envelope (centro em 0, ~260 × 170): `k` papel. */
const Env: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-130} y={-86} width={260} height={172} rx={14} fill={k} /><path d="M-124 -78 L0 20 L124 -78" fill="none" strokeWidth={13} /></g>;
/** Mala de rodinhas (base em 0, ~170 × 250): `k` cor. */
const Mal: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-34 -196 V-250 H34 V-196" fill="none" strokeWidth={14} /><rect x={-86} y={-200} width={172} height={184} rx={24} fill={k} /><path d="M-40 -170 V-46 M0 -170 V-46 M40 -170 V-46" strokeWidth={9} /><circle cx={-54} cy={-8} r={14} fill="#59606E" strokeWidth={9} /><circle cx={54} cy={-8} r={14} fill="#59606E" strokeWidth={9} /></g>;
/** Mala na porta e contrato no nome dele: `n` 0–2, `x` a mala sai. */
export const Sep: React.FC<{ n: number; x?: number }> = ({ n, x = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-316} y={-206} width={260} height={400} fill="#8E9096" /><rect x={-280} y={-172} width={188} height={366} fill={n > 0 ? "#2C3E66" : "#59606E"} strokeWidth={11} /><g transform={`translate(${x} 0)`}><Mal x={-186} y={186} s={0.98} k={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} /></g><g opacity={n > 1 ? 1 : 0.4}><Doc x={160} y={-4} s={1.1} a="ele" k={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} /></g></g>;
/** O contrato passa do nome dele para o dela: `n` 0–2. */
export const Pas: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 1 ? 0.4 : 1}><Doc x={-200} y={0} s={1.04} a="ele" k="#C9CDD4" /></g><path d="M-44 0 H34 m-30 -32 l32 32 l-32 32" fill="none" stroke={n > 1 ? A.hex : "#C9CDD4"} strokeWidth={20} /><g opacity={n > 1 ? 1 : 0.35}><Doc x={200} y={0} s={1.04} a="ela" k={n > 1 ? A.hex : "#C9CDD4"} /></g></g>;
/** Vale para os dois casos: `n` 0–2. */
export const Uni: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["casamento", "união estável"].map((a, i) => <g key={a} transform={`translate(0 ${-100 + i * 200})`} opacity={n > i ? 1 : 0.35}><rect x={-330} y={-82} width={660} height={164} rx={24} fill="#F4F4F2" /><circle cx={-240} r={50} fill={n > i ? A.hex : "#C9CDD4"} strokeWidth={11} /><path d="M-262 2 l17 18 l32 -40" fill="none" strokeWidth={15} /><Tx x={64} y={24} s={70} cor={INK}>{a}</Tx></g>)}</g>;
/** O contrato anda, o aviso fica: `n` 0–2. */
export const Avi: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform={`translate(${n > 0 ? 40 : 0} 0)`}><Doc x={-196} y={0} s={1.0} a="ela" k={n > 0 ? A.hex : "#C9CDD4"} /></g><g opacity={n > 1 ? 1 : 0.35}><Env x={186} y={-30} s={1.1} k={n > 1 ? "#F4F4F2" : "#C9CDD4"} />{n > 1 ? <><path d="M66 76 L306 -136" strokeWidth={34} /><path d="M66 76 L306 -136" stroke={DS.cor.alerta.hex} strokeWidth={16} /></> : null}<Tx x={186} y={156} s={66} cor={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"}>aviso</Tx></g></g>;
/** Carta curta com três linhas: `n` 0–3. */
export const Crt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-200} width={600} height={396} rx={22} fill="#F4F4F2" />{["quem saiu", "quem ficou", "desde quando"].map((a, i) => <g key={a} transform={`translate(0 ${-124 + i * 122})`} opacity={n > i ? 1 : 0.3}><circle cx={-226} r={36} fill={n > i ? A.hex : "#C9CDD4"} strokeWidth={10} /><path d="M-242 1 l13 13 l24 -29" fill="none" strokeWidth={12} /><Tx x={52} y={22} s={64} cor={INK}>{a}</Tx></g>)}</g>;
/** Fiador recebe a carta e tem trinta dias: `n` 0–2. */
export const Fia: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4}><rect x={-330} y={-196} width={310} height={384} rx={22} fill="#F4F4F2" /><circle cx={-175} cy={-104} r={52} fill={DS.apoio.pele[2]} strokeWidth={11} /><path d="M-270 62 Q-270 -34 -175 -34 Q-80 -34 -80 62 Z" fill="#59606E" strokeWidth={11} /><Tx x={-175} y={146} s={72} cor={INK}>fiador</Tx></g><g opacity={n > 1 ? 1 : 0.35}><rect x={36} y={-150} width={294} height={330} rx={22} fill="#F4F4F2" /><rect x={36} y={-150} width={294} height={80} rx={22} fill={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} /><path d="M106 -180 V-118 M260 -180 V-118" strokeWidth={16} /><Tx x={183} y={62} s={136} cor={INK}>30</Tx><Tx x={183} y={138} s={62} cor={INK}>dias</Tx></g></g>;
/** Ainda responde por mais cento e vinte dias: `p` 0–1. */
export const Cen: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Tx y={-86} s={150} cor="#F4F4F2">+ 120 dias</Tx><rect x={-326} y={-10} width={652} height={96} rx={22} fill="#59606E" />{p > 0.02 ? <rect x={-326} y={-10} width={Math.max(44, 652 * p)} height={96} rx={22} fill={DS.cor.alerta.hex} /> : null}<Tx y={170} s={62} cor="#C9CDD4">ele ainda responde</Tx></g>;
/** Sai um fiador, entra outra pessoa: `n` 0–2. */
export const Lug: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["sai", "entra"].map((a, i) => <g key={a} transform={`translate(${-174 + i * 348} 0)`} opacity={n > i ? (i || n < 2 ? 1 : 0.55) : 0.35}><rect x={-160} y={-196} width={320} height={384} rx={20} fill={i ? "#F4F4F2" : "#C9CDD4"} /><circle cy={-96} r={54} fill={i ? DS.apoio.pele[1] : DS.apoio.pele[2]} strokeWidth={11} /><path d="M-96 74 Q-96 -26 0 -26 Q96 -26 96 74 Z" fill={i && n > 1 ? A.hex : "#59606E"} strokeWidth={11} /><Tx y={152} s={72} cor={INK}>{a}</Tx></g>)}</g>;
/** Conta de luz e seguro trocando de nome: `n` 0–3. */
export const Ctl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["luz", "seguro"].map((a, i) => <g key={a} transform={`translate(${-174 + i * 348} 0)`} opacity={n > i ? 1 : 0.4}><rect x={-160} y={-196} width={320} height={384} rx={20} fill="#F4F4F2" /><Tx y={-116} s={72} cor={INK}>{a}</Tx><path d="M-116 -78 H116 M-116 -34 H60" stroke="#C9CDD4" strokeWidth={14} /><rect x={-116} y={24} width={232} height={116} rx={20} fill={n > 2 ? A.hex : DS.cor.alerta.hex} /><Tx y={106} s={80} cor={INK}>{n > 2 ? "ela" : "ele"}</Tx></g>)}</g>;
/** Carta guardada na pasta com data: `p` 0–1. */
export const Gua: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-280 -90 H-90 L-50 -140 H280 V190 H-280 Z" fill="#8E9096" /><g transform={`translate(0 ${-110 + 100 * p})`}><rect x={-200} y={-90} width={400} height={230} rx={14} fill="#F4F4F2" /><path d="M-160 -40 H160 M-160 4 H70" stroke="#C9CDD4" strokeWidth={15} /></g><path d="M-300 10 H300 L276 190 H-276 Z" fill="#59606E" /><rect x={-170} y={52} width={340} height={92} rx={16} fill={p > 0.6 ? A.hex : "#C9CDD4"} /><Tx y={120} s={60} cor={INK}>recebido em</Tx></g>;
/** Um ano depois, sem discussão: `n` 0–1. */
export const Ano: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-250} y={-170} width={500} height={356} rx={24} fill="#F4F4F2" /><rect x={-250} y={-170} width={500} height={90} rx={24} fill={n > 0 ? A.hex : "#C9CDD4"} /><path d="M-130 -204 V-134 M130 -204 V-134" strokeWidth={18} /><Tx y={56} s={110} cor={INK}>1 ano</Tx><Tx y={140} s={62} cor={INK}>ninguém discute</Tx></g>;
/** Quem ficou na casa fica no contrato: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4}><rect x={-316} y={-60} width={264} height={246} fill={n > 0 ? A.hex : "#8E9096"} /><path d="M-344 -52 L-184 -196 L-24 -52 Z" fill="#59606E" /><rect x={-222} y={46} width={76} height={140} fill="#F4F4F2" strokeWidth={11} /></g><g opacity={n > 1 ? 1 : 0.35}><Doc x={176} y={0} s={1.08} a="ela" k={n > 1 ? A.hex : "#C9CDD4"} /></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_liga - 0.35;
  const t3 = c.p_lei - 2.3;
  const t4 = c.p_estavel - 2.6;
  const t5 = c.v_passa - 0.7;
  const t6 = c.a_carta - 1.1;
  const t7 = c.a_fiador - 0.5;
  const t8 = c.a_cento - 1.5;
  const t9 = c.a_lugar - 2.0;
  const t10 = c.a_luz - 0.8;
  const t11 = c.a_guarde - 0.2;
  const t12 = c.d_casa - 3.3;
  const t13 = c.d_casa - 0.95;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 separou", a: 0, b: t2, clima: "conflito", vin: 0.74, push: 0.015, hits: [c.h_separou, c.h_contrato], punch: [{ at: c.h_separou, s: 1.0 }, { at: c.h_contrato, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sep n={(t > c.h_separou - 0.5 ? 1 : 0) + (t > c.h_contrato - 0.4 ? 1 : 0)} x={-26 * prog(t, 0.6, 1.2, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="E O CONTRATO?" cor="red" size={80} />,
    },
    {
      id: "2 liga", a: t2, b: t3, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.t_liga, c.t_sair], punch: [{ at: c.t_liga, s: 1.0 }, { at: c.t_sair, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={c.t_sair - 2.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={104}>Vou ter</Tx><Tx y={80} s={104}>que sair?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={4} acentos={ac} humor="triste" olhar={0} braco={gesto(t, t2, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="ELA LIGOU" size={96} />,
    },
    {
      id: "3 passa", a: t3, b: t4, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.p_lei, c.p_continua], punch: [{ at: c.p_lei, s: 1.0 }, { at: c.p_continua, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pas n={(t > c.p_lei - 0.3 ? 1 : 0) + (t > c.p_continua - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="ELE CONTINUA" cor="green" size={84} />,
    },
    {
      id: "4 uniao", a: t4, b: t5, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.p_estavel], punch: [{ at: c.p_estavel, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Uni n={(t > t4 + 0.7 ? 1 : 0) + (t > c.p_estavel - 0.7 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="VALE PARA OS DOIS" size={66} />,
    },
    {
      id: "5 aviso", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_passa, c.v_aviso], punch: [{ at: c.v_passa, s: 1.0 }, { at: c.v_aviso, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Avi n={(t > c.v_passa - 0.3 ? 1 : 0) + (t > c.v_aviso - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="FALTA UMA COISA" cor="red" size={74} />,
    },
    {
      id: "6 carta", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_carta, c.a_ficou], punch: [{ at: c.a_carta, s: 1.0 }, { at: c.a_ficou, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Crt n={(t > c.a_ficou - 1.1 ? 1 : 0) + (t > c.a_ficou - 0.2 ? 1 : 0) + (t > c.a_ficou + 0.55 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="UMA CARTA CURTA" size={74} />,
    },
    {
      id: "7 fiador", a: t7, b: t8, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_fiador, c.a_trinta], punch: [{ at: c.a_fiador, s: 1.0 }, { at: c.a_trinta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fia n={(t > c.a_fiador - 0.3 ? 1 : 0) + (t > c.a_trinta - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="ELE PODE SAIR" size={82} />,
    },
    {
      id: "8 cento", a: t8, b: t9, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_cento], punch: [{ at: c.a_cento, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cen p={prog(t, c.a_cento - 0.5, 1.1, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="MAS NÃO NA HORA" size={74} />,
    },
    {
      id: "9 lugar", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_lugar], punch: [{ at: c.a_lugar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lug n={(t > t9 + 0.3 ? 1 : 0) + (t > c.a_lugar - 0.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="NÃO ESPERE" size={92} />,
    },
    {
      id: "10 contas", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_luz, c.a_dela], punch: [{ at: c.a_luz, s: 1.0 }, { at: c.a_dela, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ctl n={(t > c.a_luz - 0.3 ? 1 : 0) + (t > c.a_luz + 0.6 ? 1 : 0) + (t > c.a_dela - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="TROQUE O NOME" cor="green" size={82} />,
    },
    {
      id: "11 guarda", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_guarde + 0.6], punch: [{ at: c.a_guarde + 0.6, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Gua p={prog(t, c.a_guarde + 0.1, 0.6, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="GUARDE COM DATA" size={74} />,
    },
    {
      id: "12 ano", a: t12, b: t13, clima: "ganho", vin: 0.8, push: 0.015, hits: [t12 + 0.7], punch: [{ at: t12 + 0.7, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ano n={t > t12 + 0.5 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="PAZ PARA TODOS" cor="green" size={78} />,
    },
    {
      id: "13 final", a: t13, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_casa, c.d_papel], punch: [{ at: c.d_casa, s: 1.0 }, { at: c.d_papel, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_casa - 0.4 ? 1 : 0) + (t > c.d_papel - 1.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="A CASA E O PAPEL" cor="green" size={68} />,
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
