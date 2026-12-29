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
 * ATIVO-D0304-10 — "A fechadura trocada" (grade 04/03/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Aluguel atrasado → foto do chaveiro → "a casa é minha" → retomada é na Justiça → quem processa vira processado → certo na dívida, errado na porta → segure o dono → ouça → por escrito → proteção do contrato → advogado → papel, nunca porta.
 * Caso inventado, valores ilustrativos. Regra: Lei 8.245, artigo 5º. Fontes na Parte A do roteiro.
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
const CLI = { ...VIS.lider, terno: "#6E7480", sombraTerno: "#59606E" };
/** Porta com fechadura (~200 × 400): `cor` da fechadura; `op` opacidade do miolo. */
const Pta: React.FC<{ cor?: string; folha?: string }> = ({ cor = "#C9CDD4", folha = "#8E9096" }) => <g><rect x={-112} y={-200} width={224} height={400} rx={10} fill="#59606E" /><rect x={-88} y={-176} width={176} height={376} rx={6} fill={folha} /><path d="M-56 -140 H56 V-30 H-56 Z M-56 60 H-4 V160 H-56 Z" fill="none" strokeWidth={9} /><rect x={22} y={4} width={54} height={96} rx={14} fill={cor} strokeWidth={10} /><circle cx={49} cy={36} r={11} fill={INK} strokeWidth={0} /><path d="M49 40 V70" strokeWidth={9} /></g>;
/** Boleto do aluguel com carimbo: `p` 0–1. */
export const Bol: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-250} y={-190} width={500} height={380} rx={20} fill="#F4F4F2" /><Tx y={-104} s={70} cor={INK}>aluguel</Tx><path d="M-190 -58 H190 M-190 -14 H60" strokeWidth={11} stroke="#C9CDD4" />{Array.from({ length: 17 }, (_, i) => <path key={i} d={`M${-184 + i * 23} 90 V150`} strokeWidth={i % 3 ? 8 : 14} />)}{p > 0.02 ? <g transform={`translate(0 26) rotate(-8) scale(${1.5 - 0.5 * p})`} opacity={p}><rect x={-270} y={-72} width={540} height={144} rx={24} fill={DS.cor.alerta.hex} /><Tx y={28} s={86} cor={INK}>atrasado</Tx></g> : null}</g>;
/** Celular com a foto do chaveiro na porta: `p` 0–1 aproxima da fechadura. */
export const Cft: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-215} width={600} height={430} rx={48} fill="#262C38" /><rect x={-262} y={-184} width={524} height={368} rx={24} fill="#C9CDD4" strokeWidth={9} /><g transform={`translate(${70 - 40 * p} ${20 - 30 * p}) scale(${0.78 + 0.1 * p})`}><Pta cor={DS.cor.alerta.hex} /></g><g transform={`translate(${-150 + 30 * p} 30) rotate(${10 * Math.sin(p * 9)})`}><rect x={-70} y={-24} width={130} height={48} rx={18} fill={A.hex} /><path d="M60 0 H158" strokeWidth={30} /><path d="M60 0 H158" strokeWidth={13} stroke="#F4F4F2" /></g></g>;
/** Casa com a etiqueta do dono e a chave nova: `p` 0–1 chave. */
export const Mnh: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-130 40)"><path d="M-170 -60 V160 H170 V-60" fill="#C9CDD4" /><path d="M-215 -50 L0 -215 L215 -50 Z" fill="#59606E" /><rect x={-40} y={40} width={80} height={120} fill="#8E9096" strokeWidth={10} /><g transform="translate(0 -30) rotate(-5)"><rect x={-155} y={-54} width={310} height={108} rx={20} fill="#F4F4F2" /><Tx y={24} s={70} cor={INK}>é minha</Tx></g></g><g transform={`translate(${255} ${-10 + 30 * (1 - p)}) scale(${0.6 + 0.6 * p})`} opacity={0.25 + 0.75 * p}><circle cy={-76} r={62} fill="none" strokeWidth={48} /><circle cy={-76} r={62} fill="none" strokeWidth={24} stroke={A.hex} /><path d="M0 -10 V150 M0 88 H50 M0 140 H60" strokeWidth={48} /><path d="M0 -10 V150 M0 88 H50 M0 140 H60" strokeWidth={24} stroke={A.hex} /></g></g>;
/** Porta riscada e a Justiça: `n` 1 não pode · 2 despejo na Justiça. */
export const Jst: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-215 0) scale(0.92)" opacity={n > 1 ? 0.6 : 1}><Pta />{n > 0 ? <><path d="M-150 -160 L150 160" strokeWidth={46} /><path d="M-150 -160 L150 160" strokeWidth={24} stroke={DS.cor.alerta.hex} /></> : null}</g><g transform="translate(140 0)" opacity={n > 1 ? 1 : 0.35}><path d="M-200 -90 L0 -195 L200 -90 Z" fill={n > 1 ? A.hex : "#59606E"} />{[-140, -47, 47, 140].map((x) => <rect key={x} x={x - 25} y={-76} width={50} height={150} fill="#F4F4F2" strokeWidth={10} />)}<rect x={-200} y={76} width={400} height={112} rx={14} fill={n > 1 ? A.hex : "#59606E"} /><Tx y={154} s={70} cor={n > 1 ? INK : "#C9CDD4"}>despejo</Tx></g></g>;
/** Quem processa quem: `p` 0–1 a seta vira contra o dono. */
export const Qpr: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["dono", -215], ["inquilino", 215]] as [string, number][]).map(([x, px], i) => { const mal = i === 0 ? p > 0.5 : p <= 0.5; return <g key={x} transform={`translate(${px} -20)`}><circle r={112} fill={mal ? DS.cor.alerta.hex : "#F4F4F2"} /><circle cx={-38} cy={-22} r={11} fill={INK} strokeWidth={0} /><circle cx={38} cy={-22} r={11} fill={INK} strokeWidth={0} /><path d={mal ? "M-44 52 Q0 16 44 52" : "M-44 32 Q0 62 44 32"} fill="none" /><Tx y={186} s={62} cor="#F4F4F2">{x}</Tx></g>; })}<g transform={`translate(0 -20) rotate(${180 * p})`}><path d="M-66 0 H60 M26 -36 L64 0 L26 36" fill="none" strokeWidth={38} /><path d="M-66 0 H60 M26 -36 L64 0 L26 36" fill="none" strokeWidth={18} stroke={DS.cor.alerta.hex} /></g></g>;
/** Papel de um lado, porta do outro: `n` 0–2; `fim` acende o papel e apaga a porta. */
export const Pxp: React.FC<{ n: number; fim?: boolean }> = ({ n, fim = false }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-180 -24)" opacity={n > 0 ? 1 : 0.4}><path d="M-140 -178 H90 L140 -128 V150 H-140 Z" fill={fim ? A.hex : "#F4F4F2"} /><Tx y={-62} s={62} cor={INK}>{fim ? "acordo" : "dívida"}</Tx><path d="M-92 -20 H92 M-92 24 H40" strokeWidth={10} stroke={fim ? INK : "#C9CDD4"} /><path d="M-46 92 L-12 124 L54 56" fill="none" strokeWidth={24} /><Tx y={228} s={62} cor="#F4F4F2">{fim ? "papel" : "tem razão"}</Tx></g><g transform="translate(184 -24)" opacity={n > 1 ? 1 : 0.4}><g transform="translate(0 -14) scale(0.82)"><Pta cor={DS.cor.alerta.hex} folha="#59606E" /></g>{n > 1 ? <><path d="M-110 -140 L110 116" strokeWidth={42} /><path d="M-110 -140 L110 116" strokeWidth={21} stroke={DS.cor.alerta.hex} /></> : null}<Tx y={228} s={62} cor="#F4F4F2">{fim ? "porta" : "perdeu"}</Tx></g></g>;
/** Acordo escrito: valor, data e assinatura (`n` 0–3). */
export const Acd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-290 -200 H230 L290 -140 V200 H-290 Z" fill="#F4F4F2" />{([["valor", "R$ 1.800"], ["data", "dia 10"]] as [string, string][]).map(([x, y], i) => <g key={x} transform={`translate(0 ${-104 + i * 116})`} opacity={n > i ? 1 : 0.3}><rect x={-240} y={-50} width={480} height={96} rx={18} fill={n > i ? A.hex : "#C9CDD4"} strokeWidth={10} /><Tx x={-140} y={18} s={50} cor={INK}>{x}</Tx><Tx x={86} y={20} s={60} cor={INK}>{y}</Tx></g>)}<g opacity={n > 2 ? 1 : 0.25}><path d="M-170 130 C-130 70 -110 170 -70 124 C-40 84 -10 164 26 124 C60 92 90 150 150 112" fill="none" strokeWidth={14} /><path d="M-210 162 H210" strokeWidth={9} stroke="#C9CDD4" /></g></g>;
/** As três proteções do contrato (`n` 0–3). */
export const Ptc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["fiador", "seguro", "caução"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-138 + i * 138})`}><rect x={-300} y={-60} width={600} height={120} rx={28} fill={on ? A.hex : "#59606E"} /><rect x={-262} y={-32} width={64} height={64} rx={14} fill="#F4F4F2" strokeWidth={10} />{on ? <path d="M-248 0 L-234 16 L-208 -18" fill="none" strokeWidth={13} /> : null}<Tx x={40} y={24} s={68} cor={on ? INK : "#C9CDD4"}>{x}</Tx></g>; })}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_foto - 1.3;
  const t3 = c.t_dele - 1.3;
  const t4 = c.p_atraso - 1.7;
  const t5 = c.p_processado - 1.9;
  const t6 = c.v_divida - 1.0;
  const t7 = c.a_telefone - 1.2;
  const t8 = c.a_aconteceu - 1.5;
  const t9 = c.a_escrito - 0.85;
  const t10 = c.a_contrato - 0.5;
  const t11 = c.a_advogado - 2.1;
  const t12 = c.d_papel - 0.9;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 aluguel atrasado", a: 0, b: t2, clima: "tensao", vin: 0.74, push: 0.015, hits: [c.h_inquilino], punch: [{ at: c.h_inquilino, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Bol p={prog(t, 0.45, 0.25, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="O INQUILINO ATRASOU" cor="red" size={56} />,
      flash: c.h_inquilino - 0.05,
    },
    {
      id: "2 a foto do chaveiro", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.h_foto, c.h_porta], punch: [{ at: c.h_foto, s: 1.0 }, { at: c.h_porta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cft p={prog(t, c.h_porta - 0.9, 1.2, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="O DONO MANDOU" cor="red" size={70} />,
    },
    {
      id: "3 a casa e dele", a: t3, b: t4, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_dele, c.t_fechadura], punch: [{ at: c.t_dele, s: 1.0 }, { at: c.t_fechadura, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mnh p={prog(t, c.t_fechadura - 0.5, 0.4, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={gesto(t, 3, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="ELE ACHA QUE PODE" size={60} />,
    },
    {
      id: "4 so na justica", a: t4, b: t5, clima: "dados", vin: 0.8, push: 0.015, hits: [c.p_atraso, c.p_despejo], punch: [{ at: c.p_atraso, s: 1.0 }, { at: c.p_despejo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Jst n={(t > c.p_atraso - 1.2 ? 1 : 0) + (t > c.p_despejo - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="SÓ QUE NÃO PODE" cor="red" size={66} />,
    },
    {
      id: "5 a seta vira", a: t5, b: t6, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_processado], punch: [{ at: c.p_processado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 652)"><Qpr p={prog(t, c.p_processado - 0.6, 0.5, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="QUEM PROCESSA QUEM?" cor="red" size={56} />,
    },
    {
      id: "6 razao na divida", a: t6, b: t7, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.v_divida, c.v_porta], punch: [{ at: c.v_divida, s: 1.0 }, { at: c.v_porta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 640)"><Pxp n={(t > c.v_divida - 0.4 ? 1 : 0) + (t > c.v_porta - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="UMA CERTA, UMA ERRADA" size={52} />,
    },
    {
      id: "7 segure no telefone", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_telefone, c.a_cobranca], punch: [{ at: c.a_telefone, s: 1.05 }, { at: c.a_cobranca, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t7} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={76}>não mexa na porta.</Tx><Tx y={80} s={76}>eu cobro hoje</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="LIGUE PARA O DONO" cor="green" size={60} />,
    },
    {
      id: "8 ouca o inquilino", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_aconteceu, c.a_dia], punch: [{ at: c.a_aconteceu, s: 1.05 }, { at: c.a_dia, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={78}>o que aconteceu?</Tx><Tx y={80} s={78}>que dia consegue?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="OUÇA O INQUILINO" size={64} />,
    },
    {
      id: "9 por escrito", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_escrito], punch: [{ at: c.a_escrito, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Acd n={Math.floor(3 * prog(t, c.a_escrito - 0.4, 1.4, ease.linear) + 0.02)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="PONHA NO PAPEL" cor="green" size={68} />,
    },
    {
      id: "10 veja a protecao", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_contrato, c.a_fiador, c.a_seguro, c.a_caucao], punch: [{ at: c.a_contrato, s: 1.0 }, { at: c.a_fiador, s: 1.0 }, { at: c.a_seguro, s: 1.0 }, { at: c.a_caucao, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 660)"><Ptc n={(t > c.a_fiador - 0.35 ? 1 : 0) + (t > c.a_seguro - 0.3 ? 1 : 0) + (t > c.a_caucao - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="ABRA O CONTRATO" size={66} />,
    },
    {
      id: "11 advogado cedo", a: t11, b: t12, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_advogado], punch: [{ at: c.a_advogado, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={560}><g transform="scale(0.98)"><Cartao k="NÃO CAIU?" on={false} s={104} /></g></Pop><Pop t={t} at={c.a_advogado - 0.35} x={540} y={785}><g transform="scale(0.94)"><Cartao k="ADVOGADO JÁ" on={true} s={84} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="PASSOU DO DIA 10" size={64} />,
    },
    {
      id: "12 papel nunca porta", a: t12, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_papel, c.d_porta], punch: [{ at: c.d_papel, s: 1.0 }, { at: c.d_porta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 640)"><Pxp fim n={(t > c.d_papel - 0.35 ? 1 : 0) + (t > c.d_porta - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="COBRE NO PAPEL" cor="green" size={68} />,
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
