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
 * ATIVO-D0311-21 — "O contrato curto que prende o dono" (grade 11/03/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Contrato de um ano vira peso → mês treze → "vou ficar" → menos de trinta meses → aluguel continua → motivo da lei → trinta ou mais → sem explicar → pergunta ao dono → sem data, trinta meses → inquilino sai com multa → calendário → um mês calado → trinta dias → o longo solta primeiro.
 * Fontes na Parte A do roteiro.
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
const Lar: React.FC<{ x: number; y: number; s: number; cor?: string }> = ({ x, y, s, cor = "#F4F4F2" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-120 -10 L0 -120 L120 -10 V120 H-120 Z" fill={cor} /><rect x={-28} y={36} width={56} height={84} fill="#59606E" strokeWidth={8} /><rect x={-88} y={16} width={44} height={44} rx={6} fill="#59606E" strokeWidth={8} /><rect x={44} y={16} width={44} height={44} rx={6} fill="#59606E" strokeWidth={8} /></g>;
/** Contrato pequeno que vira peso: `p` 0–1 prende a corrente. */
export const Pso: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-185 -30)"><path d="M-140 -165 H90 L140 -115 V165 H-140 Z" fill="#F4F4F2" /><Tx x={-10} y={-78} s={52} cor={INK}>contrato</Tx><rect x={-112} y={-30} width={224} height={120} rx={22} fill="#C9CDD4" strokeWidth={9} /><Tx y={56} s={72} cor={INK}>1 ano</Tx></g>{[0, 1, 2].map((i) => <ellipse key={i} cx={-16 + i * 40} cy={70 + i * 14} rx={27} ry={i % 2 ? 13 : 19} fill="none" stroke="#C9CDD4" strokeWidth={13} opacity={p} />)}<g transform={`translate(210 ${60 - 120 * (1 - p)})`} opacity={p}><circle r={128} fill={DS.cor.alerta.hex} /><Tx y={24} s={72} cor={INK}>preso</Tx></g></g>;
/** Mês treze e o apartamento de volta: `p` 0–1. */
export const Trz: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-190 0)"><rect x={-140} y={-165} width={280} height={330} rx={28} fill="#F4F4F2" /><path d="M-140 -80 H140" strokeWidth={11} /><Tx y={-104} s={48} cor={INK}>mês</Tx><Tx y={96} s={170} cor={INK}>13</Tx></g><Lar x={205} y={50} s={1.06} /><path d="M270 -110 Q205 -190 130 -110" fill="none" stroke="#F4F4F2" strokeWidth={20} opacity={p} /><path d="M150 -150 L124 -102 L176 -96" fill="none" stroke="#F4F4F2" strokeWidth={20} opacity={p} /></g>;
/** Régua do prazo até trinta meses: `v` meses preenchidos. */
export const Rgu: React.FC<{ v: number }> = ({ v }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-340} y={-40} width={680} height={130} rx={26} fill="#59606E" /><rect x={-340} y={-40} width={Math.max(60, (680 * Math.min(v, 34)) / 34)} height={130} rx={26} fill={v >= 30 ? A.hex : DS.cor.alerta.hex} />{[0, 6, 12, 18, 24].map((m) => <path key={m} d={`M${-300 + m * 20} 90 V${m % 12 ? 58 : 40}`} strokeWidth={11} />)}<path d="M260 -110 V130" stroke="#F4F4F2" strokeWidth={14} /><g transform="translate(200 -160)"><rect x={-140} y={-52} width={280} height={104} rx={24} fill="#F4F4F2" /><Tx y={18} s={49} cor={INK}>30 meses</Tx></g><Tx x={-120} y={166} s={58} cor="#F4F4F2">{v >= 30 ? "30 ou mais" : "menos de 30"}</Tx></g>;
/** O prazo acaba, o aluguel continua (`n` 0–2). */
export const Seg: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["o prazo", "acabou"], ["o aluguel", "continua"]] as [string, string][]).map(([a, b], i) => { const on = n > i; return <g key={a} transform={`translate(0 ${-105 + i * 210})`} opacity={on ? 1 : 0.35}><rect x={-345} y={-90} width={690} height={180} rx={34} fill={on && i ? DS.cor.alerta.hex : on ? "#F4F4F2" : "#59606E"} /><Tx x={-150} y={20} s={58} cor={on ? INK : "#C9CDD4"}>{a}</Tx><Tx x={170} y={22} s={66} cor={on ? INK : "#C9CDD4"}>{b}</Tx></g>; })}</g>;
/** Pedido sem motivo riscado e a lista da lei (`n` 0–2). */
export const Mtv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4}><rect x={-340} y={-200} width={680} height={130} rx={30} fill="#59606E" /><Tx y={-114} s={62} cor="#F4F4F2">quero de volta</Tx>{n > 0 ? <path d="M-290 -134 H290" stroke={DS.cor.alerta.hex} strokeWidth={22} /> : null}</g><g opacity={n > 1 ? 1 : 0.35}><rect x={-340} y={-40} width={680} height={240} rx={30} fill="#F4F4F2" /><Tx y={36} s={56} cor={INK}>motivo da lei</Tx>{["vai morar", "vai ter obra"].map((x, i) => <g key={x} transform={`translate(${-168 + i * 336} 122)`}><rect x={-152} y={-48} width={304} height={96} rx={22} fill={n > 1 ? A.hex : "#C9CDD4"} strokeWidth={9} /><Tx y={17} s={48} cor={INK}>{x}</Tx></g>)}</g></g>;
/** Porta que abre sem explicação: `p` 0–1. */
export const Prt: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-205} width={240} height={400} rx={14} fill="#262C38" /><path d={`M-300 -205 L${-60 - 110 * p} ${-205 + 34 * p} V${195 - 34 * p} L-300 195 Z`} fill={A.hex} /><circle cx={-96 - 104 * p} cy={0} r={13} fill="#F4F4F2" strokeWidth={8} /><g transform="translate(150 -10)" opacity={0.3 + 0.7 * p}><rect x={-180} y={-105} width={360} height={210} rx={34} fill="#F4F4F2" /><Tx y={-14} s={70} cor={INK}>sem</Tx><Tx y={64} s={70} cor={INK}>explicar</Tx></g></g>;
/** A pergunta ao dono: `p` 0–1. */
export const Prg: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-310 -190 H310 Q344 -190 344 -156 V70 Q344 104 310 104 H60 L0 176 L-20 104 H-310 Q-344 104 -344 70 V-156 Q-344 -190 -310 -190 Z" fill="#F4F4F2" /><Tx y={-82} s={78} cor={INK}>Quando você</Tx><g opacity={0.25 + 0.75 * p}><rect x={-310} y={-50} width={620} height={122} rx={26} fill={A.hex} strokeWidth={9} /><Tx y={36} s={72} cor={INK}>vai precisar?</Tx></g></g>;
/** Sem data, trinta meses: `p` 0–1. */
export const Sdt: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-205 0)"><rect x={-135} y={-160} width={270} height={320} rx={28} fill="#C9CDD4" /><path d="M-135 -82 H135" strokeWidth={11} /><Tx y={-104} s={48} cor={INK}>data</Tx><Tx y={88} s={150} cor={INK}>?</Tx></g><path d="M-44 0 H24 M-12 -36 L26 0 L-12 36" fill="none" stroke="#F4F4F2" strokeWidth={20} opacity={p > 0.4 ? 1 : 0.3} /><g transform="translate(205 0)" opacity={0.3 + 0.7 * p}><path d="M-140 -205 H90 L140 -155 V205 H-140 Z" fill={A.hex} /><Tx x={-10} y={-108} s={50} cor={INK}>contrato</Tx><Tx y={52} s={150} cor={INK}>30</Tx><Tx y={138} s={62} cor={INK}>meses</Tx></g></g>;
/** O inquilino também pode sair antes: `p` 0–1 anda até a porta. */
export const Snt: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={60} y={-200} width={250} height={390} rx={14} fill={A.hex} /><path d="M60 -200 L160 -165 V155 L60 190 Z" fill="#F4F4F2" /><g transform={`translate(${-250 + 150 * p} 60)`}><rect x={-90} y={-60} width={180} height={170} rx={24} fill="#C9CDD4" /><path d="M-40 -60 V-96 H40 V-60" fill="none" strokeWidth={16} /><Tx y={46} s={52} cor={INK}>mala</Tx></g><g transform="translate(-190 -128)" opacity={0.3 + 0.7 * p}><rect x={-140} y={-56} width={280} height={112} rx={24} fill="#F4F4F2" /><Tx y={20} s={62} cor={INK}>multa</Tx></g></g>;
/** Calendário com o fim marcado: `p` 0–1. */
export const Fim: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-310} y={-205} width={620} height={410} rx={30} fill="#F4F4F2" /><path d="M-310 -112 H310" strokeWidth={12} /><Tx y={-138} s={54} cor={INK}>fim do contrato</Tx>{Array.from({ length: 15 }, (_, i) => <rect key={i} x={-272 + (i % 5) * 112} y={-84 + Math.floor(i / 5) * 92} width={92} height={72} rx={14} fill={i === 12 && p > 0.5 ? A.hex : "#C9CDD4"} strokeWidth={7} />)}{p > 0 ? <circle cx={-2} cy={136} r={70 + 60 * (1 - p)} fill="none" stroke={DS.cor.alerta.hex} strokeWidth={18} opacity={p} /> : null}</g>;
/** Um mês calado e o contrato segue (`n` 0–2). */
export const Cld: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.35}><path d="M-300 -200 H300 Q334 -200 334 -166 V-50 Q334 -16 300 -16 H-180 L-240 40 L-240 -16 H-300 Q-334 -16 -334 -50 V-166 Q-334 -200 -300 -200 Z" fill="#C9CDD4" />{[-110, 0, 110].map((x) => <circle key={x} cx={x} cy={-108} r={26} fill={INK} strokeWidth={0} />)}</g><g opacity={n > 1 ? 1 : 0.35}><rect x={-334} y={66} width={668} height={138} rx={30} fill={n > 1 ? DS.cor.alerta.hex : "#59606E"} /><Tx y={158} s={62} cor={n > 1 ? INK : "#C9CDD4"}>vale sem data</Tx></g></g>;
/** Trinta dias para a saída: `p` 0–1. */
export const Tds: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-320 100 H320" stroke="#8E9096" strokeWidth={14} /><g transform="translate(-230 0)"><rect x={-110} y={-120} width={220} height={120} rx={26} fill="#F4F4F2" /><Tx y={-38} s={60} cor={INK}>aviso</Tx><circle cy={100} r={34} fill="#F4F4F2" /></g><path d="M-190 100 H190" stroke={A.hex} strokeWidth={24} strokeDasharray={`${380 * p} 400`} /><g transform="translate(0 -10)" opacity={0.3 + 0.7 * p}><Tx y={60} s={74} cor="#F4F4F2">30 dias</Tx></g><g transform="translate(230 0)" opacity={0.35 + 0.65 * p}><rect x={-110} y={-120} width={220} height={120} rx={26} fill={A.hex} /><Tx y={-38} s={60} cor={INK}>saída</Tx><circle cy={100} r={34} fill={A.hex} /></g></g>;
/** Contrato curto fechado, contrato longo aberto (`n` 0–2). */
export const Slt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["1 ano", "prende", DS.cor.alerta.hex], ["30 meses", "solta", A.hex]] as [string, string, string][]).map(([a, b, k], i) => { const on = n > i; return <g key={a} transform={`translate(${-178 + i * 356} 0)`} opacity={on ? 1 : 0.35}><rect x={-162} y={i ? -205 : -120} width={324} height={i ? 410 : 325} rx={34} fill={on ? k : "#59606E"} /><Tx y={i ? -128 : -44} s={54} cor={on ? INK : "#C9CDD4"}>{a}</Tx><g transform={`translate(0 ${i ? 20 : 50})`}><path d={i ? "M-36 -30 V-56 Q-36 -92 0 -92 Q36 -92 36 -66" : "M-30 -16 V-34 Q-30 -66 0 -66 Q30 -66 30 -34 V-16"} fill="none" strokeWidth={16} /><rect x={-54} y={i ? -30 : -16} width={108} height={80} rx={14} fill="#F4F4F2" strokeWidth={9} /></g><Tx y={168} s={66} cor={on ? INK : "#C9CDD4"}>{b}</Tx></g>; })}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_volta - 2.4;
  const t3 = c.t_ficar - 1.0;
  const t4 = c.p_menos - 1.3;
  const t5 = c.p_continua - 1.8;
  const t6 = c.p_motivo - 1.7;
  const t7 = c.v_trinta - 0.35;
  const t8 = c.v_explicar - 1.5;
  const t9 = c.a_prazo - 1.3;
  const t10 = c.a_precisar + 1.0;
  const t11 = c.a_multa - 2.3;
  const t12 = c.a_calendario - 0.75;
  const t13 = c.a_calendario * 0.62 + c.a_saida * 0.38;
  const t14 = c.a_saida - 2.0;
  const t15 = c.d_longo - 0.9;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 ficou preso", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_ano, c.h_preso], punch: [{ at: c.h_ano, s: 1.0 }, { at: c.h_preso, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pso p={prog(t, c.h_preso - 0.35, 0.35)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} braco={gesto(t, 8, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="CONTRATO DE 1 ANO" cor="red" size={66} />,
      flash: c.h_preso - 0.05,
    },
    {
      id: "2 mes treze", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_volta], punch: [{ at: c.t_volta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Trz p={prog(t, c.t_volta - 0.4, 0.35)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="ELE QUIS DE VOLTA" size={66} />,
    },
    {
      id: "3 vou ficar", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_ficar], punch: [{ at: c.t_ficar, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={100}>Vou ficar.</Tx><Tx y={80} s={100}>E posso.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="O INQUILINO" cor="red" size={82} />,
    },
    {
      id: "4 menos de trinta", a: t4, b: t5, clima: "dados", vin: 0.8, push: 0.015, hits: [c.p_menos], punch: [{ at: c.p_menos, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rgu v={12 * prog(t, c.p_menos - 0.6, 0.6, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="EM MORADIA" size={88} />,
    },
    {
      id: "5 continua", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.p_continua], punch: [{ at: c.p_continua, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Seg n={(t > t5 + 0.35 ? 1 : 0) + (t > c.p_continua - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="O PRAZO ACABA E..." size={64} />,
    },
    {
      id: "6 motivo da lei", a: t6, b: t7, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_motivo], punch: [{ at: c.p_motivo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mtv n={(t > t6 + 0.35 ? 1 : 0) + (t > c.p_motivo - 0.25 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="SÓ COM MOTIVO" cor="red" size={76} />,
    },
    {
      id: "7 trinta ou mais", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.v_trinta], punch: [{ at: c.v_trinta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rgu v={12 + 21 * prog(t, c.v_trinta - 0.15, 0.7, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="AGORA MUDA TUDO" cor="green" size={68} />,
    },
    {
      id: "8 sem explicar", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.v_explicar], punch: [{ at: c.v_explicar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prt p={prog(t, c.v_explicar - 0.5, 0.5)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="O PRAZO ACABOU" cor="green" size={70} />,
    },
    {
      id: "9 a pergunta", a: t9, b: t10, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.a_prazo, c.a_precisar], punch: [{ at: c.a_prazo, s: 1.0 }, { at: c.a_precisar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prg p={prog(t, c.a_precisar - 0.4, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="PERGUNTE AO DONO" size={66} />,
    },
    {
      id: "10 sem data", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_trinta], punch: [{ at: c.a_trinta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sdt p={prog(t, c.a_trinta - 0.3, 0.4)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="ELE NÃO TEM DATA?" cor="green" size={66} />,
    },
    {
      id: "11 sai antes", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_multa], punch: [{ at: c.a_multa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Snt p={prog(t, c.a_multa - 1.3, 1.0, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="ELE PODE SAIR ANTES" size={60} />,
    },
    {
      id: "12 calendario", a: t12, b: t13, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_calendario], punch: [{ at: c.a_calendario, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fim p={prog(t, c.a_calendario + 0.2, 0.4)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="MARQUE O DIA" cor="green" size={80} />,
    },
    {
      id: "13 um mes calado", a: t13, b: t14, clima: "dilema", vin: 0.8, push: 0.015, hits: [t13 + 0.5], punch: [{ at: t13 + 0.5, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cld n={(t > t13 + 0.3 ? 1 : 0) + (t > t13 + 1.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="1 MÊS SEM FALAR NADA" size={58} />,
    },
    {
      id: "14 trinta dias", a: t14, b: t15, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_saida], punch: [{ at: c.a_saida, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tds p={prog(t, c.a_saida - 1.3, 1.0, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="AÍ TEM AVISO" size={82} />,
    },
    {
      id: "15 solta primeiro", a: t15, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_longo, c.d_solta], punch: [{ at: c.d_longo, s: 1.0 }, { at: c.d_solta, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t15} x={540} y={664}><Slt n={(t > t15 + 0.15 ? 1 : 0) + (t > c.d_longo - 0.1 ? 1 : 0)} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="QUAL SOLTA PRIMEIRO?" cor="green" size={60} />,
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
