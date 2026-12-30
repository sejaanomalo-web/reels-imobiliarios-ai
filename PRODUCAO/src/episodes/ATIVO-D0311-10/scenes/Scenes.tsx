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
 * ATIVO-D0311-10 — "A matrícula estava limpa" (grade 11/03/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Papel limpo, dono com processos → tudo em ordem → busca pelo nome → quatro processos → dívida maior que a casa → credor alcança a casa vendida → matrícula fala da casa, certidões falam do dono → quatro certidões → duas cidades → nem todo processo trava → advogado antes do sinal → avise cedo → quem vende.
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
const Lar: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number }> = ({ x, y, s, cor = "#F4F4F2", o = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d="M-120 -10 L0 -120 L120 -10 V120 H-120 Z" fill={cor} /><rect x={-28} y={36} width={56} height={84} fill="#59606E" strokeWidth={8} /><rect x={-88} y={16} width={44} height={44} rx={6} fill="#59606E" strokeWidth={8} /><rect x={44} y={16} width={44} height={44} rx={6} fill="#59606E" strokeWidth={8} /></g>;
/** Papel limpo de um lado, nome do dono com pastas atrás: `p` 0–1 mostra as pastas. */
export const Mlp: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-180 0)"><path d="M-155 -195 H100 L155 -140 V195 H-155 Z" fill="#F4F4F2" /><Tx x={-14} y={-104} s={52} cor={INK}>matrícula</Tx><path d="M-110 -56 H110 M-110 -14 H110" strokeWidth={12} stroke="#C9CDD4" /><rect x={-128} y={44} width={256} height={104} rx={22} fill={A.hex} strokeWidth={9} /><Tx y={118} s={68} cor={INK}>limpa</Tx></g><g transform="translate(185 0)">{[3, 2, 1, 0].map((k) => <path key={k} d="M-120 -120 H-40 L-16 -90 H130 V130 H-120 Z" fill={DS.cor.alerta.hex} transform={`translate(${(k - 1) * 22 * p} ${(-k * 26 + 20) * p}) rotate(${(k - 1) * 5 * p})`} opacity={0.3 + 0.7 * p} strokeWidth={10} />)}<rect x={-135} y={-20} width={270} height={215} rx={28} fill="#F4F4F2" /><Tx y={66} s={52} cor={INK}>nome</Tx><Tx y={136} s={52} cor={INK}>do dono</Tx></g></g>;
/** Três itens em ordem (`n` 0–3). */
export const Ord: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["casa boa", "preço bom", "papel em ordem"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-138 + i * 138})`} opacity={on ? 1 : 0.35}><rect x={-340} y={-58} width={680} height={116} rx={30} fill="#F4F4F2" /><circle cx={-272} r={38} fill={on ? A.hex : "#C9CDD4"} strokeWidth={9} />{on ? <path d="M-290 2 L-276 16 L-252 -14" fill="none" strokeWidth={12} /> : null}<Tx x={50} y={22} s={64} cor={INK}>{x}</Tx></g>; })}</g>;
/** Busca pelo nome do vendedor abrindo processos (`n` 0–4). */
export const Bsc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-340} y={-210} width={680} height={110} rx={55} fill="#F4F4F2" /><circle cx={-276} cy={-158} r={24} fill="none" strokeWidth={13} /><path d="M-258 -140 L-238 -120" strokeWidth={14} /><Tx x={46} y={-136} s={54} cor={INK}>nome do vendedor</Tx>{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${i % 2 ? 176 : -176} ${-14 + Math.floor(i / 2) * 142})`} opacity={n > i ? 1 : 0.25}><rect x={-164} y={-60} width={328} height={120} rx={24} fill={n > i ? DS.cor.alerta.hex : "#59606E"} /><Tx y={19} s={54} cor={n > i ? INK : "#C9CDD4"}>{`processo ${i + 1}`}</Tx></g>)}</g>;
/** A dívida passa do tamanho da casa: `p` 0–1. */
export const Dmc: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-330 190 H330" stroke="#8E9096" strokeWidth={13} /><Lar x={-180} y={58} s={1.08} /><g transform="translate(180 0)"><rect x={-130} y={184 - 390 * p} width={260} height={390 * p} rx={18} fill={DS.cor.alerta.hex} />{p > 0.6 ? <Tx y={20} s={70} cor={INK}>dívida</Tx> : null}</g></g>;
/** O credor alcança a casa já vendida: `p` 0–1. */
export const Alc: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-225 0)"><rect x={-120} y={-100} width={240} height={200} rx={30} fill={DS.cor.alerta.hex} /><Tx y={22} s={62} cor={INK}>credor</Tx></g><Lar x={215} y={40} s={1.12} /><g transform="translate(215 -145)"><rect x={-130} y={-46} width={260} height={92} rx={22} fill="#C9CDD4" strokeWidth={9} /><Tx y={18} s={44} cor={INK}>já vendida</Tx></g><path d={`M-96 40 H${-96 + 190 * p}`} stroke={DS.cor.alerta.hex} strokeWidth={26} />{p > 0.2 ? <path d={`M${-126 + 190 * p} 6 L${-90 + 190 * p} 40 L${-126 + 190 * p} 74`} fill="none" stroke={DS.cor.alerta.hex} strokeWidth={26} /> : null}</g>;
/** Cada papel fala de um lado (`n` 0–2). */
export const Dls: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["matrícula", "fala da casa", "penhora?", "bloqueio?"], ["certidões", "falam do dono", "", ""]] as string[][]).map(([a, b, d, e], i) => { const on = n > i; return <g key={a} transform={`translate(${-178 + i * 356} 0)`} opacity={on ? 1 : 0.35}><rect x={-164} y={-200} width={328} height={400} rx={30} fill="#F4F4F2" /><rect x={-140} y={-176} width={280} height={96} rx={20} fill={on ? A.hex : "#C9CDD4"} strokeWidth={9} /><Tx y={-110} s={52} cor={INK}>{a}</Tx><Tx y={-22} s={44} cor={INK}>{b}</Tx>{i ? <g transform="translate(0 96)"><circle cy={-34} r={36} fill="#C9CDD4" strokeWidth={9} /><path d="M-66 74 Q-60 16 0 16 Q60 16 66 74 Z" fill="#C9CDD4" strokeWidth={9} /></g> : <><Tx y={66} s={56} cor={INK}>{d}</Tx><Tx y={142} s={56} cor={INK}>{e}</Tx></>}</g>; })}</g>;
/** Quatro certidões do vendedor (`n` 0–4). */
export const Ctd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["comum", "federal", "Trabalho", "protesto"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(${i % 2 ? 176 : -176} ${i < 2 ? -104 : 104})`} opacity={on ? 1 : 0.3}><path d="M-162 -92 H122 L162 -52 V92 H-162 Z" fill={on ? "#F4F4F2" : "#59606E"} /><circle cx={-112} cy={-40} r={26} fill={on ? A.hex : "#8E9096"} strokeWidth={8} /><Tx y={54} s={62} cor={on ? INK : "#C9CDD4"}>{x}</Tx></g>; })}</g>;
/** Duas cidades (`n` 0–2). */
export const Cdd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-190 60 Q0 -60 190 60" fill="none" stroke="#8E9096" strokeWidth={13} strokeDasharray="26 22" />{([["cidade dele", 0], ["do imóvel", 1]] as [string, number][]).map(([x, i]) => { const on = n > i; return <g key={x} transform={`translate(${-180 + i * 360} 0)`} opacity={on ? 1 : 0.35}><path d="M0 74 C-100 -30 -92 -170 0 -170 C92 -170 100 -30 0 74 Z" fill={on ? A.hex : "#59606E"} /><circle cy={-82} r={34} fill="#F4F4F2" strokeWidth={9} /><rect x={-158} y={96} width={316} height={96} rx={24} fill="#F4F4F2" /><Tx y={162} s={52} cor={INK}>{x}</Tx></g>; })}</g>;
/** Nem todo processo trava (`n` 0–2). */
export const Nem: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-230} y={-200} width={460} height={110} rx={26} fill="#C9CDD4" /><Tx y={-126} s={60} cor={INK}>processo</Tx><path d="M0 -90 V-50 M-178 6 V-50 H178 V6" fill="none" stroke="#F4F4F2" strokeWidth={14} />{([["trava", DS.cor.alerta.hex], ["não trava", A.hex]] as [string, string][]).map(([x, k], i) => { const on = n > i; return <g key={x} transform={`translate(${-178 + i * 356} 100)`} opacity={on ? 1 : 0.35}><rect x={-162} y={-90} width={324} height={180} rx={32} fill={on ? k : "#59606E"} /><Tx y={22} s={62} cor={on ? INK : "#C9CDD4"}>{x}</Tx></g>; })}</g>;
/** Advogado antes do sinal: `p` 0–1. */
export const Adv: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-320 20 H320" stroke="#8E9096" strokeWidth={14} /><g transform="translate(-180 0)" opacity={0.35 + 0.65 * p}><rect x={-160} y={-150} width={320} height={110} rx={26} fill={A.hex} /><Tx y={-76} s={62} cor={INK}>advogado</Tx><circle cy={20} r={34} fill={A.hex} /><path d="M-90 80 H50 L90 118 V200 H-90 Z" fill="#F4F4F2" strokeWidth={10} /><path d="M-54 122 H40 M-54 160 H54" strokeWidth={11} stroke="#C9CDD4" /></g><g transform="translate(190 0)" opacity={0.7}><rect x={-140} y={-150} width={280} height={110} rx={26} fill="#F4F4F2" /><Tx y={-76} s={62} cor={INK}>sinal</Tx><circle cy={20} r={34} fill="#F4F4F2" /><rect x={-96} y={86} width={192} height={108} rx={16} fill="#C9CDD4" strokeWidth={10} /><circle cy={140} r={30} fill="#F4F4F2" strokeWidth={9} /></g></g>;
/** Tempo para resolver: `p` 0–1. */
export const Cdo: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["no começo", 1, A.hex], ["na véspera", 0.24, DS.cor.alerta.hex]] as [string, number, string][]).map(([x, w, k], i) => <g key={x} transform={`translate(0 ${-108 + i * 206})`}><Tx x={-160} y={-36} s={56} cor="#F4F4F2">{x}</Tx><rect x={-340} y={-8} width={680} height={90} rx={26} fill="#59606E" /><rect x={-340} y={-8} width={Math.max(60, 680 * w * p)} height={90} rx={26} fill={k} />{i ? null : <Tx x={0} y={56} s={52} cor={INK}>tempo de resolver</Tx>}</g>)}</g>;
/** Casa limpa e quem vende (`n` 0–2). */
export const Lmv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["a casa", "limpa"], ["quem vende", "confira"]] as [string, string][]).map(([a, b], i) => { const on = n > i; return <g key={a} transform={`translate(${-178 + i * 356} 0)`} opacity={on ? 1 : 0.35}><rect x={-162} y={-200} width={324} height={400} rx={34} fill={on && i ? A.hex : "#F4F4F2"} /><Tx y={-128} s={48} cor={INK}>{a}</Tx>{i ? <g transform="translate(0 14)"><circle cy={-52} r={42} fill="#F4F4F2" strokeWidth={10} /><path d="M-78 76 Q-70 8 0 8 Q70 8 78 76 Z" fill="#F4F4F2" strokeWidth={10} /></g> : <Lar x={0} y={10} s={0.72} cor="#C9CDD4" />}<Tx y={160} s={64} cor={INK}>{b}</Tx></g>; })}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_preco - 0.75;
  const t3 = c.p_justica - 2.6;
  const t4 = c.p_divida - 1.1;
  const t5 = c.v_credor - 0.5;
  const t6 = c.a_penhora - 2.7;
  const t7 = c.a_certidoes - 0.5;
  const t8 = c.a_cidade - 0.5;
  const t9 = c.a_calma - 1.3;
  const t10 = c.a_advogado - 0.7;
  const t11 = c.a_cedo - 1.6;
  const t12 = c.d_limpa - 1.05;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 papel limpo dono nao", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_matricula + 0.35, c.h_dono], punch: [{ at: c.h_matricula + 0.35, s: 1.0 }, { at: c.h_dono, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mlp p={prog(t, c.h_dono - 1.6, 0.4)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} braco={gesto(t, 8, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="O PAPEL OU O DONO?" cor="red" size={62} />,
      flash: c.h_dono - 0.05,
    },
    {
      id: "2 tudo em ordem", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_preco, c.t_assinar], punch: [{ at: c.t_preco, s: 1.0 }, { at: c.t_assinar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ord n={(t > t2 + 0.15 ? 1 : 0) + (t > c.t_preco - 0.2 ? 1 : 0) + (t > c.t_preco + 0.7 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="JÁ IA ASSINAR" size={78} />,
    },
    {
      id: "3 a busca", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_justica, c.p_quatro], punch: [{ at: c.p_justica, s: 1.0 }, { at: c.p_quatro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Bsc n={[0, 1, 2, 3].filter((i) => t > c.p_quatro - 0.5 + i * 0.22).length} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="NO SITE DA JUSTIÇA" size={62} />,
    },
    {
      id: "4 maior que a casa", a: t4, b: t5, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_divida], punch: [{ at: c.p_divida, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dmc p={prog(t, c.p_divida - 0.5, 0.7, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="MAIOR QUE A CASA" cor="red" size={68} />,
    },
    {
      id: "5 o credor alcanca", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_credor], punch: [{ at: c.v_credor, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Alc p={prog(t, c.v_credor + 0.5, 0.8, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="MESMO DEPOIS DA VENDA" cor="red" size={54} />,
    },
    {
      id: "6 dois lados", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_penhora], punch: [{ at: c.a_penhora, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dls n={(t > t6 + 0.5 ? 1 : 0) + (t > c.a_certidoes - 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="OLHE DOIS LADOS" size={72} />,
    },
    {
      id: "7 quatro certidoes", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_certidoes, c.a_trabalho, c.a_protesto], punch: [{ at: c.a_certidoes, s: 1.0 }, { at: c.a_trabalho, s: 1.0 }, { at: c.a_protesto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ctd n={(t > c.a_trabalho - 1.5 ? 1 : 0) + (t > c.a_trabalho - 0.7 ? 1 : 0) + (t > c.a_trabalho - 0.15 ? 1 : 0) + (t > c.a_protesto - 0.15 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="CERTIDÕES DO DONO" cor="green" size={64} />,
    },
    {
      id: "8 duas cidades", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_cidade], punch: [{ at: c.a_cidade, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cdd n={(t > c.a_cidade - 0.2 ? 1 : 0) + (t > c.a_cidade + 1.0 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="NAS DUAS CIDADES" size={70} />,
    },
    {
      id: "9 nem todo trava", a: t9, b: t10, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.a_calma], punch: [{ at: c.a_calma, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Nem n={(t > c.a_calma + 0.5 ? 1 : 0) + (t > c.a_calma + 1.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="CALMA" size={110} />,
    },
    {
      id: "10 advogado antes", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_advogado], punch: [{ at: c.a_advogado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Adv p={prog(t, c.a_advogado - 0.3, 0.35)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="ANTES DO SINAL" cor="green" size={74} />,
    },
    {
      id: "11 cedo", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_cedo], punch: [{ at: c.a_cedo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cdo p={prog(t, c.a_cedo - 0.8, 0.9, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="AVISE O DONO CEDO" cor="green" size={64} />,
    },
    {
      id: "12 quem vende", a: t12, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_limpa, c.d_vende], punch: [{ at: c.d_limpa, s: 1.0 }, { at: c.d_vende, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={664}><Lmv n={(t > t12 + 0.2 ? 1 : 0) + (t > c.d_vende - 0.7 ? 1 : 0)} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="CONFIRA OS DOIS" size={72} />,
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
