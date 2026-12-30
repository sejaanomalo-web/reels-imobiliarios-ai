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
 * ATIVO-D0316-10 — "O condomínio barato que saiu caro" (grade 16/03/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Duas etiquetas → escolheu a menor → três contas por fora → soma maior → prédio com tudo dentro → anúncio que não diz → a lista compara → boleto marcado → soma → frase no anúncio → lado a lado → tamanho da família → etiqueta e boleto.
 * Valores de exemplo. Fontes na Parte A do roteiro.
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
/** Ícone de conta: 0 água, 1 gás, 2 internet, 3 portaria (~90 px, centro em 0). */
const Ict: React.FC<{ i: number; x?: number; y?: number; s?: number; cor?: string }> = ({ i, x = 0, y = 0, s = 1, cor = INK }) => <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={cor} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round">{i === 0 ? <path d="M0 -42 Q34 0 34 18 A34 34 0 1 1 -34 18 Q-34 0 0 -42 Z" fill={cor} /> : i === 1 ? <path d="M4 -44 Q40 -6 32 24 Q20 48 0 48 Q-28 46 -32 18 Q-32 0 -14 -16 Q-8 0 2 2 Q12 -20 4 -44 Z" fill={cor} /> : i === 2 ? <><path d="M-44 -10 Q0 -48 44 -10 M-26 12 Q0 -10 26 12" /><circle cy={34} r={8} fill={cor} /></> : <><circle cy={-20} r={20} fill={cor} /><path d="M-36 44 V26 Q-36 8 0 8 Q36 8 36 26 V44 Z" fill={cor} /></>}</g>;
/** Etiqueta de condomínio (320 × 330, centro em 0). */
const Etq: React.FC<{ x: number; v: string; cor?: string; s?: number }> = ({ x, v, cor = "#F4F4F2", s = 1 }) => <g transform={`translate(${x} 0) scale(${s})`}><path d="M-156 -84 L-70 -178 H70 L156 -84 V170 H-156 Z" fill={cor} /><circle cy={-126} r={22} fill={INK} strokeWidth={0} /><Tx y={-18} s={46} cor={INK}>condomínio</Tx><Tx y={96} s={76} cor={INK}>{v}</Tx></g>;
/** Duas etiquetas: `e` 0–1 marca a escolhida (a de 600). */
export const Eqs: React.FC<{ e: number }> = ({ e }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Etq x={-178} v="R$ 600" cor={e > 0.5 ? A.hex : "#F4F4F2"} s={1 + 0.05 * e} /><g opacity={1 - 0.45 * e}><Etq x={178} v="R$ 900" /></g>{e > 0.5 ? <g transform="translate(-42 -150)"><circle r={50} fill="#F4F4F2" /><path d="M-22 2 L-4 20 L26 -18" fill="none" strokeWidth={16} /></g> : null}</g>;
/** Escolheu e pagou mais: seta subindo ao lado da etiqueta (`p` 0–1). */
export const Mai: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Etq x={-178} v="R$ 600" cor="#C9CDD4" /><g transform="translate(170 0)"><path d={`M0 170 V${120 - 210 * p}`} stroke={DS.cor.alerta.hex} strokeWidth={62} /><path d={`M-88 ${110 - 210 * p} L0 ${20 - 210 * p} L88 ${110 - 210 * p} Z`} fill={DS.cor.alerta.hex} /></g></g>;
/** Contas que chegam por fora (`n` 0–3). */
export const Cta: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Etq x={-205} v="R$ 600" cor={A.hex} s={0.86} />{["água", "gás", "internet"].map((a, i) => { const on = n > i; return <g key={a} transform={`translate(${on ? 145 : 175} ${-134 + i * 134})`} opacity={on ? 1 : 0.25}><rect x={-195} y={-56} width={390} height={112} rx={24} fill={on ? "#F4F4F2" : "#59606E"} /><Ict i={i} x={-134} s={0.82} cor={on ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx x={52} y={20} s={60} cor={on ? INK : "#C9CDD4"}>{a}</Tx></g>; })}</g>;
/** Barras: por fora empilha até 950 (`p` 0–1) ao lado de 900. */
export const Bar: React.FC<{ p: number }> = ({ p }) => { const h = 200 + 120 * p; return <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-330 178 H330" stroke="#8E9096" strokeWidth={14} /><rect x={-270} y={178 - 200} width={200} height={200} fill={A.hex} />{p > 0.03 ? <rect x={-270} y={178 - h} width={200} height={h - 200} fill={DS.cor.alerta.hex} /> : null}<rect x={70} y={-122} width={200} height={300} fill="#F4F4F2" /><Tx x={-170} y={104} s={66} cor={INK}>600</Tx><Tx x={-170} y={-168} s={78} cor={p > 0.9 ? DS.cor.alerta.hex : "#8E9096"}>{String(600 + Math.round(35 * p) * 10)}</Tx><Tx x={170} y={-148} s={78} cor="#F4F4F2">900</Tx></g>; };
/** Prédio de 900 com as três contas dentro (`n` 0–3). */
export const Den: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-230} y={-190} width={460} height={380} rx={14} fill="#F4F4F2" /><path d="M-262 -190 H262" strokeWidth={26} />{["água", "gás", "internet"].map((a, i) => { const on = n > i; return <g key={a} transform={`translate(0 ${-112 + i * 116})`}><rect x={-196} y={-46} width={392} height={92} rx={18} fill={on ? A.hex : "#C9CDD4"} strokeWidth={9} /><Ict i={i} x={-140} s={0.68} /><Tx x={48} y={18} s={54} cor={INK}>{a}</Tx></g>; })}</g>;
/** Anúncio de apartamento: `f` 0 = sem dizer nada, 1 = com a frase certa. */
export const Anc: React.FC<{ f: number }> = ({ f }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-335} y={-205} width={670} height={400} rx={28} fill="#F4F4F2" /><rect x={-308} y={-178} width={190} height={346} rx={18} fill="#8E9096" strokeWidth={9} /><path d="M-280 140 V-90 H-146 V140 Z" fill="#C9CDD4" strokeWidth={9} />{[0, 1, 2, 3].map((i) => <rect key={i} x={-262 + (i % 2) * 58} y={-66 + Math.floor(i / 2) * 78} width={40} height={48} fill={INK} strokeWidth={0} />)}<Tx x={110} y={-118} s={56} cor={INK}>condomínio</Tx><Tx x={110} y={-22} s={84} cor={INK}>R$ 900</Tx>{f > 0.4 ? <g opacity={f}><rect x={-88} y={20} width={396} height={146} rx={22} fill={A.hex} strokeWidth={10} /><Tx x={110} y={80} s={50} cor={INK}>com água e</Tx><Tx x={110} y={140} s={50} cor={INK}>gás incluídos</Tx></g> : <g><rect x={-88} y={20} width={396} height={146} rx={22} fill="none" stroke={DS.cor.alerta.hex} strokeWidth={11} strokeDasharray="26 20" /><Tx x={110} y={126} s={96} cor={DS.cor.alerta.hex}>?</Tx></g>}</g>;
/** Número sozinho riscado → lista do que ele paga: `r` risco, `n` 0–4 itens. */
export const Lst: React.FC<{ r: number; n: number }> = ({ r, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 0.55 : 1}><Etq x={-190} v="R$ ?" cor="#C9CDD4" />{r > 0.03 ? <path d={`M-330 150 L${-330 + 280 * r} ${150 - 290 * r}`} stroke={DS.cor.alerta.hex} strokeWidth={26} /> : null}</g><rect x={20} y={-200} width={325} height={390} rx={24} fill={n > 0 ? "#F4F4F2" : "#59606E"} />{["água", "gás", "internet", "portaria"].map((a, i) => { const on = n > i; return <g key={a} transform={`translate(182 ${-142 + i * 92})`} opacity={on ? 1 : 0.35}><circle cx={-112} cy={0} r={27} fill={on ? A.hex : "#C9CDD4"} strokeWidth={9} />{on ? <path d="M-124 1 l9 10 l17 -21" fill="none" strokeWidth={8} /> : null}<Tx x={32} y={17} s={49} cor={on ? INK : "#C9CDD4"}>{a}</Tx></g>; })}</g>;
/** Boleto inteiro: `g` 0–1 abre as páginas; `n` 0–3 itens marcados. */
export const Bol: React.FC<{ g: number; n: number }> = ({ g, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[2, 1].map((k) => <rect key={k} x={-230 + k * 42 * g} y={-200 + k * 14 * g} width={440} height={380} rx={22} fill={k === 2 ? "#8E9096" : "#C9CDD4"} />)}<rect x={-250} y={-200} width={440} height={390} rx={22} fill="#F4F4F2" /><Tx x={-30} y={-124} s={64} cor={INK}>boleto</Tx><path d="M-222 -92 H162" stroke="#C9CDD4" strokeWidth={12} />{["água", "gás", "portaria"].map((a, i) => { const on = n > i; return <g key={a} transform={`translate(-30 ${-34 + i * 86})`}><rect x={-192} y={-36} width={384} height={72} rx={16} fill={on ? A.hex : "#C9CDD4"} strokeWidth={8} /><Ict i={i === 2 ? 3 : i} x={-140} s={0.5} /><Tx x={42} y={17} s={50} cor={INK}>{a}</Tx></g>; })}</g>;
/** Dentro + por fora = total (`n` 0–3). */
export const Som: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["dentro", "#F4F4F2"], ["por fora", DS.cor.alerta.hex], ["custo real", A.hex]] as [string, string][]).map(([a, k], i) => { const on = n > i; return <g key={a} transform={`translate(0 ${-138 + i * 138})`} opacity={on ? 1 : 0.3}><Tx x={-262} y={34} s={104} cor="#F4F4F2">{["", "+", "="][i]}</Tx><rect x={-190} y={-56} width={480} height={112} rx={28} fill={on ? k : "#59606E"} /><Tx x={50} y={24} s={70} cor={on ? INK : "#C9CDD4"}>{a}</Tx></g>; })}</g>;
/** Duas somas lado a lado (`n` 0–2). */
export const Lad: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["imóvel 1", "R$ 950", DS.cor.alerta.hex], ["imóvel 2", "R$ 900", A.hex]] as [string, string, string][]).map(([a, v, k], i) => { const on = n > i; return <g key={a} transform={`translate(${-178 + i * 356} 0)`} opacity={on ? 1 : 0.35}><rect x={-162} y={-195} width={324} height={385} rx={26} fill="#F4F4F2" /><path d="M-70 -30 V-122 L0 -172 L70 -122 V-30 Z" fill="#8E9096" strokeWidth={10} /><rect x={-20} y={-78} width={40} height={48} fill={INK} strokeWidth={0} /><Tx y={40} s={52} cor={INK}>{a}</Tx><rect x={-138} y={66} width={276} height={100} rx={22} fill={on ? k : "#C9CDD4"} strokeWidth={10} /><Tx y={138} s={62} cor={INK}>{v}</Tx></g>; })}</g>;
/** Família e conta de água: `p` 0–1 aumenta a família e a gota. */
export const Fmi: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2, 3].map((i) => { const on = i === 0 || p * 3 > i - 0.4, h = [1, 1, 0.72, 0.6][i]; return on ? <g key={i} transform={`translate(${-285 + i * 108} 176) scale(${h})`}><circle cy={-226} r={48} fill={DS.apoio.pele[0]} /><path d="M-66 0 V-90 Q-66 -160 0 -160 Q66 -160 66 -90 V0 Z" fill={["#2F3E6E", "#8E9096", "#6E7480", "#C9CDD4"][i]} /></g> : null; })}<g transform={`translate(228 ${30}) scale(${1.5 + 1.7 * p})`}><path d="M0 -42 Q34 0 34 18 A34 34 0 1 1 -34 18 Q-34 0 0 -42 Z" fill="#F4F4F2" strokeWidth={8} /></g><Tx x={228} y={84} s={72 + 36 * p} cor={INK}>$</Tx></g>;
/** Etiqueta pequena e boleto grande: `p` 0–1 cresce o boleto. */
export const Fnl: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-60 70)"><Etq x={-165} v="R$ 600" cor={A.hex} s={0.72} /></g><g transform={`translate(150 ${190 - 195 * (0.45 + 0.55 * p)}) scale(${0.45 + 0.55 * p})`}><rect x={-170} y={-200} width={340} height={395} rx={24} fill="#F4F4F2" /><rect x={-170} y={-200} width={340} height={92} rx={22} fill={DS.cor.alerta.hex} /><Tx y={-134} s={56} cor={INK}>boleto</Tx><path d="M-120 -62 H120 M-120 -18 H90 M-120 26 H110" stroke="#C9CDD4" strokeWidth={16} /><Tx y={148} s={84} cor={INK}>R$ 950</Tx></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_mais - 1.0;
  const t3 = c.t_separada - 1.6;
  const t4 = c.t_mes - 0.6;
  const t5 = c.p_dentro - 1.1;
  const t6 = c.p_corretor - 1.5;
  const t7 = c.v_sozinho - 1.6;
  const t8 = c.a_boleto - 1.6;
  const t9 = c.a_fora - 1.7;
  const t10 = c.a_soma + 0.5;
  const t11 = c.a_somas - 2.4;
  const t12 = c.a_familia - 2.6;
  const t13 = c.d_barato - 0.45;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 duas etiquetas", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_novecentos], punch: [{ at: c.h_novecentos, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Eqs e={prog(t, c.h_novecentos + 1.0, 0.25, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="QUAL É MAIS BARATO?" size={64} />,
    },
    {
      id: "2 pagou mais", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.h_mais], punch: [{ at: c.h_mais, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mai p={prog(t, c.h_mais - 0.5, 0.45, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="PAGOU MAIS" cor="red" size={82} />,
      flash: c.h_mais,
    },
    {
      id: "3 por fora", a: t3, b: t4, clima: "dados", vin: 0.8, push: 0.015, hits: [c.t_separada, c.t_internet], punch: [{ at: c.t_separada, s: 1.0 }, { at: c.t_internet, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cta n={(t > c.t_separada - 0.5 ? 1 : 0) + (t > c.t_internet - 0.95 ? 1 : 0) + (t > c.t_internet - 0.15 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="VEM POR FORA" cor="red" size={76} />,
    },
    {
      id: "4 soma", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_mes], punch: [{ at: c.t_mes, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Bar p={prog(t, c.t_mes, 1.7, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="NO FIM DO MÊS" cor="red" size={72} />,
    },
    {
      id: "5 tudo dentro", a: t5, b: t6, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.p_dentro], punch: [{ at: c.p_dentro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Den n={[0, 1, 2].filter((i) => t > c.p_dentro - 0.5 + i * 0.2).length} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="NO DE NOVECENTOS" cor="green" size={62} />,
    },
    {
      id: "6 anuncio calado", a: t6, b: t7, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_corretor], punch: [{ at: c.p_corretor, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Anc f={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="NINGUÉM AVISOU" cor="red" size={70} />,
    },
    {
      id: "7 a lista", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_sozinho, c.v_lista], punch: [{ at: c.v_sozinho, s: 1.0 }, { at: c.v_lista, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lst r={prog(t, c.v_sozinho - 0.2, 0.35)} n={[0, 1, 2, 3].filter((i) => t > c.v_lista - 0.35 + i * 0.25).length} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="COMPARE A LISTA" cor="green" size={68} />,
    },
    {
      id: "8 boleto", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_boleto, c.a_marque], punch: [{ at: c.a_boleto, s: 1.0 }, { at: c.a_marque, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Bol g={prog(t, c.a_boleto - 0.3, 0.5, ease.out)} n={(t > c.a_marque + 1.2 ? 1 : 0) + (t > c.a_marque + 1.8 ? 1 : 0) + (t > c.a_marque + 2.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t8, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="PEÇA O BOLETO INTEIRO" cor="green" size={56} />,
    },
    {
      id: "9 soma tudo", a: t9, b: t10, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_fora, c.a_soma], punch: [{ at: c.a_fora, s: 1.0 }, { at: c.a_soma, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Som n={(t > t9 + 0.1 ? 1 : 0) + (t > c.a_fora - 0.4 ? 1 : 0) + (t > c.a_soma - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="FAÇA A SOMA" cor="green" size={80} />,
    },
    {
      id: "10 frase", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_incluidos], punch: [{ at: c.a_incluidos, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Anc f={prog(t, c.a_incluidos - 0.8, 0.35, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="ESCREVA NO ANÚNCIO" cor="green" size={64} />,
    },
    {
      id: "11 lado a lado", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_somas], punch: [{ at: c.a_somas, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lad n={(t > c.a_somas - 0.6 ? 1 : 0) + (t > c.a_somas + 0.1 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="LADO A LADO" size={80} />,
    },
    {
      id: "12 familia", a: t12, b: t13, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_familia], punch: [{ at: c.a_familia, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fmi p={prog(t, c.a_familia - 1.3, 1.2, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="A ÁGUA MUDA" size={80} />,
    },
    {
      id: "13 fim", a: t13, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_barato, c.d_caro], punch: [{ at: c.d_barato, s: 1.0 }, { at: c.d_caro, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t13} x={540} y={664}><Fnl p={prog(t, c.d_caro - 0.25, 0.3, ease.out)} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="OLHE O BOLETO" cor="green" size={74} />,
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
