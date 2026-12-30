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
 * ATIVO-D0325-10 — "A casa que ficou com a filha" (grade 25/03/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Casa vendida e almoço de domingo → preço certo e venda que balança → quem precisa concordar → saber antes, não na sobremesa → lista da família → três perguntas → assinatura na escritura → procuração → advogado antes do sinal → comprovante → folha com todos.
 * Família inventada, documentos ilustrativos. Fontes na Parte A do roteiro.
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
/** Casinha (~230 × 200, base em 0). */
const Lar: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-88 0 V-108 H88 V0 Z" fill={k} /><path d="M-116 -104 L0 -198 L116 -104 Z" fill="#59606E" /><rect x={-24} y={-66} width={48} height={66} fill={INK} strokeWidth={0} /></g>;
/** Folha com título (w × h, centro em 0). */
const Fol: React.FC<{ x: number; y: number; w?: number; h?: number; ti: string; sz?: number; k?: string; children?: React.ReactNode }> = ({ x, y, w = 300, h = 380, ti, sz = 50, k = "#F4F4F2", children }) => <g transform={`translate(${x} ${y})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill={k} /><Tx y={-h / 2 + 66} s={sz} cor={INK}>{ti}</Tx>{children}</g>;
/** Busto simples (centro em 0): `k` roupa. */
const Bst: React.FC<{ x: number; y: number; s?: number; k: string; m?: boolean }> = ({ x, y, s = 1, k, m }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-66 76 V48 Q-66 6 0 6 Q66 6 66 48 V76 Z" fill={k} />{m ? <circle cx={0} cy={-86} r={24} fill={INK} strokeWidth={0} /> : null}<circle cx={0} cy={-34} r={44} fill={DS.apoio.pele[0]} /><path d="M-44 -38 Q-44 -82 0 -82 Q44 -82 44 -38 Q20 -58 -44 -38 Z" fill={INK} strokeWidth={0} /></g>;
/** Casa vendida e prato do almoço: `n` 0–2; `t` mexe o garfo. */
export const Alm: React.FC<{ n: number; t: number }> = ({ n, t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4}><Lar x={-196} y={86} s={1.3} k={n > 0 ? A.hex : "#C9CDD4"} /><rect x={-306} y={106} width={220} height={78} rx={16} fill="#F4F4F2" /><Tx x={-196} y={160} s={46} cor={INK}>vendida</Tx></g><g transform="translate(170 30)" opacity={n > 1 ? 1 : 0.45}><circle r={140} fill="#F4F4F2" /><circle r={94} fill="#C9CDD4" strokeWidth={9} /><Tx y={44} s={120} cor={INK}>{n > 1 ? "?" : ""}</Tx><g transform={`translate(150 ${-60 + 8 * Math.sin(t * 5)}) rotate(18)`}><path d="M0 170 V20 M-26 -70 V-10 Q-26 20 0 20 Q26 20 26 -10 V-70 M0 -70 V20" fill="none" strokeWidth={26} /><path d="M0 170 V20 M-26 -70 V-10 Q-26 20 0 20 Q26 20 26 -10 V-70 M0 -70 V20" fill="none" stroke="#8E9096" strokeWidth={11} /></g></g></g>;
/** Escritura paga que balança: `p` 0–1 pago; `q` 0–1 risco; `t` treme. */
export const Tre: React.FC<{ p: number; q: number; t: number }> = ({ p, q, t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform={`rotate(${q * (7 + 3 * Math.sin(t * 14))})`}><Fol x={-150} y={0} w={330} ti="venda" sz={74} k={q > 0.5 ? DS.cor.alerta.hex : "#F4F4F2"}><path d="M-116 -56 H116 M-116 -6 H116 M-116 44 H50" stroke={q > 0.5 ? INK : "#C9CDD4"} strokeWidth={17} /><path d="M-96 138 q 30 -52 58 -6 t 56 -8 t 60 -8" fill="none" stroke={INK} strokeWidth={13} /></Fol></g>{["preço certo", "tudo pago"].map((a, i) => <g key={a} transform={`translate(190 ${-86 + i * 172})`} opacity={p > i * 0.5 ? 1 : 0.38}><rect x={-150} y={-66} width={300} height={132} rx={22} fill={p > i * 0.5 ? A.hex : "#C9CDD4"} /><Tx y={18} s={46} cor={INK}>{a}</Tx></g>)}</g>;
/** Quem precisa concordar: `n` 0–2. */
export const Cnc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["filho", false], ["filho", false], ["esposa", true]] as [string, boolean][]).map(([a, m], i) => { const on = i < 2 ? n > 0 : n > 1; return <g key={i} transform={`translate(${-226 + i * 226} 0)`} opacity={on ? 1 : 0.42}><rect x={-102} y={-186} width={204} height={372} rx={26} fill="#59606E" /><Bst x={0} y={-60} s={1.05} k={on ? "#F4F4F2" : "#8E9096"} m={m} /><Tx y={78} s={48} cor="#F4F4F2">{a}</Tx><circle cy={132} r={36} fill={on ? A.hex : "#8E9096"} strokeWidth={11} />{on ? <path d="M-16 132 l12 13 l22 -28" fill="none" strokeWidth={12} /> : null}</g>; })}</g>;
/** Ordem certa: família, cartório, sobremesa: `n` 0–2. */
export const Ord: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4}><rect x={-336} y={-176} width={672} height={150} rx={28} fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx y={-76} s={76} cor={INK}>família sabe antes</Tx></g><g transform="translate(0 92)" opacity={n > 1 ? 1 : 0.4}><rect x={-336} y={-72} width={672} height={150} rx={28} fill={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} /><path d="M-276 -26 L-214 36 M-214 -26 L-276 36" strokeWidth={24} /><Tx x={52} y={28} s={72} cor={INK}>na sobremesa</Tx></g></g>;
/** Três perguntas da lista: `n` 0–3. */
export const Lst: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-336} y={-196} width={672} height={392} rx={24} fill="#F4F4F2" />{["quantos filhos?", "outro casamento?", "é casado?"].map((a, i) => <g key={a} transform={`translate(0 ${-118 + i * 118})`} opacity={n > i ? 1 : 0.35}><rect x={-300} y={-36} width={72} height={72} rx={16} fill={n > i ? A.hex : "#C9CDD4"} />{n > i ? <path d="M-282 2 l14 15 l24 -32" fill="none" strokeWidth={13} /> : null}<text x={-196} y={22} fontFamily="Manrope" fontWeight={800} fontSize={60} fill={INK} stroke="none">{a}</text></g>)}</g>;
/** Escritura com a concordância: `p` 0–1. */
export const Esc: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-310} y={-196} width={620} height={392} rx={22} fill="#F4F4F2" /><Tx y={-114} s={74} cor={INK}>escritura</Tx><path d="M-250 -66 H250" stroke="#C9CDD4" strokeWidth={14} />{[0, 1, 2].map((i) => { const z = Math.min(1, Math.max(0, p * 3 - i)); return <g key={i} transform={`translate(0 ${-14 + i * 72})`}><Tx x={-160} y={16} s={46} cor={INK}>concordo</Tx><path d="M10 14 H250" stroke="#8E9096" strokeWidth={8} /><path d="M24 2 q 24 -46 46 -4 t 46 -6 t 48 -6 t 44 0" fill="none" stroke={A.hex} strokeWidth={13} strokeDasharray={330} strokeDashoffset={330 * (1 - z)} opacity={z > 0.02 ? 1 : 0} /></g>; })}</g>;
/** Procuração de quem mora longe: `p` 0–1 viaja. */
export const Prc: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Bst x={-250} y={0} s={1.35} k="#F4F4F2" /><Lar x={258} y={106} s={0.95} k={p > 0.9 ? A.hex : "#C9CDD4"} /><path d="M-150 60 Q0 160 140 60" fill="none" stroke="#C9CDD4" strokeWidth={12} strokeDasharray="22 24" /><g transform={`translate(${-110 + 190 * p} ${-96 + 40 * Math.sin(p * Math.PI) * -1})`}><rect x={-160} y={-62} width={320} height={124} rx={20} fill={A.hex} /><Tx y={18} s={50} cor={INK}>procuração</Tx></g></g>;
/** Alguém não quer: `n` 0–2. */
export const Nao: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4}><rect x={-336} y={-150} width={270} height={300} rx={28} fill={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx x={-201} y={-6} s={60} cor={INK}>não</Tx><Tx x={-201} y={64} s={60} cor={INK}>quero</Tx></g><path d="M-44 0 H14 m-20 -20 l20 20 l-20 20" fill="none" stroke="#F4F4F2" strokeWidth={18} /><g opacity={n > 1 ? 1 : 0.4}><rect x={36} y={-150} width={300} height={300} rx={28} fill={n > 1 ? A.hex : "#C9CDD4"} /><Tx x={186} y={-20} s={53} cor={INK}>advogado</Tx><Tx x={186} y={54} s={42} cor={INK}>antes do sinal</Tx></g></g>;
/** Transferência com comprovante: `p` 0–1. */
export const Cmp: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-200 0)"><rect x={-116} y={-186} width={232} height={372} rx={34} fill="#59606E" /><rect x={-92} y={-150} width={184} height={284} rx={14} fill="#F4F4F2" /><circle cy={-52} r={52} fill={A.hex} /><path d="M-22 -52 l17 19 l30 -40" fill="none" strokeWidth={16} /><Tx y={66} s={50} cor={INK}>pago</Tx></g><path d="M-62 0 H-4 m-20 -20 l20 20 l-20 20" fill="none" stroke="#F4F4F2" strokeWidth={18} /><g transform={`translate(176 0) scale(${0.86 + 0.14 * p})`} opacity={0.4 + 0.6 * p}><path d="M-156 -176 H156 V170 l-39 -30 l-39 30 l-39 -30 l-39 30 l-39 -30 l-39 30 l-39 -30 l-39 30 Z" transform="scale(1 1)" fill={p > 0.5 ? A.hex : "#C9CDD4"} /><Tx y={-84} s={42} cor={INK}>comprovante</Tx><path d="M-106 -34 H106 M-106 16 H106 M-106 66 H30" strokeWidth={15} /></g></g>;
/** Folha final com todos: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Fol x={-196} y={0} w={280} ti="venda" sz={64} k={n > 0 ? A.hex : "#C9CDD4"}><path d="M-92 -40 q 24 -46 46 -4 t 46 -6 t 48 -6 M-92 46 q 24 -46 46 -4 t 46 -6 t 48 -6 M-92 132 q 24 -46 46 -4 t 46 -6 t 48 -6" fill="none" strokeWidth={13} opacity={n > 0 ? 1 : 0.3} /></Fol>{[[70, -84, true], [250, -84, false], [70, 110, false], [250, 110, true]].map(([x, y, m], i) => <g key={i} opacity={n > 1 ? 1 : 0.4}><Bst x={x as number} y={y as number} s={1.02} k={n > 1 ? "#F4F4F2" : "#8E9096"} m={m as boolean} /></g>)}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_preco - 0.5;
  const t3 = c.p_concordar - 3.7;
  const t4 = c.v_antes - 2.5;
  const t5 = c.a_lista - 3.3;
  const t6 = c.a_lista + 0.55;
  const t7 = c.a_assina - 0.7;
  const t8 = c.a_longe - 0.75;
  const t9 = c.a_advogado - 2.7;
  const t10 = c.a_comprovante - 2.4;
  const t11 = c.d_assinatura - 2.1;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 almoco", a: 0, b: t2, clima: "conflito", vin: 0.74, push: 0.015, hits: [c.h_filha, c.h_almoco], punch: [{ at: c.h_filha, s: 1.0 }, { at: c.h_almoco, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Alm n={(t > c.h_filha - 1.2 ? 1 : 0) + (t > c.h_almoco - 0.5 ? 1 : 0)} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="ELE NÃO SABIA" cor="red" size={80} />,
    },
    {
      id: "2 pago", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_preco, c.t_anular], punch: [{ at: c.t_preco, s: 1.0 }, { at: c.t_anular, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tre p={t > c.t_preco + 1.1 ? 1 : t > c.t_preco - 0.2 ? 0.3 : 0} q={prog(t, c.t_anular - 0.4, 0.3, ease.out)} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="E AINDA PODE CAIR" cor="red" size={66} />,
    },
    {
      id: "3 concordar", a: t3, b: t4, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.p_concordar, c.p_esposa], punch: [{ at: c.p_concordar, s: 1.0 }, { at: c.p_esposa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cnc n={(t > c.p_concordar - 0.35 ? 1 : 0) + (t > c.p_esposa - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="A LEI PEDE ACORDO" size={66} />,
    },
    {
      id: "4 antes", a: t4, b: t5, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.v_antes, c.v_sobremesa], punch: [{ at: c.v_antes, s: 1.0 }, { at: c.v_sobremesa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ord n={(t > c.v_antes - 0.35 ? 1 : 0) + (t > c.v_sobremesa - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t4, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="NÃO É DESCONFIANÇA" cor="green" size={62} />,
    },
    {
      id: "5 lista", a: t5, b: t6, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_lista], punch: [{ at: c.a_lista, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t5 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={104}>É para um</Tx><Tx y={80} s={104}>filho seu?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="PERGUNTE AO DONO" cor="green" size={66} />,
    },
    {
      id: "6 perguntas", a: t6, b: t7, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_casamento], punch: [{ at: c.a_casamento, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lst n={(t > t6 + 0.2 ? 1 : 0) + (t > c.a_casamento - 0.9 ? 1 : 0) + (t > c.a_casamento + 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="FAÇA A LISTA" size={82} />,
    },
    {
      id: "7 assina", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_assina], punch: [{ at: c.a_assina, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Esc p={prog(t, c.a_assina - 0.2, 1.4, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="CADA UM ASSINA" cor="green" size={74} />,
    },
    {
      id: "8 longe", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_longe], punch: [{ at: c.a_longe, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prc p={prog(t, c.a_longe + 0.2, 1.2, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="MORA LONGE?" size={84} />,
    },
    {
      id: "9 advogado", a: t9, b: t10, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_advogado], punch: [{ at: c.a_advogado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Nao n={(t > t9 + 0.3 ? 1 : 0) + (t > c.a_advogado - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="NÃO ESCONDA" cor="red" size={84} />,
    },
    {
      id: "10 comprovante", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_comprovante], punch: [{ at: c.a_comprovante, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cmp p={prog(t, c.a_comprovante - 0.35, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="GUARDE A PROVA" cor="green" size={74} />,
    },
    {
      id: "11 todos", a: t11, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_assinatura, c.d_mundo], punch: [{ at: c.d_assinatura, s: 1.0 }, { at: c.d_mundo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_assinatura - 0.35 ? 1 : 0) + (t > c.d_mundo - 0.45 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="DE TODO MUNDO" cor="green" size={76} />,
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
