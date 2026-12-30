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
 * ATIVO-D0314-21 — "A página zero" (grade 14/03/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Pilha de vinte páginas → não leu → letra miúda → vergonha → dúvida volta como briga → multa → página zero → cinco linhas → número da cláusula → leitura junto → aviso de resumo → conferência → proteger × explicar.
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
/** Pilha de folhas: `n` 0–20; `z` 0–1 pousa a página zero em cima. */
export const Pil: React.FC<{ n: number; z?: number }> = ({ n, z = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{Array.from({ length: Math.min(20, Math.max(0, Math.round(n))) }, (_, i) => <rect key={i} x={-230 + ((i * 37) % 22) - 11} y={164 - i * 13} width={460} height={26} rx={6} fill={i % 2 ? "#C9CDD4" : "#F4F4F2"} strokeWidth={7} />)}{z > 0.02 ? <g transform={`translate(0 ${-250 + 116 * z})`} opacity={z}><rect x={-250} y={-60} width={500} height={92} rx={18} fill={A.hex} /><Tx y={8} s={62} cor={INK}>página zero</Tx></g> : null}{z < 0.02 && n >= 19 ? <g transform="translate(0 -150)"><rect x={-190} y={-52} width={380} height={86} rx={22} fill="#F4F4F2" /><Tx y={11} s={58} cor={INK}>20 páginas</Tx></g> : null}</g>;
/** Olho riscado: `x` 0–1. */
export const Olr: React.FC<{ x: number }> = ({ x }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-190} width={600} height={380} rx={26} fill="#F4F4F2" /><path d="M-240 -130 H240 M-240 -84 H240 M-240 100 H240 M-240 146 H80" stroke="#C9CDD4" strokeWidth={15} /><path d="M-170 10 Q0 -120 170 10 Q0 140 -170 10 Z" fill="#C9CDD4" /><circle cy={10} r={48} fill={INK} />{x > 0.02 ? <path d={`M-190 -100 L${-190 + 380 * x} ${-100 + 220 * x}`} stroke={DS.cor.alerta.hex} strokeWidth={34} /> : null}</g>;
/** Letra miúda na lupa: `p` 0–1 anda. */
export const Lup: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-310} y={-195} width={620} height={390} rx={26} fill="#F4F4F2" />{Array.from({ length: 13 }, (_, i) => <path key={i} d={`M-270 ${-160 + i * 27} H${i % 4 === 3 ? 120 : 270}`} stroke="#8E9096" strokeWidth={8} strokeDasharray="26 9 40 9 14 9" />)}<g transform={`translate(${-120 + 200 * p} ${-20 + 30 * p})`}><path d="M84 84 L170 170" strokeWidth={44} /><circle r={120} fill="#C9CDD4" strokeWidth={18} /><Tx y={-6} s={46} cor={INK}>rescisão</Tx><Tx y={46} s={38} cor={INK}>pro rata</Tx></g></g>;
/** A dúvida some e volta: `p` 0–1 faz a curva. */
export const Vlt: React.FC<{ p: number }> = ({ p }) => { const a = Math.PI * (1 - p); return <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-240 120 Q0 -300 240 120" fill="none" stroke="#8E9096" strokeWidth={13} strokeDasharray="24 22" /><g transform="translate(-240 150)"><rect x={-90} y={-36} width={180} height={76} rx={18} fill="#F4F4F2" strokeWidth={9} /><Tx y={20} s={46} cor={INK}>mês 1</Tx></g><g transform="translate(240 150)"><rect x={-90} y={-36} width={180} height={76} rx={18} fill={p > 0.85 ? DS.cor.alerta.hex : "#59606E"} strokeWidth={9} /><Tx y={20} s={46} cor={p > 0.85 ? INK : "#C9CDD4"}>mês 3</Tx></g><g transform={`translate(${240 * Math.cos(a)} ${90 - 190 * Math.sin(a)}) scale(${0.8 + 0.45 * p})`}><circle r={68} fill={p > 0.85 ? DS.cor.alerta.hex : "#F4F4F2"} /><Tx y={34} s={100} cor={INK}>?</Tx></g></g>; };
/** As cinco linhas (`n` 0–5). */
export const Cnc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-335} y={-210} width={670} height={415} rx={28} fill="#F4F4F2" />{["quanto paga e quando", "dia da chave", "se atrasar", "se desistir", "quem paga cada despesa"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-160 + i * 79})`} opacity={on ? 1 : 0.28}><circle cx={-282} r={27} fill={on ? A.hex : "#C9CDD4"} strokeWidth={8} /><g style={{ fontFamily: "Manrope", fontWeight: 800 }}><text x={-236} y={16} fontSize={i === 4 ? 43 : 46} fill={INK} stroke="none">{x}</text></g></g>; })}</g>;
/** A linha aponta a cláusula: `p` 0–1. */
export const Clz: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-185 0)"><rect x={-155} y={-150} width={310} height={300} rx={24} fill="#F4F4F2" /><Tx y={-70} s={54} cor={INK}>se atrasar</Tx><rect x={-128} y={-30} width={256} height={96} rx={22} fill={p > 0.4 ? A.hex : "#C9CDD4"} strokeWidth={9} /><Tx y={32} s={42} cor={INK}>cláusula 9</Tx></g><path d={`M-14 10 H${-14 + 50 * p}`} stroke={A.hex} strokeWidth={18} /><g transform="translate(200 0)"><rect x={-145} y={-190} width={290} height={380} rx={20} fill="#C9CDD4" /><path d="M-100 -140 H100 M-100 -96 H100 M-100 106 H100 M-100 148 H20" stroke="#8E9096" strokeWidth={13} /><rect x={-120} y={-56} width={240} height={120} rx={18} fill={p > 0.8 ? A.hex : "#F4F4F2"} strokeWidth={9} /><Tx y={32} s={84} cor={INK}>9</Tx></g></g>;
/** Dois lendo a mesma folha: `p` 0–1 desce a leitura. */
export const Jnt: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[-1, 1].map((l) => <g key={l} transform={`translate(${l * 262} 0)`}><circle cy={-70} r={58} fill={DS.apoio.pele[0]} /><circle cx={-l * 24} cy={-74} r={9} fill={INK} strokeWidth={0} /><path d="M-82 190 V80 Q-82 6 0 6 Q82 6 82 80 V190 Z" fill={l < 0 ? "#2F3E6E" : "#6E7480"} /></g>)}<rect x={-160} y={-190} width={320} height={380} rx={22} fill="#F4F4F2" />{[0, 1, 2, 3, 4].map((i) => <g key={i}><circle cx={-116} cy={-130 + i * 65} r={17} fill={p * 5 > i ? A.hex : "#C9CDD4"} strokeWidth={7} /><path d={`M-80 ${-130 + i * 65} H${i % 2 ? 70 : 116}`} stroke={p * 5 > i ? INK : "#C9CDD4"} strokeWidth={14} /></g>)}</g>;
/** Aviso embaixo da folha: `p` 0–1; `v` 0–1 confere. */
export const Avz: React.FC<{ p: number; v?: number }> = ({ p, v = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-310} y={-205} width={620} height={405} rx={26} fill="#F4F4F2" />{[0, 1, 2].map((i) => <g key={i}><circle cx={-254} cy={-150 + i * 62} r={18} fill={A.hex} strokeWidth={7} /><path d={`M-212 ${-150 + i * 62} H${130 - i * 40}`} stroke="#8E9096" strokeWidth={14} /></g>)}<g opacity={0.25 + 0.75 * p}><rect x={-282} y={36} width={564} height={138} rx={24} fill={p > 0.5 ? A.hex : "#C9CDD4"} strokeWidth={10} /><Tx y={92} s={46} cor={INK}>isto é um resumo</Tx><Tx y={148} s={46} cor={INK}>vale o contrato</Tx></g>{v > 0.02 ? <g transform={`translate(238 -110) scale(${1.4 - 0.4 * v})`} opacity={v}><circle r={74} fill={A.hex} /><path d="M-34 4 L-10 30 L38 -26" fill="none" strokeWidth={20} /></g> : null}</g>;
/** Proteger × explicar (`n` 0–2). */
export const Pex: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["20 páginas", "protegem"], ["1 página", "explica"]] as [string, string][]).map(([a, b], i) => { const on = n > i; return <g key={a} transform={`translate(0 ${-105 + i * 210})`} opacity={on ? 1 : 0.35}><rect x={-345} y={-90} width={690} height={180} rx={34} fill={on ? "#F4F4F2" : "#59606E"} /><Tx x={-172} y={20} s={58} cor={on ? INK : "#C9CDD4"}>{a}</Tx><rect x={16} y={-60} width={306} height={120} rx={26} fill={on ? (i ? A.hex : "#C9CDD4") : "#8E9096"} strokeWidth={10} /><Tx x={169} y={19} s={i ? 66 : 56} cor={INK}>{b}</Tx></g>; })}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_leu - 1.2;
  const t3 = c.t_dificil - 1.4;
  const t4 = c.t_vergonha - 0.75;
  const t5 = c.p_volta - 1.9;
  const t6 = c.p_multa - 2.0;
  const t7 = c.v_zero - 0.95;
  const t8 = c.a_dia - 2.2;
  const t9 = c.a_clausula - 2.0;
  const t10 = c.a_junto - 1.1;
  const t11 = c.a_resumo - 1.9;
  const t12 = c.a_conferir - 1.9;
  const t13 = c.d_protegem - 1.0;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 vinte paginas", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_paginas], punch: [{ at: c.h_paginas, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pil n={6 + 14 * prog(t, 0, 0.45, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="O CONTRATO" size={84} />,
    },
    {
      id: "2 nao leu", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.h_leu], punch: [{ at: c.h_leu, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Olr x={prog(t, c.h_leu - 0.3, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="ASSINOU SEM LER" cor="red" size={74} />,
      flash: c.h_leu,
    },
    {
      id: "3 letra miuda", a: t3, b: t4, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.t_dificil], punch: [{ at: c.t_dificil, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lup p={prog(t, t3 + 0.2, 2.4, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="NÃO É PREGUIÇA" size={76} />,
    },
    {
      id: "4 vergonha", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_vergonha], punch: [{ at: c.t_vergonha, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Melhor eu</Tx><Tx y={80} s={92}>não perguntar.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="ELE TEM VERGONHA" cor="red" size={68} />,
    },
    {
      id: "5 volta", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_volta], punch: [{ at: c.p_volta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Vlt p={prog(t, c.p_volta - 0.5, 1.5, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="A DÚVIDA VOLTA" cor="red" size={76} />,
    },
    {
      id: "6 multa", a: t6, b: t7, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_multa], punch: [{ at: c.p_multa, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={74}>Ninguém me falou</Tx><Tx y={80} s={74}>dessa multa!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="bravo" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="TRÊS MESES DEPOIS" cor="red" size={66} />,
      flash: c.p_multa,
    },
    {
      id: "7 pagina zero", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.v_zero, c.v_gente], punch: [{ at: c.v_zero, s: 1.0 }, { at: c.v_gente, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pil n={20} z={prog(t, c.v_zero - 0.35, 0.35, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="UMA FOLHA ANTES" cor="green" size={72} />,
    },
    {
      id: "8 cinco linhas", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_dia, c.a_chave, c.a_atrasar, c.a_desistir, c.a_despesa], punch: [{ at: c.a_dia, s: 1.0 }, { at: c.a_chave, s: 1.0 }, { at: c.a_atrasar, s: 1.0 }, { at: c.a_desistir, s: 1.0 }, { at: c.a_despesa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cnc n={(t > c.a_dia - 1.0 ? 1 : 0) + (t > c.a_chave - 0.3 ? 1 : 0) + (t > c.a_atrasar - 0.4 ? 1 : 0) + (t > c.a_desistir - 0.4 ? 1 : 0) + (t > c.a_despesa - 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t8, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="CINCO LINHAS" cor="green" size={70} />,
    },
    {
      id: "9 clausula", a: t9, b: t10, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_clausula], punch: [{ at: c.a_clausula, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Clz p={prog(t, c.a_clausula - 0.6, 0.8)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="ONDE ESTÁ NO CONTRATO" size={54} />,
    },
    {
      id: "10 junto", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_junto], punch: [{ at: c.a_junto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Jnt p={prog(t, t10 + 0.3, 2.2, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="LEIA COM ELE" cor="green" size={80} />,
    },
    {
      id: "11 resumo", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_resumo], punch: [{ at: c.a_resumo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Avz p={prog(t, c.a_resumo - 0.3, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="ESCREVA EMBAIXO" size={72} />,
    },
    {
      id: "12 conferir", a: t12, b: t13, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.a_conferir], punch: [{ at: c.a_conferir, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Avz p={1} v={prog(t, c.a_conferir - 0.2, 0.25)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="PEÇA PARA CONFERIR" size={62} />,
    },
    {
      id: "13 explica", a: t13, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_protegem, c.d_explica], punch: [{ at: c.d_protegem, s: 1.0 }, { at: c.d_explica, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pex n={(t > t13 + 0.3 ? 1 : 0) + (t > c.d_explica - 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="CADA UMA NO SEU PAPEL" cor="green" size={54} />,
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
