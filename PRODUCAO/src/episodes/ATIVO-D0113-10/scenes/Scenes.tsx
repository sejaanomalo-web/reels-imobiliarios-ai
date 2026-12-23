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
 * ATIVO-D0113-10 — "Você compraria esse apartamento?" (grade 13/01/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * A pergunta na visita → "compraria!" sem respirar → ela pensa no ganho dele → ele compraria todos → propaganda →
 * resposta em duas partes: minha vida não, a sua sim → o não que dá peso ao sim. Situação ilustrativa.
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
const CLI = { ...VIS.comprador, terno: "#3A4A60", sombraTerno: "#2C394C" };
/** Janela da sala vazia, com a cidade ao fundo. */
export const Janela: React.FC = () => <g stroke={INK} strokeWidth={11} strokeLinejoin="round"><rect x={-330} y={-190} width={660} height={380} rx={12} fill="#22304A" />{[[-290, 150, 110], [-170, 230, 90], [-60, 120, 120], [80, 260, 100], [200, 170, 110]].map(([x, h, w], i) => <g key={i}><rect x={x} y={190 - h} width={w} height={h} fill={i % 2 ? "#3A4A60" : "#59606E"} strokeWidth={7} />{[0, 1].map((k) => <rect key={k} x={x + 20 + k * 36} y={214 - h} width={20} height={26} fill="#F4F4F2" stroke="none" opacity={0.85} />)}</g>)}<path d="M0 -190 V190 M-330 0 H330" strokeWidth={16} stroke="#C4C8D0" /><rect x={-330} y={-190} width={660} height={380} rx={12} fill="none" stroke="#C4C8D0" strokeWidth={18} /></g>;
const Pred: React.FC<{ cor: string }> = ({ cor }) => <g stroke={INK} strokeWidth={9}><rect x={-100} y={-300} width={200} height={300} rx={10} fill={cor} />{[0, 1, 2, 3].map((r) => [0, 1, 2].map((k) => <rect key={`${r}${k}`} x={-74 + k * 54} y={-272 + r * 62} width={38} height={38} fill="#F4F4F2" strokeWidth={6} />))}</g>;
const Bloco: React.FC<{ w: number; h?: number; k: string; s: number; verde?: boolean; cor?: string }> = ({ w, h = 130, k, s, verde = false, cor }) => <g><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={28} fill={cor ?? (verde ? A.hex : "#F4F4F2")} stroke={INK} strokeWidth={11} /><Tx y={s * 0.36} s={s} cor={cor ? "#F4F4F2" : verde ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_respira - 0.75;
  const t3 = c.t_pensa - 0.4;
  const t4 = c.p_ontem - 0.85;
  const t5 = c.v_opiniao - 1.25;
  const t6 = c.a_duas - 0.6;
  const t7 = c.a_minha - 0.55;
  const t8 = c.a_sua - 0.45;
  const t9 = c.d_nao - 0.45;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 a pergunta", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.014, hits: [c.h_cliente, c.h_compraria], punch: [{ at: c.h_compraria, s: 1.05 }],
      svg: (t) => (
        <>
          {t < c.h_compraria - 0.45 ? <Pop t={t} at={-0.4} x={540} y={620}><Janela /></Pop> : <Pop t={t} at={c.h_compraria - 0.45} x={500} y={600}><Balao w={760} h={310} t={t} bico={0.25}><Tx y={-20} s={88}>Você compraria</Tx><Tx y={78} s={88}>esse aqui?</Tx></Balao></Pop>}
          <Personagem t={t} x={290} y={FLOOR} s={0.92} v={CLI} seed={5} acentos={ac} humor={t > c.h_compraria - 0.5 ? "neutro" : "feliz"} olhar={0.6} braco={gesto(t, c.h_compraria - 0.4, 10, 120)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.92} v={VIS.A} flip seed={3} humor={t > c.h_compraria ? "espanto" : "feliz"} olhar={0.5} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.02} texto="NO MEIO DA VISITA" size={52} />,
    },
    {
      id: "2 compraria", a: t2, b: t3, clima: "evento", vin: 0.78, push: 0.016, hits: [c.t_compraria], punch: [{ at: c.t_compraria, s: 1.08 }],
      svg: (t) => (
        <>
          {t > c.t_compraria - 0.55 ? <Pop t={t} at={c.t_compraria - 0.55} x={540} y={600}><Balao w={820} h={270} t={t} bico={0.5}><Tx y={36} s={112}>COMPRARIA!</Tx></Balao></Pop> : null}
          <Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, c.t_compraria - 0.4, 10, 165)} bracoE={-20} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="SEM RESPIRAR" cor="red" />,
    },
    {
      id: "3 ela pensa", a: t3, b: t4, clima: "dilema", vin: 0.82, push: 0.014, hits: [c.t_pensa, c.t_ganha], punch: [{ at: c.t_ganha, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t3 - 0.05} x={540} y={590}><g fill="#F4F4F2" stroke={INK} strokeWidth={11}><path d="M-250 90 Q-360 70 -330 -30 Q-330 -120 -220 -116 Q-170 -190 -60 -166 Q30 -210 120 -156 Q240 -176 270 -90 Q360 -60 326 30 Q320 110 210 104 Q130 160 30 122 Q-90 160 -160 108 Q-200 120 -250 90 Z" /><circle cx={40} cy={196} r={28} /><circle cx={16} cy={262} r={17} /></g><Tx y={-26} s={70}>ELE GANHA</Tx><Tx y={56} s={70} cor={t > c.t_ganha - 0.15 ? DS.cor.alerta.fundo : INK}>SE EU COMPRAR</Tx></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={CLI} seed={5} acentos={ac} humor="bravo" olhar={0.5} braco={gesto(t, c.t_pensa, 10, 40)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="ELA PENSA" cor="red" />,
    },
    {
      id: "4 compraria todos", a: t4, b: t5, clima: "conflito", vin: 0.8, push: 0.01, hits: [c.p_ontem, c.p_sexta, c.p_ninguem], punch: [{ at: c.p_ninguem + 0.2, s: 1.05 }],
      svg: (t) => (
        <>
          {([["HOJE", t4 - 0.05, 250, "#59606E"], ["ONTEM", c.p_ontem - 0.2, 540, "#3A4A60"], ["SEXTA", c.p_sexta - 0.2, 830, "#6E7480"]] as [string, number, number, string][]).map(([k, at, x, cor]) => t < at ? null : <g key={k}><Pop t={t} at={at} x={x} y={740}><Pred cor={cor} /><g transform="translate(0 44)"><Bloco w={230} h={78} k={k} s={48} /></g></Pop><Pop t={t} at={at + 0.5} x={x} y={580} rot={-8}><Bloco w={276} h={84} k="COMPRARIA" s={39} verde /></Pop></g>)}
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.5 * Math.sin(t * 2)} braco={gesto(t, c.p_ontem - 0.3, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="ELE COMPRARIA TODOS" cor="red" size={52} />,
    },
    {
      id: "5 propaganda", a: t5, b: t6, clima: "conflito", vin: 0.82, push: 0.016, hits: [c.v_opiniao, c.v_propaganda], punch: [{ at: c.v_propaganda, s: 1.07 }],
      svg: (t) => (
        <>
          {[0, 1, 2].map((i) => <Pop key={i} t={t} at={t5 - 0.05 + i * 0.22} x={250 + i * 290} y={590 + (i % 2 ? -50 : 0)} rot={[-6, 0, 6][i]}><Bloco w={250} h={170} k="SIM" s={108} verde={false} /></Pop>)}
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor={t > c.v_propaganda - 0.2 ? "triste" : "feliz"} olhar={0.2} braco={gesto(t, c.v_opiniao, 10, 60)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.v_propaganda - 0.05} x={540} y={800} texto="PROPAGANDA" cor="red" size={96} rot={-3} />,
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="SIM PARA TUDO" cor="red" />,
    },
    {
      id: "6 duas partes", a: t6, b: t7, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_duas, c.a_verdade], punch: [{ at: c.a_verdade, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t6 - 0.05} x={540} y={590}><g stroke={INK} strokeWidth={11}><rect x={-400} y={-140} width={390} height={280} rx={30} fill="#C4C8D0" /><rect x={10} y={-140} width={390} height={280} rx={30} fill={t > c.a_duas ? A.hex : "#F4F4F2"} /></g><Tx x={-205} y={-14} s={66}>A MINHA</Tx><Tx x={-205} y={70} s={66}>VIDA</Tx><Tx x={205} y={-14} s={66} cor={t > c.a_duas ? DS.cor.acento.ink : INK}>A SUA</Tx><Tx x={205} y={70} s={66} cor={t > c.a_duas ? DS.cor.acento.ink : INK}>VIDA</Tx></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, c.a_duas - 0.2, 10, 150)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.a_verdade - 0.1} x={540} y={830} texto="SÓ A VERDADE" cor="green" size={76} rot={-3} />,
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="EM DUAS PARTES" cor="green" />,
    },
    {
      id: "7 minha vida", a: t7, b: t8, clima: "neutra", vin: 0.78, push: 0.012, hits: [c.a_minha, c.a_trabalho], punch: [{ at: c.a_trabalho, s: 1.04 }],
      svg: (t) => { const p = prog(t, c.a_trabalho - 0.3, 0.9, ease.inOut); return (
        <>
          <Pop t={t} at={t7 - 0.05} x={540} y={490}><Bloco w={780} h={130} k="PARA A MINHA: NÃO" s={70} /></Pop>
          {t > c.a_trabalho - 0.4 ? <g><path d="M250 760 C380 660 460 860 580 750 S760 660 830 760" fill="none" stroke={INK} strokeWidth={40} strokeLinecap="round" /><path d="M250 760 C380 660 460 860 580 750 S760 660 830 760" fill="none" stroke="#C4C8D0" strokeWidth={22} strokeLinecap="round" strokeDasharray="760" strokeDashoffset={760 * (1 - p)} /><Pop t={t} at={c.a_trabalho - 0.4} x={210} y={720}><Bloco w={230} h={96} k="CASA" s={56} /></Pop><Pop t={t} at={c.a_trabalho + 0.45} x={850} y={720}><Bloco w={300} h={96} k="TRABALHO" s={45} cor={DS.cor.alerta.fundo} /></Pop></g> : null}
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.4} braco={gesto(t, c.a_minha, 10, 100)} />
        </>
      ); },
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="PRIMEIRA PARTE" />,
    },
    {
      id: "8 sua vida", a: t8, b: t9, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_sua, c.a_escola, c.a_quarto], punch: [{ at: c.a_quarto, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t8 - 0.05} x={540} y={480}><Bloco w={640} h={130} k="PARA A SUA: SIM" s={72} verde /></Pop>
          {([["Escola a 2 quadras", c.a_escola], ["Quarto para a sua mãe", c.a_quarto]] as [string, number][]).map(([k, at], i) => { const p = prog(t, at - 0.2, 0.2); return p < 0.01 ? null : <g key={k} transform={`translate(540 ${640 + i * 138}) scale(${0.7 + 0.3 * p})`} opacity={p}><rect x={-390} y={-56} width={780} height={112} rx={26} fill="#F4F4F2" stroke={INK} strokeWidth={10} /><circle cx={-322} r={36} fill={A.hex} stroke={INK} strokeWidth={8} /><path d="M-338 0 l12 14 l22 -28" fill="none" stroke={DS.cor.acento.ink} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" /><text x={-262} y={20} fontFamily={F.sans} fontWeight={800} fontSize={56} fill={INK}>{k}</text></g>; })}
          <Personagem t={t} x={290} y={FLOOR} s={0.88} v={CLI} seed={5} humor="feliz" olhar={0.6} />
          <Personagem t={t} x={790} y={FLOOR} s={0.88} v={VIS.A} flip seed={3} acentos={ac} humor="feliz" olhar={0.5} braco={gesto(t, c.a_escola - 0.2, 10, 130)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="SEGUNDA PARTE" cor="green" />,
    },
    {
      id: "9 peso", a: t9, b: tFim, clima: "ganho", vin: 0.7, push: 0.012, hits: [c.d_nao, c.d_peso], punch: [{ at: c.d_peso, s: 1.06 }],
      svg: (t) => { const q = prog(t, c.d_peso - 0.25, 0.25, ease.in); return (
        <>
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.9} />
          <Pop t={t} at={t9 - 0.05} x={300} y={760}><Bloco w={300} h={140} k="NÃO" s={92} /></Pop>
          {q > 0.01 ? <g transform={`translate(720 ${660 - 420 * (1 - q)})`} opacity={q}><Bloco w={450} h={340} k="SIM" s={196} verde /></g> : null}
          <Personagem t={t} x={290} y={FLOOR} s={0.88} v={CLI} seed={5} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, c.d_peso, 10, 140)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.88} v={VIS.A} flip seed={3} humor="feliz" olhar={0.5} />
        </>
      ); },
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="O NÃO DÁ PESO AO SIM" cor="green" size={52} />,
      flash: c.d_peso,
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
