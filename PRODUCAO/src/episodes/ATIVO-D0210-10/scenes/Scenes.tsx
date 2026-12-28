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
 * ATIVO-D0210-10 — "A inteligência artificial falou o preço" (grade 10/02/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * O celular com o preço → isso não sabe nada → você contra o celular → olhe a pergunta → complete com ele → vendas com data.
 * Valores e telas ilustrativos.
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
/** Tela de conversa ilustrativa (740 × 430): `q` pergunta, `r` resposta; `foco` 0 = resposta, 1 = pergunta; `novo` = extras somados à pergunta (0–4). */
export const Chat: React.FC<{ foco: number; novo?: number; mudou?: boolean }> = ({ foco, novo = 0, mudou = false }) => { const ex = ["andar", "sol", "reforma", "vaga"]; return <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={40} fill="#22252C" /><rect x={-340} y={-187} width={680} height={novo > 0 ? 222 : 160} rx={30} fill={foco > 0.5 ? A.hex : "#59606E"} /><Tx x={0} y={-124} s={54} cor={foco > 0.5 ? DS.cor.acento.ink : "#C9CDD4"}>2 quartos, bairro,</Tx><Tx x={0} y={-60} s={54} cor={foco > 0.5 ? DS.cor.acento.ink : "#C9CDD4"}>quanto vale?</Tx>{novo > 0 ? <Tx x={0} y={6} s={46} cor={DS.cor.acento.ink}>{ex.slice(0, novo).map((x) => "+" + x).join(" ")}</Tx> : null}<rect x={-340} y={64} width={680} height={124} rx={30} fill={foco > 0.5 && !mudou ? "#3A3F4A" : "#F4F4F2"} /><Tx x={0} y={152} s={mudou ? 84 : 88} cor={foco > 0.5 && !mudou ? "#8E9096" : INK}>{mudou ? "e agora?" : "R$ 380 mil"}</Tx></g>; };
/** Placar você × celular (740 × 430). */
export const Placar: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={24} fill="#3A4A60" /><Tx x={-190} y={-118} s={64} cor="#F4F4F2">você</Tx><Tx x={186} y={-118} s={64} cor="#F4F4F2">celular</Tx><rect x={-336} y={-76} width={292} height={256} rx={20} fill="#F4F4F2" /><rect x={44} y={-76} width={292} height={256} rx={20} fill="#F4F4F2" /><Tx x={-190} y={120} s={210} cor={INK}>0</Tx><Tx x={190} y={120} s={210} cor={DS.cor.alerta.fundo}>{String(n)}</Tx></g>;
/** Três vendas com data (740 × 430); `n` acesas. */
export const Vendas: React.FC<{ n: number; d: number }> = ({ n, d }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[["mar/26", "3º andar"], ["ago/26", "7º andar"], ["dez/26", "5º andar"]].map(([a, b], i) => n > i ? <g key={a} transform={`translate(${-250 + 250 * i} 0)`}><rect x={-115} y={-205} width={230} height={410} rx={20} fill="#F4F4F2" /><rect x={-92} y={-182} width={184} height={150} rx={12} fill="#3A4A60" strokeWidth={9} /><path d="M-54 -50 V-120 L0 -158 L54 -120 V-50 Z" fill="#C9CDD4" strokeWidth={8} /><Tx y={34} s={44} cor={INK}>{b}</Tx><rect x={-100} y={84} width={200} height={90} rx={14} fill={d > 0.5 ? A.hex : "#C9CDD4"} strokeWidth={9} /><Tx y={146} s={50} cor={d > 0.5 ? DS.cor.acento.ink : INK}>{a}</Tx></g> : null)}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_responde - 0.75;
  const t3 = c.t_contra - 1.2;
  const t4 = c.p_discute - 0.95;
  const t5 = c.p_bolso - 0.75;
  const t6 = c.v_brigue - 0.95;
  const t7 = c.v_pergunta - 0.75;
  const t8 = c.a_peca - 0.2;
  const t9 = c.a_isso - 0.45;
  const t10 = c.a_andar - 0.65;
  const t11 = c.a_complete - 0.05;
  const t12 = c.a_mudou - 0.25;
  const t13 = c.a_vendas - 1.0;
  const t14 = c.d_resposta - 0.35;
  const t15 = c.d_conheca - 0.9;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 a IA falou", a: 0, b: t2, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.h_mostra, c.h_trezentos], punch: [{ at: c.h_mostra, s: 1.03 }, { at: c.h_trezentos, s: 1.03 }],
      svg: (t) => (<><g transform="translate(540 648)"><Chat foco={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} fala braco={160} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="“A IA FALOU O PREÇO”" size={58} />,
      flash: c.h_mostra - 0.05,
    },
    {
      id: "2 não sabe nada", a: t2, b: t3, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_responde, c.t_nada], punch: [{ at: c.t_responde, s: 1.02 }, { at: c.t_nada, s: 1.02 }],
      svg: (t) => (<><Pop t={t} at={t2} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={100}>Isso aí não</Tx><Tx y={80} s={100}>sabe nada!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} fala braco={gesto(t, t2, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="VOCÊ RESPONDE" cor="red" size={62} />,
    },
    {
      id: "3 você contra", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_contra], punch: [{ at: c.t_contra, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Placar n={t > c.t_contra ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="VOCÊ × CELULAR" cor="red" size={62} />,
    },
    {
      id: "4 não fica nervoso", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_discute, c.p_nervoso], punch: [{ at: c.p_discute, s: 1.02 }, { at: c.p_nervoso, s: 1.02 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={610}><g transform="scale(0.98)"><Cartao k="NEM FICA NERVOSO" on={false} s={62} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="ELE NÃO DISCUTE" size={62} />,
    },
    {
      id: "5 no bolso", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_bolso], punch: [{ at: c.p_bolso, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Placar n={2} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="E MORA NO BOLSO DELE" cor="red" size={56} />,
    },
    {
      id: "6 não brigue", a: t6, b: t7, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.v_brigue], punch: [{ at: c.v_brigue, s: 1.04 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={610}><g transform="scale(0.98)"><Cartao k="NÃO BRIGUE" on={false} s={96} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="COM A RESPOSTA" size={62} />,
    },
    {
      id: "7 olhe a pergunta", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.v_pergunta], punch: [{ at: c.v_pergunta, s: 1.04 }],
      svg: (t) => (<><g transform="translate(540 648)"><Chat foco={1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="OLHE A PERGUNTA" cor="green" size={64} />,
    },
    {
      id: "8 peça para ver", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_peca, c.a_quartos], punch: [{ at: c.a_peca, s: 1.02 }, { at: c.a_quartos, s: 1.02 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={102}>O que você</Tx><Tx y={80} s={102}>escreveu?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="PEÇA PARA VER" cor="green" size={64} />,
    },
    {
      id: "9 só isso", a: t9, b: t10, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.a_isso], punch: [{ at: c.a_isso, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={610}><g transform="scale(0.98)"><Cartao k="SÓ ISSO?" on={false} s={118} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="2 QUARTOS E O BAIRRO" size={58} />,
    },
    {
      id: "10 faltou", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_andar, c.a_reforma], punch: [{ at: c.a_andar, s: 1.02 }, { at: c.a_reforma, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Chat foco={1} novo={1 + (t > c.a_sol - 0.1 ? 1 : 0) + (t > c.a_reforma - 0.1 ? 1 : 0) + (t > c.a_vaga - 0.1 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="FALTOU CONTAR" size={64} />,
    },
    {
      id: "11 complete com ele", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_complete], punch: [{ at: c.a_complete, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={610}><g transform="scale(0.98)"><Cartao k="COMPLETE COM ELE" on={true} s={62} /></g></Pop><Personagem t={t} x={330} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="ALI NA HORA" cor="green" size={64} />,
    },
    {
      id: "12 mudou", a: t12, b: t13, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.a_mudou], punch: [{ at: c.a_mudou, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Chat foco={1} novo={4} mudou /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="MUDOU?" cor="green" size={72} />,
    },
    {
      id: "13 três vendas", a: t13, b: t14, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_vendas, c.a_data], punch: [{ at: c.a_vendas, s: 1.02 }, { at: c.a_data, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Vendas n={1 + Math.floor(2.4 * prog(t, t13, 0.8, ease.linear))} d={prog(t, c.a_data - 0.2, 0.15)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="VENDAS PARECIDAS" cor="green" size={60} />,
    },
    {
      id: "14 resposta boa", a: t14, b: t15, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.d_resposta], punch: [{ at: c.d_resposta, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t14} x={540} y={610}><g transform="scale(0.98)"><Cartao k="RESPOSTA BOA" on={false} s={82} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="PRECISA DE" size={64} />,
    },
    {
      id: "15 pergunta que conhece", a: t15, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_conheca], punch: [{ at: c.d_conheca, s: 1.03 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 648)"><Chat foco={1} novo={4} mudou /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={160} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="UMA PERGUNTA BOA" cor="green" size={60} />,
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
