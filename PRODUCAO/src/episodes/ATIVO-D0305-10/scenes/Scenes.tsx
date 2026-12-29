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
 * ATIVO-D0305-10 — "Setenta para ela, trinta para ele" (grade 05/03/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Pagou setenta, no papel metade → namorados → porcentagem em branco → tudo bem → um quer sair → três perguntas → união estável é com advogado → cartório → comprovantes → escreva a divisão.
 * Caso inventado, valores ilustrativos. Regra: Código Civil, artigo 1.315. Fontes na Parte A do roteiro.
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
const CLI = { ...VIS.comprador, terno: "#6E7480", sombraTerno: "#59606E" };
const NAM = { ...VIS.B, terno: "#4A5262", sombraTerno: "#3A3F4A" };
/** Setor de círculo de `a0` a `a1` (0–1 da volta, começando no topo). */
const set = (a0: number, a1: number, r: number) => { const q = (a: number) => [Math.sin(a * 2 * Math.PI) * r, -Math.cos(a * 2 * Math.PI) * r] as const; const [x0, y0] = q(a0), [x1, y1] = q(a1); return `M0 0 L${x0} ${y0} A${r} ${r} 0 ${a1 - a0 > 0.5 ? 1 : 0} 1 ${x1} ${y1} Z`; };
/** Divisão em círculo: `p` 0 = setenta/trinta · 1 = metade/metade. */
export const Piz: React.FC<{ p: number }> = ({ p }) => { const el = 0.7 - 0.2 * p, ang = 2 * Math.PI, mE = el / 2, mM = el + (1 - el) / 2; return <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g><path d={set(0, el, 205)} fill={A.hex} /><path d={set(el, 1, 205)} fill={p > 0.5 ? DS.cor.alerta.hex : "#F4F4F2"} /><Tx x={Math.sin(mE * ang) * 108} y={-Math.cos(mE * ang) * 108 + 22} s={76} cor={INK}>{`${Math.round(el * 100)}%`}</Tx><Tx x={Math.sin(mM * ang) * 124} y={-Math.cos(mM * ang) * 124 + 20} s={62} cor={INK}>{`${100 - Math.round(el * 100)}%`}</Tx></g><Tx x={292} y={110} s={68} cor={A.hex}>ela</Tx><Tx x={-292} y={-70} s={68} cor="#F4F4F2">ele</Tx></g>; };
/** Dois potes de economia de tamanhos diferentes: `p` 0–1 enche. */
export const Pot: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["ela", -170, 270, A.hex], ["ele", 170, 116, "#F4F4F2"]] as [string, number, number, string][]).map(([x, px, h, cor]) => <g key={x} transform={`translate(${px} -20)`}><rect x={-110} y={-150} width={220} height={310} rx={36} fill="#59606E" /><rect x={-92} y={142 - h * p} width={184} height={h * p} rx={18} fill={cor} strokeWidth={9} /><rect x={-86} y={-196} width={172} height={48} rx={14} fill="#C9CDD4" /><Tx y={228} s={62} cor="#F4F4F2">{x}</Tx></g>)}</g>;
/** Escritura com a parte de cada um em branco: `p` 0–1 a lei completa com metade. */
export const Brn: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-195} width={690} height={390} rx={24} fill="#F4F4F2" /><Tx y={-108} s={66} cor={INK}>escritura</Tx><path d="M-280 -62 H280" strokeWidth={12} stroke="#C9CDD4" />{([["ela", -168], ["ele", 168]] as [string, number][]).map(([x, px]) => <g key={x} transform={`translate(${px} 62)`}><rect x={-145} y={-84} width={290} height={176} rx={22} fill={p > 0.5 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx y={-24} s={48} cor={INK}>{x}</Tx>{p > 0.5 ? <Tx y={58} s={78} cor={INK}>50%</Tx> : <path d="M-90 52 H90" strokeWidth={13} strokeDasharray="24 22" />}</g>)}</g>;
/** Casa a dois: `p` 0–1 a mala vai embora. */
export const Mal: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-110 20)"><path d="M-190 -60 V170 H190 V-60" fill="#C9CDD4" /><path d="M-240 -50 L0 -215 L240 -50 Z" fill={p > 0.3 ? "#59606E" : A.hex} /><rect x={-48} y={30} width={96} height={140} fill={p > 0.3 ? "#262C38" : "#8E9096"} strokeWidth={10} /></g><g transform={`translate(${-40 + 280 * p} ${118 - 8 * Math.abs(Math.sin(p * 12))})`} opacity={p > 0.02 ? 1 : 0}><path d="M-34 -72 V-112 H34 V-72" fill="none" strokeWidth={14} /><rect x={-88} y={-72} width={176} height={136} rx={20} fill={DS.cor.alerta.hex} /><path d="M-44 -72 V64 M44 -72 V64" strokeWidth={9} /></g></g>;
/** As três perguntas (`n` 0–3). */
export const Tpq: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["quanto de entrada?", "quem paga parcela?", "vivem como casados?"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-140 + i * 140})`}><rect x={-345} y={-60} width={690} height={120} rx={30} fill={on ? (i === 2 ? "#F4F4F2" : A.hex) : "#59606E"} /><Tx y={20} s={60} cor={on ? INK : "#C9CDD4"}>{x}</Tx></g>; })}</g>;
/** Escritura com a divisão escrita (`n` 0–2). */
export const Dvs: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-205} width={600} height={410} rx={24} fill="#F4F4F2" /><Tx y={-124} s={64} cor={INK}>escritura</Tx>{([["ela", "70%"], ["ele", "30%"]] as [string, string][]).map(([x, y], i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-26 + i * 132})`} opacity={on ? 1 : 0.35}><rect x={-250} y={-56} width={500} height={112} rx={20} fill={on ? A.hex : "#C9CDD4"} strokeWidth={10} /><Tx x={-120} y={20} s={60} cor={INK}>{x}</Tx><Tx x={110} y={27} s={80} cor={INK}>{y}</Tx></g>; })}</g>;
/** Pasta de comprovantes: `n` 0–3 papéis guardados. */
export const Psc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-290 -120 H-110 L-70 -72 H290 V190 H-290 Z" fill="#59606E" />{[0, 1, 2].map((i) => { const on = n > i; return on ? <g key={i} transform={`translate(${-165 + i * 165} -60) rotate(${-7 + i * 7})`}><path d="M-78 -120 H78 V120 H-78 Z" fill="#F4F4F2" /><path d="M-46 -72 H46 M-46 -34 H46" strokeWidth={9} stroke="#C9CDD4" /><path d="M-34 14 L-8 40 L38 -8" fill="none" strokeWidth={17} stroke={INK} /></g> : null; })}<path d="M-310 -10 H310 L280 196 H-280 Z" fill={A.hex} /><Tx y={118} s={68} cor={INK}>comprovantes</Tx></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_namorados - 1.2;
  const t3 = c.p_porcentagem - 2.2;
  const t4 = c.v_bem - 1.1;
  const t5 = c.v_sair - 1.6;
  const t6 = c.a_perguntas - 1.9;
  const t7 = c.a_estavel - 0.45;
  const t8 = c.a_cartorio - 1.9;
  const t9 = c.a_comprovantes - 1.5;
  const t10 = c.d_divide - 0.6;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 setenta vira metade", a: 0, b: t2, clima: "tensao", vin: 0.74, push: 0.015, hits: [c.h_setenta, c.h_metade], punch: [{ at: c.h_setenta, s: 1.0 }, { at: c.h_metade, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Piz p={prog(t, c.h_metade - 0.5, 0.45, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="ELA PAGOU MAIS" cor="red" size={76} />,
      flash: c.h_setenta - 0.05,
    },
    {
      id: "2 namorados juntam", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_namorados, c.t_economias], punch: [{ at: c.t_namorados, s: 1.0 }, { at: c.t_economias, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 650)"><Pot p={prog(t, c.t_economias - 0.7, 0.9, ease.out)} /></g><Personagem t={t} x={340} y={FLOOR} s={0.9} v={CLI} seed={2} humor="feliz" olhar={0.6} /><Personagem t={t} x={740} y={FLOOR} s={0.9} v={NAM} seed={4} humor="feliz" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="JUNTARAM TUDO" size={76} />,
    },
    {
      id: "3 papel em branco", a: t3, b: t4, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_porcentagem, c.p_iguais], punch: [{ at: c.p_porcentagem, s: 1.0 }, { at: c.p_iguais, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Brn p={prog(t, c.p_iguais - 0.35, 0.25)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="FALTOU ESCREVER" size={70} />,
    },
    {
      id: "4 enquanto esta bem", a: t4, b: t5, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_bem], punch: [{ at: c.v_bem, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mal p={0} /></g><Personagem t={t} x={340} y={FLOOR} s={0.9} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={gesto(t, 4, 12, 150)} /><Personagem t={t} x={740} y={FLOOR} s={0.9} v={NAM} seed={4} humor="feliz" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="ENQUANTO ESTÁ BEM" size={62} />,
    },
    {
      id: "5 um quer sair", a: t5, b: t6, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.v_sair], punch: [{ at: c.v_sair, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mal p={prog(t, c.v_sair - 0.7, 1.4, ease.inOut)} /></g><Personagem t={t} x={340} y={FLOOR} s={0.9} v={CLI} seed={2} humor="triste" olhar={0.6} /><Personagem t={t} x={740} y={FLOOR} s={0.9} v={NAM} seed={4} humor="triste" olhar={0.6} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="UM QUER SAIR" cor="red" size={76} />,
    },
    {
      id: "6 tres perguntas", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_perguntas, c.a_entrada, c.a_parcelas, c.a_casados], punch: [{ at: c.a_perguntas, s: 1.0 }, { at: c.a_entrada, s: 1.0 }, { at: c.a_parcelas, s: 1.0 }, { at: c.a_casados, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 660)"><Tpq n={(t > c.a_entrada - 0.4 ? 1 : 0) + (t > c.a_parcelas - 0.4 ? 1 : 0) + (t > c.a_casados - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="TRÊS PERGUNTAS" size={74} />,
    },
    {
      id: "7 uniao estavel", a: t7, b: t8, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_estavel, c.a_advogado], punch: [{ at: c.a_estavel, s: 1.0 }, { at: c.a_advogado, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t7} x={540} y={560}><g transform="scale(0.98)"><Cartao k="UNIÃO ESTÁVEL?" on={false} s={76} /></g></Pop><Pop t={t} at={c.a_advogado - 0.35} x={540} y={785}><g transform="scale(0.94)"><Cartao k="ADVOGADO" on={true} s={100} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="ESSA CONTA MUDA" size={68} />,
    },
    {
      id: "8 no cartorio", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_cartorio, c.a_setenta], punch: [{ at: c.a_cartorio, s: 1.0 }, { at: c.a_setenta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 668)"><Dvs n={(t > c.a_setenta - 0.3 ? 1 : 0) + (t > c.a_setenta + 0.75 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="LEVE AO CARTÓRIO" cor="green" size={64} />,
    },
    {
      id: "9 guardem", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_comprovantes], punch: [{ at: c.a_comprovantes, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 674)"><Psc n={Math.floor(3 * prog(t, c.a_comprovantes - 1.0, 0.9, ease.linear) + 0.05)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="GUARDEM TUDO" cor="green" size={76} />,
    },
    {
      id: "10 escreva a divisao", a: t10, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_divide, c.d_divisao], punch: [{ at: c.d_divide, s: 1.0 }, { at: c.d_divisao, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 668)"><Dvs n={(t > c.d_divide - 0.3 ? 1 : 0) + (t > c.d_divisao - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={340} y={FLOOR} s={0.9} v={CLI} seed={2} humor="feliz" olhar={0.6} /><Personagem t={t} x={740} y={FLOOR} s={0.9} v={NAM} seed={4} humor="feliz" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="ESCREVA A DIVISÃO" cor="green" size={62} />,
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
