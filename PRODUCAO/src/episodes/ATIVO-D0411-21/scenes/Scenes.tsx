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
 * ATIVO-D0411-21 — "Combine uma frase com um colega" (grade 11/04/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Papel entre colegas → imóvel vazio com desconhecido → medo ao lado → frase comum → pasta vermelha → colega entende → polícia → guia → nome e luz do dia → localização → saída → compromisso → comissão → teste → combine.
 * Pessoas e frase inventadas. Fontes na Parte A do roteiro.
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
/** Pessoa-ícone (base em 0, ~170 × 260). */
const Pes: React.FC<{ x: number; y: number; s?: number; k: string; p: string }> = ({ x, y, s = 1, k, p }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle cy={-196} r={52} fill={p} /><path d="M-84 0 Q-84 -126 0 -126 Q84 -126 84 0 Z" fill={k} /></g>;
/** Casa de frente (base em 0, ~420 × 390): `g` gente na janela, `v` vidro. */
const Lar: React.FC<{ x: number; y: number; s?: number; k: string; g?: string; v?: string }> = ({ x, y, s = 1, k, g, v = "#F4F4F2" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-170} y={-230} width={340} height={230} fill={k} /><path d="M-214 -224 L0 -390 L214 -224 Z" fill="#59606E" /><rect x={-96} y={-190} width={192} height={150} rx={10} fill={v} strokeWidth={12} />{g ? <g>{[[-42, 3, 1], [42, 1, 1], [0, 2, 0.72]].map(([q, p, e]) => <g key={q} transform={`translate(${q} -42) scale(${e})`}><circle cy={-86} r={27} fill={DS.apoio.pele[p]} strokeWidth={9} /><path d="M-42 0 Q-42 -56 0 -56 Q42 -56 42 0 Z" fill={g} strokeWidth={9} /></g>)}</g> : null}</g>;
/** Selo de certo (`c`) ou de errado (centro em 0). */
const Sel: React.FC<{ x: number; y: number; c: boolean; r?: number }> = ({ x, y, c, r = 44 }) => <g transform={`translate(${x} ${y}) scale(${r / 44})`}><circle r={44} fill={c ? A.hex : DS.cor.alerta.hex} strokeWidth={11} /><path d={c ? "M-19 2 l13 14 l25 -31" : "M-16 -16 L16 16 M16 -16 L-16 16"} fill="none" strokeWidth={12} /></g>;
/** Cartão (centro em 0). */
const Cd: React.FC<{ x: number; y?: number; w: number; h: number; k: string }> = ({ x, y = 0, w, h, k }) => <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={24} fill={k} />;
/** Celular (centro em 0, 220 × 380). */
const Cel: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode }> = ({ x, y, s = 1, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-110} y={-190} width={220} height={380} rx={30} fill="#2C3444" /><rect x={-92} y={-158} width={184} height={316} rx={12} fill="#F4F4F2" strokeWidth={9} />{children}</g>;
/** Pasta (centro em 0, 220 × 160). */
const Pst: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-110 -80 H-30 L-6 -52 H110 V80 H-110 Z" fill={k} /><path d="M-110 -20 H110" strokeWidth={9} /></g>;
/** Balão pequeno (centro em 0, `w` × 120). */
const Blp: React.FC<{ x: number; y: number; w: number; k: string; b?: number }> = ({ x, y, w, k, b = 0 }) => <path transform={`translate(${x} ${y})`} d={`M${-w / 2 + 22} -60 H${w / 2 - 22} Q${w / 2} -60 ${w / 2} -38 V38 Q${w / 2} 60 ${w / 2 - 22} 60 H${b + 26} L${b} 100 L${b - 20} 60 H${-w / 2 + 22} Q${-w / 2} 60 ${-w / 2} 38 V-38 Q${-w / 2} -60 ${-w / 2 + 22} -60 Z`} fill={k} />;
/** Frase guardada entre dois colegas: `n` 0–1. */
export const Sgr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={-214} y={190} s={1.1} k="#2F3F66" p={DS.apoio.pele[1]} /><Pes x={214} y={190} s={1.1} k="#6E86B0" p={DS.apoio.pele[4]} /><g transform="translate(0 -40)"><rect x={-104} y={-130} width={208} height={260} rx={14} fill="#F4F4F2" /><path d="M-64 -84 H64 M-64 -44 H20" stroke="#C9CDD4" strokeWidth={15} /><g opacity={n > 0 ? 1 : 0.3}><path d="M-32 30 V4 a32 32 0 0 1 64 0 V30" fill="none" strokeWidth={15} /><rect x={-52} y={26} width={104} height={82} rx={14} fill={n > 0 ? A.hex : "#C9CDD4"} /><circle cy={66} r={11} fill={INK} stroke="none" /></g></g></g>;
/** Sozinho com quem conheceu hoje: `n` 0–2. */
export const Vaz: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={-60} y={190} s={0.98} k="#59606E" v="#2C3444" /><g opacity={n > 0 ? 1 : 0.35}><Pes x={-250} y={190} s={0.74} k="#2F3F66" p={DS.apoio.pele[1]} /></g><g opacity={n > 1 ? 1 : 0.35}><Pes x={222} y={190} s={0.98} k="#8E9096" p="#C9CDD4" /><Tx x={222} y={24} s={84} cor={INK}>?</Tx><rect x={118} y={-186} width={208} height={88} rx={16} fill={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx x={222} y={-124} s={58} cor={INK}>hoje</Tx></g></g>;
/** Como pedir ajuda com a pessoa do lado?: `n` 0–2. */
export const Med: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4}><Sel x={-250} y={-150} c={n < 2} r={48} /></g><Pes x={-90} y={190} s={1.12} k="#2F3F66" p={DS.apoio.pele[1]} /><Pes x={150} y={190} s={1.12} k="#8E9096" p="#C9CDD4" /><rect x={-168} y={-64} width={48} height={92} rx={12} fill="#2C3444" strokeWidth={9} /><g opacity={n > 1 ? 1 : 0}><Blp x={-60} y={-142} w={220} k={DS.cor.alerta.hex} b={-20} /><Tx x={-60} y={-116} s={78} cor={INK}>. . .</Tx></g></g>;
/** Grito × frase comum: `n` 0–2. */
export const Cmm: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4}><Blp x={-30} y={-120} w={440} k={DS.cor.alerta.hex} b={-120} /><Tx x={-30} y={-92} s={78} cor={INK}>Socorro!</Tx><Sel x={250} y={-120} c={false} r={52} /></g><g opacity={n > 1 ? 1 : 0.35}><Blp x={-30} y={92} w={440} k={n > 1 ? A.hex : "#C9CDD4"} b={-120} /><Tx x={-30} y={114} s={66} cor={INK}>Viu a pasta?</Tx>{n > 1 ? <Sel x={250} y={92} c r={52} /> : null}</g></g>;
/** Pasta vermelha debaixo do balão. */
export const Pvm: React.FC = () => <g stroke={INK} strokeWidth={12} strokeLinejoin="round"><Pst x={0} y={0} k={DS.cor.alerta.hex} /></g>;
/** Um não estranha, o outro entende: `n` 0–2. */
export const Ntd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["quem ouve", "seu colega"].map((a, i) => <g key={a} transform={`translate(${-174 + i * 348} 0)`} opacity={n > i ? 1 : 0.35}><Cd x={0} w={326} h={400} k={n > i ? (i ? A.hex : "#F4F4F2") : "#C9CDD4"} /><Pes x={0} y={102} s={0.86} k={i ? "#2F3F66" : "#8E9096"} p={i ? DS.apoio.pele[4] : "#C9CDD4"} /><g transform="translate(104 -140)"><circle r={42} fill="#F4F4F2" /><Tx y={22} s={62} cor={INK}>{i ? "!" : "–"}</Tx></g><Tx y={168} s={54} cor={INK}>{a}</Tx></g>)}</g>;
/** Liga de novo e chama a polícia: `n` 0–2, `w` pisca. */
export const Plc: React.FC<{ n: number; w: number }> = ({ n, w }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Cel x={-170} y={0} s={1.02}><g opacity={n > 0 ? 1 : 0.3}><path d="M-46 -70 q-8 70 62 98 l30 -30 l-34 -26 l-18 14 q-14 -12 -16 -28 l16 -16 l-16 -36 Z" fill={A.hex} strokeWidth={10} /></g><Tx y={118} s={48} cor={INK}>colega</Tx></Cel><g opacity={n > 1 ? 1 : 0.3} transform="translate(166 0)"><path d="M-84 20 V-40 Q-84 -124 0 -124 Q84 -124 84 -40 V20 Z" fill={n > 1 && w % 2 < 1 ? DS.cor.alerta.hex : "#6E86B0"} /><rect x={-112} y={20} width={224} height={42} rx={10} fill="#C9CDD4" /><path d="M-118 -110 L-156 -146 M118 -110 L156 -146 M0 -156 V-200" stroke="#F4F4F2" strokeWidth={17} /><Tx y={168} s={104} cor="#F4F4F2">190</Tx></g></g>;
/** Guia de segurança dos corretores americanos. */
export const Gia: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-190 -196 H160 Q190 -196 190 -166 V194 H-160 Q-190 194 -190 164 Z" fill="#2F3F66" /><path d="M-190 164 Q-190 134 -160 134 H190" fill="none" strokeWidth={12} /><path d="M0 -150 L92 -116 V-50 Q92 30 0 70 Q-92 30 -92 -50 V-116 Z" fill={n > 0 ? A.hex : "#C9CDD4"} />{n > 0 ? <path d="M-40 -44 l28 32 l54 -66" fill="none" strokeWidth={20} /> : null}<Tx y={118} s={46} cor="#F4F4F2">segurança</Tx></g>;
/** Nome completo e luz do dia: `n` 0–2. */
export const Nme: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-160 0)" opacity={n > 0 ? 1 : 0.4}><rect x={-146} y={-190} width={292} height={380} rx={20} fill="#F4F4F2" /><Pes x={0} y={-6} s={0.62} k="#6E86B0" p={DS.apoio.pele[3]} /><rect x={-118} y={28} width={236} height={64} rx={12} fill={n > 0 ? A.hex : "#C9CDD4"} strokeWidth={8} /><Tx y={76} s={46} cor={INK}>nome</Tx><path d="M-100 134 H100" stroke="#C9CDD4" strokeWidth={15} /></g><g transform="translate(180 -20)" opacity={n > 1 ? 1 : 0.35}><circle r={74} fill="#F4F4F2" />{Array.from({ length: 8 }, (_, i) => <path key={i} d="M0 -104 V-144" stroke="#F4F4F2" strokeWidth={20} transform={`rotate(${i * 45})`} />)}<Tx y={206} s={62} cor={n > 1 ? A.hex : "#F4F4F2"}>de dia</Tx></g></g>;
/** Localização e hora de terminar: `n` 0–2. */
export const Loc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Cel x={-160} y={0} s={1.06}><path d="M-88 40 H88 M-30 -150 V152 M40 -150 L88 -60" stroke="#C9CDD4" strokeWidth={12} /><g opacity={n > 0 ? 1 : 0.3}><path d="M0 76 C-70 -10 -58 -84 0 -84 C58 -84 70 -10 0 76 Z" fill={n > 0 ? A.hex : "#C9CDD4"} /><circle cy={-26} r={20} fill="#F4F4F2" strokeWidth={9} /></g></Cel><g transform="translate(180 -40)" opacity={n > 1 ? 1 : 0.35}><circle r={112} fill="#F4F4F2" /><path d="M0 0 V-74 M0 0 L52 34" strokeWidth={17} /><Tx y={196} s={62} cor={n > 1 ? A.hex : "#F4F4F2"}>até 16h</Tx></g></g>;
/** Do lado da saída: `n` 0–1. */
export const Sda: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-196} width={600} height={390} rx={10} fill="#59606E" /><path d="M-300 194 H300" stroke="#C9CDD4" strokeWidth={18} /><rect x={-262} y={-120} width={150} height={314} rx={8} fill={n > 0 ? A.hex : "#2C3444"} /><circle cx={-136} cy={42} r={12} fill={INK} stroke="none" /><Tx x={-187} y={-140} s={46} cor={n > 0 ? A.hex : "#F4F4F2"}>saída</Tx><Pes x={-20} y={190} s={0.98} k="#2F3F66" p={DS.apoio.pele[1]} /><Pes x={204} y={190} s={0.98} k="#8E9096" p="#C9CDD4" /></g>;
/** Mala de dinheiro × pessoa: `n` 0–2. */
export const Com: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-164 0)" opacity={n > 0 ? 1 : 0.4}><path d="M-46 -110 L-70 -160 H70 L46 -110 Q130 -30 118 90 Q110 160 0 160 Q-110 160 -118 90 Q-130 -30 -46 -110 Z" fill={n > 0 ? "#8E9096" : "#C9CDD4"} /><path d="M-52 -108 H52" strokeWidth={15} /><Tx y={78} s={104} cor={INK}>R$</Tx></g><g opacity={n > 1 ? 1 : 0.35}><path d="M-10 -26 H44 M-10 26 H44" stroke="#F4F4F2" strokeWidth={17} /><path d="M44 -70 L-10 70" stroke={DS.cor.alerta.hex} strokeWidth={17} /><Pes x={190} y={176} s={1.24} k={A.hex} p={DS.apoio.pele[1]} /></g></g>;
/** Teste da frase entre dois celulares: `n` 0–2. */
export const Tst: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Cel x={-190} y={0} s={1.0}><Pst x={0} y={-14} s={0.6} k={DS.cor.alerta.hex} /></Cel><path d="M-54 -20 H54 m-34 -34 l34 34 l-34 34" fill="none" stroke={n > 0 ? A.hex : "#8E9096"} strokeWidth={22} /><g opacity={n > 0 ? 1 : 0.4}><Cel x={190} y={0} s={1.0}>{n > 1 ? <Sel x={0} y={0} c r={62} /> : <Tx y={26} s={76} cor={INK}>. . .</Tx>}</Cel></g></g>;
/** Combinado: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={-196} y={190} s={1.16} k="#2F3F66" p={DS.apoio.pele[1]} /><Pes x={196} y={190} s={1.16} k="#6E86B0" p={DS.apoio.pele[4]} /><path d="M-126 118 H126" stroke={INK} strokeWidth={54} /><path d="M-126 118 H-6" stroke={DS.apoio.pele[1]} strokeWidth={32} /><path d="M126 118 H6" stroke={DS.apoio.pele[4]} strokeWidth={32} /><g opacity={n > 0 ? 1 : 0.3}><Pst x={0} y={-96} s={0.94} k={n > 1 ? A.hex : DS.cor.alerta.hex} /></g>{n > 1 ? <Sel x={92} y={-168} c r={46} /> : null}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_sozinho - 0.7;
  const t3 = c.p_certo - 1.2;
  const t4 = c.v_comum - 1.5;
  const t5 = c.a_vermelha - 1.6;
  const t6 = c.a_entende - 1.7;
  const t7 = c.a_policia - 1.7;
  const t8 = c.a_policia + 0.9;
  const t9 = c.a_nome - 1.7;
  const t10 = c.a_localizacao - 1.0;
  const t11 = c.a_saida - 1.5;
  const t12 = c.a_compromisso - 1.4;
  const t13 = c.a_comissao - 0.7;
  const t14 = c.a_teste - 1.5;
  const t15 = c.d_nunca - 0.9;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 frase", a: 0, b: t2, clima: "explicacao", vin: 0.74, push: 0.015, hits: [c.h_visita, c.h_secreta], punch: [{ at: c.h_visita, s: 1.0 }, { at: c.h_secreta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sgr n={t > c.h_secreta - 0.4 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="UMA FRASE SECRETA" size={68} />,
    },
    {
      id: "2 sozinho", a: t2, b: t3, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_sozinho, c.t_hoje], punch: [{ at: c.t_sozinho, s: 1.0 }, { at: c.t_hoje, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Vaz n={(t > c.t_sozinho - 0.3 ? 1 : 0) + (t > c.t_hoje - 0.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="SOZINHO" size={100} />,
    },
    {
      id: "3 medo", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_certo, c.p_medo], punch: [{ at: c.p_certo, s: 1.0 }, { at: c.p_medo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Med n={(t > c.p_certo - 0.3 ? 1 : 0) + (t > c.p_medo - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="E SE DER MEDO?" cor="red" size={80} />,
    },
    {
      id: "4 comum", a: t4, b: t5, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.v_comum], punch: [{ at: c.v_comum, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cmm n={(t > c.v_comum - 1.0 ? 1 : 0) + (t > c.v_comum - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="PARECE COMUM" cor="green" size={82} />,
    },
    {
      id: "5 pasta", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_vermelha], punch: [{ at: c.a_vermelha, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={c.a_vermelha - 0.9} x={540} y={570}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={70}>Você viu a</Tx><Tx y={80} s={70}>pasta vermelha?</Tx></Balao></Pop><g transform="translate(540 806) scale(0.8)" opacity={0.25 + 0.75 * prog(t, c.a_vermelha - 0.3, 0.3)}><Pvm /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t5, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="POR EXEMPLO" size={88} />,
    },
    {
      id: "6 entende", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_entende], punch: [{ at: c.a_entende, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ntd n={(t > c.a_entende - 1.3 ? 1 : 0) + (t > c.a_entende - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="SÓ UM ENTENDE" size={80} />,
    },
    {
      id: "7 policia", a: t7, b: t8, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_policia], punch: [{ at: c.a_policia, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Plc n={(t > c.a_policia - 1.2 ? 1 : 0) + (t > c.a_policia - 0.3 ? 1 : 0)} w={t * 4} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="ELE AGE" cor="red" size={104} />,
    },
    {
      id: "8 guia", a: t8, b: t9, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.a_policia + 1.6], punch: [{ at: c.a_policia + 1.6, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Gia n={t > c.a_policia + 1.5 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="EXISTE UM GUIA" size={78} />,
    },
    {
      id: "9 nome", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_nome, c.a_luz], punch: [{ at: c.a_nome, s: 1.0 }, { at: c.a_luz, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Nme n={(t > c.a_nome - 0.4 ? 1 : 0) + (t > c.a_luz - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="ANTES DE MARCAR" size={72} />,
    },
    {
      id: "10 local", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_localizacao], punch: [{ at: c.a_localizacao, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Loc n={(t > c.a_localizacao - 0.4 ? 1 : 0) + (t > c.a_localizacao + 0.8 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="AVISE ONDE ESTÁ" size={74} />,
    },
    {
      id: "11 saida", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_saida], punch: [{ at: c.a_saida, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sda n={t > c.a_saida - 0.4 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="PERTO DA SAÍDA" cor="green" size={76} />,
    },
    {
      id: "12 desculpa", a: t12, b: t13, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_compromisso], punch: [{ at: c.a_compromisso, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={c.a_compromisso - 0.7} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={88}>Surgiu um</Tx><Tx y={80} s={88}>compromisso!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="NÃO GOSTOU?" size={86} />,
    },
    {
      id: "13 comissao", a: t13, b: t14, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_comissao], punch: [{ at: c.a_comissao, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Com n={(t > c.a_comissao - 0.4 ? 1 : 0) + (t > c.a_comissao - 0.1 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="NADA VALE ISSO" cor="red" size={78} />,
    },
    {
      id: "14 teste", a: t14, b: t15, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_teste], punch: [{ at: c.a_teste, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tst n={(t > c.a_teste - 0.7 ? 1 : 0) + (t > c.a_teste - 0.1 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="TESTE UMA VEZ" size={80} />,
    },
    {
      id: "15 final", a: t15, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_nunca, c.d_combine], punch: [{ at: c.d_nunca, s: 1.0 }, { at: c.d_combine, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_nunca - 0.4 ? 1 : 0) + (t > c.d_combine - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="COMBINE HOJE" cor="green" size={86} />,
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
