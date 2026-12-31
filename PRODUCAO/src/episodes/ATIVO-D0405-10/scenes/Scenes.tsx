import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, type Clima, Flash,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0405-10 — "Vender e alugar ao mesmo tempo" (grade 05/04/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Duas placas na mão do dono → terça alugou, sexta veio o comprador → quero morar aí → gente dentro → preferência na fila → a ordem → três perguntas → dinheiro ou renda → até que dia → vender com gente dentro → linha com data → não assine, ligue → quem procura renda → primeira linha do anúncio → placas com ordem.
 * Dono, inquilino e comprador inventados, desenhos ilustrativos. Fontes na Parte A do roteiro.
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
/** Placa com haste (centro da tábua em 0, 300 × 180): `k` cor. */
const Plq: React.FC<{ x: number; y: number; s?: number; k: string; a: string; r?: number }> = ({ x, y, s = 1, k, a, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-15} y={80} width={30} height={190} fill="#8E9096" /><rect x={-152} y={-92} width={304} height={184} rx={20} fill={k} /><Tx y={30} s={86} cor={INK}>{a}</Tx></g>;
/** Pessoa-ícone (base em 0, ~170 × 260). */
const Pes: React.FC<{ x: number; y: number; s?: number; k: string; p: string }> = ({ x, y, s = 1, k, p }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle cy={-196} r={52} fill={p} /><path d="M-84 0 Q-84 -126 0 -126 Q84 -126 84 0 Z" fill={k} /></g>;
/** Lar de frente (base em 0, ~420 × 380) com a janela grande: `g` gente dentro. */
const Lar: React.FC<{ x: number; y: number; s?: number; k: string; g?: string }> = ({ x, y, s = 1, k, g }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-170} y={-230} width={340} height={230} fill={k} /><path d="M-214 -224 L0 -390 L214 -224 Z" fill="#59606E" /><rect x={-96} y={-190} width={192} height={150} rx={10} fill="#F4F4F2" strokeWidth={12} />{g ? <g><circle cy={-134} r={30} fill={DS.apoio.pele[3]} strokeWidth={10} /><path d="M-52 -42 Q-52 -98 0 -98 Q52 -98 52 -42 Z" fill={g} strokeWidth={10} /></g> : null}</g>;
/** Moeda (centro em 0). */
const Moe: React.FC<{ x: number; y: number; r?: number; k: string }> = ({ x, y, r = 46, k }) => <g transform={`translate(${x} ${y})`}><circle r={r} fill={k} strokeWidth={11} /><Tx y={r * 0.36} s={r * 0.98} cor={INK}>$</Tx></g>;
/** Duas placas: `n` 0–2. */
export const Dps: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Plq x={-172} y={-90} r={-5} k={n > 0 ? A.hex : "#C9CDD4"} a="vende" /><Plq x={172} y={-90} r={5} k={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} a="aluga" /></g>;
/** Terça e sexta: `n` 0–2. */
export const Smn: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["terça", "sexta"].map((a, i) => <g key={a} transform={`translate(${-174 + i * 348} 0)`} opacity={n > i ? 1 : 0.35}><rect x={-160} y={-190} width={320} height={380} rx={22} fill="#F4F4F2" /><rect x={-160} y={-190} width={320} height={106} rx={22} fill={i ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx y={-112} s={76} cor={INK}>{a}</Tx>{i ? <Pes x={0} y={176} s={0.88} k="#6E7480" p={DS.apoio.pele[2]} /> : <g transform="translate(30 40)"><path d="M-30 -12 H96 V12 H80 V38 H58 V12 H40 V32 H20 V12 H-30 Z" fill={A.hex} /><circle cx={-70} r={48} fill={A.hex} /><circle cx={-76} r={16} fill="#F4F4F2" strokeWidth={10} /></g>}{i ? null : <Tx y={156} s={64} cor={INK}>alugou</Tx>}</g>)}</g>;
/** Gente dentro: `n` 0–1. */
export const Dtr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={0} y={196} s={1.02} k={n > 0 ? "#C9CDD4" : "#8E9096"} g={n > 0 ? DS.cor.alerta.hex : undefined} /></g>;
/** Fila da preferência: `n` 0–1. */
export const Fla: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["inquilino", "comprador"].map((a, i) => <g key={a} transform={`translate(${-172 + i * 344} 0)`} opacity={i && n > 0 ? 0.5 : 1}><Pes x={0} y={106} s={0.96} k={i ? "#6E7480" : n > 0 ? A.hex : "#6E86B0"} p={DS.apoio.pele[i ? 2 : 3]} /><Tx y={176} s={60} cor="#F4F4F2">{a}</Tx>{n > 0 ? <g transform="translate(96 -150)"><circle r={50} fill={i ? "#C9CDD4" : A.hex} strokeWidth={11} /><Tx y={20} s={54} cor={INK}>{i ? "2º" : "1º"}</Tx></g> : null}</g>)}</g>;
/** Não foi ninguém, foi a ordem: `n` 0–2. */
export const Ord: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1].map((i) => <g key={i} transform={`translate(${-150 + i * 300} ${n > 1 ? -30 : 40})`}><Pes x={0} y={50} s={0.92} k={i ? "#6E86B0" : "#6E7480"} p={DS.apoio.pele[i ? 3 : 2]} />{n > 0 ? <g transform="translate(88 -150)"><circle r={42} fill={A.hex} strokeWidth={11} /><path d="M-18 2 l13 14 l24 -30" fill="none" strokeWidth={12} /></g> : null}</g>)}{n > 1 ? <g><rect x={-300} y={56} width={600} height={136} rx={24} fill={DS.cor.alerta.hex} /><Tx y={150} s={84} cor={INK}>foi a ordem</Tx></g> : null}</g>;
/** Três perguntas ao dono: `n` 0–3. */
export const Tre: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-190} y={-204} width={380} height={400} rx={22} fill="#F4F4F2" />{[0, 1, 2].map((i) => <g key={i} transform={`translate(0 ${-124 + i * 124})`}><circle cx={-112} r={42} fill={n > i ? A.hex : "#C9CDD4"} strokeWidth={11} /><Tx x={-112} y={21} s={58} cor={INK}>{String(i + 1)}</Tx><path d="M-40 0 H140" stroke="#C9CDD4" strokeWidth={20} /></g>)}</g>;
/** Tudo de uma vez × todo mês: `n` 0–2. */
export const Din: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-176 0)" opacity={n > 0 ? 1 : 0.35}>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${-10 + i * 10} ${60 - i * 78})`}><rect x={-136} y={-44} width={272} height={88} rx={12} fill={A.hex} /><rect x={-34} y={-44} width={68} height={88} fill="#F4F4F2" strokeWidth={10} /><Tx y={18} s={46} cor={INK}>R$</Tx></g>)}<Tx y={184} s={64} cor="#F4F4F2">tudo já</Tx></g><g transform="translate(176 0)" opacity={n > 1 ? 1 : 0.35}>{[0, 1, 2].map((i) => <Moe key={i} x={-100 + i * 100} y={n > 1 ? -20 - i * 46 : 20} k="#C9CDD4" r={52} />)}<Tx y={184} s={64} cor="#F4F4F2">por mês</Tx></g></g>;
/** Até que dia: `n` 0–1. */
export const Dia: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-260} y={-160} width={520} height={350} rx={26} fill="#F4F4F2" /><rect x={-260} y={-160} width={520} height={84} rx={26} fill={n > 0 ? A.hex : "#C9CDD4"} /><path d="M-140 -200 V-122 M140 -200 V-122" strokeWidth={18} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-218 + (i % 4) * 116} y={-52 + Math.floor(i / 4) * 78} width={88} height={56} rx={9} fill={n > 0 && i === 9 ? A.hex : "#C9CDD4"} strokeWidth={9} />)}{n > 0 ? <ellipse cx={-58} cy={132} rx={80} ry={58} fill="none" stroke={DS.cor.alerta.hex} strokeWidth={16} /> : null}</g>;
/** Vender com gente morando: `n` 0–1. */
export const Ocp: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={-110} y={196} s={0.96} k="#C9CDD4" g="#6E86B0" /><g opacity={n > 0 ? 1 : 0.35}><Plq x={216} y={-20} s={0.8} k={n > 0 ? A.hex : "#C9CDD4"} a="vende" /></g></g>;
/** Só venda | data | só aluguel: `n` 0–3. */
export const Lin: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["venda", "aluguel"].map((a, i) => <g key={a} transform={`translate(${-206 + i * 412} 20)`} opacity={n > i + 1 ? 1 : 0.35}><rect x={-134} y={-110} width={268} height={220} rx={20} fill={n > i + 1 ? (i ? "#F4F4F2" : A.hex) : "#C9CDD4"} /><Tx x={i ? 22 : -22} y={-14} s={62} cor={INK}>só</Tx><Tx x={i ? 22 : -22} y={62} s={i ? 50 : 58} cor={INK}>{a}</Tx></g>)}<g opacity={n > 0 ? 1 : 0.4}><path d="M0 -196 V196" stroke={DS.cor.alerta.hex} strokeWidth={18} /><rect x={-88} y={-92} width={176} height={210} rx={18} fill="#F4F4F2" /><rect x={-88} y={-92} width={176} height={54} rx={18} fill={DS.cor.alerta.hex} /><Tx y={44} s={84} cor={INK}>10</Tx><Tx y={98} s={48} cor={INK}>junho</Tx></g></g>;
/** Não assine, ligue: `n` 0–2. */
export const Lig: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-172 0)" opacity={n > 1 ? 0.5 : 1}><rect x={-140} y={-196} width={280} height={386} rx={20} fill="#F4F4F2" /><Tx y={-120} s={52} cor={INK}>contrato</Tx><path d="M-96 -60 H96 M-96 -8 H96 M-96 44 H30 M-90 130 H90" stroke="#C9CDD4" strokeWidth={17} />{n > 0 ? <><path d="M-140 150 L140 -130" strokeWidth={44} /><path d="M-140 150 L140 -130" stroke={DS.cor.alerta.hex} strokeWidth={24} /></> : null}</g><g transform="translate(178 0)" opacity={n > 1 ? 1 : 0.35}><rect x={-112} y={-200} width={224} height={394} rx={34} fill="#59606E" /><rect x={-88} y={-162} width={176} height={310} rx={14} fill="#F4F4F2" strokeWidth={11} /><Tx y={-84} s={52} cor={INK}>ligar</Tx><Tx y={-26} s={38} cor={INK}>p/ dono</Tx><circle cy={74} r={46} fill={A.hex} strokeWidth={11} /></g></g>;
/** Imóvel alugado → renda → quem procura renda: `n` 0–2. */
export const Rnd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={-214} y={150} s={0.66} k="#C9CDD4" g="#6E86B0" />{[0, 1, 2].map((i) => <g key={i} opacity={n > 0 ? 1 : 0.3}><Moe x={-56 + i * 84} y={20 - 30 * (i % 2)} r={38} k={n > 1 ? A.hex : "#C9CDD4"} /></g>)}<g opacity={n > 1 ? 1 : 0.35}><Pes x={248} y={150} s={0.98} k={n > 1 ? A.hex : "#8E9096"} p={DS.apoio.pele[1]} /></g></g>;
/** Primeira linha do anúncio: `n` 0–1. */
export const Anc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-320} y={-204} width={640} height={400} rx={24} fill="#F4F4F2" /><Tx y={-126} s={62} cor={INK}>vende-se</Tx><rect x={-284} y={-94} width={568} height={110} rx={18} fill={n > 0 ? A.hex : "#C9CDD4"} strokeWidth={12} /><Tx y={-18} s={56} cor={INK}>{n > 0 ? "aluguel: R$ 2.000" : " "}</Tx><path d="M-270 72 H270 M-270 126 H120" stroke="#C9CDD4" strokeWidth={19} /></g>;
/** As placas em ordem: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.5}><Plq x={-172} y={-70} k={n > 1 ? A.hex : "#C9CDD4"} a="vende" /></g><g opacity={n > 1 ? 0.6 : n > 0 ? 1 : 0.5}><Plq x={172} y={-70} k="#C9CDD4" a="aluga" /></g>{n > 1 ? [-172, 172].map((x, i) => <g key={x} transform={`translate(${x} 100)`}><circle r={62} fill={i ? "#F4F4F2" : A.hex} /><Tx y={25} s={68} cor={INK}>{i ? "2º" : "1º"}</Tx></g>) : null}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_terca - 1.0;
  const t3 = c.t_morar - 1.25;
  const t4 = c.p_dentro - 1.2;
  const t5 = c.p_preferencia - 1.2;
  const t6 = c.v_comprador - 1.5;
  const t7 = c.a_tres - 1.7;
  const t8 = c.a_renda - 1.9;
  const t9 = c.a_dia - 0.75;
  const t10 = c.a_morando - 1.7;
  const t11 = c.a_data - 0.55;
  const t12 = c.a_ligue - 2.1;
  const t13 = c.a_alugou - 0.6;
  const t14 = c.a_linha - 2.4;
  const t15 = c.d_chances - 1.3;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 duas placas", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_vender, c.h_alugar], punch: [{ at: c.h_vender, s: 1.0 }, { at: c.h_alugar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dps n={(t > c.h_vender - 0.3 ? 1 : 0) + (t > c.h_alugar - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="ANUNCIA OS DOIS" size={74} />,
    },
    {
      id: "2 semana", a: t2, b: t3, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_terca, c.t_sexta], punch: [{ at: c.t_terca, s: 1.0 }, { at: c.t_sexta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Smn n={(t > c.t_terca - 0.3 ? 1 : 0) + (t > c.t_sexta - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="NA MESMA SEMANA" size={70} />,
    },
    {
      id: "3 morar", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_morar], punch: [{ at: c.t_morar, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t3 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={94}>Quero morar</Tx><Tx y={80} s={94}>aí! Agora!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="O COMPRADOR" cor="red" size={84} />,
    },
    {
      id: "4 dentro", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_dentro], punch: [{ at: c.p_dentro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dtr n={t > c.p_dentro - 0.4 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="JÁ TEM GENTE" cor="red" size={84} />,
    },
    {
      id: "5 preferencia", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.p_preferencia], punch: [{ at: c.p_preferencia, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fla n={t > c.p_preferencia - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="QUEM TEM PREFERÊNCIA" size={58} />,
    },
    {
      id: "6 ordem", a: t6, b: t7, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_comprador, c.v_ordem], punch: [{ at: c.v_comprador, s: 1.0 }, { at: c.v_ordem, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ord n={(t > c.v_comprador - 0.2 ? 1 : 0) + (t > c.v_ordem - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="QUAL FOI O ERRO?" cor="red" size={76} />,
    },
    {
      id: "7 tres", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_tres], punch: [{ at: c.a_tres, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tre n={(t > c.a_tres - 0.3 ? 1 : 0) + (t > c.a_tres - 0.05 ? 1 : 0) + (t > c.a_tres + 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="ANTES DE PUBLICAR" size={66} />,
    },
    {
      id: "8 renda", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_renda], punch: [{ at: c.a_renda, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Din n={(t > t8 + 0.7 ? 1 : 0) + (t > c.a_renda - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="1 · PARA QUÊ?" size={84} />,
    },
    {
      id: "9 dia", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_dia], punch: [{ at: c.a_dia, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dia n={prog(t, c.a_dia - 0.3, 0.2)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="2 · ATÉ QUANDO?" size={74} />,
    },
    {
      id: "10 ocupado", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_morando], punch: [{ at: c.a_morando, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ocp n={t > c.a_morando - 0.7 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="3 · COM GENTE?" size={78} />,
    },
    {
      id: "11 linha", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_data, c.a_venda, c.a_aluguel], punch: [{ at: c.a_data, s: 1.0 }, { at: c.a_venda, s: 1.0 }, { at: c.a_aluguel, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lin n={(t > c.a_data - 0.2 ? 1 : 0) + (t > c.a_venda - 0.3 ? 1 : 0) + (t > c.a_aluguel - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t11, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="UM DE CADA VEZ" cor="green" size={76} />,
    },
    {
      id: "12 ligue", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_ligue], punch: [{ at: c.a_ligue, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lig n={(t > c.a_ligue - 0.75 ? 1 : 0) + (t > c.a_ligue - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="LIGUE ANTES" size={88} />,
    },
    {
      id: "13 renda", a: t13, b: t14, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_alugou], punch: [{ at: c.a_alugou, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rnd n={(t > c.a_alugou - 0.1 ? 1 : 0) + (t > c.a_alugou + 2.0 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="MUDE O PÚBLICO" cor="green" size={76} />,
    },
    {
      id: "14 linha", a: t14, b: t15, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_linha], punch: [{ at: c.a_linha, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Anc n={t > c.a_linha - 1.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="PRIMEIRA LINHA" cor="green" size={76} />,
    },
    {
      id: "15 final", a: t15, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_chances, c.d_decisao], punch: [{ at: c.d_chances, s: 1.0 }, { at: c.d_decisao, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_chances - 0.5 ? 1 : 0) + (t > c.d_decisao - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="ESCOLHA A ORDEM" cor="green" size={72} />,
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
