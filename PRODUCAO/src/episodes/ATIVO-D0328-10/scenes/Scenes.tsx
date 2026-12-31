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
 * ATIVO-D0328-10 — "A árvore no lugar da vaga" (grade 28/03/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Duas vagas e uma árvore → é só cortar → autorização e mudas → quintal dele, corte da cidade → pergunta antes da proposta → foto da árvore e do tronco → balcão da prefeitura → mudas para plantar → vaga do outro lado → árvore torta e motosserra riscada → anúncio corrigido → carro e árvore juntos.
 * História inventada, documentos ilustrativos. Fontes na Parte A do roteiro.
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
/** Carro de lado (~300 × 140, base em 0); `d` só o desenho tracejado. */
const Cro: React.FC<{ x: number; y: number; s?: number; k: string; d?: boolean }> = ({ x, y, s = 1, k, d }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeDasharray={d ? "24 18" : undefined}><path d="M-150 -30 V-70 Q-148 -84 -128 -86 L-92 -90 L-54 -134 H48 L92 -90 L134 -80 Q150 -76 150 -58 V-30 Z" fill={d ? "none" : k} stroke={d ? "#C9CDD4" : INK} />{d ? null : <path d="M-66 -92 L-40 -120 H-8 V-92 Z M10 -120 H40 L66 -92 H10 Z" fill="#F4F4F2" strokeWidth={8} />}{[-86, 86].map((q) => <circle key={q} cx={q} cy={-28} r={31} fill={d ? INK : "#59606E"} stroke={d ? "#C9CDD4" : INK} />)}</g>;
/** Árvore (base em 0, ~260 × 370): `k` copa. */
const Arv: React.FC<{ x: number; y: number; s?: number; k: string; r?: number }> = ({ x, y, s = 1, k, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-26 0 Q-14 -80 -22 -170 H22 Q14 -80 30 0 Z" fill="#8E9096" /><path d="M0 -120 L44 -176" stroke="#8E9096" strokeWidth={18} /><path d="M-60 -160 Q-140 -160 -132 -236 Q-150 -310 -70 -318 Q-40 -376 24 -358 Q96 -364 106 -300 Q156 -262 124 -206 Q104 -156 44 -164 Q-8 -140 -60 -160 Z" fill={k} /><path d="M-64 -244 Q-40 -276 -8 -262 M34 -300 Q66 -296 72 -266 M10 -204 Q42 -190 66 -212" fill="none" strokeWidth={9} /></g>;
/** Muda pequena (base em 0, ~90 × 130). */
const Mda: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-40 -46 H40 L28 0 H-28 Z" fill="#8E9096" /><path d="M0 -46 V-104" strokeWidth={14} /><path d="M0 -78 Q-58 -80 -54 -124 Q-8 -128 0 -78 Z M0 -92 Q56 -94 54 -140 Q8 -142 0 -92 Z" fill={k} strokeWidth={10} /></g>;
/** Prédio da prefeitura (base em 0, ~280 × 260). */
const Prf: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-150 -170 L0 -260 L150 -170 Z" fill={k} /><rect x={-134} y={-170} width={268} height={36} fill="#C9CDD4" />{[-104, -36, 36, 104].map((q) => <rect key={q} x={q - 17} y={-134} width={34} height={106} fill="#F4F4F2" strokeWidth={9} />)}<rect x={-150} y={-30} width={300} height={32} fill="#C9CDD4" /></g>;
/** Duas vagas e a árvore em cima de uma: `n` 0–2. */
export const Vgs: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-340 190 L-318 40 M0 190 V40 M340 190 L318 40 M-340 190 H340" stroke="#F4F4F2" strokeWidth={20} /><g opacity={n > 0 ? 1 : 0.4}><Cro x={-166} y={168} s={0.94} k={A.hex} /></g><Cro x={168} y={168} s={0.94} k="#C9CDD4" d /><g opacity={n > 1 ? 1 : 0.28}><Arv x={168} y={184} s={1.04} k={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} /></g><g opacity={n > 0 ? 1 : 0.4}><rect x={-246} y={-116} width={160} height={92} rx={18} fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx x={-166} y={-50} s={62} cor={INK}>1ª</Tx></g></g>;
/** Serrote na árvore: `n` 0–2. */
export const Srr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Arv x={-170} y={190} s={1.05} k={n > 0 ? "#F4F4F2" : "#C9CDD4"} /><path d="M-330 192 H336" stroke="#C9CDD4" strokeWidth={18} /><g opacity={n > 1 ? 1 : 0.35} transform="rotate(-8 60 80)"><path d="M-70 60 L200 34 V112 L-70 84 Z" fill="#C9CDD4" /><path d="M-60 86 l18 18 l14 -16 l18 20 l14 -16 l18 20 l14 -16 l18 20 l14 -16 l18 20 l14 -14 l18 18 l14 -14 l18 18 l14 -12" fill="none" strokeWidth={9} /><path d="M200 20 H292 Q322 20 322 52 V96 Q322 126 292 126 H200 Z" fill={n > 1 ? DS.cor.alerta.hex : "#8E9096"} /><rect x={232} y={52} width={56} height={42} rx={12} fill={INK} strokeWidth={0} /></g><g opacity={n > 1 ? 1 : 0.35}><rect x={56} y={-178} width={280} height={104} rx={20} fill="#F4F4F2" /><Tx x={196} y={-108} s={56} cor={INK}>é só isso?</Tx></g></g>;
/** Autorização e plantio: `n` 0–2. */
export const Atz: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4}><rect x={-336} y={-190} width={310} height={376} rx={20} fill="#F4F4F2" /><rect x={-336} y={-190} width={310} height={92} rx={20} fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx x={-181} y={-126} s={48} cor={INK}>prefeitura</Tx><path d="M-296 -50 H-66 M-296 0 H-66 M-296 50 H-180" stroke="#C9CDD4" strokeWidth={14} /><circle cx={-112} cy={96} r={62} fill={n > 0 ? A.hex : "#C9CDD4"} /><path d="M-140 96 l20 22 l38 -48" fill="none" strokeWidth={18} /></g><g opacity={n > 1 ? 1 : 0.35}><Mda x={92} y={96} s={1.15} k={n > 1 ? A.hex : "#C9CDD4"} /><Mda x={262} y={96} s={1.15} k={n > 1 ? A.hex : "#C9CDD4"} /><rect x={30} y={112} width={294} height={78} rx={18} fill={n > 1 ? A.hex : "#C9CDD4"} /><Tx x={177} y={168} s={52} cor={INK}>e plantar</Tx></g></g>;
/** Quintal dele, corte da cidade: `n` 0–2. */
export const Dpd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.42}>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-326 + i * 58} 70 V-60 l22 -26 l22 26 V70 Z`} fill="#F4F4F2" strokeWidth={10} />)}<path d="M-336 -18 H-46 M-336 36 H-46" stroke={INK} strokeWidth={14} /><rect x={-310} y={98} width={238} height={88} rx={18} fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx x={-191} y={160} s={56} cor={INK}>dele</Tx></g><g opacity={n > 1 ? 1 : 0.4}><Prf x={184} y={72} s={0.98} k={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} /><rect x={42} y={98} width={284} height={88} rx={18} fill={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx x={184} y={158} s={50} cor={INK}>da cidade</Tx></g></g>;
/** Foto da árvore inteira e do tronco: `n` 0–2. */
export const Fts: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["inteira", "tronco"].map((a, i) => <g key={a} transform={`translate(${-174 + i * 348} 0)`} opacity={n > i ? 1 : 0.38}><rect x={-160} y={-196} width={320} height={392} rx={18} fill="#F4F4F2" /><rect x={-134} y={-170} width={268} height={256} rx={8} fill="#59606E" />{i ? <><path d="M-64 86 Q-44 -40 -60 -170 H60 Q44 -40 70 86 Z" fill="#8E9096" /><path d="M-24 60 Q-10 -40 -20 -140 M22 60 Q10 -20 20 -120" fill="none" strokeWidth={9} /></> : <Arv x={0} y={84} s={0.64} k={n > 0 ? A.hex : "#C9CDD4"} />}<Tx y={158} s={62} cor={INK}>{a}</Tx></g>)}</g>;
/** Balcão da prefeitura com duas perguntas: `n` 0–2. */
export const Blc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Prf x={-206} y={150} s={0.86} k={A.hex} />{["pode sair?", "quanto demora?"].map((a, i) => <g key={a} transform={`translate(${136} ${-86 + i * 166})`} opacity={n > i ? 1 : 0.35}><rect x={-206} y={-62} width={412} height={124} rx={22} fill={n > i ? (i ? "#F4F4F2" : A.hex) : "#C9CDD4"} /><Tx y={18} s={i ? 47 : 62} cor={INK}>{a}</Tx></g>)}</g>;
/** Mudas para plantar depois: `n` 0–3. */
export const Mud: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-336 110 H336 V186 H-336 Z" fill="#59606E" />{[0, 1, 2].map((i) => <g key={i} opacity={n > i ? 1 : 0.3}><Mda x={-220 + i * 220} y={110} s={1.75} k={n > i ? A.hex : "#C9CDD4"} /></g>)}</g>;
/** Desenho do lote com a vaga do outro lado: `n` 0–1. */
export const Dsn: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-336} y={-196} width={672} height={392} rx={18} fill="#F4F4F2" /><rect x={-130} y={-150} width={260} height={190} fill="#C9CDD4" /><Tx y={-34} s={66} cor={INK}>casa</Tx><circle cx={228} cy={64} r={76} fill="#8E9096" /><circle cx={228} cy={64} r={18} fill={INK} strokeWidth={0} /><rect x={-304} y={-30} width={136} height={196} rx={14} fill={n > 0 ? A.hex : "#C9CDD4"} strokeDasharray={n > 0 ? undefined : "20 16"} /><Tx x={-236} y={86} s={48} cor={INK}>vaga</Tx><path d="M150 164 H-120 m30 -26 l-30 26 l30 26" fill="none" stroke={n > 0 ? A.hex : "#8E9096"} strokeWidth={20} /></g>;
/** Árvore torta, técnico sim, motosserra não: `n` 0–2. */
export const Cai: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-336 190 H336" stroke="#C9CDD4" strokeWidth={18} /><Arv x={-230} y={186} s={0.98} r={13} k={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} /><g opacity={n > 0 ? 1 : 0.35}><rect x={56} y={-176} width={280} height={108} rx={20} fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx x={196} y={-102} s={62} cor={INK}>técnico</Tx></g><g opacity={n > 1 ? 1 : 0.35}><rect x={150} y={-14} width={170} height={118} rx={20} fill={n > 1 ? DS.cor.alerta.hex : "#8E9096"} /><path d="M196 -14 Q196 -54 240 -54 Q284 -54 284 -14" fill="none" strokeWidth={18} /><path d="M150 22 H22 Q2 22 2 46 Q2 70 22 70 H150 Z" fill="#C9CDD4" />{n > 1 ? <><path d="M20 120 L316 -40" strokeWidth={32} /><path d="M20 120 L316 -40" stroke="#F4F4F2" strokeWidth={13} /></> : null}</g></g>;
/** Anúncio sem o segundo carro: `n` 0–1. */
export const Anp: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-196} width={600} height={392} rx={24} fill="#F4F4F2" /><rect x={-264} y={-160} width={528} height={172} rx={14} fill="#8E9096" /><path d="M-190 12 V-70 L-110 -116 L-30 -70 V12" fill="#C9CDD4" /><Arv x={140} y={12} s={0.44} k="#F4F4F2" /><rect x={-264} y={44} width={528} height={112} rx={18} fill={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx y={121} s={64} cor={INK}>cabem 2 carros</Tx>{n > 0 ? <><path d="M-286 166 L286 34" strokeWidth={32} /><path d="M-286 166 L286 34" stroke="#F4F4F2" strokeWidth={13} /></> : null}</g>;
/** Carro e árvore no mesmo quintal: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-336 190 H336" stroke="#C9CDD4" strokeWidth={18} /><g opacity={n > 0 ? 1 : 0.45}><Cro x={-172} y={186} s={1.06} k={n > 0 ? A.hex : "#C9CDD4"} /></g><g opacity={n > 1 ? 1 : 0.45}><Arv x={182} y={186} s={1.04} k={n > 1 ? A.hex : "#C9CDD4"} /></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_quintal - 1.5;
  const t3 = c.p_autorizacao - 2.3;
  const t4 = c.v_quintal - 0.45;
  const t5 = c.a_proposta - 3.3;
  const t6 = c.a_tronco - 1.8;
  const t7 = c.a_prefeitura - 0.55;
  const t8 = c.a_plantar - 1.4;
  const t9 = c.a_lado - 1.5;
  const t10 = c.a_cair - 0.75;
  const t11 = c.a_anuncio - 0.45;
  const t12 = c.d_vaga - 1.3;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 arvore", a: 0, b: t2, clima: "conflito", vin: 0.74, push: 0.015, hits: [c.h_vagas, c.h_arvore], punch: [{ at: c.h_vagas, s: 1.0 }, { at: c.h_arvore, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Vgs n={(t > 1.0 ? 1 : 0) + (t > c.h_arvore - 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="DUAS VAGAS?" cor="red" size={82} />,
    },
    {
      id: "2 cortar", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_quintal, c.t_cortar], punch: [{ at: c.t_quintal, s: 1.0 }, { at: c.t_cortar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Srr n={(t > c.t_quintal - 0.3 ? 1 : 0) + (t > c.t_cortar - 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="NO QUINTAL DELE" size={76} />,
    },
    {
      id: "3 licenca", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_autorizacao, c.p_plantio], punch: [{ at: c.p_autorizacao, s: 1.0 }, { at: c.p_plantio, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Atz n={(t > c.p_autorizacao - 0.4 ? 1 : 0) + (t > c.p_plantio - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="NÃO É TÃO SIMPLES" cor="red" size={70} />,
    },
    {
      id: "4 cidade", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.v_quintal, c.v_corte], punch: [{ at: c.v_quintal, s: 1.0 }, { at: c.v_corte, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dpd n={(t > c.v_quintal - 0.3 ? 1 : 0) + (t > c.v_corte + 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t4, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="QUEM DECIDE?" size={86} />,
    },
    {
      id: "5 antes", a: t5, b: t6, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_proposta], punch: [{ at: c.a_proposta, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t5 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Depende de</Tx><Tx y={80} s={92}>tirar a árvore?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="ANTES DA PROPOSTA" cor="green" size={70} />,
    },
    {
      id: "6 fotos", a: t6, b: t7, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_tronco], punch: [{ at: c.a_tronco, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fts n={1 + (t > c.a_tronco - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="DUAS FOTOS" size={86} />,
    },
    {
      id: "7 prefeitura", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_prefeitura], punch: [{ at: c.a_prefeitura, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Blc n={(t > c.a_prefeitura + 0.3 ? 1 : 0) + (t > c.a_prefeitura + 1.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="PERGUNTE LÁ" cor="green" size={82} />,
    },
    {
      id: "8 mudas", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_plantar], punch: [{ at: c.a_plantar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mud n={1 + Math.floor(2.9 * prog(t, c.a_plantar - 0.8, 1.2, ease.linear))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="E DEPOIS?" size={86} />,
    },
    {
      id: "9 desenho", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_lado], punch: [{ at: c.a_lado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dsn n={t > c.a_lado - 0.5 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="OUTRO CAMINHO" cor="green" size={80} />,
    },
    {
      id: "10 cair", a: t10, b: t11, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_cair, c.a_motosserra], punch: [{ at: c.a_cair, s: 1.0 }, { at: c.a_motosserra, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cai n={(t > c.a_cair - 0.3 ? 1 : 0) + (t > c.a_motosserra - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="PARECE QUE VAI CAIR?" cor="red" size={62} />,
    },
    {
      id: "11 anuncio", a: t11, b: t12, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_anuncio], punch: [{ at: c.a_anuncio, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Anp n={t > c.a_anuncio + 1.6 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="NO ANÚNCIO" size={86} />,
    },
    {
      id: "12 juntos", a: t12, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_vaga, c.d_arvore], punch: [{ at: c.d_vaga, s: 1.0 }, { at: c.d_arvore, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_vaga - 0.3 ? 1 : 0) + (t > c.d_arvore - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="CONTE COM ELA" cor="green" size={82} />,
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
