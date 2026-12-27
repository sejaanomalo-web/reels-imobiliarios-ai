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
 * ATIVO-D0130-10 — "O cliente abriu o guarda-roupa" (grade 30/01/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * A porta abre e cai tudo → o morador ouviu da sala → a dúvida era justa → ninguém combinou → um armário arrumado na véspera, o aviso antes do
 * quarto e a medida dos outros. Situação ilustrativa.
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
const MOR = { ...VIS.lider, terno: "#8E9096", sombraTerno: "#6E7480" };
/** Porta do apartamento (base no chão, centro em 0); `ab` abre a folha. */
const Porta: React.FC<{ ab: number; s?: number }> = ({ ab, s = 1 }) => <g transform={`scale(${s})`} stroke={INK} strokeWidth={14} strokeLinejoin="round"><rect x={-235} y={-1010} width={470} height={1010} rx={10} fill="#8E9096" /><rect x={-190} y={-965} width={380} height={965} fill="#22252C" /><g transform={`translate(-190 0) skewY(${-7 * ab}) scale(${1 - 0.78 * ab} 1)`}><rect x={0} y={-965} width={380} height={965} fill="#59606E" /><rect x={56} y={-890} width={268} height={330} rx={10} fill="none" strokeWidth={9} /><circle cx={330} cy={-470} r={22} fill={A.hex} /></g><rect x={-70} y={-1000} width={140} height={2} opacity={0} /></g>;
/** Peças soltas: 0 casaco, 1 caixa, 2 meia, 3 camisa. */
export const Peca: React.FC<{ k: 0 | 1 | 2 | 3 }> = ({ k }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{k === 0 ? <><path d="M-60 -120 L-140 -80 L-170 110 L-116 118 L-100 0 V150 H100 V0 L116 118 L170 110 L140 -80 L60 -120 L0 -60 Z" fill="#3A4A60" /><path d="M0 -60 V150 M-60 -120 L-30 -10 M60 -120 L30 -10" fill="none" strokeWidth={9} /></> : k === 1 ? <><rect x={-130} y={-80} width={260} height={190} rx={12} fill="#CDB56A" /><rect x={-146} y={-120} width={292} height={62} rx={12} fill="#F4F4F2" /><path d="M-40 10 H40" fill="none" /></> : k === 2 ? <><path d="M-46 -150 H46 V20 Q50 60 96 78 Q140 96 118 134 Q96 160 50 148 L-20 120 Q-50 104 -46 60 Z" fill="#F4F4F2" /><path d="M-46 -104 H46 M-46 -66 H46" fill="none" stroke={A.hex} strokeWidth={18} /></> : <><path d="M-50 -100 L-140 -60 L-116 20 L-84 4 V120 H84 V4 L116 20 L140 -60 L50 -100 Q0 -60 -50 -100 Z" fill="#8E9096" /></>}</g>;
/** Guarda-roupa (centro em 0, 460 × 430); `ab` abre as portas; `cheio` bagunçado ou arrumado. */
export const Arm: React.FC<{ ab: number; s?: number; on?: boolean; cheio?: boolean }> = ({ ab, s = 1, on = false, cheio = false }) => <g transform={`scale(${s})`} stroke={INK} strokeWidth={14} strokeLinejoin="round" strokeLinecap="round"><rect x={-230} y={-205} width={460} height={420} rx={14} fill={on ? A.hex : "#59606E"} /><rect x={-202} y={-178} width={404} height={366} fill="#22252C" strokeWidth={9} />{ab > 0.05 ? <><path d="M-196 -128 H196" stroke="#C9CDD4" strokeWidth={11} />{[-140, -84, -28, 28, 84, 140].map((x, i) => <g key={x} transform={`translate(${x} -128) rotate(${cheio ? (i % 2 ? 9 : -11) : 0})`}><path d="M0 0 V22" stroke="#C9CDD4" strokeWidth={7} /><path d={`M-22 26 H22 L${cheio && i % 2 ? 30 : 24} ${cheio ? 150 + (i % 3) * 34 : 170} H-24 Z`} fill={on ? "#F4F4F2" : i % 2 ? "#8E9096" : "#3A4A60"} strokeWidth={8} /></g>)}<path d="M-196 116 H196" strokeWidth={9} stroke="#6E7480" /></> : null}{[-1, 1].map((d) => <g key={d} transform={`translate(${d * 230} 0) scale(${1 - 1.55 * ab} 1)`}><rect x={d < 0 ? 0 : -230} y={-205} width={230} height={420} rx={10} fill={on ? A.hex : "#6E7480"} /><circle cx={-d * 192} cy={14} r={14} fill="#F4F4F2" strokeWidth={8} /></g>)}</g>;
/** Avalanche: `p` 0 no armário → 1 no chão. */
const Cai: React.FC<{ p: number; t: number }> = ({ p, t }) => <g>{([[0, -300, 0], [1, 60, 0.08], [3, 330, 0.03], [2, -90, 0.16], [3, 190, 0.2], [0, 250, 0.26]] as [0 | 1 | 2 | 3, number, number][]).map(([k, dx, at], i) => { const q = Math.max(0, Math.min(1, (p - at) / (1 - at))); return q < 0.02 ? null : <g key={i} transform={`translate(${540 + dx * Math.sqrt(q)} ${560 + 880 * q * q}) rotate(${(i % 2 ? 1 : -1) * 70 * q + 2 * Math.sin(t * 3 + i)}) scale(0.62)`}><Peca k={k} /></g>; })}</g>;
/** Sofá de frente (base em 0). */
const Sofa: React.FC = () => <g stroke={INK} strokeWidth={14} strokeLinejoin="round"><rect x={-330} y={-330} width={660} height={250} rx={50} fill="#59606E" /><rect x={-400} y={-240} width={130} height={240} rx={44} fill="#6E7480" /><rect x={270} y={-240} width={130} height={240} rx={44} fill="#6E7480" /></g>;
/** Cota com a medida. */
const Cota: React.FC<{ k: string; w: number }> = ({ k, w }) => <g stroke={A.hex} strokeWidth={13} strokeLinecap="round"><path d={`M${-w / 2} 0 H${w / 2} M${-w / 2} -26 V26 M${w / 2} -26 V26`} fill="none" /><Tx y={-34} s={78} cor={A.hex}>{k}</Tx></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_tudo - 0.75;
  const t3 = c.t_casaco - 0.3;
  const t4 = c.t_meia - 1.0;
  const t5 = c.t_sala - 1.35;
  const t6 = c.p_mal - 1.45;
  const t7 = c.p_roupa - 1.15;
  const t8 = c.p_justa - 0.75;
  const t9 = c.v_erro - 0.6;
  const t10 = c.v_combinou - 0.7;
  const t11 = c.a_vespera - 0.75;
  const t12 = c.a_abrir - 1.95;
  const t13 = c.a_arrumado - 1.55;
  const t14 = c.a_pessoal - 1.6;
  const t15 = c.a_quarto - 1.45;
  const t16 = c.a_quarto + 1.0;
  const t17 = c.a_medida - 1.5;
  const t18 = c.d_aberto - 0.75;
  const t19 = c.d_vida - 1.85;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 a mão na porta", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_cliente + 0.4], punch: [{ at: c.h_cliente + 0.4, s: 1.05 }],
      svg: (t) => (<><g transform={`translate(${540 + 4 * Math.sin(t * 40) * prog(t, 1.2, 0.4)} 640)`}><Arm ab={0} /></g><Personagem t={t} x={250} y={FLOOR} s={0.96} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={gesto(t, 0.5, 12, 160)} /><Personagem t={t} x={820} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="O CLIENTE FOI ABRIR" size={54} />,
    },
    {
      id: "2 caiu tudo", a: t2, b: t3, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.h_tudo - 0.3], punch: [{ at: c.h_tudo - 0.3, s: 1.08 }],
      svg: (t) => (<><g transform="translate(540 640)"><Arm ab={prog(t, t2, 0.18)} cheio /></g><Personagem t={t} x={250} y={FLOOR} s={0.96} v={CLI} seed={2} humor="espanto" olhar={0.6} braco={160} bracoE={160} /><Personagem t={t} x={830} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={-0.6} /><Cai p={prog(t, t2 + 0.12, 0.75, ease.linear)} t={t} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="CAIU TUDO" cor="red" size={68} />,
      flash: c.h_tudo - 0.3,
    },
    {
      id: "3 casaco e caixa", a: t3, b: t4, clima: "evento", vin: 0.8, push: 0.015, hits: [c.t_casaco, c.t_casaco + 0.8], punch: [{ at: c.t_casaco, s: 1.03 }, { at: c.t_casaco + 0.8, s: 1.03 }],
      svg: (t) => (<><Pop t={t} at={t3} x={330} y={620}><g transform="scale(1.15)"><Peca k={0} /></g></Pop><Pop t={t} at={c.t_casaco + 0.6} x={760} y={640}><g transform="scale(1.15)"><Peca k={1} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.98} v={CLI} seed={2} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="CASACO. CAIXA." size={60} />,
    },
    {
      id: "4 a meia", a: t4, b: t5, clima: "evento", vin: 0.8, push: 0.015, hits: [c.t_meia], punch: [{ at: c.t_meia, s: 1.06 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={620}><g transform="scale(1.35)"><Peca k={2} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="UMA MEIA SOZINHA" size={58} />,
    },
    {
      id: "5 o morador ouviu", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_sala], punch: [{ at: c.t_sala, s: 1.06 }],
      svg: (t) => (<><Pop t={t} at={t5} x={540} y={600}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Que barulho</Tx><Tx y={80} s={92}>foi esse?</Tx></Balao></Pop><g transform={`translate(540 ${FLOOR})`}><Sofa /></g><Personagem t={t} x={540} y={FLOOR} s={0.88} v={MOR} seed={5} humor="espanto" olhar={Math.sin(t * 5)} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="O MORADOR, NA SALA" cor="red" size={56} />,
    },
    {
      id: "6 não foi por mal", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.p_mal], punch: [{ at: c.p_mal, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={610}><g transform="scale(0.98)"><Cartao k="NÃO FOI POR MAL" on={false} s={76} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="triste" olhar={0} braco={110} bracoE={110} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="O CLIENTE" size={60} />,
    },
    {
      id: "7 será que cabe", a: t7, b: t8, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.p_roupa], punch: [{ at: c.p_roupa, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t7} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={84}>Será que a minha</Tx><Tx y={80} s={84}>roupa cabe?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="neutro" olhar={0.6} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="ELE SÓ QUER SABER" size={56} />,
    },
    {
      id: "8 dúvida justa", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.p_justa], punch: [{ at: c.p_justa, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={610}><g transform="scale(0.98)"><Cartao k="DÚVIDA JUSTA" on={true} s={90} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="E É UMA" size={62} />,
    },
    {
      id: "9 o erro foi seu", a: t9, b: t10, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.v_erro], punch: [{ at: c.v_erro, s: 1.08 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={610}><g transform="scale(0.98)"><Cartao k="FOI VOCÊ" on={false} s={124} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.08} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} bracoE={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="QUEM ERROU?" cor="red" size={62} />,
      flash: c.v_erro,
    },
    {
      id: "10 ninguém combinou", a: t10, b: t11, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_combinou], punch: [{ at: c.v_combinou, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t10} x={540} y={610}><g transform="scale(0.98)"><Cartao k="NADA COMBINADO" on={false} s={72} /></g></Pop><Personagem t={t} x={290} y={FLOOR} s={0.94} v={MOR} seed={5} humor="bravo" olhar={0.6} /><Personagem t={t} x={800} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="NINGUÉM AVISOU" cor="red" size={60} />,
    },
    {
      id: "11 na véspera", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_vespera], punch: [{ at: c.a_vespera, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={82}>Oi! É sobre a</Tx><Tx y={80} s={82}>visita de amanhã.</Tx></Balao></Pop><Personagem t={t} x={290} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} fala braco={150} /><Personagem t={t} x={800} y={FLOOR} s={0.94} v={MOR} seed={5} humor="neutro" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="LIGUE NA VÉSPERA" cor="green" size={60} />,
    },
    {
      id: "12 vão querer abrir", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_abrir], punch: [{ at: c.a_abrir, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={84}>Eles vão querer</Tx><Tx y={80} s={84}>abrir um armário.</Tx></Balao></Pop><Personagem t={t} x={290} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} fala braco={110} /><Personagem t={t} x={800} y={FLOOR} s={0.94} v={MOR} seed={5} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="DIGA A VERDADE" cor="green" size={60} />,
    },
    {
      id: "13 escolha um", a: t13, b: t14, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_arrumado], punch: [{ at: c.a_arrumado, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t13} x={215} y={640}><Arm ab={0} s={0.62} /></Pop><Pop t={t} at={t13 + 0.1} x={865} y={640}><Arm ab={0} s={0.62} /></Pop><Pop t={t} at={t13 + 0.3} x={540} y={640}><Arm ab={prog(t, c.a_arrumado - 0.5, 0.3)} s={0.74} on /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.96} v={MOR} seed={5} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="ESCOLHA UM. ARRUME." cor="green" size={56} />,
    },
    {
      id: "14 sem nada pessoal", a: t14, b: t15, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_pessoal], punch: [{ at: c.a_pessoal, s: 1.05 }],
      svg: (t) => (<><g transform="translate(420 640)"><Arm ab={1} s={0.98} on /></g><g transform={`translate(${760 + 330 * prog(t, c.a_pessoal - 0.2, 0.9, ease.in)} 690)`}><Peca k={1} /></g><Personagem t={t} x={790} y={FLOOR} s={0.94} v={MOR} seed={5} humor="feliz" olhar={0.5} braco={110} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="TIRE O QUE É PESSOAL" cor="green" size={54} />,
    },
    {
      id: "15 antes do quarto", a: t15, b: t16, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_quarto], punch: [{ at: c.a_quarto, s: 1.05 }],
      svg: (t) => (<><g transform={`translate(800 ${FLOOR})`}><Porta ab={0} s={0.92} /></g><Personagem t={t} x={480} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} fala braco={110} /><Personagem t={t} x={200} y={FLOOR} s={0.86} v={CLI} seed={2} humor="neutro" olhar={0.6} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="ANTES DO QUARTO" cor="green" size={58} />,
    },
    {
      id: "16 esse pode", a: t16, b: t17, clima: "ganho", vin: 0.8, push: 0.015, hits: [t16 + 0.6], punch: [{ at: t16 + 0.6, s: 1.06 }],
      svg: (t) => (<><Pop t={t} at={t16} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={104}>Esse aqui</Tx><Tx y={80} s={104}>pode abrir.</Tx></Balao></Pop><Personagem t={t} x={290} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} fala braco={150} /><Personagem t={t} x={800} y={FLOOR} s={0.94} v={CLI} seed={2} humor="feliz" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="AVISE O CLIENTE" cor="green" size={60} />,
    },
    {
      id: "17 a medida", a: t17, b: t18, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_medida], punch: [{ at: c.a_medida, s: 1.03 }],
      svg: (t) => (<><g transform="translate(540 590)"><Arm ab={0} s={0.8}  /></g><Pop t={t} at={c.a_medida - 0.7} x={540} y={860}><Cota k="1,80 m" w={368} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t17 + 0.02} texto="OS OUTROS: A MEDIDA" cor="green" size={56} />,
    },
    {
      id: "18 mostra o espaço", a: t18, b: t19, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_aberto], punch: [{ at: c.d_aberto, s: 1.05 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 640)"><Arm ab={prog(t, t18 + 0.15, 0.3)} s={1} on /></g><Personagem t={t} x={250} y={FLOOR} s={0.94} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={830} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t18 + 0.02} texto="UM: MOSTRA O ESPAÇO" cor="green" size={56} />,
    },
    {
      id: "19 a vida dos outros", a: t19, b: tFim, clima: "conflito", vin: 0.78, push: 0.015, hits: [c.d_vida], punch: [{ at: c.d_vida, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t19} x={215} y={640}><Arm ab={1} s={0.6} cheio /></Pop><Pop t={t} at={t19 + 0.12} x={540} y={640}><Arm ab={1} s={0.6} cheio /></Pop><Pop t={t} at={t19 + 0.24} x={865} y={640}><Arm ab={1} s={0.6} cheio /></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={MOR} seed={5} humor="bravo" olhar={0} braco={150} bracoE={150} /><Cai p={0.98 * prog(t, t19 + 0.5, 0.9, ease.linear)} t={t} /></>),
      selo: (t) => <Selo t={t} at={t19 + 0.02} texto="TODOS: A VIDA DELE" cor="red" size={58} />,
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
