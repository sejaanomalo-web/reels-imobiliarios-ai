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
 * ATIVO-D0215-21 — "A última frase da ligação" (grade 15/02/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Escreva a última frase → a ligação de sempre → tudo igual → não tinha para onde ir → escreva o fim → a primeira aparece.
 * Exercício autoral; situação ilustrativa.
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
/** Papel com a última frase (680 × 430): `tx` texto, `p` 0–1 lápis escrevendo. */
export const Papel: React.FC<{ tx?: string; s?: number; ok?: boolean; p?: number }> = ({ tx = "", s = 64, ok = false, p = 1 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-340} y={-200} width={680} height={400} rx={18} fill="#F4F4F2" /><path d="M-290 -110 H290 M-290 -30 H290 M-290 130 H290" stroke="#C9CDD4" strokeWidth={9} /><path d="M-290 72 H290" stroke={ok ? A.hex : INK} strokeWidth={14} />{tx !== "" && p > 0.5 ? <Tx x={-52} y={46} s={s} cor={INK}>{tx}</Tx> : null}<g transform={`translate(${-250 + 500 * (tx === "" ? 0 : p)} 58) rotate(28)`}><path d="M0 0 L-24 -46 V-190 H24 V-46 Z" fill="#8E9096" /><path d="M0 0 L-12 -24 H12 Z" fill={INK} /></g></g>;
/** Estrada: `b` 0 acaba no nada, 1 bandeira verde no fim; `u` 0–1 carrinho-telefone andando. */
export const Estr: React.FC<{ b: number; u: number }> = ({ b, u }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-215} width={690} height={430} rx={24} fill="#1B2433" /><path d="M-345 215 V150 H345 V191 Q345 215 321 215 Z" fill="#3A4A60" /><path d={b > 0.5 ? "M-345 150 H345" : "M-345 150 H120"} stroke="#F4F4F2" strokeWidth={26} />{b < 0.5 ? <path d="M150 150 H176 M210 150 H222" stroke="#8E9096" strokeWidth={16} /> : null}<path d="M-320 150 H110" stroke="#59606E" strokeWidth={8} strokeDasharray="36 30" /><g transform={`translate(${-270 + (b > 0.5 ? 430 : 330) * u} 76)`}><rect x={-44} y={-80} width={88} height={150} rx={16} fill="#C9CDD4" /><rect x={-30} y={-62} width={60} height={104} rx={6} fill="#3A4A60" /></g>{b > 0.02 ? <g transform={`translate(262 150) scale(1 ${b})`}><path d="M0 0 V-290" strokeWidth={18} stroke="#F4F4F2" /><path d="M0 -286 L-150 -232 L0 -176 Z" fill={A.hex} /></g> : null}</g>;
/** Fone no gancho. */
export const Gan: React.FC = () => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-190 170 Q-190 10 -90 -20 H90 Q190 10 190 170 Z" fill="#59606E" /><circle cy={82} r={58} fill="#F4F4F2" /><circle cy={82} r={20} fill="#59606E" /><path d="M-260 -60 Q-270 -160 -120 -170 H120 Q270 -160 260 -60 L150 -40 Q150 -96 110 -100 H-110 Q-150 -96 -150 -40 Z" fill="#8E9096" /></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_ultima - 0.7;
  const t3 = c.t_ninguem - 0.65;
  const t4 = c.t_achou - 1.2;
  const t5 = c.p_vi - 0.85;
  const t6 = c.p_chama - 0.95;
  const t7 = c.p_igual - 1.2;
  const t8 = c.v_errado - 1.2;
  const t9 = c.v_ir - 1.45;
  const t10 = c.a_papel - 0.75;
  const t11 = c.a_sabado - 0.95;
  const t12 = c.a_fora - 0.8;
  const t13 = c.a_ligue - 0.45;
  const t14 = c.a_anote - 1.2;
  const t15 = c.a_nenhuma - 1.9;
  const t16 = c.d_ultima - 0.75;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 antes de ligar", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_ligar], punch: [{ at: c.h_ligar, s: 1.03 }],
      svg: (t) => (<><g transform="translate(540 648)"><Gan /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="ANTES DE LIGAR" size={68} />,
      flash: c.h_ligar - 0.05,
    },
    {
      id: "2 última frase", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.h_ultima], punch: [{ at: c.h_ultima, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Papel /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="ESCREVA A ÚLTIMA FRASE" cor="green" size={56} />,
    },
    {
      id: "3 ninguém faz", a: t3, b: t4, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.t_ninguem], punch: [{ at: c.t_ninguem, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={610}><g transform="scale(0.98)"><Cartao k="QUASE NINGUÉM" on={false} s={68} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="FAZ ISSO?" size={70} />,
    },
    {
      id: "4 o que achou", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_achou], punch: [{ at: c.t_achou, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={98}>E aí, o que</Tx><Tx y={80} s={98}>achou?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="A PERGUNTA DE SEMPRE" cor="red" size={58} />,
    },
    {
      id: "5 não vi", a: t5, b: t6, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_vi], punch: [{ at: c.p_vi, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t5} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={33} s={100}>Ainda não vi.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="neutro" olhar={0} fala braco={30} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="E ELE" size={72} />,
    },
    {
      id: "6 me chama", a: t6, b: t7, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_chama], punch: [{ at: c.p_chama, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={98}>Tranquilo,</Tx><Tx y={80} s={98}>me chama.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} fala braco={30} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="E VOCÊ" size={72} />,
    },
    {
      id: "7 tudo igual", a: t7, b: t8, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_igual], punch: [{ at: c.p_igual, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t7} x={540} y={610}><g transform="scale(0.98)"><Cartao k="TUDO IGUAL" on={false} s={96} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="DESLIGOU" cor="red" size={72} />,
    },
    {
      id: "8 não deu errado", a: t8, b: t9, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.v_errado], punch: [{ at: c.v_errado, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Estr b={0} u={prog(t, t8, 1.2, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="NÃO DEU ERRADO" size={64} />,
    },
    {
      id: "9 sem destino", a: t9, b: t10, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_ir], punch: [{ at: c.v_ir, s: 1.04 }],
      svg: (t) => (<><g transform="translate(540 648)"><Estr b={0} u={1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="SÓ NÃO TINHA AONDE IR" cor="red" size={56} />,
    },
    {
      id: "10 pegue um papel", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_papel], punch: [{ at: c.a_papel, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Papel /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t10, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="COMO ELA TERMINA?" cor="green" size={62} />,
    },
    {
      id: "11 sábado às dez", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_sabado], punch: [{ at: c.a_sabado, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Papel tx="sábado às dez" s={66} ok p={prog(t, t11, 0.6, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="COMBINADO" cor="green" size={72} />,
    },
    {
      id: "12 esse está fora", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_fora], punch: [{ at: c.a_fora, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Papel tx="esse está fora" s={68} ok p={prog(t, t12, 0.6, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="OU ENTÃO" size={70} />,
    },
    {
      id: "13 agora ligue", a: t13, b: t14, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_ligue], punch: [{ at: c.a_ligue, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Estr b={1} u={prog(t, c.a_ligue - 0.2, 1.6, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="LEVE A CONVERSA ATÉ LÁ" cor="green" size={56} />,
    },
    {
      id: "14 anote a outra", a: t14, b: t15, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_anote], punch: [{ at: c.a_anote, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Papel tx="o que ele disse" s={66} p={prog(t, c.a_anote - 0.4, 0.6, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="TERMINOU DE OUTRO JEITO?" size={54} />,
    },
    {
      id: "15 ainda não ligue", a: t15, b: t16, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.a_nenhuma], punch: [{ at: c.a_nenhuma, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Gan /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="SEM FRASE, NÃO LIGUE" cor="red" size={58} />,
    },
    {
      id: "16 a primeira aparece", a: t16, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_ultima, c.d_primeira], punch: [{ at: c.d_ultima, s: 1.02 }, { at: c.d_primeira, s: 1.02 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 648)"><Estr b={1} u={prog(t, t16, 1.2, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="QUEM SABE O FIM COMEÇA" cor="green" size={56} />,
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
