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
 * ATIVO-D0318-10 — "O cartório devolveu a venda" (grade 18/03/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Folha devolvida no balcão → pânico → pagou e tem a chave → matrícula no nome antigo → três linhas → não é negar → lugar na fila → prazo perdido → foto da folha → nome e dia → quem resolve cada linha → pergunta ao cartório → pasta completa → porta fechada vira lista.
 * Cena de exemplo, documentos ilustrativos. Fontes na Parte A do roteiro.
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
/** Pessoa chapada (~160 × 280, base em 0). */
const Pes: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle cy={-226} r={54} fill={DS.apoio.pele[0]} /><path d="M-78 0 V-90 Q-78 -160 0 -160 Q78 -160 78 -90 V0 Z" fill={cor} /></g>;
/** Chave deitada (~230 × 90). */
const Chv: React.FC<{ x: number; y: number; s?: number; r?: number; cor?: string }> = ({ x, y, s = 1, r = 0, cor = A.hex }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><circle cx={-70} r={46} fill={cor} /><circle cx={-78} r={15} fill={INK} strokeWidth={0} /><path d="M-26 -14 H112 V44 H84 V14 H62 V36 H36 V14 H-26 Z" fill={cor} /></g>;
/** Casinha de frente (~250 × 260, base em 0). */
const Lar: React.FC<{ x: number; y: number; s?: number; cor?: string; luz?: number }> = ({ x, y, s = 1, cor = "#C9CDD4", luz: l = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-105} y={-150} width={210} height={150} fill={cor} /><path d="M-136 -146 L0 -256 L136 -146 Z" fill="#8E9096" /><rect x={-26} y={-88} width={52} height={88} fill={INK} strokeWidth={0} />{[-70, 70].map((k) => <rect key={k} x={k - 22} y={-112} width={44} height={46} fill={l > 0.5 ? A.hex : "#59606E"} strokeWidth={9} />)}</g>;
/** Folha com três linhas numeradas (260 × 300, centro em 0): `n` linhas acesas, `k` cor. */
const F3: React.FC<{ x: number; y: number; s?: number; r?: number; n: number; k?: string }> = ({ x, y, s = 1, r = 0, n, k = DS.cor.alerta.hex }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-130} y={-150} width={260} height={300} rx={18} fill="#F4F4F2" />{[0, 1, 2].map((i) => <g key={i} transform={`translate(0 ${-88 + i * 88})`}><circle cx={-82} r={28} fill={n > i ? k : "#C9CDD4"} strokeWidth={9} /><path d="M-32 0 H94" stroke={n > i ? INK : "#C9CDD4"} strokeWidth={17} /></g>)}</g>;
/** Balcão do cartório devolvendo a folha: `p` 0–1 a folha sai; `n` linhas. */
export const Blc: React.FC<{ p: number; n: number }> = ({ p, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-335} y={-195} width={330} height={92} rx={18} fill="#C9CDD4" /><Tx x={-170} y={-130} s={62} cor={INK}>cartório</Tx><Pes x={-170} y={96} s={0.72} cor="#6E7480" /><path d="M-340 70 H40 V184 H-340 Z" fill="#8E9096" /><path d="M-360 70 H60" strokeWidth={24} /><F3 x={40 + 170 * p} y={-10} s={0.72 + 0.44 * p} r={6 * p} n={n} /></g>;
/** Compradora pagou e tem a chave (`n` 0–2). */
export const Tem: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["pagou", 0], ["tem a chave", 1]] as [string, number][]).map(([a, i]) => { const on = n > i; return <g key={a} transform={`translate(${-178 + i * 356} 0)`} opacity={on ? 1 : 0.35}><rect x={-165} y={-190} width={330} height={375} rx={26} fill="#F4F4F2" />{i ? <Chv x={-10} y={-50} s={1.18} r={-14} /> : <g transform="translate(0 -50)"><rect x={-112} y={-76} width={224} height={142} rx={14} fill={A.hex} /><circle r={40} fill="#F4F4F2" strokeWidth={10} /><Tx y={22} s={58} cor={INK}>$</Tx></g>}<Tx y={140} s={i ? 50 : 66} cor={INK}>{a}</Tx></g>; })}</g>;
/** Matrícula ainda no nome antigo: `p` 0–1. */
export const Mtr: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={-200} y={178} s={1.22} cor="#F4F4F2" /><g transform="translate(166 0)"><rect x={-168} y={-200} width={336} height={388} rx={22} fill="#F4F4F2" /><Tx y={-124} s={62} cor={INK}>registro</Tx><path d="M-126 -80 H126 M-126 -36 H90" stroke="#C9CDD4" strokeWidth={17} /><rect x={-138} y={10} width={276} height={130} rx={18} fill={p > 0.5 ? DS.cor.alerta.hex : "#C9CDD4"} strokeWidth={10} /><Tx y={64} s={44} cor={INK}>dono:</Tx><Tx y={116} s={48} cor={INK}>o antigo</Tx></g></g>;
/** As três linhas da folha (`n` 0–3). */
export const Tls: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-340} y={-200} width={680} height={392} rx={26} fill="#F4F4F2" />{["certidão velha", "falta o imposto", "CPF trocado"].map((a, i) => { const on = n > i; return <g key={a} transform={`translate(0 ${-132 + i * 128})`} opacity={on ? 1 : 0.4}><circle cx={-268} r={44} fill={on ? DS.cor.alerta.hex : "#C9CDD4"} strokeWidth={11} /><Tx x={-268} y={20} s={56} cor={INK}>{String(i + 1)}</Tx><Tx x={62} y={20} s={62} cor={INK}>{a}</Tx></g>; })}</g>;
/** Não × lista (`n` 0–2). */
export const Nel: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-178 0)" opacity={n > 1 ? 0.5 : 1}><rect x={-162} y={-190} width={324} height={375} rx={26} fill="#59606E" /><g transform="rotate(-10)"><rect x={-118} y={-66} width={236} height={128} rx={18} fill="none" stroke={DS.cor.alerta.hex} strokeWidth={15} /><Tx y={30} s={84} cor={DS.cor.alerta.hex}>NÃO</Tx></g>{n > 0 ? <path d="M-140 160 L140 -160" stroke="#F4F4F2" strokeWidth={26} /> : null}</g><g transform="translate(178 0)" opacity={n > 1 ? 1 : 0.4}><rect x={-162} y={-190} width={324} height={375} rx={26} fill={n > 1 ? A.hex : "#C9CDD4"} /><F3 x={0} y={-34} s={0.84} n={n > 1 ? 3 : 0} k={A.hex} /><Tx y={156} s={56} cor={INK}>o que falta</Tx></g></g>;
/** Fila com um lugar guardado: `p` 0–1 acende o lugar; `x` 0–1 perde. */
export const Fil: React.FC<{ p: number; x: number }> = ({ p, x }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2, 3].map((i) => { const v = i === 1; return <g key={i} transform={`translate(${-252 + i * 168} 0)`}>{v ? <g><rect x={-70} y={-96 + 120 * x * 0} width={140} height={260} rx={18} fill={x > 0.5 ? DS.cor.alerta.hex : p > 0.5 ? A.hex : "#C9CDD4"} opacity={x > 0.5 ? 0.9 : 1} strokeDasharray={x > 0.5 ? "26 18" : undefined} />{x > 0.5 ? <path d="M-34 0 L34 70 M34 0 L-34 70" strokeWidth={22} /> : <Tx y={60} s={92} cor={INK}>2</Tx>}</g> : <Pes x={0} y={166} s={0.9} cor={i ? "#8E9096" : "#C9CDD4"} />}</g>; })}<path d="M-340 170 H340" stroke="#8E9096" strokeWidth={14} />{p > 0.03 ? <g transform={`translate(-84 -152) scale(${p})`}><rect x={-140} y={-44} width={280} height={84} rx={20} fill="#F4F4F2" /><Tx y={18} s={48} cor={INK}>{x > 0.5 ? "perdeu" : "seu lugar"}</Tx></g> : null}</g>;
/** Celular fotografando a folha inteira (`p` 0–1). */
export const Fot: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-120} y={-205} width={240} height={400} rx={34} fill={INK} stroke="#F4F4F2" strokeWidth={14} /><F3 x={0} y={-24} s={0.72} n={3} /><circle cy={148} r={24} fill={p > 0.5 ? A.hex : "#F4F4F2"} strokeWidth={8} />{([[-1, -1], [1, -1], [1, 1], [-1, 1]] as [number, number][]).map(([a, b], i) => <path key={i} transform={`translate(${a * (250 - 40 * p)} ${b * (160 - 10 * p)}) scale(${-a} ${-b})`} d="M0 64 V0 H64" fill="none" stroke={A.hex} strokeWidth={18} />)}</g>;
/** Linha com nome e dia (`n` 0–2). */
export const Nmd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-340} y={-200} width={680} height={390} rx={26} fill="#F4F4F2" />{["linha", "nome", "dia"].map((a, i) => <Tx key={a} x={-226 + i * 226} y={-128} s={52} cor="#59606E">{a}</Tx>)}<path d="M-300 -96 H300" stroke="#C9CDD4" strokeWidth={10} />{[0, 1, 2].map((r) => <g key={r} transform={`translate(0 ${-36 + r * 84})`}><path d="M-300 0 H-160" stroke="#8E9096" strokeWidth={18} /><rect x={-84} y={-29} width={168} height={58} rx={14} fill={n > 0 ? A.hex : "#C9CDD4"} strokeWidth={9} /><rect x={150} y={-29} width={152} height={58} rx={14} fill={n > 1 ? A.hex : "#C9CDD4"} strokeWidth={9} /></g>)}</g>;
/** Quem resolve cada linha (`n` 0–3). */
export const Qfz: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["certidão", "o casal"], ["imposto", "prefeitura"], ["CPF", "a escritura"]] as [string, string][]).map(([a, b], i) => { const on = n > i; return <g key={a} transform={`translate(0 ${-132 + i * 128})`} opacity={on ? 1 : 0.4}><rect x={-340} y={-54} width={288} height={108} rx={20} fill="#F4F4F2" /><Tx x={-196} y={18} s={54} cor={INK}>{a}</Tx><path d="M-36 0 H22 m-22 -22 l22 22 l-22 22" fill="none" stroke={on ? A.hex : "#8E9096"} strokeWidth={18} /><rect x={42} y={-54} width={298} height={108} rx={20} fill={on ? A.hex : "#C9CDD4"} /><Tx x={191} y={18} s={48} cor={INK}>{b}</Tx></g>; })}</g>;
/** Pasta completa voltando de uma vez (`p` 0–1). */
export const Pst: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[-1, 0, 1].map((k) => <g key={k} transform={`translate(${k * (210 - 90 * p)} ${-120 + 60 * p}) rotate(${k * 6 * (1 - p)})`}><rect x={-82} y={-84} width={164} height={210} rx={14} fill="#F4F4F2" /><circle cy={-16} r={36} fill={A.hex} strokeWidth={9} /><path d="M-15 -15 l11 12 l20 -26" fill="none" strokeWidth={10} /></g>)}<path d="M-310 -6 H310 L282 186 H-282 Z" fill={p > 0.8 ? A.hex : "#C9CDD4"} /><Tx y={114} s={62} cor={INK}>tudo de uma vez</Tx></g>;
/** Porta fechada vira lista de compras (`n` 0–2). */
export const Lst: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-184 0)" opacity={n > 1 ? 0.5 : 1}><rect x={-126} y={-198} width={252} height={384} rx={10} fill="#8E9096" /><rect x={-88} y={-160} width={176} height={130} rx={8} fill="#59606E" strokeWidth={9} /><rect x={-88} y={6} width={176} height={140} rx={8} fill="#59606E" strokeWidth={9} /><circle cx={92} cy={-12} r={15} fill={INK} strokeWidth={0} />{n > 0 ? <path d="M-104 -166 L104 154 M104 -166 L-104 154" stroke={DS.cor.alerta.hex} strokeWidth={26} /> : null}</g><g transform="translate(176 0)" opacity={n > 1 ? 1 : 0.4}><rect x={-160} y={-198} width={320} height={384} rx={24} fill="#F4F4F2" /><Tx y={-120} s={62} cor={INK}>a lista</Tx>{[0, 1, 2].map((i) => <g key={i} transform={`translate(0 ${-52 + i * 82})`}><rect x={-126} y={-27} width={54} height={54} rx={10} fill={n > 1 ? A.hex : "#C9CDD4"} strokeWidth={9} />{n > 1 ? <path d="M-114 1 l11 12 l20 -26" fill="none" strokeWidth={9} /> : null}<path d="M-44 0 H118" stroke="#C9CDD4" strokeWidth={18} /></g>)}</g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_panico - 1.15;
  const t3 = c.t_pago - 0.85;
  const t4 = c.t_registro - 0.6;
  const t5 = c.p_casamento - 2.1;
  const t6 = c.v_negar - 0.95;
  const t7 = c.a_lugar - 3.6;
  const t8 = c.a_fila + 0.65;
  const t9 = c.a_fotografe - 0.55;
  const t10 = c.a_nome - 1.85;
  const t11 = c.a_prefeitura - 2.75;
  const t12 = c.a_ligue - 0.95;
  const t13 = c.a_volte - 0.5;
  const t14 = c.d_fechada - 1.7;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 balcao", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_cartorio, c.h_linhas], punch: [{ at: c.h_cartorio, s: 1.0 }, { at: c.h_linhas, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Blc p={prog(t, 0.15, 0.6, ease.out)} n={[0, 1, 2].filter((i) => t > c.h_linhas - 0.3 + i * 0.18).length} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="VOLTOU DO CARTÓRIO" cor="red" size={60} />,
    },
    {
      id: "2 panico", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.h_panico], punch: [{ at: c.h_panico, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t2} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={98}>Perdi o</Tx><Tx y={80} s={98}>apartamento?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="PÂNICO" cor="red" size={88} />,
      flash: c.h_panico,
    },
    {
      id: "3 tem", a: t3, b: t4, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_pago, c.t_chave], punch: [{ at: c.t_pago, s: 1.0 }, { at: c.t_chave, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tem n={(t > c.t_pago - 0.35 ? 1 : 0) + (t > c.t_chave - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="ELA JÁ FEZ TUDO" size={68} />,
    },
    {
      id: "4 registro", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_registro], punch: [{ at: c.t_registro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mtr p={prog(t, c.t_registro + 0.3, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={4} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="AINDA NÃO É DELA" cor="red" size={66} />,
    },
    {
      id: "5 linhas", a: t5, b: t6, clima: "dados", vin: 0.8, push: 0.015, hits: [c.p_casamento, c.p_imposto, c.p_trocado], punch: [{ at: c.p_casamento, s: 1.0 }, { at: c.p_imposto, s: 1.0 }, { at: c.p_trocado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tls n={(t > c.p_casamento - 0.5 ? 1 : 0) + (t > c.p_imposto - 0.7 ? 1 : 0) + (t > c.p_trocado - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="AS TRÊS LINHAS" size={72} />,
    },
    {
      id: "6 nao e nao", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_negar, c.v_escrito], punch: [{ at: c.v_negar, s: 1.0 }, { at: c.v_escrito, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Nel n={(t > c.v_negar - 0.3 ? 1 : 0) + (t > c.v_escrito - 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t6, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="NÃO É UM NÃO" cor="green" size={78} />,
    },
    {
      id: "7 fila", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_lugar, c.a_fila], punch: [{ at: c.a_lugar, s: 1.0 }, { at: c.a_fila, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fil p={prog(t, c.a_lugar - 0.4, 0.3, ease.out)} x={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="O TEMPO CORRE" size={76} />,
    },
    {
      id: "8 perdeu", a: t8, b: t9, clima: "tensao", vin: 0.8, push: 0.015, hits: [t8 + 0.9], punch: [{ at: t8 + 0.9, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fil p={1} x={prog(t, t8 + 0.75, 0.2)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="PERDEU O PRAZO?" cor="red" size={68} />,
    },
    {
      id: "9 foto", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_fotografe], punch: [{ at: c.a_fotografe, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fot p={prog(t, c.a_fotografe - 0.2, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="A FOLHA INTEIRA" cor="green" size={70} />,
    },
    {
      id: "10 nome e dia", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_nome], punch: [{ at: c.a_nome, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Nmd n={(t > c.a_nome - 0.3 ? 1 : 0) + (t > c.a_nome + 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="UM NOME E UM DIA" cor="green" size={66} />,
    },
    {
      id: "11 quem", a: t11, b: t12, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_prefeitura], punch: [{ at: c.a_prefeitura, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Qfz n={(t > t11 + 0.1 ? 1 : 0) + (t > c.a_prefeitura - 0.8 ? 1 : 0) + (t > c.a_prefeitura + 0.75 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="QUEM RESOLVE?" size={72} />,
    },
    {
      id: "12 ligue", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_ligue], punch: [{ at: c.a_ligue, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={86}>Se eu trouxer</Tx><Tx y={80} s={86}>isto, resolve?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="PERGUNTE" size={86} />,
    },
    {
      id: "13 volte", a: t13, b: t14, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_volte], punch: [{ at: c.a_volte, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pst p={prog(t, c.a_volte + 0.1, 0.6, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="VOLTE COMPLETO" cor="green" size={70} />,
    },
    {
      id: "14 lista", a: t14, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_fechada, c.d_compras], punch: [{ at: c.d_fechada, s: 1.0 }, { at: c.d_compras, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t14} x={540} y={664}><Lst n={(t > c.d_fechada - 0.35 ? 1 : 0) + (t > c.d_compras - 0.45 ? 1 : 0)} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="É UMA LISTA" cor="green" size={80} />,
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
