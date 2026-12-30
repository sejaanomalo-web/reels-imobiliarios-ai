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
 * ATIVO-D0319-21 — "A caixa da primeira noite" (grade 19/03/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Buquê riscado e rolo de papel → pilha de caixas → três coisas sumidas → flores sem vaso e caixa 17 → balança → papel e sabão → lâmpada, extensão, água, lanche → fita e tesoura → preço → cartão com três telefones → véspera → abra esta primeiro → flor murcha → churrasco.
 * Situação de exemplo, objetos ilustrativos. Fontes na Parte A do roteiro.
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
/** Pessoa chapada (~160 × 280, base em 0). */
const Pes: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle cy={-226} r={54} fill={DS.apoio.pele[0]} /><path d="M-78 0 V-90 Q-78 -160 0 -160 Q78 -160 78 -90 V0 Z" fill={cor} /></g>;
/** Buquê (~230 × 330, centro em 0): `m` 0–1 murcha. */
const Flo: React.FC<{ x: number; y: number; s?: number; m?: number }> = ({ x, y, s = 1, m = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{([[-66, -84, -26], [66, -84, 26], [0, -124, 0]] as [number, number, number][]).map(([a, b, r], i) => <g key={i} transform={`translate(${a * (1 + 0.5 * m)} ${b + 86 * m}) rotate(${r + (i === 1 ? 70 : i ? 40 : -70) * m})`}>{[0, 72, 144, 216, 288].map((k) => <circle key={k} cx={30 * Math.sin((k * Math.PI) / 180)} cy={-30 * Math.cos((k * Math.PI) / 180)} r={25 - 6 * m} fill={m > 0.5 ? "#8E9096" : i === 2 ? "#F4F4F2" : DS.cor.alerta.hex} strokeWidth={9} />)}<circle r={17} fill="#59606E" strokeWidth={7} /></g>)}<path d="M-92 -18 H92 L34 160 H-34 Z" fill="#C9CDD4" /><path d="M-54 82 H54" stroke={INK} strokeWidth={16} /></g>;
/** Rolo de papel higiênico (~200 × 200, centro em 0). */
const Rol: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-86 -56 V70 Q-86 104 0 104 Q86 104 86 70 V-56 Z" fill="#F4F4F2" /><path d="M86 -40 H128 V96 l-14 -12 l-14 12 l-14 -12" fill="#F4F4F2" strokeWidth={11} /><ellipse cy={-56} rx={86} ry={38} fill="#F4F4F2" /><ellipse cy={-56} rx={30} ry={13} fill={INK} strokeWidth={0} /></g>;
/** Caixa de papelão fechada (`w` × 150, base em 0) com rótulo. */
const Cax: React.FC<{ x: number; y: number; w?: number; h?: number; s?: number; cor?: string; tx?: string; sz?: number }> = ({ x, y, w = 200, h = 150, s = 1, cor = "#C9CDD4", tx, sz = 60 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-w / 2} y={-h} width={w} height={h} rx={8} fill={cor} /><path d={`M${-w / 2} ${-h + 34} H${w / 2}`} strokeWidth={9} /><path d={`M0 ${-h} V${-h + 34}`} strokeWidth={18} />{tx ? <Tx y={-h / 2 + 36} s={sz} cor={INK}>{tx}</Tx> : null}</g>;
/** Lâmpada (~100 × 150, centro em 0). */
const Lmp: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-26 40 Q-60 6 -54 -30 A54 54 0 0 1 54 -30 Q60 6 26 40 Z" fill="#F4F4F2" /><path d="M-26 40 H26 V74 H-26 Z" fill="#8E9096" /></g>;
/** Buquê riscado × rolo de papel (`n` 0–2). */
export const Bxr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 1 ? 0.6 : 1}><Flo x={-186} y={10} s={1.06} />{n > 0 ? <path d="M-320 160 L-52 -168" stroke={DS.cor.alerta.hex} strokeWidth={30} /> : null}</g><g transform={`translate(172 0) scale(${n > 1 ? 1 : 0.8})`} opacity={n > 1 ? 1 : 0.35}><circle r={176} fill={n > 1 ? A.hex : "#59606E"} /><Rol x={-14} y={-8} s={1.12} /></g></g>;
/** Pilha de caixas na sala (`n` 0–6). */
export const Pil: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-345 186 H345" stroke="#8E9096" strokeWidth={14} />{([[-226, 180, 210], [0, 180, 220], [224, 180, 206], [-118, 48, 200], [108, 48, 206], [-6, -84, 190]] as [number, number, number][]).map(([x, y, w], i) => n > i ? <Cax key={i} x={x} y={y} w={w} h={126} cor={i % 2 ? "#8E9096" : "#C9CDD4"} /> : null)}</g>;
/** Três coisas que ninguém acha (`n` 0–3). */
export const Sum: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["sabonete", "toalha", "tomada"].map((a, i) => { const on = n > i; return <g key={a} transform={`translate(${-230 + i * 230} 0)`} opacity={on ? 1 : 0.45}><rect x={-106} y={-190} width={212} height={375} rx={24} fill="#59606E" /><g opacity={0.95}>{i === 0 ? <g transform="translate(0 -66)"><rect x={-72} y={-40} width={144} height={88} rx={38} fill="#F4F4F2" /><path d="M-34 4 H34" stroke="#C9CDD4" strokeWidth={12} /></g> : i === 1 ? <g transform="translate(0 -66)"><path d="M-62 -72 H62 V72 H-62 Z" fill="#F4F4F2" /><path d="M-62 36 H62 M-62 10 H62" stroke="#8E9096" strokeWidth={11} /></g> : <g transform="translate(0 -66)"><rect x={-44} y={-64} width={88} height={78} rx={14} fill="#F4F4F2" /><path d="M-18 -64 V-92 M18 -64 V-92 M0 14 V44 Q0 68 34 68" fill="none" stroke="#F4F4F2" strokeWidth={13} /></g>}</g><circle cy={100} r={56} fill={on ? DS.cor.alerta.hex : "#8E9096"} strokeWidth={11} /><Tx y={128} s={84} cor={INK}>?</Tx></g>; })}</g>;
/** Flores sem vaso e a caixa 17: `n` 0–2. */
export const Vso: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-190 -10) rotate(-16)"><Flo x={0} y={0} s={0.98} /></g><path d="M-345 186 H345" stroke="#8E9096" strokeWidth={14} /><Cax x={180} y={180} w={280} h={210} cor={n > 1 ? A.hex : "#C9CDD4"} tx={n > 1 ? "17" : "?"} sz={130} /><g transform={`translate(180 ${-120}) scale(${n > 0 ? 1 : 0.8})`} opacity={n > 0 ? 1 : 0.4}><path d="M-44 -72 H44 Q30 -44 52 -10 Q70 30 40 66 H-40 Q-70 30 -52 -10 Q-30 -44 -44 -72 Z" fill="none" stroke="#F4F4F2" strokeWidth={14} strokeDasharray="22 16" /></g></g>;
/** Balança: bonito × resolve; `p` 0–1 inclina para o rolo. */
export const Blz: React.FC<{ p: number }> = ({ p }) => { const g = -7 + 15 * p, d = 40 * p - 16; return <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M0 -90 V178 M-90 184 H90" stroke="#C9CDD4" strokeWidth={24} /><g transform={`translate(0 -90) rotate(${g})`}><path d="M-230 0 H230" stroke="#C9CDD4" strokeWidth={22} /><circle r={20} fill="#C9CDD4" /></g><g transform={`translate(-226 ${-50 - d})`}><Flo x={0} y={0} s={0.62} /><path d="M-104 104 H104 L70 146 H-70 Z" fill="#8E9096" /></g><g transform={`translate(226 ${-28 + d})`}><Rol x={-8} y={24} s={0.74} /><path d="M-104 104 H104 L70 146 H-70 Z" fill={p > 0.5 ? A.hex : "#8E9096"} /></g></g>; };
/** Caixa aberta recebendo papel e sabão (`p`, `q` 0–1 caem). */
export const Abr: React.FC<{ p: number; q: number }> = ({ p, q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{p > 0.02 ? <Rol x={-76} y={-250 + 220 * p} s={0.86} /> : null}{q > 0.02 ? <g transform={`translate(92 ${-230 + 214 * q})`}><rect x={-76} y={-46} width={152} height={94} rx={40} fill="#C9CDD4" /><path d="M-36 0 H36" stroke="#8E9096" strokeWidth={12} /></g> : null}<path d="M-220 30 L-320 -40 M220 30 L320 -40" stroke="#8E9096" strokeWidth={26} /><rect x={-220} y={28} width={440} height={158} rx={10} fill={A.hex} /><Tx y={134} s={66} cor={INK}>1ª noite</Tx></g>;
/** Quatro itens (`n` 0–4). */
export const Itn: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["lâmpada", "extensão", "água", "lanche"].map((a, i) => { const on = n > i; return <g key={a} transform={`translate(${-172 + (i % 2) * 344} ${-102 + Math.floor(i / 2) * 202})`} opacity={on ? 1 : 0.4}><rect x={-164} y={-94} width={328} height={186} rx={24} fill={on ? "#F4F4F2" : "#8E9096"} /><g transform="translate(-100 0) scale(0.82)">{i === 0 ? <Lmp x={0} y={-6} /> : i === 1 ? <g><rect x={-50} y={-30} width={100} height={60} rx={14} fill="#C9CDD4" /><circle cx={-20} r={8} fill={INK} strokeWidth={0} /><circle cx={20} r={8} fill={INK} strokeWidth={0} /><path d="M50 0 Q76 0 66 40 T10 66 H-44" fill="none" strokeWidth={11} /></g> : i === 2 ? <g><path d="M-26 -78 H10 V-50 Q32 -34 32 -8 V72 H-48 V-8 Q-48 -34 -26 -50 Z" fill="#C9CDD4" /><path d="M-48 14 H32" strokeWidth={9} /></g> : <g><path d="M-58 -6 Q-58 -58 0 -58 Q58 -58 58 -6 Z" fill="#C9CDD4" /><path d="M-62 14 H62" stroke={DS.cor.alerta.hex} strokeWidth={18} /><path d="M-58 34 H58 V56 H-58 Z" fill="#C9CDD4" /></g>}</g><Tx x={52} y={16} s={a.length > 6 ? 42 : 50} cor={INK}>{a}</Tx></g>; })}</g>;
/** Fita e tesoura: `p` 0–1 corta a fita da caixa. */
export const Tes: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Cax x={0} y={186} w={560} h={150} cor="#C9CDD4" /><path d={`M${-250 + 250 * p} -20 H250`} stroke="#F4F4F2" strokeWidth={34} /><g transform={`translate(${-250 + 260 * p} -40)`}><g transform={`rotate(${-20 - 10 * Math.sin(p * 18)})`}><path d="M0 0 L150 -10" stroke="#F4F4F2" strokeWidth={22} /><circle cx={-46} cy={26} r={34} fill="none" stroke={A.hex} strokeWidth={20} /></g><g transform={`rotate(${20 + 10 * Math.sin(p * 18)})`}><path d="M0 0 L150 10" stroke="#F4F4F2" strokeWidth={22} /><circle cx={-46} cy={-26} r={34} fill="none" stroke={A.hex} strokeWidth={20} /></g><circle r={11} fill={INK} strokeWidth={0} /></g><g transform="translate(230 -128)"><circle r={66} fill="#8E9096" /><circle r={30} fill={INK} strokeWidth={0} /></g></g>;
/** Preço: buquê × caixa (`p` 0–1). */
export const Prc: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-180 0)"><rect x={-160} y={-195} width={320} height={384} rx={26} fill="#59606E" /><Flo x={0} y={-36} s={0.78} /><Tx y={156} s={78} cor={DS.cor.alerta.hex}>$$$</Tx></g><g transform="translate(180 0)" opacity={0.45 + 0.55 * p}><rect x={-160} y={-195} width={320} height={384} rx={26} fill="#59606E" /><Cax x={0} y={56} w={230} h={170} cor={p > 0.5 ? A.hex : "#C9CDD4"} tx="1ª" sz={76} /><Tx y={156} s={78} cor={p > 0.5 ? A.hex : "#F4F4F2"}>$</Tx></g></g>;
/** Cartão com três telefones (`n` 0–3). */
export const Tre: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-330} y={-198} width={660} height={388} rx={28} fill="#F4F4F2" />{["portaria", "encanador", "eu"].map((a, i) => { const on = n > i; return <g key={a} transform={`translate(0 ${-126 + i * 122})`} opacity={on ? 1 : 0.4}><circle cx={-248} r={46} fill={on ? A.hex : "#C9CDD4"} strokeWidth={10} /><path d="M-266 -18 q-8 30 30 38 l10 -14 l-14 -10 l-7 6 q-8 -5 -10 -13 l8 -5 l-6 -16 Z" fill={INK} strokeWidth={3} /><Tx x={-6} y={20} s={58} cor={INK}>{a}</Tx><path d="M190 0 H280" stroke="#C9CDD4" strokeWidth={20} /></g>; })}</g>;
/** Véspera: ontem a caixa, hoje o caminhão (`p` 0–1). */
export const Vsp: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["véspera", "mudança"].map((a, i) => <g key={a} transform={`translate(${-180 + i * 360} 0)`}><rect x={-162} y={-190} width={324} height={378} rx={24} fill={i || p < 0.5 ? "#F4F4F2" : A.hex} /><path d="M-162 -110 H162" strokeWidth={12} />{[-80, 80].map((x) => <path key={x} d={`M${x} -210 V-168`} strokeWidth={20} />)}<Tx y={-126} s={46} cor={INK}>{a}</Tx>{i ? <g transform="translate(0 110) scale(0.86)"><path d="M-140 -140 H40 V20 H-140 Z M40 -90 H100 L140 -30 V20 H40 Z" fill="#C9CDD4" /><circle cx={-84} cy={26} r={28} fill={INK} strokeWidth={0} /><circle cx={84} cy={26} r={28} fill={INK} strokeWidth={0} /></g> : <g transform={`translate(0 ${130 - 26 * (1 - p)})`}><Cax x={0} y={0} w={210} h={150} cor="#F4F4F2" tx="1ª" sz={72} /></g>}</g>)}</g>;
/** Tampa com a frase (`n` 0–2 linhas). */
export const Tmp: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-340} y={-200} width={680} height={390} rx={14} fill={A.hex} /><path d="M-340 -4 H-250 M250 -4 H340" strokeWidth={30} /><g opacity={n > 0 ? 1 : 0.28}><Tx y={-34} s={104} cor={INK}>{"ABRA ESTA"}</Tx></g><g opacity={n > 1 ? 1 : 0.28}><Tx y={92} s={104} cor={INK}>{"PRIMEIRO"}</Tx></g></g>;
/** Vaso com a flor murchando (`m` 0–1). */
export const Mur: React.FC<{ m: number }> = ({ m }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-345 186 H345" stroke="#8E9096" strokeWidth={14} /><Flo x={-120} y={24} s={1.12} m={m} /><g transform="translate(196 -20)"><rect x={-128} y={-130} width={256} height={250} rx={20} fill="#F4F4F2" /><path d="M-128 -66 H128" strokeWidth={11} /><Tx y={56} s={104} cor={m > 0.5 ? DS.cor.alerta.hex : INK}>sex</Tx></g></g>;
/** Turma no churrasco falando da caixa (`p` 0–1). */
export const Chu: React.FC<{ p: number; t: number }> = ({ p, t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-345 190 H345" stroke="#8E9096" strokeWidth={14} />{([[-280, "#8E9096"], [-150, "#C9CDD4"], [272, "#6E7480"]] as [number, string][]).map(([x, k]) => <Pes key={x} x={x} y={184} s={0.92} cor={k} />)}<g transform="translate(84 184)"><path d="M-60 -78 L-84 0 M60 -78 L84 0" strokeWidth={16} /><path d="M-104 -134 H104 Q96 -66 0 -66 Q-96 -66 -104 -134 Z" fill="#59606E" /><path d="M-70 -150 H-16 M14 -150 H70" stroke={DS.cor.alerta.hex} strokeWidth={24} />{[0, 1, 2].map((i) => <path key={i} d={`M${-46 + i * 46} ${-176 - ((t * 40 + i * 14) % 34)} q14 -14 0 -30`} fill="none" stroke="#C9CDD4" strokeWidth={10} opacity={0.7} />)}</g><g transform={`translate(-130 -146) scale(${p})`}><path d="M-190 -54 H190 V44 H-40 L-70 82 L-76 44 H-190 Z" fill={A.hex} /><Tx y={16} s={50} cor={INK}>aquela caixa!</Tx></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_encaixotado - 1.1;
  const t3 = c.t_sabonete - 0.75;
  const t4 = c.p_vaso - 1.8;
  const t5 = c.v_bonito - 1.65;
  const t6 = c.a_monte - 0.35;
  const t7 = c.a_lampada - 0.45;
  const t8 = c.a_tesoura - 0.4;
  const t9 = c.a_barato - 1.5;
  const t10 = c.a_cartao - 1.2;
  const t11 = c.a_vespera - 0.85;
  const t12 = c.a_tampa - 0.5;
  const t13 = c.d_murcham - 0.85;
  const t14 = c.d_churrasco - 1.9;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 papel", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_comprou, c.h_flores, c.h_papel], punch: [{ at: c.h_comprou, s: 1.0 }, { at: c.h_flores, s: 1.0 }, { at: c.h_papel, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Bxr n={(t > c.h_flores - 0.35 ? 1 : 0) + (t > c.h_papel - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="NÃO MANDE FLORES" cor="red" size={66} />,
    },
    {
      id: "2 caixas", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_encaixotado], punch: [{ at: c.t_encaixotado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pil n={[0, 1, 2, 3, 4, 5].filter((i) => t > t2 + 0.1 + i * 0.13).length} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="PRIMEIRA NOITE" size={78} />,
    },
    {
      id: "3 sumiu", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_sabonete, c.t_carregador], punch: [{ at: c.t_sabonete, s: 1.0 }, { at: c.t_carregador, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sum n={(t > c.t_sabonete - 0.35 ? 1 : 0) + (t > c.t_sabonete + 0.45 ? 1 : 0) + (t > c.t_carregador - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="CADÊ?" cor="red" size={96} />,
    },
    {
      id: "4 dezessete", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_vaso, c.p_dezessete], punch: [{ at: c.p_vaso, s: 1.0 }, { at: c.p_dezessete, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Vso n={(t > c.p_vaso - 0.35 ? 1 : 0) + (t > c.p_dezessete - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="E O VASO?" size={88} />,
    },
    {
      id: "5 resolve", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_bonito, c.v_resolve], punch: [{ at: c.v_bonito, s: 1.0 }, { at: c.v_resolve, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Blz p={prog(t, c.v_resolve - 0.5, 0.6, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t5, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="BONITO × ÚTIL" size={78} />,
    },
    {
      id: "6 monte", a: t6, b: t7, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_monte], punch: [{ at: c.a_monte, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Abr p={prog(t, c.a_monte + 0.55, 0.4, ease.in)} q={prog(t, c.a_monte + 1.05, 0.4, ease.in)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="MONTE A CAIXA" cor="green" size={78} />,
    },
    {
      id: "7 itens", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_lampada, c.a_lanche], punch: [{ at: c.a_lampada, s: 1.0 }, { at: c.a_lanche, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Itn n={(t > c.a_lampada - 0.35 ? 1 : 0) + (t > c.a_lampada + 0.5 ? 1 : 0) + (t > c.a_lampada + 1.25 ? 1 : 0) + (t > c.a_lanche - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="O QUE VAI DENTRO" size={66} />,
    },
    {
      id: "8 tesoura", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_tesoura], punch: [{ at: c.a_tesoura, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tes p={prog(t, c.a_tesoura + 0.05, 1.2, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="E ABRE O RESTO" cor="green" size={72} />,
    },
    {
      id: "9 barato", a: t9, b: t10, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_barato], punch: [{ at: c.a_barato, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prc p={prog(t, c.a_barato - 0.4, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="CUSTA MENOS" cor="green" size={80} />,
    },
    {
      id: "10 cartao", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_cartao, c.a_encanador], punch: [{ at: c.a_cartao, s: 1.0 }, { at: c.a_encanador, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tre n={(t > c.a_encanador - 1.15 ? 1 : 0) + (t > c.a_encanador - 0.35 ? 1 : 0) + (t > c.a_encanador + 0.45 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="3 TELEFONES" cor="green" size={84} />,
    },
    {
      id: "11 vespera", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_vespera], punch: [{ at: c.a_vespera, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Vsp p={prog(t, c.a_vespera - 0.4, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="UM DIA ANTES" size={80} />,
    },
    {
      id: "12 tampa", a: t12, b: t13, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_tampa], punch: [{ at: c.a_tampa, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={664}><Tmp n={(t > c.a_tampa + 0.95 ? 1 : 0) + (t > c.a_tampa + 1.5 ? 1 : 0)} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="NA TAMPA, GRANDE" cor="green" size={68} />,
    },
    {
      id: "13 murcha", a: t13, b: t14, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.d_murcham], punch: [{ at: c.d_murcham, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mur m={prog(t, c.d_murcham - 0.3, 0.9, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="AS FLORES" cor="red" size={88} />,
    },
    {
      id: "14 churrasco", a: t14, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_churrasco], punch: [{ at: c.d_churrasco, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Chu p={prog(t, t14 + 0.45, 0.25, ease.out)} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="O QUE FICA" cor="green" size={86} />,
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
