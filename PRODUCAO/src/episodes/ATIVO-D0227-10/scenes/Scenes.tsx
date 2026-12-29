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
 * ATIVO-D0227-10 — "Fui contemplado!" (grade 27/02/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Papel de contemplado → placa sai → quatro semanas → cadê o dinheiro → não é dinheiro na conta → duas análises → três perguntas → prazo na proposta → carta, prazo e chave.
 * Cena e personagens fictícios; nenhuma administradora citada.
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
/** Papel de contemplado com brilho: `p` 0–1 confete. */
export const Ctp: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[[-330, -150], [-300, 90], [320, -170], [335, 70], [-250, -225], [255, -230]].map(([x, y], i) => <rect key={i} x={-15} y={-15} width={30} height={30} rx={6} transform={`translate(${x! * p} ${y! * p}) rotate(${i * 34 + 60 * p})`} fill={i % 2 ? "#F4F4F2" : A.hex} strokeWidth={8} />)}<path d="M-245 -185 H185 L245 -125 V185 H-245 Z" fill="#F4F4F2" /><path d="M185 -185 V-125 H245" fill="none" strokeWidth={10} /><Tx y={-80} s={58} cor={INK}>consórcio</Tx><rect x={-215} y={-34} width={430} height={120} rx={22} fill={A.hex} strokeWidth={11} /><Tx y={46} s={60} cor={INK}>contemplado</Tx><path d="M-150 134 H150" strokeWidth={11} stroke="#C9CDD4" /></g>;
/** Placa de venda saindo do chão: `p` 0–1. */
export const Plv: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-300 206 H300" strokeWidth={16} /><ellipse cx={0} cy={206} rx={70} ry={16} fill="#3A4A60" opacity={p} /><g transform={`translate(${110 * p} ${40 * p}) rotate(${20 * p})`}><path d="M0 20 V196" strokeWidth={30} stroke="#8E9096" /><rect x={-215} y={-190} width={430} height={220} rx={26} fill={p > 0.5 ? "#C9CDD4" : A.hex} /><Tx y={-52} s={88} cor={INK}>à venda</Tx></g></g>;
/** Quatro semanas: `n` 0–4. */
export const Smn: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[1, 2, 3, 4].map((k, i) => { const on = n > i; return <g key={k} transform={`translate(${-262 + i * 175} 0)`} opacity={on ? 1 : 0.35}><rect x={-78} y={-120} width={156} height={250} rx={24} fill={on ? "#F4F4F2" : "#59606E"} /><path d="M-78 -56 H78 M-40 -146 V-96 M40 -146 V-96" strokeWidth={13} /><Tx y={48} s={92} cor={on ? INK : "#C9CDD4"}>{String(k)}</Tx><Tx y={104} s={34} cor={on ? INK : "#C9CDD4"}>semana</Tx></g>; })}</g>;
/** Duas análises: `n` 0–2 acesas. */
export const Anl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["o cliente", "a casa"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(${-185 + i * 370} 0)`} opacity={on ? 1 : 0.4}><rect x={-165} y={-200} width={330} height={400} rx={30} fill={on ? "#F4F4F2" : "#59606E"} />{i ? <><path d="M-90 -40 L0 -130 L90 -40 V70 H-90 Z" fill={on ? A.hex : "#8E9096"} /><rect x={-24} y={6} width={48} height={64} fill="#F4F4F2" strokeWidth={9} /></> : <><circle cy={-84} r={48} fill={DS.apoio.pele[0]} /><path d="M-92 70 Q-92 -20 0 -20 Q92 -20 92 70 Z" fill={on ? A.hex : "#8E9096"} /></>}<Tx y={158} s={60} cor={on ? INK : "#C9CDD4"}>{x}</Tx></g>; })}</g>;
/** Celular na ligação (~150 × 270): `t` ondas. */
const Lig: React.FC<{ t: number }> = ({ t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-84} y={-150} width={168} height={300} rx={28} fill="#59606E" /><rect x={-62} y={-122} width={124} height={232} rx={12} fill={A.hex} strokeWidth={9} /><path d="M-28 -36 Q-30 40 34 44 L40 14 L16 4 L4 18 Q-8 8 -12 -8 L2 -18 L-6 -42 Z" fill={INK} strokeWidth={6} />{[0, 1].map((k) => <g key={k} opacity={0.35 + 0.65 * Math.abs(Math.sin(t * 3 + k))} fill="none" strokeWidth={13} stroke={A.hex}><path d={`M${108 + k * 30} ${-60 - k * 16} Q${136 + k * 34} 0 ${108 + k * 30} ${60 + k * 16}`} /><path d={`M${-108 - k * 30} ${-60 - k * 16} Q${-136 - k * 34} 0 ${-108 - k * 30} ${60 + k * 16}`} /></g>)}</g>;
/** Três perguntas: `n` 0–3 acesas. */
export const Tqs: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{(["crédito aprovado?", "quais documentos?", "paga em quantos dias?"]).map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-150 + i * 150})`}><rect x={-345} y={-64} width={690} height={128} rx={30} fill={on ? (i === 2 ? A.hex : "#F4F4F2") : "#59606E"} /><Tx y={20} s={58} cor={on ? INK : "#C9CDD4"}>{x}</Tx></g>; })}</g>;
/** Proposta com o prazo escrito: `p` 0–1. */
export const Prp: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-210 -215 H150 L210 -155 V215 H-210 Z" fill="#F4F4F2" /><path d="M150 -215 V-155 H210" fill="none" strokeWidth={10} /><Tx y={-104} s={64} cor={INK}>proposta</Tx><path d="M-140 -54 H140 M-140 -14 H70" strokeWidth={11} stroke="#C9CDD4" /><rect x={-176} y={36} width={352} height={130} rx={22} fill={p > 0.5 ? A.hex : "#C9CDD4"} strokeWidth={11} /><Tx y={122} s={66} cor={INK}>{p > 0.5 ? "o prazo" : "...?"}</Tx></g>;
/** Carta, prazo e chave em fila: `n` 0–3. */
export const Pch: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-170 0 H-110 M110 0 H170" strokeWidth={17} stroke={A.hex} />{["carta", "prazo", "chave"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(${-248 + i * 248} 0)`} opacity={on ? 1 : 0.4}><circle r={104} fill={on ? (i === 1 ? A.hex : "#F4F4F2") : "#59606E"} />{i === 0 ? <path d="M-46 -56 H46 V56 H-46 Z M-22 -20 H22 M-22 12 H22" fill="none" strokeWidth={13} /> : i === 1 ? <><circle r={54} fill="none" strokeWidth={13} /><path d="M0 -30 V4 L24 20" fill="none" strokeWidth={13} /></> : <><circle cx={-30} r={30} fill="none" strokeWidth={15} /><path d="M0 0 H66 V26 M40 0 V22" fill="none" strokeWidth={15} /></>}<Tx y={176} s={56} cor="#F4F4F2">{x}</Tx></g>; })}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_comemorou - 0.9;
  const t3 = c.p_semana - 0.8;
  const t4 = c.p_dinheiro - 1.5;
  const t5 = c.v_conta - 1.9;
  const t6 = c.a_cliente - 2.8;
  const t7 = c.a_ligue - 1.5;
  const t8 = c.a_credito - 1.0;
  const t9 = c.a_escreva - 0.6;
  const t10 = c.a_mostre - 0.5;
  const t11 = c.d_carta - 0.6;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 contemplado", a: 0, b: t2, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.h_contemplado, c.h_casa], punch: [{ at: c.h_contemplado, s: 1.0 }, { at: c.h_casa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 668)"><Ctp p={prog(t, c.h_contemplado - 0.5, 0.6, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={gesto(t, 0, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="FUI CONTEMPLADO!" cor="green" size={62} />,
      flash: c.h_contemplado - 0.05,
    },
    {
      id: "2 a placa sai", a: t2, b: t3, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.t_comemorou, c.t_placa], punch: [{ at: c.t_comemorou, s: 1.0 }, { at: c.t_placa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Plv p={prog(t, c.t_placa - 0.4, 0.5, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="PLACA FORA" cor="green" size={80} />,
    },
    {
      id: "3 quatro semanas", a: t3, b: t4, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_semana, c.p_quatro], punch: [{ at: c.p_semana, s: 1.0 }, { at: c.p_quatro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 660)"><Smn n={t < c.p_quatro - 0.5 ? 1 : Math.min(4, 1 + Math.floor((t - c.p_quatro + 0.75) / 0.25))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="O TEMPO PASSA" size={70} />,
    },
    {
      id: "4 cade o dinheiro", a: t4, b: t5, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_dinheiro], punch: [{ at: c.p_dinheiro, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={96}>Cadê</Tx><Tx y={80} s={96}>o dinheiro?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="O DONO COBRA" cor="red" size={74} />,
    },
    {
      id: "5 ainda nao e dinheiro", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_conta], punch: [{ at: c.v_conta, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t5} x={540} y={590}><g transform="scale(0.98)"><Cartao k="CONTEMPLADO" on={false} s={86} /></g></Pop><Pop t={t} at={c.v_conta - 0.9} x={540} y={775}><g transform="scale(0.9)"><Cartao k="NÃO É DINHEIRO" on={true} s={68} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="AINDA NÃO" cor="red" size={80} />,
    },
    {
      id: "6 duas analises", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_cliente, c.a_casa], punch: [{ at: c.a_cliente, s: 1.0 }, { at: c.a_casa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Anl n={(t > c.a_cliente - 0.2 ? 1 : 0) + (t > c.a_casa - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="FALTA ANALISAR" size={68} />,
    },
    {
      id: "7 ligue junto", a: t7, b: t8, clima: "solucao", vin: 0.74, push: 0.015, hits: [c.a_ligue], punch: [{ at: c.a_ligue, s: 1.0 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 650)"><Lig t={t} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="LIGUE JUNTO COM ELE" cor="green" size={56} />,
    },
    {
      id: "8 tres perguntas", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_credito, c.a_documentos, c.a_dias], punch: [{ at: c.a_credito, s: 1.0 }, { at: c.a_documentos, s: 1.0 }, { at: c.a_dias, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tqs n={(t > c.a_credito - 0.2 ? 1 : 0) + (t > c.a_documentos - 0.2 ? 1 : 0) + (t > c.a_dias - 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="TRÊS PERGUNTAS" size={68} />,
    },
    {
      id: "9 na proposta", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_escreva], punch: [{ at: c.a_escreva, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 668)"><Prp p={prog(t, c.a_escreva + 0.4, 0.2)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="PRAZO NO PAPEL" cor="green" size={68} />,
    },
    {
      id: "10 mostre ao dono", a: t10, b: t11, clima: "solucao", vin: 0.74, push: 0.015, hits: [c.a_mostre], punch: [{ at: c.a_mostre, s: 1.0 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 650)"><g transform="scale(0.72)"><Prp p={1} /></g></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="MOSTRE AO DONO" cor="green" size={68} />,
    },
    {
      id: "11 carta prazo chave", a: t11, b: tFim, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_carta, c.d_chave], punch: [{ at: c.d_carta, s: 1.0 }, { at: c.d_chave, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 630)"><Pch n={(t > c.d_carta - 0.2 ? 1 : 0) + (t > c.d_chave - 1.3 ? 1 : 0) + (t > c.d_chave - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="UM DEPOIS DO OUTRO" cor="green" size={58} />,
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
