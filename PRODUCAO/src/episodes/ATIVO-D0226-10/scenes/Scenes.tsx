import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { ease, prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, type Clima, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0226-10 — "O favor na escritura" (grade 26/02/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * O pedido do dono → venda 500, escritura 300, resto por fora → comprador sorri → conta guardada → lucro de papel e imposto → valor real e contador → alguém paga.
 * Cena, personagens e valores fictícios; conta simplificada, sem isenções nem redutores.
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
/** Escritura com valor: `v` texto, `m` "alerta" | "ok" | "neutro". */
export const Esr: React.FC<{ v: string; m?: "alerta" | "ok" | "neutro" }> = ({ v, m = "neutro" }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-190 -215 H130 L190 -155 V215 H-190 Z" fill="#F4F4F2" /><path d="M130 -215 V-155 H190" fill="none" strokeWidth={10} /><Tx y={-104} s={64} cor={INK}>escritura</Tx><path d="M-120 -56 H120 M-120 -16 H70" strokeWidth={11} stroke="#C9CDD4" /><rect x={-160} y={30} width={320} height={130} rx={22} fill={m === "ok" ? A.hex : m === "alerta" ? DS.cor.alerta.hex : "#C9CDD4"} strokeWidth={11} /><Tx y={118} s={72} cor={INK}>{v}</Tx></g>;
/** Venda, escritura e por fora: `n` 0–3. */
export const Dif: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["venda", "500 mil", "#F4F4F2"], ["escritura", "300 mil", "#F4F4F2"], ["por fora", "200 mil", DS.cor.alerta.hex]] as [string, string, string][]).map(([x, v, f], i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-146 + i * 146})`} opacity={on ? 1 : 0.35}><rect x={-345} y={-62} width={690} height={124} rx={26} fill={on ? f : "#59606E"} /><Tx x={-160} y={22} s={60} cor={on ? INK : "#C9CDD4"}>{x}</Tx><Tx x={180} y={24} s={70} cor={on ? INK : "#C9CDD4"}>{v}</Tx></g>; })}</g>;
/** Gaveta com a pasta do comprador: `p` 0–1 fechando. */
export const Gvt: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform={`translate(0 ${-120 + 130 * p})`}><path d="M-190 -90 H-60 L-30 -124 H190 V150 H-190 Z" fill={DS.cor.alerta.hex} /><Tx y={0} s={56} cor={INK}>200 mil</Tx></g><rect x={-270} y={30} width={540} height={180} rx={22} fill="#59606E" /><rect x={-185} y={66} width={370} height={84} rx={14} fill="#F4F4F2" strokeWidth={10} /><Tx y={126} s={54} cor={INK}>comprador</Tx><path d="M-50 182 H50" strokeWidth={17} stroke="#C9CDD4" /></g>;
/** Conta da revenda: `n` 0–3 linhas. */
export const Qdr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-215} width={690} height={430} rx={30} fill="#F4F4F2" />{([["revende por", "500"], ["no papel, pagou", "300"], ["lucro de papel", "200"]] as [string, string][]).map(([x, v], i) => <g key={x} transform={`translate(0 ${-110 + i * 130})`} opacity={n > i ? 1 : 0.18}>{i === 2 ? <rect x={-316} y={-64} width={632} height={112} rx={20} fill={DS.cor.alerta.hex} strokeWidth={10} /> : null}<Tx x={-90} y={12} s={50} cor={INK}>{x}</Tx><Tx x={236} y={16} s={70} cor={INK}>{v}</Tx></g>)}<path d="M-300 62 H300" strokeWidth={9} /></g>;
/** Envelope por fora: `p` 0–1 conta saindo, `o` opacidade do envelope. */
export const Evl: React.FC<{ p: number; o?: number; txt?: string }> = ({ p, o = 1, txt = "por fora" }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={o}><path d="M-230 -70 L0 -230 L230 -70 V190 H-230 Z" fill="#59606E" /></g>{p > 0.02 ? <g transform={`translate(0 ${90 - 210 * p})`}><rect x={-160} y={-110} width={320} height={230} rx={16} fill={DS.cor.alerta.hex} /><Tx y={-30} s={60} cor={INK}>a conta</Tx><Tx y={46} s={60} cor={INK}>chegou</Tx></g> : null}<g opacity={o}><path d="M-230 -70 L0 90 L230 -70 V190 H-230 Z" fill="#8E9096" /><Tx y={156} s={54} cor={INK}>{txt}</Tx></g></g>;
/** Calculadora: `p` 0–1 visor. */
export const Clc: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-165} y={-215} width={330} height={430} rx={34} fill="#59606E" /><rect x={-125} y={-175} width={250} height={96} rx={14} fill={p > 0.5 ? A.hex : "#F4F4F2"} strokeWidth={10} /><Tx y={-106} s={62} cor={INK}>{p > 0.5 ? "certo" : "?"}</Tx>{[0, 1, 2].map((r) => [0, 1, 2].map((k) => <rect key={`${r}${k}`} x={-125 + k * 88} y={-46 + r * 82} width={72} height={62} rx={14} fill={r === 2 && k === 2 ? A.hex : "#F4F4F2"} strokeWidth={9} />))}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_quinhentos - 1.2;
  const t3 = c.p_todo - 0.7;
  const t4 = c.p_sorri - 1.2;
  const t5 = c.v_guardada - 1.4;
  const t6 = c.a_conta - 1.0;
  const t7 = c.a_imposto - 0.9;
  const t8 = c.a_briga - 0.6;
  const t9 = c.a_bronca - 1.0;
  const t10 = c.a_real - 1.4;
  const t11 = c.a_contador - 1.8;
  const t12 = c.d_escondido - 0.5;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 o favor", a: 0, b: t2, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.h_favor, c.h_menor], punch: [{ at: c.h_favor, s: 1.0 }, { at: c.h_menor, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 668)"><Esr v={t > c.h_menor - 0.1 ? "300 mil" : "500 mil"} m={t > c.h_menor - 0.1 ? "alerta" : "neutro"} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={gesto(t, 0, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="SÓ UM FAVOR" cor="red" size={76} />,
      flash: c.h_menor - 0.05,
    },
    {
      id: "2 tres valores", a: t2, b: t3, clima: "dados", vin: 0.8, push: 0.015, hits: [c.t_quinhentos, c.t_trezentos, c.t_fora], punch: [{ at: c.t_quinhentos, s: 1.0 }, { at: c.t_trezentos, s: 1.0 }, { at: c.t_fora, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 662)"><Dif n={(t > c.t_quinhentos - 0.2 ? 1 : 0) + (t > c.t_trezentos - 0.2 ? 1 : 0) + (t > c.t_fora - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="A CONTA DELE" size={74} />,
    },
    {
      id: "3 todo mundo faz", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_todo], punch: [{ at: c.p_todo, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={98}>Todo mundo</Tx><Tx y={80} s={98}>faz isso.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="O DONO INSISTE" cor="red" size={70} />,
    },
    {
      id: "4 o comprador sorri", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_sorri, c.p_imposto], punch: [{ at: c.p_sorri, s: 1.0 }, { at: c.p_imposto, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={590}><g transform="scale(0.98)"><Cartao k="IMPOSTO MENOR" on={false} s={74} /></g></Pop><Pop t={t} at={c.p_imposto + 0.6} x={540} y={770}><g transform="scale(0.72)"><Cartao k="SÓ HOJE" on={true} s={96} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="ELE ATÉ SORRI" size={74} />,
    },
    {
      id: "5 conta guardada", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_guardada], punch: [{ at: c.v_guardada, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 676)"><Gvt p={prog(t, c.v_guardada - 0.4, 0.5, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="A CONTA FICA GUARDADA" cor="red" size={52} />,
    },
    {
      id: "6 lucro de papel", a: t6, b: t7, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_conta, c.a_revende, c.a_lucrou], punch: [{ at: c.a_conta, s: 1.0 }, { at: c.a_revende, s: 1.0 }, { at: c.a_lucrou, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Qdr n={(t > c.a_revende - 0.2 ? 1 : 0) + (t > c.a_revende + 1.6 ? 1 : 0) + (t > c.a_lucrou - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="NO DIA DA REVENDA" size={62} />,
    },
    {
      id: "7 o imposto", a: t7, b: t8, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_imposto], punch: [{ at: c.a_imposto, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t7} x={540} y={590}><g transform="scale(0.98)"><Cartao k="IMPOSTO DE ATÉ" on={false} s={74} /></g></Pop><Pop t={t} at={c.a_imposto + 0.5} x={540} y={775}><g transform="scale(0.86)"><Cartao k="R$ 30 MIL" on={true} s={102} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="SOBRE UM LUCRO FALSO" cor="red" size={54} />,
    },
    {
      id: "8 na briga", a: t8, b: t9, clima: "conflito", vin: 0.74, push: 0.015, hits: [c.a_briga], punch: [{ at: c.a_briga, s: 1.0 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 650)"><Evl p={0} o={1 - 0.8 * prog(t, c.a_briga + 1.6, 1.0)} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="E SE DER BRIGA?" cor="red" size={68} />,
    },
    {
      id: "9 sem bronca", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_bronca], punch: [{ at: c.a_bronca, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={96}>Com isso eu</Tx><Tx y={80} s={96}>não ajudo.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="RESPONDA COM CALMA" cor="green" size={58} />,
    },
    {
      id: "10 valor real", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_real], punch: [{ at: c.a_real, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 668)"><Esr v="500 mil" m={t > c.a_real - 0.2 ? "ok" : "neutro"} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="O VALOR REAL" cor="green" size={74} />,
    },
    {
      id: "11 o contador", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_contador], punch: [{ at: c.a_contador, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 668)"><Clc p={prog(t, c.a_contador - 0.2, 0.2)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="CHAME UM CONTADOR" size={60} />,
    },
    {
      id: "12 alguem paga", a: t12, b: tFim, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.d_escondido, c.d_pagar], punch: [{ at: c.d_escondido, s: 1.0 }, { at: c.d_pagar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 690)"><Evl p={prog(t, c.d_pagar - 0.9, 0.5, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="ALGUÉM PAGA" cor="red" size={78} />,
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
