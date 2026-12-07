import React from "react";
import type { Timeline } from "../../types";
import { aa } from "../../NOV26/kit";
import { C } from "../../../theme";
import {
  Balao, CamCartoon, Carimbo, Checklist, type Clima, Etiqueta, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto, pop,
} from "../../../estilos/cartoon";
import { clamp01, ease, prog } from "../../../lib/anim";

/**
 * ATIVO-D1221-10 — "Duas visitas na porta" (grade 21/12/2026 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * 10:30: o primeiro cliente ainda na sala e o interfone tocando → a agenda com 10:00 e 10:30 colados; o atraso de 20 min
 * invade o segundo horário → os dois clientes na mesma sala, um ouvindo o outro, saem com pressa → folga, e não só horário
 * → a agenda certa: 1 hora entre visitas, uma agenda por imóvel, horários já marcados → cliente com calma, imóvel inteiro.
 * Personagens ilustrativos.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

const T = (x: number, y: number, s: number, txt: string, fill = "#fff", w = 800) => (
  <text x={x} y={y} fontFamily="Manrope, sans-serif" fontWeight={w} fontSize={s} fill={fill}>{txt}</text>
);

/** Agenda do sábado do apartamento: linhas de horário e blocos de visita; o atraso invade o bloco seguinte. */
const Agenda: React.FC<{ t: number; b1: number; b2: number; atraso: number; folga: number }> = ({ b1, b2, atraso, folga }) => {
  const X = 170, Y = 1130, W = 740, H = 400, row = 84;
  const y0 = Y + 90;
  const yH = (h: number) => y0 + h * row * 2; // h em horas a partir das 10:00
  const g = folga; // 0 = 10:30, 1 = 11:00 (segundo bloco desce)
  const y2 = yH(0.5 + 0.5 * g);
  return (
    <g>
      <rect x={X} y={Y} width={W} height={H} rx={24} fill="#1E2430" stroke="#fff" strokeWidth={6} />
      <rect x={X} y={Y} width={W} height={70} rx={24} fill="#2C3E66" />
      {T(X + 30, Y + 48, 32, "SÁBADO · APTO 302")}
      {["10:00", "10:30", "11:00", "11:30"].map((h, i) => (
        <g key={h}>
          <line x1={X + 150} x2={X + W - 20} y1={y0 + i * row} y2={y0 + i * row} stroke="#ffffff" strokeOpacity={0.18} strokeWidth={2} />
          {T(X + 24, y0 + i * row + 12, 30, h, "#C9CED6", 700)}
        </g>
      ))}
      <g opacity={clamp01(b1)}><rect x={X + 160} y={y0 + 4} width={W - 190} height={row - 10} rx={12} fill="#4A5468" />{T(X + 184, y0 + 52, 32, "VISITA 1")}</g>
      <g opacity={clamp01(b2)}><rect x={X + 160} y={y2 + 4} width={W - 190} height={row - 10} rx={12} fill={g > 0.5 ? aa(0.9) : "#4A5468"} />{T(X + 184, y2 + 52, 32, "VISITA 2", g > 0.5 ? "#01290B" : "#fff")}</g>
      <rect x={X + 160 + (W - 190) * 0.48} y={y0 + 4 + row * 0.6} width={(W - 190) * 0.5} height={row * 0.66 * clamp01(atraso)} rx={10} fill={C.warn} opacity={0.85 * clamp01(atraso * 3)} />
      {atraso > 0.3 ? T(X + 180 + (W - 190) * 0.5, y0 + row * 1.12, 30, "+20 MIN", "#fff") : null}
      {g > 0.05 ? <g opacity={clamp01(g)}><rect x={X + 160} y={y0 + row + 2} width={W - 190} height={row - 6} rx={12} fill="none" stroke={aa(1)} strokeWidth={4} strokeDasharray="14 10" />{T(X + 184, y0 + row + 52, 30, "FOLGA", aa(1))}</g> : null}
    </g>
  );
};

/** Interfone na parede, com ondas quando toca. */
const Interfone: React.FC<{ t: number; x: number; y: number; toca: number }> = ({ t, x, y, toca }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-60} y={-100} width={120} height={200} rx={18} fill="#C9CED6" stroke="#fff" strokeWidth={5} />
    <rect x={-36} y={-70} width={72} height={56} rx={8} fill="#2A3140" />
    <circle cx={0} cy={40} r={20} fill={toca > 0.5 ? C.warn : "#4A5468"} />
    {[0, 1, 2].map((i) => {
      const k = ((t * 1.6 + i / 3) % 1) * clamp01(toca);
      return <circle key={i} cx={0} cy={0} r={80 + k * 120} fill="none" stroke="#fff" strokeWidth={5} opacity={(1 - k) * 0.7 * clamp01(toca)} />;
    })}
  </g>
);

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const tA = c.g_duas - 0.5;
  const tB = c.j_ouve - 0.6;
  const tC = c.v_folga - 0.5;
  const tD = c.a_hora - 0.6;
  const tE = c.d_calma - 0.6;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 o interfone", a: 0, b: tA, clima: "pergunta", vin: 0.84, push: 0.012, hits: [c.h_segundo, c.h_interfone], punch: [{ at: c.h_interfone, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={420} chao={FLOOR} w={640} p={pop(t, 0)} />
          <Personagem t={t} x={260} y={FLOOR} s={0.62} v={VIS.A} acentos={ac} humor={t > c.h_interfone - 0.2 ? "espanto" : "neutro"} olhar={t > c.h_segundo ? 0.8 : 0} />
          <Personagem t={t} x={560} y={FLOOR} s={0.64} v={VIS.comprador} seed={2} humor="neutro" fala={t > c.h_primeiro && t < c.h_sala + 0.4} bracoE={-60} />
          <Interfone t={t} x={830} y={1360} toca={prog(t, c.h_segundo - 0.3, 0.3)} />
          {t >= c.h_interfone - 0.3 ? <Pop t={t} at={c.h_interfone - 0.3} x={720} y={1170}><Balao texto="TRIIIM!" w={300} size={50} cauda={-1} /></Pop> : null}
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.h_meia - 0.3} x={540} y={480} texto="10:30" cor="red" size={54} />
          <Etiqueta t={t} at={c.h_primeiro - 0.2} x={540} y={600} texto="CLIENTE 1 AINDA NA SALA" cor="white" size={40} />
          {t > c.h_interfone - 0.1 ? <Carimbo t={t} at={c.h_interfone - 0.05} x={540} y={740} texto="CLIENTE 2 NA PORTA" cor="red" size={58} rot={-5} /> : null}
        </>
      ),
      selo: (t) => <Selo t={t} at={0.1} texto="NA VIDA REAL" />,
    },
    {
      id: "2 a agenda", a: tA, b: tB, clima: "tensao", vin: 0.8, push: 0.01, hits: [c.g_meia, c.g_atrasado], punch: [{ at: c.g_atrasado, s: 1.05 }],
      svg: (t) => <Agenda t={t} b1={pop(t, c.g_duas - 0.1)} b2={pop(t, c.g_meia - 0.1)} atraso={prog(t, c.g_vinte - 0.2, 0.8, ease.out)} folga={0} />,
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.g_duas - 0.2} x={540} y={480} texto="2 VISITAS, MESMO IMÓVEL" cor="white" size={44} />
          <Etiqueta t={t} at={c.g_meia - 0.2} x={540} y={590} texto="INTERVALO: 30 MIN" cor="dark" size={40} />
          <Carimbo t={t} at={c.g_atrasado - 0.05} x={540} y={750} texto="ATRASO 20 MIN" cor="red" size={66} rot={-5} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tA + 0.05} texto="O PROBLEMA" cor="red" />,
    },
    {
      id: "3 juntos na sala", a: tB, b: tC, clima: "tensao", vin: 0.82, push: 0.012, hits: [c.j_outro, c.j_pressa], punch: [{ at: c.j_pressa, s: 1.07 }],
      svg: (t) => {
        const sai = prog(t, c.j_pressa - 0.2, 0.9, ease.in);
        return (
          <>
            <Holofote x={540} chao={FLOOR} w={860} p={0.6} />
            <Personagem t={t} x={540} y={FLOOR} s={0.6} v={VIS.A} acentos={ac} humor={t > c.j_vontade - 0.2 ? "triste" : "neutro"} />
            <Personagem t={t} x={250 - 260 * sai} y={FLOOR} s={0.62} v={VIS.comprador} seed={2} humor={t > c.j_vontade - 0.2 ? "bravo" : "neutro"} fala={t > c.j_ouve - 0.2 && t < c.j_outro + 0.3} flip={sai > 0.05} />
            <Personagem t={t} x={830 + 260 * sai} y={FLOOR} s={0.62} v={VIS.lider} seed={5} flip={sai < 0.05} humor={t > c.j_outro - 0.2 ? "espanto" : "neutro"} olhar={-0.8} />
            {t >= c.j_ouve - 0.3 && t < c.j_pressa - 0.2 ? <Pop t={t} at={c.j_ouve - 0.3} x={360} y={1180}><Balao texto="E O CONDOMÍNIO?" w={480} size={40} /></Pop> : null}
          </>
        );
      },
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.j_ouve - 0.2} x={540} y={480} texto="UM OUVE O OUTRO" cor="white" size={46} />
          <Etiqueta t={t} at={c.j_vontade - 0.2} x={540} y={590} texto="NINGUÉM À VONTADE" cor="red" size={42} />
          <Carimbo t={t} at={c.j_pressa - 0.05} x={540} y={750} texto="SAEM COM PRESSA" cor="red" size={62} rot={-6} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tB + 0.05} texto="NA SALA" cor="red" />,
    },
    {
      id: "4 folga", a: tC, b: tD, clima: "explica", vin: 0.76, push: 0.012, hits: [c.v_folga, c.v_horario], punch: [{ at: c.v_folga, s: 1.05 }],
      svg: (t) => <Agenda t={t} b1={1} b2={1} atraso={0} folga={prog(t, c.v_folga - 0.3, 0.7, ease.inOut)} />,
      html: (t) => (
        <>
          <Etiqueta t={t} at={tC + 0.1} x={540} y={480} texto="NO MESMO IMÓVEL, PRECISA DE…" cor="white" size={40} />
          <Carimbo t={t} at={c.v_folga - 0.05} x={540} y={630} texto="FOLGA" cor="green" size={84} rot={-4} />
          <Etiqueta t={t} at={c.v_horario - 0.2} x={540} y={790} texto="E NÃO SÓ HORÁRIO" cor="dark" size={40} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tC + 0.05} texto="A VIRADA" cor="green" />,
    },
    {
      id: "5 a agenda certa", a: tD, b: tE, clima: "ganho", vin: 0.72, push: 0.008, hits: [c.a_hora, c.a_lugar], punch: [{ at: c.a_marcados, s: 1.04 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={820} cor={aa(1)} p={0.8} />
          <Pop t={t} at={tD + 0.1} x={540} y={1330}><g transform="scale(0.9)"><Checklist t={t} titulo="AGENDA DO IMÓVEL" w={720} itens={[{ k: "1 HORA ENTRE VISITAS", at: c.a_hora - 0.1 }, { k: "UMA AGENDA POR IMÓVEL", at: c.a_imovel - 0.1 }, { k: "HORÁRIOS JÁ MARCADOS", at: c.a_marcados - 0.1 }]} /></g></Pop>
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={tD + 0.1} x={540} y={480} texto="ANTES DE CONFIRMAR" cor="green" size={46} />
          <Carimbo t={t} at={c.a_lugar - 0.05} x={540} y={640} texto="NUM LUGAR SÓ" cor="green" size={64} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tD + 0.05} texto="NA PRÁTICA" cor="green" />,
    },
    {
      id: "6 com calma", a: tE, b: tFim, clima: "ganho", vin: 0.7, push: 0.01, hits: [c.d_calma, c.d_inteiro], punch: [{ at: c.d_inteiro, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={880} cor={aa(1)} p={0.9} />
          <Personagem t={t} x={300} y={FLOOR} s={0.64} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, tE + 0.2, 10, 110)} />
          <Personagem t={t} x={760} y={FLOOR} s={0.66} v={VIS.comprador} seed={2} flip humor="feliz" olhar={Math.sin(t * 1.4) * 0.8} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.d_calma - 0.2} x={540} y={480} texto="VISITA COM CALMA" cor="green" size={46} />
          <Carimbo t={t} at={c.d_inteiro - 0.1} x={540} y={640} texto="O IMÓVEL INTEIRO" cor="green" size={64} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tE + 0.05} texto="O RESULTADO" cor="green" />,
      flash: c.d_inteiro,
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
