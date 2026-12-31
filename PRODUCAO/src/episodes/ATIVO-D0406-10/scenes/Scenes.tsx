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
 * ATIVO-D0406-10 — "Põe a casa no nome da empresa" (grade 06/04/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Etiqueta da casa com o nome da loja → loja e família → loja com a chave → hóspede na própria casa → quem ou para quê → morar, alugar, trabalhar → três avisos → contrato → dívida → desconto só de pessoa física → contador → banco → nome na proposta → trocar custa → empresa assina, família dorme.
 * Lojista e família inventados, desenhos ilustrativos. Fontes na Parte A do roteiro.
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
/** Loja de rua (base em 0, ~380 × 330): `k` toldo. */
const Loj: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-170} y={-300} width={340} height={300} fill="#C9CDD4" /><rect x={-140} y={-160} width={150} height={120} rx={8} fill="#F4F4F2" strokeWidth={12} /><rect x={42} y={-160} width={96} height={160} fill="#59606E" strokeWidth={12} /><path d="M-190 -252 H190 V-196 Q158 -160 126 -196 Q94 -160 63 -196 Q31 -160 0 -196 Q-31 -160 -63 -196 Q-94 -160 -126 -196 Q-158 -160 -190 -196 Z" fill={k} /><rect x={-110} y={-330} width={220} height={78} rx={12} fill="#F4F4F2" /><Tx y={-274} s={52} cor={INK}>loja</Tx></g>;
/** Chave (argola em 0, para a direita). */
const Chv: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M40 -14 H190 V14 H172 V44 H146 V14 H126 V36 H104 V14 H40 Z" fill={A.hex} /><circle r={54} fill={A.hex} /><circle cx={-6} r={18} fill="#F4F4F2" strokeWidth={10} /></g>;
/** Casa com etiqueta de dono: `n` 0–3. */
export const Eti: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={-150} y={196} s={0.98} k={n > 0 ? "#C9CDD4" : "#8E9096"} /><g transform="translate(188 -40)"><path d="M-150 0 L-104 -78 H160 V78 H-104 Z" fill={n > 1 ? A.hex : "#F4F4F2"} /><circle cx={-98} r={13} fill="#2C3444" strokeWidth={8} /><Tx x={34} y={-12} s={46} cor={INK}>nome:</Tx><Tx x={34} y={46} s={50} cor={INK}>{n > 1 ? "empresa" : " "}</Tx></g>{n > 2 ? <g><rect x={36} y={74} width={312} height={108} rx={20} fill="#F4F4F2" /><Tx x={192} y={146} s={50} cor={INK}>+ barato?</Tx></g> : null}</g>;
/** A loja e a família: `n` 0–2. */
export const Fam: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4}><Loj x={-178} y={190} s={0.88} k={n > 0 ? A.hex : "#8E9096"} /></g><g opacity={n > 1 ? 1 : 0.35}><Lar x={178} y={190} s={0.82} k="#C9CDD4" g={n > 1 ? "#6E86B0" : undefined} /></g></g>;
/** A loja fica com a chave: `n` 0–1. */
export const Dna: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Loj x={-170} y={190} s={1.02} k={n > 0 ? DS.cor.alerta.hex : "#8E9096"} />{n > 0 ? <Chv x={90} y={-90} s={1.1} /> : null}<Lar x={204} y={190} s={0.56} k="#C9CDD4" g="#6E86B0" /></g>;
/** Hóspede com mala na própria casa: `n` 0–1. */
export const Hsp: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={-130} y={196} s={1.0} k="#C9CDD4" /><Pes x={168} y={196} s={0.96} k="#6E7480" p={DS.apoio.pele[3]} /><g transform="translate(292 130)"><rect x={-48} y={-54} width={96} height={118} rx={12} fill="#6E86B0" /><path d="M-22 -54 V-84 H22 V-54" fill="none" strokeWidth={12} /></g>{n > 0 ? <g transform="translate(200 -128)"><rect x={-150} y={-58} width={300} height={112} rx={18} fill={DS.cor.alerta.hex} /><Tx y={18} s={62} cor={INK}>hóspede</Tx></g> : null}</g>;
/** Quem × para quê: `n` 0–2. */
export const Qpq: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 1 ? 0.45 : 1}><Cd x={-174} w={320} h={360} k="#C9CDD4" /><Tx x={-174} y={-16} s={62} cor={INK}>no nome</Tx><Tx x={-174} y={62} s={62} cor={INK}>de quem?</Tx>{n > 0 ? <Sel x={-60} y={-166} c={false} /> : null}</g><g opacity={n > 1 ? 1 : 0.35}><Cd x={174} w={320} h={360} k={n > 1 ? A.hex : "#F4F4F2"} /><Tx x={174} y={-16} s={80} cor={INK}>para</Tx><Tx x={174} y={74} s={80} cor={INK}>quê?</Tx></g></g>;
/** Morar, alugar, trabalhar: `n` 0–3. */
export const Uso: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["morar", "alugar", "trabalhar"].map((a, i) => <g key={a} transform={`translate(0 ${-136 + i * 136})`} opacity={n > i ? 1 : 0.35}><rect x={-280} y={-58} width={560} height={116} rx={20} fill={n > i ? (i ? "#F4F4F2" : A.hex) : "#C9CDD4"} /><circle cx={-206} r={38} fill="#C9CDD4" strokeWidth={11} />{n > i ? <circle cx={-206} r={16} fill={INK} strokeWidth={4} /> : null}<Tx x={44} y={24} s={70} cor={INK}>{a}</Tx></g>)}</g>;
/** Três avisos: `n` 0–3. */
export const Avs: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2].map((i) => <g key={i} transform={`translate(${-218 + i * 218} ${n > i ? 0 : 20})`} opacity={n > i ? 1 : 0.35}><path d="M0 -150 L112 80 H-112 Z" fill={n > i ? DS.cor.alerta.hex : "#C9CDD4"} strokeLinejoin="round" /><Tx y={56} s={110} cor={INK}>{String(i + 1)}</Tx></g>)}</g>;
/** Contrato entre empresa e sócio: `n` 0–1. */
export const Cmd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Loj x={-222} y={150} s={0.62} k="#8E9096" /><Pes x={226} y={150} s={0.98} k="#6E7480" p={DS.apoio.pele[3]} /><g transform={`translate(0 ${n > 0 ? 0 : 30})`} opacity={n > 0 ? 1 : 0.35}><rect x={-106} y={-190} width={212} height={330} rx={16} fill="#F4F4F2" /><Tx y={-126} s={42} cor={INK}>contrato</Tx><path d="M-70 -78 H70 M-70 -34 H70 M-70 10 H20" stroke="#C9CDD4" strokeWidth={15} /><path d="M-64 92 q18 -42 32 -4 t28 -4 t26 -10 T62 82" fill="none" stroke={n > 0 ? A.hex : "#C9CDD4"} strokeWidth={13} /></g></g>;
/** Dívida da loja chega na casa: `n` 0–2. */
export const Dvd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Loj x={-196} y={190} s={0.8} k="#8E9096" /><Lar x={210} y={190} s={0.74} k={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} g="#6E86B0" /><g transform={`translate(${n > 1 ? 40 : -150} -120)`} opacity={n > 0 ? 1 : 0}><rect x={-112} y={-62} width={224} height={124} rx={14} fill={DS.cor.alerta.hex} /><Tx y={20} s={60} cor={INK}>dívida</Tx></g></g>;
/** Desconto só de pessoa física: `n` 0–2. */
export const Dsc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1].map((i) => <g key={i} transform={`translate(${-174 + i * 348} 0)`} opacity={n > i ? 1 : 0.35}><Cd x={0} w={320} h={384} k={n > i ? (i ? "#C9CDD4" : A.hex) : "#8E9096"} />{i ? <Loj x={0} y={60} s={0.6} k="#8E9096" /> : <Pes x={0} y={66} s={0.86} k="#F4F4F2" p={DS.apoio.pele[3]} />}<Tx y={154} s={56} cor={INK}>{i ? "empresa" : "pessoa"}</Tx>{n > i ? <Sel x={118} y={-168} c={i === 0} r={48} /> : null}</g>)}</g>;
/** Conta é do contador: `n` 0–2. */
export const Clc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-160 0)" opacity={n > 0 ? 1 : 0.5}><rect x={-134} y={-196} width={268} height={390} rx={26} fill="#59606E" /><rect x={-100} y={-162} width={200} height={84} rx={10} fill="#F4F4F2" strokeWidth={11} />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={-100 + (i % 3) * 74} y={-46 + Math.floor(i / 3) * 74} width={52} height={52} rx={9} fill={n > 0 && i === 8 ? A.hex : "#C9CDD4"} strokeWidth={9} />)}</g><g opacity={n > 1 ? 1 : 0.35}><Pes x={172} y={96} s={1.08} k={n > 1 ? A.hex : "#8E9096"} p={DS.apoio.pele[1]} /><Tx x={172} y={176} s={62} cor="#F4F4F2">contador</Tx></g></g>;
/** Banco e lista de papéis: `n` 0–2. */
export const Bnk: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-172 10)" opacity={n > 0 ? 1 : 0.4}><path d="M-160 -90 L0 -190 L160 -90 Z" fill="#C9CDD4" /><rect x={-160} y={-90} width={320} height={34} fill="#C9CDD4" />{[-112, 0, 112].map((x) => <rect key={x} x={x - 26} y={-56} width={52} height={170} fill="#F4F4F2" />)}<rect x={-176} y={114} width={352} height={44} fill="#C9CDD4" /><Tx y={-104} s={40} cor={INK}>banco</Tx></g><g transform="translate(178 0)" opacity={n > 1 ? 1 : 0.35}><rect x={-150} y={-194} width={300} height={386} rx={20} fill="#F4F4F2" /><Tx y={-124} s={56} cor={INK}>papéis</Tx>{[0, 1, 2].map((i) => <g key={i} transform={`translate(0 ${-52 + i * 84})`}><rect x={-116} y={-26} width={52} height={52} rx={9} fill={n > 1 ? A.hex : "#C9CDD4"} strokeWidth={10} /><path d="M-36 0 H114" stroke="#C9CDD4" strokeWidth={18} /></g>)}</g></g>;
/** Comprador na proposta: `n` 0 vazio, 1 nome certo, 2 nome trocado. */
export const Prp: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-200} width={600} height={396} rx={24} fill="#F4F4F2" /><Tx y={-122} s={66} cor={INK}>proposta</Tx><path d="M-262 -88 H262" strokeWidth={9} /><Tx x={-150} y={-26} s={46} cor={INK}>comprador</Tx><rect x={-262} y={0} width={524} height={96} rx={16} fill={n > 1 ? DS.cor.alerta.hex : n > 0 ? A.hex : "#C9CDD4"} strokeWidth={12} /><Tx y={66} s={56} cor={INK}>{n > 1 ? "trocar o nome?" : n > 0 ? "o nome certo" : " "}</Tx><path d="M-262 146 H120" stroke="#C9CDD4" strokeWidth={18} /></g>;
/** A empresa assina, a família dorme: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 1 ? 0.5 : n > 0 ? 1 : 0.4}><Loj x={-208} y={186} s={0.68} k="#8E9096" /><rect x={-262} y={-196} width={108} height={130} rx={12} fill="#F4F4F2" /><path d="M-238 -150 H-178 M-238 -122 H-196" stroke="#C9CDD4" strokeWidth={12} /></g><g opacity={n > 1 ? 1 : 0.35}><Lar x={140} y={190} s={0.98} k={n > 1 ? A.hex : "#8E9096"} g={n > 1 ? "#6E86B0" : undefined} /></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_loja - 0.85;
  const t3 = c.p_dona - 1.3;
  const t4 = c.p_hospede - 1.4;
  const t5 = c.v_nome - 2.2;
  const t6 = c.a_morar - 0.85;
  const t7 = c.a_avisos - 1.1;
  const t8 = c.a_contrato - 1.3;
  const t9 = c.a_divida - 1.2;
  const t10 = c.a_desconto - 1.3;
  const t11 = c.a_conta - 1.35;
  const t12 = c.a_financiar - 0.5;
  const t13 = c.a_proposta - 1.8;
  const t14 = c.a_caro - 1.9;
  const t15 = c.d_papel - 1.05;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 etiqueta", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_casa, c.h_empresa, c.h_barato], punch: [{ at: c.h_casa, s: 1.0 }, { at: c.h_empresa, s: 1.0 }, { at: c.h_barato, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Eti n={(t > c.h_casa - 0.4 ? 1 : 0) + (t > c.h_empresa - 0.3 ? 1 : 0) + (t > c.h_barato - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="NO NOME DA EMPRESA" size={64} />,
    },
    {
      id: "2 familia", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_loja, c.t_morar], punch: [{ at: c.t_loja, s: 1.0 }, { at: c.t_morar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fam n={(t > c.t_loja - 0.3 ? 1 : 0) + (t > c.t_morar - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="É PARA MORAR" size={80} />,
    },
    {
      id: "3 dona", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_dona], punch: [{ at: c.p_dona, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dna n={t > c.p_dona - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="QUEM É A DONA?" cor="red" size={76} />,
    },
    {
      id: "4 hospede", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_hospede], punch: [{ at: c.p_hospede, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Hsp n={t > c.p_hospede - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="NA PRÓPRIA CASA" cor="red" size={70} />,
    },
    {
      id: "5 para que", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_nome, c.v_que], punch: [{ at: c.v_nome, s: 1.0 }, { at: c.v_que, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Qpq n={(t > c.v_nome - 0.3 ? 1 : 0) + (t > c.v_que - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="TROQUE A PERGUNTA" size={66} />,
    },
    {
      id: "6 uso", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_morar, c.a_alugar, c.a_trabalhar], punch: [{ at: c.a_morar, s: 1.0 }, { at: c.a_alugar, s: 1.0 }, { at: c.a_trabalhar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Uso n={(t > c.a_morar - 0.3 ? 1 : 0) + (t > c.a_alugar - 0.2 ? 1 : 0) + (t > c.a_trabalhar - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t6, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="PERGUNTE O USO" size={74} />,
    },
    {
      id: "7 avisos", a: t7, b: t8, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_avisos], punch: [{ at: c.a_avisos, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Avs n={(t > t7 + 0.45 ? 1 : 0) + (t > t7 + 0.7 ? 1 : 0) + (t > t7 + 0.95 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="TRÊS AVISOS" size={86} />,
    },
    {
      id: "8 contrato", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_contrato], punch: [{ at: c.a_contrato, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cmd n={prog(t, c.a_contrato - 0.3, 0.2)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="1 · CONTRATO" size={86} />,
    },
    {
      id: "9 divida", a: t9, b: t10, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_divida], punch: [{ at: c.a_divida, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dvd n={(t > c.a_divida - 0.3 ? 1 : 0) + (t > c.a_divida + 0.75 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="2 · DÍVIDA DA LOJA" cor="red" size={66} />,
    },
    {
      id: "10 desconto", a: t10, b: t11, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_desconto], punch: [{ at: c.a_desconto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dsc n={(t > c.a_desconto - 0.2 ? 1 : 0) + (t > c.a_desconto + 1.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="3 · DESCONTO NA VENDA" size={56} />,
    },
    {
      id: "11 contador", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_conta, c.a_contador], punch: [{ at: c.a_conta, s: 1.0 }, { at: c.a_contador, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Clc n={(t > c.a_conta - 0.3 ? 1 : 0) + (t > c.a_contador - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="QUEM FAZ A CONTA" cor="green" size={70} />,
    },
    {
      id: "12 banco", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_financiar, c.a_papeis], punch: [{ at: c.a_financiar, s: 1.0 }, { at: c.a_papeis, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Bnk n={(t > c.a_financiar - 0.3 ? 1 : 0) + (t > c.a_papeis - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="VAI FINANCIAR?" size={76} />,
    },
    {
      id: "13 proposta", a: t13, b: t14, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_proposta], punch: [{ at: c.a_proposta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prp n={t > c.a_proposta - 0.4 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="SÓ DEPOIS, ESCREVA" cor="green" size={64} />,
    },
    {
      id: "14 trocar", a: t14, b: t15, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_caro], punch: [{ at: c.a_caro, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t14 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={90}>Trocar no fim</Tx><Tx y={80} s={90}>custa caro</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="NÃO DEIXE PARA O FIM" cor="red" size={58} />,
    },
    {
      id: "15 final", a: t15, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_papel, c.d_familia], punch: [{ at: c.d_papel, s: 1.0 }, { at: c.d_familia, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_papel - 0.4 ? 1 : 0) + (t > c.d_familia - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="QUEM DORME NA CASA" cor="green" size={64} />,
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
