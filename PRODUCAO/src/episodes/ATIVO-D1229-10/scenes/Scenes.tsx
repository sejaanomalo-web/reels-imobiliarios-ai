import React from "react";
import type { Timeline } from "../../types";
import { aa } from "../../NOV26/kit";
import {
  CamCartoon, Carimbo, Chave, Checklist, type Clima, Contador, Etiqueta, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto, pop,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D1229-10 — "A chave que não abriu" (grade 29/12/2026 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * O corretor na porta com o casal atrás; a chave não gira → o molho com doze chaves parecidas, o casal no celular →
 * 15 minutos, a porta abre e o cliente entra cansado (SE NEM A CHAVE FUNCIONA…) → A VISITA COMEÇA NA PORTA → checklist
 * NA VÉSPERA → a porta que abre de primeira. Situação ilustrativa.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

const INK = "#16181D";
/** Porta de madeira no batente; `abre` 0..1 gira a folha. */
const PortaC: React.FC<{ x: number; y: number; s?: number; abre?: number; tranca?: boolean }> = ({ x, y, s = 1, abre = 0, tranca = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-130} y={-470} width={260} height={470} fill="#22252C" stroke={INK} strokeWidth={8} />
    <g transform={`translate(-120 0) scale(${1 - 0.75 * abre} 1)`}>
      <rect x={0} y={-460} width={240} height={460} fill="#8A6A4A" stroke={INK} strokeWidth={7} />
      <rect x={30} y={-420} width={180} height={160} rx={6} fill="none" stroke="#6E5238" strokeWidth={6} />
      <rect x={30} y={-220} width={180} height={180} rx={6} fill="none" stroke="#6E5238" strokeWidth={6} />
      <circle cx={205} cy={-240} r={14} fill="#C9CED6" stroke={INK} strokeWidth={5} />
      <rect x={198} y={-210} width={14} height={26} rx={4} fill={tranca ? "#5A6070" : "#C9CED6"} stroke={INK} strokeWidth={4} />
    </g>
  </g>
);
/** Molho de chaves: n chaves em leque. */
const Molho: React.FC<{ n?: number; s?: number; t: number }> = ({ n = 12, s = 1, t }) => (
  <g transform={`scale(${s})`}>
    <circle cx={0} cy={0} r={46} fill="none" stroke="#C9CED6" strokeWidth={10} />
    {Array.from({ length: n }, (_, i) => (
      <g key={i} transform={`rotate(${-150 + (i * 300) / (n - 1) + Math.sin(t * 6 + i) * 3}) translate(52 0) scale(1.4)`}>
        <g fill="#C9CED6" stroke={INK} strokeWidth={3}><circle cx={0} cy={0} r={14} /><rect x={10} y={-5} width={60} height={10} rx={3} /><rect x={50} y={4} width={8} height={12} /></g>
      </g>
    ))}
  </g>
);

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const tA = c.t_segunda - 0.8;
  const tB = c.p_quinze - 0.8;
  const tC = c.v_visita - 0.9;
  const tD = c.a_vespera - 0.8;
  const tE = c.d_porta - 0.8;
  const tFim = c.cta_quer - 0.05;
  const giro = (t: number, at: number) => (t > at ? Math.sin((t - at) * 18) * 14 * Math.max(0, 1 - (t - at) / 1.2) : 0);
  return [
    {
      id: "1 a porta", a: 0, b: tA, clima: "conflito", vin: 0.82, push: 0.012, hits: [c.h_chave, c.h_gira], punch: [{ at: c.h_gira, s: 1.07 }],
      svg: (t) => (
        <>
          <Holofote x={600} chao={FLOOR} w={900} p={pop(t, 0)} />
          <PortaC x={720} y={FLOOR} s={1.05} tranca />
          <Personagem t={t} x={470} y={FLOOR} s={0.62} v={VIS.A} acentos={ac} humor={t > c.h_gira ? "espanto" : "neutro"} olhar={0.6} braco={gesto(t, c.h_chave - 0.4, 10, 75) + giro(t, c.h_gira)} item={<g transform="rotate(-90) scale(1.4)"><Chave /></g>} />
          <Personagem t={t} x={190} y={FLOOR} s={0.52} v={VIS.comprador} seed={2} humor="neutro" olhar={0.6} />
        </>
      ),
      html: (t) => <Etiqueta t={t} at={c.h_gira - 0.15} x={540} y={500} texto="NÃO GIRA" cor="red" size={50} />,
      selo: (t) => <Selo t={t} at={0.1} texto="A VISITA" />,
    },
    {
      id: "2 o molho", a: tA, b: tB, clima: "conflito", vin: 0.82, push: 0.014, hits: [c.t_segunda, c.t_terceira, c.t_molho, c.t_doze], punch: [{ at: c.t_doze, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={960} p={0.85} />
          <Pop t={t} at={c.t_molho - 0.15} x={540} y={1330}><Molho t={t} s={1.25} /></Pop>
          <Personagem t={t} x={190} y={FLOOR} s={0.5} v={VIS.comprador} seed={2} humor="neutro" olhar={-0.4} braco={gesto(t, c.t_celular - 0.3, 10, 60)} />
          <Personagem t={t} x={880} y={FLOOR} s={0.5} v={VIS.B} seed={4} flip humor="neutro" olhar={-0.5} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.t_segunda - 0.15} x={300} y={480} texto="2ª" cor="white" size={44} />
          <Etiqueta t={t} at={c.t_terceira - 0.15} x={780} y={480} texto="3ª" cor="white" size={44} />
          <Etiqueta t={t} at={c.t_doze - 0.15} x={540} y={620} texto="12 CHAVES PARECIDAS" cor="red" size={44} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tA + 0.05} texto="O MOLHO" cor="red" />,
    },
    {
      id: "3 quinze minutos", a: tB, b: tC, clima: "tensao", vin: 0.82, push: 0.014, hits: [c.p_quinze, c.p_abre, c.p_cansado, c.p_pergunta], punch: [{ at: c.p_pergunta, s: 1.07 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={960} p={0.85} />
          <PortaC x={760} y={FLOOR} s={0.95} abre={pop(t, c.p_abre - 0.1)} />
          <Personagem t={t} x={380} y={FLOOR} s={0.6} v={VIS.comprador} seed={2} acentos={ac} humor={t > c.p_cansado - 0.1 ? "triste" : "neutro"} olhar={0.6} />
        </>
      ),
      html: (t) => (
        <>
          <Contador t={t} at={c.p_quinze - 0.2} de={0} ate={15} x={540} y={540} size={110} sufixo=" MIN" cor="red" dur={0.8} />
          <Carimbo t={t} at={c.p_pergunta - 0.1} x={540} y={720} texto="SE NEM A CHAVE FUNCIONA…" cor="red" size={44} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tB + 0.05} texto="O EFEITO" cor="red" />,
    },
    {
      id: "4 a virada", a: tC, b: tD, clima: "dilema", vin: 0.8, push: 0.012, hits: [c.v_sala, c.v_porta], punch: [{ at: c.v_porta, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={800} p={0.85} />
          <PortaC x={540} y={FLOOR} s={1.1} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.v_sala - 0.15} x={540} y={490} texto="NÃO É NA SALA" cor="white" size={42} />
          <Carimbo t={t} at={c.v_porta - 0.1} x={540} y={680} texto="A VISITA COMEÇA NA PORTA" cor="green" size={48} rot={-3} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tC + 0.05} texto="A VIRADA" cor="green" />,
    },
    {
      id: "5 o metodo", a: tD, b: tE, clima: "explicacao", vin: 0.78, push: 0.01, hits: [c.a_teste, c.a_etiqueta, c.a_portaria], punch: [{ at: c.a_elevador, s: 1.04 }],
      svg: (t) => (
        <g transform="translate(540 1345) scale(0.7)">
          <Pop t={t} at={tD + 0.2} x={0} y={0}>
            <Checklist t={t} w={860} titulo="NA VÉSPERA" itens={[
              { k: "TESTE A CHAVE NA PORTA", at: c.a_teste - 0.05 },
              { k: "ETIQUETA COLORIDA NA CERTA", at: c.a_etiqueta - 0.05 },
              { k: "PORTÃO, GARAGEM, ELEVADOR", at: c.a_elevador - 0.05 },
            ]} />
          </Pop>
        </g>
      ),
      html: (t) => <Etiqueta t={t} at={c.a_portaria - 0.15} x={540} y={500} texto="CONFIRME COM A PORTARIA" cor="white" size={42} />,
      selo: (t) => <Selo t={t} at={tD + 0.05} texto="O MÉTODO" cor="green" />,
    },
    {
      id: "6 de primeira", a: tE, b: tFim, clima: "ganho", vin: 0.7, push: 0.01, hits: [c.d_primeira, c.d_cuidado], punch: [{ at: c.d_primeira, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.9} />
          <PortaC x={760} y={FLOOR} s={0.95} abre={pop(t, c.d_primeira - 0.1)} />
          <Personagem t={t} x={430} y={FLOOR} s={0.58} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, c.d_porta - 0.3, 10, 80)} item={<g transform="rotate(-90) scale(1.4)"><Chave /></g>} />
          <Personagem t={t} x={170} y={FLOOR} s={0.5} v={VIS.comprador} seed={2} humor="feliz" olhar={0.6} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.d_primeira - 0.1} x={540} y={560} texto="ABRE DE PRIMEIRA" cor="green" size={54} rot={-3} />,
      selo: (t) => <Selo t={t} at={tE + 0.05} texto="O RESULTADO" cor="green" />,
      flash: c.d_primeira,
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
