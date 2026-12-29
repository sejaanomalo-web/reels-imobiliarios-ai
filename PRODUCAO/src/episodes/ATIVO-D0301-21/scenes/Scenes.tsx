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
 * ATIVO-D0301-21 — "Divorciado só na vida" (grade 01/03/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Divorciou e o papel não → gaveta → proposta aceita → casado na certidão → vale o escrito → duas perguntas → certidão nova → cartório do casamento → alguns dias → dos dois lados → avisar o cartório.
 * Cena e personagens fictícios. Fontes na Parte A do roteiro.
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
/** Certidão com o estado civil: `p` 0–1 acende; `ok` divorciado. */
export const Cer: React.FC<{ p: number; ok?: boolean }> = ({ p, ok }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-290} y={-215} width={580} height={430} rx={24} fill="#F4F4F2" /><rect x={-258} y={-183} width={516} height={366} rx={14} fill="none" strokeWidth={8} stroke="#C9CDD4" /><Tx y={-104} s={64} cor={INK}>certidão</Tx><path d="M-180 -62 H180 M-120 -30 H120" strokeWidth={10} stroke="#C9CDD4" /><rect x={-226} y={16} width={452} height={130} rx={22} fill={p > 0.5 ? (ok ? A.hex : DS.cor.alerta.hex) : "#C9CDD4"} strokeWidth={11} /><Tx y={108} s={ok ? 66 : 84} cor={INK}>{ok ? "divorciado" : "casado"}</Tx></g>;
/** Gaveta fechando com o papel: `p` 0–1. */
export const Gav: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-290} y={-60} width={580} height={280} rx={20} fill="#59606E" /><rect x={-250} y={-26} width={500} height={96} rx={10} fill="#262C38" /><g transform={`translate(0 ${-20 + 90 * p}) rotate(${-6 + 6 * p})`} opacity={p < 0.9 ? 1 : 0}><rect x={-120} y={-170} width={240} height={200} rx={10} fill="#F4F4F2" /><Tx y={-96} s={46} cor={INK}>divórcio</Tx><path d="M-80 -58 H80 M-80 -24 H40" strokeWidth={9} stroke="#C9CDD4" /></g><g transform={`translate(0 ${60 * (1 - p)})`}><rect x={-262} y={-34} width={524} height={150} rx={16} fill="#C9CDD4" /><path d="M-60 40 H60" strokeWidth={26} /><path d="M-60 40 H60" strokeWidth={9} stroke="#F4F4F2" /></g></g>;
/** Apartamento e proposta aceita: `n` 0–2. */
export const Pac: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4}><rect x={-330} y={-200} width={270} height={410} rx={18} fill="#59606E" />{[0, 1, 2].map((l) => [0, 1].map((k) => <rect key={`${l}${k}`} x={-292 + k * 108} y={-160 + l * 116} width={86} height={80} rx={8} fill={l === 1 && k === 1 ? A.hex : "#C9CDD4"} strokeWidth={9} />))}</g><g transform="translate(150 0)" opacity={n > 1 ? 1 : 0.4}><path d="M-160 -200 H120 L170 -150 V205 H-160 Z" fill="#F4F4F2" /><Tx x={4} y={-96} s={58} cor={INK}>proposta</Tx><path d="M-110 -48 H120 M-110 -8 H60" strokeWidth={10} stroke="#C9CDD4" />{n > 1 ? <g transform="translate(4 98) rotate(-6)"><rect x={-138} y={-56} width={276} height={112} rx={20} fill={A.hex} /><Tx y={24} s={70} cor={INK}>aceita</Tx></g> : null}</g></g>;
/** Mesa do cartório com um papel só: `p` 0–1 carimbo desce. */
export const Mes: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-340} y={120} width={680} height={54} rx={14} fill="#59606E" /><path d="M-290 174 V215 M290 174 V215" strokeWidth={22} /><path d="M-190 60 H190 L230 120 H-230 Z" fill="#F4F4F2" /><path d="M-120 90 H60" strokeWidth={10} stroke="#C9CDD4" /><g transform={`translate(90 ${-60 + 84 * p})`}><path d="M-30 -110 Q0 -150 30 -110 L22 -30 H-22 Z" fill="#8E9096" /><rect x={-74} y={-32} width={148} height={52} rx={12} fill={A.hex} /></g><Tx x={-150} y={-40} s={66} cor="#F4F4F2">vale</Tx><Tx x={-150} y={30} s={52} cor="#F4F4F2">o escrito</Tx></g>;
/** Duas perguntas: `n` 0–2. */
export const Dqt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["seu estado civil?", "e na certidão, igual?"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-96 + i * 192})`}><rect x={-345} y={-80} width={690} height={160} rx={34} fill={on ? (i ? A.hex : "#F4F4F2") : "#59606E"} /><Tx y={22} s={i ? 58 : 66} cor={on ? INK : "#C9CDD4"}>{x}</Tx></g>; })}</g>;
/** Certidão nova com a data de hoje: `p` 0–1. */
export const Nov: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-250} y={-205} width={400} height={410} rx={22} fill="#F4F4F2" /><Tx x={-50} y={-110} s={60} cor={INK}>certidão</Tx><path d="M-200 -62 H100 M-200 -14 H100 M-200 34 H20" strokeWidth={10} stroke="#C9CDD4" /><g transform={`translate(150 90) rotate(-8) scale(${0.6 + 0.4 * p})`} opacity={p > 0.02 ? 1 : 0.4}><circle r={122} fill={A.hex} /><Tx y={-10} s={40} cor={INK}>tirada</Tx><Tx y={50} s={66} cor={INK}>hoje</Tx></g></g>;
/** Cartório do casamento recebendo o papel: `p` 0–1. */
export const Cts: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-20 -90 L150 -205 L320 -90 Z" fill="#C9CDD4" /><rect x={0} y={-90} width={300} height={290} fill="#F4F4F2" />{[40, 150, 260].map((x) => <path key={x} d={`M${x} -60 V170`} strokeWidth={26} stroke="#8E9096" />)}<path d="M-30 206 H330" strokeWidth={18} /><g transform="translate(150 -128)" fill="none" strokeWidth={10}><circle cx={-16} r={22} /><circle cx={16} r={22} /></g><g transform={`translate(${-230 + 130 * p} 40) rotate(${-8 + 8 * p})`}><rect x={-100} y={-84} width={200} height={168} rx={12} fill={A.hex} /><Tx y={-2} s={38} cor={INK}>papel do</Tx><Tx y={44} s={42} cor={INK}>divórcio</Tx></g></g>;
/** Dias passando até a escritura: `n` 0–5. */
export const Cdi: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2, 3, 4].map((i) => { const on = n > i; const u = i === 4; return <g key={i} transform={`translate(${-272 + i * 136} ${u ? 0 : 0})`} opacity={on || u ? 1 : 0.45}><rect x={-58} y={-110} width={116} height={200} rx={20} fill={on ? (u ? DS.cor.alerta.hex : A.hex) : "#59606E"} /><path d="M-58 -56 H58 M-28 -132 V-90 M28 -132 V-90" strokeWidth={12} />{u ? <path d="M-22 -14 H22 M-22 16 H22 M-22 46 H6" strokeWidth={11} /> : on ? <path d="M-24 14 L-6 34 L28 -6" fill="none" strokeWidth={15} /> : null}</g>; })}<Tx x={190} y={168} s={56} cor="#F4F4F2">escritura</Tx></g>;
/** Quem compra e quem vende: `n` 0–2. */
export const Dld: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["quem compra", "quem vende"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(${-185 + i * 370} 0)`} opacity={on ? 1 : 0.4}><rect x={-166} y={-130} width={332} height={250} rx={28} fill={on ? "#F4F4F2" : "#59606E"} /><path d="M-54 -34 L-14 8 L62 -74" fill="none" strokeWidth={38} stroke={on ? INK : "#8E9096"} /><path d="M-54 -34 L-14 8 L62 -74" fill="none" strokeWidth={19} stroke={on ? A.hex : "#59606E"} /><Tx y={84} s={43} cor={on ? INK : "#C9CDD4"}>{x}</Tx></g>; })}</g>;
/** Coração solto e a certidão corrigida: `p` 0–1. */
export const Cor: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-246 -20)"><path d="M0 70 C-120 -10 -84 -96 -34 -92 Q-8 -90 0 -60 Q8 -90 34 -92 C84 -96 120 -10 0 70 Z" fill={A.hex} /></g><g transform="translate(92 0) scale(0.84)"><Cer p={p} ok={p > 0.5} /></g></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_assinou - 0.5;
  const t3 = c.p_apartamento - 1.4;
  const t4 = c.p_casado - 1.7;
  const t5 = c.v_escrito - 1.7;
  const t6 = c.a_perguntas - 2.0;
  const t7 = c.a_nova - 1.9;
  const t8 = c.a_casou - 2.0;
  const t9 = c.a_dias - 1.0;
  const t9b = c.a_dias + 1.0;
  const t10 = c.a_compra - 1.8;
  const t11 = c.d_coracao - 0.45;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 o papel nao", a: 0, b: t2, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.h_divorciou, c.h_papel], punch: [{ at: c.h_divorciou, s: 1.0 }, { at: c.h_papel, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cer p={prog(t, c.h_papel - 0.2, 0.25)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={gesto(t, 0, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="TRÊS ANOS DEPOIS" size={64} />,
      flash: c.h_papel - 0.05,
    },
    {
      id: "2 gaveta", a: t2, b: t3, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_assinou, c.t_gaveta], punch: [{ at: c.t_assinou, s: 1.0 }, { at: c.t_gaveta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 640)"><Gav p={prog(t, c.t_gaveta - 0.4, 0.45, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="GUARDOU E ESQUECEU" size={58} />,
    },
    {
      id: "3 proposta aceita", a: t3, b: t4, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.p_apartamento, c.p_aceita], punch: [{ at: c.p_apartamento, s: 1.0 }, { at: c.p_aceita, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pac n={(t > c.p_apartamento - 0.3 ? 1 : 0) + (t > c.p_aceita - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="ACHOU O DELE" cor="green" size={74} />,
    },
    {
      id: "4 ainda casado", a: t4, b: t5, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_casado], punch: [{ at: c.p_casado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cer p={prog(t, c.p_casado - 0.25, 0.25)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="AINDA ESTÁ ASSIM" cor="red" size={64} />,
    },
    {
      id: "5 vale o escrito", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_escrito], punch: [{ at: c.v_escrito, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 660)"><Mes p={prog(t, c.v_escrito - 0.3, 0.3, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="NO CARTÓRIO" size={76} />,
    },
    {
      id: "6 duas perguntas", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_perguntas, c.a_civil, c.a_igual], punch: [{ at: c.a_perguntas, s: 1.0 }, { at: c.a_civil, s: 1.0 }, { at: c.a_igual, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 656)"><Dqt n={(t > c.a_civil - 0.9 ? 1 : 0) + (t > c.a_igual - 0.8 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="DUAS PERGUNTAS" size={66} />,
    },
    {
      id: "7 certidao nova", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_nova], punch: [{ at: c.a_nova, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 666)"><Nov p={prog(t, c.a_nova + 0.1, 0.35, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="PEÇA UMA NOVA" cor="green" size={72} />,
    },
    {
      id: "8 onde casou", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_casou], punch: [{ at: c.a_casou, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cts p={prog(t, c.a_casou - 0.5, 0.8, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="ONDE ELE CASOU" size={68} />,
    },
    {
      id: "9 alguns dias", a: t9, b: t9b, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_dias], punch: [{ at: c.a_dias, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 656)"><Cdi n={Math.max(0, Math.min(5, 1 + Math.floor((t - c.a_dias + 0.7) / 0.34)))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="LEVA ALGUNS DIAS" cor="red" size={64} />,
    },
    {
      id: "9b comece agora", a: t9b, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_dias + 1.6], punch: [{ at: c.a_dias + 1.6, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t9b} x={540} y={590}><g transform="scale(0.98)"><Cartao k="COMECE AGORA" on={false} s={76} /></g></Pop><Pop t={t} at={t9b + 0.9} x={540} y={775}><g transform="scale(0.94)"><Cartao k="NÃO NA ESCRITURA" on={true} s={62} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9b + 0.02} texto="SEM CORRERIA" cor="green" size={74} />,
    },
    {
      id: "10 dos dois lados", a: t10, b: t11, clima: "solucao", vin: 0.74, push: 0.015, hits: [c.a_compra, c.a_vende], punch: [{ at: c.a_compra, s: 1.0 }, { at: c.a_vende, s: 1.0 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 640)"><Dld n={(t > c.a_compra - 0.4 ? 1 : 0) + (t > c.a_vende - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="DOS DOIS LADOS" cor="green" size={68} />,
    },
    {
      id: "11 avisar o cartorio", a: t11, b: tFim, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_coracao, c.d_avisar], punch: [{ at: c.d_coracao, s: 1.0 }, { at: c.d_avisar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cor p={prog(t, c.d_avisar - 0.3, 0.25)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="AVISE O CARTÓRIO" cor="green" size={64} />,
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
