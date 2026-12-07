import React from "react";
import type { Timeline } from "../../types";
import { aa } from "../../NOV26/kit";
import { C } from "../../../theme";
import {
  Balao, CamCartoon, Carimbo, Checklist, type Clima, Etiqueta, Flash, Holofote,
  Personagem, Pop, Predio, Proibido, Raios, Selo, VIS, acentosDe, gesto, pop,
} from "../../../estilos/cartoon";
import { clamp01, ease, prog } from "../../../lib/anim";

/**
 * ATIVO-D1220-10 — "O prédio que ninguém achou" (grade 20/12/2026 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Visita às 15:00; às 15:10 o cliente liga da rua, sem achar o prédio → o anúncio só com o bairro e o mapa que leva
 * aos fundos do quarteirão → duas voltas, sem vaga, irritado antes da sala → a visita começa no caminho → a mensagem
 * da véspera: localização exata, ponto de referência, onde estacionar → o cliente chega tranquilo. Personagens ilustrativos.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

/** Mapa de cima do quarteirão: o pino do anúncio cai nos FUNDOS; a rota contorna a quadra até a ENTRADA. */
const Mapa: React.FC<{ t: number; pino: number; rota: number; frente: number }> = ({ t, pino, rota, frente }) => {
  const k = clamp01(rota);
  const bob = Math.sin(t * 6) * 6 * clamp01(pino);
  return (
    <g>
      <rect x={150} y={1060} width={780} height={460} rx={26} fill="#2A3140" stroke="#fff" strokeWidth={6} />
      <rect x={300} y={1170} width={480} height={240} rx={14} fill="#3B4456" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={330 + i * 112} y={1200} width={90} height={180} rx={8} fill="#4A5468" />)}
      <rect x={505} y={1398} width={70} height={14} rx={4} fill={aa(1)} opacity={frente} />
      <text x={540} y={1490} textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight={800} fontSize={30} fill={aa(1)} opacity={frente}>ENTRADA</text>
      <path d="M540 1120 L880 1120 L880 1460 L620 1460" fill="none" stroke={C.warn} strokeWidth={8} strokeDasharray="22 14" strokeLinecap="round" pathLength={1} style={{ strokeDasharray: `${k} 1` }} opacity={k > 0.01 ? 1 : 0} />
      <g transform={`translate(540 ${1150 + bob - 70 * (1 - Math.min(1, pino))}) scale(${Math.min(1, pino)})`} opacity={pino > 0.01 ? 1 : 0}>
        <path d="M0 0 C-34 -40 -40 -60 -40 -78 A40 40 0 1 1 40 -78 C40 -60 34 -40 0 0 Z" fill={C.warn} stroke="#fff" strokeWidth={5} />
        <circle cx={0} cy={-78} r={15} fill="#fff" />
      </g>
    </g>
  );
};

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const tA = c.n_anuncio - 0.5;
  const tB = c.o_voltas - 0.6;
  const tC = c.v_comeca - 0.5;
  const tD = c.a_vespera - 0.5;
  const tE = c.d_tranquilo - 0.6;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 a ligação", a: 0, b: tA, clima: "pergunta", vin: 0.84, push: 0.012, hits: [c.h_liga, c.h_predio], punch: [{ at: c.h_predio, s: 1.06 }],
      svg: (t) => (
        <>
          <g transform={`translate(240 ${FLOOR - 40}) scale(0.9)`} opacity={0.55}><Predio w={220} h={520} cor="#3B4456" /></g>
          <g transform={`translate(860 ${FLOOR - 40}) scale(0.9)`} opacity={0.55}><Predio w={220} h={460} cor="#4A3E3A" /></g>
          <Holofote x={540} chao={FLOOR} w={700} p={pop(t, 0)} />
          <Personagem t={t} x={540} y={FLOOR} s={0.7} v={VIS.comprador} seed={2} humor={t > c.h_predio - 0.2 ? "bravo" : t > c.h_liga - 0.2 ? "espanto" : "neutro"} fala={t > c.h_liga - 0.1 && t < c.h_predio + 0.3} bracoE={-150} olhar={Math.sin(t * 2) * 0.6} />
          {t >= c.h_rua - 0.3 ? <Pop t={t} at={c.h_rua - 0.3} x={540} y={780}><Balao texto="NÃO ACHO O PRÉDIO!" w={640} size={50} /></Pop> : null}
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.h_tres - 0.3} x={540} y={480} texto={t < c.h_dez - 0.15 ? "VISITA: 15:00" : "15:10"} cor={t < c.h_dez - 0.15 ? "white" : "red"} size={48} />
          {t > c.h_predio - 0.1 ? <Carimbo t={t} at={c.h_predio - 0.05} x={540} y={620} texto="CADÊ O PRÉDIO?" cor="red" size={64} rot={-5} /> : null}
        </>
      ),
      selo: (t) => <Selo t={t} at={0.1} texto="NA VIDA REAL" />,
    },
    {
      id: "2 o anúncio e o mapa", a: tA, b: tB, clima: "tensao", vin: 0.8, push: 0.01, hits: [c.n_mapa, c.n_fundos], punch: [{ at: c.n_fundos, s: 1.05 }],
      svg: (t) => <Mapa t={t} pino={pop(t, c.n_mapa - 0.1)} rota={prog(t, c.n_fundos + 0.2, 1.4, ease.inOut)} frente={prog(t, c.n_quarteirao - 0.3, 0.4)} />,
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.n_anuncio - 0.1} x={540} y={480} texto="ANÚNCIO: SÓ O BAIRRO" cor="white" size={44} />
          <Etiqueta t={t} at={c.n_mapa - 0.1} x={540} y={590} texto="O MAPA LEVOU PARA…" cor="dark" size={40} />
          <Carimbo t={t} at={c.n_fundos - 0.05} x={540} y={760} texto="OS FUNDOS" cor="red" size={70} rot={-5} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tA + 0.05} texto="O PROBLEMA" cor="red" />,
    },
    {
      id: "3 as voltas", a: tB, b: tC, clima: "tensao", vin: 0.82, push: 0.012, hits: [c.o_vaga, c.o_irritado], punch: [{ at: c.o_irritado, s: 1.07 }],
      svg: (t) => {
        const anda = clamp01((t - tB) / Math.max(0.5, c.o_irritado - tB));
        const x = 540 + 300 * Math.sin(anda * Math.PI * 4);
        return (
          <>
            <Holofote x={540} chao={FLOOR} w={820} p={0.6} />
            <ellipse cx={540} cy={FLOOR - 10} rx={360} ry={56} fill="none" stroke={C.warn} strokeWidth={6} strokeDasharray="18 14" opacity={0.7} />
            <Personagem t={t} x={x} y={FLOOR} s={0.66} v={VIS.comprador} seed={2} flip={Math.cos(anda * Math.PI * 4) < 0} humor={t > c.o_irritado - 0.2 ? "bravo" : "neutro"} braco={gesto(t, c.o_irritado - 0.2, 8, 40)} />
            {t >= c.o_vaga - 0.2 && t < c.o_irritado - 0.1 ? <g transform="translate(830 1180)"><Pop t={t} at={c.o_vaga - 0.2} x={0} y={0}><g><rect x={-90} y={-60} width={180} height={120} rx={14} fill="#2C3E66" stroke="#fff" strokeWidth={6} /><text x={0} y={24} textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight={800} fontSize={72} fill="#fff">P</text></g></Pop></g> : null}
            {t >= c.o_vaga - 0.2 && t < c.o_irritado - 0.1 ? <Proibido t={t} at={c.o_vaga - 0.1} x={830} y={1180} r={110} /> : null}
          </>
        );
      },
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.o_voltas - 0.2} x={540} y={480} texto="2 VOLTAS NO QUARTEIRÃO" cor="white" size={44} />
          <Carimbo t={t} at={c.o_irritado - 0.05} x={540} y={640} texto="IRRITADO" cor="red" size={74} rot={-6} />
          <Etiqueta t={t} at={c.o_sala - 0.2} x={540} y={790} texto="E NEM VIU A SALA" cor="red" size={40} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tB + 0.05} texto="ANTES DA VISITA" cor="red" />,
    },
    {
      id: "4 a visita começa no caminho", a: tC, b: tD, clima: "explica", vin: 0.76, push: 0.012, hits: [c.v_caminho, c.v_porta], punch: [{ at: c.v_caminho, s: 1.05 }],
      svg: (t) => {
        const k = prog(t, c.v_caminho - 0.3, 0.9, ease.inOut);
        return (
          <>
            <Holofote x={540} chao={FLOOR} w={760} cor={aa(1)} p={0.7} />
            <g transform={`translate(860 ${FLOOR})`}><Predio w={240} h={560} cor="#3B4456" /></g>
            <path d="M120 1500 C300 1380 520 1560 800 1520" fill="none" stroke={aa(1)} strokeWidth={10} strokeDasharray="24 16" strokeLinecap="round" pathLength={1} style={{ strokeDasharray: `${k} 1` }} opacity={k > 0.01 ? 1 : 0} />
            <Personagem t={t} x={380} y={FLOOR} s={0.66} v={VIS.A} acentos={ac} humor="neutro" fala={t < c.v_porta + 0.2} braco={gesto(t, c.v_caminho - 0.2, 10, 100)} />
          </>
        );
      },
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.v_comeca - 0.2} x={540} y={480} texto="A VISITA COMEÇA…" cor="white" size={46} />
          <Carimbo t={t} at={c.v_caminho - 0.05} x={540} y={630} texto="NO CAMINHO" cor="green" size={76} rot={-4} />
          <Etiqueta t={t} at={c.v_porta - 0.15} x={540} y={790} texto="E NÃO NA PORTA" cor="dark" size={40} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tC + 0.05} texto="A VIRADA" cor="green" />,
    },
    {
      id: "5 a mensagem da véspera", a: tD, b: tE, clima: "ganho", vin: 0.72, push: 0.008, hits: [c.a_localizacao, c.a_estacionar], punch: [{ at: c.a_mensagem, s: 1.04 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={820} cor={aa(1)} p={0.8} />
          <Pop t={t} at={c.a_vespera - 0.2} x={540} y={1350}><g transform="scale(0.9)"><Checklist t={t} titulo="MENSAGEM DA VÉSPERA" w={700} itens={[{ k: "LOCALIZAÇÃO EXATA", at: c.a_localizacao - 0.1 }, { k: "PONTO DE REFERÊNCIA", at: c.a_ponto - 0.1 }, { k: "ONDE ESTACIONAR", at: c.a_estacionar - 0.1 }]} /></g></Pop>
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={tD + 0.1} x={540} y={480} texto="NA VÉSPERA, MANDE" cor="green" size={46} />
          <Carimbo t={t} at={c.a_mensagem - 0.05} x={540} y={640} texto="1 MENSAGEM RESOLVE" cor="green" size={58} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tD + 0.05} texto="NA PRÁTICA" cor="green" />,
    },
    {
      id: "6 chegou tranquilo", a: tE, b: tFim, clima: "ganho", vin: 0.7, push: 0.01, hits: [c.d_tranquilo, c.d_olhos], punch: [{ at: c.d_olhos, s: 1.05 }],
      svg: (t) => (
        <>
          <g transform={`translate(540 ${FLOOR - 30}) scale(0.95)`} opacity={0.6}><Predio w={300} h={600} cor="#3B4456" /></g>
          <Holofote x={540} chao={FLOOR} w={880} cor={aa(1)} p={0.9} />
          <Personagem t={t} x={290} y={FLOOR} s={0.66} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, tE + 0.2, 10, 120)} />
          <Personagem t={t} x={800} y={FLOOR} s={0.68} v={VIS.comprador} seed={2} flip humor="feliz" fala={t > c.d_tranquilo && t < c.d_olhos} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.d_tranquilo - 0.2} x={540} y={480} texto="CHEGOU TRANQUILO" cor="green" size={46} />
          <Carimbo t={t} at={c.d_olhos - 0.1} x={540} y={640} texto="OUTROS OLHOS" cor="green" size={70} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tE + 0.05} texto="O RESULTADO" cor="green" />,
      flash: c.d_olhos,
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
