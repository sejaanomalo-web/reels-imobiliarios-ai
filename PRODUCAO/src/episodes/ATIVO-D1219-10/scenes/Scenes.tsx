import React from "react";
import type { Timeline } from "../../types";
import { aa } from "../../NOV26/kit";
import {
  Balao, CamCartoon, Carimbo, type Clima, Etiqueta, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto, pop,
} from "../../../estilos/cartoon";
import { ease, prog } from "../../../lib/anim";

/**
 * ATIVO-D1219-10 — "A luz cortada" (grade 19/12/2026 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * 19H, a porta abre, CLIC… CLIC… e tudo apaga → imóvel vazio há meses: a lâmpada com X, LUZ DESLIGADA → a visita no
 * facho da lanterna do celular: SALA? BANHEIRO? e o cliente vai embora → a virada: imóvel vazio não avisa → na véspera:
 * LUZ ✓ ÁGUA ✓; chegar antes, testar o interruptor (a luz acende) e abrir a janela → o cliente se imagina ali.
 * Situação de rotina; personagens ilustrativos.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

/** Escuridão com facho opcional (lanterna). k = 0..1 de escuro; facho em (fx, fy). */
const Escuro: React.FC<{ k: number; fx?: number; fy?: number; r?: number }> = ({ k, fx, fy, r = 170 }) => (
  k > 0.001 ? (
    <div style={{
      position: "absolute", inset: 0, opacity: k, pointerEvents: "none",
      background: fx === undefined ? "rgba(2,3,5,0.9)" : `radial-gradient(circle at ${fx}px ${fy}px, rgba(0,0,0,0) 0px, rgba(0,0,0,0) ${r}px, rgba(2,3,5,0.92) ${r * 1.9}px)`,
    }} />
  ) : null
);

/** Porta do imóvel (abre 0..1). */
const Porta: React.FC<{ x: number; abre: number }> = ({ x, abre }) => (
  <g>
    <rect x={x - 130} y={FLOOR - 520} width={260} height={520} fill="#2A2F3A" />
    <rect x={x - 120} y={FLOOR - 510} width={240} height={510} fill="#0B0D12" />
    <g transform={`translate(${x - 120} 0) scale(${1 - 0.8 * abre} 1)`}>
      <rect x={0} y={FLOOR - 510} width={240} height={510} fill="#8A5A3C" stroke="#5E3B26" strokeWidth={8} />
      <circle cx={205} cy={FLOOR - 250} r={13} fill="#E9E2D6" />
    </g>
  </g>
);

/** Interruptor na parede; liga = 0/1. */
const Interruptor: React.FC<{ liga: number }> = ({ liga }) => (
  <g>
    <rect x={-46} y={-70} width={92} height={140} rx={14} fill="#F4F1EA" stroke="#C9CED6" strokeWidth={5} />
    <rect x={-16} y={-36} width={32} height={72} rx={8} fill="#D5D9E0" />
    <rect x={-14} y={liga > 0.5 ? -34 : 0} width={28} height={34} rx={7} fill={liga > 0.5 ? aa(1) : "#7A808C"} />
  </g>
);

/** Lâmpada pendente; acesa 0..1; apagada com X. */
const Lampada: React.FC<{ acesa: number; x?: boolean }> = ({ acesa, x = false }) => (
  <g>
    <line x1={0} y1={-200} x2={0} y2={-60} stroke="#9AA0AA" strokeWidth={6} />
    <rect x={-22} y={-66} width={44} height={30} rx={6} fill="#5A606C" />
    {acesa > 0 ? <circle r={170} fill="#FFFFFF" opacity={0.18 * acesa} /> : null}
    <circle r={48} fill={acesa > 0.5 ? "#FFFFFF" : "#3A3F4A"} stroke="#C9CED6" strokeWidth={5} />
    {x ? <path d="M-60 -60 L60 60 M60 -60 L-60 60" stroke="#E5484D" strokeWidth={16} strokeLinecap="round" /> : null}
  </g>
);

/** Janela com duas folhas; abre 0..1. */
const Janela: React.FC<{ abre: number }> = ({ abre }) => (
  <g>
    <rect x={-150} y={-120} width={300} height={240} fill={abre > 0.1 ? "#BFD9F2" : "#1A1F2A"} stroke="#E9E2D6" strokeWidth={12} />
    <rect x={-144} y={-114} width={144 * (1 - 0.8 * abre)} height={228} fill="#2C3E66" opacity={0.9} />
    <rect x={144 - 144 * (1 - 0.8 * abre)} y={-114} width={144 * (1 - 0.8 * abre)} height={228} fill="#2C3E66" opacity={0.9} />
  </g>
);

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const tA = c.z_vazio - 0.5;
  const tB = c.l_lanterna - 0.5;
  const tC = c.v_vazio - 0.45;
  const tD = c.a_vespera - 0.5;
  const tE = c.d_enxerga - 0.4;
  const tFim = c.cta_quer - 0.05;
  const apaga = (t: number) => prog(t, c.h_nada - 0.1, 0.12);
  const fx = (t: number) => 540 + 300 * Math.sin((t - tB) * 1.7);
  const sai = (t: number) => prog(t, c.l_embora - 0.1, 0.9, ease.inOut);
  const acende = (t: number) => prog(t, c.a_testar + 0.1, 0.15);
  return [
    {
      id: "1 o interruptor", a: 0, b: tA, clima: "pergunta", vin: 0.84, push: 0.012, hits: [c.h_interruptor, c.h_nada], punch: [{ at: c.h_nada, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={820} p={pop(t, 0) * (1 - apaga(t))} />
          <Porta x={760} abre={prog(t, c.h_porta - 0.2, 0.5, ease.out)} />
          <Pop t={t} at={c.h_interruptor - 0.3} x={520} y={1180}><Interruptor liga={0} /></Pop>
          <Personagem t={t} x={300} y={FLOOR} s={0.7} v={VIS.A} acentos={ac} humor={t > c.h_nada ? "espanto" : "feliz"} braco={gesto(t, c.h_interruptor - 0.2, 10, 80)} />
          <Personagem t={t} x={880} y={FLOOR} s={0.66} v={VIS.comprador} seed={2} flip humor={t > c.h_nada ? "espanto" : "neutro"} />
          {t >= c.h_interruptor - 0.15 && t < c.h_nada - 0.05 ? <Pop t={t} at={c.h_interruptor - 0.15} x={500} y={760}><Balao texto="CLIC… CLIC…" w={470} size={54} /></Pop> : null}
        </>
      ),
      html: (t) => (
        <>
          <Escuro k={apaga(t)} />
          <Etiqueta t={t} at={0.15} x={540} y={480} texto="VISITA ÀS 19H" cor="white" size={44} />
          {t > c.h_nada - 0.1 ? <Carimbo t={t} at={c.h_nada - 0.05} x={540} y={690} texto="NADA." cor="red" size={86} rot={-6} /> : null}
        </>
      ),
      selo: (t) => <Selo t={t} at={0.1} texto="NA VISITA" />,
    },
    {
      id: "2 vazio", a: tA, b: tB, clima: "tensao", vin: 0.82, push: 0.01, hits: [c.z_luz, c.z_desligada], punch: [{ at: c.z_desligada, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={600} p={0.35} />
          <Pop t={t} at={tA + 0.1} x={540} y={1420}><g transform="scale(1.6)"><Lampada acesa={0} x={t > c.z_desligada - 0.1} /></g></Pop>
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={tA + 0.1} x={540} y={480} texto="VAZIO HÁ MESES" cor="white" size={44} />
          <Carimbo t={t} at={c.z_desligada - 0.1} x={540} y={690} texto="LUZ DESLIGADA" cor="red" size={68} rot={-5} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tA + 0.05} texto="O MOTIVO" cor="red" />,
    },
    {
      id: "3 lanterna", a: tB, b: tC, clima: "tensao", vin: 0.85, push: 0.008, hits: [c.l_lanterna, c.l_embora], punch: [{ at: c.l_embora, s: 1.05 }],
      svg: (t) => (
        <>
          <Personagem t={t} x={320} y={FLOOR} s={0.66} v={VIS.A} acentos={ac} humor="triste" braco={50} />
          <Personagem t={t} x={760 + 480 * sai(t)} y={FLOOR} s={0.64} v={VIS.comprador} seed={2} flip={sai(t) < 0.05} humor={t > c.l_banheiro ? "bravo" : "neutro"} />
        </>
      ),
      html: (t) => (
        <>
          <Escuro k={1} fx={fx(t)} fy={1180} r={210} />
          <Etiqueta t={t} at={c.l_lanterna - 0.2} x={540} y={480} texto="LANTERNA DO CELULAR" cor="white" size={44} />
          {t < c.l_embora - 0.2 ? (
            <>
              <Etiqueta t={t} at={c.l_sala - 0.15} x={320} y={640} texto="SALA?" cor="dark" size={46} />
              <Etiqueta t={t} at={c.l_banheiro - 0.15} x={760} y={640} texto="BANHEIRO?" cor="dark" size={46} />
            </>
          ) : null}
          <Carimbo t={t} at={c.l_embora - 0.1} x={540} y={690} texto="FOI EMBORA" cor="red" size={72} rot={-6} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tB + 0.05} texto="NO ESCURO" cor="red" />,
    },
    {
      id: "4 a virada", a: tC, b: tD, clima: "explica", vin: 0.76, push: 0.012, hits: [c.v_avisa, c.v_escuro], punch: [{ at: c.v_escuro, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={760} p={0.6} />
          <Pop t={t} at={tC + 0.1} x={540} y={1420}><g transform="scale(1.6)"><Lampada acesa={0} /></g></Pop>
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={tC + 0.1} x={540} y={480} texto="IMÓVEL VAZIO" cor="white" size={46} />
          <Carimbo t={t} at={c.v_avisa - 0.1} x={540} y={690} texto="NÃO AVISA" cor="red" size={80} rot={-5} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tC + 0.05} texto="A VIRADA" cor="green" />,
    },
    {
      id: "5 na véspera", a: tD, b: tE, clima: "ganho", vin: 0.72, push: 0.008, hits: [c.a_luz, c.a_agua, c.a_testar], punch: [{ at: c.a_testar, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={820} cor={aa(1)} p={0.8} />
          {t >= c.a_antes - 0.3 ? (
            <>
              <Pop t={t} at={c.a_janelas - 0.25} x={800} y={1330}><Janela abre={prog(t, c.a_janelas, 0.6, ease.out)} /></Pop>
              <Pop t={t} at={c.a_antes - 0.2} x={540} y={1330}><Interruptor liga={acende(t)} /></Pop>
              <Pop t={t} at={c.a_antes - 0.2} x={540} y={760}><Lampada acesa={acende(t)} /></Pop>
            </>
          ) : null}
          <Personagem t={t} x={260} y={FLOOR} s={0.66} v={VIS.A} acentos={ac} humor="feliz" fala={t < c.a_antes} braco={t < c.a_antes ? 150 : gesto(t, c.a_testar - 0.2, 10, 80)} />
        </>
      ),
      html: (t) => (
        t < c.a_antes - 0.3 ? (
          <>
            <Etiqueta t={t} at={tD + 0.1} x={540} y={480} texto="NA VÉSPERA, PERGUNTE" cor="green" size={44} />
            <Etiqueta t={t} at={c.a_luz - 0.15} x={400} y={690} texto="LUZ ✓" cor="green" size={58} />
            <Etiqueta t={t} at={c.a_agua - 0.15} x={700} y={690} texto="ÁGUA ✓" cor="green" size={58} />
          </>
        ) : (
          <Etiqueta t={t} at={c.a_antes - 0.3} x={540} y={480} texto="CHEGUE ANTES" cor="green" size={48} />
        )
      ),
      selo: (t) => <Selo t={t} at={tD + 0.05} texto="NA PRÁTICA" cor="green" />,
      flash: c.a_testar + 0.05,
    },
    {
      id: "6 enxerga", a: tE, b: tFim, clima: "ganho", vin: 0.7, push: 0.01, hits: [c.d_enxerga, c.d_imaginar], punch: [{ at: c.d_imaginar, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={860} cor={aa(1)} p={0.9} />
          <Pop t={t} at={tE + 0.05} x={300} y={760}><g transform="scale(0.8)"><Lampada acesa={1} /></g></Pop>
          <Personagem t={t} x={260} y={FLOOR} s={0.64} v={VIS.A} acentos={ac} humor="feliz" />
          <Personagem t={t} x={820} y={FLOOR} s={0.66} v={VIS.comprador} seed={2} flip humor="feliz" braco={gesto(t, c.d_imaginar - 0.2, 10, 130)} />
          {t >= c.d_imaginar - 0.2 ? <Pop t={t} at={c.d_imaginar - 0.2} x={690} y={760}><Balao texto="ME VEJO AQUI!" w={520} size={54} cauda={-1} /></Pop> : null}
        </>
      ),
      html: (t) => <Etiqueta t={t} at={tE + 0.05} x={540} y={480} texto="O CLIENTE ENXERGA" cor="green" size={46} />,
      selo: (t) => <Selo t={t} at={tE + 0.05} texto="O RESULTADO" cor="green" />,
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
