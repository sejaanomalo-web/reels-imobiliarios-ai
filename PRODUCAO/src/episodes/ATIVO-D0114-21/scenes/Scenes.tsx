import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, Carimbo, Casa, type Clima, Flash,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0114-21 — "A véspera da assinatura" (grade 14/01/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Três da manhã, o cliente acordado → as três perguntas → para ele é a primeira vez → o que assusta é o escuro →
 * o roteiro do dia em cinco linhas → ele dorme. Situação ilustrativa.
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
export const CLI = { ...VIS.comprador, cabeloTipo: "curto" as const, terno: "#6E7480", sombraTerno: "#59606E" };
/** Relógio digital de cabeceira. */
export const Digital: React.FC<{ h: string; verde?: boolean }> = ({ h, verde = false }) => <g><rect x={-250} y={-116} width={500} height={232} rx={40} fill="#22252C" stroke={INK} strokeWidth={12} /><rect x={-214} y={-82} width={428} height={164} rx={20} fill="#07080A" stroke={INK} strokeWidth={6} /><Tx y={50} s={140} cor={verde ? A.hex : "#F4F4F2"}>{h}</Tx></g>;
/** Cama vista de frente: cabeceira atrás e coberta na frente do personagem. */
export const Cama: React.FC<{ parte: "atras" | "frente" }> = ({ parte }) => parte === "atras" ? <g stroke={INK} strokeWidth={12} strokeLinejoin="round"><rect x={210} y={1040} width={660} height={520} rx={40} fill="#5D4636" /><rect x={330} y={1130} width={420} height={210} rx={60} fill="#F4F4F2" /></g> : <g stroke={INK} strokeWidth={12} strokeLinejoin="round"><path d="M190 1580 V1390 Q190 1340 250 1340 H830 Q890 1340 890 1390 V1580 Z" fill="#3A4A60" /><path d="M190 1410 V1390 Q190 1340 250 1340 H830 Q890 1340 890 1390 V1410 Z" fill="#C4C8D0" /></g>;
/** Pálpebras fechadas sobre o Personagem de escala s em (x, y). */
export const Dorme: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{[-28, 28].map((e) => <g key={e}><ellipse cx={e} cy={-428} rx={24} ry={25} fill={VIS.comprador.pele} /><path d={`M${e - 18} -428 q18 16 36 0`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" /></g>)}</g>;
const Faixa: React.FC<{ k: string; w?: number; s?: number; cor?: string }> = ({ k, w = 760, s = 68, cor = "#F4F4F2" }) => <g><rect x={-w / 2} y={-60} width={w} height={120} rx={28} fill={cor} stroke={INK} strokeWidth={11} /><Tx y={s * 0.35} s={s} cor={cor === "#F4F4F2" ? INK : cor === A.hex ? DS.cor.acento.ink : "#F4F4F2"}>{k}</Tx></g>;
const Papel: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`} stroke={INK} strokeWidth={10} strokeLinejoin="round"><path d="M-130 -170 H80 L130 -120 V170 H-130 Z" fill="#F4F4F2" /><path d="M80 -170 V-120 H130" fill="none" />{[-90, -46, -2, 42].map((y) => <path key={y} d={`M-90 ${y} H${y === 42 ? 20 : 88}`} stroke="#8C939F" strokeWidth={13} strokeLinecap="round" />)}<path d="M-80 120 q30 -40 54 -4 t60 -6 t50 0" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" /></g>;
const LISTA: [string, string][] = [["Onde e a que horas", "a_horas"], ["Quem vai estar lá", "a_quem"], ["O que levar", "a_levar"], ["Quanto demora", "a_demorar"]];
const Lista: React.FC<{ t: number; c: Record<string, number>; tudo?: boolean }> = ({ t, c, tudo = false }) => <g>{LISTA.map(([k, q], i) => { const p = tudo ? 1 : prog(t, c[q] - 0.25, 0.2); return p < 0.01 ? null : <g key={k} transform={`translate(0 ${-165 + i * 110}) scale(${0.7 + 0.3 * p})`} opacity={p}><rect x={-370} y={-46} width={740} height={92} rx={22} fill="#F4F4F2" stroke={INK} strokeWidth={9} /><circle cx={-314} r={30} fill={A.hex} stroke={INK} strokeWidth={7} /><Tx x={-314} y={15} s={42} cor={DS.cor.acento.ink}>{i + 1}</Tx><text x={-262} y={19} fontFamily={F.sans} fontWeight={800} fontSize={54} fill={INK}>{k}</text></g>; })}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_acordado - 0.75;
  const t3 = c.t_desistiu - 0.55;
  const t4 = c.t_demora - 1.15;
  const t5 = c.p_muitas - 0.75;
  const t6 = c.p_primeira - 0.85;
  const t7 = c.v_contrato - 1.45;
  const t8 = c.a_roteiro - 1.1;
  const t9 = c.a_horas - 1.25;
  const t10 = c.a_perguntar - 1.45;
  const t11 = c.d_cinco - 0.45;
  const t12 = c.d_sono - 0.75;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 três da manhã", a: 0, b: t2, clima: "dilema", vin: 0.9, push: 0.016, hits: [c.h_tres, c.h_assinatura], punch: [{ at: c.h_assinatura, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={-0.4} x={540} y={600}><g transform="scale(1.25)"><Digital h={Math.floor(t * 2) % 2 ? "03 00" : "03:00"} /></g></Pop>
          <Cama parte="atras" /><Personagem t={t} x={540} y={FLOOR + 60} s={0.94} v={CLI} seed={2} acentos={ac} humor="espanto" olhar={0} /><Cama parte="frente" />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.02} texto="VÉSPERA DA ASSINATURA" size={52} />,
    },
    {
      id: "2 olhando o teto", a: t2, b: t3, clima: "dilema", vin: 0.94, push: 0.022, hits: [c.h_acordado], punch: [{ at: c.h_acordado, s: 1.06 }],
      svg: (t) => (
        <>
          <g transform={`rotate(${5 * Math.sin(t * 1.8)} 540 380)`} stroke={INK} strokeWidth={11}><path d="M540 380 V560" fill="none" stroke="#8C939F" strokeWidth={12} /><path d="M420 680 Q430 560 540 556 Q650 560 660 680 Z" fill="#59606E" /><circle cx={540} cy={694} r={34} fill="#C4C8D0" /></g>
          <Cama parte="atras" /><Personagem t={t} x={540} y={FLOOR + 60} s={0.98} v={CLI} seed={2} acentos={ac} humor="espanto" olhar={0.6 * Math.sin(t * 1.4)} /><Cama parte="frente" />
        </>
      ),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="OLHANDO PARA O TETO" size={52} />,
    },
    {
      id: "3 não desistiu", a: t3, b: t4, clima: "neutra", vin: 0.8, push: 0.014, hits: [c.t_desistiu], punch: [{ at: c.t_desistiu, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t3 - 0.05} x={540} y={840}><Casa w={420} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} acentos={ac} humor="neutro" olhar={0.2} braco={gesto(t, c.t_desistiu, 10, 120)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="ELE AINDA QUER A CASA" cor="green" size={52} />,
    },
    {
      id: "4 as perguntas", a: t4, b: t5, clima: "tensao", vin: 0.82, push: 0.012, hits: [c.t_demora, c.t_entender, c.t_papel], punch: [{ at: c.t_papel, s: 1.06 }],
      svg: (t) => (
        <>
          {([["Quanto demora?", c.t_demora - 0.6, -2], ["Vou entender?", c.t_entender - 0.15, 2], ["E se faltar papel?", c.t_papel - 0.7, -2]] as [string, number, number][]).map(([k, at, r], i) => t < at ? null : <Pop key={k} t={t} at={at} x={540} y={490 + i * 148} rot={r}><Faixa k={k} w={[640, 600, 740][i]} s={72} cor={i === 2 ? DS.cor.alerta.fundo : "#F4F4F2"} /></Pop>)}
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={CLI} seed={2} acentos={ac} humor="espanto" olhar={0.5 * Math.sin(t * 5)} braco={gesto(t, c.t_entender, 10, 70)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="NA CABEÇA DELE" cor="red" />,
    },
    {
      id: "5 você já foi", a: t5, b: t6, clima: "neutra", vin: 0.8, push: 0.012, hits: [c.p_muitas], punch: [{ at: c.p_muitas, s: 1.05 }],
      svg: (t) => (
        <>
          {[0, 1, 2, 3, 4, 5].map((i) => <Pop key={i} t={t} at={t5 - 0.05 + i * 0.13} x={215 + i * 130} y={640 + (i % 2 ? -46 : 26)} rot={-10 + i * 4}><Papel s={1.05} /></Pop>)}
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, c.p_muitas - 0.3, 10, 140)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="VOCÊ JÁ FOI A MUITAS" size={52} />,
    },
    {
      id: "6 a primeira dele", a: t6, b: t7, clima: "dilema", vin: 0.82, push: 0.014, hits: [c.p_primeira, c.p_ninguem], punch: [{ at: c.p_primeira, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t6 - 0.05} x={540} y={590}><Papel s={1.15} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} acentos={ac} humor="triste" olhar={0.2} braco={gesto(t, c.p_ninguem, 10, 60)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.p_ninguem} x={540} y={828} texto="NINGUÉM CONTOU" cor="red" size={80} rot={-3} />,
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="PARA ELE, A PRIMEIRA" size={52} />,
    },
    {
      id: "7 o escuro", a: t7, b: t8, clima: "tensao", vin: 0.86, push: 0.02, hits: [c.v_contrato, c.v_escuro], punch: [{ at: c.v_escuro, s: 1.07 }],
      svg: (t) => { const e = prog(t, c.v_escuro - 0.35, 0.25); return (
        <>
          <Pop t={t} at={t7 - 0.05} x={540} y={640}><Papel s={1.5} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={CLI} seed={2} acentos={ac} humor="espanto" olhar={0.6 * Math.sin(t * 3)} />
          <rect x={-200} y={-200} width={1480} height={2320} fill="#07080A" opacity={0.86 * e} />
          {[[230, 560, 150], [830, 520, 190], [540, 760, 240]].map(([x, y, s], i) => <g key={i} opacity={e}><Tx x={x} y={y} s={s} cor="#F4F4F2">?</Tx></g>)}
        </>
      ); },
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="O QUE ASSUSTA" cor="red" />,
    },
    {
      id: "8 o roteiro", a: t8, b: t9, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_roteiro], punch: [{ at: c.a_roteiro, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={c.a_roteiro - 0.5} x={540} y={620}><Balao w={800} h={330} t={t} bico={0.5} cor={A.hex}><Tx y={-26} s={92} cor={DS.cor.acento.ink}>ROTEIRO</Tx><Tx y={82} s={92} cor={DS.cor.acento.ink}>DE AMANHÃ</Tx></Balao></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, c.a_roteiro - 0.3, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="NA VÉSPERA, MANDE" cor="green" size={52} />,
    },
    {
      id: "9 a lista", a: t9, b: t10, clima: "explicacao", vin: 0.76, push: 0.01, hits: [c.a_horas, c.a_quem, c.a_levar, c.a_demorar], punch: [{ at: c.a_levar, s: 1.03 }],
      svg: (t) => (
        <>
          <g transform="translate(540 650)"><Lista t={t} c={c} /></g>
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, c.a_horas - 0.2, 10, 130)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="O DIA DE AMANHÃ" cor="green" size={52} />,
    },
    {
      id: "10 pode perguntar", a: t10, b: t11, clima: "evento", vin: 0.76, push: 0.012, hits: [c.a_perguntar], punch: [{ at: c.a_perguntar, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t10 + 0.05} x={440} y={570}><Balao w={760} h={240} t={t} bico={0.25}><Tx y={32} s={80}>O que é isso aqui?</Tx></Balao></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0.6} braco={gesto(t, t10 + 0.15, 10, 160)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.92} v={VIS.A} flip seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, c.a_perguntar - 0.2, 10, 120)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.a_perguntar - 0.1} x={540} y={826} texto="PODE PARAR E PERGUNTAR" cor="green" size={62} rot={-3} />,
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="E AVISE" cor="green" />,
    },
    {
      id: "11 cinco linhas", a: t11, b: t12, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.d_cinco], punch: [{ at: c.d_cinco, s: 1.05 }],
      svg: (t) => (
        <>
          {[0, 1, 2, 3, 4].map((i) => <Pop key={i} t={t} at={t11 - 0.05 + i * 0.12} x={540} y={450 + i * 92}><rect x={-330 + (i === 4 ? 0 : 0)} y={-32} width={[660, 560, 610, 480, 540][i]} height={64} rx={32} fill={A.hex} stroke={INK} strokeWidth={10} /></Pop>)}
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, c.d_cinco, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="5 LINHAS SUAS" cor="green" />,
    },
    {
      id: "12 dorme", a: t12, b: tFim, clima: "ganho", vin: 0.86, push: 0.012, hits: [c.d_sono], punch: [{ at: c.d_sono, s: 1.04 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t12 - 0.05} x={540} y={600}><g transform="scale(1.25)"><Digital h="23:00" verde /></g></Pop>
          <Cama parte="atras" /><Personagem t={t} x={540} y={FLOOR + 60} s={0.94} v={CLI} seed={2} humor="feliz" olhar={0} /><Dorme x={540} y={FLOOR + 60} s={0.94} /><Cama parte="frente" />
          {[0, 1, 2].map((i) => { const p = ((t * 0.5 + i * 0.33) % 1); return <g key={i} opacity={Math.sin(Math.PI * p)}><Tx x={760 + 80 * p} y={1170 - 90 * p} s={50 + 30 * p} cor="#F4F4F2">Z</Tx></g>; })}
        </>
      ),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="UMA NOITE DE SONO DELE" cor="green" size={52} />,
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
