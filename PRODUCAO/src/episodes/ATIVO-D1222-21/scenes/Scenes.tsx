import React from "react";
import type { Timeline } from "../../types";
import { aa } from "../../NOV26/kit";
import {
  Balao, CamCartoon, Carimbo, Casa, Checklist, type Clima, Etiqueta, Flash, Holofote,
  Personagem, Pop, Proibido, Raios, Selo, VIS, acentosDe, gesto, pop,
} from "../../../estilos/cartoon";
import { prog } from "../../../lib/anim";

/**
 * ATIVO-D1222-21 — "Choveu no dia da visita" (grade 22/12/2026 · 21h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Chuva na janela; o corretor com o celular pronto para remarcar → NÃO REMARQUE: a chuva é o melhor teste → quatro cortes
 * secos com a lupa: goteira, infiltração, ralo que não dá conta, rua que alaga → sol × chuva: bonito × de verdade → "vamos
 * aproveitar a chuva" e a lista do que olhar → os dois de guarda-chuva, sem susto. Personagens ilustrativos; chuva comum,
 * sem risco à segurança.
 */
const FLOOR = 1540;
const AGUA = "#7F9CB8";
const MANCHA = "#6B5A45";

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

/** Chuva em traços inclinados (cai sempre, determinística). */
const Chuva: React.FC<{ t: number; n?: number; op?: number; x0?: number; x1?: number; y0?: number; y1?: number }> = ({ t, n = 70, op = 0.4, x0 = 0, x1 = 1080, y0 = 0, y1 = 1920 }) => (
  <g opacity={op}>
    {Array.from({ length: n }).map((_, i) => {
      const x = x0 + ((i * 397) % 1000) / 1000 * (x1 - x0);
      const h = y1 - y0;
      const y = y0 + ((t * 1500 + i * 211) % (h + 120)) - 60;
      return <line key={i} x1={x} y1={y} x2={x - 14} y2={y + 64} stroke="#DCE4F0" strokeWidth={4} strokeLinecap="round" />;
    })}
  </g>
);

/** Celular simples na mão (tela com o botão REMARCAR). */
const Celular: React.FC = () => (
  <g>
    <rect x={-60} y={-110} width={120} height={220} rx={18} fill="#16181D" stroke="#C9CED6" strokeWidth={4} />
    <rect x={-46} y={-20} width={92} height={40} rx={8} fill="#2C3E66" />
    <text x={0} y={8} textAnchor="middle" fontFamily="Manrope" fontWeight={800} fontSize={24} fill="#F4F5F7">REMARCAR</text>
  </g>
);

/** Guarda-chuva aberto (cabo para baixo, base no ponto). */
const GuardaChuva: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = "#2C3E66" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-170 0 Q0 -150 170 0 Q128 -20 85 0 Q42 -20 0 0 Q-42 -20 -85 0 Q-128 -20 -170 0 Z" fill={cor} stroke="#16181D" strokeWidth={5} />
    <line x1={0} y1={-6} x2={0} y2={190} stroke="#16181D" strokeWidth={8} strokeLinecap="round" />
    <path d="M0 190 q0 26 -22 26" fill="none" stroke="#16181D" strokeWidth={8} strokeLinecap="round" />
  </g>
);

/** Lupa (aro branco + cabo). */
const Lupa: React.FC<{ r?: number }> = ({ r = 90 }) => (
  <g>
    <circle r={r} fill="rgba(255,255,255,0.06)" stroke="#F4F5F7" strokeWidth={10} />
    <line x1={r * 0.7} y1={r * 0.7} x2={r * 1.45} y2={r * 1.45} stroke="#F4F5F7" strokeWidth={22} strokeLinecap="round" />
  </g>
);

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const tA = c.t_remarque - 0.45;
  const tB = c.s_mostra - 0.45;
  const tB2 = c.s_infiltracao - 0.3;
  const tB3 = c.s_ralo - 0.3;
  const tB4 = c.s_rua - 0.3;
  const tC = c.v_sol - 0.45;
  const tD = c.a_avise - 0.4;
  const tD2 = c.a_teto - 0.7;
  const tE = c.d_chuva - 0.55;
  const tFim = c.cta_quer - 0.05;
  const sinal = (id: string, a: number, b: number, at: number, carimbo: string, desenho: (t: number) => React.ReactNode, lupa: [number, number]): Shot => ({
    id, a, b, clima: "tensao", vin: 0.82, push: 0.016, hits: [at], punch: [{ at, s: 1.07 }],
    svg: (t) => (
      <>
        <Holofote x={540} chao={FLOOR} w={820} p={0.7} />
        {desenho(t)}
        <Pop t={t} at={at - 0.15} x={lupa[0]} y={lupa[1]}><Lupa /></Pop>
      </>
    ),
    html: (t) => (
      <>
        <Etiqueta t={t} at={a + 0.05} x={540} y={480} texto="A CHUVA MOSTRA" cor="white" size={44} />
        <Carimbo t={t} at={at - 0.05} x={540} y={680} texto={carimbo} cor="red" size={carimbo.length > 14 ? 50 : 66} rot={-4} />
      </>
    ),
    selo: (t) => <Selo t={t} at={a + 0.05} texto="O TESTE" cor="red" />,
  });
  return [
    {
      id: "1 choveu", a: 0, b: tA, clima: "pergunta", vin: 0.84, push: 0.012, hits: [c.h_choveu, c.h_remarcar], punch: [{ at: c.h_remarcar, s: 1.06 }],
      svg: (t) => (
        <>
          <rect x={150} y={1090} width={780} height={360} rx={14} fill="#1B2230" stroke="#C9CED6" strokeWidth={8} />
          <line x1={540} y1={1090} x2={540} y2={1450} stroke="#C9CED6" strokeWidth={8} />
          <Chuva t={t} n={40} op={0.55} x0={160} x1={920} y0={1100} y1={1440} />
          <Holofote x={540} chao={FLOOR} w={760} p={pop(t, 0)} />
          <Personagem t={t} x={540} y={FLOOR} s={0.66} v={VIS.A} acentos={ac} humor={t > c.h_impulso - 0.2 ? "triste" : "espanto"} olhar={-0.3} braco={gesto(t, c.h_impulso - 0.3, 10, 110)} />
          {t >= c.h_impulso - 0.3 ? <Pop t={t} at={c.h_impulso - 0.3} x={730} y={1250}><Celular /></Pop> : null}
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={0.1} x={540} y={480} texto="CHOVEU NO DIA DA VISITA" cor="white" size={44} />
          <Etiqueta t={t} at={c.h_impulso - 0.2} x={540} y={600} texto="O PRIMEIRO IMPULSO" cor="dark" size={40} />
          <Carimbo t={t} at={c.h_remarcar - 0.05} x={540} y={760} texto="REMARCAR?" cor="white" size={66} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.1} texto="NA VIDA REAL" />,
    },
    {
      id: "2 não remarque", a: tA, b: tB, clima: "explica", vin: 0.8, push: 0.012, hits: [c.t_remarque, c.t_teste], punch: [{ at: c.t_remarque, s: 1.07 }, { at: c.t_teste, s: 1.04 }],
      svg: (t) => (
        <>
          <Chuva t={t} n={60} op={0.35} />
          <Holofote x={540} chao={FLOOR} w={820} p={0.75} />
          <Personagem t={t} x={360} y={FLOOR} s={0.64} v={VIS.A} acentos={ac} humor={t > c.t_chuva ? "feliz" : "espanto"} braco={gesto(t, c.t_teste - 0.3, 10, 140)} />
          <Pop t={t} at={tA + 0.05} x={760} y={1230}><Celular /></Pop>
          <Proibido t={t} at={c.t_remarque - 0.05} x={760} y={1230} r={150} />
        </>
      ),
      html: (t) => (
        <>
          <Carimbo t={t} at={c.t_remarque - 0.05} x={540} y={500} texto="NÃO REMARQUE" cor="red" size={70} rot={-5} />
          <Etiqueta t={t} at={c.t_chuva - 0.2} x={540} y={660} texto="A CHUVA É" cor="dark" size={42} />
          <Carimbo t={t} at={c.t_teste - 0.1} x={540} y={800} texto="O MELHOR TESTE" cor="green" size={64} rot={-3} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tA + 0.05} texto="A REGRA" cor="green" />,
    },
    sinal("3a goteira", tB, tB2, c.s_goteira, "GOTEIRA NO TETO", (t) => {
      const gotas = [0, 1, 2].map((i) => {
        const k = ((t - tB) * 1.6 + i / 3) % 1;
        return <ellipse key={i} cx={540} cy={1160 + k * 220} rx={12} ry={18} fill={AGUA} opacity={0.9} />;
      });
      return (
        <>
          <rect x={60} y={1090} width={960} height={60} fill="#3B4456" />
          <ellipse cx={540} cy={1145} rx={110} ry={22} fill={MANCHA} opacity={0.8} />
          {gotas}
          <path d="M460 1380 L480 1500 L600 1500 L620 1380 Z" fill="#8A93A6" stroke="#16181D" strokeWidth={5} />
          <ellipse cx={540} cy={1390} rx={80} ry={14} fill={AGUA} />
        </>
      );
    }, [540, 1170]),
    sinal("3b infiltração", tB2, tB3, c.s_infiltracao, "INFILTRAÇÃO", (t) => (
      <>
        <rect x={140} y={1090} width={800} height={370} fill="#E9E2D6" />
        <rect x={140} y={1460} width={800} height={30} fill="#8A93A6" />
        <path d={`M140 ${1460} C 220 ${1340 - 60 * prog(t, c.s_infiltracao - 0.4, 0.8)} 300 ${1300 - 80 * prog(t, c.s_infiltracao - 0.4, 0.8)} 380 ${1390} C 430 ${1420} 470 ${1440} 480 ${1460} Z`} fill={MANCHA} opacity={0.75} />
        <path d="M140 1090 C 200 1120 230 1170 210 1220 C 190 1250 150 1240 140 1230 Z" fill={MANCHA} opacity={0.55} />
      </>
    ), [300, 1330]),
    sinal("3c ralo", tB3, tB4, c.s_ralo, "RALO QUE NÃO DÁ CONTA", (t) => {
      const nivel = prog(t, c.s_ralo - 0.3, 1.2);
      return (
        <>
          <rect x={80} y={1180} width={920} height={360} fill="#C9CED6" />
          <ellipse cx={540} cy={1330} rx={140 + 260 * nivel} ry={40 + 70 * nivel} fill={AGUA} opacity={0.85} />
          <circle cx={540} cy={1330} r={50} fill="#3B4456" stroke="#16181D" strokeWidth={5} />
          {[-24, -8, 8, 24].map((d) => <line key={d} x1={540 + d} y1={1296} x2={540 + d} y2={1364} stroke="#16181D" strokeWidth={5} />)}
        </>
      );
    }, [540, 1250]),
    sinal("3d rua", tB4, tC, c.s_alaga, "RUA QUE ALAGA", (t) => {
      const nivel = prog(t, c.s_alaga - 0.4, 1.0);
      return (
        <>
          <Chuva t={t} n={50} op={0.35} />
          <g transform="translate(300 1380)"><Casa w={300} /></g>
          <g transform="translate(760 1380)"><Casa w={260} cor="#D9CFC0" teto="#8A93A6" /></g>
          <rect x={0} y={1380} width={1080} height={200} fill="#3B4456" />
          <rect x={0} y={1440 - 90 * nivel} width={1080} height={200} fill={AGUA} opacity={0.8} />
        </>
      );
    }, [540, 1300]),
    {
      id: "4 sol × chuva", a: tC, b: tD, clima: "dilema", vin: 0.8, push: 0.012, hits: [c.v_sol, c.v_chuva, c.v_verdade], punch: [{ at: c.v_verdade, s: 1.06 }],
      svg: (t) => {
        const ch = pop(t, c.v_chuva - 0.2);
        return (
          <>
            <rect x={60} y={1100} width={460} height={420} rx={20} fill="#2C3E66" opacity={0.55} />
            <circle cx={420} cy={1180} r={46} fill="#E0A43A" opacity={pop(t, tC + 0.1)} />
            <g transform="translate(290 1480)"><Casa w={240} /></g>
            <g opacity={ch}>
              <rect x={560} y={1100} width={460} height={420} rx={20} fill="#1B2230" />
              <Chuva t={t} n={30} op={0.6} x0={570} x1={1010} y0={1110} y1={1510} />
              <g transform="translate(790 1480)"><Casa w={240} cor="#D9CFC0" /></g>
              <ellipse cx={760} cy={1370} rx={40} ry={22} fill={MANCHA} opacity={0.8} />
            </g>
          </>
        );
      },
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.v_sol - 0.2} x={290} y={500} texto="NO SOL" cor="white" size={44} />
          <Etiqueta t={t} at={c.v_bonito - 0.2} x={290} y={640} texto="BONITO" cor="dark" size={42} />
          <Etiqueta t={t} at={c.v_chuva - 0.2} x={790} y={500} texto="NA CHUVA" cor="white" size={44} />
          <Carimbo t={t} at={c.v_verdade - 0.1} x={540} y={790} texto="O IMÓVEL DE VERDADE" cor="green" size={54} rot={-3} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tC + 0.05} texto="A VIRADA" cor="green" />,
    },
    {
      id: "5 avise o cliente", a: tD, b: tD2, clima: "explica", vin: 0.78, push: 0.012, hits: [c.a_avise, c.a_aproveitar], punch: [{ at: c.a_aproveitar, s: 1.05 }],
      svg: (t) => (
        <>
          <Chuva t={t} n={50} op={0.3} />
          <Holofote x={540} chao={FLOOR} w={860} cor={aa(1)} p={0.7} />
          <GuardaChuva x={330} y={FLOOR - 470} s={0.9} />
          <Personagem t={t} x={330} y={FLOOR} s={0.62} v={VIS.A} acentos={ac} humor="feliz" fala={t > c.a_avise && t < c.a_aproveitar + 0.8} braco={gesto(t, c.a_avise - 0.2, 10, 60)} />
          <Personagem t={t} x={780} y={FLOOR} s={0.64} v={VIS.comprador} seed={2} flip humor={t > c.a_aproveitar ? "feliz" : "espanto"} olhar={0.5} />
          {t >= c.a_aproveitar - 0.3 ? <Pop t={t} at={c.a_aproveitar - 0.3} x={560} y={1150}><Balao texto="VAMOS APROVEITAR A CHUVA" w={560} size={34} cauda={1} /></Pop> : null}
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.a_avise - 0.2} x={540} y={500} texto="AVISE O CLIENTE" cor="green" size={48} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tD + 0.05} texto="A AÇÃO" cor="green" />,
    },
    {
      id: "6 o que olhar", a: tD2, b: tE, clima: "explica", vin: 0.76, push: 0.01, hits: [c.a_teto, c.a_cantos, c.a_ralos, c.a_calcada],
      svg: (t) => (
        <>
          <Chuva t={t} n={40} op={0.25} />
          <g transform="translate(540 1300) scale(0.8)">
            <Checklist t={t} titulo="NA VISITA, OLHE" itens={[{ k: "O TETO", at: c.a_teto - 0.1 }, { k: "OS CANTOS DAS PAREDES", at: c.a_cantos - 0.1 }, { k: "OS RALOS", at: c.a_ralos - 0.1 }, { k: "A CALÇADA", at: c.a_calcada - 0.1 }]} w={720} />
          </g>
        </>
      ),
      selo: (t) => <Selo t={t} at={tD2 + 0.05} texto="COM O CLIENTE" cor="green" />,
    },
    {
      id: "7 sem susto", a: tE, b: tFim, clima: "ganho", vin: 0.7, push: 0.01, hits: [c.d_chuva, c.d_susto, c.d_temporal], punch: [{ at: c.d_susto, s: 1.05 }],
      svg: (t) => (
        <>
          <Chuva t={t} n={40} op={0.25} />
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.9} />
          <GuardaChuva x={540} y={FLOOR - 500} s={1.25} cor="#2C3E66" />
          <Personagem t={t} x={420} y={FLOOR} s={0.6} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, c.d_susto - 0.2, 10, 120)} />
          <Personagem t={t} x={670} y={FLOOR} s={0.62} v={VIS.comprador} seed={2} flip humor="feliz" olhar={0.4} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.d_chuva - 0.2} x={540} y={480} texto="QUEM VISITOU NA CHUVA" cor="white" size={44} />
          <Carimbo t={t} at={c.d_susto - 0.1} x={540} y={650} texto="SEM SUSTO" cor="green" size={70} rot={-4} />
          <Etiqueta t={t} at={c.d_temporal - 0.2} x={540} y={810} texto="NO PRIMEIRO TEMPORAL" cor="dark" size={42} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tE + 0.05} texto="O RESULTADO" cor="green" />,
      flash: c.d_susto,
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
