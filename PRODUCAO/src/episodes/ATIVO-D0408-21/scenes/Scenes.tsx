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
 * ATIVO-D0408-21 — "O envelope do primeiro dia" (grade 08/04/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Envelope → três linhas → varanda e escola esquecida → paixão → data e casa → abrir e comparar → casa ou vida → depois da mudança → dois envelopes → conversa antes → varanda × escola.
 * Cliente e imóveis inventados. Fontes na Parte A do roteiro.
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
/** Envelope (centro em 0, 360 × 240): `ab` aberto. */
const Env: React.FC<{ x: number; y: number; s?: number; r?: number; k: string; ab?: boolean }> = ({ x, y, s = 1, r = 0, k, ab }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-180} y={-120} width={360} height={240} rx={16} fill={k} />{ab ? <path d="M-180 -110 L0 -236 L180 -110 Z" fill={k} /> : <path d="M-176 -112 L0 28 L176 -112" fill="none" strokeWidth={14} />}</g>;
/** Coração (centro em 0, ~200). */
const Cor: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 92 C-150 -10 -96 -108 -40 -92 Q-10 -84 0 -52 Q10 -84 40 -92 C96 -108 150 -10 0 92 Z" fill={k} />;
/** Varanda com vista (centro em 0, ~420 × 380). */
const Vrd: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-200} y={-186} width={400} height={372} rx={14} fill="#6E86B0" /><circle cx={96} cy={-104} r={42} fill="#F4F4F2" strokeWidth={9} /><path d="M-200 30 L-110 -60 L-20 20 L80 -50 L200 40 V186 H-200 Z" fill="#59606E" strokeWidth={10} /><rect x={-216} y={40} width={432} height={34} rx={8} fill={k} />{[-168, -112, -56, 0, 56, 112, 168].map((q) => <path key={q} d={`M${q} 74 V186`} stroke={k} strokeWidth={15} />)}</g>;
/** Escola (base em 0, ~230 × 230). */
const Esc: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-116} y={-130} width={232} height={130} rx={8} fill={k} /><path d="M-60 -130 L0 -190 L60 -130 Z" fill="#F4F4F2" /><path d="M0 -190 V-262 M4 -258 H58 V-222 H4" fill={k} strokeWidth={10} /><rect x={-24} y={-70} width={48} height={70} fill="#59606E" strokeWidth={9} />{[-74, 74].map((q) => <rect key={q} x={q - 22} y={-96} width={44} height={44} rx={5} fill="#F4F4F2" strokeWidth={8} />)}</g>;
/** O envelope com a data: `n` 0–2. */
export const Eva: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Env x={0} y={0} s={1.36} r={n > 1 ? 0 : -4} k={n > 1 ? A.hex : "#F4F4F2"} /><g transform="translate(0 76)" opacity={n > 0 ? 1 : 0}><rect x={-146} y={-48} width={292} height={96} rx={16} fill="#F4F4F2" /><Tx y={24} s={66} cor={INK}>1º dia</Tx></g></g>;
/** Três linhas: `n` 0–3. */
export const Tre: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-290} y={-204} width={580} height={402} rx={24} fill="#F4F4F2" />{["escola perto", "2 quartos", "parcela que cabe"].map((a, i) => <g key={a} transform={`translate(0 ${-130 + i * 128})`} opacity={n > i ? 1 : 0.35}><circle cx={-222} r={40} fill={n > i ? A.hex : "#C9CDD4"} strokeWidth={11} /><Tx x={-222} y={20} s={54} cor={INK}>{String(i + 1)}</Tx><Tx x={50} y={18} s={45} cor={INK}>{a}</Tx></g>)}</g>;
/** Varanda e escola esquecida: `n` 0–2. */
export const Vis: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Vrd x={-104} y={6} s={1.0} k={n > 0 ? A.hex : "#F4F4F2"} />{n > 0 ? <><Cor x={-250} y={-160} s={0.42} k={DS.cor.alerta.hex} /><Cor x={-30} y={-168} s={0.32} k={DS.cor.alerta.hex} /></> : null}<g opacity={n > 1 ? 0.5 : 1}><Esc x={232} y={120} s={0.86} k="#C9CDD4" /></g>{n > 1 ? <Tx x={232} y={-130} s={130} cor={DS.cor.alerta.hex}>?</Tx> : null}</g>;
/** Paixão: `n` 0–2. */
export const Pxa: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Cor x={0} y={-10} s={1.9} k={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} />{n > 1 ? [[-262, -100, 1], [262, -100, 3], [-262, 160, 0], [262, 160, 2]].map(([x, y, p]) => <Pes key={`${x}${y}`} x={x} y={y + 60} s={0.62} k="#6E86B0" p={DS.apoio.pele[p]} />) : null}</g>;
/** Fecha, põe a data, leva para casa: `n` 0–2. */
export const Gua: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={190} y={196} s={0.86} k={n > 1 ? A.hex : "#C9CDD4"} /><g transform={`translate(${n > 1 ? -100 : -130} 10)`}><Env x={-16} y={0} s={0.84} k="#F4F4F2" ab={n < 1} />{n < 1 ? <g><rect x={-110} y={-190} width={220} height={150} rx={10} fill="#F4F4F2" /><path d="M-70 -146 H70 M-70 -108 H70" stroke="#C9CDD4" strokeWidth={15} /></g> : <g transform="translate(0 48)"><rect x={-104} y={-40} width={208} height={80} rx={14} fill={A.hex} /><Tx y={20} s={58} cor={INK}>8 / 4</Tx></g>}</g>{n > 1 ? <path d="M30 -150 Q100 -210 168 -164 M172 -160 l-46 -6 M172 -160 l-8 -46" stroke="#F4F4F2" strokeWidth={17} fill="none" /> : null}</g>;
/** Abre e compara: `n` 0–2. */
export const Abr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Env x={-176} y={76} s={0.8} k={n > 0 ? A.hex : "#C9CDD4"} ab={n > 0} /><g transform={`translate(-176 ${n > 0 ? -88 : 40})`} opacity={n > 0 ? 1 : 0}><rect x={-106} y={-104} width={212} height={190} rx={12} fill="#F4F4F2" />{[-62, -10, 42].map((y) => <path key={y} d={`M-34 ${y} H72`} stroke="#C9CDD4" strokeWidth={15} />)}{n > 1 ? [-62, -10, 42].map((y) => <path key={y} d={`M-86 ${y} l12 13 l22 -26`} fill="none" stroke={A.hex} strokeWidth={13} />) : null}</g><Lar x={170} y={186} s={0.94} k={n > 1 ? A.hex : "#C9CDD4"} />{n > 1 ? <Sel x={284} y={-150} c r={50} /> : null}</g>;
/** A casa ou a vida: `n` 0–2. */
export const Ou: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["a casa", "a vida"].map((a, i) => <g key={a} transform={`translate(${-174 + i * 348} 0)`} opacity={n > i ? 1 : 0.35}><Cd x={0} w={322} h={380} k={n > i ? (i ? A.hex : "#F4F4F2") : "#C9CDD4"} />{i ? <g><path d="M-64 -30 A70 70 0 0 1 58 -76 M64 -36 A70 70 0 0 1 -58 10" fill="none" strokeWidth={22} /><path d="M64 -110 V-66 H20 M-64 44 V0 H-20" fill="none" strokeWidth={20} /></g> : <g transform="translate(0 40)"><path d="M-78 0 V-88 L0 -156 L78 -88 V0 Z" fill="#6E86B0" /><rect x={-22} y={-58} width={44} height={58} fill="#F4F4F2" strokeWidth={9} /></g>}<Tx y={106} s={66} cor={INK}>{a}</Tx><Tx y={166} s={50} cor={INK}>{i ? "mudou?" : "errada?"}</Tx></g>)}</g>;
/** Casal com dois envelopes: `n` 0–2. */
export const Dis: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[-1, 1].map((d, i) => <g key={d}><Pes x={d * 226} y={150} s={1.06} k={i ? "#6E86B0" : "#6E7480"} p={DS.apoio.pele[i ? 3 : 1]} /><g opacity={n > 0 ? 1 : 0}><Env x={d * 82} y={i ? 104 : -34} s={0.52} r={d * 5} k={i ? A.hex : "#F4F4F2"} /></g></g>)}{n > 1 ? <g transform="translate(0 -158)"><rect x={-236} y={-42} width={472} height={84} rx={18} fill={A.hex} /><Tx y={17} s={48} cor={INK}>antes da compra</Tx></g> : null}</g>;
/** Varanda × escola: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-174 -30)" opacity={n > 0 ? 1 : 0.35}><Vrd x={0} y={0} s={0.72} k="#F4F4F2" /><Cor x={-110} y={-130} s={0.42} k={DS.cor.alerta.hex} /><Tx y={214} s={60} cor="#F4F4F2">a pressa</Tx></g><g transform="translate(174 -30)" opacity={n > 1 ? 1 : 0.35}><Env x={0} y={70} s={0.8} k={A.hex} ab /><Esc x={0} y={34} s={0.72} k="#F4F4F2" /><rect x={-143} y={36} width={286} height={128} fill={A.hex} stroke="none" /><Tx y={214} s={60} cor="#F4F4F2">o envelope</Tx></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_tres - 1.6;
  const t3 = c.p_varanda - 1.9;
  const t4 = c.v_paixao - 1.6;
  const t5 = c.a_papel - 0.75;
  const t6 = c.a_abrir - 1.9;
  const t7 = c.a_errada - 1.9;
  const t8 = c.a_casal - 2.7;
  const t9 = c.a_casal - 0.55;
  const t10 = c.d_varanda - 1.2;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 envelope", a: 0, b: t2, clima: "explicacao", vin: 0.74, push: 0.015, hits: [c.h_visita, c.h_envelope], punch: [{ at: c.h_visita, s: 1.0 }, { at: c.h_envelope, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Eva n={(t > c.h_visita - 0.3 ? 1 : 0) + (t > c.h_envelope - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="ANTES DA VISITA" size={78} />,
    },
    {
      id: "2 tres", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_tres, c.t_escola, c.t_parcela], punch: [{ at: c.t_tres, s: 1.0 }, { at: c.t_escola, s: 1.0 }, { at: c.t_parcela, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tre n={(t > c.t_escola - 0.3 ? 1 : 0) + (t > c.t_escola + 0.6 ? 1 : 0) + (t > c.t_parcela - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="NÃO PODE FALTAR" size={76} />,
    },
    {
      id: "3 varanda", a: t3, b: t4, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_varanda, c.p_esquece], punch: [{ at: c.p_varanda, s: 1.0 }, { at: c.p_esquece, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Vis n={(t > c.p_varanda - 0.3 ? 1 : 0) + (t > c.p_esquece - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="O SEXTO IMÓVEL" size={80} />,
    },
    {
      id: "4 paixao", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_paixao, c.v_mundo], punch: [{ at: c.v_paixao, s: 1.0 }, { at: c.v_mundo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pxa n={(t > c.v_paixao - 0.3 ? 1 : 0) + (t > c.v_mundo - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="É PAIXÃO" cor="red" size={96} />,
    },
    {
      id: "5 guarda", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_papel, c.a_data], punch: [{ at: c.a_papel, s: 1.0 }, { at: c.a_data, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Gua n={(t > c.a_data - 0.3 ? 1 : 0) + (t > c.a_data + 1.0 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="FICA COM ELE" size={86} />,
    },
    {
      id: "6 abre", a: t6, b: t7, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_abrir, c.a_bateu], punch: [{ at: c.a_abrir, s: 1.0 }, { at: c.a_bateu, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Abr n={prog(t, c.a_abrir - 0.3, 0.01) + (t > c.a_bateu - 0.1 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="NA HORA DA PROPOSTA" cor="green" size={60} />,
    },
    {
      id: "7 ou", a: t7, b: t8, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.a_errada, c.a_mudou], punch: [{ at: c.a_errada, s: 1.0 }, { at: c.a_mudou, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ou n={(t > c.a_errada - 0.6 ? 1 : 0) + (t > c.a_mudou - 0.7 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t7, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="FALTOU UMA?" size={86} />,
    },
    {
      id: "8 depois", a: t8, b: t9, clima: "tensao", vin: 0.8, push: 0.015, hits: [t8 + 0.9], punch: [{ at: t8 + 0.9, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t8 + 0.15} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Só não vale</Tx><Tx y={80} s={92}>ver isso depois</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="DEPOIS DA MUDANÇA" cor="red" size={64} />,
    },
    {
      id: "9 casal", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_casal, c.a_compra], punch: [{ at: c.a_casal, s: 1.0 }, { at: c.a_compra, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dis n={(t > c.a_casal + 0.4 ? 1 : 0) + (t > c.a_compra - 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="DOIS ENVELOPES" cor="green" size={78} />,
    },
    {
      id: "10 final", a: t10, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_varanda, c.d_escola], punch: [{ at: c.d_varanda, s: 1.0 }, { at: c.d_escola, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_varanda - 0.5 ? 1 : 0) + (t > c.d_escola - 0.8 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="QUEM ESCOLHE?" cor="green" size={84} />,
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
