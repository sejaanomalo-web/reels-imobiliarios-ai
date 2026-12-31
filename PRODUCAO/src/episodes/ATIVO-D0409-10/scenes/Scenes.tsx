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
 * ATIVO-D0409-10 — "A advogada devolveu catorze mudanças" (grade 09/04/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Contrato riscado → acabou? → dono desiste → mudança não é briga → três montes → erro → risco → gosto → só o meio → ligação → lei é com ela → ler evita briga.
 * Contrato, lista e pessoas inventados. Fontes na Parte A do roteiro.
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
/** Folha com linhas (centro em 0, 300 × 380): `n` marcas vermelhas. */
const Fol: React.FC<{ x: number; y: number; s?: number; r?: number; n?: number }> = ({ x, y, s = 1, r = 0, n = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-150} y={-190} width={300} height={380} rx={18} fill="#F4F4F2" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M-108 ${-134 + i * 54} H${i % 3 === 2 ? 40 : 108}`} stroke={i < n ? DS.cor.alerta.hex : "#C9CDD4"} strokeWidth={i < n ? 20 : 15} />)}</g>;
/** Contrato que volta riscado: `n` 0–2. */
export const Vol: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Fol x={-96} y={0} s={1.04} r={-5} n={n > 1 ? 6 : 0} /><g transform="translate(196 -10)" opacity={n > 1 ? 1 : 0.35}><circle r={112} fill={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx y={44} s={128} cor={INK}>14</Tx></g></g>;
/** A venda acabou?: `n` 0–1. */
export const Acb: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={0} y={186} s={1.24} k={n > 0 ? "#8E9096" : A.hex} />{n > 0 ? <Sel x={0} y={-40} c={false} r={92} /> : null}</g>;
/** Lista toda em vermelho: `n` 0–2. */
export const Vrm: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-290} y={-200} width={580} height={396} rx={24} fill="#F4F4F2" />{Array.from({ length: 14 }, (_, i) => <g key={i} transform={`translate(${i < 7 ? -142 : 142} ${-158 + (i % 7) * 52})`}><circle cx={-104} r={13} fill={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} strokeWidth={7} /><path d={`M-68 0 H${i % 3 ? 104 : 60}`} stroke={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} strokeWidth={17} /></g>)}{n > 1 ? <g transform="rotate(-6)"><rect x={-262} y={-60} width={524} height={120} rx={18} fill={DS.cor.alerta.hex} /><Tx y={25} s={74} cor={INK}>não vendo</Tx></g> : null}</g>;
/** Mudança não é briga: `n` 0–2. */
export const Dif: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["mudanças", "brigas"].map((a, i) => <g key={a} transform={`translate(${-174 + i * 348} 0)`} opacity={i && n < 2 ? 0.35 : 1}><Cd x={0} w={322} h={330} k={i ? "#C9CDD4" : "#F4F4F2"} /><Tx y={22} s={150} cor={INK}>14</Tx><Tx y={106} s={56} cor={INK}>{a}</Tx></g>)}{n > 1 ? <Sel x={174} y={-160} c={false} r={60} /> : null}</g>;
/** Três montes: `h` monte aceso (1–3, 0 = todos). */
const Mts: React.FC<{ h: number; x?: number; s?: number; q?: number }> = ({ h, x = 0, s = 1, q = 3 }) => <g transform={`translate(${x} 0) scale(${s})`}>{([["erro", 4], ["risco", 4], ["gosto", 6]] as [string, number][]).map(([a, k], i) => { const on = h === 0 || h === i + 1; return <g key={a} transform={`translate(${-224 + i * 224} 0)`} opacity={q > i ? (on ? 1 : 0.4) : 0}>{Array.from({ length: k }, (_, j) => <rect key={j} x={-88 + (j % 2) * 8} y={92 - j * 40} width={168} height={34} rx={7} fill={on && h > 0 ? A.hex : "#F4F4F2"} strokeWidth={9} />)}<Tx y={190} s={56} cor={on && h > 0 ? A.hex : "#F4F4F2"}>{a}</Tx></g>; })}</g>;
export const Mon: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Mts h={0} q={q} /></g>;
/** Erros que se corrigem: `n` 0–4. */
export const Err: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["nome trocado", "vaga errada", "data errada"].map((a, i) => <g key={a} transform={`translate(0 ${-136 + i * 136})`} opacity={n > i ? 1 : 0.35}><rect x={-300} y={-58} width={600} height={116} rx={20} fill={n > 3 ? A.hex : "#F4F4F2"} /><Tx x={44} y={20} s={56} cor={INK}>{a}</Tx>{n > i ? <Sel x={-238} y={0} c={n > 3} r={36} /> : null}</g>)}</g>;
/** Riscos que pedem conversa: `n` 0–2. */
export const Rsc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["banco negou", "dívida"].map((a, i) => <g key={a} transform={`translate(${-174 + i * 348} 0)`} opacity={n > i ? 1 : 0.35}><Cd x={0} w={322} h={370} k={n > i ? "#F4F4F2" : "#C9CDD4"} />{i ? <g><rect x={-66} y={-124} width={132} height={160} rx={10} fill="#C9CDD4" /><Tx y={-22} s={72} cor={INK}>R$</Tx></g> : <g><path d="M-92 -58 L0 -124 L92 -58 Z" fill="#6E86B0" /><path d="M-62 -48 V22 M0 -48 V22 M62 -48 V22" strokeWidth={20} /><path d="M-96 36 H96" strokeWidth={18} /></g>}<Tx y={112} s={i ? 58 : 48} cor={INK}>{a}</Tx>{n > i ? <g transform="translate(118 -152)"><circle r={44} fill={DS.cor.alerta.hex} /><Tx y={23} s={66} cor={INK}>?</Tx></g> : null}</g>)}</g>;
/** Trocar palavra por palavra: `n` 0–1. */
export const Gst: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["o imóvel", "o bem"].map((a, i) => <g key={a} transform={`translate(${-190 + i * 380} -40)`}><Cd x={0} w={290} h={170} k={n > 0 ? A.hex : "#F4F4F2"} /><Tx y={20} s={58} cor={INK}>{a}</Tx></g>)}<path d="M-30 -62 H30 M-30 -20 H30" stroke="#F4F4F2" strokeWidth={18} />{n > 0 ? <g transform="translate(0 134)"><rect x={-240} y={-48} width={480} height={96} rx={18} fill="#F4F4F2" /><Tx x={34} y={19} s={54} cor={INK}>quase passa</Tx><Sel x={-190} y={0} c r={32} /></g> : null}</g>;
/** Só o monte do meio: `n` 0–2. */
export const Mei: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{n > 1 ? <g><Tx x={-190} y={52} s={170} cor="#8E9096">14</Tx><path d="M-70 0 H60 m-34 -34 l34 34 l-34 34" fill="none" stroke="#F4F4F2" strokeWidth={22} /><circle cx={204} r={130} fill={A.hex} /><Tx x={204} y={62} s={178} cor={INK}>4</Tx></g> : <Mts h={n > 0 ? 2 : 0} />}</g>;
/** Ligação com todos e hora para acabar: `n` 0–1. */
export const Lig: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([[-226, "#6E7480", 0], [-76, "#6E86B0", 3], [76, "#2F3F66", 1], [226, "#8E9096", 2]] as [number, string, number][]).map(([x, k, p]) => <Pes key={x} x={x} y={190} s={0.74} k={k} p={DS.apoio.pele[p]} />)}<g transform="translate(0 -124)" opacity={n > 0 ? 1 : 0.35}><rect x={-226} y={-66} width={452} height={132} rx={26} fill={n > 0 ? A.hex : "#C9CDD4"} /><circle cx={-158} r={40} fill="#F4F4F2" strokeWidth={10} /><path d="M-158 -22 V0 H-138" fill="none" strokeWidth={10} /><Tx x={46} y={25} s={70} cor={INK}>30 min</Tx></g></g>;
/** Quem explica a lei: `n` 0–1. */
export const Lei: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(0 -10)" opacity={n > 0 ? 1 : 0.5}><path d="M0 -170 V150 M-90 170 H90" stroke="#F4F4F2" strokeWidth={22} /><path d="M-190 -120 H190" stroke="#F4F4F2" strokeWidth={20} />{[-190, 190].map((x) => <g key={x}><path d={`M${x} -120 L${x - 76} 30 H${x + 76} Z`} fill="none" stroke="#C9CDD4" strokeWidth={11} /><path d={`M${x - 92} 30 Q${x} 118 ${x + 92} 30 Z`} fill={n > 0 ? A.hex : "#C9CDD4"} /></g>)}<circle cy={-170} r={26} fill={n > 0 ? A.hex : "#C9CDD4"} /></g></g>;
/** Ler antes evita briga: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Fol x={-150} y={0} s={0.98} /><g opacity={n > 0 ? 1 : 0.35}><circle cx={-110} cy={-20} r={92} fill={A.hex} fillOpacity={0.3} stroke={INK} strokeWidth={34} /><circle cx={-110} cy={-20} r={92} fill="none" stroke={n > 0 ? A.hex : "#C9CDD4"} strokeWidth={18} /><path d="M-40 52 L28 124" stroke={INK} strokeWidth={46} /><path d="M-40 52 L28 124" stroke={n > 0 ? A.hex : "#C9CDD4"} strokeWidth={26} /></g><g transform="translate(196 -10)" opacity={n > 1 ? 1 : 0.35}><path d="M0 -130 L104 -92 V10 Q104 108 0 154 Q-104 108 -104 10 V-92 Z" fill={n > 1 ? A.hex : "#C9CDD4"} /><path d="M-46 8 l34 38 l62 -76" fill="none" strokeWidth={24} /></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_pensou - 0.7;
  const t3 = c.p_vermelho - 1.9;
  const t4 = c.v_calma - 0.15;
  const t5 = c.a_montes - 1.0;
  const t6 = c.a_erro - 0.55;
  const t7 = c.a_risco - 0.9;
  const t8 = c.a_gosto - 1.1;
  const t9 = c.a_meio - 2.4;
  const t10 = c.a_ligacao - 0.5;
  const t11 = c.a_lei - 1.2;
  const t12 = c.d_atrapalha - 2.3;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 contrato", a: 0, b: t2, clima: "tensao", vin: 0.74, push: 0.015, hits: [c.h_contrato, c.h_mudancas], punch: [{ at: c.h_contrato, s: 1.0 }, { at: c.h_mudancas, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Vol n={(t > c.h_contrato - 0.2 ? 1 : 0) + (t > c.h_mudancas - 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={5} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="VOLTOU RISCADO" cor="red" size={76} />,
    },
    {
      id: "2 acabou", a: t2, b: t3, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_pensou, c.t_venda], punch: [{ at: c.t_pensou, s: 1.0 }, { at: c.t_venda, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Acb n={t > c.t_venda - 0.5 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="ACABOU?" size={100} />,
    },
    {
      id: "3 dono", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_vermelho, c.p_vendo], punch: [{ at: c.p_vermelho, s: 1.0 }, { at: c.p_vendo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Vrm n={(t > c.p_vermelho - 0.6 ? 1 : 0) + (t > c.p_vendo - 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="bravo" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="O DONO VIU" cor="red" size={92} />,
    },
    {
      id: "4 calma", a: t4, b: t5, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_calma, c.v_brigas], punch: [{ at: c.v_calma, s: 1.0 }, { at: c.v_brigas, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dif n={1 + (t > c.v_brigas - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t4, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="CALMA" size={108} />,
    },
    {
      id: "5 montes", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_montes], punch: [{ at: c.a_montes, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mon q={1 + Math.round(2 * prog(t, c.a_montes - 0.6, 0.6))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="TRÊS MONTES" size={88} />,
    },
    {
      id: "6 erro", a: t6, b: t7, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_erro, c.a_vaga, c.a_corrija], punch: [{ at: c.a_erro, s: 1.0 }, { at: c.a_vaga, s: 1.0 }, { at: c.a_corrija, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Err n={(t > c.a_erro + 0.1 ? 1 : 0) + (t > c.a_vaga - 0.2 ? 1 : 0) + (t > c.a_vaga + 0.7 ? 1 : 0) + (t > c.a_corrija - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="1 · ERRO" cor="green" size={96} />,
    },
    {
      id: "7 risco", a: t7, b: t8, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_risco, c.a_banco, c.a_divida], punch: [{ at: c.a_risco, s: 1.0 }, { at: c.a_banco, s: 1.0 }, { at: c.a_divida, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rsc n={(t > c.a_banco - 0.3 ? 1 : 0) + (t > c.a_divida - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="2 · RISCO" size={92} />,
    },
    {
      id: "8 gosto", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_gosto, c.a_palavra], punch: [{ at: c.a_gosto, s: 1.0 }, { at: c.a_palavra, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Gst n={t > c.a_palavra + 1.4 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="3 · GOSTO" size={92} />,
    },
    {
      id: "9 meio", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_meio, c.a_quatro], punch: [{ at: c.a_meio, s: 1.0 }, { at: c.a_quatro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mei n={(t > c.a_meio - 0.3 ? 1 : 0) + (t > c.a_quatro - 0.45 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="SÓ O DO MEIO" cor="green" size={80} />,
    },
    {
      id: "10 ligacao", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_ligacao], punch: [{ at: c.a_ligacao, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t10 + 0.05} x={540} y={664}><g><Lig n={t > c.a_ligacao + 0.6 ? 1 : 0} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="UMA LIGAÇÃO" cor="green" size={84} />,
    },
    {
      id: "11 lei", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_lei], punch: [{ at: c.a_lei, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lei n={t > c.a_lei - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={5} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="A LEI É COM ELA" size={72} />,
    },
    {
      id: "12 final", a: t12, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_atrapalha, c.d_briga], punch: [{ at: c.d_atrapalha, s: 1.0 }, { at: c.d_briga, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > t12 + 0.6 ? 1 : 0) + (t > c.d_briga - 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={5} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="LER EVITA BRIGA" cor="green" size={72} />,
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
