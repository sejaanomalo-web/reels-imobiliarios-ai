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
 * ATIVO-D0323-10 — "Quitado só no boleto" (grade 23/03/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Casa quitada e folha do banco → churrasco da última parcela → comprador e banco que trava → pagar × tirar do papel → folha atualizada → alienação → baixa → termo em trinta dias → comprovante recusado → cartório → antes do anúncio → dias que pesam → boleto rasgado e folha.
 * Situação inventada, documentos ilustrativos. Fontes na Parte A do roteiro.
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
/** Casinha (~230 × 200, base em 0). */
const Lar: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-88 0 V-108 H88 V0 Z" fill={k} /><path d="M-116 -104 L0 -198 L116 -104 Z" fill="#59606E" /><rect x={-24} y={-66} width={48} height={66} fill={INK} strokeWidth={0} /></g>;
/** Banco de colunas (~220 × 180, base em 0). */
const Bnc: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-116 -124 L0 -184 L116 -124 Z" fill={k} /><rect x={-104} y={-124} width={208} height={24} fill={k} />{[-76, -26, 26, 76].map((q) => <rect key={q} x={q - 13} y={-100} width={26} height={76} fill="#F4F4F2" strokeWidth={9} />)}<rect x={-116} y={-24} width={232} height={24} fill={k} /></g>;
/** Folha da matrícula (w × h, centro em 0): linhas de texto. */
const Mtl: React.FC<{ x: number; y: number; w?: number; h?: number; ti?: string; sz?: number; children?: React.ReactNode }> = ({ x, y, w = 300, h = 380, ti = "matrícula", sz = 50, children }) => <g transform={`translate(${x} ${y})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill="#F4F4F2" /><Tx y={-h / 2 + 66} s={sz} cor={INK}>{ti}</Tx>{children}</g>;
/** Casa quitada e folha com o nome do banco: `n` 0–2. */
export const Qit: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={-195} y={184} s={1.45} k={n > 0 ? A.hex : "#C9CDD4"} /><g transform={`translate(-195 -146) rotate(-6) scale(${n > 0 ? 1 : 0.85})`} opacity={n > 0 ? 1 : 0.4}><rect x={-132} y={-46} width={264} height={92} rx={16} fill="#F4F4F2" /><Tx y={18} s={54} cor={INK}>quitada</Tx></g><g opacity={n > 1 ? 1 : 0.45}><Mtl x={186} y={0}><path d="M-110 -82 H110" stroke="#C9CDD4" strokeWidth={16} /><rect x={-128} y={-50} width={256} height={190} rx={16} fill={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx y={12} s={44} cor={INK}>dono:</Tx><Tx y={88} s={66} cor={INK}>banco</Tx></Mtl></g></g>;
/** Churrasqueira da última parcela: `n` 0–2; `t` balança a fumaça. */
export const Chu: React.FC<{ n: number; t: number }> = ({ n, t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-196 0)"><rect x={-134} y={-170} width={268} height={350} rx={18} fill={n > 0 ? "#F4F4F2" : "#C9CDD4"} /><Tx y={-100} s={44} cor={INK}>parcela</Tx><Tx y={-20} s={76} cor={INK}>última</Tx><g transform={`rotate(-9) scale(${n > 0 ? 1 : 0.8})`} opacity={n > 0 ? 1 : 0}><rect x={-112} y={48} width={224} height={92} rx={16} fill={A.hex} /><Tx y={114} s={58} cor={INK}>paga</Tx></g></g><g transform="translate(150 0)" opacity={n > 1 ? 1 : 0.35}><path d="M-140 20 H140 Q134 116 44 120 H-44 Q-134 116 -140 20 Z" fill={n > 1 ? DS.cor.alerta.hex : "#8E9096"} /><path d="M-64 120 L-104 190 M64 120 L104 190" stroke="#8E9096" strokeWidth={18} /><path d="M-150 12 H150" stroke="#F4F4F2" strokeWidth={18} />{[-84, 0, 84].map((q, i) => <g key={q} transform={`translate(${q} -8)`}><path d="M-34 -8 Q-34 -50 0 -50 Q34 -50 34 -8 Z" fill="#8E9096" /><path d={`M0 -72 q ${16 * Math.sin(t * 3 + i)} -28 0 -56 q ${-16 * Math.sin(t * 3 + i)} -26 0 -50`} fill="none" stroke="#C9CDD4" strokeWidth={13} opacity={n > 1 ? 0.9 : 0} /></g>)}</g></g>;
/** Banco do comprador lê e para: `n` 0–2. */
export const Trv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Bnc x={-205} y={92} s={1.12} k={n > 0 ? A.hex : "#8E9096"} /><Tx x={-205} y={164} s={38} cor="#F4F4F2">banco do</Tx><Tx x={-205} y={206} s={38} cor="#F4F4F2">comprador</Tx><path d="M-64 0 H-14 m-20 -20 l20 20 l-20 20" fill="none" stroke="#F4F4F2" strokeWidth={17} opacity={n > 0 ? 1 : 0.3} /><g opacity={n > 0 ? 1 : 0.4}><Mtl x={186} y={0}><rect x={-128} y={-88} width={256} height={96} rx={14} fill="#C9CDD4" /><Tx y={-24} s={37} cor={INK}>outro banco</Tx><path d="M-110 50 H110 M-110 96 H40" stroke="#C9CDD4" strokeWidth={16} /></Mtl></g>{n > 1 ? <g transform="translate(186 84) rotate(-8)"><rect x={-150} y={-54} width={300} height={104} rx={18} fill={DS.cor.alerta.hex} /><Tx y={24} s={72} cor={INK}>parou</Tx></g> : null}</g>;
/** Pagar × tirar do papel: `n` 0–2. */
export const Dua: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 1 ? 0.55 : 1}><rect x={-338} y={-176} width={310} height={356} rx={26} fill="#59606E" /><circle cx={-183} cy={-40} r={84} fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx x={-183} y={0} s={112} cor={INK}>$</Tx><Tx x={-183} y={132} s={54} cor="#F4F4F2">pagar</Tx></g><g opacity={n > 1 ? 1 : 0.4}><rect x={28} y={-176} width={310} height={356} rx={26} fill="#59606E" /><rect x={106} y={-140} width={154} height={196} rx={12} fill="#F4F4F2" /><path d="M134 -96 H232 M134 -58 H232" stroke="#C9CDD4" strokeWidth={14} /><g transform="translate(183 6)"><path d="M-54 0 H54" stroke={DS.cor.alerta.hex} strokeWidth={26} /></g><Tx x={183} y={132} s={46} cor="#F4F4F2">tirar o nome</Tx></g></g>;
/** Lupa na folha: palavra acesa. `b` 0 alienação, 1 baixa; `n` 0–1. */
export const Lup: React.FC<{ b: number; n: number }> = ({ b, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-330} y={-200} width={660} height={392} rx={22} fill="#F4F4F2" /><path d="M-270 -142 H270 M-270 -100 H120" stroke="#C9CDD4" strokeWidth={17} />{["alienação", "baixa"].map((a, i) => { const on = i < b || (i === b && n > 0), k = i === 0 ? DS.cor.alerta.hex : A.hex; return <g key={a} transform={`translate(-60 ${-14 + i * 124})`} opacity={i > b ? 0.35 : 1}><rect x={-222} y={-50} width={444} height={104} rx={18} fill={on ? k : "#C9CDD4"} /><Tx y={22} s={66} cor={INK}>{a}</Tx></g>; })}<g transform={`translate(244 ${-20 + b * 124})`}><circle r={52} fill="none" strokeWidth={17} /><path d="M36 38 L78 84" strokeWidth={24} /></g></g>;
/** Termo de quitação: `n` 0–2; `p` 0–1 conta os dias. */
export const Tmo: React.FC<{ n: number; p: number }> = ({ n, p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-186 0)"><rect x={-150} y={-190} width={300} height={380} rx={18} fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx y={-104} s={58} cor={INK}>termo de</Tx><Tx y={-36} s={58} cor={INK}>quitação</Tx><path d="M-96 14 H96 M-96 56 H20" strokeWidth={13} opacity={0.45} /><path d="M-90 130 Q-60 78 -36 126 T20 122 T90 112" fill="none" strokeWidth={13} /></g><g transform="translate(180 0)" opacity={0.35 + (n > 1 ? 0.65 : 0)}><rect x={-150} y={-160} width={300} height={320} rx={24} fill="#F4F4F2" /><path d="M-150 -136 Q-150 -160 -126 -160 H126 Q150 -160 150 -136 V-84 H-150 Z" fill="#8E9096" /><Tx y={62} s={150} cor={INK}>{String(Math.round(30 * p))}</Tx><Tx y={126} s={48} cor="#59606E">dias</Tx></g></g>;
/** Comprovante que não serve: `p` 0–1. */
export const Cpv: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-170 -190 H170 V180 L128 150 L86 180 L42 150 L0 180 L-42 150 L-86 180 L-128 150 L-170 180 Z" fill="#F4F4F2" /><Tx y={-110} s={50} cor={INK}>comprovante</Tx><path d="M-116 -62 H116 M-116 -20 H60" stroke="#C9CDD4" strokeWidth={16} /><Tx y={76} s={80} cor={INK}>pago</Tx><g opacity={p}><path d={`M-250 140 L${-250 + 500 * p} ${140 - 280 * p}`} stroke={DS.cor.alerta.hex} strokeWidth={34} /></g></g>;
/** Três passos no cartório: `n` 0–3. */
export const Pss: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["leva o termo", "paga a taxa", "pede a baixa"].map((a, i) => { const on = n > i; return <g key={a} transform={`translate(0 ${-134 + i * 134})`} opacity={on ? 1 : 0.42}><rect x={-330} y={-58} width={660} height={116} rx={24} fill={on ? "#F4F4F2" : "#C9CDD4"} /><circle cx={-262} r={42} fill={on ? A.hex : "#8E9096"} strokeWidth={10} /><Tx x={-262} y={20} s={56} cor={INK}>{String(i + 1)}</Tx><Tx x={42} y={22} s={64} cor={INK}>{a}</Tx></g>; })}</g>;
/** Dias caindo em cima da proposta: `n` 0–4. */
export const Dcs: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-250} y={96} width={500} height={94} rx={18} fill={A.hex} /><Tx y={162} s={60} cor={INK}>proposta</Tx>{[0, 1, 2, 3].map((i) => n > i ? <g key={i} transform={`translate(${(i % 2 ? 14 : -12)} ${46 - i * 76})`}><rect x={-190} y={-36} width={380} height={68} rx={12} fill={DS.cor.alerta.hex} /><Tx y={16} s={46} cor={INK}>mais um dia</Tx></g> : null)}</g>;
/** Boleto rasgado × folha que falta avisar: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 1 ? 0.55 : 1}><g transform={`translate(${-190 - 16 * (n > 0 ? 1 : 0)} -10) rotate(${n > 0 ? -7 : 0})`}><path d="M-136 -90 H0 L-16 -40 L10 0 L-14 44 L0 90 H-136 Z" fill="#F4F4F2" /><path d="M-106 -52 V52 M-84 -52 V52 M-56 -52 V52 M-34 -52 V52" strokeWidth={11} /></g><g transform={`translate(${-166 + 20 * (n > 0 ? 1 : 0)} -10) rotate(${n > 0 ? 7 : 0})`}><path d="M2 -90 H128 V90 H2 L-12 44 L12 0 L-14 -40 Z" fill="#F4F4F2" /><path d="M40 -52 V52 M62 -52 V52 M92 -52 V52" strokeWidth={11} /></g><Tx x={-172} y={168} s={52} cor="#F4F4F2">acabou</Tx></g><g opacity={n > 1 ? 1 : 0.4}><g transform="translate(180 -40) scale(0.78)"><Mtl x={0} y={0}><path d="M-104 -70 H104 M-104 -24 H104" stroke="#C9CDD4" strokeWidth={16} /><rect x={-116} y={20} width={232} height={112} rx={16} fill={n > 1 ? A.hex : "#C9CDD4"} /><Tx y={98} s={62} cor={INK}>avisar</Tx></Mtl></g><Tx x={180} y={168} s={52} cor="#F4F4F2">falta</Tx></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_pago - 1.35;
  const t3 = c.p_comprador - 1.15;
  const t4 = c.v_divida - 0.65;
  const t5 = c.a_matricula - 2.6;
  const t6 = c.a_alienacao - 1.0;
  const t7 = c.a_baixa - 0.95;
  const t8 = c.a_termo - 2.2;
  const t9 = c.a_termo - 0.35;
  const t10 = c.a_comprovante - 0.6;
  const t11 = c.a_cartorio - 1.85;
  const t12 = c.a_anuncio - 1.0;
  const t13 = c.a_pesa - 1.5;
  const t14 = c.d_boleto - 0.35;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 quitada", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_quitou, c.h_banco], punch: [{ at: c.h_quitou, s: 1.0 }, { at: c.h_banco, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Qit n={(t > c.h_quitou - 0.3 ? 1 : 0) + (t > c.h_banco - 1.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="ELE JÁ PAGOU TUDO" size={62} />,
    },
    {
      id: "2 churrasco", a: t2, b: t3, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.t_pago, c.t_churrasco], punch: [{ at: c.t_pago, s: 1.0 }, { at: c.t_churrasco, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Chu n={(t > c.t_pago - 0.3 ? 1 : 0) + (t > c.t_churrasco - 0.4 ? 1 : 0)} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="TEVE ATÉ FESTA" cor="green" size={70} />,
    },
    {
      id: "3 trava", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_comprador, c.p_trava], punch: [{ at: c.p_comprador, s: 1.0 }, { at: c.p_trava, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Trv n={(t > c.p_comprador + 0.6 ? 1 : 0) + (t > c.p_trava - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="AÍ VEM O COMPRADOR" cor="red" size={60} />,
    },
    {
      id: "4 duas", a: t4, b: t5, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_divida, c.v_papel], punch: [{ at: c.v_divida, s: 1.0 }, { at: c.v_papel, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dua n={(t > c.v_divida - 0.3 ? 1 : 0) + (t > c.v_papel - 1.0 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t4, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="SÃO DUAS COISAS" size={68} />,
    },
    {
      id: "5 peca", a: t5, b: t6, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_matricula], punch: [{ at: c.a_matricula, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t5 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={88}>Me manda a</Tx><Tx y={80} s={88}>matrícula nova?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="PEÇA NA HORA" cor="green" size={80} />,
    },
    {
      id: "6 alienacao", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_alienacao], punch: [{ at: c.a_alienacao, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lup b={0} n={t > c.a_alienacao - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="PROCURE 2 PALAVRAS" size={60} />,
    },
    {
      id: "7 baixa", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_baixa], punch: [{ at: c.a_baixa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lup b={1} n={t > c.a_baixa - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="PROCURE 2 PALAVRAS" size={60} />,
    },
    {
      id: "8 so uma", a: t8, b: t9, clima: "tensao", vin: 0.8, push: 0.015, hits: [t8 + 0.8], punch: [{ at: t8 + 0.8, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t8 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={100}>Só tem</Tx><Tx y={80} s={100}>a primeira?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="FALTA UM PAPEL" cor="red" size={74} />,
    },
    {
      id: "9 termo", a: t9, b: t10, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_termo, c.a_trinta], punch: [{ at: c.a_termo, s: 1.0 }, { at: c.a_trinta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tmo n={(t > c.a_termo - 0.3 ? 1 : 0) + (t > c.a_trinta - 0.9 ? 1 : 0)} p={prog(t, c.a_trinta - 0.8, 0.7, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="QUEM ENTREGA É O BANCO" cor="green" size={52} />,
    },
    {
      id: "10 comprovante", a: t10, b: t11, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_comprovante], punch: [{ at: c.a_comprovante, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cpv p={prog(t, c.a_comprovante + 1.2, 0.35, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="ESTE NÃO SERVE" cor="red" size={74} />,
    },
    {
      id: "11 cartorio", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_cartorio], punch: [{ at: c.a_cartorio, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pss n={(t > c.a_cartorio - 0.4 ? 1 : 0) + (t > c.a_cartorio + 0.9 ? 1 : 0) + (t > c.a_cartorio + 1.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="O DONO VAI E" cor="green" size={84} />,
    },
    {
      id: "12 antes", a: t12, b: t13, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_anuncio], punch: [{ at: c.a_anuncio, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t12 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={74}>Primeiro a baixa.</Tx><Tx y={80} s={74}>Depois o anúncio.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="NESTA ORDEM" cor="green" size={84} />,
    },
    {
      id: "13 pesa", a: t13, b: t14, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_pesa], punch: [{ at: c.a_pesa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dcs n={[0, 1, 2, 3].filter((i) => t > t13 + 0.3 + i * 0.32).length} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="COM PROPOSTA NA MESA" cor="red" size={54} />,
    },
    {
      id: "14 avisar", a: t14, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_boleto, c.d_matricula], punch: [{ at: c.d_boleto, s: 1.0 }, { at: c.d_matricula, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_boleto - 0.1 ? 1 : 0) + (t > c.d_matricula - 1.1 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="AINDA FALTA UM PASSO" cor="green" size={56} />,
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
