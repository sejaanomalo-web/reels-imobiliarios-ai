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
 * ATIVO-D0424-10 — "Ele pagou a luz do vizinho" (grade 24/04/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Conta gigante → conta de família → geladeira e lâmpadas → números trocados → desligar o geral → parou ou continua → só filmar → mesmo número → água → protocolo → vizinho → de quem é.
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
/** Pessoa-ícone (base em 0, ~170 × 260). */
const Pes: React.FC<{ x: number; y: number; s?: number; k: string; p: string }> = ({ x, y, s = 1, k, p }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle cy={-196} r={52} fill={p} /><path d="M-84 0 Q-84 -126 0 -126 Q84 -126 84 0 Z" fill={k} /></g>;
/** Selo de certo (`c`) ou de errado (centro em 0). */
const Sel: React.FC<{ x: number; y: number; c: boolean; r?: number }> = ({ x, y, c, r = 44 }) => <g transform={`translate(${x} ${y}) scale(${r / 44})`}><circle r={44} fill={c ? A.hex : DS.cor.alerta.hex} strokeWidth={11} /><path d={c ? "M-19 2 l13 14 l25 -31" : "M-16 -16 L16 16 M16 -16 L-16 16"} fill="none" strokeWidth={12} /></g>;
/** Relógio de luz (centro em 0, 240 × 300): `n` 0 normal, 1 parado, 2 contando; `g` giro. */
const Med: React.FC<{ x: number; y: number; s?: number; k: string; n?: number; g?: number; children?: React.ReactNode }> = ({ x, y, s = 1, k, n = 0, g = 0, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-120} y={-150} width={240} height={300} rx={26} fill="#C9CDD4" /><rect x={-90} y={-122} width={180} height={76} rx={10} fill={INK} strokeWidth={8} /><Tx y={-64} s={50} cor={n === 2 ? DS.cor.alerta.hex : "#F4F4F2"}>{String(4821 + Math.floor(g * 3)).padStart(5, "0")}</Tx><circle cy={18} r={44} fill="#F4F4F2" strokeWidth={10} /><path d="M0 18 V-14" transform={`rotate(${g * 200} 0 18)`} strokeWidth={10} /><rect x={-92} y={80} width={184} height={56} rx={10} fill={k} strokeWidth={9} />{children}</g>;
/** Conta de luz (centro em 0, 300 × 380). */
const Cta: React.FC<{ x: number; y: number; s?: number; k: string; children?: React.ReactNode }> = ({ x, y, s = 1, k, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-150 -190 H150 V176 L112 190 L75 168 L38 190 L0 168 L-38 190 L-75 168 L-112 190 L-150 176 Z" fill="#F4F4F2" /><rect x={-150} y={-190} width={300} height={84} fill={k} /><path d="M14 -182 L-22 -140 H2 L-14 -112 L26 -154 H2 Z" fill="#F4F4F2" strokeWidth={7} />{children}</g>;
/** Pilha de contas: `q` 0–1 cresce. */
export const Pil: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[5, 4, 3, 2, 1].map((i) => q * 6 > i ? <g key={i} transform={`translate(${-110 + i * 46} ${8 + i * 3}) rotate(${i * 2})`}><rect x={-150} y={-180} width={300} height={360} fill={i % 2 ? "#C9CDD4" : "#F4F4F2"} /></g> : null)}<Cta x={-110} y={0} k={DS.cor.alerta.hex}><Tx y={-18} s={58} cor={INK}>luz</Tx><path d="M-96 36 H96 M-96 76 H40" stroke="#C9CDD4" strokeWidth={15} /><Tx y={142} s={56} cor={DS.cor.alerta.hex}>R$???</Tx></Cta></g>;
/** Um morador e a conta de quatro: `n` 0–1. */
export const Fam: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={-196} y={190} s={1.2} k="#6E7480" p={DS.apoio.pele[3]} /><Cta x={110} y={0} s={1.02} k={DS.cor.alerta.hex}><g opacity={n > 0 ? 1 : 0.15}>{[0, 1, 2, 3].map((i) => <Pes key={i} x={-98 + i * 65} y={110} s={i > 1 ? 0.44 : 0.6} k={["#2C3444", "#7A5C5C", "#6E86B0", "#A98A6A"][i]} p={DS.apoio.pele[i % 4]} />)}</g></Cta></g>;
/** Geladeira e lâmpada novas: `n` 0–2. */
export const Trc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.35}><rect x={-250} y={-190} width={210} height={380} rx={22} fill="#F4F4F2" /><path d="M-250 -60 H-40 M-210 -130 V-94 M-210 -24 V60" strokeWidth={15} /><Sel x={-54} y={-176} c r={44} /></g><g opacity={n > 1 ? 1 : 0.35} transform="translate(140 -10)"><path d="M-44 96 Q-46 50 -84 14 A118 118 0 1 1 84 14 Q46 50 44 96 Z" fill="#F4F4F2" /><path d="M-40 130 H40 M-26 162 H26" strokeWidth={19} /><path d="M-26 90 V20 L0 44 L26 20 V90" fill="none" strokeWidth={10} /><Sel x={104} y={-150} c r={44} /></g></g>;
/** Dois relógios com as etiquetas cruzadas: `n` 0–1. */
export const Crz: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Med x={-150} y={-34} s={0.98} k={n > 0 ? DS.cor.alerta.hex : "#F4F4F2"}><Tx y={124} s={48} cor={INK}>{n > 0 ? "ap 32" : "ap 31"}</Tx></Med><Med x={150} y={-34} s={0.98} g={9} k={n > 0 ? DS.cor.alerta.hex : "#F4F4F2"}><Tx y={124} s={48} cor={INK}>{n > 0 ? "ap 31" : "ap 32"}</Tx></Med>{n > 0 ? <path d="M-110 150 Q0 206 110 150 m-44 -14 l44 14 l-22 40 M-110 150 l44 -14 M-110 150 l22 40" fill="none" stroke="#F4F4F2" strokeWidth={17} /> : null}</g>;
/** Quadro com o geral: `q` 0–1 desliga. */
export const Dsj: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-270} y={-190} width={540} height={380} rx={24} fill="#8E9096" /><rect x={-236} y={-156} width={472} height={312} rx={14} fill="#F4F4F2" strokeWidth={10} /><g transform="translate(-130 0)"><rect x={-72} y={-120} width={144} height={240} rx={14} fill={q > 0.5 ? DS.cor.alerta.hex : A.hex} /><rect x={-34} y={-92 + 104 * q} width={68} height={80} rx={12} fill={INK} /></g>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${24 + i * 78} 0)`}><rect x={-30} y={-84} width={60} height={168} rx={10} fill="#C9CDD4" strokeWidth={9} /><rect x={-13} y={-58} width={26} height={50} rx={6} fill={INK} stroke="none" /></g>)}</g>;
/** Parou ou continua: `n` 0–2, `g` giro. */
export const Par: React.FC<{ n: number; g: number }> = ({ n, g }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4}><Med x={-150} y={-34} s={0.98} k={n > 0 ? A.hex : "#F4F4F2"} n={1}><Tx y={122} s={46} cor={INK}>parou</Tx></Med><Tx x={-150} y={184} s={50} cor="#F4F4F2">é o dele</Tx></g><g opacity={n > 1 ? 1 : 0.4}><Med x={150} y={-34} s={0.98} k={n > 1 ? DS.cor.alerta.hex : "#F4F4F2"} n={2} g={9 + (n > 1 ? g : 0)}><Tx y={120} s={36} cor={INK}>continua</Tx></Med><Tx x={150} y={184} s={50} cor="#F4F4F2">de quem?</Tx></g></g>;
/** Não mexer, só filmar: `n` 0–1. */
export const Flm: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Med x={-150} y={0} s={1.1} k="#F4F4F2"><path d="M-60 108 H60" strokeWidth={10} /></Med>{n > 0 ? <g transform="translate(150 0)"><rect x={-112} y={-186} width={224} height={372} rx={34} fill={INK} stroke="#F4F4F2" /><rect x={-60} y={-110} width={120} height={150} rx={14} fill="#C9CDD4" strokeWidth={8} /><circle cy={-20} r={28} fill="#F4F4F2" strokeWidth={8} /><circle cy={112} r={34} fill={DS.cor.alerta.hex} stroke="#F4F4F2" strokeWidth={10} /></g> : <g transform="translate(150 0)"><path d="M-70 110 L60 -40 M44 -110 A64 64 0 1 0 110 -40 L66 -28 L34 -62 Z" fill="none" strokeWidth={52} /><path d="M-70 110 L60 -40" stroke="#8E9096" strokeWidth={30} /><Sel x={0} y={0} c={false} r={92} /></g>}</g>;
/** Número do relógio igual ao da conta: `n` 0–1. */
export const Msm: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Med x={-170} y={-20} s={0.94} k={n > 0 ? A.hex : "#F4F4F2"}><Tx y={121} s={40} cor={INK}>nº 7045</Tx></Med><Cta x={170} y={-20} s={0.82} k="#6E86B0"><path d="M-96 -50 H96 M-96 -8 H40" stroke="#C9CDD4" strokeWidth={15} /><rect x={-118} y={50} width={236} height={72} rx={10} fill={n > 0 ? A.hex : "#F4F4F2"} strokeWidth={9} /><Tx y={104} s={50} cor={INK}>nº 7045</Tx></Cta><path d="M-24 -36 H24 M-24 4 H24" stroke="#F4F4F2" strokeWidth={19} /></g>;
/** Registro da água e relógio: `q` 0–1 fecha. */
export const Agu: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-280 60 H280" strokeWidth={92} /><path d="M-280 60 H280" stroke="#C9CDD4" strokeWidth={66} /><path d="M-280 60 H-150" stroke="#6E86B0" strokeWidth={34} />{q < 0.95 ? <path d="M-150 60 H280" stroke="#6E86B0" strokeWidth={34} opacity={1 - q} /> : null}<g transform={`translate(-150 -60) rotate(${90 * q})`}><path d="M0 60 V0" strokeWidth={40} transform={`rotate(${-90 * q})`} /><path d="M-92 0 H92" strokeWidth={58} /><path d="M-92 0 H92" stroke={q > 0.9 ? A.hex : DS.cor.alerta.hex} strokeWidth={34} /></g><circle cx={130} cy={30} r={120} fill="#F4F4F2" /><circle cx={130} cy={30} r={84} fill="#C9CDD4" strokeWidth={9} /><path d="M130 30 V-34" transform={`rotate(${40 * (1 - q) * 6} 130 30)`} strokeWidth={14} /></g>;
/** Lista do que fazer: `n` 0–4. */
export const Prt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["síndico", "distribuidora", "protocolo", "revisão"].map((a, i) => <g key={a} transform={`translate(0 ${-146 + i * 97})`} opacity={n > i ? 1 : 0.3}><rect x={-276} y={-42} width={552} height={84} rx={14} fill={n > i ? A.hex : "#F4F4F2"} /><Tx x={-218} y={19} s={54} cor={INK}>{i + 1}</Tx><Tx x={36} y={19} s={54} cor={INK}>{a}</Tx></g>)}</g>;
/** Conta com etiqueta de dono: `n` 0–1. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Cta x={-120} y={0} s={1.0} k={n > 0 ? A.hex : "#C9CDD4"}><path d="M-96 -50 H96 M-96 -8 H40" stroke="#C9CDD4" strokeWidth={15} /><rect x={-118} y={44} width={236} height={84} rx={10} fill={n > 0 ? A.hex : "#F4F4F2"} strokeWidth={9} /><Tx y={106} s={45} cor={INK}>{n > 0 ? "é dele" : "de quem?"}</Tx></Cta><Pes x={176} y={190} s={1.3} k="#6E7480" p={DS.apoio.pele[3]} /></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_sozinho - 0.9;
  const t3 = c.p_geladeira - 1.3;
  const t4 = c.v_casa - 1.5;
  const t5 = c.a_teste - 0.6;
  const t6 = c.a_relogio - 1.7;
  const t7 = c.a_filme - 2.8;
  const t8 = c.a_mesmo - 2.0;
  const t9 = c.a_agua - 0.5;
  const t10 = c.a_sindico - 1.8;
  const t11 = c.a_vizinho - 0.9;
  const t12 = c.d_primeira - 0.9;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 pilha", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_luz, c.h_ninguem], punch: [{ at: c.h_luz, s: 1.0 }, { at: c.h_ninguem, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pil q={prog(t, c.h_luz - 0.4, 1.6, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="SEIS MESES" cor="red" size={96} />,
    },
    {
      id: "2 familia", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_sozinho, c.t_familia], punch: [{ at: c.t_sozinho, s: 1.0 }, { at: c.t_familia, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fam n={t > c.t_familia - 0.6 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="CONTA DE FAMÍLIA" cor="red" size={70} />,
    },
    {
      id: "3 troca", a: t3, b: t4, clima: "dados", vin: 0.8, push: 0.015, hits: [c.p_geladeira, c.p_lampadas, c.p_mudou], punch: [{ at: c.p_geladeira, s: 1.0 }, { at: c.p_lampadas, s: 1.0 }, { at: c.p_mudou, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Trc n={(t > c.p_geladeira - 0.2 ? 1 : 0) + (t > c.p_lampadas - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="NÃO MUDOU NADA" cor="red" size={76} />,
    },
    {
      id: "4 cruzado", a: t4, b: t5, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.v_corredor, c.v_trocados], punch: [{ at: c.v_corredor, s: 1.0 }, { at: c.v_trocados, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Crz n={t > c.v_trocados - 0.5 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="NÚMEROS TROCADOS" cor="red" size={66} />,
    },
    {
      id: "5 geral", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_teste, c.a_desligue], punch: [{ at: c.a_teste, s: 1.0 }, { at: c.a_desligue, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dsj q={prog(t, c.a_desligue + 0.2, 0.35, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="DESLIGUE O GERAL" size={68} />,
    },
    {
      id: "6 parou", a: t6, b: t7, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.a_parou, c.a_continua], punch: [{ at: c.a_parou, s: 1.0 }, { at: c.a_continua, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Par n={(t > c.a_parou - 0.2 ? 1 : 0) + (t > c.a_continua - 0.2 ? 1 : 0)} g={t * 0.8} /></g><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="OLHE O RELÓGIO" size={76} />,
    },
    {
      id: "7 filme", a: t7, b: t8, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_filme - 2.0, c.a_filme], punch: [{ at: c.a_filme - 2.0, s: 1.0 }, { at: c.a_filme, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Flm n={t > c.a_filme - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="NÃO MEXA. FILME" cor="red" size={78} />,
    },
    {
      id: "8 mesmo", a: t8, b: t9, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_mesmo], punch: [{ at: c.a_mesmo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Msm n={t > c.a_mesmo - 0.1 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="MESMO NÚMERO?" size={82} />,
    },
    {
      id: "9 agua", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_agua, c.a_agua + 1.5], punch: [{ at: c.a_agua, s: 1.0 }, { at: c.a_agua + 1.5, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Agu q={prog(t, c.a_agua + 1.1, 0.7, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="ÁGUA: É IGUAL" size={84} />,
    },
    {
      id: "10 protocolo", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_sindico, c.a_protocolo, c.a_revisao], punch: [{ at: c.a_sindico, s: 1.0 }, { at: c.a_protocolo, s: 1.0 }, { at: c.a_revisao, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prt n={(t > c.a_sindico - 0.2 ? 1 : 0) + (t > c.a_sindico + 0.7 ? 1 : 0) + (t > c.a_protocolo - 0.2 ? 1 : 0) + (t > c.a_revisao - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="DEU ERRADO?" size={92} />,
    },
    {
      id: "11 vizinho", a: t11, b: t12, clima: "memoria", vin: 0.8, push: 0.015, hits: [c.a_vizinho, c.a_vizinho + 1.4], punch: [{ at: c.a_vizinho, s: 1.0 }, { at: c.a_vizinho + 1.4, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t11 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={69}>Acho que trocaram</Tx><Tx y={80} s={69}>nossos relógios.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t11, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="ELE NÃO SABIA" size={86} />,
    },
    {
      id: "12 final", a: t12, b: tFim, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_primeira, c.d_descubra], punch: [{ at: c.d_primeira, s: 1.0 }, { at: c.d_descubra, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={t > c.d_descubra + 0.4 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="DE QUEM ELA É?" cor="green" size={80} />,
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
