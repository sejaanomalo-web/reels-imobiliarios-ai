import React from "react";
import type { Timeline } from "../../types";
import { aa } from "../../NOV26/kit";
import {
  CamCartoon, Carimbo, Checklist, type Clima, Etiqueta, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, type Visual, acentosDe, gesto, pop,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D1226-10 — "Duas propostas no mesmo dia" (grade 26/12/2026 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Dois envelopes PROPOSTA chegam com uma hora de diferença → o corretor avisa só o primeiro comprador, que sobe a oferta;
 * o segundo descobre pela portaria (PASSADO PARA TRÁS) → o proprietário: POR QUE EU NÃO VI AS DUAS? → quem decide é o dono,
 * regra igual → as duas por escrito ao dono, os dois avisados sem o valor, o mesmo prazo → quem perde de forma justa volta.
 * Personagens e situação ilustrativos.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

const COMP2: Visual = { terno: "#5B6B8C", sombraTerno: "#46546F", pele: "#E0B08A", cabelo: "#5A3A22", calca: "#2E3442", camisa: "#5B6B8C", cabeloTipo: "curto" };
/** Envelope de proposta. */
const Envelope: React.FC<{ x: number; y: number; s?: number; n?: string }> = ({ x, y, s = 1, n }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-80} y={-52} width={160} height={104} rx={8} fill="#E9E2D6" stroke="#16181D" strokeWidth={6} />
    <path d="M-80 -52 L0 12 L80 -52" fill="none" stroke="#16181D" strokeWidth={6} strokeLinejoin="round" />
    {n ? <text x={0} y={44} textAnchor="middle" fill="#16181D" fontFamily="Manrope" fontWeight={800} fontSize={30}>{n}</text> : null}
  </g>
);
/** Relógio único (o mesmo prazo). */
const Relogio: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={70} fill="#F4F1EA" stroke="#16181D" strokeWidth={7} />
    <line x1={0} y1={0} x2={0} y2={-46} stroke="#16181D" strokeWidth={7} strokeLinecap="round" transform={`rotate(${t * 40})`} />
    <line x1={0} y1={0} x2={30} y2={0} stroke="#16181D" strokeWidth={7} strokeLinecap="round" />
    <circle r={7} fill="#16181D" />
  </g>
);

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const tA = c.t_avisou - 0.7;
  const tB = c.p_proprietario - 0.6;
  const tC = c.v_mesa - 1.0;
  const tD = c.a_leve - 0.5;
  const tE = c.d_perdeu - 0.6;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 duas propostas", a: 0, b: tA, clima: "pergunta", vin: 0.8, push: 0.012, hits: [c.h_duas, c.h_hora], punch: [{ at: c.h_hora, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={pop(t, 0)} />
          <Personagem t={t} x={540} y={FLOOR} s={0.62} v={VIS.A} acentos={ac} humor="espanto" braco={gesto(t, c.h_duas - 0.3, 10, 150)} />
          <Pop t={t} at={c.h_duas - 0.1} x={260} y={1180}><Envelope x={0} y={0} n="1" /></Pop>
          <Pop t={t} at={c.h_hora - 0.1} x={820} y={1180}><Envelope x={0} y={0} n="2" /></Pop>
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.h_duas - 0.2} x={540} y={490} texto="DUAS PROPOSTAS · O MESMO IMÓVEL" cor="white" size={42} />
          <Carimbo t={t} at={c.h_hora - 0.1} x={540} y={680} texto="1 HORA DE DIFERENÇA" cor="green" size={56} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.1} texto="NA VIDA REAL" />,
    },
    {
      id: "2 o erro", a: tA, b: tB, clima: "conflito", vin: 0.82, push: 0.012, hits: [c.t_oferta, c.t_portaria, c.t_tras], punch: [{ at: c.t_tras, s: 1.07 }],
      svg: (t) => (
        <>
          <Holofote x={360} chao={FLOOR} w={700} p={0.85} />
          <Personagem t={t} x={240} y={FLOOR} s={0.56} v={VIS.comprador} seed={2} humor="feliz" olhar={0.6} braco={gesto(t, c.t_oferta - 0.3, 10, 150)} />
          <Personagem t={t} x={470} y={FLOOR} s={0.56} v={VIS.A} acentos={ac} flip humor="neutro" olhar={-0.6} />
          <Personagem t={t} x={870} y={FLOOR} s={0.54} v={COMP2} seed={4} flip humor={t > c.t_portaria - 0.2 ? "bravo" : "neutro"} olhar={-0.5} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.t_avisou - 0.15} x={540} y={470} texto="SÓ O PRIMEIRO SOUBE" cor="white" size={42} />
          <Etiqueta t={t} at={c.t_oferta - 0.15} x={330} y={620} texto="SUBIU A OFERTA" cor="dark" size={40} />
          <Etiqueta t={t} at={c.t_portaria - 0.15} x={800} y={620} texto="DESCOBRIU NA PORTARIA" cor="white" size={36} />
          <Carimbo t={t} at={c.t_tras - 0.1} x={540} y={780} texto="PASSADO PARA TRÁS" cor="red" size={56} rot={4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tA + 0.05} texto="O ERRO" cor="red" />,
    },
    {
      id: "3 o dono", a: tB, b: tC, clima: "conflito", vin: 0.82, push: 0.014, hits: [c.p_perguntou, c.p_duas], punch: [{ at: c.p_duas, s: 1.07 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={760} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.64} v={VIS.lider} seed={7} humor="bravo" braco={gesto(t, c.p_perguntou - 0.3, 10, 120)} />
          <Envelope x={250} y={1250} s={0.8} n="1" />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.p_proprietario - 0.15} x={540} y={490} texto="O PROPRIETÁRIO" cor="dark" size={40} />
          <Carimbo t={t} at={c.p_duas - 0.15} x={540} y={680} texto="POR QUE EU NÃO VI AS DUAS?" cor="red" size={48} rot={-3} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tB + 0.05} texto="O DONO" cor="red" />,
    },
    {
      id: "4 a regra", a: tC, b: tD, clima: "dilema", vin: 0.8, push: 0.012, hits: [c.v_decide, c.v_igual], punch: [{ at: c.v_decide, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.6} v={VIS.lider} seed={7} humor="neutro" braco={gesto(t, c.v_decide - 0.3, 10, 140)} />
          <rect x={200} y={1360} width={680} height={36} rx={8} fill="#6E543A" stroke="#16181D" strokeWidth={6} />
          <Pop t={t} at={c.v_mesa - 0.2} x={380} y={1300}><Envelope x={0} y={0} s={0.75} n="1" /></Pop>
          <Pop t={t} at={c.v_mesa} x={700} y={1300}><Envelope x={0} y={0} s={0.75} n="2" /></Pop>
        </>
      ),
      html: (t) => (
        <>
          <Carimbo t={t} at={c.v_decide - 0.1} x={540} y={520} texto="QUEM DECIDE É O DONO" cor="green" size={56} rot={-3} />
          <Etiqueta t={t} at={c.v_igual - 0.15} x={540} y={720} texto="A REGRA VALE IGUAL PARA TODOS" cor="white" size={40} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tC + 0.05} texto="A VIRADA" cor="green" />,
    },
    {
      id: "5 o metodo", a: tD, b: tE, clima: "explicacao", vin: 0.78, push: 0.01, hits: [c.a_escrito, c.a_valor, c.a_prazo], punch: [{ at: c.a_prazo, s: 1.04 }],
      svg: (t) => (
        <>
          <g transform="translate(540 1345) scale(0.7)">
            <Pop t={t} at={tD + 0.2} x={0} y={0}>
              <Checklist t={t} w={860} titulo="DUAS PROPOSTAS NA MESA" itens={[
                { k: "AS DUAS AO DONO, POR ESCRITO", at: c.a_escrito - 0.05 },
                { k: "AVISE OS DOIS, SEM O VALOR", at: c.a_valor - 0.05 },
                { k: "O MESMO PRAZO PARA OS DOIS", at: c.a_prazo - 0.05 },
              ]} />
            </Pop>
          </g>
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={tD + 0.1} x={540} y={500} texto="TRÊS PASSOS" cor="white" size={42} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tD + 0.05} texto="O MÉTODO" cor="green" />,
    },
    {
      id: "6 justo", a: tE, b: tFim, clima: "ganho", vin: 0.7, push: 0.01, hits: [c.d_proximo, c.d_justa], punch: [{ at: c.d_justa, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.9} />
          <Personagem t={t} x={380} y={FLOOR} s={0.6} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, c.d_perdeu - 0.3, 10, 150)} />
          <Personagem t={t} x={720} y={FLOOR} s={0.58} v={COMP2} seed={4} flip humor="feliz" olhar={-0.5} braco={140} />
          <Relogio x={860} y={1120} s={0.8} t={t} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.d_proximo - 0.15} x={540} y={500} texto="O PRÓXIMO IMÓVEL, COM VOCÊ" cor="white" size={42} />
          <Carimbo t={t} at={c.d_justa - 0.1} x={540} y={700} texto="PERDEU DE FORMA JUSTA" cor="green" size={54} rot={-3} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tE + 0.05} texto="O RESULTADO" cor="green" />,
      flash: c.d_justa,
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
