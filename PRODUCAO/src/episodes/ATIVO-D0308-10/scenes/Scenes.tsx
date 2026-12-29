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
 * ATIVO-D0308-10 — "A multa de quem saiu antes" (grade 08/03/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Multa inteira → contrato → saída no mês vinte → conta de seis mil → corretor no meio → só a parte que falta → um terço → mesma conta para os dois → pergunta → transferência dispensa → visitas → tempo e não raiva.
 * Exemplo: aluguel de 2 mil, 30 meses, multa de 3 aluguéis; faltam 10 meses = um terço de 6 mil = 2 mil. Fontes na Parte A do roteiro.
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
/** Faltam dez meses e a multa inteira: `p` 0–1 a cobrança chega. */
export const Mlt: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-180 0)"><rect x={-155} y={-190} width={310} height={380} rx={34} fill="#F4F4F2" /><path d="M-155 -96 V-156 Q-155 -190 -121 -190 H121 Q155 -190 155 -156 V-96 Z" fill="#59606E" /><Tx y={-122} s={56} cor="#F4F4F2">faltam</Tx><Tx y={82} s={190} cor={INK}>10</Tx><Tx y={156} s={58} cor={INK}>meses</Tx></g><g transform={`translate(${190 + 170 * (1 - p)} 0) rotate(${4 * p})`} opacity={p}><path d="M-150 -190 H150 V190 L112 164 L75 190 L37 164 L0 190 L-37 164 L-75 190 L-112 164 L-150 190 Z" fill={DS.cor.alerta.hex} /><Tx y={-96} s={68} cor={INK}>multa</Tx><path d="M-100 -60 H100" strokeWidth={11} /><Tx y={40} s={92} cor={INK}>6.000</Tx><Tx y={106} s={50} cor={INK}>inteira</Tx></g></g>;
/** Ficha do contrato (`n` 0–3). */
export const Fch: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["aluguel", "2.000"], ["prazo", "30 meses"], ["multa", "3 aluguéis"]] as [string, string][]).map(([a, b], i) => { const on = n > i; return <g key={a} transform={`translate(0 ${-138 + i * 138})`} opacity={on ? 1 : 0.35}><rect x={-340} y={-60} width={680} height={120} rx={28} fill="#F4F4F2" /><path d="M-60 -60 H-312 Q-340 -60 -340 -32 V32 Q-340 60 -312 60 H-60 Z" fill={i === 2 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx x={-200} y={20} s={56} cor={INK}>{a}</Tx><Tx x={140} y={20} s={60} cor={INK}>{b}</Tx></g>; })}</g>;
/** Trinta meses em quadradinhos: `u` usados (0–20), `f` 0–1 acende os que faltam; `r` rótulo. */
export const Brm: React.FC<{ u: number; f: number; r: string }> = ({ u, f, r }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-200} width={690} height={270} rx={30} fill="#F4F4F2" />{Array.from({ length: 30 }, (_, i) => { const us = i < 20; return <rect key={i} x={-314 + (i % 10) * 64} y={-172 + Math.floor(i / 10) * 74} width={52} height={62} rx={10} fill={us ? (u > i ? "#59606E" : "#C9CDD4") : f > 0.5 ? A.hex : "#F4F4F2"} strokeWidth={7} />; })}<g transform="translate(0 146)" opacity={0.35 + 0.65 * Math.max(f, u >= 20 ? 1 : 0)}><rect x={-300} y={-52} width={600} height={104} rx={26} fill={f > 0.5 ? A.hex : "#C9CDD4"} /><Tx y={20} s={56} cor={INK}>{r}</Tx></g></g>;
/** A conta do dono: `p` 0–1 mostra o total. */
export const Cnd: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2].map((i) => <g key={i} transform={`translate(${-240 + i * 240} -96)`}><rect x={-88} y={-70} width={176} height={140} rx={22} fill="#F4F4F2" /><Tx y={18} s={50} cor={INK}>2.000</Tx></g>)}<path d="M-138 -96 H-102 M-120 -114 V-78 M102 -96 H138 M120 -114 V-78" stroke="#F4F4F2" strokeWidth={13} /><g transform={`translate(0 104) scale(${0.6 + 0.4 * p})`} opacity={p}><rect x={-300} y={-86} width={600} height={172} rx={34} fill={DS.cor.alerta.hex} /><Tx y={42} s={118} cor={INK}>R$ 6.000</Tx></g></g>;
/** O corretor entre a cobrança e o silêncio (`n` 0–2). */
export const Mio: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["dono", "pague!", DS.cor.alerta.hex], ["inquilino", "visto", "#C9CDD4"]] as [string, string, string][]).map(([a, b, cor], i) => <g key={a} transform={`translate(${-180 + i * 360} 0)`} opacity={i === 0 || n > 0 ? 1 : 0.35}><rect x={-160} y={-180} width={320} height={300} rx={34} fill="#F4F4F2" /><Tx y={-100} s={56} cor={INK}>{a}</Tx><rect x={-128} y={-62} width={256} height={96} rx={24} fill={cor} strokeWidth={9} /><Tx y={8} s={56} cor={INK}>{b}</Tx>{i ? <g>{[-44, 0, 44].map((x) => <circle key={x} cx={x} cy={78} r={11} fill="#8E9096" strokeWidth={0} />)}</g> : <path d="M-90 72 H90 M-90 96 H30" strokeWidth={9} stroke="#C9CDD4" />}</g>)}{n > 1 ? <path d="M-150 172 L0 206 L150 172" fill="none" stroke={DS.cor.alerta.hex} strokeWidth={18} /> : null}</g>;
/** Um terço e o valor (`n` 0–2). */
export const Trc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(0 -104)" opacity={n > 0 ? 1 : 0.5}>{[0, 1, 2].map((i) => <rect key={i} x={-330 + i * 224} y={-78} width={212} height={130} rx={22} fill={i === 2 && n > 0 ? A.hex : "#F4F4F2"} />)}{["10", "10", "10"].map((x, i) => <Tx key={i} x={-224 + i * 224} y={14} s={78} cor={INK}>{x}</Tx>)}</g><g transform="translate(0 104)" opacity={n > 1 ? 1 : 0.35}><rect x={-335} y={-90} width={670} height={180} rx={34} fill={n > 1 ? A.hex : "#59606E"} /><Tx x={-176} y={22} s={56} cor={n > 1 ? INK : "#C9CDD4"}>6.000 ÷ 3</Tx><Tx x={6} y={22} s={62} cor={n > 1 ? INK : "#C9CDD4"}>=</Tx><Tx x={176} y={30} s={88} cor={n > 1 ? INK : "#C9CDD4"}>2.000</Tx></g></g>;
/** A mesma conta em dois celulares: `p` 0–1. */
export const Msc: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["dono", "inquilino"].map((x, i) => <g key={x} transform={`translate(${-170 + i * 340} 0)`}><rect x={-140} y={-205} width={280} height={410} rx={38} fill="#262C38" /><rect x={-114} y={-172} width={228} height={332} rx={14} fill="#F4F4F2" strokeWidth={8} /><Tx y={-108} s={44} cor={INK}>{x}</Tx><g transform={`translate(0 ${26 + 46 * (1 - p)})`} opacity={p}><rect x={-98} y={-90} width={196} height={176} rx={22} fill={A.hex} strokeWidth={9} /><Tx y={-26} s={46} cor={INK}>multa</Tx><Tx y={44} s={62} cor={INK}>2.000</Tx></g></g>)}</g>;
/** Carta da empresa, aviso e dispensa (`n` 0–3). */
export const Crt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-60 0)"><path d="M-280 -200 H180 L240 -140 V200 H-280 Z" fill="#F4F4F2" /><rect x={-240} y={-166} width={84} height={84} rx={14} fill="#59606E" strokeWidth={9} /><path d="M-216 -140 H-180 M-216 -112 H-180" stroke="#F4F4F2" strokeWidth={9} /><Tx x={34} y={-104} s={58} cor={INK}>empresa</Tx><Tx x={-20} y={-14} s={56} cor={INK}>mudou de cidade</Tx><g opacity={n > 1 ? 1 : 0.35}><rect x={-240} y={28} width={440} height={82} rx={20} fill={n > 1 ? A.hex : "#C9CDD4"} strokeWidth={9} /><Tx x={-20} y={88} s={50} cor={INK}>avisou 30 dias</Tx></g><path d="M-240 156 H60" strokeWidth={11} stroke="#C9CDD4" /></g>{n > 2 ? <g transform="translate(170 150) rotate(-9)"><rect x={-180} y={-60} width={360} height={120} rx={24} fill="#F4F4F2" stroke={A.hex} strokeWidth={18} /><Tx y={20} s={58} cor={INK}>SEM MULTA</Tx></g> : null}</g>;
/** Placa de aluga e a agenda das visitas (`n` 0–2). */
export const Vst: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-175 0)"><path d="M0 40 V205" stroke={INK} strokeWidth={34} /><path d="M0 40 V205" stroke="#8E9096" strokeWidth={16} /><rect x={-155} y={-170} width={310} height={220} rx={28} fill={A.hex} /><Tx y={-62} s={80} cor={INK}>ALUGA</Tx><Tx y={10} s={50} cor={INK}>de novo</Tx></g><g transform="translate(180 0)" opacity={n > 0 ? 1 : 0.35}><rect x={-150} y={-180} width={300} height={350} rx={30} fill="#F4F4F2" /><path d="M-150 -96 V-150 Q-150 -180 -120 -180 H120 Q150 -180 150 -150 V-96 Z" fill="#59606E" /><Tx y={-120} s={50} cor="#F4F4F2">visitas</Tx>{["10h", "11h", "14h"].map((x, i) => <g key={x} transform={`translate(0 ${-42 + i * 74})`}><Tx x={-56} y={18} s={50} cor={INK}>{x}</Tx>{n > 0 ? <path d="M40 0 L60 20 L100 -22" fill="none" stroke={A.hex} strokeWidth={17} /> : null}</g>)}</g></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_dois - 1.2;
  const t3 = c.t_vinte - 2.2;
  const t4 = c.p_seis - 1.2;
  const t5 = c.p_responder - 1.1;
  const t6 = c.v_parte - 2.0;
  const t7 = c.a_terco - 2.9;
  const t8 = c.a_mensagem - 1.7;
  const t9 = c.a_sair - 2.0;
  const t10 = c.a_empresa - 0.25;
  const t11 = c.a_visitas - 1.3;
  const t12 = c.d_tempo - 1.35;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 multa inteira", a: 0, b: t2, clima: "tensao", vin: 0.74, push: 0.015, hits: [c.h_dez, c.h_inteira], punch: [{ at: c.h_dez, s: 1.0 }, { at: c.h_inteira, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mlt p={prog(t, c.h_inteira - 1.2, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="MULTA INTEIRA?" cor="red" size={74} />,
      flash: c.h_inteira - 0.05,
    },
    {
      id: "2 o contrato", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_dois, c.t_trinta], punch: [{ at: c.t_dois, s: 1.0 }, { at: c.t_trinta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fch n={(t > c.t_dois - 0.3 ? 1 : 0) + (t > c.t_trinta - 0.3 ? 1 : 0) + (t > c.t_trinta + 1.0 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="O CONTRATO" size={84} />,
    },
    {
      id: "3 saiu no mes vinte", a: t3, b: t4, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_vinte], punch: [{ at: c.t_vinte, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Brm u={Math.floor(20 * prog(t, t3 + 0.1, 2.0, ease.linear) + 0.01)} f={0} r="saída no mês 20" /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="FALTAVAM DEZ" size={78} />,
    },
    {
      id: "4 a conta do dono", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_seis], punch: [{ at: c.p_seis, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cnd p={prog(t, c.p_seis - 0.3, 0.25)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="A CONTA DO DONO" cor="red" size={68} />,
    },
    {
      id: "5 no meio dos dois", a: t5, b: t6, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_responder, c.p_meio], punch: [{ at: c.p_responder, s: 1.0 }, { at: c.p_meio, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mio n={(t > c.p_responder - 0.4 ? 1 : 0) + (t > c.p_meio - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="VOCÊ, NO MEIO" size={76} />,
    },
    {
      id: "6 so a parte", a: t6, b: t7, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.v_parte], punch: [{ at: c.v_parte, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Brm u={20} f={prog(t, c.v_parte - 0.5, 0.2)} r="só o que falta" /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="PELA LEI" cor="green" size={90} />,
    },
    {
      id: "7 um terco", a: t7, b: t8, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_terco, c.a_reais], punch: [{ at: c.a_terco, s: 1.0 }, { at: c.a_reais, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Trc n={(t > c.a_terco - 0.3 ? 1 : 0) + (t > c.a_reais - 0.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="UM TERÇO" size={90} />,
    },
    {
      id: "8 a mesma conta", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_mensagem], punch: [{ at: c.a_mensagem, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 668)"><Msc p={prog(t, c.a_mensagem - 0.6, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="PARA OS DOIS" cor="green" size={80} />,
    },
    {
      id: "9 por que vai sair", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_sair], punch: [{ at: c.a_sair, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={98}>por que você</Tx><Tx y={80} s={98}>vai sair?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="PERGUNTE" size={88} />,
    },
    {
      id: "10 transferencia", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_empresa, c.a_escrito, c.a_dispensado], punch: [{ at: c.a_empresa, s: 1.0 }, { at: c.a_escrito, s: 1.0 }, { at: c.a_dispensado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Crt n={(t > c.a_empresa - 0.2 ? 1 : 0) + (t > c.a_escrito - 0.3 ? 1 : 0) + (t > c.a_dispensado - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="SE FOI TRANSFERIDO" size={60} />,
    },
    {
      id: "11 combine visitas", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_visitas, c.a_briga], punch: [{ at: c.a_visitas, s: 1.0 }, { at: c.a_briga, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Vst n={t > c.a_visitas - 0.4 ? 2 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="NO MESMO DIA" cor="green" size={76} />,
    },
    {
      id: "12 tempo e nao raiva", a: t12, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_tempo, c.d_raiva], punch: [{ at: c.d_tempo, s: 1.0 }, { at: c.d_raiva, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={c.d_tempo - 0.6} x={540} y={545}><g transform="scale(0.86)"><Cartao k="PELO TEMPO" on={true} s={80} /></g></Pop><Pop t={t} at={c.d_raiva - 1.0} x={540} y={790}><g transform="scale(0.86)"><Cartao k="NÃO PELA RAIVA" on={false} s={68} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t12, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="COMO SE CALCULA" size={66} />,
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
