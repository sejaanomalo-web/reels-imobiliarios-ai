import React from "react";
import type { Timeline } from "../../types";
import { aa } from "../../NOV26/kit";
import {
  CamCartoon, Carimbo, Checklist, type Clima, Etiqueta, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, type Visual, acentosDe, gesto, pop,
} from "../../../estilos/cartoon";
import { prog } from "../../../lib/anim";

/**
 * ATIVO-D1224-10 — "O fiador que não servia" (grade 24/12/2026 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * PROPOSTA ACEITA → TRAVOU no fiador: o tio, com o imóvel ainda FINANCIADO, não atende à exigência da imobiliária
 * (imóvel quitado na mesma cidade) → enquanto procuram outro, o proprietário aluga para o segundo interessado → FIADOR?
 * CAUÇÃO? SEGURO? era a primeira pergunta → Lei do Inquilinato (art. 37: uma modalidade por contrato) e o checklist
 * do primeiro contato → a chave na mão certa. Personagens ilustrativos; exigência de imóvel quitado é prática, não lei.
 */
const FLOOR = 1540;
const TIO: Visual = { terno: "#5A4636", sombraTerno: "#4A3A2C", pele: "#D9A27B", cabelo: "#9A968E", calca: "#2A2520", gravata: "#B8BDC6", cabeloTipo: "careca" };
const OUTRO: Visual = { terno: "#4A5872", sombraTerno: "#3B465B", pele: "#B57B55", cabelo: "#1B120C", calca: "#22252C", camisa: "#4A5872", cabeloTipo: "curto" };

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

/** Chave grande (a chave do apartamento). */
const Chave: React.FC<{ x: number; y: number; s?: number; rot?: number; cor?: string }> = ({ x, y, s = 1, rot = 0, cor = "#C9CED6" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <circle cx={-46} cy={0} r={30} fill={cor} stroke="#16181D" strokeWidth={6} />
    <circle cx={-46} cy={0} r={11} fill="#16181D" />
    <rect x={-18} y={-9} width={90} height={18} rx={4} fill={cor} stroke="#16181D" strokeWidth={6} />
    <rect x={44} y={6} width={12} height={20} fill={cor} stroke="#16181D" strokeWidth={5} />
    <rect x={62} y={6} width={10} height={14} fill={cor} stroke="#16181D" strokeWidth={5} />
  </g>
);

/** Porta do apartamento. */
const Porta: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-110} y={-330} width={220} height={330} rx={8} fill="#6E4A2C" stroke="#16181D" strokeWidth={7} />
    <rect x={-84} y={-300} width={168} height={120} rx={6} fill="none" stroke="#16181D" strokeWidth={5} opacity={0.5} />
    <rect x={-84} y={-160} width={168} height={130} rx={6} fill="none" stroke="#16181D" strokeWidth={5} opacity={0.5} />
    <circle cx={70} cy={-160} r={11} fill="#E9E2D6" stroke="#16181D" strokeWidth={4} />
  </g>
);

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const tA = c.t_tio - 0.5;
  const tB = c.p_procuravam - 0.5;
  const tC = c.v_fiador - 0.5;
  const tD = c.a_lei - 0.5;
  const tE = c.d_aluguel - 0.5;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 a proposta", a: 0, b: tA, clima: "ganho", vin: 0.8, push: 0.012, hits: [c.h_aceita, c.h_travou], punch: [{ at: c.h_travou, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={pop(t, 0) * (1 - prog(t, c.h_travou - 0.2, 0.3))} />
          <Holofote x={540} chao={FLOOR} w={900} p={prog(t, c.h_travou - 0.2, 0.3)} />
          <Porta x={540} y={FLOOR} s={0.95} />
          <Personagem t={t} x={210} y={FLOOR} s={0.56} v={VIS.A} acentos={ac} humor={t > c.h_travou - 0.2 ? "espanto" : "feliz"} olhar={0.6} braco={gesto(t, c.h_proposta - 0.3, 10, 140)} />
          <Personagem t={t} x={850} y={FLOOR} s={0.56} v={VIS.comprador} seed={2} flip humor={t > c.h_travou - 0.2 ? "triste" : "feliz"} olhar={-0.4} braco={gesto(t, c.h_amou - 0.2, 10, 150)} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.h_amou - 0.2} x={540} y={490} texto="ELE AMOU O APARTAMENTO" cor="white" size={42} />
          <Carimbo t={t} at={c.h_aceita - 0.05} x={540} y={660} texto="PROPOSTA ACEITA" cor="green" size={58} rot={-4} />
          <Carimbo t={t} at={c.h_travou - 0.05} x={540} y={820} texto="TRAVOU NO FIADOR" cor="red" size={54} rot={4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.1} texto="NA VIDA REAL" />,
    },
    {
      id: "2 o tio", a: tA, b: tB, clima: "tensao", vin: 0.82, push: 0.012, hits: [c.t_quitado, c.t_financiado], punch: [{ at: c.t_financiado, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={760} p={0.8} />
          <Personagem t={t} x={300} y={FLOOR} s={0.56} v={VIS.comprador} seed={2} humor="neutro" olhar={0.5} />
          <Personagem t={t} x={620} y={FLOOR} s={0.58} v={TIO} seed={7} flip humor={t > c.t_financiado - 0.2 ? "triste" : "feliz"} olhar={-0.4} braco={gesto(t, c.t_tio - 0.2, 10, 130)} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.t_tio - 0.2} x={540} y={490} texto="O FIADOR: O TIO" cor="white" size={44} />
          <Etiqueta t={t} at={c.t_quitado - 0.15} x={540} y={640} texto="EXIGÊNCIA: IMÓVEL QUITADO NA MESMA CIDADE" cor="dark" size={34} />
          <Carimbo t={t} at={c.t_financiado - 0.05} x={540} y={810} texto="FINANCIADO" cor="red" size={62} rot={-5} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tA + 0.05} texto="O PROBLEMA" cor="red" />,
    },
    {
      id: "3 o segundo interessado", a: tB, b: tC, clima: "tensao", vin: 0.84, push: 0.012, hits: [c.p_alugou, c.p_segundo], punch: [{ at: c.p_alugou, s: 1.06 }],
      svg: (t) => {
        const passa = prog(t, c.p_alugou - 0.3, 0.8);
        return (
          <>
            <Holofote x={700} chao={FLOOR} w={640} p={0.8} />
            <Personagem t={t} x={180} y={FLOOR} s={0.52} v={VIS.comprador} seed={2} humor="triste" olhar={0.6} />
            <Personagem t={t} x={600} y={FLOOR} s={0.56} v={VIS.B} seed={3} humor="neutro" braco={gesto(t, c.p_alugou - 0.3, 10, 110)} />
            <Personagem t={t} x={880} y={FLOOR} s={0.56} v={OUTRO} seed={9} flip humor={passa > 0.5 ? "feliz" : "neutro"} olhar={-0.4} braco={gesto(t, c.p_segundo - 0.2, 10, 100)} />
            <Chave x={690 + 120 * passa} y={1290} s={0.9} rot={-20} />
          </>
        );
      },
      html: (t) => (
        <>
          <Etiqueta t={t} at={tB + 0.1} x={540} y={490} texto="PROCURANDO OUTRO FIADOR..." cor="white" size={42} />
          <Carimbo t={t} at={c.p_alugou - 0.05} x={540} y={670} texto="ALUGADO" cor="red" size={66} rot={-5} />
          <Etiqueta t={t} at={c.p_segundo - 0.15} x={540} y={830} texto="PARA O SEGUNDO INTERESSADO" cor="dark" size={38} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tB + 0.05} texto="A PERDA" cor="red" />,
    },
    {
      id: "4 a primeira pergunta", a: tC, b: tD, clima: "explica", vin: 0.78, push: 0.012, hits: [c.v_fiador, c.v_caucao, c.v_seguro, c.v_primeira], punch: [{ at: c.v_primeira, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={760} cor={aa(1)} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.62} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, c.v_fiador - 0.3, 10, 160)} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.v_fiador - 0.15} x={260} y={500} texto="FIADOR?" cor="white" size={44} />
          <Etiqueta t={t} at={c.v_caucao - 0.15} x={540} y={500} texto="CAUÇÃO?" cor="white" size={44} />
          <Etiqueta t={t} at={c.v_seguro - 0.15} x={810} y={500} texto="SEGURO?" cor="white" size={44} />
          <Carimbo t={t} at={c.v_primeira - 0.05} x={540} y={700} texto="A PRIMEIRA PERGUNTA" sub="NÃO A ÚLTIMA" cor="green" size={56} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tC + 0.05} texto="A VIRADA" cor="green" />,
    },
    {
      id: "5 o primeiro contato", a: tD, b: tE, clima: "explicacao", vin: 0.78, push: 0.01, hits: [c.a_uma, c.a_pergunte, c.a_exige], punch: [{ at: c.a_pergunte, s: 1.04 }],
      svg: (t) => (
        <g transform="translate(540 1330) scale(0.74)">
          <Pop t={t} at={tD + 0.2} x={0} y={0}>
            <Checklist t={t} w={860} titulo="NO PRIMEIRO CONTATO" itens={[
              { k: "SÓ UMA POR CONTRATO", at: c.a_uma - 0.05 },
              { k: "QUAL ELE VAI USAR?", at: c.a_pergunte - 0.05 },
              { k: "O QUE O DONO EXIGE?", at: c.a_exige - 0.05 },
            ]} />
          </Pop>
        </g>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={tD + 0.1} x={540} y={490} texto="LEI DO INQUILINATO · ART. 37" cor="white" size={40} />
          <Carimbo t={t} at={c.a_visita - 0.1} x={540} y={680} texto="ANTES DA VISITA" cor="green" size={60} rot={-3} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tD + 0.05} texto="O MÉTODO" cor="green" />,
    },
    {
      id: "6 a chave certa", a: tE, b: tFim, clima: "ganho", vin: 0.7, push: 0.01, hits: [c.d_papel, c.d_antes], punch: [{ at: c.d_antes, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.9} />
          <Porta x={540} y={FLOOR} s={0.95} />
          <Personagem t={t} x={210} y={FLOOR} s={0.56} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, c.d_aluguel - 0.2, 10, 120)} />
          <Personagem t={t} x={850} y={FLOOR} s={0.56} v={VIS.comprador} seed={2} flip humor="feliz" olhar={-0.4} braco={150} />
          <Chave x={800} y={1200} s={0.8} rot={-30} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={tE + 0.1} x={540} y={500} texto="ALUGUEL BOM NÃO SE PERDE NA VISITA" cor="white" size={36} />
          <Carimbo t={t} at={c.d_papel - 0.05} x={540} y={700} texto="SE PERDE NO PAPEL" sub="QUE NINGUÉM PEDIU ANTES" cor="red" size={54} rot={-3} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tE + 0.05} texto="O RESULTADO" cor="green" />,
      flash: c.d_antes,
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
