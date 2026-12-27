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
 * ATIVO-D0203-21 — "O que vem depois do mas" (grade 03/02/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * As duas placas presas pelo MAS → ficou a escada → troca a ordem → ficou o condomínio → porém, mas, ganho com número.
 * Valores ilustrativos.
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
/** Frase em duas placas com o MAS no meio: `inv` 0 = ganho primeiro, 1 = porém primeiro; `k1`/`k2` acendem a primeira e a segunda. */
export const Frase: React.FC<{ g: string; r: string; inv: number; k1?: number; k2?: number }> = ({ g, r, inv, k1 = 1, k2 = 1 }) => { const yg = -150 + 300 * inv, yr = 150 - 300 * inv, dx = 90 * Math.sin(Math.PI * inv); const pl = (tx: string, y: number, x: number, cor: string, ct: string) => { const k = y < 0 ? k1 : k2, sz = Math.min(80, 1150 / tx.length); return <g transform={`translate(${x} ${y})`}><rect x={-370} y={-72} width={740} height={144} rx={24} fill={k > 0.5 ? cor : "#C9CDD4"} />{k > 0.5 ? <Tx y={sz * 0.34} s={sz} cor={ct}>{tx}</Tx> : null}</g>; }; return <g stroke={INK} strokeWidth={13} strokeLinejoin="round"><path d="M-110 -80 V80 M110 -80 V80" strokeWidth={18} />{pl(r, yr, dx, DS.cor.alerta.fundo, "#F4F4F2")}{pl(g, yg, -dx, A.hex, DS.cor.acento.ink)}<rect x={-120} y={-52} width={240} height={104} rx={52} fill="#22252C" /><Tx y={22} s={68} cor="#F4F4F2">MAS</Tx></g>; };
/** Balão de pensamento: escada ou número. */
export const Pensa: React.FC<{ k: "escada" | "300" }> = ({ k }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round"><circle cx={-20} cy={262} r={18} fill="#F4F4F2" /><circle cx={-60} cy={218} r={28} fill="#F4F4F2" /><path d="M-230 150 Q-340 140 -330 40 Q-380 -60 -270 -110 Q-240 -210 -110 -190 Q0 -250 100 -190 Q240 -210 270 -100 Q370 -50 320 50 Q330 150 210 150 Z" fill="#F4F4F2" />{k === "escada" ? <path d="M-190 100 V50 H-110 V0 H-30 V-50 H50 V-100 H180 V100 Z" fill={DS.cor.alerta.fundo} /> : <Tx y={50} s={190} cor={DS.cor.acento.deep}>300</Tx>}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_ordem + 0.75;
  const t3 = c.h_muda - 0.5;
  const t4 = c.t_lindo - 1.2;
  const t5 = c.t_elevador - 0.7;
  const t6 = c.t_escada - 1.0;
  const t7 = c.p_contrario - 0.7;
  const t8 = c.p_elevador - 0.5;
  const t9 = c.p_trezentos - 1.0;
  const t10 = c.p_trezentos + 0.55;
  const t11 = c.v_mesma - 0.6;
  const t12 = c.v_escondeu - 0.8;
  const t13 = c.v_ultimo - 1.4;
  const t14 = c.a_porem - 1.6;
  const t15 = c.a_porem - 0.2;
  const t16 = c.a_meio - 0.7;
  const t17 = c.a_ganho - 0.5;
  const t18 = c.a_centro - 0.8;
  const t19 = c.a_antigo - 0.8;
  const t20 = c.d_escuta - 1.4;
  const t21 = c.d_casa - 1.4;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 troque a ordem", a: 0, b: t2, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.h_ordem], punch: [{ at: c.h_ordem, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Frase g="lindo" r="sem elevador" inv={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="TROQUE A ORDEM" size={62} />,
    },
    {
      id: "2 trocando", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [t2 + 0.4], punch: [{ at: t2 + 0.4, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Frase g="lindo" r="sem elevador" inv={prog(t, t2 + 0.1, 0.5, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} bracoE={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="SÓ ISSO" size={64} />,
    },
    {
      id: "3 muda na cabeça", a: t3, b: t4, clima: "evento", vin: 0.8, push: 0.015, hits: [c.h_muda], punch: [{ at: c.h_muda, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={610}><g transform="scale(0.98)"><Cartao k="O IMÓVEL MUDA" on={false} s={84} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.02} v={CLI} seed={2} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="NA CABEÇA DO CLIENTE" size={52} />,
    },
    {
      id: "4 é lindo", a: t4, b: t5, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.t_lindo], punch: [{ at: c.t_lindo, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Frase g="lindo" r="não tem elevador" inv={0} k2={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.4} fala braco={130} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="“O APARTAMENTO É…”" size={54} />,
    },
    {
      id: "5 mas não tem", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_elevador], punch: [{ at: c.t_elevador, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Frase g="lindo" r="não tem elevador" inv={0} k2={prog(t, c.t_elevador - 0.3, 0.1)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.4} fala braco={130} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="“…MAS…”" cor="red" size={64} />,
    },
    {
      id: "6 ficou a escada", a: t6, b: t7, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_escada], punch: [{ at: c.t_escada, s: 1.06 }],
      svg: (t) => (<><g transform="translate(540 600)"><Pensa k="escada" /></g><Personagem t={t} x={540} y={FLOOR} s={0.96} v={CLI} seed={2} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="FICOU A ESCADA" cor="red" size={62} />,
      flash: c.t_escada - 0.1,
    },
    {
      id: "7 ao contrário", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.p_contrario], punch: [{ at: c.p_contrario, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Frase g="lindo" r="não tem elevador" inv={prog(t, c.p_contrario - 0.4, 0.5, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="AGORA AO CONTRÁRIO" cor="green" size={56} />,
    },
    {
      id: "8 não tem elevador", a: t8, b: t9, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.p_elevador], punch: [{ at: c.p_elevador, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Frase g="condomínio 300" r="não tem elevador" inv={1} k2={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.4} fala braco={130} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="“NÃO TEM ELEVADOR…”" size={52} />,
    },
    {
      id: "9 mas trezentos", a: t9, b: t10, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.p_trezentos], punch: [{ at: c.p_trezentos, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Frase g="condomínio 300" r="não tem elevador" inv={1} k2={prog(t, c.p_trezentos - 0.8, 0.1)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.4} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="“…MAS…”" cor="green" size={64} />,
    },
    {
      id: "10 ficou 300", a: t10, b: t11, clima: "ganho", vin: 0.8, push: 0.015, hits: [t10 + 0.6], punch: [{ at: t10 + 0.6, s: 1.06 }],
      svg: (t) => (<><g transform="translate(540 600)"><Pensa k="300" /></g><Personagem t={t} x={540} y={FLOOR} s={0.96} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="FICARAM OS 300" cor="green" size={62} />,
    },
    {
      id: "11 mesma escada", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_mesma], punch: [{ at: c.v_mesma, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 600)"><Pensa k="escada" /></g><Personagem t={t} x={540} y={FLOOR} s={0.96} v={CLI} seed={2} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="É A MESMA ESCADA" size={60} />,
    },
    {
      id: "12 não escondeu", a: t12, b: t13, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.v_escondeu], punch: [{ at: c.v_escondeu, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={610}><g transform="scale(0.98)"><Cartao k="NADA ESCONDIDO" on={true} s={74} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} bracoE={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="VOCÊ CONTOU" size={62} />,
    },
    {
      id: "13 fala por último", a: t13, b: t14, clima: "evento", vin: 0.8, push: 0.015, hits: [c.v_ultimo], punch: [{ at: c.v_ultimo, s: 1.04 }],
      svg: (t) => (<><g transform="translate(540 630)"><Frase g="condomínio 300" r="não tem elevador" inv={1} k1={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="QUEM FALA POR ÚLTIMO" cor="green" size={54} />,
    },
    {
      id: "14 um porém", a: t14, b: t15, clima: "explicacao", vin: 0.8, push: 0.015, hits: [t14 + 0.6], punch: [{ at: t14 + 0.6, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t14} x={540} y={610}><g transform="scale(0.98)"><Cartao k="TEM UM PORÉM?" on={false} s={82} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="PEGUE UM IMÓVEL" size={60} />,
    },
    {
      id: "15 primeiro o porém", a: t15, b: t16, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_porem + 0.2], punch: [{ at: c.a_porem + 0.2, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Frase g="ganho" r="o porém" inv={1} k2={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t15, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="1. O PORÉM" cor="red" size={64} />,
    },
    {
      id: "16 o mas", a: t16, b: t17, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_meio], punch: [{ at: c.a_meio, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t16} x={540} y={610}><g transform="scale(0.98)"><Cartao k="MAS" on={false} s={190} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="2. NO MEIO" size={62} />,
    },
    {
      id: "17 o ganho", a: t17, b: t18, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_ganho], punch: [{ at: c.a_ganho, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Frase g="ganho com número" r="o porém" inv={1} k2={prog(t, c.a_ganho - 0.25, 0.1)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t17 + 0.02} texto="3. O GANHO" cor="green" size={64} />,
    },
    {
      id: "18 longe do centro", a: t18, b: t19, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_centro, c.a_quartos], punch: [{ at: c.a_centro, s: 1.02 }, { at: c.a_quartos, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 630)"><Frase g="3 quartos, preço de 2" r="longe do centro" inv={1} k2={prog(t, c.a_quartos - 0.4, 0.1)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.4} fala braco={130} /></>),
      selo: (t) => <Selo t={t} at={t18 + 0.02} texto="EXEMPLO 1" cor="green" size={60} />,
    },
    {
      id: "19 prédio antigo", a: t19, b: t20, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_antigo, c.a_fiacao], punch: [{ at: c.a_antigo, s: 1.02 }, { at: c.a_fiacao, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 630)"><Frase g="fiação de 2020" r="prédio antigo" inv={1} k2={prog(t, c.a_fiacao - 0.3, 0.1)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.4} fala braco={130} /></>),
      selo: (t) => <Selo t={t} at={t19 + 0.02} texto="EXEMPLO 2" cor="green" size={60} />,
    },
    {
      id: "20 escuta", a: t20, b: t21, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.d_escuta], punch: [{ at: c.d_escuta, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Frase g="ganho" r="ela escuta" inv={1} k2={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={CLI} seed={2} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t20 + 0.02} texto="ANTES DO MAS" size={60} />,
    },
    {
      id: "21 leva para casa", a: t21, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_casa], punch: [{ at: c.d_casa, s: 1.03 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 630)"><Frase g="ela leva para casa" r="ela escuta" inv={1} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={160} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t21 + 0.02} texto="DEPOIS DO MAS" cor="green" size={62} />,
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
