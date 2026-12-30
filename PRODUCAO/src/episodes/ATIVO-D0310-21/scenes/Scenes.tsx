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
 * ATIVO-D0310-21 — "O comprador que não quer morar" (grade 10/03/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Quanto rende? → 300 mil, aluguel 1.500 → seis por cento → mês vazio, taxa, contas, conserto → quatro e meio → metade da conta → folha pronta → dividir pelo preço → três parecidos → conta de hoje → casa ou conta.
 * Exemplo: 18.000 - 1.500 - 1.650 - 600 - 750 = 13.500, 4,5% de 300 mil, antes do imposto de renda.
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
/** Sala bonita apagada e a pergunta: `p` 0–1 apaga a sala. */
export const Sal: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={1 - 0.6 * p}><rect x={-340} y={-190} width={680} height={380} rx={26} fill="#59606E" /><rect x={-292} y={-150} width={210} height={150} rx={12} fill="#F4F4F2" /><path d="M-187 -150 V0 M-292 -75 H-82" strokeWidth={10} /><rect x={-20} y={40} width={300} height={90} rx={26} fill="#C9CDD4" /><rect x={6} y={-20} width={248} height={76} rx={24} fill="#F4F4F2" /><path d="M10 130 V160 M250 130 V160" strokeWidth={16} /><path d="M-190 60 V150 M-240 60 H-140" strokeWidth={16} /></g>{p > 0 ? <g transform={`scale(${0.7 + 0.3 * p})`} opacity={p}><path d="M-300 -90 H300 Q334 -90 334 -56 V56 Q334 90 300 90 H60 L0 150 L-20 90 H-300 Q-334 90 -334 56 V-56 Q-334 -90 -300 -90 Z" fill="#F4F4F2" /><Tx y={30} s={86} cor={INK}>Quanto rende?</Tx></g> : null}</g>;
/** Preço e aluguel (`n` 0–2). */
export const Prl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["preço", "300 mil"], ["aluguel", "1.500"]] as [string, string][]).map(([a, b], i) => { const on = n > i; return <g key={a} transform={`translate(${-178 + i * 356} 0)`} opacity={on ? 1 : 0.35}><path d="M-160 -90 L0 -190 L160 -90 V170 Q160 190 140 190 H-140 Q-160 190 -160 170 Z" fill={on && i ? A.hex : "#F4F4F2"} /><circle cy={-118} r={20} fill="#59606E" strokeWidth={9} /><Tx y={-10} s={56} cor={INK}>{a}</Tx><Tx y={94} s={74} cor={INK}>{b}</Tx></g>; })}</g>;
/** Número grande: `p` 0–1. */
export const Sei: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform={`scale(${0.7 + 0.3 * p})`}><rect x={-300} y={-190} width={600} height={380} rx={48} fill="#F4F4F2" /><Tx y={56} s={230} cor={INK}>6%</Tx><Tx y={144} s={62} cor={INK}>ao ano</Tx></g></g>;
/** Folha do investidor riscando (`n` 0–4). */
export const Flh: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-330} y={-205} width={660} height={410} rx={28} fill="#F4F4F2" />{["mês vazio", "imobiliária", "contas", "conserto"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-144 + i * 96})`} opacity={on ? 1 : 0.3}><rect x={-296} y={-38} width={76} height={76} rx={18} fill={on ? DS.cor.alerta.hex : "#C9CDD4"} strokeWidth={9} /><path d="M-280 0 H-236" strokeWidth={15} /><Tx x={40} y={20} s={60} cor={INK}>{x}</Tx></g>; })}</g>;
/** De seis para quatro e meio: `p` 0–1. */
export const Cai: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-205 0)" opacity={1 - 0.45 * p}><rect x={-135} y={-150} width={270} height={300} rx={34} fill="#C9CDD4" /><Tx y={42} s={120} cor={INK}>6%</Tx>{p > 0.6 ? <path d="M-104 70 L104 -70" stroke={DS.cor.alerta.hex} strokeWidth={24} /> : null}</g><path d="M-46 0 H22 M-14 -36 L24 0 L-14 36" fill="none" stroke="#F4F4F2" strokeWidth={20} opacity={p > 0.4 ? 1 : 0.3} /><g transform={`translate(195 ${20 * p})`} opacity={0.3 + 0.7 * p}><rect x={-150} y={-150} width={300} height={300} rx={34} fill={DS.cor.alerta.hex} /><Tx y={42} s={112} cor={INK}>4,5%</Tx></g></g>;
/** Meia conta acesa: `p` 0–1 acende a de baixo. */
export const Mtd: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-330} y={-200} width={660} height={195} rx={28} fill="#F4F4F2" /><Tx y={-116} s={58} cor={INK}>o que entra</Tx><Tx y={-42} s={72} cor={INK}>18.000</Tx><g opacity={0.3 + 0.7 * p}><path d="M-330 20 H330 V180 Q330 205 302 205 H-302 Q-330 205 -330 180 Z" fill={p > 0.5 ? DS.cor.alerta.hex : "#59606E"} /><Tx y={138} s={72} cor={p > 0.5 ? INK : "#C9CDD4"}>o que sai?</Tx></g><path d="M-350 7 H350" stroke="#8E9096" strokeWidth={10} strokeDasharray="22 18" /></g>;
/** A conta pronta, linha a linha (`n` 0–5). */
export const Cta: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-215} width={690} height={430} rx={28} fill="#F4F4F2" /><g opacity={n > 0 ? 1 : 0.35}><rect x={-322} y={-194} width={644} height={92} rx={20} fill={n > 0 ? A.hex : "#C9CDD4"} strokeWidth={9} /><Tx x={-120} y={-130} s={48} cor={INK}>aluguel do ano</Tx><Tx x={210} y={-130} s={54} cor={INK}>18.000</Tx></g>{([["mês vazio", "- 1.500"], ["administração", "- 1.650"], ["contas do mês", "- 600"], ["reparo", "- 750"]] as [string, string][]).map(([a, b], i) => <g key={a} transform={`translate(0 ${-50 + i * 74})`} opacity={n > i + 1 ? 1 : 0.25}><Tx x={-136} y={14} s={46} cor={INK}>{a}</Tx><Tx x={210} y={14} s={50} cor={INK}>{b}</Tx></g>)}</g>;
/** Sobra dividida pelo preço (`n` 0–3). */
export const Div: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.35}><rect x={-340} y={-190} width={310} height={170} rx={30} fill="#F4F4F2" /><Tx x={-185} y={-120} s={46} cor={INK}>o que sobra</Tx><Tx x={-185} y={-52} s={66} cor={INK}>13.500</Tx></g><Tx y={-78} s={84} cor="#F4F4F2">÷</Tx><g opacity={n > 1 ? 1 : 0.35}><rect x={30} y={-190} width={310} height={170} rx={30} fill="#F4F4F2" /><Tx x={185} y={-120} s={46} cor={INK}>o preço</Tx><Tx x={185} y={-52} s={66} cor={INK}>300 mil</Tx></g><g opacity={n > 2 ? 1 : 0.35}><rect x={-340} y={20} width={680} height={170} rx={34} fill={n > 2 ? A.hex : "#59606E"} /><Tx y={138} s={104} cor={n > 2 ? INK : "#C9CDD4"}>4,5% ao ano</Tx></g></g>;
/** Três parecidos, alugados de verdade (`n` 0–3). */
export const Par: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["1.450", "1.500", "1.520"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(${-236 + i * 236} 0)`} opacity={on ? 1 : 0.35}><rect x={-88} y={-195} width={176} height={250} rx={16} fill="#C9CDD4" />{[0, 1, 2].map((l) => [-40, 40].map((k) => <rect key={l * 10 + k} x={k - 24} y={-170 + l * 66} width={48} height={44} rx={7} fill="#F4F4F2" strokeWidth={8} />))}<rect x={-108} y={84} width={216} height={106} rx={24} fill={on ? A.hex : "#59606E"} /><Tx y={156} s={58} cor={on ? INK : "#C9CDD4"}>{x}</Tx></g>; })}</g>;
/** Conta com a data de hoje (`n` 0–2). */
export const Hjx: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4}><rect x={-340} y={-195} width={680} height={150} rx={32} fill="#59606E" /><Tx y={-98} s={62} cor="#F4F4F2">vai render sempre</Tx>{n > 0 ? <path d="M-300 -120 H300" stroke={DS.cor.alerta.hex} strokeWidth={24} /> : null}</g><g opacity={n > 1 ? 1 : 0.35}><rect x={-340} y={0} width={680} height={195} rx={34} fill={n > 1 ? A.hex : "#59606E"} /><Tx y={82} s={66} cor={n > 1 ? INK : "#C9CDD4"}>a conta de hoje</Tx><Tx y={156} s={58} cor={n > 1 ? INK : "#C9CDD4"}>10/03/27</Tx></g></g>;
/** Quem compra o quê (`n` 0–2). */
export const Qmc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["vai morar", "a casa"], ["vai alugar", "a conta"]] as [string, string][]).map(([a, b], i) => { const on = n > i; return <g key={a} transform={`translate(${-178 + i * 356} 0)`} opacity={on ? 1 : 0.35}><rect x={-160} y={-190} width={320} height={380} rx={34} fill={on && i ? A.hex : "#F4F4F2"} /><Tx y={-116} s={54} cor={INK}>{a}</Tx>{i ? <><rect x={-70} y={-78} width={140} height={150} rx={14} fill="#F4F4F2" strokeWidth={10} /><path d="M-42 -40 H42 M-42 -4 H42 M-42 34 H8" strokeWidth={11} /></> : <><path d="M-70 -4 L0 -74 L70 -4 V72 H-70 Z" fill={A.hex} strokeWidth={10} /><rect x={-18} y={20} width={36} height={52} fill="#262C38" strokeWidth={7} /></>}<Tx y={150} s={70} cor={INK}>{b}</Tx></g>; })}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_trezentos - 1.6;
  const t3 = c.t_seis - 0.75;
  const t4 = c.p_vazio - 1.7;
  const t5 = c.p_quatro - 0.4;
  const t6 = c.v_metade - 2.2;
  const t7 = c.a_ano - 1.8;
  const t8 = c.a_preco - 1.3;
  const t9 = c.a_parecidos - 2.0;
  const t10 = c.a_prometa - 0.4;
  const t11 = c.d_morar - 0.6;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 quanto rende", a: 0, b: t2, clima: "pergunta", vin: 0.74, push: 0.015, hits: [c.h_sala, c.h_rende], punch: [{ at: c.h_sala, s: 1.0 }, { at: c.h_rende, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sal p={prog(t, c.h_sala + 0.25, 0.35)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={gesto(t, 8, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="ELE NEM OLHOU A SALA" cor="red" size={58} />,
      flash: c.h_rende - 0.05,
    },
    {
      id: "2 preco e aluguel", a: t2, b: t3, clima: "dados", vin: 0.8, push: 0.015, hits: [c.t_trezentos, c.t_quinhentos], punch: [{ at: c.t_trezentos, s: 1.0 }, { at: c.t_quinhentos, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prl n={(t > c.t_trezentos - 0.4 ? 1 : 0) + (t > c.t_quinhentos - 0.8 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="UM INVESTIDOR" size={76} />,
    },
    {
      id: "3 seis por cento", a: t3, b: t4, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_seis], punch: [{ at: c.t_seis, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sei p={prog(t, c.t_seis - 0.3, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="VOCÊ RESPONDE" size={74} />,
    },
    {
      id: "4 ele risca", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_vazio, c.p_taxa, c.p_conserto], punch: [{ at: c.p_vazio, s: 1.0 }, { at: c.p_taxa, s: 1.0 }, { at: c.p_conserto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Flh n={(t > c.p_vazio - 0.4 ? 1 : 0) + (t > c.p_taxa - 0.2 ? 1 : 0) + (t > c.p_conserto - 1.0 ? 1 : 0) + (t > c.p_conserto - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="ELE TIRA" cor="red" size={96} />,
    },
    {
      id: "5 quatro e meio", a: t5, b: t6, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_quatro], punch: [{ at: c.p_quatro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cai p={prog(t, c.p_quatro - 0.2, 0.5)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="SOBRARAM" cor="red" size={92} />,
    },
    {
      id: "6 metade da conta", a: t6, b: t7, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.v_metade], punch: [{ at: c.v_metade, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mtd p={prog(t, c.v_metade - 0.3, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="METADE DA CONTA" size={66} />,
    },
    {
      id: "7 a conta pronta", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_ano, c.a_sai, c.a_administraca, c.a_reparo], punch: [{ at: c.a_ano, s: 1.0 }, { at: c.a_sai, s: 1.0 }, { at: c.a_administraca, s: 1.0 }, { at: c.a_reparo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cta n={(t > c.a_ano - 0.8 ? 1 : 0) + (t > c.a_sai + 0.5 ? 1 : 0) + (t > c.a_administraca - 0.2 ? 1 : 0) + (t > c.a_administraca + 0.9 ? 1 : 0) + (t > c.a_reparo - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="LEVE PRONTA" cor="green" size={82} />,
    },
    {
      id: "8 divide pelo preco", a: t8, b: t9, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_preco], punch: [{ at: c.a_preco, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Div n={(t > c.a_preco - 1.1 ? 1 : 0) + (t > c.a_preco - 0.2 ? 1 : 0) + (t > c.a_preco + 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="DIVIDA PELO PREÇO" size={64} />,
    },
    {
      id: "9 tres parecidos", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_parecidos], punch: [{ at: c.a_parecidos, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Par n={(t > c.a_parecidos - 0.8 ? 1 : 0) + (t > c.a_parecidos - 0.3 ? 1 : 0) + (t > c.a_parecidos + 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="ALUGADOS DE VERDADE" cor="green" size={58} />,
    },
    {
      id: "10 conta de hoje", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_prometa, c.a_hoje], punch: [{ at: c.a_prometa, s: 1.0 }, { at: c.a_hoje, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Hjx n={(t > c.a_prometa - 0.2 ? 1 : 0) + (t > c.a_hoje - 0.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="NÃO PROMETA" size={82} />,
    },
    {
      id: "11 casa ou conta", a: t11, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_morar, c.d_conta], punch: [{ at: c.d_morar, s: 1.0 }, { at: c.d_conta, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={664}><Qmc n={(t > c.d_morar - 0.3 ? 1 : 0) + (t > c.d_conta - 1.0 ? 1 : 0)} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="O QUE ELE COMPRA" cor="green" size={68} />,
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
