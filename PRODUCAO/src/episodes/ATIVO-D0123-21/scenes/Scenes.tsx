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
 * ATIVO-D0123-21 — "O preço baixou. Quem precisa saber primeiro?" (grade 23/01/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * A etiqueta cai → o número novo no anúncio → quem já visitou e só parou no preço → a etiqueta velha na cabeça dela →
 * por escrito com o dono, procurar, mandar os dois valores → o não era para o preço. Valores ilustrativos.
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
const ELA = { ...VIS.comprador, terno: "#6E7480", sombraTerno: "#59606E", camisa: "#6E7480" };
const RED = DS.cor.alerta.fundo;
const X: React.FC<{ p: number; w?: number; h?: number }> = ({ p, w = 150, h = 130 }) => p < 0.02 ? null : <g fill="none" strokeLinecap="round">{[[INK, 46], [RED, 28]].map(([cor, e]) => <path key={String(cor)} d={`M${-w} ${-h} L${-w + 2 * w * p} ${-h + 2 * h * p} M${w} ${-h} L${w - 2 * w * p} ${-h + 2 * h * p}`} stroke={String(cor)} strokeWidth={Number(e)} />)}</g>;
/** Celular de frente com a conversa; `pts` = pontinhos (0–1), `msg` = linhas do balão. */
const Cel: React.FC<{ t: number; pts?: number; msg?: string[]; fs?: number; verde?: boolean; st?: string }> = ({ t, pts = 0, msg, fs = 60, verde = false, st = "" }) => <g stroke={INK} strokeWidth={14} strokeLinejoin="round"><rect x={-400} y={-225} width={800} height={450} rx={60} fill="#22252C" /><rect x={-366} y={-192} width={732} height={384} rx={34} fill="#3A4A60" strokeWidth={8} /><path d="M-366 -110 H366" strokeWidth={6} /><circle cx={-310} cy={-150} r={24} fill="#C9CDD4" strokeWidth={6} /><text x={-268} y={-136} fontFamily={F.sans} fontWeight={700} fontSize={42} fill="#F4F4F2" strokeWidth={0}>Quem visitou</text>{st ? <text x={340} y={-136} textAnchor="end" fontFamily={F.sans} fontWeight={700} fontSize={38} fill={pts > 0.5 ? A.hex : "#C9CDD4"} strokeWidth={0}>{st}</text> : null}
  {pts > 0.02 ? <g opacity={pts} transform="translate(0 45)"><rect x={-200} y={-80} width={400} height={160} rx={70} fill="#F4F4F2" strokeWidth={10} />{[0, 1, 2].map((i) => <circle key={i} cx={-96 + i * 96} cy={-26 * Math.max(0, Math.sin(t * 7 - i * 0.9))} r={28} fill="#22252C" strokeWidth={0} />)}</g> : null}
  {msg ? <g transform="translate(0 45)"><rect x={-345} y={-122} width={690} height={244} rx={34} fill={verde ? A.hex : "#F4F4F2"} strokeWidth={10} />{msg.map((m, i) => <Tx key={i} y={(i - (msg.length - 1) / 2) * fs * 1.22 + fs * 0.35} s={fs} cor={verde ? DS.cor.acento.ink : INK}>{m}</Tx>)}</g> : null}
</g>;
/** Papel com três linhas; cada `p` acende a linha. */
const Lista: React.FC<{ it: [string, number][] }> = ({ it }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round"><rect x={-370} y={-215} width={740} height={430} rx={24} fill="#F4F4F2" />{it.map(([k, p], i) => <g key={i} transform={`translate(0 ${-130 + i * 130})`}><rect x={-325} y={-42} width={84} height={84} rx={18} fill={p > 0.5 ? A.hex : "#F4F4F2"} strokeWidth={10} />{p > 0.5 ? <path d="M-306 0 L-288 20 L-258 -20" fill="none" stroke={DS.cor.acento.ink} strokeWidth={13} strokeLinecap="round" /> : null}<path d="M-205 46 H325" stroke="#C9CDD4" strokeWidth={8} />{p > 0.02 ? <text x={-205} y={26} fontFamily={F.sans} fontWeight={800} fontSize={66} fill={INK} strokeWidth={0} opacity={p}>{k}</text> : null}</g>)}</g>;
/** Etiqueta de preço; `nova` = verde; `rasga` separa as duas metades. */
export const Etq: React.FC<{ k: string; nova?: boolean; s?: number; rasga?: number }> = ({ k, nova = false, s = 1, rasga = 0 }) => <g transform={`scale(${s})`} stroke={INK} strokeWidth={14} strokeLinejoin="round">{rasga < 0.02 ? <><path d="M-300 0 L-200 -120 H290 A20 20 0 0 1 310 -100 V100 A20 20 0 0 1 290 120 H-200 Z" fill={nova ? A.hex : "#F4F4F2"} /><circle cx={-200} r={26} fill={INK} /><Tx x={62} y={40} s={112} cor={nova ? DS.cor.acento.ink : INK}>{k}</Tx></> : <><g transform={`translate(${-90 * rasga} ${40 * rasga}) rotate(${-14 * rasga})`}><path d="M-300 0 L-200 -120 H40 L10 -60 L50 -10 L6 50 L36 120 H-200 Z" fill="#C9CDD4" /><circle cx={-200} r={26} fill={INK} /></g><g transform={`translate(${90 * rasga} ${40 * rasga}) rotate(${14 * rasga})`}><path d="M40 -120 H290 A20 20 0 0 1 310 -100 V100 A20 20 0 0 1 290 120 H36 L6 50 L50 -10 L10 -60 Z" fill="#C9CDD4" /></g></>}</g>;
/** Papel com o novo valor; `p` desenha a assinatura do proprietário. */
const Papel: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={14} strokeLinejoin="round"><rect x={-260} y={-220} width={520} height={440} rx={22} fill="#F4F4F2" /><Tx y={-128} s={56} cor={INK}>NOVO VALOR</Tx><Tx y={-10} s={112} cor={INK}>490 mil</Tx><path d="M-190 150 H190" strokeWidth={7} /><path d="M-150 132 C-110 40 -90 160 -50 96 C-20 50 0 150 40 104 C70 70 100 130 160 92" fill="none" stroke={A.hex} strokeWidth={16} strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 1.01`} opacity={p > 0.02 ? 1 : 0} /></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_saber - 0.95;
  const t3 = c.t_numero - 0.75;
  const t4 = c.t_novo - 0.95;
  const t5 = c.p_la - 1.0;
  const t6 = c.p_sala - 0.95;
  const t7 = c.v_olhar - 1.1;
  const t8 = c.v_caro - 1.15;
  const t9 = c.a_confirme - 0.5;
  const t10 = c.a_procure - 0.55;
  const t11 = c.a_lembra - 0.4;
  const t12 = c.a_baixou - 0.25;
  const t13 = c.a_ver - 0.45;
  const t14 = c.d_nao - 0.25;
  const t15 = c.d_mudou - 0.75;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 o preço baixou", a: 0, b: t2, clima: "evento", vin: 0.8, push: 0.015, hits: [c.h_baixou], punch: [{ at: c.h_baixou, s: 1.08 }],
      svg: (t) => (<><g transform={`translate(540 ${430 + 230 * prog(t, c.h_baixou - 0.4, 0.35, ease.in)})`}><Etq k={t < c.h_baixou - 0.1 ? "520 mil" : "490 mil"} nova={t >= c.h_baixou - 0.1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="O PREÇO BAIXOU" size={60} />,
      flash: c.h_baixou,
    },
    {
      id: "2 quem precisa saber", a: t2, b: t3, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.h_saber], punch: [{ at: c.h_saber, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t2} x={540} y={620}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={80}>Quem precisa</Tx><Tx y={80} s={80}>saber primeiro?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.7 * Math.sin(t * 3)} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="PENSA AÍ" size={64} />,
    },
    {
      id: "3 troca o número", a: t3, b: t4, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_numero], punch: [{ at: c.t_numero, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={650}><Cel t={t} msg={t < c.t_numero - 0.05 ? ["520 mil"] : ["490 mil"]} fs={120} verde={t >= c.t_numero - 0.05} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, t3, 10, 120)} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="NO ANÚNCIO" size={56} />,
    },
    {
      id: "4 espera alguém novo", a: t4, b: t5, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.t_novo], punch: [{ at: c.t_novo, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={620}><g transform="scale(0.9)"><Cartao k="ALGUÉM NOVO?" on={false} s={84} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.9 * Math.sin(t * 2.2)} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="E ESPERA" size={64} />,
    },
    {
      id: "5 já foi lá", a: t5, b: t6, clima: "evento", vin: 0.8, push: 0.015, hits: [c.p_la], punch: [{ at: c.p_la, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t5} x={540} y={620}><g transform="scale(0.9)"><Cartao k="JÁ FOI LÁ" on={true} s={104} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.98} v={ELA} seed={4} humor="feliz" olhar={0.2} braco={gesto(t, t5, 10, 150)} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="SÓ QUE ELA" size={64} />,
    },
    {
      id: "6 parou no preço", a: t6, b: t7, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_sala, c.p_varanda, c.p_preco], punch: [{ at: c.p_sala, s: 1.04 }, { at: c.p_varanda, s: 1.04 }, { at: c.p_preco, s: 1.04 }],
      svg: (t) => (<><g transform="translate(540 665) scale(0.92)"><Lista it={[["Sala", prog(t, c.p_sala - 0.1, 0.2)], ["Varanda", prog(t, c.p_varanda - 0.1, 0.2)], ["Preço", 0]]} /><g transform="translate(-292 115) scale(0.36)"><X p={prog(t, c.p_preco - 0.1, 0.2)} /></g></g><Personagem t={t} x={540} y={FLOOR} s={0.96} v={ELA} seed={4} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="SÓ PAROU NO PREÇO" size={56} />,
    },
    {
      id: "7 não olha de novo", a: t7, b: t8, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_olhar], punch: [{ at: c.v_olhar, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t7} x={540} y={650}><Etq k="520 mil" /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.98} v={ELA} seed={4} humor="neutro" olhar={-0.8} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="ELA NÃO VÊ DE NOVO" cor="red" size={52} />,
    },
    {
      id: "8 continua caro", a: t8, b: t9, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.v_caro], punch: [{ at: c.v_caro, s: 1.08 }],
      svg: (t) => (<><g transform="translate(540 600)"><Etq k="520 mil" /></g><Personagem t={t} x={540} y={FLOOR} s={1.0} v={ELA} seed={4} humor="triste" olhar={0} /></>),
      html: (t) => <Carimbo t={t} at={c.v_caro - 0.12} x={560} y={760} texto="CARO" cor="red" size={130} rot={-7} />,
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="PARA ELA" cor="red" size={60} />,
      flash: c.v_caro,
    },
    {
      id: "9 por escrito", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_confirme, c.a_escrito], punch: [{ at: c.a_confirme, s: 1.05 }, { at: c.a_escrito, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={672}><g transform="scale(0.86)"><Papel p={prog(t, c.a_escrito - 0.35, 0.5)} /></g></Pop><Personagem t={t} x={215} y={FLOOR} s={0.84} v={PROP} seed={5} humor="feliz" olhar={0.6} braco={110} /><Personagem t={t} x={865} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="1. POR ESCRITO" cor="green" size={56} />,
    },
    {
      id: "10 procure", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_procure], punch: [{ at: c.a_procure, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={c.a_procure - 0.3} x={540} y={540}><g transform="scale(0.78)"><Cartao k="QUEM VISITOU" on={true} s={84} /></g></Pop><Pop t={t} at={c.a_procure + 0.7} x={540} y={750}><g transform="scale(0.78)"><Cartao k="E ACHOU CARO" on={false} s={84} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, t10, 10, 120)} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="2. PROCURE" cor="green" size={56} />,
    },
    {
      id: "11 lembra", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_lembra], punch: [{ at: c.a_lembra, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={650}><Cel t={t} msg={["Lembra do apê", "da varanda?"]} fs={84} verde /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={105 + 8 * Math.sin(t * 9)} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="3. MANDE ASSIM" cor="green" size={56} />,
    },
    {
      id: "12 de 520 para 490", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_baixou, c.a_noventa], punch: [{ at: c.a_baixou, s: 1.04 }, { at: c.a_noventa, s: 1.04 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={548}><Etq k="520 mil" s={0.68} /><X p={prog(t, c.a_noventa - 1.0, 0.25)} w={196} h={66} /></Pop><Pop t={t} at={c.a_noventa - 0.55} x={540} y={750}><Etq k="490 mil" nova s={0.88} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, c.a_noventa - 0.5, 10, 130)} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="OS DOIS VALORES" cor="green" size={56} />,
    },
    {
      id: "13 quer ver de novo", a: t13, b: t14, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_ver], punch: [{ at: c.a_ver, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t13} x={540} y={650}><Cel t={t} msg={["Quer ver antes", "de eu anunciar?"]} fs={80} verde /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.98} v={ELA} seed={4} humor="espanto" olhar={0.2} braco={gesto(t, c.a_ver, 10, 150)} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="ANTES DO ANÚNCIO" cor="green" size={56} />,
    },
    {
      id: "14 o não era para o preço", a: t14, b: t15, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_nao], punch: [{ at: c.d_nao, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t14} x={540} y={650}><Etq k="520 mil" rasga={prog(t, c.d_nao + 0.55, 0.3, ease.out)} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.98} v={ELA} seed={4} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="ERA PARA O PREÇO" size={56} />,
    },
    {
      id: "15 o preço mudou", a: t15, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_mudou], punch: [{ at: c.d_mudou, s: 1.05 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><Pop t={t} at={t15} x={540} y={650}><Etq k="490 mil" nova s={1.05} /></Pop><Personagem t={t} x={280} y={FLOOR} s={0.92} v={ELA} seed={4} humor="feliz" olhar={0.5} braco={150} /><Personagem t={t} x={800} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.5} braco={20} bracoE={-140} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="E O PREÇO MUDOU" cor="green" size={56} />,
      flash: c.d_mudou,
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
