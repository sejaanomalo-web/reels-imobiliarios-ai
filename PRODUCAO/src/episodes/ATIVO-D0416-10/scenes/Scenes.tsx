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
 * ATIVO-D0416-10 — "A taxa que não era do inquilino" (grade 16/04/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Cobrança de cadastro → paga por medo → outro bolso → pequena × desconfiança → administrar, achar, consultar → contrato na dúvida → some com o dono → o que está incluído → lista do inquilino → nome e data → já paguei → devolva → taxa escondida custa um cliente.
 * Pessoas e valor inventados. Fontes na Parte A do roteiro.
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
/** Folha escrita (centro em 0, 260 × 340): `n` linhas prontas. */
const Fol: React.FC<{ x: number; y: number; s?: number; k: string; n?: number; children?: React.ReactNode }> = ({ x, y, s = 1, k, n = 4, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-130} y={-170} width={260} height={340} rx={16} fill="#F4F4F2" /><rect x={-130} y={-170} width={260} height={56} rx={16} fill={k} />{[0, 1, 2, 3].map((i) => n > i ? <path key={i} d={`M-94 ${-74 + i * 44} H${i % 2 ? 40 : 90}`} stroke="#C9CDD4" strokeWidth={15} /> : null)}{children}</g>;
/** Moeda (centro em 0). */
const Moe: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={62} fill={k} /><circle r={44} fill="none" strokeWidth={8} /><Tx y={20} s={52} cor={INK}>R$</Tx></g>;
/** Cobrança na mão: `n` 0–2. */
export const Blt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-250} y={-190} width={500} height={380} rx={20} fill="#F4F4F2" /><rect x={-250} y={-190} width={500} height={90} rx={20} fill={DS.cor.alerta.hex} /><Tx y={-124} s={56} cor="#F4F4F2">cobrança</Tx><g opacity={n > 0 ? 1 : 0.3}><Tx y={14} s={118} cor={INK}>R$ 150</Tx></g><g opacity={n > 1 ? 1 : 0.3}><rect x={-206} y={58} width={412} height={92} rx={16} fill={n > 1 ? "#C9CDD4" : "#DADDE2"} strokeWidth={9} /><Tx y={124} s={52} cor={INK}>taxa de ficha</Tx></g></g>;
/** Paga por medo de perder a casa: `n` 0–2. */
export const Pag: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Moe x={-210} y={0} s={1.5} k={n > 0 ? A.hex : "#8E9096"} /><path d="M-90 0 H-6 m-34 -34 l34 34 l-34 34" fill="none" stroke="#F4F4F2" strokeWidth={22} /><g opacity={n > 1 ? 1 : 0.5}><Lar x={176} y={180} s={0.78} k={n > 1 ? DS.cor.alerta.hex : "#6E86B0"} /><Tx x={176} y={146} s={104} cor={INK}>?</Tx></g></g>;
/** A conta muda de bolso: `n` 0–1. */
export const Bls: React.FC<{ n: number; q: number }> = ({ n, q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["inquilino", "dono"].map((a, i) => <g key={a} transform={`translate(${-170 + i * 340} 0)`}><path d="M-134 -70 H134 V70 Q134 160 0 172 Q-134 160 -134 70 Z" fill={i && n > 0 ? A.hex : "#6E86B0"} /><path d="M-134 -70 H134 V-28 H-134 Z" fill={i && n > 0 ? DS.cor.acento.ink : "#2F3F66"} /><Tx y={76} s={i ? 62 : 48} cor={i && n > 0 ? INK : "#F4F4F2"}>{a}</Tx></g>)}<Moe x={-170 + 340 * q} y={-120 - 60 * Math.sin(Math.PI * q)} s={1} k="#F4F4F2" /></g>;
/** Cobrança pequena × desconfiança grande: `n` 0–2. */
export const Pqn: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Moe x={-230} y={70} s={0.8} k={n > 0 ? A.hex : "#8E9096"} /><g transform={`translate(90 0) scale(${n > 1 ? 1 : 0.5})`}><path d="M-170 100 Q-240 80 -220 10 Q-206 -50 -140 -50 Q-130 -150 -20 -156 Q80 -160 110 -80 Q210 -90 220 10 Q226 96 140 104 Z" fill={n > 1 ? DS.cor.alerta.hex : "#8E9096"} /><Tx y={64} s={190} cor="#F4F4F2">?</Tx></g></g>;
/** O que fica com o proprietário: `n` 0–3. */
export const Tri: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["cuidar", "achar", "consultar"].map((a, i) => <g key={a} transform={`translate(${-214 + i * 214} 0)`} opacity={n > i ? 1 : 0.35}><rect x={-100} y={-180} width={200} height={360} rx={20} fill={n > i ? "#F4F4F2" : "#C9CDD4"} />{i === 0 ? <Lar x={0} y={46} s={0.38} k={A.hex} /> : i === 1 ? <g><Pes x={-8} y={38} s={0.6} k={A.hex} p={DS.apoio.pele[2]} /><circle cx={0} cy={-46} r={78} fill="none" strokeWidth={15} /><path d="M54 10 L82 40" strokeWidth={24} /></g> : <Fol x={0} y={-44} s={0.58} k={A.hex} n={3} />}<Tx y={140} s={i === 2 ? 36 : 46} cor={INK}>{a}</Tx></g>)}</g>;
/** Taxa de contrato, na dúvida: `n` 0–2. */
export const Ctr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Fol x={-130} y={0} s={1.16} k="#6E86B0" n={3} /><g opacity={n > 0 ? 1 : 0.35}><Moe x={170} y={0} s={1.5} k={n > 1 ? "#8E9096" : A.hex} /></g>{n > 1 ? <path d="M84 86 L256 -86" stroke={DS.cor.alerta.hex} strokeWidth={26} /> : null}</g>;
/** Somar antes de anunciar: `n` 0–3. */
export const Som: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-290} y={-190} width={300} height={380} rx={22} fill="#59606E" /><rect x={-254} y={-156} width={228} height={82} rx={10} fill={n > 2 ? A.hex : "#DDE6F0"} strokeWidth={9} />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={-254 + (i % 3) * 80} y={-46 + Math.floor(i / 3) * 74} width={66} height={56} rx={10} fill={i === 8 ? A.hex : "#F4F4F2"} strokeWidth={8} />)}{[0, 1, 2].map((i) => <g key={i} opacity={n > i ? 1 : 0.3}><Moe x={180} y={-116 + i * 116} s={0.84} k={n > i ? A.hex : "#8E9096"} /></g>)}</g>;
/** O que o serviço inclui: `n` 0–3. */
export const Srv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-290} y={-190} width={580} height={380} rx={22} fill="#F4F4F2" /><rect x={-290} y={-190} width={580} height={86} rx={22} fill={A.hex} /><Tx y={-126} s={56} cor={INK}>incluído</Tx>{["anúncio", "visita", "vistoria"].map((a, i) => <g key={a} transform={`translate(0 ${-48 + i * 86})`} opacity={n > i ? 1 : 0.3}><Sel x={-216} y={0} c r={30} /><Tx x={30} y={18} s={54} cor={INK}>{a}</Tx></g>)}</g>;
/** Lista do inquilino: `n` 0–3. */
export const Lst: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-190} width={600} height={380} rx={22} fill="#F4F4F2" />{["aluguel", "condomínio", "o que é dele"].map((a, i) => <g key={a} transform={`translate(0 ${-118 + i * 120})`} opacity={n > i ? 1 : 0.3}><rect x={-266} y={-48} width={532} height={96} rx={16} fill={n > i ? A.hex : "#C9CDD4"} strokeWidth={9} /><Tx y={19} s={56} cor={INK}>{a}</Tx></g>)}</g>;
/** Valor com nome e data: `n` 0–2. */
export const Nmd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-120} width={600} height={240} rx={22} fill="#F4F4F2" /><Tx x={-160} y={36} s={96} cor={INK}>R$</Tx><path d="M-50 -90 V90" stroke="#C9CDD4" strokeWidth={11} /><g opacity={n > 0 ? 1 : 0.3}><Tx x={120} y={-24} s={62} cor={INK}>aluguel</Tx></g><g opacity={n > 1 ? 1 : 0.3}><rect x={-10} y={14} width={266} height={78} rx={14} fill={A.hex} strokeWidth={9} /><Tx x={123} y={72} s={54} cor={INK}>dia 5</Tx></g></g>;
/** Dinheiro de volta: `q` 0–1. */
export const Dev: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={210} y={190} s={1.24} k={q > 0.9 ? A.hex : "#6E86B0"} p={DS.apoio.pele[4]} /><Pes x={-210} y={190} s={1.24} k="#2F3F66" p={DS.apoio.pele[1]} /><Moe x={-110 + 200 * q} y={30 - 70 * Math.sin(Math.PI * q)} s={1} k={A.hex} /></g>;
/** Taxa escondida e cliente indo embora: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Fol x={-170} y={0} s={1.1} k="#8E9096" n={2} /><g opacity={n > 0 ? 1 : 0.4}><Moe x={-120} y={96} s={0.86} k={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} /></g><g transform={`translate(${n > 1 ? 40 : 0} 0)`} opacity={n > 1 ? 0.6 : 1}><Pes x={170} y={190} s={1.2} k="#6E86B0" p={DS.apoio.pele[4]} /></g>{n > 1 ? <path d="M60 30 h-1 M96 -10 H40 M96 70 H40" stroke={DS.cor.alerta.hex} strokeWidth={17} /> : null}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_paga - 0.35;
  const t3 = c.p_conta - 2.2;
  const t4 = c.v_pequena - 0.85;
  const t5 = c.a_administraca - 2.3;
  const t6 = c.a_contrato - 1.0;
  const t7 = c.a_some - 1.0;
  const t8 = c.a_servico - 2.2;
  const t9 = c.a_lista - 1.3;
  const t10 = c.a_data - 1.4;
  const t11 = c.a_devolva - 1.7;
  const t12 = c.a_devolva - 0.35;
  const t13 = c.d_escondida - 0.4;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 cobranca", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_cobranca, c.h_cadastro], punch: [{ at: c.h_cobranca, s: 1.0 }, { at: c.h_cadastro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Blt n={(t > c.h_cobranca + 0.3 ? 1 : 0) + (t > c.h_cadastro - 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="CHEGOU ISTO" size={92} />,
    },
    {
      id: "2 medo", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_paga, c.t_medo], punch: [{ at: c.t_paga, s: 1.0 }, { at: c.t_medo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pag n={(t > c.t_paga - 0.1 ? 1 : 0) + (t > c.t_medo - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="PAGA, QUIETO" cor="red" size={88} />,
    },
    {
      id: "3 bolso", a: t3, b: t4, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.p_conta, c.p_dono], punch: [{ at: c.p_conta, s: 1.0 }, { at: c.p_dono, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Bls n={t > c.p_dono - 0.2 ? 1 : 0} q={prog(t, c.p_conta + 0.4, 1.1)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="É DE OUTRO BOLSO" cor="green" size={78} />,
    },
    {
      id: "4 pequena", a: t4, b: t5, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.v_pequena, c.v_desconfianca], punch: [{ at: c.v_pequena, s: 1.0 }, { at: c.v_desconfianca, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pqn n={(t > c.v_pequena - 0.3 ? 1 : 0) + (t > c.v_desconfianca - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="DESCONFIANÇA" cor="red" size={88} />,
    },
    {
      id: "5 dono", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_administraca, c.a_intermediaca, c.a_consulta], punch: [{ at: c.a_administraca, s: 1.0 }, { at: c.a_intermediaca, s: 1.0 }, { at: c.a_consulta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tri n={(t > c.a_administraca - 0.3 ? 1 : 0) + (t > c.a_intermediaca - 0.3 ? 1 : 0) + (t > c.a_consulta - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t5, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="FICA COM O DONO" size={78} />,
    },
    {
      id: "6 contrato", a: t6, b: t7, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_contrato, c.a_cobre], punch: [{ at: c.a_contrato, s: 1.0 }, { at: c.a_cobre, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ctr n={(t > c.a_contrato - 0.3 ? 1 : 0) + (t > c.a_cobre - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="E A DE CONTRATO?" size={76} />,
    },
    {
      id: "7 some", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_some], punch: [{ at: c.a_some, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Som n={Math.floor(3.99 * prog(t, c.a_some - 0.4, 1.6, ease.linear))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="1 · SOME ANTES" size={82} />,
    },
    {
      id: "8 servico", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_servico - 1.2], punch: [{ at: c.a_servico - 1.2, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Srv n={Math.floor(3.99 * prog(t, t8 + 0.3, 1.8, ease.linear))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="2 · MOSTRE O SERVIÇO" cor="green" size={66} />,
    },
    {
      id: "9 lista", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_lista, c.a_condominio], punch: [{ at: c.a_lista, s: 1.0 }, { at: c.a_condominio, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lst n={(t > c.a_lista + 0.7 ? 1 : 0) + (t > c.a_condominio - 0.3 ? 1 : 0) + (t > c.a_condominio + 1 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="3 · A LISTA DELE" cor="green" size={78} />,
    },
    {
      id: "10 data", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_data], punch: [{ at: c.a_data, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Nmd n={(t > c.a_data - 0.8 ? 1 : 0) + (t > c.a_data - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="COM NOME E DATA" size={78} />,
    },
    {
      id: "11 paguei", a: t11, b: t12, clima: "dilema", vin: 0.8, push: 0.015, hits: [t11 + 0.5], punch: [{ at: t11 + 0.5, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t11 + 0.02} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={96}>Mas eu</Tx><Tx y={80} s={96}>já paguei!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="E SE JÁ PAGOU?" cor="red" size={82} />,
    },
    {
      id: "12 devolva", a: t12, b: t13, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_devolva], punch: [{ at: c.a_devolva, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dev q={prog(t, c.a_devolva - 0.2, 0.9)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="DEVOLVA" cor="green" size={104} />,
    },
    {
      id: "13 final", a: t13, b: tFim, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.d_escondida, c.d_cliente], punch: [{ at: c.d_escondida, s: 1.0 }, { at: c.d_cliente, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_escondida - 0.2 ? 1 : 0) + (t > c.d_cliente - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="CUSTA UM CLIENTE" cor="red" size={76} />,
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
