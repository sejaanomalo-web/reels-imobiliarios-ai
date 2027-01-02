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
 * ATIVO-D0422-21 — "Abra todas as portas ao mesmo tempo" (grade 22/04/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Três portas abrindo → deixar abertas → uma bate na outra → risquinho na planta × arco no chão → café da manhã → abrir e andar → encontro, interruptor, geladeira, box → inverter ou correr → marceneiro → contar antes → porta se testa aberta.
 * Teste pensado por nós. Fontes na Parte A do roteiro.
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
/** Pessoa-ícone (base em 0, ~170 × 260). */
const Pes: React.FC<{ x: number; y: number; s?: number; k: string; p: string }> = ({ x, y, s = 1, k, p }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle cy={-196} r={52} fill={p} /><path d="M-84 0 Q-84 -126 0 -126 Q84 -126 84 0 Z" fill={k} /></g>;
/** Selo de certo (`c`) ou de errado (centro em 0). */
const Sel: React.FC<{ x: number; y: number; c: boolean; r?: number }> = ({ x, y, c, r = 44 }) => <g transform={`translate(${x} ${y}) scale(${r / 44})`}><circle r={44} fill={c ? A.hex : DS.cor.alerta.hex} strokeWidth={11} /><path d={c ? "M-19 2 l13 14 l25 -31" : "M-16 -16 L16 16 M16 -16 L-16 16"} fill="none" strokeWidth={12} /></g>;
/** Porta que abre para quem olha (base em 0, 170 × 300): `q` 0–1. */
const Abr: React.FC<{ x: number; y: number; s?: number; q: number; k: string; f?: number }> = ({ x, y, s = 1, q, k, f = 1 }) => { const w = 160 * (1 - 0.66 * q), d = 38 * q; return <g transform={`translate(${x} ${y}) scale(${s * f} ${s})`}><rect x={-98} y={-318} width={196} height={318} fill="#59606E" /><rect x={-80} y={-300} width={160} height={300} fill="#2C3444" strokeWidth={9} /><path d={`M-80 -300 L${-80 + w} ${-300 - d} V${d} L-80 0 Z`} fill={k} /><circle cx={-80 + w * 0.8} cy={-146} r={12} fill="#F4F4F2" strokeWidth={8} /></g>; };
/** Três portas abrindo: `a` abertura de cada uma. */
export const Tds: React.FC<{ a: [number, number, number]; n: number }> = ({ a, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2].map((i) => <Abr key={i} x={-190 + i * 190} y={168} s={0.94} q={a[i]} k={n > i ? A.hex : "#A98A6A"} />)}</g>;
/** Uma porta bate na outra: `q` 0–1. */
export const Btr: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[-1, 1].map((d) => <g key={d}><rect x={d < 0 ? -286 : 86} y={-150} width={200} height={320} fill="#2C3444" /><path d={d < 0 ? `M-286 -150 L${-286 + 200 * (1 - q) + 262 * q} ${-150 - 30 * q} V${170 + 30 * q} L-286 170 Z` : `M286 -150 L${286 - 200 * (1 - q) - 262 * q} ${-150 - 30 * q} V${170 + 30 * q} L286 170 Z`} fill={q > 0.9 ? DS.cor.alerta.hex : "#A98A6A"} /></g>)}{q > 0.9 ? <path d="M0 -70 L22 -24 L72 -30 L40 10 L72 50 L22 44 L0 90 L-22 44 L-72 50 L-40 10 L-72 -30 L-22 -24 Z" fill="#F4F4F2" /> : null}</g>;
/** Porta do armário presa na cama, vista de cima: `q` 0–1. */
export const Arm: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-284} y={-186} width={568} height={374} fill="#F4F4F2" /><rect x={-284} y={-186} width={568} height={92} fill="#604848" /><rect x={10} y={-10} width={250} height={176} rx={18} fill="#6E86B0" /><rect x={186} y={10} width={58} height={136} rx={14} fill="#F4F4F2" strokeWidth={9} /><path d={`M-120 -90 L${-120 + 236 * Math.cos(0.72 * q)} ${-90 + 236 * Math.sin(0.72 * q)}`} stroke={INK} strokeWidth={40} /><path d={`M-120 -90 L${-120 + 236 * Math.cos(0.72 * q)} ${-90 + 236 * Math.sin(0.72 * q)}`} stroke={q > 0.9 ? DS.cor.alerta.hex : "#A98A6A"} strokeWidth={22} /></g>;
/** O risquinho da planta vira um pedaço do chão: `q` 0–1. */
export const Arc: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-284} y={-190} width={568} height={380} fill="#F4F4F2" />{q > 0.02 ? <path d={`M-130 130 L-130 -130 A260 260 0 0 1 ${-130 + 260 * Math.sin((Math.PI / 2) * q)} ${130 - 260 * Math.cos((Math.PI / 2) * q)} Z`} fill={DS.cor.alerta.hex} strokeWidth={9} /> : null}<path d="M-284 130 H-130 M130 130 H284" strokeWidth={34} /><path d="M-130 130 V-130" strokeWidth={17} /></g>;
/** Três pessoas presas no corredor: `n` 0–3. */
export const Caf: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-284 194 H284" stroke="#8E9096" strokeWidth={13} />{([["#6E86B0", 1], ["#6E7480", 3], ["#7A5C5C", 2]] as [string, number][]).map(([k, p], i) => <g key={i} opacity={n > i ? 1 : 0}><Pes x={-196 + i * 130} y={188} s={0.94} k={k} p={DS.apoio.pele[p]} /></g>)}<path d="M176 -170 L286 -196 V214 L176 188 Z" fill={DS.cor.alerta.hex} /><circle cx={200} cy={16} r={13} fill="#F4F4F2" strokeWidth={8} /><path d="M-240 -150 H-150 V-80 Q-150 -56 -174 -56 H-216 Q-240 -56 -240 -80 Z M-150 -132 h22 v40 h-22" fill="#F4F4F2" strokeWidth={9} /><path d="M-214 -168 q10 -14 0 -26 M-178 -168 q10 -14 0 -26" fill="none" stroke="#F4F4F2" strokeWidth={9} /></g>;
/** Duas portas: a que fica aberta em verde: `n` 0–1. */
export const Enc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Abr x={-170} y={160} s={1.04} q={1} k={n > 0 ? A.hex : "#A98A6A"} /><Abr x={170} y={160} s={1.04} q={n > 0 ? 0 : 1} k="#A98A6A" f={-1} />{n > 0 ? <Sel x={-60} y={-140} c r={46} /> : null}</g>;
/** Interruptor atrás da porta: `n` 0–1. */
export const Itp: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-284} y={-190} width={568} height={380} fill="#8E9096" /><path d="M-240 -190 L60 -176 V206 L-240 190 Z" fill="#A98A6A" opacity={n > 0 ? 0.42 : 1} /><circle cx={24} cy={20} r={15} fill="#F4F4F2" strokeWidth={8} />{n > 0 ? <g><rect x={-150} y={-70} width={110} height={140} rx={14} fill="#F4F4F2" stroke={DS.cor.alerta.hex} strokeWidth={17} /><rect x={-116} y={-36} width={42} height={72} rx={8} fill="#C9CDD4" strokeWidth={9} /></g> : null}<path d="M286 60 H200 Q172 60 172 86 Q172 112 200 112 H286" fill={DS.apoio.pele[2]} /><path d="M176 86 H130" stroke={INK} strokeWidth={34} /><path d="M178 86 H130" stroke={DS.apoio.pele[2]} strokeWidth={17} /></g>;
/** Geladeira encostada na parede, com a gaveta presa: `q` 0–1. */
export const Gel: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={196} y={-196} width={88} height={388} fill="#59606E" /><rect x={-230} y={-186} width={250} height={376} rx={16} fill="#F4F4F2" /><rect x={-206} y={-160} width={202} height={324} rx={10} fill="#C9CDD4" strokeWidth={9} /><path d="M-206 -70 H-4 M-206 20 H-4" strokeWidth={11} /><rect x={-176} y={-138} width={40} height={64} rx={8} fill="#6E86B0" strokeWidth={8} /><path d="M20 -186 L190 -156 V220 L20 190 Z" fill="#F4F4F2" /><rect x={-196} y={60} width={182 + 50 * q} height={92} rx={12} fill={q > 0.9 ? DS.cor.alerta.hex : "#8E9096"} /><path d="M-130 106 H-60" strokeWidth={13} /></g>;
/** A porta do box bate no vaso: `q` 0–1. */
export const Bxv: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-284} y={-186} width={568} height={374} fill="#F4F4F2" /><path d="M-284 -20 H-60 M-60 -186 V-20" strokeWidth={17} /><circle cx={-180} cy={-104} r={34} fill="#C9CDD4" strokeWidth={9} /><path d={`M-60 -20 L${-60 - 190 * Math.cos(1.9 * q)} ${-20 + 190 * Math.sin(1.9 * q)}`} stroke={INK} strokeWidth={38} /><path d={`M-60 -20 L${-60 - 190 * Math.cos(1.9 * q)} ${-20 + 190 * Math.sin(1.9 * q)}`} stroke={q > 0.9 ? DS.cor.alerta.hex : "#6E86B0"} strokeWidth={20} /><rect x={150} y={50} width={110} height={126} rx={14} fill="#C9CDD4" /><ellipse cx={106} cy={112} rx={82} ry={56} fill="#FFFFFF" /><ellipse cx={100} cy={112} rx={48} ry={32} fill="#C9CDD4" strokeWidth={9} /></g>;
/** Inverter o lado ou pôr de correr: `n` 0–2. */
export const Inv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4}><Abr x={-160} y={120} s={0.92} q={1} k={n > 0 ? A.hex : "#A98A6A"} f={-1} /><path d="M-236 -184 Q-160 -226 -84 -184 M-84 -184 l-10 -30 M-84 -184 l-32 4" fill="none" stroke="#F4F4F2" strokeWidth={13} /></g><g opacity={n > 1 ? 1 : 0.4}><path d="M50 -166 H286" stroke="#8E9096" strokeWidth={22} /><rect x={60} y={-146} width={130} height={270} fill="#2C3444" strokeWidth={9} /><rect x={150} y={-150} width={130} height={280} fill={n > 1 ? A.hex : "#A98A6A"} /><circle cx={176} cy={0} r={13} fill="#F4F4F2" strokeWidth={8} /></g><Tx x={-160} y={188} s={50} cor="#F4F4F2">inverter</Tx><Tx x={170} y={188} s={50} cor="#F4F4F2">correr</Tx></g>;
/** O marceneiro e a pergunta: `n` 0–1. */
export const Mrc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={-170} y={190} s={1.16} k="#A98A6A" p={DS.apoio.pele[4]} /><path d="M-240 -50 Q-236 -104 -170 -104 Q-104 -104 -100 -50 Z" fill="#8E9096" /><rect x={-10} y={-180} width={296} height={126} rx={22} fill={n > 0 ? A.hex : "#F4F4F2"} /><path d="M-4 -96 L-50 -70 L16 -58" fill={n > 0 ? A.hex : "#F4F4F2"} /><Tx x={138} y={-98} s={62} cor={INK}>quanto?</Tx><path d="M30 60 H210 L190 120 H30 Z" fill="#C9CDD4" /><path d="M36 120 l14 22 l14 -22 l14 22 l14 -22 l14 22 l14 -22 l14 22 l14 -22 l14 22 l14 -22" fill="none" strokeWidth={9} /><path d="M206 50 H276 V136 H206 Z" fill="#604848" /></g>;
/** Corredor com as portas: abertas e livres, ou fechadas: `n` 0–1. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Abr x={-180} y={160} s={1.04} q={1} k={A.hex} /><Sel x={-90} y={-150} c r={48} /><g opacity={n > 0 ? 1 : 0.35}><Abr x={170} y={160} s={1.04} q={0} k="#8E9096" /><rect x={100} y={-60} width={140} height={110} rx={16} fill="#F4F4F2" /><Tx x={170} y={28} s={88} cor={INK}>?</Tx></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_quarto - 0.9;
  const t3 = c.p_bateu - 1.0;
  const t4 = c.p_metade - 1.8;
  const t5 = c.v_planta - 0.35;
  const t6 = c.a_cafe - 2.4;
  const t7 = c.a_ande - 1.3;
  const t8 = c.a_encontram - 0.4;
  const t9 = c.a_interruptor - 1.7;
  const t10 = c.a_geladeira - 0.8;
  const t11 = c.a_vaso - 1.1;
  const t12 = c.a_inverter - 2.6;
  const t13 = c.a_marceneiro - 0.9;
  const t14 = c.a_proposta - 1.8;
  const t15 = c.d_aberta - 1.0;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 tres", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_portas, c.h_tempo], punch: [{ at: c.h_portas, s: 1.0 }, { at: c.h_tempo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tds n={0} a={[0, 1, 2].map((i) => prog(t, c.h_portas - 1.0 + i * 0.3, 0.5, ease.out)) as [number, number, number]} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="DE UMA VEZ SÓ" size={84} />,
    },
    {
      id: "2 abertas", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_quarto, c.t_banheiro, c.t_armario], punch: [{ at: c.t_quarto, s: 1.0 }, { at: c.t_banheiro, s: 1.0 }, { at: c.t_armario, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tds a={[1, 1, 1]} n={(t > c.t_quarto - 0.2 ? 1 : 0) + (t > c.t_banheiro - 0.2 ? 1 : 0) + (t > c.t_armario - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="DEIXE ABERTAS" cor="green" size={84} />,
    },
    {
      id: "3 bateu", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_bateu], punch: [{ at: c.p_bateu, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Btr q={prog(t, c.p_bateu - 0.35, 0.35, ease.in)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="BATEU" cor="red" size={128} />,
    },
    {
      id: "4 metade", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_metade], punch: [{ at: c.p_metade, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Arm q={prog(t, c.p_metade - 0.9, 0.8, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="PAROU NA CAMA" cor="red" size={80} />,
    },
    {
      id: "5 planta", a: t5, b: t6, clima: "dados", vin: 0.8, push: 0.015, hits: [c.v_planta, c.v_chao], punch: [{ at: c.v_planta, s: 1.0 }, { at: c.v_chao, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Arc q={prog(t, c.v_chao - 1.6, 1.3, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="OCUPA O CHÃO" cor="red" size={84} />,
    },
    {
      id: "6 cafe", a: t6, b: t7, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.a_cafe], punch: [{ at: c.a_cafe, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Caf n={1 + (t > c.a_cafe + 0.9 ? 1 : 0) + (t > c.a_cafe + 1.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="PRIMEIRO CAFÉ" cor="red" size={84} />,
    },
    {
      id: "7 ande", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [t7 + 0.2], punch: [{ at: t7 + 0.2, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t7 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Abra tudo,</Tx><Tx y={80} s={92}>e ande.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t7, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="TESTE COM ELE" cor="green" size={84} />,
    },
    {
      id: "8 encontro", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_encontram, c.a_encontram + 1.6], punch: [{ at: c.a_encontram, s: 1.0 }, { at: c.a_encontram + 1.6, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Enc n={t > c.a_encontram + 1.5 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="1 · QUAL FICA?" size={78} />,
    },
    {
      id: "9 luz", a: t9, b: t10, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_interruptor], punch: [{ at: c.a_interruptor, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Itp n={t > c.a_interruptor - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="2 · CADÊ A LUZ?" size={74} />,
    },
    {
      id: "10 geladeira", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_geladeira], punch: [{ at: c.a_geladeira, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Gel q={prog(t, c.a_geladeira + 1.6, 0.6, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="3 · A GAVETA" size={84} />,
    },
    {
      id: "11 box", a: t11, b: t12, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_vaso], punch: [{ at: c.a_vaso, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Bxv q={prog(t, c.a_vaso - 0.5, 0.5, ease.in)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="4 · O BOX" size={110} />,
    },
    {
      id: "12 inverter", a: t12, b: t13, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_inverter, c.a_inverter + 1.6], punch: [{ at: c.a_inverter, s: 1.0 }, { at: c.a_inverter + 1.6, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Inv n={(t > c.a_inverter - 0.2 ? 1 : 0) + (t > c.a_inverter + 1.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="TEM CONSERTO" cor="green" size={84} />,
    },
    {
      id: "13 marceneiro", a: t13, b: t14, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_marceneiro], punch: [{ at: c.a_marceneiro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mrc n={t > c.a_marceneiro + 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="QUANTO FICA?" size={84} />,
    },
    {
      id: "14 conte", a: t14, b: t15, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_proposta], punch: [{ at: c.a_proposta, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t14 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={70}>Essa porta bate,</Tx><Tx y={80} s={70}>mas dá para mudar.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="CONTE ANTES" cor="green" size={88} />,
    },
    {
      id: "15 final", a: t15, b: tFim, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_aberta, c.d_fechada], punch: [{ at: c.d_aberta, s: 1.0 }, { at: c.d_fechada, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={t > c.d_fechada - 0.1 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="TESTE ABERTA" cor="green" size={84} />,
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
