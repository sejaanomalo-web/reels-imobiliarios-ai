import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { prog } from "../../../lib/anim";
import { F } from "../../../theme";
import {
  CamCartoon, Carimbo, Checklist, type Clima, Etiqueta, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto, pop,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0101-10 — "O caminhão na portaria" (grade 01/01/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * O caminhão chega → o porteiro barra → sofá na calçada → a placa SEG A SEX → outra viagem, a ligação → a chegada que ninguém
 * combinou → ANTES DA CHAVE em três linhas → no dia marcado, o caminhão entra. Situação ilustrativa; o porteiro cumpre a regra.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

const INK = "#16181D";
/** Prédio com portaria. */
export const Edificio: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-470} width={300} height={470} fill="#4A5160" stroke={INK} strokeWidth={9} />
    {[0, 1, 2].map((l) => [0, 1, 2].map((k) => <rect key={`${l}${k}`} x={-116 + k * 84} y={-436 + l * 98} width={62} height={62} fill={(l + k) % 3 === 0 ? "#E9E2D6" : "#8FA7B8"} stroke={INK} strokeWidth={6} />))}
    <rect x={-170} y={-160} width={340} height={26} fill="#2C3E66" stroke={INK} strokeWidth={7} />
    <rect x={-52} y={-134} width={104} height={134} fill="#22252C" stroke={INK} strokeWidth={7} /><line x1={0} y1={-134} x2={0} y2={0} stroke="#8FA7B8" strokeWidth={5} />
  </g>
);
/** Caminhão de mudança visto de lado; rodas giram com o deslocamento. */
export const Caminhao: React.FC<{ x: number; y: number; s?: number; roda?: number }> = ({ x, y, s = 1, roda = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-250} y={-250} width={330} height={200} rx={10} fill="#D7883A" stroke={INK} strokeWidth={9} />
    <text x={-85} y={-130} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={54} fill="#fff" stroke={INK} strokeWidth={9} paintOrder="stroke">MUDANÇA</text>
    <path d="M80 -200 h90 q22 0 32 24 l36 66 v60 h-158 Z" fill="#E9E2D6" stroke={INK} strokeWidth={9} strokeLinejoin="round" /><path d="M104 -176 h60 q10 0 16 14 l22 44 h-98 Z" fill="#8FA7B8" stroke={INK} strokeWidth={6} />
    <rect x={-262} y={-56} width={508} height={24} fill="#3A3F4A" stroke={INK} strokeWidth={7} />
    {[-160, 150].map((k) => <g key={k} transform={`translate(${k} -28) rotate(${roda})`}><circle r={42} fill="#22252C" stroke={INK} strokeWidth={8} /><circle r={16} fill="#B8BDC6" /><line x1={-16} y1={0} x2={16} y2={0} stroke={INK} strokeWidth={5} /></g>)}
  </g>
);
const Sofa: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}><rect x={-120} y={-96} width={240} height={76} rx={20} fill="#6E3A2C" stroke={INK} strokeWidth={8} /><rect x={-104} y={-58} width={208} height={46} rx={12} fill="#9A6444" stroke={INK} strokeWidth={7} /><rect x={-142} y={-72} width={42} height={66} rx={14} fill="#6E3A2C" stroke={INK} strokeWidth={8} /><rect x={100} y={-72} width={42} height={66} rx={14} fill="#6E3A2C" stroke={INK} strokeWidth={8} /><line x1={-96} y1={-6} x2={-96} y2={8} stroke={INK} strokeWidth={10} /><line x1={96} y1={-6} x2={96} y2={8} stroke={INK} strokeWidth={10} /></g>
);
const Caixa: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x} ${y})`}><rect x={-46} y={-72} width={92} height={72} fill="#D9A27B" stroke={INK} strokeWidth={7} /><line x1={0} y1={-72} x2={0} y2={-40} stroke={INK} strokeWidth={9} /></g>;
const Fone: React.FC = () => <g><rect x={-20} y={-36} width={40} height={70} rx={8} fill="#22252C" stroke={INK} strokeWidth={5} /><rect x={-13} y={-26} width={26} height={48} rx={3} fill="#8FA7B8" /></g>;
const ChaveMao: React.FC = () => <g stroke={A.hex} strokeWidth={9} fill="none" strokeLinecap="round"><circle cx={0} cy={-22} r={15} /><path d="M0 -7 v44 M0 20 h14 M0 34 h14" /></g>;
/** Placa da portaria com a regra; as duas linhas entram na palavra. */
const Placa: React.FC<{ t: number; a1: number; a2: number }> = ({ t, a1, a2 }) => (
  <g>
    <rect x={-330} y={-190} width={660} height={380} rx={22} fill="#F4F4F2" stroke={INK} strokeWidth={10} />
    <path d="M-330 -168 a22 22 0 0 1 22 -22 h616 a22 22 0 0 1 22 22 v72 h-660 Z" fill="#2C3E66" stroke={INK} strokeWidth={10} />
    <text y={-122} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={54} fill="#fff">MUDANÇAS</text>
    {[["SEGUNDA A SEXTA", a1], ["COM HORÁRIO MARCADO", a2]].map(([k, at], i) => { const p = pop(t, at as number); return p > 0.01 ? <text key={i} y={6 + i * 104} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={i ? 48 : 60} fill={INK} opacity={Math.min(1, p * 3)}>{k}</text> : null; })}
  </g>
);
export const PORTEIRO = { ...VIS.lider, terno: "#2C3E66", sombraTerno: "#22314F", gravata: "#22252C", pele: "#9A6444", cabelo: "#151012" };

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_porteiro - 0.55;
  const t3 = c.t_sabado - 0.75;
  const t4 = c.t_mudanca - 0.75;
  const t5 = c.p_viagem - 1.15;
  const t6 = c.p_primeiro - 0.7;
  const t7 = c.v_venda - 0.4;
  const t8 = c.v_chegada - 0.5;
  const t9 = c.a_entregar - 0.65;
  const t10 = c.a_horarios - 0.95;
  const t11 = c.d_primeiro - 0.45;
  const tFim = c.cta_quer - 0.05;
  const CH = 850;
  return [
    {
      id: "1 o caminhão chega", a: 0, b: t2, clima: "evento", vin: 0.8, push: 0.014, hits: [c.h_caminhao], punch: [{ at: c.h_caminhao, s: 1.05 }],
      svg: (t) => { const x = 420 - 560 * (1 - prog(t, -0.5, 0.9)); return (
        <>
          <Edificio x={830} y={CH} s={0.9} />
          <line x1={60} y1={CH} x2={1020} y2={CH} stroke={INK} strokeWidth={12} />
          <Caminhao x={x} y={CH} s={1.05} roda={x * 1.4} />
          <Personagem t={t} x={540} y={FLOOR} s={0.76} v={VIS.comprador} seed={2} acentos={ac} humor="feliz" braco={gesto(t, 0.1, 10, 130)} item={<ChaveMao />} />
        </>
      ); },
      selo: (t) => <Selo t={t} at={0.05} texto="DIA DA MUDANÇA" cor="green" />,
    },
    {
      id: "2 o porteiro barra", a: t2, b: t3, clima: "conflito", vin: 0.82, push: 0.014, hits: [c.h_porteiro, c.h_subir], punch: [{ at: c.h_subir, s: 1.08 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={960} p={0.85} />
          <Edificio x={540} y={CH + 20} s={0.95} />
          <Personagem t={t} x={360} y={FLOOR} s={0.76} v={PORTEIRO} seed={5} humor="neutro" olhar={0.6} braco={gesto(t, c.h_porteiro - 0.2, 10, 92)} />
          <Personagem t={t} x={780} y={FLOOR} s={0.76} v={VIS.comprador} flip seed={2} acentos={ac} humor="espanto" olhar={-0.6} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.h_subir - 0.12} x={540} y={620} texto="NÃO SOBE" cor="red" size={92} rot={-6} />,
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="NA PORTARIA" cor="red" />,
    },
    {
      id: "3 na calçada", a: t3, b: t4, clima: "tensao", vin: 0.82, push: 0.012, hits: [c.t_chave, c.t_sofa], punch: [{ at: c.t_sofa, s: 1.06 }],
      svg: (t) => (
        <>
          <Caminhao x={560} y={CH - 20} s={1.12} />
          <line x1={60} y1={CH - 20} x2={1020} y2={CH - 20} stroke={INK} strokeWidth={12} />
          <Holofote x={540} chao={FLOOR} w={1000} p={0.85} />
          {[0, 1, 2].map((i) => <Personagem key={i} t={t} x={610 + i * 145} y={FLOOR - 70} s={0.56} v={{ ...VIS.B, terno: "#3A3F4A", sombraTerno: "#2E323B", camisa: "#3A3F4A" }} seed={7 + i} humor="neutro" braco={8} />)}
          <Pop t={t} at={c.t_sofa - 0.15} x={690} y={FLOOR + 6}><Sofa s={1.1} /></Pop>
          <Pop t={t} at={c.t_sofa + 0.15} x={890} y={FLOOR + 6}><Caixa x={0} y={0} /></Pop>
          <Personagem t={t} x={270} y={FLOOR} s={0.78} v={VIS.comprador} seed={2} acentos={ac} humor="triste" olhar={0.6} braco={gesto(t, c.t_chave - 0.3, 10, 95)} item={<ChaveMao />} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t3 + 0.05} texto="SÁBADO À TARDE" />,
    },
    {
      id: "4 a placa", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.012, hits: [c.t_sexta, c.t_horario], punch: [{ at: c.t_horario, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Pop t={t} at={t4 + 0.05} x={540} y={680}><Placa t={t} a1={c.t_sexta - 0.9} a2={c.t_horario - 0.2} /></Pop>
          <Personagem t={t} x={360} y={FLOOR} s={0.76} v={PORTEIRO} seed={5} humor="neutro" olhar={0.4} braco={gesto(t, t4 + 0.2, 10, 150)} />
          <Personagem t={t} x={780} y={FLOOR} s={0.76} v={VIS.comprador} flip seed={2} acentos={ac} humor="triste" olhar={-0.4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t4 + 0.05} texto="A REGRA DO PRÉDIO" />,
    },
    {
      id: "5 outra viagem", a: t5, b: t6, clima: "conflito", vin: 0.82, push: 0.012, hits: [c.p_viagem], punch: [{ at: c.p_viagem, s: 1.06 }],
      svg: (t) => { const x = 560 + 420 * prog(t, c.p_viagem + 0.1, 1.2); return (
        <>
          <line x1={60} y1={CH - 20} x2={1020} y2={CH - 20} stroke={INK} strokeWidth={12} />
          <Caminhao x={x} y={CH - 20} s={1.12} roda={x * 1.4} />
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.76} v={VIS.comprador} seed={2} acentos={ac} humor="triste" />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.p_viagem - 0.12} x={540} y={1470} texto="+ 1 VIAGEM" cor="red" size={66} rot={-4} />,
      selo: (t) => <Selo t={t} at={t5 + 0.05} texto="O CUSTO" cor="red" />,
    },
    {
      id: "6 ligou para o corretor", a: t6, b: t7, clima: "evento", vin: 0.82, push: 0.012, hits: [c.p_ligou], punch: [{ at: c.p_ligou, s: 1.07 }],
      svg: (t) => (
        <>
          <Holofote x={300} chao={FLOOR} w={520} p={0.85} /><Holofote x={790} chao={FLOOR} w={520} p={0.85} />
          <g transform="translate(540 660)">
            {[0, 1, 2].map((i) => { const k = ((t * 0.9 + i / 3) % 1); return <circle key={i} r={110 + 130 * k} fill="none" stroke="#F4F4F2" strokeWidth={8} opacity={(1 - k) * 0.7 * prog(t, c.p_ligou - 0.3, 0.2)} />; })}
            <g transform={`rotate(${t > c.p_ligou - 0.3 ? 7 * Math.sin(t * 34) : 0})`}><rect x={-86} y={-150} width={172} height={300} rx={28} fill="#22252C" stroke={INK} strokeWidth={10} /><rect x={-68} y={-122} width={136} height={240} rx={10} fill="#2C3E66" /><circle cy={-52} r={19} fill="#F4F4F2" /><path d="M-36 6 q0 -34 36 -34 q36 0 36 34 Z" fill="#F4F4F2" /><text y={38} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={25} fill="#fff">CLIENTE</text><circle cy={80} r={27} fill={A.hex} /><path d="M-13 76 q13 -13 26 0 l-3 8 l-7 -2 v-4 q-3 -1 -6 0 v4 l-7 2 Z" fill={INK} /></g>
          </g>
          <Personagem t={t} x={290} y={FLOOR} s={0.76} v={VIS.comprador} seed={2} acentos={ac} humor="bravo" olhar={0.6} braco={60} item={<Fone />} />
          <Personagem t={t} x={790} y={FLOOR} s={0.76} v={VIS.A} flip humor={t > c.p_ligou ? "espanto" : "feliz"} olhar={-0.6} braco={gesto(t, c.p_ligou, 10, 60)} item={<Fone />} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t6 + 0.05} texto="PRIMEIRO DIA" cor="red" />,
    },
    {
      id: "7 venda pronta", a: t7, b: t8, clima: "ganho", vin: 0.8, push: 0.012, hits: [c.v_venda],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={900} p={0.85} /><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, t7 + 0.05, 10, 120)} item={<ChaveMao />} /></>),
      html: (t) => <Etiqueta t={t} at={c.v_venda - 0.1} x={540} y={600} texto="VENDA: PRONTA" cor="green" size={60} />,
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="A VIRADA" cor="green" />,
    },
    {
      id: "8 a chegada", a: t8, b: t9, clima: "tensao", vin: 0.82, push: 0.014, hits: [c.v_chegada, c.v_combinado], punch: [{ at: c.v_combinado, s: 1.07 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={900} p={0.85} /><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} acentos={ac} humor="triste" braco={10} /></>),
      html: (t) => (<><Etiqueta t={t} at={t8} x={540} y={560} texto="VENDA: PRONTA" cor="green" size={50} /><Etiqueta t={t} at={c.v_chegada - 0.1} x={540} y={740} texto="CHEGADA: ???" cor="red" size={64} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="A VIRADA" cor="red" />,
    },
    {
      id: "9 antes da chave", a: t9, b: t10, clima: "explicacao", vin: 0.78, push: 0.012, hits: [c.a_tres], punch: [{ at: c.a_tres, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Edificio x={540} y={CH + 20} s={0.95} />
          <Personagem t={t} x={540} y={FLOOR} s={0.76} v={VIS.A} acentos={ac} humor="neutro" braco={gesto(t, c.a_tres - 0.4, 10, 60)} item={<Fone />} />
        </>
      ),
      html: (t) => <Etiqueta t={t} at={c.a_tres - 0.1} x={540} y={1470} texto="3 PERGUNTAS À ADMINISTRAÇÃO" cor="green" size={42} />,
      selo: (t) => <Selo t={t} at={t9 + 0.05} texto="O MÉTODO" cor="green" />,
    },
    {
      id: "10 o checklist", a: t10, b: t11, clima: "explicacao", vin: 0.78, push: 0.008, hits: [c.a_horarios, c.a_elevador, c.a_taxa, c.a_escrito], punch: [{ at: c.a_escrito, s: 1.04 }],
      svg: (t) => (
        <>
          <g transform="translate(540 660) scale(0.86)">
            <Pop t={t} at={t10 + 0.05} x={0} y={0}>
              <Checklist t={t} w={880} titulo="ANTES DA CHAVE" itens={[
                { k: "DIAS E HORÁRIOS", at: c.a_horarios - 0.05 },
                { k: "RESERVA DO ELEVADOR", at: c.a_elevador - 0.05 },
                { k: "TAXA DE MUDANÇA", at: c.a_taxa - 0.05 },
              ]} />
            </Pop>
          </g>
          <Holofote x={540} chao={FLOOR} w={960} p={0.8} />
          <Personagem t={t} x={330} y={FLOOR} s={0.76} v={VIS.A} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, c.a_escrito - 0.4, 10, 95)} item={<Fone />} />
          <Personagem t={t} x={770} y={FLOOR} s={0.76} v={VIS.comprador} flip seed={2} humor={t > c.a_escrito ? "feliz" : "neutro"} olhar={-0.6} braco={60} item={<Fone />} />
        </>
      ),
      html: (t) => <Etiqueta t={t} at={c.a_escrito - 0.1} x={540} y={1470} texto="TUDO POR ESCRITO" cor="green" size={50} />,
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="O MÉTODO" cor="green" />,
    },
    {
      id: "11 dia marcado", a: t11, b: tFim, clima: "ganho", vin: 0.7, push: 0.01, hits: [c.d_primeiro, c.d_vendeu], punch: [{ at: c.d_vendeu, s: 1.05 }],
      svg: (t) => { const x = 420 - 560 * (1 - prog(t, t11, 1.1)); return (
        <>
          <Edificio x={830} y={CH} s={0.9} />
          <line x1={60} y1={CH} x2={1020} y2={CH} stroke={INK} strokeWidth={12} />
          <Caminhao x={x} y={CH} s={1.05} roda={x * 1.4} />
          <Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.9} />
          <Personagem t={t} x={340} y={FLOOR} s={0.76} v={VIS.comprador} seed={2} acentos={ac} humor="feliz" olhar={0.5} braco={gesto(t, c.d_casa - 0.3, 10, 130)} item={<ChaveMao />} />
          <Personagem t={t} x={760} y={FLOOR} s={0.76} v={VIS.A} flip humor="feliz" olhar={-0.5} braco={gesto(t, c.d_vendeu - 0.3, 10, 130)} />
        </>
      ); },
      html: (t) => <Etiqueta t={t} at={c.d_vendeu - 0.15} x={540} y={1470} texto="TERÇA, 9H: PODE SUBIR" cor="green" size={48} />,
      selo: (t) => <Selo t={t} at={t11 + 0.05} texto="O RESULTADO" cor="green" />,
      flash: c.d_vendeu,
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
