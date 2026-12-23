import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, Carimbo, type Clima, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0112-10 — "Sete vibrações, uma mensagem" (grade 12/01/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * O celular vibra sete vezes → sete balões picados → emergência? → silenciou → a boa notícia vira barulho → junte tudo →
 * motivo, número e pergunta → uma vibração. Situação, endereço e valor ilustrativos; mensagem genérica, sem marca.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

const INK = "#16181D";
/** Balão de fala; `pontos` = silêncio (três pontos que pulsam). */
export const Balao: React.FC<{ w: number; h: number; t: number; pontos?: boolean; bico?: number; cor?: string; children?: React.ReactNode }> = ({ w, h, t, pontos = false, bico = 1, cor = "#F4F4F2", children }) => (
  <g strokeLinejoin="round"><path d={`M${-w / 2 + 40} ${-h / 2} H${w / 2 - 40} q40 0 40 40 V${h / 2 - 40} q0 40 -40 40 H${bico * 70 + 30} L${bico * 90} ${h / 2 + 62} L${bico * 70 - 40} ${h / 2} H${-w / 2 + 40} q-40 0 -40 -40 V${-h / 2 + 40} q0 -40 40 -40 Z`} fill={cor} stroke={INK} strokeWidth={10} />
    {pontos ? [-1, 0, 1].map((i) => <circle key={i} cx={i * 74} r={24 + 7 * Math.sin(t * 5 - i * 0.9)} fill={INK} />) : null}{children}</g>
);
const Suor: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => <g>{[0, 1, 2].map((i) => { const k = (t * 1.3 + i / 3) % 1; return <path key={i} transform={`translate(${x + (i - 1) * 96} ${y + 90 * k}) scale(${1 - 0.4 * k})`} d="M0 -26 Q22 6 0 20 Q-22 6 0 -26 Z" fill="#8FA7B8" stroke={INK} strokeWidth={5} opacity={1 - k} />; })}</g>;
const Tx: React.FC<{ y: number; s?: number; x?: number; cor?: string; children: React.ReactNode }> = ({ y, s = 60, x = 0, cor = INK, children }) => <text x={x} y={y} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={s} fill={cor} stroke="none">{children}</text>;
const CLI = { ...VIS.comprador, cabeloTipo: "curto" as const, terno: "#6E7480", sombraTerno: "#59606E" };
/** Celular em pé com contador de avisos; treme quando `vib`. */
export const Fone: React.FC<{ t: number; n: number; vib?: boolean; mudo?: boolean }> = ({ t, n, vib = false, mudo = false }) => <g transform={`translate(${vib ? 9 * Math.sin(t * 60) : 0} 0) rotate(${vib ? 3 * Math.sin(t * 47) : 0})`} stroke={INK} strokeWidth={10} strokeLinejoin="round">{vib ? [0, 1].map((i) => <g key={i} fill="none" strokeWidth={14} stroke={DS.cor.alerta.fundo}><path d={`M${-190 - i * 44} -80 q-28 80 0 160`} /><path d={`M${190 + i * 44} -80 q28 80 0 160`} /></g>) : null}
  <rect x={-146} y={-206} width={292} height={412} rx={42} fill="#22252C" /><rect x={-120} y={-172} width={240} height={344} rx={16} fill={mudo ? "#22304A" : "#F4F4F2"} strokeWidth={6} />
  {mudo ? <g fill="none" stroke="#F4F4F2" strokeWidth={16} strokeLinecap="round"><path d="M-56 46 Q-40 26 -40 -14 Q-40 -66 0 -66 Q40 -66 40 -14 Q40 26 56 46 Z" /><path d="M-14 72 H14" /><path d="M-86 92 L86 -96" stroke={DS.cor.alerta.fundo} strokeWidth={20} /></g> : <g><circle r={92} fill={n > 1 ? DS.cor.alerta.fundo : A.hex} strokeWidth={9} /><Tx y={44} s={124} cor={n > 1 ? "#F4F4F2" : DS.cor.acento.ink}>{String(n)}</Tx></g>}</g>;
const MSG = ["Oi.", "Tudo bem?", "Então.", "Sabe aquele apartamento?", "Baixou.", "Bastante.", "Me liga."], MW = [120, 280, 190, 620, 220, 260, 230];

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const MT = [c.t_oi, c.t_tudo, c.t_entao, c.t_sabe, c.t_baixou, c.t_bastante, c.t_liga];
  const t2 = c.t_oi - 0.35;
  const t3 = c.p_terceira - 0.65;
  const t4 = c.p_setima - 0.6;
  const t5 = c.v_noticia - 0.75;
  const t6 = c.a_enviar - 0.85;
  const t7 = c.a_motivo - 0.7;
  const t8 = c.a_palmeiras - 1.75;
  const t9 = c.d_vibracao - 0.5;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 sete vezes", a: 0, b: t2, clima: "tensao", vin: 0.8, push: 0.014, hits: [c.h_celular, c.h_sete, c.h_so], punch: [{ at: c.h_sete, s: 1.06 }],
      svg: (t) => { const n = Math.max(1, Math.min(7, 1 + Math.floor((t / Math.max(0.5, c.h_sete - 0.1)) * 6.01))); return (
        <>
          <Pop t={t} at={-0.4} x={540} y={630}><Fone t={t} n={n} vib={t < c.h_sete + 0.3 || Math.sin(t * 5) > 0.2} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} acentos={ac} humor="espanto" olhar={0.2} braco={gesto(t, 0.2, 10, 110)} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.h_sete - 0.1} x={540} y={866} texto="7 VEZES" cor="red" size={84} rot={-3} />,
      selo: (t) => <Selo t={t} at={0.02} texto="O CELULAR DELE" size={52} />,
    },
    {
      id: "2 picado", a: t2, b: t3, clima: "neutra", vin: 0.8, push: 0.01, hits: MT, punch: [{ at: c.t_baixou, s: 1.03 }],
      svg: (t) => (
        <>
          {MSG.map((m, i) => { const p = prog(t, MT[i] - 0.08, 0.14); return p < 0.01 ? null : <g key={m} transform={`translate(${860 - MW[i] / 2} ${426 + i * 72}) scale(${0.6 + 0.4 * p})`} opacity={p}><rect x={-MW[i] / 2} y={-31} width={MW[i]} height={62} rx={24} fill="#C4C8D0" stroke={INK} strokeWidth={7} /><Tx y={15} s={44}>{m}</Tx></g>; })}
          <Personagem t={t} x={420} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.4} braco={gesto(t, t2, 10, 130 + 6 * Math.sin(t * 16))} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="MENSAGEM PICADA" cor="red" size={52} />,
    },
    {
      id: "3 emergência", a: t3, b: t4, clima: "conflito", vin: 0.82, push: 0.014, hits: [c.p_terceira, c.p_emergencia], punch: [{ at: c.p_emergencia, s: 1.07 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t3 - 0.05} x={540} y={630}><Fone t={t} n={3} vib /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={CLI} seed={2} acentos={ac} humor="espanto" olhar={0.5 * Math.sin(t * 5)} braco={gesto(t, c.p_emergencia - 0.4, 10, 160)} />
          {t > c.p_emergencia - 0.3 ? <Suor x={540} y={1050} t={t} /> : null}
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.p_emergencia - 0.1} x={540} y={866} texto="EMERGÊNCIA?" cor="red" size={80} rot={-3} />,
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="NA TERCEIRA" cor="red" />,
    },
    {
      id: "4 silenciou", a: t4, b: t5, clima: "dilema", vin: 0.82, push: 0.014, hits: [c.p_setima, c.p_silenciou], punch: [{ at: c.p_silenciou, s: 1.06 }],
      svg: (t) => { const m = t > c.p_silenciou - 0.15; return (
        <>
          <Pop t={t} at={t4 - 0.05} x={540} y={630}><Fone t={t} n={7} vib={!m} mudo={m} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} acentos={ac} humor={m ? "neutro" : "bravo"} olhar={0.2} braco={gesto(t, c.p_silenciou - 0.35, 10, 150)} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.p_silenciou} x={540} y={828} texto="SILENCIADO" cor="red" size={80} rot={-3} />,
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="NA SÉTIMA" cor="red" />,
    },
    {
      id: "5 barulho", a: t5, b: t6, clima: "conflito", vin: 0.8, push: 0.014, hits: [c.v_noticia, c.v_barulho], punch: [{ at: c.v_barulho, s: 1.06 }],
      svg: (t) => { const k = prog(t, c.v_barulho - 0.45, 0.4); return (
        <>
          <Pop t={t} at={t5 - 0.05} x={540} y={600}><g><rect x={-250} y={-110} width={500} height={220} rx={34} fill={A.hex} stroke={INK} strokeWidth={11} /><Tx y={-10} s={74} cor={DS.cor.acento.ink}>BAIXOU</Tx><Tx y={72} s={74} cor={DS.cor.acento.ink}>O PREÇO</Tx>
            {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M-330 ${-130 + i * 54} ${Array.from({ length: 11 }).map((_, j) => `L${-300 + j * 60} ${-130 + i * 54 + (j % 2 ? 44 : -44) * Math.sin(t * 14 + i + j)}`).join(" ")}`} fill="none" stroke={i % 2 ? INK : "#8C939F"} strokeWidth={13} strokeLinejoin="round" opacity={k} strokeDasharray="1800" strokeDashoffset={1800 * (1 - k)} />)}</g></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor={k > 0.5 ? "triste" : "feliz"} olhar={0.3} braco={gesto(t, c.v_noticia - 0.2, 10, 120)} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.v_barulho - 0.1} x={540} y={822} texto="SÓ BARULHO" cor="red" size={80} rot={-3} />,
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="A BOA NOTÍCIA" />,
    },
    {
      id: "6 junte", a: t6, b: t7, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_junte], punch: [{ at: c.a_junte + 0.3, s: 1.05 }],
      svg: (t) => { const j = prog(t, c.a_junte - 0.1, 0.5); return (
        <>
          {j < 0.98 ? MSG.map((m, i) => <g key={m} transform={`translate(${540 + (i % 2 ? 190 : -190) * (1 - j)} ${(440 + i * 58) * (1 - j) + 600 * j})`} opacity={1 - prog(t, c.a_junte + 0.25, 0.15)}><rect x={-120} y={-27} width={240} height={54} rx={22} fill="#C4C8D0" stroke={INK} strokeWidth={7} /><path d="M-76 0 H76" stroke="#8C939F" strokeWidth={14} strokeLinecap="round" /></g>) : null}
          {t > c.a_junte + 0.25 ? <Pop t={t} at={c.a_junte + 0.25} x={540} y={600}><Balao w={620} h={300} t={t} bico={0.5}>{[0, 1, 2].map((i) => <path key={i} d={`M-230 ${-74 + i * 74} H${[230, 150, 90][i]}`} stroke={i === 2 ? A.hex : INK} strokeWidth={26} strokeLinecap="round" />)}</Balao></Pop> : null}
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, c.a_junte - 0.3, 10, 150)} />
        </>
      ); },
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="JUNTE TUDO" cor="green" />,
    },
    {
      id: "7 três partes", a: t7, b: t8, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_motivo, c.a_numero, c.a_pergunta], punch: [{ at: c.a_pergunta, s: 1.05 }],
      svg: (t) => (
        <>
          {([["1", "O MOTIVO", c.a_motivo], ["2", "O NÚMERO", c.a_numero], ["3", "UMA PERGUNTA", c.a_pergunta]] as [string, string, number][]).map(([n, k, at], i) => { const p = prog(t, at - 0.15, 0.18); return p < 0.01 ? null : <g key={n} transform={`translate(540 ${470 + i * 146}) scale(${0.7 + 0.3 * p})`} opacity={p}><rect x={-350} y={-60} width={700} height={120} rx={26} fill={i === 2 ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={10} /><circle cx={-280} r={42} fill={INK} stroke="none" /><Tx x={-280} y={20} s={58} cor="#F4F4F2">{n}</Tx><Tx x={46} y={24} s={66} cor={i === 2 ? DS.cor.acento.ink : INK}>{k}</Tx></g>; })}
          <Personagem t={t} x={540} y={FLOOR} s={0.9} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, c.a_motivo, 10, 140)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="EM UMA SÓ" cor="green" />,
    },
    {
      id: "8 o modelo", a: t8, b: t9, clima: "neutra", vin: 0.78, push: 0.012, hits: [c.a_palmeiras, c.a_sabado], punch: [{ at: c.a_sabado, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t8 - 0.05} x={540} y={600}><Balao w={800} h={350} t={t} bico={0.6}><Tx y={-84} s={52}>O apartamento da rua</Tx><Tx y={-18} s={52}>das Palmeiras</Tx><Tx y={48} s={52}>baixou R$ 20 mil.</Tx>{t > c.a_sabado - 0.75 ? <g><rect x={-350} y={78} width={700} height={76} rx={22} fill={A.hex} /><Tx y={134} s={52} cor={DS.cor.acento.ink}>Quer rever no sábado?</Tx></g> : null}</Balao></Pop>
          <Personagem t={t} x={600} y={FLOOR} s={0.9} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.2} braco={gesto(t, c.a_sabado - 0.4, 10, 130)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="ASSIM" cor="green" />,
    },
    {
      id: "9 uma vibração", a: t9, b: tFim, clima: "ganho", vin: 0.7, push: 0.012, hits: [c.d_vibracao, c.d_responder], punch: [{ at: c.d_responder, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t9 - 0.05} x={540} y={620}><Fone t={t} n={1} vib={t < c.d_vibracao + 0.35} /></Pop>
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.9} />
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={CLI} seed={2} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, c.d_responder - 0.4, 10, 150)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.d_responder - 0.35} x={540} y={866} texto="VAMOS NO SÁBADO" cor="green" size={72} rot={-3} />,
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="UMA VIBRAÇÃO" cor="green" />,
      flash: c.d_responder,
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
