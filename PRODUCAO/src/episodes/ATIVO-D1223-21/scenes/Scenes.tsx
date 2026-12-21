import React from "react";
import type { Timeline } from "../../types";
import { aa } from "../../NOV26/kit";
import {
  CamCartoon, Carimbo, Checklist, type Clima, Etiqueta, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, type Visual, acentosDe, gesto, pop,
} from "../../../estilos/cartoon";
import { prog } from "../../../lib/anim";

/**
 * ATIVO-D1223-21 — "Quem vem na visita?" (grade 23/12/2026 · 21h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Na portaria: o corretor, o cliente e a mãe dele (80 anos) → placa 3º ANDAR · SEM ELEVADOR → a subida devagar, parando
 * em cada lance, e ninguém mais pensa na sala → o anúncio sai da lista antes de a porta abrir → DAVA PARA SABER ANTES →
 * a pergunta ao confirmar a visita (checklist) → UMA PERGUNTA NA VÉSPERA. Personagens ilustrativos; a senhora é retratada
 * com respeito (sem caricatura, sem humor às custas dela).
 */
const FLOOR = 1540;
const MAE: Visual = { terno: "#8C6A4F", sombraTerno: "#735640", pele: "#E0AD88", cabelo: "#C9CED6", calca: "#3A3F4A", camisa: "#8C6A4F", cabeloTipo: "coque" };

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

/* a escada: 3 lances em zigue-zague comprimido (de baixo à esquerda para cima à direita) */
const DEG = 9;
const E0 = { x: 110, y: FLOOR };
const E1 = { x: 790, y: 1300 };
const degrau = (i: number) => ({ x: E0.x + ((E1.x - E0.x) / DEG) * i, y: E0.y - ((E0.y - E1.y) / DEG) * i });
const Escada: React.FC = () => {
  const pts: string[] = [`M${E0.x - 60} ${E0.y}`];
  for (let i = 0; i < DEG; i++) {
    const a = degrau(i), b = degrau(i + 1);
    pts.push(`L${a.x} ${a.y}`, `L${a.x} ${b.y}`, `L${b.x} ${b.y}`);
  }
  pts.push(`L${E1.x + 220} ${E1.y}`, `L${E1.x + 220} ${FLOOR}`, "Z");
  return (
    <g>
      <path d={pts.join(" ")} fill="#3A3F4A" stroke="#16181D" strokeWidth={6} strokeLinejoin="round" />
      <line x1={E0.x - 20} y1={E0.y - 130} x2={E1.x + 10} y2={E1.y - 130} stroke="#E9E2D6" strokeWidth={8} strokeLinecap="round" />
      {[0, 3, 6, 9].map((i) => { const p = degrau(i); return <line key={i} x1={p.x} y1={p.y} x2={p.x} y2={p.y - 130} stroke="#E9E2D6" strokeWidth={6} />; })}
    </g>
  );
};

/** Porta fechada (com a placa do andar). */
const Porta: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = "#6E4A2C" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-110} y={-330} width={220} height={330} rx={8} fill={cor} stroke="#16181D" strokeWidth={7} />
    <rect x={-84} y={-300} width={168} height={120} rx={6} fill="none" stroke="#16181D" strokeWidth={5} opacity={0.5} />
    <rect x={-84} y={-160} width={168} height={130} rx={6} fill="none" stroke="#16181D" strokeWidth={5} opacity={0.5} />
    <circle cx={70} cy={-160} r={11} fill="#E9E2D6" stroke="#16181D" strokeWidth={4} />
  </g>
);

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const tA = c.s_sobe - 0.5;
  const tB = c.m_morar - 0.5;
  const tC = c.v_saber - 0.5;
  const tD = c.a_confirmar - 0.45;
  const tE = c.d_pergunta - 0.5;
  const tFim = c.cta_quer - 0.05;
  /* a subida: anda em cada lance e para (3 lances, 3 degraus cada) */
  const subida = (t: number) => {
    const T0 = tA + 0.3, T1 = c.s_cima - 0.1;
    const k = Math.max(0, Math.min(1, (t - T0) / (T1 - T0)));
    const lance = Math.min(2, Math.floor(k * 3));
    const dentro = k * 3 - lance;
    const anda = Math.min(1, dentro / 0.6); // 60% do tempo andando, 40% parada
    return Math.min(DEG, (lance + (k >= 1 ? 1 : anda)) * 3);
  };
  return [
    {
      id: "1 a visita", a: 0, b: tA, clima: "pergunta", vin: 0.84, push: 0.012, hits: [c.h_mae, c.h_terceiro, c.h_sem], punch: [{ at: c.h_sem, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={960} p={pop(t, 0)} />
          <Personagem t={t} x={190} y={FLOOR} s={0.56} v={VIS.A} acentos={ac} humor={t > c.h_sem - 0.2 ? "espanto" : "feliz"} olhar={0.6} braco={gesto(t, c.h_visita - 0.3, 10, 120)} />
          <Personagem t={t} x={560} y={FLOOR} s={0.56} v={VIS.comprador} seed={2} flip humor="feliz" olhar={-0.3} />
          <g opacity={prog(t, c.h_mae - 0.35, 0.3)} transform={`translate(${(1 - prog(t, c.h_mae - 0.35, 0.4)) * 120} 0)`}><Personagem t={t} x={820} y={FLOOR} s={0.5} v={MAE} seed={5} flip humor="feliz" olhar={-0.4} /></g>
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.h_visita - 0.2} x={540} y={490} texto="A VISITA" cor="white" size={46} />
          <Etiqueta t={t} at={c.h_oitenta - 0.15} x={540} y={620} texto="A MÃE · 80 ANOS" cor="dark" size={42} />
          <Etiqueta t={t} at={c.h_terceiro - 0.15} x={400} y={780} texto="3º ANDAR" cor="white" size={44} />
          <Carimbo t={t} at={c.h_sem - 0.05} x={700} y={790} texto="SEM ELEVADOR" cor="red" size={50} rot={-5} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.1} texto="NA VIDA REAL" />,
    },
    {
      id: "2 a escada", a: tA, b: tB, clima: "tensao", vin: 0.82, push: 0.01, hits: [c.s_lance, c.s_ninguem], punch: [{ at: c.s_ninguem, s: 1.05 }],
      svg: (t) => {
        const d = subida(t);
        const p = degrau(d);
        const pc = degrau(Math.max(0, d - 2.2));
        const parada = d > 0 && d < DEG && Math.abs(d - Math.round(d / 3) * 3) < 0.05;
        return (
          <>
            <Holofote x={480} chao={FLOOR} w={900} p={0.75} />
            <Escada />
            <Porta x={E1.x + 120} y={E1.y} s={0.62} />
            <Personagem t={t} x={E1.x + 40} y={E1.y} s={0.42} v={VIS.A} acentos={ac} flip humor={t > c.s_ninguem - 0.2 ? "triste" : "neutro"} olhar={-0.5} />
            <Personagem t={t} x={pc.x} y={pc.y} s={0.42} v={VIS.comprador} seed={2} humor={t > c.s_cima ? "triste" : "neutro"} olhar={0.4} />
            <Personagem t={t} x={p.x + 30} y={p.y} s={0.4} v={MAE} seed={5} humor={parada ? "triste" : "neutro"} olhar={0.3} />
          </>
        );
      },
      html: (t) => (
        <>
          <Etiqueta t={t} at={tA + 0.1} x={540} y={490} texto="DEVAGAR" cor="white" size={46} />
          <Etiqueta t={t} at={c.s_lance - 0.15} x={540} y={620} texto="PARANDO EM CADA LANCE" cor="dark" size={40} />
          <Carimbo t={t} at={c.s_ninguem - 0.05} x={540} y={790} texto="E A SALA?" sub="NINGUÉM MAIS PENSA NELA" cor="red" size={54} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tA + 0.05} texto="A SUBIDA" cor="red" />,
    },
    {
      id: "3 saiu da lista", a: tB, b: tC, clima: "tensao", vin: 0.84, push: 0.012, hits: [c.m_saiu, c.m_porta], punch: [{ at: c.m_saiu, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={700} p={0.7} />
          <Porta x={540} y={FLOOR} s={1} />
          <Personagem t={t} x={200} y={FLOOR} s={0.5} v={VIS.comprador} seed={2} humor="triste" olhar={0.5} />
          <Personagem t={t} x={860} y={FLOOR} s={0.46} v={MAE} seed={5} flip humor="neutro" olhar={-0.4} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.m_morar - 0.2} x={540} y={490} texto="SE ELA VAI MORAR JUNTO" cor="white" size={42} />
          <Carimbo t={t} at={c.m_saiu - 0.05} x={540} y={660} texto="SAIU DA LISTA" cor="red" size={62} rot={-5} />
          <Etiqueta t={t} at={c.m_porta - 0.15} x={540} y={820} texto="ANTES DE A PORTA ABRIR" cor="dark" size={40} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tB + 0.05} texto="O RESULTADO" cor="red" />,
    },
    {
      id: "4 dava para saber", a: tC, b: tD, clima: "explica", vin: 0.78, push: 0.012, hits: [c.v_antes], punch: [{ at: c.v_antes, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={760} cor={aa(1)} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.62} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, c.v_saber - 0.3, 10, 160)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.v_antes - 0.05} x={540} y={620} texto="DAVA PARA SABER" sub="ANTES" cor="green" size={64} rot={-4} />,
      selo: (t) => <Selo t={t} at={tC + 0.05} texto="A VIRADA" cor="green" />,
    },
    {
      id: "5 a pergunta", a: tD, b: tE, clima: "explicacao", vin: 0.78, push: 0.01, hits: [c.a_quem, c.a_escada, c.a_elevador, c.a_caminho], punch: [{ at: c.a_quem, s: 1.04 }],
      svg: (t) => (
        <g transform="translate(540 1330) scale(0.72)">
          <Pop t={t} at={tD + 0.2} x={0} y={0}>
            <Checklist t={t} w={900} titulo="AO CONFIRMAR A VISITA" itens={[
              { k: "QUEM VEM COM VOCÊ?", at: c.a_quem - 0.05 },
              { k: "DIFICULDADE COM ESCADA?", at: c.a_escada - 0.05 },
              { k: "DEGRAUS E ELEVADOR", at: c.a_elevador - 0.05 },
              { k: "CAMINHO ATÉ A PORTARIA", at: c.a_caminho - 0.05 },
            ]} />
          </Pop>
        </g>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={tD + 0.1} x={540} y={490} texto="NA MENSAGEM DE CONFIRMAÇÃO" cor="white" size={40} />
          <Carimbo t={t} at={c.a_quem - 0.6} x={540} y={680} texto="PERGUNTE" cor="green" size={70} rot={-3} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tD + 0.05} texto="A PERGUNTA" cor="green" />,
    },
    {
      id: "6 na véspera", a: tE, b: tFim, clima: "ganho", vin: 0.7, push: 0.01, hits: [c.d_vespera, c.d_evita], punch: [{ at: c.d_certo, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.9} />
          <Personagem t={t} x={220} y={FLOOR} s={0.56} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, c.d_pergunta - 0.2, 10, 120)} />
          <Personagem t={t} x={600} y={FLOOR} s={0.56} v={VIS.comprador} seed={2} flip humor="feliz" olhar={-0.4} />
          <Personagem t={t} x={850} y={FLOOR} s={0.5} v={MAE} seed={5} flip humor="feliz" olhar={-0.4} />
        </>
      ),
      html: (t) => (
        <>
          <Carimbo t={t} at={c.d_pergunta - 0.05} x={540} y={560} texto="UMA PERGUNTA" sub="NA VÉSPERA" cor="green" size={64} rot={-3} />
          <Etiqueta t={t} at={c.d_evita - 0.1} x={540} y={800} texto="EVITA A VISITA PERDIDA" cor="white" size={42} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tE + 0.05} texto="O RESULTADO" cor="green" />,
      flash: c.d_certo,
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
