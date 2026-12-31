import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, type Clima, Flash,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0408-10 — "Não alugo para quem tem criança" (grade 08/04/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Família e casa fechada → renda e papéis em dia → discriminação e processo → recado → qual é o medo → parede → barulho → rede → mesma régua → anúncio → conserto.
 * Dono e família inventados, desenhos ilustrativos. Fontes na Parte A do roteiro.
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
/** Casa de frente (base em 0, ~420 × 390): `g` gente na janela, `v` vidro. */
const Lar: React.FC<{ x: number; y: number; s?: number; k: string; g?: string; v?: string }> = ({ x, y, s = 1, k, g, v = "#F4F4F2" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-170} y={-230} width={340} height={230} fill={k} /><path d="M-214 -224 L0 -390 L214 -224 Z" fill="#59606E" /><rect x={-96} y={-190} width={192} height={150} rx={10} fill={v} strokeWidth={12} />{g ? <g>{[[-42, 3, 1], [42, 1, 1], [0, 2, 0.72]].map(([q, p, e]) => <g key={q} transform={`translate(${q} -42) scale(${e})`}><circle cy={-86} r={27} fill={DS.apoio.pele[p]} strokeWidth={9} /><path d="M-42 0 Q-42 -56 0 -56 Q42 -56 42 0 Z" fill={g} strokeWidth={9} /></g>)}</g> : null}</g>;
/** Selo de certo (`c`) ou de errado (centro em 0). */
const Sel: React.FC<{ x: number; y: number; c: boolean; r?: number }> = ({ x, y, c, r = 44 }) => <g transform={`translate(${x} ${y}) scale(${r / 44})`}><circle r={44} fill={c ? A.hex : DS.cor.alerta.hex} strokeWidth={11} /><path d={c ? "M-19 2 l13 14 l25 -31" : "M-16 -16 L16 16 M16 -16 L-16 16"} fill="none" strokeWidth={12} /></g>;
/** Cartão (centro em 0). */
const Cd: React.FC<{ x: number; y?: number; w: number; h: number; k: string }> = ({ x, y = 0, w, h, k }) => <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={24} fill={k} />;
/** Família na porta: `n` 0–2. */
export const Fam: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={-176} y={196} s={0.88} k={n > 1 ? "#8E9096" : "#C9CDD4"} /><Pes x={112} y={186} s={0.86} k="#6E86B0" p={DS.apoio.pele[1]} /><Pes x={272} y={186} s={0.86} k="#6E7480" p={DS.apoio.pele[3]} /><g opacity={n > 0 ? 1 : 0.35}><Pes x={192} y={196} s={0.6} k={n > 0 ? A.hex : "#C9CDD4"} p={DS.apoio.pele[2]} /></g>{n > 1 ? <Sel x={-176} y={-20} c={false} r={64} /> : null}</g>;
/** Ficha da família: `n` 0–3. */
export const Fic: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={-206} y={190} s={1.0} k={A.hex} p={DS.apoio.pele[2]} />{["renda boa", "papel em dia", "filho, 3 anos"].map((a, i) => <g key={a} transform={`translate(94 ${-136 + i * 136})`} opacity={n > i ? 1 : 0.35}><rect x={-212} y={-58} width={424} height={116} rx={20} fill={n > i ? "#F4F4F2" : "#C9CDD4"} /><Tx x={i > 1 ? 0 : 36} y={20} s={i > 1 ? 54 : 43} cor={INK}>{a}</Tx>{i < 2 ? (n > i ? <Sel x={-160} y={0} c r={34} /> : <circle cx={-160} r={32} fill="#C9CDD4" strokeWidth={10} />) : null}</g>)}</g>;
/** Recusa e processo: `n` 0–2. */
export const Rcu: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-140 0) rotate(-4)"><rect x={-160} y={-196} width={320} height={390} rx={20} fill="#F4F4F2" /><Tx y={-112} s={66} cor={INK}>recusa</Tx><path d="M-106 -58 H106 M-106 -8 H106 M-106 42 H30" stroke="#C9CDD4" strokeWidth={17} />{n > 1 ? <g transform="translate(0 116) rotate(-7)"><rect x={-144} y={-44} width={288} height={88} rx={14} fill={DS.cor.alerta.hex} /><Tx y={18} s={52} cor={INK}>processo</Tx></g> : null}</g><g transform={`translate(196 -30) rotate(${n > 1 ? 0 : -24})`}><rect x={-96} y={-116} width={192} height={96} rx={18} fill={n > 0 ? A.hex : "#8E9096"} /><rect x={-22} y={-20} width={44} height={200} rx={16} fill="#C9CDD4" /></g><rect x={96} y={166} width={216} height={36} rx={12} fill="#59606E" /></g>;
/** O recado passa de mão em mão: `n` 0–2. */
export const Rcd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([[-232, "#6E7480", 0, "dono"], [0, "#2F3F66", 1, "você"], [232, "#6E86B0", 3, "família"]] as [number, string, number, string][]).map(([x, k, p, a], i) => <g key={a}><Pes x={x} y={110} s={0.88} k={i === 1 && n > 1 ? DS.cor.alerta.hex : k} p={DS.apoio.pele[p]} /><Tx x={x} y={192} s={56} cor={i === 1 && n > 1 ? DS.cor.alerta.hex : "#F4F4F2"}>{a}</Tx></g>)}{[-116, 116].map((x, i) => <path key={x} d={`M${x - 34} -40 H${x + 30} m-26 -26 l26 26 l-26 26`} fill="none" stroke={n > i ? DS.cor.alerta.hex : "#C9CDD4"} strokeWidth={18} />)}</g>;
/** Parede riscada e fotos da vistoria: `n` 0–1. */
export const Rsc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-196} width={600} height={390} rx={20} fill="#C9CDD4" /><path d="M-300 150 H300" stroke="#8E9096" strokeWidth={26} />{n > 0 ? <g>{["antes", "depois"].map((a, i) => <g key={a} transform={`translate(${-142 + i * 284} -26) rotate(${i ? 4 : -4})`}><rect x={-124} y={-140} width={248} height={280} rx={12} fill="#F4F4F2" /><rect x={-100} y={-116} width={200} height={168} rx={8} fill="#6E86B0" strokeWidth={9} /><Tx y={112} s={50} cor={INK}>{a}</Tx></g>)}<Sel x={0} y={-150} c r={48} /></g> : <path d="M-220 60 q50 -170 96 -20 t90 -10 t84 -30 t96 -20 M-120 -110 q60 -50 100 10 t90 -10 M80 90 a34 34 0 1 1 68 0 a34 34 0 1 1 -68 0" fill="none" stroke={DS.cor.alerta.hex} strokeWidth={17} />}</g>;
/** Regra de silêncio do prédio: `n` 0–1. */
export const Sil: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-290} y={-196} width={580} height={390} rx={26} fill="#59606E" /><path d="M-206 -60 A78 78 0 1 0 -110 38 A62 62 0 0 1 -206 -60 Z" fill="#F4F4F2" /><Tx x={96} y={-66} s={66} cor="#F4F4F2">silêncio</Tx><Tx x={96} y={20} s={66} cor="#F4F4F2">22h às 7h</Tx>{n > 0 ? <g transform="translate(0 122)"><rect x={-236} y={-46} width={472} height={92} rx={18} fill={A.hex} /><Tx y={19} s={54} cor={INK}>vale para todos</Tx></g> : null}</g>;
/** Janela com rede: `p` 0–1. */
export const Red: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-210} y={-200} width={420} height={396} rx={14} fill="#F4F4F2" /><rect x={-176} y={-166} width={352} height={328} rx={6} fill="#6E86B0" strokeWidth={11} /><circle cx={92} cy={-88} r={36} fill="#F4F4F2" strokeWidth={9} /><path d="M-176 90 L-90 10 L-10 80 L80 0 L176 80 V162 H-176 Z" fill="#59606E" strokeWidth={9} />{p > 0.02 ? <g opacity={p} stroke={A.hex} strokeWidth={11}>{[-132, -88, -44, 0, 44, 88, 132].map((x) => <path key={x} d={`M${x} -160 V156`} />)}{[-124, -83, -41, 0, 41, 83, 124].map((y) => <path key={y} d={`M-170 ${y} H170`} />)}</g> : null}<rect x={-232} y={176} width={464} height={34} rx={8} fill="#8E9096" /></g>;
/** A mesma régua: `n` 0–2. */
export const Rgu: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["com filho", "sem filho"].map((a, i) => <g key={a} transform={`translate(${-174 + i * 348} 0)`}><Cd x={0} w={322} h={280} k="#F4F4F2" y={-52} /><Tx y={-118} s={58} cor={INK}>{a}</Tx><path d="M-130 -84 H130" strokeWidth={8} />{["renda", "papéis"].map((b, j) => <g key={b} opacity={n > 0 ? 1 : 0.35}><Tx x={26} y={-14 + j * 74} s={50} cor={INK}>{b}</Tx><Sel x={-104} y={-32 + j * 74} c r={27} /></g>)}</g>)}<g transform="translate(0 154)" opacity={n > 1 ? 1 : 0.35}><rect x={-334} y={-44} width={668} height={88} rx={12} fill={n > 1 ? A.hex : "#C9CDD4"} />{Array.from({ length: 15 }, (_, i) => <path key={i} d={`M${-294 + i * 42} -42 V${i % 2 ? -14 : 8}`} strokeWidth={9} />)}</g></g>;
/** Anúncio sem a frase: `n` 0–1. */
export const Anu: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-290} y={-196} width={580} height={390} rx={24} fill="#F4F4F2" /><rect x={-250} y={-158} width={210} height={150} rx={12} fill="#6E86B0" strokeWidth={10} /><path d="M-200 -36 V-90 L-145 -132 L-90 -90 V-36 Z" fill="#F4F4F2" strokeWidth={9} /><path d="M0 -134 H240 M0 -84 H240 M0 -34 H140" stroke="#C9CDD4" strokeWidth={20} /><rect x={-250} y={36} width={500} height={112} rx={16} fill={n > 0 ? "#C9CDD4" : DS.cor.alerta.hex} /><Tx y={114} s={64} cor={INK}>sem crianças</Tx>{n > 0 ? <><path d="M-220 128 L220 56" stroke={DS.cor.alerta.hex} strokeWidth={16} /><Sel x={250} y={36} c={false} r={50} /></> : null}</g>;
/** Medo tem conserto: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-174 -20)" opacity={n > 0 ? 1 : 0.35}><g transform="rotate(38)"><rect x={-26} y={-60} width={52} height={210} rx={22} fill="#C9CDD4" /><path d="M-70 -150 Q-84 -70 -26 -48 H26 Q84 -70 70 -150 L30 -120 V-84 H-30 V-120 Z" fill={n > 0 ? A.hex : "#8E9096"} /></g><Tx y={196} s={62} cor="#F4F4F2">conserto</Tx></g><g transform="translate(174 0)" opacity={n > 1 ? 1 : 0.35}><Pes x={0} y={100} s={1.0} k={n > 1 ? A.hex : "#C9CDD4"} p={DS.apoio.pele[2]} />{n > 1 ? <Sel x={96} y={-134} c r={50} /> : null}<Tx y={176} s={62} cor="#F4F4F2">bem-vinda</Tx></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_porta - 0.9;
  const t3 = c.p_advogados - 0.8;
  const t4 = c.v_recado - 1.5;
  const t5 = c.a_medo - 1.7;
  const t6 = c.a_riscada - 0.35;
  const t7 = c.a_barulho - 0.4;
  const t8 = c.a_rede - 1.9;
  const t9 = c.a_renda - 2.0;
  const t10 = c.a_anuncio - 2.3;
  const t11 = c.d_conserto - 0.95;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 recusa", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_dono, c.h_crianca], punch: [{ at: c.h_dono, s: 1.0 }, { at: c.h_crianca, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fam n={(t > c.h_dono + 0.3 ? 1 : 0) + (t > c.h_crianca - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="bravo" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="NÃO ALUGO" size={88} />,
    },
    {
      id: "2 ficha", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_porta, c.t_renda, c.t_menino], punch: [{ at: c.t_porta, s: 1.0 }, { at: c.t_renda, s: 1.0 }, { at: c.t_menino, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fic n={(t > c.t_renda - 0.3 ? 1 : 0) + (t > c.t_renda + 0.9 ? 1 : 0) + (t > c.t_menino - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="QUEM ESTÁ NA PORTA" size={64} />,
    },
    {
      id: "3 recusa", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_advogados, c.p_processo], punch: [{ at: c.p_advogados, s: 1.0 }, { at: c.p_processo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rcu n={(t > c.p_advogados - 0.3 ? 1 : 0) + (t > c.p_processo - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="PODE DAR PROBLEMA" cor="red" size={66} />,
    },
    {
      id: "4 recado", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_recado, c.v_sobrar], punch: [{ at: c.v_recado, s: 1.0 }, { at: c.v_sobrar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rcd n={(t > c.v_recado - 0.5 ? 1 : 0) + (t > c.v_sobrar - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="SOBRA PARA VOCÊ" cor="red" size={72} />,
    },
    {
      id: "5 medo", a: t5, b: t6, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.a_medo], punch: [{ at: c.a_medo, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t5 + 0.2} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={100}>Qual é o</Tx><Tx y={80} s={100}>seu medo?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t5, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="NÃO DISCUTA" size={84} />,
    },
    {
      id: "6 parede", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_riscada], punch: [{ at: c.a_riscada, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rsc n={t > c.a_riscada + 1.0 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="1 · A PAREDE" size={84} />,
    },
    {
      id: "7 barulho", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_barulho], punch: [{ at: c.a_barulho, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sil n={t > c.a_barulho + 1.7 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="2 · O BARULHO" size={80} />,
    },
    {
      id: "8 rede", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_rede], punch: [{ at: c.a_rede, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Red p={prog(t, c.a_rede - 0.3, 0.6)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="3 · A JANELA" cor="green" size={84} />,
    },
    {
      id: "9 regua", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_renda, c.a_regua], punch: [{ at: c.a_renda, s: 1.0 }, { at: c.a_regua, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rgu n={(t > c.a_renda - 0.3 ? 1 : 0) + (t > c.a_regua - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="A MESMA RÉGUA" cor="green" size={78} />,
    },
    {
      id: "10 anuncio", a: t10, b: t11, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_anuncio], punch: [{ at: c.a_anuncio, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Anu n={t > c.a_anuncio - 0.9 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="NUNCA ESCREVA ISSO" cor="red" size={62} />,
    },
    {
      id: "11 final", a: t11, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_conserto, c.d_defeito], punch: [{ at: c.d_conserto, s: 1.0 }, { at: c.d_defeito, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_conserto - 0.3 ? 1 : 0) + (t > c.d_defeito - 0.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="MEDO TEM CONSERTO" cor="green" size={64} />,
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
