import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { ease, prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, Carimbo, Casa, type Clima, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0114-10 — "E o Thor?" (grade 14/01/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Visita perfeita → "e o Thor?" → o cachorro de quarenta quilos → ninguém olhou a regra → eram quatro, não três →
 * a pergunta com os bichos, a convenção e o regimento → a família inteira na porta. Situação ilustrativa.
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
export const MAE = { ...VIS.comprador, terno: "#3A4A60", sombraTerno: "#2C394C" };
export const PAI = { ...VIS.comprador, cabeloTipo: "curto" as const, terno: "#6E7480", sombraTerno: "#59606E" };
export const FILHA = { ...VIS.comprador, terno: "#B5483A", sombraTerno: "#93382C" };
const PELO = "#8A5A3C", PELO2 = "#6B4229";
/** Cachorro grande sentado, de frente; origem nas patas (cerca de 400 × 520). `rabo` balança com t. */
export const Cachorro: React.FC<{ t: number; lingua?: boolean }> = ({ t, lingua = true }) => <g stroke={INK} strokeWidth={11} strokeLinejoin="round" strokeLinecap="round"><g transform={`rotate(${16 * Math.sin(t * 13)} 130 -60)`}><path d="M130 -60 q90 -20 110 -110" fill="none" strokeWidth={54} /><path d="M130 -60 q90 -20 110 -110" fill="none" stroke={PELO} strokeWidth={32} /></g><path d="M-150 0 Q-190 -300 -90 -330 H90 Q190 -300 150 0 Z" fill={PELO} /><path d="M-62 -20 Q-90 -220 0 -250 Q90 -220 62 -20 Z" fill="#D8C4B0" strokeWidth={7} /><rect x={-150} y={-54} width={110} height={56} rx={28} fill={PELO} /><rect x={40} y={-54} width={110} height={56} rx={28} fill={PELO} /><path d="M-124 -500 Q-220 -480 -190 -350 Q-140 -340 -110 -420 Z" fill={PELO2} /><path d="M124 -500 Q220 -480 190 -350 Q140 -340 110 -420 Z" fill={PELO2} /><path d="M-130 -430 Q-130 -540 0 -540 Q130 -540 130 -430 Q130 -300 0 -296 Q-130 -300 -130 -430 Z" fill={PELO} /><ellipse cx={0} cy={-362} rx={76} ry={58} fill="#D8C4B0" strokeWidth={8} />{lingua ? <path d={`M-24 -330 v${46 + 8 * Math.sin(t * 11)} q24 26 48 0 v${-46 - 8 * Math.sin(t * 11)} Z`} fill="#C96A6A" strokeWidth={7} /> : null}<path d="M-34 -334 q34 26 68 0" fill="none" strokeWidth={8} /><ellipse cx={0} cy={-392} rx={27} ry={19} fill={INK} stroke="none" /><circle cx={-52} cy={-446} r={15} fill={INK} stroke="none" /><circle cx={52} cy={-446} r={15} fill={INK} stroke="none" /><circle cx={-47} cy={-451} r={5} fill="#F4F4F2" stroke="none" /><circle cx={57} cy={-451} r={5} fill="#F4F4F2" stroke="none" /><rect x={-104} y={-314} width={208} height={34} rx={16} fill={A.hex} strokeWidth={8} /></g>;
const Janela: React.FC = () => <g stroke={INK} strokeWidth={11} strokeLinejoin="round"><rect x={-330} y={-170} width={660} height={340} rx={12} fill="#22304A" />{[[-290, 130, 110], [-160, 210, 90], [-50, 110, 120], [90, 230, 100], [210, 150, 100]].map(([x, h, w], i) => <rect key={i} x={x} y={170 - h} width={w} height={h} fill={i % 2 ? "#3A4A60" : "#59606E"} strokeWidth={7} />)}<path d="M0 -170 V170" strokeWidth={16} stroke="#C4C8D0" /><rect x={-330} y={-170} width={660} height={340} rx={12} fill="none" stroke="#C4C8D0" strokeWidth={18} /></g>;
const Linha: React.FC<{ k: string; p: number; tipo: "ok" | "q" | "bola" }> = ({ k, p, tipo }) => p < 0.01 ? null : <g transform={`scale(${0.7 + 0.3 * p})`} opacity={p}><rect x={-390} y={-58} width={780} height={116} rx={26} fill={tipo === "q" ? DS.cor.alerta.fundo : "#F4F4F2"} stroke={INK} strokeWidth={10} /><circle cx={-322} r={36} fill={tipo === "q" ? "#F4F4F2" : A.hex} stroke={INK} strokeWidth={8} />{tipo === "q" ? <text x={-322} y={20} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={56} fill={INK}>?</text> : <path d="M-338 0 l12 14 l22 -28" fill="none" stroke={DS.cor.acento.ink} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />}<text x={-258} y={21} fontFamily={F.sans} fontWeight={800} fontSize={58} fill={tipo === "q" ? "#F4F4F2" : INK}>{k}</text></g>;
const Doc: React.FC<{ k: string; w?: number }> = ({ k, w = 350 }) => <g stroke={INK} strokeWidth={11} strokeLinejoin="round"><path d={`M${-w / 2} -200 H${w / 2 - 70} L${w / 2} -130 V200 H${-w / 2} Z`} fill="#F4F4F2" /><rect x={-w / 2} y={-90} width={w} height={96} fill={A.hex} /><Tx y={-24} s={46} cor={DS.cor.acento.ink}>{k}</Tx>{[56, 100, 144].map((y) => <path key={y} d={`M${-w / 2 + 50} ${y} H${w / 2 - 50}`} strokeWidth={14} stroke="#C4C8D0" strokeLinecap="round" />)}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_filha - 0.35;
  const t3 = c.t_cachorro - 0.65;
  const t4 = c.t_descobriu - 0.4;
  const t5 = c.p_vaga - 0.6;
  const t6 = c.p_embora - 0.75;
  const t7 = c.v_cadastro - 0.3;
  const t8 = c.v_quatro - 1.2;
  const t9 = c.a_pergunte - 1.0;
  const t10 = c.a_convencao - 0.85;
  const t11 = c.a_elevador - 1.1;
  const t12 = c.d_cachorro - 0.65;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 visita perfeita", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.014, hits: [c.h_perfeita], punch: [{ at: c.h_perfeita, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={-0.4} x={540} y={600}><Janela /></Pop>
          <Personagem t={t} x={210} y={FLOOR} s={0.84} v={MAE} seed={5} humor="feliz" olhar={0.6} />
          <Personagem t={t} x={430} y={FLOOR} s={0.86} v={PAI} seed={2} humor="feliz" olhar={0.5} />
          <Personagem t={t} x={615} y={FLOOR} s={0.58} v={FILHA} seed={7} humor="feliz" olhar={0.4} />
          <Personagem t={t} x={850} y={FLOOR} s={0.88} v={VIS.A} flip seed={3} acentos={ac} humor="feliz" olhar={0.5} braco={gesto(t, 0.2, 10, 130)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.02} texto="VISITA PERFEITA" cor="green" size={52} />,
    },
    {
      id: "2 e o Thor", a: t2, b: t3, clima: "evento", vin: 0.82, push: 0.016, hits: [c.h_filha, c.h_thor], punch: [{ at: c.h_thor, s: 1.07 }],
      svg: (t) => (
        <>
          {t > c.h_thor - 0.75 ? <Pop t={t} at={c.h_thor - 0.75} x={440} y={600}><Balao w={660} h={270} t={t} bico={0.4}><Tx y={38} s={118}>E o Thor?</Tx></Balao></Pop> : null}
          <Personagem t={t} x={360} y={FLOOR} s={0.82} v={FILHA} seed={7} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, c.h_filha - 0.2, 10, 165)} />
          <Personagem t={t} x={800} y={FLOOR} s={0.94} v={VIS.A} flip seed={3} humor={t > c.h_thor ? "espanto" : "feliz"} olhar={0.6} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="A FILHA PERGUNTA" size={52} />,
    },
    {
      id: "3 o cachorro", a: t3, b: t4, clima: "ganho", vin: 0.78, push: 0.02, hits: [c.t_cachorro, c.t_quarenta], punch: [{ at: c.t_cachorro, s: 1.08 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={820} cor={aa(1)} p={0.8} />
          <g transform={`translate(540 ${FLOOR + 10}) scale(${1.0 * Math.min(1, prog(t, t3 - 0.1, 0.35, ease.out))})`}><Cachorro t={t} /></g>
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.t_quarenta - 0.1} x={540} y={680} texto="40 QUILOS" cor="green" size={110} rot={-4} />,
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="ESTE É O THOR" cor="green" />,
      flash: c.t_cachorro,
    },
    {
      id: "4 descobriu ali", a: t4, b: t5, clima: "dilema", vin: 0.82, push: 0.014, hits: [c.t_descobriu], punch: [{ at: c.t_descobriu, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t4 + 0.1} x={540} y={610}><Balao w={760} h={260} t={t} bico={0.35}><Tx y={36} s={86}>Tem cachorro?!</Tx></Balao></Pop>
          <Personagem t={t} x={330} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0.7} braco={gesto(t, c.t_descobriu, 10, 80)} />
          <g transform={`translate(760 ${FLOOR + 6}) scale(0.84)`}><Cachorro t={t} /></g>
        </>
      ),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="SÓ DESCOBRIU NA SALA" cor="red" size={52} />,
    },
    {
      id: "5 a regra", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.01, hits: [c.p_vaga, c.p_preco, c.p_regra], punch: [{ at: c.p_regra, s: 1.06 }],
      svg: (t) => (
        <>
          {([["A vaga", c.p_vaga, "ok"], ["O preço", c.p_preco, "ok"], ["Regra sobre animais", c.p_regra, "q"]] as [string, number, "ok" | "q"][]).map(([k, at, tipo], i) => <g key={k} transform={`translate(540 ${500 + i * 142})`}><Linha k={k} p={prog(t, at - 0.25, 0.2)} tipo={tipo} /></g>)}
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor={t > c.p_regra - 0.8 ? "triste" : "feliz"} olhar={0.3} braco={gesto(t, c.p_vaga, 10, t > c.p_regra - 0.5 ? 40 : 130)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="NINGUÉM TINHA OLHADO" cor="red" size={52} />,
    },
    {
      id: "6 foi pensar", a: t6, b: t7, clima: "conflito", vin: 0.82, push: 0.014, hits: [c.p_embora], punch: [{ at: c.p_embora, s: 1.05 }],
      svg: (t) => { const x = 50 * prog(t, c.p_embora - 0.2, 1.2, ease.inOut); return (
        <>
          <Pop t={t} at={t6 + 0.05} x={420} y={600}><Balao w={720} h={250} t={t} bico={0.3}><Tx y={34} s={88}>Vamos pensar…</Tx></Balao></Pop>
          <Personagem t={t} x={230 - x} y={FLOOR} s={0.86} v={MAE} flip seed={5} humor="triste" olhar={0.5} />
          <Personagem t={t} x={450 - x} y={FLOOR} s={0.86} v={PAI} flip seed={2} humor="triste" olhar={0.5} />
          <Personagem t={t} x={630 - x} y={FLOOR} s={0.58} v={FILHA} flip seed={7} humor="triste" olhar={0.5} />
          <Personagem t={t} x={870} y={FLOOR} s={0.88} v={VIS.A} flip seed={3} acentos={ac} humor="triste" olhar={0.6} />
        </>
      ); },
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="E A FAMÍLIA SAIU" cor="red" />,
    },
    {
      id: "7 cadastro", a: t7, b: t8, clima: "dilema", vin: 0.8, push: 0.014, hits: [c.v_cadastro], punch: [{ at: c.v_cadastro + 0.5, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t7 - 0.05} x={540} y={630}><g stroke={INK} strokeWidth={11}><rect x={-370} y={-190} width={740} height={380} rx={30} fill="#F4F4F2" /><rect x={-150} y={-222} width={300} height={64} rx={20} fill="#8C939F" /></g><Tx y={-62} s={62}>CADASTRO</Tx><Tx x={-90} y={96} s={74}>Moradores:</Tx><Tx x={236} y={112} s={132} cor={DS.cor.alerta.fundo}>3</Tx></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.2} braco={gesto(t, c.v_cadastro, 10, 120)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="NO CADASTRO" />,
    },
    {
      id: "8 sempre foram quatro", a: t8, b: t9, clima: "ganho", vin: 0.76, push: 0.012, hits: [c.v_quatro], punch: [{ at: c.v_quatro, s: 1.07 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={980} cor={aa(1)} p={0.7} />
          <Pop t={t} at={c.v_quatro - 0.2} x={540} y={630}><circle r={170} fill={A.hex} stroke={INK} strokeWidth={13} /><Tx y={78} s={220} cor={DS.cor.acento.ink}>4</Tx></Pop>
          <Personagem t={t} x={190} y={FLOOR} s={0.86} v={MAE} seed={5} humor="feliz" olhar={0.5} />
          <Personagem t={t} x={410} y={FLOOR} s={0.88} v={PAI} seed={2} acentos={ac} humor="feliz" olhar={0.5} />
          <Personagem t={t} x={595} y={FLOOR} s={0.58} v={FILHA} seed={7} humor="feliz" olhar={0.6} braco={gesto(t, c.v_quatro, 10, 150)} />
          <g transform={`translate(820 ${FLOOR + 6}) scale(0.78)`}><Cachorro t={t} /></g>
        </>
      ),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="PARA A FAMÍLIA" cor="green" />,
    },
    {
      id: "9 a pergunta", a: t9, b: t10, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_pergunte, c.a_bichos], punch: [{ at: c.a_bichos, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={c.a_pergunte - 0.5} x={540} y={620}><Balao w={840} h={350} t={t} bico={0.35}><Tx y={-34} s={72}>Quem mora com você,</Tx>{t > c.a_bichos - 0.35 ? <rect x={-388} y={2} width={776} height={104} rx={22} fill={A.hex} /> : null}<Tx y={78} s={76}>contando os bichos?</Tx></Balao></Pop>
          <Personagem t={t} x={310} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, c.a_pergunte - 0.3, 10, 130)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.92} v={MAE} flip seed={5} humor="feliz" olhar={0.6} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="NA PRIMEIRA CONVERSA" cor="green" size={52} />,
    },
    {
      id: "10 documentos", a: t10, b: t11, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_convencao], punch: [{ at: c.a_convencao + 0.7, s: 1.04 }],
      svg: (t) => (
        <>
          <Pop t={t} at={c.a_convencao - 0.35} x={315} y={640} rot={-3}><Doc k="CONVENÇÃO" w={400} /></Pop>
          {t > c.a_convencao + 0.55 ? <Pop t={t} at={c.a_convencao + 0.55} x={765} y={640} rot={3}><Doc k="REGIMENTO" w={400} /></Pop> : null}
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.5 * Math.sin(t * 2.2)} braco={gesto(t, c.a_convencao - 0.2, 10, 110)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="DEPOIS, CONFIRA" cor="green" />,
    },
    {
      id: "11 o que olhar", a: t11, b: t12, clima: "explicacao", vin: 0.78, push: 0.01, hits: [c.a_elevador, c.a_barulho], punch: [{ at: c.a_barulho, s: 1.05 }],
      svg: (t) => (
        <>
          {([["Elevador", c.a_elevador], ["Áreas comuns", c.a_elevador + 0.55], ["Barulho", c.a_barulho]] as [string, number][]).map(([k, at], i) => <g key={k} transform={`translate(540 ${500 + i * 142})`}><Linha k={k} p={prog(t, at - 0.25, 0.2)} tipo="bola" /></g>)}
          <Personagem t={t} x={330} y={FLOOR} s={0.9} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.5} braco={gesto(t, c.a_elevador - 0.2, 10, 140)} />
          <g transform={`translate(770 ${FLOOR + 6}) scale(0.78)`}><Cachorro t={t} /></g>
        </>
      ),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="O QUE A REGRA DIZ SOBRE" size={50} />,
    },
    {
      id: "12 família inteira", a: t12, b: tFim, clima: "ganho", vin: 0.72, push: 0.012, hits: [c.d_cachorro, c.d_familia], punch: [{ at: c.d_familia, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t12 - 0.05} x={540} y={860}><Casa w={440} /></Pop>
          <Holofote x={540} chao={FLOOR} w={980} cor={aa(1)} p={0.8} />
          <Personagem t={t} x={190} y={FLOOR} s={0.86} v={MAE} seed={5} acentos={ac} humor="feliz" olhar={0.5} braco={gesto(t, c.d_familia, 10, 150)} />
          <Personagem t={t} x={410} y={FLOOR} s={0.88} v={PAI} seed={2} humor="feliz" olhar={0.5} />
          <Personagem t={t} x={595} y={FLOOR} s={0.58} v={FILHA} seed={7} humor="feliz" olhar={0.6} braco={gesto(t, c.d_cachorro, 10, 140)} />
          <g transform={`translate(820 ${FLOOR + 6}) scale(0.78)`}><Cachorro t={t} /></g>
        </>
      ),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="A FAMÍLIA INTEIRA" cor="green" />,
      flash: c.d_familia,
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
