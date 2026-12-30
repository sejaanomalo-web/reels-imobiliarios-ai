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
 * ATIVO-D0310-10 — "O apartamento ainda era do banco" (grade 10/03/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Apartamento preso por corrente ao banco → 500 mil, deve 200 → "dívida?" → medo de herdar → a dívida acaba no caminho → saldo de hoje → banco novo paga o antigo → à vista, parte vai ao banco → nunca na conta do dono → matrícula limpa → dívida à mostra ou escondida.
 * Valores de exemplo. Fontes na Parte A do roteiro.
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
const Bco: React.FC<{ x: number; y: number; s: number; cor?: string }> = ({ x, y, s, cor = "#F4F4F2" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-140 -80 L0 -180 L140 -80 Z" fill={cor} /><rect x={-140} y={-80} width={280} height={34} fill="#C9CDD4" />{[-96, -32, 32, 96].map((i) => <rect key={i} x={i - 20} y={-46} width={40} height={130} fill={cor} />)}<rect x={-154} y={84} width={308} height={46} rx={10} fill="#C9CDD4" /></g>;
const Apt: React.FC<{ x: number; y: number; s: number; cor?: string }> = ({ x, y, s, cor = "#F4F4F2" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-120} y={-180} width={240} height={310} rx={18} fill={cor} />{[0, 1, 2].map((l) => [-64, 0, 64].map((k) => <rect key={l * 10 + k} x={k - 21} y={-150 + l * 70} width={42} height={46} rx={7} fill="#59606E" strokeWidth={8} />))}<rect x={-28} y={66} width={56} height={64} fill="#262C38" strokeWidth={8} /></g>;
/** Apartamento preso ao banco por uma corrente: `p` 0–1 aperta. */
export const Prs: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Apt x={-205} y={30} s={1.05} /><Bco x={205} y={30} s={0.96} />{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={-92 + i * 34} cy={-6 + 26 * (1 - p) * Math.sin((i / 4) * Math.PI)} rx={25} ry={i % 2 ? 12 : 18} fill="none" stroke={p > 0.5 ? DS.cor.alerta.hex : "#C9CDD4"} strokeWidth={13} />)}</g>;
/** Preço cortado em duas partes (`n` 0–2). */
export const Prc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Tx y={-126} s={84} cor="#F4F4F2">500 mil</Tx><rect x={-340} y={-80} width={272} height={150} rx={26} fill={n > 1 ? DS.cor.alerta.hex : "#F4F4F2"} /><rect x={-68} y={-80} width={408} height={150} rx={26} fill="#F4F4F2" />{n > 1 ? <><Tx x={-204} y={18} s={68} cor={INK}>200 mil</Tx><Tx x={136} y={18} s={76} cor={INK}>300 mil</Tx></> : null}<g opacity={n > 1 ? 1 : 0}><Tx x={-204} y={140} s={52} cor="#F4F4F2">deve</Tx><Tx x={136} y={140} s={52} cor="#F4F4F2">é dele</Tx></g></g>;
/** O boleto que o comprador acha que vai herdar: `p` 0–1. */
export const Hrd: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-215 20)"><rect x={-125} y={-130} width={250} height={260} rx={30} fill="#F4F4F2" /><Tx y={22} s={66} cor={INK}>dono</Tx></g><g transform="translate(215 20)"><rect x={-125} y={-130} width={250} height={260} rx={30} fill="#C9CDD4" /><Tx y={22} s={66} cor={INK}>eu?</Tx></g><g transform={`translate(${-190 + 300 * p} ${-70 - 60 * Math.sin(p * Math.PI)}) rotate(${10 * p})`}><rect x={-120} y={-66} width={240} height={132} rx={16} fill={DS.cor.alerta.hex} /><Tx y={18} s={56} cor={INK}>dívida</Tx></g></g>;
/** A dívida para no meio do caminho: `p` 0–1. */
export const Cmo: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-330 130 H330" stroke="#8E9096" strokeWidth={13} strokeDasharray="26 22" /><g transform="translate(-255 20)"><rect x={-95} y={-90} width={190} height={180} rx={28} fill="#F4F4F2" /><Tx y={20} s={56} cor={INK}>dono</Tx></g><g transform="translate(215 20)"><rect x={-140} y={-95} width={280} height={190} rx={28} fill={p > 0.95 ? A.hex : "#F4F4F2"} /><Tx y={-6} s={48} cor={INK}>comprador</Tx><Tx y={62} s={56} cor={INK}>{p > 0.95 ? "livre" : "?"}</Tx></g><g transform={`translate(${-190 + 172 * p} -130)`}><rect x={-108} y={-56} width={216} height={112} rx={16} fill={DS.cor.alerta.hex} opacity={1 - 0.45 * p} /><Tx y={17} s={52} cor={INK}>dívida</Tx>{p > 0.95 ? <path d="M-96 44 L96 -44" stroke="#F4F4F2" strokeWidth={22} /> : null}</g></g>;
/** Papel do saldo que sai do banco do dono: `p` 0–1. */
export const Spl: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Bco x={-205} y={20} s={0.95} /><g transform={`translate(${60 + 110 * p} 0)`} opacity={0.35 + 0.65 * p}><path d="M-155 -195 H105 L155 -145 V195 H-155 Z" fill="#F4F4F2" /><Tx x={-10} y={-104} s={56} cor={INK}>saldo</Tx><Tx y={-40} s={50} cor={INK}>de hoje</Tx><rect x={-130} y={6} width={260} height={106} rx={22} fill={A.hex} strokeWidth={9} /><Tx y={80} s={60} cor={INK}>200 mil</Tx><Tx y={162} s={44} cor={INK}>10/03/27</Tx></g></g>;
/** Banco novo paga o antigo e o dono recebe o resto (`n` 0–3). */
export const Bnb: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Bco x={-225} y={-30} s={0.78} cor={A.hex} /><Tx x={-225} y={130} s={46} cor="#F4F4F2">banco novo</Tx>{([["ao banco antigo", "200 mil"], ["ao dono", "300 mil"]] as [string, string][]).map(([a, b], i) => { const on = n > i + 1; return <g key={a} transform={`translate(0 ${-102 + i * 204})`} opacity={on ? 1 : 0.35}><path d="M-92 0 H-14 M-46 -32 L-12 0 L-46 32" fill="none" stroke="#F4F4F2" strokeWidth={17} /><rect x={10} y={-88} width={336} height={176} rx={30} fill={on ? (i ? "#F4F4F2" : A.hex) : "#59606E"} /><Tx x={178} y={-24} s={40} cor={on ? INK : "#C9CDD4"}>{a}</Tx><Tx x={178} y={50} s={70} cor={on ? INK : "#C9CDD4"}>{b}</Tx></g>; })}</g>;
/** À vista: a parte da dívida vai direto ao banco: `p` 0–1. */
export const Avt: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Bco x={205} y={20} s={0.95} /><path d="M-60 40 H60 M22 4 L62 40 L22 76" fill="none" stroke="#F4F4F2" strokeWidth={20} opacity={p > 0.4 ? 1 : 0.3} /><g transform={`translate(${-215 + 26 * p} 0)`}>{[2, 1, 0].map((k) => <rect key={k} x={-145 + k * 9} y={-46 + k * 36} width={270} height={150} rx={20} fill={k === 0 ? A.hex : "#C9CDD4"} />)}<Tx x={-10} y={52} s={66} cor={INK}>200 mil</Tx><Tx x={-10} y={-92} s={50} cor="#F4F4F2">uma parte</Tx></g></g>;
/** Conta do dono com promessa (`n` 0–2). */
export const Nnc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-340} y={-190} width={680} height={170} rx={34} fill="#F4F4F2" /><Tx y={-80} s={66} cor={INK}>conta do dono</Tx><g opacity={n > 1 ? 1 : 0.35}><path d="M-300 20 H300 Q330 20 330 50 V150 Q330 180 300 180 H-300 Q-330 180 -330 150 V50 Q-330 20 -300 20 Z" fill={n > 1 ? DS.cor.alerta.hex : "#59606E"} /><Tx y={122} s={62} cor={n > 1 ? INK : "#C9CDD4"}>depois eu quito</Tx></g>{n > 0 ? <path d="M-300 -30 L300 -180 M-300 -180 L300 -30" stroke={DS.cor.alerta.hex} strokeWidth={26} opacity={0.9} /> : null}</g>;
/** Matrícula com a linha antiga cancelada (`n` 0–2). */
export const Mtr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-300 -205 H230 L300 -140 V205 H-300 Z" fill="#F4F4F2" /><Tx x={-20} y={-124} s={64} cor={INK}>matrícula</Tx><path d="M-240 -82 H230" strokeWidth={12} stroke="#C9CDD4" /><g opacity={n > 0 ? 1 : 0.4}><rect x={-260} y={-46} width={520} height={96} rx={20} fill="#C9CDD4" strokeWidth={9} /><Tx y={20} s={50} cor={INK}>dívida com o banco</Tx>{n > 0 ? <path d="M-250 2 H250" stroke={DS.cor.alerta.hex} strokeWidth={18} /> : null}</g><g opacity={n > 1 ? 1 : 0.3}><rect x={-260} y={78} width={520} height={100} rx={20} fill={n > 1 ? A.hex : "#C9CDD4"} strokeWidth={9} /><Tx y={148} s={58} cor={INK}>cancelada</Tx></g></g>;
/** À mostra vende, escondida não (`n` 0–2). */
export const Dve: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["dívida à mostra", "tem venda", A.hex], ["dívida escondida", "não tem", DS.cor.alerta.hex]] as [string, string, string][]).map(([a, b, k], i) => { const on = n > i; return <g key={a} transform={`translate(0 ${-105 + i * 210})`} opacity={on ? 1 : 0.35}><rect x={-345} y={-90} width={690} height={180} rx={34} fill={on ? k : "#59606E"} /><Tx y={-14} s={54} cor={on ? INK : "#C9CDD4"}>{a}</Tx><Tx y={62} s={80} cor={on ? INK : "#C9CDD4"}>{b}</Tx></g>; })}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_quinhentos - 1.2;
  const t3 = c.p_divida - 1.3;
  const t4 = c.p_sumiu + 0.6;
  const t5 = c.v_caminho - 3.4;
  const t6 = c.a_saldo - 0.95;
  const t7 = c.a_financiar - 1.0;
  const t8 = c.a_vista - 0.35;
  const t9 = c.a_nunca - 0.2;
  const t10 = c.a_cartorio - 0.75;
  const t11 = c.d_venda - 1.35;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 preso no banco", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_vender, c.h_banco], punch: [{ at: c.h_vender, s: 1.0 }, { at: c.h_banco, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prs p={prog(t, c.h_banco - 0.5, 0.4)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} braco={gesto(t, 8, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="DÁ PARA VENDER?" cor="red" size={68} />,
      flash: c.h_banco - 0.05,
    },
    {
      id: "2 quinhentos e duzentos", a: t2, b: t3, clima: "dados", vin: 0.8, push: 0.015, hits: [c.t_quinhentos, c.t_deve], punch: [{ at: c.t_quinhentos, s: 1.0 }, { at: c.t_deve, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prc n={(t > c.t_quinhentos - 0.3 ? 1 : 0) + (t > c.t_deve - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="DÁ. A CONTA" size={84} />,
    },
    {
      id: "3 a palavra divida", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_divida], punch: [{ at: c.p_divida, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={104}>Dívida?</Tx><Tx y={80} s={104}>Estou fora.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="O COMPRADOR" cor="red" size={80} />,
    },
    {
      id: "4 herdar a conta", a: t4, b: t5, clima: "conflito", vin: 0.8, push: 0.015, hits: [t4 + 0.8], punch: [{ at: t4 + 0.8, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Hrd p={prog(t, t4 + 0.2, 0.7, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="ELE ACHOU QUE HERDAVA" cor="red" size={54} />,
    },
    {
      id: "5 acaba no caminho", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_caminho], punch: [{ at: c.v_caminho, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cmo p={prog(t, c.v_caminho - 0.9, 0.8, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="ACABA NO CAMINHO" cor="green" size={66} />,
    },
    {
      id: "6 o saldo de hoje", a: t6, b: t7, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_saldo], punch: [{ at: c.a_saldo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Spl p={prog(t, c.a_saldo - 0.3, 0.4)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="1. PEÇA O SALDO" cor="green" size={74} />,
    },
    {
      id: "7 banco paga banco", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_financiar, c.a_antigo, c.a_recebe], punch: [{ at: c.a_financiar, s: 1.0 }, { at: c.a_antigo, s: 1.0 }, { at: c.a_recebe, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Bnb n={1 + (t > c.a_antigo - 1.0 ? 1 : 0) + (t > c.a_recebe - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="VAI FINANCIAR" size={82} />,
    },
    {
      id: "8 a vista", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_vista], punch: [{ at: c.a_vista, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Avt p={prog(t, c.a_vista + 0.5, 0.6, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="À VISTA" size={100} />,
    },
    {
      id: "9 nunca na conta", a: t9, b: t10, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_nunca], punch: [{ at: c.a_nunca, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Nnc n={(t > c.a_nunca + 0.1 ? 1 : 0) + (t > c.a_nunca + 1.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="NUNCA AQUI" cor="red" size={88} />,
    },
    {
      id: "10 a matricula", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_cartorio, c.a_matricula], punch: [{ at: c.a_cartorio, s: 1.0 }, { at: c.a_matricula, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mtr n={(t > c.a_cartorio + 0.5 ? 1 : 0) + (t > c.a_matricula - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="2. CONFIRA A BAIXA" cor="green" size={66} />,
    },
    {
      id: "11 a mostra", a: t11, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_venda, c.d_escondida], punch: [{ at: c.d_venda, s: 1.0 }, { at: c.d_escondida, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dve n={(t > c.d_venda - 0.9 ? 1 : 0) + (t > c.d_escondida - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="CONTE LOGO" size={84} />,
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
