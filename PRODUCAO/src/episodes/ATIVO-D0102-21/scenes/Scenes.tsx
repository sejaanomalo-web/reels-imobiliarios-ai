import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, Carimbo, type Clima, Etiqueta, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto, pop,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0102-21 — "A meta batida" (grade 02/01/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * VISITAS 20/20 em verde, VENDAS 0 → o curioso, o sem perfil, o mesmo cliente três vezes → lei de Goodhart → ele cuida do número →
 * placar de duas colunas, ESFORÇO e RESULTADO → um sobe, o outro não. Lei de Goodhart (1975); números de exemplo.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

const INK = "#16181D";
/** Quadro de metas: duas linhas com barra. */
export const Metas: React.FC<{ visitas: number; vendas: number; verde?: number; alerta?: number }> = ({ visitas, vendas, verde = 0, alerta = 0 }) => (
  <g>
    <rect x={-390} y={-215} width={780} height={430} rx={22} fill="#F4F4F2" stroke={INK} strokeWidth={10} /><path d="M-390 -193 a22 22 0 0 1 22 -22 h736 a22 22 0 0 1 22 22 v64 h-780 Z" fill="#2C3E66" stroke={INK} strokeWidth={10} />
    <text y={-152} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={46} fill="#fff">META DA SEMANA</text>
    <text x={-350} y={-46} fontFamily={F.sans} fontWeight={800} fontSize={50} fill={INK}>VISITAS</text><text x={350} y={-46} textAnchor="end" fontFamily={F.sans} fontWeight={800} fontSize={58} fill={INK}>{visitas}/20</text>
    <rect x={-350} y={-20} width={700} height={40} rx={12} fill="#D5D8DE" stroke={INK} strokeWidth={6} /><rect x={-347} y={-17} width={694 * (visitas / 20)} height={34} rx={9} fill={verde > 0.5 ? A.hex : "#8FA7B8"} />
    <text x={-350} y={112} fontFamily={F.sans} fontWeight={800} fontSize={50} fill={INK}>VENDAS</text><text x={350} y={112} textAnchor="end" fontFamily={F.sans} fontWeight={800} fontSize={58} fill={alerta > 0.5 ? DS.cor.alerta.fundo : INK}>{vendas}</text>
    <rect x={-350} y={138} width={700} height={40} rx={12} fill="#D5D8DE" stroke={alerta > 0.5 ? DS.cor.alerta.fundo : INK} strokeWidth={6} />
  </g>
);
/** Régua que vira troféu: a medida e a meta. */
const Regua: React.FC = () => <g><rect x={-150} y={-42} width={300} height={84} rx={8} fill="#D7883A" stroke={INK} strokeWidth={9} />{Array.from({ length: 11 }, (_, i) => <line key={i} x1={-130 + i * 26} y1={-42} x2={-130 + i * 26} y2={i % 5 === 0 ? 4 : -14} stroke={INK} strokeWidth={6} />)}</g>;
const Trofeu: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`} stroke={INK} strokeWidth={9} strokeLinejoin="round"><path d="M-62 -78 h124 v36 q0 76 -62 84 q-62 -8 -62 -84 Z" fill={A.hex} /><path d="M-62 -60 h-34 q0 60 48 62 M62 -60 h34 q0 60 -48 62" fill="none" strokeWidth={13} /><rect x={-13} y={42} width={26} height={30} fill={A.hex} /><rect x={-50} y={72} width={100} height={28} rx={6} fill="#2C3E66" /></g>;
const Bino: React.FC = () => <g stroke={INK} strokeWidth={6}><rect x={-36} y={-26} width={28} height={50} rx={9} fill="#3A3F4A" /><rect x={8} y={-26} width={28} height={50} rx={9} fill="#3A3F4A" /><rect x={-10} y={-10} width={20} height={14} fill="#3A3F4A" /></g>;
/** Placar de duas colunas (exemplo). */
const Placar: React.FC<{ t: number; esf: number; res: number; l: { e: string; r: string; at: number; ar: number }[] }> = ({ t, esf, res, l }) => (
  <g>
    <rect x={-430} y={-215} width={860} height={430} rx={22} fill="#F4F4F2" stroke={INK} strokeWidth={10} />
    <path d="M-430 -193 a22 22 0 0 1 22 -22 h408 v86 h-430 Z" fill="#59606E" stroke={INK} strokeWidth={10} opacity={0.35 + 0.65 * pop(t, esf)} /><path d="M0 -215 h408 a22 22 0 0 1 22 22 v64 h-430 Z" fill="#2C3E66" stroke={INK} strokeWidth={10} opacity={0.35 + 0.65 * pop(t, res)} />
    <text x={-215} y={-152} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={48} fill="#fff">ESFORÇO</text><text x={215} y={-152} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={48} fill="#fff">RESULTADO</text>
    <line x1={0} y1={-129} x2={0} y2={215} stroke={INK} strokeWidth={8} /><line x1={-430} y1={43} x2={430} y2={43} stroke="#B8BDC6" strokeWidth={5} />
    {l.map((q, i) => { const a = pop(t, q.at), b = pop(t, q.ar); const y = -26 + i * 170; return <g key={i}><text x={-215} y={y} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={46} fill={INK} opacity={Math.min(1, a * 2)}>{q.e}</text>{b > 0.01 ? <g transform={`translate(215 ${y - 16}) scale(${b})`}><rect x={-190} y={-48} width={380} height={94} rx={18} fill={A.hex} stroke={INK} strokeWidth={7} /><text y={17} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={44} fill={DS.cor.acento.ink}>{q.r}</text></g> : null}</g>; })}
  </g>
);

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_vendeu - 0.55;
  const t3 = c.t_curioso - 0.65;
  const t4 = c.t_perfil - 0.85;
  const t5 = c.t_mesmo - 0.75;
  const t6 = c.t_verde - 1.95;
  const t7 = c.p_nome - 0.55;
  const t8 = c.p_medida - 0.75;
  const t9 = c.v_cuidar - 1.2;
  const t10 = c.a_esforco - 1.75;
  const t11 = c.d_primeiro - 0.75;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 meta batida", a: 0, b: t2, clima: "ganho", vin: 0.72, push: 0.014, hits: [c.h_visitas, c.h_bateu], punch: [{ at: c.h_bateu, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Pop t={t} at={-0.5} x={540} y={680}><Metas visitas={Math.round(6 + 14 * prog(t, 0.1, 2.3))} vendas={0} verde={prog(t, c.h_bateu - 0.2, 0.1)} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.78} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, c.h_bateu - 0.25, 20, 150)} bracoE={-gesto(t, c.h_bateu - 0.25, 20, 150)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.h_bateu - 0.05} x={540} y={1470} texto="BATEU!" cor="green" size={70} rot={-4} />,
      selo: (t) => <Selo t={t} at={0.02} texto="20 VISITAS" cor="green" />,
    },
    {
      id: "2 não vendeu", a: t2, b: t3, clima: "conflito", vin: 0.84, push: 0.016, hits: [c.h_vendeu], punch: [{ at: c.h_vendeu, s: 1.08 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <g transform="translate(540 680)"><Metas visitas={20} vendas={0} verde={1} alerta={prog(t, c.h_vendeu - 0.1, 0.1)} /></g>
          <Personagem t={t} x={540} y={FLOOR} s={0.78} v={VIS.A} acentos={ac} humor="espanto" />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.h_vendeu - 0.1} x={540} y={1470} texto="ZERO VENDAS" cor="red" size={66} rot={-4} />,
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="E NÃO VENDEU" cor="red" />,
    },
    {
      id: "3 o curioso", a: t3, b: t4, clima: "evento", vin: 0.82, push: 0.014, hits: [c.t_curioso], punch: [{ at: c.t_curioso, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Personagem t={t} x={370} y={FLOOR} s={0.8} v={VIS.B} seed={7} humor="espanto" braco={gesto(t, c.t_curioso - 0.25, 10, 128)} item={<Bino />} />
          <Personagem t={t} x={760} y={FLOOR} s={0.76} v={VIS.A} flip acentos={ac} humor="feliz" braco={gesto(t, t3, 10, 70)} />
          <g transform="translate(540 610)"><circle r={96} fill="#22252C" stroke={INK} strokeWidth={10} /><text y={44} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={122} fill="#fff">1</text></g>
        </>
      ),
      html: (t) => <Etiqueta t={t} at={c.t_curioso - 0.1} x={540} y={780} texto="SÓ CURIOSO" cor="white" size={54} />,
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="QUEM ELE LEVOU" />,
    },
    {
      id: "4 sem perfil", a: t4, b: t5, clima: "dilema", vin: 0.82, push: 0.014, hits: [c.t_perfil], punch: [{ at: c.t_perfil, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Personagem t={t} x={370} y={FLOOR} s={0.8} v={VIS.lider} seed={9} humor="neutro" bracoE={-60} braco={60} />
          <Personagem t={t} x={760} y={FLOOR} s={0.76} v={VIS.A} flip acentos={ac} humor="feliz" braco={gesto(t, t4, 10, 70)} />
          <g transform="translate(540 610)"><circle r={96} fill="#22252C" stroke={INK} strokeWidth={10} /><text y={44} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={122} fill="#fff">2</text></g>
        </>
      ),
      html: (t) => <Etiqueta t={t} at={c.t_perfil - 0.1} x={540} y={780} texto="SEM PERFIL" cor="white" size={54} />,
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="QUEM ELE LEVOU" />,
    },
    {
      id: "5 o mesmo, três vezes", a: t5, b: t6, clima: "conflito", vin: 0.82, push: 0.014, hits: [c.t_mesmo, c.t_mesmo + 0.5], punch: [{ at: c.t_mesmo + 0.6, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={980} p={0.85} />
          {[0, 1, 2].map((i) => (t > t5 + i * 0.35 - 0.05 ? <Personagem key={i} t={t + i * 0.7} x={230 + i * 310} y={FLOOR} s={0.76} v={VIS.comprador} seed={2} humor={i === 2 ? "triste" : "neutro"} braco={i === 1 ? 60 : 10} /> : null))}
          <g transform="translate(540 610)"><circle r={96} fill="#22252C" stroke={INK} strokeWidth={10} /><text y={42} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={112} fill="#fff">3×</text></g>
        </>
      ),
      html: (t) => <Etiqueta t={t} at={c.t_mesmo - 0.1} x={540} y={780} texto="O MESMO CLIENTE" cor="red" size={54} />,
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="QUEM ELE LEVOU" cor="red" />,
    },
    {
      id: "6 ficou verde", a: t6, b: t7, clima: "ganho", vin: 0.74, push: 0.012, hits: [c.t_verde], punch: [{ at: c.t_verde, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Pop t={t} at={t6} x={540} y={680}><Metas visitas={20} vendas={0} verde={prog(t, c.t_verde - 0.2, 0.1)} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.78} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, c.t_verde - 0.3, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="NO QUADRO" cor="green" />,
    },
    {
      id: "7 lei de Goodhart", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.014, hits: [c.p_goodhart], punch: [{ at: c.p_goodhart, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Pop t={t} at={c.p_goodhart - 0.35} x={540} y={650}><rect x={-390} y={-140} width={780} height={280} rx={24} fill="#F4F4F2" stroke={INK} strokeWidth={10} /><text y={-20} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={52} fill={INK}>LEI DE</text><text y={86} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={108} fill={INK}>GOODHART</text></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.78} v={VIS.lider} seed={9} acentos={ac} humor="neutro" braco={gesto(t, c.p_goodhart - 0.3, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="ISSO TEM NOME" cor="green" />,
    },
    {
      id: "8 medida vira meta", a: t8, b: t9, clima: "dilema", vin: 0.8, push: 0.012, hits: [c.p_medida, c.p_meta], punch: [{ at: c.p_meta, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Pop t={t} at={c.p_medida - 0.2} x={270} y={590} rot={-6}><Regua /></Pop>
          <path d={`M460 590 h${120 * prog(t, c.p_meta - 0.35, 0.3)}`} stroke="#F4F4F2" strokeWidth={16} strokeLinecap="round" opacity={prog(t, c.p_meta - 0.35, 0.1)} /><path d="M572 556 l40 34 l-40 34" fill="none" stroke="#F4F4F2" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" opacity={prog(t, c.p_meta - 0.15, 0.15)} />
          <Pop t={t} at={c.p_meta - 0.15} x={800} y={580}><Trofeu s={1.3} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.78} v={VIS.A} acentos={ac} humor={t > c.p_meta + 0.9 ? "espanto" : "neutro"} braco={gesto(t, c.p_meta - 0.2, 10, 120)} bracoE={-gesto(t, c.p_medida - 0.2, 10, 120)} />
        </>
      ),
      html: (t) => (<><Etiqueta t={t} at={c.p_medida - 0.1} x={270} y={790} texto="MEDIDA" cor="white" size={48} /><Etiqueta t={t} at={c.p_meta - 0.1} x={800} y={790} texto="META" cor="green" size={48} /><Carimbo t={t} at={c.p_meta + 1.0} x={540} y={1470} texto="DEIXA DE MEDIR BEM" cor="red" size={52} rot={-3} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="LEI DE GOODHART" cor="green" />,
    },
    {
      id: "9 cuida do número", a: t9, b: t10, clima: "tensao", vin: 0.82, push: 0.014, hits: [c.v_cuidar, c.v_esquece], punch: [{ at: c.v_esquece, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={330} chao={FLOOR} w={600} p={0.9} />
          <text x={330} y={760} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={300} fill={A.hex} stroke={INK} strokeWidth={18} paintOrder="stroke" transform={`rotate(${3 * Math.sin(t * 3)} 330 660)`}>20</text>
          <Personagem t={t} x={330} y={FLOOR} s={0.8} v={VIS.A} acentos={ac} humor="feliz" olhar={-0.2} braco={140} bracoE={-140} />
          <g opacity={1 - 0.55 * prog(t, c.v_esquece - 0.1, 0.4)}><Personagem t={t} x={800} y={FLOOR} s={0.72} v={VIS.comprador} flip seed={2} humor="triste" olhar={0.8} /></g>
        </>
      ),
      html: (t) => <Etiqueta t={t} at={c.v_esquece - 0.1} x={780} y={700} texto="ESQUECIDO" cor="red" size={48} />,
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="A VIRADA" cor="red" />,
    },
    {
      id: "10 duas colunas", a: t10, b: t11, clima: "explicacao", vin: 0.76, push: 0.008, hits: [c.a_esforco, c.a_resultado, c.a_visitas, c.a_proposta, c.a_ligacoes, c.a_visita], punch: [{ at: c.a_resultado, s: 1.04 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t10 + 0.1} x={540} y={670}><Placar t={t} esf={c.a_esforco - 0.2} res={c.a_resultado - 0.2} l={[{ e: "20 VISITAS", r: "? PROPOSTAS", at: c.a_visitas - 0.15, ar: c.a_proposta - 0.2 }, { e: "50 LIGAÇÕES", r: "? VISITAS", at: c.a_ligacoes - 0.15, ar: c.a_visita - 0.2 }]} /></Pop>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.76} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, c.a_resultado - 0.3, 10, 150)} bracoE={-gesto(t, c.a_esforco - 0.3, 10, 150)} />
        </>
      ),
      html: (t) => <Etiqueta t={t} at={c.a_resultado + 0.1} x={540} y={1470} texto="UMA AO LADO DA OUTRA" cor="green" size={44} />,
      selo: (t) => <Selo t={t} at={t10 + 0.05} texto="O MÉTODO" cor="green" />,
    },
    {
      id: "11 não é esforço", a: t11, b: tFim, clima: "ganho", vin: 0.7, push: 0.01, hits: [c.d_primeiro, c.d_problema], punch: [{ at: c.d_problema, s: 1.05 }],
      svg: (t) => { const p = prog(t, c.d_primeiro - 0.2, 0.9); return (
        <>
          <Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.9} />
          <g strokeLinejoin="round" strokeLinecap="round"><rect x={225} y={740 - 280 * p} width={130} height={40 + 280 * p} fill="#8FA7B8" stroke={INK} strokeWidth={9} /><rect x={725} y={720} width={130} height={60} fill={DS.cor.alerta.fundo} stroke={INK} strokeWidth={9} /><line x1={160} y1={780} x2={920} y2={780} stroke={INK} strokeWidth={12} /></g>
          <Personagem t={t} x={540} y={FLOOR} s={0.78} v={VIS.A} acentos={ac} humor={t > c.d_problema ? "feliz" : "neutro"} olhar={0.5} braco={gesto(t, c.d_problema - 0.3, 10, 130)} />
        </>
      ); },
      html: (t) => (<><Etiqueta t={t} at={t11 + 0.1} x={290} y={840} texto="ESFORÇO" cor="white" size={42} /><Etiqueta t={t} at={t11 + 0.3} x={790} y={840} texto="RESULTADO" cor="red" size={42} /><Etiqueta t={t} at={c.d_problema - 0.1} x={540} y={1470} texto="MUDE A CONVERSA" cor="green" size={52} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="O RESULTADO" cor="green" />,
      flash: c.d_problema,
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
