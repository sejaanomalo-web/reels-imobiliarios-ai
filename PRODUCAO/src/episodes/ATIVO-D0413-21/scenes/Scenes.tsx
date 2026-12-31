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
 * ATIVO-D0413-21 — "Diga para não comprar. Ainda." (grade 13/04/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Compra em pausa → malas → quer já → mapa → escolher × apostar → alugar antes → saída no contrato → sexta, cansou, agradou → trajeto, padaria, barulho, escola → café → rua escolhida → dois negócios → exceção → lista na mão.
 * Pessoas e lugares inventados. Fontes na Parte A do roteiro.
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
/** Chave (centro em 0, ~120 × 300 em pé): `k` cor. */
const Chv: React.FC<{ x: number; y: number; s?: number; r?: number; k: string }> = ({ x, y, s = 1, r = 0, k }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><circle cy={-84} r={62} fill={k} /><circle cy={-98} r={20} fill={INK} stroke="none" /><path d="M-17 -26 H17 V146 H-17 Z M17 88 H52 V114 H17 M17 38 H42 V62 H17" fill={k} /></g>;
/** Folha escrita (centro em 0, 260 × 340): `n` linhas prontas. */
const Fol: React.FC<{ x: number; y: number; s?: number; k: string; n?: number; children?: React.ReactNode }> = ({ x, y, s = 1, k, n = 4, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-130} y={-170} width={260} height={340} rx={16} fill="#F4F4F2" /><rect x={-130} y={-170} width={260} height={56} rx={16} fill={k} />{[0, 1, 2, 3].map((i) => n > i ? <path key={i} d={`M-94 ${-74 + i * 44} H${i % 2 ? 40 : 90}`} stroke="#C9CDD4" strokeWidth={15} /> : null)}{children}</g>;
/** Calendário (centro em 0, 300 × 330): `d` dias passados de 12, `m` dia marcado. */
const Cal: React.FC<{ x: number; y: number; s?: number; d: number; m?: number; k?: string }> = ({ x, y, s = 1, d, m = -1, k = "#6E86B0" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-150} y={-165} width={300} height={330} rx={18} fill="#F4F4F2" /><rect x={-150} y={-165} width={300} height={68} rx={18} fill={k} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-126 + (i % 4) * 66} y={-74 + Math.floor(i / 4) * 74} width={52} height={54} rx={8} fill={i === m ? A.hex : i < d ? "#8E9096" : "#DADDE2"} strokeWidth={7} />)}</g>;
/** Compra em pausa: `n` 0–2. */
export const Pau: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={-130} y={190} s={1.02} k={n > 1 ? "#8E9096" : "#6E86B0"} /><g transform="translate(200 -10)" opacity={n > 0 ? 1 : 0.3}><circle r={118} fill={n > 1 ? A.hex : "#C9CDD4"} /><path d="M-36 -52 V52 M36 -52 V52" strokeWidth={36} /></g></g>;
/** Mudança de cidade: `n` 0–1. */
export const Mud: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={-250} y={190} s={0.86} k="#6E86B0" p={DS.apoio.pele[4]} /><Pes x={-110} y={190} s={0.7} k="#C9CDD4" p={DS.apoio.pele[3]} /><g transform="translate(-6 190)"><rect x={-42} y={-116} width={84} height={112} rx={12} fill={DS.cor.alerta.hex} /><path d="M-20 -116 V-146 H20 V-116" fill="none" strokeWidth={12} /></g><g opacity={n > 0 ? 1 : 0.35}>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${116 + i * 92} 190)`}><rect x={-42} y={-(200 + (i % 2) * 120)} width={84} height={200 + (i % 2) * 120} fill={i === 1 ? A.hex : "#8E9096"} />{[0, 1, 2].map((q) => <path key={q} d={`M-18 ${-(164 + (i % 2) * 120) + q * 52} H18`} stroke="#F4F4F2" strokeWidth={14} />)}</g>)}</g></g>;
/** Mapa em que tudo parece bom: `n` 0–1. */
export const Map: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-310} y={-200} width={620} height={396} rx={20} fill="#F4F4F2" /><path d="M-310 -60 L310 -20 M-310 96 L310 70 M-120 -200 L-90 196 M110 -200 L130 196" stroke="#C9CDD4" strokeWidth={18} />{[[-210, -126], [4, -116], [220, -110], [-210, 22], [12, 22], [226, 24], [-206, 146], [16, 134], [226, 134]].map(([x, y], i) => <path key={i} d="M0 34 C-46 0 -38 -42 -10 -38 C-3 -37 0 -30 0 -26 C0 -30 3 -37 10 -38 C38 -42 46 0 0 34 Z" transform={`translate(${x} ${y})`} fill={n > 0 ? A.hex : "#C9CDD4"} strokeWidth={9} />)}</g>;
/** Escolher × apostar: `n` 0–2. */
export const Apo: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.35}><Lar x={-176} y={90} s={0.72} k="#6E86B0" /><Tx x={-176} y={176} s={62} cor="#F4F4F2">escolher</Tx></g><g opacity={n > 1 ? 1 : 0.35}><g transform="translate(180 -40) rotate(-12)"><rect x={-104} y={-104} width={208} height={208} rx={36} fill={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} />{[[-50, -50], [50, 50], [0, 0], [50, -50], [-50, 50]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={19} fill={INK} stroke="none" />)}</g><Tx x={180} y={176} s={62} cor={n > 1 ? DS.cor.alerta.hex : "#F4F4F2"}>apostar</Tx></g></g>;
/** Chave do aluguel: `n` 0–1. */
export const Alg: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={-150} y={190} s={0.96} k="#8E9096" /><g opacity={n > 0 ? 1 : 0.4}><Chv x={176} y={-40} s={0.92} r={10} k={n > 0 ? A.hex : "#C9CDD4"} /><rect x={76} y={118} width={216} height={76} rx={14} fill="#F4F4F2" /><Tx x={184} y={174} s={52} cor={INK}>aluguel</Tx></g></g>;
/** Contrato com porta de saída: `n` 0–1. */
export const Sda: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Fol x={-166} y={0} s={1.14} k="#6E86B0" n={4} /><g opacity={n > 0 ? 1 : 0.35}><rect x={96} y={-180} width={190} height={360} rx={8} fill="#2C3444" /><path d="M96 -180 L220 -140 V214 L96 180 Z" fill={n > 0 ? A.hex : "#C9CDD4"} /><circle cx={192} cy={32} r={12} fill={INK} stroke="none" /></g></g>;
/** Sexta-feira: `n` 0–3 (sexta, cansou, agradou). */
export const Sex: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Cal x={-172} y={0} s={1.06} d={0} m={n > 0 ? 4 : -1} />{["cansou", "agradou"].map((a, i) => <g key={a} transform={`translate(170 ${-94 + i * 188})`} opacity={n > i + 1 ? 1 : 0.35}><rect x={-152} y={-74} width={304} height={148} rx={20} fill={n > i + 1 ? (i ? A.hex : DS.cor.alerta.hex) : "#C9CDD4"} /><Tx y={20} s={60} cor={INK}>{a}</Tx></g>)}</g>;
/** Quatro coisas para anotar: `n` 0–4. */
export const Qtr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["trajeto", "padaria", "barulho", "escola"].map((a, i) => <g key={a} transform={`translate(${-160 + (i % 2) * 320} ${-102 + Math.floor(i / 2) * 206})`} opacity={n > i ? 1 : 0.35}><rect x={-150} y={-92} width={300} height={184} rx={20} fill={n > i ? "#F4F4F2" : "#C9CDD4"} /><g transform="translate(0 -26)">{i === 0 ? <path d="M-80 26 Q-40 -50 0 0 T80 -34" fill="none" stroke={A.hex} strokeWidth={18} /> : i === 1 ? <path d="M-64 24 Q-76 -40 0 -40 Q76 -40 64 24 Z M-26 -20 L-34 6 M8 -24 L0 4 M40 -16 L34 8" fill="#A98A6A" strokeWidth={10} /> : i === 2 ? <path d="M-60 -16 H-30 L6 -46 V38 L-30 10 H-60 Z M30 -26 Q50 -4 30 18 M54 -44 Q88 -4 54 36" fill="#6E86B0" strokeWidth={10} /> : <path d="M-76 -16 L0 -46 L76 -16 L0 14 Z M-44 0 V26 Q0 46 44 26 V0" fill="#6E86B0" strokeWidth={10} />}</g><Tx y={70} s={48} cor={INK}>{a}</Tx></g>)}</g>;
/** Café com a lista: `n` 0–1, `v` vapor. */
export const Caf: React.FC<{ n: number; v: number }> = ({ n, v }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-164 40)"><path d="M-110 -60 H96 V40 Q96 130 -7 130 Q-110 130 -110 40 Z" fill="#F4F4F2" /><path d="M96 -30 Q164 -34 160 24 Q156 74 90 72" fill="none" strokeWidth={24} /><path d="M-96 -36 H82" stroke="#A98A6A" strokeWidth={24} />{[-50, 4, 54].map((x, i) => <path key={x} d={`M${x} -96 q${16 * Math.sin(v + i)} -28 0 -52 t0 -48`} fill="none" stroke="#C9CDD4" strokeWidth={12} />)}</g><g opacity={n > 0 ? 1 : 0.35}><Fol x={190} y={0} s={1.06} k={A.hex} n={4} /></g></g>;
/** A rua escolhida: `n` 0–1. */
export const Rua: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-310} y={-200} width={620} height={396} rx={20} fill="#F4F4F2" /><path d="M-310 -80 L310 -60 M-310 110 L310 90 M-130 -200 L-110 196 M150 -200 L160 196" stroke="#C9CDD4" strokeWidth={18} /><path d="M-130 -200 L-110 196" stroke={n > 0 ? A.hex : "#C9CDD4"} strokeWidth={34} /><Lar x={20} y={86} s={0.5} k={n > 0 ? A.hex : "#8E9096"} /></g>;
/** Dois negócios: `n` 0–2. */
export const Doi: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["aluguel", "compra"].map((a, i) => <g key={a} transform={`translate(${-174 + i * 348} 0)`} opacity={n > i ? 1 : 0.35}><rect x={-160} y={-194} width={320} height={388} rx={22} fill={n > i ? "#F4F4F2" : "#C9CDD4"} />{i ? <Lar x={0} y={56} s={0.6} k={A.hex} /> : <Chv x={0} y={-52} s={0.66} k={A.hex} />}<Tx y={150} s={64} cor={INK}>{a}</Tx></g>)}</g>;
/** Quem já conhece compra direto: `n` 0–2. */
export const Dir: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={-210} y={190} s={1.1} k="#6E86B0" p={DS.apoio.pele[2]} /><path d="M-96 60 H40 m-38 -38 l38 38 l-38 38" fill="none" stroke={n > 1 ? A.hex : "#8E9096"} strokeWidth={24} /><g opacity={n > 0 ? 1 : 0.35}><Lar x={190} y={190} s={0.9} k={n > 1 ? A.hex : "#8E9096"} /><path d="M0 60 C-54 -6 -46 -64 0 -64 C46 -64 54 -6 0 60 Z" transform="translate(190 -120)" fill={DS.cor.alerta.hex} /><circle cx={190} cy={-138} r={16} fill="#F4F4F2" strokeWidth={8} /></g></g>;
/** O cliente volta com a lista: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={-176} y={190} s={1.26} k={n > 0 ? A.hex : "#6E86B0"} p={DS.apoio.pele[4]} /><g opacity={n > 1 ? 1 : 0.35}><Fol x={160} y={0} s={1.14} k={A.hex} n={4} /><Sel x={272} y={-160} c r={46} /></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_cidade - 0.9;
  const t3 = c.t_comprar - 1.6;
  const t4 = c.p_mapa - 1.2;
  const t5 = c.v_escolher - 1.0;
  const t6 = c.a_alugar - 1.9;
  const t7 = c.a_contrato - 2.3;
  const t8 = c.a_sexta - 0.8;
  const t9 = c.a_trajeto - 0.5;
  const t10 = c.a_cafe - 1.2;
  const t11 = c.a_rua - 2.9;
  const t12 = c.a_perdeu - 0.1;
  const t13 = c.a_conhece - 1.2;
  const t14 = c.d_apressou - 1.0;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 pausa", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_comprar - 0.6, c.h_ainda + 0.3], punch: [{ at: c.h_comprar - 0.6, s: 1.0 }, { at: c.h_ainda + 0.3, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pau n={(t > c.h_comprar - 1.0 ? 1 : 0) + (t > c.h_ainda ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="NÃO COMPRE AINDA" cor="red" size={72} />,
    },
    {
      id: "2 cidade", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_cidade], punch: [{ at: c.t_cidade, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mud n={t > c.t_cidade - 0.4 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="VAI MUDAR" size={92} />,
    },
    {
      id: "3 pressa", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_comprar - 0.4], punch: [{ at: c.t_comprar - 0.4, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={c.t_comprar - 1.0} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Quero comprar</Tx><Tx y={80} s={92}>antes de ir!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="COM PRESSA" cor="red" size={88} />,
    },
    {
      id: "4 mapa", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_mapa], punch: [{ at: c.p_mapa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Map n={t > c.p_mapa - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="TUDO PARECE BOM" size={72} />,
    },
    {
      id: "5 aposta", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_escolher, c.v_apostar], punch: [{ at: c.v_escolher, s: 1.0 }, { at: c.v_apostar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Apo n={(t > c.v_escolher - 0.4 ? 1 : 0) + (t > c.v_apostar - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="É UMA APOSTA" cor="red" size={82} />,
    },
    {
      id: "6 alugar", a: t6, b: t7, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_alugar], punch: [{ at: c.a_alugar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Alg n={t > c.a_alugar - 0.4 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t6, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="1 · ALUGUE PRIMEIRO" cor="green" size={66} />,
    },
    {
      id: "7 saida", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_contrato - 0.6], punch: [{ at: c.a_contrato - 0.6, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sda n={t > c.a_contrato - 1.1 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="2 · COM SAÍDA" size={84} />,
    },
    {
      id: "8 sexta", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_sexta, c.a_cansou], punch: [{ at: c.a_sexta, s: 1.0 }, { at: c.a_cansou, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sex n={(t > c.a_sexta - 0.4 ? 1 : 0) + (t > c.a_cansou - 0.4 ? 1 : 0) + (t > c.a_cansou + 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="3 · TODA SEXTA" size={80} />,
    },
    {
      id: "9 quatro", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_trajeto, c.a_escola], punch: [{ at: c.a_trajeto, s: 1.0 }, { at: c.a_escola, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Qtr n={(t > c.a_trajeto - 0.3 ? 1 : 0) + (t > c.a_trajeto + 0.3 ? 1 : 0) + (t > c.a_trajeto + 1.0 ? 1 : 0) + (t > c.a_escola - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="4 · ANOTE TUDO" size={80} />,
    },
    {
      id: "10 cafe", a: t10, b: t11, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.a_cafe], punch: [{ at: c.a_cafe, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Caf n={t > c.a_cafe + 0.3 ? 1 : 0} v={t * 2 + prog(t, t10, 1)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="5 · CAFÉ NO 3º MÊS" size={70} />,
    },
    {
      id: "11 rua", a: t11, b: t12, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_rua], punch: [{ at: c.a_rua, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rua n={t > c.a_rua - 0.9 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="AGORA, SIM" cor="green" size={92} />,
    },
    {
      id: "12 dois", a: t12, b: t13, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_perdeu + 1.4, c.a_frente], punch: [{ at: c.a_perdeu + 1.4, s: 1.0 }, { at: c.a_frente, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Doi n={(t > c.a_perdeu + 1.1 ? 1 : 0) + (t > c.a_frente - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="PERDEU A VENDA? NÃO" size={64} />,
    },
    {
      id: "13 direto", a: t13, b: t14, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_conhece, c.a_conhece + 3.0], punch: [{ at: c.a_conhece, s: 1.0 }, { at: c.a_conhece + 3.0, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dir n={(t > c.a_conhece - 0.3 ? 1 : 0) + (t > c.a_conhece + 2.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="JÁ CONHECE A CIDADE?" size={64} />,
    },
    {
      id: "14 final", a: t14, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_apressou, c.d_lista], punch: [{ at: c.d_apressou, s: 1.0 }, { at: c.d_lista, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_apressou - 0.4 ? 1 : 0) + (t > c.d_lista - 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="ELE VOLTA" cor="green" size={100} />,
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
