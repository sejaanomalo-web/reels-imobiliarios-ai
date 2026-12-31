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
 * ATIVO-D0329-10 — "A casa que ele não pode vender" (grade 29/03/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Casa com cadeado → pai doa e pede uma palavra → comprador parado e trava que continua → nome numa folha, trava na outra → de onde veio? → última linha → prazo → acordo com quem doou → juiz e dois caminhos → tempo e advogado → sinal riscado → primeira e última linha.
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
/** Casa (base em 0, ~260 × 260): `k` parede. */
const Lar: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-104} y={-140} width={208} height={140} fill={k} /><path d="M-136 -134 L0 -244 L136 -134 Z" fill="#59606E" /><rect x={-24} y={-84} width={56} height={84} fill="#8E9096" strokeWidth={10} /><rect x={-82} y={-104} width={42} height={42} fill="#C9CDD4" strokeWidth={9} /></g>;
/** Cadeado (centro em 0, ~150 × 200): `k` corpo. */
const Cdo: React.FC<{ x: number; y: number; s?: number; k: string; a?: number }> = ({ x, y, s = 1, k, a = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path transform={`rotate(${-26 * a} 44 -20)`} d="M-44 -20 V-62 A44 44 0 0 1 44 -62 V-20" fill="none" stroke={INK} strokeWidth={40} /><path transform={`rotate(${-26 * a} 44 -20)`} d="M-44 -20 V-62 A44 44 0 0 1 44 -62 V-20" fill="none" stroke="#C9CDD4" strokeWidth={18} /><rect x={-76} y={-22} width={152} height={118} rx={18} fill={k} /><path d="M0 22 V54" strokeWidth={18} /></g>;
/** Busto do pai, cabelo grisalho (base em 0, ~150 × 200): `k` roupa. */
const Pai: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-86 0 Q-86 -84 0 -84 Q86 -84 86 0 Z" fill={k} /><circle cy={-134} r={54} fill={DS.apoio.pele[0]} /><path d="M-56 -138 Q-60 -196 0 -196 Q60 -196 56 -138 Q36 -168 0 -168 Q-36 -168 -56 -138 Z" fill="#C9CDD4" strokeWidth={10} /><path d="M-20 -132 v4 M20 -132 v4" strokeWidth={13} /><path d="M-16 -106 Q0 -96 16 -106" fill="none" strokeWidth={9} /></g>;
/** Casa no nome dele e o cadeado em cima: `n` 0–2. */
export const Trv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={-140} y={190} s={1.36} k={n > 0 ? "#F4F4F2" : "#C9CDD4"} /><g opacity={n > 0 ? 1 : 0.35}><rect x={74} y={-190} width={262} height={104} rx={20} fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx x={205} y={-118} s={62} cor={INK}>é dele</Tx></g><g opacity={n > 1 ? 1 : 0.28}><Cdo x={206} y={84} s={1.12} k={n > 1 ? DS.cor.alerta.hex : "#8E9096"} /></g></g>;
/** Pai doa e pede a palavra: `n` 0–2. */
export const Doa: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pai x={-240} y={190} s={1.02} k={n > 0 ? A.hex : "#8E9096"} /><Lar x={-240} y={-30} s={0.62} k={n > 0 ? "#F4F4F2" : "#C9CDD4"} /><rect x={-104} y={-196} width={440} height={386} rx={20} fill="#F4F4F2" /><path d="M-60 -134 H290 M-60 -82 H290 M-60 -30 H190" stroke="#C9CDD4" strokeWidth={15} /><g opacity={n > 1 ? 1 : 0.35}><rect x={-76} y={24} width={384} height={118} rx={18} fill={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx x={116} y={101} s={62} cor={INK}>inalienável</Tx></g></g>;
/** Comprador que não resolve e a trava que continua: `n` 0–2. */
export const Nao: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4}><rect x={-336} y={-196} width={316} height={386} rx={20} fill="#59606E" />{[0, 1, 2].map((i) => <g key={i} transform={`translate(${-178} ${-118 + i * 54})`}><rect x={-116} y={-42} width={232} height={84} rx={12} fill="#F4F4F2" /><circle r={22} fill="#C9CDD4" strokeWidth={9} /></g>)}<Tx x={-178} y={146} s={54} cor="#F4F4F2">comprador</Tx>{n > 0 ? <><path d="M-300 30 L-56 -160" strokeWidth={34} /><path d="M-300 30 L-56 -160" stroke={DS.cor.alerta.hex} strokeWidth={15} /></> : null}</g><g opacity={n > 1 ? 1 : 0.35}><rect x={20} y={-196} width={316} height={386} rx={20} fill="#F4F4F2" /><rect x={54} y={-164} width={150} height={190} fill="#8E9096" /><Pai x={129} y={20} s={0.76} k="#59606E" /><Cdo x={262} y={-46} s={0.72} k={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx x={178} y={128} s={54} cor={INK}>continua</Tx></g></g>;
/** Nome dele numa folha, trava na outra: `n` 0–2. */
export const Dds: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[["a casa", "dele"], ["a decisão", "só dele?"]].map(([a, b], i) => <g key={a} transform={`translate(${-174 + i * 348} 0)`} opacity={n > i ? 1 : 0.38}><rect x={-160} y={-190} width={320} height={376} rx={20} fill="#F4F4F2" /><Tx y={-116} s={58} cor={INK}>{a}</Tx>{i ? <Cdo x={0} y={-6} s={0.76} k={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} /> : <Lar x={0} y={72} s={0.62} k={n > 0 ? A.hex : "#C9CDD4"} />}<rect x={-132} y={96} width={264} height={74} rx={16} fill={n > i ? (i ? DS.cor.alerta.hex : A.hex) : "#C9CDD4"} /><Tx y={150} s={54} cor={INK}>{b}</Tx></g>)}</g>;
/** Folha lida até a última linha: `n` 0–2. */
export const Fim: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-336} y={-200} width={672} height={396} rx={20} fill="#F4F4F2" />{[0, 1, 2].map((i) => <path key={i} d={`M-290 ${-142 + i * 58} H${i === 1 ? 200 : 286}`} stroke={n > 0 ? "#8E9096" : "#C9CDD4"} strokeWidth={17} />)}<g opacity={n > 1 ? 1 : 0.35}><rect x={-306} y={38} width={612} height={126} rx={20} fill={n > 1 ? A.hex : "#C9CDD4"} /><Tx y={121} s={66} cor={INK}>inalienabilidade</Tx></g></g>;
/** Tem prazo?: `n` 0–1. */
export const Prz: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-310} y={-150} width={290} height={336} rx={22} fill="#F4F4F2" /><path d="M-310 -62 V-128 Q-310 -150 -288 -150 H-42 Q-20 -150 -20 -128 V-62 Z" fill={n > 0 ? A.hex : "#C9CDD4"} /><path d="M-240 -178 V-126 M-90 -178 V-126" strokeWidth={18} />{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <rect key={i} x={-276 + (i % 3) * 78} y={-34 + Math.floor(i / 3) * 68} width={56} height={46} rx={8} fill={n > 0 && i === 7 ? A.hex : "#C9CDD4"} strokeWidth={8} />)}<path d="M20 30 H86 m-28 -30 l30 30 l-30 30" fill="none" stroke="#F4F4F2" strokeWidth={18} /><g opacity={n > 0 ? 1 : 0.4}><Cdo x={226} y={36} s={1.16} a={n} k={n > 0 ? A.hex : "#8E9096"} /></g></g>;
/** Quem doou e quem recebeu, com o papel no meio: `n` 0–2. */
export const Viv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.42}><Pai x={-236} y={186} s={1.1} k={n > 0 ? A.hex : "#8E9096"} /></g><g opacity={n > 1 ? 1 : 0.38}><rect x={-96} y={-186} width={432} height={366} rx={20} fill="#F4F4F2" /><Tx x={120} y={-108} s={64} cor={INK}>acordo</Tx><path d="M-52 -58 H290 M-52 -8 H290" stroke="#C9CDD4" strokeWidth={15} /><path d="M-52 118 q26 -56 50 -10 t50 -8 t40 6" fill="none" strokeWidth={11} /><circle cx={240} cy={96} r={56} fill={n > 1 ? A.hex : "#C9CDD4"} /><path d="M214 96 l19 20 l36 -44" fill="none" strokeWidth={17} /></g></g>;
/** Martelo do juiz e dois caminhos: `n` 0–2. */
export const Jzt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4}><rect x={-336} y={120} width={250} height={60} rx={16} fill="#59606E" /><g transform="translate(-206 0) rotate(-24)"><path d="M-16 0 H16 V150 H-16 Z" fill="#C9CDD4" /><rect x={-104} y={-104} width={208} height={112} rx={20} fill={n > 0 ? A.hex : "#8E9096"} /><path d="M-58 -104 V8 M58 -104 V8" strokeWidth={10} /></g></g>{["liberar", "trocar a casa"].map((a, i) => <g key={a} transform={`translate(148 ${-92 + i * 182})`} opacity={n > 1 ? 1 : 0.35}><rect x={-190} y={-68} width={380} height={136} rx={22} fill={n > 1 ? (i ? "#F4F4F2" : A.hex) : "#C9CDD4"} /><Tx y={i ? 18 : 23} s={i ? 50 : 68} cor={INK}>{a}</Tx></g>)}</g>;
/** Ampulheta e advogado: `n` 0–2. */
export const Tmp: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4}><path d="M-310 -186 H-90 M-310 186 H-90" strokeWidth={44} /><path d="M-306 -186 H-94 M-306 186 H-94" stroke="#8E9096" strokeWidth={22} /><path d="M-280 -160 Q-280 -60 -206 0 Q-280 60 -280 160 H-120 Q-120 60 -194 0 Q-120 -60 -120 -160 Z" fill="#F4F4F2" /><path d="M-248 -90 H-152 Q-166 -46 -200 -18 Q-234 -46 -248 -90 Z M-262 144 Q-246 92 -200 84 Q-154 92 -138 144 Z" fill={A.hex} strokeWidth={8} /></g><g opacity={n > 1 ? 1 : 0.35}><path d="M96 -58 V-104 Q96 -128 120 -128 H212 Q236 -128 236 -104 V-58" fill="none" stroke={INK} strokeWidth={34} /><path d="M96 -58 V-104 Q96 -128 120 -128 H212 Q236 -128 236 -104 V-58" fill="none" stroke="#C9CDD4" strokeWidth={14} /><rect x={-8} y={-62} width={344} height={236} rx={24} fill={n > 1 ? A.hex : "#8E9096"} /><Tx x={164} y={76} s={62} cor={INK}>advogado</Tx></g></g>;
/** Sinal que não se recebe ainda: `n` 0–1. */
export const Sna: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2].map((i) => <g key={i} transform={`translate(${-24 + i * 24} ${54 - i * 44})`}><rect x={-262} y={-104} width={524} height={208} rx={18} fill={i === 2 ? "#F4F4F2" : "#C9CDD4"} />{i === 2 ? <Tx y={32} s={104} cor={INK}>sinal</Tx> : null}</g>)}{n > 0 ? <><path d="M-290 176 L300 -186" strokeWidth={40} /><path d="M-290 176 L300 -186" stroke={DS.cor.alerta.hex} strokeWidth={18} /></> : null}</g>;
/** Primeira e última linha: `n` 0–2. */
export const Lnh: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-200} width={600} height={396} rx={20} fill="#F4F4F2" /><rect x={-264} y={-168} width={528} height={96} rx={18} fill={n === 1 ? A.hex : "#C9CDD4"} /><Tx y={-100} s={58} cor={INK}>dono: ele</Tx><path d="M-258 -32 H258 M-258 16 H200" stroke="#C9CDD4" strokeWidth={15} /><rect x={-264} y={62} width={528} height={104} rx={18} fill={n > 1 ? A.hex : "#C9CDD4"} /><g opacity={n > 1 ? 1 : 0.4}><Tx y={134} s={58} cor={INK}>pode vender?</Tx></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_doou - 0.45;
  const t3 = c.p_comprador - 2.2;
  const t4 = c.v_casa - 0.4;
  const t5 = c.a_doacao - 2.5;
  const t6 = c.a_matricula - 1.4;
  const t7 = c.a_prazo - 0.6;
  const t8 = c.a_vivo - 1.2;
  const t9 = c.a_juiz - 2.4;
  const t10 = c.a_advogado - 1.6;
  const t11 = c.a_sinal - 1.05;
  const t12 = c.d_primeira - 1.7;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 trava", a: 0, b: t2, clima: "conflito", vin: 0.74, push: 0.015, hits: [c.h_nome, c.h_vender], punch: [{ at: c.h_nome, s: 1.0 }, { at: c.h_vender, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Trv n={(t > 0.8 ? 1 : 0) + (t > c.h_vender - 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="NÃO PODE VENDER?" cor="red" size={68} />,
    },
    {
      id: "2 pai", a: t2, b: t3, clima: "memoria", vin: 0.8, push: 0.015, hits: [c.t_doou, c.t_inalienavel], punch: [{ at: c.t_doou, s: 1.0 }, { at: c.t_inalienavel, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Doa n={(t > c.t_doou - 0.2 ? 1 : 0) + (t > c.t_inalienavel - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="O PAI ESCREVEU" size={80} />,
    },
    {
      id: "3 continua", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_comprador, c.p_morreu], punch: [{ at: c.p_comprador, s: 1.0 }, { at: c.p_morreu, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Nao n={(t > c.p_comprador - 0.3 ? 1 : 0) + (t > c.p_morreu - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="NÃO SE VENDE" cor="red" size={82} />,
    },
    {
      id: "4 decisao", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.v_casa, c.v_decisao], punch: [{ at: c.v_casa, s: 1.0 }, { at: c.v_decisao, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dds n={(t > c.v_casa - 0.3 ? 1 : 0) + (t > c.v_decisao - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t4, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="QUEM DECIDE?" size={86} />,
    },
    {
      id: "5 captou", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_doacao], punch: [{ at: c.a_doacao, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t5 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Essa casa veio</Tx><Tx y={80} s={92}>de doação?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="NA CAPTAÇÃO" size={84} />,
    },
    {
      id: "6 ultima", a: t6, b: t7, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_matricula, c.a_inalienabili], punch: [{ at: c.a_matricula, s: 1.0 }, { at: c.a_inalienabili, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fim n={(t > c.a_matricula - 0.3 ? 1 : 0) + (t > c.a_inalienabili - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="LEIA ATÉ O FIM" cor="green" size={78} />,
    },
    {
      id: "7 prazo", a: t7, b: t8, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_prazo], punch: [{ at: c.a_prazo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prz n={prog(t, c.a_prazo - 0.2, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="1 · TEM PRAZO?" size={80} />,
    },
    {
      id: "8 vivo", a: t8, b: t9, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_vivo], punch: [{ at: c.a_vivo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Viv n={(t > c.a_vivo - 0.3 ? 1 : 0) + (t > c.a_vivo + 1.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="2 · QUEM DOOU?" size={78} />,
    },
    {
      id: "9 juiz", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_juiz, c.a_trava], punch: [{ at: c.a_juiz, s: 1.0 }, { at: c.a_trava, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Jzt n={(t > c.a_juiz - 0.3 ? 1 : 0) + (t > c.a_juiz + 1.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="SE JÁ MORREU" size={82} />,
    },
    {
      id: "10 tempo", a: t10, b: t11, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_advogado], punch: [{ at: c.a_advogado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tmp n={(t > t10 + 0.15 ? 1 : 0) + (t > c.a_advogado - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="NÃO É RÁPIDO" size={84} />,
    },
    {
      id: "11 sinal", a: t11, b: t12, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_sinal], punch: [{ at: c.a_sinal, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sna n={t > c.a_sinal - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="ATÉ LÁ, ESPERE" cor="red" size={78} />,
    },
    {
      id: "12 linhas", a: t12, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_primeira, c.d_ultima], punch: [{ at: c.d_primeira, s: 1.0 }, { at: c.d_ultima, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lnh n={(t > c.d_primeira - 0.9 ? 1 : 0) + (t > c.d_ultima - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="LEIA A ÚLTIMA" cor="green" size={80} />,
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
