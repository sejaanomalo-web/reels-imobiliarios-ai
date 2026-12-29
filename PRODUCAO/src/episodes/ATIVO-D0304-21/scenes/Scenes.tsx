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
 * ATIVO-D0304-21 — "Proposta tem hora para acabar" (grade 04/03/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Aceite com doze dias de atraso → comprador já assinou outro → dono com raiva, comprador com medo → validade em branco → ingresso e passagem têm data → linha com dia e hora → prazo que serve aos dois → aviso ao dono → véspera → mantém, muda ou encerra → sem data, esquecida.
 * Datas ilustrativas. Fontes na Parte A do roteiro.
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
/** Proposta (~320 × 410): `teia` 0–1; `rod` texto da validade; `cor` da faixa da validade. */
const Ppt: React.FC<{ teia?: number; rod?: string; cor?: string; s?: number }> = ({ teia = 0, rod = "", cor = "#C9CDD4", s = 46 }) => <g><path d="M-165 -205 H115 L165 -155 V205 H-165 Z" fill="#F4F4F2" /><Tx y={-104} s={60} cor={INK}>proposta</Tx><path d="M-115 -62 H115 M-115 -22 H115 M-115 18 H30" strokeWidth={9} stroke="#C9CDD4" /><rect x={-142} y={62} width={284} height={104} rx={18} fill={cor} strokeWidth={10} /><Tx y={130} s={s} cor={INK}>{rod}</Tx>{teia > 0.02 ? <g opacity={teia} fill="none" strokeWidth={6} stroke="#59606E"><path d="M-165 -205 L20 -60 M-165 -205 L-60 40 M-165 -205 L70 -150 M-165 -205 L-140 60" /><path d="M-60 -181 Q-74 -140 -93 -148 Q-104 -108 -130 -122 Q-134 -96 -157 -110" /><path d="M10 -164 Q-14 -106 -45 -111 Q-66 -50 -100 -56 Q-114 -18 -150 -40" /></g> : null}</g>;
export const Dds: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-150 0)"><Ppt teia={0.3 + 0.7 * p} rod="…" /></g><g transform={`translate(196 0) scale(${0.7 + 0.3 * p})`} opacity={0.35 + 0.65 * p}><rect x={-130} y={-150} width={260} height={290} rx={26} fill="#F4F4F2" /><path d="M-130 -76 V-122 Q-130 -150 -102 -150 H102 Q130 -150 130 -122 V-76 Z" fill={DS.cor.alerta.hex} /><path d="M-66 -178 V-120 M66 -178 V-120" strokeWidth={20} /><Tx y={42} s={118} cor={INK}>{String(Math.max(1, Math.round(12 * p)))}</Tx><Tx y={108} s={56} cor={INK}>dias</Tx></g></g>;
/** Outro imóvel assinado: `p` 0–1 assinatura. */
export const Otr: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-170 20)"><path d="M-140 -40 V160 H140 V-40" fill="#C9CDD4" /><path d="M-180 -30 L0 -180 L180 -30 Z" fill={p > 0.6 ? A.hex : "#59606E"} /><rect x={-36} y={44} width={72} height={116} fill="#8E9096" strokeWidth={10} /></g><g transform="translate(180 0)"><path d="M-140 -190 H90 L140 -140 V190 H-140 Z" fill="#F4F4F2" /><Tx y={-92} s={54} cor={INK}>contrato</Tx><path d="M-92 -50 H92 M-92 -10 H92" strokeWidth={9} stroke="#C9CDD4" /><path d="M-90 100 C-60 40 -44 130 -14 88 C10 54 34 124 88 76" fill="none" strokeWidth={15} strokeDasharray={330} strokeDashoffset={330 * (1 - p)} /><path d="M-100 136 H100" strokeWidth={9} stroke="#C9CDD4" /></g></g>;
/** Dono com raiva e comprador com medo (`n` 0–2). */
export const Rmd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["raiva", "dono"], ["medo", "comprador"]] as [string, string][]).map(([x, y], i) => { const on = n > i; return <g key={x} transform={`translate(${-182 + i * 364} -20)`} opacity={on ? 1 : 0.4}><circle r={124} fill={on ? (i ? "#F4F4F2" : DS.cor.alerta.hex) : "#59606E"} />{i ? <><circle cx={-42} cy={-20} r={24} fill="#FFFFFF" strokeWidth={9} /><circle cx={42} cy={-20} r={24} fill="#FFFFFF" strokeWidth={9} /><circle cx={-42} cy={-14} r={8} fill={INK} strokeWidth={0} /><circle cx={42} cy={-14} r={8} fill={INK} strokeWidth={0} /><path d="M-46 58 Q-30 40 -14 58 Q2 76 18 58 Q34 40 48 58" fill="none" /></> : <><path d="M-70 -50 L-22 -26 M70 -50 L22 -26" strokeWidth={16} /><circle cx={-42} cy={-8} r={11} fill={INK} strokeWidth={0} /><circle cx={42} cy={-8} r={11} fill={INK} strokeWidth={0} /><path d="M-46 62 Q0 24 46 62" fill="none" /></>}<Tx y={200} s={56} cor="#F4F4F2">{y}</Tx></g>; })}</g>;
/** Lupa na validade em branco: `p` 0–1 pisca. */
export const Brc: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-335} y={-190} width={670} height={380} rx={24} fill="#F4F4F2" /><path d="M-270 -126 H270 M-270 -78 H270 M-270 -30 H90" strokeWidth={12} stroke="#C9CDD4" /><rect x={-292} y={30} width={584} height={126} rx={22} fill={p > 0.5 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx x={-120} y={114} s={64} cor={INK}>vale até</Tx><path d="M30 118 H250" strokeWidth={13} strokeDasharray="26 24" /></g>;
/** Ingresso, passagem e proposta (`n` 0–3). */
export const Ing: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["ingresso", "12/03"], ["passagem", "14/03"], ["proposta", "?"]] as [string, string][]).map(([x, d], i) => { const on = n > i, ruim = i === 2; return <g key={x} transform={`translate(0 ${-140 + i * 140})`} opacity={on ? 1 : 0.35}><path d="M-325 -60 H325 V-22 Q296 0 325 22 V60 H-325 V22 Q-296 0 -325 -22 Z" fill={on ? (ruim ? DS.cor.alerta.hex : "#F4F4F2") : "#59606E"} /><path d="M90 -52 V52" strokeWidth={8} strokeDasharray="14 14" /><Tx x={-104} y={20} s={58} cor={on ? INK : "#C9CDD4"}>{x}</Tx><Tx x={200} y={ruim ? 28 : 20} s={ruim ? 84 : 58} cor={on ? INK : "#C9CDD4"}>{d}</Tx></g>; })}</g>;
/** A última linha escrita: `p` 0–1. */
export const Lnh: React.FC<{ p: number }> = ({ p }) => { const tx = "vale até sexta, 18h"; return <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-190} width={690} height={380} rx={24} fill="#F4F4F2" /><Tx y={-104} s={62} cor={INK}>proposta</Tx><path d="M-280 -58 H280 M-280 -14 H120" strokeWidth={12} stroke="#C9CDD4" /><rect x={-315} y={34} width={630} height={122} rx={22} fill={p > 0.02 ? A.hex : "#C9CDD4"} /><Tx y={116} s={60} cor={INK}>{tx.slice(0, Math.round(tx.length * p)) || " "}</Tx></g>; };
/** Prazo que serve aos dois lados (`n` 0–2). */
export const Dls: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["dono", "dá para pensar"], ["comprador", "aguenta esperar"]] as [string, string][]).map(([x, y], i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-98 + i * 196})`}><rect x={-345} y={-86} width={690} height={172} rx={34} fill={on ? (i ? A.hex : "#F4F4F2") : "#59606E"} /><Tx y={-14} s={48} cor={on ? INK : "#C9CDD4"}>{x}</Tx><Tx y={54} s={62} cor={on ? INK : "#C9CDD4"}>{y}</Tx></g>; })}</g>;
/** Sino tocando na véspera: `g` graus. */
export const Sno: React.FC<{ g: number }> = ({ g }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-185 0)"><rect x={-150} y={-150} width={300} height={300} rx={28} fill="#F4F4F2" /><path d="M-150 -72 V-122 Q-150 -150 -122 -150 H122 Q150 -150 150 -122 V-72 Z" fill={A.hex} /><path d="M-76 -180 V-120 M76 -180 V-120" strokeWidth={21} /><Tx y={62} s={78} cor={INK}>quinta</Tx></g><g transform={`translate(190 -130) rotate(${g})`}><path d="M0 0 V24" strokeWidth={24} /><path d="M-110 196 Q-84 160 -84 100 Q-84 22 0 22 Q84 22 84 100 Q84 160 110 196 Z" fill={A.hex} /><circle cy={222} r={26} fill="#F4F4F2" /></g></g>;
/** As três saídas (`n` 0–3). */
export const Tbt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["mantém", "muda", "encerra"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-140 + i * 140})`}><rect x={-290} y={-60} width={580} height={120} rx={60} fill={on ? (i === 0 ? A.hex : i === 1 ? "#F4F4F2" : "#C9CDD4") : "#59606E"} /><Tx y={26} s={74} cor={on ? INK : "#C9CDD4"}>{x}</Tx></g>; })}</g>;
/** Data velha riscada e a nova: `p` 0–1. */
export const Nda: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(0 -96)" opacity={1 - 0.4 * p}><rect x={-300} y={-76} width={600} height={152} rx={28} fill="#F4F4F2" /><Tx y={24} s={68} cor={INK}>até sexta, 18h</Tx>{p > 0.02 ? <><path d={`M-250 0 H${-250 + 500 * p}`} strokeWidth={32} /><path d={`M-250 0 H${-250 + 500 * p}`} strokeWidth={15} stroke={DS.cor.alerta.hex} /></> : null}</g><g transform={`translate(0 ${100 + 30 * (1 - p)})`} opacity={0.3 + 0.7 * p}><rect x={-300} y={-76} width={600} height={152} rx={28} fill={p > 0.5 ? A.hex : "#59606E"} /><Tx y={24} s={68} cor={p > 0.5 ? INK : "#C9CDD4"}>até terça, 18h</Tx></g></g>;
/** Proposta com hora × proposta esquecida (`n` 0–2). */
export const Rlg: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-182 0)" opacity={n > 0 ? 1 : 0.4}><g transform="scale(0.98)"><Ppt rod="sexta, 18h" cor={A.hex} /></g><g transform="translate(112 -18)"><circle r={62} fill={A.hex} /><path d="M0 0 V-36 M0 0 L24 14" strokeWidth={13} /></g></g><g transform="translate(182 0) rotate(4)" opacity={n > 1 ? 0.75 : 0.35}><Ppt teia={n > 1 ? 1 : 0.2} rod="sem data" cor={DS.cor.alerta.hex} s={50} /></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_esperar - 1.1;
  const t3 = c.p_raiva - 1.5;
  const t4 = c.p_escreveu - 1.5;
  const t5 = c.v_ingresso - 0.5;
  const t6 = c.a_linha - 2.0;
  const t7 = c.a_pensar - 2.0;
  const t8 = c.a_ligue - 0.5;
  const t9 = c.a_vespera - 0.4;
  const t10 = c.a_mantem - 2.0;
  const t11 = c.a_nova - 1.6;
  const t12 = c.d_data - 0.75;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 aceitou com doze dias", a: 0, b: t2, clima: "tensao", vin: 0.74, push: 0.015, hits: [c.h_aceitou, c.h_doze], punch: [{ at: c.h_aceitou, s: 1.0 }, { at: c.h_doze, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dds p={prog(t, c.h_doze - 0.9, 0.9, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={gesto(t, 0, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="O DONO ACEITOU" size={68} />,
      flash: c.h_aceitou - 0.05,
    },
    {
      id: "2 assinou outro", a: t2, b: t3, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_esperar, c.t_assinou], punch: [{ at: c.t_esperar, s: 1.0 }, { at: c.t_assinou, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Otr p={prog(t, c.t_assinou - 0.4, 0.6)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="O COMPRADOR CANSOU" cor="red" size={56} />,
    },
    {
      id: "3 raiva e medo", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_raiva, c.p_medo], punch: [{ at: c.p_raiva, s: 1.0 }, { at: c.p_medo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 652)"><Rmd n={(t > c.p_raiva - 0.35 ? 1 : 0) + (t > c.p_medo - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="RAIVA E MEDO" cor="red" size={76} />,
    },
    {
      id: "4 validade em branco", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_escreveu], punch: [{ at: c.p_escreveu, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Brc p={prog(t, c.p_escreveu - 0.3, 0.25)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="FALTOU UMA LINHA" size={64} />,
    },
    {
      id: "5 ingresso tem data", a: t5, b: t6, clima: "dados", vin: 0.8, push: 0.015, hits: [c.v_ingresso, c.v_passagem, c.v_proposta], punch: [{ at: c.v_ingresso, s: 1.0 }, { at: c.v_passagem, s: 1.0 }, { at: c.v_proposta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 660)"><Ing n={(t > c.v_ingresso - 0.3 ? 1 : 0) + (t > c.v_passagem - 0.3 ? 1 : 0) + (t > c.v_proposta - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="TUDO TEM DATA" size={76} />,
    },
    {
      id: "6 escreva a linha", a: t6, b: t7, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_linha, c.a_sexta], punch: [{ at: c.a_linha, s: 1.0 }, { at: c.a_sexta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lnh p={prog(t, c.a_linha - 0.1, 1.5, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="A ÚLTIMA LINHA" cor="green" size={74} />,
    },
    {
      id: "7 serve aos dois", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_pensar], punch: [{ at: c.a_pensar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 660)"><Dls n={(t > c.a_pensar - 0.5 ? 1 : 0) + (t > c.a_pensar + 0.8 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="UM PRAZO JUSTO" size={72} />,
    },
    {
      id: "8 avise que vence", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_ligue, c.a_vence], punch: [{ at: c.a_ligue, s: 1.05 }, { at: c.a_vence, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={76}>chegou proposta.</Tx><Tx y={80} s={76}>vence na sexta</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="LIGUE PARA O DONO" size={60} />,
    },
    {
      id: "9 lembre na vespera", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_vespera], punch: [{ at: c.a_vespera, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sno g={16 * Math.sin(t * 16) * (1 - prog(t, c.a_vespera + 0.8, 0.5))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="UM DIA ANTES" cor="green" size={78} />,
    },
    {
      id: "10 tres saidas", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_mantem, c.a_encerra], punch: [{ at: c.a_mantem, s: 1.0 }, { at: c.a_encerra, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 660)"><Tbt n={(t > c.a_mantem - 0.35 ? 1 : 0) + (t > c.a_mantem + 0.25 ? 1 : 0) + (t > c.a_encerra - 0.25 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="VENCEU? PERGUNTE" size={64} />,
    },
    {
      id: "11 data nova", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_nova], punch: [{ at: c.a_nova, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 660)"><Nda p={prog(t, c.a_nova - 0.75, 0.5)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="ELE MANTEVE" cor="green" size={80} />,
    },
    {
      id: "12 sem data esquecida", a: t12, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_data, c.d_esquecida], punch: [{ at: c.d_data, s: 1.0 }, { at: c.d_esquecida, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 668)"><Rlg n={(t > c.d_data - 0.5 ? 1 : 0) + (t > c.d_esquecida - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="PONHA DIA E HORA" cor="green" size={66} />,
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
