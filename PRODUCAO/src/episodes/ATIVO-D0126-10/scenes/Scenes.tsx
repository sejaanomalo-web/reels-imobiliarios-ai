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
 * ATIVO-D0126-10 — "O alarme da casa disparou" (grade 26/01/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * A sirene no meio da visita → um, dois, três, quatro → o dono não atende e o vizinho filma → ninguém falou do alarme → três perguntas ao
 * pegar a chave → o teste sozinho → a senha deixa a visita acontecer. Situação ilustrativa; não ensina a burlar alarme.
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
const RED = DS.cor.alerta.fundo;
const VIZ = { ...VIS.lider, terno: "#8E9096", sombraTerno: "#6E7480" };
/** Celular de frente com a conversa; `pts` = pontinhos (0–1), `msg` = linhas do balão. */
const Cel: React.FC<{ t: number; pts?: number; msg?: string[]; fs?: number; verde?: boolean; st?: string }> = ({ t, pts = 0, msg, fs = 60, verde = false, st = "" }) => <g stroke={INK} strokeWidth={14} strokeLinejoin="round"><rect x={-400} y={-225} width={800} height={450} rx={60} fill="#22252C" /><rect x={-366} y={-192} width={732} height={384} rx={34} fill="#3A4A60" strokeWidth={8} /><path d="M-366 -110 H366" strokeWidth={6} /><circle cx={-310} cy={-150} r={24} fill="#C9CDD4" strokeWidth={6} /><text x={-268} y={-136} fontFamily={F.sans} fontWeight={700} fontSize={42} fill="#F4F4F2" strokeWidth={0}>Dono</text>{st ? <text x={340} y={-136} textAnchor="end" fontFamily={F.sans} fontWeight={700} fontSize={38} fill={pts > 0.5 ? A.hex : "#C9CDD4"} strokeWidth={0}>{st}</text> : null}
  {pts > 0.02 ? <g opacity={pts} transform="translate(0 45)"><rect x={-200} y={-80} width={400} height={160} rx={70} fill="#F4F4F2" strokeWidth={10} />{[0, 1, 2].map((i) => <circle key={i} cx={-96 + i * 96} cy={-26 * Math.max(0, Math.sin(t * 7 - i * 0.9))} r={28} fill="#22252C" strokeWidth={0} />)}</g> : null}
  {msg ? <g transform="translate(0 45)"><rect x={-345} y={-122} width={690} height={244} rx={34} fill={verde ? A.hex : "#F4F4F2"} strokeWidth={10} />{msg.map((m, i) => <Tx key={i} y={(i - (msg.length - 1) / 2) * fs * 1.22 + fs * 0.35} s={fs} cor={verde ? DS.cor.acento.ink : INK}>{m}</Tx>)}</g> : null}
</g>;
/** Papel com três linhas; cada `p` acende a linha. */
const Lista: React.FC<{ it: [string, number][] }> = ({ it }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round"><rect x={-370} y={-215} width={740} height={430} rx={24} fill="#F4F4F2" />{it.map(([k, p], i) => <g key={i} transform={`translate(0 ${-130 + i * 130})`}><rect x={-325} y={-42} width={84} height={84} rx={18} fill={p > 0.5 ? A.hex : "#F4F4F2"} strokeWidth={10} />{p > 0.5 ? <path d="M-306 0 L-288 20 L-258 -20" fill="none" stroke={DS.cor.acento.ink} strokeWidth={13} strokeLinecap="round" /> : null}<path d="M-205 46 H325" stroke="#C9CDD4" strokeWidth={8} />{p > 0.02 ? <text x={-205} y={26} fontFamily={F.sans} fontWeight={800} fontSize={66} fill={INK} strokeWidth={0} opacity={p}>{k}</text> : null}</g>)}</g>;
/** Sirene de parede (~360 de largura); `on` pisca. */
export const Sirene: React.FC<{ on: number; s?: number }> = ({ on, s = 1 }) => <g transform={`scale(${s})`} stroke={INK} strokeWidth={15} strokeLinejoin="round">{on > 0.05 ? <g stroke={RED} strokeWidth={20} strokeLinecap="round" opacity={on}>{[-62, -32, 32, 62].map((r) => <path key={r} d="M0 -215 V-290" transform={`rotate(${r})`} />)}</g> : null}<path d="M-120 60 V-20 Q-120 -150 0 -150 Q120 -150 120 -20 V60 Z" fill={on > 0.5 ? RED : "#8E9096"} /><path d="M-66 34 V-14 Q-66 -92 0 -92" fill="none" stroke="#F4F4F2" strokeWidth={16} strokeLinecap="round" opacity={0.75} /><rect x={-170} y={60} width={340} height={72} rx={18} fill="#3A4A60" /></g>;
/** Teclado do alarme (420 × 520); `n` dígitos no visor, `luz` "off" | "erro" | "ok". */
export const Teclado: React.FC<{ n: number; luz: "off" | "erro" | "ok"; tecla?: number; s?: number }> = ({ n, luz, tecla = -1, s = 1 }) => { const cor = luz === "ok" ? A.hex : luz === "erro" ? RED : "#59606E"; return <g transform={`scale(${s})`} stroke={INK} strokeWidth={14}><rect x={-230} y={-290} width={460} height={580} rx={40} fill="#8E9096" /><rect x={-185} y={-245} width={370} height={130} rx={18} fill="#22252C" />{[0, 1, 2, 3].map((i) => <circle key={i} cx={-126 + i * 84} cy={-180} r={26} fill={i < n ? cor === "#59606E" ? "#F4F4F2" : cor : "#3A4A60"} strokeWidth={8} />)}{Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${-125 + (i % 3) * 125} ${-46 + Math.floor(i / 3) * 118}) scale(${tecla === i ? 0.86 : 1})`}><rect x={-50} y={-46} width={100} height={92} rx={16} fill={tecla === i ? "#C9CDD4" : "#F4F4F2"} strokeWidth={9} /><Tx y={22} s={62} cor={INK}>{String(i + 1)}</Tx></g>)}</g>; };
const Prt: React.FC<{ ab: number }> = ({ ab }) => <g stroke={INK} strokeWidth={14} strokeLinejoin="round"><rect x={-235} y={-1010} width={470} height={1010} rx={10} fill="#8E9096" /><rect x={-190} y={-965} width={380} height={965} fill={ab > 0.1 ? DS.cor.acento.deep : "#22252C"} /><g transform={`translate(-190 0) skewY(${-7 * ab}) scale(${1 - 0.72 * ab} 1)`}><rect x={0} y={-965} width={380} height={965} fill="#59606E" /><circle cx={330} cy={-470} r={22} fill="#F4F4F2" /></g></g>;
const Chv: React.FC = () => <g stroke={INK} strokeWidth={13} strokeLinejoin="round"><circle cx={-130} r={100} fill="#C9CDD4" /><circle cx={-130} r={38} fill={INK} /><path d="M-30 -30 H240 V30 H206 V84 H156 V30 H112 V70 H68 V30 H-30 Z" fill="#C9CDD4" /></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_alarme - 0.55;
  const t3 = c.t_ouvidos - 0.75;
  const t4 = c.t_teclado - 0.45;
  const t5 = c.t_senha - 1.05;
  const t6 = c.p_atende - 0.95;
  const t7 = c.p_vizinho - 1.35;
  const t8 = c.v_chave - 0.85;
  const t9 = c.v_alarme - 0.8;
  const t10 = c.a_chave - 0.7;
  const t11 = c.a_alarme - 0.5;
  const t12 = c.a_sozinho - 0.9;
  const t13 = c.a_ligue - 0.7;
  const t14 = c.a_apitar - 0.75;
  const t15 = c.d_porta - 1.0;
  const t16 = c.d_senha - 0.2;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 a visita", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_visita], punch: [{ at: c.h_visita, s: 1.05 }],
      svg: (t) => (<><g transform={`translate(700 ${FLOOR})`}><Prt ab={prog(t, 0.2, 0.7, ease.out)} /></g><Personagem t={t} x={420} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, -0.2, 10, 130)} /><Personagem t={t} x={170} y={FLOOR} s={0.86} v={CLI} seed={2} humor="feliz" olhar={0.6} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="PODE ENTRAR!" size={60} />,
    },
    {
      id: "2 disparou", a: t2, b: t3, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.h_alarme], punch: [{ at: c.h_alarme, s: 1.08 }],
      svg: (t) => (<><g transform="translate(540 690)"><Sirene on={Math.sin(t * 12) > 0 ? 1 : 0.55} s={1.15} /></g><Personagem t={t} x={300} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0.5} /><Personagem t={t} x={800} y={FLOOR} s={0.94} v={CLI} seed={2} humor="espanto" olhar={-0.5} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="DISPAROU" cor="red" size={64} />,
      flash: c.h_alarme,
    },
    {
      id: "3 ouvidos", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_ouvidos], punch: [{ at: c.t_ouvidos, s: 1.06 }],
      svg: (t) => (<><g stroke={RED} strokeWidth={20} fill="none" strokeLinecap="round">{[0, 1, 2].map((i) => { const k = (t * 1.4 + i / 3) % 1; return <path key={i} d={`M${540 - 190 - 190 * k} ${560 + 60 * k} Q${540 - 290 - 190 * k} 700 ${540 - 190 - 190 * k} ${840 - 60 * k} M${540 + 190 + 190 * k} ${560 + 60 * k} Q${540 + 290 + 190 * k} 700 ${540 + 190 + 190 * k} ${840 - 60 * k}`} opacity={1 - k} />; })}</g><g transform="translate(540 700)"><Sirene on={Math.sin(t * 12) > 0 ? 1 : 0.55} s={0.8} /></g><Personagem t={t} x={540} y={FLOOR} s={1.04} v={CLI} seed={2} humor="triste" olhar={0} braco={150} bracoE={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="A SUA CLIENTE" cor="red" size={58} />,
    },
    {
      id: "4 um dois três quatro", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_teclado], punch: [{ at: c.t_teclado, s: 1.06 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={680}><Teclado n={Math.max(0, Math.min(4, Math.floor((t - (c.t_quatro - 1.0)) / 0.33) + 1))} luz="off" tecla={t > c.t_quatro - 1.0 && t < c.t_quatro + 0.3 ? Math.min(3, Math.floor((t - (c.t_quatro - 1.0)) / 0.33)) : -1} s={0.8} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="E VOCÊ: 1, 2, 3, 4" size={54} />,
    },
    {
      id: "5 não é essa", a: t5, b: t6, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_senha], punch: [{ at: c.t_senha, s: 1.07 }],
      svg: (t) => (<><g transform={`translate(${540 + 14 * Math.sin(t * 40) * (1 - prog(t, t5 + 0.3, 0.4))} 680)`}><Teclado n={4} luz="erro" s={0.8} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="NÃO É ESSA" cor="red" size={62} />,
      flash: t5 + 0.1,
    },
    {
      id: "6 não atende", a: t6, b: t7, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_atende], punch: [{ at: c.p_atende, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={650}><Cel t={t} msg={["Chamando…"]} fs={92} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="NINGUÉM ATENDE" cor="red" size={58} />,
    },
    {
      id: "7 vizinho filma", a: t7, b: t8, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_vizinho], punch: [{ at: c.p_vizinho, s: 1.05 }],
      svg: (t) => (<><g stroke={INK} strokeWidth={16}><rect x={230} y={440} width={620} height={470} rx={16} fill="#22252C" /></g><clipPath id="jan"><rect x={238} y={448} width={604} height={454} /></clipPath><g clipPath="url(#jan)"><Personagem t={t} x={500} y={1075} s={1.05} v={VIZ} seed={5} humor="espanto" olhar={0} /></g><g transform={`translate(${735 + 6 * Math.sin(t * 5)} 780)`} stroke={INK} strokeWidth={12}><rect x={-60} y={-100} width={120} height={200} rx={20} fill="#3A4A60" /><circle cy={-50} r={22} fill="#C9CDD4" /><circle cy={34} r={16} fill={Math.sin(t * 9) > 0 ? RED : "#22252C"} strokeWidth={6} /></g><g stroke={INK} strokeWidth={14}><rect x={200} y={900} width={680} height={36} rx={10} fill="#8E9096" /></g><Personagem t={t} x={540} y={FLOOR} s={0.8} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={20} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="E O VIZINHO FILMANDO" size={50} />,
    },
    {
      id: "8 a chave", a: t8, b: t9, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.v_chave], punch: [{ at: c.v_chave, s: 1.05 }],
      svg: (t) => (<><g transform={`translate(540 650) rotate(${-14 + 10 * Math.sin(t * 5)}) scale(1.1)`}><Chv /></g><Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="ELE TE DEU ISTO" size={58} />,
    },
    {
      id: "9 ninguém falou", a: t9, b: t10, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.v_alarme], punch: [{ at: c.v_alarme, s: 1.07 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={620}><g transform="scale(0.98)"><Cartao k="E O ALARME?" on={false} s={96} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.02} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="NINGUÉM FALOU" cor="red" size={60} />,
      flash: c.v_alarme,
    },
    {
      id: "10 três perguntas", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_tres], punch: [{ at: c.a_tres, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t10} x={540} y={620}><g transform="scale(0.98)"><Cartao k="3 PERGUNTAS" on={true} s={96} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t10, 10, 150)} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="PEGOU A CHAVE?" cor="green" size={58} />,
    },
    {
      id: "11 a lista", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_alarme, c.a_senha, c.a_disparar], punch: [{ at: c.a_alarme, s: 1.04 }, { at: c.a_senha, s: 1.04 }, { at: c.a_disparar, s: 1.04 }],
      svg: (t) => (<><g transform="translate(540 665) scale(0.92)"><Lista it={[["Tem alarme?", prog(t, c.a_alarme - 0.15, 0.2)], ["Senha de visita", prog(t, c.a_senha - 0.15, 0.2)], ["Quem eu ligo?", prog(t, c.a_disparar - 0.15, 0.2)]]} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={110} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="PERGUNTE AO DONO" cor="green" size={54} />,
    },
    {
      id: "12 sozinho", a: t12, b: t13, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_sozinho], punch: [{ at: c.a_sozinho, s: 1.05 }],
      svg: (t) => (<><g transform={`translate(540 ${FLOOR})`}><Prt ab={prog(t, t12, 0.5, ease.out)} /></g><Personagem t={t} x={180 + 330 * prog(t, t12, 1.1, ease.inOut)} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.7} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="ENTRE SOZINHO" cor="green" size={60} />,
    },
    {
      id: "13 desligue ligue", a: t13, b: t14, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_ligue], punch: [{ at: c.a_ligue, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t13} x={540} y={680}><Teclado n={4} luz={t < c.a_ligue - 0.1 ? "off" : "ok"} s={0.8} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="DESLIGUE E LIGUE" cor="green" size={56} />,
      flash: c.a_ligue - 0.1,
    },
    {
      id: "14 sem plateia", a: t14, b: t15, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_apitar], punch: [{ at: c.a_apitar, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 680)"><Sirene on={t < t14 + 1.1 ? (Math.sin(t * 12) > 0 ? 1 : 0.55) : 0} s={0.95} /></g><Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor={t < t14 + 1.1 ? "espanto" : "feliz"} olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="SE APITAR, SEM PLATEIA" cor="green" size={48} />,
    },
    {
      id: "15 a chave abre", a: t15, b: t16, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.d_porta], punch: [{ at: c.d_porta, s: 1.05 }],
      svg: (t) => (<><g transform={`translate(540 ${FLOOR})`}><Prt ab={prog(t, c.d_porta - 0.25, 0.5, ease.out)} /></g><Personagem t={t} x={200} y={FLOOR} s={0.88} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.6} braco={120} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="A CHAVE ABRE" size={58} />,
    },
    {
      id: "16 a senha", a: t16, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_senha], punch: [{ at: c.d_senha, s: 1.05 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><Pop t={t} at={t16} x={540} y={680}><Teclado n={4} luz="ok" s={0.8} /></Pop><Personagem t={t} x={270} y={FLOOR} s={0.9} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.5} braco={gesto(t, t16, 10, 150)} /><Personagem t={t} x={810} y={FLOOR} s={0.9} v={CLI} seed={2} humor="feliz" olhar={-0.5} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="A VISITA ACONTECE" cor="green" size={54} />,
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
