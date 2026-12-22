import React from "react";
import type { Timeline } from "../../types";
import { aa } from "../../NOV26/kit";
import {
  CamCartoon, Carimbo, Checklist, type Clima, Etiqueta, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto, pop,
} from "../../../estilos/cartoon";
import { prog } from "../../../lib/anim";

/**
 * ATIVO-D1225-10 — "A chave antes da escritura" (grade 25/12/2026 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * O comprador com o rolo de tinta pede a chave → o vendedor entrega → o banco pede MAIS UM DOCUMENTO e a assinatura
 * ATRASA → a parede pela metade e as perguntas sem resposta (CONDOMÍNIO? E SE CAIR?) → PROBLEMA SEM DONO → o termo
 * de posse com 4 itens → a chave abre a porta, o papel decide. Personagens e situação ilustrativos.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

const Chave: React.FC<{ x: number; y: number; s?: number; rot?: number; cor?: string }> = ({ x, y, s = 1, rot = 0, cor = "#C9CED6" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <circle cx={-46} cy={0} r={30} fill={cor} stroke="#16181D" strokeWidth={6} />
    <circle cx={-46} cy={0} r={11} fill="#16181D" />
    <rect x={-18} y={-9} width={90} height={18} rx={4} fill={cor} stroke="#16181D" strokeWidth={6} />
    <rect x={44} y={6} width={12} height={20} fill={cor} stroke="#16181D" strokeWidth={5} />
    <rect x={62} y={6} width={10} height={14} fill={cor} stroke="#16181D" strokeWidth={5} />
  </g>
);

/** Rolo de tinta. */
const Rolo: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-60} y={-26} width={120} height={52} rx={18} fill="#E9E2D6" stroke="#16181D" strokeWidth={6} />
    <path d="M60 0 H80 V60 H0 V110" fill="none" stroke="#16181D" strokeWidth={8} strokeLinejoin="round" />
    <rect x={-12} y={110} width={24} height={70} rx={8} fill="#6E4A2C" stroke="#16181D" strokeWidth={6} />
  </g>
);

/** Parede: `k` = quanto já foi pintado (0–1). */
const Parede: React.FC<{ k: number }> = ({ k }) => (
  <g>
    <rect x={140} y={960} width={800} height={FLOOR - 960} fill="#B9B4AA" stroke="#16181D" strokeWidth={7} />
    <rect x={140} y={960} width={800 * k} height={FLOOR - 960} fill="#E9E2D6" />
    {k > 0 && k < 1 ? <path d={`M${140 + 800 * k} 960 l-18 60 l22 70 l-20 90 l18 80 l-16 90 l14 ${FLOOR - 960 - 390}`} fill="none" stroke="#9C978D" strokeWidth={8} /> : null}
    <rect x={140} y={960} width={800} height={FLOOR - 960} fill="none" stroke="#16181D" strokeWidth={7} />
  </g>
);

const Porta: React.FC<{ x: number; y: number; s?: number; aberta?: number }> = ({ x, y, s = 1, aberta = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-110} y={-330} width={220} height={330} rx={8} fill="#16181D" />
    <g transform={`translate(-110 0) scale(${1 - 0.55 * aberta} 1) translate(110 0)`}>
      <rect x={-110} y={-330} width={220} height={330} rx={8} fill="#6E4A2C" stroke="#16181D" strokeWidth={7} />
      <rect x={-84} y={-300} width={168} height={120} rx={6} fill="none" stroke="#16181D" strokeWidth={5} opacity={0.5} />
      <rect x={-84} y={-160} width={168} height={130} rx={6} fill="none" stroke="#16181D" strokeWidth={5} opacity={0.5} />
      <circle cx={70} cy={-160} r={11} fill="#E9E2D6" stroke="#16181D" strokeWidth={4} />
    </g>
  </g>
);

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const tA = c.t_justo - 0.5;
  const tB = c.p_parede - 0.5;
  const tC = c.v_chave - 0.5;
  const tD = c.a_escreva - 0.5;
  const tE = c.d_chave - 0.5;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 o pedido", a: 0, b: tA, clima: "pergunta", vin: 0.8, push: 0.012, hits: [c.h_chave, c.h_pintura], punch: [{ at: c.h_escritura, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={pop(t, 0)} />
          <Personagem t={t} x={250} y={FLOOR} s={0.58} v={VIS.comprador} seed={2} humor="feliz" olhar={0.6} braco={gesto(t, c.h_chave - 0.3, 10, 150)} />
          <Rolo x={400} y={1210} s={0.8} rot={-12} />
          <Personagem t={t} x={830} y={FLOOR} s={0.58} v={VIS.B} seed={3} flip humor="neutro" olhar={-0.4} />
          <Chave x={760} y={1260} s={0.85} rot={-20} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.h_chave - 0.2} x={540} y={490} texto="A CHAVE ANTES DA ESCRITURA?" cor="white" size={42} />
          <Carimbo t={t} at={c.h_pintura - 0.1} x={540} y={680} texto="SÓ PARA PINTAR" cor="white" size={60} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.1} texto="NA VIDA REAL" />,
    },
    {
      id: "2 o atraso", a: tA, b: tB, clima: "tensao", vin: 0.82, push: 0.012, hits: [c.t_entregou, c.t_documento, c.t_atrasou], punch: [{ at: c.t_atrasou, s: 1.06 }],
      svg: (t) => {
        const passa = prog(t, c.t_entregou - 0.3, 0.7);
        return (
          <>
            <Holofote x={540} chao={FLOOR} w={860} p={0.8} />
            <Personagem t={t} x={250} y={FLOOR} s={0.58} v={VIS.comprador} seed={2} humor={t > c.t_atrasou - 0.2 ? "espanto" : "feliz"} olhar={0.6} braco={gesto(t, c.t_entregou, 10, 140)} />
            <Personagem t={t} x={830} y={FLOOR} s={0.58} v={VIS.B} seed={3} flip humor={t > c.t_atrasou - 0.2 ? "espanto" : "feliz"} olhar={-0.4} braco={gesto(t, c.t_entregou - 0.3, 10, 130)} />
            <Chave x={760 - 380 * passa} y={1260 - 40 * Math.sin(passa * Math.PI)} s={0.85} rot={-20 + 30 * passa} />
          </>
        );
      },
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.t_justo - 0.2} x={540} y={490} texto="ELE ACHOU JUSTO E ENTREGOU" cor="white" size={42} />
          <Etiqueta t={t} at={c.t_semanas - 0.15} x={540} y={620} texto="DUAS SEMANAS DEPOIS" cor="dark" size={40} />
          <Carimbo t={t} at={c.t_documento - 0.1} x={540} y={790} texto="BANCO: MAIS UM DOCUMENTO" cor="red" size={46} rot={-3} />
          <Carimbo t={t} at={c.t_atrasou - 0.05} x={540} y={930} texto="ASSINATURA ATRASOU" cor="red" size={46} rot={3} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tA + 0.05} texto="O ATRASO" cor="red" />,
    },
    {
      id: "3 a parede", a: tB, b: tC, clima: "conflito", vin: 0.84, push: 0.012, hits: [c.p_metade, c.p_condominio, c.p_caisse], punch: [{ at: c.p_caisse, s: 1.06 }],
      svg: (t) => (
        <>
          <Parede k={0.5} />
          <Rolo x={540} y={1210} s={0.8} rot={8} />
          <Personagem t={t} x={250} y={FLOOR} s={0.56} v={VIS.comprador} seed={2} humor="bravo" olhar={0.6} braco={gesto(t, c.p_condominio - 0.3, 10, 150)} />
          <Personagem t={t} x={830} y={FLOOR} s={0.56} v={VIS.B} seed={3} flip humor="bravo" olhar={-0.4} braco={gesto(t, c.p_caisse - 0.3, 10, 150)} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.p_metade - 0.15} x={540} y={490} texto="A PAREDE PELA METADE" cor="white" size={42} />
          <Carimbo t={t} at={c.p_condominio - 0.1} x={540} y={650} texto="QUEM PAGA O CONDOMÍNIO?" cor="red" size={46} rot={-3} />
          <Carimbo t={t} at={c.p_caisse - 0.1} x={540} y={800} texto="E SE O NEGÓCIO CAIR?" cor="red" size={46} rot={3} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tB + 0.05} texto="O PROBLEMA" cor="red" />,
    },
    {
      id: "4 sem dono", a: tC, b: tD, clima: "dilema", vin: 0.82, push: 0.012, hits: [c.v_chave, c.v_problema, c.v_dono], punch: [{ at: c.v_dono, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={700} p={0.85} />
          <Chave x={540} y={1250} s={1.6} rot={-15 + 6 * Math.sin(t * 3)} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.v_chave - 0.15} x={540} y={490} texto="CHAVE ENTREGUE ANTES DA HORA" cor="white" size={40} />
          <Carimbo t={t} at={c.v_problema - 0.05} x={540} y={700} texto="PROBLEMA SEM DONO" cor="red" size={64} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tC + 0.05} texto="A VIRADA" cor="green" />,
    },
    {
      id: "5 o termo", a: tD, b: tE, clima: "explicacao", vin: 0.78, push: 0.01, hits: [c.a_data, c.a_condominio, c.a_obra, c.a_venda], punch: [{ at: c.a_venda, s: 1.04 }],
      svg: (t) => (
        <g transform="translate(540 1300) scale(0.74)">
          <Pop t={t} at={tD + 0.2} x={0} y={0}>
            <Checklist t={t} w={860} titulo="SE FOR ENTREGAR ANTES" itens={[
              { k: "DATA DA POSSE", at: c.a_data - 0.05 },
              { k: "CONDOMÍNIO E CONTAS", at: c.a_condominio - 0.05 },
              { k: "QUE OBRA PODE", at: c.a_obra - 0.05 },
              { k: "SE A VENDA NÃO SAIR", at: c.a_venda - 0.05 },
            ]} />
          </Pop>
        </g>
      ),
      html: (t) => (
        <>
          <Carimbo t={t} at={c.a_escreva - 0.1} x={540} y={520} texto="ESCREVA ANTES" cor="green" size={64} rot={-3} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tD + 0.05} texto="O MÉTODO" cor="green" />,
    },
    {
      id: "6 o papel decide", a: tE, b: tFim, clima: "ganho", vin: 0.7, push: 0.01, hits: [c.d_porta, c.d_decide], punch: [{ at: c.d_decide, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.9} />
          <Porta x={540} y={FLOOR} s={0.95} aberta={prog(t, c.d_porta - 0.3, 0.6)} />
          <Personagem t={t} x={210} y={FLOOR} s={0.56} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, c.d_papel - 0.2, 10, 130)} />
          <Personagem t={t} x={860} y={FLOOR} s={0.56} v={VIS.comprador} seed={2} flip humor="feliz" olhar={-0.4} braco={150} />
          <Chave x={780} y={1220} s={0.8} rot={-30} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.d_chave - 0.1} x={540} y={500} texto="A CHAVE ABRE A PORTA" cor="white" size={44} />
          <Carimbo t={t} at={c.d_papel - 0.05} x={540} y={700} texto="O PAPEL DECIDE" sub="O QUE ACONTECE LÁ DENTRO" cor="green" size={58} rot={-3} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tE + 0.05} texto="O RESULTADO" cor="green" />,
      flash: c.d_decide,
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
