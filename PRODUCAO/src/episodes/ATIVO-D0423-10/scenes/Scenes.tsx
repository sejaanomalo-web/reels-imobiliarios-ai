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
 * ATIVO-D0423-10 — "O prédio não deixou ligar o ar" (grade 23/04/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Três aparelhos barrados → quarenta graus e caixas → fiação antiga e fachada → só perguntou do sol → quatro perguntas → ponto com dreno → parte de fora → rede → papel → janelas dos outros → três saídas → saber antes.
 * Cena inventada. Fontes na Parte A do roteiro.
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
/** Selo de certo (`c`) ou de errado (centro em 0). */
const Sel: React.FC<{ x: number; y: number; c: boolean; r?: number }> = ({ x, y, c, r = 44 }) => <g transform={`translate(${x} ${y}) scale(${r / 44})`}><circle r={44} fill={c ? A.hex : DS.cor.alerta.hex} strokeWidth={11} /><path d={c ? "M-19 2 l13 14 l25 -31" : "M-16 -16 L16 16 M16 -16 L-16 16"} fill="none" strokeWidth={12} /></g>;
/** Folha escrita (centro em 0, 260 × 340): `n` linhas prontas. */
const Fol: React.FC<{ x: number; y: number; s?: number; k: string; n?: number; children?: React.ReactNode }> = ({ x, y, s = 1, k, n = 4, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-130} y={-170} width={260} height={340} rx={16} fill="#F4F4F2" /><rect x={-130} y={-170} width={260} height={56} rx={16} fill={k} />{[0, 1, 2, 3].map((i) => n > i ? <path key={i} d={`M-94 ${-74 + i * 44} H${i % 2 ? 40 : 90}`} stroke="#C9CDD4" strokeWidth={15} /> : null)}{children}</g>;
/** Aparelho de ar (centro em 0, 260 × 90): `v` vento 0–1. */
const Ara: React.FC<{ x: number; y: number; s?: number; k: string; v?: number }> = ({ x, y, s = 1, k, v = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-130} y={-45} width={260} height={90} rx={22} fill={k} /><path d="M-96 22 H96" strokeWidth={13} /><circle cx={92} cy={-16} r={9} fill={INK} stroke="none" />{v > 0 ? <path d="M-70 66 q14 20 0 40 M0 66 q14 20 0 40 M70 66 q14 20 0 40" fill="none" stroke="#F4F4F2" strokeWidth={13} /> : null}</g>;
/** Termômetro (base em 0, ~80 × 330): `q` nível 0–1. */
const Ter: React.FC<{ x: number; y: number; s?: number; q: number; k: string }> = ({ x, y, s = 1, q, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-28 -80 V-300 Q-28 -330 0 -330 Q28 -330 28 -300 V-80 Q52 -62 52 -34 A52 52 0 1 1 -52 -34 Q-52 -62 -28 -80 Z" fill="#F4F4F2" /><circle cy={-36} r={32} fill={k} strokeWidth={8} /><path d={`M0 -50 V${-70 - 220 * q}`} stroke={k} strokeWidth={22} /></g>;
/** Três aparelhos: `n` 0–1 (1 = barrados). */
export const Trs: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[-140, 0, 140].map((y, i) => <g key={y}><Ara x={i === 1 ? 110 : -110} y={y} s={1.12} k={n > 0 ? DS.cor.alerta.hex : "#F4F4F2"} /></g>)}{n > 0 ? <g><Sel x={130} y={-140} c={false} r={50} /><Sel x={-130} y={0} c={false} r={50} /><Sel x={130} y={140} c={false} r={50} /></g> : null}</g>;
/** Termômetro subindo e as caixas: `q` 0–1. */
export const Qnt: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Ter x={-200} y={190} s={1.1} q={q} k={DS.cor.alerta.hex} />{([[60, 100], [216, 100], [138, -40]] as [number, number][]).map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><rect x={-74} y={-62} width={148} height={140} fill="#A98A6A" /><path d="M0 -62 V78" stroke="#F4F4F2" strokeWidth={17} /><path d="M-74 -62 H74 V78 H-74 Z" fill="none" /></g>)}</g>;
/** Fiação velha e fachada proibida: `n` 0–2. */
export const Sdc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4}><path d="M-270 -150 Q-120 -170 -150 -50 T-230 90 T-90 170" fill="none" strokeWidth={42} /><path d="M-270 -150 Q-120 -170 -150 -50 T-230 90 T-90 170" fill="none" stroke="#7A5C5C" strokeWidth={22} /><path d="M-160 -70 L-190 -10 M-130 -60 L-170 10 M-180 -40 l40 20" stroke={DS.cor.alerta.hex} strokeWidth={13} /></g><g opacity={n > 1 ? 1 : 0.4}><rect x={0} y={-190} width={280} height={380} fill="#8E9096" />{[0, 1, 2].map((l) => [0, 1].map((i) => <rect key={`${l}${i}`} x={34 + i * 124} y={-156 + l * 118} width={88} height={76} fill="#2C3444" strokeWidth={10} />))}<Sel x={140} y={0} c={false} r={78} /></g></g>;
/** As quatro perguntas: `n` 0–4. */
export const Qtr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["ponto", "fora", "rede", "papel"].map((a, i) => <g key={a} transform={`translate(${-146 + (i % 2) * 292} ${-98 + Math.floor(i / 2) * 196})`} opacity={n > i ? 1 : 0.3}><rect x={-134} y={-86} width={268} height={172} rx={20} fill={n > i ? A.hex : "#F4F4F2"} /><Tx y={-8} s={74} cor={INK}>{i + 1}</Tx><Tx y={58} s={54} cor={INK}>{a}</Tx></g>)}</g>;
/** Tampinha na parede, perto do teto, com o dreno: `n` 0–1. */
export const Pnt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-284} y={-190} width={568} height={380} fill="#F4F4F2" /><path d="M-284 -150 H284" stroke="#8E9096" strokeWidth={24} /><path d="M60 -50 V190" stroke="#C9CDD4" strokeWidth={28} strokeDasharray="30 22" /><rect x={-60} y={-100} width={240} height={96} rx={14} fill={n > 0 ? A.hex : "#C9CDD4"} /><circle cx={-34} cy={-52} r={9} fill={INK} stroke="none" /><circle cx={154} cy={-52} r={9} fill={INK} stroke="none" /><path d="M-230 -52 H-96 m-34 -30 l34 30 l-34 30" fill="none" strokeWidth={17} /></g>;
/** Parte de fora: na fachada não, na varanda sim: `n` 0–2. */
export const For: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1].map((i) => <g key={i} transform={`translate(${-150 + i * 300} 0)`} opacity={n > i ? 1 : 0.35}><rect x={-130} y={-190} width={260} height={290} fill="#8E9096" /><rect x={-80} y={-150} width={160} height={120} fill="#2C3444" strokeWidth={11} />{i ? <path d="M-120 96 V20 H120 V96 M-70 20 V96 M70 20 V96" fill="none" strokeWidth={13} /> : null}<rect x={-56} y={i ? 34 : 4} width={112} height={i ? 62 : 78} rx={10} fill={i ? A.hex : DS.cor.alerta.hex} /><circle cx={0} cy={i ? 65 : 43} r={i ? 20 : 26} fill="#F4F4F2" strokeWidth={9} /><Tx y={172} s={50} cor="#F4F4F2">{i ? "varanda" : "fachada"}</Tx></g>)}</g>;
/** A rede enchendo: `q` 0–1. */
export const Red: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-230 150 A230 230 0 0 1 230 150" fill="none" strokeWidth={84} /><path d="M-230 150 A230 230 0 0 1 230 150" fill="none" stroke="#F4F4F2" strokeWidth={60} /><path d="M163 -13 A230 230 0 0 1 230 150" fill="none" stroke={DS.cor.alerta.hex} strokeWidth={60} /><g transform={`rotate(${-80 + 138 * q} 0 150)`}><path d="M0 150 V-20" stroke={INK} strokeWidth={34} /><path d="M0 150 V-16" stroke={q > 0.9 ? DS.cor.alerta.hex : "#8E9096"} strokeWidth={17} /></g><circle cy={150} r={34} fill="#F4F4F2" /></g>;
/** Autorização assinada: `n` 0–2. */
export const Aut: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Fol x={-150} y={0} s={1.06} k="#6E86B0" n={2}><Tx y={-130} s={38} cor="#F4F4F2">projeto</Tx></Fol><Fol x={150} y={0} s={1.06} k={n > 0 ? A.hex : "#C9CDD4"} n={2}><Tx y={-130} s={38} cor={INK}>pode</Tx><path d="M-90 110 q22 -58 42 -10 t42 -10 t44 0 t44 0" fill="none" stroke={A.hex} strokeWidth={15} opacity={n > 0 ? 1 : 0} /><path d="M-94 134 H94" strokeWidth={9} /></Fol></g>;
/** Fachada só com ventilador: `t` gira, `n` 0–1. */
export const Vnt: React.FC<{ t: number; n: number }> = ({ t, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-286} y={-190} width={572} height={380} fill="#8E9096" />{[0, 1, 2, 3, 4, 5].map((i) => <g key={i} transform={`translate(${-186 + (i % 3) * 186} ${-94 + Math.floor(i / 3) * 188})`}><rect x={-76} y={-76} width={152} height={152} fill={n > 0 ? "#F4F4F2" : "#2C3444"} strokeWidth={11} />{n > 0 ? <g transform={`rotate(${t * 260 + i * 30})`}>{[0, 120, 240].map((r) => <ellipse key={r} cy={-30} rx={17} ry={30} transform={`rotate(${r})`} fill={DS.cor.alerta.hex} strokeWidth={8} />)}<circle r={12} fill={INK} stroke="none" /></g> : null}</g>)}</g>;
/** As três saídas: `n` 0–3. */
export const Opc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["um quarto só", "ventilador", "outro prédio"].map((a, i) => <g key={a} transform={`translate(0 ${-130 + i * 130})`} opacity={n > i ? 1 : 0.3}><rect x={-286} y={-54} width={572} height={108} rx={16} fill={n > i ? A.hex : "#F4F4F2"} /><Tx y={21} s={60} cor={INK}>{a}</Tx></g>)}</g>;
/** Calor com papel na mão: `n` 0–1. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Ter x={-170} y={190} s={1.1} q={0.9} k={DS.cor.alerta.hex} /><Fol x={130} y={0} s={1.1} k={n > 0 ? A.hex : "#C9CDD4"} n={0}>{[0, 1, 2, 3].map((i) => <g key={i}><path d={`M-20 ${-76 + i * 60} H90`} stroke="#C9CDD4" strokeWidth={15} /><Sel x={-72} y={-76 + i * 60} c r={24} /></g>)}</Fol></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_verao - 1.0;
  const t3 = c.p_fiacao - 1.9;
  const t4 = c.v_sol - 1.9;
  const t5 = c.a_perguntas - 0.7;
  const t6 = c.a_dreno - 1.9;
  const t7 = c.a_fora - 1.7;
  const t8 = c.a_rede - 0.9;
  const t9 = c.a_quarta - 0.3;
  const t10 = c.a_janelas - 1.5;
  const t11 = c.a_conte - 1.4;
  const t12 = c.d_aguenta - 0.7;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 tres", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_aparelhos, c.h_predio], punch: [{ at: c.h_aparelhos, s: 1.0 }, { at: c.h_predio, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Trs n={t > c.h_predio - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="NENHUM LIGOU" cor="red" size={84} />,
    },
    {
      id: "2 calor", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_graus, c.t_caixas], punch: [{ at: c.t_graus, s: 1.0 }, { at: c.t_caixas, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Qnt q={prog(t, c.t_graus - 0.8, 1.0, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="QUARENTA GRAUS" cor="red" size={76} />,
    },
    {
      id: "3 sindico", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_fiacao, c.p_fachada], punch: [{ at: c.p_fiacao, s: 1.0 }, { at: c.p_fachada, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sdc n={(t > c.p_fiacao - 0.2 ? 1 : 0) + (t > c.p_fachada - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="O SÍNDICO DISSE" cor="red" size={82} />,
    },
    {
      id: "4 sol", a: t4, b: t5, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.v_sol, c.v_ninguem], punch: [{ at: c.v_sol, s: 1.0 }, { at: c.v_ninguem, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t4 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>E o sol, bate</Tx><Tx y={80} s={92}>de manhã?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.82} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="E DO AR? NADA" cor="red" size={86} />,
    },
    {
      id: "5 quatro", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_perguntas, c.a_perguntas + 1.0], punch: [{ at: c.a_perguntas, s: 1.0 }, { at: c.a_perguntas + 1.0, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Qtr n={Math.max(0, Math.min(4, 1 + Math.floor((t - c.a_perguntas) / 0.35)))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="ANTES DA PROPOSTA" cor="green" size={68} />,
    },
    {
      id: "6 ponto", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_dreno, c.a_tampinha], punch: [{ at: c.a_dreno, s: 1.0 }, { at: c.a_tampinha, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pnt n={t > c.a_tampinha - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="1 · TEM PONTO?" size={80} />,
    },
    {
      id: "7 fora", a: t7, b: t8, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_fora, c.a_varanda], punch: [{ at: c.a_fora, s: 1.0 }, { at: c.a_varanda, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><For n={(t > c.a_fora ? 1 : 0) + (t > c.a_varanda - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="2 · ONDE FICA?" size={80} />,
    },
    {
      id: "8 rede", a: t8, b: t9, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_rede, c.a_limite], punch: [{ at: c.a_rede, s: 1.0 }, { at: c.a_limite, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Red q={prog(t, c.a_rede, 2.6, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="3 · A REDE AGUENTA?" size={66} />,
    },
    {
      id: "9 papel", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_projeto, c.a_projeto + 1.6], punch: [{ at: c.a_projeto, s: 1.0 }, { at: c.a_projeto + 1.6, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Aut n={t > c.a_projeto + 1.4 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="4 · POR ESCRITO" size={80} />,
    },
    {
      id: "10 janelas", a: t10, b: t11, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.a_janelas, c.a_ventilador], punch: [{ at: c.a_janelas, s: 1.0 }, { at: c.a_ventilador, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Vnt t={t} n={t > c.a_ventilador - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="OLHE OS VIZINHOS" size={70} />,
    },
    {
      id: "11 saidas", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_conte, c.a_escolhe], punch: [{ at: c.a_conte, s: 1.0 }, { at: c.a_escolhe, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Opc n={(t > c.a_escolhe + 0.3 ? 1 : 0) + (t > c.a_escolhe + 1.4 ? 1 : 0) + (t > c.a_escolhe + 2.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t11, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="ELE ESCOLHE" cor="green" size={92} />,
    },
    {
      id: "12 final", a: t12, b: tFim, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_aguenta, c.d_depois], punch: [{ at: c.d_aguenta, s: 1.0 }, { at: c.d_depois, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={t > c.d_depois - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="SAIBA ANTES" cor="green" size={92} />,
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
