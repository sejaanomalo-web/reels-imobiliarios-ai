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
 * ATIVO-D0412-21 — "Leve o dono para ver os concorrentes" (grade 12/04/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Três casas → só conhece a dele → tabela recusada → número × olho → três parecidas → colega avisado → silêncio → duas perguntas → arrumar ou preço alto → por quê? → anúncio → comprador por uma tarde.
 * Pessoas e casas inventadas. Fontes na Parte A do roteiro.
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
/** Balão de fala (centro em 0, `w` × `h`, bico em `b`). */
const Blo: React.FC<{ x: number; y: number; w: number; h?: number; k: string; b?: number }> = ({ x, y, w, h = 120, k, b = 0 }) => <path transform={`translate(${x} ${y})`} d={`M${-w / 2 + 22} ${-h / 2} H${w / 2 - 22} Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 22} V${h / 2 - 22} Q${w / 2} ${h / 2} ${w / 2 - 22} ${h / 2} H${b + 26} L${b} ${h / 2 + 42} L${b - 20} ${h / 2} H${-w / 2 + 22} Q${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 22} V${-h / 2 + 22} Q${-w / 2} ${-h / 2} ${-w / 2 + 22} ${-h / 2} Z`} fill={k} />;
/** Três casas à venda: `n` 0–3 acesas. */
export const Trs: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-320 150 H320" stroke="#59606E" strokeWidth={18} />{[0, 1, 2].map((i) => <g key={i} opacity={n > i ? 1 : 0.35}><Lar x={-216 + i * 216} y={142} s={0.52} k={["#6E86B0", "#8E9096", "#2F3F66"][i]} /><g transform={`translate(${-216 + i * 216} -120)`}><path d="M0 62 V12" strokeWidth={16} /><rect x={-86} y={-60} width={172} height={76} rx={12} fill={n > i ? A.hex : "#C9CDD4"} /><Tx y={-4} s={48} cor={INK}>vende</Tx></g></g>)}</g>;
/** Só conhece a dele: `n` 0–2. */
export const Pai: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4}><Lar x={-150} y={150} s={0.94} k={A.hex} /><path d="M0 40 C-54 0 -44 -48 -12 -44 C-3 -43 0 -34 0 -30 C0 -34 3 -43 12 -44 C44 -48 54 0 0 40 Z" transform="translate(-150 60) scale(1.2)" fill={DS.cor.alerta.hex} /><rect x={-330} y={150} width={360} height={42} rx={10} fill="#C9CDD4" /></g><g opacity={n > 1 ? 1 : 0.35}>{[0, 1].map((i) => <g key={i} transform={`translate(212 ${-4 + i * 194})`}><Lar x={0} y={0} s={0.46} k="#59606E" v="#2C3444" /><Tx y={-26} s={74} cor="#F4F4F2">?</Tx></g>)}</g></g>;
/** Tabela e anúncio que não convencem: `n` 0–2. */
export const Tab: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4}><rect x={-310} y={-190} width={310} height={380} rx={18} fill="#F4F4F2" />{[0, 1, 2, 3].map((i) => <g key={i}><rect x={-282} y={-160 + i * 86} width={150} height={56} rx={8} fill="#C9CDD4" strokeWidth={8} /><rect x={-116} y={-160 + i * 86} width={90} height={56} rx={8} fill={i === 2 ? A.hex : "#C9CDD4"} strokeWidth={8} /></g>)}</g><g opacity={n > 1 ? 1 : 0.3}><Blo x={174} y={-50} w={290} h={210} k={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} b={20} /><Tx x={174} y={-62} s={56} cor={INK}>o meu é</Tx><Tx x={174} y={6} s={56} cor={INK}>melhor!</Tx></g></g>;
/** Número × olho: `n` 0–2. */
export const Olo: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1].map((i) => <g key={i} transform={`translate(${-174 + i * 348} 0)`} opacity={n > i ? 1 : 0.35}><Cd x={0} w={322} h={390} k={n > i ? "#F4F4F2" : "#C9CDD4"} />{i ? <g transform="translate(0 -40)"><path d="M-124 0 Q0 -118 124 0 Q0 118 -124 0 Z" fill="#C9CDD4" /><circle r={46} fill={A.hex} /><circle r={18} fill={INK} stroke="none" /></g> : <Tx y={0} s={110} cor={INK}>R$ ?</Tx>}<Sel x={0} y={138} c={i === 1} r={44} /></g>)}</g>;
/** Três parecidos com o dele: `n` 0–3. */
export const Igs: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["mesmo bairro", "mesmo tamanho", "preço parecido"].map((a, i) => <g key={a} transform={`translate(0 ${-136 + i * 136})`} opacity={n > i ? 1 : 0.35}><rect x={-310} y={-60} width={620} height={120} rx={22} fill={n > i ? "#F4F4F2" : "#C9CDD4"} /><Sel x={-246} y={0} c r={36} /><Tx x={46} y={19} s={54} cor={INK}>{a}</Tx></g>)}</g>;
/** Quieto, enquanto ele olha: `n` 0–2. */
export const Qto: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-184 0)" opacity={n > 0 ? 1 : 0.4}><circle r={150} fill={DS.apoio.pele[1]} /><circle cx={-52} cy={-40} r={14} fill={INK} stroke="none" /><circle cx={52} cy={-40} r={14} fill={INK} stroke="none" /><path d="M-50 54 H50" strokeWidth={16} /><path d="M0 136 V24" stroke={INK} strokeWidth={52} /><path d="M0 136 V24" stroke={DS.apoio.pele[0]} strokeWidth={32} /></g><g transform="translate(176 0)" opacity={n > 1 ? 1 : 0.35}><rect x={-120} y={-190} width={240} height={380} rx={12} fill="#A98A6A" /><rect x={-100} y={-170} width={96} height={340} rx={6} fill="#2C3444" strokeWidth={9} /><path d="M-100 -110 H-8 M-100 -20 H-8 M-100 70 H-8" stroke="#C9CDD4" strokeWidth={9} /><path d="M-100 -170 L-160 -146 V194 L-100 170 Z" fill={n > 1 ? A.hex : "#C9CDD4"} /><circle cx={24} cy={0} r={11} fill={INK} stroke="none" /></g></g>;
/** Primeira pergunta: `n` 0–2, `w` qual acende. */
export const Qal: React.FC<{ n: number; w: number }> = ({ n, w }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Tx y={-110} s={92} cor={n > 0 ? "#F4F4F2" : "#8E9096"}>Qual dos 3?</Tx>{[0, 1, 2].map((i) => <Lar key={i} x={-216 + i * 216} y={186} s={0.56} k={n > 1 && Math.floor(w) % 3 === i ? A.hex : "#8E9096"} />)}</g>;
/** Segunda pergunta: `n` 0–1. */
export const Smd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-176 0)"><rect x={-130} y={-90} width={260} height={180} rx={20} fill="#F4F4F2" /><Tx y={24} s={76} cor={INK}>R$</Tx><path d="M-100 -118 H100 M-76 -146 H76" stroke="#F4F4F2" strokeWidth={14} /></g><path d="M-16 0 H60 m-32 -32 l32 32 l-32 32" fill="none" stroke="#F4F4F2" strokeWidth={20} /><g opacity={n > 0 ? 1 : 0.4}><Lar x={204} y={166} s={0.72} k={n > 0 ? A.hex : "#C9CDD4"} /><Tx x={204} y={128} s={94} cor={INK}>?</Tx></g></g>;
/** O que arrumar × preço alto: `n` 0–2. */
export const Arr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["arrumar", "preço alto"].map((a, i) => <g key={a} transform={`translate(${-174 + i * 348} 0)`} opacity={n > i ? 1 : 0.35}><Cd x={0} w={326} h={396} k={n > i ? "#F4F4F2" : "#C9CDD4"} />{i ? <g transform="translate(0 -40)"><path d="M0 100 V-110 m-62 62 l62 -62 l62 62" fill="none" stroke={DS.cor.alerta.hex} strokeWidth={34} /></g> : <g transform="translate(0 -40)"><rect x={-86} y={-100} width={172} height={70} rx={14} fill={A.hex} /><path d="M86 -66 H116 V6 H0 V40" fill="none" strokeWidth={15} /><rect x={-20} y={36} width={40} height={74} rx={10} fill="#C9CDD4" /></g>}<Tx y={150} s={56} cor={INK}>{a}</Tx></g>)}</g>;
/** A resposta vai para o anúncio: `n` 0–1. */
export const Anc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-250} y={-200} width={500} height={396} rx={22} fill="#F4F4F2" /><rect x={-226} y={-176} width={452} height={200} rx={12} fill="#6E86B0" strokeWidth={9} /><Lar x={0} y={16} s={0.44} k="#F4F4F2" v="#2C3444" /><rect x={-226} y={48} width={452} height={74} rx={12} fill={n > 0 ? A.hex : "#C9CDD4"} strokeWidth={9} /><Tx y={102} s={48} cor={INK}>o que ele ama</Tx><path d="M-210 158 H110" stroke="#C9CDD4" strokeWidth={15} /></g>;
/** Dono vira comprador: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["dono", "comprador"].map((a, i) => <g key={a} transform={`translate(${-186 + i * 372} 0)`} opacity={n > i ? 1 : 0.35}><Pes x={0} y={96} s={1.02} k={i ? A.hex : "#59606E"} p={DS.apoio.pele[2]} />{i ? <g transform="translate(92 -120)"><circle r={42} fill="none" strokeWidth={30} /><circle r={42} fill="none" stroke="#F4F4F2" strokeWidth={14} /><path d="M32 32 L74 74" strokeWidth={30} /><path d="M32 32 L74 74" stroke="#F4F4F2" strokeWidth={14} /></g> : null}<Tx y={176} s={62} cor={n > i ? (i ? A.hex : "#F4F4F2") : "#8E9096"}>{a}</Tx></g>)}<path d="M-48 0 H48 m-34 -34 l34 34 l-34 34" fill="none" stroke={n > 1 ? A.hex : "#8E9096"} strokeWidth={22} /></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_mais - 1.8;
  const t3 = c.p_tabela - 0.9;
  const t4 = c.v_discute - 0.8;
  const t5 = c.a_tres - 0.7;
  const t6 = c.a_colegas - 1.1;
  const t7 = c.a_quieto - 1.1;
  const t8 = c.a_duas - 1.1;
  const t9 = c.a_seu - 1.9;
  const t10 = c.a_arrumar - 1.6;
  const t11 = c.a_alto + 1.0;
  const t12 = c.a_anuncio - 1.4;
  const t13 = c.d_preco - 1.6;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 concorrentes", a: 0, b: t2, clima: "explicacao", vin: 0.74, push: 0.015, hits: [c.h_dono, c.h_concorrentes], punch: [{ at: c.h_dono, s: 1.0 }, { at: c.h_concorrentes, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Trs n={(t > c.h_dono - 0.2 ? 1 : 0) + (t > c.h_concorrentes - 0.6 ? 1 : 0) + (t > c.h_concorrentes - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="LEVE O DONO" size={92} />,
    },
    {
      id: "2 so", a: t2, b: t3, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_mais, c.t_conhece], punch: [{ at: c.t_mais, s: 1.0 }, { at: c.t_conhece, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pai n={(t > c.t_mais - 0.6 ? 1 : 0) + (t > c.t_conhece - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="SÓ CONHECE O DELE" size={68} />,
    },
    {
      id: "3 tabela", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_tabela, c.p_melhor], punch: [{ at: c.p_tabela, s: 1.0 }, { at: c.p_melhor, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tab n={(t > c.p_tabela - 0.4 ? 1 : 0) + (t > c.p_melhor - 0.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="NÃO CONVENCE" cor="red" size={82} />,
    },
    {
      id: "4 olho", a: t4, b: t5, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.v_discute, c.v_ve], punch: [{ at: c.v_discute, s: 1.0 }, { at: c.v_ve, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Olo n={(t > c.v_discute - 0.4 ? 1 : 0) + (t > c.v_ve - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t4, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="NÚMERO × OLHO" cor="green" size={80} />,
    },
    {
      id: "5 tres", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_tres], punch: [{ at: c.a_tres, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Igs n={(t > c.a_tres + 0.9 ? 1 : 0) + (t > c.a_tres + 1.9 ? 1 : 0) + (t > c.a_tres + 2.8 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="1 · ESCOLHA TRÊS" size={76} />,
    },
    {
      id: "6 colegas", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_colegas], punch: [{ at: c.a_colegas, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={c.a_colegas - 0.8} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={84}>Vai um dono</Tx><Tx y={80} s={84}>que quer vender</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="2 · DIGA A VERDADE" size={70} />,
    },
    {
      id: "7 quieto", a: t7, b: t8, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.a_quieto, c.a_armario], punch: [{ at: c.a_quieto, s: 1.0 }, { at: c.a_armario, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Qto n={(t > c.a_quieto - 0.4 ? 1 : 0) + (t > c.a_armario - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="3 · FIQUE QUIETO" size={76} />,
    },
    {
      id: "8 qual", a: t8, b: t9, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.a_duas, c.a_compraria], punch: [{ at: c.a_duas, s: 1.0 }, { at: c.a_compraria, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Qal n={(t > c.a_duas + 0.2 ? 1 : 0) + (t > c.a_compraria - 0.4 ? 1 : 0)} w={prog(t, c.a_compraria - 0.4, 1.4) * 2.9} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="PERGUNTA 1" size={88} />,
    },
    {
      id: "9 seu", a: t9, b: t10, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.a_seu], punch: [{ at: c.a_seu, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Smd n={t > c.a_seu - 0.4 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="PERGUNTA 2" size={88} />,
    },
    {
      id: "10 resposta", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_arrumar, c.a_alto], punch: [{ at: c.a_arrumar, s: 1.0 }, { at: c.a_alto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Arr n={(t > c.a_arrumar - 0.4 ? 1 : 0) + (t > c.a_alto - 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="ELE MESMO DIZ" cor="green" size={82} />,
    },
    {
      id: "11 porque", a: t11, b: t12, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.a_alto + 2.4], punch: [{ at: c.a_alto + 2.4, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={c.a_alto + 1.6} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={110}>Prefiro</Tx><Tx y={80} s={110}>o meu!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="PERGUNTE POR QUÊ" size={72} />,
    },
    {
      id: "12 anuncio", a: t12, b: t13, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_anuncio], punch: [{ at: c.a_anuncio, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Anc n={t > c.a_anuncio - 0.4 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="VAI PARA O ANÚNCIO" size={68} />,
    },
    {
      id: "13 final", a: t13, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_preco, c.d_comprador], punch: [{ at: c.d_preco, s: 1.0 }, { at: c.d_comprador, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_preco - 0.8 ? 1 : 0) + (t > c.d_comprador - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="POR UMA TARDE" cor="green" size={78} />,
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
