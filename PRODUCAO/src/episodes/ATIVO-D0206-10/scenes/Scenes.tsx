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
 * ATIVO-D0206-10 — "Toc, toc, toc na parede" (grade 06/02/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * A batida → é oca? → a defesa do material → a televisão → peso, bucha e cano anotados na planta → já está pendurando.
 * Cena ilustrativa; a capacidade de cada parede vem do manual ou da construtora.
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
/** Punho de lado, apontando para a esquerda (centro em 0). */
const Punho: React.FC = () => { const pele = DS.apoio.pele[1]; return <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M70 -52 L330 -70 V74 L70 54 Z" fill="#6E7480" /><rect x={-86} y={-84} width={176} height={170} rx={54} fill={pele} />{[-42, 0, 42].map((y) => <path key={y} d={`M-82 ${y} H-16`} strokeWidth={9} />)}<path d="M-10 -84 Q44 -60 30 -10" fill="none" strokeWidth={9} /></g>; };
/** Parede do imóvel (740 × 430): `toc` bate, `tv` 1 = contorno e 2 = televisão no lugar, `peso` mostra as colunas firmes, `cano` mostra o cano e o X. */
export const Pared: React.FC<{ t: number; toc?: boolean; tv?: number; peso?: number; cano?: number; x?: number }> = ({ t, toc = false, tv = 0, peso = 0, cano = 0, x = 0 }) => { const k = toc ? Math.max(0, Math.sin(t * 15)) : 0; return <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={22} fill="#8E9096" /><path d="M-364 160 H364 V190 Q364 209 346 209 H-346 Q-364 209 -364 190 Z" fill="#C9CDD4" />
  {peso > 0.02 ? <g opacity={peso}>{[-210, 0, 210].map((a) => <g key={a}><path d={`M${a} -200 V152`} stroke={A.hex} strokeWidth={22} strokeDasharray="34 24" /><circle cx={a} cy={-20} r={44} fill={A.hex} /><path d={`M${a - 20} -20 L${a - 4} -4 L${a + 22} -36`} fill="none" stroke={DS.cor.acento.ink} strokeWidth={13} /></g>)}</g> : null}
  {cano > 0.02 ? <g opacity={cano}><path d="M-60 -209 V-20 H150 V154" fill="none" strokeWidth={62} /><path d="M-60 -205 V-20 H150 V150" fill="none" stroke="#C9CDD4" strokeWidth={36} /></g> : null}
  {x > 0.02 ? <g transform={`translate(-60 -90) scale(${x})`}><circle r={92} fill="#F4F4F2" /><path d="M-46 -46 L46 46 M46 -46 L-46 46" stroke={DS.cor.alerta.fundo} strokeWidth={34} /></g> : null}
  {tv > 0.02 ? (tv > 1.5 ? <g><rect x={-230} y={-160} width={460} height={270} rx={18} fill="#22252C" /><rect x={-206} y={-136} width={412} height={222} rx={8} fill={A.hex} strokeWidth={0} /><path d="M-34 -78 L52 -25 L-34 28 Z" fill={DS.cor.acento.ink} strokeWidth={0} /></g> : <rect x={-230} y={-160} width={460} height={270} rx={18} fill="none" stroke="#F4F4F2" strokeWidth={14} strokeDasharray="36 26" opacity={tv} />) : null}
  {toc ? <g><svg x={-364} y={-209} width={728} height={418} viewBox="-364 -209 728 418"><g transform={`translate(${110 - 74 * k} 0)`}><Punho /></g></svg>{k > 0.55 ? <g stroke="#F4F4F2" strokeWidth={15}><path d="M-92 -74 L-140 -118 M-112 0 H-178 M-92 74 L-140 118" /></g> : null}</g> : null}</g>; };
/** Orelha na parede (740 × 430). */
export const Ouve: React.FC<{ t: number }> = ({ t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={22} fill="#8E9096" /><g transform="translate(60 0)"><path d="M-40 -150 Q110 -190 130 -40 Q134 40 70 70 Q40 90 34 130 Q14 180 -46 160 Q-90 140 -80 90 V-80 Q-80 -130 -40 -150 Z" fill={DS.apoio.pele[1]} /><path d="M-24 -84 Q58 -110 66 -34 Q66 20 14 36 Q-14 50 -12 96" fill="none" strokeWidth={12} /></g>{[0, 1, 2].map((i) => { const k = (t * 0.9 + i / 3) % 1; return <path key={i} d={`M${-110 - 190 * k} ${-60 - 50 * k} Q${-150 - 210 * k} 0 ${-110 - 190 * k} ${60 + 50 * k}`} fill="none" stroke="#F4F4F2" strokeWidth={14} opacity={1 - k} />; })}</g>;
/** Bucha e parafuso (740 × 430). */
export const Bucha: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={22} fill="#3A4A60" /><rect x={-364} y={-150} width={150} height={300} fill="#8E9096" /><path d="M-250 -46 H40 L60 -26 V26 L40 46 H-250 L-300 0 Z" fill={A.hex} />{[-190, -130, -70, -10].map((x) => <path key={x} d={`M${x} -40 V40`} strokeWidth={10} />)}<g transform={`translate(${190 * (1 - p)} 0)`}><path d="M80 -20 H240 V20 H80 L40 0 Z" fill="#C9CDD4" />{[110, 145, 180, 215].map((x) => <path key={x} d={`M${x} -20 L${x - 14} 20`} strokeWidth={8} />)}<path d="M240 -70 H290 Q310 0 290 70 H240 Z" fill="#C9CDD4" /></g></g>;
/** Planta anotada (740 × 430); `n` = quantas marcas. */
export const Folha3: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={22} fill="#F4F4F2" /><path d="M-310 -160 H40 V160 H-310 Z M-310 10 H-90 M-90 -160 V-60 M-90 100 V160" fill="none" strokeWidth={15} />{["TV: aqui", "bucha 8", "cano: não"].map((x, i) => { const k = Math.max(0, Math.min(1, n - i)); return k < 0.02 ? null : <g key={x} opacity={k}><rect x={72} y={-166 + i * 116} width={270} height={92} rx={20} fill={i === 2 ? DS.cor.alerta.fundo : A.hex} strokeWidth={10} /><Tx x={207} y={-103 + i * 116} s={50} cor={i === 2 ? "#F4F4F2" : DS.cor.acento.ink}>{x}</Tx><circle cx={[-200, -30, -240][i]} cy={[-160, -40, 90][i]} r={26} fill={i === 2 ? DS.cor.alerta.fundo : A.hex} strokeWidth={10} /></g>; })}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_parede - 0.95;
  const t3 = c.t_ouvido - 0.9;
  const t4 = c.t_engenheiro - 0.55;
  const t5 = c.t_oca - 0.85;
  const t6 = c.p_defende - 0.5;
  const t7 = c.p_obra - 0.55;
  const t8 = c.p_acredita - 2.1;
  const t9 = c.p_acredita - 0.45;
  const t10 = c.v_feita - 1.7;
  const t11 = c.v_televisao - 0.65;
  const t12 = c.a_responda - 0.6;
  const t13 = c.a_peso - 1.3;
  const t14 = c.a_bucha - 0.45;
  const t15 = c.a_furar - 0.9;
  const t16 = c.a_construtora - 1.5;
  const t17 = c.a_anote - 0.35;
  const t18 = c.d_bate - 0.45;
  const t19 = c.d_pendurando - 0.6;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 toc toc toc", a: 0, b: t2, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.h_toc], punch: [{ at: c.h_toc, s: 1.06 }],
      svg: (t) => (<><g transform="translate(540 630)"><Pared t={t} toc /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150 + 14 * Math.sin(t * 15)} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="TOC, TOC, TOC" cor="red" size={70} />,
      flash: c.h_toc - 0.05,
    },
    {
      id: "2 bateu na parede", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.h_parede], punch: [{ at: c.h_parede, s: 1.04 }],
      svg: (t) => (<><g transform="translate(540 630)"><Pared t={t} toc /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="O CLIENTE BATEU" size={60} />,
    },
    {
      id: "3 o ouvido", a: t3, b: t4, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.t_ouvido], punch: [{ at: c.t_ouvido, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Ouve t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="ELE ESCUTA…" size={64} />,
    },
    {
      id: "4 engenheiro", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_engenheiro], punch: [{ at: c.t_engenheiro, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={610}><g transform="scale(0.98)"><Cartao k="ENGENHEIRO" on={false} s={100} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="neutro" olhar={0} braco={120} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="CARA DE…" size={64} />,
    },
    {
      id: "5 é oca", a: t5, b: t6, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.t_oca], punch: [{ at: c.t_oca, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t5} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={50} s={150}>É oca?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="neutro" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="E PERGUNTA" size={64} />,
    },
    {
      id: "6 você defende", a: t6, b: t7, clima: "evento", vin: 0.8, push: 0.015, hits: [c.p_defende], punch: [{ at: c.p_defende, s: 1.04 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={88}>Oca, nada!</Tx><Tx y={80} s={88}>É tecnologia!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} fala braco={150} bracoE={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="VOCÊ DEFENDE" cor="red" size={62} />,
    },
    {
      id: "7 obra, material", a: t7, b: t8, clima: "evento", vin: 0.8, push: 0.015, hits: [c.p_obra, c.p_obra + 0.9], punch: [{ at: c.p_obra, s: 1.02 }, { at: c.p_obra + 0.9, s: 1.02 }],
      svg: (t) => (<><Pop t={t} at={t7} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={80}>Obra, material,</Tx><Tx y={80} s={80}>isolamento…</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} fala braco={gesto(t, t7, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="BLÁ, BLÁ, BLÁ" cor="red" size={62} />,
    },
    {
      id: "8 balança a cabeça", a: t8, b: t9, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_acredita - 1.2], punch: [{ at: c.p_acredita - 1.2, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={610}><g transform="scale(0.98)"><Cartao k="HUM…" on={false} s={190} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="triste" olhar={Math.sin(t * 6)} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="ELE BALANÇA A CABEÇA" size={54} />,
    },
    {
      id: "9 não acredita", a: t9, b: t10, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_acredita], punch: [{ at: c.p_acredita, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={610}><g transform="scale(0.98)"><Cartao k="NÃO COLOU" on={false} s={112} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="E NÃO ACREDITA" cor="red" size={60} />,
    },
    {
      id: "10 do que é feita", a: t10, b: t11, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.v_feita], punch: [{ at: c.v_feita, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Pared t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="NÃO É O MATERIAL" size={60} />,
    },
    {
      id: "11 a televisão", a: t11, b: t12, clima: "evento", vin: 0.8, push: 0.015, hits: [c.v_televisao], punch: [{ at: c.v_televisao, s: 1.06 }],
      svg: (t) => (<><g transform="translate(540 630)"><Pared t={t} tv={prog(t, c.v_televisao - 0.2, 0.12)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={160} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="É A TELEVISÃO!" cor="green" size={64} />,
    },
    {
      id: "12 três respostas", a: t12, b: t13, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_responda, c.a_tres], punch: [{ at: c.a_responda, s: 1.02 }, { at: c.a_tres, s: 1.02 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={610}><g transform="scale(0.98)"><Cartao k="3 RESPOSTAS" on={true} s={96} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="ANTES DA VISITA" cor="green" size={60} />,
    },
    {
      id: "13 peso", a: t13, b: t14, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_peso], punch: [{ at: c.a_peso, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Pared t={t} peso={prog(t, c.a_peso - 0.7, 0.25)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="1. ONDE PENDURA" cor="green" size={60} />,
    },
    {
      id: "14 bucha", a: t14, b: t15, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_bucha], punch: [{ at: c.a_bucha, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Bucha p={prog(t, c.a_bucha - 0.3, 0.6, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={140} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="2. QUAL BUCHA" cor="green" size={62} />,
    },
    {
      id: "15 o cano", a: t15, b: t16, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_furar, c.a_cano], punch: [{ at: c.a_furar, s: 1.03 }, { at: c.a_cano, s: 1.03 }],
      svg: (t) => (<><g transform="translate(540 630)"><Pared t={t} cano={prog(t, t15, 0.25)} x={prog(t, c.a_furar - 0.15, 0.15, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="3. ONDE NÃO FURAR" cor="red" size={58} />,
    },
    {
      id: "16 quem sabe", a: t16, b: t17, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_construtora], punch: [{ at: c.a_construtora, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t16} x={540} y={610}><g transform="scale(0.98)"><Cartao k="CONSTRUTORA" on={false} s={88} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="MANUAL, DONO OU…" size={58} />,
    },
    {
      id: "17 anote na planta", a: t17, b: t18, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_anote], punch: [{ at: c.a_anote, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Folha3 n={3 * prog(t, c.a_anote - 0.15, 0.7, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t17 + 0.02} texto="ANOTE E MANDE" cor="green" size={62} />,
    },
    {
      id: "18 quem bate", a: t18, b: t19, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.d_bate], punch: [{ at: c.d_bate, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Pared t={t} toc /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150 + 14 * Math.sin(t * 15)} /></>),
      selo: (t) => <Selo t={t} at={t18 + 0.02} texto="QUEM BATE…" size={64} />,
    },
    {
      id: "19 já está pendurando", a: t19, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_pendurando], punch: [{ at: c.d_pendurando, s: 1.03 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 630)"><Pared t={t} tv={2} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={160} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t19 + 0.02} texto="JÁ ESTÁ PENDURANDO" cor="green" size={56} />,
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
