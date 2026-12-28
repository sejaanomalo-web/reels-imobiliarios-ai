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
 * ATIVO-D0213-10 — "O zero que faltou" (grade 13/02/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * O zero cai do preço → trinta mensagens → apagar e sumir parece golpe → assumir em três frases → conferir antes do próximo.
 * Situação e valores ilustrativos.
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
/** Cartão do preço (740 × 300): `q` 0–1 o zero caiu. */
export const Prec: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-190} width={740} height={250} rx={24} fill="#F4F4F2" /><path d="M-330 -120 L-296 -152 L-262 -120 M-318 -132 V-100 H-274 V-132" fill="none" strokeWidth={9} /><path d="M-230 -128 H60" stroke="#C9CDD4" strokeWidth={14} /><Tx x={-151} y={22} s={112} cor={INK}>R$ 45</Tx><Tx x={210} y={22} s={112} cor={INK}>.000</Tx><rect x={2} y={-70} width={70} height={104} rx={10} fill="none" stroke={q > 0.05 ? DS.cor.alerta.fundo : A.hex} strokeWidth={7} strokeDasharray="14 12" /><g transform={`translate(${36 + 120 * q} ${20 + 170 * q}) rotate(${28 * q})`}><Tx x={0} y={0} s={112} cor={q > 0.05 ? DS.cor.alerta.hex : DS.cor.acento.deep}>0</Tx></g></g>;
/** Contador de mensagens. */
export const Cont: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-215} width={600} height={360} rx={70} fill="#F4F4F2" /><path d="M-170 130 L-210 215 L-70 140 Z" fill="#F4F4F2" /><path d="M-160 138 H-80" stroke="#F4F4F2" strokeWidth={22} /><Tx y={16} s={230} cor={DS.cor.alerta.fundo}>{String(n)}</Tx><Tx y={104} s={70} cor={INK}>mensagens</Tx></g>;
/** Duas perguntas que chegam. */
export const Cheg: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["ainda tem?", "aceita à vista?"].map((x, i) => n > i ? <g key={x} transform={`translate(${-50 + i * 60} ${-100 + i * 190})`}><rect x={-300} y={-76} width={600} height={152} rx={44} fill="#F4F4F2" /><Tx y={28} s={80} cor={INK}>{x}</Tx></g> : null)}</g>;
/** Anúncio apagado: moldura vazia que some. */
export const Apag: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={1 - 0.85 * q}><rect x={-300} y={-190} width={600} height={380} rx={24} fill="#8E9096" /><path d="M-110 60 V-40 L0 -130 L110 -40 V60 Z" fill="#C9CDD4" /><path d="M-190 130 H190" stroke={INK} strokeWidth={14} /></g><path d={`M${-300 + 600 * Math.min(1, q * 1.2)} -215 V215`} stroke={DS.cor.alerta.hex} strokeWidth={18} /></g>;
/** Resposta em três frases. */
export const Resp3: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["errei o preço", "o certo é 450 mil", "qual a sua faixa?"].map((x, i) => n > i ? <g key={x} transform={`translate(0 ${-144 + i * 144})`}><rect x={-350} y={-60} width={700} height={120} rx={34} fill={A.hex} /><Tx y={24} s={70} cor={DS.cor.acento.ink}>{x}</Tx></g> : null)}</g>;
/** Conferência: preço, telefone, bairro. */
export const Confe: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-330} y={-215} width={660} height={430} rx={22} fill="#F4F4F2" />{["preço", "telefone", "bairro"].map((x, i) => <g key={x} transform={`translate(0 ${-134 + i * 134})`}><rect x={-276} y={-46} width={92} height={92} rx={16} fill={n > i ? A.hex : "#C9CDD4"} />{n > i ? <path d="M-254 0 L-236 22 L-204 -22" fill="none" strokeWidth={15} stroke={DS.cor.acento.ink} /> : null}<Tx x={60} y={28} s={82} cor={INK}>{x}</Tx></g>)}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_quarenta - 0.35;
  const t3 = c.t_trinta - 0.75;
  const t4 = c.t_tem - 0.35;
  const t5 = c.p_apaga - 0.55;
  const t6 = c.p_golpe - 1.6;
  const t7 = c.v_erro - 0.45;
  const t8 = c.v_decidir - 0.6;
  const t9 = c.a_responda - 0.35;
  const t10 = c.a_rir - 0.5;
  const t11 = c.a_responder - 0.45;
  const t12 = c.a_confira - 1.1;
  const t13 = c.d_assume - 0.5;
  const t14 = c.d_conversar - 1.0;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 o zero cai", a: 0, b: t2, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.h_anuncio, c.h_zero], punch: [{ at: c.h_anuncio, s: 1.03 }, { at: c.h_zero, s: 1.03 }],
      svg: (t) => (<><g transform="translate(540 648)"><Prec q={prog(t, 0.35, 0.6, ease.in)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="FALTOU UM ZERO" cor="red" size={68} />,
      flash: c.h_anuncio - 0.05,
    },
    {
      id: "2 quarenta e cinco mil", a: t2, b: t3, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_quarenta], punch: [{ at: c.t_quarenta, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t2} x={540} y={610}><g transform="scale(0.98)"><Cartao k="R$ 45 MIL" on={false} s={112} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} fala braco={gesto(t, t2, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="NO AR" cor="red" size={70} />,
    },
    {
      id: "3 trinta mensagens", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_trinta], punch: [{ at: c.t_trinta, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Cont n={Math.round(3 + 27 * prog(t, t3, 0.7, ease.linear))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="EM 10 MINUTOS" cor="red" size={66} />,
    },
    {
      id: "4 ainda tem", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_tem, c.t_vista], punch: [{ at: c.t_tem, s: 1.02 }, { at: c.t_vista, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Cheg n={1 + (t > c.t_vista - 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="TODO MUNDO QUER" size={62} />,
    },
    {
      id: "5 apaga e some", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_apaga, c.p_some], punch: [{ at: c.p_apaga, s: 1.05 }, { at: c.p_some, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Apag q={prog(t, t5 + 0.15, 0.6)} /></g><g opacity={1 - 0.8 * prog(t, c.p_some - 0.2, 0.3)}><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={30} /></g></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="VOCÊ APAGA E SOME" cor="red" size={62} />,
    },
    {
      id: "6 golpe", a: t6, b: t7, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_golpe], punch: [{ at: c.p_golpe, s: 1.04 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={100}>Era</Tx><Tx y={80} s={100}>golpe?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="triste" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="30 PESSOAS ACHANDO" cor="red" size={62} />,
    },
    {
      id: "7 o erro aconteceu", a: t7, b: t8, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.v_erro], punch: [{ at: c.v_erro, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Prec q={1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="JÁ ACONTECEU" size={68} />,
    },
    {
      id: "8 o que fazer", a: t8, b: t9, clima: "evento", vin: 0.8, push: 0.015, hits: [c.v_decidir], punch: [{ at: c.v_decidir, s: 1.03 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={610}><g transform="scale(0.98)"><Cartao k="E AGORA?" on={false} s={112} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="VOCÊ DECIDE" size={68} />,
    },
    {
      id: "9 três frases", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_errei, c.a_certo, c.a_faixa], punch: [{ at: c.a_errei, s: 1.02 }, { at: c.a_certo, s: 1.02 }, { at: c.a_faixa, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 664)"><g transform="scale(0.9)"><Resp3 n={1 + (t > c.a_certo - 0.4 ? 1 : 0) + (t > c.a_faixa - 0.7 ? 1 : 0)} /></g></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="RESPONDA A CADA UM" cor="green" size={62} />,
    },
    {
      id: "10 um ri", a: t10, b: t11, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_rir], punch: [{ at: c.a_rir, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t10} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={42} s={128}>Kkkkk!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="UM VAI RIR" size={68} />,
    },
    {
      id: "11 outro responde", a: t11, b: t12, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_responder], punch: [{ at: c.a_responder, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={102}>Procuro</Tx><Tx y={80} s={102}>até 480.</Tx></Balao></Pop><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={30} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={5} humor="feliz" olhar={-0.6} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="OUTRO RESPONDE" cor="green" size={64} />,
    },
    {
      id: "12 confira três", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_confira, c.a_telefone, c.a_bairro], punch: [{ at: c.a_confira, s: 1.02 }, { at: c.a_telefone, s: 1.02 }, { at: c.a_bairro, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Confe n={(t > c.a_telefone - 0.95 ? 1 : 0) + (t > c.a_telefone - 0.15 ? 1 : 0) + (t > c.a_bairro - 0.15 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="ANTES DO PRÓXIMO" cor="green" size={62} />,
    },
    {
      id: "13 assume", a: t13, b: t14, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_assume], punch: [{ at: c.d_assume, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Prec q={1 - prog(t, t13 + 0.1, 0.45, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="ASSUMA O ERRO" cor="green" size={68} />,
    },
    {
      id: "14 conversar", a: t14, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_conversar], punch: [{ at: c.d_conversar, s: 1.03 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><Pop t={t} at={t14} x={540} y={610}><g transform="scale(0.98)"><Cartao k="NOVA CONVERSA" on={true} s={72} /></g></Pop><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} fala braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={5} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="UMA CHANCE" cor="green" size={68} />,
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
