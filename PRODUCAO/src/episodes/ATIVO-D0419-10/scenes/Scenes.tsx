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
 * ATIVO-D0419-10 — "A câmera do vizinho no quintal" (grade 19/04/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Quintal com piscina → câmera no muro → o muro é dele → a piscina não → condenação em Minas → tirar ou virar → foto com data → conversa no portão → cobrir parte da imagem → foto da tela → pedido por escrito → comprador avisado → vigiar sem invadir.
 * Cena inventada; decisão real citada. Fontes na Parte A do roteiro.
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
/** Celular (centro em 0, 220 × 380). */
const Clu: React.FC<{ x: number; y: number; s?: number; r?: number; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, children }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-110} y={-190} width={220} height={380} rx={30} fill="#2C3444" /><rect x={-92} y={-158} width={184} height={316} rx={12} fill="#F4F4F2" strokeWidth={9} />{children}</g>;
/** Câmera de parede (suporte em 0): `r` giro, `k` cor do corpo. */
const Cme: React.FC<{ x: number; y: number; s?: number; r?: number; k: string }> = ({ x, y, s = 1, r = 0, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 60 V4" strokeWidth={22} /><g transform={`rotate(${r})`}><rect x={-74} y={-34} width={130} height={62} rx={16} fill={k} /><path d="M56 -20 H84 V14 H56 Z" fill="#2C3444" /><circle cx={-44} cy={-3} r={9} fill={DS.cor.alerta.hex} strokeWidth={5} /></g></g>;
/** Piscina vista de frente (centro em 0, ~300 × 90). */
const Psc: React.FC<{ x: number; y: number; s?: number; k?: string }> = ({ x, y, s = 1, k = "#6E86B0" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-110 -44 H110 L154 44 H-154 Z" fill={k} /><path d="M-84 -12 q24 -16 48 0 t48 0 t48 0 M-60 20 q24 -16 48 0 t48 0 t48 0" fill="none" stroke="#F4F4F2" strokeWidth={9} /></g>;
/** Quintal com piscina e câmera no muro: `n` 0–2 (2 = facho vermelho na piscina). */
export const Qui: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-290} y={60} width={580} height={130} fill="#59606E" /><rect x={130} y={-70} width={160} height={260} fill="#8E9096" /><path d="M130 -10 H290 M130 50 H290 M130 110 H290 M206 -70 V-10 M176 -10 V50 M236 -10 V50 M206 50 V110" strokeWidth={8} />{n > 1 ? <path d="M104 -128 L-236 84 L-10 168 Z" fill={DS.cor.alerta.hex} opacity={0.5} strokeWidth={0} /> : null}<Psc x={-110} y={120} /><Cme x={196} y={-132} r={n > 1 ? 150 : 180} k={n > 0 ? "#F4F4F2" : "#8E9096"} /></g>;
/** O muro é dele, a piscina é sua: `n` 0–2. */
export const Mrp: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 1 ? 0.55 : 1}><rect x={-286} y={-150} width={250} height={210} fill="#8E9096" /><path d="M-286 -80 H-36 M-286 -10 H-36 M-204 -150 V-80 M-120 -150 V-80 M-246 -80 V-10 M-160 -80 V-10 M-76 -80 V-10 M-204 -10 V60 M-120 -10 V60" strokeWidth={8} /><Tx x={-160} y={148} s={74} cor="#F4F4F2">dele</Tx></g><g opacity={n > 1 ? 1 : 0.35}><Psc x={154} y={-20} s={0.9} k={n > 1 ? A.hex : "#6E86B0"} /><Tx x={154} y={148} s={74} cor="#F4F4F2">sua</Tx></g></g>;
/** Martelo da decisão e o valor: `n` 0–2. */
export const Jul: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform={`translate(-150 -10) rotate(${n > 0 ? -24 : -58})`}><rect x={-20} y={-10} width={220} height={34} rx={14} fill="#A98A6A" /><rect x={-66} y={-74} width={92} height={160} rx={14} fill="#A98A6A" /><path d="M-66 -40 H26 M-66 52 H26" strokeWidth={9} /></g><rect x={-284} y={126} width={220} height={56} rx={12} fill="#59606E" /><g opacity={n > 1 ? 1 : 0.25}><rect x={40} y={-110} width={250} height={220} rx={18} fill={DS.cor.alerta.hex} /><Tx x={165} y={-10} s={72} cor="#F4F4F2">R$ 12</Tx><Tx x={165} y={68} s={66} cor="#F4F4F2">mil</Tx></g></g>;
/** A câmera vira: `q` 0–1. */
export const Vir: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Psc x={-160} y={130} s={0.86} k={q > 0.6 ? A.hex : "#6E86B0"} /><rect x={130} y={0} width={160} height={190} fill="#8E9096" /><path d="M130 62 H290 M130 126 H290" strokeWidth={8} />{q < 0.5 ? <path d="M130 -60 L-270 100 L-50 176 Z" fill={DS.cor.alerta.hex} opacity={0.5 * (1 - 2 * q)} strokeWidth={0} /> : null}<Cme x={206} y={-62} s={1.2} r={150 + 180 * q} k="#F4F4F2" /><path d="M110 -150 Q170 -206 250 -176 m-34 -22 l36 22 l-30 30" fill="none" stroke={A.hex} strokeWidth={17} opacity={q > 0.1 ? 1 : 0.2} /></g>;
/** Foto do celular com a data: `n` 0–2. */
export const Fot: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Cme x={-170} y={-40} s={1.5} r={28} k="#F4F4F2" /><path d="M-60 20 L40 60" stroke={A.hex} strokeWidth={15} strokeDasharray="22 18" opacity={n > 0 ? 1 : 0.2} /><Clu x={170} y={0} s={1.0}><Cme x={0} y={-50} s={0.72} r={28} k={n > 0 ? "#C9CDD4" : "#DADDE2"} /><rect x={-92} y={74} width={184} height={84} fill={n > 1 ? A.hex : "#C9CDD4"} strokeWidth={9} /><Tx y={130} s={46} cor={INK}>{n > 1 ? "19/04" : ""}</Tx></Clu></g>;
/** Imagem com um pedaço coberto: `q` 0–1. */
export const Cob: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-280} y={-186} width={560} height={350} rx={22} fill="#2C3444" /><rect x={-252} y={-158} width={504} height={294} rx={10} fill="#C9CDD4" strokeWidth={9} /><rect x={-252} y={-158} width={250} height={294} fill="#8E9096" strokeWidth={9} /><rect x={-176} y={-50} width={100} height={186} fill="#59606E" strokeWidth={9} /><Psc x={126} y={60} s={0.7} /><rect x={-2} y={-158} width={254} height={Math.max(1, 294 * q)} fill={INK} strokeWidth={9} />{q > 0.9 ? <Tx x={125} y={14} s={54} cor={A.hex}>coberto</Tx> : null}<path d="M-70 190 H70" strokeWidth={24} /></g>;
/** Foto da tela guardada: `n` 0–2. */
export const Tla: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-210 -60 V180 H210 V-60 Z M-210 -60 V-106 H-70 L-34 -60" fill="#A98A6A" /><g transform={`translate(0 ${n > 1 ? 10 : -70})`}><rect x={-150} y={-120} width={300} height={190} rx={12} fill="#F4F4F2" /><rect x={-128} y={-98} width={126} height={146} fill="#8E9096" strokeWidth={8} /><rect x={-2} y={-98} width={130} height={146} fill={INK} strokeWidth={8} /></g><path d="M-236 20 H236 L210 186 H-210 Z" fill="#A98A6A" />{n > 1 ? <Sel x={0} y={104} c r={58} /> : null}</g>;
/** Pedido por escrito e o advogado: `n` 0–2. */
export const Ped: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Fol x={-160} y={0} s={1.08} k={n > 0 ? A.hex : "#C9CDD4"} n={4}><Tx y={-131} s={38} cor={INK}>pedido</Tx></Fol><g opacity={n > 1 ? 1 : 0.3}><Pes x={160} y={190} s={1.24} k="#2C3444" p={DS.apoio.pele[4]} /><path d="M160 44 L138 76 L160 150 L182 76 Z" fill={A.hex} strokeWidth={9} /></g></g>;
/** O comprador fica sabendo: `n` 0–1. */
export const Cmp: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={-190} y={190} s={1.1} k="#2C3444" p={DS.apoio.pele[1]} /><Pes x={200} y={190} s={1.1} k={n > 0 ? A.hex : "#6E7480"} p={DS.apoio.pele[3]} /><g transform={`translate(${n > 0 ? 40 : -40} 40)`}><rect x={-70} y={-100} width={140} height={180} rx={12} fill="#F4F4F2" /><Cme x={0} y={-40} s={0.62} r={28} k="#C9CDD4" /><path d="M-42 30 H42 M-42 54 H10" stroke="#8E9096" strokeWidth={10} /></g></g>;
/** A câmera olha a própria porta e a piscina fica livre: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={170} y={190} s={0.62} k="#8E9096" />{n > 0 ? <path d="M56 -96 L70 176 L262 176 Z" fill={A.hex} opacity={0.42} strokeWidth={0} /> : null}<Cme x={40} y={-120} s={0.96} r={66} k="#F4F4F2" /><path d="M-6 190 V-66 H52 V190 Z" fill="#59606E" /><g opacity={n > 1 ? 1 : 0.4}><Pes x={-210} y={110} s={0.6} k="#C98C94" p={DS.apoio.pele[2]} /><Pes x={-110} y={110} s={0.6} k="#6E7480" p={DS.apoio.pele[4]} /><Psc x={-160} y={140} s={0.9} k={n > 1 ? A.hex : "#6E86B0"} /></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_camera - 0.35;
  const t3 = c.p_dono - 1.2;
  const t4 = c.v_muro - 0.45;
  const t5 = c.a_condenada - 1.5;
  const t6 = c.a_tirar - 0.9;
  const t7 = c.a_conversa - 0.9;
  const t8 = c.a_virar - 1.6;
  const t9 = c.a_cobrir - 1.3;
  const t10 = c.a_topou - 0.3;
  const t11 = c.a_escrito - 2.2;
  const t12 = c.a_comprador - 1.0;
  const t13 = c.d_camera - 0.15;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 quintal", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_quintal, c.h_muro], punch: [{ at: c.h_quintal, s: 1.0 }, { at: c.h_muro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Qui n={t > c.h_muro - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={5} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="ATÉ OLHAR O MURO" size={76} />,
    },
    {
      id: "2 camera", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_camera, c.t_piscina], punch: [{ at: c.t_camera, s: 1.0 }, { at: c.t_piscina, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Qui n={t > c.t_piscina - 1.0 ? 2 : 1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={5} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="MIRA NA PISCINA" cor="red" size={80} />,
    },
    {
      id: "3 dono", a: t3, b: t4, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.p_dono, c.p_pode], punch: [{ at: c.p_dono, s: 1.0 }, { at: c.p_pode, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={c.p_pode - 1.0} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={84}>Ele pode,</Tx><Tx y={80} s={84}>o muro é dele.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="O DONO DÁ DE OMBROS" size={62} />,
    },
    {
      id: "4 muro", a: t4, b: t5, clima: "evento", vin: 0.8, push: 0.015, hits: [c.v_muro, c.v_piscina], punch: [{ at: c.v_muro, s: 1.0 }, { at: c.v_piscina, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mrp n={(t > c.v_muro - 0.3 ? 1 : 0) + (t > c.v_piscina - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="A PISCINA NÃO É" cor="green" size={78} />,
    },
    {
      id: "5 justica", a: t5, b: t6, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_condenada, c.a_condenada + 1.1], punch: [{ at: c.a_condenada, s: 1.0 }, { at: c.a_condenada + 1.1, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Jul n={(t > c.a_condenada - 0.2 ? 1 : 0) + (t > c.a_condenada + 0.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="CONDENADA EM MINAS" cor="red" size={64} />,
    },
    {
      id: "6 virar", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_tirar, c.a_tirar + 1.2], punch: [{ at: c.a_tirar, s: 1.0 }, { at: c.a_tirar + 1.2, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Vir q={prog(t, c.a_tirar + 0.6, 1.0, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="TIRAR OU MUDAR" size={80} />,
    },
    {
      id: "7 foto", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_fotografe, c.a_data], punch: [{ at: c.a_fotografe, s: 1.0 }, { at: c.a_data, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fot n={(t > c.a_fotografe - 0.1 ? 1 : 0) + (t > c.a_data - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t7, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="1 · FOTO COM DATA" cor="green" size={70} />,
    },
    {
      id: "8 conversa", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_virar], punch: [{ at: c.a_virar, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t8 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={84}>Dá para virar</Tx><Tx y={80} s={84}>um pouco?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="2 · SEM BRIGA" cor="green" size={88} />,
    },
    {
      id: "9 cobrir", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_cobrir], punch: [{ at: c.a_cobrir, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cob q={prog(t, c.a_cobrir - 0.1, 0.9, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="DÁ PARA COBRIR" size={80} />,
    },
    {
      id: "10 tela", a: t10, b: t11, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_topou, c.a_tela], punch: [{ at: c.a_topou, s: 1.0 }, { at: c.a_tela, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tla n={(t > c.a_topou ? 1 : 0) + (t > c.a_tela + 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="TOPOU? GUARDE" cor="green" size={82} />,
    },
    {
      id: "11 pedido", a: t11, b: t12, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_escrito, c.a_advogado], punch: [{ at: c.a_escrito, s: 1.0 }, { at: c.a_advogado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ped n={(t > c.a_escrito - 0.5 ? 1 : 0) + (t > c.a_advogado - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="NÃO TOPOU?" cor="red" size={96} />,
    },
    {
      id: "12 comprador", a: t12, b: t13, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_comprador], punch: [{ at: c.a_comprador, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cmp n={t > c.a_comprador - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={5} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="CONTE ANTES" cor="green" size={96} />,
    },
    {
      id: "13 final", a: t13, b: tFim, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_camera, c.d_vida], punch: [{ at: c.d_camera, s: 1.0 }, { at: c.d_vida, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_camera + 0.7 ? 1 : 0) + (t > c.d_vida - 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="SÓ A PORTA DELE" cor="green" size={78} />,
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
