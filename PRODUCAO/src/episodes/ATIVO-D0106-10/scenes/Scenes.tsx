import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, Carimbo, type Clima, Etiqueta, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0106-10 — "Então subiu" (grade 06/01/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * O comprador aceita, o dono vira a placa do preço → nada mudou na casa → o comprador vai embora, o dono fica sozinho → a conversa que nunca houve →
 * na captação: "se alguém aceitar amanhã, você vende?" → travou, não está pronto → resposta e data anotadas → o susto antes do comprador. Situação ilustrativa.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

const INK = "#16181D";
export const Fone: React.FC = () => <g><rect x={-20} y={-36} width={40} height={70} rx={8} fill="#22252C" stroke={INK} strokeWidth={5} /><rect x={-13} y={-26} width={26} height={48} rx={3} fill="#8FA7B8" /></g>;
/** Balão de fala; `pontos` = silêncio (três pontos que pulsam). */
export const Balao: React.FC<{ w: number; h: number; t: number; pontos?: boolean; bico?: number; cor?: string; children?: React.ReactNode }> = ({ w, h, t, pontos = false, bico = 1, cor = "#F4F4F2", children }) => (
  <g strokeLinejoin="round"><path d={`M${-w / 2 + 40} ${-h / 2} H${w / 2 - 40} q40 0 40 40 V${h / 2 - 40} q0 40 -40 40 H${bico * 70 + 30} L${bico * 90} ${h / 2 + 62} L${bico * 70 - 40} ${h / 2} H${-w / 2 + 40} q-40 0 -40 -40 V${-h / 2 + 40} q0 -40 40 -40 Z`} fill={cor} stroke={INK} strokeWidth={10} />
    {pontos ? [-1, 0, 1].map((i) => <circle key={i} cx={i * 74} r={24 + 7 * Math.sin(t * 5 - i * 0.9)} fill={INK} />) : null}{children}</g>
);
const Suor: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => <g>{[0, 1, 2].map((i) => { const k = (t * 1.3 + i / 3) % 1; return <path key={i} transform={`translate(${x + (i - 1) * 96} ${y + 90 * k}) scale(${1 - 0.4 * k})`} d="M0 -26 Q22 6 0 20 Q-22 6 0 -26 Z" fill="#8FA7B8" stroke={INK} strokeWidth={5} opacity={1 - k} />; })}</g>;
const Tx: React.FC<{ y: number; s?: number; x?: number; cor?: string; children: React.ReactNode }> = ({ y, s = 60, x = 0, cor = INK, children }) => <text x={x} y={y} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={s} fill={cor} stroke="none">{children}</text>;
/** Placa de preço em cavalete; `k` 0→1 gira do valor antigo para o novo. */
export const Placa: React.FC<{ k: number }> = ({ k }) => { const novo = k > 0.5; const sx = Math.max(0.04, Math.abs(Math.cos(k * Math.PI))); return (
  <g stroke={INK} strokeWidth={10} strokeLinejoin="round"><path d="M-120 100 L-160 210 M120 100 L160 210" strokeWidth={20} strokeLinecap="round" /><g transform={`scale(${sx} 1)`}><rect x={-250} y={-130} width={500} height={240} rx={22} fill={novo ? DS.cor.alerta.fundo : "#E8E2D6"} /><Tx y={-58} s={40} cor={novo ? "#F4F4F2" : INK}>À VENDA</Tx><Tx y={50} s={78} cor={novo ? "#F4F4F2" : INK}>{novo ? "R$ 510 mil" : "R$ 480 mil"}</Tx></g></g>
); };
const Lar: React.FC = () => <g stroke={INK} strokeWidth={10} strokeLinejoin="round"><rect x={-170} y={-40} width={340} height={220} fill="#C9B79C" /><path d="M-215 -30 L0 -190 L215 -30 Z" fill="#6E3A2C" /><rect x={-34} y={60} width={78} height={120} fill="#9A6444" /><rect x={-134} y={24} width={70} height={66} fill="#8FA7B8" /><rect x={74} y={24} width={70} height={66} fill="#8FA7B8" /></g>;
/** Prancheta da captação: resposta e validade. */
const Ficha: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => { const pa = prog(t, a, 0.2), pb = prog(t, b, 0.2); return (
  <g stroke={INK} strokeWidth={9} strokeLinejoin="round"><rect x={-270} y={-200} width={540} height={400} rx={20} fill="#E8E2D6" /><rect x={-70} y={-226} width={140} height={52} rx={12} fill="#59606E" /><Tx y={-116} s={44}>CAPTAÇÃO</Tx>
    <g opacity={pa}><Tx y={-30} s={44}>Vende por R$ 480 mil?</Tx><circle cx={-58} cy={36} r={30} fill={A.hex} /><path d="M-73 36 l11 12 l20 -24" fill="none" stroke={DS.cor.acento.ink} strokeWidth={9} strokeLinecap="round" /><Tx y={54} x={40} s={52}>SIM</Tx></g>
    <g opacity={pb}><rect x={-220} y={96} width={440} height={78} rx={14} fill={A.hex} strokeWidth={7} /><Tx y={151} s={46} cor={DS.cor.acento.ink}>VALE ATÉ 31/03</Tx></g></g>
); };

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_casa - 0.95;
  const t3 = c.p_enganado - 1.0;
  const t4 = c.p_novo - 1.15;
  const t5 = c.v_maldade - 0.75;
  const t6 = c.a_captacao - 0.85;
  const t7 = c.a_alguem - 0.85;
  const t8 = c.a_travar - 0.6;
  const t9 = c.a_anote - 0.3;
  const t10 = c.d_susto - 0.45;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 então subiu", a: 0, b: t2, clima: "evento", vin: 0.8, push: 0.014, hits: [c.h_aceitou, c.h_dono, c.h_subiu], punch: [{ at: c.h_subiu, s: 1.06 }],
      svg: (t) => { const d = t > c.h_liga - 0.1; return (
        <>
          <Pop t={t} at={-0.4} x={540} y={560}><Placa k={prog(t, c.h_subiu - 0.3, 0.32)} /></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor={t > c.h_subiu - 0.1 ? "espanto" : "feliz"} olhar={0.6} braco={d ? gesto(t, c.h_liga - 0.1, 150, 128) : 150} bracoE={d ? -10 : -150} item={d ? <Fone /> : undefined} />
          {d ? <Personagem t={t} x={800} y={FLOOR} s={0.86} v={VIS.lider} flip seed={6} humor="feliz" olhar={0.5} braco={t > c.h_subiu - 0.4 ? gesto(t, c.h_subiu - 0.4, 128, 165) : 128} item={<Fone />} /> : <Personagem t={t} x={800} y={FLOOR} s={0.86} v={VIS.comprador} flip seed={2} humor="feliz" olhar={0.5} braco={150} />}
        </>
      ); },
      html: (t) => (<>{t < c.h_liga - 0.15 ? <Etiqueta t={t} at={c.h_aceitou - 0.1} x={800} y={865} texto="ACEITO!" cor="green" size={56} /> : null}<Carimbo t={t} at={c.h_subiu - 0.05} x={540} y={840} texto="ENTÃO SUBIU" cor="red" size={86} rot={-4} /></>),
      selo: (t) => <Selo t={t} at={0.02} texto="A NOTÍCIA" />,
    },
    {
      id: "2 nada mudou", a: t2, b: t3, clima: "dilema", vin: 0.82, push: 0.014, hits: [c.t_casa, c.t_interessado, c.t_pouco], punch: [{ at: c.t_pouco, s: 1.05 }],
      svg: (t) => { const i = t > c.t_interessado - 0.7; return (
        <>
          <g transform="translate(540 610) scale(0.98)"><Lar /></g>
          <Personagem t={t} x={i ? 300 : 540} y={FLOOR} s={0.86} v={VIS.lider} seed={6} acentos={ac} humor={t > c.t_pouco - 0.6 ? "espanto" : "neutro"} olhar={i ? 0.7 : 0} braco={gesto(t, c.t_pouco - 0.6, 10, 130)} />
          {i ? <Personagem t={t} x={1000 - 210 * prog(t, c.t_interessado - 0.7, 0.45)} y={FLOOR} s={0.84} v={VIS.comprador} flip seed={2} humor="feliz" olhar={0.4} braco={110} /> : null}
        </>
      ); },
      html: (t) => (<>{t < c.t_interessado - 0.75 ? <Etiqueta t={t} at={c.t_casa - 0.5} x={540} y={870} texto="A MESMA CASA" cor="white" size={54} /> : null}<Carimbo t={t} at={c.t_pouco - 0.15} x={540} y={855} texto="PEDI POUCO?" cor="red" size={80} rot={-3} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="O QUE MUDOU?" />,
    },
    {
      id: "3 vai embora", a: t3, b: t4, clima: "conflito", vin: 0.84, push: 0.012, hits: [c.p_enganado, c.p_embora], punch: [{ at: c.p_enganado, s: 1.05 }],
      svg: (t) => { const k = prog(t, c.p_embora - 0.5, 0.9); return (
        <>
          <g transform="translate(300 600) scale(0.94)"><Placa k={1} /></g>
          <g stroke={INK} strokeWidth={12}><rect x={760} y={1010} width={240} height={530} fill="#22252C" /><path d="M760 1010 L700 1050 V1580 L760 1540 Z" fill="#9A6444" /></g>
          <Personagem t={t} x={500 + 380 * k} y={FLOOR} s={0.86 - 0.12 * k} v={VIS.comprador} flip={k < 0.02} seed={2} acentos={ac} humor="bravo" olhar={0.5} braco={k > 0.02 ? 20 : gesto(t, c.p_enganado - 0.4, 10, 95)} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.p_enganado - 0.1} x={600} y={865} texto="ENGANADO" cor="red" size={86} rot={-4} />,
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="O COMPRADOR" cor="red" />,
    },
    {
      id: "4 ninguém para pagar", a: t4, b: t5, clima: "tensao", vin: 0.84, push: 0.014, hits: [c.p_novo, c.p_ninguem], punch: [{ at: c.p_ninguem, s: 1.05 }],
      svg: (t) => (
        <>
          <g transform="translate(540 590)"><Placa k={1} /></g>
          <Holofote x={540} chao={FLOOR} w={760} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.88} v={VIS.lider} seed={6} acentos={ac} humor={t > c.p_ninguem - 0.4 ? "triste" : "feliz"} olhar={t > c.p_ninguem - 0.4 ? 0.8 * Math.sin(t * 3) : 0} braco={gesto(t, c.p_ninguem - 0.4, 10, 80)} bracoE={-gesto(t, c.p_ninguem - 0.4, 10, 80)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.p_ninguem - 0.1} x={540} y={865} texto="E NINGUÉM PARA PAGAR" cor="red" size={66} rot={-3} />,
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="O DONO" cor="red" />,
    },
    {
      id: "5 a conversa que faltou", a: t5, b: t6, clima: "dilema", vin: 0.8, push: 0.012, hits: [c.v_maldade, c.v_conversa], punch: [{ at: c.v_conversa + 0.6, s: 1.05 }],
      svg: (t) => (
        <>
          <g opacity={0.35 + 0.65 * (1 - prog(t, c.v_conversa + 0.4, 0.4))}><Pop t={t} at={t5 - 0.1} x={315} y={610}><Balao w={330} h={200} t={t} pontos bico={-0.4} /></Pop><Pop t={t} at={t5 + 0.05} x={765} y={610}><Balao w={330} h={200} t={t} pontos bico={0.4} /></Pop></g>
          <Personagem t={t} x={290} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.7} />
          <Personagem t={t} x={790} y={FLOOR} s={0.86} v={VIS.lider} flip seed={6} humor="neutro" olhar={0.7} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.v_conversa + 0.45} x={540} y={850} texto="NUNCA CONVERSARAM" cor="red" size={72} rot={-3} />,
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="A VIRADA" cor="green" />,
    },
    {
      id: "6 na captação", a: t6, b: t7, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_captacao, c.a_anuncio], punch: [{ at: c.a_anuncio, s: 1.04 }],
      svg: (t) => (
        <>
          <g transform="translate(540 600) scale(0.98)"><Lar /></g>
          <Personagem t={t} x={300} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.7} braco={gesto(t, c.a_captacao - 0.3, 10, 85)} />
          <Personagem t={t} x={785} y={FLOOR} s={0.86} v={VIS.lider} flip seed={6} humor="feliz" olhar={0.5} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.a_anuncio - 0.15} x={540} y={860} texto="ANTES DO ANÚNCIO" cor="green" size={74} rot={-3} />,
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="NA CAPTAÇÃO" cor="green" />,
    },
    {
      id: "7 a pergunta", a: t7, b: t8, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_alguem, c.a_amanha, c.a_vende], punch: [{ at: c.a_vende, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t7 - 0.05} x={500} y={600}><Balao w={800} h={330} t={t} bico={-1.6}><Tx y={-62} s={62}>Se alguém aceitar</Tx><Tx y={16} s={62}>este valor amanhã,</Tx><g opacity={prog(t, c.a_vende - 0.3, 0.15)}><rect x={-215} y={44} width={430} height={96} rx={20} fill={A.hex} /><Tx y={114} s={70} cor={DS.cor.acento.ink}>você vende?</Tx></g></Balao></Pop>
          <Personagem t={t} x={300} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.7} braco={gesto(t, c.a_alguem - 0.3, 10, 80)} />
          <Personagem t={t} x={785} y={FLOOR} s={0.86} v={VIS.lider} flip seed={6} humor={t > c.a_vende - 0.1 ? "espanto" : "neutro"} olhar={0.5} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="A PERGUNTA" cor="green" />,
    },
    {
      id: "8 travou", a: t8, b: t9, clima: "tensao", vin: 0.8, push: 0.014, hits: [c.a_travar, c.a_travar + 1.3], punch: [{ at: c.a_travar, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t8 - 0.05} x={540} y={600}><Balao w={440} h={230} t={t} pontos bico={0} /></Pop>
          <Holofote x={540} chao={FLOOR} w={760} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.88} v={VIS.lider} seed={6} acentos={ac} humor="espanto" olhar={0.7 * Math.sin(t * 4)} braco={130} />
          <Suor x={540} y={1070} t={t} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.a_travar + 1.0} x={540} y={850} texto="PREÇO NÃO ESTÁ PRONTO" cor="red" size={64} rot={-3} />,
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="SE ELE TRAVAR…" cor="red" />,
    },
    {
      id: "9 anote", a: t9, b: t10, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_anote, c.a_dia], punch: [{ at: c.a_dia, s: 1.04 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t9 - 0.05} x={540} y={630}><Ficha t={t} a={c.a_anote + 0.1} b={c.a_dia - 0.2} /></Pop>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Personagem t={t} x={310} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.4} braco={gesto(t, c.a_anote - 0.2, 10, 140)} />
          <Personagem t={t} x={775} y={FLOOR} s={0.84} v={VIS.lider} flip seed={6} humor="feliz" olhar={0.4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="RESPOSTA E DATA" cor="green" />,
    },
    {
      id: "10 antes do comprador", a: t10, b: tFim, clima: "ganho", vin: 0.7, push: 0.012, hits: [c.d_susto, c.d_comprador], punch: [{ at: c.d_comprador, s: 1.05 }],
      svg: (t) => { const k = prog(t, c.d_comprador - 0.7, 0.6); return (
        <>
          <Pop t={t} at={t10 - 0.1} x={540} y={550}><Placa k={0} /></Pop>
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.9} />
          <Personagem t={t} x={200} y={FLOOR} s={0.8} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} />
          <Personagem t={t} x={500} y={FLOOR} s={0.84} v={VIS.lider} seed={6} humor={t < c.d_comprador - 0.6 ? "espanto" : "feliz"} olhar={0.5} braco={t < c.d_comprador - 0.6 ? 120 : gesto(t, c.d_comprador - 0.6, 120, 85)} />
          {k > 0.01 ? <Personagem t={t} x={1160 - 320 * k} y={FLOOR} s={0.84} v={VIS.comprador} flip seed={2} humor="feliz" olhar={0.4} braco={85} /> : null}
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.d_comprador - 0.15} x={540} y={855} texto="SUSTO PRIMEIRO" cor="green" size={80} rot={-3} />,
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="NA ORDEM CERTA" cor="green" />,
      flash: c.d_comprador,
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
