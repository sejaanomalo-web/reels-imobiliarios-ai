import React from "react";
import type { Timeline } from "../../types";
import { aa } from "../../NOV26/kit";
import {
  CamCartoon, Carimbo, Checklist, type Clima, Etiqueta, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, type Visual, acentosDe, gesto, pop,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D1227-15 — "Dois mil dólares sem pedir licença" (grade 27/12/2026 · 15h · FORA DA BOLHA · Cartoon explicativo).
 * Recepção de hotel (genérico, sem marca): a funcionária resolve na hora, selo ATÉ US$ 2 MIL · SEM PEDIR LICENÇA →
 * "por muitos anos, segundo relatos" → na venda, VOU VER COM O DONO → o cliente pergunta do ar-condicionado e o relógio
 * corre 2 DIAS → ficha COMBINADO COM O DONO (o que fica, entrega, pagamento) → resposta na hora, cliente interessado.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

const INK = "#16181D";
const HOSP: Visual = { terno: "#5B6B8C", sombraTerno: "#46546F", pele: "#E0B08A", cabelo: "#5A3A22", calca: "#2E3442", camisa: "#5B6B8C", cabeloTipo: "curto" };
const FUNC: Visual = { terno: "#2E323B", sombraTerno: "#22252C", pele: "#9A6444", cabelo: "#151012", gravata: "#E9E2D6", calca: "#22252C", cabeloTipo: "coque" };
/** Balcão de recepção genérico. */
const Balcao: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-260} y={-150} width={520} height={150} rx={10} fill="#3A3F4A" stroke={INK} strokeWidth={7} />
    <rect x={-280} y={-170} width={560} height={30} rx={8} fill="#5A6070" stroke={INK} strokeWidth={7} />
    <circle cx={180} cy={-190} r={18} fill="#E9E2D6" stroke={INK} strokeWidth={6} />
  </g>
);
/** Mala com a alça quebrada. */
const Mala: React.FC<{ x: number; y: number; ok?: boolean }> = ({ x, y, ok = false }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-70} y={-110} width={140} height={110} rx={14} fill="#8A6A4A" stroke={INK} strokeWidth={6} />
    {ok ? <path d="M-28 -110 v-26 h56 v26" fill="none" stroke={INK} strokeWidth={8} /> : <path d="M-28 -110 v-26 h18 M14 -136 h14 v26" fill="none" stroke={INK} strokeWidth={8} />}
  </g>
);
/** Ar-condicionado com interrogação. */
const ArCond: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-120} y={-42} width={240} height={84} rx={14} fill="#F4F1EA" stroke={INK} strokeWidth={7} />
    {[0, 1, 2].map((i) => <line key={i} x1={-90} y1={10 + i * 0} x2={90} y2={10} stroke="#B8BDC6" strokeWidth={6} transform={`translate(0 ${i * 10})`} />)}
  </g>
);
const Relogio: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={70} fill="#F4F1EA" stroke={INK} strokeWidth={7} />
    <line x1={0} y1={0} x2={0} y2={-46} stroke={INK} strokeWidth={7} strokeLinecap="round" transform={`rotate(${t * 220})`} />
    <line x1={0} y1={0} x2={30} y2={0} stroke={INK} strokeWidth={7} strokeLinecap="round" transform={`rotate(${t * 18})`} />
    <circle r={7} fill={INK} />
  </g>
);

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const tA = c.t_autonomia - 0.8;
  const tB = c.v_venda - 0.8;
  const tC = c.p_pergunta - 0.8;
  const tD = c.a_anunciar - 0.8;
  const tE = c.d_resposta - 0.8;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 o hotel", a: 0, b: tA, clima: "evento", vin: 0.8, push: 0.012, hits: [c.h_funcionario, c.h_dolares, c.h_licenca], punch: [{ at: c.h_dolares, s: 1.07 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={960} p={pop(t, 0)} />
          <Balcao x={700} y={FLOOR - 40} />
          <Personagem t={t} x={720} y={FLOOR - 120} s={0.5} v={FUNC} seed={3} flip acentos={ac} humor="feliz" braco={gesto(t, c.h_funcionario - 0.3, 10, 140)} />
          <Personagem t={t} x={290} y={FLOOR} s={0.6} v={HOSP} seed={1} humor={t > c.h_licenca ? "feliz" : "triste"} />
          <Mala x={400} y={FLOOR} ok={t > c.h_licenca} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.h_hotel - 0.2} x={540} y={470} texto="HOTEL DE LUXO" cor="white" size={42} />
          <Carimbo t={t} at={c.h_dolares - 0.1} x={540} y={650} texto="ATÉ US$ 2 MIL" sub="SEM PEDIR LICENÇA" cor="green" size={60} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.1} texto="FORA DA BOLHA" />,
    },
    {
      id: "2 como era", a: tA, b: tB, clima: "explica", vin: 0.8, push: 0.012, hits: [c.t_relatos, c.t_resolvido], punch: [{ at: c.t_resolvido, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={960} p={0.85} />
          <Balcao x={540} y={FLOOR - 40} />
          <Personagem t={t} x={540} y={FLOOR - 120} s={0.52} v={FUNC} seed={3} acentos={ac} humor="feliz" braco={gesto(t, c.t_resolvido - 0.3, 10, 160)} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.t_autonomia - 0.15} x={540} y={470} texto="POR MUITOS ANOS" cor="white" size={42} />
          <Etiqueta t={t} at={c.t_resolvido - 0.15} x={540} y={600} texto="RESOLVIDO NA HORA" cor="green" size={44} />
          <Etiqueta t={t} at={c.t_gerente - 0.15} x={540} y={720} texto="SEM ESPERAR O GERENTE" cor="dark" size={36} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tA + 0.05} texto="SEGUNDO RELATOS" />,
    },
    {
      id: "3 a frase", a: tB, b: tC, clima: "conflito", vin: 0.82, push: 0.014, hits: [c.v_trava, c.v_dono], punch: [{ at: c.v_dono, s: 1.07 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={760} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.64} v={VIS.A} acentos={ac} humor="neutro" braco={gesto(t, c.v_venda - 0.3, 10, 120)} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.v_venda - 0.15} x={540} y={470} texto="NA VENDA DE IMÓVEL" cor="white" size={42} />
          <Carimbo t={t} at={c.v_dono - 0.1} x={540} y={660} texto="VOU VER COM O DONO" cor="red" size={54} rot={-3} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tB + 0.05} texto="A VIRADA" cor="red" />,
    },
    {
      id: "4 a espera", a: tC, b: tD, clima: "tensao", vin: 0.82, push: 0.014, hits: [c.p_fica, c.p_dias], punch: [{ at: c.p_dias, s: 1.07 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <ArCond x={720} y={1150} />
          <Personagem t={t} x={330} y={FLOOR} s={0.58} v={VIS.comprador} seed={2} acentos={ac} humor={t > c.p_dias - 0.2 ? "triste" : "neutro"} olhar={0.6} />
          <Pop t={t} at={c.p_demora - 0.15} x={790} y={1390}><Relogio x={0} y={0} s={1} t={t} /></Pop>
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.p_pergunta - 0.15} x={540} y={470} texto="O AR-CONDICIONADO FICA?" cor="white" size={42} />
          <Carimbo t={t} at={c.p_dias - 0.1} x={540} y={660} texto="RESPOSTA EM 2 DIAS" cor="red" size={52} rot={4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tC + 0.05} texto="O CUSTO" cor="red" />,
    },
    {
      id: "5 o combinado", a: tD, b: tE, clima: "explicacao", vin: 0.78, push: 0.01, hits: [c.a_fica, c.a_entrega, c.a_pagamento], punch: [{ at: c.a_pagamento, s: 1.04 }],
      svg: (t) => (
        <g transform="translate(540 1345) scale(0.7)">
          <Pop t={t} at={tD + 0.2} x={0} y={0}>
            <Checklist t={t} w={860} titulo="COMBINADO COM O DONO" itens={[
              { k: "O QUE FICA NO IMÓVEL", at: c.a_fica - 0.05 },
              { k: "DATAS POSSÍVEIS DE ENTREGA", at: c.a_entrega - 0.05 },
              { k: "FORMAS DE PAGAMENTO", at: c.a_pagamento - 0.05 },
            ]} />
          </Pop>
        </g>
      ),
      html: (t) => <Etiqueta t={t} at={tD + 0.1} x={540} y={500} texto="ANTES DE ANUNCIAR" cor="white" size={42} />,
      selo: (t) => <Selo t={t} at={tD + 0.05} texto="O MÉTODO" cor="green" />,
    },
    {
      id: "6 na hora", a: tE, b: tFim, clima: "ganho", vin: 0.7, push: 0.01, hits: [c.d_interessado, c.d_esfria], punch: [{ at: c.d_interessado, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.9} />
          <Personagem t={t} x={330} y={FLOOR} s={0.6} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, c.d_resposta - 0.3, 10, 160)} />
          <Personagem t={t} x={760} y={FLOOR} s={0.6} v={VIS.comprador} seed={2} flip humor="feliz" olhar={-0.5} />
        </>
      ),
      html: (t) => (
        <>
          <Carimbo t={t} at={c.d_resposta - 0.1} x={540} y={520} texto="RESPOSTA NA HORA" cor="green" size={56} rot={-3} />
          <Etiqueta t={t} at={c.d_esfria - 0.15} x={540} y={720} texto="ESPERAR O DONO ESFRIA" cor="dark" size={38} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tE + 0.05} texto="O RESULTADO" cor="green" />,
      flash: c.d_resposta,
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
