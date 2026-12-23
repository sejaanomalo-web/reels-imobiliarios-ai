import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { F } from "../../../theme";
import {
  CamCartoon, Carimbo, Checklist, type Clima, Etiqueta, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0102-10 — "O vizinho no elevador" (grade 02/01/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * A cabine em corte: o vizinho avisa → quatro andares, três queixas → rebater ou rir, os dois erram → as três dúvidas viram lista →
 * agradeça, anote, confira → atas e boleto com o proprietário → respostas por escrito. Situação ilustrativa.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

const INK = "#16181D";
export const VIZINHO = { ...VIS.lider, terno: "#5B4A3C", sombraTerno: "#48392E", camisa: "#5B4A3C", cabelo: "#D9D4CC" };
/** Cabine do elevador em corte: painel com o andar no alto, corrimão e paredes. */
export const Cabine: React.FC<{ t: number; andar: number; tremor?: number }> = ({ t, andar, tremor = 0 }) => (
  <g transform={`translate(0 ${tremor * 3 * Math.sin(t * 22)})`}>
    <rect x={70} y={1075} width={940} height={490} fill="#59606E" stroke={INK} strokeWidth={12} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={98 + i * 226} y={1102} width={206} height={436} fill="#6B7382" stroke="#4A5160" strokeWidth={6} />)}
    <line x1={92} y1={1395} x2={988} y2={1395} stroke="#B8BDC6" strokeWidth={13} strokeLinecap="round" /><rect x={70} y={1540} width={940} height={26} fill="#3A3F4A" stroke={INK} strokeWidth={8} />
    <line x1={540} y1={1075} x2={540} y2={900} stroke={INK} strokeWidth={12} />
    <g transform="translate(540 470)"><rect x={-150} y={-84} width={300} height={168} rx={20} fill="#16181D" stroke={INK} strokeWidth={10} /><path d={`M-88 ${30 - 10 * ((t * 2) % 1)} l34 -48 l34 48 Z`} fill={A.hex} /><text x={52} y={46} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={130} fill="#fff">{andar}</text></g>
  </g>
);
const Fone: React.FC = () => <g><rect x={-20} y={-36} width={40} height={70} rx={8} fill="#22252C" stroke={INK} strokeWidth={5} /><rect x={-13} y={-26} width={26} height={48} rx={3} fill="#8FA7B8" /></g>;
const Prancheta: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><rect x={-44} y={-58} width={88} height={116} rx={8} fill="#9A6444" stroke={INK} strokeWidth={7} /><rect x={-33} y={-42} width={66} height={90} fill="#F4F4F2" /><rect x={-18} y={-66} width={36} height={18} rx={5} fill="#B8BDC6" stroke={INK} strokeWidth={5} />{[0, 1, 2].map((i) => <line key={i} x1={-22} y1={-20 + i * 24} x2={20 - i * 8} y2={-20 + i * 24} stroke="#7A8494" strokeWidth={7} strokeLinecap="round" />)}</g>;
/** Documento grande com título e linhas. */
const Doc: React.FC<{ titulo: string; corpo: string }> = ({ titulo, corpo }) => (
  <g><rect x={-165} y={-190} width={330} height={380} rx={16} fill="#F4F4F2" stroke={INK} strokeWidth={10} /><path d="M-165 -174 a16 16 0 0 1 16 -16 h298 a16 16 0 0 1 16 16 v64 h-330 Z" fill="#2C3E66" stroke={INK} strokeWidth={10} /><text y={-134} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={42} fill="#fff">{titulo}</text>
    {[0, 1, 2, 3].map((i) => <line key={i} x1={-120} y1={-60 + i * 44} x2={i % 2 ? 60 : 118} y2={-60 + i * 44} stroke="#B8BDC6" strokeWidth={13} strokeLinecap="round" />)}<text y={156} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={38} fill={INK}>{corpo}</text></g>
);

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_compra - 0.95;
  const t3 = c.t_barulho - 0.65;
  const t4 = c.t_olhou - 0.75;
  const t5 = c.p_rebate - 0.55;
  const t6 = c.p_ri - 0.4;
  const t7 = c.v_acabou - 0.95;
  const t8 = c.v_tres - 0.7;
  const t9 = c.a_agradeca - 0.35;
  const t10 = c.a_proprietario - 0.85;
  const t11 = c.a_escrito - 1.0;
  const t12 = c.d_reclamacao - 0.35;
  const tFim = c.cta_quer - 0.05;
  const andar = (t: number) => (t < c.t_barulho - 0.1 ? 1 : t < c.t_bomba - 0.1 ? 2 : t < c.t_taxa - 0.1 ? 3 : 4);
  return [
    {
      id: "1 no elevador", a: 0, b: t2, clima: "evento", vin: 0.82, push: 0.014, hits: [c.h_elevador, c.h_vizinho], punch: [{ at: c.h_vizinho, s: 1.04 }],
      svg: (t) => (
        <>
          <Cabine t={t} andar={1} tremor={0.6} />
          <Personagem t={t} x={250} y={FLOOR} s={0.78} v={VIZINHO} seed={5} humor="neutro" olhar={t > c.h_cliente - 0.4 ? 0.9 : 0} />
          <Personagem t={t} x={550} y={FLOOR} s={0.78} v={VIS.comprador} seed={2} acentos={ac} humor="feliz" />
          <Personagem t={t} x={830} y={FLOOR} s={0.78} v={VIS.A} flip seed={3} humor="feliz" />
        </>
      ),
      html: (t) => <Etiqueta t={t} at={c.h_vizinho - 0.1} x={540} y={700} texto="O VIZINHO" cor="white" size={48} />,
      selo: (t) => <Selo t={t} at={0.02} texto="NO MEIO DA VISITA" />,
    },
    {
      id: "2 não compra aqui", a: t2, b: t3, clima: "conflito", vin: 0.84, push: 0.016, hits: [c.h_compra], punch: [{ at: c.h_compra, s: 1.08 }],
      svg: (t) => (
        <>
          <Cabine t={t} andar={1} tremor={0.6} />
          <Pop t={t} at={c.h_compra - 0.2} x={400} y={700}><path d="M-300 -84 h600 a26 26 0 0 1 26 26 v116 a26 26 0 0 1 -26 26 h-390 l-50 66 l-6 -66 h-154 a26 26 0 0 1 -26 -26 v-116 a26 26 0 0 1 26 -26 Z" fill="#F4F4F2" stroke={INK} strokeWidth={10} strokeLinejoin="round" /><text y={24} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={58} fill={INK}>NÃO COMPRA AQUI</text></Pop>
          <Personagem t={t} x={250} y={FLOOR} s={0.78} v={VIZINHO} seed={5} humor="bravo" olhar={0.9} braco={gesto(t, c.h_compra - 0.3, 10, 95)} fala={t > c.h_compra - 0.2} />
          <Personagem t={t} x={550} y={FLOOR} s={0.78} v={VIS.comprador} flip seed={2} acentos={ac} humor="espanto" olhar={0.8} />
          <Personagem t={t} x={830} y={FLOOR} s={0.78} v={VIS.A} flip seed={3} humor="espanto" olhar={0.9} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="E ELE AVISOU" cor="red" />,
    },
    {
      id: "3 quatro andares", a: t3, b: t4, clima: "conflito", vin: 0.82, push: 0.012, hits: [c.t_barulho, c.t_bomba, c.t_taxa], punch: [{ at: c.t_taxa, s: 1.05 }],
      svg: (t) => (
        <>
          <Cabine t={t} andar={andar(t)} tremor={1} />
          <Personagem t={t} x={250} y={FLOOR} s={0.78} v={VIZINHO} seed={5} humor="bravo" olhar={0.9} braco={60 + 35 * Math.sin(t * 6)} fala />
          <Personagem t={t} x={550} y={FLOOR} s={0.78} v={VIS.comprador} flip seed={2} acentos={ac} humor={t > c.t_bomba ? "triste" : "espanto"} olhar={0.8} />
          <Personagem t={t} x={830} y={FLOOR} s={0.78} v={VIS.A} flip seed={3} humor="espanto" olhar={0.4} />
        </>
      ),
      html: (t) => (<><Etiqueta t={t} at={c.t_barulho - 0.12} x={210} y={700} texto="BARULHO" cor="red" size={44} /><Etiqueta t={t} at={c.t_bomba - 0.12} x={540} y={790} texto="BOMBA QUEBRADA" cor="red" size={44} /><Etiqueta t={t} at={c.t_taxa - 0.12} x={820} y={700} texto="TAXA SUBIU" cor="red" size={44} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="EM 4 ANDARES" cor="red" />,
    },
    {
      id: "4 ele olhou", a: t4, b: t5, clima: "tensao", vin: 0.86, push: 0.02, hits: [c.t_olhou], punch: [{ at: c.t_olhou, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={860} p={0.85} />
          <Personagem t={t} x={350} y={FLOOR} s={0.9} v={VIS.comprador} seed={2} humor="bravo" olhar={t > c.t_olhou - 0.25 ? 1 : 0} />
          <Personagem t={t} x={750} y={FLOOR} s={0.9} v={VIS.A} flip seed={3} acentos={ac} humor="espanto" olhar={t > c.t_olhou ? -0.6 : 0.3} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.t_olhou - 0.05} x={540} y={660} texto="E AGORA?" cor="red" size={86} rot={-5} />,
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="ELE OLHOU PARA VOCÊ" cor="red" />,
    },
    {
      id: "5 rebater", a: t5, b: t6, clima: "conflito", vin: 0.82, push: 0.014, hits: [c.p_rebate, c.p_esconde], punch: [{ at: c.p_esconde, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={980} p={0.85} />
          <Personagem t={t} x={250} y={FLOOR} s={0.76} v={VIZINHO} seed={5} humor="bravo" olhar={0.8} braco={60} />
          <Personagem t={t} x={540} y={FLOOR} s={0.76} v={VIS.A} flip seed={3} acentos={ac} humor="bravo" olhar={0.8} braco={gesto(t, c.p_rebate - 0.3, 10, 100)} fala />
          <Personagem t={t} x={840} y={FLOOR} s={0.76} v={VIS.comprador} flip seed={2} humor="triste" olhar={0.8} />
        </>
      ),
      html: (t) => (<><Etiqueta t={t} at={c.p_rebate - 0.1} x={540} y={560} texto="REBATER" cor="white" size={58} /><Carimbo t={t} at={c.p_esconde - 0.2} x={540} y={760} texto="PARECE QUE ESCONDE" cor="red" size={60} rot={-4} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="ERRO 1" cor="red" />,
    },
    {
      id: "6 rir", a: t6, b: t7, clima: "conflito", vin: 0.82, push: 0.014, hits: [c.p_ri, c.p_pior], punch: [{ at: c.p_pior, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Personagem t={t} x={360} y={FLOOR} s={0.8} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.7} braco={100 + 14 * Math.sin(t * 9)} fala />
          <Personagem t={t} x={760} y={FLOOR} s={0.8} v={VIS.comprador} flip seed={2} humor="bravo" olhar={0.8} />
        </>
      ),
      html: (t) => (<><Etiqueta t={t} at={c.p_ri - 0.1} x={540} y={560} texto="RIR E MUDAR DE ASSUNTO" cor="white" size={50} /><Carimbo t={t} at={c.p_pior - 0.15} x={540} y={760} texto="PIOR AINDA" cor="red" size={76} rot={-4} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="ERRO 2" cor="red" />,
    },
    {
      id: "7 não acabou", a: t7, b: t8, clima: "dilema", vin: 0.8, push: 0.012, hits: [c.v_acabou],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={760} p={0.85} /><Personagem t={t} x={540} y={FLOOR} s={0.88} v={VIZINHO} seed={5} acentos={ac} humor="neutro" braco={gesto(t, c.v_acabou - 0.2, 10, 70)} bracoE={-gesto(t, c.v_acabou - 0.2, 10, 70)} /></>),
      html: (t) => <Etiqueta t={t} at={c.v_acabou - 0.15} x={540} y={660} texto="NÃO ACABOU COM A VISITA" cor="white" size={50} />,
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="A VIRADA" cor="green" />,
    },
    {
      id: "8 três dúvidas", a: t8, b: t9, clima: "ganho", vin: 0.76, push: 0.01, hits: [c.v_tres], punch: [{ at: c.v_tres, s: 1.05 }],
      svg: (t) => (
        <>
          <g transform="translate(540 640) scale(0.86)"><Pop t={t} at={c.v_tres - 0.35} x={0} y={0}><Checklist t={t} w={880} titulo="AS DÚVIDAS DO CLIENTE" itens={[{ k: "BARULHO", at: 999 }, { k: "BOMBA D'ÁGUA", at: 999 }, { k: "TAXA DO CONDOMÍNIO", at: 999 }]} /></Pop></g>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Personagem t={t} x={360} y={FLOOR} s={0.76} v={VIZINHO} seed={5} humor="neutro" braco={gesto(t, c.v_tres - 0.4, 10, 150)} />
          <Personagem t={t} x={750} y={FLOOR} s={0.76} v={VIS.A} flip seed={3} acentos={ac} humor="feliz" />
        </>
      ),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="ELE ENTREGOU" cor="green" />,
    },
    {
      id: "9 agradeça e anote", a: t9, b: t10, clima: "explicacao", vin: 0.78, push: 0.01, hits: [c.a_agradeca, c.a_anote, c.a_conferir], punch: [{ at: c.a_anote, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={980} p={0.85} />
          <Personagem t={t} x={240} y={FLOOR} s={0.74} v={VIZINHO} seed={5} humor={t > c.a_agradeca + 0.4 ? "feliz" : "espanto"} olhar={0.7} />
          <Personagem t={t} x={540} y={FLOOR} s={0.78} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={t < c.a_anote ? -0.7 : 0.6} braco={gesto(t, c.a_anote - 0.25, 10, 62)} item={t > c.a_anote - 0.25 ? <Prancheta s={0.9} /> : undefined} />
          <Personagem t={t} x={850} y={FLOOR} s={0.74} v={VIS.comprador} flip seed={2} humor={t > c.a_conferir ? "feliz" : "neutro"} olhar={0.7} />
        </>
      ),
      html: (t) => (<><Etiqueta t={t} at={c.a_agradeca - 0.1} x={540} y={480} texto="1  AGRADEÇA" cor="green" size={56} /><Etiqueta t={t} at={c.a_anote - 0.1} x={540} y={620} texto="2  ANOTE NA FRENTE DELE" cor="green" size={56} /><Etiqueta t={t} at={c.a_conferir - 0.1} x={540} y={760} texto="3  “VOU CONFERIR”" cor="green" size={56} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="O MÉTODO" cor="green" />,
    },
    {
      id: "10 atas e boleto", a: t10, b: t11, clima: "explicacao", vin: 0.78, push: 0.01, hits: [c.a_atas, c.a_boleto], punch: [{ at: c.a_boleto, s: 1.04 }],
      svg: (t) => (
        <>
          <Pop t={t} at={c.a_atas - 0.2} x={320} y={660} rot={-3}><Doc titulo="ATAS" corpo="ASSEMBLEIAS" /></Pop>
          <Pop t={t} at={c.a_boleto - 0.2} x={760} y={660} rot={3}><Doc titulo="BOLETO" corpo="CONDOMÍNIO" /></Pop>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Personagem t={t} x={340} y={FLOOR} s={0.76} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={60} item={<Fone />} />
          <Personagem t={t} x={760} y={FLOOR} s={0.76} v={VIS.B} flip seed={7} humor="neutro" olhar={0.6} braco={gesto(t, c.a_proprietario, 10, 60)} item={<Fone />} />
        </>
      ),
      html: (t) => <Etiqueta t={t} at={c.a_proprietario - 0.15} x={760} y={1470} texto="PROPRIETÁRIO" cor="white" size={38} />,
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="PEÇA AO DONO" cor="green" />,
    },
    {
      id: "11 por escrito", a: t11, b: t12, clima: "explicacao", vin: 0.78, push: 0.008, hits: [c.a_escrito], punch: [{ at: c.a_escrito, s: 1.05 }],
      svg: (t) => (
        <>
          <g transform="translate(540 640) scale(0.86)"><Pop t={t} at={t11} x={0} y={0}><Checklist t={t} w={880} titulo="RESPOSTA POR ESCRITO" itens={[{ k: "BARULHO", at: c.a_escrito - 0.25 }, { k: "BOMBA D'ÁGUA", at: c.a_escrito + 0.15 }, { k: "TAXA DO CONDOMÍNIO", at: c.a_escrito + 0.55 }]} /></Pop></g>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Personagem t={t} x={340} y={FLOOR} s={0.76} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, t11 + 0.1, 10, 95)} item={<Fone />} />
          <Personagem t={t} x={760} y={FLOOR} s={0.76} v={VIS.comprador} flip seed={2} humor="neutro" olhar={0.6} braco={60} item={<Fone />} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="UMA POR UMA" cor="green" />,
    },
    {
      id: "12 deixa de ser boato", a: t12, b: tFim, clima: "ganho", vin: 0.7, push: 0.01, hits: [c.d_reclamacao, c.d_boato], punch: [{ at: c.d_boato, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.9} />
          <Personagem t={t} x={340} y={FLOOR} s={0.8} v={VIS.comprador} seed={2} humor="feliz" olhar={0.5} braco={gesto(t, c.d_boato - 0.2, 10, 130)} />
          <Personagem t={t} x={750} y={FLOOR} s={0.8} v={VIS.A} flip seed={3} acentos={ac} humor="feliz" olhar={0.5} braco={60} item={<Prancheta s={0.9} />} />
        </>
      ),
      html: (t) => (<><Etiqueta t={t} at={c.d_reclamacao - 0.05} x={540} y={540} texto="RECLAMAÇÃO" cor="white" size={60} /><Carimbo t={t} at={c.d_boato - 0.35} x={540} y={730} texto="CONFERIDA" cor="green" size={84} rot={-4} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="O RESULTADO" cor="green" />,
      flash: c.d_boato,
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
