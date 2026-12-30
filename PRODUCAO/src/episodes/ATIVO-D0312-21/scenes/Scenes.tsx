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
 * ATIVO-D0312-21 — "O sofá da caução" (grade 12/03/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Três aluguéis viram sofá → chave devolvida → cadê o meu dinheiro → poupança → no máximo três → rende para o inquilino → não é pagamento, está parado → três combinações → conta, desconto, prazo → comprovante, fotos → uma proteção só → guardado não é ganho.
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
/** Nota de dinheiro (~150 × 84). */
const Nta: React.FC<{ x: number; y: number; r?: number; s?: number; cor?: string; o?: number }> = ({ x, y, r = 0, s = 1, cor = A.hex, o = 1 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}><rect x={-75} y={-42} width={150} height={84} rx={12} fill={cor} /><circle r={23} fill="#F4F4F2" strokeWidth={9} /></g>;
/** Três notas viram sofá: `p` 0–1. */
export const Sfa: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(0 60)" opacity={0.25 + 0.75 * p}><rect x={-230} y={-120} width={460} height={170} rx={46} fill={DS.cor.alerta.hex} /><rect x={-290} y={-50} width={110} height={170} rx={42} fill={DS.cor.alerta.hex} /><rect x={180} y={-50} width={110} height={170} rx={42} fill={DS.cor.alerta.hex} /><rect x={-190} y={10} width={186} height={90} rx={24} fill="#F4F4F2" /><rect x={4} y={10} width={186} height={90} rx={24} fill="#F4F4F2" /><path d="M-240 120 V150 M240 120 V150" strokeWidth={22} /></g>{[0, 1, 2].map((i) => <Nta key={i} x={-190 + i * 190} y={-150 + 190 * p} r={(i - 1) * 9} s={1.05 - 0.5 * p} o={1 - Math.max(0, p - 0.6) * 2.5} />)}</g>;
/** Chave devolvida e imóvel em ordem: `n` 0–2. */
export const Dvl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-180 0)"><rect x={-160} y={-170} width={320} height={340} rx={34} fill={n > 0 ? "#F4F4F2" : "#59606E"} /><g transform="translate(0 -20) rotate(-35)"><circle cx={-70} r={48} fill="none" stroke={INK} strokeWidth={24} /><path d="M-22 0 H110 M66 0 V40 M104 0 V34" fill="none" strokeWidth={24} /></g><Tx y={140} s={56} cor={INK}>chave</Tx></g><g transform="translate(180 0)" opacity={n > 1 ? 1 : 0.35}><rect x={-160} y={-170} width={320} height={340} rx={34} fill={n > 1 ? A.hex : "#59606E"} /><path d="M-84 -24 L-24 36 L92 -92" fill="none" strokeWidth={30} /><Tx y={140} s={56} cor={n > 1 ? INK : "#C9CDD4"}>tudo certo</Tx></g></g>;
/** Cofre com etiqueta: `p` 0–1 notas entram; `z` 0–1 mostra que está parado. */
export const Cfr: React.FC<{ p: number; z?: number }> = ({ p, z = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-250} y={-130} width={500} height={320} rx={36} fill="#59606E" /><rect x={-210} y={-92} width={420} height={244} rx={22} fill="#262C38" />{[0, 1, 2].map((i) => { const q = Math.max(0, Math.min(1, p * 3 - i)); return q < 0.02 ? null : <Nta key={i} x={-120 + i * 120} y={-260 + 300 * q} r={(i - 1) * 6} s={0.78} />; })}<g transform="translate(0 122)"><rect x={-180} y={-46} width={360} height={92} rx={22} fill="#F4F4F2" /><Tx y={17} s={52} cor={INK}>{z > 0.5 ? "parado" : "poupança"}</Tx></g><path d="M-170 190 V214 M170 190 V214" strokeWidth={26} />{z > 0.02 ? <g transform="translate(205 -120)" opacity={z}><circle r={74} fill={A.hex} /><path d="M-22 -30 V30 M22 -30 V30" strokeWidth={22} /></g> : null}</g>;
/** No máximo três aluguéis (`n` 0–4; o quarto é recusado). */
export const Mxt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2, 3].map((i) => { const on = n > i, x4 = i === 3; return <g key={i} transform={`translate(${-262 + i * 175} 10)`} opacity={on ? 1 : 0.25}><rect x={-78} y={-120} width={156} height={240} rx={26} fill={x4 ? "#8E9096" : A.hex} /><Tx y={6} s={100} cor={INK}>{String(i + 1)}</Tx><Tx y={78} s={42} cor={INK}>mês</Tx>{x4 && on ? <path d="M-66 -106 L66 106 M66 -106 L-66 106" stroke={DS.cor.alerta.hex} strokeWidth={26} /> : null}</g>; })}<path d="M174 -190 V190" stroke="#F4F4F2" strokeWidth={14} strokeDasharray="28 22" /></g>;
/** O rendimento cresce e é do inquilino: `p` 0–1. */
export const Rdt: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-330 170 H330" stroke="#8E9096" strokeWidth={14} />{[0, 1, 2, 3].map((i) => { const h = 90 + 64 * i * p; return <g key={i}><rect x={-310 + i * 112} y={170 - h} width={88} height={h} rx={14} fill="#F4F4F2" />{i ? <rect x={-310 + i * 112} y={170 - h} width={88} height={Math.max(1, h - 90)} rx={14} fill={A.hex} /> : null}</g>; })}<g transform="translate(228 -110)" opacity={0.25 + 0.75 * p}><rect x={-112} y={-74} width={224} height={148} rx={28} fill={A.hex} /><Tx y={-10} s={50} cor={INK}>é do</Tx><Tx y={46} s={41} cor={INK}>inquilino</Tx></g></g>;
/** Não é pagamento (`n` 0–2). */
export const Npg: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4}><rect x={-340} y={-190} width={680} height={170} rx={34} fill="#59606E" /><Tx y={-82} s={78} cor="#F4F4F2">pagamento</Tx>{n > 0 ? <path d="M-270 -108 H270" stroke={DS.cor.alerta.hex} strokeWidth={24} /> : null}</g><g opacity={n > 1 ? 1 : 0.35}><rect x={-340} y={20} width={680} height={170} rx={34} fill={n > 1 ? A.hex : "#59606E"} /><Tx y={130} s={78} cor={n > 1 ? INK : "#C9CDD4"}>dinheiro dele</Tx></g></g>;
/** Três combinações (`n` 0–3). */
export const Tcb: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["a conta", "o desconto", "o prazo"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-138 + i * 138})`} opacity={on ? 1 : 0.35}><rect x={-340} y={-58} width={680} height={116} rx={30} fill="#F4F4F2" /><circle cx={-272} r={38} fill={on ? A.hex : "#C9CDD4"} strokeWidth={9} /><Tx x={-272} y={20} s={52} cor={INK}>{String(i + 1)}</Tx><Tx x={40} y={24} s={70} cor={INK}>{x}</Tx></g>; })}</g>;
/** Conta separada da conta do dono: `p` 0–1. */
export const Csp: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["do dono", "#C9CDD4"], ["da caução", A.hex]] as [string, string][]).map(([a, k], i) => <g key={a} transform={`translate(${-180 + i * 360} 0)`} opacity={i ? 0.35 + 0.65 * p : 0.7}><rect x={-162} y={-150} width={324} height={300} rx={34} fill={k} /><rect x={-162} y={-90} width={324} height={48} fill={INK} strokeWidth={0} /><Tx y={30} s={50} cor={INK}>{a}</Tx><path d="M-110 88 H-20 M20 88 H110" strokeWidth={16} /></g>)}{p > 0.5 ? <Nta x={180} y={-150} s={0.9} cor="#F4F4F2" r={-6} /> : null}</g>;
/** O que pode descontar (`n` 0–3). */
export const Dsc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["aluguel atrasado", 1], ["porta quebrada", 1], ["marca de quadro", 0]] as [string, number][]).map(([x, sim], i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-138 + i * 138})`} opacity={on ? 1 : 0.35}><rect x={-340} y={-58} width={680} height={116} rx={30} fill="#F4F4F2" /><circle cx={-272} r={38} fill={on ? (sim ? A.hex : DS.cor.alerta.hex) : "#C9CDD4"} strokeWidth={9} />{on ? <path d={sim ? "M-290 2 L-276 16 L-252 -14" : "M-288 -16 L-256 16 M-256 -16 L-288 16"} fill="none" strokeWidth={12} /> : null}<Tx x={50} y={21} s={58} cor={INK}>{x}</Tx></g>; })}</g>;
/** O prazo da devolução: `p` 0–1. */
export const Prz: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-300 40 H300" stroke="#8E9096" strokeWidth={14} /><g transform="translate(-225 0)"><rect x={-115} y={-150} width={230} height={120} rx={26} fill="#F4F4F2" /><Tx y={-70} s={58} cor={INK}>chave</Tx><circle cy={40} r={36} fill="#F4F4F2" /></g><path d="M-186 40 H186" stroke={A.hex} strokeWidth={24} strokeDasharray={`${372 * p} 400`} /><g transform="translate(225 0)" opacity={0.35 + 0.65 * p}><rect x={-115} y={-150} width={230} height={120} rx={26} fill={A.hex} /><Tx y={-70} s={58} cor={INK}>sobra</Tx><circle cy={40} r={36} fill={A.hex} /></g><Tx y={152} s={74} cor="#F4F4F2">quantos dias?</Tx></g>;
/** Comprovante para os dois: `p` 0–1 separa. */
export const Cpv: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["dono", -1], ["inquilino", 1]] as [string, number][]).map(([a, d]) => <g key={a} transform={`translate(${d * (30 + 145 * p)} 0) rotate(${d * 3 * p})`}><path d="M-140 -190 H140 V170 L105 140 L70 170 L35 140 L0 170 L-35 140 L-70 170 L-105 140 L-140 170 Z" fill="#F4F4F2" /><path d="M-96 -120 H96 M-96 -72 H40" strokeWidth={13} stroke="#C9CDD4" /><circle cy={-6} r={38} fill={A.hex} strokeWidth={9} /><path d="M-18 -4 L-4 12 L20 -20" fill="none" strokeWidth={12} /><Tx y={104} s={48} cor={INK}>{a}</Tx></g>)}</g>;
/** Foto da entrada e da saída (`n` 0–2). */
export const Fts: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["entrada", "saída"].map((a, i) => { const on = n > i; return <g key={a} transform={`translate(${-178 + i * 356} 0) rotate(${i ? 3 : -3})`} opacity={on ? 1 : 0.35}><rect x={-160} y={-190} width={320} height={380} rx={18} fill="#F4F4F2" /><rect x={-130} y={-160} width={260} height={210} rx={8} fill={on ? "#C9CDD4" : "#59606E"} strokeWidth={9} /><path d="M-130 20 H130" strokeWidth={9} /><rect x={30} y={-110} width={66} height={130} fill="#8E9096" strokeWidth={9} /><rect x={-96} y={-120} width={84} height={66} fill={A.hex} strokeWidth={9} /><Tx y={140} s={62} cor={INK}>{a}</Tx></g>; })}</g>;
/** Uma proteção só por contrato (`n` 0–2). */
export const Ums: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["caução", "fiador"].map((a, i) => { const on = n > i; return <g key={a} transform={`translate(${-178 + i * 356} 0)`} opacity={on ? 1 : 0.35}><path d="M0 -190 L150 -140 V10 Q150 130 0 190 Q-150 130 -150 10 V-140 Z" fill={on ? (i ? "#8E9096" : A.hex) : "#59606E"} /><Tx y={10} s={66} cor={on ? INK : "#C9CDD4"}>{a}</Tx>{on && i ? <path d="M-110 -110 L110 110 M110 -110 L-110 110" stroke={DS.cor.alerta.hex} strokeWidth={28} /> : null}{on && !i ? <path d="M-44 74 L-12 106 L52 44" fill="none" strokeWidth={22} /> : null}</g>; })}</g>;
/** Guardado e ganho (`n` 0–2). */
export const Ggn: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["guardado", A.hex], ["ganho", "#F4F4F2"]] as [string, string][]).map(([a, k], i) => { const on = n > i; return <g key={a} transform={`translate(${-195 + i * 390} 0)`} opacity={on ? 1 : 0.35}><rect x={-150} y={-170} width={300} height={340} rx={34} fill={on ? k : "#59606E"} /><Nta x={0} y={-60} s={1.2} cor={i ? "#C9CDD4" : "#F4F4F2"} /><Tx y={96} s={i ? 62 : 47} cor={on ? INK : "#C9CDD4"}>{a}</Tx></g>; })}<g opacity={n > 1 ? 1 : 0}><path d="M-30 -22 H30 M-30 22 H30 M22 -56 L-22 56" stroke="#F4F4F2" strokeWidth={17} /></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_chave - 2.0;
  const t3 = c.t_cade - 1.0;
  const t4 = c.p_guardar - 0.75;
  const t5 = c.p_poupanca + 0.95;
  const t6 = c.p_render - 0.75;
  const t7 = c.v_pagamento - 1.1;
  const t8 = c.v_parado - 0.5;
  const t9 = c.a_conta - 2.7;
  const t10 = c.a_conta - 0.5;
  const t11 = c.a_descontado - 1.1;
  const t12 = c.a_volta - 1.9;
  const t13 = c.a_comprovante - 0.5;
  const t14 = c.a_fotografe - 0.3;
  const t15 = c.a_fiador - 3.0;
  const t16 = c.d_guardado - 0.75;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 o sofa", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_caucao, c.h_sofa], punch: [{ at: c.h_caucao, s: 1.0 }, { at: c.h_sofa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sfa p={prog(t, c.h_sofa - 0.75, 0.6, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={gesto(t, 8, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="A CAUÇÃO VIROU SOFÁ" cor="red" size={60} />,
      flash: c.h_sofa - 0.05,
    },
    {
      id: "2 a chave", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_chave], punch: [{ at: c.t_chave, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dvl n={(t > c.t_chave - 0.3 ? 1 : 0) + (t > c.t_chave + 0.75 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="DOIS ANOS DEPOIS" size={68} />,
    },
    {
      id: "3 cade", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_cade], punch: [{ at: c.t_cade, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={98}>Cadê o meu</Tx><Tx y={80} s={98}>dinheiro?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="ELE PERGUNTA" cor="red" size={78} />,
    },
    {
      id: "4 guardar", a: t4, b: t5, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.p_guardar, c.p_poupanca], punch: [{ at: c.p_guardar, s: 1.0 }, { at: c.p_poupanca, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 672)"><Cfr p={prog(t, c.p_guardar - 0.1, 1.5, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="A LEI MANDA GUARDAR" size={60} />,
    },
    {
      id: "5 no maximo tres", a: t5, b: t6, clima: "dados", vin: 0.8, push: 0.015, hits: [t5 + 0.7], punch: [{ at: t5 + 0.7, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mxt n={[0, 1, 2, 3].filter((i) => t > t5 + 0.15 + i * 0.3).length} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="NO MÁXIMO 3 ALUGUÉIS" size={58} />,
    },
    {
      id: "6 rende", a: t6, b: t7, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.p_render], punch: [{ at: c.p_render, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rdt p={prog(t, c.p_render - 0.4, 0.9, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="E O RENDIMENTO?" cor="green" size={70} />,
    },
    {
      id: "7 nao e pagamento", a: t7, b: t8, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_pagamento], punch: [{ at: c.v_pagamento, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Npg n={(t > c.v_pagamento - 0.1 ? 1 : 0) + (t > c.v_pagamento + 0.75 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="CAUÇÃO NÃO É ISTO" cor="red" size={66} />,
    },
    {
      id: "8 parado", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.v_parado], punch: [{ at: c.v_parado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 672)"><Cfr p={1} z={prog(t, c.v_parado - 0.2, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="ATÉ O CONTRATO ACABAR" cor="green" size={56} />,
    },
    {
      id: "9 tres combinacoes", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [t9 + 0.7], punch: [{ at: t9 + 0.7, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tcb n={[0, 1, 2].filter((i) => t > t9 + 0.5 + i * 0.35).length} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="NO PRIMEIRO DIA" size={74} />,
    },
    {
      id: "10 a conta", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_conta], punch: [{ at: c.a_conta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Csp p={prog(t, c.a_conta - 0.2, 0.35)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="1. EM QUAL CONTA?" cor="green" size={66} />,
    },
    {
      id: "11 desconto", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_descontado], punch: [{ at: c.a_descontado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dsc n={(t > c.a_descontado - 0.05 ? 1 : 0) + (t > c.a_descontado + 1.4 ? 1 : 0) + (t > c.a_descontado + 2.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="2. O QUE DESCONTA?" size={62} />,
    },
    {
      id: "12 prazo", a: t12, b: t13, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_volta], punch: [{ at: c.a_volta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prz p={prog(t, c.a_volta - 1.1, 1.1, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="3. QUANDO VOLTA?" cor="green" size={68} />,
    },
    {
      id: "13 comprovante", a: t13, b: t14, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_comprovante], punch: [{ at: c.a_comprovante, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cpv p={prog(t, c.a_comprovante - 0.1, 0.45, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="PARA OS DOIS" cor="green" size={82} />,
    },
    {
      id: "14 fotos", a: t14, b: t15, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_fotografe], punch: [{ at: c.a_fotografe, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fts n={(t > c.a_fotografe - 0.05 ? 1 : 0) + (t > c.a_fotografe + 1.0 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="FOTOGRAFE O IMÓVEL" size={62} />,
    },
    {
      id: "15 uma so", a: t15, b: t16, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_fiador], punch: [{ at: c.a_fiador, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ums n={(t > t15 + 0.6 ? 1 : 0) + (t > c.a_fiador - 0.1 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="UMA PROTEÇÃO SÓ" cor="red" size={68} />,
    },
    {
      id: "16 guardado nao e ganho", a: t16, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_guardado, c.d_ganho], punch: [{ at: c.d_guardado, s: 1.0 }, { at: c.d_ganho, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t16} x={540} y={664}><Ggn n={(t > c.d_guardado - 0.3 ? 1 : 0) + (t > c.d_ganho - 0.3 ? 1 : 0)} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="NÃO É A MESMA COISA" cor="green" size={60} />,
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
