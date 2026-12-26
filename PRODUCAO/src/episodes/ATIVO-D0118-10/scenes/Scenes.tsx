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
 * ATIVO-D0118-10 — "Estou aqui embaixo, dá para ver agora?" (grade 18/01/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * A ligação da calçada → chave longe, dono não atende → um minuto vira quarenta → o cliente quente esfria →
 * três anotações por imóvel → a resposta na hora. Situação ilustrativa.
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
export const CLI = { ...VIS.comprador, cabeloTipo: "curto" as const, terno: "#6E7480", sombraTerno: "#59606E" };
const GELO = { ...CLI, terno: "#5A7FA8", sombraTerno: "#486A90", pele: "#9DB8D0" };
const RED = DS.cor.alerta.fundo;
const Fone: React.FC<{ t: number; k: string; claro?: boolean }> = ({ t, k, claro = false }) => <g transform={`rotate(${4 * Math.sin(t * 34) * (Math.sin(t * 5) > 0 ? 1 : 0.15)})`} stroke={INK} strokeWidth={12} strokeLinejoin="round"><rect x={-170} y={-215} width={340} height={430} rx={46} fill="#22252C" /><rect x={-144} y={-186} width={288} height={372} rx={26} fill={claro ? A.hex : "#3A4A60"} /><Tx y={-40} s={k.length > 5 ? 56 : 78} cor={claro ? DS.cor.acento.ink : "#F4F4F2"}>{k}</Tx><circle cx={-70} cy={114} r={40} fill={RED} /><circle cx={70} cy={114} r={40} fill={claro ? "#F4F4F2" : A.hex} /></g>;
/** Prédio com portaria, base no chão (origem no centro da base). */
export const Pred: React.FC<{ s?: number; on?: boolean }> = ({ s = 1, on = false }) => <g transform={`scale(${s})`} stroke={INK} strokeWidth={12} strokeLinejoin="round"><rect x={-170} y={-430} width={340} height={430} fill="#D9D5CB" /><path d="M60 -430 H170 V0 H60 Z" fill="#BDB9AF" strokeWidth={0} /><rect x={-170} y={-430} width={340} height={430} fill="none" /><rect x={-190} y={-458} width={380} height={36} rx={8} fill="#59606E" />{[-370, -270, -170].flatMap((y) => [-120, -30, 60].map((x) => <rect key={`${x}${y}`} x={x} y={y} width={58} height={62} rx={6} fill={on ? A.hex : "#8FB6D6"} strokeWidth={8} />))}<rect x={-50} y={-86} width={100} height={86} fill="#6B4632" /><path d="M-90 -92 H90" strokeWidth={22} /></g>;
const Chave: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`} strokeLinecap="round" strokeLinejoin="round">{[[INK, 62], ["#C9CDD4", 36]].map(([cor, w]) => <g key={String(cor)} fill="none" stroke={String(cor)} strokeWidth={Number(w)}><circle cx={-120} cy={0} r={62} /><path d="M-54 0 H170 M112 0 V54 M168 0 V66" /></g>)}</g>;
const Ficha: React.FC<{ p: number[] }> = ({ p }) => { const L = [["QUEM ABRE", "dona Rosa"], ["AVISO", "2 horas"], ["MOSTRO JÁ", "rua e portaria"]]; return <g stroke={INK} strokeWidth={10}><rect x={-410} y={-226} width={820} height={452} rx={34} fill="#22252C" strokeWidth={12} />{L.map(([a, b], i) => <g key={a} transform={`translate(0 ${-142 + i * 142})`}><rect x={-378} y={-60} width={756} height={120} rx={22} fill={p[i] > 0.5 ? A.hex : "#59606E"} strokeWidth={6} /><Tx x={p[i] > 0.5 ? -205 : 0} y={18} s={p[i] > 0.5 ? 46 : 60} cor={p[i] > 0.5 ? DS.cor.acento.ink : "#F4F4F2"}>{a}</Tx>{p[i] > 0.5 ? <Tx x={170} y={18} s={48} cor={DS.cor.acento.ink}>{b}</Tx> : null}</g>)}</g>; };
/** Relógio de parede: ponteiro acompanha `m` minutos. */
const Relo: React.FC<{ m: number }> = ({ m }) => <g stroke={INK} strokeLinecap="round"><circle r={196} fill="#F4F4F2" strokeWidth={16} />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M0 -168 V-146" strokeWidth={12} transform={`rotate(${i * 30})`} />)}<path d={`M0 0 L${130 * Math.sin((m / 60) * 6.283)} ${-130 * Math.cos((m / 60) * 6.283)}`} stroke={RED} strokeWidth={18} /><circle r={14} fill={INK} /><Tx y={m > 20 ? -52 : 106} s={64} cor={m > 5 ? RED : INK}>{`${Math.round(m)} min`}</Tx></g>;
const Floco: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`} fill="none" strokeLinecap="round">{[[INK, 46], ["#D5E4EE", 22]].map(([cor, w]) => <g key={String(cor)} stroke={String(cor)} strokeWidth={Number(w)}>{[0, 60, 120].map((r) => <path key={r} transform={`rotate(${r})`} d="M0 -170 V170 M-44 -140 L0 -96 L44 -140 M-44 140 L0 96 L44 140" />)}</g>)}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_agora - 0.95;
  const t3 = c.t_frio - 0.5;
  const t4 = c.t_chave - 0.45;
  const t5 = c.t_atende - 1.05;
  const t6 = c.p_minuto - 1.0;
  const t7 = c.p_embora - 0.75;
  const t8 = c.v_quente - 0.9;
  const t9 = c.a_captacao - 1.0;
  const t10 = c.a_abre - 0.5;
  const t11 = c.a_responde - 0.75;
  const t12 = c.d_calcada - 0.85;
  const esp = tl.captions.filter((k) => k.seg === "s6").flatMap((k) => k.words).filter((w) => /^espera/i.test(w.text)).pop()?.start ?? c.d_espera;
  const t13 = esp - 0.4;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 estou aqui na frente", a: 0, b: t2, clima: "evento", vin: 0.82, push: 0.016, hits: [c.h_frente], punch: [{ at: c.h_frente, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={-0.4} x={760} y={860}><Pred s={0.88} /></Pop>
          <Pop t={t} at={-0.3} x={330} y={620}><Balao w={440} h={250} t={t} bico={-0.1}><Tx y={-6} s={64}>Estou aqui</Tx><Tx y={66} s={64}>na frente!</Tx></Balao></Pop>
          <Personagem t={t} x={380} y={FLOOR} s={0.94} v={CLI} seed={2} acentos={ac} humor="feliz" olhar={0.4} braco={gesto(t, 0.05, 10, 165)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.02} texto="O CLIENTE LIGA" size={56} />,
    },
    {
      id: "2 dá para ver agora", a: t2, b: t3, clima: "evento", vin: 0.82, push: 0.016, hits: [c.h_agora], punch: [{ at: c.h_agora, s: 1.07 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t2 + 0.03} x={490} y={620}><Balao w={760} h={270} t={t} bico={-0.3}><Tx y={36} s={74}>Dá para ver agora?</Tx></Balao></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.94} v={CLI} seed={2} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, t2, 10, 150)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.94} v={VIS.A} flip seed={3} humor="espanto" olhar={0.6} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="AGORA?" size={60} />,
    },
    {
      id: "3 frio na barriga", a: t3, b: t4, clima: "conflito", vin: 0.78, push: 0.03, hits: [c.t_frio], punch: [{ at: c.t_frio, s: 1.09 }],
      svg: (t) => (
        <>
          <Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0.6 * Math.sin(t * 7)} />
          <Suor t={t} x={790} y={1070} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.t_frio - 0.15} x={540} y={640} texto="GELOU" cor="white" size={170} rot={-6} />,
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="FRIO NA BARRIGA" cor="red" size={56} />,
    },
    {
      id: "4 a chave está longe", a: t4, b: t5, clima: "tensao", vin: 0.82, push: 0.016, hits: [c.t_chave], punch: [{ at: c.t_chave, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t4} x={540} y={620} rot={-8}><Chave s={1.25} /></Pop>
          <Pop t={t} at={c.t_chave + 0.1} x={540} y={820}><Tx y={26} s={76} cor="#F4F4F2">a 12 km daqui</Tx></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0.2} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="A CHAVE, LONGE" cor="red" size={56} />,
    },
    {
      id: "5 o dono não atende", a: t5, b: t6, clima: "tensao", vin: 0.82, push: 0.016, hits: [c.t_atende], punch: [{ at: c.t_atende, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t5} x={540} y={640}><Fone t={t} k="Dono" /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={-0.3} braco={gesto(t, t5, 10, 150)} />
          <Suor t={t} x={770} y={1100} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="E O DONO NÃO ATENDE" cor="red" size={54} />,
    },
    {
      id: "6 um minuto vira quarenta", a: t6, b: t7, clima: "dados", vin: 0.84, push: 0.014, hits: [c.p_minuto, c.p_quarenta], punch: [{ at: c.p_quarenta, s: 1.08 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t6 - 0.05} x={540} y={650}><Relo m={1 + 39 * prog(t, c.p_quarenta - 0.45, 0.6)} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor={t > c.p_quarenta - 0.2 ? "espanto" : "neutro"} olhar={0.3} braco={gesto(t, c.p_minuto - 0.3, 10, 110)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto={t > c.p_quarenta - 0.2 ? "VIRA QUARENTA" : "SÓ UM MINUTO"} cor={t > c.p_quarenta - 0.2 ? "red" : undefined} size={56} />,
    },
    {
      id: "7 ele vai embora", a: t7, b: t8, clima: "memoria", vin: 0.86, push: 0.02, hits: [c.p_embora], punch: [{ at: c.p_embora, s: 1.04 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t7 - 0.05} x={300} y={860}><Pred s={0.88} /></Pop>
          <Personagem t={t} x={600 + 330 * prog(t, c.p_embora - 0.3, 1.3)} y={FLOOR - 10 * Math.abs(Math.sin(t * 8))} s={0.92} v={CLI} seed={2} humor="triste" olhar={0.6} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="E ELE VAI EMBORA" cor="red" size={56} />,
    },
    {
      id: "8 esfriou", a: t8, b: t9, clima: "tensao", vin: 0.8, push: 0.02, hits: [c.v_quente, c.v_esfriou], punch: [{ at: c.v_esfriou, s: 1.08 }],
      svg: (t) => { const f = t > c.v_esfriou - 0.15; return (
        <>
          {f ? <Pop t={t} at={c.v_esfriou - 0.15} x={540} y={630}><Floco /></Pop> : <Pop t={t} at={t8} x={540} y={630}><Cartao k="O MAIS QUENTE" on s={74} /></Pop>}
          <Personagem t={t} x={540 + (f ? 5 * Math.sin(t * 40) : 0)} y={FLOOR} s={0.98} v={f ? GELO : CLI} seed={2} acentos={ac} humor={f ? "triste" : "feliz"} olhar={0} />
        </>
      ); },
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto={t > c.v_esfriou - 0.15 ? "ESFRIOU NA CALÇADA" : "O CLIENTE DO DIA"} cor={t > c.v_esfriou - 0.15 ? "red" : "green"} size={54} />,
      flash: c.v_esfriou,
    },
    {
      id: "9 na captação", a: t9, b: t10, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_tres], punch: [{ at: c.a_tres, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t9 - 0.05} x={540} y={630}><Cartao k={t > c.a_tres - 0.2 ? "3 ANOTAÇÕES" : "Na captação"} on={t > c.a_tres - 0.2} s={90} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, c.a_tres - 0.2, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="RESOLVA ANTES" cor="green" size={56} />,
    },
    {
      id: "10 a ficha", a: t10, b: t11, clima: "explicacao", vin: 0.76, push: 0.008, hits: [c.a_abre, c.a_aviso, c.a_mostrar], punch: [{ at: c.a_aviso, s: 1.04 }, { at: c.a_mostrar, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t10 - 0.05} x={540} y={660}><Ficha p={[c.a_abre, c.a_aviso, c.a_mostrar].map((q) => prog(t, q - 0.1, 0.15))} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.3 * Math.sin(t * 2)} braco={gesto(t, c.a_abre - 0.3, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="EM CADA IMÓVEL" cor="green" size={56} />,
    },
    {
      id: "11 a resposta", a: t11, b: t12, clima: "explicacao", vin: 0.78, push: 0.01, hits: [c.a_cinco, c.a_portaria], punch: [{ at: c.a_cinco, s: 1.05 }, { at: c.a_portaria, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t11 + 0.05} x={590} y={620}><Balao w={740} h={330} t={t} bico={0.4} cor={A.hex} pontos={t < c.a_cinco - 1.0}>{t > c.a_cinco - 1.0 ? <Tx y={t > c.a_portaria - 0.75 ? -28 : 34} s={64} cor={DS.cor.acento.ink}>O apartamento, às 5.</Tx> : null}{t > c.a_portaria - 0.75 ? <Tx y={74} s={60} cor={DS.cor.acento.ink}>Rua e portaria, já!</Tx> : null}</Balao></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.94} v={CLI} seed={2} humor={t > c.a_cinco ? "feliz" : "neutro"} olhar={0.6} />
          <Personagem t={t} x={790} y={FLOOR} s={0.94} v={VIS.A} flip seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, t11 + 0.1, 10, 130)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="AÍ VOCÊ RESPONDE" cor="green" size={56} />,
    },
    {
      id: "12 não espera perfeição", a: t12, b: t13, clima: "neutra", vin: 0.82, push: 0.014, hits: [c.d_calcada], punch: [{ at: c.d_calcada, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t12} x={760} y={860}><Pred s={0.88} /></Pop>
          <Personagem t={t} x={380} y={FLOOR} s={0.94} v={CLI} seed={2} acentos={ac} humor="neutro" olhar={0.4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="QUEM ESTÁ NA CALÇADA" size={54} />,
    },
    {
      id: "13 uma resposta", a: t13, b: tFim, clima: "ganho", vin: 0.74, push: 0.02, hits: [esp], punch: [{ at: esp + 0.5, s: 1.07 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.75} />
          <Pop t={t} at={t13 + 0.02} x={540} y={630}><Cartao k="UMA RESPOSTA" on s={76} /></Pop>
          <Personagem t={t} x={310} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={gesto(t, esp, 10, 150)} />
          <Personagem t={t} x={770} y={FLOOR} s={0.92} v={VIS.A} flip seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, t13, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="ELE SÓ ESPERA" cor="green" size={56} />,
      flash: esp,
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
