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
 * ATIVO-D0104-21 — "O anúncio da semana inteira" (grade 04/01/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Segunda a sexta num anúncio só → troca a foto, muda o título, volta para a primeira → LEI DE PARKINSON: a tarefa incha até encher a semana →
 * encolha a caixa: 40 minutos (10 + 20 + 10) → alarme, NO AR → amanhã melhora. Ensaio satírico de 1955; tempos são sugestão prática.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

const INK = "#16181D";
/** Folha de dia da semana. */
const Dia: React.FC<{ d: string; on: number; s?: number }> = ({ d, on, s = 1 }) => (
  <g transform={`scale(${s})`}><rect x={-80} y={-100} width={160} height={200} rx={16} fill={on > 0.5 ? "#F4F4F2" : "#59606E"} stroke={INK} strokeWidth={9} /><path d="M-80 -84 a16 16 0 0 1 16 -16 h128 a16 16 0 0 1 16 16 v36 h-160 Z" fill={on > 0.5 ? DS.cor.alerta.fundo : "#3A3F4A"} stroke={INK} strokeWidth={9} /><text y={46} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={66} fill={on > 0.5 ? INK : "#A9AFB9"}>{d}</text></g>
);
/** O anúncio na tela: `foto` 0 = casa, 1 = sala; `tit` 0/1 muda o título; `ar` = publicado. */
export const Tela: React.FC<{ foto: number; tit: number; ar?: number }> = ({ foto, tit, ar = 0 }) => (
  <g stroke={INK} strokeWidth={9} strokeLinejoin="round">
    <rect x={-270} y={-215} width={540} height={400} rx={24} fill="#16181D" /><path d="M-60 185 h120 l24 50 h-168 Z" fill="#59606E" /><rect x={-244} y={-190} width={488} height={350} rx={8} fill={ar > 0.5 ? "#F4F4F2" : "#C9CDD4"} />
    {foto < 0.5 ? <g><rect x={-220} y={-168} width={440} height={200} fill="#5F7384" /><path d="M-90 32 V-50 L0 -126 L90 -50 V32 Z" fill="#9C9384" /><path d="M-112 -36 L0 -132 L112 -36" fill="none" stroke="#6E3A2C" strokeWidth={22} /><rect x={-24} y={-22} width={48} height={54} fill="#2C3E66" /></g> : <g><rect x={-220} y={-168} width={440} height={200} fill="#9C9384" /><rect x={-220} y={-14} width={440} height={46} fill="#75492F" /><rect x={-60} y={-140} width={150} height={84} fill="#8FA7B8" /><path d="M-170 14 v-60 h210 v60 Z" fill="#2C3E66" /></g>}
    <text x={-216} y={86} fontFamily={F.sans} fontWeight={800} fontSize={42} fill={INK} stroke="none">{tit < 0.5 ? "Casa com quintal" : "Quintal com casa"}</text><g strokeWidth={11} strokeLinecap="round" stroke="#8A93A3"><line x1={-212} x2={90} y1={122} y2={122} /></g>
  </g>
);
/** A caixa do tempo e a tarefa que incha dentro dela. */
export const Caixa: React.FC<{ w: number; k: number; t: number }> = ({ w, k, t }) => { const h = w * 0.62; const r = 0.3 + 0.7 * k; return (
  <g strokeLinejoin="round"><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill="rgba(17,19,24,0.75)" stroke="#F4F4F2" strokeWidth={11} strokeDasharray="34 20" />
    <g transform={`scale(${1 + 0.015 * Math.sin(t * 5)})`}><rect x={(-w / 2 + 22) * r} y={(-h / 2 + 22) * r} width={(w - 44) * r} height={(h - 44) * r} rx={62 * r} fill="#D7883A" stroke={INK} strokeWidth={10} /><path d={`M${(-w / 2 + 70) * r} ${-h * 0.18 * r} q${10 * r} ${-h * 0.16 * r} ${70 * r} ${-h * 0.18 * r}`} fill="none" stroke="#E9C6A8" strokeWidth={14 * r} strokeLinecap="round" /><text y={24 * Math.min(1, r + 0.1) * Math.min(1, w / 500)} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={Math.max(34, 84 * r * Math.min(1, w / 640))} fill="#fff" stroke={INK} strokeWidth={10} paintOrder="stroke">ANÚNCIO</text></g>
  </g>
); };
/** Relógio de 40 minutos em três fatias (10, 20, 10); `f` acende cada uma; `toca` = alarme. */
export const Relogio: React.FC<{ f: [number, number, number]; toca?: number; t: number; s?: number }> = ({ f, toca = 0, t, s = 1 }) => {
  const R = 170; const p = (m: number) => { const a = (m / 60) * 2 * Math.PI - Math.PI / 2; return [R * Math.cos(a), R * Math.sin(a)]; };
  const fat = (a: number, b: number) => { const [x1, y1] = p(a), [x2, y2] = p(b); return `M0 0 L${x1} ${y1} A${R} ${R} 0 0 1 ${x2} ${y2} Z`; };
  const v = toca > 0.5 ? 6 * Math.sin(t * 55) : 0;
  return (
    <g transform={`rotate(${v}) scale(${s})`} stroke={INK} strokeWidth={10} strokeLinejoin="round"><path d="M-130 150 L-168 214 M130 150 L168 214" stroke="#8A93A3" strokeWidth={30} strokeLinecap="round" /><circle cx={-120} cy={-168} r={56} fill="#8A93A3" /><circle cx={120} cy={-168} r={56} fill="#8A93A3" />
      <circle r={204} fill="#59606E" /><circle r={176} fill="#F4F4F2" />{[[0, 10], [10, 30], [30, 40]].map(([a, b], i) => f[i] > 0.02 ? <path key={i} d={fat(a, a + (b - a) * Math.max(0.03, f[i]))} fill={i === 1 ? "#2C3E66" : A.hex} strokeWidth={6} /> : null)}
      {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * 2 * Math.PI; return <line key={i} x1={148 * Math.cos(a)} y1={148 * Math.sin(a)} x2={166 * Math.cos(a)} y2={166 * Math.sin(a)} strokeWidth={9} />; })}<circle r={15} fill={INK} /></g>
  );
};
const Mesa: React.FC = () => <g stroke={INK} strokeWidth={10} strokeLinejoin="round"><path d="M250 1545 V1430 M830 1545 V1430" strokeWidth={26} /><rect x={200} y={1392} width={680} height={44} rx={8} fill="#9A6444" /><path d="M430 1392 L450 1290 H630 L650 1392 Z" fill="#8A93A3" /></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_terca - 0.45;
  const t3 = c.t_quinta - 0.4;
  const t4 = c.p_parkinson - 1.45;
  const t5 = c.v_precisava - 0.95;
  const t6 = c.a_menos - 0.75;
  const t7 = c.a_fotos - 0.75;
  const t8 = c.a_alarme - 0.75;
  const t9 = c.a_amanha - 1.35;
  const t10 = c.d_acaba - 1.75;
  const tFim = c.cta_quer - 0.05;
  const D = ["SEG", "TER", "QUA", "QUI", "SEX"];
  return [
    {
      id: "1 segunda a sexta", a: 0, b: t2, clima: "evento", vin: 0.8, push: 0.014, hits: [c.h_segunda, c.h_sexta], punch: [{ at: c.h_sexta, s: 1.06 }],
      svg: (t) => (
        <>
          {D.map((d, i) => { const at = i === 0 ? -0.2 : c.h_sexta - 0.5 + i * 0.12; return <g key={d} transform={`translate(${172 + i * 184} ${620}) rotate(${-3 + i * 1.5})`}><Dia d={d} on={t > at ? 1 : 0} s={t > at ? 1 + 0.12 * Math.exp(-(t - at) * 6) : 0.94} /></g>; })}
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR - 40} s={0.84} v={VIS.A} seed={3} acentos={ac} humor={t > c.h_sexta - 0.2 ? "triste" : "feliz"} />
          <Mesa />
        </>
      ),
      html: (t) => (<><Etiqueta t={t} at={c.h_segunda - 0.1} x={200} y={800} texto="COMEÇOU" cor="white" size={42} /><Etiqueta t={t} at={c.h_sexta - 0.05} x={870} y={800} texto="PRONTO" cor="red" size={48} /></>),
      selo: (t) => <Selo t={t} at={0.02} texto="1 ANÚNCIO" />,
    },
    {
      id: "2 terça e quarta", a: t2, b: t3, clima: "conflito", vin: 0.82, push: 0.012, hits: [c.t_terca, c.t_quarta], punch: [{ at: c.t_quarta, s: 1.04 }],
      svg: (t) => (
        <>
          <g transform="translate(540 630) scale(0.98)"><Tela foto={t > c.t_terca + 0.55 ? 1 : 0} tit={t > c.t_quarta + 0.5 ? 1 : 0} /></g>
          <g transform="translate(170 560) rotate(-6)"><Dia d={t > c.t_quarta - 0.15 ? "QUA" : "TER"} on={1} s={0.9} /></g>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR - 40} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.3 * Math.sin(t * 3)} braco={gesto(t, t2 + 0.2, 10, 60)} />
          <Mesa />
        </>
      ),
      html: (t) => (t < c.t_quarta - 0.15 ? <Etiqueta t={t} at={c.t_terca + 0.55} x={540} y={905} texto="TROCOU A FOTO" cor="white" size={50} /> : <Etiqueta t={t} at={c.t_quarta + 0.45} x={540} y={905} texto="MUDOU O TÍTULO" cor="white" size={50} />),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="MEXENDO" cor="red" />,
    },
    {
      id: "3 voltou para a primeira", a: t3, b: t4, clima: "tensao", vin: 0.82, push: 0.016, hits: [c.t_quinta, c.t_voltou], punch: [{ at: c.t_voltou, s: 1.06 }],
      svg: (t) => (
        <>
          <g transform="translate(540 630) scale(0.98)"><Tela foto={t > c.t_voltou ? 0 : 1} tit={1} /></g><g transform="translate(170 560) rotate(5)"><Dia d="QUI" on={1} s={0.9} /></g>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR - 40} s={0.84} v={VIS.A} seed={3} acentos={ac} humor={t > c.t_voltou ? "espanto" : "triste"} braco={gesto(t, c.t_voltou - 0.2, 10, 120)} bracoE={-gesto(t, c.t_voltou - 0.2, 10, 120)} />
          <Mesa />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.t_voltou + 0.15} x={540} y={840} texto="A PRIMEIRA FOTO" cor="red" size={78} rot={-4} />,
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="E VOLTOU" cor="red" />,
    },
    {
      id: "4 lei de Parkinson", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.012, hits: [c.p_parkinson, c.p_cresce, c.p_tempo], punch: [{ at: c.p_tempo, s: 1.05 }],
      svg: (t) => (
        <>
          <g transform={`translate(540 ${655 + 40 * prog(t, c.p_cresce - 0.5, 0.3)})`}><Caixa w={640} k={prog(t, c.p_cresce - 0.25, c.p_tempo - c.p_cresce)} t={t} /></g>
          <Holofote x={540} chao={FLOOR} w={760} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor={t > c.p_cresce ? "espanto" : "neutro"} />
        </>
      ),
      html: (t) => (<>{t < c.p_cresce - 0.4 ? <Carimbo t={t} at={c.p_parkinson - 0.3} x={540} y={655} texto="LEI DE PARKINSON" cor="white" size={84} rot={-3} /> : <Etiqueta t={t} at={c.p_cresce - 0.35} x={540} y={478} texto="1 SEMANA" cor="white" size={50} />}</>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="ISSO TEM NOME" />,
    },
    {
      id: "5 só tinha uma semana", a: t5, b: t6, clima: "tensao", vin: 0.82, push: 0.014, hits: [c.v_precisava, c.v_tinha], punch: [{ at: c.v_tinha, s: 1.05 }],
      svg: (t) => (
        <>
          {D.map((d, i) => <g key={d} transform={`translate(${172 + i * 184} 560)`}><Dia d={d} on={1} s={0.9} /></g>)}
          <Holofote x={540} chao={FLOOR} w={760} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.88} v={VIS.A} seed={3} acentos={ac} humor={t > c.v_tinha - 0.2 ? "espanto" : "neutro"} braco={gesto(t, c.v_tinha - 0.3, 10, 80)} bracoE={-gesto(t, c.v_tinha - 0.3, 10, 80)} />
        </>
      ),
      html: (t) => (<><Etiqueta t={t} at={c.v_precisava - 0.1} x={540} y={730} texto="NÃO PRECISAVA" cor="white" size={58} /><Carimbo t={t} at={c.v_tinha - 0.1} x={540} y={860} texto="SÓ TINHA" cor="red" size={92} rot={-4} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="A VIRADA" cor="green" />,
    },
    {
      id: "6 dê menos tempo", a: t6, b: t7, clima: "explicacao", vin: 0.78, push: 0.012, hits: [c.a_menos, c.a_quarenta], punch: [{ at: c.a_quarenta, s: 1.05 }],
      svg: (t) => { const q = t > c.a_quarenta - 0.35; return (
        <>
          {q ? <Pop t={t} at={c.a_quarenta - 0.35} x={540} y={650}><Relogio f={[0, 0, 0]} t={t} s={0.92} /></Pop> : <g transform="translate(540 655)"><Caixa w={640 - 330 * prog(t, c.a_menos - 0.2, 0.5)} k={1} t={t} /></g>}
          <Holofote x={540} chao={FLOOR} w={760} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor="feliz" braco={gesto(t, c.a_menos - 0.3, 10, 120)} bracoE={-gesto(t, c.a_menos - 0.3, 10, 120)} />
        </>
      ); },
      html: (t) => (t > c.a_quarenta - 0.3 ? <Etiqueta t={t} at={c.a_quarenta - 0.1} x={540} y={880} texto="40 MINUTOS" cor="green" size={66} /> : <Etiqueta t={t} at={c.a_menos - 0.1} x={540} y={860} texto="MENOS TEMPO" cor="green" size={56} />),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="ENCOLHA A CAIXA" cor="green" />,
    },
    {
      id: "7 dez, vinte, dez", a: t7, b: t8, clima: "explicacao", vin: 0.76, push: 0.01, hits: [c.a_fotos, c.a_texto, c.a_conferir],
      svg: (t) => (
        <>
          <g transform="translate(300 660)"><Relogio f={[prog(t, c.a_fotos - 0.5, 0.6), prog(t, c.a_texto - 0.6, 0.8), prog(t, c.a_conferir - 0.5, 0.6)]} t={t} s={0.95} /></g>
          <Holofote x={540} chao={FLOOR} w={760} p={0.85} />
          <Personagem t={t} x={500} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.4} braco={gesto(t, t7 + 0.2, 10, 130)} />
        </>
      ),
      html: (t) => (<><Etiqueta t={t} at={c.a_fotos - 0.45} x={760} y={530} texto="10 · FOTOS" cor="green" size={52} /><Etiqueta t={t} at={c.a_texto - 0.45} x={760} y={660} texto="20 · TEXTO" cor="white" size={52} /><Etiqueta t={t} at={c.a_conferir - 0.45} x={760} y={790} texto="10 · CONFERIR" cor="green" size={48} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="40 MINUTOS" cor="green" />,
    },
    {
      id: "8 tocou, publique", a: t8, b: t9, clima: "ganho", vin: 0.74, push: 0.014, hits: [c.a_alarme, c.a_alarme + 0.75], punch: [{ at: c.a_alarme + 0.75, s: 1.06 }],
      svg: (t) => (
        <>
          {t < c.a_alarme + 0.5 ? <g transform="translate(540 660)"><Relogio f={[1, 1, 1]} toca={t > c.a_alarme - 0.4 ? 1 : 0} t={t} s={0.95} /></g> : <Pop t={t} at={c.a_alarme + 0.5} x={540} y={630}><Tela foto={0} tit={0} ar={1} /></Pop>}
          <Holofote x={540} chao={FLOOR} w={760} cor={aa(1)} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.88} v={VIS.A} seed={3} acentos={ac} humor="feliz" braco={gesto(t, c.a_alarme + 0.4, 10, 150)} bracoE={-gesto(t, c.a_alarme + 0.4, 10, 150)} />
        </>
      ),
      html: (t) => (<>{t < c.a_alarme + 0.5 ? <Etiqueta t={t} at={c.a_alarme - 0.3} x={540} y={905} texto="TRIIIM!" cor="white" size={60} /> : <Carimbo t={t} at={c.a_alarme + 0.7} x={540} y={860} texto="NO AR" cor="green" size={96} rot={-4} />}</>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="TOCOU? PUBLIQUE" cor="green" />,
    },
    {
      id: "9 amanhã melhora", a: t9, b: t10, clima: "explicacao", vin: 0.78, push: 0.012, hits: [c.a_amanha], punch: [{ at: c.a_amanha, s: 1.04 }],
      svg: (t) => (
        <>
          <g transform="translate(540 630) scale(0.98)"><Tela foto={0} tit={0} ar={1} /></g>
          <Pop t={t} at={c.a_amanha - 0.3} x={835} y={760} rot={-32 + 4 * Math.sin(t * 7)}><g stroke={INK} strokeWidth={9} strokeLinejoin="round"><rect x={-30} y={-150} width={60} height={210} fill="#D7883A" /><path d="M-30 60 L0 124 L30 60 Z" fill="#E9C6A8" /><rect x={-30} y={-186} width={60} height={38} fill="#8A93A3" /></g></Pop>
          <Holofote x={540} chao={FLOOR} w={760} p={0.85} />
          <Personagem t={t} x={500} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.5} braco={gesto(t, c.a_amanha - 0.4, 10, 125)} />
        </>
      ),
      html: (t) => (<><Etiqueta t={t} at={t9 + 0.1} x={540} y={905} texto="JÁ NO AR" cor="green" size={50} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="AMANHÃ MELHORA" cor="green" />,
    },
    {
      id: "10 com hora, acaba", a: t10, b: tFim, clima: "ganho", vin: 0.7, push: 0.012, hits: [c.d_acaba], punch: [{ at: c.d_acaba, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.9} />
          <g transform={`translate(540 ${640})`}>{t < c.d_acaba - 0.35 ? <g opacity={0.55}><Relogio f={[0, 0, 0]} t={t} s={0.9} /></g> : <Relogio f={[1, 1, 1]} t={t} s={0.9 + 0.08 * Math.exp(-(t - c.d_acaba) * 5)} />}</g>
          <Personagem t={t} x={540} y={FLOOR} s={0.88} v={VIS.A} seed={3} acentos={ac} humor={t > c.d_acaba - 0.3 ? "feliz" : "neutro"} braco={gesto(t, c.d_acaba - 0.2, 10, 140)} />
        </>
      ),
      html: (t) => (<>{t < c.d_acaba - 0.35 ? <Etiqueta t={t} at={t10 + 0.35} x={540} y={880} texto="SEM HORA…" cor="white" size={58} /> : <Carimbo t={t} at={c.d_acaba - 0.3} x={540} y={865} texto="PONHA HORA PARA ACABAR" cor="green" size={60} rot={-3} />}</>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="O RESULTADO" cor="green" />,
      flash: c.d_acaba,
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
