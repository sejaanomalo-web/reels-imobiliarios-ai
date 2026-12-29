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
 * ATIVO-D0303-21 — "Comprovante não é dinheiro" (grade 03/03/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Comprovante → chave entregue → nada chegou → data de amanhã → agendado pode ser cancelado → fez × chegou → regra do extrato → quem recebe confere → aviso ao cliente → Pix todo dia → comprovante é foto.
 * Telas ilustrativas, sem banco real. Fontes na Parte A do roteiro.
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
/** Celular com o comprovante: `p` 0–1 aparece; `q` 0–1 acende a data. */
const Cel: React.FC<{ q?: number }> = ({ q = 0 }) => <g><rect x={-165} y={-225} width={330} height={450} rx={44} fill="#262C38" /><rect x={-138} y={-196} width={276} height={392} rx={24} fill="#F4F4F2" strokeWidth={9} /><circle cy={-124} r={44} fill={A.hex} strokeWidth={10} /><path d="M-20 -124 L-5 -108 L24 -140" fill="none" strokeWidth={13} /><Tx y={-28} s={58} cor={INK}>R$ 1.800</Tx><path d="M-96 14 H96 M-96 48 H40" strokeWidth={9} stroke="#C9CDD4" /><rect x={-122} y={82} width={244} height={86} rx={16} fill={q > 0.5 ? DS.cor.alerta.hex : "#C9CDD4"} strokeWidth={9} /><Tx y={142} s={50} cor={INK}>{q > 0.5 ? "amanhã" : "data"}</Tx></g>;
export const Cpv: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform={`translate(0 ${60 * (1 - p)}) scale(${0.8 + 0.2 * p})`} opacity={0.3 + 0.7 * p}><Cel /></g></g>;
/** Comprovante de um lado, chave indo embora do outro: `p` 0–1. */
export const Cvi: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-180 0) scale(0.92)"><Cel /></g><g transform={`translate(${110 + 130 * p} 0) rotate(${18 * p})`}><circle cy={-76} r={62} fill="none" strokeWidth={48} /><circle cy={-76} r={62} fill="none" strokeWidth={24} stroke={A.hex} /><path d="M0 -10 V150 M0 88 H50 M0 140 H60" strokeWidth={48} /><path d="M0 -10 V150 M0 88 H50 M0 140 H60" strokeWidth={24} stroke={A.hex} /></g><path d="M80 206 H290 M250 172 L292 206 L250 240" fill="none" strokeWidth={34} opacity={p} /><path d="M80 206 H290 M250 172 L292 206 L250 240" fill="none" strokeWidth={16} stroke={DS.cor.alerta.hex} opacity={p} /></g>;
/** Extrato: `on` com a entrada. */
const Ext: React.FC<{ on: boolean }> = ({ on }) => <g><path d="M-165 -205 H115 L165 -155 V205 H-165 Z" fill="#F4F4F2" /><Tx y={-104} s={62} cor={INK}>extrato</Tx><path d="M-115 -62 H115 M-115 -24 H115" strokeWidth={9} stroke="#C9CDD4" /><rect x={-138} y={20} width={276} height={124} rx={20} fill={on ? A.hex : DS.cor.alerta.hex} strokeWidth={11} /><Tx y={102} s={on ? 58 : 52} cor={INK}>{on ? "caiu" : "nada"}</Tx></g>;
export const Exv: React.FC<{ on: boolean }> = ({ on }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="scale(1.08)"><Ext on={on} /></g></g>;
/** Lupa na data do comprovante: `p` 0–1. */
export const Lda: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Cel q={p} /><g transform={`translate(${220 * (1 - p)} ${124 - 40 * (1 - p)})`}><ellipse rx={176} ry={90} fill="none" strokeWidth={34} /><ellipse rx={176} ry={90} fill="none" strokeWidth={15} stroke="#C9CDD4" /><path d="M136 60 L236 118" strokeWidth={42} /><path d="M136 60 L236 118" strokeWidth={20} stroke="#C9CDD4" /></g></g>;
/** Agendado e o botão cancelar: `n` 1 agendado · 2 cancelar. */
export const Agc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-225 0)"><circle r={124} fill="#F4F4F2" /><path d="M0 0 V-84 M0 0 L-30 -56" strokeWidth={17} /><circle r={14} fill={INK} /><Tx y={196} s={50} cor="#F4F4F2">na véspera</Tx></g>{["agendado", "cancelar"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(136 ${-84 + i * 168})`} opacity={on ? 1 : 0.35}><rect x={-206} y={-68} width={412} height={136} rx={30} fill={i ? DS.cor.alerta.hex : "#F4F4F2"} /><Tx y={22} s={66} cor={INK}>{x}</Tx></g>; })}</g>;
/** Comprovante (o que ele fez) × extrato (o que chegou): `n` 0–2. */
export const Fxc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-182 -14) scale(0.9)" opacity={n > 0 ? 1 : 0.4}><Cel /></g><g transform="translate(182 -14) scale(0.96)" opacity={n > 1 ? 1 : 0.4}><Ext on={false} /></g></g>;
/** Extrato, seta, chave: `n` 0–2. */
export const Rgx: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-195 0) scale(0.92)" opacity={n > 0 ? 1 : 0.4}><Ext on /></g><path d="M0 0 H110 M72 -36 L114 0 L72 36" fill="none" strokeWidth={36} opacity={n > 1 ? 1 : 0.35} /><path d="M0 0 H110 M72 -36 L114 0 L72 36" fill="none" strokeWidth={18} stroke="#F4F4F2" opacity={n > 1 ? 1 : 0.35} /><g transform="translate(226 -20) scale(1.08)" opacity={n > 1 ? 1 : 0.35}><circle cy={-76} r={62} fill="none" strokeWidth={48} /><circle cy={-76} r={62} fill="none" strokeWidth={24} stroke={A.hex} /><path d="M0 -10 V150 M0 88 H50 M0 140 H60" strokeWidth={48} /><path d="M0 -10 V150 M0 88 H50 M0 140 H60" strokeWidth={24} stroke={A.hex} /></g></g>;
/** Domingo no calendário e o dinheiro caindo: `n` 1 domingo · 2 Pix; `p` 0–1 queda. */
export const Dmg: React.FC<{ n: number; p: number }> = ({ n, p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-170 0)"><rect x={-165} y={-170} width={330} height={340} rx={32} fill="#F4F4F2" /><path d="M-165 -86 V-138 Q-165 -170 -133 -170 H133 Q165 -170 165 -138 V-86 Z" fill={n > 0 ? A.hex : "#8E9096"} /><path d="M-84 -200 V-138 M84 -200 V-138" strokeWidth={22} /><Tx y={60} s={66} cor={INK}>domingo</Tx></g><g transform="translate(186 0)" opacity={n > 1 ? 1 : 0.4}><circle cy={-150 + 150 * p} r={62} fill={A.hex} /><Tx y={-128 + 150 * p} s={64} cor={INK}>$</Tx><path d="M-130 40 V150 Q-130 172 -108 172 H108 Q130 172 130 150 V40" fill="none" strokeWidth={36} /><path d="M-130 40 V150 Q-130 172 -108 172 H108 Q130 172 130 150 V40" fill="none" strokeWidth={17} stroke="#F4F4F2" /><Tx y={136} s={52} cor="#F4F4F2">24 horas</Tx></g></g>;
/** Extrato aceso e o comprovante como fotografia: `n` 0–2. */
export const Fto: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-180 0)" opacity={n > 0 ? 1 : 0.4}><Ext on /></g><g transform="translate(186 0) rotate(5)" opacity={n > 1 ? 1 : 0.4}><rect x={-150} y={-190} width={300} height={380} rx={14} fill="#F4F4F2" /><rect x={-118} y={-158} width={236} height={236} rx={8} fill="#59606E" strokeWidth={10} /><circle cy={-66} r={48} fill="#8E9096" strokeWidth={10} /><path d="M-22 -66 L-6 -48 L26 -84" fill="none" strokeWidth={13} /><path d="M-60 26 H60" strokeWidth={11} stroke="#C9CDD4" /><Tx y={150} s={62} cor={INK}>só foto</Tx></g></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_chave - 1.0;
  const t3 = c.h_dinheiro - 0.25;
  const t4 = c.t_valor - 0.8;
  const t5 = c.t_data - 0.9;
  const t6 = c.p_agendado - 0.7;
  const t7 = c.v_comprovante - 0.35;
  const t8 = c.a_regra - 0.9;
  const t9 = c.a_recebe - 1.2;
  const t10 = c.a_dono - 1.0;
  const t11 = c.a_avise - 0.35;
  const t12 = c.a_domingo - 0.55;
  const t13 = c.a_aparece - 1.6;
  const t14 = c.d_extrato - 0.6;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 mandou o comprovante", a: 0, b: t2, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.h_comprovante], punch: [{ at: c.h_comprovante, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cpv p={prog(t, 0.05, 0.4, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={gesto(t, 0, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="ELE PAGOU?" size={84} />,
      flash: c.h_comprovante - 0.05,
    },
    {
      id: "2 entregou a chave", a: t2, b: t3, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.h_chave], punch: [{ at: c.h_chave, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 660)"><Cvi p={prog(t, c.h_chave - 0.3, 0.6, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="A CHAVE FOI" cor="red" size={84} />,
    },
    {
      id: "3 nada chegou", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.h_dinheiro], punch: [{ at: c.h_dinheiro, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={664}><Exv on={false} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="E O DINHEIRO?" cor="red" size={76} />,
    },
    {
      id: "4 parecia certo", a: t4, b: t5, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_valor], punch: [{ at: c.t_valor, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cpv p={1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="PARECIA CERTO" size={76} />,
    },
    {
      id: "5 a data", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_data], punch: [{ at: c.t_data, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lda p={prog(t, c.t_data - 0.35, 0.45, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="OLHE A DATA" cor="red" size={80} />,
    },
    {
      id: "6 agendado cancela", a: t6, b: t7, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_agendado, c.p_cancelar], punch: [{ at: c.p_agendado, s: 1.0 }, { at: c.p_cancelar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 646)"><Agc n={(t > c.p_agendado - 0.3 ? 1 : 0) + (t > c.p_cancelar - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="AINDA NÃO SAIU" cor="red" size={70} />,
    },
    {
      id: "7 fez nao e chegou", a: t7, b: t8, clima: "dados", vin: 0.8, push: 0.015, hits: [c.v_comprovante, c.v_extrato], punch: [{ at: c.v_comprovante, s: 1.0 }, { at: c.v_extrato, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 678)"><Fxc n={(t > c.v_comprovante - 0.2 ? 1 : 0) + (t > c.v_extrato - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="FEZ × CHEGOU" size={76} />,
    },
    {
      id: "8 a regra", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_regra, c.a_chave, c.a_extrato], punch: [{ at: c.a_regra, s: 1.0 }, { at: c.a_chave, s: 1.0 }, { at: c.a_extrato, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rgx n={(t > c.a_regra - 0.3 ? 1 : 0) + (t > c.a_chave - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="UMA REGRA SÓ" cor="green" size={80} />,
    },
    {
      id: "9 quem recebe confere", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_recebe], punch: [{ at: c.a_recebe, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={590}><g transform="scale(0.98)"><Cartao k="QUEM RECEBE" on={false} s={88} /></g></Pop><Pop t={t} at={c.a_recebe - 0.2} x={540} y={775}><g transform="scale(0.94)"><Cartao k="É QUEM CONFERE" on={true} s={68} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="NA CONTA DELE" size={74} />,
    },
    {
      id: "10 ligue para o dono", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_dono], punch: [{ at: c.a_dono, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t10} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={88}>já apareceu</Tx><Tx y={80} s={88}>na sua conta?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="LIGUE PARA O DONO" size={60} />,
    },
    {
      id: "11 avise antes", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_avise, c.a_cair], punch: [{ at: c.a_avise, s: 1.05 }, { at: c.a_cair, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={82}>assim que cair,</Tx><Tx y={80} s={82}>a chave é sua</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="AVISE ANTES" cor="green" size={80} />,
    },
    {
      id: "12 domingo tambem", a: t12, b: t13, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_domingo, c.a_pix], punch: [{ at: c.a_domingo, s: 1.0 }, { at: c.a_pix, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dmg n={(t > c.a_domingo - 0.3 ? 1 : 0) + (t > c.a_pix - 0.4 ? 1 : 0)} p={prog(t, c.a_pix - 0.3, 0.6, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="NÃO MUDA NADA" size={74} />,
    },
    {
      id: "13 se pagou aparece", a: t13, b: t14, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_aparece], punch: [{ at: c.a_aparece, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t13} x={540} y={664}><Exv on={t > c.a_aparece - 0.35} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="SE ELE PAGOU" cor="green" size={80} />,
    },
    {
      id: "14 so uma foto", a: t14, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_extrato, c.d_foto], punch: [{ at: c.d_extrato, s: 1.0 }, { at: c.d_foto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fto n={(t > c.d_extrato - 0.3 ? 1 : 0) + (t > c.d_foto - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="ESPERE O EXTRATO" cor="green" size={64} />,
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
