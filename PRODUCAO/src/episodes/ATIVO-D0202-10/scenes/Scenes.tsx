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
 * ATIVO-D0202-10 — "Aqui pega celular?" (grade 02/02/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * O cliente de braço erguido → "alô?" no quarto dos fundos → era o escritório dele → a ligação andando pela casa → o canto que falha, dito antes.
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
/** Celular grande com barras de sinal (0 a 4) e um texto. */
export const Sinal: React.FC<{ n: number; txt: string; ruim?: boolean }> = ({ n, txt, ruim = false }) => <g stroke={INK} strokeWidth={14} strokeLinejoin="round"><rect x={-360} y={-200} width={720} height={400} rx={46} fill="#3A4A60" /><rect x={-326} y={-168} width={652} height={336} rx={26} fill="#F4F4F2" /><g transform="translate(-10 40)">{[0, 1, 2, 3].map((i) => <rect key={i} x={-280 + i * 62} y={-10 - i * 44} width={46} height={54 + i * 44} rx={9} fill={i < n ? (ruim ? DS.cor.alerta.fundo : A.hex) : "#C9CDD4"} strokeWidth={8} />)}</g><Tx x={140} y={30} s={txt.length > 6 ? 74 : 92} cor={ruim ? DS.cor.alerta.fundo : INK}>{txt}</Tx></g>;
/** Planta com cinco cômodos: `k` = quantos já testados, `falha` marca os fundos. */
export const Casa5: React.FC<{ k: number; falha?: number; mesa?: number }> = ({ k, falha = 0, mesa = 0 }) => { const R: [string, number, number, number, number][] = [["sala", -370, -205, 370, 205], ["cozinha", 0, -205, 370, 205], ["quarto", -370, 0, 250, 205], ["banho", -120, 0, 220, 205], ["fundos", 100, 0, 270, 205]]; return <g stroke={INK} strokeWidth={13} strokeLinejoin="round">{R.map(([n, x, y, w, h], i) => { const on = k > i, ruim = i === 4 && falha > 0.5; return <g key={n}><rect x={x} y={y} width={w} height={h} fill={ruim ? DS.cor.alerta.fundo : on ? A.hex : "#F4F4F2"} /><Tx x={x + w / 2} y={y + (mesa > 0.5 && i === 4 ? 60 : h / 2 + 18)} s={52} cor={ruim ? "#F4F4F2" : on ? DS.cor.acento.ink : INK}>{n}</Tx></g>; })}{mesa > 0.02 ? <g transform="translate(235 130)" opacity={mesa}><path d="M-84 20 H84 M-64 20 V62 M64 20 V62" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" /><rect x={-44} y={-42} width={88} height={56} rx={8} fill="#F4F4F2" strokeWidth={9} /></g> : null}</g>; };
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_braco - 0.7;
  const t3 = c.t_sala - 0.5;
  const t4 = c.t_corredor - 0.3;
  const t5 = c.t_fundos - 0.7;
  const t6 = c.t_caiu - 0.1;
  const t7 = c.p_operadora - 1.4;
  const t8 = c.p_parede - 2.0;
  const t9 = c.v_escritorio - 1.5;
  const t10 = c.v_trabalha - 0.4;
  const t11 = c.a_antes - 0.9;
  const t12 = c.a_colega - 0.4;
  const t13 = c.a_sala - 0.3;
  const t14 = c.a_anote - 0.15;
  const t15 = c.a_porteiro - 1.2;
  const t16 = c.a_internet - 0.6;
  const t17 = c.a_canto - 0.6;
  const t18 = c.a_resolve - 2.2;
  const t19 = c.a_resolve - 0.7;
  const t20 = c.d_quarto - 0.8;
  const t21 = c.d_trabalhar - 1.3;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 aqui pega", a: 0, b: t2, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.h_celular], punch: [{ at: c.h_celular, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={0.02} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={112}>Aqui pega</Tx><Tx y={80} s={112}>celular?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.02} v={CLI} seed={2} humor="neutro" olhar={0} fala braco={168} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="O CLIENTE PERGUNTOU" size={54} />,
    },
    {
      id: "2 braço erguido", a: t2, b: t3, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_braco], punch: [{ at: c.h_braco, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Sinal n={2 + Math.round(1 + Math.sin(t * 5))} txt="sinal…" /></g><Personagem t={t} x={540} y={FLOOR} s={0.96} v={CLI} seed={2} humor="neutro" olhar={0.7 * Math.sin(t * 2.5)} braco={168 + 6 * Math.sin(t * 6)} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="NO MEIO DA SALA" size={60} />,
    },
    {
      id: "3 na sala", a: t3, b: t4, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.t_sala], punch: [{ at: c.t_sala, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Sinal n={4} txt="sala" /></g><Personagem t={t} x={540} y={FLOOR} s={0.96} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="PEGOU" cor="green" size={68} />,
    },
    {
      id: "4 no corredor", a: t4, b: t5, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.t_corredor], punch: [{ at: c.t_corredor, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Sinal n={3} txt="corredor" /></g><Personagem t={t} x={540} y={FLOOR} s={0.96} v={CLI} seed={2} humor="feliz" olhar={0.5} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="PEGOU" cor="green" size={68} />,
    },
    {
      id: "5 alô", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_fundos], punch: [{ at: c.t_fundos, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t5} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={41} s={124}>Alô? Alô?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="espanto" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="QUARTO DOS FUNDOS" size={58} />,
    },
    {
      id: "6 caiu", a: t6, b: t7, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_caiu], punch: [{ at: c.t_caiu, s: 1.08 }],
      svg: (t) => (<><g transform="translate(540 630)"><Sinal n={0} txt="CAIU" ruim /></g><Personagem t={t} x={540} y={FLOOR} s={0.96} v={CLI} seed={2} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="SEM SINAL" cor="red" size={66} />,
      flash: c.t_caiu,
    },
    {
      id: "7 operadora", a: t7, b: t8, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_operadora], punch: [{ at: c.p_operadora, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t7} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={100}>Deve ser</Tx><Tx y={80} s={100}>a operadora…</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0.4} fala braco={130} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="E VOCÊ:" size={60} />,
    },
    {
      id: "8 parede", a: t8, b: t9, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_parede], punch: [{ at: c.p_parede, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Casa5 k={0} falha={1} /></g><Personagem t={t} x={360} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0.8} /><Personagem t={t} x={740} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={-0.8} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="ELE NEM RESPONDEU" size={56} />,
    },
    {
      id: "9 escritório", a: t9, b: t10, clima: "evento", vin: 0.8, push: 0.015, hits: [c.v_escritorio], punch: [{ at: c.v_escritorio, s: 1.07 }],
      svg: (t) => (<><g transform="translate(540 630)"><Casa5 k={0} falha={1} mesa={prog(t, c.v_escritorio - 0.3, 0.25)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="ERA O ESCRITÓRIO" cor="red" size={60} />,
    },
    {
      id: "10 oito horas", a: t10, b: t11, clima: "evento", vin: 0.8, push: 0.015, hits: [c.v_trabalha, c.v_reuniao], punch: [{ at: c.v_trabalha, s: 1.02 }, { at: c.v_reuniao, s: 1.02 }],
      svg: (t) => (<><Pop t={t} at={t10} x={540} y={610}><g transform="scale(0.98)"><Cartao k="8 HORAS POR DIA" on={false} s={78} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="ELE TRABALHA ALI" size={58} />,
    },
    {
      id: "11 teste antes", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_antes], punch: [{ at: c.a_antes, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={610}><g transform="scale(0.98)"><Cartao k="TESTE ANTES" on={true} s={100} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.02} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t11, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="5 MINUTOS" cor="green" size={62} />,
    },
    {
      id: "12 colega", a: t12, b: t13, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_colega], punch: [{ at: c.a_colega, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={29} s={88}>Tá me ouvindo?</Tx></Balao></Pop><Personagem t={t} x={330} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} fala braco={150} /><Personagem t={t} x={770} y={FLOOR} s={0.9} v={CLI} seed={5} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="LIGUE PARA UM COLEGA" cor="green" size={54} />,
    },
    {
      id: "13 andando", a: t13, b: t14, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_sala], punch: [{ at: c.a_sala, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Casa5 k={Math.floor(prog(t, c.a_sala - 0.1, 1.3, ease.linear) * 4.01)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.8 * Math.sin(t * 3)} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="ANDE FALANDO" cor="green" size={62} />,
    },
    {
      id: "14 anote", a: t14, b: t15, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_anote], punch: [{ at: c.a_anote, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Casa5 k={4} falha={prog(t, c.a_anote + 0.4, 0.15)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={120} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="ANOTE ONDE FALHA" cor="green" size={58} />,
    },
    {
      id: "15 porteiro", a: t15, b: t16, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_porteiro], punch: [{ at: c.a_porteiro, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t15} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={98}>Qual internet</Tx><Tx y={80} s={98}>atende aqui?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.4} fala braco={130} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="PERGUNTE AO PORTEIRO" cor="green" size={54} />,
    },
    {
      id: "16 empresas", a: t16, b: t17, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_internet], punch: [{ at: c.a_internet, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t16} x={540} y={610}><g transform="scale(0.98)"><Cartao k="INTERNET NO PRÉDIO" on={true} s={64} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="ANOTE OS NOMES" cor="green" size={60} />,
    },
    {
      id: "17 canto falhar", a: t17, b: t18, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_canto], punch: [{ at: c.a_canto, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Casa5 k={4} falha={1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t17 + 0.02} texto="UM CANTO FALHOU?" size={58} />,
    },
    {
      id: "18 conte você", a: t18, b: t19, clima: "solucao", vin: 0.8, push: 0.015, hits: [t18 + 0.5], punch: [{ at: t18 + 0.5, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t18} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={108}>Aqui o sinal</Tx><Tx y={80} s={108}>é fraco.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.4} fala braco={130} /></>),
      selo: (t) => <Selo t={t} at={t18 + 0.02} texto="CONTE VOCÊ" cor="green" size={64} />,
    },
    {
      id: "19 com internet", a: t19, b: t20, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_resolve], punch: [{ at: c.a_resolve, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t19} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={94}>Com internet,</Tx><Tx y={80} s={94}>resolve.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.4} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t19 + 0.02} texto="E DÊ A SAÍDA" cor="green" size={62} />,
    },
    {
      id: "20 procurava", a: t20, b: t21, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.d_quarto], punch: [{ at: c.d_quarto, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Casa5 k={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={CLI} seed={2} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t20 + 0.02} texto="ELE QUERIA UM QUARTO" size={54} />,
    },
    {
      id: "21 trabalhar", a: t21, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_trabalhar], punch: [{ at: c.d_trabalhar, s: 1.03 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 630)"><Casa5 k={5} mesa={1} /></g><Personagem t={t} x={360} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={160} /><Personagem t={t} x={740} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t21 + 0.02} texto="LUGAR PARA TRABALHAR" cor="green" size={56} />,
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
