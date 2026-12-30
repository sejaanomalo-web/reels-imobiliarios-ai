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
 * ATIVO-D0321-10 — "Ele foi e deixou tudo" (grade 21/03/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Chave de volta e sala cheia → joga na rua → visita marcada → etiqueta é dele → cobrança → jogar × provar → filmar → lista → mensagem com prazo → carta → canto seco → não venda, não dê, não use → prazo e advogado → linha no contrato → chave e sofá.
 * História de exemplo, documentos ilustrativos. Fontes na Parte A do roteiro.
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
/** Sofá de frente (~300 × 150, base em 0). */
const Sof: React.FC<{ x: number; y: number; s?: number; k?: string }> = ({ x, y, s = 1, k = "#8E9096" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-124 -70 V-128 Q-124 -156 -96 -156 H96 Q124 -156 124 -128 V-70 Z" fill={k} /><rect x={-116} y={-84} width={232} height={48} rx={12} fill="#F4F4F2" /><path d="M-158 -96 Q-158 -112 -138 -112 Q-116 -112 -116 -94 V-36 H116 V-94 Q116 -112 138 -112 Q158 -112 158 -96 V-18 H-158 Z" fill={k} /><path d="M-128 -14 V0 M128 -14 V0" strokeWidth={18} /></g>;
/** Bicicleta de lado (~260 × 160, chão em 0). */
const Bik: React.FC<{ x: number; y: number; s?: number; k?: string }> = ({ x, y, s = 1, k = "#F4F4F2" }) => <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={k} strokeWidth={13}><circle cx={-78} cy={-46} r={44} /><circle cx={78} cy={-46} r={44} /><path d="M-78 -46 L-34 -118 H48 L0 -46 H-78 M-34 -118 L0 -46 M78 -46 L44 -138 H70 M-52 -128 H-18" /></g>;
/** Caixa de papelão (base em 0). */
const Cxp: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-60} y={-92} width={120} height={92} rx={6} fill="#C9CDD4" /><path d="M-60 -60 H60" strokeWidth={8} /><rect x={-14} y={-92} width={28} height={44} fill="#8E9096" strokeWidth={7} /></g>;
/** Chave (~230 de largura, argola à esquerda). */
const Chv: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-34 -13 H128 V44 H98 V15 H76 V36 H50 V15 H-34 Z" fill={k} /><circle cx={-74} r={52} fill={k} /><circle cx={-74} r={19} fill={INK} strokeWidth={0} /></g>;
/** Etiqueta com barbante. */
const Etq: React.FC<{ x: number; y: number; s?: number; k: string; a: string }> = ({ x, y, s = 1, k, a }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-150 -56 H92 L146 0 L92 56 H-150 Z" fill={k} /><circle cx={98} r={11} fill={INK} strokeWidth={0} /><Tx x={-34} y={22} s={64} cor={INK}>{a}</Tx></g>;
/** Sala com o que ficou: `n` 0–3 (chave, sofá, bicicleta e caixas). */
export const Sla: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-345 186 H345" stroke="#8E9096" strokeWidth={14} /><Chv x={0} y={-132} s={n > 0 ? 1.05 : 0.9} k={n > 0 ? A.hex : "#C9CDD4"} /><g opacity={n > 1 ? 1 : 0.18}><Sof x={-186} y={180} s={1.0} /></g><g opacity={n > 2 ? 1 : 0.18}><Bik x={84} y={180} s={0.86} /></g><g opacity={n > 2 ? 1 : 0.18}><Cxp x={226} y={180} s={0.84} /><Cxp x={302} y={180} s={0.7} /><Cxp x={250} y={104} s={0.76} /></g></g>;
/** Casa com visita marcada: `p` 0–1. */
export const Vis2: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-330} y={-180} width={660} height={366} rx={26} fill="#F4F4F2" /><path d="M-330 -154 Q-330 -180 -304 -180 H304 Q330 -180 330 -154 V-88 H-330 Z" fill="#8E9096" /><Tx y={-112} s={60} cor={INK}>agenda</Tx><g opacity={0.35 + 0.65 * p}><rect x={-284} y={-52} width={568} height={96} rx={18} fill={p > 0.5 ? A.hex : "#C9CDD4"} strokeWidth={10} /><Tx y={16} s={58} cor={INK}>visita às 3 horas</Tx></g><rect x={-284} y={66} width={568} height={86} rx={18} fill="#C9CDD4" strokeWidth={10} /><Tx y={128} s={50} cor="#59606E">visita às 5 horas</Tx></g>;
/** Sofá com a etiqueta do dono: `p` 0–1. */
export const Dar: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-345 186 H345" stroke="#8E9096" strokeWidth={14} /><Sof x={-60} y={180} s={1.55} /><g transform={`translate(${196 + (1 - p) * 60} -108) rotate(-8)`} opacity={0.15 + 0.85 * p}><Etq x={0} y={0} s={1.0} k={A.hex} a="é dele" /></g></g>;
/** Lugar vazio do sofá e a conta que chega: `p` 0–1. */
export const Cob: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-345 186 H20" stroke="#8E9096" strokeWidth={14} /><path d="M-310 30 V-40 Q-310 -70 -280 -70 H-70 Q-40 -70 -40 -40 V30 H-20 V160 H-330 V30 Z" fill="none" stroke="#C9CDD4" strokeWidth={12} strokeDasharray="26 20" /><Tx x={-175} y={66} s={110} cor="#C9CDD4">?</Tx><g transform={`translate(190 0) rotate(${5 * p})`} opacity={0.3 + 0.7 * p}><rect x={-142} y={-196} width={284} height={384} rx={20} fill="#F4F4F2" /><rect x={-142} y={-196} width={284} height={92} rx={20} fill={p > 0.5 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx y={-132} s={46} cor={INK}>cobrança</Tx><path d="M-96 -56 H96 M-96 -10 H96 M-96 36 H20" stroke="#C9CDD4" strokeWidth={16} /><Tx y={140} s={92} cor={INK}>$</Tx></g></g>;
/** Pergunta trocada: `n` 0–2. */
export const Prg: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 1 ? 0.55 : 1}><rect x={-330} y={-190} width={660} height={132} rx={30} fill="#F4F4F2" /><Tx y={-102} s={66} cor={INK}>posso jogar fora?</Tx>{n > 0 ? <path d="M-300 -78 L300 -172" stroke={DS.cor.alerta.hex} strokeWidth={26} /> : null}</g><g opacity={n > 1 ? 1 : 0.35}><rect x={-330} y={-26} width={660} height={208} rx={30} fill={n > 1 ? A.hex : "#C9CDD4"} /><Tx y={58} s={70} cor={INK}>como eu provo</Tx><Tx y={142} s={70} cor={INK}>que avisei?</Tx></g></g>;
/** Celular filmando a sala: `p` 0–1 percorre; `t` pisca. */
export const Flm: React.FC<{ p: number; t: number }> = ({ p, t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-345 186 H345" stroke="#8E9096" strokeWidth={14} /><g opacity={0.6}><Sof x={-196} y={180} s={0.94} /><Bik x={70} y={180} s={0.8} /><Cxp x={262} y={180} s={0.95} /></g><g transform={`translate(${-170 + 330 * p} 12)`}><rect x={-160} y={-122} width={320} height={236} rx={30} fill="none" stroke={INK} strokeWidth={40} /><rect x={-160} y={-122} width={320} height={236} rx={30} fill="none" stroke="#F4F4F2" strokeWidth={18} /><circle cx={-112} cy={-78} r={17} fill={DS.cor.alerta.hex} strokeWidth={7} opacity={Math.sin(t * 7) > -0.2 ? 1 : 0.25} /></g></g>;
/** Lista do que ficou: `n` 0–3. */
export const Lst: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-280} y={-200} width={560} height={390} rx={24} fill="#F4F4F2" /><Tx y={-126} s={60} cor={INK}>o que ficou</Tx>{["1 sofá", "1 bicicleta", "6 caixas"].map((a, i) => { const on = n > i; return <g key={a} transform={`translate(0 ${-52 + i * 90})`} opacity={on ? 1 : 0.3}><rect x={-228} y={-28} width={52} height={52} rx={12} fill={on ? A.hex : "#C9CDD4"} strokeWidth={9} /><path d="M-214 -2 l11 11 l21 -24" fill="none" strokeWidth={11} /><Tx x={46} y={18} s={56} cor={INK}>{a}</Tx></g>; })}</g>;
/** Mensagem com prazo: `n` 0–2. */
export const Msg: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-200} width={690} height={392} rx={34} fill={INK} stroke="#F4F4F2" strokeWidth={14} /><g><path d="M-250 -160 H270 Q296 -160 296 -134 V-52 Q296 -26 270 -26 H-250 Q-276 -26 -276 -52 V-134 Q-276 -160 -250 -160 Z" fill="#F4F4F2" /><Tx x={10} y={-72} s={54} cor={INK}>ficaram estas coisas</Tx></g><g opacity={n > 0 ? 1 : 0.25}><path d="M-250 4 H270 Q296 4 296 30 V126 Q296 152 270 152 H-250 Q-276 152 -276 126 V30 Q-276 4 -250 4 Z" fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx x={10} y={98} s={60} cor={INK}>busque até 31/03</Tx></g></g>;
/** Carta registrada com selo: `p` 0–1. */
export const Crr: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-310} y={-180} width={620} height={360} rx={18} fill="#F4F4F2" /><path d="M-310 -166 L0 40 L310 -166" fill="none" strokeWidth={14} /><path d="M-260 110 H-30 M-260 146 H-90" stroke="#C9CDD4" strokeWidth={17} /><g transform={`translate(168 96) rotate(-10) scale(${1.5 - 0.5 * p})`} opacity={p}><rect x={-140} y={-46} width={280} height={88} rx={16} fill={A.hex} /><Tx y={18} s={50} cor={INK}>registrada</Tx></g></g>;
/** Tudo empilhado num canto seco: `p` 0–1 junta. */
export const Cnt: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-345 190 H200 V-200" fill="none" stroke="#C9CDD4" strokeWidth={18} /><Sof x={-160 + 90 * p} y={180} s={1.05} /><Cxp x={-20 + 146 * p} y={180} s={0.9} /><Cxp x={-300 + 426 * p} y={180 - 84 * p} s={0.9} /><g transform={`translate(${-250 + 166 * p} ${180 - 164 * p})`}><Cxp x={0} y={0} s={0.8} /></g><g opacity={p}><path d="M262 -120 l24 26 l42 -52" fill="none" stroke={A.hex} strokeWidth={24} /></g></g>;
/** Três proibições: `n` 0–3. */
export const Nao: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["vender", "dar", "usar"].map((a, i) => { const on = n > i; return <g key={a} transform={`translate(${-230 + i * 230} 0)`} opacity={on ? 1 : 0.42}><rect x={-106} y={-190} width={212} height={375} rx={24} fill="#F4F4F2" />{i === 0 ? <g transform="translate(0 -46)"><circle r={62} fill="#C9CDD4" /><Tx y={28} s={80} cor={INK}>$</Tx></g> : i === 1 ? <g transform="translate(0 -40)"><rect x={-60} y={-30} width={120} height={82} fill="#C9CDD4" /><path d="M-72 -30 H72 V-62 H-72 Z M0 -62 V52 M0 -62 C-60 -110 -70 -56 0 -62 C60 -110 70 -56 0 -62" fill="#8E9096" strokeWidth={9} /></g> : <g transform="translate(0 20) scale(0.74)"><Bik x={0} y={0} k={INK} /></g>}{on ? <path d="M-80 48 L80 -130" stroke={DS.cor.alerta.hex} strokeWidth={26} /> : null}<Tx y={146} s={48} cor={INK}>{a}</Tx></g>; })}</g>;
/** Prazo vencido e advogado: `n` 0–2. */
export const Adv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-184 0)"><rect x={-146} y={-170} width={292} height={352} rx={24} fill="#F4F4F2" /><path d="M-146 -146 Q-146 -170 -122 -170 H122 Q146 -170 146 -146 V-82 H-146 Z" fill={n > 0 ? DS.cor.alerta.hex : "#8E9096"} /><Tx y={-106} s={46} cor={INK}>março</Tx><Tx y={88} s={160} cor={INK}>31</Tx><Tx y={156} s={44} cor="#59606E">e nada</Tx></g><path d="M-14 0 H24 m-20 -20 l20 20 l-20 20" fill="none" stroke="#F4F4F2" strokeWidth={18} /><g transform="translate(196 0)" opacity={n > 1 ? 1 : 0.35}><rect x={-146} y={-120} width={292} height={250} rx={24} fill={n > 1 ? A.hex : "#C9CDD4"} /><path d="M-52 -120 V-164 H52 V-120" fill="none" strokeWidth={18} /><rect x={-24} y={-24} width={48} height={34} rx={8} fill="#F4F4F2" strokeWidth={9} /><Tx y={84} s={48} cor={INK}>advogado</Tx></g></g>;
/** Linha nova no contrato: `p` 0–1. */
export const Lin: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-310} y={-200} width={620} height={390} rx={24} fill="#F4F4F2" /><Tx y={-124} s={58} cor={INK}>contrato novo</Tx><path d="M-250 -74 H250 M-250 -34 H160" stroke="#C9CDD4" strokeWidth={17} /><rect x={-262} y={6} width={524 * Math.max(0.06, p)} height={150} rx={18} fill={A.hex} strokeWidth={10} /><g opacity={p}><Tx y={68} s={48} cor={INK}>o que ficar tem</Tx><Tx y={126} s={48} cor={INK}>prazo para sair</Tx></g></g>;
/** Chave que voltou × sofá que é dele: `n` 0–2. */
export const Fim2: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 1 ? 0.55 : 1}><rect x={-338} y={-170} width={310} height={340} rx={26} fill="#59606E" /><Chv x={-196} y={-26} s={1.05} k={n > 0 ? A.hex : "#C9CDD4"} /><Tx x={-183} y={122} s={56} cor="#F4F4F2">voltou</Tx></g><g opacity={n > 1 ? 1 : 0.4}><rect x={28} y={-170} width={310} height={340} rx={26} fill="#59606E" /><Sof x={183} y={46} s={0.86} k={n > 1 ? A.hex : "#8E9096"} /><Tx x={183} y={122} s={56} cor="#F4F4F2">é dele</Tx></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_rua - 1.0;
  const t3 = c.t_visitar - 0.85;
  const t4 = c.p_dar - 1.6;
  const t5 = c.p_sumir - 0.75;
  const t6 = c.v_jogar - 1.2;
  const t7 = c.a_filme - 0.45;
  const t8 = c.a_lista - 0.55;
  const t9 = c.a_escrito - 1.3;
  const t10 = c.a_registrada - 2.0;
  const t11 = c.a_canto - 1.3;
  const t12 = c.a_bicicleta - 2.3;
  const t13 = c.a_advogado - 3.6;
  const t14 = c.a_linha - 1.9;
  const t15 = c.d_voltou - 0.55;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 sala", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_chave, c.h_sofa, c.h_caixas], punch: [{ at: c.h_chave, s: 1.0 }, { at: c.h_sofa, s: 1.0 }, { at: c.h_caixas, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sla n={(t > c.h_chave - 0.35 ? 1 : 0) + (t > c.h_sofa - 0.35 ? 1 : 0) + (t > c.h_caixas - 0.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="DEVOLVEU A CHAVE" size={64} />,
    },
    {
      id: "2 rua", a: t2, b: t3, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_rua], punch: [{ at: c.t_rua, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t2 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={104}>Joga tudo</Tx><Tx y={80} s={104}>na rua!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="O DONO TEM PRESSA" cor="red" size={62} />,
    },
    {
      id: "3 visita", a: t3, b: t4, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_visitar], punch: [{ at: c.t_visitar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Vis2 p={prog(t, c.t_visitar - 0.35, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="JÁ TEM VISITA" size={74} />,
    },
    {
      id: "4 dele", a: t4, b: t5, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.p_dar], punch: [{ at: c.p_dar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dar p={prog(t, c.p_dar - 0.15, 0.35, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t4, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="CALMA" cor="green" size={96} />,
    },
    {
      id: "5 cobranca", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_sumir], punch: [{ at: c.p_sumir, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cob p={prog(t, c.p_sumir + 0.2, 0.35, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="E SE SUMIR?" cor="red" size={84} />,
      flash: c.p_sumir + 0.2,
    },
    {
      id: "6 prova", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_jogar, c.v_avisei], punch: [{ at: c.v_jogar, s: 1.0 }, { at: c.v_avisei, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prg n={(t > c.v_jogar + 0.35 ? 1 : 0) + (t > c.v_avisei - 0.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="TROQUE A PERGUNTA" cor="green" size={62} />,
    },
    {
      id: "7 filme", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_filme], punch: [{ at: c.a_filme, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Flm p={prog(t, c.a_filme - 0.1, 1.5, ease.inOut)} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="FILME TUDO" cor="green" size={84} />,
    },
    {
      id: "8 lista", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_lista], punch: [{ at: c.a_lista, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lst n={[0, 1, 2].filter((i) => t > c.a_lista - 0.1 + i * 0.3).length} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="FAÇA UMA LISTA" size={72} />,
    },
    {
      id: "9 mensagem", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_escrito], punch: [{ at: c.a_escrito, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Msg n={t > c.a_escrito + 2.0 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="AVISE COM PRAZO" cor="green" size={68} />,
    },
    {
      id: "10 carta", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_registrada], punch: [{ at: c.a_registrada, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Crr p={prog(t, c.a_registrada - 0.2, 0.22, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="NÃO RESPONDEU?" size={70} />,
    },
    {
      id: "11 canto", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_canto], punch: [{ at: c.a_canto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cnt p={prog(t, t11 + 0.2, 1.1, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="NUM CANTO SECO" cor="green" size={70} />,
    },
    {
      id: "12 nao", a: t12, b: t13, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_bicicleta], punch: [{ at: c.a_bicicleta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Nao n={(t > t12 + 0.2 ? 1 : 0) + (t > t12 + 0.85 ? 1 : 0) + (t > c.a_bicicleta - 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="ENQUANTO ISSO, NÃO" cor="red" size={60} />,
    },
    {
      id: "13 advogado", a: t13, b: t14, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_advogado], punch: [{ at: c.a_advogado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Adv n={(t > t13 + 0.45 ? 1 : 0) + (t > c.a_advogado - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="O PRAZO PASSOU" size={70} />,
    },
    {
      id: "14 linha", a: t14, b: t15, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_linha], punch: [{ at: c.a_linha, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lin p={prog(t, c.a_linha - 0.35, 0.6, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="NA PRÓXIMA VEZ" cor="green" size={70} />,
    },
    {
      id: "15 dele", a: t15, b: tFim, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.d_voltou, c.d_dele], punch: [{ at: c.d_voltou, s: 1.0 }, { at: c.d_dele, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fim2 n={(t > c.d_voltou - 0.3 ? 1 : 0) + (t > c.d_dele - 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="DUAS COISAS" size={80} />,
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
