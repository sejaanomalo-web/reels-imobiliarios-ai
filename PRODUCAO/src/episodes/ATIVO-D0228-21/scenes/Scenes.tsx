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
 * ATIVO-D0228-21 — "O FGTS que sumiu" (grade 28/02/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Vinte viram oito → somou o total → empréstimo rápido → saldo preso → total não é livre → duas perguntas → extrato → só o livre → banco → antes da visita → preso não paga entrada.
 * Cena, valores e personagens fictícios; nenhuma empresa citada. Fontes na Parte A do roteiro.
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
/** Celular com o saldo: `p` 0–1 cai de 20 para 8 mil. */
export const Cfg: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-190} width={600} height={390} rx={40} fill="#59606E" /><rect x={-262} y={-154} width={524} height={318} rx={20} fill="#F4F4F2" strokeWidth={10} /><Tx y={-72} s={66} cor={INK}>FGTS</Tx><rect x={-220} y={-24} width={440} height={150} rx={24} fill={p > 0.5 ? DS.cor.alerta.hex : A.hex} strokeWidth={11} /><Tx y={84} s={98} cor={INK}>{`${Math.round(20 - 12 * p)} mil`}</Tx></g>;
/** Soma no papel: `n` 0–3 linhas. */
export const Smr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-290 -205 H290 V244 H-290 Z" fill="#F4F4F2" />{([["guardado", "30 mil"], ["+ FGTS", "20 mil"], ["entrada", "50 mil"]] as [string, string][]).map(([x, y], i) => n > i ? <g key={x} transform={`translate(0 ${-118 + i * 136})`}>{i === 2 ? <rect x={-262} y={-58} width={524} height={116} rx={20} fill={A.hex} strokeWidth={10} /> : null}<Tx x={-120} y={20} s={58} cor={INK}>{x}</Tx><Tx x={140} y={20} s={62} cor={INK}>{y}</Tx></g> : null)}<path d="M-250 82 H250" strokeWidth={0} stroke="none" /></g>;
/** Empréstimo rápido no celular: `p` 0–1. */
export const Emr: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-150} y={-220} width={300} height={430} rx={42} fill="#59606E" /><rect x={-120} y={-182} width={240} height={350} rx={18} fill="#F4F4F2" strokeWidth={10} /><path d="M20 -160 L-52 -46 H0 L-20 50 L56 -76 H4 Z" fill={A.hex} strokeWidth={11} /><Tx y={122} s={50} cor={INK}>na hora</Tx><g transform={`translate(${-262 + 20 * (1 - p)} -20) scale(${p})`}><circle r={78} fill={A.hex} /><Tx y={22} s={60} cor={INK}>R$</Tx></g><g transform={`translate(${262 - 20 * (1 - p)} -20) scale(${p})`}><circle r={78} fill="#C9CDD4" /><path d="M-32 34 V-10 H32 V34 Z M0 -10 V34 M-20 -26 Q0 -44 0 -12 Q0 -44 20 -26" fill="none" strokeWidth={10} /></g></g>;
/** Cadeado (~120 × 150). */
const Cdd: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`} stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-36 -10 V-46 Q-36 -84 0 -84 Q36 -84 36 -46 V-10" fill="none" stroke={INK} strokeWidth={32} /><path d="M-36 -10 V-46 Q-36 -84 0 -84 Q36 -84 36 -46 V-10" fill="none" stroke="#C9CDD4" strokeWidth={14} /><rect x={-60} y={-14} width={120} height={96} rx={16} fill={DS.cor.alerta.hex} /><circle cy={26} r={12} fill={INK} stroke="none" /><path d="M0 30 V52" strokeWidth={11} /></g>;
/** Saldo em barra com a parte presa: `p` 0–1. */
export const Brr: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-340} y={-60} width={680} height={150} rx={30} fill={A.hex} /><path d={`M${340 - 400 * p} -60 H310 Q340 -60 340 -30 V60 Q340 90 310 90 H${340 - 400 * p} Z`} fill="#8E9096" opacity={p > 0.03 ? 1 : 0} /><Tx x={-200} y={40} s={64} cor={INK}>livre</Tx>{p > 0.6 ? <g transform="translate(150 30)"><Cdd s={1.35} /></g> : null}<Tx x={150} y={170} s={56} cor="#F4F4F2">{p > 0.6 ? "preso" : " "}</Tx></g>;
/** Total e livre: `n` 0–2. */
export const Tlv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["total", "20 mil"], ["livre", "8 mil"]] as [string, string][]).map(([x, y], i) => { const on = n > i; return <g key={x} transform={`translate(${-182 + i * 364} 0)`} opacity={on ? 1 : 0.4}><rect x={-164} y={-150} width={328} height={300} rx={32} fill={on ? (i ? A.hex : "#F4F4F2") : "#59606E"} /><Tx y={-40} s={74} cor={on ? INK : "#C9CDD4"}>{x}</Tx><path d="M-100 -4 H100" strokeWidth={9} /><Tx y={94} s={78} cor={on ? INK : "#C9CDD4"}>{y}</Tx></g>; })}</g>;
/** Duas perguntas: `n` 0–2. */
export const Dpg: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["vai usar o FGTS?", "já adiantou o saque?"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-96 + i * 192})`}><rect x={-345} y={-80} width={690} height={160} rx={34} fill={on ? (i ? A.hex : "#F4F4F2") : "#59606E"} /><Tx y={24} s={64} cor={on ? INK : "#C9CDD4"}>{x}</Tx></g>; })}</g>;
/** Extrato: `n` 1–3 linhas acesas. */
export const Ext: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-320} y={-215} width={640} height={430} rx={34} fill="#F4F4F2" /><Tx y={-132} s={56} cor={INK}>extrato</Tx>{([["total", "20 mil"], ["bloqueado", "12 mil"]] as [string, string][]).map(([x, y], i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-36 + i * 136})`} opacity={on ? 1 : 0.45}><rect x={-284} y={-58} width={568} height={116} rx={20} fill={on && i ? DS.cor.alerta.hex : "#C9CDD4"} strokeWidth={10} /><Tx x={-120} y={20} s={56} cor={INK}>{x}</Tx><Tx x={174} y={20} s={56} cor={INK}>{y}</Tx></g>; })}</g>;
/** Entrada primeiro, visita depois: `n` 0–2. */
export const Evs: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-60 0 H60 M34 -30 L64 0 L34 30" fill="none" strokeWidth={18} stroke={A.hex} />{["entrada", "visita"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(${-210 + i * 420} 0)`} opacity={on ? 1 : 0.4}><circle r={128} fill={on ? (i ? "#F4F4F2" : A.hex) : "#59606E"} />{i ? <path d="M-64 0 L0 -64 L64 0 V62 H-64 Z M-18 62 V16 H18 V62" fill="none" strokeWidth={15} /> : <Tx y={34} s={96} cor={INK}>R$</Tx>}<Tx y={200} s={62} cor="#F4F4F2">{x}</Tx></g>; })}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_total - 2.2;
  const t3 = c.p_emprestimo - 2.5;
  const t4 = c.p_presa - 2.2;
  const t5 = c.v_total - 0.5;
  const t6 = c.a_perguntas - 2.5;
  const t7 = c.a_extrato - 2.0;
  const t8 = c.a_livre - 1.1;
  const t9 = c.a_banco - 0.8;
  const t10 = c.a_visita - 1.7;
  const t11 = c.d_preso - 0.45;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 vinte viram oito", a: 0, b: t2, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.h_vinte, c.h_oito], punch: [{ at: c.h_vinte, s: 1.0 }, { at: c.h_oito, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cfg p={prog(t, c.h_oito - 0.5, 0.45, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={gesto(t, 0, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="A ENTRADA ENCOLHEU" cor="red" size={56} />,
      flash: c.h_oito - 0.05,
    },
    {
      id: "2 somou o total", a: t2, b: t3, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_total, c.t_somou], punch: [{ at: c.t_total, s: 1.0 }, { at: c.t_somou, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 646)"><Smr n={1 + (t > c.t_total - 0.3 ? 1 : 0) + (t > c.t_somou - 0.1 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="ELE SOMOU TUDO" size={66} />,
    },
    {
      id: "3 emprestimo rapido", a: t3, b: t4, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_emprestimo], punch: [{ at: c.p_emprestimo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Emr p={prog(t, c.p_emprestimo - 0.4, 0.4, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="NO ANO PASSADO" size={68} />,
    },
    {
      id: "4 ficou presa", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_presa], punch: [{ at: c.p_presa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 630)"><Brr p={prog(t, c.p_presa - 0.8, 0.6, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="UMA PARTE PRESA" cor="red" size={64} />,
    },
    {
      id: "5 total e livre", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_total, c.v_livre], punch: [{ at: c.v_total, s: 1.0 }, { at: c.v_livre, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 660)"><Tlv n={(t > c.v_total - 0.3 ? 1 : 0) + (t > c.v_livre - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="NÃO É IGUAL" size={78} />,
    },
    {
      id: "6 duas perguntas", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_perguntas, c.a_usar, c.a_adiantou], punch: [{ at: c.a_perguntas, s: 1.0 }, { at: c.a_usar, s: 1.0 }, { at: c.a_adiantou, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 656)"><Dpg n={(t > c.a_usar - 0.4 ? 1 : 0) + (t > c.a_adiantou - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="DUAS PERGUNTAS" size={66} />,
    },
    {
      id: "7 o extrato", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_extrato, c.a_bloqueado], punch: [{ at: c.a_extrato, s: 1.0 }, { at: c.a_bloqueado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 668)"><Ext n={(t > c.a_extrato - 0.2 ? 1 : 0) + (t > c.a_bloqueado - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="ABRA O EXTRATO" size={66} />,
    },
    {
      id: "8 so o livre", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_livre], punch: [{ at: c.a_livre, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={590}><g transform="scale(0.98)"><Cartao k="8 MIL" on={false} s={130} /></g></Pop><Pop t={t} at={c.a_livre - 0.4} x={540} y={775}><g transform="scale(0.92)"><Cartao k="SÓ O LIVRE" on={true} s={96} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="CONTE SÓ COM ISTO" cor="green" size={60} />,
    },
    {
      id: "9 o banco confirma", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_banco], punch: [{ at: c.a_banco, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={86}>Ele pode usar?</Tx><Tx y={80} s={86}>Quanto?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="CONFIRME NO BANCO" cor="green" size={60} />,
    },
    {
      id: "10 antes da visita", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_visita], punch: [{ at: c.a_visita, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 640)"><Evs n={(t > c.a_visita - 1.4 ? 1 : 0) + (t > c.a_visita - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="NESSA ORDEM" cor="green" size={74} />,
    },
    {
      id: "11 preso nao paga", a: t11, b: tFim, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_preso, c.d_entrada], punch: [{ at: c.d_preso, s: 1.0 }, { at: c.d_entrada, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={590}><g transform="scale(0.98)"><Cartao k="DINHEIRO PRESO" on={false} s={68} /></g></Pop><Pop t={t} at={c.d_entrada - 0.6} x={540} y={775}><g transform="scale(0.96)"><Cartao k="NÃO PAGA ENTRADA" on={true} s={60} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="GUARDE ESTA FRASE" cor="green" size={60} />,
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
