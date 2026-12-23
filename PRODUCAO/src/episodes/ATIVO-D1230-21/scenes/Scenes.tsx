import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { C, F } from "../../../theme";
import {
  CamCartoon, Carimbo, Checklist, type Clima, Etiqueta, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto, pop,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D1230-21 — "O cliente era você" (grade 30/12/2026 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * O relógio corre e o corretor não sabe quanto demora → a agenda cheia de vistos × o cliente esperando com a pergunta sem
 * resposta → o cliente oculto na loja, anotando → SEJA O CLIENTE → um amigo manda mensagem uma vez por mês → checklist ANOTE →
 * o corretor vê o que o cliente sente. Celulares e loja genéricos, sem marca; personagens ilustrativos.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

const INK = "#16181D";
/** Relógio de parede; ponteiro corre com `t`. */
const RelogioC: React.FC<{ x: number; y: number; s?: number; t: number; vel?: number }> = ({ x, y, s = 1, t, vel = 90 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeLinecap="round">
    <circle r={120} fill="#F4F4F2" strokeWidth={12} />
    {Array.from({ length: 12 }, (_, i) => <line key={i} x1={0} y1={-102} x2={0} y2={-88} strokeWidth={7} transform={`rotate(${i * 30})`} />)}
    <line x1={0} y1={0} x2={0} y2={-52} strokeWidth={13} transform={`rotate(${(t * vel) / 12})`} />
    <line x1={0} y1={0} x2={0} y2={-82} strokeWidth={9} stroke={C.warn} transform={`rotate(${t * vel})`} />
    <circle r={10} fill={INK} />
  </g>
);
/** Celular genérico na mão ou no cenário; `n` = nº de balões do cliente, `resp` = resposta em verde. */
const FoneC: React.FC<{ x: number; y: number; s?: number; n?: number; resp?: boolean }> = ({ x, y, s = 1, n = 0, resp = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-110} y={-190} width={220} height={380} rx={30} fill="#22252C" stroke={INK} strokeWidth={8} />
    <rect x={-90} y={-160} width={180} height={320} rx={14} fill="#3A3F4A" />
    {Array.from({ length: n }, (_, i) => <rect key={i} x={-74} y={-138 + i * 62} width={116 - (i % 2) * 24} height={44} rx={14} fill="#E9E2D6" />)}
    {resp ? <rect x={-26} y={-138 + n * 62} width={100} height={44} rx={14} fill={A.hex} /> : null}
  </g>
);
/** Agenda aberta com linhas. */
const AgendaC: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <rect x={-150} y={-120} width={300} height={240} rx={14} fill="#E9E2D6" stroke={INK} strokeWidth={8} />
    <rect x={-150} y={-120} width={300} height={56} rx={14} fill="#2C3E66" stroke={INK} strokeWidth={8} />
    {[0, 1, 2].map((i) => <g key={i}><rect x={-124} y={-38 + i * 48} width={32} height={32} rx={6} fill={A.hex} stroke={INK} strokeWidth={4} /><rect x={-76} y={-30 + i * 48} width={180 - i * 30} height={16} rx={8} fill="#7A8494" /></g>)}
    <text x={0} y={-80} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={34} fill="#fff">AGENDA</text>
  </g>
);
/** Prancheta de anotações. */
const Prancheta: React.FC = () => (
  <g><rect x={-34} y={-44} width={68} height={88} rx={6} fill="#E9E2D6" stroke={INK} strokeWidth={5} /><rect x={-14} y={-52} width={28} height={16} rx={4} fill="#7A8494" stroke={INK} strokeWidth={4} />{[-18, 0, 18].map((y) => <line key={y} x1={-20} y1={y} x2={20} y2={y} stroke="#7A8494" strokeWidth={5} />)}</g>
);
/** Fachada de loja com toldo. */
const Loja: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={7}>
    <rect x={-190} y={-400} width={380} height={400} fill="#4A5160" />
    <rect x={-150} y={-230} width={150} height={150} fill="#8FA7B8" />
    <rect x={40} y={-250} width={110} height={250} fill="#6E3A2C" />
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${-210 + i * 84} -330 h84 v50 a42 30 0 0 1 -84 0 Z`} fill={i % 2 ? "#F4F4F2" : "#2C3E66"} />)}
  </g>
);

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const tA = c.t_agenda - 1.7;
  const tA2 = c.t_esperando - 0.7;
  const tB = c.p_lojas - 0.35;
  const tB2 = c.p_compra - 0.3;
  const tC = c.v_conhecer - 1.4;
  const tD = c.a_mes - 0.8;
  const tD2 = c.a_anote - 0.35;
  const tE = c.d_conversa - 0.45;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 quanto tempo", a: 0, b: tA, clima: "conflito", vin: 0.82, push: 0.012, hits: [c.h_tempo, c.h_sabe], punch: [{ at: c.h_sabe, s: 1.07 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={pop(t, 0)} />
          <RelogioC x={540} y={670} s={1.5} t={t} vel={150} />
          <Personagem t={t} x={540} y={FLOOR} s={0.76} v={VIS.A} acentos={ac} humor={t > c.h_sabe - 0.9 ? "espanto" : "neutro"} braco={gesto(t, c.h_responder - 0.3, 10, 120)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.h_sabe - 0.1} x={540} y={1470} texto="VOCÊ NÃO SABE" cor="red" size={60} rot={-4} />,
      selo: (t) => <Selo t={t} at={0.1} texto="QUANTO TEMPO?" />,
    },
    {
      id: "2 a agenda", a: tA, b: tA2, clima: "explica", vin: 0.8, push: 0.012, hits: [c.t_agenda],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Pop t={t} at={tA + 0.1} x={540} y={680}><AgendaC s={1.25} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.76} v={VIS.A} acentos={ac} humor="feliz" />
        </>
      ),
      html: (t) => <Etiqueta t={t} at={c.t_agenda - 0.15} x={540} y={1470} texto="TUDO EM DIA, PARECE" cor="white" size={42} />,
      selo: (t) => <Selo t={t} at={tA + 0.05} texto="O QUE VOCÊ VÊ" />,
    },
    {
      id: "3 o cliente", a: tA2, b: tB, clima: "conflito", vin: 0.84, push: 0.014, hits: [c.t_esperando, c.t_pergunta, c.t_preco], punch: [{ at: c.t_preco, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <FoneC x={790} y={1330} s={0.95} n={t > c.t_pergunta ? 3 : t > c.t_esperando ? 2 : 1} />
          <Personagem t={t} x={350} y={FLOOR} s={0.76} v={VIS.comprador} seed={2} acentos={ac} humor={t > c.t_pergunta ? "bravo" : "triste"} olhar={0.6} braco={gesto(t, c.t_esperando - 0.3, 10, 60)} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.t_esperando - 0.15} x={540} y={540} texto="ESPERANDO" cor="white" size={46} />
          <Etiqueta t={t} at={c.t_pergunta - 0.15} x={540} y={675} texto="PERGUNTA SEM RESPOSTA" cor="red" size={46} />
          <Etiqueta t={t} at={c.t_preco - 0.15} x={540} y={810} texto="ANÚNCIO SEM PREÇO" cor="red" size={46} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tA2 + 0.05} texto="DO OUTRO LADO" cor="red" />,
    },
    {
      id: "4 a loja", a: tB, b: tB2, clima: "evento", vin: 0.8, push: 0.012, hits: [c.p_oculto], punch: [{ at: c.p_oculto, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={960} p={0.85} />
          <Loja x={690} y={FLOOR} />
          <Personagem t={t} x={300} y={FLOOR} s={0.76} v={VIS.lider} seed={5} acentos={ac} humor="neutro" olhar={0.6} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.p_oculto - 0.1} x={540} y={640} texto="CLIENTE OCULTO" cor="green" size={62} rot={-3} />,
      selo: (t) => <Selo t={t} at={tB + 0.05} texto="NAS LOJAS" />,
    },
    {
      id: "5 anota tudo", a: tB2, b: tC, clima: "explica", vin: 0.8, push: 0.014, hits: [c.p_compra, c.p_anota], punch: [{ at: c.p_anota, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Personagem t={t} x={360} y={FLOOR} s={0.76} v={VIS.lider} seed={5} acentos={ac} humor="neutro" olhar={0.6} braco={gesto(t, c.p_anota - 0.4, 10, 80)} item={t > c.p_anota - 0.4 ? <Prancheta /> : undefined} />
          <Personagem t={t} x={760} y={FLOOR} s={0.76} v={VIS.B} flip seed={4} humor="feliz" olhar={-0.5} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.p_compra - 0.15} x={540} y={500} texto="COMPRA COMO QUALQUER UM" cor="white" size={42} />
          <Etiqueta t={t} at={c.p_anota - 0.15} x={540} y={660} texto="E ANOTA TUDO" cor="green" size={50} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tB2 + 0.05} texto="COMO FUNCIONA" />,
    },
    {
      id: "6 a virada", a: tC, b: tD, clima: "dilema", vin: 0.8, push: 0.012, hits: [c.v_conhecer, c.v_atendido], punch: [{ at: c.v_atendido, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <FoneC x={790} y={1330} s={0.95} n={2} />
          <Personagem t={t} x={360} y={FLOOR} s={0.76} v={VIS.A} acentos={ac} humor={t > c.v_atendido - 0.2 ? "espanto" : "neutro"} olhar={0.6} braco={gesto(t, c.v_conhecer - 0.3, 10, 70)} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={tC + 0.3} x={540} y={490} texto="QUER CONHECER O SEU ATENDIMENTO?" cor="white" size={40} />
          <Carimbo t={t} at={c.v_atendido - 0.1} x={540} y={680} texto="SEJA O CLIENTE" cor="green" size={64} rot={-3} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tC + 0.05} texto="A VIRADA" cor="green" />,
    },
    {
      id: "7 o amigo", a: tD, b: tD2, clima: "explicacao", vin: 0.78, push: 0.012, hits: [c.a_mes, c.a_mensagem, c.a_horario], punch: [{ at: c.a_mensagem, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <FoneC x={790} y={1330} s={0.95} n={t > c.a_mensagem ? 1 : 0} />
          <Personagem t={t} x={360} y={FLOOR} s={0.76} v={VIS.B} seed={4} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, c.a_amigo - 0.3, 10, 70)} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.a_mes - 0.15} x={540} y={480} texto="1 VEZ POR MÊS" cor="green" size={50} />
          <Etiqueta t={t} at={c.a_mensagem - 0.15} x={540} y={630} texto="UM AMIGO CHAMA NO SEU ANÚNCIO" cor="white" size={40} />
          <Etiqueta t={t} at={c.a_horario - 0.15} x={540} y={780} texto="EM QUALQUER HORÁRIO" cor="white" size={40} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tD + 0.05} texto="O MÉTODO" cor="green" />,
    },
    {
      id: "8 anote", a: tD2, b: tE, clima: "explicacao", vin: 0.78, push: 0.01, hits: [c.a_tempo, c.a_respondido, c.a_resposta], punch: [{ at: c.a_resposta, s: 1.04 }],
      svg: (t) => (
        <>
          <RelogioC x={540} y={650} s={1.1} t={t} vel={150} />
          <g transform="translate(540 1345) scale(0.7)">
            <Pop t={t} at={tD2 + 0.1} x={0} y={0}>
              <Checklist t={t} w={860} titulo="ANOTE" itens={[
                { k: "QUANTO TEMPO LEVOU", at: c.a_tempo - 0.05 },
                { k: "O QUE FOI RESPONDIDO", at: c.a_respondido - 0.05 },
                { k: "O QUE FICOU SEM RESPOSTA", at: c.a_resposta - 0.05 },
              ]} />
            </Pop>
          </g>
        </>
      ),
      selo: (t) => <Selo t={t} at={tD2 + 0.05} texto="O MÉTODO" cor="green" />,
    },
    {
      id: "9 o que ele sente", a: tE, b: tFim, clima: "ganho", vin: 0.7, push: 0.01, hits: [c.d_conversa, c.d_sente], punch: [{ at: c.d_sente, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.9} />
          <Personagem t={t} x={310} y={FLOOR} s={0.76} v={VIS.A} acentos={ac} humor="feliz" olhar={0.5} />
          <FoneC x={560} y={1350} s={0.75} n={2} resp={t > c.d_conversa} />
          <Personagem t={t} x={810} y={FLOOR} s={0.76} v={VIS.comprador} flip seed={2} humor={t > c.d_sente - 0.4 ? "feliz" : "neutro"} olhar={-0.5} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.d_conversa - 0.15} x={540} y={500} texto="UMA CONVERSA" cor="white" size={44} />
          <Carimbo t={t} at={c.d_sente - 0.1} x={540} y={690} texto="VOCÊ VÊ O QUE ELE SENTE" cor="green" size={50} rot={-3} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tE + 0.05} texto="O RESULTADO" cor="green" />,
      flash: c.d_sente,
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
