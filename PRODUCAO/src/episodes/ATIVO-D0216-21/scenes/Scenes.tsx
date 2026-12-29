import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { ease, prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, type Clima, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0216-21 — "Tire o som do seu vídeo" (grade 16/02/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Tire o som → uma vez e sem explicar → três perguntas → falou e ninguém ouviu → escreva na tela → explica calado.
 * Exercício autoral; imóvel, bairro e valor ilustrativos.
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
/** Alto-falante (600 × 400): `m` 0–1 riscado. */
export const Alto: React.FC<{ m: number }> = ({ m }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-190 -70 H-90 L40 -180 V180 L-90 70 H-190 Z" fill="#8E9096" /><path d="M96 -84 Q150 0 96 84 M160 -140 Q246 0 160 140" fill="none" stroke="#F4F4F2" strokeWidth={26} opacity={1 - 0.85 * m} />{m > 0.02 ? <path d={`M-230 -190 L${-230 + 470 * m} ${-190 + 380 * m}`} stroke={DS.cor.alerta.hex} strokeWidth={34} /> : null}</g>;
/** Vídeo na tela (690 × 430): `s` 0 rua, 1 sala, 2 quarto; `m` mudo; `tx` texto escrito na tela, `p` 0–1. */
export const Vid: React.FC<{ s: number; m?: boolean; tx?: string; p?: number }> = ({ s, m = true, tx = "", p = 1 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-215} width={690} height={430} rx={26} fill="#3A4A60" />{s === 0 ? <g><path d="M-345 100 H345 V189 Q345 215 319 215 H-319 Q-345 215 -345 189 Z" fill="#59606E" />{[-240, -80, 90, 246].map((x, i) => <g key={x} transform={`translate(${x} 100)`}><rect x={-66} y={-150 - 34 * (i % 2)} width={132} height={150 + 34 * (i % 2)} fill="#C9CDD4" strokeWidth={10} /><path d={`M-30 ${-110 - 34 * (i % 2)} H-4 M14 ${-110 - 34 * (i % 2)} H34 M-30 -62 H-4`} stroke="#3A4A60" strokeWidth={20} /><rect x={6} y={-54} width={34} height={54} fill="#59606E" strokeWidth={8} /></g>)}<path d="M-300 158 H300" stroke="#F4F4F2" strokeWidth={9} strokeDasharray="44 36" /></g> : s === 1 ? <g><path d="M-345 90 H345 V189 Q345 215 319 215 H-319 Q-345 215 -345 189 Z" fill="#59606E" /><rect x={-270} y={-90} width={180} height={130} fill="#C9CDD4" strokeWidth={10} /><path d="M-180 -90 V40" strokeWidth={8} /><path d="M10 140 V40 Q10 10 40 10 H250 Q280 10 280 40 V140 Z" fill="#8E9096" /><path d="M-10 150 V84 H42 V104 H248 V84 H300 V150 Z" fill="#C9CDD4" /></g> : <g><path d="M-345 90 H345 V189 Q345 215 319 215 H-319 Q-345 215 -345 189 Z" fill="#59606E" /><rect x={-270} y={-110} width={190} height={250} fill="#1B2433" strokeWidth={11} /><path d="M-270 -110 L-190 -80 V170 L-270 140 Z" fill="#C9CDD4" strokeWidth={10} /><rect x={0} y={30} width={290} height={110} rx={16} fill="#F4F4F2" /><rect x={0} y={-30} width={36} height={170} rx={10} fill="#8E9096" /><rect x={50} y={4} width={84} height={44} rx={14} fill="#C9CDD4" strokeWidth={9} /></g>}{tx !== "" && p > 0.02 ? <g transform={`translate(0 -146) scale(${0.7 + 0.3 * p})`} opacity={p}><rect x={-250} y={-56} width={500} height={108} rx={20} fill={A.hex} strokeWidth={10} /><Tx y={22} s={66} cor={DS.cor.acento.ink}>{tx}</Tx></g> : null}{m ? <g transform="translate(292 160) scale(0.2)"><circle r={200} fill="#1B2433" strokeWidth={0} /><path d="M-110 -40 H-50 L30 -110 V110 L-50 40 H-110 Z" fill="#F4F4F2" stroke="none" /><path d="M66 -56 L146 56 M146 -56 L66 56" stroke={DS.cor.alerta.hex} strokeWidth={36} /></g> : null}</g>;
/** Três perguntas: `n` 0–3 visíveis, `r` 0–3 respondidas. */
export const Perg: React.FC<{ n: number; r?: number }> = ({ n, r = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["Que bairro é?", "Quanto custa?", "Quantos quartos?"].map((x, i) => <g key={x} transform={`translate(0 ${-140 + i * 140})`} opacity={n > i ? 1 : 0.3}><rect x={-345} y={-58} width={690} height={116} rx={30} fill={n > i ? "#F4F4F2" : "#59606E"} /><circle cx={-276} r={38} fill={r > i ? A.hex : "#C9CDD4"} />{r > i ? <path d="M-294 0 L-280 16 L-256 -14" fill="none" stroke={DS.cor.acento.ink} strokeWidth={14} /> : <Tx x={-276} y={20} s={56} cor={INK}>?</Tx>}{n > i ? <Tx x={44} y={24} s={64} cor={INK}>{x}</Tx> : null}</g>)}</g>;
/** Onde a pessoa assiste: `n` 0–3 (fila, ônibus, bebê dormindo). */
export const Onde: React.FC<{ n: number; t: number }> = ({ n, t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2].map((i) => <g key={i} transform={`translate(${-234 + i * 234} 0)`} opacity={n > i ? 1 : 0.3}><rect x={-108} y={-180} width={216} height={360} rx={24} fill={n > i ? "#F4F4F2" : "#59606E"} />{n > i ? (i === 0 ? <g>{[-58, 0, 58].map((x) => <g key={x}><circle cx={x} cy={-74} r={24} fill="#8E9096" strokeWidth={9} /><path d={`M${x - 26} 20 V-14 Q${x} -50 ${x + 26} -14 V20 Z`} fill="#8E9096" strokeWidth={9} /></g>)}</g> : i === 1 ? <g><rect x={-80} y={-110} width={160} height={120} rx={18} fill="#8E9096" /><path d="M-56 -76 H56" stroke="#F4F4F2" strokeWidth={36} /><circle cx={-44} cy={16} r={18} fill={INK} /><circle cx={44} cy={16} r={18} fill={INK} /></g> : <g><path d="M-84 -30 V26 H84 V-30" fill="#8E9096" /><circle cx={-34} cy={-42} r={30} fill={DS.apoio.pele[0]} strokeWidth={9} /><path d="M-6 -14 Q40 -50 80 -14 V10 H-6 Z" fill="#F4F4F2" strokeWidth={9} /><Tx x={44} y={-84 - 8 * Math.sin(t * 3)} s={52} cor={INK}>zz</Tx></g>) : null}{n > i ? <Tx y={118} s={54} cor={INK}>{["fila", "ônibus", "bebê"][i]}</Tx> : null}</g>)}</g>;
/** Celular em pé: `p` 0 texto escondido na borda, 1 texto no meio. */
export const Borda: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-160} y={-230} width={320} height={460} rx={40} fill="#1B2433" /><rect x={-134} y={-196} width={268} height={392} rx={14} fill="#3A4A60" /><rect x={-134} y={96} width={268} height={100} fill="#59606E" strokeWidth={8} /><circle cx={104} cy={-6} r={16} fill="#C9CDD4" strokeWidth={7} /><circle cx={104} cy={48} r={16} fill="#C9CDD4" strokeWidth={7} /><g transform={`translate(0 ${146 - 260 * p})`} opacity={0.45 + 0.55 * p}><rect x={-112 - 6 * p} y={-44} width={224 + 12 * p} height={88} rx={16} fill={p > 0.6 ? A.hex : "#C9CDD4"} strokeWidth={9} /><Tx y={18} s={54} cor={p > 0.6 ? DS.cor.acento.ink : INK}>Centro</Tx></g></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_mostre - 0.75;
  const t3 = c.t_casa - 1.3;
  const t4 = c.t_explique - 1.9;
  const t5 = c.p_perguntas - 0.95;
  const t6 = c.v_falou - 0.5;
  const t7 = c.v_ouviu - 1.3;
  const t8 = c.a_fila - 1.3;
  const t9 = c.a_escreva - 0.45;
  const t10 = c.a_bairro - 0.55;
  const t11 = c.a_preco - 0.5;
  const t12 = c.a_porta - 1.6;
  const t13 = c.a_borda - 1.5;
  const t14 = c.a_teste - 0.15;
  const t15 = c.d_calado - 1.2;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 tire o som", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_som], punch: [{ at: c.h_som, s: 1.03 }],
      svg: (t) => (<><g transform="translate(540 648)"><Alto m={prog(t, c.h_som - 0.15, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="TIRE O SOM" size={72} />,
      flash: c.h_som - 0.05,
    },
    {
      id: "2 mostre", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.h_mostre], punch: [{ at: c.h_mostre, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Vid s={1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={gesto(t, t2, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="E MOSTRE PARA ALGUÉM" cor="green" size={60} />,
    },
    {
      id: "3 alguém de casa", a: t3, b: t4, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.t_casa], punch: [{ at: c.t_casa, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={98}>Mãe, assiste</Tx><Tx y={80} s={98}>este aqui?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="ALGUÉM DE CASA" size={70} />,
    },
    {
      id: "4 sem explicar", a: t4, b: t5, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_explique], punch: [{ at: c.t_explique, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={610}><g transform="scale(0.98)"><Cartao k="SEM EXPLICAR" on={false} s={76} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="UMA VEZ SÓ" size={72} />,
    },
    {
      id: "5 três perguntas", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.p_bairro, c.p_custa, c.p_quartos], punch: [{ at: c.p_bairro, s: 1.02 }, { at: c.p_custa, s: 1.02 }, { at: c.p_quartos, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 664)"><Perg n={(t > c.p_bairro - 0.35 ? 1 : 0) + (t > c.p_custa - 0.35 ? 1 : 0) + (t > c.p_quartos - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="3 PERGUNTAS" cor="green" size={70} />,
    },
    {
      id: "6 você falou", a: t6, b: t7, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.v_falou], punch: [{ at: c.v_falou, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={84}>São três quartos</Tx><Tx y={80} s={84}>no Centro!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="VOCÊ FALOU TUDO" size={68} />,
    },
    {
      id: "7 não ouviu", a: t7, b: t8, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_ouviu], punch: [{ at: c.v_ouviu, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Vid s={1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="SÓ QUE NÃO OUVIU" cor="red" size={66} />,
    },
    {
      id: "8 sem som", a: t8, b: t9, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.a_fila, c.a_bebe], punch: [{ at: c.a_fila, s: 1.02 }, { at: c.a_bebe, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Onde t={t} n={(t > c.a_fila - 0.3 ? 1 : 0) + (t > c.a_fila + 0.55 ? 1 : 0) + (t > c.a_bebe - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="TEM QUEM ASSISTA MUDO" size={56} />,
    },
    {
      id: "9 escreva", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_escreva], punch: [{ at: c.a_escreva, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={610}><g transform="scale(0.98)"><Cartao k="ESCREVA NA TELA" on={true} s={64} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="ENTÃO" cor="green" size={72} />,
    },
    {
      id: "10 o bairro", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_bairro], punch: [{ at: c.a_bairro, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Vid s={0} tx="bairro Centro" p={prog(t, c.a_bairro - 0.25, 0.25, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="LOGO NO COMEÇO" cor="green" size={66} />,
    },
    {
      id: "11 o preço", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_preco], punch: [{ at: c.a_preco, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Vid s={1} tx="R$ 420 mil" p={prog(t, c.a_preco - 0.25, 0.25, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="NA SALA, O PREÇO" cor="green" size={64} />,
    },
    {
      id: "12 os quartos", a: t12, b: t13, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_porta], punch: [{ at: c.a_porta, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Vid s={2} tx="3 quartos" p={prog(t, c.a_porta - 0.5, 0.25, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="NA PORTA, OS QUARTOS" cor="green" size={60} />,
    },
    {
      id: "13 longe da borda", a: t13, b: t14, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_borda], punch: [{ at: c.a_borda, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Borda p={prog(t, c.a_borda - 0.75, 0.5, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="LONGE DA BORDA" size={66} />,
    },
    {
      id: "14 teste de novo", a: t14, b: t15, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_teste], punch: [{ at: c.a_teste, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 664)"><Perg n={3} r={Math.max(0, Math.min(3, Math.floor((t - c.a_teste - 0.2) / 0.45) + 1))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="TESTE DE NOVO" cor="green" size={68} />,
    },
    {
      id: "15 calado", a: t15, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_calado], punch: [{ at: c.d_calado, s: 1.03 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 648)"><Vid s={1} tx="R$ 420 mil" /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="EXPLICA CALADO" cor="green" size={68} />,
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
