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
 * ATIVO-D0307-21 — "A parcela barata que custa mais" (grade 07/03/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Duas etiquetas → exemplo → uma cai, a outra fica → SAC e Price → juro no fim → para quem serve cada uma → duas simulações → tabela de três linhas → cruzamento → pergunta → a etiqueta e a sombra do total.
 * Exemplo: 300 mil reais, 360 meses, 0,9% ao mês, sem correção, seguros e tarifas (SAC: 3.533 → 841, total 787 mil; Price: 2.812, total 1,012 milhão; cruzam no mês 98).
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
/** Duas etiquetas para a mesma casa: `n` 0–2 acende; `q` 0–1 o acréscimo. */
export const Det: React.FC<{ n: number; q: number }> = ({ n, q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["3.500", "#C9CDD4"], ["2.800", A.hex]] as [string, string][]).map(([x, cor], i) => <g key={x} transform={`translate(${-178 + i * 356} -50)`} opacity={n > i ? 1 : 0.35}><path d="M-160 -50 L-100 -130 H100 L160 -50 V130 H-160 Z" fill={cor} /><circle cy={-86} r={17} fill="#F4F4F2" strokeWidth={9} /><Tx y={24} s={92} cor={INK}>{x}</Tx><Tx y={94} s={44} cor={INK}>por mês</Tx></g>)}{q > 0.03 ? <g transform={`translate(178 ${150 + 50 * (1 - q)})`} opacity={q}><rect x={-166} y={-54} width={332} height={108} rx={22} fill={DS.cor.alerta.hex} /><Tx y={19} s={54} cor={INK}>+200 mil</Tx></g> : null}</g>;
/** O exemplo em três linhas (`n` 0–3). */
export const Exm: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["R$ 300 mil", "30 anos", "juro igual"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-140 + i * 128})`}><rect x={-300} y={-54} width={600} height={108} rx={28} fill={on ? (i === 2 ? A.hex : "#F4F4F2") : "#59606E"} /><Tx y={23} s={68} cor={on ? INK : "#C9CDD4"}>{x}</Tx></g>; })}<Tx y={222} s={40} cor="#F4F4F2">exemplo: 0,9% ao mês, sem taxas</Tx></g>;
/** Uma cai, a outra fica: `a` e `b` 0–1 desenham; `x` 0–1 marca o cruzamento. */
export const Grf: React.FC<{ a: number; b: number; x?: number }> = ({ a, b, x = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-205} width={690} height={410} rx={30} fill="#F4F4F2" /><path d="M-290 -160 V150 H300" fill="none" strokeWidth={10} stroke="#8E9096" /><path d="M-280 -128 L290 128" fill="none" stroke={A.hex} strokeWidth={24} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - a)} opacity={a > 0.02 ? 1 : 0} /><path d="M-280 -59 H290" fill="none" stroke="#2A3B63" strokeWidth={20} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - b)} opacity={b > 0.02 ? 1 : 0} />{x < 0.05 ? <><Tx x={-150} y={-138} s={50} cor={INK}>{a > 0.05 ? "3.500" : " "}</Tx><Tx x={212} y={-84} s={50} cor={INK}>{b > 0.6 ? "2.800" : " "}</Tx></> : <g opacity={x}><circle cx={-126} cy={-59} r={30} fill={DS.cor.alerta.hex} /><path d="M-126 -20 V146" strokeWidth={9} strokeDasharray="18 16" stroke="#59606E" /><Tx x={34} y={-112} s={56} cor={INK}>8 anos</Tx></g>}<Tx x={0} y={194} s={36} cor={INK}>30 anos</Tx></g>;
/** SAC e Price com o desenho de cada uma (`n` 0–3). */
export const Nms: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["SAC", "Price"].map((x, i) => { const on = n > i, m = i === 1 && n > 2; return <g key={x} transform={`translate(${-178 + i * 356} -20)`} opacity={on ? 1 : 0.35}><rect x={-160} y={-180} width={320} height={300} rx={30} fill={m ? A.hex : "#F4F4F2"} /><Tx y={-78} s={92} cor={INK}>{x}</Tx><path d={i ? "M-104 24 H104" : "M-104 -28 H-52 V4 H0 V36 H52 V68 H104"} fill="none" strokeWidth={20} stroke={i ? "#2A3B63" : INK} /></g>; })}{n > 2 ? <g transform="translate(178 168)"><rect x={-166} y={-46} width={332} height={92} rx={22} fill="#F4F4F2" /><Tx y={17} s={46} cor={INK}>1º mês menor</Tx></g> : null}</g>;
/** O juro no fim, em barras: `p` 0–1. */
export const Jrf: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-300 190 H300" stroke="#F4F4F2" strokeWidth={14} />{([["SAC", 487, "#C9CDD4", "487 mil"], ["Price", 712, DS.cor.alerta.hex, "712 mil"]] as [string, number, string, string][]).map(([x, v, cor, r], i) => { const h = (v / 712) * 340 * p; return <g key={x} transform={`translate(${-165 + i * 330} 184)`}><rect x={-130} y={-Math.max(20, h)} width={260} height={Math.max(20, h)} rx={16} fill={cor} />{p > 0.8 ? <><Tx y={-h + 72} s={58} cor={INK}>{r}</Tx><Tx y={-26} s={48} cor={INK}>{x}</Tx></> : null}</g>; })}</g>;
/** Para quem serve cada uma (`n` 0–2). */
export const Pqs: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["mês apertado", "a menor"], ["fôlego no começo", "a que cai"]] as [string, string][]).map(([x, y], i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-104 + i * 206})`} opacity={on ? 1 : 0.4}><rect x={-335} y={-92} width={670} height={184} rx={30} fill="#F4F4F2" /><Tx y={-20} s={60} cor={INK}>{x}</Tx><rect x={-180} y={6} width={360} height={70} rx={18} fill={on ? A.hex : "#C9CDD4"} strokeWidth={8} /><Tx y={58} s={48} cor={INK}>{y}</Tx></g>; })}</g>;
/** As duas simulações: `p` 0–1 chegam. */
export const Dsm: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["SAC", "Price"].map((x, i) => <g key={x} transform={`translate(${(i ? 1 : -1) * (90 + 90 * p)} ${i ? 10 : -6}) rotate(${(i ? 5 : -5) * p})`}><path d="M-150 -195 H100 L150 -145 V195 H-150 Z" fill="#F4F4F2" /><Tx x={-10} y={-96} s={74} cor={INK}>{x}</Tx><path d="M-100 -44 H100 M-100 0 H100 M-100 44 H40" strokeWidth={13} stroke="#C9CDD4" /><rect x={-104} y={92} width={208} height={64} rx={16} fill={A.hex} strokeWidth={9} /></g>)}</g>;
/** Tabela de três linhas (`n` 0–3). */
export const Tb3: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-208} width={690} height={416} rx={28} fill="#F4F4F2" /><path d="M-345 -112 V-180 Q-345 -208 -317 -208 H317 Q345 -208 345 -180 V-112 Z" fill="#59606E" /><Tx x={10} y={-140} s={54} cor="#F4F4F2">SAC</Tx><Tx x={222} y={-140} s={54} cor="#F4F4F2">Price</Tx>{([["1ª", "3.533", "2.812"], ["meio", "2.191", "2.812"], ["total", "787 mil", "1,01 mi"]] as [string, string, string][]).map(([a, b, d], i) => { const on = n > i; return <g key={a} transform={`translate(0 ${-58 + i * 106})`} opacity={on ? 1 : 0.18}>{i === 2 ? <path d="M-345 -53 H345 V26 Q345 54 317 54 H-317 Q-345 54 -345 26 Z" fill={on ? A.hex : "#C9CDD4"} /> : <path d="M-345 53 H345" strokeWidth={8} stroke="#C9CDD4" />}<Tx x={-235} y={20} s={54} cor={INK}>{a}</Tx><Tx x={10} y={20} s={54} cor={INK}>{b}</Tx><Tx x={222} y={20} s={54} cor={INK}>{d}</Tx></g>; })}</g>;
/** A etiqueta e a sombra do total: `p` 0–1. */
export const Smt: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{p > 0.03 ? <g opacity={p}><path d="M-60 60 L-20 -200 H310 Q340 -200 340 -170 V170 Q340 200 310 200 H-150 Z" fill={DS.cor.alerta.hex} /><Tx x={176} y={-20} s={64} cor={INK}>o preço</Tx><Tx x={176} y={64} s={78} cor={INK}>total</Tx></g> : null}<g transform="translate(-190 60)"><path d="M-140 -40 L-88 -110 H88 L140 -40 V120 H-140 Z" fill="#F4F4F2" /><circle cy={-70} r={15} fill="#C9CDD4" strokeWidth={9} /><Tx y={20} s={56} cor={INK}>1ª</Tx><Tx y={82} s={52} cor={INK}>parcela</Tx></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_trinta - 1.9;
  const t3 = c.t_caindo - 3.2;
  const t4 = c.p_sac - 1.2;
  const t5 = c.v_juro - 1.5;
  const t6 = c.a_apertado - 2.2;
  const t7 = c.a_simulacoes - 1.7;
  const t8 = c.a_tabela - 0.55;
  const t9 = c.a_cruzam - 2.2;
  const t10 = c.a_pesa - 0.95;
  const t11 = c.d_primeira - 0.95;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 duas parcelas", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_duas, c.h_barata, c.h_duzentos], punch: [{ at: c.h_duas, s: 1.0 }, { at: c.h_barata, s: 1.0 }, { at: c.h_duzentos, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Det n={t > c.h_duas + 0.3 ? 2 : 1} q={prog(t, c.h_duzentos - 0.3, 0.25)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="A MESMA CASA" size={76} />,
      flash: c.h_barata - 0.05,
    },
    {
      id: "2 o exemplo", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_trinta], punch: [{ at: c.t_trinta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 650)"><Exm n={(t > t2 + 0.3 ? 1 : 0) + (t > c.t_trinta - 0.2 ? 1 : 0) + (t > c.t_trinta + 0.8 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="UM EXEMPLO" size={84} />,
    },
    {
      id: "3 uma cai", a: t3, b: t4, clima: "dados", vin: 0.8, push: 0.015, hits: [c.t_caindo, c.t_oitocentos], punch: [{ at: c.t_caindo, s: 1.0 }, { at: c.t_oitocentos, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Grf a={prog(t, c.t_caindo - 2.7, 2.9, ease.inOut)} b={prog(t, c.t_oitocentos - 1.2, 1.0, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="UMA CAI, OUTRA FICA" size={56} />,
    },
    {
      id: "4 os nomes", a: t4, b: t5, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.p_sac, c.p_price, c.p_menor], punch: [{ at: c.p_sac, s: 1.0 }, { at: c.p_price, s: 1.0 }, { at: c.p_menor, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Nms n={(t > c.p_sac - 0.3 ? 1 : 0) + (t > c.p_price - 0.3 ? 1 : 0) + (t > c.p_menor - 1.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="OS DOIS JEITOS" size={70} />,
    },
    {
      id: "5 o juro no fim", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_juro], punch: [{ at: c.v_juro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Jrf p={prog(t, c.v_juro - 1.0, 0.9, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="O JURO, NO FIM" cor="red" size={70} />,
    },
    {
      id: "6 para quem serve", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_apertado, c.a_folego], punch: [{ at: c.a_apertado, s: 1.0 }, { at: c.a_folego, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pqs n={(t > c.a_apertado - 0.8 ? 1 : 0) + (t > c.a_folego - 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="NENHUMA É ERRADA" size={62} />,
    },
    {
      id: "7 duas simulacoes", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_simulacoes], punch: [{ at: c.a_simulacoes, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dsm p={prog(t, c.a_simulacoes - 0.6, 0.4)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="PEÇA AS DUAS" cor="green" size={80} />,
    },
    {
      id: "8 tres linhas", a: t8, b: t9, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_tabela, c.a_meio, c.a_total], punch: [{ at: c.a_tabela, s: 1.0 }, { at: c.a_meio, s: 1.0 }, { at: c.a_total, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tb3 n={(t > c.a_tabela + 0.9 ? 1 : 0) + (t > c.a_meio - 0.3 ? 1 : 0) + (t > c.a_total - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="TRÊS LINHAS" size={84} />,
    },
    {
      id: "9 se cruzam", a: t9, b: t10, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_cruzam], punch: [{ at: c.a_cruzam, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Grf a={1} b={1} x={prog(t, c.a_cruzam - 1.3, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="DEPOIS DE 8 ANOS" size={64} />,
    },
    {
      id: "10 pergunte", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_pesa], punch: [{ at: c.a_pesa, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t10} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={70}>pesa mais o começo</Tx><Tx y={80} s={70}>ou o total?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, 10, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="AÍ, PERGUNTE" cor="green" size={80} />,
    },
    {
      id: "11 o preco", a: t11, b: tFim, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.d_primeira, c.d_preco], punch: [{ at: c.d_primeira, s: 1.0 }, { at: c.d_preco, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Smt p={prog(t, c.d_preco - 0.75, 0.35)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="SÓ A PRIMEIRA?" size={72} />,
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
