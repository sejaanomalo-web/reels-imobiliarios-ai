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
 * ATIVO-D0220-21 — "Antes de anunciar, leia o elevador" (grade 20/02/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Leia o elevador → água e fachada no papel → o cliente lê primeiro → o susto é com a surpresa → dez minutos, foto e três perguntas → quem compra lê cada linha.
 * Prédio, avisos e datas ilustrativos.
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
/** Aviso colado (~250 × 280): duas linhas grandes. */
const Avs: React.FC<{ a: string; b: string; al?: boolean }> = ({ a, b, al = false }) => <g><rect x={-130} y={-145} width={260} height={290} rx={10} fill="#F4F4F2" /><rect x={-46} y={-166} width={92} height={36} fill="#C9CDD4" strokeWidth={6} /><rect x={-130} y={-112} width={260} height={62} fill={al ? DS.cor.alerta.hex : "#C9CDD4"} strokeWidth={8} /><Tx y={-64} s={44} cor={INK}>aviso</Tx><Tx y={18} s={56} cor={INK}>{a}</Tx><Tx y={90} s={50} cor={INK}>{b}</Tx></g>;
/** Anúncio do apartamento: `p` 0–1 carimbo de espera. */
export const Apt: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-205} width={690} height={410} rx={30} fill="#F4F4F2" /><rect x={-315} y={-175} width={290} height={350} rx={16} fill="#3A4A60" /><rect x={-240} y={-130} width={140} height={305} fill="#C9CDD4" /><path d="M-240 -70 H-100 M-240 -10 H-100 M-240 50 H-100 M-240 110 H-100 M-170 -130 V175" strokeWidth={8} /><Tx x={158} y={-96} s={47} cor={INK}>apartamento</Tx><path d="M10 -40 H310 M10 20 H250" stroke="#C9CDD4" strokeWidth={20} /><g opacity={p}><rect x={10} y={76} width={300} height={100} rx={22} fill="#59606E" /><Tx x={160} y={146} s={58} cor="#F4F4F2">espere</Tx></g></g>;
/** Elevador: `ab` 0–1 portas abrindo, `n` 0–2 avisos na parede. */
export const Elev: React.FC<{ ab: number; n: number }> = ({ ab, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-215} width={690} height={430} rx={22} fill="#59606E" /><clipPath id="elv20"><rect x={-315} y={-190} width={630} height={400} /></clipPath><rect x={-315} y={-190} width={630} height={400} fill="#3A4A60" /><g clipPath="url(#elv20)"><path d="M-315 176 H315" strokeWidth={10} />{n > 0.01 ? <g transform={`translate(-150 ${-6 - 40 * (1 - Math.min(1, n))})`} opacity={Math.min(1, n)}><Avs a="quinta" b="sem água" al /></g> : null}{n > 1.01 ? <g transform={`translate(150 ${-6 - 40 * (2 - Math.min(2, n))})`} opacity={Math.min(1, n - 1)}><Avs a="março" b="obra" /></g> : null}{ab < 0.99 ? <g fill="#C9CDD4"><rect x={-318 - 320 * ab} y={-194} width={318} height={410} /><rect x={320 * ab} y={-194} width={318} height={410} /><path d={`M${-40 - 320 * ab} -20 V60 M${40 + 320 * ab} -20 V60`} strokeWidth={12} /></g> : null}</g></g>;
/** Um aviso grande que conta coisas: `p` 0–1 linhas. */
export const Gra: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-205} width={600} height={410} rx={14} fill="#F4F4F2" /><rect x={-74} y={-240} width={148} height={56} fill="#C9CDD4" strokeWidth={8} /><rect x={-300} y={-160} width={600} height={100} fill={DS.cor.alerta.hex} /><Tx y={-84} s={76} cor={INK}>AVISO</Tx>{[0, 1, 2].map((i) => { const q = Math.max(0, Math.min(1, p * 3 - i)); return q < 0.02 ? null : <path key={i} d={`M-240 ${10 + i * 66} H${-240 + (i === 2 ? 300 : 480) * q}`} stroke="#59606E" strokeWidth={22} />; })}</g>;
/** Olhos do cliente presos no aviso: `p` 0–1 viram para o papel. */
export const Olh: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-205} width={690} height={410} rx={26} fill="#3A4A60" /><g transform="translate(190 0) scale(1.08)"><Avs a="março" b="obra" /></g>{[-250, -92].map((x) => <g key={x} transform={`translate(${x} 0)`}><ellipse rx={70} ry={92} fill="#F4F4F2" /><circle cx={-16 + 52 * p} cy={6} r={34} fill={INK} /><circle cx={-4 + 52 * p} cy={-8} r={11} fill="#F4F4F2" stroke="none" /></g>)}</g>;
/** Visor do andar subindo: `k` andar. */
export const Vis: React.FC<{ k: number }> = ({ k }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-190} width={690} height={380} rx={34} fill="#59606E" /><rect x={-300} y={-146} width={330} height={292} rx={22} fill="#1B2433" /><path d="M-216 40 V-40 M-256 0 L-216 -46 L-176 0" fill="none" stroke={A.hex} strokeWidth={22} /><Tx x={-60} y={66} s={190} cor={A.hex}>{String(k)}</Tx><g transform="translate(186 0) scale(0.98)"><Avs a="março" b="obra" /></g></g>;
/** Fachada com andaime: `p` 0–1 andaime montado. */
export const Obr: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-215} width={690} height={430} rx={26} fill="#3A4A60" /><rect x={-150} y={-170} width={300} height={370} fill="#C9CDD4" />{[0, 1, 2].map((l) => [0, 1, 2].map((k) => <rect key={`${l}${k}`} x={-118 + k * 90} y={-140 + l * 106} width={56} height={64} fill="#59606E" strokeWidth={8} />))}<g opacity={p} fill="none" stroke={DS.cor.alerta.hex} strokeWidth={14}><path d={`M-200 200 V${200 - 380 * p} M200 200 V${200 - 380 * p}`} /><path d="M-220 100 H220 M-220 -10 H220 M-220 -120 H220" /><path d="M-200 100 L-150 -10 M200 100 L150 -10 M-200 -10 L-150 -120 M200 -10 L150 -120" strokeWidth={9} /></g><path d="M-338 200 H338" strokeWidth={14} /></g>;
/** Relógio de parede: `p` 0–1 ponteiro andando, com a etiqueta dos dez minutos. */
export const Rlg: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><circle cx={-160} cy={0} r={172} fill="#F4F4F2" /><path d="M-160 -140 V-116 M-160 140 V116 M-300 0 H-276 M-20 0 H-44" strokeWidth={14} /><path d="M-160 0 L-160 -96" strokeWidth={20} /><g transform={`rotate(${-60 + 60 * (1 - p)} -160 0)`}><path d="M-160 0 V-128" stroke={DS.cor.acento.ink} strokeWidth={14} /></g><circle cx={-160} cy={0} r={14} fill={INK} /><g opacity={p} transform={`translate(196 ${20 * (1 - p)})`}><rect x={-150} y={-116} width={300} height={232} rx={30} fill={A.hex} /><Tx y={0} s={78} cor={DS.cor.acento.ink}>10 min</Tx><Tx y={76} s={62} cor={DS.cor.acento.ink}>antes</Tx></g></g>;
/** Celular fotografando o aviso: `p` 0–1 entra, `b` 0–1 nome coberto. */
export const Ftg: React.FC<{ p: number; b: number }> = ({ p, b }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-196 0) scale(1.24)"><Avs a="quinta" b="sem água" al /></g><g transform={`translate(${170 + 120 * (1 - p)} 0)`} opacity={p}><rect x={-140} y={-212} width={280} height={424} rx={36} fill="#1B2433" /><rect x={-116} y={-168} width={232} height={336} rx={14} fill="#F4F4F2" strokeWidth={8} /><Tx y={-86} s={56} cor={INK}>quinta</Tx><Tx y={-16} s={42} cor={INK}>sem água</Tx><rect x={-92} y={26} width={184} height={40} rx={8} fill={b > 0.5 ? INK : "#C9CDD4"} strokeWidth={6} /><circle cy={116} r={34} fill={A.hex} strokeWidth={9} /></g></g>;
/** Três perguntas ao síndico: `n` 0–3. */
export const Trq: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["quando começa?", "quanto dura?", "paga a mais?"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-142 + i * 142})`}><rect x={-345} y={-60} width={690} height={120} rx={26} fill={on ? "#F4F4F2" : "#59606E"} /><circle cx={-276} cy={0} r={38} fill={on ? A.hex : "#8E9096"} strokeWidth={10} /><Tx x={-276} y={20} s={56} cor={on ? DS.cor.acento.ink : INK}>{String(i + 1)}</Tx>{on ? <Tx x={52} y={20} s={58} cor={INK}>{x}</Tx> : <path d="M-190 0 H260" stroke="#8E9096" strokeWidth={16} />}</g>; })}</g>;
/** Lupa lendo cada linha: `p` 0–1. */
export const Lup: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-290} y={-205} width={580} height={410} rx={14} fill="#F4F4F2" /><rect x={-290} y={-160} width={580} height={90} fill="#C9CDD4" /><Tx y={-92} s={66} cor={INK}>aviso</Tx>{[0, 1, 2].map((i) => <path key={i} d={`M-230 ${0 + i * 66} H${i === 2 ? 90 : 230}`} stroke={p * 3 > i + 0.4 ? A.hex : "#8E9096"} strokeWidth={24} />)}<g transform={`translate(${-190 + 380 * ((p * 3) % 1)} ${Math.min(2, Math.floor(p * 3)) * 66})`} opacity={p > 0.01 && p < 0.99 ? 1 : p >= 0.99 ? 0 : 0.6}><circle r={74} fill="none" stroke={INK} strokeWidth={34} /><circle r={74} fill="none" stroke="#C9CDD4" strokeWidth={16} /><path d="M54 54 L110 110" strokeWidth={32} /></g></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_elevador - 1.0;
  const t3 = c.t_papel - 0.5;
  const t4 = c.t_agua - 1.2;
  const t5 = c.p_cliente - 1.9;
  const t6 = c.p_silencio - 1.7;
  const t7 = c.v_obra - 1.6;
  const t8 = c.v_surpresa - 1.3;
  const t9 = c.a_dez - 0.85;
  const t10 = c.a_avisos - 0.95;
  const t11 = c.a_sindico - 0.9;
  const t12 = c.a_papel - 1.6;
  const t13 = c.a_fachada - 1.0;
  const t14 = c.d_mora - 0.75;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 vai anunciar", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_apartamento], punch: [{ at: c.h_apartamento, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Apt p={prog(t, c.h_apartamento - 0.1, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, 0, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="VAI ANUNCIAR?" size={70} />,
      flash: c.h_apartamento - 0.05,
    },
    {
      id: "2 leia o elevador", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.h_elevador], punch: [{ at: c.h_elevador, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Elev ab={prog(t, c.h_elevador - 0.6, 0.45, ease.inOut)} n={2} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="LEIA O ELEVADOR" cor="green" size={68} />,
    },
    {
      id: "3 aquele papel", a: t3, b: t4, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_papel], punch: [{ at: c.t_papel, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 668)"><Gra p={prog(t, c.t_papel - 0.1, 2.4, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="ELE CONTA TUDO" size={68} />,
    },
    {
      id: "4 água e fachada", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_agua, c.t_fachada], punch: [{ at: c.t_agua, s: 1.02 }, { at: c.t_fachada, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Elev ab={1} n={prog(t, t4 + 0.1, 0.3, ease.out) + prog(t, c.t_fachada - 1.0, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="NINGUÉM TE CONTOU" cor="red" size={64} />,
    },
    {
      id: "5 quem lê primeiro", a: t5, b: t6, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_cliente], punch: [{ at: c.p_cliente, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Olh p={prog(t, c.p_cliente - 0.5, 0.4, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="QUEM LÊ PRIMEIRO?" size={66} />,
    },
    {
      id: "6 subindo em silêncio", a: t6, b: t7, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_silencio], punch: [{ at: c.p_silencio, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Vis k={2 + Math.floor((t - t6) / 0.6)} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.6} braco={30} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={-0.6} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="SUBINDO, SEM FALAR" cor="red" size={62} />,
    },
    {
      id: "7 não é a obra", a: t7, b: t8, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.v_obra], punch: [{ at: c.v_obra, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Obr p={prog(t, t7 + 0.05, 0.6, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="NÃO É A OBRA" size={70} />,
    },
    {
      id: "8 a sua surpresa", a: t8, b: t9, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.v_surpresa], punch: [{ at: c.v_surpresa, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={610}><g transform="scale(0.98)"><Cartao k="É A SUA SURPRESA" on={false} s={62} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="O QUE ASSUSTA" cor="red" size={68} />,
    },
    {
      id: "9 dez minutos", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_dez], punch: [{ at: c.a_dez, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Rlg p={prog(t, c.a_dez - 0.35, 0.4, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="CHEGUE ANTES" cor="green" size={70} />,
    },
    {
      id: "10 leia e fotografe", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_avisos, c.a_fotografe], punch: [{ at: c.a_avisos, s: 1.02 }, { at: c.a_fotografe, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Ftg p={prog(t, c.a_fotografe - 0.45, 0.35, ease.out)} b={prog(t, c.a_fotografe + 0.7, 0.2)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="SEM NOME DE NINGUÉM" cor="green" size={60} />,
    },
    {
      id: "11 três perguntas", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_sindico, c.a_comeca, c.a_dura, c.a_mais], punch: [{ at: c.a_sindico, s: 1.0 }, { at: c.a_comeca, s: 1.0 }, { at: c.a_dura, s: 1.0 }, { at: c.a_mais, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Trq n={(t > c.a_comeca - 0.4 ? 1 : 0) + (t > c.a_dura - 0.3 ? 1 : 0) + (t > c.a_mais - 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="PERGUNTE AO SÍNDICO" size={60} />,
    },
    {
      id: "12 fale antes", a: t12, b: t13, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_papel], punch: [{ at: c.a_papel, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={100}>Está vendo</Tx><Tx y={80} s={100}>este aviso?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="FALE ANTES DO PAPEL" cor="green" size={60} />,
    },
    {
      id: "13 já perguntei", a: t13, b: t14, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_fachada, c.a_tudo], punch: [{ at: c.a_fachada, s: 1.05 }, { at: c.a_tudo, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t13} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={74}>Vão reformar.</Tx><Tx y={80} s={74}>Já perguntei tudo.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="SEM SUSTO" cor="green" size={72} />,
    },
    {
      id: "14 lê cada linha", a: t14, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_mora, c.d_linha], punch: [{ at: c.d_mora, s: 1.0 }, { at: c.d_linha, s: 1.0 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 664)"><Lup p={prog(t, c.d_mora + 0.6, 2.9, ease.linear)} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="QUEM COMPRA LÊ TUDO" cor="green" size={60} />,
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
