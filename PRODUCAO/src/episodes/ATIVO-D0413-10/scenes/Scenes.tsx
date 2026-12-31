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
 * ATIVO-D0413-10 — "O dono que não quis a chave de volta" (grade 13/04/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Chave recusada → parede e torneira → tudo pronto → aluguel continua? → chave × conserto → aluguel parou → vazio, recibo, juntos, fotos, orçamentos, conta → anunciar → advogado → torneira pingando.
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
/** Chave (centro em 0, ~120 × 300 em pé): `k` cor. */
const Chv: React.FC<{ x: number; y: number; s?: number; r?: number; k: string }> = ({ x, y, s = 1, r = 0, k }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><circle cy={-84} r={62} fill={k} /><circle cy={-98} r={20} fill={INK} stroke="none" /><path d="M-17 -26 H17 V146 H-17 Z M17 88 H52 V114 H17 M17 38 H42 V62 H17" fill={k} /></g>;
/** Torneira pingando (centro em 0, ~230 × 250): `g` 0–1 queda da gota. */
const Tor: React.FC<{ x: number; y: number; s?: number; g: number }> = ({ x, y, s = 1, g }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-120 -30 H40 Q84 -30 84 14 V44 H36 V24 Q36 14 24 14 H-120 Z" fill="#C9CDD4" /><path d="M-34 -30 V-74 M-86 -86 H18" strokeWidth={30} /><path d="M-34 -36 V-74 M-84 -86 H16" stroke="#8E9096" strokeWidth={14} /><path d="M60 -26 C38 4 40 24 60 24 C80 24 82 4 60 -26 Z" transform={`translate(0 ${84 + 80 * g})`} fill="#6E86B0" strokeWidth={9} opacity={1 - 0.7 * g} /></g>;
/** Folha escrita (centro em 0, 260 × 340): `n` linhas prontas. */
const Fol: React.FC<{ x: number; y: number; s?: number; k: string; n?: number; children?: React.ReactNode }> = ({ x, y, s = 1, k, n = 4, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-130} y={-170} width={260} height={340} rx={16} fill="#F4F4F2" /><rect x={-130} y={-170} width={260} height={56} rx={16} fill={k} />{[0, 1, 2, 3].map((i) => n > i ? <path key={i} d={`M-94 ${-74 + i * 44} H${i % 2 ? 40 : 90}`} stroke="#C9CDD4" strokeWidth={15} /> : null)}{children}</g>;
/** Calendário (centro em 0, 300 × 330): `d` dias passados de 12, `m` dia marcado. */
const Cal: React.FC<{ x: number; y: number; s?: number; d: number; m?: number; k?: string }> = ({ x, y, s = 1, d, m = -1, k = "#6E86B0" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-150} y={-165} width={300} height={330} rx={18} fill="#F4F4F2" /><rect x={-150} y={-165} width={300} height={68} rx={18} fill={k} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-126 + (i % 4) * 66} y={-74 + Math.floor(i / 4) * 74} width={52} height={54} rx={8} fill={i === m ? A.hex : i < d ? "#8E9096" : "#DADDE2"} strokeWidth={7} />)}</g>;
/** Chave oferecida e recusada: `n` 0–2. */
export const Rec: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={-220} y={190} s={1.1} k="#6E86B0" p={DS.apoio.pele[4]} /><Pes x={220} y={190} s={1.1} k="#59606E" p={DS.apoio.pele[2]} /><g opacity={n > 0 ? 1 : 0.3}><Chv x={0} y={-40} s={0.94} r={90} k={A.hex} /></g><g opacity={n > 1 ? 1 : 0}><Sel x={72} y={-128} c={false} r={52} /></g></g>;
/** Parede riscada e torneira: `n` 0–2, `g` gota. */
export const Est: React.FC<{ n: number; g: number }> = ({ n, g }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-172 0)" opacity={n > 0 ? 1 : 0.35}><rect x={-144} y={-190} width={288} height={380} rx={14} fill="#F4F4F2" /><path d="M-90 -60 q30 -70 60 0 t60 0 t60 -10 M-80 40 q40 -60 70 0 t70 10" fill="none" stroke={DS.cor.alerta.hex} strokeWidth={17} /><path d="M-144 150 H144" stroke="#C9CDD4" strokeWidth={22} /></g><g opacity={n > 1 ? 1 : 0.35}><rect x={36} y={-190} width={288} height={380} rx={14} fill="#59606E" /><Tor x={184} y={-20} s={0.98} g={g} /></g></g>;
/** O aluguel continua?: `d` dias, `n` 0–1. */
export const Cnt: React.FC<{ d: number; n: number }> = ({ d, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Cal x={-160} y={6} s={1.08} d={d} /><g transform="translate(182 6)" opacity={n > 0 ? 1 : 0.35}>{[0, 1, 2, 3].map((i) => d > i * 3 ? <g key={i} transform={`translate(0 ${120 - i * 62})`}><rect x={-120} y={-28} width={240} height={56} rx={12} fill={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} /><circle r={16} fill="#F4F4F2" strokeWidth={8} /></g> : null)}<Tx y={-122} s={78} cor="#F4F4F2">R$ ?</Tx></g></g>;
/** Chave de um lado, conserto do outro: `n` 0–3, `g` gota. */
export const Sep: React.FC<{ n: number; g: number }> = ({ n, g }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M0 -196 V196" stroke={n > 0 ? A.hex : "#8E9096"} strokeWidth={18} strokeDasharray="34 26" /><g opacity={n > 1 ? 1 : 0.3}><Chv x={-176} y={-58} s={0.86} k={n > 1 ? A.hex : "#C9CDD4"} /><Tx x={-176} y={176} s={64} cor={n > 1 ? A.hex : "#F4F4F2"}>chave</Tx></g><g opacity={n > 2 ? 1 : 0.3}><Tor x={186} y={-60} s={0.94} g={g} /><Tx x={180} y={176} s={64} cor="#F4F4F2">conserto</Tx></g></g>;
/** O aluguel para no dia da chave: `n` 0–1. */
export const Pdo: React.FC<{ d: number; n: number }> = ({ d, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Cal x={-150} y={6} s={1.14} d={d} m={n > 0 ? 6 : -1} k={n > 0 ? A.hex : "#6E86B0"} /><g opacity={n > 0 ? 1 : 0.35}><Chv x={196} y={-20} s={1.06} r={14} k={n > 0 ? A.hex : "#C9CDD4"} /></g></g>;
/** Cômodo vazio: `n` 0–1. */
export const Vaz: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-310 -196 H310 V196 H-310 Z" fill="#59606E" /><path d="M-310 196 L-190 90 H190 L310 196 Z" fill="#8E9096" /><path d="M-190 90 V-196 M190 90 V-196" strokeWidth={9} /><rect x={-80} y={-140} width={160} height={140} rx={6} fill="#C9CDD4" /><path d="M0 -140 V0 M-80 -70 H80" strokeWidth={9} />{n > 0 ? <Sel x={0} y={126} c r={52} /> : null}</g>;
/** Recibo com hora e vistoria pendente: `n` 0–2. */
export const Rcb: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-290} y={-200} width={580} height={396} rx={20} fill="#F4F4F2" /><rect x={-290} y={-200} width={580} height={84} rx={20} fill={A.hex} /><Tx y={-138} s={58} cor={INK}>recibo da chave</Tx><g opacity={n > 0 ? 1 : 0.25}><circle cx={-216} cy={-32} r={40} fill="#C9CDD4" /><path d="M-216 -32 V-56 M-216 -32 L-200 -24" strokeWidth={9} /><Tx x={56} y={-12} s={60} cor={INK}>dia e hora</Tx></g><path d="M-250 48 H250" stroke="#C9CDD4" strokeWidth={9} /><g opacity={n > 1 ? 1 : 0.25}><rect x={-250} y={78} width={500} height={92} rx={16} fill={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} strokeWidth={10} /><Tx y={142} s={52} cor={INK}>falta a vistoria</Tx></g></g>;
/** Os três na casa: `n` 0–2 (2 = câmera). */
export const Jnt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-316 -40 L0 -204 L316 -40 V196 H-316 Z" fill="#59606E" /><Pes x={-196} y={190} s={0.82} k="#6E86B0" p={DS.apoio.pele[4]} /><Pes x={196} y={190} s={0.82} k="#8E9096" p={DS.apoio.pele[2]} /><g transform="translate(0 74)" opacity={n > 1 ? 1 : n > 0 ? 0.5 : 0.25}><rect x={-88} y={-56} width={176} height={120} rx={16} fill={n > 1 ? A.hex : "#C9CDD4"} /><rect x={-34} y={-78} width={68} height={26} rx={6} fill="#C9CDD4" strokeWidth={9} /><circle cy={4} r={36} fill="#F4F4F2" /><circle cy={4} r={14} fill={INK} stroke="none" /></g></g>;
/** Entrada × saída: `n` 0–1. */
export const Ant: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["entrada", "agora"].map((a, i) => <g key={a} transform={`translate(${-172 + i * 344} 0) rotate(${i ? 2 : -2})`} opacity={i || n > 0 ? 1 : 0.35}><rect x={-152} y={-196} width={304} height={392} rx={14} fill="#F4F4F2" /><rect x={-126} y={-170} width={252} height={250} rx={8} fill="#6E86B0" strokeWidth={9} />{i ? <path d="M-86 -60 q28 -66 56 0 t56 0 t56 -10" fill="none" stroke={DS.cor.alerta.hex} strokeWidth={18} /> : <Sel x={0} y={-46} c r={48} />}<Tx y={154} s={56} cor={INK}>{a}</Tx></g>)}</g>;
/** Dois orçamentos: `n` 0–1. */
export const Orc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1].map((i) => <g key={i} opacity={n > 0 ? 1 : 0.4}><Fol x={-168 + i * 336} y={0} s={1.12} k={i ? "#6E86B0" : A.hex} n={2}><Tx y={104} s={84} cor={INK}>R$</Tx></Fol></g>)}</g>;
/** Conta por escrito com prazo: `n` 0–1. */
export const Cta: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-160 6)"><rect x={-160} y={-120} width={320} height={236} rx={16} fill="#F4F4F2" /><path d="M-150 -110 L0 14 L150 -110" fill="none" strokeWidth={14} /><circle cy={48} r={36} fill={A.hex} strokeWidth={10} /></g><g opacity={n > 0 ? 1 : 0.35}><Cal x={190} y={6} s={0.86} d={3} m={n > 0 ? 9 : -1} /></g></g>;
/** Já dá para arrumar e anunciar: `n` 0–1. */
export const Anu: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={-130} y={190} s={1.0} k="#6E86B0" /><g opacity={n > 0 ? 1 : 0.35}><path d="M208 190 V0" strokeWidth={26} /><rect x={88} y={-140} width={244} height={140} rx={14} fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx x={210} y={-54} s={46} cor={INK}>aluga-se</Tx></g></g>;
/** Sem acordo, advogado: `n` 0–1. */
export const Adg: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Fol x={-160} y={0} s={1.08} k={DS.cor.alerta.hex} n={3} /><g transform="translate(180 0)" opacity={n > 0 ? 1 : 0.4}><Pes x={0} y={190} s={1.16} k="#2F3F66" p={DS.apoio.pele[3]} /><path d="M0 48 L-24 88 L0 176 L24 88 Z" fill={n > 0 ? A.hex : "#F4F4F2"} strokeWidth={9} /></g></g>;
/** Chave recusada, torneira igual: `n` 0–2, `g` gota. */
export const Fnl: React.FC<{ n: number; g: number }> = ({ n, g }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.35}><Chv x={-176} y={-20} s={1.0} k="#C9CDD4" /><Sel x={-96} y={-120} c={false} r={50} /></g><g opacity={n > 1 ? 1 : 0.35}><Tor x={160} y={-50} s={1.24} g={g} /></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_riscada - 0.8;
  const t3 = c.t_pronto - 3.0;
  const t4 = c.p_aluguel - 1.9;
  const t5 = c.v_justica - 0.9;
  const t6 = c.v_conserto + 0.8;
  const t7 = c.a_vazio - 1.5;
  const t8 = c.a_recibo - 0.7;
  const t9 = c.a_dois - 1.6;
  const t10 = c.a_entrada - 1.9;
  const t11 = c.a_orcamentos - 0.45;
  const t12 = c.a_prazo - 1.6;
  const t13 = c.a_anunciar - 2.4;
  const t14 = c.a_advogado - 1.9;
  const t15 = c.d_recusar - 0.55;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 recusa", a: 0, b: t2, clima: "conflito", vin: 0.74, push: 0.015, hits: [c.h_inquilino + 0.6, c.h_receber], punch: [{ at: c.h_inquilino + 0.6, s: 1.0 }, { at: c.h_receber, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rec n={(t > c.h_inquilino + 0.3 ? 1 : 0) + (t > c.h_receber - 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="NÃO QUERO!" cor="red" size={92} />,
    },
    {
      id: "2 estrago", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_riscada, c.t_torneira], punch: [{ at: c.t_riscada, s: 1.0 }, { at: c.t_torneira, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Est n={(t > c.t_riscada - 0.4 ? 1 : 0) + (t > c.t_torneira - 0.3 ? 1 : 0)} g={(t * 1.1) % 1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="OLHA ISSO" size={92} />,
    },
    {
      id: "3 pronto", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_pronto - 1.4], punch: [{ at: c.t_pronto - 1.4, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={c.t_pronto - 1.9} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={76}>Só quando estiver</Tx><Tx y={80} s={76}>tudo pronto!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="A CONDIÇÃO" cor="red" size={84} />,
    },
    {
      id: "4 continua", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_aluguel], punch: [{ at: c.p_aluguel, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cnt d={Math.floor(12 * prog(t, t4 + 0.2, 2.2, ease.linear))} n={t > c.p_aluguel - 0.4 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="CONTINUA CONTANDO?" cor="red" size={66} />,
    },
    {
      id: "5 separa", a: t5, b: t6, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.v_chave, c.v_conserto], punch: [{ at: c.v_chave, s: 1.0 }, { at: c.v_conserto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sep n={(t > c.v_justica - 0.2 ? 1 : 0) + (t > c.v_chave - 0.3 ? 1 : 0) + (t > c.v_conserto - 0.3 ? 1 : 0)} g={(t * 1.1) % 1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t5, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="SÃO DUAS COISAS" cor="green" size={74} />,
    },
    {
      id: "6 parou", a: t6, b: t7, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_parou], punch: [{ at: c.a_parou, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pdo d={Math.min(6, Math.floor(7 * prog(t, t6 + 0.2, 1.9, ease.linear)))} n={t > c.a_parou - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="O ALUGUEL PAROU" cor="green" size={74} />,
    },
    {
      id: "7 vazio", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_vazio], punch: [{ at: c.a_vazio, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Vaz n={t > c.a_vazio - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="1 · ESTÁ VAZIO?" size={80} />,
    },
    {
      id: "8 recibo", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_recibo, c.a_vistoria], punch: [{ at: c.a_recibo, s: 1.0 }, { at: c.a_vistoria, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rcb n={(t > c.a_recibo + 0.5 ? 1 : 0) + (t > c.a_vistoria - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="2 · FAÇA UM RECIBO" size={72} />,
    },
    {
      id: "9 juntos", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_dois, c.a_fotografe + 0.4], punch: [{ at: c.a_dois, s: 1.0 }, { at: c.a_fotografe + 0.4, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Jnt n={(t > c.a_dois - 0.3 ? 1 : 0) + (t > c.a_fotografe ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="3 · VEJAM JUNTOS" size={76} />,
    },
    {
      id: "10 fotos", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_entrada], punch: [{ at: c.a_entrada, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ant n={t > c.a_entrada - 0.5 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="4 · COMPARE" size={92} />,
    },
    {
      id: "11 orcamento", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_orcamentos], punch: [{ at: c.a_orcamentos, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Orc n={t > c.a_orcamentos - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="5 · DOIS ORÇAMENTOS" size={66} />,
    },
    {
      id: "12 conta", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_prazo], punch: [{ at: c.a_prazo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cta n={t > c.a_prazo - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="6 · CONTA POR ESCRITO" size={62} />,
    },
    {
      id: "13 anuncia", a: t13, b: t14, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_anunciar], punch: [{ at: c.a_anunciar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Anu n={t > c.a_anunciar - 0.4 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="JÁ PODE ANUNCIAR" cor="green" size={70} />,
    },
    {
      id: "14 advogado", a: t14, b: t15, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.a_advogado], punch: [{ at: c.a_advogado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Adg n={t > c.a_advogado - 0.5 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="SEM ACORDO?" size={88} />,
    },
    {
      id: "15 final", a: t15, b: tFim, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.d_recusar, c.d_torneira], punch: [{ at: c.d_recusar, s: 1.0 }, { at: c.d_torneira, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_recusar - 0.3 ? 1 : 0) + (t > c.d_torneira - 0.8 ? 1 : 0)} g={(t * 1.1) % 1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="CONTINUA PINGANDO" cor="red" size={68} />,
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
