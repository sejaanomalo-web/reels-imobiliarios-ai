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
 * ATIVO-D0419-21 — "A frase para ir embora" (grade 19/04/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Quarenta minutos → café, armário, relógio → decidiu no segundo cômodo → porta que abre → frase na calçada → mercado = não → corretor encerra → elogio e cinco minutos → pergunta fora → risca da busca → varanda = sim → conversa franca com o dono → sai da casa, não do corretor.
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
/** Casa de frente (base em 0, ~420 × 390): `g` gente na janela, `v` vidro. */
const Lar: React.FC<{ x: number; y: number; s?: number; k: string; g?: string; v?: string }> = ({ x, y, s = 1, k, g, v = "#F4F4F2" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-170} y={-230} width={340} height={230} fill={k} /><path d="M-214 -224 L0 -390 L214 -224 Z" fill="#59606E" /><rect x={-96} y={-190} width={192} height={150} rx={10} fill={v} strokeWidth={12} />{g ? <g>{[[-42, 3, 1], [42, 1, 1], [0, 2, 0.72]].map(([q, p, e]) => <g key={q} transform={`translate(${q} -42) scale(${e})`}><circle cy={-86} r={27} fill={DS.apoio.pele[p]} strokeWidth={9} /><path d="M-42 0 Q-42 -56 0 -56 Q42 -56 42 0 Z" fill={g} strokeWidth={9} /></g>)}</g> : null}</g>;
/** Selo de certo (`c`) ou de errado (centro em 0). */
const Sel: React.FC<{ x: number; y: number; c: boolean; r?: number }> = ({ x, y, c, r = 44 }) => <g transform={`translate(${x} ${y}) scale(${r / 44})`}><circle r={44} fill={c ? A.hex : DS.cor.alerta.hex} strokeWidth={11} /><path d={c ? "M-19 2 l13 14 l25 -31" : "M-16 -16 L16 16 M16 -16 L-16 16"} fill="none" strokeWidth={12} /></g>;
/** Celular (centro em 0, 220 × 380). */
const Clu: React.FC<{ x: number; y: number; s?: number; r?: number; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, children }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-110} y={-190} width={220} height={380} rx={30} fill="#2C3444" /><rect x={-92} y={-158} width={184} height={316} rx={12} fill="#F4F4F2" strokeWidth={9} />{children}</g>;
/** Relógio de parede (centro em 0): `m` minutos passados. */
const Rlj: React.FC<{ x: number; y: number; s?: number; m: number }> = ({ x, y, s = 1, m }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={150} fill="#F4F4F2" />{m > 1 ? <path d={`M0 0 V-128 A128 128 0 ${m > 30 ? 1 : 0} 1 ${128 * Math.sin(m * Math.PI / 30)} ${-128 * Math.cos(m * Math.PI / 30)} Z`} fill={DS.cor.alerta.hex} opacity={0.75} strokeWidth={0} /> : null}{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => <path key={i} d="M0 -128 V-108" transform={`rotate(${i * 30})`} strokeWidth={10} />)}<path d="M0 0 L52 -40" strokeWidth={17} /><path d="M0 0 V-100" transform={`rotate(${m * 6})`} strokeWidth={13} /><circle r={13} fill={INK} /></g>;
/** Xícara (base em 0) com fumaça. */
const Xic: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M70 -96 Q128 -96 122 -54 Q116 -18 62 -22" fill="none" strokeWidth={17} /><path d="M-84 -120 H84 L64 -16 Q58 0 40 0 H-40 Q-58 0 -64 -16 Z" fill="#F4F4F2" /><path d="M-76 -112 H76" stroke="#A98A6A" strokeWidth={17} /><ellipse cy={8} rx={112} ry={15} fill="#C9CDD4" />{[-32, 14].map((q, i) => <path key={q} d={`M${q} -144 q${16 * Math.sin(t * 2 + i)} -24 0 -44 q${-16 * Math.sin(t * 2 + i)} -20 0 -38`} fill="none" stroke="#C9CDD4" strokeWidth={11} />)}</g>;
/** Xícara e quarenta minutos no relógio: `m` minutos, `n` rótulo. */
export const Cfc: React.FC<{ t: number; m: number; n: boolean }> = ({ t, m, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Xic x={-170} y={170} s={1.14} t={t} /><Rlj x={150} y={-40} s={0.98} m={m} />{n ? <g><rect x={30} y={118} width={240} height={80} rx={16} fill={DS.cor.alerta.hex} /><Tx x={150} y={176} s={54} cor="#F4F4F2">40 min</Tx></g> : null}</g>;
/** Armário aberto: `q` 0–1. */
export const Arm: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-150} y={-196} width={300} height={380} rx={10} fill="#59606E" /><path d="M-130 -130 H130" stroke="#C9CDD4" strokeWidth={12} />{[-90, -36, 18, 72].map((a, i) => <path key={a} d={`M${a} -130 l-30 30 v${130 + (i % 2) * 40} h60 v${-130 - (i % 2) * 40} Z`} fill={["#6E86B0", "#C98C94", "#8E9096", "#F4F4F2"][i]} strokeWidth={9} />)}<path d="M-130 120 H130" strokeWidth={10} /><path d={`M-150 -196 L${-150 - 130 * q} ${-196 + 24 * q} V${184 + 12 * q} L-150 184 Z`} fill="#A98A6A" /><path d={`M150 -196 L${150 + 130 * q} ${-196 + 24 * q} V${184 + 12 * q} L150 184 Z`} fill="#A98A6A" /></g>;
/** Quatro cômodos e onde ele decidiu: `n` 0–2. */
export const Cmd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${-217 + (i - 1) * 145} 0)`} opacity={n > 0 && i > 2 ? 0.45 : 1}><rect x={-66} y={-120} width={132} height={220} rx={10} fill={n > 0 && i === 2 ? DS.cor.alerta.hex : "#F4F4F2"} /><Tx y={22} s={104} cor={n > 0 && i === 2 ? "#F4F4F2" : INK}>{i}</Tx></g>)}<path d="M-280 146 H-110" stroke={DS.cor.alerta.hex} strokeWidth={17} /><path d="M-50 146 H280" stroke="#8E9096" strokeWidth={15} strokeDasharray="24 20" opacity={n > 1 ? 1 : 0.25} /></g>;
/** A porta que o corretor abre: `q` 0–1. */
export const Pta: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-150} y={-196} width={300} height={386} fill="#2C3444" /><rect x={-122} y={-168} width={244} height={358} fill={q > 0.3 ? A.hex : "#59606E"} strokeWidth={10} /><path d={`M-122 -168 L${122 - 200 * q} ${-168 + 26 * q} V${190 + 6 * q} H-122 Z`} fill="#A98A6A" /><circle cx={92 - 190 * q} cy={16} r={13} fill="#F4F4F2" strokeWidth={8} />{q > 0.7 ? <path d="M20 20 H100 m-32 -30 l32 30 l-32 30" fill="none" strokeWidth={19} /> : null}</g>;
/** O que a frase quer dizer: `c` sim ou não, `n` 0–1. */
export const Cod: React.FC<{ a: string; b: string; c: boolean; n: number }> = ({ a, b, c, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-284 -180 H284 V-44 H-150 L-196 0 L-204 -44 H-284 Z" fill="#F4F4F2" /><Tx y={-86} s={76} cor={INK}>{a}</Tx><g opacity={n > 0 ? 1 : 0.2}><rect x={-200} y={40} width={484} height={130} rx={18} fill={c ? A.hex : DS.cor.alerta.hex} /><Tx x={62} y={130} s={72} cor={c ? INK : "#F4F4F2"}>{b}</Tx><Sel x={-212} y={106} c={c} r={54} /></g></g>;
/** Elogio verdadeiro e a saída em cinco minutos: `n` 0–2. */
export const Elg: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={-140} y={190} s={0.78} k="#8E9096" /><path d="M-140 -196 l20 42 l46 6 l-34 32 l8 46 l-40 -22 l-40 22 l8 -46 l-34 -32 l46 -6 Z" transform="translate(0 20)" fill={n > 0 ? A.hex : "#59606E"} strokeWidth={10} /><g opacity={n > 1 ? 1 : 0.3}><Rlj x={170} y={-30} s={0.78} m={5} /><Tx x={170} y={168} s={66} cor="#F4F4F2">5 min</Tx></g></g>;
/** Lista da busca com um item riscado: `n` 0–2. */
export const Rsc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-250} y={-196} width={500} height={392} rx={18} fill="#F4F4F2" /><rect x={-250} y={-196} width={500} height={86} rx={18} fill="#6E86B0" /><Tx y={-136} s={56} cor="#F4F4F2">a busca</Tx>{["3 quartos", "sala escura", "com vaga"].map((a, i) => <g key={a} transform={`translate(0 ${-46 + i * 88})`}><circle cx={-196} cy={-2} r={22} fill={i === 1 && n > 0 ? DS.cor.alerta.hex : A.hex} strokeWidth={8} /><Tx x={34} y={18} s={56} cor={i === 1 && n > 1 ? "#8E9096" : INK}>{a}</Tx>{i === 1 && n > 1 ? <path d="M-140 0 H210" stroke={DS.cor.alerta.hex} strokeWidth={17} /> : null}</g>)}</g>;
/** Ligação franca ao dono: `n` 0–2. */
export const Lgc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Clu x={-190} y={0} s={0.96} r={-6}><circle cy={-40} r={50} fill={DS.apoio.pele[3]} strokeWidth={9} /><path d="M-70 60 Q-70 20 0 20 Q70 20 70 60 Z" fill="#6E7480" strokeWidth={9} /><circle cy={112} r={30} fill={A.hex} strokeWidth={8} /></Clu><g opacity={n > 1 ? 1 : 0.25}><path d="M-40 -130 H290 V60 H60 L10 112 L14 60 H-40 Z" fill="#F4F4F2" /><Tx x={125} y={-46} s={45} cor={INK}>achou a</Tx><Tx x={125} y={20} s={45} cor={INK}>sala escura</Tx></g></g>;
/** Sai da casa, fica com o corretor: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={-190} y={190} s={0.56} k="#59606E" /><path d="M-80 176 H290" stroke="#8E9096" strokeWidth={13} /><Pes x={50 + (n > 0 ? 10 : 0)} y={176} s={0.96} k="#6E7480" p={DS.apoio.pele[1]} /><Pes x={222 + (n > 0 ? 10 : 0)} y={176} s={0.96} k={n > 1 ? A.hex : "#2C3444"} p={DS.apoio.pele[4]} /><path d="M50 -90 Q165 -190 280 -90 m-40 -6 l40 6 l8 -42" fill="none" stroke={A.hex} strokeWidth={19} opacity={n > 1 ? 1 : 0} /></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_cafe - 0.9;
  const t3 = c.t_armario - 1.1;
  const t4 = c.t_relogio - 1.9;
  const t5 = c.p_segundo - 1.1;
  const t6 = c.p_frente - 1.4;
  const t7 = c.v_saida - 0.7;
  const t8 = c.a_calcada - 1.2;
  const t9 = c.a_mercado - 1.0;
  const t10 = c.a_encerra - 0.6;
  const t11 = c.a_elogie - 1.0;
  const t12 = c.a_pergunte - 0.6;
  const t13 = c.a_risque - 0.7;
  const t14 = c.a_varanda - 2.0;
  const t15 = c.a_teatro - 1.3;
  const t16 = c.d_embora - 1.3;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 quarenta", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_gostou, c.h_quarenta], punch: [{ at: c.h_gostou, s: 1.0 }, { at: c.h_quarenta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cfc t={t} m={40 * prog(t, c.h_gostou + 0.2, 1.5, ease.inOut)} n={t > c.h_quarenta - 0.1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="FICOU POR EDUCAÇÃO" cor="red" size={66} />,
    },
    {
      id: "2 cafe", a: t2, b: t3, clima: "memoria", vin: 0.8, push: 0.015, hits: [c.t_cafe], punch: [{ at: c.t_cafe, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t2 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={98}>Mais um</Tx><Tx y={80} s={98}>cafezinho?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="O DONO CAPRICHOU" size={74} />,
    },
    {
      id: "3 armario", a: t3, b: t4, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_armario], punch: [{ at: c.t_armario, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Arm q={prog(t, c.t_armario - 0.5, 0.8, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="ATÉ O ARMÁRIO" size={84} />,
    },
    {
      id: "4 relogio", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_relogio], punch: [{ at: c.t_relogio, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cfc t={t} m={40} n={t > c.t_relogio - 0.2} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="E ELE, NO RELÓGIO" size={74} />,
    },
    {
      id: "5 segundo", a: t5, b: t6, clima: "dados", vin: 0.8, push: 0.015, hits: [c.p_segundo, c.p_segundo + 0.7], punch: [{ at: c.p_segundo, s: 1.0 }, { at: c.p_segundo + 0.7, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cmd n={(t > c.p_segundo - 0.2 ? 1 : 0) + (t > c.p_segundo + 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="JÁ TINHA DECIDIDO" cor="red" size={70} />,
    },
    {
      id: "6 como", a: t6, b: t7, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.p_frente], punch: [{ at: c.p_frente, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t6 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={88}>Como eu digo</Tx><Tx y={80} s={88}>isso agora?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="NA FRENTE DO DONO" size={70} />,
    },
    {
      id: "7 porta", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.v_saida, c.v_porta], punch: [{ at: c.v_saida, s: 1.0 }, { at: c.v_porta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pta q={prog(t, c.v_porta - 0.6, 0.8, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="VOCÊ ABRE A SAÍDA" cor="green" size={72} />,
    },
    {
      id: "8 calcada", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_calcada, c.a_frase], punch: [{ at: c.a_calcada, s: 1.0 }, { at: c.a_frase, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t8 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={76}>Vamos combinar</Tx><Tx y={80} s={76}>uma frase?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="ANTES DE ENTRAR" cor="green" size={78} />,
    },
    {
      id: "9 mercado", a: t9, b: t10, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_mercado, c.a_essa], punch: [{ at: c.a_mercado, s: 1.0 }, { at: c.a_essa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cod a="e o mercado?" b="não é essa" c={false} n={t > c.a_essa - 0.9 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="FRASE 1 · SAÍDA" cor="red" size={80} />,
    },
    {
      id: "10 encerra", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_encerra], punch: [{ at: c.a_encerra, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t10 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={70}>Obrigado por</Tx><Tx y={80} s={70}>receber a gente!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="VOCÊ ENCERRA" cor="green" size={92} />,
    },
    {
      id: "11 elogio", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_elogie, c.a_cinco], punch: [{ at: c.a_elogie, s: 1.0 }, { at: c.a_cinco, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Elg n={(t > c.a_elogie - 0.1 ? 1 : 0) + (t > c.a_cinco - 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="ELOGIO DE VERDADE" size={72} />,
    },
    {
      id: "12 pergunta", a: t12, b: t13, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.a_pergunte], punch: [{ at: c.a_pergunte, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t12 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={84}>O que foi que</Tx><Tx y={80} s={84}>não serviu?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="LÁ FORA, PERGUNTE" cor="green" size={72} />,
    },
    {
      id: "13 risca", a: t13, b: t14, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_risque, c.a_risque + 0.5], punch: [{ at: c.a_risque, s: 1.0 }, { at: c.a_risque + 0.5, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rsc n={(t > c.a_risque - 0.5 ? 1 : 0) + (t > c.a_risque ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t13, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="RISQUE DA BUSCA" size={78} />,
    },
    {
      id: "14 varanda", a: t14, b: t15, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_varanda, c.a_gostei], punch: [{ at: c.a_varanda, s: 1.0 }, { at: c.a_gostei, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cod a="a varanda?" b="gostei" c n={t > c.a_gostei - 0.5 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="FRASE 2 · MAIS TEMPO" cor="green" size={64} />,
    },
    {
      id: "15 dono", a: t15, b: t16, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_teatro, c.a_motivo], punch: [{ at: c.a_teatro, s: 1.0 }, { at: c.a_motivo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lgc n={(t > c.a_teatro ? 1 : 0) + (t > c.a_motivo - 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="COM O DONO, A VERDADE" size={58} />,
    },
    {
      id: "16 final", a: t16, b: tFim, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_embora, c.d_voce], punch: [{ at: c.d_embora, s: 1.0 }, { at: c.d_voce, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_embora ? 1 : 0) + (t > c.d_voce - 0.7 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="NÃO SAI DE VOCÊ" cor="green" size={82} />,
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
