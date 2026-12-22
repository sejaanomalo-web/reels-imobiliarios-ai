import React from "react";
import type { Timeline } from "../../types";
import { aa } from "../../NOV26/kit";
import {
  CamCartoon, Carimbo, Checklist, type Clima, Etiqueta, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto, pop,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D1228-12 — "E se ele lesse o regimento?" (grade 28/12/2026 · 12h · E SE…? · Cartoon explicativo).
 * O comprador com o livro REGIMENTO na mão → os capítulos acendem (MUDANÇA, OBRA, VAGA, ÁREAS COMUNS) → o caminhão de mudança
 * barrado e a marreta da reforma com carimbo DEPOIS DA ASSINATURA → O MANUAL DE COMO SE VIVE ALI → checklist ANTES DA
 * PROPOSTA → compra sem surpresa. Premissa hipotética; regras citadas como exemplos comuns.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

const INK = "#16181D";
/** Livro do regimento. */
const Livro: React.FC<{ x: number; y: number; s?: number; aberto?: number }> = ({ x, y, s = 1, aberto = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-130} y={-90} width={260} height={180} rx={10} fill="#2C3E66" stroke={INK} strokeWidth={7} />
    <rect x={-112} y={-72} width={224} height={144} rx={6} fill="#F4F1EA" stroke={INK} strokeWidth={5} opacity={aberto} />
    {[0, 1, 2, 3].map((i) => <line key={i} x1={-90} y1={-44 + i * 30} x2={90 - (i % 2) * 40} y2={-44 + i * 30} stroke="#B8BDC6" strokeWidth={8} strokeLinecap="round" opacity={aberto} />)}
    <text x={0} y={10} textAnchor="middle" fill="#F4F1EA" fontFamily="Manrope" fontWeight={800} fontSize={34} opacity={1 - aberto}>REGIMENTO</text>
  </g>
);
/** Caminhão de mudança. */
const Caminhao: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={-150} width={230} height={130} rx={10} fill="#E9E2D6" stroke={INK} strokeWidth={7} />
    <path d="M60 -110 h60 l40 40 v50 h-100 Z" fill="#D7883A" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    {[-110, 0, 110].map((cx) => <circle key={cx} cx={cx} cy={-14} r={26} fill="#22252C" stroke={INK} strokeWidth={6} />)}
  </g>
);
/** Marreta. */
const Marreta: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = -20 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
    <rect x={-8} y={-10} width={16} height={170} rx={6} fill="#8A6A4A" stroke={INK} strokeWidth={5} />
    <rect x={-60} y={-60} width={120} height={56} rx={8} fill="#5A6070" stroke={INK} strokeWidth={6} />
  </g>
);

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const tA = c.t_regimento - 0.8;
  const tB = c.p_reformar - 0.8;
  const tC = c.v_burocracia - 0.9;
  const tD = c.a_peca - 0.8;
  const tE = c.d_conhece - 0.8;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 e se", a: 0, b: tA, clima: "pergunta", vin: 0.8, push: 0.012, hits: [c.h_regimento, c.h_proposta], punch: [{ at: c.h_regimento, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={pop(t, 0)} />
          <Personagem t={t} x={380} y={FLOOR} s={0.62} v={VIS.comprador} seed={2} acentos={ac} humor="neutro" olhar={0.6} braco={gesto(t, c.h_regimento - 0.3, 10, 130)} />
          <Pop t={t} at={c.h_regimento - 0.15} x={760} y={1250}><Livro x={0} y={0} s={1} aberto={0} /></Pop>
        </>
      ),
      html: (t) => <Etiqueta t={t} at={c.h_proposta - 0.2} x={540} y={480} texto="ANTES DA PROPOSTA" cor="white" size={44} />,
      selo: (t) => <Selo t={t} at={0.1} texto="E SE…?" />,
    },
    {
      id: "2 as regras", a: tA, b: tB, clima: "explica", vin: 0.8, push: 0.012, hits: [c.t_mudanca, c.t_obra, c.t_vaga, c.t_comuns], punch: [{ at: c.t_comuns, s: 1.04 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={960} p={0.85} />
          <Pop t={t} at={tA + 0.1} x={540} y={1300}><Livro x={0} y={0} s={1.5} aberto={1} /></Pop>
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.t_mudanca - 0.15} x={300} y={500} texto="MUDANÇA" cor="white" size={40} />
          <Etiqueta t={t} at={c.t_obra - 0.15} x={780} y={500} texto="OBRA" cor="white" size={40} />
          <Etiqueta t={t} at={c.t_vaga - 0.15} x={300} y={640} texto="VAGA" cor="white" size={40} />
          <Etiqueta t={t} at={c.t_comuns - 0.15} x={780} y={640} texto="ÁREAS COMUNS" cor="white" size={40} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tA + 0.05} texto="EM MUITOS PRÉDIOS" />,
    },
    {
      id: "3 o risco", a: tB, b: tC, clima: "conflito", vin: 0.82, push: 0.014, hits: [c.p_reformar, c.p_temporada, c.p_assinatura], punch: [{ at: c.p_assinatura, s: 1.07 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={960} p={0.85} />
          <Pop t={t} at={c.p_reformar - 0.15} x={300} y={FLOOR}><Marreta x={0} y={-160} s={1} /></Pop>
          <Pop t={t} at={c.p_temporada - 0.15} x={700} y={FLOOR}><Caminhao x={0} y={0} s={1} /></Pop>
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.p_reformar - 0.15} x={300} y={480} texto="REFORMA" cor="white" size={40} />
          <Etiqueta t={t} at={c.p_temporada - 0.15} x={760} y={480} texto="TEMPORADA" cor="white" size={40} />
          <Carimbo t={t} at={c.p_assinatura - 0.1} x={540} y={680} texto="DEPOIS DA ASSINATURA" cor="red" size={50} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tB + 0.05} texto="O RISCO" cor="red" />,
    },
    {
      id: "4 a virada", a: tC, b: tD, clima: "dilema", vin: 0.8, push: 0.012, hits: [c.v_manual, c.v_vive], punch: [{ at: c.v_manual, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={800} p={0.85} />
          <Personagem t={t} x={360} y={FLOOR} s={0.6} v={VIS.A} acentos={ac} humor={t > c.v_manual ? "feliz" : "neutro"} braco={gesto(t, c.v_manual - 0.3, 10, 140)} />
          <Pop t={t} at={c.v_manual - 0.15} x={760} y={1250}><Livro x={0} y={0} s={1} aberto={1} /></Pop>
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.v_burocracia - 0.15} x={540} y={490} texto="NÃO É BUROCRACIA" cor="white" size={40} />
          <Carimbo t={t} at={c.v_manual - 0.1} x={540} y={680} texto="O MANUAL DO PRÉDIO" cor="green" size={54} rot={-3} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tC + 0.05} texto="A VIRADA" cor="green" />,
    },
    {
      id: "5 o metodo", a: tD, b: tE, clima: "explicacao", vin: 0.78, push: 0.01, hits: [c.a_convencao, c.a_marque, c.a_entregue], punch: [{ at: c.a_entregue, s: 1.04 }],
      svg: (t) => (
        <g transform="translate(540 1345) scale(0.7)">
          <Pop t={t} at={tD + 0.2} x={0} y={0}>
            <Checklist t={t} w={860} titulo="ANTES DA PROPOSTA" itens={[
              { k: "REGIMENTO E CONVENÇÃO", at: c.a_convencao - 0.05 },
              { k: "MARQUE O QUE TOCA NO PLANO", at: c.a_marque - 0.05 },
              { k: "ENTREGUE AO CLIENTE", at: c.a_entregue - 0.05 },
            ]} />
          </Pop>
        </g>
      ),
      html: (t) => <Etiqueta t={t} at={tD + 0.1} x={540} y={500} texto="PEÇA À ADMINISTRADORA" cor="white" size={42} />,
      selo: (t) => <Selo t={t} at={tD + 0.05} texto="O MÉTODO" cor="green" />,
    },
    {
      id: "6 sem surpresa", a: tE, b: tFim, clima: "ganho", vin: 0.7, push: 0.01, hits: [c.d_surpresa, c.d_reclamando], punch: [{ at: c.d_surpresa, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.9} />
          <Personagem t={t} x={330} y={FLOOR} s={0.6} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, c.d_conhece - 0.3, 10, 160)} />
          <Personagem t={t} x={760} y={FLOOR} s={0.6} v={VIS.comprador} seed={2} flip humor="feliz" olhar={-0.5} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.d_surpresa - 0.1} x={540} y={560} texto="COMPRA SEM SURPRESA" cor="green" size={54} rot={-3} />,
      selo: (t) => <Selo t={t} at={tE + 0.05} texto="O RESULTADO" cor="green" />,
      flash: c.d_surpresa,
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
