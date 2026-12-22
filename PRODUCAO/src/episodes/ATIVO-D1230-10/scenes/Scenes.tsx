import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { C, F } from "../../../theme";
import {
  CamCartoon, Carimbo, Checklist, type Clima, Etiqueta, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto, pop,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D1230-10 — "A planta do outro final" (grade 30/12/2026 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * O cliente aponta para o lado errado da sala → as duas plantas, final 1 enviada e final 4 visitada → a planta espelha na tela
 * e o sol troca de lado → o sofá cai em cima da janela → A CASA QUE ELE IMAGINOU → checklist ANTES DE MANDAR → visita sem
 * susto. Situação e plantas ilustrativas.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

const INK = "#16181D";
const PAPEL = "#E9E2D6";
/** Planta de um cômodo num papel: porta embaixo, janela na parede da esquerda; `esp` 0..1 espelha. Sofá fica fora do espelho. */
const PlantaC: React.FC<{ x: number; y: number; s?: number; esp?: number; sofa?: "ok" | "ruim"; final: string; cor?: string }> = ({ x, y, s = 1, esp = 0, sofa, final, cor = INK }) => {
  const k = 1 - 2 * esp;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-200} y={-170} width={400} height={340} rx={10} fill="#000" opacity={0.35} transform="translate(10 12)" />
      <rect x={-200} y={-170} width={400} height={340} rx={10} fill={PAPEL} stroke={INK} strokeWidth={6} />
      <g transform={`scale(${Math.abs(k) < 0.04 ? 0.04 : k} 1)`} fill="none" stroke={cor} strokeWidth={9}>
        <path d="M-150 -120 H150 V80 H60 M-20 80 H-150 V40 M-150 -80 V-120" />
        <path d="M-150 40 V-80" stroke="#5A8FB8" strokeWidth={16} />
        <path d="M-20 80 V10 A70 70 0 0 1 60 80" strokeWidth={4} />
      </g>
      {sofa ? (
        <g transform="translate(118 -20) rotate(90)" stroke={INK} strokeWidth={5} fill={sofa === "ruim" ? C.warn : "#7A8494"}>
          <rect x={-66} y={-24} width={132} height={52} rx={10} /><line x1={0} y1={-24} x2={0} y2={28} />
        </g>
      ) : null}
      <text x={0} y={142} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={44} fill={INK}>{final}</text>
    </g>
  );
};
/** Sol em branco quente (sem amarelo). */
const Sol: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y}) rotate(${t * 12})`} stroke="#F4F4F2" strokeWidth={9} strokeLinecap="round">
    <circle r={34} fill="#F4F4F2" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 8 }, (_, i) => <line key={i} x1={50} y1={0} x2={70} y2={0} transform={`rotate(${i * 45})`} />)}
  </g>
);

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const tA = c.t_vespera - 0.4;
  const tB = c.p_espelhada - 0.9;
  const tB2 = c.p_sofa - 0.4;
  const tC = c.v_planta - 1.0;
  const tD = c.a_confira - 0.8;
  const tE = c.d_certa - 0.35;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 lado errado", a: 0, b: tA, clima: "conflito", vin: 0.82, push: 0.012, hits: [c.h_sala, c.h_errado], punch: [{ at: c.h_errado, s: 1.07 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={960} p={pop(t, 0)} />
          <PlantaC x={540} y={690} s={1.2} esp={0} final="A PLANTA" />
          <Personagem t={t} x={360} y={FLOOR} s={0.76} v={VIS.comprador} seed={2} acentos={ac} humor={t > c.h_errado - 0.2 ? "bravo" : "neutro"} olhar={-0.6} bracoE={gesto(t, c.h_sala - 0.3, -8, 85)} />
          <Personagem t={t} x={760} y={FLOOR} s={0.76} v={VIS.A} flip humor={t > c.h_errado ? "espanto" : "neutro"} olhar={-0.5} />
        </>
      ),
      html: (t) => (
        <>
          <Carimbo t={t} at={c.h_errado - 0.1} x={540} y={700} texto="LADO ERRADO" cor="red" size={64} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.1} texto="A VISITA" />,
    },
    {
      id: "2 as duas plantas", a: tA, b: tB, clima: "explica", vin: 0.82, push: 0.012, hits: [c.t_planta, c.t_um, c.t_quatro], punch: [{ at: c.t_quatro, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={960} p={0.85} />
          <Pop t={t} at={tA + 0.15} x={300} y={730}><PlantaC x={0} y={0} s={1.05} final="FINAL 1" /></Pop>
          <Pop t={t} at={c.t_apartamento - 0.15} x={780} y={730}><PlantaC x={0} y={0} s={1.05} esp={1} final="FINAL 4" /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.76} v={VIS.A} acentos={ac} humor={t > c.t_quatro - 0.1 ? "espanto" : "neutro"} braco={gesto(t, c.t_planta - 0.3, 10, 120)} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.t_um - 0.15} x={300} y={490} texto="A ENVIADA" cor="white" size={42} />
          <Etiqueta t={t} at={c.t_quatro - 0.15} x={780} y={490} texto="A VISITADA" cor="red" size={42} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tA + 0.05} texto="NA VÉSPERA" />,
    },
    {
      id: "3 espelhada", a: tB, b: tB2, clima: "tensao", vin: 0.82, push: 0.014, hits: [c.p_espelhada, c.p_janela, c.p_manha], punch: [{ at: c.p_espelhada, s: 1.06 }],
      svg: (t) => {
        const e = Math.min(1, Math.max(0, (t - c.p_espelhada + 0.1) / 0.5));
        const tarde = t > c.p_tarde - 0.2;
        return (
          <>
            <Holofote x={540} chao={FLOOR} w={960} p={0.85} />
            <PlantaC x={540} y={690} s={1.25} esp={e} final="FINAL 4" />
            {t > c.p_janela ? <Sol x={tarde ? 885 : 195} y={600} t={t} /> : null}
            <Personagem t={t} x={360} y={FLOOR} s={0.76} v={VIS.comprador} seed={2} acentos={ac} humor="espanto" olhar={0.4} />
            <Personagem t={t} x={740} y={FLOOR} s={0.76} v={VIS.A} flip humor="triste" olhar={-0.4} />
          </>
        );
      },
      html: (t) => <Etiqueta t={t} at={c.p_tarde - 0.15} x={540} y={1470} texto="SOL DA TARDE, NÃO DA MANHÃ" cor="red" size={42} />,
      selo: (t) => <Selo t={t} at={tB + 0.05} texto="ESPELHADA" cor="red" />,
    },
    {
      id: "4 o sofa", a: tB2, b: tC, clima: "conflito", vin: 0.82, push: 0.014, hits: [c.p_sofa, c.p_parede], punch: [{ at: c.p_parede, s: 1.07 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <PlantaC x={540} y={690} s={1.25} esp={1} sofa={t > c.p_parede - 1.1 ? "ruim" : "ok"} final="FINAL 4" />
          <Personagem t={t} x={540} y={FLOOR} s={0.76} v={VIS.comprador} seed={2} acentos={ac} humor={t > c.p_parede - 1.1 ? "triste" : "neutro"} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.p_parede - 0.1} x={540} y={1470} texto="O SOFÁ NÃO CABE" cor="red" size={56} rot={-3} />,
      selo: (t) => <Selo t={t} at={tB2 + 0.05} texto="O EFEITO" cor="red" />,
    },
    {
      id: "5 a virada", a: tC, b: tD, clima: "dilema", vin: 0.8, push: 0.012, hits: [c.v_planta, c.v_casa, c.v_imaginou], punch: [{ at: c.v_imaginou, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={760} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.76} v={VIS.comprador} seed={2} acentos={ac} humor={t > c.v_casa - 0.2 ? "feliz" : "neutro"} olhar={0.3} />
          {t < c.v_casa - 0.15 ? <Pop t={t} at={tC + 0.05} x={540} y={720}><PlantaC x={0} y={0} s={1.05} esp={1} final="FINAL 4" /></Pop> : null}
          <Pop t={t} at={c.v_casa - 0.15} x={540} y={850}>
            <g fill="#F4F4F2" stroke={INK} strokeWidth={6}>
              <rect x={-250} y={-250} width={500} height={260} rx={90} />
              <g strokeWidth={5} transform="translate(0 -6) scale(1.12)"><path d="M-60 -20 V-120 L0 -190 L60 -120 V-20 Z" fill={A.hex} /><rect x={-18} y={-80} width={36} height={60} fill="#22252C" /><rect x={-170} y={-70} width={80} height={36} rx={8} fill="#7A8494" /></g>
            </g>
          </Pop>
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.v_planta - 0.15} x={540} y={490} texto="NÃO É A PLANTA" cor="white" size={42} />
          <Carimbo t={t} at={c.v_imaginou - 0.1} x={540} y={1470} texto="É A CASA IMAGINADA" cor="green" size={54} rot={-3} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tC + 0.05} texto="A VIRADA" cor="green" />,
    },
    {
      id: "6 o metodo", a: tD, b: tE, clima: "explicacao", vin: 0.78, push: 0.01, hits: [c.a_unidade, c.a_planta, c.a_janela], punch: [{ at: c.a_janela, s: 1.04 }],
      svg: (t) => (
        <>
          <Pop t={t} at={tD + 0.1} x={540} y={740}><PlantaC x={0} y={0} s={0.95} esp={1} final="FINAL 4" /></Pop>
          <g transform="translate(540 1345) scale(0.7)">
            <Pop t={t} at={tD + 0.2} x={0} y={0}>
              <Checklist t={t} w={860} titulo="ANTES DE MANDAR" itens={[
                { k: "NÚMERO DA UNIDADE", at: c.a_unidade - 0.05 },
                { k: "PLANTA DAQUELE FINAL", at: c.a_planta - 0.05 },
                { k: "PARA ONDE DÁ A JANELA", at: c.a_janela - 0.05 },
              ]} />
            </Pop>
          </g>
        </>
      ),
      html: (t) => <Etiqueta t={t} at={c.a_confira - 0.15} x={540} y={500} texto="CONFIRA PRIMEIRO" cor="white" size={42} />,
      selo: (t) => <Selo t={t} at={tD + 0.05} texto="O MÉTODO" cor="green" />,
    },
    {
      id: "7 sem susto", a: tE, b: tFim, clima: "ganho", vin: 0.7, push: 0.01, hits: [c.d_susto], punch: [{ at: c.d_susto, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.9} />
          <Personagem t={t} x={340} y={FLOOR} s={0.76} v={VIS.comprador} seed={2} humor="feliz" olhar={0.5} />
          <Personagem t={t} x={740} y={FLOOR} s={0.76} v={VIS.A} flip acentos={ac} humor="feliz" olhar={-0.5} braco={gesto(t, c.d_certa - 0.3, 10, 90)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.d_susto - 0.1} x={540} y={650} texto="VISITA SEM SUSTO" cor="green" size={58} rot={-3} />,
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
