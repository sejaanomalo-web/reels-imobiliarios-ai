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
 * ATIVO-D0125-10 — "A flor das sete da manhã" (grade 25/01/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * O cartão de flor às sete → trinta flores e nada do apartamento → o joinha → as duas leituras → bom dia com pergunta leve →
 * os dois caminhos → a conversa já está aberta. Situação ilustrativa e bem-humorada.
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
const RED = DS.cor.alerta.fundo;
const X: React.FC<{ p: number; w?: number; h?: number }> = ({ p, w = 150, h = 130 }) => p < 0.02 ? null : <g fill="none" strokeLinecap="round">{[[INK, 46], [RED, 28]].map(([cor, e]) => <path key={String(cor)} d={`M${-w} ${-h} L${-w + 2 * w * p} ${-h + 2 * h * p} M${w} ${-h} L${w - 2 * w * p} ${-h + 2 * h * p}`} stroke={String(cor)} strokeWidth={Number(e)} />)}</g>;
/** Celular de frente com a conversa; `pts` = pontinhos (0–1), `msg` = linhas do balão. */
const Cel: React.FC<{ t: number; pts?: number; msg?: string[]; fs?: number; verde?: boolean; st?: string }> = ({ t, pts = 0, msg, fs = 60, verde = false, st = "" }) => <g stroke={INK} strokeWidth={14} strokeLinejoin="round"><rect x={-400} y={-225} width={800} height={450} rx={60} fill="#22252C" /><rect x={-366} y={-192} width={732} height={384} rx={34} fill="#3A4A60" strokeWidth={8} /><path d="M-366 -110 H366" strokeWidth={6} /><circle cx={-310} cy={-150} r={24} fill="#C9CDD4" strokeWidth={6} /><text x={-268} y={-136} fontFamily={F.sans} fontWeight={700} fontSize={42} fill="#F4F4F2" strokeWidth={0}>Cliente</text>{st ? <text x={340} y={-136} textAnchor="end" fontFamily={F.sans} fontWeight={700} fontSize={38} fill={pts > 0.5 ? A.hex : "#C9CDD4"} strokeWidth={0}>{st}</text> : null}
  {pts > 0.02 ? <g opacity={pts} transform="translate(0 45)"><rect x={-200} y={-80} width={400} height={160} rx={70} fill="#F4F4F2" strokeWidth={10} />{[0, 1, 2].map((i) => <circle key={i} cx={-96 + i * 96} cy={-26 * Math.max(0, Math.sin(t * 7 - i * 0.9))} r={28} fill="#22252C" strokeWidth={0} />)}</g> : null}
  {msg ? <g transform="translate(0 45)"><rect x={-345} y={-122} width={690} height={244} rx={34} fill={verde ? A.hex : "#F4F4F2"} strokeWidth={10} />{msg.map((m, i) => <Tx key={i} y={(i - (msg.length - 1) / 2) * fs * 1.22 + fs * 0.35} s={fs} cor={verde ? DS.cor.acento.ink : INK}>{m}</Tx>)}</g> : null}
</g>;
/** Relógio de ponteiros; `h` em horas. */
const Hora: React.FC<{ h: number }> = ({ h }) => <g stroke={INK} strokeWidth={14}><circle r={150} fill="#F4F4F2" />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M0 -128 V-108" transform={`rotate(${i * 30})`} strokeWidth={10} />)}<path d="M0 0 V-68" transform={`rotate(${h * 30})`} strokeWidth={20} strokeLinecap="round" /><path d="M0 0 V-104" transform={`rotate(${h * 360})`} strokeWidth={12} strokeLinecap="round" /></g>;
/** Flor de seis pétalas (raio ~150). */
export const Flor: React.FC<{ verde?: boolean }> = ({ verde = false }) => <g stroke={INK} strokeWidth={12} strokeLinejoin="round"><path d="M0 40 C10 120 -10 180 0 250 M0 190 C50 140 90 150 110 170 C80 200 40 210 0 190" fill={A.hex} />{[0, 60, 120, 180, 240, 300].map((r) => <ellipse key={r} cx={0} cy={-78} rx={48} ry={66} fill={verde ? A.hex : "#F4F4F2"} transform={`rotate(${r})`} />)}<circle r={42} fill={verde ? "#F4F4F2" : "#8E9096"} /></g>;
/** Cartão de bom dia (460 × 460). */
export const Bom: React.FC<{ s?: number; txt?: boolean }> = ({ s = 1, txt = true }) => <g transform={`scale(${s})`}><rect x={-250} y={-250} width={500} height={500} rx={34} fill="#3A4A60" stroke={INK} strokeWidth={14} /><g transform={`translate(0 ${txt ? -70 : 0}) scale(${txt ? 0.82 : 1.05})`}><Flor /></g>{txt ? <><rect x={-250} y={120} width={500} height={130} fill="#F4F4F2" stroke={INK} strokeWidth={14} /><Tx y={210} s={74} cor={INK}>Bom dia!</Tx></> : null}</g>;
const Joia: React.FC = () => <g stroke={INK} strokeWidth={14} strokeLinejoin="round"><rect x={-130} y={-10} width={80} height={170} rx={14} fill="#3A4A60" /><path d="M-50 0 L0 -130 Q14 -160 44 -146 Q70 -132 58 -90 L38 -26 H120 Q156 -22 150 14 L128 128 Q120 160 86 160 H-50 Z" fill={DS.apoio.pele[0]} /></g>;
const Prt: React.FC<{ ab: number }> = ({ ab }) => <g stroke={INK} strokeWidth={14} strokeLinejoin="round"><rect x={-235} y={-1010} width={470} height={1010} rx={10} fill="#8E9096" /><rect x={-190} y={-965} width={380} height={965} fill={ab > 0.1 ? DS.cor.acento.deep : "#22252C"} /><g transform={`translate(-190 0) skewY(${-7 * ab}) scale(${1 - 0.72 * ab} 1)`}><rect x={0} y={-965} width={380} height={965} fill="#59606E" /><circle cx={330} cy={-470} r={22} fill="#F4F4F2" /></g></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_flor - 0.3;
  const t3 = c.t_novembro - 1.2;
  const t4 = c.t_manda - 0.6;
  const t5 = c.t_apartamento - 0.6;
  const t6 = c.p_joinha - 0.9;
  const t7 = c.p_proxima - 0.3;
  const t8 = c.v_agenda - 1.4;
  const t9 = c.v_jeito - 0.8;
  const t10 = c.a_devolva - 0.35;
  const t11 = c.a_casa - 0.75;
  const t12 = c.a_sim - 0.9;
  const t13 = c.a_faltando - 0.7;
  const t14 = c.a_nao - 1.0;
  const t15 = c.a_anote - 0.1;
  const t16 = c.a_paz - 0.9;
  const t17 = c.d_aberta - 0.9;
  const t18 = c.d_entrar - 0.7;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 sete da manhã", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_sete], punch: [{ at: c.h_sete, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={-0.3} x={540} y={620}><g transform={`rotate(${7 * Math.sin(t * 34)})`}><Hora h={7} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="SETE DA MANHÃ" size={58} />,
    },
    {
      id: "2 a flor", a: t2, b: t3, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_flor, c.h_lindo], punch: [{ at: c.h_flor, s: 1.06 }, { at: c.h_lindo, s: 1.06 }],
      svg: (t) => (<><Pop t={t} at={t2} x={540} y={665}><Bom s={0.84} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.96} v={CLI} seed={2} humor="feliz" olhar={0} braco={gesto(t, t2, 10, 150)} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="DO SEU CLIENTE" size={54} />,
    },
    {
      id: "3 novembro", a: t3, b: t4, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_novembro], punch: [{ at: c.t_novembro, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={600}><g transform="scale(0.86)"><Cartao k="NOVEMBRO" on={false} s={100} /></g></Pop><Personagem t={t} x={300} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={130} /><Personagem t={t} x={800} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.4} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="A VISITA FOI EM" size={54} />,
    },
    {
      id: "4 todo dia", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_manda], punch: [{ at: c.t_manda, s: 1.05 }],
      svg: (t) => (<>{Array.from({ length: 10 }, (_, i) => { const p = prog(t, t4 + 0.05 + i * 0.1, 0.22, ease.out); return p < 0.02 ? null : <g key={i} transform={`translate(${170 + (i % 5) * 185} ${530 + Math.floor(i / 5) * 195}) scale(${p * 0.35}) rotate(${(i % 3 - 1) * 6})`}><Bom txt={false} /></g>; })}<Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0.8 * Math.sin(t * 5)} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="TODO DIA, UMA FLOR" size={54} />,
    },
    {
      id: "5 do apartamento nada", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_apartamento], punch: [{ at: c.t_apartamento, s: 1.07 }],
      svg: (t) => (<><Pop t={t} at={t5} x={540} y={650}><Cel t={t} msg={["E o apartamento?"]} fs={76} /></Pop><g transform="translate(540 700)"><X p={prog(t, c.t_apartamento + 0.35, 0.3)} w={320} h={95} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="NEM UMA PALAVRA" cor="red" size={58} />,
      flash: c.t_apartamento + 0.35,
    },
    {
      id: "6 joinha", a: t6, b: t7, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_joinha], punch: [{ at: c.p_joinha, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={c.p_joinha - 0.3} x={540} y={625}><g transform="scale(1.15)"><Joia /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="VOCÊ RESPONDE" size={58} />,
    },
    {
      id: "7 até a próxima", a: t7, b: t8, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.p_proxima], punch: [{ at: c.p_proxima, s: 1.05 }],
      svg: (t) => (<><g transform={`translate(${540 - 460 * prog(t, t7, 0.5, ease.inOut)} 640)`}><Bom s={0.72} /></g><g transform={`translate(${1100 - 560 * prog(t, t7, 0.5, ease.inOut)} 640)`}><Bom s={0.72} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.6} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="AMANHÃ TEM MAIS" size={56} />,
    },
    {
      id: "8 agenda inteira", a: t8, b: t9, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.v_agenda], punch: [{ at: c.v_agenda, s: 1.04 }],
      svg: (t) => (<>{[0, 1, 2, 3, 4, 5].map((i) => { const x = 190 + (i % 3) * 350, y = 545 + Math.floor(i / 3) * 210, p = prog(t, t8 + 0.1 * i, 0.25, ease.out); return <g key={i} transform={`translate(${x} ${y}) scale(${Math.max(0.01, 0.88 * p)})`} stroke={INK} strokeWidth={12}><rect x={-150} y={-84} width={300} height={168} rx={30} fill="#F4F4F2" /><circle cx={-84} cy={-18} r={30} fill="#8E9096" /><path d="M-134 58 Q-84 -6 -34 58" fill="#8E9096" /><g transform="translate(72 -14) scale(0.4)"><Flor /></g></g>; })}<Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="PRA AGENDA INTEIRA?" size={50} />,
    },
    {
      id: "9 ainda aqui", a: t9, b: t10, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.v_jeito], punch: [{ at: c.v_jeito, s: 1.06 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={620}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Ainda estou</Tx><Tx y={80} s={92}>por aqui.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="neutro" olhar={0.4} braco={110} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="OU O JEITO DELE?" cor="green" size={54} />,
    },
    {
      id: "10 devolva", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_devolva], punch: [{ at: c.a_devolva, s: 1.05 }],
      svg: (t) => (<><g transform="translate(300 650)"><Bom s={0.66} /></g><g transform={`translate(${540 + 240 * prog(t, t10 + 0.1, 0.4, ease.out)} 650) scale(0.86)`}>{prog(t, t10 + 0.1, 0.2) > 0.1 ? <><rect x={-190} y={-150} width={380} height={300} rx={40} fill={A.hex} stroke={INK} strokeWidth={14} /><Tx y={-14} s={84} cor={DS.cor.acento.ink}>Bom</Tx><Tx y={80} s={84} cor={DS.cor.acento.ink}>dia!</Tx></> : null}</g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t10, 10, 140)} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="DEVOLVA" cor="green" size={62} />,
    },
    {
      id: "11 a pergunta", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_casa, c.a_planos], punch: [{ at: c.a_casa, s: 1.05 }, { at: c.a_planos, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={650}><Cel t={t} msg={["E a casa nova, ainda", "está nos planos?"]} fs={62} verde /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="E EMENDE" cor="green" size={62} />,
      flash: c.a_casa - 0.1,
    },
    {
      id: "12 sim", a: t12, b: t13, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_sim], punch: [{ at: c.a_sim, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={c.a_sim - 0.3} x={540} y={600}><g transform="scale(0.8)"><Cartao k="SIM!" on={true} s={140} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="feliz" olhar={0} braco={gesto(t, t12 + 0.3, 10, 150)} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="SE ELE DISSER" cor="green" size={58} />,
    },
    {
      id: "13 o que falta", a: t13, b: t14, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_faltando], punch: [{ at: c.a_faltando, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t13} x={540} y={620}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>O que está</Tx><Tx y={80} s={92}>faltando?</Tx></Balao></Pop><Personagem t={t} x={290} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} fala /><Personagem t={t} x={800} y={FLOOR} s={0.94} v={CLI} seed={2} humor="neutro" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="PERGUNTE" cor="green" size={62} />,
    },
    {
      id: "14 agora não", a: t14, b: t15, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.a_nao], punch: [{ at: c.a_nao, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t14} x={540} y={600}><g transform="scale(0.86)"><Cartao k="AGORA NÃO" on={false} s={100} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.98} v={CLI} seed={2} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="SE ELE DISSER" size={58} />,
    },
    {
      id: "15 anote", a: t15, b: t16, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_anote], punch: [{ at: c.a_anote, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t15} x={540} y={640}><g stroke={INK} strokeWidth={13}><rect x={-300} y={-190} width={600} height={400} rx={28} fill="#F4F4F2" /><rect x={-300} y={-190} width={600} height={120} rx={28} fill={A.hex} /><path d="M-160 -236 V-182 M160 -236 V-182" strokeWidth={24} strokeLinecap="round" /></g><Tx y={-100} s={64} cor={DS.cor.acento.ink}>VOLTAR EM</Tx><Tx y={96} s={140} cor={INK}>MARÇO</Tx></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={110} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="ANOTE A DATA" cor="green" size={58} />,
      flash: c.a_anote + 0.1,
    },
    {
      id: "16 flor em paz", a: t16, b: t17, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_paz], punch: [{ at: c.a_paz, s: 1.05 }],
      svg: (t) => (<><g transform={`translate(540 600) rotate(${5 * Math.sin(t * 2)})`}><Flor verde /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="A FLOR EM PAZ" cor="green" size={58} />,
    },
    {
      id: "17 já aberta", a: t17, b: t18, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.d_aberta], punch: [{ at: c.d_aberta, s: 1.05 }],
      svg: (t) => (<><g transform={`translate(540 ${FLOOR})`}><Prt ab={prog(t, c.d_aberta - 0.2, 0.5, ease.out)} /></g><Personagem t={t} x={210} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0.7} /></>),
      selo: (t) => <Selo t={t} at={t17 + 0.02} texto="TODO DIA, ÀS SETE" cor="green" size={54} />,
      flash: c.d_aberta - 0.1,
    },
    {
      id: "18 entrar", a: t18, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_entrar], punch: [{ at: c.d_entrar, s: 1.05 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.7} /><g transform={`translate(540 ${FLOOR})`}><Prt ab={1} /></g><Personagem t={t} x={250 + 300 * prog(t, t18, 0.9, ease.inOut)} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.7} braco={gesto(t, t18, 10, 150)} /></>),
      selo: (t) => <Selo t={t} at={t18 + 0.02} texto="SÓ FALTA ENTRAR" cor="green" size={56} />,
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
