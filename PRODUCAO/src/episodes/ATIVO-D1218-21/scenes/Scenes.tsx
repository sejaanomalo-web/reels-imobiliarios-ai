import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { F } from "../../../theme";
import {
  Balanca, Balao, CamCartoon, Carimbo, type Clima, Contador, Etiqueta, Flash, Holofote,
  Pasta, Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto, pop,
} from "../../../estilos/cartoon";
import { ease, prog } from "../../../lib/anim";

/**
 * ATIVO-D1218-21 — "O condomínio chutado" (grade 18/12/2026 · 21h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * QUANTO É O CONDOMÍNIO? → o corretor dá de ombros: UNS 600 → na proposta, o boleto: 900; o cliente refaz a conta e vai
 * embora (DESISTIU) → não foram os 300: ele não sabe mais em que número confiar → a balança: o chute errado pesa mais que
 * o NÃO SEI → NÃO SEI. TE RESPONDO ATÉ AS 18H: o relógio gira; peça o último boleto → a mensagem sai às 17h50 com o
 * boleto (RESPONDIDO): prazo cumprido. Valores e personagens ilustrativos.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

/** Boleto de condomínio (ilustrativo). Centro em (0,0). */
const Boleto: React.FC<{ acende?: number }> = ({ acende = 0 }) => (
  <g>
    <rect x={-250} y={-150} width={520} height={330} rx={22} fill="#000" opacity={0.35} transform="translate(12 16)" />
    <rect x={-260} y={-165} width={520} height={330} rx={22} fill="#F4F1EA" />
    <rect x={-260} y={-165} width={520} height={70} rx={22} fill="#2C3E66" />
    <rect x={-260} y={-120} width={520} height={25} fill="#2C3E66" />
    <text x={0} y={-118} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={34} fill="#fff">BOLETO · CONDOMÍNIO</text>
    {[0, 1].map((i) => <rect key={i} x={-220} y={-60 + i * 34} width={i ? 240 : 320} height={14} rx={7} fill="#C9CED6" />)}
    {Array.from({ length: 34 }).map((_, i) => <rect key={`b${i}`} x={-220 + i * 13} y={110} width={i % 3 ? 5 : 9} height={36} fill="#111" />)}
    <rect x={-262} y={-167} width={524} height={334} rx={24} fill="none" stroke={A.hex} strokeWidth={8} opacity={acende} />
  </g>
);

/** Relógio de parede: ponteiros giram de 13h até 18h. Centro em (0,0). */
const Relogio: React.FC<{ k: number; r?: number; acende?: number }> = ({ k, r = 120, acende = 0 }) => {
  const h = 13 + 5 * k; // 13h → 18h
  const aH = ((h % 12) / 12) * 360, aM = ((h * 60) % 60) / 60 * 360 + k * 5 * 360;
  return (
    <g>
      <circle r={r + 14} fill="#000" opacity={0.35} transform="translate(8 12)" />
      <circle r={r + 14} fill={acende > 0.5 ? A.hex : "#E9E2D6"} />
      <circle r={r} fill="#F4F1EA" />
      {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-4} y={-r + 8} width={8} height={i % 3 ? 14 : 24} rx={3} fill="#2C3E66" transform={`rotate(${i * 30})`} />)}
      <rect x={-7} y={-r * 0.5} width={14} height={r * 0.55} rx={7} fill="#111" transform={`rotate(${aH})`} />
      <rect x={-4} y={-r * 0.8} width={8} height={r * 0.85} rx={4} fill="#111" transform={`rotate(${aM})`} />
      <circle r={12} fill="#111" />
    </g>
  );
};

/** Mensagem no celular (HTML): hora + texto + anexo do boleto. */
const Mensagem: React.FC<{ t: number; at: number; x: number; y: number }> = ({ t, at, x, y }) => {
  const s = pop(t, at);
  if (s <= 0.001) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${0.5 + 0.5 * s})`, opacity: Math.min(1, s * 3), width: 640, background: "#F4F1EA", borderRadius: 34, border: `6px solid ${A.hex}`, padding: "26px 34px", fontFamily: F.sans, color: "#111", boxShadow: `0 18px 40px rgba(0,0,0,0.55), 0 0 50px ${aa(0.3)}` }}>
      <div style={{ fontWeight: 800, fontSize: 42, lineHeight: 1.1 }}>Condomínio: 900. Segue o último boleto.</div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 16 }}>
        <div style={{ background: "#2C3E66", color: "#fff", borderRadius: 14, padding: "10px 18px", fontWeight: 800, fontSize: 30 }}>BOLETO.PDF</div>
        <div style={{ fontWeight: 800, fontSize: 34, color: "#2C3E66" }}>17:50 ✓✓</div>
      </div>
    </div>
  );
};

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const tA = c.b_boleto - 0.55;
  const tB = c.t_trezentos - 0.5;
  const tC = c.v_chute - 0.45;
  const tD = c.a_sei - 1.6;
  const tE = c.d_prazo - 0.4;
  const tFim = c.cta_quer - 0.05;
  const sai = (t: number) => prog(t, c.b_desistiu + 0.2, 0.9, ease.inOut);
  const gira = (t: number) => prog(t, c.a_seis - 0.2, 1.6, ease.inOut);
  return [
    {
      id: "1 quanto é?", a: 0, b: tA, clima: "pergunta", vin: 0.84, push: 0.012, hits: [c.h_condominio, c.h_seiscentos], punch: [{ at: c.h_seiscentos, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={800} p={pop(t, 0)} />
          <Personagem t={t} x={290} y={FLOOR} s={0.74} v={VIS.A} acentos={ac} humor="neutro" fala={t > c.h_seiscentos - 0.3 && t < c.h_seiscentos + 0.8} braco={gesto(t, c.h_seiscentos - 0.2, 10, 70)} bracoE={t > c.h_seiscentos - 0.2 ? -70 : -8} />
          <Personagem t={t} x={800} y={FLOOR} s={0.74} v={VIS.comprador} seed={1} flip humor="neutro" fala={t < c.h_condominio + 1.0} />
          {t < c.h_seiscentos - 0.2 ? <Pop t={t} at={c.h_condominio - 0.1} x={780} y={760}><g transform="scale(1.3)"><Balao texto="?" w={130} cauda={-1} /></g></Pop> : null}
          {t >= c.h_seiscentos - 0.2 ? <Pop t={t} at={c.h_seiscentos - 0.15} x={450} y={760}><g transform="scale(1.0)"><Balao texto="UNS 600" w={360} size={62} /></g></Pop> : null}
        </>
      ),
      html: (t) => <Etiqueta t={t} at={c.h_condominio - 0.25} x={540} y={480} texto="QUANTO É O CONDOMÍNIO?" cor="white" size={44} />,
      selo: (t) => <Selo t={t} at={0.1} texto="NA VISITA" />,
    },
    {
      id: "2 o boleto", a: tA, b: tB, clima: "tensao", vin: 0.8, push: 0.01, hits: [c.b_novecentos, c.b_desistiu], punch: [{ at: c.b_novecentos, s: 1.06 }, { at: c.b_desistiu, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={820} p={0.8} />
          <Pop t={t} at={c.b_boleto - 0.2} x={540} y={720}><Boleto /></Pop>
          <Personagem t={t} x={860 + 520 * sai(t)} y={FLOOR} s={0.62} v={VIS.comprador} seed={1} flip={sai(t) < 0.05} humor={t > c.b_refez - 0.2 ? "bravo" : "neutro"} braco={gesto(t, c.b_refez - 0.2, 10, 120)} />
          <Personagem t={t} x={220} y={FLOOR} s={0.62} v={VIS.A} acentos={ac} humor={t > c.b_desistiu - 0.2 ? "triste" : "neutro"} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={tA + 0.1} x={540} y={480} texto="NA PROPOSTA" cor="white" size={44} />
          {t < c.b_desistiu - 0.1 ? <Contador t={t} at={c.b_novecentos - 0.6} de={600} ate={900} dur={0.6} x={540} y={735} size={150} cor="red" /> : null}
          {t >= c.b_refez - 0.15 && t < c.b_desistiu - 0.1 ? <Etiqueta t={t} at={c.b_refez - 0.15} x={540} y={880} texto="+ 300 POR MÊS" cor="red" size={40} /> : null}
          <Carimbo t={t} at={c.b_desistiu - 0.1} x={540} y={720} texto="DESISTIU" cor="red" size={86} rot={-6} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tA + 0.05} texto="O BOLETO" cor="red" />,
    },
    {
      id: "3 confiança", a: tB, b: tC, clima: "tensao", vin: 0.76, push: 0.012, hits: [c.t_trezentos, c.t_confiar], punch: [{ at: c.t_confiar, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={700} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.8} v={VIS.comprador} seed={1} humor="espanto" olhar={Math.sin(t * 3) * 0.6} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.t_trezentos - 0.35} x={540} y={480} texto="NÃO FORAM OS 300" cor="white" size={44} />
          {t < c.t_confiar - 0.15 ? (
            <>
              <Etiqueta t={t} at={c.t_trezentos + 1.0} x={300} y={640} texto="600?" cor="dark" size={46} />
              <Etiqueta t={t} at={c.t_trezentos + 1.3} x={780} y={620} texto="900?" cor="dark" size={46} />
              <Etiqueta t={t} at={c.t_trezentos + 1.6} x={330} y={800} texto="O PREÇO?" cor="dark" size={40} />
              <Etiqueta t={t} at={c.t_trezentos + 1.9} x={760} y={790} texto="A ENTRADA?" cor="dark" size={40} />
            </>
          ) : null}
          <Carimbo t={t} at={c.t_confiar - 0.15} x={540} y={700} texto="EM QUE NÚMERO CONFIAR?" cor="red" size={48} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tB + 0.05} texto="A CONFIANÇA" cor="red" />,
    },
    {
      id: "4 a virada", a: tC, b: tD, clima: "explica", vin: 0.74, push: 0.012, hits: [c.v_chute, c.v_sei], punch: [{ at: c.v_sei, s: 1.06 }],
      svg: (t) => {
        const incl = -prog(t, c.v_chute, 0.8, ease.out);
        return (
          <>
            <Holofote x={540} chao={FLOOR} w={760} p={0.7} />
            <Pop t={t} at={tC + 0.1} x={540} y={1520}><Balanca incl={incl} s={0.78} /></Pop>
          </>
        );
      },
      html: (t) => {
        const ly = Math.sin((-prog(t, c.v_chute, 0.8, ease.out) * 14 * Math.PI) / 180) * 180 * 0.78;
        return (
          <>
            <Etiqueta t={t} at={c.v_chute - 0.1} x={400} y={1440 - ly} texto="CHUTE ERRADO" cor="red" size={34} />
            <Etiqueta t={t} at={c.v_sei - 0.6} x={680} y={1440 + ly} texto="NÃO SEI" cor="white" size={34} />
            <Etiqueta t={t} at={c.v_chute - 0.25} x={540} y={480} texto="UM CHUTE ERRADO" cor="red" size={46} />
            <Carimbo t={t} at={c.v_sei - 0.1} x={540} y={700} texto="CUSTA MAIS QUE UM NÃO SEI" cor="green" size={42} rot={-4} />
          </>
        );
      },
      selo: (t) => <Selo t={t} at={tC + 0.05} texto="A VIRADA" cor="green" />,
    },
    {
      id: "5 te respondo", a: tD, b: tE, clima: "ganho", vin: 0.7, push: 0.008, hits: [c.a_sei, c.a_seis, c.a_boleto], punch: [{ at: c.a_seis, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={800} cor={aa(1)} p={0.8} />
          <Personagem t={t} x={260} y={FLOOR} s={0.66} v={VIS.A} acentos={ac} humor="feliz" fala={t > c.a_sei - 0.3 && t < c.a_boleto + 1.2} braco={gesto(t, c.a_boleto - 0.2, 10, 120)} />
          <Personagem t={t} x={840} y={FLOOR} s={0.64} v={VIS.comprador} seed={1} flip humor={t > c.a_respondo ? "feliz" : "neutro"} />
          {t < c.a_seis - 0.35 ? <Pop t={t} at={c.a_sei - 0.15} x={450} y={760}><g transform="scale(1.0)"><Balao texto="NÃO SEI." w={360} size={62} /></g></Pop> : null}
          {t >= c.a_seis - 0.35 ? <Pop t={t} at={c.a_seis - 0.35} x={540} y={700}><Relogio k={gira(t)} acende={gira(t)} /></Pop> : null}
          <Pop t={t} at={c.a_boleto - 0.15} x={545} y={1330}><Pasta s={1.0} label="BOLETO" /></Pop>
        </>
      ),
      html: (t) => (
        t < c.a_boleto - 0.3
          ? <Etiqueta t={t} at={c.a_respondo - 0.2} x={540} y={480} texto="TE RESPONDO ATÉ AS 18H" cor="green" size={44} />
          : <Etiqueta t={t} at={c.a_boleto - 0.3} x={540} y={480} texto="PEÇA AO PROPRIETÁRIO" cor="white" size={44} />
      ),
      selo: (t) => <Selo t={t} at={tD + 0.05} texto="NA PRÁTICA" cor="green" />,
    },
    {
      id: "6 respondido", a: tE, b: tFim, clima: "ganho", vin: 0.7, push: 0.01, hits: [c.d_prazo, c.d_rapida], punch: [{ at: c.d_prazo, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={820} cor={aa(1)} p={0.8} />
          <Personagem t={t} x={260} y={FLOOR} s={0.66} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, c.d_prazo - 0.2, 10, 130)} />
          <Personagem t={t} x={840} y={FLOOR} s={0.64} v={VIS.comprador} seed={1} flip humor="feliz" braco={gesto(t, c.d_rapida - 0.2, 10, 120)} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={tE + 0.05} x={540} y={480} texto="PRAZO CUMPRIDO" cor="green" size={46} />
          <Mensagem t={t} at={tE + 0.15} x={540} y={660} />
          <Carimbo t={t} at={c.d_rapida - 0.15} x={540} y={830} texto="RESPONDIDO" cor="green" size={56} rot={-5} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tE + 0.05} texto="O RESULTADO" cor="green" />,
      flash: c.d_prazo - 0.05,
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
