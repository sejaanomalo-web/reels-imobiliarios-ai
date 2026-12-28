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
 * ATIVO-D0208-10 — "Quando eu posso me mudar?" (grade 08/02/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Quando posso me mudar? → é imediato! → o dono no sofá → caminhão marcado → ele ouviu uma data → três perguntas → dia quinze.
 * Cena e data ilustrativas.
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
/** Cachorro abanando o focinho (origem nas patas). */
const Cao: React.FC<{ t: number }> = ({ t }) => { const b = Math.max(0, Math.sin(t * 9)); return <g stroke={INK} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round"><path d="M-70 0 V-60 M-38 0 V-60 M34 0 V-60 M64 0 V-60" strokeWidth={24} /><path d="M-70 0 V-60 M-38 0 V-60 M34 0 V-60 M64 0 V-60" stroke="#C9CDD4" strokeWidth={13} /><path d="M-84 -58 Q-90 -110 -40 -110 H40 L84 -150 Q120 -170 146 -140 L160 -112 Q150 -92 112 -88 L84 -54 Q0 -40 -84 -58 Z" fill="#C9CDD4" /><path d="M-84 -90 Q-120 -120 -112 -150" fill="none" /><path d="M92 -154 L84 -186 L116 -160" fill="#C9CDD4" /><path d={`M118 -104 L166 ${-108 + 14 * b} L122 ${-92 + 12 * b} Z`} fill="#F4F4F2" strokeWidth={6} /><circle cx={116} cy={-134} r={7} fill="#F4F4F2" strokeWidth={4} /></g>; };
/** A sala do dono (740 × 430): `n` 1 = dono no sofá, 2 = cachorro, 3 = geladeira cheia. */
export const SalaDono: React.FC<{ n: number; t: number }> = ({ n, t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={24} fill="#59606E" /><path d="M-364 130 H364 V190 Q364 209 345 209 H-345 Q-364 209 -364 190 Z" fill="#3A4A60" strokeWidth={9} /><g><rect x={-330} y={-30} width={350} height={150} rx={34} fill="#8E9096" /><rect x={-346} y={40} width={382} height={106} rx={26} fill="#8E9096" /></g>
  {n > 0.02 ? <g transform={`translate(-150 ${20 * (1 - Math.min(1, n))})`}><rect x={-62} y={-24} width={124} height={104} rx={34} fill="#C9CDD4" /><circle cy={-82} r={56} fill={DS.apoio.pele[1]} /><path d="M-54 -96 Q-40 -146 0 -142 Q44 -146 54 -96 Q0 -118 -54 -96 Z" fill="#22252C" /><circle cx={-19} cy={-80} r={6} fill={INK} strokeWidth={2} /><circle cx={19} cy={-80} r={6} fill={INK} strokeWidth={2} /><path d="M-18 -56 Q0 -42 18 -56" fill="none" strokeWidth={8} /><path d="M-60 100 H-10 M10 100 H60" strokeWidth={22} stroke="#3A4A60" /></g> : null}
  {n > 1.02 ? <g transform="translate(82 176) scale(0.72)"><Cao t={t} /></g> : null}
  {n > 2.02 ? <g transform="translate(280 -20)"><rect x={-80} y={-164} width={160} height={330} rx={16} fill="#F4F4F2" /><rect x={-60} y={-142} width={120} height={286} rx={8} fill="#C9CDD4" strokeWidth={8} /><path d="M-60 -50 H60 M-60 44 H60" strokeWidth={8} /><circle cx={-28} cy={-76} r={18} fill={DS.cor.alerta.fundo} strokeWidth={7} /><rect x={6} y={-110} width={34} height={54} rx={6} fill="#F4F4F2" strokeWidth={7} /><rect x={-44} y={-6} width={42} height={44} rx={6} fill="#8E9096" strokeWidth={7} /><path d="M16 38 V-4 Q16 -22 28 -22 Q40 -22 40 -4 V38 Z" fill={A.hex} strokeWidth={7} /><rect x={-42} y={86} width={84} height={50} rx={8} fill="#6E7480" strokeWidth={7} /></g> : null}</g>;
/** Caminhão de mudança andando (740 × 430). */
export const Cam: React.FC<{ t: number }> = ({ t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={24} fill="#3A4A60" /><path d="M-364 126 H364 V190 Q364 209 345 209 H-345 Q-364 209 -364 190 Z" fill="#22252C" strokeWidth={9} /><path d={`M${-330 + ((t * -260) % 120)} 168 H330`} stroke="#8E9096" strokeWidth={8} strokeDasharray="56 64" /><g transform={`translate(0 ${3 * Math.sin(t * 22)})`}><rect x={-270} y={-140} width={350} height={230} rx={14} fill="#F4F4F2" /><path d="M80 -70 H178 L238 4 V90 H80 Z" fill="#8E9096" /><path d="M112 -44 H166 L206 6 H112 Z" fill="#C9CDD4" strokeWidth={9} /><Tx x={-95} y={-4} s={58} cor={INK}>mudança</Tx></g>{[-170, 150].map((x) => <g key={x}><circle cx={x} cy={104} r={46} fill="#22252C" /><circle cx={x} cy={104} r={17} fill="#C9CDD4" strokeWidth={8} /></g>)}</g>;
/** Folhinha com o dia (740 × 430); `p` circula o 15. */
export const Dia15: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-195} width={740} height={410} rx={24} fill="#F4F4F2" /><path d="M-370 -110 V-171 Q-370 -195 -346 -195 H346 Q370 -195 370 -171 V-110 Z" fill={p > 0.5 ? A.hex : "#8E9096"} />{[-200, 200].map((x) => <path key={x} d={`M${x} -224 V-166`} strokeWidth={20} />)}{Array.from({ length: 21 }, (_, i) => { const x = -300 + (i % 7) * 100, y = -46 + Math.floor(i / 7) * 96, d = i + 8, alvo = d === 15; return <g key={i}>{alvo && p > 0.02 ? <circle cx={x} cy={y - 16} r={54 * p} fill={A.hex} /> : null}<Tx x={x} y={y + 6} s={alvo ? 64 : 48} cor={alvo && p > 0.5 ? DS.cor.acento.ink : alvo ? INK : "#8E9096"}>{String(d)}</Tx></g>; })}</g>;
/** As três perguntas ao dono (740 × 430); `n` = quantas feitas. */
export const Tres3: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={24} fill="#F4F4F2" />{["Quem mora aí?", "Até que dia?", "Depende de quê?"].map((x, i) => { const on = n > i + 0.5; return <g key={x} transform={`translate(0 ${-132 + i * 132})`}><circle cx={-298} r={42} fill={on ? A.hex : "#C9CDD4"} strokeWidth={10} /><Tx x={-298} y={18} s={52} cor={on ? DS.cor.acento.ink : INK}>{String(i + 1)}</Tx><Tx x={48} y={22} s={62} cor={on ? INK : "#8E9096"}>{x}</Tx></g>; })}</g>;
/** Proposta com o dia e o atraso (740 × 430). */
export const PropD: React.FC<{ a: number; b: number }> = ({ a, b }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={24} fill="#F4F4F2" /><Tx y={-128} s={62} cor={INK}>PROPOSTA</Tx><path d="M-330 -92 H330" strokeWidth={8} />{([["dono sai", "dia 15", a, -8], ["se atrasar", "combinado", b, 128]] as [string, string, number, number][]).map(([x, v, k, y]) => <g key={x}><Tx x={-180} y={y + 20} s={58} cor={INK}>{x}</Tx><rect x={30} y={y - 48} width={300} height={98} rx={22} fill={k > 0.5 ? A.hex : "#C9CDD4"} strokeWidth={10} />{k > 0.5 ? <Tx x={180} y={y + 22} s={v.length > 7 ? 50 : 62} cor={DS.cor.acento.ink}>{v}</Tx> : null}</g>)}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_imediato - 1.0;
  const t3 = c.t_dono - 0.45;
  const t4 = c.p_alugada - 1.9;
  const t5 = c.p_caminhao - 0.7;
  const t6 = c.v_palavra - 0.8;
  const t7 = c.v_data - 1.0;
  const t8 = c.a_ligue - 1.1;
  const t9 = c.a_hoje - 0.75;
  const t10 = c.a_escreva - 0.65;
  const t11 = c.d_imediato - 0.15;
  const t12 = c.d_quinze - 0.5;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 quando posso me mudar", a: 0, b: t2, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.h_cliente, c.h_mudar], punch: [{ at: c.h_cliente, s: 1.03 }, { at: c.h_mudar, s: 1.03 }],
      svg: (t) => (<><Pop t={t} at={0} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={80}>Quando eu posso</Tx><Tx y={80} s={80}>me mudar?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="O CLIENTE PERGUNTA" size={60} />,
      flash: c.h_cliente - 0.05,
    },
    {
      id: "2 é imediato", a: t2, b: t3, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_imediato], punch: [{ at: c.t_imediato, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t2} x={540} y={610}><g transform="scale(0.98)"><Cartao k="É IMEDIATO!" on={false} s={104} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={gesto(t, t2, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="E VOCÊ RESPONDE" size={60} />,
    },
    {
      id: "3 o dono no sofá", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_dono, c.t_sofa, c.t_cachorro, c.t_geladeira], punch: [{ at: c.t_dono, s: 1.02 }, { at: c.t_sofa, s: 1.02 }, { at: c.t_cachorro, s: 1.02 }, { at: c.t_geladeira, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><SalaDono t={t} n={prog(t, c.t_dono - 0.2, 0.2) + prog(t, c.t_cachorro - 0.2, 0.2) + prog(t, c.t_geladeira - 0.2, 0.2)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="O DONO AINDA MORA LÁ" cor="red" size={56} />,
    },
    {
      id: "4 devolveu a casa", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_alugada], punch: [{ at: c.p_alugada, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={88}>Já devolvi</Tx><Tx y={80} s={88}>a casa alugada!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="E O CLIENTE…" cor="red" size={64} />,
    },
    {
      id: "5 caminhão", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_caminhao], punch: [{ at: c.p_caminhao, s: 1.04 }],
      svg: (t) => (<><g transform="translate(540 648)"><Cam t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="CAMINHÃO MARCADO" cor="red" size={60} />,
    },
    {
      id: "6 você disse uma palavra", a: t6, b: t7, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.v_palavra], punch: [{ at: c.v_palavra, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={610}><g transform="scale(0.98)"><Cartao k="IMEDIATO" on={false} s={116} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="VOCÊ DISSE" size={64} />,
    },
    {
      id: "7 ele ouviu uma data", a: t7, b: t8, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.v_data], punch: [{ at: c.v_data, s: 1.04 }],
      svg: (t) => (<><g transform="translate(540 656)"><Dia15 p={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="ELE OUVIU UMA DATA" cor="green" size={56} />,
    },
    {
      id: "8 ligue para o dono", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_ligue, c.a_perguntas], punch: [{ at: c.a_ligue, s: 1.02 }, { at: c.a_perguntas, s: 1.02 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={610}><g transform="scale(0.98)"><Cartao k="LIGUE PRO DONO" on={true} s={70} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="ANTES DE RESPONDER" cor="green" size={56} />,
    },
    {
      id: "9 três perguntas", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_hoje, c.a_saem, c.a_depende], punch: [{ at: c.a_hoje, s: 1.02 }, { at: c.a_saem, s: 1.02 }, { at: c.a_depende, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Tres3 n={prog(t, c.a_hoje - 0.5, 0.1) + prog(t, c.a_saem - 0.8, 0.1) + prog(t, c.a_depende - 0.25, 0.1)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="TRÊS PERGUNTAS" cor="green" size={62} />,
    },
    {
      id: "10 na proposta", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_escreva, c.a_atrasar], punch: [{ at: c.a_escreva, s: 1.02 }, { at: c.a_atrasar, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><PropD a={prog(t, c.a_escreva + 0.35, 0.12)} b={prog(t, c.a_atrasar - 0.4, 0.12)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="POR ESCRITO" cor="green" size={62} />,
    },
    {
      id: "11 imediato não é data", a: t11, b: t12, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.d_imediato + 0.3], punch: [{ at: c.d_imediato + 0.3, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={610}><g transform="scale(0.98)"><Cartao k="IMEDIATO?" on={false} s={108} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="ISSO NÃO É DATA" cor="red" size={60} />,
    },
    {
      id: "12 dia quinze", a: t12, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_quinze], punch: [{ at: c.d_quinze, s: 1.03 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 656)"><Dia15 p={prog(t, c.d_quinze - 0.2, 0.25, ease.out)} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={160} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="DIA QUINZE É" cor="green" size={64} />,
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
