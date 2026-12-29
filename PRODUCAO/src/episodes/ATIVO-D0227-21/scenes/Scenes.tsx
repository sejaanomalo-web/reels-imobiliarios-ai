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
 * ATIVO-D0227-21 — "A comissão caiu" (grade 27/02/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Dinheiro na conta → televisão e jantar → dois meses sem venda → cobrança → dinheiro até a próxima → três potes na ordem → atende sem desespero.
 * Cena e personagens fictícios; sem porcentagem nem cálculo de imposto. Fontes na Parte A do roteiro.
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
/** Celular com a comissão: `m` 0–1 metade indo embora. */
export const Clr: React.FC<{ m: number }> = ({ m }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-190} width={600} height={380} rx={40} fill="#59606E" /><rect x={-262} y={-154} width={524} height={308} rx={20} fill="#F4F4F2" strokeWidth={10} /><Tx y={-72} s={66} cor={INK}>comissão</Tx><rect x={-220} y={-20} width={440} height={120} rx={24} fill="#C9CDD4" strokeWidth={11} /><rect x={-214} y={-14} width={428 * (1 - 0.5 * m)} height={108} rx={20} fill={A.hex} strokeWidth={0} stroke="none" /><Tx x={-96} y={68} s={72} cor={INK}>R$</Tx>{m > 0.5 ? <Tx x={112} y={66} s={52} cor={INK}>já foi</Tx> : null}</g>;
/** Televisão e jantar: `n` 0–2. */
export const Gst: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1].map((i) => { const on = n > i; return <g key={i} transform={`translate(${-185 + i * 370} 0)`} opacity={on ? 1 : 0.4}><rect x={-168} y={-180} width={336} height={360} rx={30} fill={on ? "#F4F4F2" : "#59606E"} />{i ? <><circle cy={-30} r={88} fill="#C9CDD4" /><circle cy={-30} r={50} fill={on ? A.hex : "#8E9096"} strokeWidth={9} /><path d="M-126 -110 V50 M126 -110 V50" strokeWidth={15} /></> : <><rect x={-122} y={-118} width={244} height={150} rx={14} fill={on ? A.hex : "#8E9096"} /><path d="M-60 58 H60 M0 34 V56" strokeWidth={15} /></>}<Tx y={140} s={60} cor={on ? INK : "#C9CDD4"}>{i ? "jantar" : "televisão"}</Tx></g>; })}</g>;
/** Dois meses sem venda: `n` 0–2. */
export const Msv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["mês 1", "mês 2"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(${-180 + i * 360} 0)`} opacity={on ? 1 : 0.4}><rect x={-158} y={-160} width={316} height={350} rx={28} fill="#F4F4F2" /><path d="M-158 -76 H158 M-80 -192 V-130 M80 -192 V-130" strokeWidth={14} /><Tx y={-4} s={62} cor={INK}>{x}</Tx><rect x={-124} y={40} width={248} height={104} rx={20} fill={on ? DS.cor.alerta.hex : "#C9CDD4"} strokeWidth={10} /><Tx y={110} s={54} cor={INK}>0 venda</Tx></g>; })}</g>;
/** Cobrança esquecida saindo do envelope: `p` 0–1. */
export const Cbr: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-230 -50 L0 -200 L230 -50 V200 H-230 Z" fill="#59606E" /><g transform={`translate(0 ${90 - 200 * p})`}><rect x={-175} y={-110} width={350} height={240} rx={16} fill={DS.cor.alerta.hex} /><Tx y={-22} s={72} cor={INK}>imposto</Tx><Tx y={48} s={52} cor={INK}>vence hoje</Tx></g><path d="M-230 -50 L0 100 L230 -50 V200 H-230 Z" fill="#8E9096" /></g>;
/** Dinheiro que precisa chegar à próxima venda: `p` 0–1 andando. */
export const Pnt: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-290 40 H290" strokeWidth={20} stroke="#59606E" /><path d={`M-290 40 H${-290 + 580 * p}`} strokeWidth={20} stroke={A.hex} />{[-290, -97, 97, 290].map((x, i) => <circle key={x} cx={x} cy={40} r={i % 3 ? 20 : 32} fill={-290 + 580 * p >= x - 6 ? A.hex : "#C9CDD4"} />)}<Tx x={-236} y={136} s={56} cor="#F4F4F2">esta venda</Tx><Tx x={222} y={136} s={56} cor="#F4F4F2">a próxima</Tx><g transform={`translate(${-290 + 580 * p} -80)`}><circle r={74} fill={A.hex} /><Tx y={24} s={66} cor={INK}>R$</Tx></g></g>;
/** Três potes em ordem: `n` nível de cada um 0–1, `g` 0–1 brilho do terceiro. */
export const Pts: React.FC<{ n: [number, number, number]; g?: number }> = ({ n, g = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["imposto", "3 meses", "gastar"].map((x, i) => { const v = n[i]!; return <g key={x} transform={`translate(${-242 + i * 242} 0)`}>{i === 2 && g > 0.02 ? <circle r={150} cy={10} fill={aa(0.22 * g)} stroke="none" /> : null}<path d="M-88 -110 H88 V-80 Q104 -60 104 -30 V150 Q104 184 70 184 H-70 Q-104 184 -104 150 V-30 Q-104 -60 -88 -80 Z" fill="#F4F4F2" /><rect x={-94} y={174 - 190 * v} width={188} height={190 * v} rx={18} fill={A.hex} stroke="none" strokeWidth={0} /><rect x={-104} y={-158} width={208} height={54} rx={16} fill="#59606E" /><circle cy={-28} r={34} fill={v > 0.5 ? A.hex : "#C9CDD4"} strokeWidth={9} /><Tx y={-10} s={48} cor={INK}>{String(i + 1)}</Tx><Tx y={240} s={50} cor="#F4F4F2">{x}</Tx></g>; })}</g>;
/** Quem pagou: `n` 0–2. */
export const Qpg: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["pessoa", "conta já no mês seguinte"], ["empresa", "veja o que já descontou"]] as [string, string][]).map(([x, y], i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-106 + i * 214})`} opacity={on ? 1 : 0.4}><rect x={-345} y={-92} width={690} height={184} rx={34} fill={on ? (i ? "#F4F4F2" : A.hex) : "#59606E"} /><Tx y={-14} s={70} cor={on ? INK : "#C9CDD4"}>{x}</Tx><Tx y={52} s={48} cor={on ? INK : "#C9CDD4"}>{y}</Tx></g>; })}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_televisao - 0.7;
  const t3 = c.p_venda - 1.3;
  const t4 = c.p_cobranca - 0.8;
  const t5 = c.v_salario - 1.2;
  const t6 = c.v_proxima - 1.3;
  const t7 = c.a_potes - 2.0;
  const t8 = c.a_pessoa - 1.2;
  const t9 = c.a_contador - 1.2;
  const t10 = c.a_segundo - 0.5;
  const t11 = c.a_terceiro - 0.5;
  const t12 = c.d_guarda - 0.5;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 a comissao caiu", a: 0, b: t2, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.h_comissao, c.h_dono], punch: [{ at: c.h_comissao, s: 1.0 }, { at: c.h_dono, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Clr m={prog(t, c.h_dono - 0.9, 0.5, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, 0, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="A COMISSÃO CAIU" cor="green" size={66} />,
      flash: c.h_dono - 0.05,
    },
    {
      id: "2 televisao e jantar", a: t2, b: t3, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.t_televisao, c.t_jantar], punch: [{ at: c.t_televisao, s: 1.0 }, { at: c.t_jantar, s: 1.0 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 650)"><Gst n={(t > c.t_televisao - 0.2 ? 1 : 0) + (t > c.t_jantar - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="MERECIDO" cor="green" size={84} />,
    },
    {
      id: "3 sem venda", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_venda], punch: [{ at: c.p_venda, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 670)"><Msv n={(t > c.p_venda - 1.0 ? 1 : 0) + (t > c.p_venda - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="DOIS MESES DEPOIS" cor="red" size={60} />,
    },
    {
      id: "4 a cobranca", a: t4, b: t5, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_cobranca], punch: [{ at: c.p_cobranca, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 676)"><Cbr p={prog(t, c.p_cobranca - 0.3, 0.45, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="NINGUÉM LEMBRAVA" cor="red" size={60} />,
    },
    {
      id: "5 nao e salario", a: t5, b: t6, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.v_salario], punch: [{ at: c.v_salario, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t5} x={540} y={590}><g transform="scale(0.98)"><Cartao k="COMISSÃO" on={false} s={112} /></g></Pop><Pop t={t} at={c.v_salario - 0.7} x={540} y={775}><g transform="scale(0.9)"><Cartao k="NÃO É SALÁRIO" on={true} s={74} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="PENSE ASSIM" size={76} />,
    },
    {
      id: "6 ate a proxima", a: t6, b: t7, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.v_proxima], punch: [{ at: c.v_proxima, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 640)"><Pnt p={prog(t, c.v_proxima - 1.0, 1.2, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="PRECISA DURAR" cor="green" size={70} />,
    },
    {
      id: "7 tres potes", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_potes, c.a_imposto], punch: [{ at: c.a_potes, s: 1.0 }, { at: c.a_imposto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 640)"><Pts n={[prog(t, c.a_imposto - 0.4, 0.5, ease.inOut), 0, 0]} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="TRÊS POTES" size={80} />,
    },
    {
      id: "8 quem pagou", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_pessoa], punch: [{ at: c.a_pessoa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Qpg n={(t > c.a_pessoa - 0.2 ? 1 : 0) + (t > c.a_pessoa + 0.8 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="QUEM PAGOU VOCÊ?" size={62} />,
    },
    {
      id: "9 o contador", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_contador], punch: [{ at: c.a_contador, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={98}>Quanto eu</Tx><Tx y={80} s={98}>separo?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="PERGUNTE AO CONTADOR" cor="green" size={52} />,
    },
    {
      id: "10 segundo pote", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_segundo, c.a_contas], punch: [{ at: c.a_segundo, s: 1.0 }, { at: c.a_contas, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 640)"><Pts n={[1, prog(t, c.a_segundo + 0.6, 2.6, ease.inOut), 0]} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="MESES SEM VENDA" size={66} />,
    },
    {
      id: "11 terceiro pote", a: t11, b: t12, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_terceiro, c.a_culpa], punch: [{ at: c.a_terceiro, s: 1.0 }, { at: c.a_culpa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 640)"><Pts n={[1, 1, prog(t, c.a_terceiro, 0.6, ease.inOut)]} g={prog(t, c.a_culpa - 0.5, 0.4)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="SÓ O TERCEIRO" cor="green" size={70} />,
    },
    {
      id: "12 sem desespero", a: t12, b: tFim, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_guarda, c.d_desespero], punch: [{ at: c.d_guarda, s: 1.0 }, { at: c.d_desespero, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={590}><g transform="scale(0.98)"><Cartao k="GUARDE PRIMEIRO" on={false} s={64} /></g></Pop><Pop t={t} at={c.d_desespero - 0.9} x={540} y={775}><g transform="scale(0.96)"><Cartao k="ATENDA COM CALMA" on={true} s={60} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="SEM DESESPERO" cor="green" size={70} />,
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
