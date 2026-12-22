import React from "react";
import type { Timeline } from "../../types";
import { aa } from "../../NOV26/kit";
import { C } from "../../../theme";
import {
  CamCartoon, Carimbo, Checklist, type Clima, Etiqueta, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto, pop,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D1228-21 — "Salva meu número" (grade 28/12/2026 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * O corretor aperta ENVIAR para a lista → os envelopes voam para os celulares e parte bate no vidro (NÃO SALVOU) → a regra da
 * lista de transmissão → o cliente sem notificação → O CONTATO NUNCA FOI SALVO → o pedido no primeiro atendimento e a
 * mensagem de teste → todos os celulares acendem. Celulares genéricos, sem marca; personagens ilustrativos.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

const INK = "#16181D";
/** Celular genérico. */
const Fone: React.FC<{ x: number; y: number; s?: number; aceso?: number; vidro?: boolean }> = ({ x, y, s = 1, aceso = 0, vidro = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-50} y={-90} width={100} height={180} rx={16} fill="#22252C" stroke={INK} strokeWidth={6} />
    <rect x={-38} y={-72} width={76} height={140} rx={8} fill={aceso > 0.5 ? aa(0.9) : "#3A3F4A"} />
    {vidro ? <line x1={-38} y1={-72} x2={38} y2={68} stroke={C.warn} strokeWidth={8} strokeLinecap="round" /> : null}
  </g>
);
/** Envelope pequeno. */
const Env: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-34} y={-22} width={68} height={44} rx={5} fill="#E9E2D6" stroke={INK} strokeWidth={4} />
    <path d="M-34 -22 L0 6 L34 -22" fill="none" stroke={INK} strokeWidth={4} />
  </g>
);
const FONES = [160, 380, 600, 820];
const OK = [true, false, true, false];

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const tA = c.t_transmissao - 0.8;
  const tB = c.p_conversou - 0.8;
  const tC = c.v_problema - 0.9;
  const tD = c.a_primeiro - 0.8;
  const tE = c.d_salva - 0.8;
  const tFim = c.cta_quer - 0.05;
  const voo = (t: number, i: number) => Math.min(1, Math.max(0, (t - c.h_novos - i * 0.12) / 0.8));
  return [
    {
      id: "1 a lista", a: 0, b: tA, clima: "evento", vin: 0.8, push: 0.012, hits: [c.h_duzentos, c.h_nunca], punch: [{ at: c.h_nunca, s: 1.07 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={960} p={pop(t, 0)} />
          {FONES.map((x, i) => {
            const v = voo(t, i);
            const bate = !OK[i] && v >= 1;
            return (
              <g key={x}>
                <Fone x={x} y={1290} s={0.9} aceso={OK[i] && v >= 1 ? 1 : 0} vidro={bate && t > c.h_nunca - 0.1} />
                {v > 0 && v < 1 ? <Env x={540 + (x - 540) * v} y={1500 - 380 * v} s={0.9} /> : null}
                {bate ? <Env x={x} y={1440 + Math.min(60, (t - c.h_nunca) * 120)} s={0.8} /> : null}
              </g>
            );
          })}
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.h_lista - 0.2} x={540} y={480} texto="LISTA DE IMÓVEIS NOVOS" cor="white" size={42} />
          <Carimbo t={t} at={c.h_nunca - 0.1} x={540} y={680} texto="UMA PARTE NUNCA RECEBE" cor="red" size={50} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.1} texto="IDEIA" />,
    },
    {
      id: "2 a regra", a: tA, b: tB, clima: "explica", vin: 0.8, push: 0.012, hits: [c.t_salvou, c.t_agenda], punch: [{ at: c.t_salvou, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Fone x={360} y={1300} s={1.2} aceso={1} />
          <Fone x={720} y={1300} s={1.2} aceso={0} vidro={t > c.t_salvou} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.t_transmissao - 0.15} x={540} y={480} texto="LISTA DE TRANSMISSÃO" cor="white" size={42} />
          <Etiqueta t={t} at={c.t_salvou - 0.15} x={360} y={640} texto="SALVOU: RECEBE" cor="green" size={38} />
          <Etiqueta t={t} at={c.t_agenda - 0.15} x={720} y={760} texto="NÃO SALVOU: NADA" cor="red" size={38} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tA + 0.05} texto="A REGRA" />,
    },
    {
      id: "3 sem aviso", a: tB, b: tC, clima: "conflito", vin: 0.82, push: 0.014, hits: [c.p_fora, c.p_aviso], punch: [{ at: c.p_aviso, s: 1.07 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Personagem t={t} x={330} y={FLOOR} s={0.6} v={VIS.A} acentos={ac} humor="neutro" braco={gesto(t, c.p_conversou - 0.3, 10, 120)} />
          <Personagem t={t} x={760} y={FLOOR} s={0.6} v={VIS.comprador} seed={2} flip humor="neutro" olhar={-0.4} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.p_contato - 0.15} x={540} y={480} texto="NÃO SALVOU O CONTATO" cor="white" size={40} />
          <Carimbo t={t} at={c.p_aviso - 0.1} x={540} y={670} texto="SEM AVISO NENHUM" cor="red" size={54} rot={4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tB + 0.05} texto="O EFEITO" cor="red" />,
    },
    {
      id: "4 a virada", a: tC, b: tD, clima: "dilema", vin: 0.8, push: 0.012, hits: [c.v_contato, c.v_salvo], punch: [{ at: c.v_salvo, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={760} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.64} v={VIS.A} acentos={ac} humor={t > c.v_salvo - 0.2 ? "espanto" : "neutro"} braco={gesto(t, c.v_problema - 0.3, 10, 120)} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.v_mensagem - 0.15} x={540} y={490} texto="NÃO É A MENSAGEM" cor="white" size={40} />
          <Carimbo t={t} at={c.v_salvo - 0.1} x={540} y={680} texto="É O CONTATO SALVO" cor="green" size={54} rot={-3} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tC + 0.05} texto="A VIRADA" cor="green" />,
    },
    {
      id: "5 o metodo", a: tD, b: tE, clima: "explicacao", vin: 0.78, push: 0.01, hits: [c.a_salva, c.a_teste, c.a_recebeu], punch: [{ at: c.a_teste, s: 1.04 }],
      svg: (t) => (
        <g transform="translate(540 1345) scale(0.7)">
          <Pop t={t} at={tD + 0.2} x={0} y={0}>
            <Checklist t={t} w={860} titulo="NO PRIMEIRO ATENDIMENTO" itens={[
              { k: "SALVA MEU NÚMERO", at: c.a_salva - 0.05 },
              { k: "NOME + CORRETOR", at: c.a_corretor - 0.05 },
              { k: "MENSAGEM DE TESTE", at: c.a_teste - 0.05 },
            ]} />
          </Pop>
        </g>
      ),
      html: (t) => <Etiqueta t={t} at={c.a_recebeu - 0.15} x={540} y={500} texto="VEJA QUEM RECEBEU" cor="white" size={42} />,
      selo: (t) => <Selo t={t} at={tD + 0.05} texto="O MÉTODO" cor="green" />,
    },
    {
      id: "6 todos recebem", a: tE, b: tFim, clima: "ganho", vin: 0.7, push: 0.01, hits: [c.d_receber, c.d_novo], punch: [{ at: c.d_receber, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.9} />
          {FONES.map((x, i) => <Fone key={x} x={x} y={1300} s={0.9} aceso={t > c.d_receber - 0.2 + i * 0.08 ? 1 : 0} />)}
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.d_receber - 0.1} x={540} y={600} texto="CADA IMÓVEL NOVO CHEGA" cor="green" size={50} rot={-3} />,
      selo: (t) => <Selo t={t} at={tE + 0.05} texto="O RESULTADO" cor="green" />,
      flash: c.d_receber,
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
