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
 * ATIVO-D0212-10 — "Quantas pessoas já vieram ver?" (grade 12/02/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * A pergunta → a fila imaginária → a desconfiança → o que os outros viram → quatro pessoas e quatro opiniões → quatro contra quarenta.
 * Situação e números ilustrativos.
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
/** Pessoinha de recorte (~110 de altura, pés em 0). */
const Pi: React.FC<{ c: string }> = ({ c }) => <g strokeWidth={8}><path d="M-26 0 V-44 Q-26 -66 0 -66 Q26 -66 26 -44 V0 Z" fill={c} /><circle cy={-86} r={20} fill={c} /></g>;
/** Fila imaginária (740 × 430): 40 pessoas; `x` riscada. */
export const FilaI: React.FC<{ n: number; x?: boolean }> = ({ n, x = false }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={90} fill="#F4F4F2" />{Array.from({ length: 40 }, (_, i) => n > i ? <g key={i} transform={`translate(${-306 + (i % 10) * 68} ${-96 + Math.floor(i / 10) * 92}) scale(0.8)`}><Pi c={["#59606E", "#8E9096", "#3A4A60"][(i * 5) % 3]} /></g> : null)}{x ? <path d="M-300 -170 L300 170 M300 -170 L-300 170" stroke={DS.cor.alerta.fundo} strokeWidth={34} /> : null}</g>;
/** A mesma frase ouvida três vezes. */
export const Eco: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2].map((i) => n > i ? <g key={i} transform={`translate(${-60 + i * 60} ${-140 + i * 140})`}><rect x={-290} y={-58} width={580} height={116} rx={34} fill={["#8E9096", "#C9CDD4", "#F4F4F2"][i]} /><Tx y={26} s={72} cor={INK}>muita gente!</Tx></g> : null)}</g>;
/** Três dúvidas que acendem. */
export const Duv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["vaga", "sol", "condomínio"].map((x, i) => <g key={x} transform={`translate(${-250 + 250 * i} 0)`}><rect x={-116} y={-190} width={232} height={380} rx={22} fill={n > i ? "#F4F4F2" : "#8E9096"} />{n > i ? <Tx y={56} s={230} cor={DS.cor.alerta.fundo}>?</Tx> : null}<Tx y={150} s={i === 2 ? 34 : 62} cor={INK}>{x}</Tx></g>)}</g>;
/** Quatro visitantes com a opinião de cada um. */
export const Quatro: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[["cozinha", "pequena"], ["queria", "2 vagas"], ["está", "pensando"], ["está", "pensando"]].map(([a, b], i) => <g key={i} transform={`translate(${-188 + 376 * (i % 2)} ${-110 + 220 * Math.floor(i / 2)})`} opacity={n > i ? 1 : 0.35}><rect x={-178} y={-98} width={356} height={196} rx={24} fill={n > i ? "#F4F4F2" : "#59606E"} /><g transform="translate(-116 62) scale(1.15)"><Pi c={n > i ? A.hex : "#3A3F4A"} /></g>{n > i ? <g><Tx x={46} y={-8} s={45} cor={INK}>{a}</Tx><Tx x={46} y={48} s={45} cor={INK}>{b}</Tx></g> : null}</g>)}</g>;
/** Caderno da saída da visita. */
export const Cad: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-330} y={-215} width={660} height={430} rx={18} fill="#F4F4F2" /><path d="M-250 -215 V215" stroke={DS.cor.alerta.fundo} strokeWidth={9} />{["cozinha pequena", "2 vagas", "pensando"].map((x, i) => <g key={x} transform={`translate(0 ${-110 + i * 122})`}><path d="M-220 44 H300" stroke="#C9CDD4" strokeWidth={7} />{n > i ? <Tx x={40} y={22} s={62} cor={INK}>{x}</Tx> : null}{n > i ? <circle cx={-290} cy={0} r={18} fill={A.hex} strokeWidth={7} /> : null}</g>)}</g>;
/** Balança: 4 de verdade contra 40 inventados; `p` 0–1 inclina para o 4. */
export const Bal4: React.FC<{ p: number }> = ({ p }) => { const a = -13 * p; const y = (x: number) => x * Math.tan((a * Math.PI) / 180); return <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-70 205 H70 L30 170 H-30 Z" fill="#C9CDD4" /><path d="M0 170 V-150" strokeWidth={30} stroke="#C9CDD4" /><path d={`M-250 ${-150 + y(-250)} L250 ${-150 + y(250)}`} strokeWidth={22} stroke="#F4F4F2" />{[-250, 250].map((x) => <g key={x} transform={`translate(${x} ${-150 + y(x)})`}><path d="M0 0 L-90 130 M0 0 L90 130" strokeWidth={8} stroke="#C9CDD4" /><path d="M-116 130 H116 Q100 210 0 210 Q-100 210 -116 130 Z" fill={x < 0 ? A.hex : "#59606E"} /><rect x={-74} y={24} width={148} height={106} rx={14} fill="#F4F4F2" /><Tx y={108} s={90} cor={INK}>{x < 0 ? "4" : "40"}</Tx></g>)}<circle cy={-150} r={20} fill="#F4F4F2" /></g>; };
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_vontade - 0.45;
  const t3 = c.t_gente - 0.75;
  const t4 = c.t_proposta - 0.45;
  const t5 = c.p_ouviu - 0.85;
  const t6 = c.p_desconfia - 0.6;
  const t7 = c.v_fila - 0.9;
  const t8 = c.v_outros - 0.85;
  const t9 = c.a_verdade - 0.95;
  const t10 = c.a_quatro - 0.25;
  const t11 = c.a_voce - 0.2;
  const t12 = c.a_anote - 0.75;
  const t13 = c.d_quatro - 0.3;
  const t14 = c.d_quarenta - 1.1;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 a pergunta", a: 0, b: t2, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.h_quantas, c.h_apartamento], punch: [{ at: c.h_quantas, s: 1.03 }, { at: c.h_apartamento, s: 1.03 }],
      svg: (t) => (<><Pop t={t} at={0} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={82}>Quantas pessoas</Tx><Tx y={80} s={82}>já vieram ver?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="feliz" olhar={0} fala braco={160} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="NA VISITA" size={68} />,
      flash: c.h_quantas - 0.05,
    },
    {
      id: "2 vontade de aumentar", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_vontade], punch: [{ at: c.t_vontade, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><FilaI n={41 * prog(t, t2, 0.8, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="VONTADE DE AUMENTAR" size={60} />,
    },
    {
      id: "3 muita gente", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_gente], punch: [{ at: c.t_gente, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={102}>Nossa,</Tx><Tx y={80} s={102}>muita gente!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={gesto(t, t3, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="VOCÊ RESPONDE" cor="red" size={62} />,
    },
    {
      id: "4 tem proposta", a: t4, b: t5, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_proposta], punch: [{ at: c.t_proposta, s: 1.04 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={610}><g transform="scale(0.98)"><Cartao k="TEM PROPOSTA!" on={false} s={78} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} fala braco={30} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="TEM MESMO?" cor="red" size={68} />,
    },
    {
      id: "5 já ouviu isso", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_ouviu], punch: [{ at: c.p_ouviu, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Eco n={1 + Math.floor(2.4 * prog(t, t5, 0.8, ease.linear))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="ELE JÁ OUVIU ISSO" size={64} />,
    },
    {
      id: "6 desconfia", a: t6, b: t7, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_vaga, c.p_sol, c.p_condominio], punch: [{ at: c.p_vaga, s: 1.02 }, { at: c.p_sol, s: 1.02 }, { at: c.p_condominio, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Duv n={(t > c.p_vaga - 0.55 ? 1 : 0) + (t > c.p_sol - 0.2 ? 1 : 0) + (t > c.p_condominio - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="DESCONFIA DO RESTO" cor="red" size={60} />,
    },
    {
      id: "7 não quer fila", a: t7, b: t8, clima: "evento", vin: 0.8, push: 0.015, hits: [c.v_fila], punch: [{ at: c.v_fila, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><FilaI n={40} x /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="ELE NÃO QUER UMA FILA" size={56} />,
    },
    {
      id: "8 o que viram", a: t8, b: t9, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.v_outros], punch: [{ at: c.v_outros, s: 1.03 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={610}><g transform="scale(0.98)"><Cartao k="O QUE ELES VIRAM?" on={false} s={60} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="ELE QUER SABER" size={66} />,
    },
    {
      id: "9 verdade inteira", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_verdade], punch: [{ at: c.a_verdade, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={610}><g transform="scale(0.98)"><Cartao k="A VERDADE INTEIRA" on={true} s={60} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="RESPONDA COM" cor="green" size={66} />,
    },
    {
      id: "10 quatro pessoas", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_quatro, c.a_cozinha, c.a_vagas, c.a_pensando], punch: [{ at: c.a_quatro, s: 1.02 }, { at: c.a_cozinha, s: 1.02 }, { at: c.a_vagas, s: 1.02 }, { at: c.a_pensando, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 660)"><g transform="scale(0.92)"><Quatro n={(t > c.a_cozinha - 0.5 ? 1 : 0) + (t > c.a_vagas - 0.5 ? 1 : 0) + (t > c.a_pensando - 0.5 ? 2 : 0)} /></g></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="QUATRO PESSOAS" cor="green" size={66} />,
    },
    {
      id: "11 e você", a: t11, b: t12, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.a_voce], punch: [{ at: c.a_voce, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>E você, o que</Tx><Tx y={80} s={92}>achou dela?</Tx></Balao></Pop><Personagem t={t} x={330} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={30} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="DEVOLVA A PERGUNTA" cor="green" size={60} />,
    },
    {
      id: "12 anote", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_anote], punch: [{ at: c.a_anote, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Cad n={1 + Math.floor(2.4 * prog(t, t12, 1.4, ease.linear))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="ANOTE NA SAÍDA" cor="green" size={64} />,
    },
    {
      id: "13 quatro de verdade", a: t13, b: t14, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.d_quatro], punch: [{ at: c.d_quatro, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Bal4 p={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="QUATRO DE VERDADE" size={62} />,
    },
    {
      id: "14 contra quarenta", a: t14, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_quarenta], punch: [{ at: c.d_quarenta, s: 1.03 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 648)"><Bal4 p={prog(t, c.d_quarenta - 0.35, 0.35, ease.out)} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={160} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="VALEM MAIS QUE 40" cor="green" size={64} />,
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
