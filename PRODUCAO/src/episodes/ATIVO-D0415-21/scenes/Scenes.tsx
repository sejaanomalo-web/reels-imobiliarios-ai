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
 * ATIVO-D0415-21 — "Vendeu um igual ao dele? Avise" (grade 15/04/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Prédio com janela vendida e vizinho curioso → chave do Paulo → igual dois andares acima → comemora sozinho → elevador → venda × notícia → lista do prédio → mensagem → faixa → não prometer → vaga, andar, reforma → não ofereça → dúvida → data → resposta.
 * Paulo é personagem. Fontes na Parte A do roteiro.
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
/** Calendário (centro em 0, 300 × 330): `d` dias passados de 12, `m` dia marcado. */
const Cal: React.FC<{ x: number; y: number; s?: number; d: number; m?: number; k?: string }> = ({ x, y, s = 1, d, m = -1, k = "#6E86B0" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-150} y={-165} width={300} height={330} rx={18} fill="#F4F4F2" /><rect x={-150} y={-165} width={300} height={68} rx={18} fill={k} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-126 + (i % 4) * 66} y={-74 + Math.floor(i / 4) * 74} width={52} height={54} rx={8} fill={i === m ? A.hex : i < d ? "#8E9096" : "#DADDE2"} strokeWidth={7} />)}</g>;
/** Celular (centro em 0, 220 × 380). */
const Clu: React.FC<{ x: number; y: number; s?: number; r?: number; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, children }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-110} y={-190} width={220} height={380} rx={30} fill="#2C3444" /><rect x={-92} y={-158} width={184} height={316} rx={12} fill="#F4F4F2" strokeWidth={9} />{children}</g>;
/** Prédio de 15 janelas (base em 190): `v` janela vendida, `u` janela do Paulo, `o` olhos na janela do Paulo. */
export const Prd: React.FC<{ v: number; u?: number; o?: boolean; x?: number }> = ({ v, u = -1, o, x = 0 }) => <g transform={`translate(${x} 0)`} stroke={INK} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round"><rect x={-190} y={-196} width={380} height={388} rx={10} fill="#6E7480" />{Array.from({ length: 15 }, (_, i) => { const c = i % 3, l = Math.floor(i / 3); return <g key={i} transform={`translate(${-120 + c * 120} ${-152 + l * 72})`}><rect x={-46} y={-26} width={92} height={52} rx={6} fill={i === v ? A.hex : i === u ? "#F4F4F2" : "#2C3444"} strokeWidth={9} />{i === u && o ? <g><circle cx={-16} r={13} fill={INK} stroke="none" /><circle cx={16} r={13} fill={INK} stroke="none" /></g> : null}</g>; })}</g>;
/** Há três anos, a chave do Paulo: `n` 0–2. */
export const Tra: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={-206} y={190} s={1.1} k="#2F3F66" p={DS.apoio.pele[1]} /><Pes x={206} y={190} s={1.1} k={n > 1 ? A.hex : "#6E86B0"} p={DS.apoio.pele[4]} /><g transform="translate(0 70)"><circle cx={-44} r={34} fill="none" strokeWidth={34} /><path d="M-10 0 H76 M46 0 V30 M74 0 V34" strokeWidth={34} /><circle cx={-44} r={34} fill="none" stroke={A.hex} strokeWidth={15} /><path d="M-10 0 H76 M46 0 V30 M74 0 V34" stroke={A.hex} strokeWidth={15} /></g><g opacity={n > 0 ? 1 : 0.35}><rect x={-112} y={-190} width={224} height={110} rx={18} fill="#F4F4F2" /><Tx y={-116} s={58} cor={INK}>3 anos</Tx></g></g>;
/** Um igual, dois andares acima: `n` 0–1. */
export const Igl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Prd x={-90} v={n > 0 ? 4 : -1} u={10} /><path d="M150 70 V-70 m-34 34 l34 -34 l34 34" fill="none" stroke={n > 0 ? A.hex : "#8E9096"} strokeWidth={24} /><Tx x={246} y={32} s={92} cor={n > 0 ? A.hex : "#8E9096"}>+2</Tx></g>;
/** Comemora sozinho: `q` queda dos papéis. */
export const Fes: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-300 + i * 52} y={-196 + ((q * 150 + i * 97) % 380)} width={20} height={30} rx={4} fill={i % 3 ? "#F4F4F2" : A.hex} strokeWidth={6} transform={`rotate(${i * 31} ${-290 + i * 52} 0)`} />)}<rect x={-230} y={-92} width={460} height={200} rx={24} fill={A.hex} transform="rotate(-5)" /><Tx y={42} s={98} cor={INK}>vendido</Tx></g>;
/** Dois vizinhos no elevador: `n` 0–1. */
export const Elv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-230} y={-196} width={460} height={388} rx={10} fill="#59606E" /><rect x={-196} y={-160} width={392} height={352} fill="#8E9096" strokeWidth={9} /><path d="M-22 -178 l22 -14 l22 14" stroke={A.hex} strokeWidth={10} fill="none" /><Pes x={-96} y={190} s={1.0} k="#6E86B0" p={DS.apoio.pele[4]} /><Pes x={100} y={190} s={1.0} k="#C9CDD4" p={DS.apoio.pele[0]} />{n > 0 ? <g><path d="M20 -190 H300 V-80 H150 L112 -44 V-80 H20 Z" fill="#F4F4F2" /><Tx x={160} y={-120} s={40} cor={INK}>vendeu, viu?</Tx></g> : null}</g>;
/** Venda × notícia: `n` 0–2. */
export const Vnt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.35} transform="translate(-164 0)"><rect x={-146} y={-180} width={292} height={360} rx={20} fill="#C9CDD4" /><rect x={-108} y={-70} width={216} height={92} rx={14} fill="#8E9096" transform="rotate(-8)" /><path d="M-60 -20 H60" stroke="#F4F4F2" strokeWidth={17} transform="rotate(-8)" /><Tx y={142} s={58} cor={INK}>venda</Tx></g><g opacity={n > 1 ? 1 : 0.35} transform="translate(164 0)"><rect x={-146} y={-180} width={292} height={360} rx={20} fill="#F4F4F2" /><rect x={-110} y={-146} width={220} height={40} rx={6} fill={n > 1 ? A.hex : "#8E9096"} strokeWidth={9} /><path d="M-78 40 V-26 L-26 -70 L26 -26 V40 Z" fill={n > 1 ? A.hex : "#8E9096"} strokeWidth={10} /><path d="M56 -60 H106 M56 -24 H106 M56 12 H106" stroke="#C9CDD4" strokeWidth={13} /><Tx y={142} s={58} cor={INK}>notícia</Tx></g></g>;
/** Lista de quem comprou ali: `n` 0–3. */
export const Lis: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2].map((i) => { const o = n > 2 && i !== 1; return <g key={i} transform={`translate(0 ${-132 + i * 132})`} opacity={n > i ? 1 : 0.35}><rect x={-300} y={-56} width={600} height={112} rx={18} fill={o ? A.hex : "#F4F4F2"} /><Pes x={-234} y={34} s={0.38} k={o ? "#2F3F66" : "#8E9096"} p={DS.apoio.pele[(i * 2 + 2) % 5]} /><path d="M-160 -14 H40 M-160 20 H-40" stroke={o ? INK : "#C9CDD4"} strokeWidth={15} /><g transform="translate(216 0)"><rect x={-34} y={-40} width={68} height={82} rx={6} fill={i === 1 ? "#C9CDD4" : "#6E86B0"} strokeWidth={9} /><path d="M-12 -18 H12 M-12 4 H12" stroke="#F4F4F2" strokeWidth={9} /></g></g>; })}</g>;
/** Mensagem curta: `n` 0–2. */
export const Msg: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-310} y={-196} width={620} height={392} rx={34} fill="#2C3444" /><g opacity={n > 0 ? 1 : 0.2}><path d="M-216 -160 H276 V26 H-216 Z" fill={A.hex} /><Tx x={30} y={-86} s={46} cor={INK}>vendi um parecido</Tx><Tx x={30} y={-18} s={46} cor={INK}>com o seu</Tx></g><g opacity={n > 1 ? 1 : 0.2}><rect x={-216} y={56} width={492} height={106} rx={16} fill="#F4F4F2" /><Tx x={30} y={128} s={52} cor={INK}>quer saber?</Tx></g></g>;
/** Faixa de preço sem nome: `n` 0–2. */
export const Fxa: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-290} y={-30} width={580} height={64} rx={32} fill="#59606E" /><rect x={-130} y={-30} width={280} height={64} rx={12} fill={n > 0 ? A.hex : "#8E9096"} /><path d="M-130 -70 V74 M150 -70 V74" stroke="#F4F4F2" strokeWidth={17} /><Tx x={10} y={-86} s={78} cor={n > 0 ? A.hex : "#8E9096"}>de … a …</Tx><g opacity={n > 1 ? 1 : 0.35}><rect x={-150} y={98} width={320} height={86} rx={16} fill="#F4F4F2" /><path d="M-116 142 H60" stroke="#8E9096" strokeWidth={30} /><Sel x={122} y={142} c={false} r={28} /></g></g>;
/** O dele não vale o mesmo por obrigação: `n` 0–1. */
export const Msm: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1].map((i) => <g key={i} transform={`translate(${-190 + i * 380} 0)`}><rect x={-110} y={-160} width={220} height={330} rx={16} fill={i ? "#F4F4F2" : "#C9CDD4"} /><rect x={-66} y={-116} width={132} height={104} fill={i ? "#6E86B0" : A.hex} strokeWidth={10} /><Tx y={118} s={76} cor={INK}>R$</Tx></g>)}<path d="M-46 -24 H46 M-46 26 H46" stroke="#8E9096" strokeWidth={26} />{n > 0 ? <path d="M-44 60 L44 -58" stroke={DS.cor.alerta.hex} strokeWidth={24} /> : null}</g>;
/** Vaga, andar, reforma: `n` 0–3. */
export const Dif: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["vaga", "andar", "reforma"].map((a, i) => <g key={a} transform={`translate(${-214 + i * 214} 0)`} opacity={n > i ? 1 : 0.35}><rect x={-100} y={-180} width={200} height={360} rx={20} fill={n > i ? "#F4F4F2" : "#C9CDD4"} />{i === 0 ? <g><path d="M-70 10 V-30 L-46 -84 H46 L70 -30 V10 Z" fill={A.hex} /><circle cx={-40} cy={18} r={18} fill={INK} strokeWidth={6} /><circle cx={40} cy={18} r={18} fill={INK} strokeWidth={6} /></g> : i === 1 ? <g>{[0, 1, 2, 3].map((j) => <rect key={j} x={-58} y={-136 + j * 46} width={116} height={38} rx={5} fill={j === 1 ? A.hex : "#8E9096"} strokeWidth={8} />)}</g> : <g><rect x={-66} y={-134} width={132} height={54} rx={10} fill={A.hex} /><path d="M66 -108 H84 V-54 H0 V-24" fill="none" strokeWidth={12} /><rect x={-14} y={-24} width={28} height={74} rx={8} fill="#A98A6A" strokeWidth={9} /></g>}<Tx y={140} s={40} cor={INK}>{a}</Tx></g>)}</g>;
/** Não ofereça a venda: `n` 0–1. */
export const Nvd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-110 -196 V196" strokeWidth={34} /><path d="M-110 -196 V196" stroke="#A98A6A" strokeWidth={17} /><rect x={-110} y={-150} width={370} height={190} rx={14} fill={n > 0 ? "#8E9096" : "#F4F4F2"} /><Tx x={78} y={-36} s={64} cor={INK}>vende-se</Tx>{n > 0 ? <Sel x={250} y={-146} c={false} r={58} /> : null}</g>;
/** Data na agenda e aviso: `n` 0–2. */
export const Agd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Cal x={-160} y={6} s={1.1} d={0} m={n > 0 ? 6 : -1} k={n > 0 ? A.hex : "#6E86B0"} /><g transform="translate(186 0)" opacity={n > 1 ? 1 : 0.35}><path d="M-110 90 Q-76 60 -76 -20 Q-76 -130 0 -130 Q76 -130 76 -20 Q76 60 110 90 Z" fill={n > 1 ? A.hex : "#C9CDD4"} /><path d="M-28 122 Q0 150 28 122" fill="none" strokeWidth={17} /><path d="M0 -130 V-160" strokeWidth={19} /></g></g>;
/** Sem notícia × com notícia: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={-190} y={190} s={1.24} k={n > 1 ? A.hex : "#8E9096"} p={DS.apoio.pele[4]} /><Clu x={150} y={0} s={0.98}>{n > 1 ? <g><rect x={-74} y={-120} width={128} height={64} rx={14} fill={A.hex} strokeWidth={9} /><rect x={-54} y={-34} width={128} height={64} rx={14} fill="#C9CDD4" strokeWidth={9} /><rect x={-74} y={52} width={104} height={64} rx={14} fill={A.hex} strokeWidth={9} /></g> : <path d="M-40 0 H40" stroke="#C9CDD4" strokeWidth={17} strokeDasharray="2 38" />}</Clu></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_paulo - 3.0;
  const t3 = c.t_igual - 0.9;
  const t4 = c.p_comemora - 0.4;
  const t5 = c.p_elevador - 0.85;
  const t6 = c.v_venda - 1.5;
  const t7 = c.a_lista - 1.4;
  const t8 = c.a_curta - 1.3;
  const t9 = c.a_faixa - 1.6;
  const t10 = c.a_prometer - 0.5;
  const t11 = c.a_vaga - 1.1;
  const t12 = c.a_vender - 1.3;
  const t13 = c.a_duvida - 0.75;
  const t14 = c.a_data - 0.4;
  const t15 = c.d_some - 1.0;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 predio", a: 0, b: t2, clima: "explicacao", vin: 0.74, push: 0.015, hits: [c.h_vendeu + 0.5, c.h_predio], punch: [{ at: c.h_vendeu + 0.5, s: 1.0 }, { at: c.h_predio, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><g stroke={INK} strokeWidth={13}><Prd v={4} u={t > c.h_predio - 0.6 ? 10 : -1} o /></g></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="QUANTO FOI?" size={92} />,
    },
    {
      id: "2 chave", a: t2, b: t3, clima: "memoria", vin: 0.8, push: 0.015, hits: [t2 + 0.6, c.t_paulo], punch: [{ at: t2 + 0.6, s: 1.0 }, { at: c.t_paulo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tra n={(t > t2 + 0.3 ? 1 : 0) + (t > c.t_paulo - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t2, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="VOCÊ VENDEU A ELE" size={74} />,
    },
    {
      id: "3 igual", a: t3, b: t4, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_igual], punch: [{ at: c.t_igual, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Igl n={t > c.t_igual - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="VENDEU UM IGUAL" cor="green" size={78} />,
    },
    {
      id: "4 festa", a: t4, b: t5, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.p_comemora], punch: [{ at: c.p_comemora, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fes q={t + prog(t, t4, 1)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="E NÃO CONTOU" size={88} />,
    },
    {
      id: "5 elevador", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_elevador], punch: [{ at: c.p_elevador, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Elv n={t > c.p_elevador - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="ELE SOUBE ASSIM" cor="red" size={78} />,
    },
    {
      id: "6 noticia", a: t6, b: t7, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.v_venda, c.v_noticia], punch: [{ at: c.v_venda, s: 1.0 }, { at: c.v_noticia, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Vnt n={(t > c.v_venda - 0.4 ? 1 : 0) + (t > c.v_noticia - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="VOCÊ × ELE" cor="green" size={96} />,
    },
    {
      id: "7 lista", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_lista, c.a_lista + 1.8], punch: [{ at: c.a_lista, s: 1.0 }, { at: c.a_lista + 1.8, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lis n={(t > t7 + 0.3 ? 1 : 0) + (t > t7 + 0.7 ? 1 : 0) + (t > c.a_lista + 1.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="1 · QUEM MORA ALI?" size={72} />,
    },
    {
      id: "8 mensagem", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_curta, c.a_parecido + 0.3], punch: [{ at: c.a_curta, s: 1.0 }, { at: c.a_parecido + 0.3, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Msg n={(t > c.a_curta - 0.2 ? 1 : 0) + (t > c.a_parecido + 1.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="2 · DUAS LINHAS" cor="green" size={80} />,
    },
    {
      id: "9 faixa", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_faixa], punch: [{ at: c.a_faixa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fxa n={(t > c.a_faixa - 0.4 ? 1 : 0) + (t > c.a_faixa + 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="3 · A FAIXA, SEM NOME" size={64} />,
    },
    {
      id: "10 prometer", a: t10, b: t11, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_prometer], punch: [{ at: c.a_prometer, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Msm n={t > c.a_prometer - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="NÃO PROMETA IGUAL" cor="red" size={70} />,
    },
    {
      id: "11 diferente", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_vaga, c.a_vaga + 1.4], punch: [{ at: c.a_vaga, s: 1.0 }, { at: c.a_vaga + 1.4, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dif n={(t > c.a_vaga - 0.3 ? 1 : 0) + (t > c.a_vaga + 0.4 ? 1 : 0) + (t > c.a_vaga + 1.1 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="O DELE PODE MUDAR" size={72} />,
    },
    {
      id: "12 venda", a: t12, b: t13, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_vender], punch: [{ at: c.a_vender, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Nvd n={t > c.a_vender - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="NÃO OFEREÇA" cor="red" size={92} />,
    },
    {
      id: "13 duvida", a: t13, b: t14, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_duvida], punch: [{ at: c.a_duvida, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t13 + 0.05} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={88}>Ficou alguma</Tx><Tx y={80} s={88}>dúvida?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="4 · PERGUNTE ISTO" cor="green" size={76} />,
    },
    {
      id: "14 data", a: t14, b: t15, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.a_data, c.a_avise], punch: [{ at: c.a_data, s: 1.0 }, { at: c.a_avise, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Agd n={(t > c.a_data - 0.2 ? 1 : 0) + (t > c.a_avise - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="5 · AVISE DE NOVO" size={74} />,
    },
    {
      id: "15 final", a: t15, b: tFim, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_some, c.d_noticia], punch: [{ at: c.d_some, s: 1.0 }, { at: c.d_noticia, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_some - 0.3 ? 1 : 0) + (t > c.d_noticia - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="ELE SÓ QUER NOTÍCIA" cor="green" size={66} />,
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
