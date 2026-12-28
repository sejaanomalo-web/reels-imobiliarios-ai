import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, type Clima, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0203-10 — "Onde eu carrego o carro?" (grade 03/02/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * O cliente com o cabo na garagem → ninguém sabe → a extensão do oitavo andar (não faça) → a tomada que vira requisito → três perguntas ao síndico.
 * Cena ilustrativa; as regras mudam por estado e por prédio.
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
const VIZ = { ...VIS.lider, terno: "#8E9096", sombraTerno: "#6E7480" };
/** Garagem (740 × 430): carro na vaga; `tom` acende o carregador da parede; `cabo` liga o carro. */
export const Gar: React.FC<{ tom?: number; cabo?: number; carro?: boolean; placa?: string }> = ({ tom = 0, cabo = 0, carro = true, placa }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={22} fill="#6E7480" /><path d="M-364 90 H364 V209 H-364 Z" fill="#3A4A60" strokeWidth={0} /><path d="M-330 200 L-290 100 M210 200 L170 100" stroke="#F4F4F2" strokeWidth={14} />
  {placa ? <g><rect x={-330} y={-180} width={300} height={110} rx={14} fill="#F4F4F2" strokeWidth={9} /><Tx x={-180} y={-106} s={58} cor={INK}>{placa}</Tx></g> : null}
  {carro ? <g transform="translate(-60 86)"><path d="M-220 40 V-26 Q-216 -52 -180 -56 L-130 -62 Q-96 -130 -40 -132 H60 Q104 -130 136 -62 L176 -54 Q208 -48 210 -20 V40 Z" fill="#F4F4F2" /><path d="M-96 -66 Q-74 -106 -38 -106 H2 V-66 Z M24 -66 V-106 H56 Q84 -104 102 -66 Z" fill="#3A4A60" strokeWidth={9} />{[-128, 122].map((x) => <g key={x}><circle cx={x} cy={44} r={44} fill="#22252C" /><circle cx={x} cy={44} r={17} fill="#C9CDD4" strokeWidth={7} /></g>)}</g> : null}
  <g transform="translate(280 -70)"><rect x={-56} y={-72} width={112} height={144} rx={18} fill={tom > 0.5 ? A.hex : "#8E9096"} />{tom > 0.5 ? <path d="M10 -46 L-26 8 H0 L-10 46 L28 -10 H2 Z" fill={DS.cor.acento.ink} strokeWidth={5} /> : <g><circle cx={-18} cy={-6} r={9} fill={INK} strokeWidth={0} /><circle cx={18} cy={-6} r={9} fill={INK} strokeWidth={0} /></g>}</g>{cabo > 0.02 ? <path d="M280 6 Q290 150 210 130 Q150 110 146 60" fill="none" stroke={A.hex} strokeWidth={18} pathLength={1} strokeDasharray={`${cabo} 1.01`} /> : null}</g>;
/** Prédio de oito andares com a extensão descendo (`p`). */
export const Pred8: React.FC<{ p: number; nao?: number }> = ({ p, nao = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-330} y={-225} width={300} height={450} rx={10} fill="#8E9096" />{Array.from({ length: 8 }, (_, i) => [0, 1, 2].map((k) => <rect key={`${i}${k}`} x={-300 + k * 88} y={-206 + i * 54} width={64} height={34} rx={4} fill={i === 0 && k === 2 ? A.hex : "#3A4A60"} strokeWidth={7} />))}<path d="M-60 -188 Q30 -170 10 -90 Q-14 10 40 70 Q90 124 190 150" fill="none" stroke={DS.cor.alerta.fundo} strokeWidth={17} pathLength={1} strokeDasharray={`${Math.max(0.001, p)} 1.01`} /><g transform="translate(236 150) scale(0.62)"><path d="M-170 40 V-26 Q-166 -52 -130 -56 L-100 -62 Q-70 -130 -20 -132 H60 Q104 -130 136 -62 L176 -54 Q208 -48 210 -20 V40 Z" fill="#F4F4F2" />{[-94, 122].map((x) => <circle key={x} cx={x} cy={44} r={44} fill="#22252C" />)}</g>{nao < 0.02 ? <Tx x={170} y={-130} s={64} cor="#F4F4F2">8º andar</Tx> : null}{nao > 0.02 ? <g opacity={nao} stroke={DS.cor.alerta.fundo} strokeWidth={40}><path d="M-250 -170 L290 190 M290 -170 L-250 190" /></g> : null}</g>;
/** Três perguntas ao síndico; `n` = quantas acesas. */
export const Tres: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={12} strokeLinejoin="round">{["vaga é só dele?", "alguém já instalou?", "o que o prédio pede?"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-148 + i * 148})`}><rect x={-370} y={-62} width={740} height={124} rx={22} fill={on ? A.hex : "#F4F4F2"} /><circle cx={-306} cy={0} r={38} fill={on ? "#F4F4F2" : "#C9CDD4"} strokeWidth={8} /><Tx x={-306} y={19} s={54} cor={INK}>{String(i + 1)}</Tx><Tx x={45} y={20} s={58} cor={on ? DS.cor.acento.ink : INK}>{x}</Tx></g>; })}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_carro + 0.55;
  const t3 = c.h_cabo - 0.9;
  const t4 = c.t_vaga - 1.2;
  const t5 = c.t_parede - 0.5;
  const t6 = c.t_porteiro - 0.6;
  const t7 = c.t_porteiro + 0.7;
  const t8 = c.p_extensao - 1.5;
  const t9 = c.p_oitavo - 0.35;
  const t10 = c.p_incendio - 1.5;
  const t11 = Math.max(c.v_eletrico - 0.7, c.p_incendio + 0.5);
  const t12 = c.v_quarto - 1.2;
  const t13 = c.v_serve - 1.2;
  const t14 = c.a_tres - 0.4;
  const t15 = c.a_vaga - 0.4;
  const t16 = c.a_sorteada - 0.55;
  const t17 = c.a_carregador - 1.1;
  const t18 = c.a_pede - 0.8;
  const t19 = c.a_escrito - 1.2;
  const t20 = c.d_gambiarra - 1.1;
  const t21 = c.d_visita - 1.4;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 onde carrego", a: 0, b: t2, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.h_carro], punch: [{ at: c.h_carro, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={0.02} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={100}>Onde carrego</Tx><Tx y={80} s={100}>o meu carro?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.02} v={CLI} seed={2} humor="neutro" olhar={0} fala braco={140} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="O CLIENTE PERGUNTOU" size={54} />,
    },
    {
      id: "2 na garagem", a: t2, b: t3, clima: "neutra", vin: 0.8, push: 0.015, hits: [t2 + 0.4], punch: [{ at: t2 + 0.4, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Gar /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0.6} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="NA GARAGEM" size={62} />,
    },
    {
      id: "3 cabo na mão", a: t3, b: t4, clima: "evento", vin: 0.8, push: 0.015, hits: [c.h_cabo], punch: [{ at: c.h_cabo, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Gar cabo={0} /></g><path d="M640 1190 q90 60 60 170 t80 150" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M640 1190 q90 60 60 170 t80 150" fill="none" stroke={A.hex} strokeWidth={18} strokeLinecap="round" /><Personagem t={t} x={540} y={FLOOR} s={0.94} v={CLI} seed={2} humor="neutro" olhar={0} braco={110} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="COM O CABO NA MÃO" size={58} />,
    },
    {
      id: "4 olha a vaga", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_vaga], punch: [{ at: c.t_vaga, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Gar carro={false} placa="VAGA 25" /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={-0.7} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="VOCÊ OLHA A VAGA" size={58} />,
    },
    {
      id: "5 olha a parede", a: t5, b: t6, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_parede], punch: [{ at: c.t_parede, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Gar carro={false} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0.8} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="OLHA A PAREDE" size={60} />,
    },
    {
      id: "6 olha o porteiro", a: t6, b: t7, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_porteiro], punch: [{ at: c.t_porteiro, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={56} s={170}>…</Tx></Balao></Pop><Personagem t={t} x={340} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0.9} /><Personagem t={t} x={760} y={FLOOR} s={0.94} v={VIZ} seed={6} humor="neutro" olhar={0.2} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="OLHA O PORTEIRO" size={60} />,
    },
    {
      id: "7 porteiro olha", a: t7, b: t8, clima: "tensao", vin: 0.8, push: 0.015, hits: [t7 + 0.4], punch: [{ at: t7 + 0.4, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t7} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={46} s={140}>Ué…</Tx></Balao></Pop><Personagem t={t} x={340} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} /><Personagem t={t} x={760} y={FLOOR} s={1.0} v={VIZ} seed={6} humor="neutro" olhar={-0.9} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="ELE OLHA VOCÊ" size={60} />,
    },
    {
      id: "8 puxa extensão", a: t8, b: t9, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_extensao], punch: [{ at: c.p_extensao, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={104}>Ah, puxa uma</Tx><Tx y={80} s={104}>extensão.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.4} fala braco={130} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="AÍ SAI:" size={62} />,
    },
    {
      id: "9 oitavo andar", a: t9, b: t10, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_oitavo], punch: [{ at: c.p_oitavo, s: 1.06 }],
      svg: (t) => (<><g transform="translate(540 630)"><Pred8 p={prog(t, c.p_oitavo - 0.3, 0.9)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="DO OITAVO ANDAR?" cor="red" size={60} />,
    },
    {
      id: "10 não faça", a: t10, b: t11, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_incendio], punch: [{ at: c.p_incendio, s: 1.06 }],
      svg: (t) => (<><g transform="translate(540 630)"><Pred8 p={1} nao={prog(t, c.p_incendio - 1.0, 0.15)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="bravo" olhar={0} braco={150} bracoE={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="RISCO DE INCÊNDIO" cor="red" size={60} />,
      flash: c.p_incendio - 0.9,
    },
    {
      id: "11 carro elétrico", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_eletrico], punch: [{ at: c.v_eletrico, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Gar tom={prog(t, c.v_eletrico - 0.2, 0.15)} cabo={prog(t, c.v_eletrico, 0.6)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="CARRO ELÉTRICO" size={60} />,
    },
    {
      id: "12 igual a quarto", a: t12, b: t13, clima: "evento", vin: 0.8, push: 0.015, hits: [c.v_quarto], punch: [{ at: c.v_quarto, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={610}><g transform="scale(0.98)"><Cartao k="TOMADA = QUARTO" on={true} s={69} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="PARA ELE" size={60} />,
    },
    {
      id: "13 não serve", a: t13, b: t14, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.v_serve], punch: [{ at: c.v_serve, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t13} x={540} y={610}><g transform="scale(0.98)"><Cartao k="NÃO SERVE" on={false} s={112} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="SEM TOMADA" cor="red" size={62} />,
    },
    {
      id: "14 três perguntas", a: t14, b: t15, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_tres], punch: [{ at: c.a_tres, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Tres n={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t14, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="PERGUNTE AO SÍNDICO" cor="green" size={56} />,
    },
    {
      id: "15 a vaga é só dele", a: t15, b: t16, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_vaga], punch: [{ at: c.a_vaga, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Tres n={prog(t, c.a_vaga - 0.2, 0.1)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="1. A VAGA" cor="green" size={62} />,
    },
    {
      id: "16 sorteada", a: t16, b: t17, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_sorteada], punch: [{ at: c.a_sorteada, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Gar carro={false} placa="SORTEIO" /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={-0.5} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="OU É SORTEADA?" size={60} />,
    },
    {
      id: "17 alguém instalou", a: t17, b: t18, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_carregador], punch: [{ at: c.a_carregador, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Gar tom={prog(t, c.a_carregador - 0.2, 0.15)} cabo={prog(t, c.a_carregador, 0.6)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t17 + 0.02} texto="2. ALGUÉM JÁ TEM?" cor="green" size={58} />,
    },
    {
      id: "18 o que pede", a: t18, b: t19, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_pede], punch: [{ at: c.a_pede, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Tres n={2 + prog(t, c.a_pede - 0.2, 0.1)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t18 + 0.02} texto="3. O PRÉDIO PEDE…" cor="green" size={58} />,
    },
    {
      id: "19 por escrito", a: t19, b: t20, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_escrito], punch: [{ at: c.a_escrito, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t19} x={540} y={610}><g transform="scale(0.98)"><Cartao k="POR ESCRITO" on={true} s={100} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t19 + 0.02} texto="E MANDE PARA O CLIENTE" cor="green" size={50} />,
    },
    {
      id: "20 gambiarra", a: t20, b: t21, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.d_gambiarra], punch: [{ at: c.d_gambiarra, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Pred8 p={1} nao={prog(t, c.d_gambiarra - 0.2, 0.15)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t20 + 0.02} texto="GAMBIARRA" cor="red" size={66} />,
    },
    {
      id: "21 a visita anda", a: t21, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_visita], punch: [{ at: c.d_visita, s: 1.03 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 630)"><Gar tom={1} cabo={1} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={160} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t21 + 0.02} texto="A VISITA ANDA" cor="green" size={64} />,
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
