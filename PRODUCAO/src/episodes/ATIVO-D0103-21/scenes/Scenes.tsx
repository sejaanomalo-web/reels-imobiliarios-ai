import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, Carimbo, Checklist, type Clima, Etiqueta, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0103-21 — "A décima segunda visita" (grade 03/01/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Doze portas → "agora eu vou até o fim" → meses, áudios, sábados → jogar fora? → a âncora: CUSTO AFUNDADO → o que gastou × o que pode ganhar →
 * os meses não voltam → se chegasse hoje? → novos critérios ou pausa com data → ele solta a âncora. Arkes e Blumer, 1985. Situação ilustrativa.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

const INK = "#16181D";
/** Porta numerada (visita). */
const Porta: React.FC<{ n: number; viva: number }> = ({ n, viva }) => (
  <g><rect x={-54} y={-84} width={108} height={168} rx={8} fill={viva > 0.5 ? "#D7883A" : "#59606E"} stroke={INK} strokeWidth={8} /><rect x={-38} y={-66} width={76} height={64} rx={5} fill={viva > 0.5 ? "#B9712C" : "#4A5160"} /><circle cx={34} cy={34} r={8} fill="#F4F4F2" /><text y={-14} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={54} fill="#fff" stroke={INK} strokeWidth={7} paintOrder="stroke">{n}</text></g>
);
/** Folha de calendário com um título e uma marca. */
export const Folha: React.FC<{ topo: string; corpo: string; s?: number; verde?: boolean }> = ({ topo, corpo, s = 1, verde = false }) => (
  <g transform={`scale(${s})`}><rect x={-105} y={-110} width={210} height={220} rx={16} fill="#F4F4F2" stroke={INK} strokeWidth={9} /><path d="M-105 -94 a16 16 0 0 1 16 -16 h178 a16 16 0 0 1 16 16 v50 h-210 Z" fill={verde ? A.hex : "#2C3E66"} stroke={INK} strokeWidth={9} /><text y={-60} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={40} fill={verde ? DS.cor.acento.ink : "#fff"}>{topo}</text><text y={62} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={90} fill={INK}>{corpo}</text></g>
);
const Audio1: React.FC = () => <g><rect x={-120} y={-38} width={240} height={76} rx={38} fill="#F4F4F2" stroke={INK} strokeWidth={8} /><path d="M-88 -18 v36 l30 -18 Z" fill={INK} />{Array.from({ length: 11 }, (_, i) => <line key={i} x1={-40 + i * 13} x2={-40 + i * 13} y1={-6 - ((i * 7) % 17)} y2={6 + ((i * 7) % 17)} stroke="#59606E" strokeWidth={6} strokeLinecap="round" />)}</g>;
/** Âncora grande. */
export const Ancora: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} strokeLinecap="round" strokeLinejoin="round" fill="none"><g stroke={INK} strokeWidth={62}><path d="M0 -120 V170 M-80 -62 H80 M-150 60 Q-130 176 0 180 Q130 176 150 60" /></g><circle cy={-160} r={40} stroke={INK} strokeWidth={48} /><g stroke="#8A93A3" strokeWidth={38}><path d="M0 -120 V170 M-80 -62 H80 M-150 60 Q-130 176 0 180 Q130 176 150 60" /></g><circle cy={-160} r={40} stroke="#8A93A3" strokeWidth={24} /><path d="M-188 92 L-150 28 L-108 84 Z M188 92 L150 28 L108 84 Z" fill="#8A93A3" stroke={INK} strokeWidth={10} /></g>
);
/** Corrente de elos entre dois pontos. */
const Corrente: React.FC<{ x1: number; y1: number; x2: number; y2: number }> = ({ x1, y1, x2, y2 }) => { const n = 9; const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI; return <g>{Array.from({ length: n }, (_, i) => { const u = (i + 0.5) / n; return <ellipse key={i} cx={0} cy={0} rx={24} ry={i % 2 ? 7 : 14} transform={`translate(${x1 + (x2 - x1) * u} ${y1 + (y2 - y1) * u + 26 * Math.sin(Math.PI * u)}) rotate(${a})`} fill="none" stroke="#8A93A3" strokeWidth={9} />; })}</g>; };
const Seta: React.FC<{ w: number; cor: string; k: number }> = ({ w, cor, k }) => k < 0.06 ? null : <path d={`M0 -36 H${(w - 60) * k} V-72 L${w * k} 0 L${(w - 60) * k} 72 V36 H0 Z`} fill={cor} stroke={INK} strokeWidth={9} strokeLinejoin="round" />;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_fim - 1.75;
  const t3 = c.t_meses - 0.7;
  const t4 = c.t_fora - 2.1;
  const t5 = c.p_nome - 0.75;
  const t6 = c.p_gastou - 0.95;
  const t7 = c.v_voltam - 1.3;
  const t8 = c.a_hoje - 1.75;
  const t9 = c.a_nao - 0.75;
  const t10 = c.a_pausa - 0.8;
  const t11 = c.d_passado - 0.4;
  const t12 = c.d_passo - 1.45;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 a décima segunda", a: 0, b: t2, clima: "evento", vin: 0.8, push: 0.014, hits: [c.h_segunda, c.h_cliente], punch: [{ at: c.h_segunda, s: 1.05 }],
      svg: (t) => (
        <>
          {Array.from({ length: 12 }, (_, i) => <g key={i} transform={`translate(${165 + (i % 6) * 150} ${530 + Math.floor(i / 6) * 210}) scale(${i === 11 ? 1 + 0.16 * prog(t, c.h_segunda - 0.1, 0.2) : 1})`}><Porta n={i + 1} viva={t > -0.2 + i * 0.075 ? (i === 11 ? 1 : t > c.h_segunda ? 0 : 1) : 0} /></g>)}
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Personagem t={t} x={350} y={FLOOR} s={0.78} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0.5} />
          <Personagem t={t} x={740} y={FLOOR} s={0.78} v={VIS.comprador} flip seed={2} humor="neutro" olhar={0.2} braco={gesto(t, c.h_cliente - 0.3, 10, 128)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.02} texto="12ª VISITA" cor="red" />,
    },
    {
      id: "2 até o fim", a: t2, b: t3, clima: "tensao", vin: 0.84, push: 0.018, hits: [c.h_fim], punch: [{ at: c.h_fim, s: 1.08 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={780} p={0.85} /><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="bravo" braco={gesto(t, c.h_fim - 0.4, 10, 140)} /></>),
      html: (t) => <Etiqueta t={t} at={c.h_fim - 0.7} x={540} y={680} texto="“AGORA VOU ATÉ O FIM”" cor="white" size={68} />,
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="VOCÊ PENSA" />,
    },
    {
      id: "3 o que já gastou", a: t3, b: t4, clima: "conflito", vin: 0.82, push: 0.012, hits: [c.t_meses, c.t_audios, c.t_sabados], punch: [{ at: c.t_sabados, s: 1.05 }],
      svg: (t) => (
        <>
          {[0, 1, 2].map((i) => <Pop key={i} t={t} at={c.t_meses - 0.25 + i * 0.12} x={150 + i * 62} y={640 + i * 34} rot={-7 + i * 7}><Folha topo="MÊS" corpo={`${i + 1}`} /></Pop>)}
          {Array.from({ length: 6 }, (_, i) => <Pop key={`a${i}`} t={t} at={c.t_audios - 0.3 + i * 0.09} x={540 + (i % 2) * 34 - 17} y={795 - i * 62} rot={i % 2 ? 4 : -4}><Audio1 /></Pop>)}
          {[0, 1].map((i) => <Pop key={`s${i}`} t={t} at={c.t_sabados - 0.2 + i * 0.16} x={835 + i * 70} y={640 + i * 46} rot={-4 + i * 9}><Folha topo="SÁB" corpo="X" /></Pop>)}
          <Holofote x={540} chao={FLOOR} w={700} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.78} v={VIS.A} seed={3} acentos={ac} humor="triste" />
        </>
      ),
      html: (t) => (<><Etiqueta t={t} at={c.t_meses - 0.1} x={215} y={870} texto="3 MESES" cor="red" size={44} /><Etiqueta t={t} at={c.t_audios - 0.1} x={540} y={905} texto="20 ÁUDIOS" cor="red" size={44} /><Etiqueta t={t} at={c.t_sabados - 0.1} x={860} y={870} texto="2 SÁBADOS" cor="red" size={44} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="JÁ FORAM" cor="red" />,
    },
    {
      id: "4 jogar fora", a: t4, b: t5, clima: "tensao", vin: 0.84, push: 0.014, hits: [c.t_fora], punch: [{ at: c.t_fora, s: 1.06 }],
      svg: (t) => { const k = 14 * Math.sin(t * 3); return (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <g transform={`translate(770 ${620 + k}) rotate(6)`}><Folha topo="MÊS" corpo="3" s={0.9} /></g><g transform={`translate(640 ${770 - k}) rotate(-8)`}><Audio1 /></g><g transform={`translate(890 ${810 + k}) rotate(-5)`}><Folha topo="SÁB" corpo="X" s={0.7} /></g>
          <g transform="translate(770 1540)" stroke={INK} strokeWidth={10} strokeLinejoin="round"><path d="M-120 -300 H120 L96 0 H-96 Z" fill="#59606E" /><path d="M-56 -260 L-44 -40 M0 -260 V-40 M56 -260 L44 -40" strokeWidth={12} strokeLinecap="round" /><rect x={-140} y={-336} width={280} height={40} rx={12} fill="#8A93A3" /></g>
          <Personagem t={t} x={330} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0.9} braco={gesto(t, t4 + 0.2, 10, 100)} />
        </>
      ); },
      html: (t) => <Etiqueta t={t} at={c.t_fora - 0.5} x={350} y={690} texto="TUDO FORA?" cor="red" size={60} />,
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="SE PARAR AGORA…" cor="red" />,
    },
    {
      id: "5 custo afundado", a: t5, b: t6, clima: "dilema", vin: 0.8, push: 0.012, hits: [c.p_nome, c.p_afundado], punch: [{ at: c.p_afundado, s: 1.06 }],
      svg: (t) => { const k = prog(t, c.p_afundado - 0.35, 0.3); return (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Corrente x1={360} y1={1400} x2={700} y2={1190 - 500 * (1 - k)} />
          <g transform={`translate(740 ${1370 - 700 * (1 - k)})`}><Ancora s={0.88} /></g>
          <Personagem t={t} x={330} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor={k > 0.5 ? "espanto" : "neutro"} olhar={0.9} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.p_afundado - 0.15} x={540} y={680} texto="CUSTO AFUNDADO" cor="white" size={84} rot={-3} />,
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="ISSO TEM NOME" />,
    },
    {
      id: "6 gastou x ganhar", a: t6, b: t7, clima: "dilema", vin: 0.8, push: 0.01, hits: [c.p_gastou, c.p_ganhar], punch: [{ at: c.p_ganhar, s: 1.04 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <g transform="translate(480 640) scale(-1 1)"><Seta w={360} cor={DS.cor.alerta.fundo} k={prog(t, c.p_gastou - 0.25, 0.35)} /></g>
          <g transform="translate(600 640)"><Seta w={360} cor={A.hex} k={prog(t, c.p_ganhar - 0.3, 0.35)} /></g>
          <Personagem t={t} x={540} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={t > c.p_ganhar - 0.2 ? 0.9 : -0.9} />
        </>
      ),
      html: (t) => (<><Etiqueta t={t} at={c.p_gastou - 0.1} x={285} y={800} texto="O QUE GASTOU" cor="red" size={44} /><Etiqueta t={t} at={c.p_ganhar - 0.1} x={770} y={800} texto="O QUE PODE GANHAR" cor="green" size={36} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="VOCÊ OLHA PARA ONDE?" size={50} />,
    },
    {
      id: "7 não voltam", a: t7, b: t8, clima: "tensao", vin: 0.82, push: 0.012, hits: [c.v_voltam, c.v_dez], punch: [{ at: c.v_voltam, s: 1.05 }],
      svg: (t) => { const k = prog(t, c.v_voltam - 0.3, 0.6); return (
        <>
          {[0, 1, 2].map((i) => <g key={i} transform={`translate(${280 + i * 260} ${640}) rotate(${-5 + i * 5})`} opacity={1 - 0.62 * k}><Folha topo="MÊS" corpo={`${i + 1}`} s={1.1} /></g>)}
          <Holofote x={540} chao={FLOOR} w={760} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor="triste" braco={gesto(t, c.v_dez - 0.3, 10, 70)} bracoE={-gesto(t, c.v_dez - 0.3, 10, 70)} />
        </>
      ); },
      html: (t) => (<><Carimbo t={t} at={c.v_voltam - 0.12} x={540} y={640} texto="NÃO VOLTAM" cor="red" size={96} rot={-5} /><Etiqueta t={t} at={c.v_dez - 0.15} x={540} y={880} texto="NEM COM MAIS 10 VISITAS" cor="white" size={48} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="A VIRADA" cor="green" />,
    },
    {
      id: "8 se chegasse hoje", a: t8, b: t9, clima: "explicacao", vin: 0.78, push: 0.014, hits: [c.a_hoje], punch: [{ at: c.a_hoje, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <g stroke={INK} strokeWidth={10} strokeLinejoin="round"><rect x={610} y={1030} width={300} height={515} fill="#59606E" /><rect x={634} y={1054} width={252} height={491} fill="#22252C" /><path d="M886 1054 L975 1090 V1560 L886 1545 Z" fill="#D7883A" /></g>
          <Personagem t={t} x={760 - 20 * prog(t, c.a_hoje - 0.5, 0.6)} y={FLOOR} s={0.76} v={VIS.comprador} flip seed={2} humor="feliz" olhar={0.5} braco={gesto(t, c.a_hoje - 0.3, 10, 130)} />
          <Personagem t={t} x={330} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.8} />
        </>
      ),
      html: (t) => <Etiqueta t={t} at={c.a_hoje - 0.5} x={540} y={680} texto="SE ELE CHEGASSE HOJE?" cor="white" size={64} />,
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="PERGUNTE ASSIM" cor="green" />,
    },
    {
      id: "9 novos critérios", a: t9, b: t10, clima: "explicacao", vin: 0.78, push: 0.01, hits: [c.a_nao, c.a_criterios], punch: [{ at: c.a_criterios, s: 1.04 }],
      svg: (t) => (
        <>
          <g transform="translate(540 640) scale(0.86)"><Pop t={t} at={c.a_criterios - 1.0} x={0} y={0}><Checklist t={t} w={820} titulo="CRITÉRIOS NOVOS" itens={[{ k: "BAIRRO", at: c.a_criterios - 0.2 }, { k: "PREÇO", at: c.a_criterios + 0.05 }, { k: "PRAZO", at: c.a_criterios + 0.3 }]} /></Pop></g>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Personagem t={t} x={350} y={FLOOR} s={0.78} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.5} braco={gesto(t, c.a_criterios - 0.6, 10, 100)} />
          <Personagem t={t} x={740} y={FLOOR} s={0.78} v={VIS.comprador} flip seed={2} humor="feliz" olhar={0.5} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="SE FOR NÃO" cor="green" />,
    },
    {
      id: "10 pausa com data", a: t10, b: t11, clima: "explicacao", vin: 0.78, push: 0.01, hits: [c.a_pausa, c.a_data], punch: [{ at: c.a_data, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={c.a_pausa - 0.25} x={330} y={650}><g><circle r={125} fill="#22252C" stroke={INK} strokeWidth={11} /><rect x={-52} y={-62} width={36} height={124} rx={8} fill="#F4F4F2" /><rect x={16} y={-62} width={36} height={124} rx={8} fill="#F4F4F2" /></g></Pop>
          <Pop t={t} at={c.a_data - 0.25} x={750} y={650} rot={3}><Folha topo="FEV" corpo="10" s={1.25} verde /></Pop>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Personagem t={t} x={350} y={FLOOR} s={0.78} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.5} braco={70} />
          <Personagem t={t} x={740} y={FLOOR} s={0.78} v={VIS.comprador} flip seed={2} humor="feliz" olhar={0.5} braco={70} />
        </>
      ),
      html: (t) => (<><Etiqueta t={t} at={c.a_pausa - 0.1} x={330} y={870} texto="PAUSA" cor="white" size={50} /><Etiqueta t={t} at={c.a_data - 0.1} x={750} y={870} texto="COM DATA" cor="green" size={50} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="OU ENTÃO" cor="green" />,
    },
    {
      id: "11 o passado", a: t11, b: t12, clima: "dilema", vin: 0.78, push: 0.012, hits: [c.d_passado],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={900} p={0.85} /><Corrente x1={600} y1={1460} x2={360} y2={1230} /><g transform="translate(300 1370)"><Ancora s={0.84} /></g><Personagem t={t} x={690} y={FLOOR} s={0.84} v={VIS.A} flip seed={3} acentos={ac} humor="neutro" olhar={0.8} /></>),
      html: (t) => <Etiqueta t={t} at={c.d_passado - 0.1} x={540} y={690} texto="O PASSADO EXPLICA" cor="white" size={62} />,
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="O RESULTADO" cor="green" />,
    },
    {
      id: "12 o próximo passo", a: t12, b: tFim, clima: "ganho", vin: 0.7, push: 0.012, hits: [c.d_passo], punch: [{ at: c.d_passo, s: 1.05 }],
      svg: (t) => { const k = prog(t, t12, 0.9); return (
        <>
          <Holofote x={640} chao={FLOOR} w={760} cor={aa(1)} p={0.9} />
          <g transform="translate(190 1400) rotate(-12)" opacity={0.75}><Ancora s={0.6} /></g>
          <Personagem t={t} x={470 + 170 * k} y={FLOOR} s={0.88} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.9} braco={gesto(t, c.d_passo - 0.3, 10, 140)} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.d_passo - 0.45} x={540} y={690} texto="PRÓXIMO PASSO" cor="green" size={82} rot={-3} />,
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="QUEM DECIDE" cor="green" />,
      flash: c.d_passo,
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
