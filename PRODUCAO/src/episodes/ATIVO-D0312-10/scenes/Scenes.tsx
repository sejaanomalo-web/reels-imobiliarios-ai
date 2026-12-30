import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { ease, prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, type Clima, Flash,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0312-10 — "A manga do vizinho" (grade 12/03/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Manga cai do outro lado do muro → é sua → galho cortado até a divisa → raiz embaixo → cliente só vê a sombra → piso, muro, telhado → prefeitura antes da poda → conversa com o vizinho → comprador avisado → a raiz não derruba, descobrir depois sim → sombra em cima, raiz embaixo.
 * Fontes na Parte A do roteiro.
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
/** Manga (~90 × 70). */
const Mga: React.FC<{ x: number; y: number; s?: number; r?: number; cor?: string }> = ({ x, y, s = 1, r = 0, cor = DS.cor.alerta.hex }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-8 -40 C40 -44 56 -4 40 26 C24 56 -28 52 -42 22 C-54 -8 -40 -36 -8 -40 Z" fill={cor} strokeWidth={11} /><path d="M-6 -40 Q-2 -58 12 -64" fill="none" strokeWidth={11} /></g>;
/** Copa e tronco com a base em 0 (~300 × 360). */
const Arv: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = A.hex }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-26 0 L-18 -170 H18 L26 0 Z" fill="#8E9096" /><path d="M-70 -140 C-160 -140 -170 -250 -96 -262 C-90 -340 20 -366 58 -306 C130 -316 164 -220 112 -186 C112 -140 40 -120 0 -146 C-20 -126 -50 -126 -70 -140 Z" fill={cor} /></g>;
/** Muro de tijolo em pé (~60 × h, base em 0). */
const Mro: React.FC<{ x: number; y: number; h: number; r?: number; cor?: string }> = ({ x, y, h, r = 0, cor = "#C9CDD4" }) => <g transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-32} y={-h} width={64} height={h} rx={8} fill={cor} />{Array.from({ length: Math.floor(h / 50) }, (_, i) => <path key={i} d={`M-32 ${-50 * (i + 1) + 10} H32 M${i % 2 ? -8 : 10} ${-50 * (i + 1) + 10} V${-50 * i}`} strokeWidth={7} />)}</g>;
/** A manga cai do lado de cá do muro: `q` 0–1. */
export const Qda: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-345 190 H345" stroke="#8E9096" strokeWidth={15} /><Arv x={190} y={190} s={1.08} /><path d="M120 -60 C40 -110 -60 -110 -170 -70" fill="none" stroke="#59606E" strokeWidth={24} /><path d="M-96 -84 C-130 -130 -190 -120 -204 -76 C-180 -50 -120 -50 -96 -84 Z" fill={A.hex} /><Mro x={40} y={190} h={190} /><Mga x={-175} y={-28 + 176 * q * q} r={60 * q} s={1.05} />{q > 0.98 ? <g><Tx x={-255} y={40} s={150} cor="#F4F4F2">?</Tx></g> : null}</g>;
/** A fruta fica com o dono do chão (`n` 0–2). */
export const Sua: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-205 -10)"><circle r={132} fill={n > 0 ? A.hex : "#59606E"} /><Mga x={0} y={6} s={1.5} cor="#F4F4F2" /></g><g opacity={n > 0 ? 1 : 0.35}><rect x={-40} y={-150} width={380} height={130} rx={30} fill="#F4F4F2" /><Tx x={150} y={-62} s={80} cor={INK}>é sua</Tx></g><g opacity={n > 1 ? 1 : 0.35}><rect x={-40} y={10} width={380} height={130} rx={30} fill={n > 1 ? A.hex : "#59606E"} /><Tx x={150} y={92} s={47} cor={n > 1 ? INK : "#C9CDD4"}>dono do chão</Tx></g></g>;
/** Galho cortado na linha da divisa: `p` 0–1. */
export const Glh: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-345 190 H345" stroke="#8E9096" strokeWidth={15} /><Mro x={0} y={190} h={210} /><path d="M0 -205 V-30" stroke="#F4F4F2" strokeWidth={13} strokeDasharray="24 22" /><path d="M20 -96 C130 -110 230 -120 345 -60" fill="none" stroke="#8E9096" strokeWidth={34} /><path d="M150 -110 C160 -190 270 -200 290 -120 C260 -76 180 -76 150 -110 Z" fill={A.hex} /><g transform={`translate(${-20 * p} ${200 * p * p}) rotate(${-14 * p} -160 -60)`} opacity={1 - 0.25 * p}><path d="M-20 -96 C-120 -90 -200 -80 -290 -20" fill="none" stroke="#8E9096" strokeWidth={34} /><path d="M-130 -90 C-150 -170 -260 -170 -276 -90 C-250 -46 -160 -50 -130 -90 Z" fill={DS.cor.alerta.hex} /></g><g transform="translate(200 80)"><rect x={-135} y={-50} width={270} height={100} rx={24} fill="#F4F4F2" /><Tx y={19} s={56} cor={INK}>até aqui</Tx></g></g>;
/** Árvore em corte: `r` 0–1 raiz avança, `cima`/`baixo` iluminam as metades. */
export const Rzs: React.FC<{ r: number; cima?: number; baixo?: number }> = ({ r, cima = 1, baixo = 1 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={0.3 + 0.7 * cima}><Arv x={140} y={10} s={0.62} /><path d="M-300 10 V-120 L-215 -190 L-130 -120 V10 Z" fill="#F4F4F2" /><rect x={-240} y={-60} width={50} height={70} fill="#59606E" strokeWidth={9} /></g><path d={`M-345 10 H-${90 + 10 * r} L${-40} ${10 - 46 * r} L20 10 H345`} fill="none" stroke="#F4F4F2" strokeWidth={16} /><g opacity={0.3 + 0.7 * baixo} fill="none" stroke={DS.cor.alerta.hex}><path d="M140 26 V110" strokeWidth={30} /><path d={`M140 60 C${100 - 40 * r} 70 ${60 - 90 * r} 50 ${70 - 170 * r} ${70 - 20 * r}`} strokeWidth={24} /><path d={`M140 90 C${100 - 50 * r} 130 ${40 - 110 * r} 130 ${50 - 260 * r} ${130 + 10 * r}`} strokeWidth={22} /><path d="M140 80 C200 90 240 90 300 130 M140 100 C160 150 190 170 220 190" strokeWidth={20} /></g></g>;
/** O cliente embaixo da copa: `p` 0–1 estende a sombra. */
export const Sbr: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-345 180 H345" stroke="#8E9096" strokeWidth={15} /><ellipse cx={60} cy={184} rx={60 + 210 * p} ry={16} fill="#262C38" strokeWidth={0} /><Arv x={60} y={180} s={1.05} /><g transform="translate(-215 -90)"><path d="M-110 -80 H110 Q136 -80 136 -54 V30 Q136 56 110 56 H60 L70 104 L10 56 H-110 Q-136 56 -136 30 V-54 Q-136 -80 -110 -80 Z" fill="#F4F4F2" /><Tx y={8} s={46} cor={INK}>que lindo</Tx></g></g>;
/** Piso levantando: `p` 0–1. */
export const Pso: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2, 3].map((i) => { const m = i === 1 || i === 2, lado = i === 1 ? -1 : 1; return <g key={i} transform={`translate(${-255 + i * 170} ${20 - (m ? 74 * p : 0)}) rotate(${m ? lado * 17 * p : 0})`}><rect x={-80} y={-34} width={160} height={68} rx={8} fill={m && p > 0.4 ? DS.cor.alerta.hex : "#F4F4F2"} /></g>; })}<path d={`M345 190 C200 190 160 ${190 - 90 * p} 0 ${184 - 100 * p} C-110 ${190 - 40 * p} -160 190 -240 190`} fill="none" stroke="#8E9096" strokeWidth={36} /><g transform="translate(0 -150)"><rect x={-150} y={-54} width={300} height={108} rx={26} fill="#F4F4F2" /><Tx y={22} s={64} cor={INK}>o piso</Tx></g></g>;
/** Muro torto com rachadura: `p` 0–1. */
export const Tto: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-345 190 H345" stroke="#8E9096" strokeWidth={15} /><g transform={`rotate(${-7 * p} 200 190)`}><rect x={-60} y={-150} width={320} height={340} rx={10} fill="#C9CDD4" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-60 ${-94 + i * 57} H260 M${i % 2 ? 40 : 100} ${-94 + i * 57} V${-150 + i * 57}`} strokeWidth={8} />)}<path d="M110 -150 L80 -80 L130 -20 L90 60 L130 120 L110 190" fill="none" stroke={DS.cor.alerta.hex} strokeWidth={20} pathLength={1} strokeDasharray={`${p} 1`} /></g><path d="M-120 190 V-180" stroke={A.hex} strokeWidth={14} strokeDasharray="26 22" /><g transform="translate(-245 -20)"><rect x={-100} y={-54} width={200} height={108} rx={26} fill="#F4F4F2" /><Tx y={20} s={56} cor={INK}>torto?</Tx></g></g>;
/** Folha na calha: `n` folhas. */
export const Clh: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-300 20 L0 -190 L300 20 Z" fill="#59606E" /><rect x={-330} y={14} width={660} height={74} rx={18} fill="#C9CDD4" />{Array.from({ length: Math.floor(n) }, (_, i) => <path key={i} d="M-30 0 Q0 -34 34 0 Q0 30 -30 0 Z" fill={DS.cor.alerta.hex} strokeWidth={8} transform={`translate(${-270 + i * 78} ${10 - (i % 2) * 18}) rotate(${(i * 37) % 60 - 30})`} />)}<path d="M290 88 V200" strokeWidth={40} stroke="#C9CDD4" /><g transform="translate(-60 150)"><rect x={-240} y={-48} width={480} height={96} rx={24} fill="#F4F4F2" /><Tx y={18} s={52} cor={INK}>calha entupida?</Tx></g></g>;
/** Prefeitura antes da poda: `p` 0–1. */
export const Pfe: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-185 0)"><path d="M-150 -70 L0 -180 L150 -70 Z" fill="#F4F4F2" /><rect x={-134} y={-70} width={268} height={36} fill="#C9CDD4" />{[-96, 0, 96].map((x) => <rect key={x} x={x - 22} y={-34} width={44} height={160} fill="#F4F4F2" />)}<rect x={-160} y={126} width={320} height={44} rx={8} fill="#C9CDD4" /></g><g transform="translate(185 0)"><path d="M-150 -190 H100 L150 -140 V190 H-150 Z" fill="#F4F4F2" /><Tx y={-86} s={68} cor={INK}>poda</Tx><path d="M-104 -46 H104 M-104 -6 H60" strokeWidth={12} stroke="#C9CDD4" /><rect x={-126} y={40} width={252} height={104} rx={22} fill={p > 0.5 ? A.hex : "#C9CDD4"} strokeWidth={9} /><Tx y={112} s={56} cor={INK}>pode?</Tx></g></g>;
/** Fila: vizinho, comprador, proposta (`n` 0–3). */
export const Ant: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["fale da raiz", "comprador ciente", "proposta"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-138 + i * 138})`} opacity={on ? 1 : 0.35}><rect x={-340} y={-58} width={680} height={116} rx={30} fill={on && i < 2 ? "#F4F4F2" : on ? A.hex : "#59606E"} /><circle cx={-272} r={38} fill={on ? A.hex : "#C9CDD4"} strokeWidth={9} /><Tx x={-272} y={20} s={52} cor={INK}>{String(i + 1)}</Tx><Tx x={50} y={22} s={60} cor={on ? INK : "#C9CDD4"}>{x}</Tx></g>; })}</g>;
/** O que derruba a venda (`n` 0–2). */
export const Drb: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["contou antes", "segue"], ["soube depois", "cai"]] as [string, string][]).map(([a, b], i) => { const on = n > i; return <g key={a} transform={`translate(0 ${-105 + i * 210})`} opacity={on ? 1 : 0.35}><rect x={-345} y={-90} width={690} height={180} rx={34} fill={on ? "#F4F4F2" : "#59606E"} /><Tx x={-130} y={20} s={56} cor={on ? INK : "#C9CDD4"}>{a}</Tx><rect x={100} y={-60} width={220} height={120} rx={26} fill={on ? (i ? DS.cor.alerta.hex : A.hex) : "#8E9096"} strokeWidth={10} /><Tx x={210} y={22} s={64} cor={INK}>{b}</Tx></g>; })}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_sua - 0.5;
  const t3 = c.p_galho - 0.9;
  const t4 = c.v_raiz - 0.75;
  const t5 = c.v_sombra - 2.1;
  const t6 = c.a_arvore - 0.75;
  const t7 = c.a_piso - 0.6;
  const t8 = c.a_rachadura - 1.0;
  const t9 = c.a_telhado - 0.45;
  const t10 = c.a_prefeitura - 1.2;
  const t11 = c.a_conversou - 1.5;
  const t12 = c.a_comprador - 0.9;
  const t13 = c.a_raiz - 0.6;
  const t14 = c.d_sombra - 0.45;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 a manga cai", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_mangueira + 0.35, c.h_manga], punch: [{ at: c.h_mangueira + 0.35, s: 1.0 }, { at: c.h_manga, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Qda q={prog(t, c.h_manga - 0.1, 0.55, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="DE QUEM É A MANGA?" cor="red" size={62} />,
      flash: c.h_manga + 0.4,
    },
    {
      id: "2 e sua", a: t2, b: t3, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.t_sua, c.t_chao], punch: [{ at: c.t_sua, s: 1.0 }, { at: c.t_chao, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sua n={(t > c.t_sua - 0.15 ? 1 : 0) + (t > c.t_chao - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="ESTÁ NA LEI" cor="green" size={82} />,
    },
    {
      id: "3 o galho", a: t3, b: t4, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.p_galho, c.p_divisa], punch: [{ at: c.p_galho, s: 1.0 }, { at: c.p_divisa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Glh p={prog(t, c.p_divisa - 1.0, 0.8, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="E O GALHO?" size={84} />,
    },
    {
      id: "4 a raiz", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_raiz], punch: [{ at: c.v_raiz, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rzs r={prog(t, c.v_raiz - 0.3, 1.4, ease.inOut)} cima={0.55} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="OLHE A RAIZ" cor="red" size={80} />,
    },
    {
      id: "5 so ve a sombra", a: t5, b: t6, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.v_sombra], punch: [{ at: c.v_sombra, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sbr p={prog(t, c.v_sombra - 0.8, 0.8, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="O CLIENTE SÓ VÊ ISTO" size={58} />,
    },
    {
      id: "6 arvore perto do muro", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_arvore], punch: [{ at: c.a_arvore, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rzs r={1} baixo={0.5} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="ÁRVORE GRANDE PERTO?" size={56} />,
    },
    {
      id: "7 piso", a: t7, b: t8, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_piso], punch: [{ at: c.a_piso, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pso p={prog(t, c.a_piso + 0.1, 0.7, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="1. ESTÁ LEVANTANDO?" size={58} />,
    },
    {
      id: "8 muro", a: t8, b: t9, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_rachadura], punch: [{ at: c.a_rachadura, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tto p={prog(t, c.a_rachadura - 0.4, 0.8, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="2. TEM RACHADURA?" cor="red" size={60} />,
    },
    {
      id: "9 telhado", a: t9, b: t10, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_telhado], punch: [{ at: c.a_telhado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Clh n={8 * prog(t, c.a_telhado - 0.1, 0.9, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="3. OLHE O TELHADO" size={62} />,
    },
    {
      id: "10 prefeitura", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_prefeitura], punch: [{ at: c.a_prefeitura, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pfe p={prog(t, c.a_prefeitura + 1.4, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="LIGUE ANTES DA PODA" size={60} />,
    },
    {
      id: "11 conversou", a: t11, b: t12, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.a_conversou], punch: [{ at: c.a_conversou, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Já falou com</Tx><Tx y={80} s={92}>o vizinho?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="PERGUNTE AO DONO" cor="green" size={66} />,
    },
    {
      id: "12 conte ao comprador", a: t12, b: t13, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_comprador], punch: [{ at: c.a_comprador, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ant n={(t > t12 + 0.2 ? 1 : 0) + (t > c.a_comprador ? 1 : 0) + (t > c.a_comprador + 0.7 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t12, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="CONTE ANTES" cor="green" size={84} />,
    },
    {
      id: "13 derruba", a: t13, b: t14, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_raiz, c.a_descobrir], punch: [{ at: c.a_raiz, s: 1.0 }, { at: c.a_descobrir, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Drb n={(t > t13 + 0.3 ? 1 : 0) + (t > c.a_descobrir - 0.1 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="O QUE DERRUBA A VENDA" cor="red" size={56} />,
    },
    {
      id: "14 olhe para baixo", a: t14, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_sombra, c.d_baixo], punch: [{ at: c.d_sombra, s: 1.0 }, { at: c.d_baixo, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t14} x={540} y={664}><Rzs r={1} cima={1 - 0.75 * prog(t, c.d_sombra + 1.3, 0.4)} baixo={prog(t, c.d_sombra + 1.3, 0.4)} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="OLHE PARA BAIXO" cor="green" size={70} />,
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
