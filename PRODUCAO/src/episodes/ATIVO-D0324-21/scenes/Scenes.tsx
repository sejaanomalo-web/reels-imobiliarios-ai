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
 * ATIVO-D0324-21 — "O desconto que encolhe" (grade 24/03/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Três degraus iguais → esperar está dando certo → comprador conta os degraus → passo igual × passo menor → limite combinado com o dono → escada de dez, quatro e mil → troca em cada passo → parar no limite → só se for verdade → escada do comprador → igual pede outro, menor avisa.
 * Números inventados para ilustrar. Fontes na Parte A do roteiro.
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
/** Degraus de desconto descendo: `v` valores, `n` quantos já caíram, `k` cor. */
const Deg: React.FC<{ v: [string, number][]; n: number; k: string; s?: number }> = ({ v, n, k, s = 1 }) => { let y = -190; return <g transform={`scale(${s})`}>{v.map(([a, h], i) => { const y0 = y; y += h; return <g key={i} opacity={n > i ? 1 : 0.3}><rect x={-330 + i * 220} y={y0} width={212} height={h - 8} rx={14} fill={n > i ? k : "#C9CDD4"} /><Tx x={-224 + i * 220} y={y0 + h / 2 + 12} s={h > 60 ? 46 : 40} cor={INK}>{a}</Tx></g>; })}</g>; };
/** Três degraus iguais: `n` 0–3; `p` 0–1 mostra a porta sem negócio. */
export const Tri: React.FC<{ n: number; p: number }> = ({ n, p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Deg v={[["− 10 mil", 124], ["− 10 mil", 124], ["− 10 mil", 124]]} n={n} k={DS.cor.alerta.hex} /><g transform={`translate(-150 130) rotate(-7) scale(${1.3 - 0.3 * p})`} opacity={p}><rect x={-184} y={-52} width={368} height={104} rx={18} fill="#F4F4F2" /><Tx y={22} s={60} cor={INK}>não fechou</Tx></g></g>;
/** Esperar dá resultado: relógio e desconto que cai: `n` 0–2; `t` gira o ponteiro. */
export const Rlg: React.FC<{ n: number; t: number }> = ({ n, t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-196 0)"><circle r={146} fill="#F4F4F2" /><path d={`M0 0 L${96 * Math.sin(t * 2.2)} ${-96 * Math.cos(t * 2.2)}`} strokeWidth={20} /><circle r={16} fill={INK} strokeWidth={0} /><path d="M0 -146 V-116 M146 0 H116 M0 146 V116 M-146 0 H-116" strokeWidth={14} /></g><path d="M-26 0 H22 m-20 -20 l20 20 l-20 20" fill="none" stroke="#F4F4F2" strokeWidth={18} />{[0, 1].map((i) => <g key={i} transform={`translate(196 ${-82 + i * 164})`} opacity={n > i ? 1 : 0.35}><rect x={-146} y={-62} width={292} height={124} rx={22} fill={n > i ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx y={22} s={60} cor={INK}>− 10 mil</Tx></g>)}</g>;
/** Olho do comprador contando os degraus: `n` 0–4. */
export const Olh: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(0 -110)"><path d="M-170 0 Q0 -140 170 0 Q0 140 -170 0 Z" fill="#F4F4F2" /><circle cx={n * 14 - 28} r={56} fill={A.hex} /><circle cx={n * 14 - 28} r={24} fill={INK} strokeWidth={0} /></g>{["1", "2", "3", "?"].map((a, i) => <g key={a} transform={`translate(${-255 + i * 170} ${112})`} opacity={n > i ? 1 : 0.35}><rect x={-72} y={-66} width={144} height={140} rx={20} fill={n > i ? (i === 3 ? A.hex : DS.cor.alerta.hex) : "#C9CDD4"} /><Tx y={36} s={96} cor={INK}>{a}</Tx></g>)}</g>;
/** Passo igual × passo menor: `n` 0–2. */
export const Psg: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["tem mais", [96, 96, 96], DS.cor.alerta.hex], ["acabando", [150, 78, 34], A.hex]] as [string, number[], string][]).map(([a, hs, k], j) => { const on = n > j; let y = -190; return <g key={a} transform={`translate(${-180 + j * 360} 0)`} opacity={on ? 1 : 0.4}>{hs.map((h, i) => { const y0 = y; y += h; return <rect key={i} x={-150 + i * 102} y={y0} width={96} height={h - 6} rx={12} fill={on ? k : "#C9CDD4"} />; })}<Tx y={178} s={58} cor="#F4F4F2">{a}</Tx></g>; })}<path d="M0 -190 V186" stroke="#8E9096" strokeWidth={11} /></g>;
/** Papel do limite, combinado com o dono: `p` 0–1. */
export const Lmt: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-290} y={-190} width={580} height={380} rx={22} fill="#F4F4F2" /><Tx y={-104} s={60} cor={INK}>combinado</Tx><path d="M-220 -58 H220" stroke="#C9CDD4" strokeWidth={14} /><g transform={`scale(${0.85 + 0.15 * p})`} opacity={0.35 + 0.65 * p}><rect x={-226} y={-22} width={452} height={124} rx={22} fill={p > 0.5 ? A.hex : "#C9CDD4"} /><Tx y={64} s={72} cor={INK}>limite real</Tx></g><path d="M-190 152 q 26 -44 52 -4 t 52 -8 M40 152 q 26 -44 52 -4 t 52 -8" fill="none" strokeWidth={12} opacity={p} /></g>;
/** Escada que encolhe até o limite: `n` 0–3. */
export const Esd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Deg v={[["− 10 mil", 180], ["− 4 mil", 96], ["− mil", 56]]} n={n} k={A.hex} /><path d="M-336 160 H336" stroke="#F4F4F2" strokeWidth={16} /><Tx x={-226} y={134} s={48} cor="#F4F4F2">limite</Tx></g>;
/** Cada passo pede algo de volta: `n` 0–3. */
export const Trc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-206 0)"><rect x={-130} y={-76} width={260} height={152} rx={24} fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx y={24} s={62} cor={INK}>− 4 mil</Tx></g><path d="M-52 -24 H16 m-20 -20 l20 20 l-20 20 M16 34 H-52 m20 -20 l-20 20 l20 20" fill="none" stroke="#F4F4F2" strokeWidth={15} />{["sinal maior", "data curta"].map((a, i) => <g key={a} transform={`translate(186 ${-86 + i * 172})`} opacity={n > i + 1 ? 1 : 0.38}><rect x={-152} y={-68} width={304} height={136} rx={22} fill={n > i + 1 ? "#F4F4F2" : "#C9CDD4"} /><Tx y={18} s={49} cor={INK}>{a}</Tx></g>)}</g>;
/** Carimbo de verdade: `p` 0–1. */
export const Vrd: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-176} width={600} height={352} rx={26} fill="#F4F4F2" /><Tx y={-76} s={74} cor={INK}>é o limite?</Tx><g transform="translate(-130 74)"><circle r={74} fill={p > 0.5 ? A.hex : "#C9CDD4"} /><path d="M-34 2 l24 28 l44 -56" fill="none" strokeWidth={20} /></g><g transform="translate(92 74)" opacity={0.35 + 0.65 * p}><Tx y={24} s={76} cor={INK}>de fato</Tx></g></g>;
/** Escada do comprador subindo e encolhendo: `n` 0–3. */
export const Cmp: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["+ 8 mil", 170], ["+ 3 mil", 92], ["+ mil", 54]] as [string, number][]).map(([a, h], i) => { const y1 = [186, 16, -76][i]; return <g key={a} opacity={n > i ? 1 : 0.3}><rect x={-330 + i * 220} y={y1 - h} width={212} height={h - 8} rx={14} fill={n > i ? "#F4F4F2" : "#C9CDD4"} /><Tx x={-224 + i * 220} y={y1 - h / 2 + 12} s={h > 60 ? 48 : 40} cor={INK}>{a}</Tx></g>; })}<g opacity={n > 2 ? 1 : 0}><path d="M90 -150 H336" stroke={A.hex} strokeWidth={16} /></g></g>;
/** Igual pede outro × menor avisa: `n` 0–2. */
export const Ult: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["igual", "pede outro", DS.cor.alerta.hex], ["menor", "acabou", A.hex]] as [string, string, string][]).map(([a, b, k], i) => { const on = n > i; return <g key={a} transform={`translate(0 ${-96 + i * 192})`} opacity={on ? (n > 1 && i === 0 ? 0.6 : 1) : 0.4}><rect x={-336} y={-80} width={250} height={160} rx={24} fill="#F4F4F2" /><Tx x={-211} y={24} s={68} cor={INK}>{a}</Tx><path d="M-72 0 H-26 m-18 -18 l18 18 l-18 18" fill="none" stroke="#F4F4F2" strokeWidth={16} /><rect x={-6} y={-80} width={342} height={160} rx={24} fill={on ? k : "#C9CDD4"} /><Tx x={165} y={22} s={58} cor={INK}>{b}</Tx></g>; })}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_espera - 1.7;
  const t3 = c.p_ajudando - 1.1;
  const t4 = c.v_igual - 2.0;
  const t5 = c.a_limite - 2.6;
  const t6 = c.a_escada - 0.75;
  const t7 = c.a_volta - 1.5;
  const t8 = c.a_pare - 0.9;
  const t9 = c.a_verdade - 0.75;
  const t10 = c.a_encolhe - 3.0;
  const t11 = c.d_outro - 1.35;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 iguais", a: 0, b: t2, clima: "conflito", vin: 0.74, push: 0.015, hits: [c.h_dez, c.h_fechou], punch: [{ at: c.h_dez, s: 1.0 }, { at: c.h_fechou, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tri n={(t > c.h_dez - 0.3 ? 1 : 0) + (t > c.h_dez + 0.9 ? 1 : 0) + (t > c.h_dez + 2.0 ? 1 : 0)} p={prog(t, c.h_fechou - 0.3, 0.25, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="BAIXOU 3 VEZES" cor="red" size={74} />,
    },
    {
      id: "2 espera", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_espera, c.t_agora], punch: [{ at: c.t_espera, s: 1.0 }, { at: c.t_agora, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rlg n={(t > c.t_espera - 0.2 ? 1 : 0) + (t > c.t_espera + 0.9 ? 1 : 0)} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="ESPERAR COMPENSA" size={68} />,
    },
    {
      id: "3 conta", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_ajudando, c.p_degraus], punch: [{ at: c.p_ajudando, s: 1.0 }, { at: c.p_degraus, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Olh n={(t > c.p_ajudando + 0.9 ? 1 : 0) + (t > c.p_degraus - 0.7 ? 1 : 0) + (t > c.p_degraus - 0.35 ? 1 : 0) + (t > c.p_degraus ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="ELE CONTA OS DEGRAUS" cor="red" size={56} />,
    },
    {
      id: "4 passo", a: t4, b: t5, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_igual, c.v_menor], punch: [{ at: c.v_igual, s: 1.0 }, { at: c.v_menor, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Psg n={(t > c.v_igual - 0.3 ? 1 : 0) + (t > c.v_menor - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t4, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="O PASSO TAMBÉM FALA" cor="green" size={60} />,
    },
    {
      id: "5 limite", a: t5, b: t6, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_limite], punch: [{ at: c.a_limite, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lmt p={prog(t, c.a_limite - 0.3, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="ANTES, COM O DONO" cor="green" size={66} />,
    },
    {
      id: "6 escada", a: t6, b: t7, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_escada, c.a_quatro, c.a_terceiro], punch: [{ at: c.a_escada, s: 1.0 }, { at: c.a_quatro, s: 1.0 }, { at: c.a_terceiro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Esd n={(t > c.a_escada + 0.5 ? 1 : 0) + (t > c.a_quatro - 0.4 ? 1 : 0) + (t > c.a_terceiro ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="DESENHE A ESCADA" cor="green" size={70} />,
    },
    {
      id: "7 troca", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_volta], punch: [{ at: c.a_volta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Trc n={(t > t7 + 0.2 ? 1 : 0) + (t > c.a_volta + 0.4 ? 1 : 0) + (t > c.a_volta + 1.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="PEÇA ALGO DE VOLTA" cor="green" size={62} />,
    },
    {
      id: "8 pare", a: t8, b: t9, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_pare], punch: [{ at: c.a_pare, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t8 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={110}>Este é</Tx><Tx y={80} s={110}>o limite.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="CHEGOU? PARE" cor="red" size={80} />,
    },
    {
      id: "9 verdade", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_verdade], punch: [{ at: c.a_verdade, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Vrd p={prog(t, c.a_verdade - 0.3, 0.25, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="SÓ SE FOR VERDADE" cor="green" size={66} />,
    },
    {
      id: "10 lado", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_encolhe], punch: [{ at: c.a_encolhe, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cmp n={(t > c.a_encolhe - 2.0 ? 1 : 0) + (t > c.a_encolhe - 1.1 ? 1 : 0) + (t > c.a_encolhe - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="LEIA O OUTRO LADO" size={66} />,
    },
    {
      id: "11 avisa", a: t11, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_outro, c.d_acabou], punch: [{ at: c.d_outro, s: 1.0 }, { at: c.d_acabou, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ult n={(t > c.d_outro - 0.5 ? 1 : 0) + (t > c.d_acabou - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="O TAMANHO AVISA" cor="green" size={72} />,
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
