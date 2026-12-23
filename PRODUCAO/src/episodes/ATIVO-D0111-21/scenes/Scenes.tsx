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
 * ATIVO-D0111-21 — "Elogio não é interesse" (grade 11/01/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Ela elogia tudo e some → ele reclama do armário, da tomada e da geladeira → ele volta com a trena → educação × mudança na cabeça →
 * duas perguntas → quem quer morar arrasta os móveis. Situação ilustrativa.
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
/** Celular grande deitado sobre o palco: recorta o que rola dentro. */
const Tela: React.FC<{ id: string; children: React.ReactNode }> = ({ id, children }) => (
  <g transform="translate(0 14) scale(0.9)"><defs><clipPath id={id}><rect x={-372} y={-222} width={744} height={444} rx={26} /></clipPath></defs><rect x={-400} y={-250} width={800} height={500} rx={48} fill="#22252C" stroke={INK} strokeWidth={12} /><rect x={-372} y={-222} width={744} height={444} rx={26} fill="#3A4A60" /><g clipPath={`url(#${id})`}>{children}</g></g>
);
const ELE = { ...VIS.comprador, cabeloTipo: "curto" as const, terno: "#6E7480", sombraTerno: "#59606E" };
const Coracao: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 40 C-70 -10 -46 -62 -8 -34 L0 -26 L8 -34 C46 -62 70 -10 0 40 Z" fill={DS.cor.alerta.fundo} stroke={INK} strokeWidth={8} strokeLinejoin="round" />;
/** Armário de duas portas. */
export const Armario: React.FC<{ abre?: number }> = ({ abre = 0 }) => <g stroke={INK} strokeWidth={11} strokeLinejoin="round"><rect x={-150} y={-200} width={300} height={400} rx={10} fill="#5D4636" />{abre > 0.05 ? <g fill="#22252C"><rect x={-130} y={-180} width={260} height={360} /><path d="M-130 -60 H130 M-130 60 H130" /><rect x={-104} y={-130} width={70} height={66} fill="#C4C8D0" strokeWidth={7} /><rect x={-14} y={-112} width={110} height={48} fill={A.hex} strokeWidth={7} /><rect x={-100} y={2} width={120} height={54} fill="#8FA7B8" strokeWidth={7} /></g> : null}<path d={`M-130 -180 L${-130 + 130 * (1 - abre * 1.5)} ${-180 + 26 * abre} V${180 + 18 * abre} L-130 180 Z M130 -180 L${130 - 130 * (1 - abre * 1.5)} ${-180 + 26 * abre} V${180 + 18 * abre} L130 180 Z`} fill="#8F6B4E" />{abre < 0.3 ? <g fill="#F4F4F2" strokeWidth={6}><circle cx={-24} r={11} /><circle cx={24} r={11} /></g> : null}</g>;
const Tomada: React.FC = () => <g stroke={INK} strokeWidth={10}><rect x={-80} y={-100} width={160} height={200} rx={24} fill="#F4F4F2" />{[-34, 0, 34].map((x, i) => <circle key={x} cx={x} cy={i === 1 ? 14 : -14} r={12} fill={INK} stroke="none" />)}</g>;
const Geladeira: React.FC = () => <g stroke={INK} strokeWidth={11} strokeLinejoin="round"><rect x={-100} y={-190} width={200} height={380} rx={26} fill="#C4C8D0" /><path d="M-100 -60 H100" /><path d="M-66 -134 V-92 M-66 -30 V40" strokeWidth={15} strokeLinecap="round" /></g>;
/** Trena aberta com a fita verde. */
export const Trena: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={10} strokeLinejoin="round"><rect x={60} y={30} width={440 * p} height={46} fill={A.hex} />{Array.from({ length: Math.floor(11 * p) }).map((_, i) => <path key={i} d={`M${100 + i * 38} 30 v${i % 2 ? 16 : 26}`} strokeWidth={5} />)}<path d="M-90 80 V-20 Q-90 -80 -30 -80 H30 Q80 -80 80 -30 V80 Z" fill="#3A4A60" /><circle cx={-6} cy={0} r={36} fill="#F4F4F2" strokeWidth={8} /></g>;
const Sofa: React.FC = () => <g stroke={INK} strokeWidth={10} strokeLinejoin="round"><path d="M-190 40 V-60 Q-190 -96 -156 -96 H156 Q190 -96 190 -60 V40 Z" fill="#3A4A60" /><rect x={-226} y={-30} width={64} height={130} rx={24} fill="#4A5C74" /><rect x={162} y={-30} width={64} height={130} rx={24} fill="#4A5C74" /><rect x={-166} y={18} width={332} height={80} rx={16} fill="#4A5C74" /></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_respondeu - 0.75;
  const t3 = c.t_reclamou - 0.95;
  const t4 = c.p_voltou - 1.0;
  const t5 = c.v_elogio - 0.2;
  const t6 = c.v_reclamacao - 0.45;
  const t7 = c.a_defenda - 1.9;
  const t8 = c.a_guardar - 1.0;
  const t9 = c.a_tudo - 1.0;
  const t10 = c.d_morar - 0.65;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 elogiou", a: 0, b: t2, clima: "evento", vin: 0.8, push: 0.014, hits: [c.h_elogiou, c.h_vista, c.h_macaneta], punch: [{ at: c.h_macaneta, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={-0.4} x={540} y={610}>{t < c.h_vista - 0.2 ? <Sofa /> : t < c.h_macaneta - 0.25 ? <g stroke={INK} strokeWidth={12}><rect x={-190} y={-150} width={380} height={300} fill="#8FA7B8" /><path d="M-190 60 L-60 -40 L20 40 L100 -30 L190 60 V150 H-190 Z" fill="#59606E" /><circle cx={110} cy={-84} r={34} fill="#F4F4F2" /><path d="M0 -150 V150" /></g> : <g stroke={INK} strokeWidth={14} strokeLinejoin="round"><rect x={-130} y={-190} width={260} height={380} fill="#5D4636" /><rect x={20} y={-50} width={60} height={130} rx={20} fill="#C4C8D0" strokeWidth={9} /><path d="M50 -10 H-60 q-20 0 -20 20" fill="none" strokeWidth={30} strokeLinecap="round" /><path d="M50 -10 H-60 q-20 0 -20 20" fill="none" stroke="#F4F4F2" strokeWidth={13} strokeLinecap="round" /></g>}</Pop>
          {[0, 1, 2, 3, 4].map((i) => { const k = (t * 0.8 + i * 0.21) % 1; return <Coracao key={i} x={330 + i * 105 + 20 * Math.sin(t * 3 + i)} y={880 - 420 * k} s={0.7 * Math.min(1, k * 5) * (1 - Math.max(0, k - 0.8) * 5)} />; })}
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={2} acentos={ac} humor="feliz" olhar={0.4 * Math.sin(t * 3)} braco={gesto(t, 0.1, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.02} texto="ELA ADOROU TUDO" size={52} />,
    },
    {
      id: "2 sumiu", a: t2, b: t3, clima: "dilema", vin: 0.82, push: 0.014, hits: [c.h_respondeu], punch: [{ at: c.h_respondeu, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t2 - 0.05} x={540} y={600}><Tela id="e2"><g transform="translate(120 -110)"><rect x={-200} y={-50} width={400} height={100} rx={28} fill="#C4C8D0" stroke={INK} strokeWidth={8} /><Tx y={17} s={46}>Gostou mesmo?</Tx></g><g transform="translate(0 70)">{[0, 1, 2].map((i) => <circle key={i} cx={-70 + i * 70} r={16} fill="#8C939F" />)}</g></Tela></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0.4 * Math.sin(t * 2)} braco={gesto(t, c.h_respondeu, 10, 60)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.h_respondeu - 0.15} x={540} y={852} texto="SUMIU" cor="red" size={92} rot={-3} />,
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="NUNCA MAIS" cor="red" />,
    },
    {
      id: "3 reclamou", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.012, hits: [c.t_reclamou, c.t_armario, c.t_tomada, c.t_geladeira], punch: [{ at: c.t_armario, s: 1.05 }, { at: c.t_tomada, s: 1.05 }, { at: c.t_geladeira, s: 1.05 }],
      svg: (t) => { const q = t < c.t_tomada - 0.35 ? 0 : t < c.t_geladeira - 0.55 ? 1 : 2; return (
        <>
          <Pop t={t} at={q === 0 ? t3 - 0.05 : q === 1 ? c.t_tomada - 0.35 : c.t_geladeira - 0.55} x={540} y={636}><g transform={`scale(${q === 1 ? 1.25 : 0.8})`}>{q === 0 ? <Armario abre={0.4 * prog(t, c.t_armario, 0.4)} /> : q === 1 ? <Tomada /> : <Geladeira />}</g></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={ELE} seed={4} acentos={ac} humor="bravo" olhar={0.4} braco={gesto(t, [c.t_armario, c.t_tomada, c.t_geladeira][q] - 0.3, 10, 140)} />
        </>
      ); },
      html: (t) => t < c.t_tomada - 0.35 ? <Carimbo t={t} at={c.t_armario + 0.15} x={540} y={852} texto="PEQUENO" cor="red" size={76} rot={-3} /> : t < c.t_geladeira - 0.55 ? <Carimbo t={t} at={c.t_tomada + 0.2} x={540} y={852} texto="LONGE" cor="red" size={76} rot={3} /> : <Carimbo t={t} at={c.t_geladeira + 0.15} x={540} y={852} texto="VAI ONDE?" cor="red" size={76} rot={-3} />,
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="ELE SÓ RECLAMOU" cor="red" size={52} />,
    },
    {
      id: "4 a trena", a: t4, b: t5, clima: "evento", vin: 0.78, push: 0.016, hits: [c.p_voltou, c.p_trena], punch: [{ at: c.p_trena, s: 1.07 }],
      svg: (t) => (
        <>
          {t > c.p_voltou + 0.45 ? <Pop t={t} at={c.p_voltou + 0.45} x={350} y={640}><Trena p={0.04 + 0.96 * prog(t, c.p_trena - 0.25, 0.4)} /></Pop> : <Pop t={t} at={t4 - 0.05} x={540} y={600}><Balao w={320} h={280} t={t} bico={0.5}><Tx y={80} s={230}>?</Tx></Balao></Pop>}
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={ELE} seed={4} acentos={ac} humor={t > c.p_voltou ? "feliz" : "neutro"} olhar={0.4} braco={gesto(t, c.p_trena - 0.3, 10, 150)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.p_trena + 0.05} x={540} y={856} texto="VOLTOU" cor="green" size={84} rot={-3} />,
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="QUEM VOLTOU?" />,
    },
    {
      id: "5 educação", a: t5, b: t6, clima: "memoria", vin: 0.8, push: 0.014, hits: [c.v_elogio], punch: [{ at: c.v_elogio, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t5 - 0.05} x={540} y={610}><Coracao x={0} y={20} s={3.6} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={2} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, c.v_elogio, 10, 160)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.v_elogio + 0.3} x={540} y={850} texto="SÓ EDUCAÇÃO" cor="white" size={76} rot={-3} />,
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="ELOGIO PODE SER" size={52} />,
    },
    {
      id: "6 mudança", a: t6, b: t7, clima: "conflito", vin: 0.8, push: 0.014, hits: [c.v_reclamacao, c.v_mudanca], punch: [{ at: c.v_mudanca, s: 1.06 }],
      svg: (t) => { const k = prog(t, c.v_mudanca - 0.6, 0.9); return (
        <>
          <Pop t={t} at={t6 - 0.05} x={540} y={600}><Balao w={700} h={350} t={t} bico={0.5}><g transform={`translate(${-190} 30) scale(0.62)`}><Armario abre={0.5 * k} /></g><g transform={`translate(${330 - 250 * k} 90) scale(0.68)`} opacity={k}><Sofa /></g></Balao></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={ELE} seed={4} acentos={ac} humor={k > 0.5 ? "feliz" : "bravo"} olhar={0.3} braco={gesto(t, c.v_mudanca - 0.2, 10, 140)} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.v_mudanca} x={540} y={824} texto="JÁ ESTÁ MUDANDO" cor="green" size={66} rot={-3} />,
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="NA CABEÇA DELE" size={52} />,
    },
    {
      id: "7 não defenda", a: t7, b: t8, clima: "neutra", vin: 0.78, push: 0.012, hits: [c.a_defenda], punch: [{ at: c.a_defenda, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t7 - 0.05} x={540} y={610}><Armario /></Pop>
          <Personagem t={t} x={270} y={FLOOR} s={0.86} v={ELE} seed={4} humor="bravo" olhar={0.6} braco={gesto(t, t7 + 0.2, 20, 120)} />
          <Personagem t={t} x={810} y={FLOOR} s={0.86} v={VIS.A} flip seed={3} acentos={ac} humor="neutro" olhar={0.5} braco={gesto(t, c.a_defenda - 0.2, 10, 130)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.a_defenda - 0.15} x={540} y={852} texto="NÃO DEFENDA" cor="red" size={80} rot={-3} />,
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="RECLAMOU?" />,
    },
    {
      id: "8 guardar", a: t8, b: t9, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_guardar], punch: [{ at: c.a_guardar, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t8 - 0.05} x={650} y={560}><Balao w={620} h={250} t={t} bico={0.75}><Tx y={-14} s={58}>O que você precisa</Tx><Tx y={62} s={58}>guardar aqui?</Tx></Balao></Pop>
          <Personagem t={t} x={270} y={FLOOR} s={0.88} v={ELE} seed={4} humor="feliz" olhar={0.6} braco={gesto(t, c.a_guardar + 0.3, 10, 130)} />
          <Personagem t={t} x={810} y={FLOOR} s={0.88} v={VIS.A} flip seed={3} acentos={ac} humor="feliz" olhar={0.5} braco={gesto(t, c.a_guardar - 0.4, 10, 130)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="PERGUNTE" cor="green" />,
    },
    {
      id: "9 mudaria", a: t9, b: t10, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_tudo, c.a_primeiro], punch: [{ at: c.a_primeiro, s: 1.05 }],
      svg: (t) => (
        <>
          {t < c.a_tudo + 0.55 ? <Pop t={t} at={t9 - 0.05} x={350} y={600}><Coracao x={0} y={10} s={2.6} /></Pop> : <Pop t={t} at={c.a_tudo + 0.55} x={650} y={560}><Balao w={620} h={250} t={t} bico={0.75}><Tx y={-14} s={64}>O que você</Tx><Tx y={62} s={64}>mudaria primeiro?</Tx></Balao></Pop>}
          <Personagem t={t} x={270} y={FLOOR} s={0.88} v={VIS.comprador} seed={2} humor={t > c.a_primeiro ? "espanto" : "feliz"} olhar={0.6} braco={gesto(t, t9 + 0.1, 10, 140)} />
          <Personagem t={t} x={810} y={FLOOR} s={0.88} v={VIS.A} flip seed={3} acentos={ac} humor="feliz" olhar={0.5} braco={gesto(t, c.a_tudo + 0.5, 10, 130)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="GOSTOU DE TUDO?" cor="green" size={52} />,
    },
    {
      id: "10 arrastar", a: t10, b: tFim, clima: "ganho", vin: 0.7, push: 0.012, hits: [c.d_morar, c.d_arrastar], punch: [{ at: c.d_arrastar, s: 1.06 }],
      svg: (t) => { const k = prog(t, c.d_arrastar - 0.4, 1.2); return (
        <>
          <Pop t={t} at={t10 - 0.05} x={540} y={800}><g transform="scale(0.8)"><Casa w={400} cor="#E8E2D6" teto={A.hex} /></g></Pop>
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.9} />
          <g transform={`translate(${560 + 170 * k} ${FLOOR - 100})`}><Sofa /></g>
          <Personagem t={t} x={260 + 150 * k} y={FLOOR} s={0.88} v={ELE} seed={4} acentos={ac} humor="feliz" olhar={0.7} braco={gesto(t, c.d_arrastar - 0.4, 20, 90)} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.d_arrastar} x={540} y={856} texto="JÁ ESTÁ MORANDO" cor="green" size={72} rot={-3} />,
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="QUEM QUER MORAR" cor="green" size={52} />,
      flash: c.d_arrastar,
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
