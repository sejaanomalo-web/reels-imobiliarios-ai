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
 * ATIVO-D0317-10 — "O engenheiro deu de cara com a porta" (grade 17/03/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Engenheiro na porta fechada → venda parada → dia marcado e esquecido → chave viajou → quarto trancado → cômodo fora da planta → banco quer conhecer → casa inteira → véspera → portas, luz e água → casa × matrícula → avise antes → papéis → junto com a chave → quem pagou → relógio → a casa faz a prova.
 * Cena de exemplo. Fontes na Parte A do roteiro.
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
/** Pessoa chapada (~160 × 290, base em 0); `cap` = capacete de obra. */
const Pes: React.FC<{ x: number; y: number; s?: number; cor: string; cap?: boolean }> = ({ x, y, s = 1, cor, cap = false }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle cy={-226} r={54} fill={DS.apoio.pele[0]} /><path d="M-78 0 V-90 Q-78 -160 0 -160 Q78 -160 78 -90 V0 Z" fill={cor} />{cap ? <g><path d="M-62 -240 Q-62 -312 0 -312 Q62 -312 62 -240 Z" fill="#F4F4F2" /><path d="M-80 -240 H80 M0 -312 V-272" strokeWidth={16} /></g> : null}</g>;
/** Chave deitada (~230 × 90). */
const Chv: React.FC<{ x: number; y: number; s?: number; r?: number; cor?: string }> = ({ x, y, s = 1, r = 0, cor = A.hex }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><circle cx={-70} r={46} fill={cor} /><circle cx={-78} r={15} fill={INK} strokeWidth={0} /><path d="M-26 -14 H112 V44 H84 V14 H62 V36 H36 V14 H-26 Z" fill={cor} /></g>;
/** Casinha de frente (~250 × 260, base em 0). */
const Lar: React.FC<{ x: number; y: number; s?: number; cor?: string; luz?: number }> = ({ x, y, s = 1, cor = "#C9CDD4", luz: l = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-105} y={-150} width={210} height={150} fill={cor} /><path d="M-136 -146 L0 -256 L136 -146 Z" fill="#8E9096" /><rect x={-26} y={-88} width={52} height={88} fill={INK} strokeWidth={0} />{[-70, 70].map((k) => <rect key={k} x={k - 22} y={-112} width={44} height={46} fill={l > 0.5 ? A.hex : "#59606E"} strokeWidth={9} />)}</g>;
/** Engenheiro diante da porta fechada: `b` 0–1 toca a campainha; `x` 0–1 ninguém abre. */
export const Pta: React.FC<{ b: number; x: number }> = ({ b, x }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-20} y={-205} width={300} height={385} fill="#59606E" /><rect x={18} y={-170} width={224} height={350} rx={8} fill="#C9CDD4" /><rect x={50} y={-138} width={160} height={116} rx={8} fill="#8E9096" strokeWidth={9} /><rect x={50} y={14} width={160} height={130} rx={8} fill="#8E9096" strokeWidth={9} /><circle cx={210} cy={0} r={15} fill={INK} strokeWidth={0} /><circle cx={-66} cy={-30} r={24} fill={b > 0.3 ? A.hex : "#F4F4F2"} strokeWidth={9} />{b > 0.3 ? <path d="M-108 -56 Q-124 -30 -108 -4 M-134 -74 Q-160 -30 -134 14" fill="none" stroke={A.hex} strokeWidth={12} /> : null}<Pes x={-240} y={180} s={1.0} cor="#6E7480" cap /><path d="M-340 180 H330" stroke="#8E9096" strokeWidth={14} />{x > 0.03 ? <g transform={`translate(130 0) scale(${x})`}><circle r={74} fill={DS.cor.alerta.hex} /><path d="M-32 -32 L32 32 M32 -32 L-32 32" strokeWidth={24} /></g> : null}</g>;
/** Calendário com o dia da vistoria: `m` 0–1 marca, `e` 0–1 esqueceu. */
export const Cld: React.FC<{ m: number; e: number }> = ({ m, e }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-335} y={-195} width={400} height={385} rx={26} fill="#F4F4F2" /><rect x={-335} y={-195} width={400} height={96} rx={24} fill={A.hex} /><Tx x={-135} y={-128} s={62} cor={INK}>vistoria</Tx>{[0, 1, 2].map((r) => [0, 1, 2, 3].map((k) => { const d = r === 1 && k === 2; return <rect key={`${r}${k}`} x={-304 + k * 88} y={-74 + r * 84} width={72} height={66} rx={12} fill={d && m > 0.4 ? A.hex : "#C9CDD4"} strokeWidth={8} />; }))}{m > 0.4 ? <circle cx={-92} cy={43} r={62 * m} fill="none" stroke={INK} strokeWidth={11} /> : null}<Pes x={218} y={190} s={1.0} cor="#8E9096" />{e > 0.03 ? <g transform={`translate(218 -138) scale(${e})`}><Tx y={0} s={150} cor={DS.cor.alerta.hex}>?</Tx></g> : null}</g>;
/** A chave foi embora na mala do vizinho: `p` 0–1 a mala anda. */
export const Viz: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={-205} y={150} s={1.0} /><Tx x={-205} y={-138} s={56} cor="#F4F4F2">vizinho</Tx><path d="M-340 156 H340" stroke="#8E9096" strokeWidth={14} /><g transform={`translate(${70 + 130 * p} 0)`}><path d="M-46 -70 V-128 H46 V-70" fill="none" strokeWidth={28} /><path d="M-46 -70 V-128 H46 V-70" fill="none" stroke="#C9CDD4" strokeWidth={10} /><rect x={-130} y={-70} width={260} height={196} rx={26} fill="#6E7480" /><Chv x={-8} y={28} s={0.92} cor={DS.cor.alerta.hex} /><circle cx={-82} cy={140} r={18} fill={INK} strokeWidth={0} /><circle cx={82} cy={140} r={18} fill={INK} strokeWidth={0} /></g></g>;
/** Três portas: duas abertas e uma trancada (`p` 0–1 cadeado). */
export const Trc: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[-1, 0, 1].map((k) => { const f = k === 1; return <g key={k} transform={`translate(${k * 222} 0)`}><rect x={-94} y={-190} width={188} height={360} rx={8} fill={f ? "#C9CDD4" : A.hex} />{f ? <g><circle cx={62} cy={0} r={12} fill={INK} strokeWidth={0} /><g transform={`translate(0 10) scale(${0.6 + 0.4 * p})`} opacity={0.3 + 0.7 * p}><path d="M-40 -14 V-56 Q-40 -100 0 -100 Q40 -100 40 -56 V-14" fill="none" strokeWidth={26} /><rect x={-66} y={-20} width={132} height={104} rx={18} fill={DS.cor.alerta.hex} /><path d="M0 18 V46" strokeWidth={18} /></g></g> : <path d="M-94 -190 L-20 -150 V204 L-94 170 Z" fill="#C9CDD4" />}</g>; })}<path d="M-340 170 H340" stroke="#8E9096" strokeWidth={14} /></g>;
/** Planta e o cômodo que não estava nela (`p` 0–1). */
export const Pln: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-335} y={-195} width={390} height={380} fill="#F4F4F2" /><path d="M-335 -20 H-190 M-120 -20 H55 M-110 -195 V-90 M-110 -20 V60 M-110 130 V185" fill="none" strokeWidth={16} /><Tx x={-228} y={-88} s={46} cor={INK}>quarto</Tx><Tx x={-28} y={-88} s={46} cor={INK}>sala</Tx><Tx x={-226} y={104} s={46} cor={INK}>banho</Tx><Tx x={-28} y={102} s={36} cor={INK}>cozinha</Tx><g transform={`translate(${200 + 60 * (1 - p)} 40)`} opacity={0.2 + 0.8 * p}><rect x={-120} y={-130} width={240} height={270} fill={DS.cor.alerta.hex} strokeDasharray="30 20" /><Tx y={56} s={150} cor={INK}>?</Tx></g></g>;
/** Banco olhando para a casa: `p` 0–1 passa a conhecer. */
export const Bnc: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-205 0)"><path d="M-130 -80 L0 -176 L130 -80 Z" fill="#C9CDD4" /><rect x={-130} y={-80} width={260} height={34} fill="#C9CDD4" />{[-90, -30, 30, 90].map((k) => <rect key={k} x={k - 15} y={-46} width={30} height={150} fill="#F4F4F2" strokeWidth={9} />)}<rect x={-140} y={104} width={280} height={46} fill="#C9CDD4" /></g><path d="M-36 20 H44 m-26 -26 l26 26 l-26 26" fill="none" stroke={p > 0.5 ? A.hex : "#8E9096"} strokeWidth={22} /><Lar x={208} y={150} s={1.05} cor={p > 0.5 ? "#F4F4F2" : "#59606E"} luz={p} />{p > 0.5 ? <g transform="translate(300 -130)"><circle r={42} fill={A.hex} /><path d="M-18 2 L-4 17 L21 -15" fill="none" strokeWidth={13} /></g> : <Tx x={208} y={-140} s={110} cor={DS.cor.alerta.hex}>?</Tx>}</g>;
/** Casa em corte: quatro cômodos que acendem (`n` 0–4). */
export const Int: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-310 -78 L0 -215 L310 -78 Z" fill="#8E9096" /><rect x={-265} y={-78} width={530} height={262} fill="#59606E" />{[0, 1, 2, 3].map((i) => <rect key={i} x={-250 + (i % 2) * 256} y={-64 + Math.floor(i / 2) * 124} width={244} height={112} fill={n > i ? A.hex : "#59606E"} strokeWidth={9} />)}<path d="M-210 34 V-6 H-90 V34 M70 34 V6 H170 V34 M-160 158 V112 H-70 M86 158 V104 H176 V158" fill="none" strokeWidth={13} /></g>;
/** Véspera e dia: você antes, banco depois (`n` 0–2). */
export const Vsp: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["véspera", "você", A.hex], ["no dia", "o banco", "#C9CDD4"]] as [string, string, string][]).map(([a, b, k], i) => { const on = n > i; return <g key={a} transform={`translate(${-178 + i * 356} 0)`} opacity={on ? 1 : 0.35}><rect x={-162} y={-190} width={324} height={375} rx={26} fill="#F4F4F2" /><rect x={-162} y={-190} width={324} height={100} rx={24} fill={on ? k : "#8E9096"} /><Tx y={-120} s={58} cor={INK}>{a}</Tx>{i ? <g transform="translate(0 -24) scale(0.62)"><path d="M-130 -4 L0 -84 L130 -4 Z" fill="#8E9096" /><path d="M-86 16 V104 M0 16 V104 M86 16 V104" strokeWidth={34} /><path d="M-130 116 H130" strokeWidth={26} /></g> : <Chv x={-6} y={8} s={1.0} cor={A.hex} r={-14} />}<Tx y={150} s={66} cor={INK}>{b}</Tx></g>; })}</g>;
/** Porta, luz e água testadas (`n` 0–3). */
export const Tst: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["portas", "luz", "água"].map((a, i) => { const on = n > i; return <g key={a} transform={`translate(${-228 + i * 228} 0)`} opacity={on ? 1 : 0.4}><rect x={-104} y={-185} width={208} height={365} rx={24} fill="#F4F4F2" />{i === 0 ? <g><rect x={-58} y={-150} width={116} height={190} fill={on ? A.hex : "#8E9096"} strokeWidth={10} /><path d="M-58 -150 L-6 -124 V66 L-58 40 Z" fill="#C9CDD4" strokeWidth={10} /></g> : i === 1 ? <g><path d="M-24 6 V-20 Q-58 -46 -58 -86 A58 58 0 1 1 58 -86 Q58 -46 24 -20 V6 Z" fill={on ? A.hex : "#8E9096"} /><path d="M-20 32 H20" strokeWidth={18} /></g> : <g><path d="M-74 -110 H16 Q52 -110 52 -72 V-44 H14 V-62 Q14 -72 4 -72 H-74 Z" fill="#C9CDD4" strokeWidth={10} /><path d="M-24 -110 V-142 M-54 -146 H6" strokeWidth={16} />{on ? <path d="M34 -28 Q66 14 66 28 A32 32 0 1 1 2 28 Q2 14 34 -28 Z" fill={A.hex} strokeWidth={10} /> : null}</g>}<Tx y={130} s={58} cor={INK}>{a}</Tx></g>; })}</g>;
/** Casa e matrícula lado a lado; `x` 0–1 mostra a parte a mais. */
export const Cmf: React.FC<{ x: number }> = ({ x }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={-180} y={150} s={1.12} luz={1} cor="#F4F4F2" />{x > 0.03 ? <g transform={`translate(-22 150) scale(${x})`}><rect x={-34} y={-108} width={104} height={108} fill={DS.cor.alerta.hex} /><Tx x={18} y={-28} s={84} cor={INK}>?</Tx></g> : null}<path d="M-340 156 H70" stroke="#8E9096" strokeWidth={14} /><g transform="translate(212 0)"><rect x={-128} y={-190} width={256} height={376} rx={22} fill="#F4F4F2" /><Tx y={-122} s={50} cor={INK}>matrícula</Tx><path d="M-92 -84 H92 M-92 -44 H60 M-92 -4 H84" stroke="#C9CDD4" strokeWidth={16} /><path d="M-60 146 V74 L0 30 L60 74 V146 Z" fill={A.hex} strokeWidth={10} /></g></g>;
/** Pasta com os papéis (`n` 0–2). */
export const Pps: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-320 -60 V178 H320 V-90 H20 L-20 -130 H-320 Z" fill="#8E9096" />{["matrícula", "IPTU"].map((a, i) => { const on = n > i; return <g key={a} transform={`translate(${-152 + i * 304} ${on ? -10 : -70})`} opacity={on ? 1 : 0.25}><rect x={-132} y={-180} width={264} height={270} rx={18} fill="#F4F4F2" /><Tx y={-112} s={52} cor={INK}>{a}</Tx><path d="M-94 -72 H94 M-94 -32 H60" stroke="#C9CDD4" strokeWidth={16} /></g>; })}<path d="M-340 20 H340 L310 184 H-310 Z" fill={n > 1 ? A.hex : "#C9CDD4"} /><Tx y={126} s={66} cor={INK}>tudo separado</Tx></g>;
/** Porta aberta, corretor com a chave e engenheiro entrando (`p` 0–1). */
export const Abr: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-110} y={-200} width={220} height={376} fill={p > 0.4 ? A.hex : "#59606E"} /><path d={`M-110 -200 L${110 - 170 * p} ${-200 + 40 * p} V${176 + 30 * p} L-110 176 Z`} fill="#C9CDD4" /><path d="M-340 176 H340" stroke="#8E9096" strokeWidth={14} /><Pes x={238} y={176} s={0.98} cor="#6E7480" cap /><Chv x={-222} y={0} s={1.05} r={-10} cor="#F4F4F2" /></g>;
/** Quem pagou a visita: comprador e recibo (`p` 0–1). */
export const Pag: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={-205} y={176} s={1.12} cor="#8E9096" /><g transform={`translate(${160 + 80 * (1 - p)} 0)`} opacity={0.25 + 0.75 * p}><path d="M-160 -190 H160 V160 L120 188 L80 160 L40 188 L0 160 L-40 188 L-80 160 L-120 188 L-160 160 Z" fill="#F4F4F2" /><Tx y={-106} s={62} cor={INK}>vistoria</Tx><path d="M-116 -60 H116 M-116 -14 H70" stroke="#C9CDD4" strokeWidth={16} /><rect x={-122} y={34} width={244} height={92} rx={20} fill={A.hex} strokeWidth={10} /><Tx y={100} s={60} cor={INK}>paga</Tx></g></g>;
/** Relógio que volta a rodar (`p` voltas). */
export const Rlg: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={-215} y={176} s={1.05} cor="#8E9096" /><g transform="translate(145 -4)"><circle r={176} fill="#F4F4F2" />{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((k) => <path key={k} transform={`rotate(${k * 30})`} d="M0 -150 V-126" strokeWidth={12} />)}<path transform={`rotate(${360 * p})`} d="M0 12 V-112" stroke={DS.cor.alerta.hex} strokeWidth={20} /><path transform={`rotate(${50 + 30 * p})`} d="M0 12 V-72" strokeWidth={22} /><circle r={15} fill={INK} strokeWidth={0} /></g></g>;
/** A casa faz a prova: folha com três itens (`n` 0–3) e o caderno de quem estuda. */
export const Prv: React.FC<{ n: number; e: number }> = ({ n, e }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={-190} y={178} s={1.2} cor="#F4F4F2" luz={1} /><g transform="translate(172 0)"><rect x={-155} y={-200} width={310} height={388} rx={22} fill="#F4F4F2" /><Tx y={-124} s={66} cor={INK}>prova</Tx>{[0, 1, 2].map((i) => <g key={i} transform={`translate(0 ${-68 + i * 70})`}><circle cx={-98} r={27} fill={n > i ? A.hex : "#C9CDD4"} strokeWidth={9} />{n > i ? <path d="M-111 1 l10 11 l18 -23" fill="none" strokeWidth={9} /> : null}<path d="M-46 0 H110" stroke="#C9CDD4" strokeWidth={18} /></g>)}</g>{e > 0.03 ? <g transform={`translate(172 160) scale(${e})`}><rect x={-155} y={-50} width={310} height={92} rx={22} fill={A.hex} /><Tx y={18} s={56} cor={INK}>aprovada</Tx></g> : null}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_parou - 0.75;
  const t3 = c.t_marcado - 1.75;
  const t4 = c.t_vizinho - 1.6;
  const t5 = c.p_trancado - 1.8;
  const t6 = c.p_trancado + 0.45;
  const t7 = c.v_maldade - 1.2;
  const t8 = c.v_inteira - 1.35;
  const t9 = c.a_vespera - 0.7;
  const t10 = c.a_portas - 1.0;
  const t11 = c.a_matricula - 1.6;
  const t12 = c.a_avise - 0.25;
  const t13 = c.a_papeis - 0.75;
  const t14 = c.a_junto - 0.65;
  const t15 = c.a_comprador - 2.4;
  const t16 = c.a_espera - 0.95;
  const t17 = c.d_prova - 0.95;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 porta fechada", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_campainha, c.h_abriu], punch: [{ at: c.h_campainha, s: 1.0 }, { at: c.h_abriu, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pta b={t > c.h_campainha - 0.6 ? 1 : 0} x={prog(t, c.h_abriu - 0.2, 0.22, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="NINGUÉM EM CASA" cor="red" size={66} />,
    },
    {
      id: "2 parou", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.h_parou], punch: [{ at: c.h_parou, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t2} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={108}>E a venda</Tx><Tx y={80} s={108}>parou.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="E AGORA?" cor="red" size={82} />,
      flash: c.h_parou,
    },
    {
      id: "3 esqueceu", a: t3, b: t4, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_marcado, c.t_esqueceu], punch: [{ at: c.t_marcado, s: 1.0 }, { at: c.t_esqueceu, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cld m={prog(t, c.t_marcado - 0.3, 0.3, ease.out)} e={prog(t, c.t_esqueceu - 0.2, 0.22, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="O DONO ESQUECEU" cor="red" size={66} />,
    },
    {
      id: "4 a chave viajou", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_vizinho], punch: [{ at: c.t_vizinho, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Viz p={prog(t, c.t_vizinho - 0.3, 1.2, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="A CHAVE VIAJOU" cor="red" size={70} />,
    },
    {
      id: "5 trancado", a: t5, b: t6, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_trancado], punch: [{ at: c.p_trancado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Trc p={prog(t, c.p_trancado - 0.3, 0.25, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="SEGUNDA VEZ" size={78} />,
    },
    {
      id: "6 a mais", a: t6, b: t7, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_planta], punch: [{ at: c.p_planta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pln p={prog(t, c.p_planta - 1.5, 0.35, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="FORA DA PLANTA" cor="red" size={70} />,
    },
    {
      id: "7 o banco", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_conhece], punch: [{ at: c.v_conhece, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Bnc p={prog(t, c.v_conhece - 0.35, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t7, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="O BANCO QUER VER" size={66} />,
    },
    {
      id: "8 inteira", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.v_inteira], punch: [{ at: c.v_inteira, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Int n={[0, 1, 2, 3].filter((i) => t > c.v_inteira - 0.75 + i * 0.22).length} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="A CASA INTEIRA" cor="green" size={72} />,
    },
    {
      id: "9 vespera", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_vespera], punch: [{ at: c.a_vespera, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Vsp n={(t > t9 + 0.1 ? 1 : 0) + (t > c.a_vespera + 0.75 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="VÁ VOCÊ PRIMEIRO" cor="green" size={64} />,
    },
    {
      id: "10 teste", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_portas, c.a_luz], punch: [{ at: c.a_portas, s: 1.0 }, { at: c.a_luz, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tst n={(t > c.a_portas - 0.4 ? 1 : 0) + (t > c.a_luz - 0.2 ? 1 : 0) + (t > c.a_luz + 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="TESTE TUDO" cor="green" size={80} />,
    },
    {
      id: "11 matricula", a: t11, b: t12, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_matricula], punch: [{ at: c.a_matricula, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cmf x={prog(t, c.a_avise - 1.35, 0.25, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="CASA E MATRÍCULA" size={64} />,
    },
    {
      id: "12 avise", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_avise], punch: [{ at: c.a_avise, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={94}>Avise antes,</Tx><Tx y={80} s={94}>e não no dia.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="TEM PARTE A MAIS?" size={62} />,
    },
    {
      id: "13 papeis", a: t13, b: t14, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_papeis], punch: [{ at: c.a_papeis, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pps n={(t > c.a_papeis + 0.2 ? 1 : 0) + (t > c.a_papeis + 1.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="OS PAPÉIS" cor="green" size={80} />,
    },
    {
      id: "14 junto", a: t14, b: t15, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_junto], punch: [{ at: c.a_junto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Abr p={prog(t, c.a_junto - 0.1, 0.6, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="VÁ JUNTO" cor="green" size={82} />,
    },
    {
      id: "15 quem pagou", a: t15, b: t16, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_comprador], punch: [{ at: c.a_comprador, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pag p={prog(t, c.a_comprador - 1.7, 0.4, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="QUEM PAGOU?" size={78} />,
    },
    {
      id: "16 espera", a: t16, b: t17, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_espera], punch: [{ at: c.a_espera, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rlg p={prog(t, t16, 2.0, ease.linear) * 1.6} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="ESPERAR DE NOVO" cor="red" size={66} />,
    },
    {
      id: "17 a prova", a: t17, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_prova, c.d_estuda], punch: [{ at: c.d_prova, s: 1.0 }, { at: c.d_estuda, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t17} x={540} y={664}><Prv n={[0, 1, 2].filter((i) => t > c.d_prova + i * 0.2).length} e={prog(t, c.d_estuda - 0.2, 0.25, ease.out)} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t17 + 0.02} texto="A CASA FAZ A PROVA" cor="green" size={62} />,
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
