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
 * ATIVO-D0424-21 — "Não leia a conversa. Leia as horas" (grade 24/04/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Conversa borrada com horas → nove × dez da noite → de novo às nove → ele tem horário → cinco respostas → sofá → programar → uma pergunta → ônibus → ritmo → ligar → melhor hora → chegar antes.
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
/** Relógio redondo (centro em 0, raio 150): `h` hora. */
const Clk: React.FC<{ x: number; y: number; s?: number; h: number; k: string }> = ({ x, y, s = 1, h, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={150} fill={k} /><circle r={116} fill="#F4F4F2" strokeWidth={9} /><path d="M0 0 V-62" transform={`rotate(${h * 30})`} strokeWidth={19} /><path d="M0 0 V-90" transform={`rotate(${(h % 1) * 360})`} strokeWidth={12} /><circle r={12} fill={INK} /></g>;
/** Conversa borrada com as horas: `n` 0–1 acende. */
export const Cnv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-284} y={-194} width={568} height={388} rx={34} fill="#2C3444" />{([[1, "9:00", -124], [-1, "22:04", -30], [1, "9:02", 64], [-1, "22:10", 154]] as [number, string, number][]).map(([l, h, y], i) => <g key={i} transform={`translate(0 ${y})`}><rect x={l < 0 ? -256 : -44} y={-38} width={300} height={74} rx={20} fill="#8E9096" strokeWidth={9} opacity={n > 0 ? 0.45 : 1} /><path d={`M${l < 0 ? -226 : -14} -8 h210 M${l < 0 ? -226 : -14} 14 h140`} stroke="#59606E" strokeWidth={13} opacity={n > 0 ? 0.45 : 1} /><Tx x={l < 0 ? 158 : -158} y={17} s={56} cor={n > 0 ? (l > 0 ? "#F4F4F2" : A.hex) : "#8E9096"}>{h}</Tx></g>)}</g>;
/** Nove da manhã e dez da noite: `n` 0–2. */
export const Dia: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.35}><Clk x={-150} y={-46} s={0.9} h={9} k="#C9CDD4" /><Tx x={-150} y={168} s={58} cor="#F4F4F2">você</Tx></g><g opacity={n > 1 ? 1 : 0.35}><Clk x={150} y={-46} s={0.9} h={22} k={n > 1 ? A.hex : "#C9CDD4"} /><Tx x={150} y={168} s={58} cor={n > 1 ? A.hex : "#F4F4F2"}>ele</Tx></g></g>;
/** Relógio com a faixa da noite acesa: `q` 0–1. */
export const Hrr: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><circle r={190} fill="#C9CDD4" /><circle r={156} fill="#F4F4F2" strokeWidth={10} />{q > 0.03 ? <path d={`M0 0 L-150 0 A150 150 0 0 1 ${-150 * Math.cos(1.2 * q)} ${-150 * Math.sin(1.2 * q)} Z`} fill={A.hex} strokeWidth={9} /> : null}{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => <path key={i} d="M0 -148 V-126" transform={`rotate(${i * 30})`} strokeWidth={11} />)}<path d="M0 0 V-84" transform="rotate(-60)" strokeWidth={21} /><path d="M0 0 V-116" strokeWidth={13} /><circle r={15} fill={INK} /></g>;
/** Cinco respostas, quatro de noite: `n` 0–5. */
export const Cin: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["22:04", "22:10", "13:20", "21:58", "22:15"].map((h, i) => <g key={i} transform={`translate(${i < 3 ? -192 + i * 192 : -96 + (i - 3) * 192} ${i < 3 ? -90 : 96})`} opacity={n > i ? 1 : 0.25}><rect x={-88} y={-72} width={176} height={144} rx={20} fill={n > i && i !== 2 ? A.hex : "#C9CDD4"} /><Tx y={17} s={50} cor={INK}>{h}</Tx></g>)}</g>;
/** Sofá, celular aceso e lua: `n` 0–1. */
export const Sfa: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M210 -180 A62 62 0 1 0 262 -96 A52 52 0 0 1 210 -180 Z" fill="#F4F4F2" /><rect x={-270} y={-40} width={440} height={170} rx={40} fill="#6E86B0" /><Pes x={-60} y={130} s={1.1} k="#6E7480" p={DS.apoio.pele[3]} /><rect x={-284} y={60} width={470} height={104} rx={30} fill="#59729C" /><path d="M-236 164 V190 M136 164 V190" strokeWidth={22} /><rect x={22} y={-30} width={70} height={112} rx={14} fill={n > 0 ? A.hex : INK} stroke={n > 0 ? INK : "#F4F4F2"} /></g>;
/** Mensagem programada: `n` 0–1. */
export const Prg: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-284 -170 H230 Q254 -170 254 -146 V6 Q254 30 230 30 H-150 L-214 84 L-206 30 H-284 Z" fill="#F4F4F2" /><path d="M-230 -110 H190 M-230 -66 H190 M-230 -22 H60" stroke="#8E9096" strokeWidth={17} /><g transform="translate(110 104)"><rect x={-164} y={-76} width={328} height={152} rx={28} fill={n > 0 ? A.hex : "#C9CDD4"} /><circle cx={-96} r={42} fill="#F4F4F2" strokeWidth={10} /><path d="M-96 0 V-26 M-96 0 L-116 10" strokeWidth={10} /><Tx x={48} y={24} s={68} cor={INK}>21:50</Tx></g></g>;
/** Ônibus com a foto: `n` 0–1, `g` roda. */
export const Bus: React.FC<{ n: number; g: number }> = ({ n, g }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-284} y={-130} width={568} height={250} rx={36} fill="#6E86B0" /><path d="M-284 50 H284" strokeWidth={17} />{[0, 1, 2].map((i) => <rect key={i} x={-250 + i * 128} y={-96} width={108} height={110} rx={12} fill="#F4F4F2" strokeWidth={10} />)}<rect x={146} y={-96} width={108} height={200} rx={12} fill="#C9CDD4" strokeWidth={10} /><circle cx={-68} cy={-52} r={28} fill={DS.apoio.pele[3]} strokeWidth={9} /><path d="M-112 14 Q-68 -40 -24 14 Z" fill="#7A5C5C" strokeWidth={9} />{[-170, 130].map((x) => <g key={x} transform={`translate(${x} 130) rotate(${g * 200})`}><circle r={52} fill={INK} /><circle r={22} fill="#C9CDD4" strokeWidth={8} /><path d="M0 -22 V22" strokeWidth={7} /></g>)}{n > 0 ? <g transform="translate(-68 -152)"><rect x={-74} y={-44} width={148} height={88} rx={14} fill={A.hex} /><path d="M-50 26 L-16 -14 L12 16 L30 -2 L52 26 Z" fill="#F4F4F2" strokeWidth={8} /></g> : null}</g>;
/** Ritmo: cinco minutos e três dias: `q` 0–1. */
export const Rtm: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Tx x={-196} y={-116} s={54} cor="#F4F4F2">antes</Tx><rect x={-284} y={-90} width={110} height={90} rx={14} fill={A.hex} /><Tx x={-54} y={-26} s={58} cor={A.hex}>5 min</Tx><Tx x={-196} y={76} s={54} cor="#F4F4F2">agora</Tx><rect x={-284} y={100} width={Math.max(110, 568 * q)} height={90} rx={14} fill={DS.cor.alerta.hex} />{q > 0.9 ? <Tx y={165} s={62} cor={INK}>3 dias</Tx> : null}</g>;
/** Não mande imóvel, ligue: `n` 0–1, `g` pulsa. */
export const Lgu: React.FC<{ n: number; g: number }> = ({ n, g }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{n > 0 ? <g><circle r={150 + 26 * g} fill="none" stroke={A.hex} strokeWidth={13} opacity={1 - g} /><circle r={146} fill={A.hex} /><path d="M-66 -74 Q-92 -50 -72 0 Q-44 62 18 84 Q62 96 80 64 L42 26 L10 44 Q-22 26 -34 -12 L-12 -38 L-38 -84 Z" fill="#F4F4F2" strokeWidth={11} /></g> : <g>{[-180, 0, 180].map((x) => <g key={x} transform={`translate(${x} 0)`}><path d="M-64 90 V-20 L0 -84 L64 -20 V90 Z" fill="#C9CDD4" /><rect x={-20} y={28} width={40} height={62} fill="#59606E" strokeWidth={8} /></g>)}<path d="M-270 130 L270 -130" stroke={INK} strokeWidth={46} /><path d="M-270 130 L270 -130" stroke={DS.cor.alerta.hex} strokeWidth={24} /></g>}</g>;
/** A mensagem chega antes da hora: `q` 0–1. */
export const Fnl: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Clk x={130} y={0} s={1.06} h={22} k={A.hex} /><g transform={`translate(${-330 + 160 * q} 0)`} opacity={q > 0.02 ? 1 : 0}><rect x={-104} y={-74} width={208} height={148} rx={18} fill="#F4F4F2" /><path d="M-104 -60 L0 26 L104 -60" fill="none" strokeWidth={14} /></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_manda - 0.7;
  const t3 = c.p_seguinte - 0.9;
  const t4 = c.v_demora - 0.7;
  const t5 = c.a_cinco - 1.1;
  const t6 = c.a_paz - 1.2;
  const t7 = c.a_programe - 2.4;
  const t8 = c.a_pergunta - 0.5;
  const t9 = c.a_onibus - 2.2;
  const t10 = c.a_ritmo - 1.3;
  const t11 = c.a_ligue - 2.3;
  const t12 = c.a_duvida - 0.5;
  const t13 = c.d_resposta - 0.8;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 horas", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_conversa, c.h_horas], punch: [{ at: c.h_conversa, s: 1.0 }, { at: c.h_horas, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cnv n={t > c.h_horas - 0.5 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="SÓ AS HORAS" cor="green" size={92} />,
    },
    {
      id: "2 dia", a: t2, b: t3, clima: "dados", vin: 0.8, push: 0.015, hits: [c.t_manda, c.t_responde], punch: [{ at: c.t_manda, s: 1.0 }, { at: c.t_responde, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dia n={(t > c.t_manda - 0.2 ? 1 : 0) + (t > c.t_responde - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="TODO DIA IGUAL" size={78} />,
    },
    {
      id: "3 reclama", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_seguinte, c.p_reclama], punch: [{ at: c.p_seguinte, s: 1.0 }, { at: c.p_reclama, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t3 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={84}>Esse cliente</Tx><Tx y={80} s={84}>demora demais!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="DE NOVO, ÀS NOVE" cor="red" size={70} />,
    },
    {
      id: "4 horario", a: t4, b: t5, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.v_demora, c.v_horario], punch: [{ at: c.v_demora, s: 1.0 }, { at: c.v_horario, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Hrr q={prog(t, c.v_horario - 0.4, 0.6, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="ELE TEM HORÁRIO" cor="green" size={74} />,
    },
    {
      id: "5 cinco", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_cinco, c.a_cinco + 1.5], punch: [{ at: c.a_cinco, s: 1.0 }, { at: c.a_cinco + 1.5, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cin n={Math.max(0, Math.min(5, 1 + Math.floor((t - c.a_cinco + 0.2) / 0.35)))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="CINCO RESPOSTAS" size={72} />,
    },
    {
      id: "6 sofa", a: t6, b: t7, clima: "memoria", vin: 0.8, push: 0.015, hits: [c.a_paz, c.a_sofa], punch: [{ at: c.a_paz, s: 1.0 }, { at: c.a_sofa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sfa n={t > c.a_sofa + 0.5 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.84} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="A HORA DA PAZ" cor="green" size={84} />,
    },
    {
      id: "7 programe", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_programe - 1.6, c.a_programe], punch: [{ at: c.a_programe - 1.6, s: 1.0 }, { at: c.a_programe, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prg n={t > c.a_programe - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="PROGRAME" cor="green" size={112} />,
    },
    {
      id: "8 uma", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_pergunta], punch: [{ at: c.a_pergunta, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t8 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={96}>Sábado ou</Tx><Tx y={80} s={96}>domingo?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="UMA PERGUNTA SÓ" size={70} />,
    },
    {
      id: "9 onibus", a: t9, b: t10, clima: "evento", vin: 0.8, push: 0.015, hits: [c.a_onibus, c.a_foto], punch: [{ at: c.a_onibus, s: 1.0 }, { at: c.a_foto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Bus n={t > c.a_foto - 0.2 ? 1 : 0} g={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="ÀS SETE? FOTO" size={84} />,
    },
    {
      id: "10 ritmo", a: t10, b: t11, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_ritmo, c.a_dias], punch: [{ at: c.a_ritmo, s: 1.0 }, { at: c.a_dias, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rtm q={prog(t, c.a_dias - 1.0, 0.9, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="O RITMO MUDOU" cor="red" size={84} />,
    },
    {
      id: "11 ligue", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_ligue - 1.4, c.a_ligue], punch: [{ at: c.a_ligue - 1.4, s: 1.0 }, { at: c.a_ligue, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lgu n={t > c.a_ligue - 0.2 ? 1 : 0} g={(t * 1.2) % 1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="AGORA, LIGUE" cor="green" size={88} />,
    },
    {
      id: "12 melhor", a: t12, b: t13, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.a_duvida, c.a_melhor], punch: [{ at: c.a_duvida, s: 1.0 }, { at: c.a_melhor, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t12 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={84}>Qual é a melhor</Tx><Tx y={80} s={84}>hora para você?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t12, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="NA DÚVIDA" size={104} />,
    },
    {
      id: "13 antes", a: t13, b: tFim, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_resposta, c.d_antes], punch: [{ at: c.d_resposta, s: 1.0 }, { at: c.d_antes, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl q={prog(t, c.d_antes - 1.0, 0.8, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="CHEGUE ANTES" cor="green" size={88} />,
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
