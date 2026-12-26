import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { ease, prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, Carimbo, type Clima, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0123-10 — "Quarenta minutos de atraso" (grade 23/01/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * O relógio entre o corretor e o proprietário → a conversa que acabou → a visita corrida → faltou combinar até quando →
 * a mensagem da véspera com hora limite → atraso sim, espera sem fim não. Situação ilustrativa.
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
const PROP = { ...VIS.lider, terno: "#4F6A8C", sombraTerno: "#405878", gravata: undefined, cabeloTipo: "careca" as const };
const CLI = { ...VIS.comprador, cabeloTipo: "curto" as const, terno: "#6E7480", sombraTerno: "#59606E" };
const RED = DS.cor.alerta.fundo;
const X: React.FC<{ p: number; w?: number; h?: number }> = ({ p, w = 150, h = 130 }) => p < 0.02 ? null : <g fill="none" strokeLinecap="round">{[[INK, 46], [RED, 28]].map(([cor, e]) => <path key={String(cor)} d={`M${-w} ${-h} L${-w + 2 * w * p} ${-h + 2 * h * p} M${w} ${-h} L${w - 2 * w * p} ${-h + 2 * h * p}`} stroke={String(cor)} strokeWidth={Number(e)} />)}</g>;
/** Celular de frente com a conversa; `pts` = pontinhos (0–1), `msg` = linhas do balão. */
const Cel: React.FC<{ t: number; pts?: number; msg?: string[]; fs?: number; verde?: boolean; st?: string }> = ({ t, pts = 0, msg, fs = 60, verde = false, st = "" }) => <g stroke={INK} strokeWidth={14} strokeLinejoin="round"><rect x={-400} y={-225} width={800} height={450} rx={60} fill="#22252C" /><rect x={-366} y={-192} width={732} height={384} rx={34} fill="#3A4A60" strokeWidth={8} /><path d="M-366 -110 H366" strokeWidth={6} /><circle cx={-310} cy={-150} r={24} fill="#C9CDD4" strokeWidth={6} /><text x={-268} y={-136} fontFamily={F.sans} fontWeight={700} fontSize={42} fill="#F4F4F2" strokeWidth={0}>Cliente</text>{st ? <text x={340} y={-136} textAnchor="end" fontFamily={F.sans} fontWeight={700} fontSize={38} fill={pts > 0.5 ? A.hex : "#C9CDD4"} strokeWidth={0}>{st}</text> : null}
  {pts > 0.02 ? <g opacity={pts} transform="translate(0 45)"><rect x={-200} y={-80} width={400} height={160} rx={70} fill="#F4F4F2" strokeWidth={10} />{[0, 1, 2].map((i) => <circle key={i} cx={-96 + i * 96} cy={-26 * Math.max(0, Math.sin(t * 7 - i * 0.9))} r={28} fill="#22252C" strokeWidth={0} />)}</g> : null}
  {msg ? <g transform="translate(0 45)"><rect x={-345} y={-122} width={690} height={244} rx={34} fill={verde ? A.hex : "#F4F4F2"} strokeWidth={10} />{msg.map((m, i) => <Tx key={i} y={(i - (msg.length - 1) / 2) * fs * 1.22 + fs * 0.35} s={fs} cor={verde ? DS.cor.acento.ink : INK}>{m}</Tx>)}</g> : null}
</g>;
/** Relógio de parede: `m` = minutos de atraso. */
export const Relo: React.FC<{ m: number; s?: number; ok?: boolean }> = ({ m, s = 1, ok = false }) => <g transform={`scale(${s})`} stroke={INK} strokeLinecap="round"><circle r={196} fill="#F4F4F2" strokeWidth={16} /><path d={`M0 0 L${Math.sin((m / 60) * 6.283) * 176} ${-Math.cos((m / 60) * 6.283) * 176} A176 176 0 ${m > 30 ? 1 : 0} 0 0 -176 Z`} fill={ok ? A.hex : RED} fillOpacity={0.35} strokeWidth={0} />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M0 -170 V-148" strokeWidth={12} transform={`rotate(${i * 30})`} />)}<path d={`M0 0 L${136 * Math.sin((m / 60) * 6.283)} ${-136 * Math.cos((m / 60) * 6.283)}`} stroke={ok ? A.hex : RED} strokeWidth={20} /><path d="M0 0 V-90" strokeWidth={18} /><circle r={15} fill={INK} /><rect x={-112} y={62} width={224} height={78} rx={20} fill="#F4F4F2" strokeWidth={0} /><Tx y={122} s={62} cor={ok ? INK : RED}>{`${Math.round(m)} min`}</Tx></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_silencio - 0.45;
  const t3 = c.t_piso - 0.85;
  const t4 = c.t_tempo - 0.75;
  const t5 = c.t_chegando - 0.95;
  const t6 = c.p_chega - 0.4;
  const t7 = c.p_pressa - 0.85;
  const t8 = c.p_cinco - 0.9;
  const t9 = c.v_transito - 0.3;
  const t10 = c.a_vespera - 0.4;
  const t11 = c.a_quinze - 1.0;
  const t12 = c.a_ligo - 0.4;
  const t13 = c.a_avise - 0.25;
  const t14 = c.a_preso - 0.85;
  const t15 = c.d_acontece - 0.6;
  const t16 = c.d_fim - 0.95;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 quarenta minutos", a: 0, b: t2, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.h_quarenta, c.h_proprietario], punch: [{ at: c.h_quarenta, s: 1.05 }, { at: c.h_proprietario, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={-0.3} x={540} y={645}><Relo m={8 + 32 * prog(t, -0.2, 1.3, ease.out)} s={1.0} /></Pop><Personagem t={t} x={215} y={FLOOR} s={0.84} v={PROP} seed={5} humor="bravo" olhar={0.6} /><Personagem t={t} x={865} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="E O CLIENTE?" cor="red" size={56} />,
    },
    {
      id: "2 silêncio", a: t2, b: t3, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_silencio], punch: [{ at: c.h_silencio, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t2} x={540} y={620}><Balao w={420} h={270} t={t} bico={0}><Tx y={30} s={150}>. . .</Tx></Balao></Pop><Personagem t={t} x={215} y={FLOOR} s={0.84} v={PROP} seed={5} humor="neutro" olhar={-0.7} /><Personagem t={t} x={865} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0.7} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="SILÊNCIO" size={64} />,
    },
    {
      id: "3 o piso", a: t3, b: t4, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_piso], punch: [{ at: c.t_piso, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={620}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={84}>Que piso</Tx><Tx y={80} s={84}>bonito, hein?</Tx></Balao></Pop><Personagem t={t} x={215} y={FLOOR} s={0.84} v={PROP} seed={5} humor="neutro" olhar={0.6} /><Personagem t={t} x={865} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} fala braco={20} bracoE={-60} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="PUXANDO ASSUNTO" size={56} />,
    },
    {
      id: "4 o tempo", a: t4, b: t5, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_tempo], punch: [{ at: c.t_tempo, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={620}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={84}>Será que</Tx><Tx y={80} s={84}>chove hoje?</Tx></Balao></Pop><Personagem t={t} x={215} y={FLOOR} s={0.84} v={PROP} seed={5} humor="neutro" olhar={0.6} /><Personagem t={t} x={865} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} fala braco={20} bracoE={-90} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="PUXANDO ASSUNTO" size={56} />,
    },
    {
      id: "5 tô chegando", a: t5, b: t6, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_chegando], punch: [{ at: c.t_chegando, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t5} x={540} y={650}><Cel t={t} msg={["Tô chegando!"]} fs={92} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0.2} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="PELA TERCEIRA VEZ" size={56} />,
    },
    {
      id: "6 chegou", a: t6, b: t7, clima: "evento", vin: 0.8, push: 0.015, hits: [c.p_chega], punch: [{ at: c.p_chega, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={600}><Relo m={40} s={0.86} /></Pop><Personagem t={t} x={215} y={FLOOR} s={0.84} v={PROP} seed={5} humor="bravo" olhar={0.7} /><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.5} /><Personagem t={t} x={1200 - 335 * prog(t, t6, 0.45, ease.out)} y={FLOOR} s={0.84} v={CLI} seed={2} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="CHEGOU" size={56} />,
    },
    {
      id: "7 com pressa", a: t7, b: t8, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_pressa], punch: [{ at: c.p_pressa, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t7} x={540} y={620}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={84}>Tenho que</Tx><Tx y={80} s={84}>sair agora.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.98} v={PROP} seed={5} humor="bravo" olhar={0.2} braco={110} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="O PROPRIETÁRIO" cor="red" size={56} />,
    },
    {
      id: "8 cinco minutos", a: t8, b: t9, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_cinco], punch: [{ at: c.p_cinco, s: 1.08 }],
      svg: (t) => (<><Personagem t={t} x={300} y={FLOOR} s={0.9} v={CLI} seed={2} humor="espanto" olhar={0.5} /><Personagem t={t} x={780} y={FLOOR} s={0.9} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={-0.5} /></>),
      html: (t) => <Carimbo t={t} at={c.p_cinco - 0.12} x={540} y={640} texto="5 MIN" cor="white" size={190} rot={-6} />,
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="A VISITA INTEIRA" cor="red" size={56} />,
      flash: c.p_cinco,
    },
    {
      id: "9 até quando", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_transito, c.v_combinar], punch: [{ at: c.v_transito, s: 1.05 }, { at: c.v_combinar, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={540}><g transform="scale(0.72)"><Cartao k="TRÂNSITO" on={false} s={88} /></g></Pop><Pop t={t} at={c.v_combinar - 0.25} x={540} y={750}><g transform="scale(0.82)"><Cartao k="ATÉ QUANDO?" on={true} s={88} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.2} braco={gesto(t, c.v_combinar - 0.3, 10, 120)} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="O QUE FALTOU" cor="green" size={56} />,
    },
    {
      id: "10 na véspera", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_vespera, c.a_reservei], punch: [{ at: c.a_vespera, s: 1.05 }, { at: c.a_reservei, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t10} x={540} y={650}><Cel t={t} msg={["Reservei das 10h", "às 10h30."]} fs={76} verde /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={105 + 8 * Math.sin(t * 9)} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="NA VÉSPERA" cor="green" size={56} />,
    },
    {
      id: "11 o limite", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_quinze], punch: [{ at: c.a_quinze, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={630}><Relo m={15 * prog(t, t11 + 0.1, 0.6, ease.out)} s={1.05} ok /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, t11, 10, 130)} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="O LIMITE: 10H15" cor="green" size={56} />,
    },
    {
      id: "12 outro horário", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_ligo, c.a_horario], punch: [{ at: c.a_ligo, s: 1.05 }, { at: c.a_horario, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={650}><Cel t={t} msg={["Eu te ligo e a gente", "escolhe outra hora."]} fs={64} verde /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="PASSOU? VOCÊ LIGA" cor="green" size={56} />,
    },
    {
      id: "13 o mesmo combinado", a: t13, b: t14, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_avise], punch: [{ at: c.a_avise, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t13} x={540} y={630}><g transform="scale(0.95)"><Cartao k="MESMO COMBINADO" on={true} s={62} /></g></Pop><Personagem t={t} x={215} y={FLOOR} s={0.84} v={PROP} seed={5} humor="feliz" olhar={0.6} braco={120} /><Personagem t={t} x={865} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} braco={20} bracoE={-120} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="AVISE O PROPRIETÁRIO" cor="green" size={50} />,
    },
    {
      id: "14 ninguém preso", a: t14, b: t15, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_preso, c.a_bronca], punch: [{ at: c.a_preso, s: 1.05 }, { at: c.a_bronca, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t14} x={540} y={540}><g transform="scale(0.78)"><Cartao k="NINGUÉM PRESO" on={true} s={80} /></g></Pop><Pop t={t} at={c.a_bronca - 0.5} x={540} y={750}><g transform="scale(0.78)"><Cartao k="SEM BRONCA" on={true} s={88} /></g></Pop><Personagem t={t} x={215} y={FLOOR} s={0.84} v={PROP} seed={5} humor="feliz" olhar={0.6} /><Personagem t={t} x={865} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="MELHOR ASSIM" cor="green" size={56} />,
    },
    {
      id: "15 atraso acontece", a: t15, b: t16, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_acontece], punch: [{ at: c.d_acontece, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t15} x={540} y={620}><Relo m={12} s={0.95} ok /></Pop><Personagem t={t} x={300} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0.5} braco={150} /><Personagem t={t} x={780} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.5} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="ATRASO ACONTECE" size={56} />,
    },
    {
      id: "16 espera sem fim", a: t16, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_fim], punch: [{ at: c.d_fim, s: 1.05 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><Pop t={t} at={t16} x={540} y={630}><Relo m={40} s={0.95} /><X p={prog(t, c.d_fim - 0.15, 0.25)} w={210} h={190} /></Pop><Personagem t={t} x={250} y={FLOOR} s={0.86} v={PROP} seed={5} humor="feliz" olhar={0.5} braco={140} /><Personagem t={t} x={830} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.5} braco={20} bracoE={-140} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="ESPERA SEM FIM, NÃO" cor="green" size={54} />,
      flash: c.d_fim,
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
