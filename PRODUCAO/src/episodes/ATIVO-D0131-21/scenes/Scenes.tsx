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
 * ATIVO-D0131-21 — "A sala que virou corredor" (grade 31/01/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Duas plantas de 70 m² → o corredor que ninguém usa custa igual → os dois têm razão → pintar a passagem, somar e comparar 60 com 66 → o que
 * cabe no corredor. Contas ilustrativas.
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
/** Planta (460 × 400, centro em 0): `k` 0 com corredor grande, 1 com corredor pequeno; `pas` pinta a passagem; `viv` acende a área de morar. */
export const Planta: React.FC<{ k: 0 | 1; pas?: number; viv?: number; s?: number }> = ({ k, pas = 0, viv = 0, s = 1 }) => { const piso = viv > 0.5 ? A.hex : "#F4F4F2"; return <g transform={`scale(${s})`} stroke={INK} strokeWidth={14} strokeLinejoin="round" strokeLinecap="round"><rect x={-230} y={-200} width={460} height={400} fill={piso} />
  {k === 0 ? <><path d="M-230 -46 H230 V46 H-230 Z" fill={pas > 0.5 ? RED : "#C9CDD4"} strokeWidth={0} /><path d="M-230 -46 H-150 M-90 -46 H40 M100 -46 H230 M-230 46 H-130 M-70 46 H90 M150 46 H230 M-20 -200 V-46 M20 200 V46" fill="none" /></> : <><path d="M40 -46 H230 V28 H40 Z" fill={pas > 0.5 ? RED : "#C9CDD4"} strokeWidth={0} /><path d="M40 -200 V-60 M40 -46 H90 M150 -46 H230 M40 28 H120 M180 28 H230 M40 90 V200 M40 28 V44" fill="none" /></>}
  <g stroke={INK} strokeWidth={8} fill="none"><rect x={-196} y={-170} width={110} height={74} rx={10} /><circle cx={k ? -110 : 130} cy={k ? 60 : -124} r={34} /><rect x={k ? 120 : -190} y={k ? 100 : 98} width={90} height={74} rx={10} /></g></g>; };
/** Duas plantas lado a lado com o número embaixo. */
const Par: React.FC<{ a: string; b: string; pas?: number; viv?: number; cor?: string }> = ({ a, b, pas = 0, viv = 0, cor = "#F4F4F2" }) => <g>{([[0, 285, a], [1, 795, b]] as [0 | 1, number, string][]).map(([k, x, n]) => <g key={k} transform={`translate(${x} 604)`}><Planta k={k} s={0.86} pas={pas} viv={viv} /><Tx y={262} s={74} cor={cor}>{n}</Tx></g>)}</g>;
/** Corredor em perspectiva (740 × 430); `luz` acende os móveis. */
export const Corr: React.FC<{ m?: number }> = ({ m = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round"><rect x={-370} y={-215} width={740} height={430} rx={20} fill="#22252C" /><path d="M-370 -215 L-90 -90 V110 L-370 215 Z" fill="#59606E" /><path d="M370 -215 L90 -90 V110 L370 215 Z" fill="#6E7480" /><path d="M-370 215 L-90 110 H90 L370 215 Z" fill="#8E9096" /><rect x={-90} y={-90} width={180} height={200} fill="#3A4A60" /><rect x={-44} y={-40} width={88} height={150} fill="#22252C" strokeWidth={9} />{m > 0.02 ? <g opacity={m}><path d="M-340 -120 L-220 -76 V126 L-340 176 Z" fill={A.hex} /><path d="M-280 -98 V150" strokeWidth={8} /><path d="M340 60 L200 36 M340 60 V176 M200 36 V128" stroke={A.hex} strokeWidth={22} /></g> : null}</g>;
/** Prato de almoço. */
const Prato: React.FC = () => <g stroke={INK} strokeWidth={9}><ellipse cx={0} cy={0} rx={76} ry={22} fill="#F4F4F2" /><path d="M-40 -8 Q0 -56 40 -8 Z" fill="#8E9096" /></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_maior - 0.75;
  const t3 = c.t_corredor - 0.95;
  const t4 = c.t_dez - 0.75;
  const t5 = c.t_almoca - 0.65;
  const t6 = c.t_almoca + 0.65;
  const t7 = c.t_passa - 0.75;
  const t8 = c.p_custa - 1.3;
  const t9 = c.p_sala - 1.1;
  const t10 = c.v_menor - 1.3;
  const t11 = c.v_tamanho - 1.35;
  const t12 = c.v_razao - 0.65;
  const t13 = c.a_planta - 0.75;
  const t14 = c.a_pinte - 0.1;
  const t15 = c.a_some - 0.3;
  const t16 = c.a_mostre - 0.3;
  const t17 = c.a_grande - 1.3;
  const t18 = c.a_armario - 0.9;
  const t19 = c.d_anuncio - 0.7;
  const t20 = c.d_mora - 1.6;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 duas de setenta", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_setenta], punch: [{ at: c.h_setenta, s: 1.05 }],
      svg: (t) => (<><Par a="70 m²" b="70 m²" /><Personagem t={t} x={540} y={FLOOR} s={0.86} v={CLI} seed={2} humor="neutro" olhar={0.7 * Math.sin(t * 3)} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="MESMA METRAGEM" size={58} />,
    },
    {
      id: "2 um parece maior", a: t2, b: t3, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.h_maior], punch: [{ at: c.h_maior, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t2} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={104}>Esse aqui é</Tx><Tx y={80} s={104}>bem maior!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="espanto" olhar={0.5} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="CADÊ A DIFERENÇA?" size={58} />,
    },
    {
      id: "3 no corredor", a: t3, b: t4, clima: "evento", vin: 0.8, push: 0.015, hits: [c.t_corredor], punch: [{ at: c.t_corredor, s: 1.08 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={630}><Corr /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="NO CORREDOR" cor="red" size={64} />,
      flash: c.t_corredor,
    },
    {
      id: "4 dez metros", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_dez], punch: [{ at: c.t_dez, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 620)"><Planta k={0} s={1} pas={prog(t, t4 + 0.1, 0.2)} /></g><g transform="translate(540 640)" opacity={prog(t, c.t_dez - 0.1, 0.2)}><Tx y={8} s={70} cor="#F4F4F2">10 m²</Tx></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="SÓ DE PASSAGEM" cor="red" size={60} />,
    },
    {
      id: "5 ninguém almoça", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_almoca], punch: [{ at: c.t_almoca, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Corr /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={CLI} seed={2} humor="triste" olhar={0} braco={110} /><g transform="translate(715 1210)"><Prato /></g></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="NINGUÉM ALMOÇA ALI" size={56} />,
    },
    {
      id: "6 ninguém dorme", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [t6 + 0.35], punch: [{ at: t6 + 0.35, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={610}><g transform="scale(0.98)"><Cartao k="NINGUÉM DORME" on={false} s={78} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.98} v={CLI} seed={2} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="NEM NO CHÃO" size={60} />,
    },
    {
      id: "7 só passa", a: t7, b: t8, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.t_passa], punch: [{ at: c.t_passa, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Corr /></g><Personagem t={t} x={-120 + 1300 * prog(t, t7, 1.3, ease.linear)} y={FLOOR} s={0.94} v={CLI} humor="neutro" olhar={0.7} braco={130 + 30 * Math.sin(t * 12)} seed={2} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="VOCÊ SÓ PASSA" size={62} />,
    },
    {
      id: "8 custa igual", a: t8, b: t9, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_custa], punch: [{ at: c.p_custa, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={630}><g><Corr /><g transform="translate(0 0) rotate(-6)"><rect x={-230} y={-66} width={460} height={132} rx={24} fill="#F4F4F2" stroke={INK} strokeWidth={13} /><Tx y={25} s={74} cor={RED}>R$ 8 mil o m²</Tx></g></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="O CORREDOR CUSTA" cor="red" size={60} />,
    },
    {
      id: "9 igual à sala", a: t9, b: t10, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_sala], punch: [{ at: c.p_sala, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={610}><g transform="scale(0.98)"><Cartao k="IGUAL À SALA" on={false} s={96} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="O MESMO PREÇO" cor="red" size={60} />,
    },
    {
      id: "10 é menor", a: t10, b: t11, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.v_menor], punch: [{ at: c.v_menor, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t10} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={110}>Esse aqui</Tx><Tx y={80} s={110}>é menor.</Tx></Balao></Pop><Personagem t={t} x={300} y={FLOOR} s={0.98} v={CLI} seed={2} humor="triste" olhar={0.6} fala braco={130} /><Personagem t={t} x={800} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="NA VISITA" size={62} />,
    },
    {
      id: "11 mesmo tamanho", a: t11, b: t12, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.v_tamanho], punch: [{ at: c.v_tamanho, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={96}>Não! É o mesmo</Tx><Tx y={80} s={96}>tamanho.</Tx></Balao></Pop><Personagem t={t} x={800} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor="bravo" olhar={-0.6} fala braco={150} /><Personagem t={t} x={290} y={FLOOR} s={0.94} v={CLI} seed={2} humor="triste" olhar={0.6} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="E VOCÊ RESPONDE" cor="red" size={60} />,
    },
    {
      id: "12 os dois têm razão", a: t12, b: t13, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.v_razao], punch: [{ at: c.v_razao, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={610}><g transform="scale(0.98)"><Cartao k="OS DOIS" on={false} s={130} /></g></Pop><Personagem t={t} x={800} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={-0.6} /><Personagem t={t} x={290} y={FLOOR} s={0.96} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="QUEM TEM RAZÃO?" size={60} />,
    },
    {
      id: "13 pegue a planta", a: t13, b: t14, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_planta], punch: [{ at: c.a_planta, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t13} x={540} y={620}><Planta k={0} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="PEGUE A PLANTA" cor="green" size={62} />,
    },
    {
      id: "14 pinte a passagem", a: t14, b: t15, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_pinte + 0.6], punch: [{ at: c.a_pinte + 0.6, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 620)"><Planta k={0} s={1} pas={prog(t, c.a_pinte + 0.25, 0.2)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, c.a_pinte + 0.2, 16, 160)} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="PINTE A PASSAGEM" cor="green" size={58} />,
    },
    {
      id: "15 some", a: t15, b: t16, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_some], punch: [{ at: c.a_some, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t15} x={540} y={610}><g transform="scale(0.98)"><Cartao k="70 − 10 = 60" on={true} s={106} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="SOME E DESCONTE" cor="green" size={60} />,
    },
    {
      id: "16 sessenta e sessenta e seis", a: t16, b: t17, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_sessenta], punch: [{ at: c.a_sessenta, s: 1.03 }],
      svg: (t) => (<><Par a="60 m²" b="66 m²" pas={1} viv={prog(t, c.a_sessenta - 0.3, 0.2)} cor={A.hex} /><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="ONDE DÁ PARA MORAR" cor="green" size={56} />,
    },
    {
      id: "17 corredor grande", a: t17, b: t18, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.a_grande], punch: [{ at: c.a_grande, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Corr /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={CLI} seed={2} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t17 + 0.02} texto="CORREDOR GRANDE?" size={60} />,
    },
    {
      id: "18 o que cabe", a: t18, b: t19, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_armario, c.a_mesa], punch: [{ at: c.a_armario, s: 1.03 }, { at: c.a_mesa, s: 1.03 }],
      svg: (t) => (<><g transform="translate(540 630)"><Corr m={prog(t, c.a_armario - 0.25, 0.25)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t18 + 0.02} texto="MOSTRE O QUE CABE" cor="green" size={58} />,
    },
    {
      id: "19 o anúncio", a: t19, b: t20, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.d_anuncio + 0.7], punch: [{ at: c.d_anuncio + 0.7, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t19} x={540} y={610}><g transform="scale(0.98)"><Cartao k="70 m²" on={false} s={150} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t19 + 0.02} texto="O ANÚNCIO DIZ" size={62} />,
    },
    {
      id: "20 você mora em", a: t20, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_mora], punch: [{ at: c.d_mora, s: 1.03 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 620)"><Planta k={0} s={1} pas={1} viv={1} /></g><Personagem t={t} x={250} y={FLOOR} s={0.94} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={830} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t20 + 0.02} texto="VOCÊ MORA EM 60" cor="green" size={60} />,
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
