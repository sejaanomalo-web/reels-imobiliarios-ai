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
 * ATIVO-D0302-21 — "A vaga que ficou para trás" (grade 02/03/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Comprou → a vaga não era dele → usava todo dia → matrícula separada → fora da escritura → antigo dono → três tipos → palavra vaga → dono e síndico → as duas entram → papel antes da garagem.
 * Caso inventado para explicar a regra. Fontes na Parte A do roteiro.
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
/** Carro de frente (300 × 200). */
const Car: React.FC<{ cor?: string }> = ({ cor = "#8E9096" }) => <g><path d="M-150 60 V-10 L-112 -30 L-78 -104 H78 L112 -30 L150 -10 V60 Z" fill={cor} /><path d="M-86 -34 L-60 -84 H60 L86 -34 Z" fill="#C9CDD4" strokeWidth={10} /><circle cx={-104} cy={18} r={20} fill="#F4F4F2" strokeWidth={9} /><circle cx={104} cy={18} r={20} fill="#F4F4F2" strokeWidth={9} /><path d="M-50 22 H50" strokeWidth={10} /><rect x={-132} y={56} width={50} height={40} rx={10} fill={INK} /><rect x={82} y={56} width={50} height={40} rx={10} fill={INK} /></g>;
/** Prédio e chave: `p` 0–1 entrega. */
export const Cpc: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-140 0)"><rect x={-150} y={-215} width={300} height={430} rx={20} fill="#59606E" />{[0, 1, 2].map((l) => [0, 1].map((k) => <rect key={`${l}${k}`} x={-108 + k * 120} y={-172 + l * 112} width={96} height={80} rx={9} fill={l === 0 && k === 1 ? A.hex : "#C9CDD4"} strokeWidth={9} />))}</g><g transform={`translate(${190} ${-10 + 24 * (1 - p)}) rotate(${-30 * (1 - p)})`}><circle cy={-76} r={62} fill="none" strokeWidth={48} /><circle cy={-76} r={62} fill="none" strokeWidth={24} stroke={A.hex} /><path d="M0 -10 V150 M0 88 H50 M0 140 H60" strokeWidth={48} /><path d="M0 -10 V150 M0 88 H50 M0 140 H60" strokeWidth={24} stroke={A.hex} /></g></g>;
/** Vaga pintada no chão com o carro e a interrogação: `p` 0–1. */
export const Vgc: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-300 190 L-230 -190 H230 L300 190" fill="#59606E" stroke="#F4F4F2" strokeWidth={18} /><g transform="translate(0 40) scale(1.16)"><Car /></g>{p > 0.02 ? <g transform={`translate(0 -140) scale(${p})`}><circle r={82} fill={DS.cor.alerta.hex} /><Tx y={40} s={116} cor={INK}>?</Tx></g> : null}</g>;
/** Todo dia na mesma vaga: `n` 0–5 dias marcados. */
export const Tdd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${-272 + i * 136} -140)`} opacity={n > i ? 1 : 0.4}><rect x={-54} y={-54} width={108} height={108} rx={18} fill={n > i ? "#F4F4F2" : "#59606E"} strokeWidth={11} /><path d="M-24 2 L-6 22 L28 -18" fill="none" strokeWidth={17} stroke={n > i ? A.hex : "#8E9096"} /></g>)}<path d="M-250 212 L-210 -40 H210 L250 212" fill="none" stroke="#F4F4F2" strokeWidth={14} /><g transform="translate(0 100) scale(1.02)"><Car cor={A.hex} /></g></g>;
/** Duas matrículas: `n` 1 apartamento · 2 vaga. */
export const Dmt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["apartamento", "vaga"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(${-178 + i * 356} 0)`} opacity={on ? 1 : 0.35}><path d="M-160 -195 H110 L160 -145 V195 H-160 Z" fill="#F4F4F2" /><Tx y={-104} s={52} cor={INK}>matrícula</Tx><path d="M-110 -66 H110 M-110 -30 H50" strokeWidth={9} stroke="#C9CDD4" /><rect x={-140} y={30} width={280} height={112} rx={20} fill={i ? DS.cor.alerta.hex : A.hex} strokeWidth={11} /><Tx y={106} s={i ? 70 : 38} cor={INK}>{x}</Tx></g>; })}</g>;
/** Escritura sem a vaga: `p` 0–1. */
export const Ecr: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-270 -215 H210 L270 -155 V215 H-270 Z" fill="#F4F4F2" /><Tx y={-116} s={72} cor={INK}>escritura</Tx><g transform="translate(0 -20)"><path d="M-206 0 L-182 24 L-142 -24" fill="none" strokeWidth={26} /><path d="M-206 0 L-182 24 L-142 -24" fill="none" strokeWidth={13} stroke={A.hex} /><Tx x={64} y={20} s={52} cor={INK}>apartamento</Tx></g><g transform="translate(0 110)" opacity={0.35 + 0.65 * p}><path d="M-200 -24 L-150 24 M-150 -24 L-200 24" fill="none" strokeWidth={26} /><path d="M-200 -24 L-150 24 M-150 -24 L-200 24" fill="none" strokeWidth={13} stroke={DS.cor.alerta.hex} /><Tx x={-10} y={20} s={56} cor={INK}>vaga</Tx></g></g>;
/** Folha da vaga com o antigo dono: `p` 0–1 carimbo. */
export const Adn: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-250 -205 H190 L250 -145 V205 H-250 Z" fill="#F4F4F2" /><Tx y={-104} s={62} cor={INK}>dono da vaga</Tx><path d="M-170 -60 H170" strokeWidth={10} stroke="#C9CDD4" />{p > 0.02 ? <g transform={`translate(0 70) rotate(-5) scale(${1.5 - 0.5 * p})`} opacity={p}><rect x={-212} y={-74} width={424} height={148} rx={24} fill={DS.cor.alerta.hex} /><Tx y={24} s={70} cor={INK}>o antigo</Tx></g> : null}</g>;
/** Três tipos de vaga: `n` 0–3. */
export const Ttp: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["tem matrícula própria", "está na do apartamento", "é do prédio todo"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-148 + i * 148})`} opacity={on ? 1 : 0.55}><rect x={-345} y={-62} width={690} height={124} rx={30} fill={on ? "#F4F4F2" : "#59606E"} /><circle cx={-280} r={42} fill={on ? A.hex : "#8E9096"} strokeWidth={10} /><Tx x={-280} y={20} s={56} cor={INK}>{String(i + 1)}</Tx><Tx x={46} y={17} s={i === 1 ? 46 : 48} cor={on ? INK : "#C9CDD4"}>{x}</Tx></g>; })}</g>;
/** Lupa na palavra vaga: `p` 0–1. */
export const Lpv: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-280 -215 H200 L260 -155 V215 H-280 Z" fill="#F4F4F2" /><Tx x={-10} y={-122} s={62} cor={INK}>matrícula</Tx><path d="M-220 -70 H190 M-220 -28 H140 M-220 130 H190 M-220 170 H60" strokeWidth={10} stroke="#C9CDD4" /><rect x={-104} y={12} width={208} height={90} rx={16} fill={p > 0.6 ? A.hex : "#C9CDD4"} strokeWidth={9} /><Tx y={78} s={66} cor={INK}>vaga</Tx><g transform={`translate(${230 * (1 - p)} ${56 + 60 * (1 - p)})`}><circle r={140} fill="none" strokeWidth={34} /><circle r={140} fill="none" strokeWidth={15} stroke="#C9CDD4" /><path d="M102 102 L186 176" strokeWidth={44} /><path d="M102 102 L186 176" strokeWidth={22} stroke="#C9CDD4" /></g></g>;
/** Proposta e escritura com as duas: `n` 0–2. */
export const Das: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["proposta", "escritura"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(${-178 + i * 356} 0)`} opacity={on ? 1 : 0.4}><path d="M-160 -195 H110 L160 -145 V195 H-160 Z" fill={on ? "#F4F4F2" : "#59606E"} /><Tx y={-98} s={58} cor={on ? INK : "#C9CDD4"}>{x}</Tx>{["apto", "vaga"].map((y, k) => <g key={y} transform={`translate(0 ${-14 + k * 116})`}><rect x={-128} y={-46} width={256} height={96} rx={18} fill={on ? A.hex : "#8E9096"} strokeWidth={10} /><Tx y={24} s={58} cor={INK}>{y}</Tx></g>)}</g>; })}</g>;
/** Primeiro o papel, depois a garagem: `n` 0–2. */
export const Ppg: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-178 0)" opacity={n > 0 ? 1 : 0.4}><rect x={-160} y={-185} width={320} height={380} rx={32} fill={A.hex} /><path d="M-70 -140 H40 L74 -106 V44 H-70 Z" fill="#F4F4F2" /><path d="M-40 -76 H40 M-40 -40 H40 M-40 -4 H10" strokeWidth={9} /><Tx y={136} s={66} cor={INK}>1. papel</Tx></g><g transform="translate(178 0)" opacity={n > 1 ? 1 : 0.4}><rect x={-160} y={-185} width={320} height={380} rx={32} fill="#F4F4F2" /><g transform="translate(0 -40) scale(0.82)"><Car /></g><Tx y={136} s={53} cor={INK}>2. garagem</Tx></g></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_vaga - 2.0;
  const t3 = c.t_estacionava - 0.65;
  const t4 = c.p_matricula - 2.0;
  const t5 = c.p_escritura - 1.2;
  const t6 = c.v_antigo - 1.9;
  const t7 = c.a_tres - 0.5;
  const t8 = c.a_leia - 1.4;
  const t9 = c.a_dono - 1.2;
  const t10 = c.a_sindico - 1.2;
  const t11 = c.a_proposta - 1.9;
  const t12 = c.d_papel - 1.0;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 comprou", a: 0, b: t2, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.h_apartamento], punch: [{ at: c.h_apartamento, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cpc p={prog(t, 0.2, 0.6, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={gesto(t, 0, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="ELE COMPROU" cor="green" size={76} />,
      flash: c.h_apartamento - 0.05,
    },
    {
      id: "2 a vaga nao era dele", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.h_vaga], punch: [{ at: c.h_vaga, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 668)"><Vgc p={prog(t, c.h_vaga - 0.1, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="DOIS ANOS DEPOIS" cor="red" size={62} />,
    },
    {
      id: "3 todo dia", a: t3, b: t4, clima: "explicacao", vin: 0.74, push: 0.015, hits: [c.t_estacionava, c.t_porteiro], punch: [{ at: c.t_estacionava, s: 1.0 }, { at: c.t_porteiro, s: 1.0 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 664)"><Tdd n={Math.floor(5 * prog(t, c.t_estacionava - 0.2, 1.4, ease.linear) + 0.01)} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="TODO DIA ALI" size={72} />,
    },
    {
      id: "4 matricula so dela", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_matricula], punch: [{ at: c.p_matricula, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 658)"><Dmt n={(t > t4 + 0.1 ? 1 : 0) + (t > c.p_matricula - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="SÃO DUAS FOLHAS" size={64} />,
    },
    {
      id: "5 fora da escritura", a: t5, b: t6, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_escritura], punch: [{ at: c.p_escritura, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ecr p={prog(t, c.p_escritura - 0.3, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="FICOU DE FORA" cor="red" size={72} />,
    },
    {
      id: "6 antigo dono", a: t6, b: t7, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_antigo], punch: [{ at: c.v_antigo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 660)"><Adn p={prog(t, c.v_antigo - 0.3, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="NO PAPEL" cor="red" size={84} />,
    },
    {
      id: "7 tres tipos", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_propria, c.a_apartamento, c.a_terceira], punch: [{ at: c.a_propria, s: 1.0 }, { at: c.a_apartamento, s: 1.0 }, { at: c.a_terceira, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ttp n={(t > c.a_propria - 0.8 ? 1 : 0) + (t > c.a_apartamento - 1.0 ? 1 : 0) + (t > c.a_terceira - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="TRÊS TIPOS" size={80} />,
    },
    {
      id: "8 procure a palavra", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_leia, c.a_palavra], punch: [{ at: c.a_leia, s: 1.0 }, { at: c.a_palavra, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 668)"><Lpv p={prog(t, c.a_palavra - 0.5, 0.6, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="PROCURE A PALAVRA" cor="green" size={60} />,
    },
    {
      id: "9 ao dono", a: t9, b: t10, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_dono], punch: [{ at: c.a_dono, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>existe outra</Tx><Tx y={80} s={92}>matrícula?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="PERGUNTE AO DONO" size={60} />,
    },
    {
      id: "10 ao sindico", a: t10, b: t11, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_sindico], punch: [{ at: c.a_sindico, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t10} x={540} y={590}><g transform="scale(0.98)"><Cartao k="E A GARAGEM?" on={false} s={78} /></g></Pop><Pop t={t} at={t10 + 0.7} x={540} y={775}><g transform="scale(0.94)"><Cartao k="COMO FUNCIONA?" on={true} s={66} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="E AO SÍNDICO" size={72} />,
    },
    {
      id: "11 as duas entram", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_proposta, c.a_escritura], punch: [{ at: c.a_proposta, s: 1.0 }, { at: c.a_escritura, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 658)"><Das n={(t > c.a_proposta - 0.4 ? 1 : 0) + (t > c.a_escritura - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="AS DUAS ENTRAM" cor="green" size={68} />,
    },
    {
      id: "12 papel antes", a: t12, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_papel, c.d_garagem], punch: [{ at: c.d_papel, s: 1.0 }, { at: c.d_garagem, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 658)"><Ppg n={(t > c.d_papel - 0.3 ? 1 : 0) + (t > c.d_garagem - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="NESTA ORDEM" cor="green" size={76} />,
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
