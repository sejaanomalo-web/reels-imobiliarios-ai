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
 * ATIVO-D0224-10 — "Tem gente dormindo no quarto" (grade 24/02/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Porta abre e tem um pé para fora da coberta → turno da madrugada → todo mundo sussurra → faltou marcar com o morador → três perguntas, foto e volta curta → porta fechada vira imaginação.
 * Situação e personagens fictícios.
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
/** Quarto com alguém dormindo: `p` 0–1 porta aberta, `d` 0–1 dorminhoco. */
export const Qto: React.FC<{ p: number; d: number; t?: number }> = ({ p, d, t = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-210} width={690} height={420} rx={28} fill="#3A4A60" /><rect x={120} y={-170} width={150} height={120} fill="#59606E" strokeWidth={9} /><path d="M195 -170 V-50" strokeWidth={8} /><path d="M-290 60 V200 M280 -30 V200" strokeWidth={24} stroke="#8E9096" /><rect x={-290} y={96} width={570} height={66} rx={16} fill="#8E9096" /><g opacity={d}><circle cx={196} cy={50} r={46} fill={DS.apoio.pele[1]} strokeWidth={10} /><path d="M176 48 h16 M206 48 h16" strokeWidth={7} /><path d={`M150 98 Q120 ${-6 + 6 * Math.sin(t * 2.4)} 20 6 Q-120 20 -200 60 L-206 98 Z`} fill="#F4F4F2" /><path d="M-206 92 q-46 -6 -50 -40 q26 -12 34 10 z" fill={DS.apoio.pele[1]} strokeWidth={9} />{[0, 1, 2].map((i) => { const k = (t * 0.5 + i / 3) % 1; return <g key={i} opacity={Math.sin(k * Math.PI)} transform={`translate(${70 - 60 * k - i * 14} ${-20 - 120 * k})`}><Tx y={0} s={50 + 26 * k} cor="#F4F4F2">Z</Tx></g>; })}</g>{p < 0.98 ? <g><rect x={-345} y={-210} width={690 * (1 - 0.86 * p)} height={420} rx={28} fill="#F4F4F2" /><circle cx={-345 + 690 * (1 - 0.86 * p) - 44} cy={10} r={17} fill={INK} strokeWidth={0} /></g> : null}</g>;
/** Turno da madrugada: `n` 0–2 (lua, sol das 7h). */
export const Tur: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["trabalha", "dorme"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(${-178 + i * 356} 0)`} opacity={on ? 1 : 0.45}><rect x={-160} y={-200} width={320} height={400} rx={30} fill={i ? "#C9CDD4" : "#3A4A60"} />{i ? <><circle cy={-60} r={54} fill="#F4F4F2" /><path d="M0 -142 V-162 M0 22 V42 M-82 -60 H-102 M82 -60 H102 M-58 -118 l-14 -14 M58 -118 l14 -14" strokeWidth={12} /></> : <path d="M34 -132 A78 78 0 1 0 60 -20 A60 60 0 0 1 34 -132 Z" fill="#F4F4F2" />}<Tx y={98} s={62} cor={i ? INK : "#F4F4F2"}>{i ? "7h" : "3h"}</Tx><Tx y={164} s={50} cor={i ? INK : "#F4F4F2"}>{x}</Tx></g>; })}</g>;
/** Cozinha vista com pressa: `n` segundos. */
export const Czi: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-210} width={690} height={420} rx={28} fill="#59606E" /><path d="M-300 40 H60 V196 H-300 Z" fill="#8E9096" /><path d="M-314 40 H74" strokeWidth={18} /><path d="M-180 48 V196 M-60 48 V196" strokeWidth={9} /><rect x={-290} y={-170} width={330} height={90} fill="#C9CDD4" strokeWidth={10} /><path d="M-180 -170 V-80 M-70 -170 V-80" strokeWidth={9} /><path d="M-130 34 V-14 q0 -26 28 -26 h20" fill="none" strokeWidth={12} /><circle cx={206} cy={-10} r={116} fill="#F4F4F2" /><path d="M206 -126 V-150 M184 -154 H228" strokeWidth={14} /><Tx x={206} y={16} s={76} cor={n > 24 ? DS.cor.alerta.fundo : INK}>{`${Math.round(n)}s`}</Tx></g>;
/** Porta fechada: `q` 0–1 interrogação, `m` 0–1 nuvem da imaginação. */
export const Pft: React.FC<{ q: number; m?: number }> = ({ q, m = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-345 200 H345" strokeWidth={16} stroke="#C9CDD4" /><g transform={`translate(${-190 * m} 0)`}><rect x={-130} y={-200} width={260} height={400} fill="#59606E" /><rect x={-104} y={-174} width={208} height={374} fill="#F4F4F2" /><circle cx={74} cy={30} r={16} fill={INK} strokeWidth={0} /><g opacity={q * (1 - m)}><Tx x={-10} y={30} s={190} cor={INK}>?</Tx></g></g>{m > 0.02 ? <g transform={`translate(150 -40) scale(${m})`}><path d="M-150 90 Q-210 60 -178 -10 Q-190 -100 -90 -112 Q-40 -176 50 -138 Q150 -140 158 -50 Q206 20 140 74 Q90 118 10 98 Q-70 126 -150 90 Z" fill={DS.cor.alerta.hex} /><path d="M-90 -50 L-40 -10 L-66 30 L-16 66 M20 -90 L46 -40 L22 -6" fill="none" strokeWidth={12} /><Tx x={56} y={56} s={54} cor={INK}>mofo?</Tx><circle cx={-166} cy={126} r={20} fill={DS.cor.alerta.hex} strokeWidth={9} /><circle cx={-206} cy={166} r={11} fill={DS.cor.alerta.hex} strokeWidth={8} /></g> : null}</g>;
/** Agenda da visita: `n` 0–2 linhas. */
export const Agv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-330} y={-200} width={660} height={400} rx={32} fill="#F4F4F2" /><path d="M-190 -230 V-170 M190 -230 V-170" strokeWidth={20} /><Tx y={-104} s={66} cor={INK}>visita das 10h</Tx>{["casa", "morador"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-4 + i * 122})`} opacity={on ? 1 : 0.4}><rect x={-296} y={-50} width={592} height={104} rx={24} fill={i ? DS.cor.alerta.hex : A.hex} strokeWidth={9} /><Tx x={-110} y={20} s={60} cor={i ? INK : DS.cor.acento.ink}>{x}</Tx>{i ? <Tx x={196} y={20} s={60} cor={INK}>?</Tx> : <path d="M172 2 l22 24 l44 -50" fill="none" strokeWidth={14} />}</g>; })}</g>;
/** Três perguntas ao morador: `n` 0–3. */
export const Pgt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["quem vai estar?", "dorme de dia?", "fica fechado?"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-140 + i * 140})`}><rect x={-330} y={-58} width={660} height={118} rx={30} fill={on ? A.hex : "#59606E"} /><Tx y={22} s={62} cor={on ? DS.cor.acento.ink : "#C9CDD4"}>{x}</Tx></g>; })}</g>;
/** Relógio da visita: `p` 0–1 vai de 10h para 15h. */
export const Rlj: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><circle r={196} fill={p > 0.6 ? A.hex : "#F4F4F2"} />{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => <path key={i} d="M0 -166 V-142" transform={`rotate(${i * 30})`} strokeWidth={12} />)}<path d="M0 0 V-120" transform={`rotate(${p * 1800})`} strokeWidth={15} /><path d="M0 0 V-80" transform={`rotate(${300 + 150 * p})`} strokeWidth={20} /><circle r={14} fill={INK} strokeWidth={0} /></g>;
/** Foto do quarto com a medida: `p` 0–1 medida. */
export const Fto: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-330} y={-210} width={660} height={420} rx={24} fill="#F4F4F2" /><rect x={-296} y={-178} width={592} height={270} fill="#59606E" strokeWidth={10} /><rect x={-250} y={-150} width={130} height={110} fill="#C9CDD4" strokeWidth={8} /><path d="M40 60 V-30 H270 V60 Z" fill="#8E9096" /><rect x={-40} y={10} width={310} height={56} rx={12} fill="#F4F4F2" strokeWidth={10} /><g opacity={p}><path d={`M-270 130 H${-270 + 540 * p} M-270 112 V148 M${-270 + 540 * p} 112 V148`} strokeWidth={13} /><rect x={-130} y={100} width={260} height={92} rx={18} fill={A.hex} strokeWidth={9} /><Tx y={166} s={58} cor={DS.cor.acento.ink}>3 × 4 m</Tx></g></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_filho - 0.7;
  const t3 = c.p_devagar - 0.8;
  const t4 = c.p_sussurrar - 0.9;
  const t5 = c.p_trinta - 1.2;
  const t6 = c.p_quarto - 1.0;
  const t7 = c.v_casa - 1.4;
  const t8 = c.a_vespera - 0.7;
  const t9 = c.a_estar - 0.9;
  const t10 = c.a_hora - 1.2;
  const t11 = c.a_foto - 0.7;
  const t12 = c.a_baixinho - 1.6;
  const t13 = c.a_volta - 1.0;
  const t14 = c.d_fechada - 0.5;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 a porta abre", a: 0, b: t2, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.h_porta, c.h_dormindo], punch: [{ at: c.h_porta, s: 1.02 }, { at: c.h_dormindo, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 664)"><Qto p={prog(t, c.h_porta - 0.4, 0.6, ease.inOut)} d={1} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={gesto(t, 0, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="TEM GENTE AÍ" cor="red" size={74} />,
      flash: c.h_dormindo - 0.05,
    },
    {
      id: "2 o turno da noite", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_filho, c.t_madrugada, c.t_sete], punch: [{ at: c.t_filho, s: 1.0 }, { at: c.t_madrugada, s: 1.0 }, { at: c.t_sete, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 648)"><Tur n={(t > c.t_madrugada - 0.2 ? 1 : 0) + (t > c.t_sete - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="O FILHO DA DONA" size={68} />,
    },
    {
      id: "3 fecha devagar", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_devagar], punch: [{ at: c.p_devagar, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 664)"><Qto p={1 - prog(t, c.p_devagar - 0.6, 1.2, ease.inOut)} d={1} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="BEM DEVAGAR" size={72} />,
    },
    {
      id: "4 todo mundo sussurra", a: t4, b: t5, clima: "conflito", vin: 0.74, push: 0.015, hits: [c.p_sussurrar], punch: [{ at: c.p_sussurrar, s: 1.0 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><Pop t={t} at={t4} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>fala baixo…</Tx><Tx y={80} s={92}>psiu!</Tx></Balao></Pop><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="TODO MUNDO SUSSURRA" cor="red" size={58} />,
    },
    {
      id: "5 a cozinha em 30 segundos", a: t5, b: t6, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_trinta, c.p_barulho], punch: [{ at: c.p_trinta, s: 1.02 }, { at: c.p_barulho, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 662)"><Czi n={30 * prog(t, t5, 1.6, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="VISITA COM PRESSA" cor="red" size={66} />,
    },
    {
      id: "6 sem ver o quarto", a: t6, b: t7, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_quarto], punch: [{ at: c.p_quarto, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 662)"><Pft q={prog(t, c.p_quarto - 0.3, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="NÃO VIU O QUARTO" cor="red" size={66} />,
    },
    {
      id: "7 faltou o morador", a: t7, b: t8, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.v_casa, c.v_mora], punch: [{ at: c.v_casa, s: 1.0 }, { at: c.v_mora, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Agv n={(t > c.v_casa - 0.2 ? 1 : 0) + (t > c.v_mora - 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="FALTOU UM AVISO" size={68} />,
    },
    {
      id: "8 na véspera", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_vespera, c.a_morador], punch: [{ at: c.a_vespera, s: 1.05 }, { at: c.a_morador, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={610}><g transform="scale(0.98)"><Cartao k="NA VÉSPERA" on={true} s={98} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="LIGUE PARA O MORADOR" cor="green" size={58} />,
    },
    {
      id: "9 três perguntas", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_estar, c.a_dorme, c.a_comodo], punch: [{ at: c.a_estar, s: 1.0 }, { at: c.a_dorme, s: 1.0 }, { at: c.a_comodo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 662)"><Pgt n={(t > c.a_estar - 0.5 ? 1 : 0) + (t > c.a_dorme - 0.3 ? 1 : 0) + (t > c.a_comodo - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="PERGUNTE ISTO" cor="green" size={72} />,
    },
    {
      id: "10 outra hora", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_hora], punch: [{ at: c.a_hora, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 662)"><Rlj p={prog(t, c.a_hora - 0.5, 0.6, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="MUDE A HORA" cor="green" size={74} />,
    },
    {
      id: "11 a foto com medida", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_foto, c.a_medida], punch: [{ at: c.a_foto, s: 1.0 }, { at: c.a_medida, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 662)"><Fto p={prog(t, c.a_medida - 0.3, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="OU PEÇA A FOTO" cor="green" size={72} />,
    },
    {
      id: "12 baixinho", a: t12, b: t13, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_baixinho], punch: [{ at: c.a_baixinho, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>É um quarto</Tx><Tx y={80} s={92}>de 3 por 4.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="CONTE BAIXINHO" cor="green" size={70} />,
    },
    {
      id: "13 volta curta", a: t13, b: t14, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_volta, c.a_dez], punch: [{ at: c.a_volta, s: 1.05 }, { at: c.a_dez, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t13} x={540} y={610}><g transform="scale(0.98)"><Cartao k="VOLTA CURTA" on={true} s={88} /></g></Pop><Pop t={t} at={c.a_dez - 0.25} x={540} y={800}><g transform="scale(0.8)"><Cartao k="10 MINUTOS" on={false} s={72} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="SÓ AQUELE CÔMODO" cor="green" size={66} />,
    },
    {
      id: "14 a imaginação", a: t14, b: tFim, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.d_fechada, c.d_pior], punch: [{ at: c.d_fechada, s: 1.0 }, { at: c.d_pior, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 662)"><Pft q={1} m={prog(t, c.d_pior - 1.6, 0.5, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="PORTA FECHADA" size={72} />,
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
