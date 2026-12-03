import React from "react";
import { prog } from "../../../lib/anim";
import type { Timeline } from "../../types";
import { aa } from "../../NOV26/kit";
import {
  CamCartoon, Carimbo, Casa, Checklist, type Clima, Confete, Etiqueta, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, type Visual, acentosDe, gesto, pop,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D1217-10 — "O cachorro na visita" (grade 17/12/2026 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * A porta abre e o cachorro chega antes do proprietário → a cliente com medo, o filho atrás da perna, ninguém olha a casa →
 * cinco minutos e o assunto foi o cachorro (holofote no protagonista errado) → na visita, o protagonista é o imóvel →
 * na véspera, combinar com o proprietário onde o animal fica (checklist) → o cliente lembra da sala, não do susto.
 */
const FLOOR = 1540;
const FILHO: Visual = { terno: "#3F8FB5", sombraTerno: "#33769A", pele: "#C98C64", cabelo: "#4A2E1C", calca: "#2E3442", camisa: "#3F8FB5", cabeloTipo: "curto" };

/** Cachorro chapado (caramelo), patas em (x, y). pulo 0–1 levanta o corpo; o rabo abana. */
export const Cao: React.FC<{ t: number; x: number; y: number; s?: number; flip?: boolean; pulo?: number; feliz?: boolean }> = ({ t, x, y, s = 1, flip = false, pulo = 0, feliz = true }) => {
  const rabo = Math.sin(t * 18) * 22;
  const h = -pulo * 120;
  const inc = -pulo * 18;
  return (
    <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
      <ellipse cx={0} cy={4} rx={140} ry={18} fill="#000" opacity={0.4} />
      <g transform={`translate(0 ${h}) rotate(${inc})`}>
        <rect x={-92} y={-90} width={30} height={92} rx={14} fill="#A86A2E" />
        <rect x={60} y={-90} width={30} height={92} rx={14} fill="#A86A2E" />
        <g transform={`translate(-112 -150) rotate(${-30 + rabo})`}><rect x={-12} y={-70} width={24} height={80} rx={12} fill="#C98A42" /></g>
        <ellipse cx={0} cy={-130} rx={120} ry={62} fill="#C98A42" />
        <ellipse cx={30} cy={-112} rx={70} ry={36} fill="#F1D9B5" />
        <rect x={-62} y={-90} width={30} height={92} rx={14} fill="#C98A42" />
        <rect x={90} y={-90} width={30} height={92} rx={14} fill="#C98A42" />
        <g transform="translate(120 -200)">
          <circle cx={0} cy={0} r={64} fill="#C98A42" />
          <ellipse cx={-38} cy={-16} rx={22} ry={46} fill="#7A4A1E" transform="rotate(18 -38 -16)" />
          <ellipse cx={44} cy={20} rx={44} ry={30} fill="#F1D9B5" />
          <ellipse cx={74} cy={10} rx={14} ry={11} fill="#1A1210" />
          <circle cx={8} cy={-14} r={9} fill="#1A1210" />
          {feliz ? <path d="M40 40 Q62 64 80 38" stroke="#1A1210" strokeWidth={6} fill="#D0495A" /> : <path d="M44 42 L76 40" stroke="#1A1210" strokeWidth={6} />}
        </g>
      </g>
    </g>
  );
};

/** Porta aberta (batente + folha), base em (x, y). */
const Porta: React.FC<{ x: number; y: number; abre: number }> = ({ x, y, abre }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-150} y={-560} width={300} height={560} fill="#1A1D24" />
    <rect x={-170} y={-580} width={340} height={24} fill="#3A3F4A" />
    <rect x={-170} y={-580} width={22} height={580} fill="#3A3F4A" />
    <rect x={148} y={-580} width={22} height={580} fill="#3A3F4A" />
    <g transform={`translate(-150 0) scale(${1 - abre * 0.78} 1)`}><rect x={0} y={-556} width={300} height={556} fill="#7A4A30" /><circle cx={260} cy={-280} r={12} fill="#B8BDC6" /></g>
  </g>
);

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t1 = c.m_medo - 0.4;
  const t2 = c.c_cinco - 0.25;
  const t3 = c.v_protagonista - 0.4;
  const t4 = c.a_vespera - 0.35;
  const t5 = c.d_sala - 0.45;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 a porta", a: 0, b: t1, clima: "conflito", vin: 0.86, push: 0.012, hits: [c.h_abriu, c.h_cachorro, c.h_proprietario], punch: [{ at: c.h_cachorro, s: 1.08 }],
      svg: (t) => {
        const abre = prog(t, c.h_abriu - 0.2, 0.35);
        const sai = prog(t, c.h_cachorro - 0.25, 0.5);
        return (
          <>
            <Holofote x={540} chao={FLOOR} w={780} p={prog(t, 0, 0.3)} />
            <Porta x={760} y={FLOOR} abre={abre} />
            <Personagem t={t} x={830} y={FLOOR} s={0.62} v={VIS.lider} seed={4} flip humor="feliz" sombra={false} braco={gesto(t, c.h_proprietario, 10, 120)} />
            <Personagem t={t} x={250} y={FLOOR} s={0.74} v={VIS.comprador} seed={1} humor={t > c.h_cachorro - 0.1 ? "espanto" : "feliz"} bracoE={t > c.h_cachorro ? -60 : -8} braco={t > c.h_cachorro ? 60 : 8} />
            <Cao t={t} x={760 - sai * 300} y={FLOOR} s={0.9} flip pulo={sai * Math.abs(Math.sin(t * 6))} />
          </>
        );
      },
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.h_abriu - 0.2} x={540} y={480} texto="A PORTA ABRIU" cor="white" size={42} />
          <Carimbo t={t} at={c.h_cachorro - 0.1} x={560} y={690} texto="SUSTO!" cor="red" size={64} rot={-6} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.1} texto="A VISITA" cor="red" />,
    },
    {
      id: "2 o medo", a: t1, b: t2, clima: "conflito", vin: 0.86, hits: [c.m_medo, c.m_escondeu, c.m_nada], punch: [{ at: c.m_nada, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={760} cor="#FFD9D4" p={0.7} />
          <Personagem t={t} x={330} y={FLOOR} s={0.78} v={VIS.comprador} seed={1} humor="espanto" bracoE={-40} braco={50} />
          <Personagem t={t} x={pop(t, c.m_escondeu - 0.2) > 0 ? 200 : 140} y={FLOOR} s={0.44} v={FILHO} seed={7} humor="triste" />
          <Cao t={t} x={760} y={FLOOR} s={0.8} flip pulo={0.4 * Math.abs(Math.sin(t * 5))} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.m_medo - 0.2} x={540} y={480} texto="MEDO" cor="red" size={46} />
          <Carimbo t={t} at={c.m_nada - 0.5} x={540} y={690} texto="NINGUÉM OLHOU A CASA" cor="red" size={50} rot={4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t1 + 0.05} texto="A REAÇÃO" cor="red" />,
    },
    {
      id: "3 cinco minutos", a: t2, b: t3, clima: "pergunta", vin: 0.86, push: 0.01, hits: [c.c_cinco, c.c_cachorro], punch: [{ at: c.c_cachorro, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={620} p={0.85} />
          <Cao t={t} x={520} y={FLOOR} s={0.95} pulo={0.2 * Math.abs(Math.sin(t * 4))} />
          <Personagem t={t} x={150} y={FLOOR} s={0.5} v={VIS.comprador} seed={1} humor="neutro" sombra={false} />
          <Personagem t={t} x={930} y={FLOOR} s={0.5} v={VIS.A} acentos={ac} flip humor="triste" sombra={false} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.c_cinco - 0.2} x={540} y={480} texto="5 MINUTOS DE VISITA" cor="white" size={42} />
          <Carimbo t={t} at={c.c_cachorro - 0.5} x={540} y={690} texto="ASSUNTO: O CACHORRO" cor="red" size={52} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t2 + 0.05} texto="O CUSTO" cor="red" />,
    },
    {
      id: "4 o protagonista", a: t3, b: t4, clima: "explica", vin: 0.72, push: 0.012, hits: [c.v_protagonista, c.v_imovel], punch: [{ at: c.v_imovel, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={820} cor={aa(1)} p={0.6} />
          <Pop t={t} at={t3 + 0.15} x={540} y={FLOOR}><g transform="scale(1.6)"><Casa w={340} /></g></Pop>
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.v_protagonista - 0.3} x={540} y={480} texto="O PROTAGONISTA" cor="white" size={42} />
          <Carimbo t={t} at={c.v_imovel - 0.1} x={540} y={690} texto="É O IMÓVEL" cor="green" size={64} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t3 + 0.05} texto="A VIRADA" cor="green" />,
    },
    {
      id: "5 a véspera", a: t4, b: t5, clima: "ganho", vin: 0.68, push: 0.008, hits: [c.a_vespera, c.a_combine, c.a_animal], punch: [{ at: c.a_animal, s: 1.04 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={780} cor={aa(1)} />
          <Pop t={t} at={t4} x={560} y={730}><g transform="scale(0.72)">
            <Checklist t={t} titulo="COM O PROPRIETÁRIO" w={720} itens={[{ k: "TEM ANIMAL EM CASA?", at: c.a_combine - 0.05 }, { k: "ONDE ELE VAI FICAR", at: c.a_animal - 0.05 }, { k: "DURANTE A VISITA", at: c.a_animal + 0.8 }]} />
          </g></Pop>
          <Personagem t={t} x={190} y={FLOOR} s={0.6} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, c.a_vespera, 10, 130)} />
        </>
      ),
      html: (t) => <Etiqueta t={t} at={c.a_vespera - 0.1} x={540} y={460} texto="NA VÉSPERA" cor="green" size={40} />,
      selo: (t) => <Selo t={t} at={t4 + 0.05} texto="COMBINE" cor="green" />,
    },
    {
      id: "6 a sala", a: t5, b: tFim, clima: "ganho", vin: 0.64, hits: [c.d_sala, c.d_susto], punch: [{ at: c.d_sala + 0.2, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={760} cor={aa(1)} />
          <Personagem t={t} x={300} y={FLOOR} s={0.74} v={VIS.comprador} seed={1} humor="feliz" braco={gesto(t, c.d_sala - 0.1, 10, 120)} />
          <Personagem t={t} x={440} y={FLOOR} s={0.44} v={FILHO} seed={7} humor="feliz" />
          <Personagem t={t} x={780} y={FLOOR} s={0.74} v={VIS.A} acentos={ac} flip humor="feliz" braco={gesto(t, c.d_susto, 10, 150)} />
          <Confete t={t} at={c.d_susto} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.d_sala - 0.2} x={540} y={480} texto="LEMBROU DA SALA" cor="white" size={42} />
          <Carimbo t={t} at={c.d_susto - 0.1} x={540} y={680} texto="SEM SUSTO" cor="green" size={66} rot={-4} />
        </>
      ),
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

export { pop };
