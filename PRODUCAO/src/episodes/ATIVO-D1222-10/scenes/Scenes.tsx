import React from "react";
import type { Timeline } from "../../types";
import { aa } from "../../NOV26/kit";
import {
  Balao, CamCartoon, Carimbo, type Clima, Etiqueta, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto, pop,
} from "../../../estilos/cartoon";
import { ease, prog } from "../../../lib/anim";

/**
 * ATIVO-D1222-10 — "O mínimo do dono" (grade 22/12/2026 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Na visita, o cliente cochicha "qual o mínimo?" → se o corretor responde, o número cai e VIRA O PREÇO; ninguém oferece
 * acima → o dono (ao fundo) confiou esse valor: contar sem autorização QUEBRA A CONFIANÇA → virada: dá para manter a
 * negociação viva → "me faça uma proposta por escrito": a folha PROPOSTA vai do cliente ao dono → os três satisfeitos,
 * CONFIANÇA DOS DOIS LADOS. Personagens e valores ilustrativos.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

/** Folha de proposta (papel com linhas e assinatura). */
const Folha: React.FC<{ verde?: boolean }> = ({ verde = false }) => (
  <g>
    <rect x={-46} y={-60} width={92} height={120} rx={6} fill="#F4F5F7" stroke={verde ? aa(1) : "#C9CED6"} strokeWidth={verde ? 6 : 3} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={-32} y={-42 + i * 18} width={i === 3 ? 40 : 64} height={6} rx={3} fill="#8A93A6" />)}
    <path d="M-30 38 q 12 -14 24 0 t 24 0" fill="none" stroke="#2C3E66" strokeWidth={4} strokeLinecap="round" />
  </g>
);

/** Número que escapa e cai no chão. */
const Numero: React.FC<{ t: number; at: number; x0: number; y0: number; x1: number; y1: number }> = ({ t, at, x0, y0, x1, y1 }) => {
  const k = prog(t, at, 0.55, ease.in);
  if (t < at) return null;
  const x = x0 + (x1 - x0) * k;
  const y = y0 + (y1 - y0) * k * k;
  return (
    <g transform={`translate(${x} ${y}) rotate(${-8 + 16 * k})`}>
      <rect x={-150} y={-46} width={300} height={92} rx={18} fill="#F4F5F7" stroke="#C9CED6" strokeWidth={4} />
      <text x={0} y={18} textAnchor="middle" fontFamily="Manrope" fontWeight={800} fontSize={48} fill="#16181D">R$ 480 MIL</text>
    </g>
  );
};

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const tA = c.p_responde - 0.5;
  const tB = c.c_confiou - 0.5;
  const tC = c.v_precisa - 0.6;
  const tD = c.a_responda - 0.4;
  const tE = c.d_guarda - 0.6;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 o cochicho", a: 0, b: tA, clima: "pergunta", vin: 0.84, push: 0.012, hits: [c.h_minimo, c.h_ouviu], punch: [{ at: c.h_minimo, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={860} p={pop(t, 0)} />
          <Personagem t={t} x={330} y={FLOOR} s={0.62} v={VIS.A} acentos={ac} humor={t > c.h_ouviu - 0.2 ? "espanto" : "neutro"} olhar={0.7} />
          <Personagem t={t} x={640} y={FLOOR} s={0.64} v={VIS.comprador} seed={2} flip humor="feliz" fala={t < c.h_dono + 0.4} braco={gesto(t, c.h_minimo - 0.3, 10, 120)} />
          {t >= c.h_minimo - 0.3 && t < c.h_corretor ? <Pop t={t} at={c.h_minimo - 0.3} x={680} y={1170}><Balao texto="QUAL O MÍNIMO?" w={460} size={44} cauda={-1} /></Pop> : null}
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={0.15} x={540} y={480} texto="NA VISITA" cor="white" size={46} />
          <Etiqueta t={t} at={c.h_dono - 0.2} x={540} y={600} texto="O QUE O DONO ACEITA" cor="dark" size={42} />
          <Carimbo t={t} at={c.h_ouviu - 0.05} x={540} y={770} texto="TODO CORRETOR JÁ OUVIU" cor="white" size={54} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.1} texto="NA VIDA REAL" />,
    },
    {
      id: "2 vira o preço", a: tA, b: tB, clima: "tensao", vin: 0.82, push: 0.012, hits: [c.p_numero, c.p_preco, c.p_ninguem], punch: [{ at: c.p_preco, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={760} p={0.7} />
          <Personagem t={t} x={300} y={FLOOR} s={0.62} v={VIS.A} acentos={ac} humor="neutro" fala={t < c.p_numero + 0.3} braco={gesto(t, c.p_responde - 0.2, 10, 60)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.64} v={VIS.comprador} seed={2} flip humor={t > c.p_preco - 0.1 ? "feliz" : "neutro"} olhar={-0.4} />
          <Numero t={t} at={c.p_numero - 0.15} x0={330} y0={1180} x1={560} y1={1440} />
          {t >= c.p_acima - 0.3 ? <Pop t={t} at={c.p_acima - 0.3} x={640} y={1180}><Balao texto="NEM UM REAL A MAIS" w={480} size={38} cauda={-1} /></Pop> : null}
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.p_responde - 0.2} x={540} y={480} texto="SE VOCÊ RESPONDE" cor="white" size={46} />
          <Carimbo t={t} at={c.p_preco - 0.1} x={540} y={640} texto="VIROU O PREÇO" cor="red" size={70} rot={-5} />
          <Etiqueta t={t} at={c.p_ninguem - 0.2} x={540} y={800} texto="NINGUÉM OFERECE ACIMA" cor="dark" size={40} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tA + 0.05} texto="O NÚMERO" cor="red" />,
    },
    {
      id: "3 a confiança do dono", a: tB, b: tC, clima: "tensao", vin: 0.84, push: 0.012, hits: [c.c_confiou, c.c_autorizacao, c.c_quebra], punch: [{ at: c.c_quebra, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={620} p={0.7} />
          <Personagem t={t} x={540} y={FLOOR} s={0.7} v={VIS.lider} seed={4} humor={t > c.c_quebra - 0.2 ? "triste" : "neutro"} olhar={t > c.c_quebra - 0.2 ? -0.6 : 0.2} />
          {t >= c.c_confiou - 0.2 && t < c.c_quebra - 0.1 ? <Pop t={t} at={c.c_confiou - 0.2} x={700} y={1190}><Balao texto="SÓ ENTRE NÓS" w={380} size={40} cauda={-1} /></Pop> : null}
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.c_confiou - 0.2} x={540} y={480} texto="O DONO CONFIOU EM VOCÊ" cor="white" size={44} />
          <Etiqueta t={t} at={c.c_autorizacao - 0.2} x={540} y={600} texto="CONTAR SEM AUTORIZAÇÃO" cor="dark" size={40} />
          <Carimbo t={t} at={c.c_quebra - 0.05} x={540} y={770} texto="QUEBRA A CONFIANÇA" cor="red" size={60} rot={-5} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tB + 0.05} texto="O PROPRIETÁRIO" cor="red" />,
    },
    {
      id: "4 a virada", a: tC, b: tD, clima: "explica", vin: 0.78, push: 0.014, hits: [c.v_precisa, c.v_viva], punch: [{ at: c.v_viva, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={760} p={0.7} />
          <Personagem t={t} x={330} y={FLOOR} s={0.64} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, c.v_viva - 0.3, 10, 140)} />
          <Personagem t={t} x={770} y={FLOOR} s={0.62} v={VIS.comprador} seed={2} flip humor="neutro" olhar={0.6} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={tC + 0.1} x={540} y={500} texto="SEM DIZER O MÍNIMO" cor="white" size={46} />
          <Carimbo t={t} at={c.v_viva - 0.1} x={540} y={680} texto="NEGOCIAÇÃO VIVA" cor="green" size={64} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tC + 0.05} texto="A VIRADA" cor="green" />,
    },
    {
      id: "5 a proposta por escrito", a: tD, b: tE, clima: "explica", vin: 0.76, push: 0.01, hits: [c.a_proposta, c.a_escrito, c.a_levo], punch: [{ at: c.a_escrito, s: 1.04 }],
      svg: (t) => {
        const vai = prog(t, c.a_levo - 0.1, 0.9, ease.inOut);
        const fx = 760 - 500 * vai;
        const fy = 1300 - 120 * Math.sin(Math.PI * vai);
        return (
          <>
            <Holofote x={540} chao={FLOOR} w={880} cor={aa(1)} p={0.75} />
            <Personagem t={t} x={300} y={FLOOR} s={0.62} v={VIS.A} acentos={ac} humor="feliz" fala={t > c.a_responda && t < c.a_proprietario + 0.4} braco={gesto(t, c.a_responda - 0.2, 10, 80)} />
            <Personagem t={t} x={790} y={FLOOR} s={0.64} v={VIS.comprador} seed={2} flip humor={t > c.a_escrito ? "feliz" : "neutro"} olhar={0.6} />
            {t >= c.a_escrito - 0.2 ? <Pop t={t} at={c.a_escrito - 0.2} x={fx} y={fy}><Folha verde={vai > 0.5} /></Pop> : null}
          </>
        );
      },
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.a_responda - 0.2} x={540} y={480} texto="RESPONDA ASSIM" cor="green" size={46} />
          <Carimbo t={t} at={c.a_proposta - 0.1} x={540} y={650} texto="PROPOSTA POR ESCRITO" cor="green" size={60} rot={-3} />
          <Etiqueta t={t} at={c.a_levo - 0.2} x={540} y={810} texto="EU LEVO AGORA AO PROPRIETÁRIO" cor="dark" size={36} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tD + 0.05} texto="A FRASE" cor="green" />,
    },
    {
      id: "6 os dois lados", a: tE, b: tFim, clima: "ganho", vin: 0.7, push: 0.01, hits: [c.d_guarda, c.d_confianca, c.d_lados], punch: [{ at: c.d_lados, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.9} />
          <Personagem t={t} x={230} y={FLOOR} s={0.58} v={VIS.comprador} seed={2} humor="feliz" olhar={0.5} />
          <Personagem t={t} x={540} y={FLOOR} s={0.64} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, c.d_confianca - 0.2, 10, 120)} bracoE={-gesto(t, c.d_lados - 0.2, 10, 120)} />
          <Personagem t={t} x={850} y={FLOOR} s={0.6} v={VIS.lider} seed={4} flip humor="feliz" olhar={0.5} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.d_guarda - 0.2} x={540} y={480} texto="QUEM GUARDA O NÚMERO" cor="white" size={44} />
          <Carimbo t={t} at={c.d_confianca - 0.1} x={540} y={650} texto="GANHA CONFIANÇA" cor="green" size={64} rot={-4} />
          <Etiqueta t={t} at={c.d_lados - 0.2} x={540} y={810} texto="DOS DOIS LADOS" cor="dark" size={44} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tE + 0.05} texto="O RESULTADO" cor="green" />,
      flash: c.d_lados,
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

