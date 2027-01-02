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
 * ATIVO-D0422-10 — "O vaso quebrou na visita" (grade 22/04/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Vaso cai do aparador → cacos e silêncio → varre e cala → a dona acha um caco → pare tudo → corte, foto, ligação → três coisas → quem paga → guardar os cacos → o que é frágil → armário → vaso se compra, confiança não.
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
/** Celular (centro em 0, 220 × 380). */
const Clu: React.FC<{ x: number; y: number; s?: number; r?: number; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, children }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-110} y={-190} width={220} height={380} rx={30} fill="#2C3444" /><rect x={-92} y={-158} width={184} height={316} rx={12} fill="#F4F4F2" strokeWidth={9} />{children}</g>;
/** Moeda (centro em 0). */
const Moe: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={62} fill={k} /><circle r={44} fill="none" strokeWidth={8} /><Tx y={20} s={52} cor={INK}>R$</Tx></g>;
/** Vaso (base em 0, ~150 × 190). */
const Vso: React.FC<{ x: number; y: number; s?: number; r?: number; k: string; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, k, children }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-38 0 H38 Q92 -62 64 -122 Q40 -152 36 -186 H-36 Q-40 -152 -64 -122 Q-92 -62 -38 0 Z" fill={k} /><path d="M-70 -84 H70" stroke="#F4F4F2" strokeWidth={15} />{children}</g>;
/** Cacos no chão (base em 0, ~280 de largura). */
const Cco: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-140 0 L-112 -66 L-58 0 Z" fill={k} /><path d="M-46 0 L-30 -96 L36 -52 L42 0 Z" fill={k} /><path d="M58 0 L96 -58 L136 0 Z" fill={k} /><path d="M-90 -92 l34 -14 l6 34 Z M74 -88 l38 -6 l-16 36 Z" fill={k} strokeWidth={9} /></g>;
/** O vaso cai do aparador: `q` 0–1. */
export const Cai: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-284} y={-10} width={290} height={34} rx={10} fill="#A98A6A" /><path d="M-250 24 V190 M-30 24 V190" strokeWidth={24} /><path d="M-284 192 H284" stroke="#8E9096" strokeWidth={13} /><Vso x={-120 + 250 * q} y={-12 + 110 * q * q} s={0.98} r={112 * q} k={q > 0.1 ? DS.cor.alerta.hex : "#6E86B0"} />{q > 0.5 ? <path d="M30 -120 Q90 -110 120 -60 M70 -170 Q150 -150 184 -80" fill="none" stroke="#F4F4F2" strokeWidth={13} /> : null}</g>;
/** Cacos no chão: `n` 0–1. */
export const Cho: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-284 150 H284" stroke="#8E9096" strokeWidth={15} /><Cco x={0} y={144} s={1.66} k={n > 0 ? DS.cor.alerta.hex : "#6E86B0"} /><path d="M-60 -146 L-40 -106 M0 -176 V-130 M60 -146 L40 -106" stroke="#F4F4F2" strokeWidth={15} /></g>;
/** Vassoura, pá e cacos: `q` vai e vem 0–1, `n` 0–1. */
export const Vrr: React.FC<{ q: number; n: number }> = ({ q, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-284 176 H284" stroke="#8E9096" strokeWidth={15} /><g transform={`translate(${-150 + 90 * q} 170) rotate(${-14 + 16 * q})`}><rect x={-13} y={-366} width={26} height={270} rx={12} fill="#A98A6A" /><path d="M-50 -100 H50 L78 0 H-78 Z" fill="#8E9096" /><path d="M-26 -70 L-36 -6 M0 -70 V-6 M26 -70 L36 -6" strokeWidth={9} /></g><path d="M110 170 L90 60 H270 L286 170 Z" fill={n > 0 ? DS.cor.alerta.hex : "#F4F4F2"} /><Cco x={184} y={156} s={0.56} k="#6E86B0" /></g>;
/** À noite, o caco na mão: `n` 0–1. */
export const Nte: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-284} y={-190} width={250} height={270} rx={14} fill="#2C3444" /><path d="M-130 -130 a70 70 0 1 0 50 110 a80 80 0 0 1 -50 -110 Z" fill="#F4F4F2" strokeWidth={9} /><path d="M100 190 V80 Q40 60 60 10 H210 Q250 40 220 100 V190 Z" fill={DS.apoio.pele[3]} /><path d="M70 20 L120 -150 L220 -70 L196 20 Z" fill={n > 0 ? DS.cor.alerta.hex : "#6E86B0"} /><path d="M60 20 H150 M70 54 H150" stroke={INK} strokeWidth={9} /></g>;
/** Ninguém se cortou: `n` 0–1. */
export const Crt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1].map((i) => <g key={i} transform={`translate(${-150 + i * 300} 40)`}><path d="M-70 150 V10 Q-70 -20 -50 -20 V-130 q0 -18 17 -18 q17 0 17 18 V-60 V-156 q0 -18 17 -18 q17 0 17 18 V-60 V-138 q0 -18 17 -18 q17 0 17 18 V20 l26 -34 q18 -16 30 4 L70 90 V150 Z" fill={DS.apoio.pele[i ? 1 : 3]} /></g>)}{n > 0 ? <g><Sel x={-150} y={110} c r={46} /><Sel x={150} y={110} c r={46} /></g> : null}</g>;
/** Foto dos cacos no celular: `n` 0–1. */
export const Ftc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-284} y={-170} width={568} height={330} rx={34} fill="#2C3444" /><rect x={-246} y={-138} width={440} height={266} rx={12} fill="#F4F4F2" strokeWidth={9} /><Cco x={-26} y={90} s={1.24} k="#6E86B0" /><circle cx={238} cy={-6} r={27} fill={n > 0 ? A.hex : "#8E9096"} />{n > 0 ? <path d="M-224 -76 V-116 H-180 M172 -76 V-116 H128 M-224 66 V106 H-180 M172 66 V106 H128" fill="none" stroke={A.hex} strokeWidth={15} /> : null}</g>;
/** Ligação ali mesmo: `n` 0–3 ondas. */
export const Lig: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={-196} y={190} s={0.96} k="#2C3444" p={DS.apoio.pele[1]} /><Pes x={196} y={190} s={0.96} k="#6E7480" p={DS.apoio.pele[3]} /><Clu x={0} y={10} s={0.92}><circle cy={-40} r={54} fill={A.hex} /><path d="M-22 -62 q-6 44 44 46 l8 -18 l-20 -12 l-8 8 q-12 -6 -14 -18 l10 -8 l-8 -20 Z" fill="#F4F4F2" strokeWidth={8} /><Tx y={100} s={54} cor={INK}>dona</Tx></Clu>{[0, 1, 2].map((i) => n > i ? <path key={i} d={`M${-40 - i * 14} ${-178} M${104 + i * 24} ${-150 - i * 16} q${26 + i * 6} ${40 + i * 8} 0 ${84 + i * 20}`} fill="none" stroke={A.hex} strokeWidth={13} /> : null)}</g>;
/** As três coisas: `n` 0–3. */
export const Tre: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["o que quebrou", "como foi", "o que faremos"].map((a, i) => <g key={a} transform={`translate(0 ${-130 + i * 130})`} opacity={n > i ? 1 : 0.3}><rect x={-286} y={-54} width={572} height={108} rx={16} fill={n > i ? A.hex : "#F4F4F2"} /><Tx x={-226} y={21} s={60} cor={INK}>{i + 1}</Tx><Tx x={44} y={19} s={54} cor={INK}>{a}</Tx></g>)}</g>;
/** Quem quebrou e a dona conversam: `n` 0–2. */
export const Pgr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={-190} y={192} s={1.06} k="#6E7480" p={DS.apoio.pele[3]} /><Pes x={190} y={192} s={1.06} k="#6E86B0" p={DS.apoio.pele[1]} /><path d="M-112 -186 H112 Q134 -186 134 -164 V-44 Q134 -22 112 -22 H30 L0 22 L-30 -22 H-112 Q-134 -22 -134 -44 V-164 Q-134 -186 -112 -186 Z" fill={n > 1 ? A.hex : "#F4F4F2"} /><Moe x={0} y={-104} s={0.94} k={n > 0 ? "#F4F4F2" : "#C9CDD4"} /></g>;
/** Caixa com os cacos, e o vaso colado: `n` 0–1. */
export const Gua: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Cco x={-146} y={40} s={0.84} k="#6E86B0" /><path d="M-280 30 H-12 L-34 190 H-258 Z" fill="#A98A6A" /><path d="M-20 90 m40 0 h50 m-24 -24 l24 24 l-24 24" fill="none" stroke="#F4F4F2" strokeWidth={17} /><g opacity={n > 0 ? 1 : 0.3}><Vso x={186} y={190} s={1.16} k={n > 0 ? A.hex : "#8E9096"}><path d="M-40 -20 L-8 -70 L-30 -110 L16 -150 M-8 -70 L46 -50" fill="none" strokeWidth={9} /></Vso></g></g>;
/** A estante com o que é frágil: `n` 0–3. */
export const Est: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-284} y={100} width={568} height={38} rx={10} fill="#A98A6A" /><path d="M-230 138 V196 M230 138 V196" strokeWidth={24} /><Vso x={-186} y={98} s={1.02} k={n > 0 ? A.hex : "#6E86B0"} /><rect x={-78} y={-110} width={156} height={206} rx={12} fill={n > 2 ? A.hex : "#8E9096"} /><rect x={-50} y={-82} width={100} height={150} fill="#F4F4F2" strokeWidth={9} /><circle cy={-26} r={25} fill={DS.apoio.pele[2]} strokeWidth={8} /><path d="M-40 66 Q-36 10 0 10 Q36 10 40 66 Z" fill="#7A5C5C" strokeWidth={8} /><circle cx={190} cy={10} r={80} fill={n > 1 ? A.hex : "#8E9096"} /><circle cx={190} cy={10} r={54} fill="#F4F4F2" strokeWidth={9} /><path d="M190 -22 V10 H216 M150 76 L136 98 M230 76 L244 98" fill="none" strokeWidth={11} /></g>;
/** Armário que fecha com o frágil dentro: `q` 0–1. */
export const Amr: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-220} y={-190} width={440} height={380} rx={12} fill="#604848" /><rect x={-196} y={-166} width={392} height={332} fill="#2C3444" strokeWidth={9} /><path d="M-196 20 H196" strokeWidth={17} /><Vso x={-90} y={10} s={0.72} k="#6E86B0" /><rect x={40} y={-120} width={100} height={126} rx={8} fill="#F4F4F2" strokeWidth={9} /><Vso x={60} y={160} s={0.62} k="#8E9096" /><rect x={-196} y={-166} width={196 * q} height={332} fill="#A98A6A" /><rect x={196 - 196 * q} y={-166} width={196 * q} height={332} fill="#A98A6A" />{q > 0.9 ? <g><circle cx={-30} cy={0} r={13} fill="#F4F4F2" strokeWidth={8} /><circle cx={30} cy={0} r={13} fill="#F4F4F2" strokeWidth={8} /><Sel x={0} y={110} c r={46} /></g> : null}</g>;
/** Vaso com preço e o coração sem etiqueta: `n` 0–1. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Vso x={-160} y={170} s={1.5} k="#6E86B0" /><rect x={-284} y={-196} width={170} height={86} rx={14} fill="#F4F4F2" /><Tx x={-199} y={-134} s={56} cor={INK}>R$</Tx><path d="M160 170 C20 80 10 -40 76 -84 C120 -110 152 -80 160 -50 C168 -80 200 -110 244 -84 C310 -40 300 80 160 170 Z" fill={n > 0 ? A.hex : "#8E9096"} /></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_vermelho - 1.7;
  const t3 = c.p_varreu - 0.9;
  const t4 = c.v_caco - 1.4;
  const t5 = c.a_silencio + 0.6;
  const t6 = c.a_cortou - 1.5;
  const t7 = c.a_foto - 0.7;
  const t8 = c.a_ligue - 0.5;
  const t9 = c.a_coisas - 0.6;
  const t10 = c.a_pagar - 0.4;
  const t11 = c.a_cacos - 0.7;
  const t12 = c.a_fragil - 3.7;
  const t13 = c.a_armario - 0.9;
  const t14 = c.d_outro - 1.1;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 cai", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_vaso, c.h_chao], punch: [{ at: c.h_vaso, s: 1.0 }, { at: c.h_chao, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cai q={prog(t, c.h_vaso - 0.4, 0.9, ease.in)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="CAIU O VASO" cor="red" size={88} />,
    },
    {
      id: "2 silencio", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_vermelho, c.t_trabalho], punch: [{ at: c.t_vermelho, s: 1.0 }, { at: c.t_trabalho, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cho n={t > c.t_vermelho - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="SILÊNCIO NA SALA" cor="red" size={70} />,
    },
    {
      id: "3 varreu", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_varreu, c.p_depois], punch: [{ at: c.p_varreu, s: 1.0 }, { at: c.p_depois, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Vrr q={0.5 + 0.5 * Math.sin(t * 6)} n={t > c.p_depois - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="DEPOIS EU CONTO" cor="red" size={72} />,
    },
    {
      id: "4 caco", a: t4, b: t5, clima: "memoria", vin: 0.8, push: 0.015, hits: [c.v_caco, c.v_cobrou], punch: [{ at: c.v_caco, s: 1.0 }, { at: c.v_cobrou, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Nte n={t > c.v_caco - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.82} v={VIS.comprador} seed={3} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="ELA ACHOU UM CACO" cor="red" size={66} />,
    },
    {
      id: "5 pare", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [t5 + 0.3], punch: [{ at: t5 + 0.3, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t5 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Quebrou?</Tx><Tx y={80} s={92}>Pare tudo.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t5, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="NA HORA" size={110} />,
    },
    {
      id: "6 corte", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_cortou], punch: [{ at: c.a_cortou, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Crt n={t > c.a_cortou - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="1 · AS MÃOS" size={86} />,
    },
    {
      id: "7 foto", a: t7, b: t8, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_foto], punch: [{ at: c.a_foto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ftc n={t > c.a_foto - 0.1 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="2 · A FOTO" size={100} />,
    },
    {
      id: "8 ligue", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_ligue], punch: [{ at: c.a_ligue, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lig n={t > c.a_ligue - 0.1 ? 1 + Math.floor((t * 2.4) % 3) : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="3 · LIGUE JÁ" cor="green" size={88} />,
    },
    {
      id: "9 tres", a: t9, b: t10, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_coisas, c.a_coisas + 0.8, c.a_coisas + 1.8], punch: [{ at: c.a_coisas, s: 1.0 }, { at: c.a_coisas + 0.8, s: 1.0 }, { at: c.a_coisas + 1.8, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tre n={(t > c.a_coisas + 0.5 ? 1 : 0) + (t > c.a_coisas + 1.4 ? 1 : 0) + (t > c.a_coisas + 2.1 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="FALE TRÊS COISAS" cor="green" size={70} />,
    },
    {
      id: "10 pagar", a: t10, b: t11, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.a_pagar, c.a_sumir], punch: [{ at: c.a_pagar, s: 1.0 }, { at: c.a_sumir, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pgr n={(t > c.a_pagar + 0.2 ? 1 : 0) + (t > c.a_sumir - 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="QUEM PAGA?" size={104} />,
    },
    {
      id: "11 guarde", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_cacos, c.a_igual], punch: [{ at: c.a_cacos, s: 1.0 }, { at: c.a_igual, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Gua n={t > c.a_igual - 1.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="GUARDE OS CACOS" cor="green" size={72} />,
    },
    {
      id: "12 fragil", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_fragil, c.a_avo], punch: [{ at: c.a_fragil, s: 1.0 }, { at: c.a_avo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Est n={(t > c.a_fragil - 1.0 ? 1 : 0) + (t > c.a_fragil ? 1 : 0) + (t > c.a_avo - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="NA CAPTAÇÃO" size={86} />,
    },
    {
      id: "13 armario", a: t13, b: t14, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_armario], punch: [{ at: c.a_armario, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Amr q={prog(t, c.a_armario - 0.5, 0.6, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.82} v={VIS.comprador} seed={3} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="LONGE DA VISITA" cor="green" size={74} />,
    },
    {
      id: "14 final", a: t14, b: tFim, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_outro, c.d_confianca], punch: [{ at: c.d_outro, s: 1.0 }, { at: c.d_confianca, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={t > c.d_confianca - 0.1 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.82} v={VIS.comprador} seed={3} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="UM TEM PREÇO" cor="green" size={80} />,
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
