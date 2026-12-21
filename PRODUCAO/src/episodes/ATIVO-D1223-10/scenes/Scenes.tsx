import React from "react";
import type { Timeline } from "../../types";
import { aa } from "../../NOV26/kit";
import {
  Balanca, Balao, CamCartoon, Carimbo, Checklist, type Clima, Contador, Etiqueta, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto, pop,
} from "../../../estilos/cartoon";
import { prog } from "../../../lib/anim";

/**
 * ATIVO-D1223-10 — "E aí, alguma novidade?" (grade 23/12/2026 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Sexta-feira: o telefone toca e o proprietário pergunta "e aí, alguma novidade?" → do lado dele, o relógio e a sensação de
 * que nada acontece; do outro, o corretor correndo a semana inteira → os números que ele não viu: 4 contatos, 2 visitas,
 * COZINHA PEQUENA → CHEGUE ANTES DA PERGUNTA → o resumo de sexta em três linhas → a balança da conversa de preço fica
 * equilibrada. Personagens e números ilustrativos.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

/** Telefone fixo que toca (ondas na hora do toque). */
const Telefone: React.FC<{ t: number; toca: number }> = ({ t, toca }) => {
  const vib = toca > 0 ? Math.sin(t * 60) * 4 * toca : 0;
  return (
    <g transform={`rotate(${vib})`}>
      <rect x={-90} y={-40} width={180} height={90} rx={22} fill="#2C3E66" stroke="#16181D" strokeWidth={6} />
      <path d="M-100 -46 Q0 -110 100 -46 L80 -26 Q0 -70 -80 -26 Z" fill="#E9E2D6" stroke="#16181D" strokeWidth={6} />
      {[0, 1, 2].map((i) => <rect key={i} x={-48 + i * 36} y={-6} width={24} height={18} rx={4} fill="#C9CED6" />)}
      {toca > 0.01 ? [1, 2].map((i) => (
        <g key={i} opacity={toca * (0.5 + 0.5 * Math.sin(t * 12 - i))}>
          <path d={`M${110 + i * 22} -70 q ${18} 30 0 60`} fill="none" stroke="#F4F5F7" strokeWidth={6} strokeLinecap="round" />
          <path d={`M${-110 - i * 22} -70 q ${-18} 30 0 60`} fill="none" stroke="#F4F5F7" strokeWidth={6} strokeLinecap="round" />
        </g>
      )) : null}
    </g>
  );
};

/** Relógio de parede (ponteiro corre). */
const Relogio: React.FC<{ t: number; r?: number }> = ({ t, r = 70 }) => (
  <g>
    <circle r={r} fill="#F4F5F7" stroke="#16181D" strokeWidth={8} />
    <line x1={0} y1={0} x2={0} y2={-r * 0.55} stroke="#16181D" strokeWidth={8} strokeLinecap="round" />
    <line x1={0} y1={0} x2={r * 0.75 * Math.sin(t * 3)} y2={-r * 0.75 * Math.cos(t * 3)} stroke="#C0392B" strokeWidth={5} strokeLinecap="round" />
  </g>
);

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const tA = c.s_ligar - 0.5;
  const tB = c.f_quatro - 0.5;
  const tC = c.v_antes - 0.6;
  const tD = c.a_semana - 0.45;
  const tE = c.d_opiniao - 0.5;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 o telefone", a: 0, b: tA, clima: "pergunta", vin: 0.84, push: 0.012, hits: [c.h_telefone, c.h_novidade], punch: [{ at: c.h_novidade, s: 1.06 }],
      svg: (t) => {
        const toca = prog(t, c.h_telefone - 0.1, 0.2) * (1 - prog(t, c.h_proprietario - 0.1, 0.2));
        return (
          <>
            <Holofote x={540} chao={FLOOR} w={900} p={pop(t, 0)} />
            <Personagem t={t} x={250} y={FLOOR} s={0.6} v={VIS.A} acentos={ac} humor={t > c.h_novidade - 0.2 ? "espanto" : "neutro"} olhar={0.7} braco={gesto(t, c.h_proprietario - 0.3, 10, 150)} />
            <g transform="translate(540 1420)"><rect x={-200} y={20} width={400} height={26} rx={8} fill="#6E4A2C" /><Pop t={t} at={c.h_telefone - 0.25} x={0} y={-10}><Telefone t={t} toca={toca} /></Pop></g>
            <Personagem t={t} x={850} y={FLOOR} s={0.6} v={VIS.lider} seed={4} flip humor="neutro" fala={t > c.h_proprietario - 0.1 && t < c.s_ligar - 0.6} braco={gesto(t, c.h_novidade - 0.3, 10, 120)} />
            {t >= c.h_novidade - 0.45 ? <Pop t={t} at={c.h_novidade - 0.45} x={760} y={1150}><Balao texto="E AÍ, ALGUMA NOVIDADE?" w={520} size={38} cauda={-1} /></Pop> : null}
          </>
        );
      },
      html: (t) => (
        <>
          <Etiqueta t={t} at={0.15} x={540} y={490} texto="SEXTA-FEIRA" cor="white" size={46} />
          <Carimbo t={t} at={c.h_proprietario - 0.05} x={540} y={680} texto="O PROPRIETÁRIO" cor="white" size={58} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.1} texto="NA VIDA REAL" />,
    },
    {
      id: "2 a sensação", a: tA, b: tB, clima: "tensao", vin: 0.82, push: 0.012, hits: [c.s_nada, c.s_inteira], punch: [{ at: c.s_nada, s: 1.06 }],
      svg: (t) => (
        <>
          <line x1={540} y1={1100} x2={540} y2={FLOOR} stroke="#F4F5F7" strokeWidth={6} strokeDasharray="14 14" opacity={0.6} />
          <Holofote x={270} chao={FLOOR} w={460} p={0.8} />
          <Holofote x={810} chao={FLOOR} w={460} p={0.6 * prog(t, c.s_trabalhado - 0.3, 0.4)} />
          <g transform="translate(400 1170)"><Pop t={t} at={tA + 0.1} x={0} y={0}><Relogio t={t} r={60} /></Pop></g>
          <Personagem t={t} x={240} y={FLOOR} s={0.6} v={VIS.lider} seed={4} humor="triste" olhar={0.4} />
          <Personagem t={t} x={820} y={FLOOR} s={0.6} v={VIS.A} acentos={ac} flip humor="feliz" fala={t > c.s_trabalhado - 0.2} braco={gesto(t, c.s_trabalhado - 0.3, 10, 140)} bracoE={-gesto(t, c.s_inteira - 0.3, 10, 120)} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={tA + 0.1} x={540} y={490} texto="SE ELE PRECISOU LIGAR..." cor="white" size={42} />
          <Carimbo t={t} at={c.s_nada - 0.05} x={290} y={680} texto="NADA ACONTECE?" cor="red" size={50} rot={-5} />
          <Etiqueta t={t} at={c.s_trabalhado - 0.2} x={790} y={820} texto="SEMANA CHEIA" cor="green" size={40} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tA + 0.05} texto="A SENSAÇÃO DELE" cor="red" />,
    },
    {
      id: "3 o que ele não viu", a: tB, b: tC, clima: "dados", vin: 0.8, push: 0.01, hits: [c.f_quatro, c.f_duas, c.f_cozinha], punch: [{ at: c.f_cozinha, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={760} p={0.8} />
          <Personagem t={t} x={540} y={FLOOR} s={0.62} v={VIS.lider} seed={4} humor={t > c.f_sabendo - 0.2 ? "triste" : "neutro"} olhar={0.3} />
        </>
      ),
      html: (t) => (
        <>
          <Contador t={t} at={c.f_quatro - 0.1} de={0} ate={4} x={540} y={480} size={92} sufixo=" CONTATOS" dur={0.6} />
          <Contador t={t} at={c.f_duas - 0.1} de={0} ate={2} x={540} y={630} size={92} sufixo=" VISITAS" dur={0.5} />
          <Carimbo t={t} at={c.f_cozinha - 0.05} x={540} y={790} texto="“COZINHA PEQUENA”" cor="white" size={52} rot={-4} />
          <Etiqueta t={t} at={c.f_sabendo - 0.1} x={540} y={1150} texto="ELE NÃO FICOU SABENDO" cor="red" size={40} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tB + 0.05} texto="A SEMANA" />,
    },
    {
      id: "4 antes da pergunta", a: tC, b: tD, clima: "explica", vin: 0.78, push: 0.012, hits: [c.v_antes, c.v_pergunta], punch: [{ at: c.v_antes, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={760} cor={aa(1)} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.64} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, c.v_antes - 0.3, 10, 160)} />
        </>
      ),
      html: (t) => (
        <>
          <Carimbo t={t} at={c.v_antes - 0.05} x={540} y={600} texto="CHEGUE ANTES" sub="DA PERGUNTA" cor="green" size={70} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tC + 0.05} texto="A VIRADA" cor="green" />,
    },
    {
      id: "5 três linhas", a: tD, b: tE, clima: "explicacao", vin: 0.78, push: 0.01, hits: [c.a_tres, c.a_contatos, c.a_visitas, c.a_disseram], punch: [{ at: c.a_tres, s: 1.04 }],
      svg: (t) => (
        <>
          <g transform="translate(540 1330) scale(0.78)">
            <Pop t={t} at={c.a_tres - 0.3} x={0} y={0}>
              <Checklist t={t} titulo="RESUMO DA SEMANA" itens={[{ k: "4 CONTATOS", at: c.a_contatos - 0.05 }, { k: "2 VISITAS", at: c.a_visitas - 0.05 }, { k: "O QUE DISSERAM", at: c.a_disseram - 0.05 }]} />
            </Pop>
          </g>
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={tD + 0.1} x={540} y={490} texto="TODA SEMANA, NO MESMO DIA" cor="white" size={40} />
          <Carimbo t={t} at={c.a_tres - 0.05} x={540} y={680} texto="3 LINHAS" cor="green" size={70} rot={-3} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tD + 0.05} texto="O RESUMO" cor="green" />,
    },
    {
      id: "6 a conversa de preço", a: tE, b: tFim, clima: "ganho", vin: 0.7, push: 0.01, hits: [c.d_preco, c.d_palavra], punch: [{ at: c.d_dele, s: 1.05 }],
      svg: (t) => {
        const eq = prog(t, c.d_palavra - 0.2, 0.6);
        return (
          <>
            <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.9} />
            <g transform="translate(540 1250)"><Pop t={t} at={c.d_preco - 0.3} x={0} y={0}><Balanca incl={1 - eq} s={0.62} /></Pop></g>
            <Personagem t={t} x={200} y={FLOOR} s={0.56} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, c.d_opiniao - 0.2, 10, 120)} />
            <Personagem t={t} x={880} y={FLOOR} s={0.56} v={VIS.lider} seed={4} flip humor={eq > 0.5 ? "feliz" : "neutro"} olhar={0.5} />
          </>
        );
      },
      html: (t) => (
        <>
          <Etiqueta t={t} at={tE + 0.1} x={540} y={490} texto="COM O QUE OS CLIENTES DISSERAM" cor="white" size={38} />
          <Carimbo t={t} at={c.d_preco - 0.05} x={540} y={660} texto="A CONVERSA DE PREÇO" cor="white" size={54} rot={-3} />
          <Etiqueta t={t} at={c.d_palavra - 0.1} x={540} y={830} texto="DEIXA DE SER OPINIÃO" cor="green" size={44} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tE + 0.05} texto="O RESULTADO" cor="green" />,
      flash: c.d_dele,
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
