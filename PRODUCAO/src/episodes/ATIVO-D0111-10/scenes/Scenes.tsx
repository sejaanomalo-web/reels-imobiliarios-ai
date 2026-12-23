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
 * ATIVO-D0111-10 — "O celular tocou na visita" (grade 11/01/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * O celular toca entre os dois → o balão da cliente começa a mostrar a mãe → murcha → "nada, pode seguir" → ela para de contar →
 * silencioso e vinte minutos só dela → a frase volta. Cena ilustrativa.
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
const Tx: React.FC<{ y: number; s?: number; x?: number; cor?: string; children: React.ReactNode }> = ({ y, s = 60, x = 0, cor = INK, children }) => <text x={x} y={y} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={s} fill={cor} stroke="none">{children}</text>;
const ELA = VIS.comprador;
/** Celular em pé: 0 tocando, 1 no silencioso. */
export const Cel: React.FC<{ t: number; mudo?: boolean }> = ({ t, mudo = false }) => { const tr = mudo ? 0 : 7 * Math.sin(t * 34) * (Math.sin(t * 4) > -0.2 ? 1 : 0); return (
  <g transform={`rotate(${tr})`} stroke={INK} strokeWidth={10} strokeLinejoin="round">{mudo ? null : [0, 1].map((i) => <g key={i} fill="none" strokeWidth={14} stroke={DS.cor.alerta.fundo} opacity={0.4 + 0.6 * Math.abs(Math.sin(t * 8 + i))}><path d={`M${-196 - i * 46} -90 q-34 90 0 180`} /><path d={`M${196 + i * 46} -90 q34 90 0 180`} /></g>)}
    <rect x={-150} y={-210} width={300} height={420} rx={42} fill="#22252C" /><rect x={-124} y={-176} width={248} height={352} rx={16} fill={mudo ? "#22304A" : "#F4F4F2"} strokeWidth={6} />
    {mudo ? <g><path d="M30 -96 A84 84 0 1 0 84 34 A70 70 0 1 1 30 -96 Z" fill="#F4F4F2" strokeWidth={7} transform="translate(-14 10)" /></g> : <g><circle cy={-58} r={56} fill="#8C939F" strokeWidth={7} /><path d="M-26 -74 q-6 44 44 58 l16 -18 l-22 -16 l-10 8 q-10 -8 -12 -20 l10 -8 l-10 -20 Z" fill="#F4F4F2" strokeWidth={5} /><circle cx={-58} cy={100} r={38} fill={DS.cor.alerta.fundo} strokeWidth={7} /><circle cx={58} cy={100} r={38} fill={A.hex} strokeWidth={7} /></g>}</g>
); };
/** A mãe com a mala, dentro do balão. */
export const Mae: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`} stroke={INK} strokeWidth={8} strokeLinejoin="round"><path d="M-70 130 V40 Q-70 -14 -16 -14 Q38 -14 38 40 V130 Z" fill="#6E7480" /><circle cx={-16} cy={-58} r={46} fill="#D9A27C" /><path d="M-62 -58 Q-66 -112 -16 -112 Q34 -112 30 -58 Q6 -88 -16 -86 Q-40 -86 -62 -58 Z" fill="#C4C8D0" /><circle cx={-16} cy={-122} r={20} fill="#C4C8D0" /><circle cx={-32} cy={-56} r={5} fill={INK} stroke="none" /><circle cx={0} cy={-56} r={5} fill={INK} stroke="none" /><path d="M-30 -36 q14 12 28 0" fill="none" strokeWidth={5} /><rect x={66} y={48} width={84} height={82} rx={10} fill={A.hex} /><path d="M92 48 v-18 h32 v18" fill="none" /></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_contar - 1.15;
  const t3 = c.t_telefone - 1.7;
  const t4 = c.p_desligou - 0.45;
  const t5 = c.v_reclama - 1.0;
  const t6 = c.a_porta - 0.95;
  const t7 = c.a_vinte - 1.05;
  const t8 = c.a_urgente - 1.0;
  const t9 = c.d_frase - 0.55;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 tocou", a: 0, b: t2, clima: "tensao", vin: 0.8, push: 0.014, hits: [c.h_tocou, c.h_atendeu], punch: [{ at: c.h_tocou, s: 1.06 }],
      svg: (t) => { const at = prog(t, c.h_atendeu - 0.2, 0.3); return (
        <>
          <g transform={`translate(${540 + 60 * at} ${630 + 20 * at}) scale(${1 - 0.12 * at})`}><Cel t={t} /></g>
          <Personagem t={t} x={280} y={FLOOR} s={0.88} v={ELA} seed={2} humor={at > 0.5 ? "triste" : "neutro"} olhar={0.6} braco={gesto(t, 0.2, 10, 100)} />
          <Personagem t={t} x={800} y={FLOOR} s={0.88} v={VIS.A} flip seed={3} acentos={ac} humor={at > 0.5 ? "feliz" : "espanto"} olhar={at > 0.5 ? -0.6 : 0.5} braco={gesto(t, c.h_atendeu - 0.3, 10, 160)} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.h_sala - 0.2} x={540} y={852} texto="ESPERANDO" cor="red" size={80} rot={-3} />,
      selo: (t) => <Selo t={t} at={0.02} texto="NO MEIO DA VISITA" size={52} />,
    },
    {
      id: "2 a mãe", a: t2, b: t3, clima: "memoria", vin: 0.8, push: 0.016, hits: [c.t_contar, c.t_mae], punch: [{ at: c.t_mae, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t2 - 0.05} x={520} y={600}><Balao w={560} h={350} t={t} bico={0.2}>{t > c.t_mae - 0.25 ? <g transform={`translate(-20 18) scale(${prog(t, c.t_mae - 0.25, 0.25)})`}><Mae s={1.05} /></g> : <g>{[0, 1, 2].map((i) => <circle key={i} cx={-80 + i * 80} r={20 + 6 * Math.sin(t * 6 + i)} fill={INK} />)}</g>}</Balao></Pop>
          <Personagem t={t} x={330} y={FLOOR} s={0.92} v={ELA} seed={2} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, c.t_contar - 0.2, 10, 140)} />
          <Personagem t={t} x={820} y={FLOOR} s={0.84} v={VIS.A} seed={3} humor="feliz" olhar={0.7} braco={gesto(t, t2, 30, 160)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="ELA IA CONTAR" />,
    },
    {
      id: "3 guardou", a: t3, b: t4, clima: "conflito", vin: 0.82, push: 0.014, hits: [c.t_telefone, c.t_guardou], punch: [{ at: c.t_guardou, s: 1.06 }],
      svg: (t) => { const m = prog(t, c.t_guardou - 0.3, 0.5); return (
        <>
          <g transform={`translate(${420 - 90 * m} ${620 + 380 * m}) scale(${1 - 0.92 * m})`} opacity={1 - prog(t, c.t_guardou + 0.1, 0.15)}><Balao w={480} h={320} t={t} bico={0.2}><g transform="translate(-20 16)"><Mae s={0.95} /></g></Balao></g>
          <Pop t={t} at={t3 + 0.1} x={800} y={640}><g transform="scale(0.66)"><Cel t={t} /></g></Pop>
          <Personagem t={t} x={330} y={FLOOR} s={0.92} v={ELA} seed={2} acentos={ac} humor="triste" olhar={0.7} braco={gesto(t, c.t_guardou - 0.3, 10, 40)} />
          <Personagem t={t} x={820} y={FLOOR} s={0.86} v={VIS.A} seed={3} humor="feliz" olhar={0.7} braco={gesto(t, t3, 30, 160)} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.t_guardou + 0.05} x={440} y={800} texto="GUARDOU" cor="red" size={84} rot={-4} />,
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="ELE NO TELEFONE" cor="red" size={52} />,
    },
    {
      id: "4 nada", a: t4, b: t5, clima: "dilema", vin: 0.82, push: 0.014, hits: [c.p_onde, c.p_nada, c.p_soube], punch: [{ at: c.p_nada, s: 1.05 }, { at: c.p_soube, s: 1.05 }],
      svg: (t) => { const n = t > c.p_nada - 0.35; const so = prog(t, c.p_soube - 0.9, 0.3); return (
        <>
          {so > 0.5 ? <Pop t={t} at={c.p_soube - 0.75} x={540} y={640}><g opacity={0.5}><Mae s={1.05} /></g></Pop> : !n ? <Pop t={t} at={c.p_onde - 0.45} x={650} y={560}><Balao w={560} h={230} t={t} bico={0.75}><Tx y={-14} s={62}>Onde a gente</Tx><Tx y={56} s={62}>estava?</Tx></Balao></Pop> : <Pop t={t} at={c.p_nada - 0.35} x={400} y={560}><Balao w={520} h={230} t={t} bico={0.25}><Tx y={-14} s={62}>Nada,</Tx><Tx y={56} s={62}>pode seguir.</Tx></Balao></Pop>}
          <Personagem t={t} x={290} y={FLOOR} s={0.9} v={ELA} seed={2} acentos={ac} humor={n ? "neutro" : "triste"} olhar={n ? -0.4 : 0.5} />
          <Personagem t={t} x={790} y={FLOOR} s={0.9} v={VIS.A} flip seed={3} acentos={ac} humor="feliz" olhar={0.5} braco={gesto(t, c.p_onde - 0.3, 10, 120)} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.p_soube - 0.15} x={540} y={846} texto="NUNCA SOUBE" cor="red" size={80} rot={-3} />,
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="ELE DESLIGOU" />,
    },
    {
      id: "5 para de contar", a: t5, b: t6, clima: "conflito", vin: 0.8, push: 0.014, hits: [c.v_reclama, c.v_contar], punch: [{ at: c.v_contar, s: 1.06 }],
      svg: (t) => { const k = prog(t, c.v_contar - 0.5, 0.35); return (
        <>
          <Pop t={t} at={t5 - 0.05} x={540} y={600}><Balao w={520} h={300} t={t} bico={0.5}>{[0, 1, 2].map((i) => <circle key={i} cx={-110 + i * 110} r={30 * (1 - k)} fill={INK} />)}{k > 0.05 ? <path d={`M${-150 * k} 0 H${150 * k}`} stroke={DS.cor.alerta.fundo} strokeWidth={34} strokeLinecap="round" /> : null}</Balao></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={ELA} seed={2} acentos={ac} humor={k > 0.5 ? "neutro" : "triste"} olhar={0.4 * Math.sin(t * 2)} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.v_contar - 0.2} x={540} y={850} texto="PAROU DE CONTAR" cor="red" size={74} rot={-3} />,
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="NÃO RECLAMA" />,
    },
    {
      id: "6 silencioso", a: t6, b: t7, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_porta, c.a_silencioso], punch: [{ at: c.a_silencioso, s: 1.05 }],
      svg: (t) => { const m = t > c.a_silencioso - 0.25; return (
        <>
          <Pop t={t} at={t6 - 0.05} x={540} y={620}><g transform="scale(0.92)"><Cel t={t} mudo={m} /></g></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.3} braco={gesto(t, c.a_silencioso - 0.4, 10, 150)} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.a_silencioso - 0.1} x={540} y={860} texto="SILENCIOSO" cor="green" size={76} rot={-3} />,
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="ANTES DA PORTA" cor="green" size={52} />,
    },
    {
      id: "7 vinte minutos", a: t7, b: t8, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_vinte], punch: [{ at: c.a_vinte, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t7 - 0.05} x={620} y={590}><Balao w={640} h={320} t={t} bico={0.75}><Tx y={-14} s={116} cor={INK}>20 MIN</Tx><Tx y={92} s={66}>eu sou seu</Tx></Balao></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.9} v={ELA} seed={2} humor="feliz" olhar={0.6} />
          <Personagem t={t} x={790} y={FLOOR} s={0.9} v={VIS.A} flip seed={3} acentos={ac} humor="feliz" olhar={0.5} braco={gesto(t, c.a_vinte - 0.3, 10, 130)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="AVISE EM VOZ ALTA" cor="green" size={52} />,
    },
    {
      id: "8 urgente", a: t8, b: t9, clima: "neutra", vin: 0.78, push: 0.012, hits: [c.a_urgente, c.a_combine], punch: [{ at: c.a_combine, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t8 - 0.05} x={540} y={610}><g transform="scale(0.94)"><Cel t={t < c.a_combine ? t : 0} mudo={t > c.a_combine} /></g></Pop>
          <Personagem t={t} x={260} y={FLOOR} s={0.86} v={ELA} seed={2} humor="feliz" olhar={0.6} braco={gesto(t, c.a_combine, 10, 120)} />
          <Personagem t={t} x={820} y={FLOOR} s={0.86} v={VIS.A} flip seed={3} acentos={ac} humor="feliz" olhar={0.5} braco={gesto(t, c.a_urgente - 0.2, 10, 120)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.a_combine - 0.1} x={540} y={852} texto="COMBINADO" cor="green" size={76} rot={-3} />,
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="SE FOR URGENTE" size={52} />,
    },
    {
      id: "9 uma vez", a: t9, b: tFim, clima: "ganho", vin: 0.7, push: 0.012, hits: [c.d_frase, c.d_uma], punch: [{ at: c.d_uma, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t9 - 0.05} x={480} y={590}><Balao w={560} h={340} t={t} bico={0.25}><g transform="translate(-20 16)"><Mae s={1.05} /></g></Balao></Pop>
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.9} />
          <Personagem t={t} x={290} y={FLOOR} s={0.9} v={ELA} seed={2} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, c.d_frase, 10, 140)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.9} v={VIS.A} flip seed={3} humor="feliz" olhar={0.6} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.d_uma - 0.2} x={640} y={856} texto="SÓ UMA VEZ" cor="green" size={76} rot={-3} />,
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="A FRASE DELA" cor="green" size={52} />,
      flash: c.d_uma,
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
