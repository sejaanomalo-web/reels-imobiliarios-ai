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
 * ATIVO-D0225-10 — "Uma sacola cheia de dinheiro" (grade 25/02/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Sacola com notas → cento e vinte mil na entrada → quem guarda, conta e leva → regra dos cem mil → conta para conta, recibo, Creci e 24 horas → passa pelo banco.
 * Cena, personagens e valores fictícios; regra na Parte A do roteiro.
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
/** Maço de notas (~150 × 84). */
export const Mac: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-78} y={-42} width={156} height={84} rx={10} fill={A.hex} strokeWidth={10} /><circle r={20} fill="#F4F4F2" strokeWidth={8} /><path d="M-56 -20 V20 M56 -20 V20" strokeWidth={7} /></g>;
/** Sacola de papel com notas: `p` 0–1 notas para fora; `x` 0–1 risco de não pegar. */
export const Sac: React.FC<{ p: number; x?: number }> = ({ p, x = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-90 -40 Q-90 -190 0 -190 Q90 -190 90 -40" fill="none" strokeWidth={15} /><Mac x={-96} y={-30 - 76 * p} r={-22} /><Mac x={98} y={-30 - 80 * p} r={20} /><Mac x={0} y={-30 - 100 * p} r={-4} /><path d="M-190 -40 H190 L164 206 H-164 Z" fill="#8E9096" /><path d="M-190 -40 L-150 0 H150 L190 -40" fill="none" strokeWidth={9} /><Tx y={126} s={96} cor={INK}>R$</Tx>{x > 0.02 ? <path d={`M-210 -170 L${-210 + 420 * x} ${-170 + 370 * x}`} strokeWidth={30} stroke={DS.cor.alerta.hex} /> : null}</g>;
/** Três dúvidas: `n` 0–3. */
export const Duv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["guardo onde?", "quem conta?", "quem leva?"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-140 + i * 140})`}><rect x={-330} y={-58} width={660} height={118} rx={30} fill={on ? DS.cor.alerta.hex : "#59606E"} /><Tx y={22} s={64} cor={on ? INK : "#C9CDD4"}>{x}</Tx></g>; })}</g>;
/** Regra: `p` 0–1 valor aceso, `q` 0–1 prédio do Coaf aceso. */
export const Reg: React.FC<{ p: number; q: number }> = ({ p, q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-130} width={330} height={260} rx={30} fill={p > 0.5 ? "#F4F4F2" : "#59606E"} /><Tx x={-180} y={-14} s={74} cor={p > 0.5 ? INK : "#C9CDD4"}>100 mil</Tx><Tx x={-180} y={76} s={58} cor={p > 0.5 ? DS.cor.alerta.fundo : "#C9CDD4"}>ou mais</Tx><path d="M6 0 H76 M50 -28 L80 0 L50 28" fill="none" strokeWidth={17} stroke={A.hex} opacity={q} /><g transform="translate(220 0)" opacity={0.4 + 0.6 * q}><path d="M-120 -90 L0 -170 L120 -90 Z" fill={q > 0.5 ? A.hex : "#59606E"} />{[-84, -28, 28, 84].map((x) => <path key={x} d={`M${x} -78 V40`} strokeWidth={20} stroke="#C9CDD4" />)}<path d="M-126 56 H126" strokeWidth={24} /><Tx y={146} s={74} cor="#F4F4F2">Coaf</Tx></g></g>;
/** De conta para conta: `p` 0–1. */
export const Trf: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["comprador", "dono"].map((x, i) => <g key={x} transform={`translate(${-190 + i * 380} 0)`}><rect x={-150} y={-130} width={300} height={260} rx={28} fill={i && p > 0.8 ? A.hex : "#F4F4F2"} /><path d="M-150 -70 H150" strokeWidth={26} /><Tx y={36} s={48} cor={INK}>{x}</Tx><Tx y={98} s={42} cor={INK}>conta</Tx></g>)}<Mac x={-190 + 380 * p} y={-150 - 60 * Math.sin(p * Math.PI)} s={0.8} /></g>;
/** Recibo com dois nomes: `n` 0–2. */
export const Rcb: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-240 -200 H240 V200 L190 170 L140 200 L90 170 L40 200 L-10 170 L-60 200 L-110 170 L-160 200 L-210 170 L-240 200 Z" fill="#F4F4F2" /><Tx y={-116} s={76} cor={INK}>recibo</Tx>{["quem paga", "quem recebe"].map((x, i) => <g key={x} transform={`translate(0 ${-34 + i * 104})`} opacity={n > i ? 1 : 0.3}><rect x={-200} y={-42} width={400} height={86} rx={20} fill={n > i ? A.hex : "#C9CDD4"} strokeWidth={9} /><Tx y={17} s={52} cor={INK}>{x}</Tx></g>)}</g>;
/** Telefone ligando para o Creci: `p` 0–1. */
export const Tel: React.FC<{ p: number; t: number }> = ({ p, t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-130} y={-210} width={260} height={420} rx={38} fill="#3A4A60" /><rect x={-102} y={-166} width={204} height={330} rx={16} fill="#F4F4F2" strokeWidth={9} /><Tx y={-70} s={66} cor={INK}>Creci</Tx><circle cy={66} r={52} fill={A.hex} strokeWidth={10} /><path d="M-22 46 q4 34 40 42 l12 -16 l-16 -14 l-9 7 q-9 -5 -12 -14 l8 -8 l-10 -16 z" fill={INK} strokeWidth={3} />{[0, 1].map((i) => <path key={i} d={`M${176 + i * 52} ${-60 - i * 20} Q${206 + i * 60} 0 ${176 + i * 52} ${60 + i * 20} M${-176 - i * 52} ${-60 - i * 20} Q${-206 - i * 60} 0 ${-176 - i * 52} ${60 + i * 20}`} fill="none" strokeWidth={15} stroke={A.hex} opacity={p * (0.5 + 0.5 * Math.sin(t * 9 - i * 1.4))} />)}</g>;
/** Relógio de 24 horas: `p` 0–1 volta. */
export const R24: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><circle r={200} fill="#F4F4F2" /><path d={`M0 0 L0 -200 A200 200 0 ${p > 0.5 ? 1 : 0} 1 ${200 * Math.sin(p * 6.27)} ${-200 * Math.cos(p * 6.27)} Z`} fill={DS.cor.alerta.hex} strokeWidth={8} /><circle r={128} fill="#F4F4F2" strokeWidth={10} /><Tx y={36} s={104} cor={INK}>24h</Tx></g>;
/** Banco com o maço entrando: `p` 0–1. */
export const Bnc: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-250 -70 L0 -210 L250 -70 Z" fill={p > 0.8 ? A.hex : "#C9CDD4"} /><rect x={-216} y={-62} width={432} height={226} fill="#59606E" />{[-170, -96, 96, 170].map((x) => <path key={x} d={`M${x} -50 V156`} strokeWidth={26} stroke="#C9CDD4" />)}<rect x={-58} y={-10} width={116} height={174} fill={INK} /><path d="M-256 186 H256" strokeWidth={30} stroke="#C9CDD4" /><Tx y={-92} s={56} cor={INK}>BANCO</Tx>{p < 0.98 ? <Mac x={-330 + 330 * p} y={90} s={0.92 - 0.4 * p} /> : null}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_entrada - 1.0;
  const t3 = c.p_recusar - 1.4;
  const t4 = c.p_aceitar - 0.4;
  const t5 = c.v_regra - 0.8;
  const t6 = c.v_cem - 1.2;
  const t7 = c.a_pegue - 0.7;
  const t8 = c.a_transferenci - 0.7;
  const t9 = c.a_recibo - 0.8;
  const t10 = c.a_insistir - 0.8;
  const t11 = c.a_creci - 1.2;
  const t12 = c.a_prazo - 1.0;
  const t13 = c.d_bom - 0.5;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 a sacola", a: 0, b: t2, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.h_cliente, c.h_sacola], punch: [{ at: c.h_cliente, s: 1.0 }, { at: c.h_sacola, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 674)"><Sac p={0.45 + 0.55 * prog(t, c.h_sacola - 0.3, 0.4, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={gesto(t, 0, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="E AGORA?" cor="red" size={84} />,
      flash: c.h_sacola - 0.05,
    },
    {
      id: "2 a entrada em notas", a: t2, b: t3, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_vinte, c.t_pressa], punch: [{ at: c.t_vinte, s: 1.0 }, { at: c.t_pressa, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t2} x={540} y={590}><g transform="scale(0.98)"><Cartao k="R$ 120 MIL" on={false} s={98} /></g></Pop><Pop t={t} at={c.t_vinte + 0.5} x={540} y={780}><g transform="scale(0.8)"><Cartao k="EM NOTAS" on={true} s={80} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="PARA A ENTRADA" size={66} />,
    },
    {
      id: "3 recuso ou aceito", a: t3, b: t4, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_recusar], punch: [{ at: c.p_recusar, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={96}>Recuso?</Tx><Tx y={80} s={96}>Ou aceito?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="QUE SITUAÇÃO" size={72} />,
    },
    {
      id: "4 tres duvidas", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_aceitar, c.p_conta, c.p_leva], punch: [{ at: c.p_aceitar, s: 1.0 }, { at: c.p_conta, s: 1.0 }, { at: c.p_leva, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 662)"><Duv n={(t > c.p_aceitar + 0.4 ? 1 : 0) + (t > c.p_conta - 0.2 ? 1 : 0) + (t > c.p_leva - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="E SE ACEITAR?" cor="red" size={70} />,
    },
    {
      id: "5 a regra", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_regra], punch: [{ at: c.v_regra, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t5} x={540} y={610}><g transform="scale(0.98)"><Cartao k="TEM UMA REGRA" on={false} s={74} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="POUCA GENTE LEMBRA" size={58} />,
    },
    {
      id: "6 cem mil e o coaf", a: t6, b: t7, clima: "dados", vin: 0.8, push: 0.015, hits: [c.v_cem, c.v_coaf, c.v_proposta], punch: [{ at: c.v_cem, s: 1.0 }, { at: c.v_coaf, s: 1.0 }, { at: c.v_proposta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Reg p={prog(t, c.v_cem - 0.2, 0.3)} q={prog(t, c.v_coaf - 0.4, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="TEM QUE COMUNICAR" size={62} />,
    },
    {
      id: "7 nao pegue", a: t7, b: t8, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_pegue], punch: [{ at: c.a_pegue, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 674)"><Sac p={1} x={prog(t, c.a_pegue - 0.25, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="NÃO PEGUE" cor="red" size={80} />,
    },
    {
      id: "8 conta para conta", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_transferenci, c.a_comprador], punch: [{ at: c.a_transferenci, s: 1.0 }, { at: c.a_comprador, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 680)"><Trf p={prog(t, c.a_comprador - 0.1, 1.1, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="CONTA PARA CONTA" cor="green" size={64} />,
    },
    {
      id: "9 o recibo", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_recibo], punch: [{ at: c.a_recibo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rcb n={(t > c.a_recibo + 0.9 ? 1 : 0) + (t > c.a_recibo + 1.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="COM OS DOIS NOMES" cor="green" size={60} />,
    },
    {
      id: "10 se insistir", a: t10, b: t11, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.a_insistir], punch: [{ at: c.a_insistir, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t10} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={98}>Só tenho</Tx><Tx y={80} s={98}>em notas.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="ELE INSISTIU" cor="red" size={72} />,
    },
    {
      id: "11 ligue para o creci", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_creci], punch: [{ at: c.a_creci, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 662)"><Tel p={prog(t, c.a_creci - 0.4, 0.3)} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="PARE E LIGUE" size={74} />,
    },
    {
      id: "12 vinte e quatro horas", a: t12, b: t13, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_prazo], punch: [{ at: c.a_prazo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 668)"><R24 p={0.02 + 0.96 * prog(t, c.a_prazo + 0.2, 2.6, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="O PRAZO É CURTO" size={68} />,
    },
    {
      id: "13 pelo banco", a: t13, b: tFim, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_bom, c.d_banco], punch: [{ at: c.d_bom, s: 1.0 }, { at: c.d_banco, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 668)"><Bnc p={prog(t, c.d_banco - 0.9, 0.8, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="PASSA PELO BANCO" cor="green" size={62} />,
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
