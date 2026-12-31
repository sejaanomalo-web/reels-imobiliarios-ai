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
 * ATIVO-D0414-10 — "A inquilina abriu um salão na sala" (grade 14/04/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Espelho na sala → só para morar → fila no corredor → fora hoje → casa × loja → três perguntas → tudo não → leia o uso → converse → três saídas → prazo → advogado → ponto comercial.
 * Pessoas e casa inventadas. Fontes na Parte A do roteiro.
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
/** Pessoa-ícone (base em 0, ~170 × 260). */
const Pes: React.FC<{ x: number; y: number; s?: number; k: string; p: string }> = ({ x, y, s = 1, k, p }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle cy={-196} r={52} fill={p} /><path d="M-84 0 Q-84 -126 0 -126 Q84 -126 84 0 Z" fill={k} /></g>;
/** Casa de frente (base em 0, ~420 × 390): `g` gente na janela, `v` vidro. */
const Lar: React.FC<{ x: number; y: number; s?: number; k: string; g?: string; v?: string }> = ({ x, y, s = 1, k, g, v = "#F4F4F2" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-170} y={-230} width={340} height={230} fill={k} /><path d="M-214 -224 L0 -390 L214 -224 Z" fill="#59606E" /><rect x={-96} y={-190} width={192} height={150} rx={10} fill={v} strokeWidth={12} />{g ? <g>{[[-42, 3, 1], [42, 1, 1], [0, 2, 0.72]].map(([q, p, e]) => <g key={q} transform={`translate(${q} -42) scale(${e})`}><circle cy={-86} r={27} fill={DS.apoio.pele[p]} strokeWidth={9} /><path d="M-42 0 Q-42 -56 0 -56 Q42 -56 42 0 Z" fill={g} strokeWidth={9} /></g>)}</g> : null}</g>;
/** Selo de certo (`c`) ou de errado (centro em 0). */
const Sel: React.FC<{ x: number; y: number; c: boolean; r?: number }> = ({ x, y, c, r = 44 }) => <g transform={`translate(${x} ${y}) scale(${r / 44})`}><circle r={44} fill={c ? A.hex : DS.cor.alerta.hex} strokeWidth={11} /><path d={c ? "M-19 2 l13 14 l25 -31" : "M-16 -16 L16 16 M16 -16 L-16 16"} fill="none" strokeWidth={12} /></g>;
/** Folha escrita (centro em 0, 260 × 340): `n` linhas prontas. */
const Fol: React.FC<{ x: number; y: number; s?: number; k: string; n?: number; children?: React.ReactNode }> = ({ x, y, s = 1, k, n = 4, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-130} y={-170} width={260} height={340} rx={16} fill="#F4F4F2" /><rect x={-130} y={-170} width={260} height={56} rx={16} fill={k} />{[0, 1, 2, 3].map((i) => n > i ? <path key={i} d={`M-94 ${-74 + i * 44} H${i % 2 ? 40 : 90}`} stroke="#C9CDD4" strokeWidth={15} /> : null)}{children}</g>;
/** Calendário (centro em 0, 300 × 330): `d` dias passados de 12, `m` dia marcado. */
const Cal: React.FC<{ x: number; y: number; s?: number; d: number; m?: number; k?: string }> = ({ x, y, s = 1, d, m = -1, k = "#6E86B0" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-150} y={-165} width={300} height={330} rx={18} fill="#F4F4F2" /><rect x={-150} y={-165} width={300} height={68} rx={18} fill={k} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-126 + (i % 4) * 66} y={-74 + Math.floor(i / 4) * 74} width={52} height={54} rx={8} fill={i === m ? A.hex : i < d ? "#8E9096" : "#DADDE2"} strokeWidth={7} />)}</g>;
/** Espelho de salão com lâmpadas (centro em 0, ~230 × 300): `k` cor da moldura. */
const Esp: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-110} y={-150} width={220} height={300} rx={26} fill={k} /><rect x={-74} y={-114} width={148} height={228} rx={12} fill="#DDE6F0" strokeWidth={10} /><path d="M-40 40 L40 -60 M-10 60 L50 -14" stroke="#F4F4F2" strokeWidth={13} />{[-100, -34, 34, 100].map((q) => <g key={q}><circle cx={-92} cy={q} r={11} fill="#F4F4F2" strokeWidth={6} /><circle cx={92} cy={q} r={11} fill="#F4F4F2" strokeWidth={6} /></g>)}</g>;
/** Secador de cabelo (centro em 0, ~230 × 190): `v` vento. */
const Sec: React.FC<{ x: number; y: number; s?: number; k: string; v: number }> = ({ x, y, s = 1, k, v }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-20 20 L-4 130 H50 L46 20 Z" fill={k} /><path d="M-70 -56 H34 Q92 -56 92 -10 Q92 36 34 36 H-70 Z" fill={k} /><path d="M-70 -44 L-104 -52 V32 L-70 24 Z" fill="#59606E" /><circle cx={36} cy={-10} r={22} fill="#F4F4F2" strokeWidth={9} />{[-30, -10, 10].map((q, i) => <path key={q} d={`M${-126 - 10 * Math.sin(v + i)} ${q} h-40`} stroke="#C9CDD4" strokeWidth={11} />)}</g>;
/** Salão montado na sala: `n` 0–1. */
export const Sal: React.FC<{ n: number; v: number }> = ({ n, v }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-316 196 V-190 H316 V196 Z" fill="#59606E" /><path d="M-316 130 H316" stroke="#8E9096" strokeWidth={12} /><rect x={-286} y={20} width={170} height={120} rx={26} fill="#6E86B0" /><rect x={-300} y={70} width={198} height={82} rx={20} fill="#6E86B0" /><g opacity={n > 0 ? 1 : 0.25}><Esp x={30} y={-26} s={0.98} k={n > 0 ? A.hex : "#C9CDD4"} /><Sec x={222} y={10} s={0.7} k={DS.cor.alerta.hex} v={v} /></g></g>;
/** Contrato só para morar: `n` 0–1. */
export const Mor: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-290} y={-196} width={580} height={390} rx={20} fill="#F4F4F2" /><rect x={-290} y={-196} width={580} height={80} rx={20} fill="#6E86B0" /><Tx y={-136} s={54} cor={INK}>contrato</Tx><path d="M-240 -66 H200 M-240 -18 H120 M-240 160 H160" stroke="#C9CDD4" strokeWidth={17} /><rect x={-256} y={24} width={512} height={96} rx={16} fill={n > 0 ? A.hex : "#DADDE2"} strokeWidth={10} /><Tx y={92} s={62} cor={INK}>só para morar</Tx></g>;
/** Fila no corredor: `n` 0–3. */
export const Fil: React.FC<{ n: number; v: number }> = ({ n, v }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.3}><Esp x={-226} y={-10} s={0.82} k="#C9CDD4" /></g><g opacity={n > 1 ? 1 : 0.3}><Sec x={-34} y={-96} s={0.72} k={DS.cor.alerta.hex} v={v} /></g><g opacity={n > 2 ? 1 : 0.3}><Pes x={64} y={190} s={0.8} k="#6E86B0" p={DS.apoio.pele[4]} /><Pes x={168} y={190} s={0.8} k={A.hex} p={DS.apoio.pele[1]} /><Pes x={272} y={190} s={0.8} k="#8E9096" p={DS.apoio.pele[3]} /></g></g>;
/** Trabalhar em casa × casa que virou loja: `n` 0–2. */
export const Doi: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["em casa", "loja"].map((a, i) => <g key={a} transform={`translate(${-174 + i * 348} 0)`} opacity={n > i ? 1 : 0.35}><rect x={-160} y={-194} width={320} height={388} rx={22} fill={n > i ? "#F4F4F2" : "#C9CDD4"} />{i ? <g><path d="M-116 -120 H116 L132 -58 H-132 Z" fill={DS.cor.alerta.hex} /><path d="M-60 -120 L-66 -58 M0 -120 V-58 M60 -120 L66 -58" strokeWidth={9} /><rect x={-112} y={-58} width={224} height={134} fill="#6E86B0" /><rect x={-28} y={-26} width={56} height={102} fill="#F4F4F2" strokeWidth={9} /></g> : <g><Pes x={0} y={20} s={0.62} k={A.hex} p={DS.apoio.pele[2]} /><rect x={-58} y={-24} width={116} height={64} rx={8} fill="#59606E" /><path d="M-120 48 H120 M-96 48 V84 M96 48 V84" strokeWidth={17} /></g>}<Tx y={156} s={64} cor={INK}>{a}</Tx></g>)}</g>;
/** Cliente todo dia?: `n` 0–5. */
export const Dia: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["S", "T", "Q", "Q", "S"].map((a, i) => <g key={i} transform={`translate(${-256 + i * 128} 0)`} opacity={n > i ? 1 : 0.35}><rect x={-56} y={-190} width={112} height={380} rx={18} fill={n > i ? "#F4F4F2" : "#C9CDD4"} /><Tx y={-112} s={64} cor={INK}>{a}</Tx><Pes x={0} y={150} s={0.6} k={DS.cor.alerta.hex} p={DS.apoio.pele[(i + 1) % 5]} /></g>)}</g>;
/** Vizinho reclamou?: `n` 0–1. */
export const Viz: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-20} y={-196} width={40} height={392} fill="#8E9096" /><Sec x={-170} y={-40} s={0.9} k={DS.cor.alerta.hex} v={n} /><Pes x={176} y={190} s={1.1} k="#6E86B0" p={DS.apoio.pele[2]} /><g opacity={n > 0 ? 1 : 0.3} stroke={DS.cor.alerta.hex}><path d="M52 -110 l44 24 M52 -40 h50 M52 30 l44 -24" strokeWidth={17} /></g></g>;
/** Pia, tomada, placa: `n` 0–3. */
export const Mud: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["pia", "tomada", "placa"].map((a, i) => <g key={a} transform={`translate(${-214 + i * 214} 0)`} opacity={n > i ? 1 : 0.35}><rect x={-98} y={-180} width={196} height={360} rx={18} fill={n > i ? "#F4F4F2" : "#C9CDD4"} />{i === 0 ? <path d="M-66 -40 H66 Q60 40 0 40 Q-60 40 -66 -40 Z M0 40 V86 M0 -40 V-96 Q0 -120 24 -120 Q44 -120 44 -98" fill="#6E86B0" strokeWidth={13} /> : i === 1 ? <g><rect x={-60} y={-104} width={120} height={150} rx={18} fill="#DADDE2" /><circle cx={-24} cy={-30} r={11} fill={INK} stroke="none" /><circle cx={24} cy={-30} r={11} fill={INK} stroke="none" /><circle cy={-6} r={11} fill={INK} stroke="none" /></g> : <g><path d="M-44 -132 V-90 M44 -132 V-90" strokeWidth={11} /><rect x={-74} y={-90} width={148} height={110} rx={10} fill={A.hex} /><path d="M-40 -52 H40 M-40 -20 H16" strokeWidth={13} /></g>}<Tx y={140} s={46} cor={INK}>{a}</Tx></g>)}</g>;
/** Tudo não: `n` 0–3. */
export const Nao: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2].map((i) => <g key={i} transform={`translate(-170 ${-128 + i * 128})`} opacity={n > i ? 1 : 0.35}><rect x={-140} y={-50} width={280} height={100} rx={18} fill="#F4F4F2" /><Tx y={22} s={60} cor={INK}>não</Tx></g>)}<g transform="translate(170 20)"><Pes x={0} y={50} s={0.94} k={n > 2 ? A.hex : "#8E9096"} p={DS.apoio.pele[2]} /><rect x={-76} y={-30} width={152} height={92} rx={10} fill="#59606E" /><path d="M-140 74 H140 M-110 74 V160 M110 74 V160" strokeWidth={19} /></g></g>;
/** Parte do uso no contrato: `n` 0–1. */
export const Uso: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Fol x={-130} y={0} s={1.16} k="#6E86B0" n={4} /><g opacity={n > 0 ? 1 : 0.35}><circle cx={150} cy={-24} r={118} fill="#F4F4F2" /><path d="M236 62 L304 140" strokeWidth={34} /><Tx x={150} y={2} s={78} cor={INK}>uso</Tx></g></g>;
/** Conversa sem ameaça: `n` 0–1. */
export const Cnv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={-196} y={190} s={1.06} k="#2F3F66" p={DS.apoio.pele[1]} /><Pes x={196} y={190} s={1.06} k={A.hex} p={DS.apoio.pele[4]} /><g opacity={n > 0 ? 1 : 0.4}><path d="M-120 -196 H20 V-110 H-60 L-96 -76 V-110 H-120 Z" fill="#F4F4F2" /><path d="M-90 -168 H-10 M-90 -138 H-34" stroke="#8E9096" strokeWidth={11} /><path d="M-10 -84 H130 V2 H110 V36 L74 2 H-10 Z" fill="#F4F4F2" /><path d="M20 -56 H100 M20 -26 H74" stroke="#8E9096" strokeWidth={11} /></g></g>;
/** Só para morar de novo: `n` 0–1. */
export const Vol: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={0} y={190} s={1.06} k={n > 0 ? A.hex : "#8E9096"} />{n > 0 ? <Sel x={150} y={-130} c r={54} /> : null}</g>;
/** Ponto comercial com placa: `n` 0–2. */
export const Pto: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-190 -130 H190 L216 -50 H-216 Z" fill={n > 0 ? A.hex : "#C9CDD4"} /><path d="M-96 -130 L-108 -50 M0 -130 V-50 M96 -130 L108 -50" strokeWidth={10} /><rect x={-190} y={-50} width={380} height={240} fill="#F4F4F2" /><rect x={-154} y={-14} width={180} height={130} fill="#6E86B0" strokeWidth={10} /><rect x={62} y={-14} width={96} height={204} fill="#59606E" strokeWidth={10} />{n > 1 ? <Pes x={250} y={196} s={0.86} k={A.hex} p={DS.apoio.pele[4]} /> : null}</g>;
/** Mudar o contrato por escrito: `n` 0–3 (prédio, dono, escrito). */
export const Esc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["prédio", "dono"].map((a, i) => <g key={a} transform={`translate(-178 ${-98 + i * 196})`} opacity={n > i ? 1 : 0.35}><rect x={-146} y={-78} width={292} height={156} rx={20} fill="#F4F4F2" /><Tx x={-38} y={18} s={50} cor={INK}>{a}</Tx>{n > i ? <Sel x={112} y={0} c r={32} /> : null}</g>)}<g opacity={n > 2 ? 1 : 0.35}><Fol x={170} y={0} s={1.12} k={n > 2 ? A.hex : "#8E9096"} n={2}><path d="M-86 100 q24 -56 44 -8 t40 0 t44 -16" fill="none" strokeWidth={13} /></Fol></g></g>;
/** Prazo combinado: `n` 0–1. */
export const Prz: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Cal x={0} y={6} s={1.16} d={4} m={n > 0 ? 9 : -1} /></g>;
/** Vai para o advogado: `n` 0–1. */
export const Adg: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Fol x={-160} y={0} s={1.08} k={DS.cor.alerta.hex} n={3} /><g transform="translate(180 0)" opacity={n > 0 ? 1 : 0.4}><Pes x={0} y={190} s={1.16} k="#2F3F66" p={DS.apoio.pele[3]} /><path d="M0 48 L-24 88 L0 176 L24 88 Z" fill={n > 0 ? A.hex : "#F4F4F2"} strokeWidth={9} /></g></g>;
/** Do espelho na sala para a loja própria: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 1 ? 0.45 : 1}><Lar x={-196} y={190} s={0.8} k="#8E9096" /><Esp x={-196} y={110} s={0.34} k="#C9CDD4" /></g><path d="M-62 60 H40 m-34 -34 l34 34 l-34 34" fill="none" stroke={n > 1 ? A.hex : "#8E9096"} strokeWidth={22} /><g opacity={n > 1 ? 1 : 0.4} transform="translate(196 0)"><path d="M-116 -110 H116 L134 -44 H-134 Z" fill={n > 1 ? A.hex : "#C9CDD4"} /><rect x={-116} y={-44} width={232} height={234} fill="#F4F4F2" /><Esp x={-40} y={80} s={0.52} k={DS.cor.alerta.hex} /><rect x={42} y={14} width={56} height={176} fill="#59606E" strokeWidth={9} /></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_morar - 1.6;
  const t3 = c.t_espelho - 0.55;
  const t4 = c.p_embora - 1.3;
  const t5 = c.v_trabalhar - 0.8;
  const t6 = c.a_tres - 1.4;
  const t7 = c.a_vizinho - 0.6;
  const t8 = c.a_pia - 1.9;
  const t9 = c.a_trabalhando - 2.3;
  const t10 = c.a_uso - 1.8;
  const t11 = c.a_converse + 0.1;
  const t12 = c.a_voltar - 0.7;
  const t13 = c.a_achar - 0.5;
  const t14 = c.a_escrito - 4.2;
  const t15 = c.a_prazo - 0.45;
  const t16 = c.a_advogado - 1.8;
  const t17 = c.d_salao - 0.35;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 salao", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_inquilina + 0.4, c.h_salao], punch: [{ at: c.h_inquilina + 0.4, s: 1.0 }, { at: c.h_salao, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sal n={t > c.h_salao - 0.9 ? 1 : 0} v={t * 5 + prog(t, 0, 1)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={5} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="SALÃO NA SALA" size={88} />,
    },
    {
      id: "2 morar", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_morar - 0.6], punch: [{ at: c.t_morar - 0.6, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mor n={t > c.t_morar - 0.8 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="O CONTRATO DIZ" size={84} />,
    },
    {
      id: "3 fila", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_espelho, c.t_corredor], punch: [{ at: c.t_espelho, s: 1.0 }, { at: c.t_corredor, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fil n={(t > c.t_espelho - 0.3 ? 1 : 0) + (t > c.t_secador - 0.3 ? 1 : 0) + (t > c.t_corredor - 0.8 ? 1 : 0)} v={t * 5} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={5} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="E A FILA?" cor="red" size={92} />,
    },
    {
      id: "4 fora", a: t4, b: t5, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_embora - 0.6], punch: [{ at: c.p_embora - 0.6, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={c.p_embora - 1.2} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={86}>Quero ela fora</Tx><Tx y={80} s={86}>hoje!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="O DONO" cor="red" size={92} />,
    },
    {
      id: "5 dois", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_trabalhar, c.v_loja], punch: [{ at: c.v_trabalhar, s: 1.0 }, { at: c.v_loja, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Doi n={(t > c.v_trabalhar - 0.3 ? 1 : 0) + (t > c.v_loja - 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t5, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="SÃO DIFERENTES" cor="green" size={80} />,
    },
    {
      id: "6 dia", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_cliente], punch: [{ at: c.a_cliente, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dia n={Math.floor(5.99 * prog(t, c.a_cliente - 1.0, 1.4, ease.linear))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="1 · TODO DIA?" size={88} />,
    },
    {
      id: "7 vizinho", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_vizinho], punch: [{ at: c.a_vizinho, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Viz n={t > c.a_vizinho - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="2 · RECLAMARAM?" size={78} />,
    },
    {
      id: "8 mudou", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_pia, c.a_pia + 1.3], punch: [{ at: c.a_pia, s: 1.0 }, { at: c.a_pia + 1.3, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mud n={(t > c.a_pia - 0.3 ? 1 : 0) + (t > c.a_pia + 0.35 ? 1 : 0) + (t > c.a_pia + 1.0 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="3 · MUDOU A CASA?" size={72} />,
    },
    {
      id: "9 nao", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [t9 + 0.8, c.a_trabalhando], punch: [{ at: t9 + 0.8, s: 1.0 }, { at: c.a_trabalhando, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Nao n={(t > t9 + 0.3 ? 1 : 0) + (t > t9 + 0.7 ? 1 : 0) + (t > t9 + 1.1 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={5} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="SÓ TRABALHANDO" cor="green" size={76} />,
    },
    {
      id: "10 uso", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_uso - 0.4], punch: [{ at: c.a_uso - 0.4, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Uso n={t > c.a_uso - 0.8 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="SE É SIM, LEIA" size={84} />,
    },
    {
      id: "11 conversa", a: t11, b: t12, clima: "neutra", vin: 0.8, push: 0.015, hits: [t11 + 0.6], punch: [{ at: t11 + 0.6, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cnv n={t > t11 + 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={5} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="SEM AMEAÇA" size={92} />,
    },
    {
      id: "12 voltar", a: t12, b: t13, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_voltar], punch: [{ at: c.a_voltar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Vol n={t > c.a_voltar - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={5} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="SAÍDA 1 · MORAR" cor="green" size={76} />,
    },
    {
      id: "13 ponto", a: t13, b: t14, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_achar, c.a_achar + 1.4], punch: [{ at: c.a_achar, s: 1.0 }, { at: c.a_achar + 1.4, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pto n={(t > c.a_achar - 0.3 ? 1 : 0) + (t > c.a_achar + 1.0 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="SAÍDA 2 · UM PONTO" cor="green" size={68} />,
    },
    {
      id: "14 escrito", a: t14, b: t15, clima: "solucao", vin: 0.8, push: 0.015, hits: [t14 + 1.4, c.a_escrito], punch: [{ at: t14 + 1.4, s: 1.0 }, { at: c.a_escrito, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Esc n={(t > t14 + 0.9 ? 1 : 0) + (t > t14 + 2.2 ? 1 : 0) + (t > c.a_escrito - 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="SAÍDA 3 · CONTRATO" cor="green" size={68} />,
    },
    {
      id: "15 prazo", a: t15, b: t16, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.a_prazo], punch: [{ at: c.a_prazo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prz n={t > c.a_prazo - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="COM PRAZO" size={96} />,
    },
    {
      id: "16 advogado", a: t16, b: t17, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.a_advogado], punch: [{ at: c.a_advogado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Adg n={t > c.a_advogado - 0.7 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="NÃO CUMPRIU?" size={86} />,
    },
    {
      id: "17 final", a: t17, b: tFim, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_salao, c.d_ponto], punch: [{ at: c.d_salao, s: 1.0 }, { at: c.d_ponto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_salao - 0.3 ? 1 : 0) + (t > c.d_ponto - 0.7 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={5} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t17 + 0.02} texto="PROCURA UM PONTO" cor="green" size={74} />,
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
