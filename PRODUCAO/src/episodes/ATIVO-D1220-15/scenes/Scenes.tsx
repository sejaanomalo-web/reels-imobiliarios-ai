import React from "react";
import type { Timeline } from "../../types";
import { aa } from "../../NOV26/kit";
import {
  Avatar, Balao, CamCartoon, Carimbo, type Clima, Etiqueta, Figurante, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto, pop,
} from "../../../estilos/cartoon";
import { clamp01, prog } from "../../../lib/anim";

/**
 * ATIVO-D1220-15 — "Quem você conhece?" (grade 20/12/2026 · 15h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * "Se souber de alguém, me indica" → o cliente sorri, "claro!", e nunca indica → a pergunta é grande demais: "alguém"
 * vira uma multidão → a memória procura em todo mundo e não acha ninguém → a virada: um recorte destaca uma pessoa e o
 * rosto aparece na hora → as perguntas com recorte (quem paga aluguel e pensa em comprar? alguém do trabalho procura
 * casa?) → a resposta tem um nome. Personagens ilustrativos.
 */
const FLOOR = 1540;
const FIG = ["#6E7A8C", "#8C6E5A", "#5A6E8C", "#7A5A6E", "#5A7A6A", "#7D7468"];

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

/** Multidão em 3 fileiras; `foco` (0..1) apaga todos menos o escolhido, que ganha o recorte verde. */
const Multidao: React.FC<{ t: number; at: number; foco?: number; cinza?: number }> = ({ t, at, foco = 0, cinza = 0 }) => {
  const filas = [{ y: 1250, s: 0.45, n: 11, x0: 120, dx: 84 }, { y: 1395, s: 0.52, n: 10, x0: 150, dx: 87 }, { y: 1540, s: 0.6, n: 9, x0: 130, dx: 102 }];
  const ESC = { f: 1, i: 5 };
  return (
    <g>
      {filas.map((f, fi) => Array.from({ length: f.n }).map((_, i) => {
        const eu = fi === ESC.f && i === ESC.i;
        const op = eu ? 1 : 1 - 0.72 * foco;
        return (
          <g key={`${fi}-${i}`} opacity={op * (1 - 0.45 * cinza)}>
            <Pop t={t} at={at + (fi * 11 + i) * 0.025} x={f.x0 + i * f.dx} y={f.y}><Figurante x={0} y={0} s={f.s} cor={eu && foco > 0.5 ? "#E9E2D6" : FIG[(fi * 3 + i) % FIG.length]} t={t} seed={fi * 7 + i} /></Pop>
          </g>
        );
      }))}
      {foco > 0.01 ? (
        <rect x={150 + ESC.i * 87 - 62} y={1395 - 190} width={124} height={210} rx={14} fill="none" stroke={aa(1)} strokeWidth={7} strokeDasharray="18 12" opacity={clamp01(foco * 1.5)} />
      ) : null}
    </g>
  );
};

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const tA = c.g_vontade - 0.5;
  const tB = c.m_memoria - 0.5;
  const tC = c.v_recorte - 0.5;
  const tD = c.a_troque - 0.25;
  const tE = c.d_recorte - 0.6;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 me indica", a: 0, b: tA, clima: "pergunta", vin: 0.84, push: 0.012, hits: [c.h_claro, c.h_nunca], punch: [{ at: c.h_nunca, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={860} p={pop(t, 0)} />
          <Personagem t={t} x={290} y={FLOOR} s={0.68} v={VIS.A} acentos={ac} humor="feliz" fala={t < c.h_sorri - 0.3} braco={gesto(t, 0.3, 10, 110)} />
          <Personagem t={t} x={800} y={FLOOR} s={0.68} v={VIS.comprador} seed={2} flip humor={t > c.h_sorri - 0.2 ? "feliz" : "neutro"} fala={t > c.h_claro - 0.2 && t < c.h_nunca - 0.2} />
          {t < c.h_sorri - 0.2 ? <Pop t={t} at={0.15} x={400} y={800}><Balao texto="ME INDICA ALGUÉM!" w={560} size={50} /></Pop> : null}
          {t >= c.h_claro - 0.2 ? <Pop t={t} at={c.h_claro - 0.2} x={760} y={800}><Balao texto="CLARO!" w={300} size={60} cauda={-1} /></Pop> : null}
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={0.1} x={540} y={480} texto="O PEDIDO DE SEMPRE" cor="white" size={44} />
          <Carimbo t={t} at={c.h_nunca - 0.05} x={540} y={640} texto="NUNCA INDICA" cor="red" size={72} rot={-5} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.1} texto="INDICAÇÃO" />,
    },
    {
      id: "2 alguém = todo mundo", a: tA, b: tB, clima: "tensao", vin: 0.8, push: 0.01, hits: [c.g_grande, c.g_qualquer], punch: [{ at: c.g_qualquer, s: 1.05 }],
      svg: (t) => <Multidao t={t} at={c.g_grande - 0.3} />,
      html: (t) => (
        <>
          <Etiqueta t={t} at={tA + 0.1} x={540} y={480} texto="NÃO É MÁ VONTADE" cor="white" size={44} />
          <Etiqueta t={t} at={c.g_grande - 0.1} x={540} y={590} texto="A PERGUNTA É GRANDE DEMAIS" cor="red" size={40} />
          <Carimbo t={t} at={c.g_qualquer - 0.05} x={540} y={760} texto="QUALQUER PESSOA" cor="red" size={64} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tA + 0.05} texto="O PROBLEMA" cor="red" />,
    },
    {
      id: "3 a memória não acha", a: tB, b: tC, clima: "tensao", vin: 0.84, push: 0.012, hits: [c.m_todo, c.m_ninguem], punch: [{ at: c.m_ninguem, s: 1.06 }],
      svg: (t) => (
        <>
          <Multidao t={t} at={tB - 2} cinza={prog(t, c.m_todo, 0.6)} />
          <Personagem t={t} x={540} y={FLOOR} s={0.72} v={VIS.comprador} seed={2} humor={t > c.m_ninguem - 0.2 ? "triste" : "neutro"} olhar={Math.sin(t * 5) * 0.9} />
          {t >= c.m_memoria - 0.2 ? <Pop t={t} at={c.m_memoria - 0.2} x={540} y={800}><Balao texto="?  ?  ?" w={340} size={64} /></Pop> : null}
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.m_memoria - 0.1} x={540} y={480} texto="A MEMÓRIA PROCURA" cor="white" size={44} />
          <Etiqueta t={t} at={c.m_todo - 0.15} x={540} y={590} texto="EM TODO MUNDO" cor="dark" size={40} />
          <Carimbo t={t} at={c.m_ninguem - 0.05} x={540} y={680} texto="NÃO ACHA NINGUÉM" cor="red" size={62} rot={-5} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tB + 0.05} texto="POR QUE FALHA" cor="red" />,
    },
    {
      id: "4 o recorte", a: tC, b: tD, clima: "explica", vin: 0.76, push: 0.012, hits: [c.v_rosto, c.v_hora], punch: [{ at: c.v_rosto, s: 1.06, y: -40 }],
      svg: (t) => (
        <>
          <Multidao t={t} at={tC - 2} foco={prog(t, c.v_recorte - 0.2, 0.5)} />
          {t >= c.v_rosto - 0.15 ? <Pop t={t} at={c.v_rosto - 0.15} x={585} y={960}><Avatar v={VIS.B} r={120} borda={aa(1)} /></Pop> : null}
          {t >= c.v_rosto - 0.15 ? <path d="M585 1080 L585 1180" stroke={aa(1)} strokeWidth={6} strokeDasharray="12 10" opacity={pop(t, c.v_rosto)} /> : null}
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.v_recorte - 0.2} x={540} y={480} texto="UMA PERGUNTA COM RECORTE" cor="green" size={40} />
          <Carimbo t={t} at={c.v_rosto + 0.25} x={540} y={640} texto="UM ROSTO NA HORA" cor="green" size={60} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tC + 0.05} texto="A VIRADA" cor="green" />,
    },
    {
      id: "5 as perguntas", a: tD, b: tE, clima: "ganho", vin: 0.72, push: 0.008, hits: [c.a_aluguel, c.a_trabalho], punch: [{ at: c.a_trabalho, s: 1.04 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={860} cor={aa(1)} p={0.8} />
          <Personagem t={t} x={290} y={FLOOR} s={0.68} v={VIS.A} acentos={ac} humor="feliz" fala braco={gesto(t, c.a_troque - 0.2, 10, 120)} />
          <Personagem t={t} x={800} y={FLOOR} s={0.68} v={VIS.comprador} seed={2} flip humor={t > c.a_comprar ? "feliz" : "neutro"} />
        </>
      ),
      html: (t) => {
        const segunda = t >= c.a_trabalho - 0.5;
        return (
          <>
            <Etiqueta t={t} at={tD + 0.1} x={540} y={480} texto="TROQUE POR:" cor="green" size={46} />
            {!segunda ? (
              <>
                <Etiqueta t={t} at={c.a_conhece - 0.15} x={540} y={600} texto="QUEM VOCÊ CONHECE" cor="white" size={40} />
                <Etiqueta t={t} at={c.a_aluguel - 0.15} x={540} y={690} texto="QUE PAGA ALUGUEL" cor="green" size={40} />
                <Etiqueta t={t} at={c.a_comprar - 0.15} x={540} y={780} texto="E PENSA EM COMPRAR?" cor="white" size={40} />
              </>
            ) : (
              <>
                <Etiqueta t={t} at={c.a_trabalho - 0.4} x={540} y={600} texto="ALGUÉM DO SEU" cor="white" size={40} />
                <Etiqueta t={t} at={c.a_trabalho - 0.15} x={540} y={690} texto="TRABALHO" cor="green" size={44} />
                <Etiqueta t={t} at={c.a_casa - 0.25} x={540} y={780} texto="PROCURA CASA?" cor="white" size={40} />
              </>
            )}
          </>
        );
      },
      selo: (t) => <Selo t={t} at={tD + 0.05} texto="NA PRÁTICA" cor="green" />,
    },
    {
      id: "6 um nome", a: tE, b: tFim, clima: "ganho", vin: 0.7, push: 0.01, hits: [c.d_recorte, c.d_nome], punch: [{ at: c.d_nome, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={880} cor={aa(1)} p={0.9} />
          <Personagem t={t} x={290} y={FLOOR} s={0.68} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, c.d_nome - 0.2, 10, 140)} />
          <Personagem t={t} x={800} y={FLOOR} s={0.68} v={VIS.comprador} seed={2} flip humor="feliz" fala={t > c.d_recorte && t < c.d_nome + 0.4} braco={gesto(t, c.d_recorte, 10, 120)} />
          {t >= c.d_recorte - 0.1 ? <Pop t={t} at={c.d_recorte - 0.1} x={590} y={800}><Balao texto="A ANA, DO MEU TRABALHO!" w={660} size={44} cauda={-1} /></Pop> : null}
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.d_nome - 0.05} x={540} y={560} texto="TEM UM NOME" cor="green" size={70} rot={-4} />,
      selo: (t) => <Selo t={t} at={tE + 0.05} texto="O RESULTADO" cor="green" />,
      flash: c.d_nome,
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
