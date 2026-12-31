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
 * ATIVO-D0410-21 — "Cole um adesivo no que vai no caminhão" (grade 10/04/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Adesivo no sofá → três quartos → esteira e caixas → pagar para guardar → vai × fica → coisas grandes → sobra um quarto → conta dos metros → esteira cara → prazo → baú da avó → caminhão e casa.
 * Preço por metro de exemplo. Fontes na Parte A do roteiro.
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
/** Casa de frente (base em 0, ~420 × 390): `g` gente na janela, `v` vidro. */
const Lar: React.FC<{ x: number; y: number; s?: number; k: string; g?: string; v?: string }> = ({ x, y, s = 1, k, g, v = "#F4F4F2" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-170} y={-230} width={340} height={230} fill={k} /><path d="M-214 -224 L0 -390 L214 -224 Z" fill="#59606E" /><rect x={-96} y={-190} width={192} height={150} rx={10} fill={v} strokeWidth={12} />{g ? <g>{[[-42, 3, 1], [42, 1, 1], [0, 2, 0.72]].map(([q, p, e]) => <g key={q} transform={`translate(${q} -42) scale(${e})`}><circle cy={-86} r={27} fill={DS.apoio.pele[p]} strokeWidth={9} /><path d="M-42 0 Q-42 -56 0 -56 Q42 -56 42 0 Z" fill={g} strokeWidth={9} /></g>)}</g> : null}</g>;
/** Selo de certo (`c`) ou de errado (centro em 0). */
const Sel: React.FC<{ x: number; y: number; c: boolean; r?: number }> = ({ x, y, c, r = 44 }) => <g transform={`translate(${x} ${y}) scale(${r / 44})`}><circle r={44} fill={c ? A.hex : DS.cor.alerta.hex} strokeWidth={11} /><path d={c ? "M-19 2 l13 14 l25 -31" : "M-16 -16 L16 16 M16 -16 L-16 16"} fill="none" strokeWidth={12} /></g>;
/** Adesivo redondo (centro em 0): `v` vai (verde) ou fica (vermelho). */
const Ads: React.FC<{ x: number; y: number; r?: number; v: boolean }> = ({ x, y, r = 44, v }) => <g transform={`translate(${x} ${y}) rotate(-10) scale(${r / 44})`}><circle r={44} fill={v ? A.hex : DS.cor.alerta.hex} strokeWidth={9} /><path d="M10 42 Q14 14 42 12" fill="none" strokeWidth={7} /></g>;
/** Sofá de frente (base em 0, ~360 × 200). */
const Sof: React.FC<{ x: number; y: number; s?: number; k?: string }> = ({ x, y, s = 1, k = "#6E86B0" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-140} y={-196} width={280} height={130} rx={30} fill={k} /><rect x={-150} y={-100} width={300} height={74} rx={18} fill="#C9CDD4" /><path d="M0 -100 V-30" strokeWidth={9} /><rect x={-184} y={-134} width={62} height={114} rx={24} fill={k} /><rect x={122} y={-134} width={62} height={114} rx={24} fill={k} /><path d="M-140 -14 V4 M140 -14 V4" strokeWidth={18} /></g>;
/** Esteira de lado (base em 0, ~330 × 260). */
const Eta: React.FC<{ x: number; y: number; s?: number; k?: string }> = ({ x, y, s = 1, k = "#59606E" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-170 -18 L110 -58 L126 -18 L-160 14 Z" fill={k} /><path d="M108 -40 L140 -232 M140 -226 L62 -214" stroke={INK} strokeWidth={34} /><path d="M108 -40 L140 -232 M140 -226 L62 -214" stroke="#C9CDD4" strokeWidth={18} /><rect x={92} y={-278} width={96} height={58} rx={10} fill="#C9CDD4" /></g>;
/** Caixa de papelão (base em 0, 120 × 100). */
const Cxa: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-60} y={-100} width={120} height={100} rx={6} fill="#A98A6A" /><path d="M0 -100 V-58 M-60 -72 H60" strokeWidth={8} /></g>;
/** Mesa (base em 0, 240 × 150). */
const Msa: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-90 -120 V0 M90 -120 V0" strokeWidth={24} /><rect x={-124} y={-150} width={248} height={36} rx={8} fill="#A98A6A" /></g>;
/** Caminhão de mudança de lado (base em 0, ~440 × 250): `k` baú. */
const Cam: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-220} y={-250} width={290} height={210} rx={12} fill={k} /><path d="M78 -180 H160 L214 -110 V-40 H78 Z" fill="#C9CDD4" /><path d="M104 -154 H150 L184 -108 H104 Z" fill="#2C3444" strokeWidth={9} />{[-140, 138].map((q) => <g key={q}><circle cx={q} cy={-34} r={42} fill="#2C3444" /><circle cx={q} cy={-34} r={15} fill="#C9CDD4" strokeWidth={8} /></g>)}</g>;
/** Planta com três quartos (centro em 0): `n` quantos acesos, `x3` cor do terceiro. */
const Pla: React.FC<{ n: number; k3: string; a: string[] }> = ({ n, k3, a }) => <g>{a.map((q, i) => <g key={i} transform={`translate(${-210 + i * 210} 0)`} opacity={n > i ? 1 : 0.35}><rect x={-98} y={-190} width={196} height={300} rx={10} fill={i === 2 ? k3 : "#F4F4F2"} /><path d="M-40 110 H40" stroke="#C9CDD4" strokeWidth={22} />{i < 2 ? <g><rect x={-60} y={-150} width={120} height={150} rx={12} fill="#6E86B0" /><rect x={-48} y={-140} width={i ? 96 : 44} height={36} rx={9} fill="#F4F4F2" strokeWidth={8} />{i ? null : <rect x={6} y={-140} width={44} height={36} rx={9} fill="#F4F4F2" strokeWidth={8} />}</g> : null}<Tx y={182} s={54} cor="#F4F4F2">{q}</Tx></g>)}</g>;
/** Sofá que ganha adesivo: `n` 0–1. */
export const Adv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Sof x={0} y={176} s={1.62} />{n > 0 ? <Ads x={150} y={-66} r={92} v /> : null}</g>;
/** Três quartos: `n` 0–3. */
export const Tqt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pla n={n} k3="#C9CDD4" a={["casal", "filho", "?"]} /></g>;
/** O quarto da esteira: `n` 0–2. */
export const Gdr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-206} width={600} height={404} rx={14} fill="#F4F4F2" /><path d="M-300 150 H300" strokeWidth={10} /><Eta x={-120} y={150} s={0.94} />{[[84, 150], [212, 150], [84, 62], [212, 62], [148, -26]].map(([x, y], i) => <g key={i} opacity={n > 0 ? 1 : 0.25}><Cxa x={x} y={y} s={0.86} /></g>)}{n > 1 ? <g><Msa x={-110} y={-86} s={0.62} /><Sel x={-240} y={-140} c={false} r={42} /></g> : null}</g>;
/** Pagar para guardar: `n` 0–2. */
export const Pag: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-290} y={-190} width={330} height={380} rx={14} fill="#F4F4F2" /><Eta x={-150} y={150} s={0.62} /><Cxa x={-30} y={150} s={0.7} /><Cxa x={-30} y={80} s={0.7} /><g opacity={n > 0 ? 1 : 0.3} transform="translate(186 -86) rotate(8)"><path d="M-116 0 L-70 -70 H120 V70 H-70 Z" fill={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} /><circle cx={-74} r={13} fill={INK} stroke="none" /><Tx x={26} y={34} s={96} cor={INK}>R$</Tx></g><g opacity={n > 1 ? 1 : 0.25}><Cam x={196} y={190} s={0.54} k="#C9CDD4" />{n > 1 ? <Sel x={284} y={66} c={false} r={42} /> : null}</g></g>;
/** Dois adesivos: `n` 0–2. */
export const Jog: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["vai", "fica"].map((a, i) => <g key={a} transform={`translate(${-174 + i * 348} 0)`} opacity={n > i ? 1 : 0.35}><rect x={-160} y={-196} width={320} height={390} rx={24} fill={n > i ? "#F4F4F2" : "#C9CDD4"} /><Ads x={0} y={-50} r={104} v={i === 0} /><Tx y={150} s={86} cor={INK}>{a}</Tx></g>)}</g>;
/** Coisas grandes com adesivo: `n` 0–4. */
export const Csa: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-310 0 H310 M-310 200 H310" stroke="#59606E" strokeWidth={14} /><Sof x={-160} y={-8} s={0.84} /><Msa x={190} y={-8} s={0.9} /><Eta x={-150} y={190} s={0.62} /><g transform="translate(170 190)"><rect x={-110} y={-150} width={26} height={150} rx={6} fill="#A98A6A" /><rect x={-100} y={-70} width={230} height={56} rx={10} fill="#C9CDD4" /><rect x={-80} y={-96} width={70} height={34} rx={9} fill="#F4F4F2" strokeWidth={8} /></g>{([[-60, -150, true], [270, -140, false], [-30, 60, false], [290, 80, true]] as [number, number, boolean][]).map(([x, y, v], i) => n > i ? <Ads key={i} x={x} y={y} r={42} v={v} /> : null)}</g>;
/** Só o verde: sobra um quarto: `n` 0–1. */
export const Sbr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pla n={3} k3={n > 0 ? A.hex : "#C9CDD4"} a={["casal", "filho", n > 0 ? "sobra" : "?"]} />{n > 0 ? <Sel x={210} y={-40} c r={66} /> : null}</g>;
/** A conta do metro: `n` 0–2. */
export const Mtr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-196} width={270} height={150} rx={22} fill="#F4F4F2" /><Tx x={-165} y={-96} s={80} cor={INK}>9 m²</Tx><g opacity={n > 0 ? 1 : 0.35}><path d="M-18 -138 L18 -102 M18 -138 L-18 -102" stroke="#F4F4F2" strokeWidth={15} /><rect x={30} y={-196} width={270} height={150} rx={22} fill="#C9CDD4" /><Tx x={165} y={-98} s={72} cor={INK}>6 mil</Tx></g><g opacity={n > 1 ? 1 : 0.35}><rect x={-300} y={6} width={600} height={186} rx={26} fill={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx y={134} s={112} cor={INK}>R$ 54 mil</Tx></g></g>;
/** Esteira de 54 mil: `n` 0–1. */
export const Etc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Eta x={-60} y={176} s={1.36} /><g opacity={n > 0 ? 1 : 0} transform="translate(-150 -110) rotate(-6)"><path d="M-170 0 L-120 -62 H150 V62 H-120 Z" fill={DS.cor.alerta.hex} /><circle cx={-122} r={12} fill={INK} stroke="none" /><Tx x={24} y={23} s={66} cor={INK}>54 mil</Tx></g></g>;
/** Prazo para o que ficou sem adesivo: `n` 0–1. */
export const Dta: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Msa x={-176} y={150} s={1.06} /><g transform="translate(-176 -60)"><circle r={62} fill="none" stroke="#F4F4F2" strokeWidth={12} strokeDasharray="20 16" /><Tx y={30} s={84} cor="#F4F4F2">?</Tx></g><g transform="translate(168 0)" opacity={n > 0 ? 1 : 0.4}><rect x={-140} y={-170} width={280} height={330} rx={20} fill="#F4F4F2" /><rect x={-140} y={-170} width={280} height={76} rx={20} fill={n > 0 ? A.hex : "#C9CDD4"} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-116 + (i % 4) * 62} y={-72 + Math.floor(i / 4) * 72} width={46} height={46} rx={7} fill={i === 10 && n > 0 ? A.hex : "#C9CDD4"} strokeWidth={7} />)}</g></g>;
/** O baú da avó: `n` 0–2. */
export const Bau: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(0 40)"><path d="M-220 -60 Q-220 -176 -110 -176 H110 Q220 -176 220 -60 Z" fill="#A98A6A" /><rect x={-220} y={-60} width={440} height={200} rx={10} fill="#A98A6A" /><path d="M-130 -174 V136 M130 -174 V136" strokeWidth={22} /><rect x={-40} y={-90} width={80} height={76} rx={12} fill="#C9CDD4" /></g>{n > 1 ? <path d="M0 -84 C-96 -150 -78 -232 -22 -226 C-4 -224 0 -206 0 -198 C0 -206 4 -224 22 -226 C78 -232 96 -150 0 -84 Z" transform="translate(0 210) scale(1.1)" fill={A.hex} /> : null}{n > 0 ? <Ads x={-262} y={-120} r={48} v={n > 1} /> : null}</g>;
/** Primeiro o que vai, depois a casa: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4}><Cam x={-150} y={180} s={0.76} k={n > 0 ? A.hex : "#C9CDD4"} /></g><path d="M34 40 H92 m-28 -28 l28 28 l-28 28" fill="none" stroke="#F4F4F2" strokeWidth={20} opacity={n > 1 ? 1 : 0.35} /><g opacity={n > 1 ? 1 : 0.35}><Lar x={214} y={180} s={0.8} k={n > 1 ? A.hex : "#C9CDD4"} g="#6E86B0" /></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_quartos - 1.0;
  const t3 = c.p_esteira - 1.4;
  const t4 = c.v_pagar - 0.7;
  const t5 = c.a_jogo - 0.75;
  const t6 = c.a_grandes - 2.4;
  const t7 = c.a_sobra - 2.9;
  const t8 = c.a_metros - 1.0;
  const t9 = c.a_cinquenta + 1.5;
  const t10 = c.a_prazo - 1.8;
  const t11 = c.a_escolha - 0.8;
  const t12 = c.d_vai - 1.7;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 adesivo", a: 0, b: t2, clima: "explicacao", vin: 0.74, push: 0.015, hits: [c.h_adesivo, c.h_velha], punch: [{ at: c.h_adesivo, s: 1.0 }, { at: c.h_velha, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Adv n={t > c.h_adesivo - 0.5 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="COLE UM ADESIVO" size={72} />,
    },
    {
      id: "2 quartos", a: t2, b: t3, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.t_quartos, c.t_filho], punch: [{ at: c.t_quartos, s: 1.0 }, { at: c.t_filho, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tqt n={(t > c.t_quartos + 0.6 ? 1 : 0) + (t > c.t_filho - 0.4 ? 1 : 0) + (t > c.t_filho + 0.1 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="TRÊS QUARTOS" size={84} />,
    },
    {
      id: "3 esteira", a: t3, b: t4, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_esteira, c.p_usa], punch: [{ at: c.p_esteira, s: 1.0 }, { at: c.p_usa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Gdr n={(t > c.p_esteira + 0.2 ? 1 : 0) + (t > c.p_usa - 0.7 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="E O TERCEIRO?" size={80} />,
    },
    {
      id: "4 pagar", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_pagar, c.v_levar], punch: [{ at: c.v_pagar, s: 1.0 }, { at: c.v_levar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pag n={(t > c.v_pagar - 0.3 ? 1 : 0) + (t > c.v_levar - 0.8 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="PAGAR PARA GUARDAR" cor="red" size={62} />,
    },
    {
      id: "5 jogo", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_jogo, c.a_caminhao, c.a_vermelho], punch: [{ at: c.a_jogo, s: 1.0 }, { at: c.a_caminhao, s: 1.0 }, { at: c.a_vermelho, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Jog n={(t > c.a_caminhao - 1.1 ? 1 : 0) + (t > c.a_vermelho - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t5, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="O JOGO" size={104} />,
    },
    {
      id: "6 coisas", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_grandes], punch: [{ at: c.a_grandes, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Csa n={(t > c.a_grandes - 1.0 ? 1 : 0) + (t > c.a_grandes - 0.6 ? 1 : 0) + (t > c.a_grandes - 0.2 ? 1 : 0) + (t > c.a_grandes + 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="SÓ O GRANDE" size={88} />,
    },
    {
      id: "7 sobra", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_sobra], punch: [{ at: c.a_sobra, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sbr n={t > c.a_sobra - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="OLHE SÓ O VERDE" cor="green" size={72} />,
    },
    {
      id: "8 conta", a: t8, b: t9, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_metros, c.a_cinquenta], punch: [{ at: c.a_metros, s: 1.0 }, { at: c.a_cinquenta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mtr n={(t > c.a_metros + 0.2 ? 1 : 0) + (t > c.a_cinquenta - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="FAÇA A CONTA" size={84} />,
    },
    {
      id: "9 cara", a: t9, b: t10, clima: "tensao", vin: 0.8, push: 0.015, hits: [t9 + 0.5], punch: [{ at: t9 + 0.5, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Etc n={prog(t, t9 + 0.4, 0.01)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="ESTEIRA CARA" cor="red" size={84} />,
    },
    {
      id: "10 prazo", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_prazo], punch: [{ at: c.a_prazo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dta n={t > c.a_prazo - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="SEM ADESIVO?" size={84} />,
    },
    {
      id: "11 bau", a: t11, b: t12, clima: "memoria", vin: 0.8, push: 0.015, hits: [c.a_escolha, c.a_avo], punch: [{ at: c.a_escolha, s: 1.0 }, { at: c.a_avo, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t11 + 0.02} x={540} y={664}><g><Bau n={(t > c.a_escolha - 0.2 ? 1 : 0) + (t > c.a_avo - 0.4 ? 1 : 0)} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="QUEM DECIDE É ELE" size={66} />,
    },
    {
      id: "12 final", a: t12, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_vai, c.d_casa], punch: [{ at: c.d_vai, s: 1.0 }, { at: c.d_casa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_vai - 0.3 ? 1 : 0) + (t > c.d_casa - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="PRIMEIRO, O QUE VAI" cor="green" size={60} />,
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
