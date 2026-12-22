import React from "react";
import type { Timeline } from "../../types";
import { aa } from "../../NOV26/kit";
import {
  CamCartoon, Carimbo, Checklist, type Clima, Etiqueta, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, type Visual, acentosDe, gesto, pop,
} from "../../../estilos/cartoon";
import { prog } from "../../../lib/anim";
import { C } from "../../../theme";

/**
 * ATIVO-D1225-21 — "A conversa com o vizinho" (grade 25/12/2026 · 21h · E SE…? · Cartoon explicativo).
 * O hall do prédio: E SE O COMPRADOR CONVERSASSE 5 MINUTOS COM UM VIZINHO? → o vizinho com a sacola sabe o que o anúncio
 * não diz (barulho, água, síndico) → ele não está vendendo nada, e o comprador acredita → com você do lado, não depois
 * sem você → na segunda visita: porteiro ou síndico, um morador que topa, o cliente pergunta → nada a esconder.
 * Personagens ilustrativos; depende de um morador disposto.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

const VIZ: Visual = { terno: "#8A6A4A", sombraTerno: "#6E543A", pele: "#C98C64", cabelo: "#2A1C14", calca: "#2E3442", camisa: "#8A6A4A", cabeloTipo: "coque" };
/** Sacola de mercado. */
const Sacola: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-40 -50 Q0 -100 40 -50" fill="none" stroke="#16181D" strokeWidth={7} />
    <rect x={-50} y={-50} width={100} height={110} rx={10} fill="#E9E2D6" stroke="#16181D" strokeWidth={6} />
    <rect x={-30} y={-70} width={22} height={30} rx={4} fill={C.warn} stroke="#16181D" strokeWidth={4} />
  </g>
);
/** Porta do elevador ao fundo (o hall). */
const Hall: React.FC = () => (
  <g opacity={0.9}>
    <rect x={420} y={1120} width={240} height={420} rx={6} fill="#3A3F4A" stroke="#16181D" strokeWidth={7} />
    <line x1={540} y1={1120} x2={540} y2={1540} stroke="#16181D" strokeWidth={6} />
    <rect x={500} y={1080} width={80} height={26} rx={6} fill="#16181D" />
  </g>
);

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const tA = c.t_vizinho - 0.5;
  const tB = c.p_acredita - 0.5;
  const tC = c.v_conversa - 0.5;
  const tD = c.a_segunda - 0.5;
  const tE = c.d_apresenta - 0.5;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 e se", a: 0, b: tA, clima: "pergunta", vin: 0.8, push: 0.012, hits: [c.h_cinco, c.h_vizinho], punch: [{ at: c.h_proposta, s: 1.06 }],
      svg: (t) => {
        const entra = prog(t, c.h_vizinho - 0.6, 0.8);
        return (
          <>
            <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={pop(t, 0)} />
            <Hall />
            <Personagem t={t} x={200} y={FLOOR} s={0.56} v={VIS.A} acentos={ac} humor="feliz" olhar={0.5} braco={gesto(t, c.h_cinco - 0.3, 10, 140)} />
            <Personagem t={t} x={380} y={FLOOR} s={0.54} v={VIS.comprador} seed={2} humor="neutro" olhar={0.6} />
            <g transform={`translate(${260 * (1 - entra)} 0)`}>
              <Personagem t={t} x={840} y={FLOOR} s={0.56} v={VIZ} seed={5} flip humor="feliz" olhar={-0.5} />
              <Sacola x={930} y={1400} s={0.8} />
            </g>
          </>
        );
      },
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.h_cinco - 0.2} x={540} y={490} texto="5 MINUTOS COM UM VIZINHO" cor="white" size={44} />
          <Carimbo t={t} at={c.h_proposta - 0.1} x={540} y={680} texto="ANTES DA PROPOSTA" cor="green" size={60} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.1} texto="E SE…?" cor="green" />,
    },
    {
      id: "2 o que ele sabe", a: tA, b: tB, clima: "explica", vin: 0.8, push: 0.012, hits: [c.t_barulho, c.t_agua, c.t_sindico], punch: [{ at: c.t_sindico, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={760} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.62} v={VIZ} seed={5} humor="feliz" braco={gesto(t, c.t_barulho - 0.3, 10, 150)} />
          <Sacola x={660} y={1400} s={0.85} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.t_anuncio - 0.2} x={540} y={470} texto="O QUE NENHUM ANÚNCIO DIZ" cor="dark" size={40} />
          <Etiqueta t={t} at={c.t_barulho - 0.15} x={300} y={620} texto="O BARULHO" cor="white" size={42} />
          <Etiqueta t={t} at={c.t_agua - 0.15} x={780} y={620} texto="A ÁGUA FALTA?" cor="white" size={42} />
          <Etiqueta t={t} at={c.t_sindico - 0.15} x={540} y={760} texto="COMO O SÍNDICO RESOLVE" cor="white" size={42} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tA + 0.05} texto="O QUE ELE SABE" />,
    },
    {
      id: "3 acredita", a: tB, b: tC, clima: "ganho", vin: 0.78, push: 0.012, hits: [c.p_acredita, c.p_nada], punch: [{ at: c.p_nada, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.8} />
          <Personagem t={t} x={300} y={FLOOR} s={0.58} v={VIS.comprador} seed={2} humor={t > c.p_acredita - 0.2 ? "feliz" : "neutro"} olhar={0.6} />
          <Personagem t={t} x={780} y={FLOOR} s={0.58} v={VIZ} seed={5} flip humor="feliz" olhar={-0.5} braco={gesto(t, c.p_acredita - 0.3, 10, 130)} />
          <Sacola x={880} y={1400} s={0.8} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.p_acredita - 0.15} x={540} y={490} texto="O COMPRADOR ACREDITA NELE" cor="white" size={42} />
          <Carimbo t={t} at={c.p_nada - 0.1} x={540} y={690} texto="NÃO ESTÁ VENDENDO NADA" cor="green" size={52} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tB + 0.05} texto="POR QUE FUNCIONA" cor="green" />,
    },
    {
      id: "4 do lado", a: tC, b: tD, clima: "dilema", vin: 0.82, push: 0.012, hits: [c.v_lado, c.v_depois], punch: [{ at: c.v_lado, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.8} />
          <Personagem t={t} x={230} y={FLOOR} s={0.54} v={VIS.comprador} seed={2} humor="feliz" olhar={0.6} />
          <Personagem t={t} x={540} y={FLOOR} s={0.56} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, c.v_lado - 0.3, 10, 150)} />
          <Personagem t={t} x={850} y={FLOOR} s={0.54} v={VIZ} seed={5} flip humor="feliz" olhar={-0.5} />
        </>
      ),
      html: (t) => (
        <>
          <Carimbo t={t} at={c.v_lado - 0.1} x={540} y={540} texto="COM VOCÊ DO LADO" cor="green" size={58} rot={-3} />
          <Carimbo t={t} at={c.v_depois - 0.1} x={540} y={720} texto="NÃO DEPOIS, SEM VOCÊ" cor="red" size={50} rot={3} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tC + 0.05} texto="A VIRADA" cor="green" />,
    },
    {
      id: "5 segunda visita", a: tD, b: tE, clima: "explicacao", vin: 0.78, push: 0.01, hits: [c.a_porteiro, c.a_morador, c.a_perguntar], punch: [{ at: c.a_perguntar, s: 1.04 }],
      svg: (t) => (
        <g transform="translate(540 1300) scale(0.74)">
          <Pop t={t} at={tD + 0.2} x={0} y={0}>
            <Checklist t={t} w={860} titulo="NA SEGUNDA VISITA" itens={[
              { k: "PORTEIRO OU SÍNDICO", at: c.a_porteiro - 0.05 },
              { k: "UM MORADOR QUE TOPA", at: c.a_morador - 0.05 },
              { k: "O CLIENTE PERGUNTA", at: c.a_perguntar - 0.05 },
            ]} />
          </Pop>
        </g>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={tD + 0.1} x={540} y={520} texto="ALGUM MORADOR TOPA CONVERSAR?" cor="white" size={40} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tD + 0.05} texto="O MÉTODO" cor="green" />,
    },
    {
      id: "6 nada a esconder", a: tE, b: tFim, clima: "ganho", vin: 0.7, push: 0.01, hits: [c.d_vizinho, c.d_esconder], punch: [{ at: c.d_esconder, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.9} />
          <Hall />
          <Personagem t={t} x={200} y={FLOOR} s={0.54} v={VIS.comprador} seed={2} humor="feliz" olhar={0.6} braco={140} />
          <Personagem t={t} x={540} y={FLOOR} s={0.56} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, c.d_apresenta - 0.3, 10, 160)} />
          <Personagem t={t} x={870} y={FLOOR} s={0.54} v={VIZ} seed={5} flip humor="feliz" olhar={-0.5} braco={140} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.d_apresenta - 0.15} x={540} y={500} texto="QUEM APRESENTA O VIZINHO" cor="white" size={42} />
          <Carimbo t={t} at={c.d_esconder - 0.1} x={540} y={700} texto="NÃO TEM NADA A ESCONDER" cor="green" size={52} rot={-3} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tE + 0.05} texto="O RESULTADO" cor="green" />,
      flash: c.d_esconder,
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
