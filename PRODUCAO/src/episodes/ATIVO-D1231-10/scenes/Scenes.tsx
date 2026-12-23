import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { DS, F } from "../../../theme";
import {
  CamCartoon, Carimbo, Checklist, type Clima, Etiqueta, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto, pop,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D1231-10 — "O grupo da família" (grade 31/12/2026 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * A visita feliz → a foto cai no grupo FAMÍLIA → 12 opiniões em uma hora, cada uma com o seu dono → NINGUÉM VISITOU →
 * o cliente volta em dúvida e o grupo pergunta o que ele não sabe → falta informação → RESUMO DA VISITA em quatro linhas →
 * o próprio cliente explica no grupo. Situação ilustrativa; aplicativo genérico, sem marca.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

const INK = "#16181D";
/** Foto da sala: janela, sofá e abajur. */
const Foto: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <rect x={-210} y={-150} width={420} height={300} rx={14} fill="#E9E2D6" stroke={INK} strokeWidth={9} />
    <rect x={-186} y={-126} width={372} height={252} fill="#4A5160" />
    <rect x={-150} y={-100} width={150} height={104} fill="#8FA7B8" stroke={INK} strokeWidth={6} />
    <line x1={-75} y1={-100} x2={-75} y2={4} stroke={INK} strokeWidth={6} />
    <rect x={-186} y={84} width={372} height={42} fill="#6E3A2C" />
    <rect x={-60} y={28} width={210} height={66} rx={18} fill="#D7883A" stroke={INK} strokeWidth={6} />
    <rect x={-74} y={48} width={34} height={56} rx={12} fill="#B9712C" stroke={INK} strokeWidth={6} /><rect x={130} y={48} width={34} height={56} rx={12} fill="#B9712C" stroke={INK} strokeWidth={6} />
    <line x1={96} y1={-60} x2={96} y2={-20} stroke={INK} strokeWidth={6} /><path d="M66 -20 L82 -66 H110 L126 -20 Z" fill="#F4F4F2" stroke={INK} strokeWidth={6} />
  </g>
);
type Msg = { txt: string; at: number; cor?: "neg" | "verde" | "foto"; dir?: boolean };
/** Conversa em grupo genérica: cabeçalho FAMÍLIA e balões que entram na palavra. */
const Grupo: React.FC<{ t: number; y?: number; h?: number; msgs: Msg[]; passo?: number }> = ({ t, y = 415, h = 470, msgs, passo = 112 }) => (
  <g transform={`translate(190 ${y})`}>
    <rect width={700} height={h} rx={26} fill="#3A3F4A" stroke={INK} strokeWidth={9} />
    <path d="M0 26 a26 26 0 0 1 26 -26 h648 a26 26 0 0 1 26 26 v58 h-700 Z" fill="#2C3E66" stroke={INK} strokeWidth={9} />
    {[0, 1, 2].map((i) => <circle key={i} cx={52 + i * 30} cy={42} r={20} fill={["#D7883A", "#9A6444", "#E8B48C"][i]} stroke={INK} strokeWidth={5} />)}
    <text x={170} y={56} fontFamily={F.sans} fontWeight={800} fontSize={40} fill="#fff">FAMÍLIA</text>
    {msgs.map((m, i) => {
      const k = pop(t, m.at);
      if (k <= 0.001) return null;
      const w = Math.min(600, 64 + m.txt.length * 25);
      const x = m.dir ? 700 - 34 - w : 34;
      return (
        <g key={i} transform={`translate(${x} ${108 + i * passo}) scale(${0.6 + 0.4 * k})`} opacity={Math.min(1, k * 3)}>
          <rect width={w} height={86} rx={22} fill={m.cor === "verde" ? A.hex : m.cor === "neg" ? DS.cor.alerta.fundo : "#F4F4F2"} stroke={INK} strokeWidth={6} />
          <text x={w / 2} y={57} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={40} fill={m.cor === "verde" ? A.ink : m.cor === "neg" ? "#fff" : INK}>{m.txt}</text>
        </g>
      );
    })}
  </g>
);
/** Celular na mão do personagem. */
const Fone: React.FC = () => <g><rect x={-20} y={-36} width={40} height={70} rx={8} fill="#22252C" stroke={INK} strokeWidth={5} /><rect x={-13} y={-26} width={26} height={48} rx={3} fill="#8FA7B8" /></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_fotos - 0.7;
  const t3 = c.t_hora - 0.45;
  const t4 = c.t_caro - 0.75;
  const t5 = c.t_visitou - 0.75;
  const t6 = c.p_animado - 1.35;
  const t7 = c.p_responder - 0.8;
  const t8 = c.v_opiniao - 0.35;
  const t9 = c.a_visita - 0.75;
  const t10 = c.a_gostou - 0.6;
  const t11 = c.d_cliente - 0.55;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 a visita", a: 0, b: t2, clima: "ganho", vin: 0.78, push: 0.014, hits: [c.h_adorou], punch: [{ at: c.h_adorou, s: 1.07 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={960} p={pop(t, 0)} />
          <Pop t={t} at={-0.4} x={540} y={660}><Foto s={1.35} /></Pop>
          <Personagem t={t} x={340} y={FLOOR} s={0.76} v={VIS.comprador} seed={2} acentos={ac} humor="feliz" olhar={0.4} braco={gesto(t, c.h_adorou - 0.3, 10, 130)} bracoE={-gesto(t, c.h_adorou - 0.3, 10, 130)} />
          <Personagem t={t} x={760} y={FLOOR} s={0.76} v={VIS.A} flip humor="feliz" olhar={-0.5} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.h_adorou - 0.1} x={540} y={1470} texto="ADOREI!" cor="green" size={70} rot={-4} />,
      selo: (t) => <Selo t={t} at={0.05} texto="NA VISITA" cor="green" />,
    },
    {
      id: "2 no grupo", a: t2, b: t3, clima: "evento", vin: 0.8, push: 0.012, hits: [c.h_familia], punch: [{ at: c.h_familia, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Grupo t={t} msgs={[]} />
          <Pop t={t} at={c.h_fotos - 0.2} x={640} y={690}><Foto s={0.92} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.76} v={VIS.comprador} seed={2} acentos={ac} humor="feliz" braco={gesto(t, t2 + 0.1, 10, 95)} item={<Fone />} />
        </>
      ),
      html: (t) => <Etiqueta t={t} at={c.h_familia - 0.15} x={540} y={1470} texto="O QUE VOCÊS ACHAM?" cor="white" size={46} />,
      selo: (t) => <Selo t={t} at={t2 + 0.05} texto="DEPOIS DA VISITA" />,
    },
    {
      id: "3 doze opiniões", a: t3, b: t4, clima: "conflito", vin: 0.82, push: 0.014, hits: [c.t_doze], punch: [{ at: c.t_doze, s: 1.08 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          {Array.from({ length: 12 }, (_, i) => {
            const at = t3 + 0.12 + i * 0.09;
            const x = 270 + (i % 4) * 180; const y = 500 + Math.floor(i / 4) * 150;
            return <Pop key={i} t={t} at={at} x={x} y={y}><path d="M-68 -48 h136 a20 20 0 0 1 20 20 v50 a20 20 0 0 1 -20 20 h-90 l-30 30 v-30 h-16 a20 20 0 0 1 -20 -20 v-50 a20 20 0 0 1 20 -20 Z" fill={i % 3 === 1 ? "#E9E2D6" : "#F4F4F2"} stroke={INK} strokeWidth={7} /><line x1={-52} y1={-16} x2={50} y2={-16} stroke="#7A8494" strokeWidth={10} strokeLinecap="round" /><line x1={-52} y1={12} x2={20 - (i % 3) * 16} y2={12} stroke="#7A8494" strokeWidth={10} strokeLinecap="round" /></Pop>;
          })}
          <Personagem t={t} x={540} y={FLOOR} s={0.76} v={VIS.comprador} seed={2} acentos={ac} humor="espanto" braco={95} item={<Fone />} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.t_doze - 0.1} x={540} y={1470} texto="12 OPINIÕES" cor="red" size={66} rot={-4} />,
      selo: (t) => <Selo t={t} at={t3 + 0.05} texto="UMA HORA DEPOIS" cor="red" />,
    },
    {
      id: "4 cada um com a sua", a: t4, b: t5, clima: "conflito", vin: 0.84, push: 0.012, hits: [c.t_caro, c.t_longe, c.t_melhor], punch: [{ at: c.t_longe, s: 1.04 }, { at: c.t_melhor, s: 1.07 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={1000} p={0.85} />
          <Grupo t={t} msgs={[{ txt: "ACHEI CARO", at: c.t_caro - 0.15, cor: "neg" }, { txt: "É MUITO LONGE", at: c.t_longe - 0.15, cor: "neg" }, { txt: "CONHEÇO UM MELHOR", at: c.t_melhor - 0.15, cor: "neg" }]} />
          <Personagem t={t} x={250} y={FLOOR} s={0.68} v={{ ...VIS.comprador, terno: "#6E3A2C", sombraTerno: "#572D22", camisa: "#6E3A2C", cabelo: "#8C8C8C" }} seed={6} humor={t > c.t_caro - 0.2 ? "bravo" : "neutro"} braco={gesto(t, c.t_caro - 0.2, 10, 120)} />
          <Personagem t={t} x={540} y={FLOOR} s={0.68} v={VIS.B} seed={4} humor={t > c.t_longe - 0.2 ? "bravo" : "neutro"} braco={gesto(t, c.t_longe - 0.2, 10, 120)} />
          <Personagem t={t} x={830} y={FLOOR} s={0.68} v={VIS.lider} seed={5} flip humor={t > c.t_melhor - 0.2 ? "feliz" : "neutro"} braco={gesto(t, c.t_melhor - 0.2, 10, 120)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="TODO MUNDO OPINA" cor="red" />,
    },
    {
      id: "5 ninguém visitou", a: t5, b: t6, clima: "tensao", vin: 0.84, push: 0.014, hits: [c.t_visitou], punch: [{ at: c.t_visitou, s: 1.07 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={700} p={0.7} />
          <g transform="translate(540 690)"><Foto s={1.3} /></g>
          <Personagem t={t} x={540} y={FLOOR} s={0.76} v={VIS.comprador} seed={2} acentos={ac} humor="triste" braco={95} item={<Fone />} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.t_visitou - 0.12} x={540} y={680} texto="NINGUÉM VISITOU" cor="red" size={70} rot={-6} />,
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="E O DETALHE" cor="red" />,
    },
    {
      id: "6 animado e em dúvida", a: t6, b: t7, clima: "dilema", vin: 0.8, push: 0.014, hits: [c.p_animado, c.p_duvida], punch: [{ at: c.p_duvida, s: 1.07 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.comprador} seed={2} acentos={ac} humor={t > c.p_duvida - 0.45 ? "triste" : "feliz"} braco={t > c.p_duvida - 0.45 ? 10 : 110} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={t6 + 0.15} x={540} y={540} texto="SAIU ANIMADO" cor="green" size={56} />
          <Etiqueta t={t} at={c.p_duvida - 0.15} x={540} y={740} texto="VOLTOU EM DÚVIDA" cor="red" size={56} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t6 + 0.05} texto="O CLIENTE" />,
    },
    {
      id: "7 não sabe responder", a: t7, b: t8, clima: "conflito", vin: 0.82, push: 0.012, hits: [c.p_responder, c.p_fotos], punch: [{ at: c.p_fotos, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Grupo t={t} msgs={[{ txt: "E O CONDOMÍNIO?", at: t7 + 0.1 }, { txt: "TEM VAGA?", at: t7 + 0.45 }, { txt: "...", at: c.p_responder - 0.1, dir: true }]} />
          <Personagem t={t} x={540} y={FLOOR} s={0.76} v={VIS.comprador} seed={2} acentos={ac} humor="espanto" braco={95} item={<Fone />} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.p_fotos - 0.1} x={540} y={1470} texto="SÓ TINHA AS FOTOS" cor="red" size={54} rot={-3} />,
      selo: (t) => <Selo t={t} at={t7 + 0.05} texto="NO GRUPO" cor="red" />,
    },
    {
      id: "8 falta informação", a: t8, b: t9, clima: "dilema", vin: 0.8, push: 0.012, hits: [c.v_falta, c.v_informacao], punch: [{ at: c.v_informacao, s: 1.07 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Grupo t={t} msgs={[{ txt: "ACHEI CARO", at: t8, cor: "neg" }, { txt: "É MUITO LONGE", at: t8 + 0.1, cor: "neg" }]} />
          <Personagem t={t} x={540} y={FLOOR} s={0.76} v={VIS.A} acentos={ac} humor="neutro" braco={gesto(t, c.v_falta - 0.3, 10, 140)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.v_informacao - 0.12} x={540} y={805} texto="FALTA INFORMAÇÃO" cor="green" size={56} rot={-3} />,
      selo: (t) => <Selo t={t} at={t8 + 0.05} texto="A VIRADA" cor="green" />,
    },
    {
      id: "9 o resumo", a: t9, b: t10, clima: "explicacao", vin: 0.78, push: 0.012, hits: [c.a_resumo], punch: [{ at: c.a_resumo, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={960} p={0.85} />
          <Pop t={t} at={c.a_visita - 0.3} x={540} y={670}><Foto s={1.15} /></Pop>
          <Personagem t={t} x={330} y={FLOOR} s={0.76} v={VIS.A} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, c.a_resumo - 0.4, 10, 95)} item={<Fone />} />
          <Personagem t={t} x={770} y={FLOOR} s={0.76} v={VIS.comprador} flip seed={2} humor={t > c.a_resumo ? "feliz" : "neutro"} olhar={-0.6} braco={60} item={<Fone />} />
        </>
      ),
      html: (t) => <Etiqueta t={t} at={c.a_resumo - 0.15} x={540} y={1470} texto="PRONTO PARA ENCAMINHAR" cor="green" size={44} />,
      selo: (t) => <Selo t={t} at={t9 + 0.05} texto="O MÉTODO" cor="green" />,
    },
    {
      id: "10 quatro linhas", a: t10, b: t11, clima: "explicacao", vin: 0.78, push: 0.01, hits: [c.a_gostou, c.a_preco, c.a_localizacao, c.a_conferir], punch: [{ at: c.a_conferir, s: 1.04 }],
      svg: (t) => (
        <>
          <g transform="translate(540 660)"><Foto s={1.25} /></g>
          <g transform="translate(540 1345) scale(0.76)">
            <Pop t={t} at={t10 + 0.05} x={0} y={0}>
              <Checklist t={t} w={880} titulo="RESUMO DA VISITA" itens={[
                { k: "O QUE ELE MAIS GOSTOU", at: c.a_gostou - 0.05 },
                { k: "O PREÇO", at: c.a_preco - 0.05 },
                { k: "A LOCALIZAÇÃO", at: c.a_localizacao - 0.05 },
                { k: "O QUE FALTA CONFERIR", at: c.a_conferir - 0.05 },
              ]} />
            </Pop>
          </g>
        </>
      ),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="O MÉTODO" cor="green" />,
    },
    {
      id: "11 ele explica", a: t11, b: tFim, clima: "ganho", vin: 0.7, push: 0.01, hits: [c.d_explicar, c.d_gostou], punch: [{ at: c.d_gostou, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.9} />
          <Grupo t={t} msgs={[{ txt: "E O CONDOMÍNIO?", at: t11 }, { txt: "ESTÁ NO RESUMO", at: c.d_explicar - 0.2, cor: "verde", dir: true }, { txt: "GOSTEI POR ISTO", at: c.d_gostou - 0.2, cor: "verde", dir: true }]} />
          <Personagem t={t} x={540} y={FLOOR} s={0.76} v={VIS.comprador} seed={2} acentos={ac} humor="feliz" braco={gesto(t, t11 + 0.1, 10, 95)} item={<Fone />} />
        </>
      ),
      html: (t) => <Etiqueta t={t} at={c.d_gostou - 0.1} x={540} y={1470} texto="ELE MESMO EXPLICA" cor="green" size={48} />,
      selo: (t) => <Selo t={t} at={t11 + 0.05} texto="O RESULTADO" cor="green" />,
      flash: c.d_gostou,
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
