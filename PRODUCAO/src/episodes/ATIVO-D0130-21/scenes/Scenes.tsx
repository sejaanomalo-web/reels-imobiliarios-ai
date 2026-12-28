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
 * ATIVO-D0130-21 — "A partir de… quanto?" (grade 30/01/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * A placa de 300 mil → já foi → ele para de ouvir → o número ficou lá desde novembro → ainda existe? restam 2 ou sobe para 420 → o primeiro
 * degrau existe. Valores ilustrativos.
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
/** Placa do anúncio (780 × 380); `teia` põe a teia no canto. */
export const Placa: React.FC<{ n: string; cor?: "verde" | "clara" | "alerta"; nota?: string; teia?: number; s?: number }> = ({ n, cor = "clara", nota, teia = 0, s = 1 }) => { const v = cor === "verde"; return <g transform={`scale(${s})`} stroke={INK} strokeWidth={15} strokeLinejoin="round"><rect x={-390} y={-190} width={780} height={380} rx={34} fill={v ? A.hex : "#F4F4F2"} /><Tx y={-86} s={68} cor={v ? DS.cor.acento.ink : "#59606E"}>A PARTIR DE</Tx><Tx y={nota ? 48 : 78} s={nota ? 132 : 156} cor={v ? DS.cor.acento.ink : cor === "alerta" ? RED : INK}>{n}</Tx>{nota ? <Tx y={144} s={70} cor={v ? DS.cor.acento.ink : INK}>{nota}</Tx> : null}{teia > 0.02 ? <g opacity={teia} fill="none" stroke="#8E9096" strokeWidth={6} strokeLinecap="round"><path d="M390 -190 L190 -186 M390 -190 L236 -92 M390 -190 L300 -20 M390 -190 L386 10" />{[60, 110, 160].map((r) => <path key={r} d={`M${390 - r} -188 Q${390 - r * 0.72} ${-190 + r * 0.42} ${390 - r * 0.77} ${-190 + r * 0.49} Q${390 - r * 0.42} ${-190 + r * 0.72} ${390 - r * 0.4} ${-190 + r * 0.8} Q${390 - r * 0.14} ${-190 + r * 0.86} 388 ${-190 + r}`} />)}</g> : null}</g>; };
/** Anzol com a etiqueta pendurada. */
const Anzol: React.FC<{ t: number }> = ({ t }) => <g transform={`rotate(${4 * Math.sin(t * 2.6)} 0 -400)`} stroke={INK} strokeLinejoin="round" strokeLinecap="round"><path d="M0 -400 V-90" stroke="#C9CDD4" strokeWidth={9} fill="none" /><path d="M0 -90 V90 Q0 190 -90 180 Q-160 168 -150 96 L-196 130 M-150 96 L-120 146" fill="none" strokeWidth={42} /><path d="M0 -90 V90 Q0 190 -90 180 Q-160 168 -150 96 L-196 130 M-150 96 L-120 146" fill="none" stroke="#C9CDD4" strokeWidth={20} /><g transform="translate(150 40) rotate(-8)"><rect x={-130} y={-66} width={290} height={132} rx={22} fill="#F4F4F2" strokeWidth={13} /><Tx x={15} y={26} s={74} cor={RED}>300 mil</Tx></g></g>;
/** Folhinha do mês com carimbo. */
const Folhinha: React.FC<{ k: number }> = ({ k }) => <g stroke={INK} strokeWidth={14} strokeLinejoin="round"><rect x={-240} y={-190} width={480} height={390} rx={24} fill="#F4F4F2" /><path d="M-240 -90 V-166 Q-240 -190 -216 -190 H216 Q240 -190 240 -166 V-90 Z" fill={RED} /><Tx y={-114} s={70} cor="#F4F4F2">NOVEMBRO</Tx>{Array.from({ length: 15 }, (_, i) => <rect key={i} x={-196 + (i % 5) * 82} y={-60 + Math.floor(i / 5) * 78} width={62} height={56} rx={8} fill="#C9CDD4" strokeWidth={0} />)}{k > 0.02 ? <g transform={`rotate(-11) scale(${1.5 - 0.5 * k})`} opacity={k}><rect x={-230} y={-10} width={460} height={130} rx={18} fill="#F4F4F2" stroke={RED} strokeWidth={13} /><Tx y={88} s={92} cor={RED}>VENDIDA</Tx></g> : null}</g>;
/** Escada de preços; o primeiro degrau tem o número. */
const Escada: React.FC = () => <g stroke={INK} strokeWidth={13} strokeLinejoin="round">{[0, 1, 2].map((i) => <g key={i} transform={`translate(${i * 250} 0)`}><rect x={-125} y={-120 - i * 110} width={250} height={120 + i * 110} fill={i ? "#59606E" : A.hex} /><Tx y={-46 - i * 110} s={66} cor={i ? "#F4F4F2" : DS.cor.acento.ink}>{["420", "450", "480"][i]}</Tx></g>)}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_feliz - 1.0;
  const t3 = c.h_feliz + 0.5;
  const t4 = c.t_foi - 0.95;
  const t5 = c.t_quatrocentos - 0.75;
  const t6 = c.p_ouvir - 1.6;
  const t7 = c.p_vista - 0.85;
  const t8 = c.p_isca - 1.6;
  const t9 = c.v_maldade - 0.95;
  const t10 = c.v_novembro - 1.15;
  const t11 = c.v_numero - 0.45;
  const t12 = c.a_abra - 0.7;
  const t13 = c.a_existe - 1.3;
  const t14 = c.a_restam - 1.75;
  const t15 = Math.max(c.a_suba - 0.75, c.a_restam + 0.5);
  const t16 = c.a_menos - 1.0;
  const t17 = c.a_comeca - 1.35;
  const t18 = c.d_vale - 1.05;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 a placa", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_trezentos], punch: [{ at: c.h_trezentos, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={0.1} x={540} y={640}><Placa n="300 MIL" /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="NO SEU ANÚNCIO" size={58} />,
    },
    {
      id: "2 o telefone", a: t2, b: t3, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.h_feliz], punch: [{ at: c.h_feliz, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t2} x={540} y={610}><g transform="scale(0.98)"><Cartao k="ACHEI!" on={true} s={150} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.04} v={CLI} seed={2} humor="feliz" olhar={0} braco={165} bracoE={165} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="O CLIENTE LIGA" size={60} />,
    },
    {
      id: "3 quero esse", a: t3, b: t4, clima: "ganho", vin: 0.8, push: 0.015, hits: [t3 + 0.6], punch: [{ at: t3 + 0.6, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={110}>Eu quero o</Tx><Tx y={80} s={110}>de 300!</Tx></Balao></Pop><Personagem t={t} x={300} y={FLOOR} s={0.98} v={CLI} seed={2} humor="feliz" olhar={0.5} fala braco={150} /><Personagem t={t} x={800} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="FELIZ DA VIDA" size={60} />,
    },
    {
      id: "4 já foi", a: t4, b: t5, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_foi], punch: [{ at: c.t_foi, s: 1.08 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={112}>Ah… esse</Tx><Tx y={80} s={112}>já foi.</Tx></Balao></Pop><Personagem t={t} x={800} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={-0.5} fala braco={110} /><Personagem t={t} x={290} y={FLOOR} s={0.96} v={CLI} seed={2} humor="espanto" olhar={0.6} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="AÍ VOCÊ RESPONDE" cor="red" size={58} />,
      flash: c.t_foi,
    },
    {
      id: "5 tem o de 420", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_quatrocentos], punch: [{ at: c.t_quatrocentos, s: 1.07 }],
      svg: (t) => (<>{t < c.t_quatrocentos - 0.1 ? <g transform="translate(540 640)"><Placa n="300 MIL" /></g> : <g transform="translate(540 640)"><Placa n="420 MIL" cor="alerta" /></g>}<Personagem t={t} x={540} y={FLOOR} s={0.98} v={CLI} seed={2} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="TEM O DE…" cor="red" size={62} />,
      flash: c.t_quatrocentos,
    },
    {
      id: "6 para de ouvir", a: t6, b: t7, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_ouvir], punch: [{ at: c.p_ouvir, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={610}><g transform="scale(0.98)"><Cartao k="PAROU DE OUVIR" on={false} s={76} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.04} v={CLI} seed={2} humor="triste" olhar={0.9} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="NAQUELE SEGUNDO" cor="red" size={58} />,
    },
    {
      id: "7 vista, vaga, varanda", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.p_vista, c.p_vista + 0.7, c.p_vista + 1.4], punch: [{ at: c.p_vista, s: 1.02 }, { at: c.p_vista + 0.7, s: 1.02 }, { at: c.p_vista + 1.4, s: 1.02 }],
      svg: (t) => (<><Pop t={t} at={c.p_vista - 0.25} x={230} y={560}><g transform="scale(0.44)"><Cartao k="VISTA" on={false} s={176} /></g></Pop><Pop t={t} at={c.p_vista + 0.45} x={540} y={680}><g transform="scale(0.44)"><Cartao k="VAGA" on={false} s={190} /></g></Pop><Pop t={t} at={c.p_vista + 1.1} x={850} y={560}><g transform="scale(0.44)"><Cartao k="VARANDA" on={false} s={130} /></g></Pop><Personagem t={t} x={290} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} fala braco={150} /><Personagem t={t} x={800} y={FLOOR} s={0.94} v={CLI} seed={2} humor="triste" olhar={0.9} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="VOCÊ CONTINUA…" size={60} />,
    },
    {
      id: "8 a isca", a: t8, b: t9, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_isca], punch: [{ at: c.p_isca, s: 1.08 }],
      svg: (t) => (<><g transform="translate(560 620)"><Anzol t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="bravo" olhar={0} braco={110} bracoE={110} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="“CAÍ NUMA ISCA”" cor="red" size={60} />,
      flash: c.p_isca,
    },
    {
      id: "9 não é maldade", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_maldade], punch: [{ at: c.v_maldade, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={610}><g transform="scale(0.98)"><Cartao k="NÃO É MALDADE" on={false} s={80} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={110} bracoE={110} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="QUASE NUNCA" size={60} />,
    },
    {
      id: "10 novembro", a: t10, b: t11, clima: "evento", vin: 0.8, push: 0.015, hits: [c.v_novembro], punch: [{ at: c.v_novembro, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t10} x={540} y={650}><Folhinha k={prog(t, c.v_novembro - 0.5, 0.2)} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="A UNIDADE SAIU" size={60} />,
    },
    {
      id: "11 o número ficou", a: t11, b: t12, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.v_numero], punch: [{ at: c.v_numero, s: 1.06 }],
      svg: (t) => (<><g transform="translate(540 640)"><Placa n="300 MIL" teia={prog(t, t11 + 0.1, 0.5)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="E O NÚMERO FICOU" cor="red" size={58} />,
    },
    {
      id: "12 abra agora", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_abra], punch: [{ at: c.a_abra, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 640)"><Placa n="??? MIL" /></g><Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t12, 10, 150)} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="ABRA OS ANÚNCIOS" cor="green" size={58} />,
    },
    {
      id: "13 ainda existe", a: t13, b: t14, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.a_existe], punch: [{ at: c.a_existe, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t13} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={96}>Essa unidade</Tx><Tx y={80} s={96}>ainda existe?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="UMA PERGUNTA" cor="green" size={62} />,
    },
    {
      id: "14 restam duas", a: t14, b: t15, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_restam], punch: [{ at: c.a_restam, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 640)"><Placa n="300 MIL" cor="verde" nota={t > c.a_restam - 0.3 ? "restam 2" : undefined} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="EXISTE? QUANTAS?" cor="green" size={58} />,
    },
    {
      id: "15 suba o número", a: t15, b: t16, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_suba], punch: [{ at: c.a_suba, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 640)"><Placa n={t < c.a_suba + 0.3 ? "300 MIL" : "420 MIL"} cor={t < c.a_suba + 0.3 ? "alerta" : "verde"} nota={t < c.a_suba + 0.3 ? undefined : "disponível hoje"} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, c.a_suba, 12, 165)} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="NÃO EXISTE? SUBA" cor="green" size={58} />,
    },
    {
      id: "16 menos gente", a: t16, b: t17, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.a_menos], punch: [{ at: c.a_menos, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t16} x={540} y={610}><g transform="scale(0.98)"><Cartao k="MENOS LIGAÇÕES" on={false} s={76} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="VAI TER" size={62} />,
    },
    {
      id: "17 já sabe", a: t17, b: t18, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_comeca], punch: [{ at: c.a_comeca, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t17} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={96}>Vi que começa</Tx><Tx y={80} s={96}>em 420.</Tx></Balao></Pop><Personagem t={t} x={300} y={FLOOR} s={0.98} v={CLI} seed={2} humor="feliz" olhar={0.5} fala braco={150} /><Personagem t={t} x={800} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t17 + 0.02} texto="QUEM LIGA JÁ SABE" cor="green" size={58} />,
    },
    {
      id: "18 o primeiro degrau", a: t18, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_vale, c.d_comecar], punch: [{ at: c.d_vale, s: 1.02 }, { at: c.d_comecar, s: 1.02 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(300 860)"><Escada /></g><Personagem t={t} x={300} y={FLOOR} s={0.94} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={165} /><Personagem t={t} x={800} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.5} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t18 + 0.02} texto="DÁ PARA COMEÇAR" cor="green" size={60} />,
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
