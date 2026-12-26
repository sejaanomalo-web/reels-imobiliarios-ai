import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, Carimbo, Casa, type Clima, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0117-10 — "Aceita meu carro?" (grade 17/01/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * O cliente adora e oferece o carro → "que carro?" → três dias de recado → garoto de recado → cinco informações →
 * a pergunta ao dono na captação → uma ligação só. Situação ilustrativa.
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
const Suor: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => <g>{[0, 1, 2].map((i) => { const k = (t * 1.3 + i / 3) % 1; return <path key={i} transform={`translate(${x + (i - 1) * 96} ${y + 90 * k}) scale(${1 - 0.4 * k})`} d="M0 -26 Q22 6 0 20 Q-22 6 0 -26 Z" fill="#8FA7B8" stroke={INK} strokeWidth={5} opacity={1 - k} />; })}</g>;
const Tx: React.FC<{ y: number; s?: number; x?: number; cor?: string; children: React.ReactNode }> = ({ y, s = 60, x = 0, cor = INK, children }) => <text x={x} y={y} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={s} fill={cor} stroke="none">{children}</text>;
export const CLI = { ...VIS.comprador, cabeloTipo: "curto" as const, terno: "#6E7480", sombraTerno: "#59606E" };
const DONO = { ...VIS.B, terno: "#8A6448", sombraTerno: "#73523A", gravata: undefined, cabeloTipo: "careca" as const };
const RED = DS.cor.alerta.fundo;
/** Carro de lado, origem no chão, ~560 px de largura. */
export const Carro: React.FC<{ s?: number; cor?: string }> = ({ s = 1, cor = "#8C939F" }) => <g transform={`scale(${s})`} stroke={INK} strokeWidth={12} strokeLinejoin="round"><path d="M-280 -50 V-122 Q-276 -150 -236 -156 L-168 -164 L-104 -246 Q-94 -258 -76 -258 H70 Q88 -258 100 -246 L170 -164 L244 -150 Q280 -142 280 -108 V-50 Z" fill={cor} /><path d="M-132 -164 L-82 -228 H-14 V-164 Z M14 -164 V-228 H66 L122 -164 Z" fill="#D5E4EE" strokeWidth={9} /><path d="M-40 -128 H-4 M112 -128 H148" strokeWidth={10} strokeLinecap="round" /><rect x={250} y={-124} width={32} height={30} rx={8} fill="#F4F4F2" strokeWidth={8} />{[-160, 164].map((x) => <g key={x}><circle cx={x} cy={-50} r={56} fill="#22252C" /><circle cx={x} cy={-50} r={22} fill="#D5D8DE" strokeWidth={8} /></g>)}</g>;
const Fone: React.FC<{ t: number; k: string; claro?: boolean }> = ({ t, k, claro = false }) => <g transform={`rotate(${4 * Math.sin(t * 34) * (Math.sin(t * 5) > 0 ? 1 : 0.15)})`} stroke={INK} strokeWidth={12} strokeLinejoin="round"><rect x={-170} y={-215} width={340} height={430} rx={46} fill="#22252C" /><rect x={-144} y={-186} width={288} height={372} rx={26} fill={claro ? A.hex : "#3A4A60"} /><Tx y={-40} s={k.length > 5 ? 56 : 78} cor={claro ? DS.cor.acento.ink : "#F4F4F2"}>{k}</Tx><circle cx={-70} cy={114} r={40} fill={RED} /><circle cx={70} cy={114} r={40} fill={claro ? "#F4F4F2" : A.hex} /></g>;
const Dias: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={12} strokeLinejoin="round">{[0, 1, 2].map((i) => <g key={i} transform={`translate(${-270 + i * 270} 0)`}><rect x={-115} y={-140} width={230} height={280} rx={28} fill="#F4F4F2" /><path d="M-115 -66 V-112 Q-115 -140 -87 -140 H87 Q115 -140 115 -112 V-66 Z" fill="#59606E" /><Tx y={84} s={130}>{i + 1}</Tx>{i < n ? <path d="M-78 -34 L78 112 M78 -34 L-78 112" stroke={RED} strokeWidth={26} strokeLinecap="round" /> : null}</g>)}</g>;
const Ficha: React.FC<{ p: number[] }> = ({ p }) => { const L = [["MODELO", "hatch 1.0"], ["ANO", "2020"], ["KM", "48 mil"], ["QUITADO?", "sim"], ["ENTRA POR", "R$ 50 mil"]]; return <g stroke={INK} strokeWidth={10}><rect x={-400} y={-246} width={800} height={492} rx={34} fill="#22252C" strokeWidth={12} />{L.map(([a, b], i) => <g key={a} transform={`translate(0 ${-188 + i * 94})`}><rect x={-370} y={-40} width={740} height={80} rx={16} fill={p[i] > 0.5 ? A.hex : "#59606E"} strokeWidth={6} /><Tx x={-195} y={17} s={46} cor={p[i] > 0.5 ? DS.cor.acento.ink : "#F4F4F2"}>{a}</Tx>{p[i] > 0.5 ? <Tx x={175} y={19} s={54} cor={DS.cor.acento.ink}>{b}</Tx> : null}</g>)}</g>; };
/** Boné de entregador, encaixado na cabeça do Personagem de escala s em (x, y). */
const Bone: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={11} strokeLinejoin="round"><path d="M-98 -470 Q-98 -580 0 -580 Q98 -580 98 -470 Z" fill={RED} /><path d="M40 -486 H168 Q176 -462 150 -458 H40 Z" fill="#8E2A24" /><circle cx={0} cy={-582} r={11} fill={RED} /></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_carro - 1.55;
  const t3 = c.t_liga - 0.6;
  const t4 = c.t_que - 0.6;
  const t5 = c.p_cliente - 0.65;
  const t6 = c.p_dias - 0.65;
  const t7 = c.p_apartamento - 1.35;
  const t8 = c.v_recado - 1.35;
  const t9 = c.a_cinco - 1.75;
  const t10 = c.a_modelo - 0.6;
  const t11 = c.a_proprietario - 0.75;
  const t12 = c.d_uma - 1.25;
  const t13 = c.d_fecha - 0.85;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 adorou", a: 0, b: t2, clima: "ganho", vin: 0.8, push: 0.016, hits: [c.h_adorou], punch: [{ at: c.h_adorou, s: 1.07 }],
      svg: (t) => (
        <>
          <Pop t={t} at={-0.4} x={490} y={620}><Balao w={760} h={270} t={t} bico={-0.3}><Tx y={36} s={92}>É esse! Amei!</Tx></Balao></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.94} v={CLI} seed={2} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, 0.05, 10, 165)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.94} v={VIS.A} flip seed={3} humor="feliz" olhar={0.6} braco={gesto(t, 0.4, 10, 120)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.02} texto="ELE ADOROU O IMÓVEL" cor="green" size={54} />,
    },
    {
      id: "2 aceita meu carro", a: t2, b: t3, clima: "evento", vin: 0.82, push: 0.016, hits: [c.h_carro], punch: [{ at: c.h_carro, s: 1.07 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t2 + 0.05} x={540} y={850}><Carro s={1.25} /></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.92} v={CLI} seed={2} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, c.h_carro - 0.3, 10, 150)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.92} v={VIS.A} flip seed={3} humor="espanto" olhar={0.6} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="“ACEITA MEU CARRO?”" size={56} />,
    },
    {
      id: "3 liga para o dono", a: t3, b: t4, clima: "neutra", vin: 0.82, push: 0.014, hits: [c.t_liga], punch: [{ at: c.t_liga, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t3 - 0.05} x={540} y={650}><Fone t={t} k="Dono" /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, t3, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="VOCÊ LIGA PARA O DONO" size={54} />,
    },
    {
      id: "4 que carro", a: t4, b: t5, clima: "conflito", vin: 0.82, push: 0.018, hits: [c.t_que, c.t_sabe], punch: [{ at: c.t_que, s: 1.05 }, { at: c.t_sabe, s: 1.08 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t4 + 0.05} x={590} y={620}><Balao w={720} h={270} t={t} bico={0.4}><Tx y={38} s={104}>Que carro?</Tx></Balao></Pop>
          <Personagem t={t} x={790} y={FLOOR} s={0.94} v={DONO} flip seed={5} humor="neutro" olhar={0.6} braco={gesto(t, c.t_que - 0.2, 10, 110)} />
          <Personagem t={t} x={290} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor={t > c.t_sabe - 0.2 ? "espanto" : "neutro"} olhar={0.4} />
          {t > c.t_sabe - 0.2 ? <Suor t={t} x={440} y={1100} /> : null}
        </>
      ),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="VOCÊ NÃO SABE" cor="red" size={56} />,
    },
    {
      id: "5 vai e volta", a: t5, b: t6, clima: "dados", vin: 0.82, push: 0.01, hits: [c.p_cliente], punch: [{ at: c.p_cliente, s: 1.04 }],
      svg: (t) => { const u = (t - t5) * 2.6; return (
        <>
          <Pop t={t} at={t5 - 0.05} x={540} y={650}><g fill="none" strokeLinecap="round" strokeLinejoin="round">{[INK, "#F4F4F2"].map((k) => <g key={k} stroke={k} strokeWidth={k === INK ? 50 : 24}><path d="M-270 -60 H250 L180 -130 M250 -60 L180 10" /><path d="M270 90 H-250 L-180 20 M-250 90 L-180 160" /></g>)}</g></Pop>
          <Personagem t={t} x={200} y={FLOOR} s={0.78} v={CLI} seed={2} humor="neutro" olhar={0.6} />
          <Personagem t={t} x={880} y={FLOOR} s={0.78} v={DONO} flip seed={5} humor="neutro" olhar={0.6} />
          <Personagem t={t} x={540 + 150 * Math.sin(u)} y={FLOOR + 10 * Math.abs(Math.sin(u * 3)) * -1} s={0.78} v={VIS.A} flip={Math.cos(u) < 0} seed={3} acentos={ac} humor="espanto" olhar={0.5} />
        </>
      ); },
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="CLIENTE, DONO, CLIENTE…" size={52} />,
    },
    {
      id: "6 três dias", a: t6, b: t7, clima: "tensao", vin: 0.8, push: 0.016, hits: [c.p_dias], punch: [{ at: c.p_dias, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t6 - 0.05} x={540} y={650}><Dias n={Math.floor(Math.max(0, t - c.p_dias + 0.55) / 0.3)} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0.2} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="3 DIAS DE RECADO" cor="red" />,
    },
    {
      id: "7 e o apartamento", a: t7, b: t8, clima: "memoria", vin: 0.86, push: 0.02, hits: [c.p_apartamento], punch: [{ at: c.p_apartamento, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={640} cor="#F4F4F2" p={0.4} />
          <Pop t={t} at={t7 - 0.05} x={540} y={850}><Casa w={370} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={-0.4} braco={gesto(t, c.p_apartamento - 0.3, 10, 60)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="E O IMÓVEL, ESQUECIDO" size={54} />,
    },
    {
      id: "8 garoto de recado", a: t8, b: t9, clima: "conflito", vin: 0.78, push: 0.02, hits: [c.v_recado], punch: [{ at: c.v_recado, s: 1.08 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t8 - 0.05} x={540} y={800}><Carro s={1.0} cor="#B5483A" /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} humor="triste" olhar={0} braco={gesto(t, c.v_recado - 0.3, 10, 60)} />
          <Bone x={540} y={FLOOR} s={0.94} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.v_recado - 0.2} x={540} y={520} texto="GAROTO DE RECADO" cor="red" size={84} rot={-5} />,
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="VOCÊ VIROU" cor="red" />,
      flash: c.v_recado,
    },
    {
      id: "9 cinco coisas", a: t9, b: t10, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_cinco], punch: [{ at: c.a_cinco, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t9 - 0.05} x={540} y={630}><Cartao k={t > c.a_cinco - 0.2 ? "5 COISAS" : "Antes de ligar"} on={t > c.a_cinco - 0.2} s={t > c.a_cinco - 0.2 ? 112 : 78} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, c.a_cinco - 0.2, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="PEGUE PRIMEIRO" cor="green" />,
    },
    {
      id: "10 a ficha do carro", a: t10, b: t11, clima: "explicacao", vin: 0.76, push: 0.008, hits: [c.a_modelo, c.a_quilometrage, c.a_quitado], punch: [{ at: c.a_quitado, s: 1.04 }, { at: c.a_quanto, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t10 - 0.05} x={540} y={668}><g transform="scale(0.93)"><Ficha p={[c.a_modelo, c.a_ano, c.a_quilometrage, c.a_quitado, c.a_quanto].map((q) => prog(t, q - 0.1, 0.15))} /></g></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.3 * Math.sin(t * 2)} braco={gesto(t, c.a_modelo - 0.3, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="FICHA DO CARRO" cor="green" />,
    },
    {
      id: "11 pergunte ao dono", a: t11, b: t12, clima: "explicacao", vin: 0.78, push: 0.01, hits: [c.a_proprietario, c.a_valor], punch: [{ at: c.a_valor, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t11 + 0.05} x={490} y={620}><Balao w={760} h={320} t={t} bico={-0.35} cor={A.hex} pontos={t < c.a_proprietario + 1.7}>{t > c.a_proprietario + 1.7 ? <Tx y={t > c.a_valor - 0.7 ? -24 : 34} s={82} cor={DS.cor.acento.ink}>Aceita carro?</Tx> : null}{t > c.a_valor - 0.7 ? <Tx y={78} s={76} cor={DS.cor.acento.ink}>Até que valor?</Tx> : null}</Balao></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, c.a_proprietario, 10, 130)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.94} v={DONO} flip seed={5} humor={t > c.a_valor ? "feliz" : "neutro"} olhar={0.6} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="NO COMEÇO, COM O DONO" cor="green" size={54} />,
    },
    {
      id: "12 uma ligação", a: t12, b: t13, clima: "evento", vin: 0.8, push: 0.016, hits: [c.d_uma], punch: [{ at: c.d_uma, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t12 - 0.05} x={540} y={650}><Fone t={t} k="1 ligação" claro /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, c.d_uma - 0.2, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="AÍ VIRA UMA SÓ" cor="green" />,
    },
    {
      id: "13 fecha", a: t13, b: tFim, clima: "ganho", vin: 0.74, push: 0.02, hits: [c.d_fecha], punch: [{ at: c.d_fecha, s: 1.07 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={940} cor={aa(1)} p={0.75} />
          <Pop t={t} at={t13 + 0.02} x={540} y={630}><Balao w={620} h={290} t={t} bico={0} cor={A.hex}><Tx y={46} s={130} cor={DS.cor.acento.ink}>Fecha?</Tx></Balao></Pop>
          <Personagem t={t} x={230} y={FLOOR} s={0.86} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={gesto(t, c.d_fecha, 10, 150)} />
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t13, 10, 150)} />
          <Personagem t={t} x={850} y={FLOOR} s={0.86} v={DONO} flip seed={5} humor="feliz" olhar={0.6} braco={gesto(t, c.d_fecha + 0.1, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="UMA PERGUNTA SÓ" cor="green" />,
      flash: c.d_fecha,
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
