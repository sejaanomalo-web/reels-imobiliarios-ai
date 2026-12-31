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
 * ATIVO-D0402-21 — "Cronometre a casa" (grade 02/04/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Torneira com contador → banho frio de toalha → anúncio sem tempo → metros × segundos → cronômetro do celular → chuveiro longe do aquecedor → elevador → sete da manhã → porta até a calçada → linha no anúncio → contar o ruim → técnico → metragem × tempo.
 * Tempos inventados para o exemplo, desenhos ilustrativos. Fontes na Parte A do roteiro.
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
/** Relógio de contar (centro em 0, raio ~120): `v` segundos mostrados. */
const Rel: React.FC<{ x: number; y: number; s?: number; k: string; v: string; z?: number }> = ({ x, y, s = 1, k, v, z = 110 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-22} y={-166} width={44} height={44} fill="#8E9096" /><circle r={126} fill="#F4F4F2" /><circle r={126} fill="none" stroke={k} strokeWidth={18} /><circle r={138} fill="none" strokeWidth={9} /><Tx y={z * 0.36} s={z} cor={INK}>{v}</Tx></g>;
/** Chuveiro (centro em 0, ~200 × 220): `f` cor da água. */
const Chu: React.FC<{ x: number; y: number; s?: number; f: string; t: number }> = ({ x, y, s = 1, f, t }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M96 -120 H40 Q0 -120 0 -80 V-56" fill="none" strokeWidth={36} /><path d="M96 -120 H40 Q0 -120 0 -80 V-56" fill="none" stroke="#8E9096" strokeWidth={16} /><path d="M-86 -6 Q-86 -60 0 -60 Q86 -60 86 -6 Z" fill="#C9CDD4" />{[-56, 0, 56].map((q, i) => <path key={q} d={`M${q} ${20 + ((t * 120 + i * 20) % 44)} v34`} stroke={f} strokeWidth={14} />)}</g>;
/** Torneira aberta e contador: `v` o número. */
export const Tnr: React.FC<{ t: number; v: string; q: boolean }> = ({ t, v, q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-176 0)"><path d="M-130 -80 H20 Q72 -80 72 -30 V6" fill="none" strokeWidth={92} /><path d="M-130 -80 H20 Q72 -80 72 -30 V6" fill="none" stroke="#C9CDD4" strokeWidth={68} /><rect x={-60} y={-186} width={56} height={70} fill="#8E9096" /><rect x={-100} y={-206} width={136} height={38} rx={14} fill={DS.cor.alerta.hex} /><path d={`M72 ${44 + ((t * 130) % 26)} V178`} stroke="#6E86B0" strokeWidth={34} strokeDasharray="70 16" /></g><Rel x={186} y={0} s={1.12} k={q ? DS.cor.alerta.hex : A.hex} v={v} z={q ? 116 : 150} /></g>;
/** Banho frio: `n` 0–2 (1 = quarenta segundos, 2 = toalha). */
export const Bnh: React.FC<{ n: number; t: number }> = ({ n, t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-330} y={-206} width={660} height={404} rx={22} fill="#59606E" /><Chu x={-196} y={16} s={1.12} f="#6E86B0" t={t} /><Tx x={34} y={26} s={92} cor={n > 0 ? "#F4F4F2" : "#8E9096"}>40 s</Tx><g opacity={n > 1 ? 1 : 0.3} transform="translate(232 0)"><path d="M-80 -130 H80" stroke="#C9CDD4" strokeWidth={18} /><path d="M-60 -124 H60 V120 H-60 Z" fill={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} /><path d="M-60 60 H60 M-60 88 H60" strokeWidth={11} /></g></g>;
/** Anúncio sem o tempo: `n` 0–2. */
export const Anc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-206} width={600} height={404} rx={22} fill={n > 0 ? "#F4F4F2" : "#C9CDD4"} />{["2 quartos", "60 m²", "água quente"].map((a, i) => <g key={a} transform={`translate(0 ${-116 + i * 124})`}><circle cx={-232} r={38} fill={i < 2 ? A.hex : n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} strokeWidth={11} />{i < 2 ? <path d="M-249 1 l13 14 l24 -30" fill="none" strokeWidth={13} /> : <Tx x={-232} y={20} s={56} cor={INK}>?</Tx>}<Tx x={46} y={24} s={66} cor={INK}>{a}</Tx></g>)}</g>;
/** Trena × cronômetro: `n` 0–2. */
export const Msg: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.35} transform="translate(-174 0)"><rect x={-160} y={-196} width={320} height={384} rx={20} fill="#F4F4F2" /><rect x={-86} y={-140} width={150} height={150} rx={34} fill="#8E9096" /><circle cx={-11} cy={-65} r={40} fill="#F4F4F2" strokeWidth={11} /><path d="M58 -8 H124 V22" fill="none" strokeWidth={30} /><path d="M58 -8 H120" stroke="#F4F4F2" strokeWidth={12} /><Tx y={138} s={74} cor={INK}>metros</Tx></g><g opacity={n > 1 ? 1 : 0.35} transform="translate(174 0)"><rect x={-160} y={-196} width={320} height={384} rx={20} fill={n > 1 ? A.hex : "#F4F4F2"} /><g transform="translate(0 -46)"><rect x={-16} y={-126} width={32} height={34} fill="#8E9096" strokeWidth={11} /><circle r={88} fill="#F4F4F2" /><path d="M0 0 V-58 M0 0 L38 24" strokeWidth={15} /></g><Tx y={138} s={54} cor={INK}>segundos</Tx></g></g>;
/** Cronômetro do celular: `p` 0–1. */
export const Crn: React.FC<{ p: number; n: number }> = ({ p, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-150} y={-216} width={300} height={424} rx={44} fill="#59606E" /><rect x={-122} y={-176} width={244} height={344} rx={20} fill="#F4F4F2" /><circle cy={-50} r={86} fill={n > 0 ? A.hex : "#C9CDD4"} /><path d={`M0 -50 L${64 * Math.sin(p * 6.28)} ${-50 - 64 * Math.cos(p * 6.28)}`} strokeWidth={16} /><Tx y={122} s={62} cor={INK}>{`0:${String(Math.round(p * 40)).padStart(2, "0")}`}</Tx>{[-1, 1].map((d) => <path key={d} d={`M${d * 200} -90 q${d * 34} 60 0 120`} fill="none" stroke={n > 0 ? A.hex : "#8E9096"} strokeWidth={16} />)}</g>;
/** Do aquecedor ao chuveiro mais longe: `p` 0–1. */
export const Cno: React.FC<{ p: number; t: number }> = ({ p, t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-230 40 V160 H40 V60 H190 V-20" fill="none" strokeWidth={50} /><path d="M-230 40 V160 H40 V60 H190 V-20" fill="none" stroke="#C9CDD4" strokeWidth={28} /><path d="M-230 40 V160 H40 V60 H190 V-20" fill="none" stroke={DS.cor.alerta.hex} strokeWidth={28} pathLength={1} strokeDasharray={`${p} 2`} strokeLinecap="butt" /><rect x={-316} y={-196} width={172} height={250} rx={18} fill="#F4F4F2" /><path d="M-230 -20 q-44 -44 0 -100 q44 56 0 100 Z" fill={DS.cor.alerta.hex} strokeWidth={11} /><Chu x={190} y={-60} s={0.92} f={p > 0.95 ? DS.cor.alerta.hex : "#6E86B0"} t={t} /></g>;
/** Elevador: `p` 0–1 (porta abre), `n` botão aceso. */
export const Elv: React.FC<{ p: number; n: number }> = ({ p, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-250} y={-210} width={350} height={408} fill="#8E9096" /><rect x={-212} y={-150} width={274} height={348} fill={p > 0.2 ? "#F4F4F2" : "#59606E"} />{[-1, 1].map((d) => <rect key={d} x={d < 0 ? -212 - 118 * p + 118 * p : -75 + 118 * p} y={-150} width={137 - 118 * p} height={348} fill="#C9CDD4" />)}<rect x={-118} y={-196} width={86} height={34} rx={8} fill={A.hex} strokeWidth={9} /><rect x={150} y={-70} width={130} height={200} rx={24} fill="#F4F4F2" /><circle cx={215} cy={30} r={42} fill={n > 0 ? A.hex : "#C9CDD4"} /><path d="M196 40 L215 16 L234 40" fill="none" strokeWidth={12} /></g>;
/** Hora em que todo mundo sai: `n` 0–1. */
export const Fil: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={120} y={-120} width={210} height={310} fill="#8E9096" /><path d="M225 -114 V186" strokeWidth={14} />{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${-270 + i * 106} 0)`} opacity={n > 0 || i > 2 ? 1 : 0.35}><circle cy={-14} r={40} fill={DS.apoio.pele[(i * 2 + 1) % 5]} strokeWidth={11} /><path d="M-52 190 V70 Q-52 34 0 34 Q52 34 52 70 V190 Z" fill={["#59606E", "#C9CDD4", "#6E7480", "#F4F4F2"][i]} strokeWidth={11} /></g>)}<g transform="translate(-110 -140)"><rect x={-130} y={-60} width={260} height={112} rx={20} fill={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx y={26} s={84} cor={INK}>7:00</Tx></g></g>;
/** Da porta até a calçada: `p` 0–1, `n` anotado. */
export const Cal: React.FC<{ p: number; n: number }> = ({ p, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-320} y={-196} width={170} height={290} rx={10} fill="#8E9096" /><circle cx={-182} cy={-40} r={12} fill="#F4F4F2" strokeWidth={9} /><path d="M-330 100 H-60 V160 H330" fill="none" stroke="#C9CDD4" strokeWidth={22} /><path d="M-130 30 Q0 -20 60 60 T270 96" fill="none" stroke="#8E9096" strokeWidth={20} strokeDasharray="2 40" /><path d="M-130 30 Q0 -20 60 60 T270 96" fill="none" stroke={A.hex} strokeWidth={24} pathLength={1} strokeDasharray={`${p} 2`} /><g transform="translate(262 -30)"><path d="M0 170 V-40" strokeWidth={34} /><path d="M0 170 V-40" stroke="#C9CDD4" strokeWidth={14} /><rect x={-78} y={-110} width={156} height={80} rx={14} fill="#F4F4F2" /><Tx y={-50} s={58} cor={INK}>rua</Tx></g>{n > 0 ? <g transform="translate(26 -130)"><rect x={-130} y={-62} width={260} height={120} rx={20} fill={A.hex} /><Tx y={26} s={82} cor={INK}>2 min</Tx></g> : null}</g>;
/** Linha nova no anúncio: `n` 0–1. */
export const Lnh: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-310} y={-206} width={620} height={404} rx={22} fill="#F4F4F2" /><path d="M-96 -86 L0 -166 L96 -86 V0 H-96 Z" fill="#8E9096" /><g opacity={n > 0 ? 1 : 0.3}><rect x={-280} y={44} width={560} height={118} rx={20} fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx y={124} s={50} cor={INK}>2 minutos até a rua</Tx></g></g>;
/** Técnico olhando o cano: `n` 0–1. */
export const Tcn: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-330 90 H330" strokeWidth={96} /><path d="M-330 90 H330" stroke="#C9CDD4" strokeWidth={72} /><path d="M-60 40 V140 M60 40 V140" strokeWidth={18} /><g transform={`translate(20 34) rotate(${n > 0 ? 26 : 44})`}><path d="M-26 10 V-190 H26 V10 Z" fill={n > 0 ? A.hex : "#8E9096"} /><path d="M-66 74 Q-80 6 -26 -10 H26 Q80 6 66 74 L30 80 Q34 38 0 36 Q-34 38 -30 80 Z" fill={n > 0 ? A.hex : "#8E9096"} /></g></g>;
/** Metragem de todos × tempo de quem mediu: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 1 ? 0.5 : n > 0 ? 1 : 0.4}>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${-250 + i * 40} ${-60 + i * 40})`}><rect x={-80} y={-120} width={240} height={200} rx={18} fill="#C9CDD4" /><Tx x={40} y={4} s={64} cor={INK}>60 m²</Tx></g>)}</g><g opacity={n > 1 ? 1 : 0.35}><Rel x={190} y={14} s={1.14} k={n > 1 ? A.hex : "#8E9096"} v="40 s" z={86} /></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_esquentar - 1.75;
  const t3 = c.p_anuncio - 1.1;
  const t4 = c.v_metros - 1.0;
  const t5 = c.a_cronometro - 1.9;
  const t6 = c.a_chuveiro - 0.65;
  const t7 = c.a_elevador - 0.55;
  const t8 = c.a_cedo - 0.95;
  const t9 = c.a_calcada - 1.95;
  const t10 = c.a_linha - 1.5;
  const t11 = c.a_conte - 1.3;
  const t12 = c.a_tecnico - 1.1;
  const t13 = c.d_metragem - 0.75;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 torneira", a: 0, b: t2, clima: "pergunta", vin: 0.74, push: 0.015, hits: [c.h_torneira, c.h_quarenta], punch: [{ at: c.h_torneira, s: 1.0 }, { at: c.h_quarenta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tnr t={t} v={t > c.h_quarenta - 0.25 ? "40" : t > c.h_quarenta - 0.6 ? "3" : t > c.h_quarenta - 0.95 ? "2" : t > c.h_quarenta - 1.3 ? "1" : "0"} q={t > c.h_quarenta - 0.25} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="CONTE COMIGO" size={84} />,
    },
    {
      id: "2 banho", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_esquentar, c.t_toalha], punch: [{ at: c.t_esquentar, s: 1.0 }, { at: c.t_toalha, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Bnh t={t} n={(t > c.t_esquentar - 0.9 ? 1 : 0) + (t > c.t_toalha - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="DE TOALHA, NO FRIO" cor="red" size={66} />,
    },
    {
      id: "3 anuncio", a: t3, b: t4, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_anuncio, c.p_mediu], punch: [{ at: c.p_anuncio, s: 1.0 }, { at: c.p_mediu, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Anc n={(t > c.p_anuncio - 0.4 ? 1 : 0) + (t > c.p_mediu - 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="NINGUÉM MEDIU" size={84} />,
    },
    {
      id: "4 metros", a: t4, b: t5, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.v_metros, c.v_segundos], punch: [{ at: c.v_metros, s: 1.0 }, { at: c.v_segundos, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Msg n={(t > c.v_metros - 0.4 ? 1 : 0) + (t > c.v_segundos - 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="O DIA A DIA" cor="green" size={92} />,
    },
    {
      id: "5 cronometro", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_cronometro], punch: [{ at: c.a_cronometro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Crn n={t > c.a_cronometro - 0.3 ? 1 : 0} p={prog(t, c.a_cronometro - 0.3, 1.8, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="USE O CELULAR" size={86} />,
    },
    {
      id: "6 chuveiro", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_chuveiro], punch: [{ at: c.a_chuveiro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cno t={t} p={prog(t, c.a_chuveiro - 0.4, 1.4, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="1 · O MAIS LONGE" size={76} />,
    },
    {
      id: "7 elevador", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_elevador], punch: [{ at: c.a_elevador, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Elv n={t > c.a_elevador + 0.1 ? 1 : 0} p={prog(t, c.a_elevador + 1.0, 0.6, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="2 · O ELEVADOR" size={82} />,
    },
    {
      id: "8 cedo", a: t8, b: t9, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_cedo], punch: [{ at: c.a_cedo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fil n={t > c.a_cedo - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="NA HORA DA FILA" cor="red" size={76} />,
    },
    {
      id: "9 calcada", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_calcada, c.a_anote], punch: [{ at: c.a_calcada, s: 1.0 }, { at: c.a_anote, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cal p={prog(t, c.a_calcada - 1.4, 1.3, ease.inOut)} n={t > c.a_anote - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="3 · ATÉ A RUA" size={86} />,
    },
    {
      id: "10 linha", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_linha], punch: [{ at: c.a_linha, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lnh n={t > c.a_linha - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="FICOU BOM? ANUNCIE" cor="green" size={64} />,
    },
    {
      id: "11 conte", a: t11, b: t12, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_conte], punch: [{ at: c.a_conte, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={c.a_conte - 0.5} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={78}>O banho demora</Tx><Tx y={80} s={78}>uns 40 segundos</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t11, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="FICOU RUIM? CONTE" size={68} />,
    },
    {
      id: "12 tecnico", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_tecnico], punch: [{ at: c.a_tecnico, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tcn n={t > c.a_tecnico - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="TEM CONSERTO?" size={84} />,
    },
    {
      id: "13 final", a: t13, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_metragem, c.d_tempo], punch: [{ at: c.d_metragem, s: 1.0 }, { at: c.d_tempo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_metragem - 0.4 ? 1 : 0) + (t > c.d_tempo - 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="SÓ QUEM MEDIU" cor="green" size={82} />,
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
