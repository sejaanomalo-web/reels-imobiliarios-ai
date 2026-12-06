import React from "react";
import type { Timeline } from "../../types";
import { aa } from "../../NOV26/kit";
import {
  Balao, CamCartoon, Carimbo, Checklist, type Clima, Etiqueta, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto, pop,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D1219-21 — "Como é mesmo o seu nome?" (grade 19/12/2026 · 21h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * "Oi, tudo bem, …" e o balão fica vazio: o corretor esqueceu o nome → 2ª conversa: o cliente lembra de tudo (filho,
 * mudança, trabalho), o corretor nem do nome → o nome pesa: o experimento dos fones (Moray, 1959): ≈ 1 em 3 ouviu o
 * próprio nome no canal ignorado → o crachá em branco: a palavra que mais escuta e percebe quando falta → a ficha:
 * NOME ✓ e 1 DETALHE ✓ (o filho, o cachorro, o trabalho novo) → "Oi, João!": ele nota. Personagens ilustrativos.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

/** Fone de ouvido por cima da cabeça do personagem (cabeça em cx, cy; r = raio do arco). */
const Fones: React.FC<{ cx: number; cy: number; r: number }> = ({ cx, cy, r }) => (
  <g>
    <path d={`M${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`} fill="none" stroke="#C9CED6" strokeWidth={16} strokeLinecap="round" />
    <rect x={cx - r - 22} y={cy - 22} width={34} height={64} rx={14} fill="#E9E2D6" />
    <rect x={cx + r - 12} y={cy - 22} width={34} height={64} rx={14} fill="#E9E2D6" />
  </g>
);

/** Crachá "OLÁ, MEU NOME É" com a linha em branco. */
const Cracha: React.FC = () => (
  <g>
    <rect x={-270} y={-140} width={540} height={280} rx={24} fill="#000" opacity={0.35} transform="translate(12 16)" />
    <rect x={-270} y={-140} width={540} height={280} rx={24} fill="#F4F1EA" />
    <rect x={-270} y={-140} width={540} height={96} rx={24} fill={aa(1)} />
    <rect x={-270} y={-74} width={540} height={30} fill={aa(1)} />
    <text x={0} y={-80} textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight={800} fontSize={40} fill="#01290B">OLÁ, MEU NOME É</text>
    <line x1={-200} x2={200} y1={70} y2={70} stroke="#9A968E" strokeWidth={6} strokeDasharray="18 12" />
  </g>
);

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const tA = c.g_segunda - 0.5;
  const tB = c.e_pesa - 0.5;
  const tC = c.e_ignorar + 0.6;
  const tD = c.a_contato - 1.4;
  const tE = c.d_comece - 0.6;
  const tFim = c.cta_quer - 0.05;
  const s1 = 0.7;
  return [
    {
      id: "1 o balão vazio", a: 0, b: tA, clima: "pergunta", vin: 0.84, push: 0.012, hits: [c.h_travou, c.h_esquecido], punch: [{ at: c.h_esquecido, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={820} p={pop(t, 0)} />
          <Personagem t={t} x={300} y={FLOOR} s={s1} v={VIS.A} acentos={ac} humor={t > c.h_travou - 0.1 ? "espanto" : "feliz"} fala={t > c.h_bem - 0.3 && t < c.h_travou - 0.2} braco={gesto(t, 0.4, 10, 110)} />
          <Personagem t={t} x={800} y={FLOOR} s={0.66} v={VIS.comprador} seed={2} flip humor="feliz" />
          {t >= c.h_bem - 0.4 && t < c.h_esquecido - 0.15 ? <Pop t={t} at={c.h_bem - 0.4} x={470} y={760}><Balao texto={t < c.h_travou - 0.1 ? "OI, TUDO BEM, …" : "…"} w={t < c.h_travou - 0.1 ? 560 : 220} size={52} /></Pop> : null}
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={0.15} x={540} y={480} texto="O CORRETOR TRAVOU" cor="white" size={44} />
          {t > c.h_esquecido - 0.1 ? <Carimbo t={t} at={c.h_esquecido - 0.05} x={540} y={690} texto="ESQUECEU O NOME" cor="red" size={66} rot={-5} /> : null}
        </>
      ),
      selo: (t) => <Selo t={t} at={0.1} texto="NA VIDA REAL" />,
    },
    {
      id: "2 a segunda conversa", a: tA, b: tB, clima: "tensao", vin: 0.82, push: 0.01, hits: [c.g_lembrava, c.g_nem], punch: [{ at: c.g_nem, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={760} chao={FLOOR} w={600} p={0.6} />
          <Personagem t={t} x={280} y={FLOOR} s={0.66} v={VIS.A} acentos={ac} humor={t > c.g_nem - 0.2 ? "triste" : "neutro"} />
          <Personagem t={t} x={800} y={FLOOR} s={0.68} v={VIS.comprador} seed={2} flip humor="feliz" fala={t > c.g_lembrava - 0.3 && t < c.g_nem - 0.3} braco={gesto(t, c.g_lembrava - 0.2, 10, 120)} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={tA + 0.1} x={540} y={480} texto="2ª CONVERSA" cor="white" size={46} />
          {t < c.g_nem - 0.2 ? (
            <>
              <Etiqueta t={t} at={c.g_lembrava - 0.1} x={790} y={610} texto="O FILHO ✓" cor="green" size={40} />
              <Etiqueta t={t} at={c.g_lembrava + 0.35} x={790} y={700} texto="A MUDANÇA ✓" cor="green" size={40} />
              <Etiqueta t={t} at={c.g_lembrava + 0.8} x={790} y={790} texto="O TRABALHO ✓" cor="green" size={40} />
            </>
          ) : null}
          <Carimbo t={t} at={c.g_nem - 0.1} x={540} y={690} texto="NEM O NOME" cor="red" size={78} rot={-6} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tA + 0.05} texto="O PROBLEMA" cor="red" />,
    },
    {
      id: "3 o estudo dos fones", a: tB, b: tC, clima: "explica", vin: 0.78, push: 0.01, hits: [c.e_terco, c.e_proprio], punch: [{ at: c.e_proprio, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={760} p={0.7} />
          <Personagem t={t} x={540} y={FLOOR} s={s1} v={VIS.B} seed={4} humor={t > c.e_proprio - 0.1 ? "espanto" : "neutro"} />
          {t >= c.e_estudo - 0.3 ? <Pop t={t} at={c.e_estudo - 0.3} x={540} y={FLOOR - 420 * s1}><Fones cx={0} cy={0} r={80} /></Pop> : null}
          {t >= c.e_estudo && t < c.e_terco - 0.15 ? <Pop t={t} at={c.e_estudo} x={280} y={800}><Balao texto="BLÁ BLÁ" w={300} size={50} cor="#9AA0AA" /></Pop> : null}
          {t >= c.e_proprio - 0.15 ? <Pop t={t} at={c.e_proprio - 0.15} x={300} y={800}><Balao texto="…SEU NOME…" w={440} size={50} cor={aa(1)} /></Pop> : null}
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={tB + 0.1} x={540} y={480} texto={t < c.e_ignorar - 0.2 ? "ESTUDO CLÁSSICO" : "CANAL IGNORADO"} cor="white" size={44} />
          {t >= c.e_terco - 0.1 && t < c.e_proprio - 0.2 ? <Carimbo t={t} at={c.e_terco - 0.1} x={540} y={690} texto="≈ 1 EM 3" sub="OUVIU O PRÓPRIO NOME" cor="green" size={90} rot={-4} /> : null}
        </>
      ),
      selo: (t) => <Selo t={t} at={tB + 0.05} texto="O NOME PESA" cor="green" />,
    },
    {
      id: "4 o crachá", a: tC, b: tD, clima: "explica", vin: 0.76, push: 0.012, hits: [c.v_escuta, c.v_falta], punch: [{ at: c.v_falta, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={760} p={0.6} />
          <Pop t={t} at={tC + 0.1} x={540} y={1330}><Cracha /></Pop>
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.v_escuta - 0.6} x={540} y={480} texto="A PALAVRA QUE MAIS ESCUTA" cor="green" size={40} />
          <Carimbo t={t} at={c.v_falta - 0.1} x={540} y={690} texto="PERCEBE A FALTA" cor="red" size={70} rot={-5} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tC + 0.05} texto="A VIRADA" cor="green" />,
    },
    {
      id: "5 a ficha", a: tD, b: tE, clima: "ganho", vin: 0.72, push: 0.008, hits: [c.a_nome, c.a_detalhe], punch: [{ at: c.a_nome, s: 1.04 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={820} cor={aa(1)} p={0.8} />
          <Pop t={t} at={c.a_anote - 0.3} x={540} y={1300}><g transform="scale(1)"><Checklist t={t} titulo="FICHA DO CLIENTE" w={640} itens={[{ k: "NOME", at: c.a_nome - 0.1 }, { k: "1 DETALHE", at: c.a_detalhe - 0.1 }]} /></g></Pop>
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={tD + 0.1} x={540} y={480} texto={t < c.a_anote - 0.2 ? "DEPOIS DO 1º CONTATO" : "ANOTE NA FICHA"} cor="green" size={44} />
          <Etiqueta t={t} at={c.a_detalhe + 0.7} x={540} y={610} texto="O FILHO" cor="white" size={40} />
          <Etiqueta t={t} at={c.a_cachorro - 0.15} x={540} y={700} texto="O CACHORRO" cor="white" size={40} />
          <Etiqueta t={t} at={c.a_cachorro + 0.6} x={540} y={790} texto="O TRABALHO NOVO" cor="white" size={40} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tD + 0.05} texto="NA PRÁTICA" cor="green" />,
    },
    {
      id: "6 comece pelo nome", a: tE, b: tFim, clima: "ganho", vin: 0.7, push: 0.01, hits: [c.d_comece, c.d_notar], punch: [{ at: c.d_notar, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={860} cor={aa(1)} p={0.9} />
          <Personagem t={t} x={280} y={FLOOR} s={0.66} v={VIS.A} acentos={ac} humor="feliz" fala={t < c.d_notar - 0.3} braco={gesto(t, c.d_comece - 0.2, 10, 120)} />
          <Personagem t={t} x={820} y={FLOOR} s={0.66} v={VIS.comprador} seed={2} flip humor="feliz" braco={gesto(t, c.d_notar - 0.2, 10, 140)} />
          {t >= c.d_comece - 0.2 ? <Pop t={t} at={c.d_comece - 0.2} x={430} y={780}><Balao texto="OI, JOÃO!" w={400} size={60} /></Pop> : null}
        </>
      ),
      html: (t) => <Etiqueta t={t} at={tE + 0.05} x={540} y={480} texto={t < c.d_notar - 0.2 ? "COMECE PELO NOME" : "ELE VAI NOTAR"} cor="green" size={46} />,
      selo: (t) => <Selo t={t} at={tE + 0.05} texto="O RESULTADO" cor="green" />,
      flash: c.d_notar,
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
