import React from "react";
import type { Timeline } from "../../types";
import { aa } from "../../NOV26/kit";
import {
  CamCartoon, Carimbo, Checklist, type Clima, Etiqueta, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto, pop,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D1227-10 — "O laudo veio menor" (grade 27/12/2026 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * A carta APROVADO → o envelope do LAUDO e o carimbo −R$ 40 MIL → a balança CONTRATO × AVALIAÇÃO, o banco pega o menor →
 * a diferença sai do bolso a poucos dias de assinar → O PROBLEMA NÃO FOI O LAUDO → checklist SE O LAUDO VIER MENOR →
 * conversa, não desistência. Regra descrita com "costuma"; personagens ilustrativos.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

const INK = "#16181D";
/** Carta de aprovação. */
const Carta: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(-6)`}>
    <rect x={-90} y={-115} width={180} height={230} rx={8} fill="#F4F1EA" stroke={INK} strokeWidth={6} />
    {[0, 1, 2].map((i) => <line key={i} x1={-60} y1={-70 + i * 30} x2={60 - i * 20} y2={-70 + i * 30} stroke="#B8BDC6" strokeWidth={8} strokeLinecap="round" />)}
    <circle cx={0} cy={50} r={38} fill={aa(0.9)} stroke={INK} strokeWidth={6} />
    <path d="M-16 50 l12 12 l22 -26" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
/** Envelope do laudo. */
const Laudo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(5)`}>
    <rect x={-95} y={-62} width={190} height={124} rx={8} fill="#E9E2D6" stroke={INK} strokeWidth={6} />
    <path d="M-95 -62 L0 12 L95 -62" fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <text x={0} y={50} textAnchor="middle" fill={INK} fontFamily="Manrope" fontWeight={800} fontSize={28}>LAUDO</text>
  </g>
);
/** Balança: o prato da avaliação (mais leve) sobe; o banco usa o menor. */
const Balanca: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => {
  const ang = -10 * k;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-10} y={0} width={20} height={300} fill="#3A3F4A" stroke={INK} strokeWidth={6} />
      <rect x={-110} y={290} width={220} height={30} rx={8} fill="#3A3F4A" stroke={INK} strokeWidth={6} />
      <g transform={`rotate(${ang})`}>
        <rect x={-300} y={-10} width={600} height={20} rx={8} fill="#5A6070" stroke={INK} strokeWidth={6} />
        {[-280, 280].map((px, i) => (
          <g key={px} transform={`translate(${px} 0) rotate(${-ang})`}>
            <line x1={-60} y1={110} x2={0} y2={0} stroke={INK} strokeWidth={5} />
            <line x1={60} y1={110} x2={0} y2={0} stroke={INK} strokeWidth={5} />
            <rect x={-95} y={105} width={190} height={26} rx={10} fill={i === 1 && k > 0.5 ? aa(0.9) : "#B8BDC6"} stroke={INK} strokeWidth={6} />
          </g>
        ))}
      </g>
      <circle r={16} fill={INK} />
    </g>
  );
};

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const tA = c.t_entrada - 0.8;
  const tB = c.p_emprestimo - 0.8;
  const tC = c.v_problema - 0.9;
  const tD = c.a_explique - 0.8;
  const tE = c.d_plano - 0.8;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 aprovado", a: 0, b: tA, clima: "evento", vin: 0.8, push: 0.012, hits: [c.h_aprovado, c.h_laudo, c.h_quarenta], punch: [{ at: c.h_quarenta, s: 1.07 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={pop(t, 0)} />
          <Personagem t={t} x={360} y={FLOOR} s={0.62} v={VIS.comprador} seed={2} acentos={ac} humor={t > c.h_laudo - 0.1 ? "espanto" : "feliz"} braco={gesto(t, c.h_aprovado - 0.3, 10, 150)} />
          <Pop t={t} at={c.h_aprovado - 0.15} x={720} y={1180}><Carta x={0} y={0} s={1} /></Pop>
          <Pop t={t} at={c.h_laudo - 0.15} x={760} y={1380}><Laudo x={0} y={0} s={0.9} /></Pop>
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.h_financiament - 0.2} x={540} y={480} texto="FINANCIAMENTO APROVADO" cor="green" size={44} />
          <Carimbo t={t} at={c.h_quarenta - 0.1} x={540} y={680} texto="LAUDO: R$ 40 MIL ABAIXO" cor="red" size={52} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.1} texto="NA VIDA REAL" />,
    },
    {
      id: "2 a regra", a: tA, b: tB, clima: "explica", vin: 0.8, push: 0.012, hits: [c.t_menor, c.t_contrato, c.t_avaliacao], punch: [{ at: c.t_menor, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={960} p={0.85} />
          <Balanca x={540} y={1150} k={pop(t, c.t_avaliacao - 0.1)} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.t_entrada - 0.15} x={540} y={470} texto="A ENTRADA ESTAVA SEPARADA" cor="white" size={40} />
          <Etiqueta t={t} at={c.t_menor - 0.15} x={540} y={600} texto="O BANCO COSTUMA USAR O MENOR" cor="dark" size={40} />
          <Etiqueta t={t} at={c.t_contrato - 0.15} x={260} y={1330} texto="CONTRATO" cor="white" size={36} />
          <Etiqueta t={t} at={c.t_avaliacao - 0.15} x={820} y={1250} texto="AVALIAÇÃO" cor="green" size={36} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tA + 0.05} texto="A REGRA" />,
    },
    {
      id: "3 o bolso", a: tB, b: tC, clima: "conflito", vin: 0.82, push: 0.014, hits: [c.p_diferenca, c.p_bolso], punch: [{ at: c.p_bolso, s: 1.07 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={760} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.66} v={VIS.comprador} seed={2} acentos={ac} humor="triste" />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.p_emprestimo - 0.15} x={540} y={470} texto="LAUDO MENOR, EMPRÉSTIMO MENOR" cor="white" size={40} />
          <Carimbo t={t} at={c.p_bolso - 0.1} x={540} y={650} texto="A DIFERENÇA SAI DO BOLSO" cor="red" size={50} rot={4} />
          <Etiqueta t={t} at={c.p_assinar - 0.15} x={540} y={830} texto="A POUCOS DIAS DE ASSINAR" cor="dark" size={36} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tB + 0.05} texto="O EFEITO" cor="red" />,
    },
    {
      id: "4 a virada", a: tC, b: tD, clima: "dilema", vin: 0.8, push: 0.012, hits: [c.v_ninguem, c.v_proposta], punch: [{ at: c.v_ninguem, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={760} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.64} v={VIS.A} acentos={ac} humor={t > c.v_ninguem - 0.2 ? "espanto" : "neutro"} braco={gesto(t, c.v_problema - 0.3, 10, 120)} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.v_problema - 0.15} x={540} y={490} texto="O PROBLEMA NÃO FOI O LAUDO" cor="white" size={40} />
          <Carimbo t={t} at={c.v_ninguem - 0.1} x={540} y={680} texto="NINGUÉM FALOU ANTES" cor="green" size={54} rot={-3} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tC + 0.05} texto="A VIRADA" cor="green" />,
    },
    {
      id: "5 o metodo", a: tD, b: tE, clima: "explicacao", vin: 0.78, push: 0.01, hits: [c.a_explique, c.a_reserva, c.a_contrato], punch: [{ at: c.a_contrato, s: 1.04 }],
      svg: (t) => (
        <g transform="translate(540 1345) scale(0.7)">
          <Pop t={t} at={tD + 0.2} x={0} y={0}>
            <Checklist t={t} w={860} titulo="SE O LAUDO VIER MENOR" itens={[
              { k: "EXPLIQUE A REGRA NO COMEÇO", at: c.a_explique - 0.05 },
              { k: "TEM RESERVA PARA A DIFERENÇA?", at: c.a_reserva - 0.05 },
              { k: "COMBINADO NO CONTRATO", at: c.a_contrato - 0.05 },
            ]} />
          </Pop>
        </g>
      ),
      html: (t) => <Etiqueta t={t} at={tD + 0.1} x={540} y={500} texto="ANTES DA PROPOSTA" cor="white" size={42} />,
      selo: (t) => <Selo t={t} at={tD + 0.05} texto="O MÉTODO" cor="green" />,
    },
    {
      id: "6 conversa", a: tE, b: tFim, clima: "ganho", vin: 0.7, push: 0.01, hits: [c.d_conversa, c.d_desistencia], punch: [{ at: c.d_conversa, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.9} />
          <Personagem t={t} x={330} y={FLOOR} s={0.6} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, c.d_plano - 0.3, 10, 160)} />
          <Personagem t={t} x={760} y={FLOOR} s={0.6} v={VIS.comprador} seed={2} flip humor="feliz" olhar={-0.5} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.d_plano - 0.15} x={540} y={500} texto="PLANO COMBINADO ANTES" cor="white" size={42} />
          <Carimbo t={t} at={c.d_conversa - 0.1} x={540} y={700} texto="CONVERSA, NÃO DESISTÊNCIA" cor="green" size={50} rot={-3} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tE + 0.05} texto="O RESULTADO" cor="green" />,
      flash: c.d_conversa,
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
