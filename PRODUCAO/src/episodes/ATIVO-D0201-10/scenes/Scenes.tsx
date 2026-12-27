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
 * ATIVO-D0201-10 — "A sogra perguntou do varal" (grade 01/02/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * A sala com vista → "onde seca a roupa?" → o tanque e a parede → o lençol molhado na sala → domingo × toda semana → máquina, janela e varal.
 * Cena ilustrativa.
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
const ESP = { ...VIS.comprador, terno: "#59606E", sombraTerno: "#3A4A60", camisa: "#59606E" };
const SOG = { ...VIS.comprador, cabelo: "#C9CDD4", terno: "#8E9096", sombraTerno: "#6E7480", camisa: "#8E9096" };
/** Sala com janelão e sofá (740 × 430, centro em 0). */
export const Sala: React.FC<{ k?: number }> = ({ k = 1 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round"><rect x={-370} y={-215} width={740} height={430} rx={22} fill="#8E9096" /><rect x={-300} y={-175} width={600} height={230} rx={8} fill="#3A4A60" /><circle cx={190} cy={-112} r={34} fill="#F4F4F2" strokeWidth={8} /><path d="M-294 50 V-10 L-180 -80 L-90 -4 L10 -96 L130 0 L200 -44 L294 10 V50 Z" fill={k > 0.5 ? A.hex : "#59606E"} strokeWidth={8} /><path d="M0 -175 V55" strokeWidth={9} /><path d="M-364 120 H364 V209 H-364 Z" fill="#59606E" strokeWidth={0} /><g><rect x={-170} y={76} width={340} height={70} rx={24} fill="#C9CDD4" /><rect x={-196} y={112} width={392} height={66} rx={22} fill="#F4F4F2" /></g></g>;
/** Lençol molhado no varal (640 de largura, corda em 0). */
export const Lencol: React.FC<{ t: number; w?: number }> = ({ t, w = 600 }) => { const b = 16 * Math.sin(t * 2.2); return <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d={`M${-w / 2 - 60} -6 Q0 16 ${w / 2 + 60} -6`} fill="none" /><path d={`M${-w / 2} 2 Q0 20 ${w / 2} 2 L${w / 2 - 12 + b} 290 Q${w / 4} ${268 + b} 0 292 Q${-w / 4} ${312 - b} ${-w / 2 + 12 + b} 290 Z`} fill="#F4F4F2" /><path d={`M${-w / 4} 40 Q${-w / 4 + b} 150 ${-w / 4 + 8} 250 M${w / 5} 44 Q${w / 5 + b} 150 ${w / 5 + 4} 246`} stroke="#C9CDD4" strokeWidth={9} fill="none" />{[-0.42, -0.1, 0.22, 0.42].map((k) => <rect key={k} x={k * w - 9} y={-22} width={18} height={48} rx={6} fill={A.hex} strokeWidth={6} />)}{[0, 1, 2].map((i) => { const q = (t * 0.9 + i / 3) % 1; return <path key={i} d={`M${-w / 4 + i * w / 4} ${300 + 60 * q} q-12 20 0 26 q12 -6 0 -26 Z`} fill="#C9CDD4" strokeWidth={5} opacity={1 - q} />; })}</g>; };
/** Lavanderia (740 × 430): tanque; máquina, janela e varal entram por `m`, `j`, `v`. */
export const Lav: React.FC<{ t: number; m?: number; j?: number; v?: number; fita?: number }> = ({ t, m = 0, j = 0, v = 0, fita = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={22} fill="#6E7480" /><path d="M-364 130 H364 V209 H-364 Z" fill="#3A4A60" strokeWidth={0} /><g transform="translate(-210 0)"><path d="M-90 20 H90 V80 Q90 116 54 116 H-54 Q-90 116 -90 80 Z" fill="#F4F4F2" /><path d="M-40 116 V160 M40 116 V160 M0 -40 H44 V4" fill="none" stroke="#22252C" strokeWidth={18} /></g>
  {m > 0.02 ? <g opacity={m} transform="translate(30 40)"><rect x={-104} y={-110} width={208} height={230} rx={16} fill="#F4F4F2" /><circle cx={0} cy={20} r={66} fill="#3A4A60" /><path d={`M-40 ${20 + 6 * Math.sin(t * 5)} Q0 ${40 - 8 * Math.sin(t * 5)} 40 ${20 + 6 * Math.sin(t * 5)}`} stroke="#C9CDD4" fill="none" strokeWidth={9} /><path d="M-76 -78 H-20" strokeWidth={9} /><circle cx={70} cy={-78} r={10} fill={A.hex} strokeWidth={5} /></g> : null}
  {fita > 0.02 ? <g opacity={fita}><path d="M-84 -110 H144" stroke={A.hex} strokeWidth={14} /><path d="M-84 -130 V-90 M144 -130 V-90" stroke={A.hex} strokeWidth={14} /><Tx x={30} y={-134} s={56} cor="#F4F4F2">60 cm</Tx></g> : null}
  {j > 0.02 ? <g opacity={j} transform="translate(250 -60)"><rect x={-84} y={-100} width={168} height={170} rx={8} fill="#C9CDD4" /><path d="M0 -100 V70" strokeWidth={9} />{[0, 1, 2].map((i) => <path key={i} d={`M${-150 + 30 * Math.sin(t * 3 + i)} ${-50 + i * 44} q-40 -22 -80 0 t-60 0`} fill="none" stroke={A.hex} strokeWidth={10} />)}</g> : null}
  {v > 0.02 ? <g opacity={v} transform="translate(20 -186) scale(0.66)"><Lencol t={t} w={420} /></g> : null}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_sogra - 0.45;
  const t3 = c.h_roupa - 0.95;
  const t4 = c.t_silencio - 0.3;
  const t5 = c.t_casal + 0.75;
  const t6 = c.t_lavanderia - 0.5;
  const t7 = c.p_lencol - 1.4;
  const t8 = c.p_aonde - 0.9;
  const t9 = c.p_sala - 0.2;
  const t10 = c.v_pequena - 0.9;
  const t11 = c.v_domingo - 1.0;
  const t12 = c.v_semana - 1.0;
  const t13 = c.a_antes - 0.7;
  const t14 = c.a_maquina - 0.6;
  const t15 = c.a_vao - 0.4;
  const t16 = c.a_janela - 0.35;
  const t17 = c.a_varal - 0.45;
  const t18 = c.a_imagine - 0.1;
  const t19 = c.a_ideia - 1.2;
  const t20 = c.a_teto - 0.7;
  const t21 = c.d_vista - 1.0;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 amou a sala", a: 0, b: t2, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.h_sala], punch: [{ at: c.h_sala, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Sala /></g><Personagem t={t} x={390} y={FLOOR} s={0.9} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /><Personagem t={t} x={700} y={FLOOR} s={0.86} v={ESP} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="O CASAL AMOU A SALA" cor="green" size={56} />,
    },
    {
      id: "2 a sogra", a: t2, b: t3, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_sogra], punch: [{ at: c.h_sogra, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Sala k={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.98} v={SOG} seed={6} humor="bravo" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="AÍ VEIO A SOGRA" size={60} />,
    },
    {
      id: "3 onde seca", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.h_roupa], punch: [{ at: c.h_roupa, s: 1.08 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={112}>Onde seca</Tx><Tx y={80} s={112}>a roupa?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.02} v={SOG} seed={6} humor="bravo" olhar={0.4} fala braco={130} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="UMA PERGUNTA" cor="red" size={62} />,
      flash: c.h_roupa - 0.2,
    },
    {
      id: "4 silêncio", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_silencio], punch: [{ at: c.t_silencio, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={56} s={170}>…</Tx></Balao></Pop><Personagem t={t} x={250} y={FLOOR} s={0.86} v={CLI} seed={2} humor="neutro" olhar={0.9} /><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0.9 * Math.sin(t * 3)} /><Personagem t={t} x={830} y={FLOOR} s={0.84} v={ESP} seed={4} humor="neutro" olhar={-0.9} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="SILÊNCIO" size={64} />,
    },
    {
      id: "5 todo mundo se olha", a: t5, b: t6, clima: "dilema", vin: 0.8, push: 0.015, hits: [t5 + 0.4], punch: [{ at: t5 + 0.4, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t5} x={540} y={610}><g transform="scale(0.98)"><Cartao k="E AGORA?" on={false} s={120} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.04} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="VOCÊ" size={60} />,
    },
    {
      id: "6 tanque e parede", a: t6, b: t7, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_lavanderia], punch: [{ at: c.t_lavanderia, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Lav t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="UM TANQUE. SÓ." cor="red" size={62} />,
    },
    {
      id: "7 lençol", a: t7, b: t8, clima: "evento", vin: 0.8, push: 0.015, hits: [c.p_lencol], punch: [{ at: c.p_lencol, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 480)"><Lencol t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={SOG} seed={6} humor="bravo" olhar={0} braco={165} bracoE={165} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="LENÇOL DE CASAL" size={60} />,
    },
    {
      id: "8 aonde", a: t8, b: t9, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.p_aonde], punch: [{ at: c.p_aonde, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={28} s={84}>Vai ficar aonde?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={SOG} seed={6} humor="bravo" olhar={0.4} fala braco={110} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="MOLHADO" size={62} />,
    },
    {
      id: "9 na sala", a: t9, b: t10, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_sala], punch: [{ at: c.p_sala, s: 1.08 }],
      svg: (t) => (<><g transform="translate(540 630)"><Sala k={0} /></g><g transform="translate(540 440) scale(1.02)"><Lencol t={t} w={560} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} bracoE={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="NA SALA?!" cor="red" size={68} />,
      flash: c.p_sala,
    },
    {
      id: "10 parece pequena", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_pequena], punch: [{ at: c.v_pequena, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t10} x={540} y={610}><g transform="scale(0.98)"><Cartao k="PARECE BOBAGEM" on={false} s={74} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="MAS…" size={60} />,
    },
    {
      id: "11 a vista no domingo", a: t11, b: t12, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.v_domingo], punch: [{ at: c.v_domingo, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Sala /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="A VISTA: DOMINGO" size={60} />,
    },
    {
      id: "12 toda semana", a: t12, b: t13, clima: "evento", vin: 0.8, push: 0.015, hits: [c.v_semana], punch: [{ at: c.v_semana, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 480)"><Lencol t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="A ROUPA: TODA SEMANA" size={54} />,
    },
    {
      id: "13 chegue antes", a: t13, b: t14, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_antes], punch: [{ at: c.a_antes, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t13} x={540} y={610}><g transform="scale(0.98)"><Cartao k="CONFIRA 3 COISAS" on={true} s={72} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.02} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="CHEGUE ANTES" cor="green" size={62} />,
    },
    {
      id: "14 a máquina cabe", a: t14, b: t15, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_maquina], punch: [{ at: c.a_maquina, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Lav t={t} m={prog(t, c.a_maquina - 0.3, 0.25)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t14, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="1. A MÁQUINA CABE?" cor="green" size={56} />,
    },
    {
      id: "15 meça o vão", a: t15, b: t16, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_vao], punch: [{ at: c.a_vao, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Lav t={t} m={1} fita={prog(t, c.a_vao - 0.25, 0.2)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="MEÇA O VÃO" cor="green" size={62} />,
    },
    {
      id: "16 tem janela", a: t16, b: t17, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_janela, c.a_vento], punch: [{ at: c.a_janela, s: 1.02 }, { at: c.a_vento, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 630)"><Lav t={t} m={1} j={prog(t, c.a_janela - 0.2, 0.25)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="2. TEM JANELA?" cor="green" size={60} />,
    },
    {
      id: "17 o varal abre", a: t17, b: t18, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_varal], punch: [{ at: c.a_varal, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t17} x={540} y={610}><g transform="scale(0.98)"><Cartao k="3. O VARAL ABRE?" on={true} s={78} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t17 + 0.02} texto="E O PRINCIPAL" cor="green" size={60} />,
    },
    {
      id: "18 imagine o lençol", a: t18, b: t19, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_imagine], punch: [{ at: c.a_imagine, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Lav t={t} m={1} j={1} v={prog(t, c.a_imagine + 0.2, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={120} /></>),
      selo: (t) => <Selo t={t} at={t18 + 0.02} texto="IMAGINE O LENÇOL" cor="green" size={58} />,
    },
    {
      id: "19 leve a ideia", a: t19, b: t20, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_ideia], punch: [{ at: c.a_ideia, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t19} x={540} y={610}><g transform="scale(0.98)"><Cartao k="LEVE A IDEIA" on={true} s={94} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t19 + 0.02} texto="NÃO ABRE?" size={60} />,
    },
    {
      id: "20 varal de teto", a: t20, b: t21, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_teto], punch: [{ at: c.a_teto, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 480)"><Lencol t={t} /><path d="M-300 -10 V-110 M300 -10 V-110 M-340 -110 H340" stroke={INK} strokeWidth={16} strokeLinecap="round" /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={165} /></>),
      selo: (t) => <Selo t={t} at={t20 + 0.02} texto="VARAL DE TETO" cor="green" size={60} />,
    },
    {
      id: "21 a sogra confere", a: t21, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_vista, c.d_sogra], punch: [{ at: c.d_vista, s: 1.02 }, { at: c.d_sogra, s: 1.02 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 630)"><Lav t={t} m={1} j={1} v={1} /></g><Personagem t={t} x={190} y={FLOOR} s={0.86} v={CLI} seed={2} humor="feliz" olhar={0.6} /><Personagem t={t} x={540} y={FLOOR} s={0.94} v={SOG} seed={6} humor="feliz" olhar={0} braco={160} /><Personagem t={t} x={890} y={FLOOR} s={0.84} v={ESP} seed={4} humor="feliz" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t21 + 0.02} texto="A SOGRA CONFERE" cor="green" size={62} />,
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
