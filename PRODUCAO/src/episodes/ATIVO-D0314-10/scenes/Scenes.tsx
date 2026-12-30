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
 * ATIVO-D0314-10 — "A assinatura que mudou" (grade 14/03/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Contrato recusado → foi ele mesmo → ficha antiga × rabisco novo → carimbo parado → ninguém falsificou → prazo correndo → três perguntas → ficha nova com documento → semelhança × autenticidade → papel já assinado não serve → dia com folga → os dois rabiscos.
 * Documentos ilustrativos. Fontes na Parte A do roteiro.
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
/** Rabisco de assinatura (~360 de largura, centro em 0): `k` 0 longo, 1 curto; `p` 0–1 desenha. */
const Ass: React.FC<{ x?: number; y?: number; s?: number; k: number; cor?: string; p?: number }> = ({ x = 0, y = 0, s = 1, k, cor = INK, p = 1 }) => <path transform={`translate(${x} ${y}) scale(${s})`} d={k ? "M-110 26 Q-70 -70 -40 10 T30 4 L120 -14" : "M-176 30 Q-150 -92 -118 -20 T-84 30 Q-60 -34 -36 4 T10 22 Q26 -86 52 -40 T70 30 Q96 -26 112 8 T176 -4 M-150 52 Q0 30 160 50"} fill="none" stroke={cor} strokeWidth={16} pathLength={1} strokeDasharray={`${p} 1`} />;
/** Contrato devolvido: `p` 0–1 carimba. */
export const Ctv: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-240} y={-205} width={480} height={400} rx={22} fill="#F4F4F2" /><Tx y={-126} s={66} cor={INK}>contrato</Tx><path d="M-180 -78 H180 M-180 -36 H180 M-180 6 H70" stroke="#C9CDD4" strokeWidth={14} /><Ass y={104} s={0.95} k={1} /><path d="M-170 158 H170" strokeWidth={10} />{p > 0.02 ? <g transform={`translate(40 -10) rotate(-9) scale(${1.5 - 0.5 * p})`} opacity={p}><rect x={-230} y={-66} width={460} height={132} rx={24} fill={DS.cor.alerta.hex} strokeWidth={12} /><Tx y={26} s={80} cor={INK}>não bate</Tx></g> : null}</g>;
/** Ficha antiga × rabisco novo (`n` 0–2; `ok` põe o carimbo nos dois). */
export const Fcx: React.FC<{ n: number; q?: number; ok?: number }> = ({ n, q = 1, ok = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["a ficha", "hoje"].map((a, i) => { const on = n > i; return <g key={a} transform={`translate(${-178 + i * 356} 0)`} opacity={on ? 1 : 0.35}><rect x={-164} y={-170} width={328} height={340} rx={24} fill={on ? (i ? "#F4F4F2" : "#C9CDD4") : "#59606E"} /><Tx y={-96} s={58} cor={on ? INK : "#C9CDD4"}>{a}</Tx><path d="M-120 -62 H120" strokeWidth={9} />{on ? <Ass y={34} s={i ? 1.0 : 0.74} k={i} cor={INK} p={i ? q : 1} /> : null}<path d="M-120 110 H120" strokeWidth={8} />{ok > 0.02 ? <g opacity={ok}><circle cx={108} cy={122} r={44} fill={A.hex} strokeWidth={10} /><path d="M86 124 L102 142 L132 104" fill="none" strokeWidth={14} /></g> : null}</g>; })}</g>;
/** Carimbo parado no ar: `x` 0–1 barra. */
export const Cbr: React.FC<{ x: number }> = ({ x }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-40 -40)"><path d="M-40 -150 Q0 -190 40 -150 L30 -40 H-30 Z" fill="#8E9096" /><rect x={-120} y={-40} width={240} height={70} rx={16} fill="#C9CDD4" /><rect x={-104} y={30} width={208} height={26} fill={INK} /></g><path d="M-240 180 H240" stroke="#F4F4F2" strokeWidth={18} />{x > 0.02 ? <g transform="translate(200 -90)" opacity={x}><circle r={84} fill={DS.cor.alerta.hex} /><path d="M-34 -34 L34 34 M34 -34 L-34 34" stroke="#F4F4F2" strokeWidth={24} /></g> : null}</g>;
/** Ficha antiga, mão de hoje (`n` 0–2). */
export const Mao: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["a ficha", "antiga"], ["a mão", "de hoje"]] as [string, string][]).map(([a, b], i) => { const on = n > i; return <g key={a} transform={`translate(0 ${-105 + i * 210})`} opacity={on ? 1 : 0.35}><rect x={-345} y={-90} width={690} height={180} rx={34} fill={on ? "#F4F4F2" : "#59606E"} /><Tx x={-170} y={24} s={70} cor={on ? INK : "#C9CDD4"}>{a}</Tx><rect x={22} y={-60} width={300} height={120} rx={26} fill={on ? (i ? A.hex : "#C9CDD4") : "#8E9096"} strokeWidth={10} /><Tx x={172} y={22} s={64} cor={INK}>{b}</Tx></g>; })}</g>;
/** Ampulheta do prazo: `p` 0–1 escorre. */
export const Amp: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-170 0)"><path d="M-110 -180 H110 V-150 Q110 -60 22 0 Q110 60 110 150 V180 H-110 V150 Q-110 60 -22 0 Q-110 -60 -110 -150 Z" fill="#F4F4F2" /><path d={`M${-92 + 60 * p} ${-130 + 80 * p} H${92 - 60 * p} Q50 -50 0 -8 Q-50 -50 ${-92 + 60 * p} ${-130 + 80 * p} Z`} fill={DS.cor.alerta.hex} strokeWidth={7} /><path d={`M-88 160 Q0 ${150 - 130 * p} 88 160 Z`} fill={DS.cor.alerta.hex} strokeWidth={7} /><path d="M-136 -186 H136 M-136 186 H136" strokeWidth={24} /></g><g transform="translate(180 0)"><rect x={-150} y={-120} width={300} height={240} rx={26} fill="#F4F4F2" /><rect x={-150} y={-120} width={300} height={70} rx={24} fill={DS.cor.alerta.hex} /><Tx y={10} s={62} cor={INK}>prazo</Tx><Tx y={84} s={62} cor={INK}>{p > 0.75 ? "hoje!" : "amanhã"}</Tx></g></g>;
/** Três perguntas (`n` 0–3). */
export const Trp: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["tem firma aberta?", "em qual cartório?", "ela mudou?"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-138 + i * 138})`} opacity={on ? 1 : 0.35}><rect x={-345} y={-58} width={690} height={116} rx={30} fill={on ? "#F4F4F2" : "#59606E"} /><circle cx={-282} r={38} fill={on ? A.hex : "#C9CDD4"} strokeWidth={9} /><Tx x={-282} y={17} s={48} cor={INK}>{String(i + 1)}</Tx><Tx x={46} y={20} s={57} cor={on ? INK : "#C9CDD4"}>{x}</Tx></g>; })}</g>;
/** Documento e ficha nova: `p` 0–1 assina de novo. */
export const Nvf: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-185 0)"><rect x={-155} y={-110} width={310} height={220} rx={22} fill="#C9CDD4" /><rect x={-128} y={-72} width={100} height={124} rx={10} fill="#F4F4F2" strokeWidth={8} /><circle cx={-78} cy={-26} r={26} fill={DS.apoio.pele[0]} strokeWidth={7} /><path d="M-118 48 Q-78 -4 -38 48 Z" fill="#6E7480" strokeWidth={7} /><path d="M0 -56 H120 M0 -14 H120 M0 28 H70" stroke="#8E9096" strokeWidth={13} /></g><path d="M-14 0 H34 m-18 -18 l18 18 l-18 18" fill="none" stroke="#F4F4F2" strokeWidth={14} /><g transform="translate(200 0)"><rect x={-145} y={-170} width={290} height={340} rx={24} fill={p > 0.6 ? A.hex : "#F4F4F2"} /><Tx y={-92} s={48} cor={INK}>ficha nova</Tx><Ass y={26} s={0.9} k={1} p={p} /><path d="M-110 92 H110" strokeWidth={9} /></g></g>;
/** Dois tipos de reconhecimento (`n` 0–2). */
export const Tps: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["semelhança", "o cartório compara"], ["autenticidade", "assina na frente"]] as [string, string][]).map(([a, b], i) => { const on = n > i; return <g key={a} transform={`translate(0 ${-105 + i * 210})`} opacity={on ? 1 : 0.35}><rect x={-345} y={-92} width={690} height={184} rx={34} fill={on ? (i ? A.hex : "#F4F4F2") : "#59606E"} /><Tx y={-12} s={74} cor={on ? INK : "#C9CDD4"}>{a}</Tx><Tx y={58} s={54} cor={on ? INK : "#C9CDD4"}>{b}</Tx></g>; })}</g>;
/** Papel já assinado não serve: `x` 0–1. */
export const Jas: React.FC<{ x: number }> = ({ x }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={1 - 0.35 * x}><rect x={-190} y={-190} width={380} height={380} rx={22} fill="#F4F4F2" /><path d="M-130 -126 H130 M-130 -78 H130 M-130 -30 H40" stroke="#C9CDD4" strokeWidth={14} /><Ass y={74} s={0.9} k={1} /><path d="M-130 134 H130" strokeWidth={10} /></g>{x > 0.02 ? <g opacity={x}><path d="M-230 -170 L230 170" stroke={DS.cor.alerta.hex} strokeWidth={34} /></g> : null}</g>;
/** Dia reservado com folga antes do prazo: `p` 0–1. */
export const Flg: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-330} y={-190} width={660} height={380} rx={28} fill="#F4F4F2" /><path d="M-330 -110 H330" strokeWidth={12} /><Tx y={-128} s={52} cor={INK}>antes do prazo</Tx>{Array.from({ length: 14 }, (_, i) => { const x = -282 + (i % 7) * 94, y = -20 + Math.floor(i / 7) * 124, d = i === 3, f = i === 12, m = i > 3 && i < 12; return <rect key={i} x={x - 40} y={y - 50} width={80} height={100} rx={14} fill={d && p > 0.1 ? A.hex : f ? DS.cor.alerta.hex : m && p > 0.6 ? A.hex : "#C9CDD4"} opacity={m && p > 0.6 ? 0.55 : 1} strokeWidth={8} />; })}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_bate + 0.6;
  const t3 = c.t_ficha - 1.6;
  const t4 = c.t_carimbo - 0.75;
  const t5 = c.p_falsificou - 0.7;
  const t6 = c.v_pior - 1.6;
  const t7 = c.a_firma - 3.0;
  const t8 = c.a_documento - 1.5;
  const t9 = c.a_semelhanca - 3.0;
  const t10 = c.a_adianta - 1.0;
  const t11 = c.a_folga - 2.3;
  const t12 = c.d_envelhece - 0.9;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 voltou", a: 0, b: t2, clima: "tensao", vin: 0.74, push: 0.015, hits: [c.h_cartorio, c.h_bate], punch: [{ at: c.h_cartorio, s: 1.0 }, { at: c.h_bate, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ctv p={prog(t, c.h_bate - 0.35, 0.25, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="O CONTRATO VOLTOU" cor="red" size={66} />,
      flash: c.h_bate,
    },
    {
      id: "2 foi ele", a: t2, b: t3, clima: "dilema", vin: 0.8, push: 0.015, hits: [t2 + 0.7], punch: [{ at: t2 + 0.7, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t2} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={98}>Mas fui eu</Tx><Tx y={80} s={98}>que assinei!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="FOI ELE MESMO" size={78} />,
    },
    {
      id: "3 a ficha", a: t3, b: t4, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_ficha, c.t_rabisco], punch: [{ at: c.t_ficha, s: 1.0 }, { at: c.t_rabisco, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fcx n={(t > c.t_ficha - 0.3 ? 1 : 0) + (t > c.t_rabisco - 0.9 ? 1 : 0)} q={prog(t, c.t_rabisco - 0.6, 0.6)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="O CARTÓRIO COMPARA" size={62} />,
    },
    {
      id: "4 carimbo", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_carimbo], punch: [{ at: c.t_carimbo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cbr x={prog(t, c.t_carimbo - 0.1, 0.25)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="O CARIMBO NÃO SAI" cor="red" size={66} />,
    },
    {
      id: "5 ninguem", a: t5, b: t6, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.p_falsificou, c.p_hoje], punch: [{ at: c.p_falsificou, s: 1.0 }, { at: c.p_hoje, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mao n={(t > c.p_falsificou + 0.7 ? 1 : 0) + (t > c.p_hoje - 0.7 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="NÃO É GOLPE" cor="green" size={84} />,
    },
    {
      id: "6 pior dia", a: t6, b: t7, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_pior, c.v_prazo], punch: [{ at: c.v_pior, s: 1.0 }, { at: c.v_prazo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Amp p={prog(t, t6 + 0.2, 4.4, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="NO PIOR DIA" cor="red" size={88} />,
    },
    {
      id: "7 tres perguntas", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_firma, c.a_qual, c.a_mudou], punch: [{ at: c.a_firma, s: 1.0 }, { at: c.a_qual, s: 1.0 }, { at: c.a_mudou, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Trp n={(t > c.a_firma - 0.15 ? 1 : 0) + (t > c.a_qual - 0.15 ? 1 : 0) + (t > c.a_mudou - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t7, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="ANTES DE MANDAR" cor="green" size={70} />,
    },
    {
      id: "8 ficha nova", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_documento], punch: [{ at: c.a_documento, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Nvf p={prog(t, c.a_documento + 0.3, 0.7)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="MUDOU? VOLTE LÁ" cor="green" size={70} />,
    },
    {
      id: "9 dois tipos", a: t9, b: t10, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_semelhanca, c.a_autenticidad], punch: [{ at: c.a_semelhanca, s: 1.0 }, { at: c.a_autenticidad, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tps n={(t > c.a_semelhanca - 0.15 ? 1 : 0) + (t > c.a_autenticidad - 0.15 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="QUAL VÃO PEDIR?" size={74} />,
    },
    {
      id: "10 ja assinado", a: t10, b: t11, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_adianta], punch: [{ at: c.a_adianta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Jas x={prog(t, c.a_adianta - 0.1, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="JÁ ASSINADO? NÃO SERVE" cor="red" size={52} />,
    },
    {
      id: "11 folga", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_folga], punch: [{ at: c.a_folga, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Flg p={prog(t, t11 + 0.5, 1.4)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="RESERVE UM DIA" cor="green" size={74} />,
    },
    {
      id: "12 envelhece", a: t12, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_envelhece, c.d_carimbo], punch: [{ at: c.d_envelhece, s: 1.0 }, { at: c.d_carimbo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fcx n={2} ok={prog(t, c.d_carimbo - 0.2, 0.25)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="CONFIRA ANTES" cor="green" size={76} />,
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
