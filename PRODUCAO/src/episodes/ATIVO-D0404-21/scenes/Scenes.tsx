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
 * ATIVO-D0404-21 — "A conversa do carro" (grade 04/04/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Porta e carro → e aí, gostou? → gostei, mas é caro → carro cheio de interrogação → escolher o assunto → papel com três perguntas → canto da sala → o que mudar → a peça que falta → me mandem só a terceira → nada de resposta na calçada → mensagem à noite → caro × dúvida → próxima conversa → pergunta no carro.
 * Casal, trajeto e mensagem inventados. Fontes na Parte A do roteiro.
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
/** Carro de lado (chão em 0, ~520 × 260): `k` cor. */
const Car: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-250 -40 V-112 Q-250 -138 -220 -142 L-150 -150 L-92 -232 Q-80 -246 -60 -246 H66 Q86 -246 98 -230 L154 -150 L222 -134 Q250 -128 250 -98 V-40 Z" fill={k} /><path d="M-104 -152 L-58 -210 H-8 V-152 Z M22 -152 V-210 H58 L104 -152 Z" fill="#F4F4F2" strokeWidth={11} />{[-146, 148].map((q) => <g key={q}><circle cx={q} cy={-38} r={46} fill="#59606E" /><circle cx={q} cy={-38} r={17} fill="#C9CDD4" strokeWidth={9} /></g>)}</g>;
/** Papel com três linhas (centro em 0, 300 × 380). */
const Ppl: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-150} y={-190} width={300} height={380} rx={20} fill="#F4F4F2" />{[1, 2, 3].map((i) => <g key={i} transform={`translate(0 ${-222 + i * 112})`}><circle cx={-88} r={38} fill={k} strokeWidth={11} /><Tx x={-88} y={20} s={54} cor={INK}>{String(i)}</Tx><path d="M-26 0 H112" stroke="#C9CDD4" strokeWidth={18} /></g>)}</g>;
/** Porta × carro: `n` 0–2. */
export const Prc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 1 ? 0.45 : n > 0 ? 1 : 0.5}><rect x={-336} y={-180} width={200} height={354} fill="#59606E" /><rect x={-314} y={-158} width={156} height={332} fill="#C9CDD4" /><circle cx={-184} cy={16} r={12} fill="#F4F4F2" strokeWidth={9} /></g><path d="M-336 174 H336" stroke="#C9CDD4" strokeWidth={18} /><g opacity={n > 1 ? 1 : 0.4}><Car x={110} y={170} s={0.88} k={n > 1 ? A.hex : "#8E9096"} /></g></g>;
/** Carro cheio de dúvida: `n` 0–2. */
export const Dvd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-336 180 H336" stroke="#C9CDD4" strokeWidth={18} /><Car x={0} y={176} s={0.96} k={n > 1 ? DS.cor.alerta.hex : "#8E9096"} />{[[-210, -40, 90], [-104, -120, 120], [20, -140, 150], [140, -112, 120], [236, -36, 90]].map(([x, y, s], i) => (n > 1 || (n > 0 && i === 2)) ? <Tx key={x} x={x} y={y} s={s} cor="#F4F4F2">?</Tx> : null)}</g>;
/** Você fora do carro, o assunto dentro: `n` 0–2. */
export const Ass: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-336 180 H336" stroke="#C9CDD4" strokeWidth={18} /><g opacity={n > 1 ? 0.5 : 1}><circle cx={-262} cy={-22} r={42} fill={DS.apoio.pele[2]} /><path d="M-328 174 Q-328 34 -262 34 Q-196 34 -196 174 Z" fill="#2C3E66" /></g><Car x={90} y={176} s={0.9} k={n > 1 ? A.hex : "#8E9096"} /><g opacity={n > 1 ? 1 : 0.25}><path d="M-44 -196 H224 Q248 -196 248 -172 V-108 Q248 -84 224 -84 H120 L92 -52 L78 -84 H-44 Q-68 -84 -68 -108 V-172 Q-68 -196 -44 -196 Z" fill="#F4F4F2" /><Tx x={90} y={-120} s={62} cor={INK}>assunto</Tx></g></g>;
/** O papel entregue: `n` 0–1. */
export const Pap: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.5} transform={`rotate(${n > 0 ? -3 : 0})`}><Ppl x={0} y={-4} s={1.04} k={n > 0 ? A.hex : "#C9CDD4"} /></g></g>;
/** Planta com o canto imaginado: `n` 0–1. */
export const Cnt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-190} width={600} height={370} rx={10} fill="#F4F4F2" /><path d="M40 -190 V-20 M40 60 V180 M40 20 H300" /><rect x={-260} y={-150} width={200} height={76} rx={14} fill="#C9CDD4" strokeWidth={11} /><rect x={120} y={-150} width={130} height={110} rx={12} fill="#C9CDD4" strokeWidth={11} />{[[-160, 80], [190, 104]].map(([x, y], i) => <g key={x} transform={`translate(${x} ${y})`} opacity={n > 0 ? 1 : 0.25}><circle r={58} fill={i ? "#6E86B0" : A.hex} /><Tx y={24} s={62} cor={INK}>{i ? "B" : "A"}</Tx></g>)}</g>;
/** O que mudar: parede sendo pintada, `p` 0–1. */
export const Mud: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-320} y={-196} width={640} height={380} rx={14} fill="#8E9096" /><rect x={-314} y={-190} width={628 * p} height={368} fill={A.hex} strokeWidth={0} /><rect x={-320} y={-196} width={640} height={380} rx={14} fill="none" /><g transform={`translate(${-310 + 600 * p} ${-20 + 60 * Math.sin(p * 18)})`}><rect x={-40} y={-90} width={80} height={180} rx={18} fill="#F4F4F2" /><path d="M0 90 V130 H60 V190" fill="none" strokeWidth={17} /></g></g>;
/** A peça que falta: `n` 0–1. */
export const Fal: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2, 3].map((i) => { const f = i === 3; return <g key={i} transform={`translate(${-150 + (i % 2) * 190 + (f && n < 1 ? 70 : 0)} ${-104 + Math.floor(i / 2) * 190 + (f && n < 1 ? 30 : 0)})`}><rect x={-92} y={-92} width={184} height={184} rx={12} fill={f ? (n > 0 ? A.hex : "#59606E") : "#F4F4F2"} strokeDasharray={f && n < 1 ? "28 24" : undefined} />{f ? <Tx y={44} s={130} cor={n > 0 ? INK : "#F4F4F2"}>?</Tx> : <path d="M-44 0 l30 32 l58 -66" fill="none" stroke="#8E9096" strokeWidth={22} />}</g>; })}</g>;
/** Não cobre na calçada: `n` 0–1. */
export const Clc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(0 -20)"><path d="M-240 -130 H240 Q280 -130 280 -90 V50 Q280 90 240 90 H40 L0 146 L-30 90 H-240 Q-280 90 -280 50 V-90 Q-280 -130 -240 -130 Z" fill="#F4F4F2" /><Tx y={14} s={106} cor={INK}>e então?</Tx></g>{n > 0 ? <><path d="M-250 130 L250 -170" strokeWidth={44} /><path d="M-250 130 L250 -170" stroke={DS.cor.alerta.hex} strokeWidth={24} /></> : null}</g>;
/** Mensagem à noite: `n` 0–1. */
export const Msg: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-206} width={600} height={404} rx={36} fill="#2C3444" /><path d="M214 -160 a44 44 0 1 0 44 58 a36 36 0 0 1 -44 -58 Z" fill="#F4F4F2" strokeWidth={9} /><Tx x={-120} y={-118} s={62} cor="#F4F4F2">21:40</Tx><g opacity={n > 0 ? 1 : 0.2}><rect x={-256} y={-66} width={512} height={216} rx={28} fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx y={22} s={56} cor={INK}>dá p/ financiar</Tx><Tx y={104} s={62} cor={INK}>a reforma?</Tx></g></g>;
/** Não era caro, era dúvida: `n` 0–2. */
export const Rev: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 1 ? 0.5 : 1}><rect x={-240} y={-200} width={480} height={160} rx={24} fill="#F4F4F2" /><Tx y={-86} s={100} cor={INK}>é caro</Tx>{n > 0 ? <><path d="M-190 -60 L190 -180" strokeWidth={40} /><path d="M-190 -60 L190 -180" stroke={DS.cor.alerta.hex} strokeWidth={21} /></> : null}</g><g opacity={n > 1 ? 1 : 0.3}><rect x={-280} y={8} width={560} height={176} rx={24} fill={n > 1 ? A.hex : "#C9CDD4"} /><Tx y={134} s={110} cor={INK}>é dúvida</Tx></g></g>;
/** Próxima conversa marcada: `n` 0–1. */
export const Mrq: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-230} y={-150} width={460} height={336} rx={26} fill="#F4F4F2" /><rect x={-230} y={-150} width={460} height={88} rx={26} fill={n > 0 ? A.hex : "#C9CDD4"} /><path d="M-120 -192 V-114 M120 -192 V-114" strokeWidth={18} />{n > 0 ? <><Tx y={46} s={90} cor={INK}>quarta</Tx><Tx y={140} s={90} cor={INK}>19h</Tx></> : null}</g>;
/** O papel vai no carro: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-336 186 H336" stroke="#C9CDD4" strokeWidth={18} /><g opacity={n > 0 ? 1 : 0.5}><Car x={0} y={182} s={0.98} k={n > 1 ? A.hex : "#8E9096"} /></g><g opacity={n > 1 ? 1 : 0.25}><path d="M-150 -204 H150 Q176 -204 176 -178 V-112 Q176 -86 150 -86 H34 L4 -60 L-22 -86 H-150 Q-176 -86 -176 -112 V-178 Q-176 -204 -150 -204 Z" fill="#F4F4F2" /><Tx y={-122} s={62} cor={INK}>pergunta</Tx></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_gostou - 1.2;
  const t3 = c.t_caro - 1.1;
  const t4 = c.p_ninguem - 0.55;
  const t5 = c.v_carro - 1.6;
  const t6 = c.a_papel - 1.4;
  const t7 = c.a_canto - 1.6;
  const t8 = c.a_mudariam - 1.5;
  const t9 = c.a_falta - 1.5;
  const t10 = c.a_caminho - 1.1;
  const t11 = c.a_calcada - 1.2;
  const t12 = c.a_mensagem - 0.75;
  const t13 = c.a_caro - 1.05;
  const t14 = c.a_marque - 0.9;
  const t15 = c.d_carro - 1.25;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 porta carro", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_porta, c.h_carro], punch: [{ at: c.h_porta, s: 1.0 }, { at: c.h_carro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prc n={(t > c.h_porta - 0.4 ? 1 : 0) + (t > c.h_carro - 0.4 ? 1 : 0)} /></g><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><Personagem t={t} x={330} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0.5} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={VIS.comprador} seed={5} humor="feliz" olhar={-0.5} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="NA VOLTA PARA CASA" size={64} />,
    },
    {
      id: "2 gostou", a: t2, b: t3, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.t_gostou], punch: [{ at: c.t_gostou, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t2 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={110}>E aí,</Tx><Tx y={80} s={110}>gostou?</Tx></Balao></Pop><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><Personagem t={t} x={330} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0.5} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={VIS.comprador} seed={5} humor="neutro" olhar={-0.5} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="NO CARRO" size={100} />,
    },
    {
      id: "3 caro", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_caro], punch: [{ at: c.t_caro, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t3 + 0.05} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={96}>Gostei...</Tx><Tx y={80} s={96}>mas é caro.</Tx></Balao></Pop><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><Personagem t={t} x={330} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0.5} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={VIS.comprador} seed={5} humor="triste" olhar={-0.5} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="NO CARRO" cor="red" size={100} />,
    },
    {
      id: "4 duvida", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_ninguem, c.p_duvida], punch: [{ at: c.p_ninguem, s: 1.0 }, { at: c.p_duvida, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dvd n={(t > c.p_ninguem - 0.2 ? 1 : 0) + (t > c.p_duvida - 0.6 ? 1 : 0)} /></g><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><Personagem t={t} x={330} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0.5} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={VIS.comprador} seed={5} humor="triste" olhar={-0.5} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="TUDO VIRA DÚVIDA" cor="red" size={68} />,
    },
    {
      id: "5 assunto", a: t5, b: t6, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.v_carro, c.v_assunto], punch: [{ at: c.v_carro, s: 1.0 }, { at: c.v_assunto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ass n={(t > c.v_carro - 0.3 ? 1 : 0) + (t > c.v_assunto - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="ESCOLHA O ASSUNTO" cor="green" size={66} />,
    },
    {
      id: "6 papel", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_papel], punch: [{ at: c.a_papel, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pap n={t > c.a_papel - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="NA DESPEDIDA" size={84} />,
    },
    {
      id: "7 canto", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_canto], punch: [{ at: c.a_canto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cnt n={t > c.a_canto - 0.3 ? 1 : 0} /></g><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><Personagem t={t} x={330} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0.5} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={VIS.comprador} seed={5} humor="feliz" olhar={-0.5} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="1 · SEU CANTO" size={84} />,
    },
    {
      id: "8 mudar", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_mudariam], punch: [{ at: c.a_mudariam, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mud p={prog(t, c.a_mudariam - 0.4, 1.3, ease.inOut)} /></g><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><Personagem t={t} x={330} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0.5} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={VIS.comprador} seed={5} humor="neutro" olhar={-0.5} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="2 · O QUE MUDAR" size={74} />,
    },
    {
      id: "9 falta", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_falta], punch: [{ at: c.a_falta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fal n={t > c.a_falta - 0.2 ? 1 : 0} /></g><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><Personagem t={t} x={330} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0.5} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={VIS.comprador} seed={5} humor="feliz" olhar={-0.5} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="3 · O QUE FALTA" size={74} />,
    },
    {
      id: "10 terceira", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_caminho], punch: [{ at: c.a_caminho, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t10 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Me mandem só</Tx><Tx y={80} s={92}>a terceira!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t10, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="DIGA ASSIM" cor="green" size={96} />,
    },
    {
      id: "11 calcada", a: t11, b: t12, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_calcada], punch: [{ at: c.a_calcada, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Clc n={t > c.a_calcada - 0.5 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="NÃO COBRE NA HORA" cor="red" size={66} />,
    },
    {
      id: "12 mensagem", a: t12, b: t13, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_mensagem], punch: [{ at: c.a_mensagem, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Msg n={t > c.a_mensagem - 0.1 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="À NOITE" cor="green" size={104} />,
    },
    {
      id: "13 revela", a: t13, b: t14, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_caro], punch: [{ at: c.a_caro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rev n={(t > c.a_caro - 0.3 ? 1 : 0) + (t > c.a_caro + 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="OLHA AÍ" cor="green" size={104} />,
    },
    {
      id: "14 marque", a: t14, b: t15, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_marque], punch: [{ at: c.a_marque, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mrq n={t > c.a_marque - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="JÁ MARQUE A PRÓXIMA" cor="green" size={60} />,
    },
    {
      id: "15 final", a: t15, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_carro, c.d_pergunta], punch: [{ at: c.d_carro, s: 1.0 }, { at: c.d_pergunta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_carro - 0.5 ? 1 : 0) + (t > c.d_pergunta - 0.25 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="A PERGUNTA ENTRA" cor="green" size={70} />,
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
