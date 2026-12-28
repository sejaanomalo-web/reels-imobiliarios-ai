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
 * ATIVO-D0207-10 — "Eu já tenho corretor" (grade 07/02/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Já tenho corretor → murcha → então por que ligou? → quer uma resposta → responder, parceria e uma pergunta → quem respondeu.
 * Cena e valores ilustrativos.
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
/** Telefone com o anúncio na tela (740 × 430); `fim` 1 = ligação encerrada, `q` acende a pergunta. */
export const Liga: React.FC<{ t: number; fim?: number; q?: number }> = ({ t, fim = 0, q = 0 }) => { const v = fim > 0.5 ? 0 : 5 * Math.sin(t * 34); return <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={24} fill="#3A4A60" /><g transform={`translate(${v} 0) rotate(${v * 0.5})`}><rect x={-118} y={-196} width={236} height={392} rx={34} fill="#22252C" /><rect x={-98} y={-168} width={196} height={336} rx={16} fill="#F4F4F2" strokeWidth={8} /><path d="M-62 -34 V-90 L0 -138 L62 -90 V-34 Z" fill="#8E9096" /><path d="M-16 -34 V-74 H16 V-34" fill="#3A4A60" strokeWidth={9} /><path d="M-62 0 H62 M-62 28 H24" stroke="#8E9096" strokeWidth={12} /><circle cx={0} cy={104} r={44} fill={fim > 0.5 ? DS.cor.alerta.fundo : A.hex} /><path d={fim > 0.5 ? "M-22 114 Q0 90 22 114" : "M-17 84 Q-19 122 19 120"} fill="none" stroke="#F4F4F2" strokeWidth={fim > 0.5 ? 15 : 13} />{fim > 0.5 ? null : <path d="M-17 84 L-11 91 M19 120 L12 114" stroke="#F4F4F2" strokeWidth={19} />}</g>
  {fim > 0.5 ? null : [0, 1, 2].map((i) => { const k = (t * 1.4 + i / 3) % 1; return <g key={i} opacity={1 - k} fill="none" stroke="#F4F4F2" strokeWidth={15}><path d={`M${166 + 130 * k} ${-50 - 60 * k} Q${200 + 150 * k} 0 ${166 + 130 * k} ${50 + 60 * k}`} /><path d={`M${-166 - 130 * k} ${-50 - 60 * k} Q${-200 - 150 * k} 0 ${-166 - 130 * k} ${50 + 60 * k}`} /></g>; })}
  {q > 0.02 ? <g transform={`translate(0 0) scale(${q})`}><circle r={150} fill={A.hex} /><Tx y={72} s={210} cor={DS.cor.acento.ink}>?</Tx></g> : null}</g>; };
/** Folha com as três respostas (740 × 430); `n` = quantas já respondidas. */
export const Resp: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={24} fill="#F4F4F2" />{[["condomínio", "R$ 640"], ["vaga", "coberta"], ["reforma", "em 2024"]].map(([a, b], i) => { const k = Math.max(0, Math.min(1, n - i)); return <g key={a}><Tx x={-170} y={-112 + i * 132} s={56} cor={INK}>{a}</Tx><rect x={36} y={-182 + i * 132} width={294} height={100} rx={22} fill={k > 0.5 ? A.hex : "#C9CDD4"} strokeWidth={10} />{k > 0.5 ? <Tx x={183} y={-113 + i * 132} s={56} cor={DS.cor.acento.ink}>{b}</Tx> : null}</g>; })}</g>;
/** Dois corretores ligados pela parceria (740 × 430). */
export const Dupla: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={24} fill="#3A4A60" /><path d={`M-190 0 H${-190 + 380 * p}`} stroke={A.hex} strokeWidth={34} />{([[-1, "você", "#2E4A80"], [1, "o dele", "#6E7480"]] as [number, string, string][]).map(([d, x, cor]) => <g key={x} transform={`translate(${200 * d + 40 * d * (1 - p)} -20)`}><circle r={124} fill={cor} /><path d="M-60 -66 L0 -6 L60 -66" fill="none" stroke="#F4F4F2" strokeWidth={26} /><path d="M-20 -6 H20 L10 24 L34 92 L0 118 L-34 92 L-10 24 Z" fill={d < 0 ? A.hex : "#C9CDD4"} strokeWidth={9} /><Tx y={192} s={58} cor="#F4F4F2">{x}</Tx></g>)}{p > 0.95 ? <g><circle cy={-20} r={56} fill={A.hex} /><path d="M-26 -20 L-6 2 L28 -44" fill="none" stroke={DS.cor.acento.ink} strokeWidth={17} /></g> : null}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_corretor - 1.5;
  const t3 = c.t_murcha - 1.0;
  const t4 = c.t_mal - 0.75;
  const t5 = c.t_desligam - 1.6;
  const t6 = c.p_estranha - 1.4;
  const t7 = c.p_ligou - 1.7;
  const t8 = c.v_outro - 1.0;
  const t9 = c.v_resposta - 0.95;
  const t10 = c.a_responda - 0.6;
  const t11 = c.a_condominio - 0.5;
  const t12 = c.a_visitar - 0.75;
  const t13 = c.a_parceria - 1.1;
  const t14 = c.a_pergunte - 0.35;
  const t15 = c.d_roubou - 0.85;
  const t16 = c.d_respondeu - 1.1;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 o telefone", a: 0, b: t2, clima: "evento", vin: 0.8, push: 0.015, hits: [c.h_ligou], punch: [{ at: c.h_ligou, s: 1.06 }],
      svg: (t) => (<><g transform="translate(540 630)"><Liga t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="LIGOU NO SEU ANÚNCIO" cor="green" size={56} />,
      flash: c.h_ligou - 0.05,
    },
    {
      id: "2 já tenho corretor", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.h_corretor], punch: [{ at: c.h_corretor, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t2} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={104}>Eu já tenho</Tx><Tx y={80} s={104}>corretor.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="neutro" olhar={0} fala braco={130} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="E ELE DISSE" size={64} />,
    },
    {
      id: "3 você murcha", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_murcha], punch: [{ at: c.t_murcha, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={610}><g transform="scale(0.98)"><Cartao k="PRONTO…" on={false} s={130} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="VOCÊ MURCHA" cor="red" size={62} />,
    },
    {
      id: "4 uns falam mal", a: t4, b: t5, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_mal], punch: [{ at: c.t_mal, s: 1.04 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Aquele lá?</Tx><Tx y={80} s={92}>Nem atende!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} fala braco={gesto(t, t4, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="UNS FALAM MAL" cor="red" size={62} />,
    },
    {
      id: "5 outros desligam", a: t5, b: t6, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_desligam], punch: [{ at: c.t_desligam, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Liga t={t} fim={t > c.t_desligam - 0.25 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="OUTROS DESLIGAM" cor="red" size={62} />,
    },
    {
      id: "6 coisa estranha", a: t6, b: t7, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_estranha], punch: [{ at: c.p_estranha, s: 1.04 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={610}><g transform="scale(0.98)"><Cartao k="ESPERA AÍ" on={false} s={120} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="TEM ALGO ESTRANHO" size={60} />,
    },
    {
      id: "7 por que ligou", a: t7, b: t8, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.p_ligou], punch: [{ at: c.p_ligou, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t7} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={80}>Por que ele ligou</Tx><Tx y={80} s={80}>para você?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="SE ELE JÁ TEM…" size={62} />,
    },
    {
      id: "8 outro corretor", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_outro], punch: [{ at: c.v_outro, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={610}><g transform="scale(0.98)"><Cartao k="OUTRO CORRETOR" on={false} s={68} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="neutro" olhar={Math.sin(t * 6)} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="ELE NÃO QUER" cor="red" size={62} />,
    },
    {
      id: "9 uma resposta", a: t9, b: t10, clima: "evento", vin: 0.8, push: 0.015, hits: [c.v_resposta, c.v_ainda], punch: [{ at: c.v_resposta, s: 1.03 }, { at: c.v_ainda, s: 1.03 }],
      svg: (t) => (<><g transform="translate(540 630)"><Liga t={t} fim={1} q={prog(t, c.v_resposta - 0.2, 0.2, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="ELE QUER UMA RESPOSTA" cor="green" size={54} />,
    },
    {
      id: "10 responda", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_responda], punch: [{ at: c.a_responda, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t10} x={540} y={610}><g transform="scale(0.98)"><Cartao k="RESPONDA" on={true} s={112} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="ENTÃO…" cor="green" size={64} />,
    },
    {
      id: "11 o que ele perguntou", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_condominio, c.a_vaga], punch: [{ at: c.a_condominio, s: 1.02 }, { at: c.a_vaga, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 630)"><Resp n={prog(t, c.a_condominio - 0.15, 0.1) + prog(t, c.a_vaga - 0.15, 0.1) + prog(t, c.a_vaga + 0.7, 0.1)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="O QUE ELE PERGUNTOU" cor="green" size={56} />,
    },
    {
      id: "12 chame o seu corretor", a: t12, b: t13, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_visitar], punch: [{ at: c.a_visitar, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={86}>Chame também</Tx><Tx y={80} s={86}>o seu corretor.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="QUER VISITAR?" cor="green" size={62} />,
    },
    {
      id: "13 parceria", a: t13, b: t14, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_parceria], punch: [{ at: c.a_parceria, s: 1.04 }],
      svg: (t) => (<><g transform="translate(540 630)"><Dupla p={prog(t, c.a_parceria - 0.55, 0.5, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="FAÇO PARCERIA COM ELE" cor="green" size={54} />,
    },
    {
      id: "14 uma pergunta só", a: t14, b: t15, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.a_pergunte, c.a_achou], punch: [{ at: c.a_pergunte, s: 1.02 }, { at: c.a_achou, s: 1.02 }],
      svg: (t) => (<><Pop t={t} at={t14} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={82}>O que você ainda</Tx><Tx y={80} s={82}>não achou?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="UMA PERGUNTA SÓ" cor="green" size={60} />,
    },
    {
      id: "15 não roubou", a: t15, b: t16, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.d_roubou], punch: [{ at: c.d_roubou, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Dupla p={1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="VOCÊ NÃO ROUBOU NINGUÉM" size={50} />,
    },
    {
      id: "16 quem respondeu", a: t16, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_respondeu], punch: [{ at: c.d_respondeu, s: 1.03 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 630)"><Resp n={3} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={160} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="FOI QUEM RESPONDEU" cor="green" size={58} />,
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
