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
 * ATIVO-D0421-21 — "Feche a porta e fale mal do imóvel" (grade 21/04/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Porta fechada e a crítica → um no quarto, outro na sala → ele repete → a planta não mostra → trabalho, bebê, sogra → três lugares → bater na porta → oca × cheia → fresta → trocar, vedar, obra → explicar → contar olhando → casa que guarda segredo.
 * Cena inventada. Fontes na Parte A do roteiro.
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
/** Porta com número (base em 0, 170 × 300). */
const Pta: React.FC<{ x: number; y: number; s?: number; k: string; a?: string; kp?: string }> = ({ x, y, s = 1, k, a, kp = "#F4F4F2" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-98} y={-318} width={196} height={318} fill="#59606E" /><rect x={-80} y={-300} width={160} height={300} fill={k} /><circle cx={54} cy={-140} r={13} fill="#C9CDD4" strokeWidth={8} />{a ? <g><rect x={-60} y={-270} width={120} height={70} rx={10} fill={kp} strokeWidth={9} /><Tx y={-218} s={48} cor={INK}>{a}</Tx></g> : null}</g>;
/** Ondas de som para a direita (base em 0): `n` quantas. */
const Ond: React.FC<{ x: number; y: number; s?: number; n: number; k: string }> = ({ x, y, s = 1, n, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={k} strokeWidth={17}>{[0, 1, 2].map((i) => n > i ? <path key={i} d={`M${i * 42} ${-30 - i * 20} Q${30 + i * 50} 0 ${i * 42} ${30 + i * 20}`} /> : null)}</g>;
/** Porta fechada e a crítica que sai de trás: `n` 0–1. */
export const Fch: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-286} y={-60} width={572} height={250} fill="#6E7480" strokeWidth={11} /><Pta x={-130} y={190} s={0.82} k="#A98A6A" />{n > 0 ? <g><path d="M-176 -196 H280 V-76 H-40 L-96 -24 L-92 -76 H-176 Z" fill={DS.cor.alerta.hex} /><Tx x={52} y={-116} s={58} cor="#F4F4F2">Que pia feia!</Tx></g> : null}</g>;
/** Corte: um no quarto, outro na sala: `n` ondas 0–3. */
export const Dds: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-286} y={-186} width={572} height={374} fill="#F4F4F2" /><path d="M-280 130 H280" stroke="#C9CDD4" strokeWidth={11} /><rect x={-16} y={-186} width={32} height={374} fill="#59606E" /><Pes x={-170} y={184} s={0.94} k="#2C3444" p={DS.apoio.pele[1]} /><Pes x={180} y={184} s={0.94} k="#6E7480" p={DS.apoio.pele[3]} /><Ond x={-92} y={-10} s={0.9} n={n} k={A.hex} /><Tx x={-150} y={-124} s={48} cor={INK}>quarto</Tx><Tx x={150} y={-124} s={48} cor={INK}>sala</Tx></g>;
/** A planta e a conversa atravessando: `q` 0–1. */
export const Plc: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-280} y={-180} width={560} height={360} fill="#F4F4F2" /><path d="M0 -180 V60 M0 140 V180 M0 0 H280" strokeWidth={22} /><Tx x={-140} y={130} s={54} cor="#8E9096">quarto</Tx><Tx x={150} y={130} s={54} cor="#8E9096">sala</Tx>{q > 0.05 ? <path d={`M-220 -90 H${-220 + 420 * q}`} stroke={DS.cor.alerta.hex} strokeWidth={22} strokeDasharray="34 24" /> : null}{q > 0.9 ? <path d="M176 -128 L214 -90 L176 -52" fill="none" stroke={DS.cor.alerta.hex} strokeWidth={22} /> : null}</g>;
/** Trabalhando com o som entrando: `n` 0–3. */
export const Trb: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={110} y={120} s={1.05} k="#6E86B0" p={DS.apoio.pele[2]} /><rect x={20} y={-10} width={200} height={130} rx={14} fill="#2C3444" /><rect x={-60} y={120} width={346} height={34} rx={10} fill="#A98A6A" /><path d="M-30 156 V190 M256 156 V190" strokeWidth={22} /><rect x={-284} y={-186} width={60} height={374} fill="#59606E" /><Ond x={-190} y={-30} s={1.1} n={n} k={DS.cor.alerta.hex} /></g>;
/** Berço com o som entrando: `n` 0–3. */
export const Brc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-284} y={-186} width={60} height={374} fill="#59606E" /><Ond x={-190} y={-60} s={1.1} n={n} k={DS.cor.alerta.hex} /><circle cx={120} cy={-4} r={50} fill={DS.apoio.pele[2]} /><path d="M98 -8 h12 M132 -8 h12 M108 20 q12 -14 24 0" fill="none" strokeWidth={9} /><path d="M-40 40 H270 V130 H-40 Z" fill="#F4F4F2" /><path d="M14 40 V130 M66 40 V130 M118 40 V130 M170 40 V130 M222 40 V130" strokeWidth={9} /><path d="M-52 150 Q115 226 282 150" fill="none" strokeWidth={24} /></g>;
/** Três lugares para testar: `n` 0–3. */
export const Lgs: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[["quarto", "sala"], ["quarto", "quarto"], ["banheiro", "corredor"]].map(([a, b], i) => <g key={i} transform={`translate(0 ${-130 + i * 130})`} opacity={n > i ? 1 : 0.3}><rect x={-286} y={-54} width={236} height={108} rx={16} fill="#F4F4F2" /><rect x={50} y={-54} width={236} height={108} rx={16} fill={n > i ? A.hex : "#F4F4F2"} /><Tx x={-168} y={17} s={47} cor={INK}>{a}</Tx><Tx x={168} y={17} s={47} cor={INK}>{b}</Tx><path d="M-34 0 H30 m-22 -20 l22 20 l-22 20" fill="none" stroke="#F4F4F2" strokeWidth={15} /></g>)}</g>;
/** O dedo batendo na porta: `t` passo, `n` 0–1. */
export const Toc: React.FC<{ t: number; n: number }> = ({ t, n }) => { const b = Math.max(0, Math.sin(t * 9)); return <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pta x={-110} y={192} s={1.16} k="#A98A6A" /><g transform={`translate(${60 - 26 * b} -10)`}><rect x={60} y={-34} width={190} height={84} rx={24} fill="#2C3444" /><rect x={-8} y={-46} width={100} height={106} rx={34} fill={DS.apoio.pele[1]} /><path d="M-4 -24 H-44" stroke={INK} strokeWidth={38} /><path d="M-4 -24 H-44" stroke={DS.apoio.pele[1]} strokeWidth={20} /></g>{n > 0 ? <g><rect x={20} y={-196} width={262} height={92} rx={18} fill="#F4F4F2" /><Tx x={151} y={-130} s={58} cor={INK}>toc toc</Tx></g> : null}</g>; };
/** Porta oca × porta cheia, em corte: `n` 0–1. */
export const Oca: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["oca", "cheia"].map((a, i) => <g key={a} transform={`translate(${-150 + i * 300} 0)`}><rect x={-96} y={-190} width={192} height={290} fill="#A98A6A" />{i ? <path d="M-60 -160 V70 M-20 -160 V70 M20 -160 V70 M60 -160 V70" strokeWidth={9} /> : <g><rect x={-66} y={-160} width={132} height={230} fill={n > 0 ? DS.cor.alerta.hex : "#F4F4F2"} /><path d="M-66 -44 H66" strokeWidth={9} /></g>}<Tx y={170} s={62} cor="#F4F4F2">{a}</Tx></g>)}</g>;
/** A fresta embaixo da porta: `n` 0–1. */
export const Frs: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-230} y={-196} width={460} height={290} fill="#A98A6A" /><circle cx={160} cy={-90} r={24} fill="#C9CDD4" /><rect x={-230} y={94} width={460} height={44} fill={n > 0 ? DS.cor.alerta.hex : "#F4F4F2"} /><path d="M-284 150 H284" stroke="#8E9096" strokeWidth={24} />{n > 0 ? <path d="M-160 176 V196 M0 176 V196 M160 176 V196" stroke={DS.cor.alerta.hex} strokeWidth={17} /> : null}</g>;
/** O que dá para resolver: `n` 0–3. */
export const Trq: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[["porta", "troca"], ["fresta", "veda"], ["parede", "obra"]].map(([a, b], i) => <g key={a} transform={`translate(0 ${-130 + i * 130})`} opacity={n > i ? 1 : 0.3}><rect x={-286} y={-54} width={572} height={108} rx={16} fill={n > i ? (i < 2 ? A.hex : DS.cor.alerta.hex) : "#F4F4F2"} /><Tx x={-140} y={19} s={56} cor={i > 1 && n > i ? "#F4F4F2" : INK}>{a}</Tx><Tx x={130} y={19} s={56} cor={i > 1 && n > i ? "#F4F4F2" : INK}>{b}</Tx></g>)}</g>;
/** A casa que guarda segredo: `n` 0–1. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M0 -196 L-270 -30 H-214 V190 H214 V-30 H270 Z" fill={n > 0 ? A.hex : "#8E9096"} /><path d="M-104 -6 q34 -34 68 0 M36 -6 q34 -34 68 0" fill="none" strokeWidth={17} /><path d="M-60 100 H60" strokeWidth={17} /><path d="M0 190 V60" strokeWidth={54} /><path d="M0 190 V60" stroke={DS.apoio.pele[1]} strokeWidth={32} /></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_dentro - 0.8;
  const t3 = c.p_ouviu - 1.9;
  const t4 = c.v_parede - 1.1;
  const t5 = c.a_trabalha - 1.0;
  const t6 = c.a_bebe - 0.9;
  const t7 = c.a_sogra - 1.5;
  const t8 = c.a_lugares - 0.6;
  const t9 = c.a_bata - 0.4;
  const t10 = c.a_oca - 0.9;
  const t11 = c.a_fresta - 0.7;
  const t12 = c.a_trocar - 0.7;
  const t13 = c.a_obra + 0.6;
  const t14 = c.a_defeito - 0.5;
  const t15 = c.d_segredo - 1.2;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 porta", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_porta, c.h_mal], punch: [{ at: c.h_porta, s: 1.0 }, { at: c.h_mal, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fch n={t > c.h_mal - 0.5 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="FALE MAL DELE" cor="red" size={92} />,
    },
    {
      id: "2 dentro", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_dentro, c.t_sala], punch: [{ at: c.t_dentro, s: 1.0 }, { at: c.t_sala, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dds n={t > c.t_sala + 0.6 ? 1 + Math.floor((t * 2.4) % 3) : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="NO TOM NORMAL" size={86} />,
    },
    {
      id: "3 repetiu", a: t3, b: t4, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.p_ouviu, c.p_repetir], punch: [{ at: c.p_ouviu, s: 1.0 }, { at: c.p_repetir, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={c.p_ouviu + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Ouvi tudo:</Tx><Tx y={80} s={92}>pia feia!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="A CASA FALOU" cor="red" size={92} />,
    },
    {
      id: "4 planta", a: t4, b: t5, clima: "evento", vin: 0.8, push: 0.015, hits: [c.v_parede, c.v_conversa], punch: [{ at: c.v_parede, s: 1.0 }, { at: c.v_conversa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Plc q={prog(t, c.v_conversa - 0.7, 0.9, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="NÃO ESTÁ NA PLANTA" cor="red" size={64} />,
    },
    {
      id: "5 trabalho", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_trabalha], punch: [{ at: c.a_trabalha, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Trb n={t > c.a_trabalha - 0.4 ? 1 + Math.floor((t * 2.4) % 3) : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="REUNIÃO EM CASA" size={76} />,
    },
    {
      id: "6 bebe", a: t6, b: t7, clima: "memoria", vin: 0.8, push: 0.015, hits: [c.a_bebe], punch: [{ at: c.a_bebe, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Brc n={t > c.a_bebe - 0.4 ? 1 + Math.floor((t * 2.4) % 3) : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="SONO DO BEBÊ" size={88} />,
    },
    {
      id: "7 sogra", a: t7, b: t8, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_sogra], punch: [{ at: c.a_sogra, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t7 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Eu ouvi isso,</Tx><Tx y={80} s={92}>viu?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.82} v={{ ...VIS.comprador, cabelo: "#B8BDC6", terno: "#7A5C5C", sombraTerno: "#604848" }} seed={5} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="E A SOGRA" size={110} />,
    },
    {
      id: "8 lugares", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_lugares, c.a_banheiro], punch: [{ at: c.a_lugares, s: 1.0 }, { at: c.a_banheiro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lgs n={(t > c.a_lugares + 0.6 ? 1 : 0) + (t > c.a_lugares + 2.1 ? 1 : 0) + (t > c.a_banheiro - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="TRÊS LUGARES" cor="green" size={92} />,
    },
    {
      id: "9 toc", a: t9, b: t10, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.a_bata], punch: [{ at: c.a_bata, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Toc t={t} n={t > c.a_bata - 0.1 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="PASSOU SOM? BATA" size={74} />,
    },
    {
      id: "10 oca", a: t10, b: t11, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_oca], punch: [{ at: c.a_oca, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Oca n={t > c.a_oca - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="O PONTO FRACO" cor="red" size={86} />,
    },
    {
      id: "11 fresta", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_fresta], punch: [{ at: c.a_fresta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Frs n={t > c.a_fresta - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="OLHE EMBAIXO" cor="red" size={88} />,
    },
    {
      id: "12 resolver", a: t12, b: t13, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_trocar, c.a_obra], punch: [{ at: c.a_trocar, s: 1.0 }, { at: c.a_obra, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Trq n={(t > c.a_trocar - 0.2 ? 1 : 0) + (t > c.a_trocar + 1.0 ? 1 : 0) + (t > c.a_obra - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="O QUE DÁ PARA FAZER" size={62} />,
    },
    {
      id: "13 explique", a: t13, b: t14, clima: "ganho", vin: 0.8, push: 0.015, hits: [t13 + 0.3], punch: [{ at: t13 + 0.3, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t13 + 0.05} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={84}>Agora eu decido</Tx><Tx y={80} s={84}>sabendo.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="EXPLIQUE NA HORA" cor="green" size={74} />,
    },
    {
      id: "14 olhando", a: t14, b: t15, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_defeito, c.a_defeito + 1.6], punch: [{ at: c.a_defeito, s: 1.0 }, { at: c.a_defeito + 1.6, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={c.a_defeito + 0.5} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={82}>A pia é antiga,</Tx><Tx y={80} s={82}>precisa trocar.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t14, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="DIGA OLHANDO" size={90} />,
    },
    {
      id: "15 final", a: t15, b: tFim, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_segredo, c.d_prometer], punch: [{ at: c.d_segredo, s: 1.0 }, { at: c.d_prometer, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={t > c.d_segredo - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="GUARDA SEGREDO" cor="green" size={80} />,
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
