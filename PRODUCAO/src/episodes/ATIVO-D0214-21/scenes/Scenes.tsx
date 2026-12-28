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
 * ATIVO-D0214-21 — "O cliente preferido" (grade 14/02/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * O retrato do preferido → como você trata um e outro → quem mudou foi você → três coisas, um cliente → o preferido de alguém.
 * Exercício autoral; situação ilustrativa.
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
/** Porta-retrato (360 × 430): `c` 0–1 cor e coração. */
export const Ret: React.FC<{ c: number }> = ({ c }) => { const K = c > 0.5; return <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-180} y={-215} width={360} height={430} rx={18} fill={K ? A.hex : "#8E9096"} /><rect x={-146} y={-181} width={292} height={362} rx={8} fill={K ? "#F4F4F2" : "#C9CDD4"} /><path d="M-116 181 Q-112 60 0 56 Q112 60 116 181 Z" fill={K ? "#3A4A60" : "#59606E"} /><circle cx={0} cy={-30} r={78} fill={K ? DS.apoio.pele[0] : "#A9ADB5"} /><path d="M-80 -36 Q-84 -122 0 -122 Q84 -122 80 -36 Q50 -82 0 -80 Q-50 -82 -80 -36 Z" fill={INK} /><circle cx={-28} cy={-28} r={8} fill={INK} /><circle cx={28} cy={-28} r={8} fill={INK} /><path d={K ? "M-26 6 Q0 34 26 6" : "M-24 16 H24"} fill="none" strokeWidth={9} />{K ? <g transform={`translate(176 -186) scale(${c})`}><path d="M0 58 C-90 -10 -58 -72 -16 -56 Q-4 -50 0 -36 Q4 -50 16 -56 C58 -72 90 -10 0 58 Z" fill={A.hex} /></g> : null}</g>; };
/** Três mimos do preferido. */
export const Mimos: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["em 2 minutos", "áudio rindo", "nome do cachorro"].map((x, i) => <g key={x} transform={`translate(0 ${-140 + i * 140})`} opacity={n > i ? 1 : 0.3}><rect x={-345} y={-58} width={690} height={116} rx={34} fill={n > i ? A.hex : "#59606E"} />{n > i ? <Tx y={23} s={68} cor={DS.cor.acento.ink}>{x}</Tx> : null}</g>)}</g>;
/** Dias de espera. */
export const Dias: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[1, 2, 3].map((x, i) => <g key={x} transform={`translate(${-232 + i * 232} 0)`} opacity={n > i ? 1 : 0.3}><rect x={-100} y={-130} width={200} height={260} rx={20} fill={n > i ? "#F4F4F2" : "#59606E"} /><path d="M-100 -66 V-110 Q-100 -130 -80 -130 H80 Q100 -130 100 -110 V-66 Z" fill={n > i ? DS.cor.alerta.fundo : "#8E9096"} />{n > i ? <Tx y={86} s={150} cor={INK}>{String(x)}</Tx> : null}</g>)}</g>;
/** Duas fichas iguais. */
export const Iguais: React.FC = () => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[-180, 180].map((x) => <g key={x} transform={`translate(${x} 0)`}><rect x={-160} y={-200} width={320} height={400} rx={22} fill="#F4F4F2" /><path d="M-84 20 V-66 L0 -138 L84 -66 V20 Z" fill="#3A4A60" /><path d="M-18 20 V-30 H18 V20" fill="#F4F4F2" /><path d="M-100 78 H100 M-100 128 H40" stroke="#8E9096" strokeWidth={18} /></g>)}</g>;
/** Lista do que é só dele: três linhas. */
export const Lista3: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-215} width={690} height={430} rx={22} fill="#F4F4F2" />{["resposta rápida", "e a família?", "uma foto para ele"].map((x, i) => <g key={x} transform={`translate(0 ${-134 + i * 134})`}><circle cx={-280} cy={0} r={38} fill={n > i ? A.hex : "#C9CDD4"} /><Tx x={-280} y={20} s={56} cor={n > i ? DS.cor.acento.ink : "#59606E"}>{String(i + 1)}</Tx>{n > i ? <Tx x={46} y={22} s={57} cor={INK}>{x}</Tx> : <path d="M-210 14 H290" stroke="#C9CDD4" strokeWidth={12} />}</g>)}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_percebem - 0.75;
  const t3 = c.t_minutos - 1.6;
  const t4 = c.p_frase - 1.3;
  const t5 = c.p_dia - 0.75;
  const t6 = c.v_comprar - 1.0;
  const t7 = c.v_mudou - 0.55;
  const t8 = c.a_escreva - 0.65;
  const t9 = c.a_rapida - 1.6;
  const t10 = c.a_preguica - 1.9;
  const t11 = c.a_cedo - 0.65;
  const t12 = c.d_dificil - 1.0;
  const t13 = c.d_alguem - 1.0;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 o preferido", a: 0, b: t2, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.h_preferido], punch: [{ at: c.h_preferido, s: 1.03 }],
      svg: (t) => (<><g transform="translate(540 648)"><Ret c={1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="SEU PREFERIDO" cor="green" size={68} />,
      flash: c.h_preferido - 0.05,
    },
    {
      id: "2 os outros percebem", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.h_percebem], punch: [{ at: c.h_percebem, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Ret c={1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="OS OUTROS PERCEBEM" cor="red" size={62} />,
    },
    {
      id: "3 três mimos", a: t3, b: t4, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.t_minutos, c.t_audio, c.t_cachorro], punch: [{ at: c.t_minutos, s: 1.02 }, { at: c.t_audio, s: 1.02 }, { at: c.t_cachorro, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mimos n={(t > c.t_minutos - 0.5 ? 1 : 0) + (t > c.t_audio - 0.35 ? 1 : 0) + (t > c.t_cachorro - 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={gesto(t, t3, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="PARA ELE" cor="green" size={70} />,
    },
    {
      id: "4 vou ver", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_frase], punch: [{ at: c.p_frase, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={98}>Vou ver</Tx><Tx y={80} s={98}>e te falo.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} fala braco={30} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="PARA O OUTRO" cor="red" size={70} />,
    },
    {
      id: "5 três dias", a: t5, b: t6, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_dia, c.p_tres], punch: [{ at: c.p_dia, s: 1.02 }, { at: c.p_tres, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Dias n={1 + (t > c.p_tres - 0.45 ? 1 : 0) + (t > c.p_tres - 0.15 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="E ELE ESPERA" cor="red" size={70} />,
    },
    {
      id: "6 os dois querem", a: t6, b: t7, clima: "evento", vin: 0.8, push: 0.015, hits: [c.v_comprar], punch: [{ at: c.v_comprar, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Iguais /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={CLI} seed={5} humor="neutro" olhar={0.6} braco={30} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={-0.6} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="OS DOIS QUEREM O MESMO" size={54} />,
    },
    {
      id: "7 quem mudou", a: t7, b: t8, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.v_mudou], punch: [{ at: c.v_mudou, s: 1.04 }],
      svg: (t) => (<><Pop t={t} at={t7} x={540} y={610}><g transform="scale(0.98)"><Cartao k="VOCÊ" on={false} s={150} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="QUEM MUDOU FOI" cor="red" size={68} />,
    },
    {
      id: "8 escreva três", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_escreva], punch: [{ at: c.a_escreva, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Lista3 n={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="ESCREVA 3 COISAS" size={66} />,
    },
    {
      id: "9 as três", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_rapida, c.a_familia, c.a_foto], punch: [{ at: c.a_rapida, s: 1.02 }, { at: c.a_familia, s: 1.02 }, { at: c.a_foto, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Lista3 n={(t > c.a_rapida - 0.6 ? 1 : 0) + (t > c.a_familia - 0.6 ? 1 : 0) + (t > c.a_foto - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="SÓ PARA O PREFERIDO" cor="green" size={60} />,
    },
    {
      id: "10 dá preguiça", a: t10, b: t11, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.a_preguica], punch: [{ at: c.a_preguica, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Ret c={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="QUEM DÁ PREGUIÇA?" size={64} />,
    },
    {
      id: "11 amanhã cedo", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_cedo], punch: [{ at: c.a_cedo, s: 1.02 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={610}><g transform="scale(0.98)"><Cartao k="UMA DAS TRÊS" on={true} s={76} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="AMANHÃ, FAÇA POR ELE" cor="green" size={58} />,
    },
    {
      id: "12 cliente difícil", a: t12, b: t13, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.d_dificil], punch: [{ at: c.d_dificil, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Ret c={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="CLIENTE DIFÍCIL?" size={66} />,
    },
    {
      id: "13 preferido de alguém", a: t13, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_alguem], punch: [{ at: c.d_alguem, s: 1.03 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 648)"><Ret c={prog(t, c.d_alguem - 0.7, 0.35, ease.out)} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="O PREFERIDO DE ALGUÉM" cor="green" size={56} />,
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
