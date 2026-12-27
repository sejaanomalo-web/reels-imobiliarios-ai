import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { ease, prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, type Clima, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0201-21 — "Quando você pode?" (grade 01/02/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * O vaivém com o contador de mensagens → a visita que esfriou → a semana inteira para responder → dois horários confirmados → "terça".
 * Contagem ilustrativa.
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
const CLI = { ...VIS.comprador, cabeloTipo: "curto" as const, terno: "#6E7480", sombraTerno: "#59606E" };
/** Contador de mensagens (selo redondo). */
export const Conta: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13}><circle r={88} fill={DS.cor.alerta.fundo} /><Tx y={32} s={92} cor="#F4F4F2">{String(n)}</Tx></g>;
/** Semana aberta: sete dias com horários; `on` acende dois horários. */
export const Semana: React.FC<{ on?: number; q?: number }> = ({ on = 0, q = 0 }) => <g stroke={INK} strokeWidth={12} strokeLinejoin="round"><rect x={-370} y={-205} width={740} height={410} rx={24} fill="#F4F4F2" /><path d="M-370 -115 H370" strokeWidth={9} />{["S", "T", "Q", "Q", "S", "S", "D"].map((d, i) => <g key={i}><Tx x={-318 + i * 106} y={-140} s={54} cor={INK}>{d}</Tx>{[0, 1, 2].map((r) => { const sel = on > 0.5 && ((i === 1 && r === 2) || (i === 3 && r === 1)); return <rect key={r} x={-360 + i * 106} y={-96 + r * 98} width={84} height={76} rx={14} fill={sel ? A.hex : "#C9CDD4"} strokeWidth={7} />; })}{q > 0.02 ? <g opacity={q}>{[0, 1, 2].map((r) => <Tx key={r} x={-318 + i * 106} y={-38 + r * 98} s={56} cor={INK}>?</Tx>)}</g> : null}</g>)}</g>;
/** Dois cartões de horário; `esc` escolhe o primeiro. */
export const Dois: React.FC<{ a: number; b: number; esc?: number }> = ({ a, b, esc = 0 }) => <g stroke={INK} strokeWidth={14} strokeLinejoin="round">{([["TERÇA", "18h30", a, -195], ["QUINTA", "12h", b, 195]] as [string, string, number, number][]).map(([d, h, k, x], i) => <g key={d} transform={`translate(${x} ${30 * (1 - k)}) scale(${i === 0 ? 1 + 0.06 * esc : 1 - 0.08 * esc})`} opacity={k}><rect x={-175} y={-170} width={350} height={340} rx={34} fill={i === 0 && esc > 0.5 ? A.hex : "#F4F4F2"} /><Tx y={-40} s={82} cor={i === 0 && esc > 0.5 ? DS.cor.acento.ink : INK}>{d}</Tx><Tx y={86} s={92} cor={i === 0 && esc > 0.5 ? DS.cor.acento.ink : INK}>{h}</Tx></g>)}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_primeira - 1.0;
  const t3 = c.t_pode - 0.75;
  const t4 = c.t_qualquer - 0.1;
  const t5 = c.t_sabado - 0.15;
  const t6 = c.t_sabado + 0.6;
  const t7 = c.t_almoco - 0.9;
  const t8 = c.t_ver - 1.8;
  const t9 = c.t_ver - 0.35;
  const t10 = c.p_falou - 0.5;
  const t11 = c.p_esfriou - 1.6;
  const t12 = c.v_gentil - 1.6;
  const t13 = c.v_semana - 1.5;
  const t14 = c.a_primeiro - 1.4;
  const t15 = c.a_confirme - 0.15;
  const t16 = c.a_terca - 1.9;
  const t17 = c.a_melhor - 0.8;
  const t18 = c.a_nenhum - 0.3;
  const t19 = c.a_palavra - 1.6;
  const t20 = c.d_aberta - 1.0;
  const t21 = c.d_visita - 1.3;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 onze", a: 0, b: t2, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.h_onze], punch: [{ at: c.h_onze, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={0.05} x={540} y={620}><g transform="scale(2.1)"><Conta n={Math.min(11, 1 + Math.floor(prog(t, 0.1, 0.9, ease.linear) * 10.99))} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="MENSAGENS" cor="red" size={64} />,
    },
    {
      id: "2 a primeira", a: t2, b: t3, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.h_primeira], punch: [{ at: c.h_primeira, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t2} x={540} y={610}><g transform="scale(0.98)"><Cartao k="CULPA DA 1ª" on={false} s={100} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="PARA UMA VISITA" cor="red" size={62} />,
    },
    {
      id: "3 quando você pode", a: t3, b: t4, clima: "neutra", vin: 0.8, push: 0.015, hits: [t3 + 0.35], punch: [{ at: t3 + 0.35, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={600}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={100}>Quando você</Tx><Tx y={80} s={100}>pode?</Tx></Balao></Pop><g transform="translate(880 800)"><Conta n={1} /></g><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.4} fala braco={130} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="VOCÊ" size={60} />,
    },
    {
      id: "4 qualquer dia", a: t4, b: t5, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.t_qualquer], punch: [{ at: c.t_qualquer, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={600}><Balao w={760} h={290} t={t} bico={0}><Tx y={30} s={92}>Qualquer dia.</Tx></Balao></Pop><g transform="translate(880 800)"><Conta n={2} /></g><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="feliz" olhar={-0.4} fala /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="O CLIENTE" size={60} />,
    },
    {
      id: "5 sábado", a: t5, b: t6, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.t_sabado], punch: [{ at: c.t_sabado, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t5} x={540} y={600}><Balao w={760} h={290} t={t} bico={0}><Tx y={40} s={120}>Sábado?</Tx></Balao></Pop><g transform="translate(880 800)"><Conta n={3} /></g><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.4} fala /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="VOCÊ" size={60} />,
    },
    {
      id: "6 sábado não", a: t6, b: t7, clima: "tensao", vin: 0.8, push: 0.015, hits: [t6 + 0.4], punch: [{ at: t6 + 0.4, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={600}><Balao w={760} h={290} t={t} bico={0}><Tx y={33} s={100}>Sábado não.</Tx></Balao></Pop><g transform="translate(880 800)"><Conta n={4} /></g><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="neutro" olhar={-0.4} fala /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="O CLIENTE" size={60} />,
    },
    {
      id: "7 almoço", a: t7, b: t8, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_almoco], punch: [{ at: c.t_almoco, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t7} x={540} y={600}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={88}>Domingo?</Tx><Tx y={80} s={88}>Tenho almoço.</Tx></Balao></Pop><g transform="translate(880 800)"><Conta n={6} /></g><Personagem t={t} x={290} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0.6} fala /><Personagem t={t} x={640} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="E CONTINUA" cor="red" size={60} />,
    },
    {
      id: "8 manhã ou tarde", a: t8, b: t9, clima: "tensao", vin: 0.8, push: 0.015, hits: [t8 + 0.6], punch: [{ at: t8 + 0.6, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={600}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>De manhã</Tx><Tx y={80} s={92}>ou de tarde?</Tx></Balao></Pop><g transform="translate(880 800)"><Conta n={9} /></g><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0.4} fala /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="VOCÊ" size={60} />,
    },
    {
      id: "9 vou ver", a: t9, b: t10, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_ver], punch: [{ at: c.t_ver, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={600}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={104}>Vou ver</Tx><Tx y={80} s={104}>e te falo.</Tx></Balao></Pop><g transform="translate(880 800)"><Conta n={11} /></g><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="neutro" olhar={-0.4} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="O CLIENTE" cor="red" size={60} />,
    },
    {
      id: "10 não falou", a: t10, b: t11, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_falou], punch: [{ at: c.p_falou, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t10} x={540} y={610}><g transform="scale(0.98)"><Cartao k="NÃO FALOU MAIS" on={false} s={78} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.02} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="E AÍ…" cor="red" size={62} />,
    },
    {
      id: "11 esfriou", a: t11, b: t12, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_esfriou], punch: [{ at: c.p_esfriou, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={610}><g transform="scale(0.98)"><Cartao k="ESFRIOU" on={false} s={130} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0.6 * Math.sin(t * 2)} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="A VISITA" cor="red" size={60} />,
    },
    {
      id: "12 parece gentil", a: t12, b: t13, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.v_gentil], punch: [{ at: c.v_gentil, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={610}><g transform="scale(0.98)"><Cartao k="PARECE GENTIL" on={false} s={84} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.02} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="“QUANDO VOCÊ PODE?”" size={54} />,
    },
    {
      id: "13 a semana inteira", a: t13, b: t14, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_semana], punch: [{ at: c.v_semana, s: 1.06 }],
      svg: (t) => (<><g transform="translate(540 630)"><Semana q={prog(t, c.v_semana - 0.3, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} bracoE={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="PENSAR NA SEMANA TODA" cor="red" size={52} />,
    },
    {
      id: "14 abra a sua", a: t14, b: t15, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_primeiro], punch: [{ at: c.a_primeiro, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t14} x={540} y={630}><Semana /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t14, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="ABRA A SUA ANTES" cor="green" size={58} />,
    },
    {
      id: "15 confirme dois", a: t15, b: t16, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_confirme], punch: [{ at: c.a_confirme, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Semana on={prog(t, c.a_confirme + 0.4, 0.15)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="CONFIRME 2 HORÁRIOS" cor="green" size={56} />,
    },
    {
      id: "16 terça ou quinta", a: t16, b: t17, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_terca, c.a_quinta], punch: [{ at: c.a_terca, s: 1.02 }, { at: c.a_quinta, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 640)"><Dois a={prog(t, c.a_terca - 0.3, 0.25)} b={prog(t, c.a_quinta - 0.3, 0.25)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.9} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="MANDE ASSIM" cor="green" size={62} />,
    },
    {
      id: "17 qual fica melhor", a: t17, b: t18, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_melhor], punch: [{ at: c.a_melhor, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t17} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={112}>Qual fica</Tx><Tx y={80} s={112}>melhor?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.4} fala braco={130} /></>),
      selo: (t) => <Selo t={t} at={t17 + 0.02} texto="E PERGUNTE" cor="green" size={62} />,
    },
    {
      id: "18 nenhum", a: t18, b: t19, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_nenhum], punch: [{ at: c.a_nenhum, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t18} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={84}>Se nenhum der,</Tx><Tx y={80} s={84}>me diga um dia.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.4} fala /></>),
      selo: (t) => <Selo t={t} at={t18 + 0.02} texto="SEM PRESSÃO" cor="green" size={60} />,
    },
    {
      id: "19 uma palavra", a: t19, b: t20, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_palavra + 0.5], punch: [{ at: c.a_palavra + 0.5, s: 1.06 }],
      svg: (t) => (<><Pop t={t} at={t19} x={540} y={600}><g transform="scale(1)"><Balao w={760} h={290} t={t} bico={0}><Tx y={46} s={140}>Terça.</Tx></Balao></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t19 + 0.02} texto="UMA PALAVRA" cor="green" size={62} />,
    },
    {
      id: "20 pergunta aberta", a: t20, b: t21, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.d_aberta], punch: [{ at: c.d_aberta, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t20} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={100}>Quando você</Tx><Tx y={80} s={100}>pode?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t20 + 0.02} texto="MARCA CONVERSA" size={60} />,
    },
    {
      id: "21 marca visita", a: t21, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_visita], punch: [{ at: c.d_visita, s: 1.03 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 640)"><Dois a={1} b={1} esc={prog(t, c.d_visita - 0.4, 0.3)} /></g><Personagem t={t} x={300} y={FLOOR} s={0.9} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={800} y={FLOOR} s={0.9} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t21 + 0.02} texto="MARCA VISITA" cor="green" size={64} />,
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
