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
 * ATIVO-D0407-10 — "Quero vender, mas ninguém pode saber" (grade 07/04/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Casa e psiu → placa, anúncio e vizinho riscados → casa coberta por um pano → esconder de quem → anúncio sem pista → parente que é dono assina → segurança e fotos em mãos → três combinados → abrir ou esperar → megafone pequeno.
 * Dono e casa inventados, desenhos ilustrativos. Fontes na Parte A do roteiro.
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
/** Pessoa-ícone (base em 0, ~170 × 260). */
const Pes: React.FC<{ x: number; y: number; s?: number; k: string; p: string }> = ({ x, y, s = 1, k, p }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle cy={-196} r={52} fill={p} /><path d="M-84 0 Q-84 -126 0 -126 Q84 -126 84 0 Z" fill={k} /></g>;
/** Casa de frente (base em 0, ~420 × 390): `g` gente na janela, `v` vidro. */
const Lar: React.FC<{ x: number; y: number; s?: number; k: string; g?: string; v?: string }> = ({ x, y, s = 1, k, g, v = "#F4F4F2" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-170} y={-230} width={340} height={230} fill={k} /><path d="M-214 -224 L0 -390 L214 -224 Z" fill="#59606E" /><rect x={-96} y={-190} width={192} height={150} rx={10} fill={v} strokeWidth={12} />{g ? <g>{[[-42, 3, 1], [42, 1, 1], [0, 2, 0.72]].map(([q, p, e]) => <g key={q} transform={`translate(${q} -42) scale(${e})`}><circle cy={-86} r={27} fill={DS.apoio.pele[p]} strokeWidth={9} /><path d="M-42 0 Q-42 -56 0 -56 Q42 -56 42 0 Z" fill={g} strokeWidth={9} /></g>)}</g> : null}</g>;
/** Selo de certo (`c`) ou de errado (centro em 0). */
const Sel: React.FC<{ x: number; y: number; c: boolean; r?: number }> = ({ x, y, c, r = 44 }) => <g transform={`translate(${x} ${y}) scale(${r / 44})`}><circle r={44} fill={c ? A.hex : DS.cor.alerta.hex} strokeWidth={11} /><path d={c ? "M-19 2 l13 14 l25 -31" : "M-16 -16 L16 16 M16 -16 L-16 16"} fill="none" strokeWidth={12} /></g>;
/** Cartão (centro em 0). */
const Cd: React.FC<{ x: number; y?: number; w: number; h: number; k: string }> = ({ x, y = 0, w, h, k }) => <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={24} fill={k} />;
/** Placa com haste (centro da tábua em 0). */
const Plq: React.FC<{ x: number; y: number; s?: number; k: string; a: string }> = ({ x, y, s = 1, k, a }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-15} y={80} width={30} height={150} fill="#8E9096" /><rect x={-152} y={-92} width={304} height={184} rx={20} fill={k} /><Tx y={30} s={86} cor={INK}>{a}</Tx></g>;
/** Celular (centro em 0, 210 × 380). */
const Cel: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode }> = ({ x, y, s = 1, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-105} y={-190} width={210} height={380} rx={32} fill="#59606E" /><rect x={-82} y={-154} width={164} height={300} rx={14} fill="#F4F4F2" strokeWidth={11} />{children}</g>;
/** A casa e o pedido de silêncio: `n` 0–2. */
export const Psi: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={-130} y={196} s={1.02} k={n > 0 ? A.hex : "#C9CDD4"} />{n > 1 ? <g transform="translate(196 -110)"><path d="M-130 -72 H130 Q156 -72 156 -46 V46 Q156 72 130 72 H-40 L-104 118 L-92 72 H-130 Q-156 72 -156 46 V-46 Q-156 -72 -130 -72 Z" fill="#F4F4F2" /><Tx y={30} s={92} cor={INK}>psiu!</Tx></g> : null}</g>;
/** Nada de placa, anúncio, vizinho: `n` 0–3. */
export const Nad: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4}><Plq x={-228} y={-60} s={0.62} k="#F4F4F2" a="vende" />{n > 0 ? <Sel x={-140} y={-130} c={false} r={48} /> : null}</g><g opacity={n > 1 ? 1 : 0.4}><Cel x={0} y={0} s={0.86}><rect x={-60} y={-130} width={120} height={96} rx={10} fill="#6E86B0" strokeWidth={9} /><path d="M-56 0 H56 M-56 40 H20" stroke="#C9CDD4" strokeWidth={15} /></Cel>{n > 1 ? <Sel x={84} y={-150} c={false} r={48} /> : null}</g><g opacity={n > 2 ? 1 : 0.4}><Pes x={226} y={150} s={0.96} k="#6E7480" p={DS.apoio.pele[2]} />{n > 2 ? <Sel x={300} y={-104} c={false} r={48} /> : null}</g></g>;
/** Casa coberta por um pano: `n` 0–2. */
export const Pan: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-110 196)"><path d="M-206 0 L-190 -240 L0 -392 L190 -240 L206 0 Q172 -34 138 0 Q104 -34 69 0 Q34 -34 0 0 Q-34 -34 -69 0 Q-104 -34 -138 0 Q-172 -34 -206 0 Z" fill="#C9CDD4" /><path d="M-120 -40 Q-104 -170 -40 -250 M70 -40 Q92 -150 60 -250 M-10 -50 V-190" stroke="#8E9096" strokeWidth={13} fill="none" /></g><Pes x={n > 0 ? 236 : 190} y={196} s={0.92} k="#6E86B0" p={DS.apoio.pele[1]} />{n > 0 ? <Tx x={236} y={-70} s={120} cor={DS.cor.alerta.hex}>?</Tx> : null}{n > 1 ? <g transform="translate(-110 -20)"><rect x={-150} y={-58} width={300} height={116} rx={20} fill={DS.cor.alerta.hex} /><Tx y={22} s={62} cor={INK}>demora</Tx></g> : null}</g>;
/** Anúncio sem pista: `n` 0–3. */
export const Vzn: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["sem placa", "sem fachada", "sem a rua"].map((a, i) => <g key={a} transform={`translate(0 ${-136 + i * 136})`} opacity={n > i ? 1 : 0.35}><rect x={-300} y={-58} width={600} height={116} rx={20} fill={n > i ? "#F4F4F2" : "#C9CDD4"} /><Tx x={50} y={24} s={68} cor={INK}>{a}</Tx>{n > i ? <Sel x={-230} y={0} c r={40} /> : <circle cx={-230} r={38} fill="#C9CDD4" strokeWidth={11} />}</g>)}</g>;
/** Parente que também é dono: `n` 0–2. */
export const Par: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={-222} y={186} s={1.1} k="#6E7480" p={DS.apoio.pele[0]} /><Pes x={222} y={186} s={1.1} k={n > 0 ? DS.cor.alerta.hex : "#8E9096"} p={DS.apoio.pele[0]} />{n > 1 ? <g><rect x={-116} y={-190} width={232} height={376} rx={18} fill="#F4F4F2" /><path d="M-78 -140 H78 M-78 -96 H78 M-78 -52 H20" stroke="#C9CDD4" strokeWidth={16} />{[20, 116].map((y) => <g key={y}><path d={`M-72 ${y} q18 -42 32 -4 t28 -4 t26 -10 T62 ${y - 10}`} fill="none" stroke={A.hex} strokeWidth={13} /><path d={`M-80 ${y + 26} H80`} strokeWidth={8} /></g>)}</g> : <g transform="translate(0 -40)"><path d="M-48 -116 H48 L116 -48 V48 L48 116 H-48 L-116 48 V-48 Z" fill={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx y={26} s={76} cor={INK}>pare</Tx></g>}</g>;
/** Segurança e fotos em mãos: `n` 0–2. */
export const Sgr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-172 0)" opacity={n > 1 ? 0.55 : 1}><path d="M0 -196 L150 -136 V10 Q150 130 0 196 Q-150 130 -150 10 V-136 Z" fill={n > 0 ? A.hex : "#C9CDD4"} /><rect x={-58} y={-20} width={116} height={92} rx={12} fill="#F4F4F2" /><path d="M-36 -20 V-52 Q-36 -90 0 -90 Q36 -90 36 -52 V-20" fill="none" strokeWidth={17} /></g><g opacity={n > 1 ? 1 : 0.35}><Cel x={178} y={0}><g transform="translate(0 -30) scale(0.34)"><path d="M-170 0 V-230 L0 -380 L170 -230 V0 Z" transform="translate(0 120)" fill={n > 1 ? A.hex : "#C9CDD4"} strokeWidth={26} /></g><path d="M-52 60 H52 M-52 98 H10" stroke="#C9CDD4" strokeWidth={15} /></Cel></g></g>;
/** Três combinados: `n` 0–3. */
export const Cmb: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-280} y={-204} width={560} height={402} rx={24} fill="#F4F4F2" />{["onde", "quem", "até quando"].map((a, i) => <g key={a} transform={`translate(0 ${-130 + i * 128})`} opacity={n > i ? 1 : 0.4}><circle cx={-204} r={44} fill={n > i ? A.hex : "#C9CDD4"} strokeWidth={11} /><Tx x={-204} y={21} s={58} cor={INK}>{String(i + 1)}</Tx><Tx x={58} y={22} s={62} cor={INK}>{a}</Tx></g>)}</g>;
/** Abrir mais ou esperar mais: `n` 0–2. */
export const Abr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.35}><Cd x={-174} w={322} h={370} k={n > 0 ? A.hex : "#C9CDD4"} /><path d="M-280 20 V-130 H-190 V20 Z M-190 -130 L-104 -94 V56 L-190 20" fill="#F4F4F2" /><circle cx={-124} cy={-26} r={8} fill={INK} strokeWidth={4} /><Tx x={-174} y={140} s={72} cor={INK}>abrir</Tx></g><g opacity={n > 1 ? 1 : 0.35}><Cd x={174} w={322} h={370} k="#F4F4F2" /><path d="M110 -146 H238 M110 26 H238 M124 -146 Q124 -92 164 -60 Q124 -28 124 26 M224 -146 Q224 -92 184 -60 Q224 -28 224 26" fill="none" strokeWidth={15} /><path d="M136 18 Q174 -40 212 18 Z" fill="#6E86B0" strokeWidth={6} /><Tx x={174} y={140} s={72} cor={INK}>esperar</Tx></g></g>;
/** Megafone pequeno e silêncio: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-170 -20)" opacity={n > 0 ? 1 : 0.4}><path d="M-110 -34 H-40 L56 -96 V96 L-40 34 H-110 Z" fill={n > 0 ? A.hex : "#C9CDD4"} /><path d="M-74 34 L-56 112 H-14 L-30 34" fill="#C9CDD4" />{n > 0 ? <path d="M88 -40 Q112 0 88 40 M122 -66 Q162 0 122 66" fill="none" stroke={A.hex} strokeWidth={17} /> : null}<Tx x={0} y={200} s={62} cor="#F4F4F2">baixinho</Tx></g><g transform="translate(186 -20)" opacity={n > 1 ? 1 : 0.35}><circle r={116} fill={DS.apoio.pele[1]} /><circle cx={-40} cy={-26} r={11} fill={INK} strokeWidth={4} /><circle cx={40} cy={-26} r={11} fill={INK} strokeWidth={4} /><path d="M-46 48 H46 M-28 34 V62 M0 34 V62 M28 34 V62" strokeWidth={12} />{n > 1 ? <Sel x={92} y={-92} c={false} r={50} /> : null}<Tx x={0} y={200} s={62} cor="#F4F4F2">calado</Tx></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_placa - 0.9;
  const t3 = c.p_adivinha - 1.4;
  const t4 = c.v_pergunta - 1.9;
  const t5 = c.a_vizinho - 0.75;
  const t6 = c.a_parente - 0.9;
  const t7 = c.a_seguranca - 0.4;
  const t8 = c.a_aparecer - 2.5;
  const t9 = c.a_abrir - 2.3;
  const t10 = c.d_baixinho - 0.95;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 psiu", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_casa, c.h_saber], punch: [{ at: c.h_casa, s: 1.0 }, { at: c.h_saber, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Psi n={prog(t, c.h_casa - 0.4, 0.01) + (t > c.h_saber - 0.8 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="VENDER EM SEGREDO" size={68} />,
    },
    {
      id: "2 nada", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_placa, c.t_anuncio, c.t_vizinho], punch: [{ at: c.t_placa, s: 1.0 }, { at: c.t_anuncio, s: 1.0 }, { at: c.t_vizinho, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Nad n={(t > c.t_placa - 0.3 ? 1 : 0) + (t > c.t_anuncio - 0.3 ? 1 : 0) + (t > c.t_vizinho - 0.1 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="NADA PODE APARECER" cor="red" size={62} />,
    },
    {
      id: "3 pano", a: t3, b: t4, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_adivinha, c.p_demorar], punch: [{ at: c.p_adivinha, s: 1.0 }, { at: c.p_demorar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pan n={(t > c.p_adivinha - 0.3 ? 1 : 0) + (t > c.p_demorar - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="QUEM VAI ACHAR?" size={74} />,
    },
    {
      id: "4 quem", a: t4, b: t5, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.v_pergunta, c.v_quem], punch: [{ at: c.v_pergunta, s: 1.0 }, { at: c.v_quem, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t4 + 0.3} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={100}>Esconder</Tx><Tx y={80} s={100}>de quem?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t4, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="A PERGUNTA CERTA" size={70} />,
    },
    {
      id: "5 vizinho", a: t5, b: t6, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_vizinho, c.a_fachada], punch: [{ at: c.a_vizinho, s: 1.0 }, { at: c.a_fachada, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Vzn n={(t > c.a_vizinho + 1.6 ? 1 : 0) + (t > c.a_fachada - 0.3 ? 1 : 0) + (t > c.a_fachada + 0.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="1 · DO VIZINHO" cor="green" size={80} />,
    },
    {
      id: "6 parente", a: t6, b: t7, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_parente, c.a_assinar], punch: [{ at: c.a_parente, s: 1.0 }, { at: c.a_assinar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Par n={(t > c.a_parente - 0.1 ? 1 : 0) + (t > c.a_assinar - 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="2 · DE UM PARENTE" cor="red" size={70} />,
    },
    {
      id: "7 seguranca", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_seguranca, c.a_fotos], punch: [{ at: c.a_seguranca, s: 1.0 }, { at: c.a_fotos, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sgr n={(t > c.a_seguranca - 0.15 ? 1 : 0) + (t > c.a_fotos - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="3 · POR SEGURANÇA" size={72} />,
    },
    {
      id: "8 combinados", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_aparecer, c.a_visitar, c.a_segredo], punch: [{ at: c.a_aparecer, s: 1.0 }, { at: c.a_visitar, s: 1.0 }, { at: c.a_segredo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cmb n={(t > c.a_aparecer - 0.6 ? 1 : 0) + (t > c.a_visitar - 0.3 ? 1 : 0) + (t > c.a_segredo - 0.8 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="NO PAPEL" size={92} />,
    },
    {
      id: "9 abrir", a: t9, b: t10, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_abrir, c.a_esperar], punch: [{ at: c.a_abrir, s: 1.0 }, { at: c.a_esperar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Abr n={(t > c.a_abrir - 0.3 ? 1 : 0) + (t > c.a_esperar - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="ACABOU O PRAZO" size={76} />,
    },
    {
      id: "10 final", a: t10, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_baixinho, c.d_calado], punch: [{ at: c.d_baixinho, s: 1.0 }, { at: c.d_calado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_baixinho - 0.35 ? 1 : 0) + (t > c.d_calado - 0.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="DÁ PARA VENDER" cor="green" size={74} />,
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
